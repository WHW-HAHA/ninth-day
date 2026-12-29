// Action clips and frame strips of units and enemies, shot in the real game (for the art review and for later videos).
//   node tools/heavy.mjs node tools/film.mjs <name> [clip,clip]      name: tank rocket heli squad ifv jeep walkers elites dog buffalo siege gate house air flail power line
// Writes docs/play/draft/film/<TAG>_<name>_<clip>_<night|day>.mp4 (1280x720, 30 fps) and .jpg (8 frames with their times). TAG=nd0 by default. Never writes over a file: a second take gets _r2.
// Shoots from a copy of docs/play in .tmp/film/play (made anew every run; KEEP=1 to reuse it). Time in the page only moves frame by frame, so a clip is smooth however busy the machine is.
import { cpSync, mkdirSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import { spawn } from 'node:child_process';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const ROOT = 'E:/last-street', SRC = `${ROOT}/.tmp/film/play`, OUT = `${ROOT}/docs/play/draft/film`, TAG = process.env.TAG ?? 'nd0', FPS = 30, W = 1280, H = 720;
const [name, only] = process.argv.slice(2);

/* ---------------- in the page: the stage ---------------- */
function stage() {
  const sim = window.__sim(), S = sim.debug, { L, state, field } = S, gi = +(new URLSearchParams(location.search).get('g') ?? 1), G = L.GATES[gi], out = Math.atan2(G.d[0], G.d[1]);
  const F = window.F = { S, L, state, field, gi, G, out, t: 0, acts: new Map(), events: [], keep: true, god: true, quiet: false, cam: null };
  F.at = (f, k = 0) => [G.x + G.d[0] * f - G.d[1] * k, G.z + G.d[1] * f + G.d[0] * k];                 // f metres out of the gate (negative: inside), k sideways
  const away = q => { q.down = true; q.respawnT = 1e9; q.x = q.z = 2000; q.ammo = q.charges = 0; };
  const cast = new Set(); for (const q of state.players) away(q);
  /** A unit of the Asian federation at (f, k). script(t, p): { move: [f, k], aim: [x, z], ability, run } */
  F.unit = (slot, kind, f, k = 0, script = () => ({})) => {
    const p = state.players[slot]; p.down = false; p.respawnT = 0; [p.x, p.z] = F.at(f, k); S.refit(p, kind); p.arsenal = 'cn'; const [x, z] = F.at(f, k); p.x = x; p.z = z; p.ry = p.aim = out; p.hp = p.maxHp; cast.add(p); F.acts.set(p, script); return p;
  };
  const idle = () => ({ mx: 0, mz: 0, ax: 0, az: 0, ability: false, run: false, manual: false, wide: false, hold: false, day: false, ping: 0, pick: 0 });
  S.bots.cmd = p => {
    const c = idle(), s = F.acts.get(p); if (!s) return c; const o = s(F.t, p) ?? {};
    if (o.move) { const [f, k] = o.move, x = G.d[0] * f - G.d[1] * k, z = G.d[1] * f + G.d[0] * k, n = Math.hypot(x, z) || 1; c.mx = x / n; c.mz = z / n; }
    if (o.aim) { c.ax = o.aim[0] - p.x; c.az = o.aim[1] - p.z; } else { c.ax = Math.sin(out) * 30; c.az = Math.cos(out) * 30; }
    c.ability = !!o.ability; c.run = !!o.run; return c;
  };
  const hurt = S.hurt; S.hurt = (p, d) => { if (!F.god) hurt(p, d); }; F.hurt = (p, d) => hurt(p, d);
  state.difficulty = 0; S.sea?.clear(); if (S.sea) S.sea.on = false; field.walkers.fill(0); field.runners.fill(0); state.foes.length = 0;
  const run = sim.step;
  sim.step = () => {
    state.phase = 'wave'; state.wave = 1; state.phaseT = 0; state.phaseLen = 64; state.tower.hp = state.tower.maxHp;
    for (const q of state.players) if (!cast.has(q)) away(q);
    if (F.quiet) for (const p of cast) { const q = S.priv[p.slot]; q.t1 = q.t2 = q.t3 = 9; }
    run(); if (S.sea) S.sea.on = false;
  };
  /** n bodies a cell (the page draws three for each) within r metres of (f, k). */
  F.crowd = (f, k, r, n = 3, runners = false) => { const [x, z] = F.at(f, k); field.around(x, z, r, c => { if (L.grid.walk[c] && !(field.shut[c] & 1)) (runners ? field.runners : field.walkers)[c] = n; }); };
  F.foe = (type, f, k, more = {}) => { const [x, z] = F.at(f, k), o = { id: S.nextId++, type, x, z, ry: out + Math.PI, hp: more.hp ?? 1e5, maxHp: more.hp ?? 1e5, state: 'walk', hitT: 0, gate: gi, t: 0, ...more }; state.foes.push(o); return o; };
  F.blast = (f, k, o = {}) => { const [x, z] = F.at(f, k); S.blasts.push({ t: 0.05, x, z, r: 12, foe: 300, slot: 0, w: 'shell', ...o }); };
  F.open = i => { const g = state.gates[i]; g.hp = 0; g.broken = true; for (const c of L.gateCells[i].wall) field.shut[c] &= ~1; };
  F.later = (t, fn) => F.events.push({ t, fn });
  const rig = window.__view({}), update = rig.update.bind(rig); rig.update = (dt, x, z, snap) => { const c = F.cam?.(F.t); update(dt, c ? c[0] : x, c ? c[1] : z, snap || F.snap); F.snap = false; };
  F.look = (f, k = 0) => { const p = F.at(f, k); F.cam = () => p; };
  F.zoom = z => { rig.zoom = z; };
  /** Let the match run without drawing every step: the scene gets going before the camera does. */
  F.warm = s => { const n = Math.round(s * 30); for (let i = 0; i < n; i++) F.frame(i === n - 1); F.t = 0; };
  F.frame = (draw = true) => { F.t += 1 / 30; for (const e of F.events) if (!e.done && F.t >= e.t) { e.done = true; e.fn(); } window.__step(1 / 30, 1, draw); };
}

/* ---------------- the scenes ---------------- */
// A clip: [id, setup (runs in the page, F is the stage), options]. times: night and/or day. zoom: 1 is the game's own distance. crop: share of the picture shown in the strip.
const N = ['night'], ND = ['night', 'day'];
const clip = (id, fn, o = {}) => ({ id, fn, times: N, sec: 5, zoom: 0.65, warm: 1, crop: 0.6, ...o });

/** The six kinds. Ids are the same for all, so that a later take can be laid beside this one. */
function unit(kind) {
  const foot = kind === 'wick', heli = kind === 'owl', z = heli ? 0.85 : foot ? 0.42 : 0.6, nz = heli ? 0.5 : foot ? 0.26 : 0.34;
  // forward, a right turn, back again, another turn: every part of the running gear has something to do
  const drive = `F.quiet = true; F.unit(0, '${kind}', -50, 0, t => ({ move: t < 1.3 ? [1, 0] : t < 2.6 ? [0, 1] : t < 3.9 ? [-1, 0] : [0, -1] }));`;
  const shoot = `F.unit(0, '${kind}', -48, 0, () => ({ aim: F.at(-14, 0) })); F.crowd(-12, 0, 13, 3); F.later(1.8, () => F.crowd(-10, 0, 12, 3)); F.later(3.6, () => F.crowd(-8, 0, 12, 3));`;
  // the rocket truck does not shoot closer than 60 m, and once in 8 s: its own target, and the shots come when the camera is running
  const lob = `F.quiet = true; const p = F.unit(0, 'rain', -82, 0, () => ({ aim: F.at(-6, 0) })); F.crowd(-6, 0, 14, 3); for (const t of [0.8, 2.6, 4.4]) F.later(t, () => { F.quiet = false; F.S.priv[0].t1 = 0; }); for (const t of [1.2, 3, 4.8]) F.later(t, () => { F.quiet = true; });`;
  const list = [
    clip('move', drive, { times: ND, zoom: z, sec: 5.5, warm: 0.8 }),
    clip('move_near', drive, { zoom: nz, sec: 5.5, warm: 0.8 }),
    clip('fire', shoot, { times: ND, zoom: heli ? 0.9 : 0.8, sec: 6, warm: 0.3, crop: 0.75 }),
    clip('fire_near', shoot, { zoom: nz, sec: 5, warm: 0.3, crop: 0.7 }),
  ];
  const reload = {
    anvil: `F.unit(0, 'anvil', -46, 0, () => ({ aim: F.at(-28, 0) })); F.crowd(-30, 0, 9, 3); F.S.state.players[0].belt = 8; F.later(2, () => F.crowd(-30, 0, 9, 3)); F.later(4, () => F.crowd(-30, 0, 9, 3));`,
    rain: `F.quiet = false; const p = F.unit(0, 'rain', -52, 0, () => ({ aim: F.at(20, 0) })); p.ammo = 0; p.spare = 2; F.S.state.players[0].reload = 0; F.later(0.3, () => { p.reload = 4.2; });`,
    wick: `F.unit(0, 'wick', -44, 0, () => ({ aim: F.at(-22, 0) })); F.crowd(-20, 0, 11, 3); for (const t of [1.5, 3, 4.5]) F.later(t, () => F.crowd(-22, 0, 10, 3));`,
    owl: `const p = F.unit(0, 'owl', -48, 0, () => ({ aim: F.at(-14, 0) })); F.crowd(-12, 0, 13, 3); p.heat = 0.8; for (const t of [1.5, 3, 4.5]) F.later(t, () => F.crowd(-14, 0, 12, 3));`,
    mule: `const p = F.unit(0, 'mule', -46, 0, () => ({ aim: F.at(-18, 0) })); F.crowd(-16, 0, 11, 3); p.ammo = 112; for (const t of [1.5, 3, 4.5]) F.later(t, () => F.crowd(-18, 0, 10, 3));`,
    herd: `const p = F.unit(0, 'herd', -46, 0, () => ({ aim: F.at(-18, 0) })); F.crowd(-16, 0, 11, 3); p.ammo = 35; for (const t of [1.5, 3, 4.5]) F.later(t, () => F.crowd(-18, 0, 10, 3));`,
  }[kind];
  // the squad's men take turns after 7.5 s of fire: warm up to just before the first change
  list.push(clip('reload', reload, { zoom: nz, sec: 6, warm: kind === 'wick' ? 6 : kind === 'owl' ? 0.5 : 0.3, crop: 0.7 }));
  list.push(clip('damaged', `F.quiet = true; const p = F.unit(0, '${kind}', -46, 0, t => ({ move: t > 3.2 ? [1, 0] : null })); [[0.8, 0.35], [2.2, 0.3], [3.6, 0.23]].forEach(([t, s]) => F.later(t, () => F.hurt(p, p.maxHp * s / (p.kind === 'anvil' ? 1 : 1))));`, { zoom: nz, sec: 5.5, crop: 0.7 }));
  list.push(clip('down', `F.quiet = true; const p = F.unit(0, '${kind}', -46, 0); F.look(-46, 0); F.later(0.8, () => { F.hurt(p, 1e9); p.respawnT = 3.2; }); F.later(4.3, () => { F.cam = () => [p.x, p.z]; });`, { zoom: z, sec: 6, warm: 0.8, crop: 0.7 }));
  // the camera of the game leans towards the aim, and a flyer stands 34 m above its ring: hold these two in the middle of the picture
  if (kind === 'rain') for (const c of list) { if (c.id.startsWith('fire')) c.fn = lob; if (c.id !== 'down') c.follow = 0; }
  if (heli) for (const c of list) if (c.id !== 'down') c.follow = -22;
  return list;
}

const SCENES = {
  tank: unit('anvil'), rocket: unit('rain'), heli: unit('owl'), squad: unit('wick'), ifv: unit('herd'), jeep: unit('mule'),
  walkers: [
    clip('walk', `F.look(-24, 0); F.crowd(-16, 0, 9, 2);`, { zoom: 0.35, sec: 6, warm: 1.5, crop: 0.75 }),
    clip('run', `F.look(-28, 0); F.crowd(-12, 0, 9, 1.4, true);`, { zoom: 0.35, sec: 5, warm: 0.3, crop: 0.75 }),
    clip('pounce', `F.quiet = true; F.unit(0, 'wick', -34, 0); F.crowd(-24, 0, 8, 2); F.crowd(-24, 0, 6, 1, true);`, { zoom: 0.26, sec: 6, warm: 0.6, crop: 0.75 }),
    clip('shot', `F.unit(0, 'wick', -44, 0, () => ({ aim: F.at(-24, 0) })); F.look(-30, 0); F.crowd(-20, 0, 9, 2.5); F.later(2.5, () => F.crowd(-20, 0, 8, 2));`, { zoom: 0.38, sec: 5, warm: 0.3, crop: 0.8 }),
    clip('blown', `F.look(-20, 0); F.crowd(-20, 0, 16, 3); F.later(0.8, () => F.blast(-20, -3)); F.later(2.6, () => F.blast(-23, 5));`, { times: ND, zoom: 0.6, sec: 5, warm: 1.2, crop: 0.7 }),
  ],
  elites: [
    clip('brute', `F.quiet = true; F.unit(0, 'wick', -36, 0); F.foe('brute', -24, 0); F.look(-31, 0);`, { zoom: 0.33, sec: 6, warm: 0.5, crop: 0.7 }),
    clip('brute_walk', `F.look(-28, 0); F.foe('brute', -18, -2.5); F.foe('brute', -22, 3);`, { zoom: 0.28, sec: 5, warm: 0.5, crop: 0.75 }),
    clip('spitter', `F.quiet = true; F.unit(0, 'wick', -44, 0); F.foe('spitter', -14, 2); F.look(-31, 0);`, { zoom: 0.55, sec: 6, warm: 0.3, crop: 0.7 }),
    clip('spitter_near', `F.quiet = true; F.unit(0, 'wick', -44, 0); const f = F.foe('spitter', -18, 0); F.cam = () => [f.x, f.z];`, { zoom: 0.26, sec: 6, warm: 0.3, crop: 0.6 }),
  ],
  dog: [
    clip('pounce', `F.quiet = true; F.open(F.gi); F.unit(0, 'wick', -40, 0); F.S.beasts.pack(F.gi, 12); F.state.foes.forEach((f, i) => { [f.x, f.z] = F.at(-30 + (i % 4) * 2.4, (i % 3 - 1) * 3 + (i % 2)); f.block = -1; }); F.look(-34, 0);`, { city: 'shanghai', zoom: 0.4, sec: 5, warm: 0, crop: 0.75 }),
  ],
  buffalo: [
    clip('charge', `F.quiet = true; F.open(F.gi); F.unit(0, 'wick', -44, 1); F.unit(1, 'anvil', -38, -4); F.S.beasts.herd(F.gi, 5); F.state.foes.forEach((f, i) => { [f.x, f.z] = F.at(-10 + (i % 2) * 2, (i - 2) * 3); Object.assign(f, { ry: F.out + Math.PI, a: F.out + Math.PI, state: 'paw', hitT: 1.2, left: 60, struck: 0 }); }); F.S.beasts.herds.forEach(h => { h.phase = 'run'; }); F.look(-28, 0);`, { city: 'shanghai', zoom: 0.6, sec: 6, warm: 0, crop: 0.75 }),
  ],
  siege: [
    clip('ram', `F.quiet = true; F.unit(0, 'wick', -16, 3); F.foe('siege', 17, 0, { hp: 92000 }); F.look(0, 0);`, { city: 'shanghai', zoom: 0.55, sec: 6, warm: 0, until: `F.state.foes.some(f => f.state === 'ram')`, crop: 0.75 }),
    clip('ram_near', `F.quiet = true; F.unit(0, 'wick', -13, 3); F.foe('siege', 17, 0, { hp: 92000 }); F.look(1, 0);`, { city: 'shanghai', zoom: 0.38, sec: 6, warm: 0, until: `F.state.foes.some(f => f.state === 'ram')`, crop: 0.85 }),
  ],
  gate: [
    clip('breach', `F.look(-8, 0); F.crowd(14, 0, 18, 4); F.later(1.4, () => F.S.hitGate(F.gi, 1e9));`, { times: ND, zoom: 0.7, sec: 6, warm: 2.5, crop: 0.75 }),
  ],
  house: [
    clip('collapse', `const s = F.S.ruin.stand(F.at(-34, 0)), plan = F.S.ruin.ground.plan, house = plan.houses.find(h => h.id === s.house); F.cam = () => [(house.b.x0 + house.b.x1) / 2, (house.b.z0 + house.b.z1) / 2 + 8];
      F.later(0.8, () => { const r = F.S.ruin.ruin; for (let i = house.first; i < house.first + house.count; i++) r.drop(plan.bays[i], 0, r.tick + 2 + (i - house.first) % 6 * 2, 8, 0); });`, { times: ND, zoom: 0.75, sec: 6, warm: 0.8, crop: 0.8 }),
  ],
  air: [
    clip('jets', `F.unit(0, 'wick', -80, 0); F.quiet = true; F.look(-24, 0); F.crowd(-28, 0, 14, 3); F.crowd(0, 0, 10, 3); window.__why = F.S.support.call(F.state.players[0], 'jets', ...F.at(-66, 0), F.out, true);`, { times: ND, zoom: 1.15, sec: 6, warm: 3.2, crop: 0.9 }),
    clip('guns', `F.unit(0, 'wick', -110, 0); F.quiet = true; F.look(-24, 0); F.crowd(-24, 0, 30, 3); window.__why = F.S.support.call(F.state.players[0], 'guns', ...F.at(-24, 0), 0, true); F.later(2, () => F.crowd(-24, 0, 26, 3));`, { times: ND, zoom: 1.1, sec: 6, warm: 5.4, crop: 0.9 }),
  ],
  flail: [
    clip('launch', `F.unit(0, 'rain', -70, 0, t => ({ aim: F.at(10, 0), ability: t > 0.6 && t < 1 })); F.quiet = true; F.crowd(10, 0, 16, 3); F.open(F.gi);`, { zoom: 0.55, sec: 5, warm: 0.5, crop: 0.75 }),
    clip('salvo', `F.unit(0, 'rain', -84, 0, t => ({ aim: F.at(-6, 0), ability: t < 0.4 })); F.quiet = true; F.look(-10, 0); F.crowd(-6, 0, 20, 3);`, { times: ND, zoom: 1.0, sec: 6, warm: 0, crop: 0.8 }),
  ],
  power: [
    clip('dark', `const z = F.L.zones.map((o, i) => [o, i]).filter(([o]) => o.ring !== 2).sort((a, b) => Math.hypot(a[0].relay[0] - F.G.x, a[0].relay[1] - F.G.z) - Math.hypot(b[0].relay[0] - F.G.x, b[0].relay[1] - F.G.z))[0];
      const [o, i] = z, x = (o.rect[0] + o.rect[2]) / 2, y = (o.rect[1] + o.rect[3]) / 2; F.cam = () => [x, y]; F.later(1.5, () => { F.S.hold[i] = 0; F.S.dim(i, 9); });`, { zoom: 1.1, sec: 5, warm: 1.5, crop: 0.9 }),
    clip('relight', `const [o, i] = F.L.zones.map((o, i) => [o, i]).filter(([o]) => o.ring !== 2).sort((a, b) => Math.hypot(a[0].relay[0] - F.G.x, a[0].relay[1] - F.G.z) - Math.hypot(b[0].relay[0] - F.G.x, b[0].relay[1] - F.G.z))[0];
      F.S.hold[i] = 0; F.S.dim(i, 9); F.quiet = true; const p = F.unit(0, 'wick', -40, 0); [p.x, p.z] = [o.relay[0] + 1.5, o.relay[1] + 1.5]; const x = (o.rect[0] + o.rect[2]) / 2, y = (o.rect[1] + o.rect[3]) / 2; F.cam = () => [x, y]; F.S.hold[i] = 0; F.state.zones[i].relayProgress = 0; F.later(2.4, () => { F.S.hold[i] = 0; });`, { zoom: 1.1, sec: 6, warm: 2, crop: 0.9 }),
  ],
  // only a map with lines of defence has the fall of a line and its return (Block 8 has one line)
  line: [
    clip('lost_back', `const own = F.L.GATES.map((g, i) => i).filter(i => F.L.GATES[i].line === 0), g = F.G; F.quiet = true; F.unit(0, 'wick', -30, 0); F.look(-40, 0); const n = Math.ceil(own.length * 0.34);
      const first = [F.gi, ...own.filter(i => i !== F.gi)].slice(0, n); F.later(1.2, () => first.forEach(i => F.S.hitGate(i, 1e9))); F.later(4.4, () => first.forEach(i => { const q = F.state.gates[i]; q.broken = false; q.hp = q.maxHp; for (const c of F.L.gateCells[i].wall) F.field.shut[c] |= 1; }));`, { city: 'shanghai', zoom: 1.3, sec: 7.5, warm: 1.5, crop: 1 }),
  ],
};

/* ---------------- shooting ---------------- */
const free = base => { let p = base, i = 2; while (existsSync(`${p}.mp4`) || existsSync(`${p}.jpg`)) p = `${base}_r${i++}`; return p; };

async function strip(browser, frames, times, crop, path) {
  const page = await browser.newPage({ viewport: { width: 2560, height: 720 } });
  const cells = frames.map((b, i) => `<div><img src="data:image/jpeg;base64,${b.toString('base64')}" style="width:${640 / crop}px;left:${(640 - 640 / crop) / 2}px;top:${(360 - 360 / crop) / 2}px"><b>${times[i].toFixed(2)} s</b></div>`).join('');
  await page.setContent(`<style>body{margin:0;background:#000;display:grid;grid-template-columns:repeat(4,640px)}div{position:relative;width:640px;height:360px;overflow:hidden;box-shadow:inset 0 0 0 1px #000}img{position:absolute}b{position:absolute;left:8px;top:6px;font:700 20px monospace;color:#fff;background:#000a;padding:2px 7px}</style>${cells}`);
  await page.screenshot({ path, type: 'jpeg', quality: 90 }); await page.close();
}

async function shoot(browser, c, time) {
  const page = await browser.newPage({ viewport: { width: W, height: H } }), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    const q = `go=1&bots=1&seed=3&slot=0&tier=high&time=${time}&arsenal=cn&city=${c.city ?? 'block8'}&g=${c.city ? 0 : 1}`;
    await page.goto(`${pathToFileURL(`${SRC}/index.html`)}?${q}`, { timeout: 120000 }); await page.waitForFunction(() => window.__ready, null, { timeout: 150000 });
    await page.addStyleTag({ content: 'body *:not(canvas){visibility:hidden!important} canvas{visibility:visible!important}' });
    await page.evaluate(() => window.__hold(true)); await page.evaluate(stage);
    await page.evaluate(() => window.F.warm(2));          // the squads that stood on this road at the start are gone from the picture before anything is staged
    await page.evaluate(({ fn, zoom, follow }) => { const F = window.F; F.zoom(zoom); new Function('F', fn)(F); const p = [...F.acts.keys()][0]; if (follow != null && p) F.cam = () => [p.x, p.z + follow]; F.snap = true; }, { fn: c.fn, zoom: c.zoom, follow: c.follow ?? null });
    await page.evaluate(({ warm, until }) => {
      const F = window.F;
      if (until) { const is = new Function('F', 'return ' + until); for (let i = 0; i < 900 && !is(F); i++) F.frame(false); F.t = 0; }
      // warm up: the events of the clip must not run meanwhile
      const held = F.events; F.events = []; F.warm(Math.max(warm, 1 / 30)); const added = F.events; F.events = held.concat(added);
    }, { warm: c.warm, until: c.until ?? null });
    const base = free(`${OUT}/${TAG}_${name}_${c.id}_${time}`), n = Math.round(c.sec * FPS);
    const ff = spawn('ffmpeg', ['-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${base}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
    const closed = new Promise((ok, bad) => ff.on('close', code => (code ? bad(new Error('ffmpeg ' + code)) : ok())));
    const at = Array.from({ length: 8 }, (_, i) => Math.round((i + 0.5) / 8 * (n - 1))), frames = [];
    for (let i = 0; i < n; i++) {
      await page.evaluate(() => window.F.frame());
      let shot = await page.screenshot({ type: 'jpeg', quality: 92 });
      for (let k = 0; k < 3 && shot.length < 25e3; k++) { await page.evaluate(() => window.__step(1e-4, 1)); shot = await page.screenshot({ type: 'jpeg', quality: 92 }); }
      if (at.includes(i)) frames.push(shot); if (!ff.stdin.write(shot)) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); await closed; await strip(browser, frames, at.map(i => i / FPS), c.crop, `${base}.jpg`);
    const info = await page.evaluate(() => ({ why: window.__why, foes: window.F.state.foes.map(f => f.type + ':' + f.state).slice(0, 6), u: [...window.F.acts.keys()].map(p => `${p.kind} hp${p.hp | 0} ammo${p.ammo | 0}${p.down ? ' down' : ''}`) }));
    console.log('shot', base, JSON.stringify(info));
  } finally { if (errors.length) console.log('page errors', errors.slice(0, 3)); await page.close(); }
}

if (!SCENES[name]) { console.log('names:', Object.keys(SCENES).join(' ')); process.exit(1); }
if (!process.env.KEEP || !existsSync(`${SRC}/index.html`)) { mkdirSync(SRC, { recursive: true }); for (const f of readdirSync(`${ROOT}/docs/play`)) if (f === 'assets' || f === 'index.html' || /\.(js|css)$/.test(f)) cpSync(`${ROOT}/docs/play/${f}`, `${SRC}/${f}`, { recursive: true }); }
mkdirSync(OUT, { recursive: true });
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const t0 = Date.now(), want = only?.split(',');
try {
  for (const c of SCENES[name]) { if (want && !want.includes(c.id)) continue; for (const time of c.times) {
    if (process.env.TIMES && !process.env.TIMES.split(',').includes(time)) continue;
    if ((Date.now() - t0) / 1000 > +(process.env.BUDGET ?? 270)) { console.log('not shot (out of time):', c.id, time); continue; }
    try { await shoot(browser, c, time); } catch (e) { console.log('failed', c.id, time, e.message.slice(0, 500)); process.exitCode = 1; }
  } }
} finally { await browser.close(); }
