// The test ground: the real match with the waves switched off, one player, and a horde that is as big and as strong as the panel says.
// Works from outside on the running simulation (window.__sim().debug), so what is tried here is exactly the code of the game.
import { FOES } from '../shared/constants.js';
import { spawnFoe } from '../sim/foes.js';
import { STORES } from '../sim/supply.js';

export const DRAWN = 3;                                                  // one body in the rules is drawn as three (CROWD_X in game/horde.js); the panel counts drawn ones
export const DEFAULTS = { kind: 'wick', n: 300, tough: 1, bite: 1, speed: 1, runners: 0.15, from: 'front', far: 45, still: false, refill: true, god: true, ammo: true, cd: true, safe: true, gate: 'open' };
const GATE = 1, C = 160 * 160;                                           // the north road: straight, wide, houses on both sides

export function createGround(set) {
  const sim = window.__sim(), S = sim.debug, { L, state, field } = S, me = window.__info().me, p = state.players[me], zero = new Int8Array(C * 2);
  const G = L.GATES[GATE], stats = { rate: 0, near: Infinity, hit: 0, alive: 0 }, log = []; let full = null, was = '', still = null, topT = 0;

  state.difficulty = 0;                                                  // the first wave is already planned when the panel arrives: nobody comes of it
  const mine = new Set();                                                // the special ones I asked for
  /* ---- only me ---- */
  const alone = () => { for (const q of state.players) if (q !== p) { q.down = true; q.respawnT = 1e9; q.x = q.z = 2000; q.ammo = q.charges = 0; } };

  /* ---- how strong they are ---- */
  const step = field.step, take = field.take, hurt = S.hurt, hitGate = S.hitGate;
  field.step = function (tick) { if (set.still) return; this.haste *= set.speed; state.field.haste = this.haste; step.call(this, tick); };
  field.take = function (avail, n, share) { return take.call(this, avail, n / set.tough, share / set.tough); };            // bullets; explosions still kill everybody inside, that is the rule of the game
  S.hurt = (q, dmg) => { if (!(q === p && set.god)) hurt(q, dmg * set.bite); };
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
  function clear() { field.walkers.fill(0); field.runners.fill(0); state.foes.length = 0; S.blasts.length = 0; }
  function trim() { for (let c = 0; c < C; c++) if (field.walkers[c] + field.runners[c] > 0 && Math.hypot(L.cellX(c) - p.x, L.cellZ(c) - p.z) > set.far + 130) field.walkers[c] = field.runners[c] = 0; }           // whoever was left behind does not count
  function thin(n) { const k = n / field.total(); if (k < 1) for (let c = 0; c < C; c++) { field.walkers[c] *= k; field.runners[c] *= k; } }
  function elite(type) { const o = places().find(o => o.seen && (type !== 'boss' || L.unitFree(L.cellX(o.c), L.cellZ(o.c), 6))) ?? places()[0]; if (!o) return; const f = spawnFoe(S, type, GATE, set.tough); mine.add(f.id); f.x = L.cellX(o.c); f.z = L.cellZ(o.c); f.ry = Math.atan2(p.x - f.x, p.z - f.z); }

  /* ---- the ground itself ---- */
  function gate() {
    state.gates.forEach((g, i) => { const wide = i === GATE && set.gate === 'open'; g.hot = false; if (wide) { g.hp = 0; g.broken = true; } else if (set.safe || g.broken) { g.hp = g.maxHp; g.broken = false; } for (const c of L.gateCells[i].wall) field.shut[c] = wide ? field.shut[c] & ~1 : field.shut[c] | 1; });
  }
  function mend() { state.zones.forEach(z => { z.light = 1; if (z.dark) { z.dark = false; S.stale = true; } }); state.tower.hp = state.tower.maxHp; }
  const SPOTS = { road: [G.x - G.d[0] * 34, G.z - G.d[1] * 34], tower: [L.TOWER.x + 4, L.TOWER.z - 30], depot: [L.depots[1].x, L.depots[1].z + 2] };
  const tall = L.buildings.filter(b => Math.hypot((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2) < 150).reduce((a, b) => (b.h > a.h ? b : a));
  for (const [x, z] of [[tall.x1 + 6, (tall.z0 + tall.z1) / 2], [tall.x0 - 6, (tall.z0 + tall.z1) / 2], [(tall.x0 + tall.x1) / 2, tall.z1 + 6], [(tall.x0 + tall.x1) / 2, tall.z0 - 6]]) if (!SPOTS.tall && L.unitFree(x, z, 2.4)) SPOTS.tall = [x, z];
  function go(name) { const s = SPOTS[name]; if (!s) return; [p.x, p.z] = s; p.ry = p.aim = Math.atan2(G.d[0], G.d[1]); clear(); fill(); }
  function kind(k) { if (p.down) { p.down = false; p.respawnT = 0; } if (p.kind !== k) { const { x, z } = p; S.refit(p, k); if (k === 'owl') { p.x = x; p.z = z; } } full = Object.fromEntries(STORES.map(s => [s, p[s]])); was = k; p.hp = p.maxHp; }
  function fill() { const want = set.n / DRAWN, now = field.total(); if (now > want) thin(want); else add(want - now); }

  /* ---- one step ---- */
  const run = sim.step;
  sim.step = () => {
    state.phase = 'wave'; state.wave = 1; state.phaseT = 0; state.phaseLen = 64; alone(); gate(); if (set.safe) mend(); else state.tower.hp = Math.max(state.tower.hp, state.tower.maxHp * 0.2);       // the match must never end in here
    if (p.kind !== was) { full = null; was = p.kind; }                   // out of ammunition: the crew got out, as in the game
    if (set.ammo) { full ??= Object.fromEntries(STORES.map(s => [s, p[s]])); for (const k of STORES) p[k] = Math.max(p[k], full[k]); } if (set.cd) p.cd = 0;
    run(); state.foes = state.foes.filter(f => mine.has(f.id));
    if (still !== set.still) { still = set.still; field.version++; state.field.flowVersion = field.version; state.field.driftVersion = field.version * 1000; }
    if (set.still) { state.field.flow = state.field.drift = zero; } else if (state.field.flow === zero) { state.field.flow = field.flow; state.field.drift = field.hunt.drift; }
    if (set.refill && state.tick >= topT) { topT = state.tick + 5; trim(); const lack = set.n / DRAWN - field.total(); if (lack > Math.max(1, set.n / DRAWN * 0.04)) add(lack); }
    measure();
  };
  const ev = S.ev; S.ev = e => { if (e.t === 'kills' && e.slot === me) log.push({ at: state.time, n: e.n, d: Math.hypot(e.x - p.x, e.z - p.z) }); ev(e); };
  function measure() {
    while (log.length && log[0].at < state.time - 5) log.shift(); let n = 0, d = 0; for (const o of log) { n += o.n; d += o.n * o.d; } stats.rate = n * DRAWN / 5; stats.hit = n ? d / n : 0; stats.alive = field.total() * DRAWN;
    stats.near = Infinity; field.around(p.x, p.z, 60, (c, r) => { if (field.walkers[c] + field.runners[c] > 0.3 && r < stats.near) stats.near = r; });
  }
  kind(set.kind); go('road');
  return { S, p, stats, kind, fill, clear, elite, go, spots: Object.keys(SPOTS), get kindNow() { return p.kind; } };
}
