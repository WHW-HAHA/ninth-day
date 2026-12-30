// One match. Runs the same in Node and in the browser; all randomness comes from the seed.
import { layoutOf } from '../shared/layout.js';
import { Sight } from '../shared/sight.js';
import { DT, PLAYERS, MATCH, HORDE, GATE, LINES, ZONE, TOWER_HP, RESPAWN, REGEN, RUN, UNITS, KINDS, UPGRADES, FOES, SCORE, BOTS, AUTO, BULLET, WAVES, SIGHT, CITY, ARSENALS, arsenalOf, SUPPORT } from '../shared/constants.js';
import { FED, unitOf } from '../shared/federations.js';
import { moveUnit, landing, berth, middle } from './units.js';
import { Field, towerField } from './field.js';
import { createLines, innerDown, linesOf } from './lines.js';
import { createDirector } from './director.js';
import { stepFoes } from './foes.js';
import { createBeasts, chief } from './beasts.js';
import { fire, ability, drop, stepBlasts } from './weapons.js';
import { stock, derive, silence, stepDepots, createKinds } from './supply.js';
import { createCrates } from './crates.js';
import { createSkills } from './skills.js';
import { createBots } from './bots.js';
import { createBeams } from './beams.js';
import { createSupport } from './support.js';
import { Ground, createRuin } from './ruin.js';
import { createTeach, isLesson } from './teach.js';
import { createTrial, TRIAL } from './trial.js';
import { TEACH } from '../shared/constants.js';

const NAMES = ['Ash', 'Birch', 'Cedar', 'Dune', 'Ember', 'Flint', 'Gale', 'Heron', 'Iris', 'Jade', 'Kite', 'Lark', 'Moss', 'Nettle', 'Onyx', 'Pike', 'Quill', 'Reed', 'Sable', 'Thorn', 'Umber', 'Vale', 'Wren', 'Yarrow', 'Zinc', 'Brook', 'Clover', 'Drift', 'Fern', 'Slate'];
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const IDLE = () => ({ mx: 0, mz: 0, ax: 0, az: 0, ability: false, run: false, manual: false, wide: false, hold: false, day: false, ping: 0, pick: 0 });

/** city: an id from shared/layout.js; without one, the city this page or process has chosen (useCity), else Block 8. teach: the lesson there (teach.js), nothing on any other map; trial: everything can be called there (trial.js), from the start or, with teach, once the lesson is done. */
export function createSim({ seed = 1, players = PLAYERS, difficulty = 1, botSkill = BOTS.skillNormal, city, ruins = true, sea = true, teach = false, trial = false } = {}) {
  const L = new Ground(layoutOf(city)).V, rand = rng(seed),        // a map of this match's own: houses can fall on it (C.27)
     field = new Field(L), T = towerField(L);
  teach = isLesson(L, teach); trial = isLesson(L, trial); if (teach) { difficulty = TEACH.difficulty; ruins = trial; }
  const state = {
    tick: 0, time: 0, phase: 'muster', wave: 0, phaseT: 0, phaseLen: (!teach && CITY[L.id]?.muster) || MATCH.muster, seed, difficulty,
    field: { walkers: field.walkers, runners: field.runners, flow: null, flowVersion: 0, drift: null, driftVersion: 0, hunted: null, haste: 1 },
    zones: L.zones.map(() => ({ light: 1, dark: false, relayProgress: 0, crowd: 0 })),
    gates: L.GATES.map(g => { const hp = GATE.hp * (L.lines ? LINES.hp[!g.line ? 0 : g.line === L.lines.length - 1 ? 2 : 1] : 1); return { hp, maxHp: hp, broken: false, hot: false, seal: 0, sealT: 0, ...(L.lines ? { firm: false } : {}) }; }),        // seal: who puts it up again, slot + 1, and sealT the seconds he still needs (C-097)
    crates: [],                                                        // set down by jeeps (crates.js): { id, slot, x, z, left, until }
    posts: [],                                                         // heaps across streets (lines.js): { id, slot, x, z, dir, hp, maxHp, cells }
    tower: { hp: TOWER_HP, maxHp: TOWER_HP, beam: 0, beams: [] },
    players: [], foes: [], depots: [], slots: {},
    flares: [],                                                        // { slot, x, z, r, until }: light over a place for everybody (skills.js); over the wire as the event `flare`
    stats: { spawned: 0, killed: 0, alive: 0, gatesBroken: 0, gatesRebuilt: 0, zonesLost: 0, zonesLit: 0, foesKilled: 0, deaths: 0, repaired: 0, bossGate: -1, bossInPlaza: false, bossHurt: 0 },
  };
  const S = { L, T, state, field, rand, tick: 0, events: [], blasts: [], offers: 0, priv: [], lines: L.depots.map(() => []), nextId: 1, hold: new Float32Array(L.zones.length), hurlT: 0, calm: false, done: false };
  const sight = S.sight = new Sight(L);                                // what the lamps show (GDD C.28), as of the start of the step
  /** May this unit pick somebody in cell c, or this elite, by itself: is he lit, or does the player play by day. */
  S.sees = (p, c) => sight.cell(c, S.priv[p.slot].cmd.day); S.spots = (p, f) => sight.foe(f, S.priv[p.slot].cmd.day) || Math.hypot(f.x - p.x, f.z - p.z) - FOES[f.type].r <= SIGHT.near;
  S.ev = e => { S.events.push(e); };
  S.say = (code, data = {}) => { const k = code + (data.gate ?? '') + '/' + (data.zone ?? ''); if ((said.get(k) ?? -1e9) > S.tick - 100) return; said.set(k, S.tick); S.ev({ t: 'callout', code, ...data }); };
  const said = new Map(), CALLED = new Set(Object.values(SUPPORT.kinds).map(k => k.w));       // what comes from outside earns score and no merit: else a good strike would pay for the next one

  /* ---- upgrades ---- */
  /** Product of the unit's picked upgrades for one stat; 1 when none applies. */
  S.up = (p, stat) => { const u = p.upgrades; let m = 1; if (u[0] >= 0) m *= UPGRADES[p.kind][0][u[0]][stat] ?? 1; if (u[1] >= 0) m *= UPGRADES[p.kind][1][u[1]][stat] ?? 1; return m; };
  const pick = (p, choice) => { const k = p.offer; if (k < 0 || (choice !== 0 && choice !== 1)) return; p.upgrades[k] = choice; p.offer = -1; const m = UNITS[p.kind].hp * S.up(p, 'hp'); p.hp += m - p.maxHp; p.maxHp = m; };
  /** Picks belong to the kind of unit they were made for. A unit that has not had one of them yet is asked when somebody first sits in it. */
  S.offer = k => { S.offers = k + 1; };
  const askPick = p => { const k = p.upgrades[0] < 0 ? 0 : p.upgrades[1] < 0 ? 1 : 2; if (k >= S.offers) return; p.offer = k; S.priv[p.slot].offerT = p.bot ? 2 + rand() * 6 : MATCH.offerTime; S.ev({ t: 'offer', slot: p.slot, pick: k, options: UPGRADES[p.kind][k].map(o => o.id) }); };

  /* ---- damage ---- */
  /** Up to n bodies in a circle. ok(cell): leave out what the weapon cannot get to. */
  S.kill = (x, z, r, n, slot, w, ok = null) => tally(field.cull(x, z, r, n, ok), x, z, r, slot, w);
  /** Bullets: only the row of people that stopped them. h: what stop() in weapons.js returned. */
  S.front = (h, half, n, slot, w) => { const { x, z, dx, dz } = h, d = BULLET.depth / 2; return tally(field.row(h.c, x, z, dx, dz, BULLET.depth, half, n), x + dx * d, z + dz * d, Math.max(d, half), slot, w); };
  /** Everybody inside. shapes: see wipe() in field.js. One event for each that hit somebody, as a circle: a strip is named by its middle and half its length; as: one for all of them together, { x, z, r }. */
  S.wipe = (shapes, slot, w, as = null) => { let sum = 0; const dead = field.wipe(shapes); if (as) sum = tally(dead.reduce((a, b) => a + b, 0), as.x, as.z, as.r, slot, w); else dead.forEach((n, i) => { const o = shapes[i], h = o.len / 2; sum += o.len ? tally(n, o.x + o.dx * h, o.z + o.dz * h, h, slot, w) : tally(n, o.x, o.z, o.r ?? 2.5, slot, w); }); if (S.soft) for (const f of state.foes) if (FOES[f.type].soft && f.hp > 0 && shapes.some(o => within(o, f))) S.hitFoe(f, f.maxHp, slot, w); return sum; };
  const within = (o, f) => { const x = f.x - o.x, z = f.z - o.z; if (o.c !== undefined) return Math.abs(x) <= 2.6 && Math.abs(z) <= 2.6; if (o.r !== undefined) return Math.hypot(x, z) <= o.r + 0.6; const t = x * o.dx + z * o.dz; return t >= -0.6 && t <= o.len + 0.6 && Math.abs(x * o.dz - z * o.dx) <= o.half + 0.6; };
  /** Score for everything; merit, which buys heavy units, for what a squad does on foot, and for work whoever does it. */
  S.earn = (p, n, work = false) => { p.score += n; if (work || p.kind === 'wick') p.merit += n; };
  const tally = (dead, x, z, r, slot, w) => {
    if (dead <= 0) return 0;
    state.stats.killed += dead; const p = state.players[slot];
    if (p) { p.kills += dead; if (CALLED.has(w)) p.score += dead; else S.earn(p, dead); }
    if (dead > 0.05) S.ev({ t: 'kills', x, z, r, n: dead, slot, w }); return dead;
  };
  S.hitFoe = (f, dmg, slot, w = '') => {
    const F = FOES[f.type]; if (f.hp <= 0 || (f.type === 'siege' && slot === 255)) return; if (F.hide && BULLET.light.includes(w)) dmg *= F.hide; if (F.weak && f.state === 'halt') dmg *= F.weak; if (chief(f.type)) { let dark = 0; for (const z of state.zones) dark += z.dark; dmg *= (1 - F.gloom * dark / state.zones.length) * (state.stats.bossInPlaza ? F.shell : 1); }
    const d = Math.min(f.hp, dmg); f.hp -= d; const p = state.players[slot]; if (p) { if (CALLED.has(w)) p.score += d * SCORE.foe; else S.earn(p, d * SCORE.foe); p.foeDmg += d; } if (chief(f.type)) state.stats.bossHurt += d;
    if (f.hp <= 0) { if (p) p.elites++; state.stats.foesKilled++; S.ev({ t: 'foeDie', id: f.id, type: f.type, x: f.x, z: f.z, slot, ...(F.beast ? { w: w || 'cannon' } : {}) }); }        // a beast's end says by what: bullets lay it down, explosions throw it
  };
  S.hitFoes = (x, z, r, dmg, slot, ok = null, w = '') => { for (const f of state.foes) if (Math.hypot(f.x - x, f.z - z) < r + FOES[f.type].r && (!ok || ok(f))) S.hitFoe(f, dmg, slot, w); };
  S.hurt = (p, dmg) => {
    if (p.down || dmg <= 0 || S.priv[p.slot].guard > S.tick) return; if (p.kind === 'wick') dmg *= cover(p); p.hp -= dmg; S.priv[p.slot].hurtT = S.tick;
    if (p.hp <= 0) { p.hp = 0; p.down = true; p.respawnT = RESPAWN.time; p.heat = 0; p.supply = 0; p.run = false; p.deaths++; S.kinds.off(p, 'down'); drop(S, p); state.stats.deaths++; S.ev({ t: 'playerDown', slot: p.slot, x: p.x, z: p.z }); }
  };
  /** Beside an infantry carrier (C.36) a squad takes only that share of all damage. Two carriers cover no better than the better one of them. */
  const cover = p => { const G = UNITS.herd.guard; let k = 1; for (const o of state.players) if (o.kind === 'herd' && !o.down && Math.hypot(o.x - p.x, o.z - p.z) < G.r) k = Math.min(k, G.k * S.up(o, 'cover')); return k; };
  S.hitGate = (i, dmg) => {
    const g = state.gates[i]; if (g.broken || dmg <= 0) return; const before = g.hp; dmg = Math.min(dmg, before); g.hp = before - dmg;
    if (S.tick % 10 === 0 || dmg > 20) S.ev({ t: 'gateHit', gate: i, dmg, hp: g.hp });
    if (before > g.maxHp * GATE.low && g.hp <= g.maxHp * GATE.low) S.say('gateLow', { gate: i });
    if (g.hp <= 0) { g.hp = 0; g.broken = true; shut(i, false); state.stats.gatesBroken++; S.ev({ t: 'gateBreak', gate: i, x: L.GATES[i].x, z: L.GATES[i].z, ...(L.lines ? { line: L.GATES[i].line } : {}) }); S.say('gateBroken', { gate: i }); S.fort.broke(i); if (i >= L.outer) S.stale = true; }
  };
  S.hitTower = dmg => { const t = state.tower, b = t.hp / t.maxHp; t.hp = Math.max(0, t.hp - dmg); const a = t.hp / t.maxHp; if (b > 0.5 && a <= 0.5) S.say('towerHalf'); if (b > 0.2 && a <= 0.2) S.say('towerLow'); };
  S.dim = (i, dt) => { const z = state.zones[i]; if (z.dark) return false; z.light -= dt; if (S.hold[i] > 0) z.light = Math.max(0.1, z.light); if (z.light > 0) return false; z.light = 0; z.dark = true; S.hold[i] = ZONE.hold + 0.5; z.relayProgress = 0; state.stats.zonesLost++; S.ev({ t: 'zoneDark', zone: i }); S.say('zoneLost', { zone: i }); S.stale = true; return true; };
  const shut = (i, on) => { for (const c of L.gateCells[i].wall) field.shut[c] = on ? field.shut[c] | 1 : field.shut[c] & ~1; };

  /* ---- slots ---- */
  const place = (p, x, z, ry) => { p.x = x; p.z = z; p.y = UNITS[p.kind].y; p.ry = p.aim = ry; };
  const ready = p => { const q = S.priv[p.slot]; p.heat = 0; p.hot = false; p.stamina = 1; p.winded = p.run = false; q.t1 = q.t2 = q.t3 = q.busy = q.safe = 0; q.clock = -unitOf('wick', p.arsenal).main.stagger; q.tube = -9; q.ripple = null; };       // below zero: everybody has a full magazine
  /** Another kind on the spot, fresh from the factory, with the picks made for that kind. A big one that does not fit stands in the nearest street where it does. */
  S.refit = (p, kind) => {
    drop(S, p); p.call = ''; p.callT = 0; const own = S.priv[p.slot].picks; own[p.kind] = p.upgrades; p.kind = kind; p.upgrades = own[kind] ??= [-1, -1]; p.offer = -1; p.hp = p.maxHp = UNITS[kind].hp * S.up(p, 'hp'); p.y = UNITS[kind].y; p.cd = 0; S.bots?.forget(p); stock(p); ready(p);
    if (kind !== 'owl') { [p.x, p.z] = landing(L, p.x, p.z, UNITS[kind].r); p.ry = berth(L, kind, p.x, p.z, p.ry); }
  };
  /** A seat changes hands, and with it whose equipment it is: what is on board stays the same share of what fits. */
  const coat = (p, arsenal) => { const was = unitOf(p.kind, p.arsenal).load, now = unitOf(p.kind, arsenal).load; if (arsenal !== p.arsenal) S.skills?.clear(p); p.arsenal = arsenal; if (FED.live) for (const k in now) p[k] = Math.floor(p[k] * now[k] / (was[k] || 1) + 1e-6); };
  /** The middle of the block: every squad stands there when the match opens and when it is back on its feet, people and computer alike, each in a place of its own (middle() in units.js), facing its gate. Nobody is ever taken there because a seat changes hands (GD-228). */
  const home = p => { const G = L.GATES[p.gate], [x, z] = landing(L, ...spots[p.slot], UNITS[p.kind].r); place(p, x, z, Math.atan2(G.x - x, G.z - z)); };       // landing: a house may have come down there since
  const gateOf = s => Math.floor(s / 3) % L.outer, spots = middle(L, Array.from({ length: players }, (_, s) => gateOf(s)));
  for (let s = 0; s < players; s++) {
    const g = gateOf(s), kind = 'wick', hp = UNITS[kind].hp;
    const p = { slot: s, kind, arsenal: ARSENALS[s % 3], x: 0, z: 0, y: 0, ry: 0, aim: 0, aimR: 30, hp, maxHp: hp, down: false, respawnT: 0, cd: 0, heat: 0, hot: false, ammo: 0, spare: 0, belt: 0, charges: 0, reload: 0, beltT: 0, gat: 0, stance: 0, stanceT: 0, changing: 0, tend: 0, supply: 0, stamina: 1, winded: false, run: false, aimed: true, bot: true, name: NAMES[s % NAMES.length], gate: g, kills: 0, score: 0, merit: 0, call: '', callT: 0, foeDmg: 0, elites: 0, deaths: 0, upgrades: [-1, -1], offer: -1 };
    S.priv[s] = { cmd: IDLE(), drive: IDLE(), t1: 0, t2: 0, t3: 0, hurtT: -999, offerT: 0, pingT: 0, tap: false, speed: 0, safe: 0, busy: 0, clock: 0, sweep: 0, tube: -9, pace: 1, ripple: null, guard: 0, picks: {}, line: -1, sated: -1, part: new Float32Array(4) }; state.players.push(p); stock(p); ready(p); home(p);
  }
  for (let i = 0; i < L.GATES.length; i++) shut(i, true); if (L.lines) state.lines = linesOf(L, state.gates); S.fort = createLines(S, shut);
  S.soft = 0; if (CITY[L.id]?.beasts) createBeasts(S); createRuin(S, ruins); Object.defineProperty(state, 'ruin', { value: S.ruin.ruin, configurable: true });                              // not listed: whoever copies or prints the state does not want 25,600 heights
  const tide = () => { S.sea?.flow.into(field.flow); state.field.flow = field.flow; state.field.flowVersion = field.version; };      // the way of the people outside the wall goes into the same table
  const refreshFlow = () => { field.reroute(state.zones.map(z => z.dark), innerDown(L, state.gates), state.posts.length ? S.fort.cells() : null); tide(); S.stale = false; };
  const hunt = () => { field.hunt.update(state.players, state.gates, state.field); state.field.hunted = field.hunt.cells; state.field.drift = field.hunt.drift; state.field.driftVersion = field.hunt.version; };
  refreshFlow(); hunt(); sight.update(state);
  S.kinds = createKinds(S); createSkills(S); createSupport(S); createCrates(S); derive(state, L); S.teach = null; const open = () => createTrial(S, spots); if (teach) createTeach(S, trial ? open : null); else if (trial) { open(); state.phase = 'lull'; state.phaseLen = TRIAL.lull; }
  const director = createDirector(S), bots = S.bots = createBots(S, botSkill), beams = S.beams = createBeams(S); S.coming = director.coming; S.ahead = director.ahead; if (!sea) S.sea.on = false; else { S.sea.seed(); state.stats.alive = state.stats.spawned - state.stats.killed; tide(); }

  function stepPlayer(p) {
    const q = S.priv[p.slot], cmd = p.bot ? bots.cmd(p) : q.cmd;
    if (p.offer >= 0) { q.offerT -= DT; if (cmd.pick === 1 || cmd.pick === 2) pick(p, cmd.pick - 1); else if (q.offerT <= 0) pick(p, rand() < 0.5 ? 0 : 1); }
    else if (S.offers && !p.down && !p.call) askPick(p);
    if (cmd.ping >= 1 && cmd.ping <= 4 && S.tick > q.pingT) { q.pingT = S.tick + 15; S.ev({ t: 'ping', slot: p.slot, kind: cmd.ping | 0, x: p.x, z: p.z }); bots.heard(p, cmd.ping | 0); }
    if (!p.bot) { cmd.ping = 0; cmd.pick = 0; }
    if (p.down) { p.respawnT -= DT; if (p.respawnT <= 0) { p.down = false; p.respawnT = 0; if (p.kind !== 'wick') { const was = p.kind; S.refit(p, 'wick'); S.ev({ t: 'kind', slot: p.slot, kind: 'wick', was, by: p.slot }); } p.hp = p.maxHp; stock(p); ready(p); home(p); S.ev({ t: 'playerUp', slot: p.slot, x: p.x, z: p.z }); } q.tap = false; return; }
    S.kinds.turn(p); const out = p.call === 'wick';                    // the crew is getting out: nothing fires, nothing drives
    // A human unit takes the enemy its player points at. If there is none it finds its own, firing slower. cmd.manual: at the spot itself, whoever is there; the Gatling is steered the same way.
    let drive = cmd; q.hold = !p.bot && cmd.hold; q.pace = 1; p.aimed = true; const far = Math.hypot(cmd.ax, cmd.az), points = far > 0.1 && far < 1e4; if (!p.bot) {
      let t = null; if (cmd.manual || (points && p.gat > 0)) bots.forget(p); else { t = points ? bots.pointed(p, cmd.ax, cmd.az, cmd.wide) : null; if (!t) { t = bots.auto(p); p.aimed = false; q.pace = AUTO.pace; } }
      if (t) { drive = q.drive; drive.mx = cmd.mx; drive.mz = cmd.mz; drive.run = cmd.run; drive.ax = t.tx - p.x; drive.az = t.tz - p.z; }
    }
    const { x, z } = p; Object.assign(p, moveUnit(p, drive, DT, L)); q.speed = Math.hypot(p.x - x, p.z - z) / DT; q.safe = p.run ? RUN.holster : Math.max(0, q.safe - DT);
    p.cd = Math.max(0, p.cd - DT);
    if (p.kind === 'owl') { p.heat = Math.max(0, p.heat - unitOf('owl', p.arsenal).cool * DT); if (p.hot && p.heat < UNITS.owl.reset) p.hot = false; }
    if ((cmd.ability || q.tap) && !out && p.cd <= 0 && q.safe <= 1e-6 && p.gat <= 0) { if (!p.bot && points) { p.aim = Math.atan2(cmd.ax, cmd.az); p.aimR = Math.min(far, 360); } ability(S, p); }       // where the player points, not where the turret happens to be
    if (q.safe <= 1e-6 || p.run) q.tap = false;                        // a tap while the arms come up again still counts
    if (!out) { S.skills.step(p, cmd); fire(S, p, q); }
    if (p.kind !== 'owl') {                                            // the horde bites whoever stands in it
      let n = 0; const { land } = S.sea.map; field.around(p.x, p.z, 4, (c, d) => { if (!land[c]) n += (field.walkers[c] + field.runners[c]) * (d < 2.9 ? 1 : 0.25); });
      if (n > 0.3) S.hurt(p, Math.min(HORDE.biteMax, n * HORDE.bite) * (UNITS[p.kind].hide ?? 1) * DT);
    }
    if (p.kind !== 'wick' && S.tick - q.hurtT > REGEN.after / DT) p.hp = Math.min(p.maxHp, p.hp + p.maxHp * REGEN.rate * DT);
  }

  /** The medics (GDD C.26). Each looks after his own squad, and besides after every other wounded squad near him; a squad gets that help once, however many medics stand around it. p.tend: whom to show him with, slot + 1. */
  const own = [], helped = new Uint8Array(players);
  function stepMedics() {
    const M = UNITS.wick.medic; own.length = 0; helped.fill(0); for (const p of state.players) { p.tend = 0; if (p.kind === 'wick' && !p.down) { if (!p.run) own.push(p); } else helped[p.slot] = 1; }
    const hurt = p => p.hp < p.maxHp - 1e-6, mend = (p, rate) => { p.hp = Math.min(p.maxHp, p.hp + p.maxHp * rate * DT); }, sick = state.players.filter(p => !helped[p.slot] && hurt(p)); if (!sick.length) return;
    for (const m of own) {
      if (hurt(m)) m.tend = m.slot + 1; let worst = 1;
      for (const p of sick) if (p !== m && Math.hypot(p.x - m.x, p.z - m.z) <= M.range) { helped[p.slot] = 1; const h = p.hp / p.maxHp; if (!hurt(m) && h < worst) { worst = h; m.tend = p.slot + 1; } }
    }
    for (const p of sick) mend(p, (helped[p.slot] ? M.help : 0) + (p.run ? 0 : S.tick - S.priv[p.slot].hurtT <= M.after / DT ? M.hit : M.calm));
  }

  /** Over the heap: a packed row in front of a barricade that holds sends a few over it. heap: seconds it has been packed; event `climb`: n bodies (three times as many on the page) come down at x, z. */
  const heap = new Float32Array(L.GATES.length); S.piled = i => heap[i] >= HORDE.climb.after;       // piled: is the heap before barricade i high enough to run up
  function climb(i, n) {
    const K = HORDE.climb; if (n < (heap[i] >= K.after ? K.thin : K.pack) || state.gates[i].broken) { heap[i] = 0; return; } heap[i] += DT; if (heap[i] < K.after || (S.tick + i) % 10) return;
    const wall = L.gateCells[i].wall, { walkers: W, runners: R, route } = field, over = wall.filter(c => { const t = route.nb[c * 3]; return t >= 0 && !field.shut[t]; }); if (!over.length) return;
    const to = route.nb[over[Math.floor(rand() * over.length)] * 3]; let want = Math.min(K.rate, HORDE.cap - W[to] - R[to]), got = 0; if (want <= 0) return;
    const row = L.gateCells[i].front; let all = 0; for (const c of row) all += W[c] + R[c]; const q = want / all; for (const c of row) { const w = W[c] * q, r = R[c] * q; W[c] -= w; R[c] -= r; W[to] += w; R[to] += r; got += w + r; }
    S.ev({ t: 'climb', gate: i, x: L.cellX(to), z: L.cellZ(to), n: got });
  }

  function stepGates() {
    const lull = S.calm;
    for (let i = 0; i < state.gates.length; i++) {
      const g = state.gates[i], G = L.GATES[i], C = L.gateCells[i]; if (!g.broken) { let n = 0; for (const c of C.front) n += field.walkers[c] + field.runners[c]; if (n > 0.5) S.hitGate(i, n * HORDE.gnaw * field.ebb * DT); climb(i, n / C.front.length); } else heap[i] = 0;
      if (g.hp >= g.maxHp) continue;
      let hands = 0; for (const p of state.players) { const U = unitOf(p.kind, p.arsenal); if (p.down || !U.repair || Math.hypot(p.x - G.x, p.z - G.z) > GATE.repairRange) continue; const calm = g.broken || state.phase === 'lull' || state.phase === 'muster' || !g.hot, h = calm || p.kind === 'wick' ? S.skills.lend(p, U.repair * S.up(p, 'repair'), G) : 0; hands += h; S.earn(p, h * GATE.repair * DT * SCORE.repair, true); }
      if (!hands) continue;
      if (g.broken && (field.count(G.x - G.d[0] * 5, G.z - G.d[1] * 5, GATE.clearR) > (lull ? GATE.lullClearN : GATE.clearN) || state.foes.some(f => !FOES[f.type].soft && Math.hypot(f.x - G.x, f.z - G.z) < 14))) continue;
      const add = Math.min(g.maxHp - g.hp, hands * (g.broken ? GATE.rebuild : GATE.repair) * (lull ? GATE.lull : 1) * DT); g.hp += add; state.stats.repaired += add; S.skills.mended(G, add / hands);
      if (g.broken && g.hp >= g.maxHp * GATE.sealAt) { g.broken = false; shut(i, true); if (i >= L.outer) S.stale = true; state.stats.gatesRebuilt++; S.ev({ t: 'gateRepaired', gate: i }); S.fort.sealed(i); }
    }
  }

  const crowd = new Float32Array(256), atBox = new Float32Array(state.zones.length);
  function stepZones() {
    const every = 5, dt = DT * every; if (S.tick % every) return;
    const lull = S.calm, most = lull ? ZONE.lullMax : ZONE.relightMax; crowd.fill(0); const { walkers: W, runners: R } = field, zone = L.grid.zone, out = L.grid.outside;
    for (const c of field.route.order) if (!out[c]) { const n = W[c] + R[c]; if (n > 0) crowd[zone[c]] += n; }
    state.zones.forEach((z, i) => {
      S.hold[i] = Math.max(0, S.hold[i] - dt);
      const o = L.zones[i], need = o.ring === 2 ? ZONE.crowdCore : ZONE.crowd, n = z.crowd = crowd[i]; atBox[i] = n > 1 ? field.count(o.relay[0], o.relay[1], ZONE.relayR) : 0;
      if (!z.dark) {
        const press = Math.max(n / need, atBox[i] / ZONE.relayCrowd);
        if (press >= 1) S.dim(i, dt * (lull ? ZONE.lullFall : 1) / ZONE.fall * Math.min(2, press)); else if (press < ZONE.calm) z.light = Math.min(1, z.light + dt / ZONE.recover);
        return;
      }
      let hands = 0; const who = [];
      if (n <= most) for (const p of state.players) { const U = unitOf(p.kind, p.arsenal); if (!p.down && U.relay && !(p.bot && S.teach?.spare === i) && Math.hypot(p.x - o.relay[0], p.z - o.relay[1]) < ZONE.relightR) { hands += S.skills.lend(p, U.relay * S.up(p, 'relay'), o); who.push(p); } }
      z.relayProgress = Math.max(0, Math.min(1, z.relayProgress + (hands ? Math.min(3, hands) * (lull ? ZONE.lull : 1) * dt / ZONE.relight : -dt / 6))); if (hands) S.skills.lamp(o, hands, 3, (lull ? ZONE.lull : 1) * dt / ZONE.relight, z.relayProgress >= 1 && S.hold[i] <= 0);
      if (z.relayProgress >= 1 && S.hold[i] <= 0) { z.dark = false; S.hold[i] = ZONE.hold; z.light = 1; z.relayProgress = 0; state.stats.zonesLit++; S.stale = true; for (const p of who) S.earn(p, SCORE.relight / who.length, true); S.ev({ t: 'zoneLit', zone: i, slot: who[0].slot }); }
    });
  }

  function step() {
    const s = state; S.tick = ++s.tick; s.time = s.tick * DT; S.ruin.step();
    if (S.done) { s.phaseT += DT; for (const p of s.players) if (!p.down) Object.assign(p, moveUnit(p, p.bot ? IDLE() : S.priv[p.slot].cmd, DT, L)); return; }       // epilogue: walk around, nothing fights
    director.step(); S.calm = s.phase === 'lull' || (s.phase === 'boss' && s.phaseT < MATCH.hush); field.lull = S.calm ? HORDE.lullToll : 1; field.toll = 1 + HORDE.glare * s.zones.reduce((n, z) => n + z.dark, 0) / s.zones.length; field.ebb = S.calm ? HORDE.ebb : 1; s.field.haste = field.haste = WAVES.pace[Math.max(0, Math.min(MATCH.waves, s.wave) - 1)] * (L.lines ? 1 + LINES.haste * (1 - silence(s, L)) : 1);
    clearVehicles(); S.kinds.step(); sight.update(s); S.skills.tick(); S.support.step(); S.fort.turn();
    bots.step(); beams.step();
    for (const p of s.players) stepPlayer(p);
    stepDepots(S); S.crates.step(); stepBlasts(S); S.support.land(); stepFoes(S); stepMedics();
    if (S.stale) refreshFlow();
    if (s.tick % HORDE.hunt.every === 1) hunt();
    field.step(s.tick); if (S.sea.step()) { field.version++; tide(); } state.field.sea = S.sea.coarse;
    stepGates(); S.fort.step(); stepZones();
    let n = 0; for (const c of field.foot) n += field.walkers[c] + field.runners[c]; if (n > 0.5) S.hitTower(n * HORDE.tower * DT);
    if (s.phase === 'boss' && s.phaseT > MATCH.bossMax) S.hitTower(TOWER_HP * MATCH.burn * DT);
    derive(s, L); s.stats.alive = s.stats.spawned - s.stats.killed;
    if (s.tower.hp <= 0) end('lost'); else if ((s.phase === 'boss' && S.boss && S.boss.hp <= 0) || S.teach?.won) end('dawn');
    S.teach?.step();
  }
  let parked = [];
  function clearVehicles() {                                           // an anvil's hull plugs the cells it stands on
    for (const c of parked) field.shut[c] &= ~2; parked = [];
    for (const p of state.players) if (p.kind === 'anvil' && !p.down) field.around(p.x, p.z, UNITS.anvil.block - 2, c => { field.shut[c] |= 2; parked.push(c); });
  }
  const end = phase => { state.phase = phase; state.phaseT = 0; state.phaseLen = 0; S.done = true; S.support.clear(); S.fort.clear(); S.crates.clear(); for (const g of state.gates) g.hot = g.next = false; if (S.stale) refreshFlow(); field.finish(); S.sea.finish(); field.version++; tide(); /* nobody steps from here on: what was still being worked out is finished now (TECH-048) */ for (const p of state.players) { drop(S, p); p.supply = p.tend = 0; p.call = ''; p.callT = 0; } derive(state, L); S.ev({ t: phase }); };

  return {
    state, step, city: L.id, layout: L,
    drainEvents() { const e = S.events; S.events = []; return e; },
    /** A human takes over a slot as it stands: place, unit, ammunition and merit. Nobody brings a kind along: heavy units are called in during the match. */
    join(slot, { name, arsenal } = {}) { const p = state.players[slot]; if (!p) return false; p.bot = false; coat(p, arsenalOf(arsenal)); bots.reset(p); if (name) p.name = String(name).slice(0, 16); if (S.teach?.sit) { S.teach.sit(p); if (!state.tick) home(p); } S.priv[slot].cmd = IDLE(); derive(state, L); return true; },
    /** The computer plays on. arsenal: whose equipment it stays, for a seat that is still somebody's (room.js); without one it is dealt by the seat again. */
    leave(slot, { arsenal } = {}) { const p = state.players[slot]; if (!p) return false; p.bot = true; p.name = NAMES[slot % NAMES.length]; coat(p, ARSENALS.includes(arsenal) ? arsenal : ARSENALS[slot % 3]); S.priv[slot].cmd = IDLE(); bots.reset(p); derive(state, L); return true; },
    /** Latest command wins; taps (ability, ping, pick, kind, support, fort) are latched so that a short press between two steps still counts. */
    input(slot, cmd) {
      const q = S.priv[slot], p = state.players[slot]; if (!q || !p || p.bot || !cmd) return; const c = q.cmd; if (S.teach) cmd = S.teach.sift(slot, cmd);
      c.mx = +cmd.mx || 0; c.mz = +cmd.mz || 0; c.ax = +cmd.ax || 0; c.az = +cmd.az || 0; c.ability = !!cmd.ability; c.run = !!cmd.run; c.manual = !!cmd.manual; c.wide = !!cmd.wide; c.hold = !!cmd.hold; if (cmd.day !== undefined) c.day = !!cmd.day; if (cmd.ability) q.tap = true;
      if (cmd.ping >= 1 && cmd.ping <= 4) c.ping = cmd.ping | 0; if (cmd.pick === 1 || cmd.pick === 2) c.pick = cmd.pick; if (KINDS.includes(cmd.kind)) S.kinds.ask(slot, cmd.kind); if (cmd.support) S.support.ask(slot, cmd.support); if (cmd.fort === 'seal' || cmd.fort === 'block') S.fort.ask(slot, cmd.fort);
    },
    fieldTotal: () => field.total(),
    debug: S,
  };
}
export { moveUnit };
