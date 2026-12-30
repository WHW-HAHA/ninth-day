// What flies and what it does when it lands. One function per weapon; the numbers that matter for the rules come with the events (docs/design/TECH.md 8.4).
// Whose it is can be told at a glance: the player's own shots are bright, a team mate's two thirds of that, everybody else's under half and thinned out with distance.
import { ORANGE, BAND } from './support-view.js';
import { strikePlan } from '../shared/strike.js';
import { Vector3 } from 'three';
import { layout as L } from '../shared/layout.js';
import { UNITS, FOES, BULLET, AUTO } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';
import { DAY } from './day.js';
import { groundY, roofAt } from './world.js';
import { FLASH, SMOKE, SPARK, HEAD, DUST, SHOCK, JET, BALL, WAVE, ROCKET, MISSILE, DART, BAZOOKA } from './fx.js';
import { CHUNK, PUFF } from './unit-fx.js';
import { createSkillFx } from './fx-skills.js';
import { STANCE } from '../sim/brace.js';

const P3 = new Vector3(), TAU = Math.PI * 2, { sin, cos, max, min, hypot, random, sqrt, floor } = Math, rnd = n => (random() - 0.5) * n, V = { x: 0, y: 0, z: 0, set(x, y, z) { V.x = x; V.y = y; V.z = z; return V; } };
// LINE: ours is amber, a team mate's is bone, as bright as his cyan was (ART-024). ACID flies and glows; BILE is what is left of it on the ground, and hurts nobody any more (GD-041).
const BRIGHT = { me: 1, mate: 0.62, other: 0.42 }, LINE = { ...BAND, me: ORANGE }, ACID = [0.62, 0.80, 0.05], BILE = [0.25, 0.27, 0.018], SLAG = [1.5, 0.42, 0.05];
const BLOOD = DAY ? [0.058, 0.021, 0.016] : [0.090, 0.030, 0.022];                                 // the mist of a hit: a dark brown, never red (C-171). What stays on bodies and streets is gore.js's business
const [DR, DG, DB] = DAY ? [0.46, 0.37, 0.26] : [0.34, 0.35, 0.37], SHELL = 900;                 // SHELL: speed of the tank round
/** Every how many rounds one is a tracer: rifles, the gatling, the hull gun, the gunship's gun. Counted on what is fired, not on what is drawn. */
export const TRACER_EVERY = 10;
const FIRED = { rifle: UNITS.wick.main.use, mg: UNITS.anvil.side.use, gun: 5, gatling: 60 };       // rounds: rifle per man and event, mg and gun per event, gatling per second
/** Metres along a line until a building stands in the way. */
export function clear(x, z, dx, dz, far, step = 2) { for (let s = step; s < far; s += step) { const c = L.cellOf(x + dx * s, z + dz * s); if (c < 0 || L.grid.solid[c]) return s - step; } return far; }

/** units, foes, anim, muzzle: from actors.js. ufx draws the pieces that fly. fling: (x, z, r, opt) throws the horde about. */
export function createArms({ fx, ufx, units, foes, anim, muzzle, low }) {
  const landings = [], bits = new Float64Array(300), gats = new Float32Array(units.length); let t = 0, focus = { x: 0, z: 0 }, R = 80, bit = 0;
  /** Everybody a round can hit that is not of the crowd: actors.js's own, and the beasts of the cities (game/beasts.js hangs its map on theirs). */
  function* living() { yield* foes.values(); if (foes.beasts) yield* foes.beasts.values(); }
  const fling = (...a) => fx.fling?.(...a), seen = (x, z, pad = 1.25) => Math.abs(x - focus.x) < R * 1.9 * pad && Math.abs(z - focus.z) < R * 1.4 * pad;
  const rankOf = (team, x, z) => (team === 'me' ? 3 : team === 'mate' && hypot(x - focus.x, z - focus.z) < 60 ? 2 : 1);
  /** Share of a stream of small shots worth drawing. */
  const share = u => (u.team === 'me' ? 1 : max(0.25, (u.team === 'mate' ? 0.85 : 0.6) - hypot(u.x - focus.x, u.z - focus.z) / 260)) * (low() ? 0.6 : 1), rounds = v => floor(v) + (random() < v % 1 ? 1 : 0);
  /** Pieces of bodies and street, thrown by a hit. They land and lie for a moment. */
  function pieces(x, z, n, v, s, dx = 0, dz = 0) { const cap = fx.limit.bits, g = groundY(x, z); for (let i = 0; i < n; i++) { bit = (bit + 1) % cap; if (bits[bit] > t) return; const a = random() * TAU, u = v * (0.3 + random() * 0.8), life = 1.6 + random() * 1.6, dark = random() < 0.6; if (!ufx.put(CHUNK, x + cos(a), g + 0.5 + random(), z + sin(a), cos(a) * u + dx, v * (0.55 + random() * 0.75), sin(a) * u + dz, life, s * (0.45 + random() * 0.9), g, dark ? 0.05 : 0.13, dark ? 0.04 : 0.12, dark ? 0.035 : 0.11, 0.22, -22, 0, true)) return; bits[bit] = t + life; } }
  /** Where a small round strikes: a pinch of dust, or water on a wet street. */
  function strike(x, z, k = 1, delay = 0) { const y = roofAt(x, z) || groundY(x, z); fx.put(JET, x, y + 0.05, z, rnd(2), 5.2 * k * (0.7 + random() * 0.6), rnd(2), 0.42, 0.13 * k, 0.3 * k, DR, DG, DB, -20, 0, delay); if (random() < 0.45) fx.put(SPARK, x, y + 0.2, z, rnd(8), 4 + random() * 5, rnd(8), 0.28, 0.035, 0.03, 2.4, 1.2, 0.35, -20, 0, delay); }

  /** Bullets stop at the first living body, the way sight() in src/sim/weapons.js counts it: a cell with somebody in it, or an elite on the line. Only the tank's shell goes through people.
   *  E: where the round ends, how far that is, and into what: 'body', 'wall', or '' for the ground at the end of its range. deep: pellets may get this much further into the crowd. */
  const E = { x: 0, y: 0, z: 0, d: 0, into: '' }, HEART = { brute: 3, spitter: 2.1, boss: 8, dog: 0.5, charger: 1.3, siege: 3.6 }, ends = []; let field = null, calls = null, now_ = null;
  function flight(x, z, dx, dz, far, deep = 0) {
    let d = 2, into = ''; for (; d < far; d++) { const c = L.cellOf(x + dx * d, z + dz * d); if (c < 0 || L.grid.solid[c]) { into = 'wall'; d--; break; } if (field && field.walkers[c] + field.runners[c] > BULLET.blocks) { into = 'body'; break; } } d = min(d, far); let y = into ? 1.35 : 0.2;
    if (into === 'body') d += 0.9 - random() * 1.2 + deep * random(); for (const f of living()) { const fx = f.x - x, fz = f.z - z, a = fx * dx + fz * dz, r = FOES[f.type].r; if (a > 2 && a - r * 0.7 < d && Math.abs(fx * dz - fz * dx) < r) { d = a - r * 0.7; y = HEART[f.type]; into = 'body'; } }
    E.x = x + dx * d; E.z = z + dz * d; E.y = y + (roofAt(E.x, E.z) ? 0 : groundY(E.x, E.z)); E.d = d; E.into = into; return E;
  }
  /** To the point the rules gave: D metres at bearing a, scattered in depth only towards the shooter. */
  const full = (x, z) => { const c = L.cellOf(x, z); return c >= 0 && field && field.walkers[c] + field.runners[c] > BULLET.blocks; };
  function along(x, z, a, D) { const dx = sin(a), dz = cos(a), d = max(1.5, D + 0.5 - random() * 0.9); E.x = x + dx * d; E.z = z + dz * d; E.into = full(x + dx * (D + 1), z + dz * (D + 1)) || full(E.x, E.z) ? 'body' : clear(x, z, dx, dz, D + 4) < D + 1 ? 'wall' : ''; E.y = (E.into ? 1.35 : 0.2) + (roofAt(E.x, E.z) ? 0 : groundY(E.x, E.z)); E.d = d; return E; }
  /** One round from x, z to where the rules say it stopped (tx, tz), up to `wide` metres to the side. An elite is aimed at over the heads of the crowd, so nobody else is in the way. */
  function round_(x, z, tx, tz, wide) {
    for (const f of living()) if (hypot(f.x - tx, f.z - tz) < 1.5) { const D = max(1, hypot(f.x - x, f.z - z)), r = FOES[f.type].r, k = 1 - r * 0.6 / D; E.x = x + (f.x - x) * k + rnd(r * 0.8); E.z = z + (f.z - z) * k + rnd(r * 0.8); E.y = HEART[f.type] + rnd(r * 0.4) + groundY(f.x, f.z); E.d = D * k; E.into = 'body'; return E; }
return along(x, z, Math.atan2(tx - x, tz - z) + rnd(wide * 2) / max(8, hypot(tx - x, tz - z)), hypot(tx - x, tz - z));
  }
  /** What a round does where it ends: a spark and a pinch of dark mist thrown back at the shooter, or dust off the ground. Nothing shows behind the body it hit. */
  const mark = o => { ends.push({ x: o.x, y: o.y, z: o.z, t, body: o.into === 'body' }); if (ends.length > 12) ends.shift(); };
  function impact(o, x, z, k, delay, own) {
    if (own) mark(o); if (o.into !== 'body') { strike(o.x, o.z, k, delay); return; }
    const bx = (x - o.x) / max(1, o.d), bz = (z - o.z) / max(1, o.d); fx.put(DUST, o.x + bx * 0.3, o.y, o.z + bz * 0.3, bx * 3 + rnd(1.5), 0.8, bz * 3 + rnd(1.5), 0.7, 0.3 * k, 1.15 * k, ...BLOOD, -3, 2, delay);
    if (random() < 0.7) fx.put(SPARK, o.x + bx * 0.2, o.y, o.z + bz * 0.2, bx * (4 + random() * 5) + rnd(4), 2 + random() * 3, bz * (4 + random() * 5) + rnd(4), 0.24, 0.045 * k, 0.03, 2.8, 1.3, 0.35, -20, 0, delay);
  }

  /** How many of the next n rounds of this unit's gun are fired before the next tracer: runs on through bursts and pauses. Units start at different places in the belt, so that a line of guns does not blink in step. */
  const belts = new Map(), tally = window.__tally = {}; function counter(u, w) { const k = w + u.slot; if (!belts.has(k)) belts.set(k, { n: (u.slot * 7 + 3) % TRACER_EVERY }); return belts.get(k); }
  const SPEED = 220;                                                    // metres a second as drawn: slower than the real thing, so that a round can be followed
  const PALE = DAY ? 0.5 : 0.3;                                         // the nine others by night: hardly there
  /** Our own rounds are the warm ones; everybody else's are bone, and never brighter than seven tenths of ours (GD-043), so that thirty guns do not hide one's own. HOT: the glow round a tracer, its core, the light it throws. */
  const PLAIN = { me: [4, 2.1, 0.6], mate: [2.42, 2.27, 1.88] }, HOT = { me: [[1.35, 0.3, 0.035], [4.4, 3.5, 2.3], [1, 0.46, 0.14]], mate: [[0.47, 0.44, 0.365], [3.75, 3.52, 2.92], [0.6, 0.56, 0.46]] }, SOLID = { me: 1, mate: 0.62, other: 0.42 };
  /** One round that has been fired, from x, y, z to o (flight / round_). Returns whether it was a tracer. */
  function bullet(u, w, x, y, z, o, dl, wide, hard = 1) {      // what is seen of a round is the few metres it is in right now, never a line from the gun to the target
    const own = u.team === 'me', c = counter(u, w), hot = c.n++ % TRACER_EVERY === 0, k = own ? 0.85 : BRIGHT[u.team] * 0.95, q = (tally[w] ??= { fired: 0, tracers: 0 }); q.fired++; if (hot) q.tracers++;
    if (!hot) {
      const some = own ? 1 : (u.team === 'mate' ? 0.35 : DAY ? 0.3 : 0) * (low() ? 0.6 : 1); if (random() < some) { const [r, g, b] = own ? PLAIN.me : PLAIN.mate; fx.tracer(x, y, z, o.x, o.y, o.z, SPEED, wide, r * k * PALE, g * k * PALE, b * k * PALE, dl, 2.6); }
      if (random() < (own ? 0.75 : 0.3 * share(u))) impact(o, x, z, hard, dl + o.d / SPEED, own); else if (own) mark(o); return false;
    }
    // the tracer: slow enough to follow, a wide red glow with a white-hot core, a little light where it passes and where it stops
    const v = SPEED, b = DAY ? 0.6 : own ? 1.3 : u.team === 'mate' ? 0.9 : 0.72, y1 = o.y, [glow, core, lamp] = own ? HOT.me : HOT.mate; if (DAY) fx.tracer(x, y, z, o.x, y1, o.z, v, wide * 1.1, SOLID[u.team], 0, 0, dl, 4, 0, 1); else { fx.tracer(x, y, z, o.x, y1, o.z, v, wide * 2.2 + 0.02, glow[0] * b, glow[1] * b, glow[2] * b, dl, 6); fx.tracer(x, y, z, o.x, y1, o.z, v, wide * 1.1, core[0] * b, core[1] * b, core[2] * b, dl, 4); }      // by day: bone with an edge of ink (fx.js), or pale concrete swallows it
    if (!DAY && u.team !== 'other') { const i = 0.55; fx.light(x + (o.x - x) * i, 1.6, z + (o.z - z) * i, 9, 26 * b, ...lamp, 0.1, dl + o.d * i / v); fx.light(o.x, 1.4, o.z, 8, 34 * b, ...lamp, 0.14, dl + o.d / v); }
    impact(o, x, z, hard * 1.6, dl + o.d / v, own); fx.put(FLASH, o.x + (x - o.x) / max(1, o.d) * 0.4, o.y, o.z + (z - o.z) / max(1, o.d) * 0.4, 0, 0, 0, 0.08, 0.5, 0.9, 3 * b, 1.3 * b, 0.35 * b, 0, 0, dl + o.d / v);
    if (o.into !== 'body' && random() < 0.3) { const dx = (o.x - x) / max(1, o.d), dz = (o.z - z) / max(1, o.d), s = o.into === 'wall' ? -0.5 : 1; fx.put(SPARK, o.x, o.y + 0.2, o.z, dx * 26 * s + rnd(22), 13 + random() * 12, dz * 26 * s + rnd(22), 0.7 + random() * 0.4, 0.075, 0.05, 3.4, 1.1, 0.16, -9, 0.6, dl + o.d / v); }      // glances off and burns out in the air
    return true;
  }

  /* ---------- the tank ---------- */
  /** The muzzle of a big gun: a tongue of fire, and the pressure pushing rain and dust away from under the barrel. w: how large. */
  function roar(u, mx, my, mz, dx, dz, k, w = 1) {
    fx.put(FLASH, mx + dx * 1.6, my, mz + dz * 1.6, 0, 0, 0, 0.08, 3.4 * w, 4.6 * w, 4.2, 2.8, 1.3); const g = u.y + 0.3, n = fx.some(6) + 2; for (let i = 0; i < n; i++) { const q = i / n, v = 42 * w * (1 - q * 0.75); fx.put(BALL, mx + dx * q, my, mz + dz * q, dx * v + rnd(5), rnd(4) + 1, dz * v + rnd(5), 0.55 + random() * 0.4, 0.5 * w, (1.6 + q * 0.7) * w, 0.2, DAY ? 0.3 : 0.14, 1, 1.5, 6.5); }
    for (const s of [-1, 1]) for (let i = 0; i < fx.some(2); i++) fx.put(BALL, mx, my, mz, dz * s * (9 + i * 8) + dx * 5, 0.5, -dx * s * (9 + i * 8) + dz * 5, 0.4, 0.4, 1.2, 0.25, 0.14, 0.9, 0, 6);
    fx.put(SHOCK, mx + dx, g, mz + dz, 0, 0, 0, 0.5, 1, 9 * w, DR, DG, DB); for (let i = 0, c = fx.some(9); i < c; i++) { const a = i / c * TAU; fx.put(DUST, mx + cos(a) * 1.5, g + 0.4, mz + sin(a) * 1.5, cos(a) * 14 + dx * 5, 0.5, sin(a) * 14 + dz * 5, 0.9 + random() * 0.5, 0.9, 3.4, DR, DG, DB, 0, 3.2); }
    fx.light(mx + dx * 3, my + 1.5, mz + dz * 3, 34 * w, 1500 * (0.5 + k * 0.5), 1, 0.66, 0.3, 0.14);
  }
  function cannon(e, u) {
    const d = u.model.userData, k = BRIGHT[u.team]; u.side ^= 1; u.fire[u.side] = t; const m = muzzle(u, d.muzzles?.[u.side]), mx = m.x, my = m.y, mz = m.z, D = max(1, hypot(e.tx - mx, e.tz - mz)), dx = (e.tx - mx) / D, dz = (e.tz - mz) / D; anim.shove(u, 0.75);
    fx.tracer(mx, my, mz, e.tx, 0.9, e.tz, SHELL, 0.2, 4.2 * k, 2.9 * k, 1.5 * k, 0, 25); if (e.from < D) fx.tracer(mx + dx * e.from, 0.5, mz + dz * e.from, e.tx, 0.5, e.tz, SHELL, 1.1, 0.5 * k, 0.17 * k, 0.03 * k, e.from / SHELL, 25, 0.5); fx.tracer(mx, my, mz, e.tx, 0.9, e.tz, SHELL, 0.13, 0.62 * k, 0.36 * k, 0.17 * k, 0, 25, 0.34);
    if (u.stance === STANCE.act) skills.quick(e, u, mx, my, mz, dx, dz); if (fx.whole()) { fx.put(FLASH, mx, my, mz, 0, 0, 0, 0.12, 7, 9, 3, 1.9, 0.8); return; }
    roar(u, mx, my, mz, dx, dz, k);
    // The corridor (GDD C.10: a passing shell knocks people down the way it flies, it lifts nobody; horde.js sees to that). From the first body to the end everyone on the line is thrown aside, one after the other
    const off = hypot(mx - u.x, mz - u.z), from = max(2, e.from - off), steps = Math.ceil((D - from) / 5), q = low() ? 0.5 : 1;
    for (let i = 0; i <= steps; i++) { const s = min(D, from + i * 5), x = mx + dx * s, z = mz + dz * s, dl = s / SHELL + i * 0.006; if (!seen(x, z)) continue; 
      for (const w of [0.18, 0.36, 0.52]) if (w > dl) fx.later(w, () => fling(x, z, 2.6, { dir: [dx, dz], power: 0.5 }));      // the lane stays open for a moment before the crowd closes it
      fx.later(dl, () => { fling(x, z, 3.6, { dir: [dx, dz], power: 1 }); if (i % 2 === 0) pieces(x, z, rounds(2.5 * q), 4, 0.14, dx * 12, dz * 12);
        for (const w of [-1, 1]) { const v = 7 + random() * 9, f = 6 + random() * 12; if (random() < q * 0.35) fx.put(DUST, x + dz * w + rnd(5), 0.4, z - dx * w + rnd(5), dz * w * v + dx * f, 0.5, -dx * w * v + dz * f, 0.4 + random() * 0.3, 0.6, 1.4 + random() * 1.4, DR * 0.62, DG * 0.62, DB * 0.62, 0, 2.6); }
        fx.put(SPARK, x, 0.7, z, dx * 22 + rnd(8), 3 + random() * 5, dz * 22 + rnd(8), 0.45, 0.05, 0.05, 3, 1.5, 0.4, -16, 1); }); }
  }
  function canister(e, u) {
    const d = u.model.userData, k = 0.5 + BRIGHT[u.team] * 0.5, m = muzzle(u, d.muzzles?.[0]), x = m.x, y = m.y, z = m.z, A = unitOf('anvil', u.sys).ability, dx = sin(u.aim), dz = cos(u.aim); u.fire[0] = u.fire[1] = t; anim.shove(u, 1.35);
    const n = low() ? 12 : 22, own = false; for (let i = 0; i < n; i++) { const a = u.aim + ((i + random()) / n * 2 - 1) * A.half, o = flight(x, z, sin(a), cos(a), A.range * (0.75 + random() * 0.25), 5), ex = o.x, ez = o.z, r = o.d; fx.tracer(x, y, z, ex, o.y, ez, 270 + random() * 90, 0.07, 3.4 * k, 2 * k, 0.75 * k, 0, 7); if (i % 2) impact(o, x, z, 1.3, r / 300, own); }
    fx.put(FLASH, x + dx * 2, y, z + dz * 2, 0, 0, 0, 0.1, 5, 7, 4.4, 2.9, 1.3); for (let i = 0, c = fx.some(12) + 3; i < c; i++) { const a = u.aim + rnd(A.half * 2.6), v = 20 + random() * 42; fx.put(BALL, x, y, z, sin(a) * v, rnd(3), cos(a) * v, 0.6 + random() * 0.4, 0.7, 2.6, 0.22, 0.16, 1, 0, 5); }
    fx.put(SHOCK, x, u.y + 0.3, z, 0, 0, 0, 0.55, 1, 12, DR, DG, DB); fx.light(x + dx * 5, y + 2, z + dz * 5, 44, 2600, 1, 0.64, 0.28, 0.17);
    for (const [r, w, dl] of [[7, 3.4, 0.03], [15, 6, 0.06], [25, 9, 0.1], [36, 12, 0.14], [46, 14, 0.18]]) fx.later(dl, () => { const px = x + dx * r, pz = z + dz * r; fling(px, pz, w, { dir: [dx, dz], power: 1.2, n: 14 + r * 0.8 }); pieces(px, pz, low() ? 1 : 4, 9, 0.15, dx * 10, dz * 10); // the front rows go down in one piece, further back it thins out
      for (let i = 0, c = fx.some(5); i < c; i++) { const a = u.aim + ((i + 0.5) / c * 2 - 1) * A.half; fx.put(DUST, x + sin(a) * r, 0.8, z + cos(a) * r, sin(a) * 11, 1, cos(a) * 11, 1.7 + random() * 0.8, 1.8, 5.2, DR, DG, DB, 0, 2); } });
    for (let i = 0; i < 4; i++) { const a = u.aim + ((i + 0.5) / 4 * 2 - 1) * A.half, r = 14 + random() * 26; fx.marks.pits(x + sin(a) * r, z + cos(a) * r, sin(a), cos(a), 9, 1.7); }
  }
  function coax(e, u) {
    if (u.kind === 'mule') u.fire[0] = t; const own = u.team === 'me', k = BRIGHT[u.team], n = FIRED.mg, m = muzzle(u, u.model.userData.mg), x = m.x, y = m.y, z = m.z;
    for (let i = 0; i < n; i++) bullet(u, 'mg', x, y, z, round_(x, z, e.tx, e.tz, 0.8), i * 0.11, 0.05, 0.9);
    if (n) fx.put(FLASH, x, y, z, 0, 0, 0, 0.05, 0.7, 1, 3 * k, 1.9 * k, 0.75 * k);
  }

  /* ---------- the carrier and the jeep (GDD C.36) ---------- */
  /** One shell of the autocannon. It opens the first few metres of a crowd and no more, so what is seen is a short bright streak and dust at its end, a good deal less than the tank's. */
  function chain(e, u) {
    const d = u.model.userData, k = BRIGHT[u.team], own = u.team === 'me'; u.fire[0] = t; const m = muzzle(u, d.muzzles?.[0]), x = m.x, y = m.y, z = m.z, D = max(1, hypot(e.tx - x, e.tz - z)), dx = (e.tx - x) / D, dz = (e.tz - z) / D, dl = D / FLAT, g = groundY(e.tx, e.tz); anim.shove(u, 0.14);
    fx.tracer(x, y, z, e.tx, g + 0.8, e.tz, FLAT, 0.1, 4.4 * k, 2.3 * k, 0.8 * k, 0, 8); if (fx.whole()) return; fx.put(FLASH, x + dx * 0.5, y, z + dz * 0.5, 0, 0, 0, 0.055, own ? 1.4 : 1, own ? 2 : 1.4, 3.4 * k, 2.1 * k, 0.85 * k);
    if (own || random() < share(u)) fx.light(x + dx * 2, y + 1, z + dz * 2, 15, 170 * k, 1, 0.66, 0.3, 0.07); if (!low() && random() < share(u)) fx.put(DUST, x + dx, u.y + 0.8, z + dz, dx * 6 + rnd(3), 0.6, dz * 6 + rnd(3), 0.6, 0.4, 1.5, DR * 0.7, DG * 0.7, DB * 0.7, 0, 3);
    if (!seen(e.tx, e.tz)) return; const P = UNITS.herd.main.pierce; fx.later(dl, () => { for (let s = 0; s <= P; s += 2.5) fling(e.tx - dx * (P - s), e.tz - dz * (P - s), 1.6, { dir: [dx, dz], power: 0.6 });
      fx.put(FLASH, e.tx, g + 0.7, e.tz, 0, 0, 0, 0.07, 0.8, 1.3, 2.8 * k, 1.5 * k, 0.5 * k); if (own || random() < share(u)) { strike(e.tx, e.tz, 1.5); pieces(e.tx - dx, e.tz - dz, rounds(low() ? 0.4 : 1.6), 4, 0.12, dx * 8, dz * 8); for (let i = 0; i < 2; i++) fx.put(SPARK, e.tx, g + 0.6, e.tz, dx * 12 + rnd(10), 3 + random() * 5, dz * 12 + rnd(10), 0.35, 0.05, 0.04, 3, 1.5, 0.4, -18, 0.6); } });
  }
  const FLAT = 420;                                                      // metres a second its shells are drawn at
  /** The missile: slower than the squad's rocket and brighter behind, so that one sees where it goes. The rules keep it on whom it was sent after. */
  function missile(e, u) {
    const d = u.model.userData, m = muzzle(u, d.tube), x = m.x, y = m.y, z = m.z, D = max(1, hypot(e.tx - x, e.tz - z)), ft = max(0.08, e.ft ?? D / UNITS.herd.ability.velocity), end = 1.6 + (roofAt(e.tx, e.tz) ? 0 : groundY(e.tx, e.tz)), vx = (e.tx - x) / ft, vy = (end - y) / ft, vz = (e.tz - z) / ft, k = BRIGHT[u.team], dx = (e.tx - x) / D, dz = (e.tz - z) / D; anim.shove(u, 0.3);
    landings.push({ t: t + ft, x: e.tx, z: e.tz, team: u.team, w: 'missile' }); if (u.team !== 'other') fx.guides.ring(e.tx, e.tz, unitOf('herd', u.sys).ability.r, 0.12, LINE[u.team], { life: ft + 0.05, k: 0.8, from: unitOf('herd', u.sys).ability.r * 1.6, over: u.team === 'me' });
    fx.trail(x, y, z, vx, vy, vz, 0, ft, 0.16, 1.9, low() ? 3 : max(4, Math.ceil(D / 10)), -0.42); fx.put(MISSILE, x, y, z, vx, vy, vz, ft, 2.8, 0.50, ...BAND[u.team], 0); if (!seen(x, z) || fx.whole()) return;
    fx.put(FLASH, x, y, z, 0, 0, 0, 0.08, 1.2, 1.9, 2.8 * k, 1.7 * k, 0.6 * k); fx.light(x - dx * 2, y + 1, z - dz * 2, 18, 190 * (0.4 + 0.6 * k), 1, 0.62, 0.28, 0.14); for (let i = 0; i < fx.some(2) + 1; i++) fx.put(BALL, x - dx * 1.6, y, z - dz * 1.6, -dx * (12 + random() * 8), 0.3, -dz * (12 + random() * 8), 0.45, 0.35, 1.3, 0.15, DAY ? 0.4 : 0.24, 0.9, 0, 5);
    for (let i = 0, c = fx.some(6) + 2; i < c; i++) { const q = rnd(0.7), v = 6 + random() * 9; fx.put(DUST, x - dx * 1.8, y - 0.2, z - dz * 1.8, (-dx * cos(q) - dz * sin(q)) * v, random() * 0.8, (-dz * cos(q) + dx * sin(q)) * v, 1.2 + random() * 0.7, 0.5, 2.1, ...GAS, 0, 3.2); }
  }

  /* ---------- the rocket truck ---------- */
  /** o: another rocket than the plain one (fx-skills.js). w: its name; ft, end: when and how high it is over, if it opens in the air; rise, slope: how high it goes; len, thick, wide: body and trail; off: kick of the launch; ring: the plain circles on the ground. */
  function rocket(e, u, o = PLAIN_) {
    if (u.kind !== 'rain') return; const { w: name = 'rocket', end = 0.3, rise = 30, slope = 0.12, len = 5, thick = 0.92, wide = 1, off = 0.75, ring = true } = o; const d = u.model.userData; d.load(); const m = muzzle(u, d.muzzle), x = m.x, y = m.y, z = m.z, ft = o.ft ?? max(0.5, e.ft), D = hypot(e.tx - x, e.tz - z), H = max(y + 8, end + 4, rise + slope * D), a = sqrt(H - y), b = sqrt(H - end), g = -2 * ((a + b) / ft) ** 2, vy = sqrt(-2 * g) * a, vx = (e.tx - x) / ft, vz = (e.tz - z) / ft, k = BRIGHT[u.team], own = u.team === 'me', r = unitOf('rain', u.sys).main.r * (u.up_r ?? 1);
    const vis = seen(x, z, 1.5) || seen(e.tx, e.tz, 1.5); landings.push({ t: t + max(ft, e.ft), x: e.tx, z: e.tz, team: u.team, w: name, dir: Math.atan2(e.tx - x, e.tz - z) });
    if (ring && (vis || own)) { const c = LINE[u.team], o = { life: ft + 0.05, over: own }; if (!(t - u.rig.salvoT < 1.6)) fx.guides.ring(e.tx, e.tz, r, 0.09, c, { ...o, k: own ? 0.42 : u.team === 'mate' ? 0.5 : 0.3 }); if (u.team !== 'other') fx.guides.ring(e.tx, e.tz, r * 0.12, 0.13, c, { ...o, k: 0.95, from: r }); }          // the inner ring closes on the point of impact and is there when the rocket is
    if (!vis) return; const w = 0.17 + k * 0.05, n = own ? fx.limit.seg : max(3, Math.round(fx.limit.seg * 0.75)); fx.trail(x, y, z, vx, vy, vz, g, ft, w * wide, 2.2 + 0.5 * (wide - 1), n, -(0.42 + k * 0.16)); fx.put(ROCKET, x, y, z, vx, vy, vz, ft, len, thick, ...BAND[u.team], g);
    if (!seen(x, z)) return; const dx = sin(u.aim), dz = cos(u.aim); fx.light(m.x, m.y + 1, m.z, 26, 560, 1, 0.62, 0.26, 0.2); if (!u.shown || fx.whole()) return; const br = muzzle(u, d.breech), X = br.x, Y = br.y, Z = br.z; anim.rocketOff(u, X, Y, Z, off);
    for (let i = 0, c = fx.some(3) + 1; i < c; i++) { const v = 13 + random() * 9; fx.put(BALL, X - dx * 0.5, Y - 0.3, Z - dz * 0.5, -dx * v + rnd(3), -2.5, -dz * v + rnd(3), 0.7 + random() * 0.5, 0.4, 1.5 + random() * 0.6, 0.14, DAY ? 0.5 : 0.3, 0.9, 1, 3); }
    for (let i = 0, c = fx.some(4); i < c; i++) { const q = rnd(2.2), v = 8 + random() * 7, sx = -dx * cos(q) - dz * sin(q), sz = -dz * cos(q) + dx * sin(q); fx.put(SMOKE, X - dx * 2.4, u.y + 0.6, Z - dz * 2.4, sx * v, 0.8, sz * v, 1.8 + random() * 0.8, 0.8, 3.1, 0.28, 0.12, 0.04, 0, 2.2, 0.04); }
  }
  /** The whole pod at once: one wide ring round everything that is coming. */
  const PLAIN_ = {};
  function salvo(e) { const u = units[e.slot]; if (u?.model && u.sys === 'ru' && u.stance === STANCE.act) { u.rig.salvoT = t; return; }       /* a barrage shows the ground of each of its rockets instead */ if (!u?.model || !seen(e.tx, e.tz, 1.5) && u.team !== 'me') return; u.rig.salvoT = t; const own = u.team === 'me'; fx.guides.ring(e.tx, e.tz, e.r, 0.24, LINE[u.team], { life: e.ft + e.n * 0.1, k: 0.9, from: e.r * 1.12, over: own }); }

  /* ---------- the squad ---------- */
  const count = n => { let c = 0; for (; n; n &= n - 1) c++; return c; };
  /** Rapid weapons are drawn and heard round by round. The rules send one event per period (up to three points where rounds stopped); every man fires his `use` rounds of it spread over that period, on a beat of his own
   *  that runs on from event to event: no pile-up, no gap. The first event of a burst starts at once. S.gap: seconds between two rounds of one man; S.off: the unevenness of his hand. */
  function take(u) {
    const W = u.volley, M = unitOf('wick', u.sys).main, N = u.rig.men.length, S = u.squad ??= { t: -9, period: M.period, beat: 0, n: [], off: [], shots: [], owed: 0, first: 0 }, since = t - S.t, slow = M.period / AUTO.pace;
    if (since > slow + 0.25) { S.period = u.aimed === false ? slow : M.period; S.beat = 0; S.first = (S.first + 1) % N; for (let i = 0; i < N; i++) { S.n[i] = 0; S.off[i] = 0; } } else if (since > 0.2) S.period += (min(slow, since) - S.period) * 0.6;
    S.gap = S.period / (W[0].w === 'pistol' ? 1 : M.use); S.t = t; S.w = W[0].w; u.pistol = S.w === 'pistol' ? t : -9; S.shots = W.map(e => ({ x: e.tx, z: e.tz, a: Math.atan2(e.tx - u.x, e.tz - u.z) })); W.length = 0;
    // somebody close by while the player points elsewhere: the rules send that shot first, and one man keeps to it
    const f = S.shots[0], to = S.shots.length > 1 ? S.shots[1].a : u.aim; S.guard = u.aimed !== false && Math.abs(Math.atan2(sin(f.a - to), cos(f.a - to))) > 0.35 ? S.shots.shift() : null; if (!S.shots.length) S.shots.push(S.guard);
  }
  /** One beat for the whole squad, the men a third of it apart, so that no two ever fire together however the rate changes. */
  function squad(u, p, dt) {
    const S = u.squad; if (t > S.t + S.period + 0.08 || p.run || p.down) { S.owed = 0; if (t < S.t + S.period + 0.08) S.t = -9; return; } const N = S.n.length;
    for (let i = 0; i < N; i++) { const at = S.n[i] + (i + N - S.first) % N / N + S.off[i] / S.gap; if (at > S.beat) continue; S.n[i] = max(S.n[i] + 1, floor(S.beat)); S.off[i] = rnd(0.06); round(u, i, S, -min(0.03, (S.beat - at) * S.gap)); }
    S.beat += dt / S.gap;
  }
  function round(u, i, S, dl) {
    const own = u.team === 'me', weak = S.w === 'pistol'; const e = S.guard && i === S.n.length - 1 ? S.guard : S.shots[i % S.shots.length]; if (!anim.rifle(u, i, dl, u.hp / u.maxHp, V, S.guard ? e.a : u.aim)) return; tally.log?.push([t - dl, u.slot, i]); self.heard?.(u, S.w); const x = V.x, y = V.y, z = V.z; if (fx.whole() || !seen(x, z) && !seen(e.x, e.z)) return;
    const k = BRIGHT[u.team] * (weak ? 0.55 : 1), fl = (own ? 1.15 : 0.85) * (weak ? 0.6 : 1), o = round_(x, z, e.x, e.z, 1.1), far = o.d / SPEED;
    if (own || random() < share(u)) fx.put(FLASH, x, y, z, 0, 0, 0, own ? 0.075 : 0.055, fl * 0.7, fl, (own ? 5 : 2.8) * k, (own ? 3.1 : 1.8) * k, (own ? 1.2 : 0.7) * k);
    if (weak) { if (own || random() < 0.4) { const [r, g, b] = own ? PLAIN.me : PLAIN.mate, q = (own ? 1 : 0.95) * k * PALE; fx.tracer(x, y, z, o.x, o.y, o.z, SPEED, 0.035, r * q, g * q, b * q, 0, 2.2); } impact(o, x, z, 0.8, far, own); } else bullet(u, 'rifle', x, y, z, o, 0, 0.045, own ? 1.3 : 1);
    if (own && S.owed > 0 && o.into === 'body') { S.owed--; fx.ranked(3, () => struck(o.x, o.y, o.z, weak ? 0.6 : 1, far)); }
    if (random() < (own ? 0.4 : 0.1 * share(u))) fx.light(x, 2, z, own ? 12 : 10, own ? 60 : 40, 1, 0.7, 0.35, 0.06); if (own && random() < 0.01) fx.marks.casings(u.x + rnd(2), u.z + rnd(2), 1.1);
  }
  /** The player's own bullet has just brought somebody down: a spark and a ring that opens and is gone, at the end of the line that did it. */
  function struck(x, y, z, k, dl) {
    fx.put(FLASH, x, y, z, 0, 0, 0, 0.07, 0.35 * k, 0.75 * k, 3.4 * k, 1.9 * k, 0.6 * k, 0, 0, dl); if (k === 1) for (let j = 0; j < 2; j++) fx.put(SPARK, x, y - 0.1, z, rnd(12), 4 + random() * 4, rnd(12), 0.3, 0.06, 0.04, 3.4, 1.6, 0.4, -20, 0, dl);
  }
  /** Own kills. Rifles and pistols: owed to the next rounds that find a body. The others: at the ends of the lines just drawn. */
  function hit(e) {
    const n = min(low() ? 2 : 3, max(1, Math.round(e.n * 1.5))); if (e.w === 'rifle' || e.w === 'pistol') { const S = units[e.slot].squad; if (S) S.owed = min(4, S.owed + n); return; }
    if (fx.whole() || !seen(e.x, e.z)) return; const r = max(1, e.r ?? 1.5) * 0.7, last = ends.filter(q => q.body && t - q.t < 0.15).slice(-n); if (!last.length && e.w !== 'gun') return;
    fx.ranked(3, () => { for (let i = 0; i < n; i++) { const q = e.w === 'gun' ? null : last[i % last.length], a = random() * TAU, d = sqrt(random()) * r, x = q ? q.x : e.x + cos(a) * d, z = q ? q.z : e.z + sin(a) * d; struck(x, q ? q.y : groundY(x, z) + 1.2, z, e.w === 'mg' ? 0.6 : 1, 0.1 + i * 0.07); } });
  }
  /** The gatling has no single shots: as long as gat > 0 a stream leaves the gunner and swings to and fro: from one point the rules gave (a `shot` every fifth of a second) to the next. */
  function stream(u, dt) {
    const A = unitOf('wick', u.sys).ability; anim.gunner(u, V); const x = V.x, y = V.y, z = V.z, own = u.team === 'me', k = BRIGHT[u.team], S = u.jet; if (!S || t - S.t > 0.5) return; const f = min(1, (t - S.t) / A.period), turn = Math.atan2(sin(S.a1 - S.a0), cos(S.a1 - S.a0)), aim = S.a0 + turn * f, rate = FIRED.gatling; gats[u.slot] += dt * rate; if (!seen(x, z, 1.6)) { gats[u.slot] = 0; return; }
    const near = seen(x, z), n = floor(gats[u.slot]); gats[u.slot] -= n; for (let i = 0; i < n; i++) { const a = aim + rnd(0.05), dx = sin(a), dz = cos(a), o = flight(x, z, dx, dz, A.range),      // every round looks for its own first living body
 dl = i / n * dt; bullet(u, 'gatling', x, y, z, o, dl, 0.06, 1.3); if (!o.into && random() < 0.05) fx.marks.pits(o.x - dx * 4, o.z - dz * 4, dx, dz, 8, 0.8); }
    if (!near) return; const dx = sin(aim), dz = cos(aim), fl = 0.65 + 0.35 * random(); fx.hold(x + dx * 2, y + 0.8, z + dz * 2, 17, 210 * fl * (0.5 + 0.5 * k), 1, 0.66, 0.28); if (random() < dt * (own ? 60 : 40)) { const q = t * 47, o = own ? 0.34 : 0.2, big = own ? 1.5 : 1; for (let i = 0; i < (own ? 2 : 1); i++) { const c = cos(q + i * 3.14) * o, s = sin(q + i * 3.14) * o; fx.put(FLASH, x + dx * (0.3 + i * 0.5) + dz * c, y + s, z + dz * (0.3 + i * 0.5) - dx * c, 0, 0, 0, 0.045, 0.45 * fl * big, 0.75 * fl * big, 2.6 * k, 1.6 * k, 0.6 * k); } }      // the flash goes round with the barrels
    if (random() < dt * (low() ? 8 : own ? 30 : 14)) anim.ejector(u, V) && ufx.put(CHUNK, V.x, V.y, V.z, dz * 3 + rnd(1.5), 2.5 + random() * 2, -dx * 3 + rnd(1.5), 1.1, 0.09, groundY(x, z), 0.75, 0.5, 0.18, 0.1, -20); if (random() < dt * 1.1) fx.marks.casings(x + dz * 1.4 + rnd(0.8) - dx * 0.8, z - dx * 1.4 + rnd(0.8) - dz * 0.8, 1.2);
  }

  const GAS = DAY ? [0.62, 0.6, 0.57] : [0.6, 0.6, 0.62];
  /** The squad's rocket (GDD C.26): one straight shot from the shoulder. The gas goes out behind the man, so his back is where the smoke is. */
  function bazooka(e, u, { w: name = 'bazooka', side = 0, width = 0.1, life = 1.5, k: smoke = -0.34, len = 1.7 } = PLAIN_) {
    if (u.kind !== 'wick') return; anim.tuber(u, V); const x = V.x + cos(u.aim) * side, y = V.y, z = V.z - sin(u.aim) * side, end = 1.1 + (roofAt(e.tx, e.tz) ? 0 : groundY(e.tx, e.tz)), D = max(1, hypot(e.tx - x, e.tz - z)), ft = max(0.08, e.ft ?? D / UNITS.wick.ability.rocket.velocity), vx = (e.tx - x) / ft, vy = (end - y) / ft, vz = (e.tz - z) / ft, k = BRIGHT[u.team], dx = (e.tx - x) / D, dz = (e.tz - z) / D; u.rig.boomT = t;
    landings.push({ t: t + ft, x: e.tx, z: e.tz, team: u.team, w: name, dir: Math.atan2(dx, dz) }); fx.trail(x, y, z, vx, vy, vz, 0, ft, width, life, low() ? 2 : max(3, Math.ceil(D / 14)), smoke); fx.put(BAZOOKA, x, y, z, vx, vy, vz, ft, len, 0.50, ...BAND[u.team], 0);
    if (!seen(x, z) || fx.whole()) return; fx.put(FLASH, x, y, z, 0, 0, 0, 0.07, 0.8, 1.3, 2.6 * k, 1.6 * k, 0.6 * k); anim.breech(u, V); const X = V.x, Y = V.y, Z = V.z, g = u.y + 0.35; fx.light(X - dx, Y, Z - dz, 14, 80 * (0.4 + 0.6 * k), 1, 0.62, 0.28, 0.12); fx.put(BALL, X - dx * 0.4, Y, Z - dz * 0.4, -dx * 15, -1, -dz * 15, 0.35, 0.3, 1.1, 0.16, DAY ? 0.4 : 0.22, 0.9, 0, 5);
    for (let i = 0, c = fx.some(8) + 3; i < c; i++) { const q = rnd(0.5), v = 7 + random() * 13, sx = -dx * cos(q) - dz * sin(q), sz = -dz * cos(q) + dx * sin(q); fx.put(DUST, X + sx * 0.4, Y - 0.1, Z + sz * 0.4, sx * v, -1.2 + random() * 1.4, sz * v, 1.2 + random() * 0.8, 0.4, 1.7 + random() * 0.9, ...GAS, 0, 3.4); }      // grey smoke, and the street under it thrown up
    for (let i = 0, c = fx.some(3); i < c; i++) { const q = rnd(1.4), v = 5 + random() * 5; fx.put(DUST, X - dx * 2, g, Z - dz * 2, (-dx * cos(q) - dz * sin(q)) * v, 0.6, (-dz * cos(q) + dx * sin(q)) * v, 1 + random() * 0.5, 0.5, 2, DR, DG, DB, 0, 3); }
  }
  /** A burst from the drone: a few thin short tracers, straight down on somebody. Much quieter to look at than any gun on the ground. */
  function drone(e, u) {
    if (u.kind !== 'wick') return; const f = u.rig.fly; f.tx = e.tx; f.tz = e.tz; f.seen = t; anim.droneAt(u, V); const x = V.x, y = V.y, z = V.z, k = BRIGHT[u.team], own = u.team === 'me', n = own ? min(4, e.n ?? 4) : low() ? 1 : 2; if (fx.whole()) return; const elite = [...living()].find(f => hypot(f.x - e.tx, f.z - e.tz) < 1.5);
    for (let i = 0; i < n; i++) {
      const tx = e.tx + rnd(1.6), tz = e.tz + rnd(1.6), h = groundY(tx, tz) + (elite ? HEART[elite.type] : 1.2), dl = i * 0.085, d = max(1, hypot(tx - x, h - y, tz - z)); fx.tracer(x, y, z, tx, h, tz, SPEED * 0.8, 0.028, 2.5 * k, (DAY ? 1.7 : 1.45) * k, 0.62 * k, dl, 1.7);
      if (random() < (own ? 0.8 : 0.35)) { E.x = tx; E.y = h; E.z = tz; E.d = d; E.into = 'body'; impact(E, x, z, 0.75, dl + d / (SPEED * 0.8), own); }
    } fx.put(FLASH, x, y, z, 0, 0, 0, 0.05, 0.25, 0.42, 1.7 * k, 1.05 * k, 0.4 * k);
  }

  /* ---------- the gunship ---------- */
  /** How far along the straight line from a to b (0..1) the first house is; 1: nothing in between. Houses are boxes as high as their roofs. */
  function wall(ax, ay, az, bx, by, bz) {
    let best = 1; const dx = bx - ax, dy = by - ay, dz = bz - az; for (const b of L.buildings) {
      let lo = 0, hi = best; for (const [p, d, n, m] of [[ax, dx, b.x0, b.x1], [az, dz, b.z0, b.z1], [ay, dy, -1, b.h]]) { if (Math.abs(d) < 1e-6) { if (p < n || p > m) hi = -1; } else { const u = (n - p) / d, v = (m - p) / d; lo = max(lo, min(u, v)); hi = min(hi, max(u, v)); } if (hi <= lo) break; }
      if (hi > lo) best = lo;
    } return best;
  }
  function gun(e, u) {
    const k = BRIGHT[u.team], m = muzzle(u, u.model.userData.muzzle), D = max(1, hypot(e.tx - m.x, e.tz - m.z)), dx = (e.tx - m.x) / D, dz = (e.tz - m.z) / D, x = m.x, y = m.y, z = m.z, n = FIRED.gun, elite = [...living()].find(f => hypot(f.x - e.tx, f.z - e.tz) < 1.5);
    for (let i = 0; i < n; i++) {                                      // from above there is nobody in the way: each round comes down on somebody of its own, in a short row that walks up to the target
      const q = elite ? rnd(1.5) : i / (n - 1) * 5 - 5; let tx = e.tx + dx * q + rnd(0.8), tz = e.tz + dz * q + rnd(0.8); if (roofAt(tx, tz) || wall(x, y, z, tx, 1, tz) < 1) { tx = e.tx; tz = e.tz; }      // the rules only name places the gun can see: whatever strays behind a house goes there
      const roof = roofAt(tx, tz), c = L.cellOf(tx, tz), full = !roof && (elite || c >= 0 && field && field.walkers[c] + field.runners[c] > BULLET.blocks), h = roof || groundY(tx, tz) + (elite ? HEART[elite.type] : full ? 1.35 : 0.2), dl = i * 0.29 / n;
      E.x = tx; E.y = h; E.z = tz; E.into = full ? 'body' : ''; const cut = roof ? 1 : wall(x, y, z, tx, h, tz); if (cut < 1) { E.x = x + (tx - x) * cut; E.y = y + (h - y) * cut; E.z = z + (tz - z) * cut; E.into = 'wall'; } E.d = hypot(E.x - x, E.y - y, E.z - z); bullet(u, 'gun', x, y, z, E, dl, 0.065, 1.6); if (cut === 1 && i % 2 === 0 && random() < share(u)) fx.put(DUST, tx, h + 0.2, tz, rnd(3), 1.2, rnd(3), 0.9, 0.4, 1.6, DR * 0.8, DG * 0.8, DB * 0.8, 0, 2, dl + E.d / SPEED);
    }
    fx.put(FLASH, x + dx, y - 0.2, z + dz, 0, 0, 0, 0.07, 1.1, 1.6, 3 * k, 2 * k, 0.9 * k); fx.light(e.tx, 1.5, e.tz, 11, 60, 1, 0.6, 0.25, 0.12); if (random() < (u.team === 'me' ? 0.5 : 0.2)) fx.marks.pits(e.tx, e.tz, dx, dz, 10, 0.9);
  }
  /** The falcon's rockets: slim darts without fins and with a short flame, out of the left and the right pod in turn, each straight to its place (shared/strike.js). */
  function strafe(e, u) {
    const A = unitOf('owl', u.sys).ability, k = BRIGHT[u.team], d = u.model.userData, own = u.team === 'me', plan = strikePlan(L, e.x ?? u.x, e.z ?? u.z, e.tx, e.tz, u.sys);
    if (own || u.team === 'mate') fx.guides.ring(e.tx, e.tz, A.spread + A.r * 0.6, 0.12, LINE[u.team], { life: plan[A.count - 1].at + plan[A.count - 1].ft, k: 0.7, over: own });
    for (const o of plan) { const due = t + o.at + o.ft; landings.push({ t: due, x: o.x, z: o.z, y: o.house ? o.y : 0, team: u.team, w: 'strike' });
      fx.later(o.at, () => { const m = muzzle(u, (o.side < 0 ? d.podL : d.podR) ?? d.muzzle), x = m.x, y = m.y, z = m.z, ft = max(0.08, due - t), vx = (o.x - x) / ft, vy = (o.y - y) / ft, vz = (o.z - z) / ft, s = 1 / hypot(vx, vy, vz), bx = vx * s, by = vy * s, bz = vz * s;
        fx.trail(x, y, z, vx, vy, vz, 0, ft, 0.17, 1.5, low() ? 2 : 5, -0.45); fx.put(DART, x, y, z, vx, vy, vz, ft, 2.2, 0.40, ...BAND[u.team], 0); fx.put(FLASH, x, y, z, 0, 0, 0, 0.06, 0.8, 1.2, 2.2, 1.3, 0.5);
        for (let i = 0; i < (low() ? 1 : 2); i++) fx.put(BALL, x - bx * 1.6, y - by * 1.6, z - bz * 1.6, -bx * (9 + random() * 6) + rnd(2), 0.6, -bz * (9 + random() * 6) + rnd(2), 0.6, 0.3, 1.1, 0.13, DAY ? 0.5 : 0.3, 0.9, 0, 3); if (own && o.side < 0) fx.light(x, y - 1, z, 16, 120, 1, 0.62, 0.28, 0.08); }); }
  }

  /* ---------- acid and slag ---------- */
  /** A spitter gives no light of its own (C-175). For as long as SPIT the acid leaving its mouth lights it and the ground at its feet, so that who looks round in the dark sees who it was (GD-217). The flash at the mouth shrinks: growing, it hid the body it should show. The light falls off with the cube of its time, so it is given twice as long and is gone to the eye by SPIT. fx.light has a fixed number of places: the oldest goes first. */
  const SPIT = 0.45;
  function hurl(e) {
    const o = foes.get(e.foe), slag = e.y > 5, mouth = o?.G.parent ? o.G.userData.muzzle?.getWorldPosition(P3) : null, x = mouth?.x ?? o?.x ?? e.x, z = mouth?.z ?? o?.z ?? e.z, y = mouth?.y ?? (slag ? 9 : 2.6), ft = e.ft, g = slag ? -26 : -17, vx = (e.tx - x) / ft, vz = (e.tz - z) / ft, vy = -(y - 0.3) / ft - 0.5 * g * ft, c = slag ? SLAG : ACID, r = slag ? FOES.boss.hurl.splash : FOES.spitter.splash;
    landings.push({ t: t + ft, x: e.tx, z: e.tz, w: slag ? 'slag' : 'acid' }); fx.ranked(3, () => { fx.guides.ring(e.tx, e.tz, r, 0.12, c, { life: ft, k: 0.95, from: r * 1.5, half: slag ? 0 : 20 }); fx.put(HEAD, x, y, z, vx, vy, vz, ft, slag ? 1.8 : 1.15, slag ? 1.8 : 1.3, c[0] * 1.6, c[1] * 1.6, c[2] * 1.6, g); });
    fx.put(FLASH, x, y, z, 0, 0, 0, slag ? 0.18 : SPIT, slag ? 1 : 0.95, slag ? 4 : 0.45, c[0] * 1.6, c[1] * 1.6, c[2] * 1.6); if (!slag && !DAY) fx.light(x, y + 0.6, z, 6, 60, ...c, SPIT * 2); for (let i = 1; i < 5; i++) fx.put(HEAD, x, y, z, vx * (1 - i * 0.03), vy * (1 - i * 0.02), vz * (1 - i * 0.03), ft, 0.6 - i * 0.08, 0.5 - i * 0.08, c[0], c[1], c[2], g, 0, i * 0.045); fx.trail(x, y, z, vx, vy, vz, g, ft, slag ? 0.5 : 0.22, slag ? 0.9 : 0.4, low() ? 2 : 5, slag ? 0.6 : -0.3);
  }
  /** The acid hurts at the moment it lands, and that is what the closing dashed ring says. What lies there afterwards is only a stain: dull, see-through, no ring (GD-041). */
  function splat(x, z, r, slag) {
    const c = slag ? SLAG : ACID; fx.ranked(3, () => fx.guides.pool(x, z, r * 0.92, slag ? [0.75, 0.2, 0.03] : DAY ? BILE : BILE.map(v => v * 0.45), { life: slag ? 2.6 : 4.5, k: 0.95, half: slag ? 0 : 1 })); fx.light(x, 1.6, z, 15, 130, slag ? 1 : 0.72, slag ? 0.4 : 0.9, 0.08, 0.5); if (slag) { fx.fireball(x, 0.6, z, 2, 4, 1); fx.marks.scorch(x, z, r * 0.8); fx.skirt(x, z, fx.some(5), 9, 0.9, 1.1); return; }
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; fx.put(HEAD, x, 0.4, z, cos(a) * (4 + random() * 4), 4 + random() * 4, sin(a) * (4 + random() * 4), 0.45, 0.35, 0.2, c[0], c[1], c[2], -18); } for (let i = 0; i < fx.some(5); i++) fx.put(DUST, x + rnd(3), 0.6, z + rnd(3), rnd(2), 1.2, rnd(2), 1.8 + random(), 0.8, 2.6, DAY ? 0.42 : 0.62, DAY ? 0.45 : 0.68, 0.09, 0.2, 1);
  }
  /** Whose rocket just came down here: the landing announced nearest to this place and moment. */
  function whose(x, z, w) { let best = -1, bd = 9; landings.forEach((l, i) => { const d = hypot(l.x - x, l.z - z) + Math.abs(l.t - t) * 6; if ((l.w === w || w === 'acid' && l.w === 'slag') && d < bd) { bd = d; best = i; } }); return best < 0 ? null : landings.splice(best, 1)[0]; }

  const skills = createSkillFx({ fx, ufx, anim, units, landings, muzzle, seen, fling, pieces, strike, living, low, roar, rocket, bazooka, LINE, BAND, BRIGHT, HEART, FOES });
  const FIRE = { cannon, canister, mg: coax, chain, missile, rocket, rifle: (e, u) => { (u.volley ??= []).push(e); }, pistol: (e, u) => { (u.volley ??= []).push(e); }, gatling: (e, u) => { const S = u.jet ??= {}, x = e.tx - u.x, z = e.tz - u.z; S.a0 = t - (S.t ?? -9) < 0.5 ? S.a1 : Math.atan2(x, z); S.d0 = t - (S.t ?? -9) < 0.5 ? S.d1 : hypot(x, z); S.a1 = Math.atan2(x, z); S.d1 = hypot(x, z); S.t = t; }, bazooka, drone, gun, strike: strafe };
  const self = {
    clear, whose, LINE, props: null,         // props: lamps and trees near a big hit go over (props.js)
    begin(now, at, radius, state) { t = now; field = state.field; calls = state.support; for (let i = 0; i < units.length; i++) { units[i].changing = state.players[i].changing ?? 0; units[i].aimed = state.players[i].aimed; units[i].stance = state.players[i].stance; } skills.begin(now); now_ = state; focus = at; R = radius; if (landings.length && landings[0].t < t - 1) landings.shift(); }, salvo,
    /** One `shot` event. Shots nobody can see still count (landings), but draw nothing. */
    shot(e) {
      if (e.foe !== undefined) { if (seen(e.x, e.z) || seen(e.tx, e.tz)) hurl(e); return; } const u = units[e.slot], f = FIRE[e.w] ?? (skills.has(e.w) ? skills.shot : null); if (!f || !u?.model || u.rig.downT >= 0) return;
      const vis = seen(e.x ?? u.x, e.z ?? u.z) || seen(e.tx, e.tz) || e.w === 'cannon' && seen((e.x + e.tx) / 2, (e.z + e.tz) / 2); u.shotT = t; if (vis || skills.has(e.w) || e.w === 'rocket' || e.w === 'bazooka' || e.w === 'missile' || e.w === 'rifle' || e.w === 'pistol') fx.ranked(rankOf(u.team, u.x, u.z), () => f(e, u));
    },
    hit, /** For tools: rounds fired and tracers among them, by weapon. */ tally,
    /** One `blast` event. size: s, m, l. */
    blast(e) {
      const l = whose(e.x, e.z, e.w); if (!seen(e.x, e.z, 1.3)) return; if (e.w === 'acid') { splat(e.x, e.z, e.r, l?.w === 'slag'); return; }
      if (e.w === 'stomp') { fx.ranked(2, () => { fx.put(SHOCK, e.x, 0.3, e.z, 0, 0, 0, 0.7, 2, e.r * 1.5, DR, DG, DB); fx.skirt(e.x, e.z, fx.some(16), 26, 2, 2); fx.jets(e.x, e.z, fx.some(9), 15, 1.1, 0.9); fx.marks.crater(e.x, e.z, 4.2); fling(e.x, e.z, e.r, { power: 1, n: 60 }); pieces(e.x, e.z, low() ? 3 : 10, 12, 0.24); }); return; }
      if (skills.lands(e.w)) { if (e.w === 'howitzer' || e.w === 'breaker') self.props?.hit(e.x, e.z, e.w === 'howitzer' ? 8 : 5, t); fx.ranked(l?.team === 'me' ? 3 : 2, () => skills.blast(e, l)); return; }
      const called = e.w === 'bomb' || e.w === 'shell', big = e.w === 'rocket' || called, small = e.w === 'bazooka' || e.w === 'missile', top = called ? roofAt(e.x, e.z) : e.w === 'strike' ? l?.y ?? roofAt(e.x, e.z) : 0; if (big) self.props?.hit(e.x, e.z, 4, t); fx.ranked(l?.team === 'me' ? 3 : 2, () => { fx.explode(big ? 'l' : 'm', e.x, e.z, e.r, top, called ? calls?.[e.w === 'bomb' ? 'jets' : 'guns']?.dir : l?.dir); if (fx.whole()) return; pieces(e.x, e.z, rounds((big ? 20 : small ? 5 : 7) * (low() ? 0.3 : fx.limit.k)), big ? 15 : 10, big ? 0.24 : 0.17); fling(e.x, e.z, e.r * (big ? 0.85 : 0.9), { power: big ? 1.5 : 1.1, n: big ? 60 : 24 }); });
    },
    /** Every frame. */
    frame(dt, players) { if (now_) skills.frame(t, dt, now_); units.forEach((u, i) => { if (u.volley?.length) u.model && u.rig.downT < 0 ? take(u) : u.volley.length = 0; if (u.squad && u.model && u.kind === 'wick') fx.ranked(rankOf(u.team, u.x, u.z), () => squad(u, players[i], dt)); if (players[i].gat > 0 && u.kind === 'wick' && !players[i].down && u.model) { u.shotT = t; fx.ranked(rankOf(u.team, u.x, u.z), () => stream(u, dt)); } }); },
    heard: null,                                                          // (unit, weapon) for every single round of a squad: the sound, set by cues.js
    skills, reset() { skills.reset(); for (const u of units) u.squad = null; landings.length = ends.length = 0; bits.fill(0); gats.fill(0); },
  }; return self;
}
