// How far do units and enemies stick into houses, walls and barricades (docs/design/REVIEW.md C8, specs/remake/play-fixes-v1.md F7). Headless matches of computer players; only measures, changes nothing.
// Always through the queue, one map at a time:   node tools/heavy.mjs node tools/clip-check.mjs --city tokyo --json .tmp/clip.json
//   --city block8,tokyo   maps to play (all three if left out)
//   --seeds 6 | 3-8       matches a map: the first six, or these (6)
//   --waves 4             stop when that wave is over (whole matches if left out: the boss only comes at the end)
//   --json file           adds the matches to that file, by map and seed; the same seed again replaces the old one
//   --show file           plays nothing, prints the table of such a file
//   --max 0.001           exit code 1 when any line of the table has more than this share of its samples deeper than 0.5 m
//   --who anvil,herd      only these lines count for --max: kinds, or ours, cars, foes
//   --sys cn              every car is measured with the outline of this arsenal (cn, us, ru). Left out, each player has his own one, by seat: some models are then never measured at all (C-225). The match itself is the same
//   --sizes               plays nothing: measures the baked models again and compares them with BOX below (exit code 1 when one is off by more than 5 cm). After a model has changed
//   --minutes 4.5         starts no further match after that long; exit code 3 when some are missing: the same command with --seeds for the rest
//
// The rules know a unit as a circle (UNITS.r). Here it is what one sees: the model's rectangles, turned the way it faces, every half second against what stands (layout.stand: houses, what is left of broken ones, walls),
// the lighthouse and the barricades. Depth: metres it would have to be moved to be clear again. Gun barrels, turrets, rotors, lamp posts and trees are left out: they are picture only.
// Apart, and not in the shares: what the rules allow, our side climbing over inner barricades and road blocks.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { inflateRawSync } from 'node:zlib';
import { createSim } from '../src/sim/index.js';
import { CARS, KINDS, DT } from '../src/shared/constants.js';
import { mapId, MAP_IDS } from '../src/shared/layout.js';

const { sin, cos, abs, min, max, hypot, round, PI } = Math, HERE = new URL('..', import.meta.url), at = p => new URL(p, HERE);

/* ---------------- sizes ---------------- */
/** Which bones of a model make a rectangle, and between which z. PART[kind] = [[bones, from, to, least |x|], ...]. */
const TANK = [['hull|root|link..', -99, 99]], TRUCK = [['hull|wheel..?', -99, 99]];
const PART = { anvil: TANK, herd: TANK, rain: TRUCK, mule: TRUCK, owl: [['body', -99, 99, 0, 1.2], ['body', -4, 99, 1.2]], brute: [['.*', -99, 99]], spitter: [['.*', -99, 99]],
  boss: [['chest|arm.|fore.|hand.|head|jaw', -99, 99], ['thigh.|shin.|foot.|spine', -99, 99], ['hips', -99, 99]], buffalo: [['chest|hips|thigh.|shin.|fore.|arm.', -99, 99], ['head|neck', -99, 99]], boar: [['chest|hips|thigh.|shin.|fore.|arm.', -99, 99], ['head|neck', -99, 99]],
  elephant: [['chest|hips|thigh.|shin.|fore.|arm.', -99, 99], ['head|neck|trunk.', -99, 99]], bear: [['chest|hips|thigh.|shin.|fore.|arm.', -99, 99], ['head|jaw', -99, 99]] };
/** [x0, x1, z0, z1, y0] of each part in metres, the model facing +z. Source: the resting pose of the baked models in docs/play/assets/models.js (made by src/art/make/), read out with --sizes on 2026-12-29. */
const BOX = {
  'unit.anvil.cn': [[-2.17, 2.17, -3.55, 4.46, 0.07]],
  'unit.anvil.us': [[-2.41, 2.41, -3.26, 3.95, 0.05]],
  'unit.anvil.ru': [[-2.19, 2.19, -4.13, 4.45, 0.08]],
  'unit.herd.cn': [[-2.05, 2.05, -3.69, 3.54, 0.08]],
  'unit.herd.us': [[-1.83, 1.83, -3.72, 3.51, 0.06]],
  'unit.herd.ru': [[-2.05, 2.05, -3.67, 3.52, 0.08]],
  'unit.rain.cn': [[-1.85, 1.85, -3.68, 5.05, 0]],
  'unit.rain.us': [[-1.93, 1.93, -3.83, 4.93, 0]],
  'unit.rain.ru': [[-1.94, 1.94, -3.83, 5.67, 0]],
  'unit.mule.cn': [[-1.5, 1.5, -2.87, 2.96, 0]],
  'unit.mule.us': [[-1.35, 1.35, -2.88, 2.95, 0]],
  'unit.mule.ru': [[-1.35, 1.35, -2.88, 2.95, 0]],
  'unit.owl.cn': [[-1.16, 1.15, -8.29, 5.87, -1.56], [-2.95, 2.95, -1.41, 3.44, -1.57]],
  'unit.owl.us': [[-1.2, 1.1, -7.29, 5.21, -1.49], [-3.74, 3.74, -3.3, 3.81, -1.35]],
  'unit.owl.ru': [[-1.18, 1.2, -5.6, 4.63, -1.47], [-3.65, 3.7, -2.71, 2.3, -1.38]],
  'foe.brute': [[-1.49, 1.67, -0.67, 1.2, -0.01]],
  'foe.spitter': [[-0.71, 0.71, -0.36, 0.52, 0]],
  'foe.buffalo': [[-0.62, 0.61, -1.54, 1.1, 0.03], [-1.35, 1.35, 0.74, 2.03, 0.71]],
  'foe.boar': [[-0.54, 0.53, -1.11, 0.99, 0.02], [-0.56, 0.56, 0.86, 1.86, 0.31]],
  'foe.boss': [[-8.39, 8.2, -4.35, 8.72, -0.3], [-5.79, 5.59, -10.52, -2.32, -0.34], [-2.91, 3.06, -16.95, -6.2, 1.55]],
  'foe.elephant': [[-1.57, 1.55, -3.84, 2.89, -0.05], [-0.87, 0.87, 2.16, 6.43, 0.3]],
  'foe.bear': [[-1.78, 1.6, -3.09, 2.32, -0.18], [-0.85, 0.93, 1.9, 3.68, 1.28]],
};
const MAN = 0.3, MEN = [[.5, 2.5], [-2.75, -.1], [2.8, -.45], [-.65, -2.8]];           // a soldier is 0.6 m wide; where the four stand: SQUAD in src/art/make/wick.js. The page lets them trail a little and nurse each other, here they keep their places
const modelOf = { brute: () => 'foe.brute', spitter: () => 'foe.spitter', boss: () => 'foe.boss', charger: c => (c.startsWith('tokyo') ? 'foe.boar' : 'foe.buffalo'), siege: c => (c.startsWith('tokyo') ? 'foe.bear' : 'foe.elephant') };
const NAME = { anvil: '铁砧(坦克)', rain: '连枷(火箭炮)', mule: '驮马(吉普)', herd: '牧犬(步兵车)', owl: '游隼(直升机)', wick: '灯芯(步兵)', brute: '巨汉', spitter: '喷吐者', boss: '首领·噬灯者', buffalo: '水牛', boar: '野猪', elephant: '首领·象', bear: '首领·熊' }, FOE = ['brute', 'spitter', 'buffalo', 'boar', 'boss', 'elephant', 'bear'], GROUP = { ours: KINDS, cars: CARS, foes: FOE };
async function sizes() {
  const { decode } = await import('../src/art/pack.js'), raw = inflateRawSync(Buffer.from(/data:"([^"]+)"/.exec(readFileSync(at('docs/play/assets/models.js'), 'utf8'))[1], 'base64')), n = raw.readUInt32LE(0), pack = { dir: JSON.parse(raw.subarray(4, 4 + n).toString()), bytes: raw.subarray(4 + n) }; let off = 0;
  for (const id of [...['anvil', 'herd', 'rain', 'mule', 'owl'].flatMap(k => ['cn', 'us', 'ru'].map(s => `unit.${k}.${s}`)), ...FOE.map(k => 'foe.' + k)]) {
    const t = decode(pack, id, {}), P = t.g.attributes.position.array, I = t.g.attributes.skinIndex.array, now = PART[id.split('.')[1]].map(([bones, z0, z1, x0 = 0, x1 = 99]) => { const re = new RegExp(`^(${bones})$`), b = [99, -99, 99, -99, 99]; for (let i = 0; i < P.length / 3; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2]; if (!re.test(t.bones[I[i * 4]].name) || z < z0 || z > z1 || abs(x) < x0 || abs(x) > x1) continue; b[0] = min(b[0], x); b[1] = max(b[1], x); b[2] = min(b[2], z); b[3] = max(b[3], z); b[4] = min(b[4], y); } return b.map(v => round(v * 100) / 100); });
    const bad = !BOX[id] || now.some((b, i) => b.some((v, k) => abs(v - (BOX[id][i]?.[k] ?? 99)) > 0.05)); off += bad; console.log(`  '${id}': ${JSON.stringify(now).replace(/,/g, ', ')},${bad ? '   // differs from the table' : ''}`);
  }
  process.exit(off ? 1 : 0);
}

/* ---------------- rectangles ---------------- */
/** A box as { x, z, ux, uz, a, b }: its middle, the direction of its length, half its width and half its length. */
const boxOf = b => (b.f ? { x: b.x, z: b.z, ux: b.f[0], uz: b.f[1], a: b.w / 2, b: b.d / 2 } : { x: (b.x0 + b.x1) / 2, z: (b.z0 + b.z1) / 2, ux: 0, uz: 1, a: (b.x1 - b.x0) / 2, b: (b.z1 - b.z0) / 2 });
const place = (x, z, ry, [x0, x1, z0, z1]) => { const s = sin(ry), c = cos(ry), ox = (x0 + x1) / 2, oz = (z0 + z1) / 2; return { x: x + ox * c + oz * s, z: z - ox * s + oz * c, ux: s, uz: c, a: (x1 - x0) / 2, b: (z1 - z0) / 2 }; };
/** The shortest way out of each other, 0 when they do not touch. */
function depth(p, q) {
  const dx = q.x - p.x, dz = q.z - p.z; let m = 1e9; for (const [ax, az] of [[p.ux, p.uz], [p.uz, -p.ux], [q.ux, q.uz], [q.uz, -q.ux]]) { const r = o => o.b * abs(o.ux * ax + o.uz * az) + o.a * abs(o.uz * ax - o.ux * az), v = r(p) + r(q) - abs(dx * ax + dz * az); if (v <= 0) return 0; if (v < m) m = v; } return m;
}
const corners = o => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [o.x + o.uz * o.a * i + o.ux * o.b * j, o.z - o.ux * o.a * i + o.uz * o.b * j]);
/** Metres along the unit at which the middle of what they share lies: p cut by q. */
function along(p, q, x, z, s, c) {
  let P = corners(p); for (const [ax, az, h] of [[q.ux, q.uz, q.b], [-q.ux, -q.uz, q.b], [q.uz, -q.ux, q.a], [-q.uz, q.ux, q.a]]) { const f = v => (v[0] - q.x) * ax + (v[1] - q.z) * az - h, o = []; P.forEach((v, i) => { const w = P[(i + 1) % P.length], a = f(v), b = f(w); if (a <= 0) o.push(v); if ((a < 0 && b > 0) || (a > 0 && b < 0)) { const t = a / (a - b); o.push([v[0] + (w[0] - v[0]) * t, v[1] + (w[1] - v[1]) * t]); } }); P = o; if (!P.length) return 0; }
  const m = P.reduce((a, v) => [a[0] + v[0] / P.length, a[1] + v[1] / P.length], [0, 0]); return (m[0] - x) * s + (m[1] - z) * c;
}
/** The same against the round foot of the lighthouse. */
const round_ = (p, T) => { const dx = T.x - p.x, dz = T.z - p.z, u = dx * p.uz - dz * p.ux, v = dx * p.ux + dz * p.uz, a = max(abs(u) - p.a, 0), b = max(abs(v) - p.b, 0); return max(0, T.r - hypot(a, b)); };

/* ---------------- one match ---------------- */
const EVERY = round(0.5 / DT), SWARM = round(5 / DT), LAND = round(2 / DT), STUCK = round(5 / DT);
function play(city, seed, waves) {
  const sim = createSim({ seed, city }), S = sim.debug, s = sim.state, L = S.L, whole = new Set(L.solids), rows = {}, last = new Map(), swarm = { bodies: 0, solid: 0, edge: 0, dogs: 0, dogsIn: 0 }, stuck = {}, hold = s.players.map(() => null);
  const row = k => (rows[k] ??= { n: 0, over: [0, 0, 0], deep: 0, why: {}, worst: [], allowed: { n: 0, over: [0, 0, 0], deep: 0 } });
  /* barricades: width as the page builds them (block-world.js, city-world.js), depth from the sandbags to the concrete blocks (src/art/make/barricade.js); the steel crosses further out do not count */
  const gates = L.GATES.map((g, i) => ({ kind: 'gate', i, inner: i >= L.outer, box: { x: g.x + g.d[0] * 1.27, z: g.z + g.d[1] * 1.27, ux: g.d[0], uz: g.d[1], a: g.half + (!L.free ? 4 : g.line === 0 ? 1.5 : 0.75), b: 1.08 } }));
  const known = new WeakMap(), shape = b => { let o = known.get(b); if (!o) known.set(b, o = { kind: whole.has(b) ? 'wall' : 'ruin', box: boxOf(b), h: b.h, r: 0 }); return o; }; for (const g of gates) g.h = 1.5;
  const blockade = o => { const ux = sin(o.dir), uz = cos(o.dir), a = max(...o.cells.map(c => abs((L.cellX(c) - o.x) * uz - (L.cellZ(c) - o.z) * ux))) + 2; return { kind: 'post', h: 1.2, box: { x: o.x, z: o.z, ux, uz, a, b: 0.4 } }; };
  /** What unit or enemy `id` of `kind` runs into. parts: its rectangles; ours: may climb over what the rules let it climb over. */
  function look(kind, id, x, z, ry, y, parts, ours, landed) {
    const R = row(kind), was = last.get(id), s1 = sin(ry), c1 = cos(ry), Z0 = min(...parts.map(b => b[2])), Z1 = max(...parts.map(b => b[3])), reach = parts.reduce((m, b) => max(m, hypot(max(abs(b[0]), abs(b[1])), max(abs(b[2]), abs(b[3])))), 0), P = parts.map(b => ({ o: place(x, z, ry, b), y: y + (b[4] ?? 0) }));
    last.set(id, { x, z, ry, t: s.tick }); let best = 0, hit = null, bestA = 0; const sees = (o, d) => { const free = ours && ((o.kind === 'gate' && o.inner) || o.kind === 'post'); if (free) { if (d > bestA) bestA = d; } else if (d > best) { best = d; hit = o; } };
    const test = o => { for (const p of P) if (p.y < o.h) { const d = depth(p.o, o.box); if (d > 0) { sees({ ...o, p: p.o }, d); } } };
    for (const b of L.stand) if (x > b.x0 - reach && x < b.x1 + reach && z > b.z0 - reach && z < b.z1 + reach) test(shape(b));
    if (y < 5) { for (const g of gates) if (!s.gates[g.i].broken && hypot(x - g.box.x, z - g.box.z) < reach + g.box.a + 2) test(g); for (const o of s.posts) if (hypot(x - o.x, z - o.z) < reach + 30) test(blockade(o)); if (hypot(x - L.TOWER.x, z - L.TOWER.z) < reach + L.TOWER.r) for (const p of P) { const d = round_(p.o, L.TOWER); if (d > 0) sees({ kind: 'tower', p: p.o, box: { x: L.TOWER.x, z: L.TOWER.z, ux: 0, uz: 1, a: L.TOWER.r, b: L.TOWER.r } }, d); } }
    const add = (o, d) => { o.n++; [0.2, 0.5, 1].forEach((m, i) => { if (d > m) o.over[i]++; }); if (d > o.deep) o.deep = round(d * 100) / 100; }; add(R, best); add(R.allowed, bestA); if (best <= 0.2) return;
    const v = kind === 'wick' ? null : (along(hit.p, hit.box, x, z, s1, c1) - (Z0 + Z1) / 2) / ((Z1 - Z0) / 2), end = v === null ? '队员' : v > 0.33 ? '车头' : v < -0.33 ? '车尾' : '车侧', fresh = was && s.tick - was.t <= EVERY, bend = fresh ? abs(((ry - was.ry + PI * 3) % (PI * 2)) - PI) : 0, go = fresh ? hypot(x - was.x, z - was.z) : 0;
    const how = hit.kind === 'gate' ? '顶进关口' : hit.kind === 'post' ? '顶进路障' : hit.kind === 'ruin' ? '塌过的楼' : landed ? '落地时' : bend > 0.1 ? '转弯' : go > 0.3 ? '贴着走' : '停着', why = `${how}·${ours ? end : end.replace('车', '').replace('侧', '身侧')}${hit.kind === 'tower' ? '(灯塔)' : ''}`;
    const w = (R.why[why] ??= [0, 0]); w[0]++; if (best > 0.5) w[1]++; if (best > 0.5 && (R.worst.length < 5 || best > R.worst[4].deep)) { const o = R.worst.find(o => o.id === id); if (o) { if (best > o.deep) Object.assign(o, { deep: best, t: s.time, x, z, ry, why }); } else R.worst.push({ id, deep: best, t: s.time, x, z, ry, why }); R.worst.sort((a, b) => b.deep - a.deep).splice(5); }
  }
  const born = s.players.map(() => -1e9), boxes = (k, sys) => BOX[`unit.${k}.${sys}`], men = MEN.map(([x, z]) => [x - MAN, x + MAN, z - MAN, z + MAN]);
  /* the horde, a density in cells of 4 m: how many bodies are booked in a cell that is a house (rubble may be climbed), and how many in street cells that a house reaches into, if they were spread evenly over the cell */
  let share = new Map(), stand = null; const inside = (x, z) => L.stand.some(b => { if (x <= b.x0 || x >= b.x1 || z <= b.z0 || z >= b.z1) return false; if (!b.f) return true; const u = x - b.x, v = z - b.z; return abs(u * b.f[1] - v * b.f[0]) < b.w / 2 && abs(u * b.f[0] + v * b.f[1]) < b.d / 2; });
  function crowd() {
    if (stand !== L.stand) { stand = L.stand; share = new Map(); } const { walkers: W, runners: R } = s.field; for (let c = 0; c < W.length; c++) { const n = W[c] + R[c]; if (n < 0.05) continue; swarm.bodies += n; if (L.grid.solid[c] === 1) { swarm.solid += n; continue; }
      let q = share.get(c); if (q === undefined) { q = 0; const X = L.cellX(c), Z = L.cellZ(c); for (const i of [-1.5, -0.5, 0.5, 1.5]) for (const j of [-1.5, -0.5, 0.5, 1.5]) q += inside(X + i, Z + j) / 16; share.set(c, q); } swarm.edge += n * q; }
    for (const f of s.foes) if (f.type === 'dog') { swarm.dogs++; swarm.dogsIn += inside(f.x, f.z); }
  }
  /* cars that want to go somewhere and stay within a metre for five seconds */
  const wants = S.bots.cmd; S.bots.cmd = p => { const c = wants.call(S.bots, p); if (CARS.includes(p.kind)) follow(p, hypot(c.mx, c.mz) > 0.3 && p.call !== 'wick'); else hold[p.slot] = null; return c; };
  function follow(p, want) {
    const q = (stuck[p.kind] ??= { n: 0, secs: 0, all: 0, where: [] }); q.all += DT; let h = hold[p.slot]; if (want && (!h || h.kind !== p.kind || hypot(p.x - h.x, p.z - h.z) > 1)) h = hold[p.slot] = { kind: p.kind, x: p.x, z: p.z, t: s.tick, seen: s.tick, told: false }; if (!h) return; if (!want) { if (s.tick - h.seen > 10) hold[p.slot] = null; return; }
    h.seen = s.tick; if (s.tick - h.t < STUCK) return; q.secs += DT; if (!h.told) { h.told = true; q.n++; if (q.where.length < 12) q.where.push([round(s.time), round(p.x), round(p.z)]); }
  }
  const t0 = performance.now();
  while (s.phase !== 'dawn' && s.phase !== 'lost' && s.tick < 14000 && !(waves && (s.wave > waves || (s.wave === waves && s.phase === 'lull')))) {
    sim.step(); for (const e of sim.drainEvents()) if (e.t === 'kind') { born[e.slot] = s.tick; last.delete('p' + e.slot); }
    if (s.tick % EVERY === 0) {
      for (const p of s.players) { if (p.down) { last.delete('p' + p.slot); continue; } const id = 'p' + p.slot, landed = s.tick - born[p.slot] <= LAND; if (p.kind !== 'wick') { look(p.kind, id, p.x, p.z, p.ry, p.y, boxes(p.kind, opt.sys ?? p.arsenal), true, landed); continue; } const o = last.get(id); look('wick', id, p.x, p.z, o && hypot(p.x - o.x, p.z - o.z) > 0.4 ? p.ry : p.aim, 0, men, true, landed); }       // on the march the squad faces the way it goes, else the way it aims (unit-anim.js)
      for (const f of s.foes) { const id = modelOf[f.type]?.(L.id); if (id && f.hp > 0) look(id.slice(4), 'f' + f.id, f.x, f.z, f.ry, 0, BOX[id], false, false); }
    }
    if (s.tick % SWARM === 0) crowd();
  }
  for (const r of Object.values(rows)) for (const o of r.worst) for (const k of ['deep', 't', 'x', 'z', 'ry']) o[k] = round(o[k] * 100) / 100;
  for (const q of Object.values(stuck)) { q.secs = round(q.secs); q.all = round(q.all); } for (const k in swarm) swarm[k] = round(swarm[k] * 10) / 10;
  return { rules: RULES, ...(opt.sys && { sys: opt.sys }), waves, end: s.phase, wave: s.wave, secs: round(s.time), took: round((performance.now() - t0) / 100) / 10, rows, swarm, stuck };
}
/** One word for the rules a match was played with: files of matches under different ones are told apart. */
const RULES = (() => { const h = createHash('md5'); for (const d of ['src/sim/', 'src/shared/', 'src/shared/city/', 'src/ruin/']) for (const f of readdirSync(at(d)).filter(f => f.endsWith('.js')).sort()) h.update(readFileSync(at(d + f))); return h.digest('hex').slice(0, 8); })();

/* ---------------- the table ---------------- */
const pct = (a, n) => (n ? (a / n * 100).toFixed(a && a / n < 0.0995 ? 2 : 1) + '%' : '-'), wide = s => [...String(s)].reduce((n, c) => n + (c.charCodeAt(0) > 255 ? 2 : 1), 0), left = (s, w) => s + ' '.repeat(max(0, w - wide(s))), right = (s, w) => ' '.repeat(max(0, w - wide(s))) + s;
function sum(list) {
  const rows = {}; for (const m of list) for (const [k, r] of Object.entries(m.rows)) { const o = (rows[k] ??= { n: 0, over: [0, 0, 0], deep: 0, why: {}, allowed: { over: [0, 0, 0], deep: 0 } }); o.n += r.n; for (const [a, b] of [[o, r], [o.allowed, r.allowed]]) { b.over.forEach((v, i) => { a.over[i] += v; }); a.deep = max(a.deep, b.deep); } for (const [w, [a, b]] of Object.entries(r.why)) { const q = (o.why[w] ??= [0, 0]); q[0] += a; q[1] += b; } } return rows;
}
function report(maps, limit, who) {
  const bad = [], line = (...c) => console.log(left(c[0], 11) + left(c[1], 15) + c.slice(2, 7).map((v, i) => right(v, [9, 9, 9, 9, 8][i])).join('') + '  ' + c[7]);
  line('地图', '单位', '取样', '>0.2米', '>0.5米', '>1米', '最深', '最常见的情形（占超过 0.5 米的份额；都没超过时按 0.2 米）');
  for (const id of MAP_IDS.filter(id => maps[id])) { const rows = sum(Object.values(maps[id])); for (const k of [...KINDS, ...FOE]) { const r = rows[k]; if (!r) continue;
    const j = r.over[1] ? 1 : 0, tot = r.over[j], top = Object.entries(r.why).filter(w => w[1][j]).sort((a, b) => b[1][j] - a[1][j]).slice(0, 3).map(([w, v]) => `${w} ${(v[j] / tot * 100).toFixed(0)}%`).join('，'); line(id, NAME[k], r.n, ...r.over.map(v => pct(v, r.n)), r.deep.toFixed(2), top || '-'); if (limit !== null && (!who || who.includes(k)) && r.over[1] / r.n > limit) bad.push(`${id} ${NAME[k]} ${pct(r.over[1], r.n)}`); } }
  console.log('\n规则允许、不算进上表的：我方翻过内线关口和临时路障'); for (const id of MAP_IDS.filter(id => maps[id])) { const t = Object.entries(sum(Object.values(maps[id]))).filter(([, r]) => r.allowed.over[1]).map(([k, r]) => `${NAME[k]} >0.5米 ${pct(r.allowed.over[1], r.n)}`); console.log(`  ${id}: ${t.join('，') || '没有'}`); }
  console.log('\n尸群（每 5 秒一次，按身体数）和狗'); for (const id of MAP_IDS.filter(id => maps[id])) { const q = Object.values(maps[id]).reduce((a, m) => { for (const k in m.swarm) a[k] = (a[k] ?? 0) + m.swarm[k]; return a; }, {}); console.log(`  ${id}: 站在实心格子里 ${pct(q.solid, q.bodies)}；街道格子被楼占去一角、平摊开会落在楼里的 ${pct(q.edge, q.bodies)}；狗的中心在楼里 ${q.dogs ? pct(q.dogsIn, q.dogs) : '（没有狗）'}`); }
  console.log('\n电脑车辆想走却 5 秒没动（1 米以内）'); for (const id of MAP_IDS.filter(id => maps[id])) { const l = Object.values(maps[id]), t = CARS.map(k => l.reduce((a, m) => { const q = m.stuck[k]; if (q) { a.n += q.n; a.secs += q.secs; a.all += q.all; } return a; }, { k, n: 0, secs: 0, all: 0 })).filter(a => a.all), n = t.reduce((a, o) => a + o.n, 0); console.log(`  ${id}: 每局 ${(n / l.length).toFixed(1)} 次；${t.map(a => `${NAME[a.k]} ${a.n} 次、共 ${a.secs} 秒，占它在场时间 ${pct(a.secs, a.all)}`).join('；')}`); }
  console.log(''); for (const id of MAP_IDS.filter(id => maps[id])) { const e = Object.entries(maps[id]); console.log(`${id}: ${e.length} 局，种子 ${e.map(([s, m]) => `${s}(${m.end === 'dawn' ? '赢' : m.end === 'lost' ? '输' : '到'}·第${m.wave}波)`).join(' ')}`); }
  const rules = new Set(Object.values(maps).flatMap(m => Object.values(m).map(o => o.rules))); if (rules.size > 1) console.log(`注意：这些局不是用同一版规则打的（${[...rules].join('、')}）`); const sys = new Set(Object.values(maps).flatMap(m => Object.values(m).map(o => o.sys ?? '各人自己的'))); if (sys.size > 1 || !sys.has('各人自己的')) console.log(`${sys.size > 1 ? '注意：这些局的车不是用同一套型号的外廓量的' : '所有车都按这一型的外廓量'}（${[...sys].join('、')}）`); if (limit !== null) console.log(bad.length ? `没过 --max ${limit}：${bad.join('；')}` : `过了 --max ${limit}`); return bad.length;
}

/* ---------------- command line ---------------- */
const wrong = why => { console.error(`clip-check: ${why}\n\n${readFileSync(new URL(import.meta.url), 'utf8').split('\nimport ')[0].replace(/^\/\/ ?/gm, '')}`); process.exit(2); }, opt = {}, argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) { const k = argv[i].replace(/^--/, ''); if (k === 'help') wrong('help'); if (k === 'sizes') { opt.sizes = true; continue; } if (!argv[i].startsWith('--') || !['city', 'seeds', 'waves', 'json', 'show', 'max', 'who', 'minutes', 'sys'].includes(k) || argv[i + 1] === undefined) wrong(`what is ${argv[i]}`); opt[k] = argv[++i]; }
if (opt.sys && !['cn', 'us', 'ru'].includes(opt.sys)) wrong(`--sys ${opt.sys}`);
const number = (k, d) => { if (opt[k] === undefined) return d; const v = Number(opt[k]); if (!(v >= 0)) wrong(`--${k} needs a number`); return v; }, limit = number('max', null), waves = number('waves', 0), minutes = number('minutes', 4.5), who = opt.who?.split(',').flatMap(k => GROUP[k] ?? (NAME[k] ? [k] : wrong(`--who ${k}`))) ?? null;
if (opt.sizes) await sizes(); if (opt.show) process.exit(report(JSON.parse(readFileSync(opt.show, 'utf8')).maps, limit, who) ? 1 : 0);
const cities = (opt.city ?? MAP_IDS.join(',')).split(',').map(c => mapId(c) ?? wrong(`no such map: ${c}`)), m = /^(\d+)(?:-(\d+))?$/.exec(opt.seeds ?? '6') ?? wrong('--seeds 6 or --seeds 3-8'), from = m[2] ? +m[1] : 1, to = +(m[2] ?? m[1]), begun = performance.now(), mine = {}; let missing = 0;
const keep = () => { if (!opt.json) return; const old = existsSync(opt.json) ? JSON.parse(readFileSync(opt.json, 'utf8')) : { maps: {} }; for (const id in mine) old.maps[id] = { ...old.maps[id], ...mine[id] }; old.what = 'tools/clip-check.mjs'; old.boxes = BOX; mkdirSync(dirname(opt.json), { recursive: true }); writeFileSync(opt.json, JSON.stringify(old)); };
for (const id of cities) for (let seed = from; seed <= to; seed++) { if (performance.now() - begun > minutes * 60000) { missing++; console.error(`no time left for ${id} seed ${seed}`); continue; } const r = (mine[id] ??= {})[seed] = play(id, seed, waves); console.error(`${id} seed ${seed}: ${r.end}, wave ${r.wave}, ${r.took} s`); keep(); }
const failed = report(mine, limit, who); process.exit(missing ? 3 : failed ? 1 : 0);
