// Units fire on their own; the player only points. Everything here ends in S.kill (bodies) or S.hitFoes (elites).
import { UNITS, FOES, DT } from '../shared/constants.js';
import { wrap } from './units.js';

const FAN = [0, 0.09, -0.09, 0.2, -0.2];                               // rays tried around the aim, so nobody has to be exact
const BORE = [0, 0.03, -0.03, 0.07, -0.07];                             // the cannon keeps closer to it: its line is drawn on the ground

/** Is the straight line clear of buildings. */
export function clear(L, x, z, tx, tz) {
  const d = Math.hypot(tx - x, tz - z), n = Math.ceil(d / 3); for (let k = 1; k < n; k++) if (L.grid.solid[L.cellOf(x + (tx - x) * k / n, z + (tz - z) * k / n)]) return false; return true;
}
function foeInCone(S, p, range, half, fly) {
  let best = null, bd = 1e9; for (const f of S.state.foes) { const dx = f.x - p.x, dz = f.z - p.z, d = Math.hypot(dx, dz); if (d > range + (f.type === 'boss' ? 5 : 0) || d >= bd || Math.abs(wrap(Math.atan2(dx, dz) - p.aim)) > half + 1 / Math.max(3, d)) continue; if (!fly && !clear(S.L, p.x, p.z, f.x, f.z)) continue; best = f; bd = d; }
  return best;
}
/** First body along the aim: [x, z] or null. */
function firstHit(S, p, range, fly, from = 2) {
  let bx = 0, bz = 0, bd = 1e9;
  for (const a of FAN) {
    const dx = Math.sin(p.aim + a), dz = Math.cos(p.aim + a);
    for (let d = from; d <= range && d < bd - 4; d += 2.5) { const x = p.x + dx * d, z = p.z + dz * d, c = S.L.cellOf(x, z); if (c < 0 || (!fly && S.L.grid.solid[c])) break; if (S.field.walkers[c] + S.field.runners[c] > 0.6) { bx = x; bz = z; bd = d; break; } }
    if (a === 0 && bd < 1e9) break;                                    // straight ahead wins
  }
  return bd < 1e9 ? [bx, bz, bd] : null;
}
const edge = v => Math.max(-319, Math.min(319, v));                    // the end of the map, and of what the wire can name
const shot = (S, p, w, tx, tz, ft = 0) => S.ev({ t: 'shot', slot: p.slot, w, x: p.x, z: p.z, y: p.y, tx: edge(tx), tz: edge(tz), ft });

/** Along one bearing from the unit: where the first body or elite is (-1: none) and where a wall ends it. */
export function sight(S, p, a, range, from = 3) {
  const dx = Math.sin(a), dz = Math.cos(a), { walkers: W, runners: R } = S.field, { solid } = S.L.grid; let at = -1, wall = range;
  for (let d = from; d <= range; d += 2) { const c = S.L.cellOf(p.x + dx * d, p.z + dz * d); if (c < 0 || solid[c]) { wall = d - 1; break; } if (at < 0 && W[c] + R[c] > 0.6) at = d; }
  for (const f of S.state.foes) { const fx = f.x - p.x, fz = f.z - p.z, t = fx * dx + fz * dz; if (t > from && t < wall && Math.abs(fx * dz - fz * dx) < FOES[f.type].r + 1.5 && (at < 0 || t < at)) at = t; }
  return { at, wall };
}
/** The magazines of a squad: a bit for every man who is changing his. The clock only stops when all six are ready. */
function drill(p, q, M) {
  const beat = M.mag / M.use * M.period, cycle = beat + M.change; if (q.busy > 0 || p.changing) q.clock = (q.clock + DT) % cycle; q.busy -= DT;
  p.changing = 0; if (p.ammo > 0) for (let i = 0; i < M.men; i++) if ((q.clock - i * M.stagger + cycle) % cycle >= beat) p.changing |= 1 << i;
}
const bits = v => { let n = 0; for (; v; v &= v - 1) n++; return n; };

const MAIN = {
  /** One shell: through everything on a line, then a burst at its end. */
  anvil(S, p, q, M) {
    if (p.reload > 0 || p.ammo < 1) return 0; const f = foeInCone(S, p, M.range, 0.1); let a = 0, s = null;
    if (f) { a = Math.atan2(f.x - p.x, f.z - p.z); s = sight(S, p, a, M.range); if (s.at < 0) s = null; }
    if (!s) for (const k of BORE) { a = p.aim + k; const o = sight(S, p, a, M.range); if (o.at > 0 && (!s || o.at < s.at - 8)) { s = o; s.a = a; } if (k === 0 && s) break; }
    if (!s) return 0.2; a = s.a ?? a; const dx = Math.sin(a), dz = Math.cos(a), len = Math.min(M.pierce, s.wall - s.at), x = p.x + dx * s.at, z = p.z + dz * s.at;
    if (!f && S.field.mass(x, z, dx, dz, len, M.half) < M.least) return 0.2;       // the coax sees to stragglers
    const tx = edge(x + dx * len), tz = edge(z + dz * len), n = M.n * S.up(p, 'n'), foe = M.foe * S.up(p, 'foe'), bit = len / Math.max(1, Math.ceil(len / 15));
    S.ev({ t: 'shot', slot: p.slot, w: 'cannon', x: p.x, z: p.z, y: p.y, tx, tz, ft: 0, from: s.at }); S.ev({ t: 'blast', x: tx, z: tz, r: M.r, w: 'cannon' });
    const all = S.field.mass(x, z, dx, dz, len, M.half); if (all > 0) for (let d = 0; d < len - 0.1; d += bit) { const m = S.field.mass(x + dx * d, z + dz * d, dx, dz, bit, M.half); S.kill(x + dx * (d + bit / 2), z + dz * (d + bit / 2), bit / 2, n * m / all, p.slot, 'cannon', [x + dx * d, z + dz * d, dx, dz, bit, M.half]); }
    S.kill(tx, tz, M.r, M.burst * S.up(p, 'n'), p.slot, 'cannon');
    for (const o of S.state.foes) { const fx = o.x - x, fz = o.z - z, t = fx * dx + fz * dz, r = FOES[o.type].r; if ((t > -r && t < len + r && Math.abs(fx * dz - fz * dx) < r + M.half) || Math.hypot(o.x - tx, o.z - tz) < r + M.r * 0.6) S.hitFoe(o, foe, p.slot); }
    p.ammo--; p.reload = M.period * S.up(p, 'period'); return 0;
  },
  /** Picks the thickest spot near the aim and queues a ripple of rockets for it. */
  rain(S, p, q, M) {
    if (p.reload > 0 || p.ammo < 1 || q.ripple) return 0; const [x, z] = mark(p, M); let best = 1, tx = 0, tz = 0;
    for (const f of S.state.foes) if (Math.hypot(f.x - x, f.z - z) < 14 && Math.hypot(f.x - p.x, f.z - p.z) > M.min) { best = 1e9; tx = f.x; tz = f.z; }
    if (best < 1e9) { S.field.around(x, z, 14, (c, d) => { const n = S.field.walkers[c] + S.field.runners[c], v = n * (1 - d / 40), cx = S.L.cellX(c), cz = S.L.cellZ(c); if (v > best && Math.hypot(cx - p.x, cz - p.z) >= M.min) { best = v; tx = cx; tz = cz; } }); if (best <= 1 || S.field.count(tx, tz, M.r) < M.least) return 0.2; }
    q.ripple = { x: tx, z: tz, n: M.count, every: M.every, t: 0, skill: false }; return M.period * S.up(p, 'period');
  },
  wick(S, p, q, M) {
    const dry = p.ammo < 1, side = UNITS.wick.sidearm, range = dry ? side.range : M.range, f = foeInCone(S, p, range, 0.6), h = f ? [f.x, f.z] : firstHit(S, p, range); if (!h) return 0;
    q.busy = M.period + DT; const men = dry ? M.men : M.men - bits(p.changing), k = men / M.men * (dry ? side.n : 1), w = dry ? side.w : M.w;
    shot(S, p, w, h[0], h[1]); if (f) S.hitFoe(f, M.foe * k * S.up(p, 'foe'), p.slot);
    S.kill(h[0], h[1], M.r, M.n * k * S.up(p, 'n') * (f ? 0.5 : 1), p.slot, w); if (!dry) p.ammo = Math.max(0, p.ammo - men * M.use); return M.period;
  },
  owl(S, p, q, M) {
    if (p.hot || p.ammo < 1) return 0; const f = foeInCone(S, p, M.range, 0.35, true), h = f ? [f.x, f.z] : firstHit(S, p, M.range, true, 4); if (!h) return 0;
    shot(S, p, 'gun', h[0], h[1]); const n = M.n * S.up(p, 'n') / 2, dx = Math.sin(p.aim) * 4, dz = Math.cos(p.aim) * 4;
    S.kill(h[0], h[1], M.r, n, p.slot, 'gun'); S.kill(h[0] + dx, h[1] + dz, M.r, n, p.slot, 'gun'); S.hitFoes(h[0], h[1], 2, M.foe * S.up(p, 'foe'), p.slot);
    p.ammo = Math.max(0, p.ammo - M.use); p.heat += M.heat * S.up(p, 'heat'); if (p.heat >= 1) { p.heat = 1; p.hot = true; } return M.period;
  },
};
/** Where a rain's aim lands, held to what the rockets can reach. */
const mark = (p, M) => { const r = Math.max(M.min, Math.min(M.range, p.aimR)); return [p.x + Math.sin(p.aim) * r, p.z + Math.cos(p.aim) * r]; };
function launch(S, p, o) {
  const M = UNITS.rain.main, d = Math.hypot(o.x - p.x, o.z - p.z), a = S.rand() * 6.283, s = Math.sqrt(S.rand()) * (M.spread + M.scatter * S.up(p, 'scatter') * d) * (o.skill ? UNITS.rain.ability.wide : 1), x = edge(o.x + Math.sin(a) * s), z = edge(o.z + Math.cos(a) * s), ft = M.flight + d / M.velocity;
  shot(S, p, 'rocket', x, z, ft); p.ammo--;
  S.blasts.push({ t: ft, x, z, r: M.r * S.up(p, 'r') * (o.skill ? S.up(p, 'ar') : 1), n: M.n * S.up(p, 'n') * (o.skill ? S.up(p, 'an') : 1), foe: M.foe * S.up(p, 'foe') * (o.skill ? S.up(p, 'an') : 1), slot: p.slot, w: 'rocket' });
}
const stopGun = (S, p) => { if (p.gat > 0) { p.gat = 0; S.ev({ t: 'gatling', slot: p.slot, on: false }); } };
/** Whatever was under way when the unit was lost. */
export function drop(S, p) { stopGun(S, p); S.priv[p.slot].ripple = null; }

/** Everything that happens by itself in one step: reloading, ripples, the Gatling, the guns. */
export function fire(S, p, q) {
  const U = UNITS[p.kind], M = U.main; q.t1 -= DT; q.t2 -= DT;
  if (p.kind === 'rain') {
    if (p.reload > 0) { if (q.speed < 1) p.reload -= DT; if (p.reload <= 1e-6) { p.reload = 0; p.spare--; p.ammo = U.load.ammo; } }       // the crew needs the truck to stand still
    else if (p.ammo < 1 && p.spare > 0) p.reload = M.swap * S.up(p, 'period');
  } else if (p.reload > 0) { p.reload -= DT; if (p.reload < 1e-6) p.reload = 0; }
  if (p.beltT > 0) { p.beltT -= DT; if (p.beltT <= 1e-6) { p.beltT = 0; p.spare--; p.belt = U.load.belt; } } else if (U.side && p.belt < U.side.use && p.spare > 0) p.beltT = U.side.change;
  if (p.kind === 'wick') drill(p, q, M);
  if (q.safe > 0) { q.ripple = null; return; }                         // arms are slung while running
  if (q.ripple) { const o = q.ripple; o.t -= DT; while (o.n > 0 && p.ammo > 0 && o.t <= 1e-6) { launch(S, p, o); o.n--; o.t += o.every; } if (o.n <= 0 || p.ammo < 1) q.ripple = null; }
  if (p.gat > 0) { gatling(S, p, q); return; }                         // the squad feeds the gun
  if (q.t1 <= 1e-6) q.t1 = MAIN[p.kind](S, p, q, M) || 0;
  if (U.side && q.t2 <= 1e-6 && p.belt >= U.side.use && p.beltT <= 0) {   // hull gun: all round, for whatever gets close
    const M = U.side; let best = 0.5, tx = 0, tz = 0; S.field.around(p.x, p.z, M.range, (c, d) => { const v = (S.field.walkers[c] + S.field.runners[c]) * (1.3 - d / M.range); if (v > best && (d < 10 || clear(S.L, p.x, p.z, S.L.cellX(c), S.L.cellZ(c)))) { best = v; tx = S.L.cellX(c); tz = S.L.cellZ(c); } });
    if (best > 0.5) { shot(S, p, 'mg', tx, tz); S.kill(tx, tz, M.r, M.n * S.up(p, 'side'), p.slot, 'mg'); S.hitFoes(tx, tz, 2, M.foe, p.slot); q.t2 = M.period; p.belt -= M.use; }
  }
  if (U.crush && (q.t3 -= DT) <= 1e-6 && q.speed > U.crush.speed) { const K = U.crush; q.t3 = K.period; if (S.field.at(p.x, p.z) + S.field.at(p.x + Math.sin(p.ry) * 4, p.z + Math.cos(p.ry) * 4) > 0.3) { const x = p.x + Math.sin(p.ry) * 2, z = p.z + Math.cos(p.ry) * 2; S.kill(x, z, K.r, K.n, p.slot, K.w); S.hitFoes(x, z, K.r, K.foe, p.slot); } }
}

/** Sweeps its fan like a hose: each burst goes to the first body on its bearing and a little beyond. */
function gatling(S, p, q) {
  const A = UNITS.wick.ability; p.gat -= DT; q.t1 = Math.max(q.t1, 0); if (p.gat <= 1e-6) { stopGun(S, p); p.gat = 0; return; }
  if (q.t2 > 1e-6) return; q.t2 = A.period; q.sweep += 2.4; const a = p.aim + Math.sin(q.sweep) * A.half, dx = Math.sin(a), dz = Math.cos(a), s = sight(S, p, a, A.range); if (s.at < 0) return;
  for (const [d, k] of [[1, 0.6], [6, 0.4]]) if (s.at + d < s.wall) S.kill(p.x + dx * (s.at + d), p.z + dz * (s.at + d), A.r, A.n * S.up(p, 'an') * k, p.slot, A.w);
  const f = foeInCone(S, p, A.range, A.half); if (f) S.hitFoe(f, A.foe, p.slot);
}

/** Returns false when there is nothing to fire it with. */
export function ability(S, p) {
  const U = UNITS[p.kind], A = U.ability, sx = Math.sin(p.aim), sz = Math.cos(p.aim), q = S.priv[p.slot];
  if (p.kind === 'rain' ? p.ammo < 1 || p.reload > 0 : p.charges < 1) return false; if (p.kind !== 'rain') p.charges--; p.cd = A.cd * S.up(p, 'cd');
  if (p.kind === 'anvil') {                                            // a fan of widening bites, near to far
    shot(S, p, 'canister', p.x + sx * A.range, p.z + sz * A.range); let left = A.n;
    for (const [d, r] of [[7, 5], [18, 8], [34, 12]]) if (clear(S.L, p.x, p.z, p.x + sx * d, p.z + sz * d)) left -= S.kill(p.x + sx * d, p.z + sz * d, r, left, p.slot, 'canister');
    for (const f of S.state.foes) { const dx = f.x - p.x, dz = f.z - p.z; if (Math.hypot(dx, dz) < A.range + 3 && Math.abs(wrap(Math.atan2(dx, dz) - p.aim)) < A.half) S.hitFoe(f, A.foe, p.slot); }
  } else if (p.kind === 'rain') {                                      // everything left in the pod, in one go
    const [x, z] = mark(p, U.main), d = Math.hypot(x - p.x, z - p.z); q.ripple = { x, z, n: p.ammo, every: A.every, t: 0, skill: true };
    S.ev({ t: 'salvo', slot: p.slot, tx: edge(x), tz: edge(z), r: (U.main.spread + U.main.scatter * S.up(p, 'scatter') * d) * A.wide + U.main.r * S.up(p, 'r') * S.up(p, 'ar'), n: p.ammo, ft: U.main.flight + d / U.main.velocity });
  } else if (p.kind === 'wick') { p.gat = A.time * S.up(p, 'time'); q.t2 = 0; q.sweep = 0; S.ev({ t: 'gatling', slot: p.slot, on: true }); }
  else {                                                               // a run of hits marching away from the craft
    shot(S, p, 'strike', p.x + sx * A.len, p.z + sz * A.len, 1);
    for (let k = 0; k < A.count; k++) { const d = 8 + (A.len - 8) * k / (A.count - 1); S.blasts.push({ t: 0.35 + k * 0.1, x: p.x + sx * d, z: p.z + sz * d, r: A.r, n: A.n / A.count * 1.5, foe: A.foe, slot: p.slot, w: 'strike' }); }
  }
  return true;
}

/** Shells in the air. Hostile ones (acid) hurt units instead. */
export function stepBlasts(S) {
  let k = 0; const list = S.blasts;
  for (const b of list) {
    b.t -= DT; if (b.t > 0) { list[k++] = b; continue; }
    S.ev({ t: 'blast', x: b.x, z: b.z, r: b.r, w: b.w });
    if (b.w === 'acid') { for (const p of S.state.players) if (!p.down && Math.hypot(p.x - b.x, p.z - b.z) < b.r + 1) S.hurt(p, p.y > 5 ? b.dmg * b.air : b.dmg); if (b.gate >= 0) S.hitGate(b.gate, b.gateDmg); if (b.towerDmg) S.hitTower(b.towerDmg); continue; }
    S.kill(b.x, b.z, b.r, b.n, b.slot, b.w); S.hitFoes(b.x, b.z, b.r * 0.7, b.foe, b.slot);
  }
  list.length = k;
}
