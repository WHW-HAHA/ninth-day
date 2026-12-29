// The test ground: the real match with the waves switched off, one player, and a horde that is as big and as strong as the panel says.
// Works from outside on the running simulation (window.__sim().debug), so what is tried here is exactly the code of the game.
import { FOES, UNITS, MERIT, ARSENALS } from '../shared/constants.js';
import { spawnFoe } from '../sim/foes.js';
import { createBeasts, chief } from '../sim/beasts.js';
import { STORES } from '../sim/supply.js';
import { navField } from '../sim/field.js';
import { clear as straight } from '../sim/weapons.js';
import { landing } from '../sim/units.js';
import { layout } from '../shared/layout.js';

export const DRAWN = 3;                                                  // one body in the rules is drawn as three (CROWD_X in game/horde.js); the panel counts drawn ones
export const DEFAULTS = { kind: 'wick', arsenal: 'cn', kin: 'mixed', n: 300, tough: 1, bite: 1, speed: 1, runners: 0.15, from: 'front', far: 45, still: false, refill: true, god: true, ammo: true, cd: true, safe: true, dark: false, gate: 'open', mates: [], order: 'follow', seen: false, ruins: true };
const GATE = 1, ROW = layout.grid.n, C = ROW * ROW;                                           // the north road: straight, wide, houses on both sides

export function createGround(set) {
  const sim = window.__sim(), S = sim.debug, { L, state, field } = S, me = window.__info().me, p = state.players[me], zero = new Int8Array(C * 2);
  const G = L.GATES[GATE], stats = { rate: 0, mates: 0, near: Infinity, hit: 0, alive: 0 }, log = []; let full = null, was = '', still = null, topT = 0;

  state.difficulty = 0;                                                  // the first wave is already planned when the panel arrives: nobody comes of it
  S.sea?.clear();                                                        // nor of the crowd outside the wall (C-101): here the panel says how many there are
  const mine = new Set();                                                // the special ones I asked for
  /* ---- only me, and the computer squads I called in (mates: { q, full, was, hold, cmd, goes }) ---- */
  let mates = []; const mateOf = q => mates.find(m => m.q === q);
  const alone = () => { for (const q of state.players) if (q !== p && !mateOf(q)) { q.down = true; q.respawnT = 1e9; q.x = q.z = 2000; q.ammo = q.charges = 0; } };

  /* ---- how strong they are ---- */
  const step = field.step, take = field.take, hurt = S.hurt, hitGate = S.hitGate;
  field.step = function (tick) { if (set.still) return; this.haste *= set.speed; state.field.haste = this.haste; step.call(this, tick); };
  field.take = function (avail, n, share) { return take.call(this, avail, n / set.tough, share / set.tough); };            // bullets; explosions still kill everybody inside, that is the rule of the game
  S.hurt = (q, dmg) => { if (!((q === p || mateOf(q)) && set.god)) hurt(q, dmg * set.bite); };
  S.hitGate = (i, dmg) => { if (!set.safe || dmg > 1e6) hitGate(i, dmg); };

  /* ---- where they come from ---- */
  const open = (x, z) => { const d = Math.hypot(x - p.x, z - p.z), n = Math.ceil(d / 3); for (let i = 1; i < n; i++) { const c = L.cellOf(p.x + (x - p.x) * i / n, p.z + (z - p.z) * i / n); if (c < 0 || !L.grid.walk[c]) return false; } return true; };
  function places() {                                                    // the nearest free ground at the wanted distance first, then further out
    const list = [], out = set.from === 'round', ax = set.from === 'aim' ? Math.sin(p.aim) : G.d[0], az = set.from === 'aim' ? Math.cos(p.aim) : G.d[1];
    field.around(p.x, p.z, set.far + 90, (c, d) => { if (!L.grid.walk[c] || field.shut[c] || d < set.far) return; const x = L.cellX(c), z = L.cellZ(c); if (!out && ((x - p.x) * ax + (z - p.z) * az) / d < 0.86) return; list.push({ c, d, seen: open(x, z) }); });
    return list.sort((a, b) => (b.seen - a.seen) || a.d - b.d);
  }
  function add(n) {
    let left = n; for (const pack of [5, 9, 14]) for (const o of places()) { if (left <= 0) return; const q = Math.min(left, pack - field.walkers[o.c] - field.runners[o.c]); if (q <= 0) continue; field.walkers[o.c] += q * (1 - set.runners); field.runners[o.c] += q * set.runners; state.stats.spawned += q; left -= q; }
  }
  function clear() { field.walkers.fill(0); field.runners.fill(0); state.foes.length = 0; S.beasts?.clear(); S.blasts.length = 0; }
  function trim() { for (let c = 0; c < C; c++) if (field.walkers[c] + field.runners[c] > 0 && Math.hypot(L.cellX(c) - p.x, L.cellZ(c) - p.z) > set.far + 130) field.walkers[c] = field.runners[c] = 0; }           // whoever was left behind does not count
  function thin(n) { const k = n / field.total(); if (k < 1) for (let c = 0; c < C; c++) { field.walkers[c] *= k; field.runners[c] *= k; } }
  function elite(type) { if (FOES[type].beast) S.beasts ?? createBeasts(S); if (type === 'dog' || type === 'charger') return beasts(type, type === 'dog' ? 14 : 1); const o = places().find(o => o.seen && (!chief(type) || L.unitFree(L.cellX(o.c), L.cellZ(o.c), 6))) ?? places()[0]; if (!o) return; const f = spawnFoe(S, type, GATE, set.tough); mine.add(f.id); f.x = L.cellX(o.c); f.z = L.cellZ(o.c); f.ry = Math.atan2(p.x - f.x, p.z - f.z); }

  /** A pack or a herd (C-092). Block 8 has none of its own, so the rules for them are brought in with the first one. */
  function beasts(type, n) {
    const o = places().find(o => o.seen && o.d > 28) ?? places()[0]; if (!o) return; const was = new Set(state.foes); S.beasts[type === 'dog' ? 'pack' : 'herd'](GATE, n); const x = L.cellX(o.c), z = L.cellZ(o.c); let k = 0;
    for (const f of state.foes) if (!was.has(f)) { const a = k * 2.4, r = Math.sqrt(k++) * 1.5, X = x + Math.sin(a) * r, Z = z + Math.cos(a) * r, free = L.grid.walk[L.cellOf(X, Z)]; mine.add(f.id); f.x = free ? X : x; f.z = free ? Z : z; f.ry = Math.atan2(p.x - f.x, p.z - f.z); f.hp *= set.tough; f.maxHp *= set.tough; }
  }

  /* ---- the ground itself ---- */
  function gate() {
    state.gates.forEach((g, i) => { const wide = i === GATE && set.gate === 'open'; g.hot = false; if (i === GATE && set.gate === 'fallen') { if (g.broken && !g.seal) g.hp = 0; return; } if (wide) { g.hp = 0; g.broken = true; } else if (set.safe || g.broken) { g.hp = g.maxHp; g.broken = false; } for (const c of L.gateCells[i].wall) field.shut[c] = wide ? field.shut[c] & ~1 : field.shut[c] | 1; });
  }
  /** C-097: the gate falls as in a match and stays down until somebody seals it; after that it stands, until it is broken again. */
  function breach() { set.gate = 'fallen'; if (!state.gates[GATE].broken) hitGate(GATE, 1e9); }
  function mend() { state.zones.forEach(z => { z.light = set.dark ? 0 : 1; if (z.dark !== set.dark) { z.dark = set.dark; S.stale = true; } }); if (set.safe) state.tower.hp = state.tower.maxHp; }      // set.dark: every street lamp in town is out, as in a lost neighbourhood
  /** Everybody on my side is wounded down to this share of his health, to see who lies down and the medic at work. */
  function wound(share) { for (const q of [p, ...mates.map(m => m.q)]) if (!q.down) { q.hp = Math.min(q.hp, q.maxHp * share); S.priv[q.slot].hurtT = state.tick; } }
  /** In a city: the middle of a narrow street with room for a squad, not next to the plaza. */
  function lane() { let best = null, m = 0; for (const r of L.roads) if (r.half < 6) for (let i = 0; i + 1 < r.pts.length; i++) { const [a, b] = [r.pts[i], r.pts[i + 1]], x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = Math.hypot(x - L.TOWER.x, z - L.TOWER.z); if (d > 90 && d < 230 && l > m && L.unitFree(x, z, 2.4)) { m = l; best = [x, z]; } } return best ?? [G.x - G.d[0] * 60, G.z - G.d[1] * 60]; }
  const SPOTS = { road: [G.x - G.d[0] * 34, G.z - G.d[1] * 34], tower: [L.TOWER.x + 4, L.TOWER.z - 30], depot: [L.depots[1].x, L.depots[1].z + 2], side: L.free ? lane() : [70, -100] };      // side: a street the lighthouse's light does not run along
  const tall = L.buildings.filter(b => Math.hypot((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2) < 150).reduce((a, b) => (b.h > a.h ? b : a));
  for (const [x, z] of [[tall.x1 + 6, (tall.z0 + tall.z1) / 2], [tall.x0 - 6, (tall.z0 + tall.z1) / 2], [(tall.x0 + tall.x1) / 2, tall.z1 + 6], [(tall.x0 + tall.x1) / 2, tall.z0 - 6]]) if (!SPOTS.tall && L.unitFree(x, z, 2.4)) SPOTS.tall = [x, z];
  if (!SPOTS.tall) SPOTS.tall = landing(L, (tall.x0 + tall.x1) / 2, tall.z1 + 8, 2.4);
  const front = S.ruin.stand(SPOTS.road); if (front) SPOTS.house = [front.x, front.z, front.a];                         // before a house that can come down (C-083)
  function ruins(on = set.ruins) { if (S.ruin.on && !on) S.ruin.reset(); S.ruin.on = on; }                                       // C-083: may houses fall
  function go(name) { const s = SPOTS[name]; if (!s) return; ruins(); if (name === 'house') S.ruin.reset(); [p.x, p.z] = s; p.ry = p.aim = s[2] ?? Math.atan2(G.d[0], G.d[1]); mates.forEach((m, i) => { if (!m.q.down) { [m.q.x, m.q.z] = beside(i, m.q.kind); m.hold = [m.q.x, m.q.z]; } }); clear(); fill(); }
  function kind(k) { if (p.down) { p.down = false; p.respawnT = 0; } if (p.kind !== k) { const { x, z } = p; S.refit(p, k); if (k === 'owl') { p.x = x; p.z = z; } } full = Object.fromEntries(STORES.map(s => [s, p[s]])); was = k; p.hp = p.maxHp; }
  const merit = (n = Math.max(...Object.values(MERIT.price))) => { p.merit = n; };      // in bodies, like the rules; the page shows three times as much
  function fill() { const want = set.n / DRAWN, now = field.total(); if (now > want) thin(want); else add(want - now); }

  /* ---- computer squads: they stay with me and shoot what they see, with the eyes and the weapons of the game's own computer players ---- */
  const NB = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  /** Place number i around me: rings of six, on open ground I can see. */
  function beside(i, kind) {
    const r = UNITS[kind].r, R = 9.5 * (1 + Math.floor(i / 6)), a0 = (i % 6 + 0.5) / 6 * Math.PI * 2; if (kind === 'owl') return [p.x + Math.sin(a0) * (R + 5), p.z + Math.cos(a0) * (R + 5)];
    for (const k of [1, 0.75, 1.3, 1.7]) for (const t of [0, 0.35, -0.35, 0.7, -0.7]) { const x = p.x + Math.sin(a0 + t) * R * k, z = p.z + Math.cos(a0 + t) * R * k; if (L.unitFree(x, z, r) && straight(L, p.x, p.z, x, z)) return [x, z]; }
    return landing(L, p.x, p.z, r);
  }
  function call(kind) {
    const q = state.players.find(q => q !== p && !mateOf(q)); if (!q) return; const m = { q, full: null, was: kind, hold: null, goes: false, cmd: { mx: 0, mz: 0, ax: 0, az: 0, ability: false, run: false, ping: 0, pick: 0 } };
    q.down = false; q.respawnT = 0; q.gate = p.gate; [q.x, q.z] = beside(mates.length, kind); S.refit(q, kind); q.ry = q.aim = p.aim; m.hold = [q.x, q.z]; mates.push(m); if (p.down) q.hp = q.maxHp;
  }
  function dismiss(n = mates.length) { mates.splice(mates.length - n, n); alone(); }
  function recall() { dismiss(); for (const k of set.mates) call(k); }
  function hold() { for (const m of mates) m.hold = [m.q.x, m.q.z]; }
  function lead(m) {
    const q = m.q, c = m.cmd; c.mx = c.mz = 0; c.run = c.ability = false; c.pick = q.offer >= 0 ? 1 : 0; if (q.down) return c;
    const t = S.bots.auto(q); if (t) { c.ax = t.tx - q.x; c.az = t.tz - q.z; c.ability = q.cd <= 0 && (state.tick + q.slot) % 5 === 0 && field.count(t.tx, t.tz, 10) > 8; } else { c.ax = Math.sin(p.aim) * 30; c.az = Math.cos(p.aim) * 30; }
    const [x, z] = set.order === 'stay' ? m.hold : beside(mates.indexOf(m), q.kind); let dx = x - q.x, dz = z - q.z, d = Math.hypot(dx, dz); if (d < (m.goes ? 1.5 : 4)) { m.goes = false; return c; } m.goes = true; c.run = d > 24;
    if (q.kind !== 'owl' && (d > 40 || !straight(L, q.x, q.z, x, z))) {   // round the houses. The map of ways is kept for every goal, so goals are rounded to 12 m
      const D = navField(L, Math.round(x / 12) * 12, Math.round(z / 12) * 12), at = L.cellOf(q.x, q.z); let best = D[at], to = -1; for (const [u, v] of NB) { const k = at + u + v * ROW; if (D[k] < best && (!u || !v || (L.grid.nav[at + u] && L.grid.nav[at + v * ROW]))) { best = D[k]; to = k; } }
      if (to >= 0) { dx = L.cellX(to) - q.x; dz = L.cellZ(to) - q.z; d = Math.hypot(dx, dz) || 1; c.mx = dx / d; c.mz = dz / d; return c; }
    }
    const k = Math.min(1, d / 5) / d; c.mx = dx * k; c.mz = dz * k; return c;
  }
  const think = S.bots.cmd; S.bots.cmd = q => { const m = mateOf(q); return m ? lead(m) : think.call(S.bots, q); };

  /* ---- one step ---- */
  const run = sim.step;
  /** Whose equipment: mine, and that of the squads I called in (set.kin: 'mixed' = one of each in turn, 'same' = like mine). Looks only. */
  const dress = () => { p.arsenal = set.arsenal; mates.forEach((m, i) => { m.q.arsenal = set.kin === 'same' ? set.arsenal : ARSENALS[(ARSENALS.indexOf(set.arsenal) + 1 + i) % 3]; }); };
  sim.step = () => {
    dress();
    state.phase = 'wave'; state.wave = 1; state.phaseT = 0; state.phaseLen = 64; alone(); gate(); if (set.safe || set.dark) mend(); if (!set.safe) state.tower.hp = Math.max(state.tower.hp, state.tower.maxHp * 0.2);       // the match must never end in here
    if (p.kind !== was) { full = null; was = p.kind; }                   // out of ammunition: the crew got out, as in the game
    if (set.ammo) { full ??= Object.fromEntries(STORES.map(s => [s, p[s]])); for (const k of STORES) p[k] = Math.max(p[k], full[k]); } if (set.cd) p.cd = 0;
    for (const m of mates) { const q = m.q; if (q.down) { m.full = null; continue; } if (q.kind !== m.was) { m.was = q.kind; m.full = null; } if (set.ammo) { m.full ??= Object.fromEntries(STORES.map(s => [s, q[s]])); for (const k of STORES) q[k] = Math.max(q[k], m.full[k]); } }
    run(); state.foes = state.foes.filter(f => mine.has(f.id));
    if (still !== set.still) { still = set.still; field.version++; state.field.flowVersion = field.version; state.field.driftVersion = field.version * 1000; }
    if (set.still) { state.field.flow = state.field.drift = zero; } else if (state.field.flow === zero) { state.field.flow = field.flow; state.field.drift = field.hunt.drift; }
    if (set.refill && state.tick >= topT) { topT = state.tick + 5; trim(); const lack = set.n / DRAWN - field.total(); if (lack > Math.max(1, set.n / DRAWN * 0.04)) add(lack); }
    measure();
  };
  const ev = S.ev; S.ev = e => { if (e.t === 'kills' && (e.slot === me || mates.some(m => m.q.slot === e.slot))) log.push({ mine: e.slot === me, at: state.time, n: e.n, d: Math.hypot(e.x - p.x, e.z - p.z) }); ev(e); };
  function measure() {
    while (log.length && log[0].at < state.time - 5) log.shift(); let n = 0, d = 0, others = 0; for (const o of log) if (o.mine) { n += o.n; d += o.n * o.d; } else others += o.n; stats.mates = others * DRAWN / 5; stats.rate = n * DRAWN / 5; stats.hit = n ? d / n : 0; stats.alive = field.total() * DRAWN;
    stats.near = Infinity; field.around(p.x, p.z, 60, (c, r) => { if (field.walkers[c] + field.runners[c] > 0.3 && r < stats.near) stats.near = r; });
  }
  kind(set.kind); go('road'); recall();
  return { S, p, stats, call, dismiss, recall, hold, ruins, get mates() { return mates.map(m => m.q); }, kind, fill, clear, elite, go, merit, wound, breach, spots: Object.keys(SPOTS), get kindNow() { return p.kind; } };
}
