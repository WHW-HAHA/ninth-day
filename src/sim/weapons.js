// Units fire on their own along their aim; the aim comes from the bot, from bots.auto for people, or from the player's own hand (cmd.manual). Everything here ends in S.kill, S.front (bullets: so many) or S.wipe (explosions: everybody inside), and in S.hitFoes for elites.
import { strikeMark, strikePlan } from '../shared/strike.js';
import { FOES, BULLET, AUTO, DT } from '../shared/constants.js';
import { FED, unitOf } from '../shared/federations.js';
import { wrap } from './units.js'; import { steady } from './brace.js';
import { chief } from './beasts.js';

/** Light gives sight (GDD C.28): a unit picks by itself only whom some lamp shows, S.sees and S.spots. Along the aim of whoever points, within AUTO.cone (off: radians from the aim), it fires in the dark as well. */
const pointing = (S, p, off = 0) => p.aimed && Math.abs(off) <= (S.priv[p.slot].cmd.wide ? AUTO.wide : AUTO.cone) + 1e-9;
const FAN = [0, 0.09, -0.09, 0.2, -0.2];                               // rays tried around the aim, so nobody has to be exact
const BORE = [0, 0.03, -0.03, 0.07, -0.07];                             // the cannon keeps closer to it: its line is drawn on the ground

/** Is the straight line clear of buildings, and of rubble higher than a man's chest (solid 2, src/sim/ruin.js) other than what one or the other stands on. */
export function clear(L, x, z, tx, tz) {
  const d = Math.hypot(tx - x, tz - z), n = Math.ceil(d / 3), { solid } = L.grid; for (let k = 1; k < n; k++) { const c = L.cellOf(x + (tx - x) * k / n, z + (tz - z) * k / n), s = solid[c]; if (s && (s === 1 || (c !== L.cellOf(x, z) && c !== L.cellOf(tx, tz)))) return false; } return true;
}
const HIT = { at: -1, wall: 0, c: -1, x: 0, z: 0, dx: 0, dz: 0 };
/**
 * How far a bullet gets along a bearing: the living stop it, cell by cell, none skipped; the dead do not. Returns { at, wall, c, x, z, dx, dz }:
 * metres to the near edge of the first cell with somebody standing in it (-1: nobody), metres to a wall or the end of the range, the cell, the stopping point.
 * One object for all calls: read it before the next one.
 */
export function stop(S, x, z, a, range, from = 1) {
  const { walkers: W, runners: R } = S.field, { solid, n: N } = S.L.grid, H = N * 2, dx = Math.sin(a), dz = Math.cos(a), u = (x + H) / 4, v = (z + H) / 4, si = dx < 0 ? -1 : 1, sj = dz < 0 ? -1 : 1, ti = Math.abs(4 / (dx || 1e-9)), tj = Math.abs(4 / (dz || 1e-9));
  let i = Math.floor(u), j = Math.floor(v), ni = (dx < 0 ? u - i : i + 1 - u) * ti, nj = (dz < 0 ? v - j : j + 1 - v) * tj, t = 0, at = -1, wall = range, c = -1;
  for (;;) {
    if (i < 0 || j < 0 || i >= N || j >= N) { wall = t; break; } const k = j * N + i, end = Math.min(ni, nj); if (solid[k] === 1 && t > 0) { wall = t; break; }
    if (end > from && W[k] + R[k] > BULLET.blocks) { at = Math.max(t, from); c = k; break; }
    if (solid[k] && t > 0) { wall = t; break; }                        // a heap of rubble: whoever stands on it is hit, nobody behind it
    t = end; if (t >= range) break; if (ni < nj) { ni += ti; i += si; } else { nj += tj; j += sj; }
  }
  const d = at < 0 ? wall : at; HIT.at = at; HIT.wall = wall; HIT.c = c; HIT.x = x + dx * d; HIT.z = z + dz * d; HIT.dx = dx; HIT.dz = dz; return HIT;
}
/** Would a bullet aimed at the middle of cell c end there, and not in somebody or something before it. */
export function reaches(S, p, c) { const dx = S.L.cellX(c) - p.x, dz = S.L.cellZ(c) - p.z; return stop(S, p.x, p.z, Math.atan2(dx, dz), Math.hypot(dx, dz) + 1, 0).c === c; }
/** Can a bullet get to this elite: the big ones stand taller than the crowd, a spitter or a dog behind a crowd is covered. */
export function open(S, p, f) {
  if (f.type !== 'spitter' && !FOES[f.type].soft) return clear(S.L, p.x, p.z, f.x, f.z); const d = Math.hypot(f.x - p.x, f.z - p.z), h = stop(S, p.x, p.z, Math.atan2(f.x - p.x, f.z - p.z), d, 0); return h.at < 0 ? h.wall > d - 2 : h.at > d - 3;
}
/** n bodies' worth of bullets into the people standing at h, half metres to each side, and no deeper than the front row. */
const into = (S, p, h, half, n, w) => S.front(h, half, n, p.slot, w);
const TALL = new WeakMap(), LAMP = 33;                                 // by map: everything a line of sight from the air can meet
const tallOf = L => { const list = [...(L.stand ?? L.solids).map(b => [b.x0, b.x1, b.z0, b.z1, b.h, b.f ? b : null]), ...[[6, 9.6], [3.8, LAMP]].map(([r, h]) => [L.TOWER.x - r, L.TOWER.x + r, L.TOWER.z - r, L.TOWER.z + r, h])]; list.of = L.stand; TALL.set(L, list); return list; };
/** A house that stands askew, once the line is known to cross its bounding box: how far along the line, 0 to 1, it leaves the house; -1e9 when it passes by the corner. */
function across(b, x, z, dx, dz) {
  const [fx, fz] = b.f; x -= b.x; z -= b.z; let t0 = 0, t1 = 1; for (const [p, d, h] of [[x * fz - z * fx, dx * fz - dz * fx, b.w / 2], [x * fx + z * fz, dx * fx + dz * fz, b.d / 2]]) { const u = 1 / (d || 1e-9), a = (-h - p) * u, e = (h - p) * u; t0 = Math.max(t0, Math.min(a, e)); t1 = Math.min(t1, Math.max(a, e)); } return t0 < t1 ? t1 : -1e9;
}
/**
 * From the air: does the straight line from the height y down to the height ty pass over everything on its way. Houses with their real
 * outline and height, and the lighthouse as two boxes. This is the owl's line of sight; clear() is for guns on the ground.
 */
export function sees(L, x, y, z, tx, ty, tz) {
  let tall = TALL.get(L); if (!tall || tall.of !== L.stand) tall = tallOf(L); const dx = tx - x, dz = tz - z, dy = ty - y, ux = 1 / (dx || 1e-9), uz = 1 / (dz || 1e-9);
  for (let k = 0; k < tall.length; k++) {
    const b = tall[k]; let a = (b[0] - x) * ux, e = (b[1] - x) * ux, t0 = 0, t1 = 1; if (a > e) { const s = a; a = e; e = s; } if (a > t0) t0 = a; if (e < t1) t1 = e; if (t0 >= t1) continue;
    a = (b[2] - z) * uz; e = (b[3] - z) * uz; if (a > e) { const s = a; a = e; e = s; } if (a > t0) t0 = a; if (e < t1) t1 = e; if (t0 < t1 && y + dy * t1 < b[4] && (!b[5] || y + dy * across(b[5], x, z, dx, dz) < b[4])) return false;      // lowest where it leaves the house again
  } return true;
}
/** The same for a unit in the air and somebody in the street (ty 1), or an elite at its chest. */
export const spies = (S, p, x, z, ty = 1) => sees(S.L, p.x, p.y, p.z, x, ty, z);
export const marks = (S, p, f) => spies(S, p, f.x, f.z, FOES[f.type].chest);
/** The nearest elite within half radians of the aim that this unit can hit, or null. fly: from the air; bullets: false for the cannon, which nobody covers from. */
export function foeInCone(S, p, range, half, fly, bullets = true) {
  let best = null, bd = 1e9; for (const f of S.state.foes) { if (!bullets && FOES[f.type].soft) continue; const dx = f.x - p.x, dz = f.z - p.z, d = Math.hypot(dx, dz); if (d > range + (chief(f.type) ? 5 : 0) || d >= bd || Math.abs(wrap(Math.atan2(dx, dz) - p.aim)) > half + 1 / Math.max(3, d)) continue; if (!S.spots(p, f) && !pointing(S, p, Math.max(0, Math.abs(wrap(Math.atan2(dx, dz) - p.aim)) - 1.5 / Math.max(3, d)))) continue; if (!(fly ? marks(S, p, f) : bullets ? open(S, p, f) : clear(S.L, p.x, p.z, f.x, f.z))) continue; best = f; bd = d; }
  return best;
}
/** First body along the aim, or a little beside it: what stop() returns, or null. */
export function firstHit(S, p, range) {
  let ba = 0, bd = 1e9; for (const a of FAN) { const h = stop(S, p.x, p.z, p.aim + a, range); if (h.at < 0 || h.at >= bd - 4 || (!pointing(S, p, a) && !S.sees(p, h.c))) continue; if (a === 0) return h; ba = a; bd = h.at; }       // straight ahead wins
  return bd < 1e9 ? stop(S, p.x, p.z, p.aim + ba, range) : null;
}
/** From the air: the bodies nearest to the spot aimed at, whoever stands in front of them, as long as no house hides them. */
export function below(S, p, range, dir = p.aim, far = p.aimR) {
  let bx = 0, bz = 0, bd = 1e9; const aim = Math.min(range, Math.max(4, far)), F = S.field;
  for (const a of FAN) {
    const dx = Math.sin(dir + a), dz = Math.cos(dir + a);
    for (let e = 0, off = aim * Math.abs(a) * 0.5; e <= range && e + off < bd - 1; e += 2) for (const d of [aim - e, aim + e]) {       // outwards from the spot, so the first one in sight is the nearest on this ray
      if (d < 4 || d > range || e + off >= bd - 1) continue; const x = p.x + dx * d, z = p.z + dz * d, c = S.L.cellOf(x, z); if (c >= 0 && F.walkers[c] + F.runners[c] > BULLET.blocks && (pointing(S, p, a) || S.sees(p, c)) && spies(S, p, x, z) && spies(S, p, S.L.cellX(c), S.L.cellZ(c))) { bx = x; bz = z; bd = e + off; }
    }
    if (bd < 3) break;
  }
  return bd < 1e9 ? [bx, bz] : null;
}
/**
 * One man's rounds of a volley, n bodies' worth: into whoever find() says stands in front. A cell that holds a fraction of a body is no wall: he falls and the rest of the rounds go on, as long as the way really is
 * clear. Returns where the last of them ended, { x, z, c }, or null when there was nobody.
 */
function burst(S, p, find, half, n, w) {
  let end = null; for (let k = 0; k < 5; k++) { const h = find(); if (!h || h.at < 0) break; const { c } = h; end = { x: h.x, z: h.z, c }; S.field.spent = 0; into(S, p, h, half, n, w); n -= S.field.spent; if (n < 0.05 || S.field.walkers[c] + S.field.runners[c] > BULLET.blocks) break; } return end;
}
const edge = (L, v) => { const m = L.size / 2 - 1; return Math.max(-m, Math.min(m, v)); };                    // the end of the map, and of what the wire can name
const shot = (S, p, w, tx, tz, ft = 0) => S.ev({ t: 'shot', slot: p.slot, w, x: p.x, z: p.z, y: p.y, tx: edge(S.L, tx), tz: edge(S.L, tz), ft });

/** Along one bearing from the unit: where the first body or elite is (-1: none) and where a wall ends it. */
export function sight(S, p, a, range, from = 3) {
  const dx = Math.sin(a), dz = Math.cos(a), { walkers: W, runners: R } = S.field, { solid } = S.L.grid; let at = -1, wall = range;
  for (let d = from; d <= range; d += 2) { const c = S.L.cellOf(p.x + dx * d, p.z + dz * d); if (c < 0 || solid[c] === 1) { wall = d - 1; break; } if (at < 0 && W[c] + R[c] > 0.6) at = d; if (solid[c] && c !== S.L.cellOf(p.x, p.z)) { wall = d; break; } }
  for (const f of S.state.foes) { if (FOES[f.type].soft) continue; const fx = f.x - p.x, fz = f.z - p.z, t = fx * dx + fz * dz; if (t > from && t < wall && Math.abs(fx * dz - fz * dx) < FOES[f.type].r + 1.5 && (at < 0 || t < at)) at = t; }
  return { at, wall };
}
/** The magazines of a squad: a bit for every man who is changing his. The clock stops when nobody shoots and nobody is at it; below zero everybody still has a full one. */
function drill(p, q, M) {
  const beat = M.mag / M.use * M.period, cycle = beat + M.change; if (q.busy > 0 || p.changing) q.clock = (q.clock + DT) % cycle; q.busy -= DT;
  q.clock = Math.round(q.clock * 100) / 100; p.changing = 0; if (p.ammo > 0 && q.clock >= 0) for (let i = 0; i < M.men; i++) if ((q.clock - i * M.stagger + cycle) % cycle >= beat) p.changing |= 1 << i;
}
/** Seconds to the next burst of a gun whose clock t has just run out. The numbers of a federation are no whole steps: what a burst came too late by is taken off the next wait, so that the rate is right on average. */
const next = (t, period) => (FED.live && t > 1e-6 - DT ? period + t : period);
const bits = v => { let n = 0; for (; v; v &= v - 1) n++; return n; };

export const MAIN = {
  /** One shell: through everything on a line, then a burst at its end. */
  anvil(S, p, q, M) {
    if (p.reload > 0 || p.ammo < 1) return 0; const f = foeInCone(S, p, M.range, 0.1, false, false); let a = 0, s = null;
    if (f) { a = Math.atan2(f.x - p.x, f.z - p.z); s = sight(S, p, a, M.range); if (s.at < 0) s = null; }
    if (!s) for (const k of BORE) { a = p.aim + k; const o = sight(S, p, a, M.range); if (o.at > 0 && (!s || o.at < s.at - 8)) { s = o; s.a = a; } if (k === 0 && s) break; }
    if (!s && S.priv[p.slot].cmd.manual) s = S.ruin.wall(p, M.range);  // nobody there, and somebody points at a house or a heap by hand: at that
    if (!s) return 0.2; a = s.a ?? a; const dx = Math.sin(a), dz = Math.cos(a), len = Math.min(M.pierce, s.wall - s.at), x = p.x + dx * s.at, z = p.z + dz * s.at;
    if (!f && !s.house && S.field.mass(x, z, dx, dz, len, M.half, p.aimed ? null : c => S.sees(p, c)) < M.least) return 0.2;       // the coax sees to stragglers
    const tx = edge(S.L, x + dx * len), tz = edge(S.L, z + dz * len), foe = M.foe * S.up(p, 'foe'), bit = len / Math.max(1, Math.ceil(len / 15));
    S.ev({ t: 'shot', slot: p.slot, w: 'cannon', x: p.x, z: p.z, y: p.y, tx, tz, ft: 0, from: s.at }); S.ev({ t: 'blast', x: tx, z: tz, r: M.r, w: 'cannon' });
    const hits = []; for (let d = 0; d < len - 0.1; d += bit) hits.push({ x: x + dx * d, z: z + dz * d, dx, dz, len: bit, half: M.half }); hits.push({ x: tx, z: tz, r: M.r }); S.wipe(hits, p.slot, 'cannon');
    for (const o of S.state.foes) { const fx = o.x - x, fz = o.z - z, t = fx * dx + fz * dz, r = FOES[o.type].r; if ((t > -r && t < len + r && Math.abs(fx * dz - fz * dx) < r + M.half) || Math.hypot(o.x - tx, o.z - tz) < r + M.r * 0.6) S.hitFoe(o, foe, p.slot); }
    S.ruin.shell(tx, tz, dx, dz, p.slot, M.r); p.ammo--; p.reload = M.period * S.up(p, 'period'); return 0;
  },
  /** Takes the thickest spot near the aim and sends a rocket there (`count` of them, `every` seconds apart). */
  rain(S, p, q, M) {
    if (p.reload > 0 || p.ammo < 1 || q.ripple) return 0; if (S.skills.saves(p)) return 0.5; const m = mark(p, M), o = spot(S, p, ...m) ?? (S.priv[p.slot].cmd.manual && S.ruin.near(...m, 4.5) ? m : null); if (!o) return 0.2;       // by hand also at a house nobody stands in front of
    q.ripple = { x: o[0], z: o[1], n: M.count, every: M.every, t: 0, skill: false }; return M.period * S.up(p, 'period');
  },
  wick(S, p, q, M) {
    const dry = p.ammo < 1, side = unitOf('wick', p.arsenal).sidearm, range = dry ? side.range : M.range, f = foeInCone(S, p, range, p.bot ? 0.6 : AUTO.cone), gun = (p.gat > 0 ? 1 : 0) | (q.tube > -unitOf('wick', p.arsenal).ability.rocket.stow ? 2 : 0), men = M.men - bits((dry ? 0 : p.changing) | gun), k = (dry ? side.n : 1) / M.men, w = dry ? side.w : M.w; let fired = 0, c = -1, i = 0; const n = S.bots && !p.bot && p.aimed && men > 1 ? S.bots.close(p, AUTO.guard) : null, turn = n && Math.atan2(n[0] - p.x, n[1] - p.z);
    if (n && Math.abs(wrap(turn - p.aim)) > 0.35) {                     // the squad is pointed elsewhere and somebody is almost upon it: one man sees to him
      shot(S, p, w, n[0], n[1]); burst(S, p, () => stop(S, p.x, p.z, turn, Math.max(n[2] + 5, 4), 0), M.r, M.n * k * S.up(p, 'n'), w); for (const o of S.state.foes) if (o.x === n[0] && o.z === n[1]) S.hitFoe(o, M.foe * k * S.up(p, 'foe'), p.slot, w); fired = i = 1;
    }
    if (f) { shot(S, p, w, f.x, f.z); S.hitFoe(f, M.foe * k * (men - i) * S.up(p, 'foe'), p.slot, w); fired = men; }
    // One man after the other: whoever the one before him brought down no longer stands in the way.
    for (; i < men; i++) { const h = burst(S, p, () => firstHit(S, p, range), M.r, M.n * k * S.up(p, 'n') * (f ? 0.5 : 1), w); if (!h) break; fired = Math.max(fired, i + 1); if (h.c !== c) shot(S, p, w, h.x, h.z); c = h.c; }
    if (!fired) return 0; q.busy = M.period / q.pace + DT; if (!dry) p.ammo = Math.max(0, p.ammo - fired * M.use); return M.period;
  },
  owl(S, p, q, M) {
    if (p.hot || p.ammo < 1) return 0; const f = foeInCone(S, p, M.range, p.bot ? 0.35 : AUTO.cone, true), h = f ? [f.x, f.z] : below(S, p, M.range); if (!h) return 0;
    shot(S, p, 'gun', h[0], h[1]); S.kill(h[0], h[1], M.r, M.n * S.up(p, 'n'), p.slot, 'gun', c => spies(S, p, S.L.cellX(c), S.L.cellZ(c))); S.hitFoes(h[0], h[1], 2, M.foe * S.up(p, 'foe'), p.slot, f => marks(S, p, f), 'gun');      // nor anybody round the corner of a house
    p.ammo = Math.max(0, p.ammo - M.use); p.heat += M.heat * S.up(p, 'heat') / q.pace; if (p.heat >= 1) { p.heat = 1; p.hot = true; } return M.period;
  },
  /** The machine gun on the jeep's roof: bullets like everybody's, stopped by the first body; one belt after the other. */
  mule(S, p, q, M) {
    if (p.reload > 0 || p.ammo < 1) return 0; const f = foeInCone(S, p, M.range, p.bot ? 0.35 : AUTO.cone), h = burst(S, p, () => firstHit(S, p, M.range), M.r, M.n * S.up(p, 'n') * (f ? 0.5 : 1), M.w); if (!f && !h) return 0;
    shot(S, p, M.w, f ? f.x : h.x, f ? f.z : h.z); if (f) S.hitFoe(f, M.foe * S.up(p, 'foe'), p.slot, M.w); belt(p, M, q.free); return M.period * S.up(p, 'period');
  },
  /** The autocannon: its shells go through the first body and burst a few metres on. Everybody in that strip is dead, and any elite in it is hurt. */
  herd(S, p, q, M) {
    if (p.reload > 0 || p.ammo < 1) return 0; const f = foeInCone(S, p, M.range, p.bot ? 0.35 : AUTO.cone), h = f ? null : firstHit(S, p, M.range); if (!f && !h) return 0;
    let x, z, dx, dz, len = M.pierce; if (f) { const d = Math.hypot(f.x - p.x, f.z - p.z) || 1, o = stop(S, p.x, p.z, Math.atan2(f.x - p.x, f.z - p.z), d); dx = (f.x - p.x) / d; dz = (f.z - p.z) / d; const at = o.at >= 0 ? Math.min(o.at, d) : Math.max(0, d - 1); x = p.x + dx * at; z = p.z + dz * at; len = Math.min(len, Math.max(1, o.wall - at)); }        // on its way to an elite that stands taller than the crowd it still takes the first few of them
    else { ({ x, z, dx, dz } = h); len = Math.min(len, Math.max(1, stop(S, x, z, Math.atan2(dx, dz), len, Infinity).wall)); }
    shot(S, p, M.w, x + dx * len, z + dz * len); const n = S.wipe([{ x, z, dx, dz, len, half: M.half }], p.slot, M.w); if (h && n < M.n) burst(S, p, () => firstHit(S, p, M.range), M.half, M.n - n, M.w);       // at least M.n men a shell, also where they come one by one
    const foe = M.foe * S.up(p, 'foe'); if (f) S.hitFoe(f, foe, p.slot, M.w);
    for (const o of S.state.foes) { if (o === f || FOES[o.type].soft) continue; const fx = o.x - x, fz = o.z - z, t = fx * dx + fz * dz, r = FOES[o.type].r; if (t > -r && t < len + r && Math.abs(fx * dz - fz * dx) < r + M.half) S.hitFoe(o, foe, p.slot, M.w); }
    belt(p, M, q.free); return M.period * S.up(p, 'period');
  },
};
/** So many rounds are gone; a belt or a magazine that is empty is changed, as long as there is another. free: they come out of the crate beside it, nothing to change (skills.js). */
function belt(p, M, free) { const was = Math.ceil(p.ammo / M.mag); p.ammo = Math.max(0, p.ammo - M.use); if (!free && p.ammo > 0 && Math.ceil(p.ammo / M.mag) < was) p.reload = M.change; }
/** What is worth a rocket within 15 m of a place: an elite, else the thickest cell if there are enough people around it. [x, z] or null. Lit or not if the player points there. */
export function spot(S, p, x, z) {
  const M = unitOf('rain', p.arsenal).main, F = S.field, see = c => p.aimed || S.sees(p, c); let best = 1, tx = 0, tz = 0;
  for (const f of S.state.foes) if (!FOES[f.type].soft && (p.aimed || S.spots(p, f)) && Math.hypot(f.x - x, f.z - z) < 15 && Math.hypot(f.x - p.x, f.z - p.z) > M.min) return [f.x, f.z];
  F.around(x, z, 15, (c, d) => { const n = F.walkers[c] + F.runners[c], v = n * (1 - d / 40), cx = S.L.cellX(c), cz = S.L.cellZ(c); if (v > best && Math.hypot(cx - p.x, cz - p.z) >= M.min && see(c)) { best = v; tx = cx; tz = cz; } });
  return best <= 1 || F.count(tx, tz, M.r, see) < M.least ? null : [tx, tz];
}
/** Where a rain's aim lands, held to what the rockets can reach. */
const mark = (p, M) => { const r = Math.max(M.min, Math.min(M.range, p.aimR)); return [p.x + Math.sin(p.aim) * r, p.z + Math.cos(p.aim) * r]; };
function launch(S, p, o) {
  const { main: M, ability: A } = unitOf('rain', p.arsenal), d = Math.hypot(o.x - p.x, o.z - p.z), a = S.rand() * 6.283, s = Math.sqrt(S.rand()) * (M.spread + M.scatter * S.up(p, 'scatter') * d) * (o.skill ? A.wide : 1) * steady(p), x = edge(S.L, o.x + Math.sin(a) * s), z = edge(S.L, o.z + Math.cos(a) * s), ft = M.flight + d / M.velocity;
  shot(S, p, 'rocket', x, z, ft); p.ammo--;
  S.blasts.push({ t: ft, x, z, r: M.r * S.up(p, 'r') * (o.skill ? S.up(p, 'ar') : 1), foe: M.foe * S.up(p, 'foe') * (o.skill ? S.up(p, 'an') : 1), slot: p.slot, w: 'rocket' });
}
const stopGun = (S, p) => { S.priv[p.slot].tube = -9; if (p.gat > 0) { p.gat = 0; S.ev({ t: 'gatling', slot: p.slot, on: false }); } };
/** Whatever was under way when the unit was lost. */
export function drop(S, p) { stopGun(S, p); S.priv[p.slot].ripple = null; S.skills?.clear(p); }

/** The guns for one step; beside a crate of free fire (skills.js) with all they have used put back. */
export function fire(S, p, q) {
  const o = S.skills.free(p); q.free = !!o; if (!o) { guns(S, p, q); return; } const { ammo, belt } = p; guns(S, p, q); if (p.ammo < ammo) { S.skills.spared(o, p, ammo - p.ammo); p.ammo = ammo; } if (p.belt < belt) p.belt = belt;
}
/** Everything that happens by itself in one step: reloading, ripples, the Gatling, the guns. */
function guns(S, p, q) {
  const U = unitOf(p.kind, p.arsenal), M = U.main; q.t1 -= DT * q.pace; q.t2 -= DT * q.pace;                          // pace: 1, less when the unit aims for itself (AUTO.pace)
  if (p.kind === 'rain') {
    if (p.reload > 0) { if (q.speed < 1) p.reload -= DT; if (p.reload <= 1e-6) { p.reload = 0; p.spare--; p.ammo = U.load.ammo; } }       // the crew needs the truck to stand still
    else if (p.ammo < 1 && p.spare > 0) p.reload = M.swap * S.up(p, 'period');
  } else if (p.reload > 0) { p.reload -= DT * q.pace; if (p.reload < 1e-6) p.reload = 0; }
  if (p.beltT > 0) { p.beltT -= DT; if (p.beltT <= 1e-6) { p.beltT = 0; p.spare--; p.belt = U.load.belt; } } else if (U.side && p.belt < U.side.use && p.spare > 0) p.beltT = U.side.change;
  if (p.kind === 'wick') drill(p, q, M);
  if (q.safe > 0) { q.ripple = null; return; }                         // arms are slung while running
  if (q.ripple) { const o = q.ripple; o.t -= DT; while (o.n > 0 && p.ammo > 0 && o.t <= 1e-6) { launch(S, p, o); o.n--; o.t += o.every; } if (o.n <= 0 || p.ammo < 1) q.ripple = null; }
  if (q.tube > -9) { const was = q.tube; q.tube -= DT; if (was > 1e-6 && q.tube <= 1e-6) bazooka(S, p); if (q.tube <= -U.ability.rocket.stow + 1e-6) q.tube = -9; }
  if (p.gat > 0) { gatling(S, p, q); if (p.gat > 0) drone(S, p, q); }   // the gunner's hands are full; the others go on with their rifles
  if (!q.hold && q.t1 <= 1e-6) { const late = q.t1 > 1e-6 - DT ? q.t1 : 0, t = MAIN[p.kind](S, p, q, M) || 0; q.t1 = t > DT ? t + late : t; }       // a period that is no whole number of steps still comes out right on average
  if (!q.hold && U.side && q.t2 <= 1e-6 && p.belt >= U.side.use && p.beltT <= 0) {   // hull gun: all round, for whatever gets close
    const M = U.side; let best = -M.range, at = -1; S.field.around(p.x, p.z, M.range, (c, d) => { const n = S.field.walkers[c] + S.field.runners[c], v = -d + Math.min(4, n) * 0.5; if (n > BULLET.blocks && v > best && S.sees(p, c) && reaches(S, p, c)) { best = v; at = c; } });
    let dog = null; if (S.soft) { let bd = at < 0 ? M.range : Math.max(3, -best); for (const f of S.state.foes) if (FOES[f.type].soft && f.hp > 0) { const d = Math.hypot(f.x - p.x, f.z - p.z); if (d < bd && S.spots(p, f) && open(S, p, f)) { bd = d; dog = f; } } }
    if (dog) { shot(S, p, 'mg', dog.x, dog.z); S.hitFoes(dog.x, dog.z, 2, M.foe * 2, p.slot, f => FOES[f.type].soft, 'mg'); q.t2 = next(q.t2, M.period); p.belt -= M.use; }        // three or four rounds each, not one burst for one dog in five
    else if (at >= 0) { const a = Math.atan2(S.L.cellX(at) - p.x, S.L.cellZ(at) - p.z), { x, z } = burst(S, p, () => stop(S, p.x, p.z, a, M.range + 4, 0), M.r, M.n * S.up(p, 'side'), 'mg'); shot(S, p, 'mg', x, z); S.hitFoes(x, z, 2, M.foe, p.slot, null, 'mg'); q.t2 = next(q.t2, M.period); p.belt -= M.use; }
  }
  if (U.crush && (q.t3 -= DT) <= 1e-6 && q.speed > U.crush.speed) { const K = U.crush; q.t3 = K.period; if (S.field.at(p.x, p.z) + S.field.at(p.x + Math.sin(p.ry) * 4, p.z + Math.cos(p.ry) * 4) > 0.3) { const x = p.x + Math.sin(p.ry) * 2, z = p.z + Math.cos(p.ry) * 2; S.kill(x, z, K.r, K.n, p.slot, K.w); S.hitFoes(x, z, K.r, K.foe, p.slot, null, 'crush'); } if (S.soft) S.hitFoes(p.x + Math.sin(p.ry) * 2, p.z + Math.cos(p.ry) * 2, K.r, 99, p.slot, f => FOES[f.type].soft, 'crush'); }
}

/** Sweeps its fan like a hose: each burst goes to the first body on its bearing, and says where it ended even if that is nobody. */
function gatling(S, p, q) {
  const A = unitOf('wick', p.arsenal).ability; p.gat -= DT; if (p.gat <= 1e-6) { stopGun(S, p); p.gat = 0; return; }
  if (q.t2 > 1e-6) return; q.t2 = next(q.t2, A.period); q.sweep += 2.4; const a = p.aim + Math.sin(q.sweep) * A.half; let h;
  for (let k = 0; k < A.lots; k++) { h = stop(S, p.x, p.z, a, A.range); if (h.at < 0) break; into(S, p, h, A.r, A.n / A.lots * S.up(p, 'an'), A.w); }       // the later rounds of a burst go on where the earlier ones have cleared the way
  shot(S, p, A.w, h.x, h.z);
  const f = foeInCone(S, p, A.range, A.half); if (f) S.hitFoe(f, A.foe, p.slot, A.w);
}

/** How far along the bearing a the first house stands, at most range. */
const wall = (S, p, a, range) => stop(S, p.x, p.z, a, range, Infinity).wall;
/** What a rocket that goes off here would do, in bodies; elites count for a crowd. */
const worth = (S, x, z, r) => { let n = S.field.count(x, z, r - 1); for (const f of S.state.foes) if (Math.hypot(f.x - x, f.z - z) < r * 0.7 + FOES[f.type].r) n += chief(f.type) ? 100 : FOES[f.type].soft ? 1 : 30; return n; };
/**
 * Where the squad's rocket goes off, [x, z], or null when there is nobody to send it to. A person's: the place pointed at, or the thickest spot within `near` metres of it; a house on the way takes it.
 * Nobody there, or nobody pointing: the thickest crowd in reach that some lamp shows and no house hides.
 */
export function tube(S, p, aimed = p.aimed) {
  const R = unitOf('wick', p.arsenal).ability.rocket, F = S.field, { L } = S;
  if (aimed) {
    const far = Math.max(R.min, Math.min(R.range, p.aimR)), at = wall(S, p, p.aim, far), x = p.x + Math.sin(p.aim) * at, z = p.z + Math.cos(p.aim) * at; let best = worth(S, x, z, R.r), o = [x, z];
    if (at >= far - 0.01) F.around(x, z, R.near, c => { const cx = L.cellX(c), cz = L.cellZ(c), d = Math.hypot(cx - p.x, cz - p.z); if (d < R.min || d > R.range) return; const v = worth(S, cx, cz, R.r); if (v > best * 1.1 && clear(L, p.x, p.z, cx, cz)) { best = v; o = [cx, cz]; } });
    if (best > 0.3 || S.priv[p.slot].cmd.manual) return o;
  }
  const list = []; F.around(p.x, p.z, R.range, c => { if (F.walkers[c] + F.runners[c] <= BULLET.blocks || !S.sees(p, c)) return; const x = L.cellX(c), z = L.cellZ(c), d = Math.hypot(x - p.x, z - p.z); if (d >= R.min && d <= R.range) list.push([x, z, worth(S, x, z, R.r)]); });
  for (const f of S.state.foes) { const d = Math.hypot(f.x - p.x, f.z - p.z); if (d >= R.min && d <= R.range && S.spots(p, f)) list.push([f.x, f.z, worth(S, f.x, f.z, R.r)]); }
  list.sort((a, b) => b[2] - a[2]); const o = list.find(o => clear(L, p.x, p.z, o[0], o[1])); return o ? [o[0], o[1]] : null;
}
function bazooka(S, p) {
  const R = unitOf('wick', p.arsenal).ability.rocket, o = tube(S, p); if (!o) return; const ft = Math.hypot(o[0] - p.x, o[1] - p.z) / R.velocity; shot(S, p, R.w, o[0], o[1], ft);
  S.blasts.push({ t: ft, x: o[0], z: o[1], r: R.r, foe: R.foe, slot: p.slot, w: R.w });
}
/** The drone circles over the squad and takes the nearest it can see, body or elite; what a burst has left over goes to the next. */
function drone(S, p, q) {
  if ((q.t3 -= DT) > 1e-6) return; const D = unitOf('wick', p.arsenal).ability.drone, F = S.field, { L } = S, see = c => sees(L, p.x, D.y, p.z, L.cellX(c), 1, L.cellZ(c)); q.t3 = next(q.t3, D.period);
  const list = []; F.around(p.x, p.z, D.range - 2, (c, d) => { if (F.walkers[c] + F.runners[c] > BULLET.blocks && S.sees(p, c)) list.push([d, c, null]); }); for (const f of S.state.foes) { const d = Math.hypot(f.x - p.x, f.z - p.z) - FOES[f.type].r; if (d < D.range && S.spots(p, f)) list.push([d, -1, f]); }
  list.sort((a, b) => a[0] - b[0]); let n = D.n * S.up(p, 'an'), to = null, tries = 0;
  for (const [, c, f] of list) {
    if (f ? !sees(L, p.x, D.y, p.z, f.x, FOES[f.type].chest, f.z) : !see(c)) continue; const x = f ? f.x : L.cellX(c), z = f ? f.z : L.cellZ(c); to ??= [x, z];
    if (f) { S.hitFoe(f, D.foe, p.slot, D.w); break; } F.spent = 0; S.kill(x, z, D.r, n, p.slot, D.w, see); n -= F.spent; if (n < 0.05 || ++tries > 4) break;
  }
  if (to) S.ev({ t: 'shot', w: D.w, slot: p.slot, tx: edge(S.L, to[0]), tz: edge(S.L, to[1]), n: D.rounds });
}

/** Where a carrier's missile goes: { x, z, f }. The elite pointed at; else the nearest one in reach that some lamp shows; else the place pointed at, or the wall before it. */
export function lock(S, p, A = unitOf('herd', p.arsenal).ability, ok = null) {
  const list = S.state.foes.filter(f => f.hp > 0 && !FOES[f.type].soft && (!ok || ok(f))).map(f => ({ f, d: Math.hypot(f.x - p.x, f.z - p.z), off: Math.abs(wrap(Math.atan2(f.x - p.x, f.z - p.z) - p.aim)) })).filter(o => o.d >= A.min && o.d <= A.range && clear(S.L, p.x, p.z, o.f.x, o.f.z));
  const near = list.filter(o => o.off <= A.cone && (p.aimed || S.spots(p, o.f))).sort((a, b) => a.off * a.d - b.off * b.d)[0] ?? list.filter(o => S.spots(p, o.f)).sort((a, b) => a.d - b.d)[0]; if (near) return { x: near.f.x, z: near.f.z, f: near.f };
  const far = Math.max(A.min, Math.min(A.range, p.aimR)), at = wall(S, p, p.aim, far); return { x: p.x + Math.sin(p.aim) * at, z: p.z + Math.cos(p.aim) * at, f: null };
}
/** Returns false when there is nothing to fire it with. */
export function ability(S, p) {
  if (S.skills.has(p)) return S.skills.press(p);                       // one of the federations' own (skills.js)
  const U = unitOf(p.kind, p.arsenal), A = U.ability, sx = Math.sin(p.aim), sz = Math.cos(p.aim), q = S.priv[p.slot];
  if (p.kind === 'rain' ? p.ammo < 1 || p.reload > 0 : p.charges < 1) return false; if (p.kind !== 'rain') p.charges--; p.cd = A.cd * S.up(p, 'cd'); S.skills.note(p);
  if (p.kind === 'anvil') {                                            // a fan of pellets: nobody lives in the first rows of people they come to
    const hits = new Map(); shot(S, p, 'canister', p.x + sx * A.range, p.z + sz * A.range); for (let k = 0; k < A.rays; k++) {
      const a = p.aim + (k / (A.rays - 1) * 2 - 1) * A.half; let from = 1, last = -1; for (let row = 0; row < A.rows; row++) { let h; do { h = stop(S, p.x, p.z, a, A.range, from); from = h.at + 2; } while (h.at >= 0 && h.c === last); if (h.at < 0) break; last = h.c; hits.set(h.c, { c: h.c, x: S.L.cellX(h.c), z: S.L.cellZ(h.c) }); }
    } S.wipe([...hits.values()], p.slot, 'canister');
    for (const f of S.state.foes) { const dx = f.x - p.x, dz = f.z - p.z; if (Math.hypot(dx, dz) < A.range + 3 && Math.abs(wrap(Math.atan2(dx, dz) - p.aim)) < A.half && open(S, p, f)) S.hitFoe(f, A.foe, p.slot); }
  } else if (p.kind === 'rain') {                                      // everything left in the pod, in one go
    const [x, z] = mark(p, U.main), d = Math.hypot(x - p.x, z - p.z); q.ripple = { x, z, n: p.ammo, every: A.every, t: 0, skill: true };
    S.ev({ t: 'salvo', slot: p.slot, tx: edge(S.L, x), tz: edge(S.L, z), r: (U.main.spread + U.main.scatter * S.up(p, 'scatter') * d) * A.wide + U.main.r * S.up(p, 'r') * S.up(p, 'ar'), n: p.ammo, ft: U.main.flight + d / U.main.velocity });
  } else if (p.kind === 'mule') S.crates.put(p);
  else if (p.kind === 'herd') {                                        // one missile, over people's heads but not through houses
    const o = lock(S, p, A), d = Math.hypot(o.x - p.x, o.z - p.z), ft = d / A.velocity; shot(S, p, A.w, o.x, o.z, ft); S.blasts.push({ t: ft, x: o.x, z: o.z, r: A.r, foe: A.foe * S.up(p, 'an'), slot: p.slot, w: A.w, prey: o.f });
  } else if (p.kind === 'wick') { p.gat = A.time * S.up(p, 'time') + A.draw; q.t2 = A.draw; q.sweep = 0; q.t3 = A.draw + DT; q.tube = A.rocket.draw; S.ev({ t: 'gatling', slot: p.slot, on: true }); }
  else {                                                               // left, right, left, right: all to one place
    let [x, z] = strikeMark(p.x, p.z, p.aim, p.aimR, p.arsenal); if (!spies(S, p, x, z)) { const o = below(S, p, A.range); if (o && Math.hypot(o[0] - p.x, o[1] - p.z) >= A.min) [x, z] = o; }      // a house in the way: whoever is in sight nearest to it
    const tx = edge(S.L, x), tz = edge(S.L, z); shot(S, p, 'strike', tx, tz, 1);
    for (const o of strikePlan(S.L, p.x, p.z, tx, tz, p.arsenal)) S.blasts.push({ t: o.at + o.ft, x: o.x, y: o.y, z: o.z, r: A.r, foe: A.foe, slot: p.slot, w: 'strike', house: o.house });
  }
  return true;
}

/** Shells in the air. Hostile ones (acid) hurt units instead. */
export function stepBlasts(S) {
  let k = 0; const list = S.blasts;
  for (const b of list) {
    b.t -= DT; if (b.prey?.hp > 0) { b.x = b.prey.x; b.z = b.prey.z; } if (b.t > 0) { list[k++] = b; continue; }       // prey: a missile stays with whom it was sent after
    if (b.skill) { S.skills.land(b); continue; }
    S.ev({ t: 'blast', x: b.x, z: b.z, r: b.r, w: b.w });
    if (b.w === 'acid') { for (const p of S.state.players) if (!p.down && Math.hypot(p.x - b.x, p.z - b.z) < b.r + 1) S.hurt(p, p.y > 5 ? b.dmg * b.air : b.dmg); if (b.gate >= 0) S.hitGate(b.gate, b.gateDmg); if (b.towerDmg) S.hitTower(b.towerDmg); continue; }
    S.ruin.blast(b); if (b.house) continue;                                             // it met a house on its way, high above the street
    S.wipe([{ x: b.x, z: b.z, r: b.r }], b.slot, b.w); S.hitFoes(b.x, b.z, b.r * 0.7, b.foe, b.slot);
  }
  list.length = k;
}
