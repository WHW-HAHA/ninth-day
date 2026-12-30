// What the abilities of the three federations look like (C-323; the rules: src/sim/skills.js, their numbers: shared/skill-data.js, how large each may be: fx-level.js). One function for the shot and one for the landing of each,
// made of what fx.js, guides.js and arms.js have already: arms.js hands over its own tools (K) and calls shot, blast and frame. A new ability: a line in SHOT, one in LAND, a row in fx-level.js, its name in BLASTS (horde.js), its preview in aim.js.
import { bomblets } from '../sim/skills.js';
import { STANCE } from '../sim/brace.js';
import { SKILLS } from '../shared/skill-data.js';
import { GATE, ZONE } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';
import { DAY } from './day.js';
import { groundY, roofAt } from './world.js';
import { FLASH, SMOKE, SPARK, HEAD, HEAL, DUST, SHOCK, BALL, BOMB, MISSILE, ROCKET } from './fx.js';
import { CHUNK } from './unit-fx.js';
import { RING, ARC, LINE, DISC } from './guides.js';

const { sin, cos, max, min, abs, hypot, random, sqrt, floor, PI } = Math, TAU = PI * 2, rnd = n => (random() - 0.5) * n, often = (rate, dt) => random() < rate * dt;
const [DR, DG, DB] = DAY ? [0.46, 0.37, 0.26] : [0.34, 0.35, 0.37], AMBER = [1.15, 0.6, 0.12], EARTH = DAY ? [0.16, 0.1, 0.045] : [0.11, 0.06, 0.02];
/** The bomblets of one rocket do not go off as one, they patter: number k of n is so many seconds late, and is that place of the ring. The bodies fall with them (cues.js). */
export const late = (k, n) => k / n * 0.42, turnOf = (k, n) => (k % 2 ? (k - 1) / 2 + Math.ceil(n / 2) : k / 2);
/** The barrage as the rules lay it (RUN.barrage in sim/skills.js): the middle of each rocket, for the preview. After they have come down the places are those of the events. */
export const spots = (x, z, a, A = SKILLS.rain.ru, n = A.count) => Array.from({ length: n }, (_, k) => { const s = k ? A.apart : 0, b = a + (k - 1) * TAU / 3; return { x: x + sin(b) * s, z: z + cos(b) * s }; });
/** The outline of circles of radius r that overlap: [x, z, middle, half angle] of every arc that lies in none of the others. */
export function outline(list, r) {
  const out = [], N = 72; list.forEach((o, i) => { let from = -1; const free = k => { const a = k / N * TAU, x = o.x + sin(a) * r, z = o.z + cos(a) * r; return !list.some((q, j) => j !== i && hypot(q.x - x, q.z - z) < r - (j < i ? 0.01 : -0.01)); };
    let k0 = 0; while (k0 < N && free(k0)) k0++; if (k0 === N) { out.push([o.x, o.z, 0, PI]); return; }
    for (let k = k0; k <= k0 + N; k++) { const f = k < k0 + N && free(k % N); if (f && from < 0) from = k; if (!f && from >= 0) { out.push([o.x, o.z, (from + k - 1) / 2 / N * TAU, (k - from) / 2 / N * TAU]); from = -1; } } }); return out;
}
/** Up and down in ft seconds, H metres high at the top. */
const P = { vx: 0, vy: 0, vz: 0, g: 0 }; function lob(x, y, z, ex, ey, ez, ft, H) { H = max(H, y + 0.5, ey + 0.5); const a = sqrt(H - y), b = sqrt(H - ey); P.g = -2 * ((a + b) / ft) ** 2; P.vy = sqrt(-2 * P.g) * a; P.vx = (ex - x) / ft; P.vz = (ez - z) / ft; return P; }

/** The heavy rocket on its way, all pieces with a steady speed over the ground: out of the tube along it, pulling its nose up, over the top and down. [start, seconds, x, y, z, vx, vy, vz, g] each. x, y, z: middle of the body while its nose is in the mouth; ax, ay, az: where the tube points; H: the top. */
export function climb(x, y, z, ax, ay, az, len, ex, ey, ez, ft, H) {
  const T0 = 0.2, T1 = min(0.5, ft * 0.3), T2 = ft - T0 - T1, X = x + ax * len, Y = y + ay * len, Z = z + az * len, vx = (ex - X) / (T1 + T2), vz = (ez - Z) / (T1 + T2), v0 = hypot(vx, vz) * ay / max(0.2, hypot(ax, az)); let lo = v0 * 0.2, hi = 600, v = 0, g = 0, y1 = 0;
  for (let i = 0; i < 24; i++) { v = (lo + hi) / 2; y1 = Y + (v0 + v) / 2 * T1; g = 2 * (ey - y1 - v * T2) / T2 ** 2; if (g < 0 && y1 + v * v / (-2 * g) > H) hi = v; else lo = v; }
  return [[0, T0, x, y, z, ax * len / T0, ay * len / T0, az * len / T0, 0], [T0, T1, X, Y, Z, vx, v0, vz, (v - v0) / T1], [T0 + T1, T2, X + vx * T1, y1, Z + vz * T1, vx, v, vz, g]];
}

export function createSkillFx(K) {
  const { fx, ufx, anim, units, landings, muzzle, seen, fling, pieces, strike, living, low, roar, rocket, bazooka, LINE: WHOSE, BAND, BRIGHT, HEART, FOES } = K; let t = 0, state = null; const mud = []; let edge = [], stale = false;
  const ours = u => u.team !== 'other', due = (e, u, w = e.w) => landings.push({ t: t + (e.ft || 0), x: e.tx, z: e.tz, team: u.team, w, dir: Math.atan2(e.tx - u.x, e.tz - u.z) }), foot = (x, z) => (roofAt(x, z) ? 0 : groundY(x, z));

  /** The Americas' one large rocket leaves the tube it lies in: addon_round, if the model has it, else the middle of the rack. No thicker than the mouth, fins and all; fire and smoke come out at the other end. */
  const HEAVY = { len: 4.4, thick: 0.64, back: 4.7 };
  function heavy(e, u) {
    const d = u.model.userData, B = u.rig && d.parts.addon_round, T = d.at.tubes, k = BRIGHT[u.team], own = u.team === 'me', near = u.shown && seen(u.x, u.z, 1.5); if (!B && T) d.muzzle.position.set(0, T.reduce((n, q) => n + q[1], 0) / T.length, T[0][2]);
    const o = B || d.muzzle, m = muzzle(u, o), M = u.shown ? o.matrixWorld.elements : null, l = M ? hypot(M[8], M[9], M[10]) : 1, ax = M ? M[8] / l : sin(u.aim) * 0.7, ay = M ? M[9] / l : 0.714, az = M ? M[10] / l : cos(u.aim) * 0.7, s = B ? 0 : HEAVY.len / 2, x = m.x - ax * s, y = m.y - ay * s, z = m.z - az * s;
    landings.push({ t: t + e.ft, x: e.tx, z: e.tz, team: u.team, w: e.w, dir: Math.atan2(e.tx - x, e.tz - z) }); if (!near && !seen(e.tx, e.tz, 1.5)) return; const n = own ? fx.limit.seg : max(4, Math.round(fx.limit.seg * 0.75)), a = 0.42 + k * 0.16;
    for (const [t0, T, X, Y, Z, vx, vy, vz, g] of climb(x, y, z, ax, ay, az, HEAVY.len, e.tx, 0.3, e.tz, e.ft, 48 + 0.12 * hypot(e.tx - x, e.tz - z))) { const go = () => fx.put(ROCKET, X, Y, Z, vx, vy, vz, T, HEAVY.len, HEAVY.thick, ...BAND[u.team], g, t0 < 0.3 ? -1 : 0); if (t0) { fx.later(t0, go); fx.trail(X, Y, Z, vx, vy, vz, g, T, (0.17 + k * 0.05) * 2.3, 2.85, t0 < 0.3 ? max(2, Math.round(n * 0.3)) : n, -a, undefined, t0); } else go(); }
    if (!near || fx.whole()) return; const q = HEAVY.back, X = m.x - ax * q, Y = max(u.y + 0.5, m.y - ay * q), Z = m.z - az * q; fx.light(X, Y + 1, Z, 26, 420, 1, 0.62, 0.26, 0.25); anim.rocketOff(u, X, Y, Z, 2.6);
    for (let i = 0, c = fx.some(6) + 2; i < c; i++) { const v = 12 + i * 3; fx.put(BALL, X, Y, Z, -ax * v + rnd(2.5), -ay * v * 0.35, -az * v + rnd(2.5), 0.6 + random() * 0.5, 0.6, 2 + random() * 0.8, 0.14, DAY ? 0.5 : 0.3, 0.9, 1, 3); }
    for (let i = 0, c = fx.some(8) + 2; i < c; i++) { const b = rnd(1.5), v = 8 + random() * 9, f = 1 / max(0.2, hypot(ax, az)), sx = -(ax * cos(b) + az * sin(b)) * f, sz = -(az * cos(b) - ax * sin(b)) * f; fx.put(SMOKE, X + sx, u.y + 0.7, Z + sz, sx * v, 0.9, sz * v, 2 + random() * 0.9, 0.9, 3.4, 0.28, 0.12, 0.04, 0, 2.2, 0.04); }
  }
  const SHOT = {
    /** Asia's tank: a fat shell on a low arc that one can follow, and a wide ring that waits for it. */
    howitzer(e, u) {
      due(e, u); u.side ^= 1; u.fire[u.side] = t; const m = muzzle(u, u.model.userData.muzzles?.[u.side]), x = m.x, y = m.y, z = m.z, D = max(1, hypot(e.tx - x, e.tz - z)), dx = (e.tx - x) / D, dz = (e.tz - z) / D, ft = max(0.12, e.ft), r = SKILLS.anvil.cn.r, own = u.team === 'me'; anim.shove(u, 1.5); anim.recoil(u, 1);
      if (ours(u)) fx.guides.ring(e.tx, e.tz, r, 0.24, WHOSE[u.team], { life: ft + 0.05, k: 0.95, from: r * 1.35, over: own }); const q = lob(x, y, z, e.tx, 0.4, e.tz, ft, 2.5 + 0.09 * D); fx.put(BOMB, x, y, z, q.vx, q.vy, q.vz, ft, 2.5, 0.95, ...BAND[u.team], q.g); fx.trail(x, y, z, q.vx, q.vy, q.vz, q.g, ft, 0.3, 1.5, low() ? 3 : 6, -0.5); if (!fx.whole()) roar(u, x, y, z, dx, dz, BRIGHT[u.team], 1.35);
    },
    /** The Americas' tank: no shell to be seen, only a straight thread of smoke right through everybody, dust along both sides of it, and sparks out of the back of whatever is heavy. The jacket of the dart falls off in front of the gun. */
    sabot(e, u) {
      u.side ^= 1; u.fire[u.side] = t; const m = muzzle(u, u.model.userData.muzzles?.[u.side]), x = m.x, y = m.y, z = m.z, D = max(1, hypot(e.tx - x, e.tz - z)), dx = (e.tx - x) / D, dz = (e.tz - z) / D, k = BRIGHT[u.team], V = 1500, T = D / V, vy = (1.2 - y) / T; anim.shove(u, 1.3); anim.recoil(u, 1.15);
      fx.tracer(x, y, z, e.tx, 1.2, e.tz, V, 0.1, 4.4 * k, 3.4 * k, 2 * k, 0, 45); fx.tracer(x, y, z, e.tx, 1.2, e.tz, V, 0.07, 1.1 * k, 0.72 * k, 0.4 * k, 0, 45, 0.5); fx.trail(x, y, z, dx * V, vy, dz * V, 0, T, 0.2, 2.1, low() ? 4 : 10, -0.85); if (fx.whole()) return; roar(u, x, y, z, dx, dz, k, 0.8);
      for (const s of [-1, 1]) for (let i = 0; i < fx.some(4) + 1; i++) fx.put(BALL, x + dx * 0.6, y, z + dz * 0.6, dz * s * (24 + i * 7) - dx * 7, rnd(2), -dx * s * (24 + i * 7) - dz * 7, 0.45, 0.45, 1.5, 0.2, DAY ? 0.36 : 0.16, 1, 0, 6.5);
      for (let i = 0; i < 4; i++) { const a = i * PI / 2 + 0.6, s = cos(a) * 7; ufx.put(CHUNK, x + dx * 2, y, z + dz * 2, dx * 34 + dz * s, sin(a) * 5 + 2, dz * 34 - dx * s, 1.6, 0.26, u.y, 0.2, 0.19, 0.16, 0.3, -21, 0, true); }
      for (let s = 6; s < D; s += 7) { const X = x + dx * s, Z = z + dz * s; if (!seen(X, Z)) continue; fx.later(s / V, () => { fling(X, Z, 1.7, { dir: [dx, dz], power: 1 }); if (random() < (low() ? 0.4 : 0.9)) for (const w of [-1, 1]) fx.put(DUST, X + dz * w * 0.8, 0.5, Z - dx * w * 0.8, dz * w * (4 + random() * 3) + dx * 4, 0.4, -dx * w * (4 + random() * 3) + dz * 4, 0.9 + random() * 0.4, 0.4, 1.3, DR * 0.8, DG * 0.8, DB * 0.8, 0, 3); }); }
      for (const f of living()) { if (FOES[f.type].soft) continue; const a = f.x - x, b = f.z - z, s = a * dx + b * dz, r = FOES[f.type].r; if (s < 0 || s > D + r || abs(a * dz - b * dx) > r + SKILLS.anvil.us.half) continue; const X = x + dx * s, Z = z + dz * s, Y = HEART[f.type] ?? 2;
        fx.later(s / V, () => { fx.put(FLASH, X - dx * r, Y, Z - dz * r, 0, 0, 0, 0.12, 1.4, 2.6, 3.4, 2.1, 0.8); fx.light(X, Y + 1, Z, 20, 420, 1, 0.62, 0.28, 0.2); for (let i = 0, n = fx.some(18) + 6; i < n; i++) { const v = 14 + random() * 26; fx.put(SPARK, X + dx * r, Y, Z + dz * r, dx * v + rnd(9), 2 + random() * 8, dz * v + rnd(9), 0.6 + random() * 0.4, 0.07, 0.05, 3.6, 1.7, 0.45, -18, 0.7); } for (let i = 0; i < 3; i++) fx.put(DUST, X + dx * r, Y, Z + dz * r, dx * (9 + i * 5) + rnd(3), 1, dz * (9 + i * 5) + rnd(3), 0.9, 0.5, 1.7, 0.12, 0.1, 0.09, -2, 3); }); }
      fx.later(T, () => { if (!seen(e.tx, e.tz)) return; for (let i = 0; i < 3; i++) strike(e.tx + rnd(1), e.tz + rnd(1), 2); fx.put(FLASH, e.tx, 1.4, e.tz, 0, 0, 0, 0.1, 1, 1.8, 3 * k, 1.8 * k, 0.7 * k); });
    },
    /** Asia's rockets open over the heads of the crowd: every one lets go of what bomblets() says, and they patter down. */
    bomblet(e, u) {
      const A = SKILLS.rain.cn, y1 = 17 + roofAt(e.tx, e.tz), fall = 0.55, tb = max(0.3, e.ft - fall); rocket(e, u, { w: e.w, ft: tb, end: y1, len: 4.2, thick: 0.8, ring: false }); if (!seen(e.tx, e.tz, 1.5)) return; const x = Math.round(e.tx * 2) / 2, z = Math.round(e.tz * 2) / 2;
      fx.later(tb, () => { if (fx.whole()) return; fx.put(FLASH, x, y1, z, 0, 0, 0, 0.1, 1.3, 2.2, 2.6, 1.6, 0.6); for (let i = 0; i < fx.some(3) + 1; i++) fx.put(SMOKE, x + rnd(1.5), y1 + rnd(1), z + rnd(1.5), rnd(6), 0.6, rnd(6), 1.1, 0.7, 1.9, 0.2, 0.09, 0.03, 0, 2.5);
        const list = bomblets(x, z, A); for (let k = 0; k < A.split; k++) { const [X, Z] = list[turnOf(k, A.split)], T = fall + late(k, A.split), g = -20; fx.put(BOMB, x, y1, z, (X - x) / T, (0.3 - y1) / T - 0.5 * g * T, (Z - z) / T, T, 0.7, 0.32, ...BAND[u.team], g); } });
    },
    /** The Americas' one large rocket: slow, high, a thick trail. */
    breaker(e, u) { const r = SKILLS.rain.us.r; u.rig.salvoT = t; heavy(e, u); anim.recoil(u, 1.3, true); if (!ours(u)) return; const o = { life: e.ft + 0.05, over: u.team === 'me' }; fx.guides.ring(e.tx, e.tz, r, 0.3, WHOSE[u.team], { ...o, k: 0.95 }); fx.guides.ring(e.tx, e.tz, 0.8, 0.2, WHOSE[u.team], { ...o, k: 0.9, from: r * 3 }); },
    /** Europe's four in front of the gate: flat and quick, each with the ground it will slow down. */
    barrage(e, u) { const A = SKILLS.rain.ru; rocket(e, u, { w: e.w, rise: 9, slope: 0.07, len: 3.4, thick: 0.72, ring: false }); if (ours(u)) fx.guides.ring(e.tx, e.tz, 0.9, 0.2, WHOSE[u.team], { life: e.ft + 0.05, k: 0.9, from: A.r, over: u.team === 'me' }); },
    /** Eight little drones, each on its way to a crowd of its own: slow enough to count them, an amber lamp on every one. */
    hornet(e, u) {
      const A = SKILLS.wick.cn, D = hypot(e.tx - u.x, e.tz - u.z), fly = min(e.ft, D / A.velocity + 0.2), wait = max(0, e.ft - fly), end = 1 + foot(e.tx, e.tz), x = u.x + rnd(2), y = u.y + 2, z = u.z + rnd(2), q = lob(x, y, z, e.tx, end, e.tz, fly, max(A.y, y + 3) + rnd(3)); due(e, u); if (!seen(x, z) && !seen(e.tx, e.tz)) return;
      fx.put(MISSILE, x, y, z, q.vx, q.vy, q.vz, fly, 1.05, 0.34, ...BAND[u.team], q.g, 0, wait); const c = WHOSE[u.team]; fx.put(HEAD, x, y, z, q.vx, q.vy, q.vz, fly, 0.42, 0.42, c[0] * 1.5, c[1] * 1.5, c[2] * 1.5, q.g, 0, wait); fx.trail(x, y, z, q.vx, q.vy, q.vz, q.g, fly, 0.05, 0.6, low() ? 2 : 5, -0.32, undefined, wait);
      if (ours(u)) fx.guides.ring(e.tx, e.tz, A.r, 0.11, c, { life: e.ft + 0.02, k: 0.75, from: A.r * 1.7, half: 12 }); if (!fx.whole()) fx.put(DUST, x, u.y + 0.5, z, rnd(4), 0.6, rnd(4), 0.8, 0.4, 1.4, DR, DG, DB, 0, 3, wait);
    },
    /** Two tubes at one target, one after the other from either side of the squad: their two trails meet there and stay long enough to be seen together. */
    lance(e, u) { u.pair = t - (u.lanceT ?? -9) < 1.2 ? 1 - (u.pair ?? 0) : 0; u.lanceT = t; bazooka(e, u, { w: e.w, side: u.pair ? 1.5 : -0.6, width: 0.17, life: 2.6, k: -0.62, len: 1.9 }); if (ours(u)) fx.guides.ring(e.tx, e.tz, 3, 0.16, WHOSE[u.team], { life: e.ft + 0.05, k: 0.9, from: 7, over: u.team === 'me' }); },
  };

  /** o: of whom (arms.js, whose). Already ranked and drawn by its own line of fx-level.js. */
  const LAND = {
    howitzer(e, o) {        // wide and low: more earth than fire, a second slower ring behind the first
      fx.explode('l', e.x, e.z, e.r, 0, o?.dir); if (fx.whole()) return; fx.put(SHOCK, e.x, 0.4, e.z, 0, 0, 0, 1.15, 3, e.r * 1.06, DR, DG, DB, 0, 0, 0.12); for (let i = 0, n = fx.some(9); i < n; i++) { const a = i / n * TAU + rnd(0.5), q = e.r * (0.45 + random() * 0.35); fx.later(q * 0.012, () => fx.jets(e.x + sin(a) * q, e.z + cos(a) * q, 1, 11, 0.8, 0.35, 0.8)); }
      pieces(e.x, e.z, low() ? 6 : floor(22 * fx.limit.k), 17, 0.24); fling(e.x, e.z, e.r * 0.92, { power: 1.4, n: 80 });
    },
    bomblet(e) { bomblets(e.x, e.z, SKILLS.rain.cn).forEach((_, k, all) => { const [x, z] = all[turnOf(k, all.length)], r = SKILLS.rain.cn.r; fx.later(late(k, all.length), () => fx.as('bomblet', () => { fx.explode('s', x, z, r, roofAt(x, z)); if (fx.whole()) return; if (k % 2) pieces(x, z, low() ? 0 : 2, 9, 0.13); fling(x, z, r, { power: 1.1, n: 8 }); })); }); },
    breaker(e, o) {         // the heaviest single blow: a tall narrow pillar of earth out of a small ring
      fx.explode('l', e.x, e.z, e.r, 0, o?.dir); if (fx.whole()) return; fx.jets(e.x, e.z, fx.some(9) + 2, 38, 1.5, 0.16, 1.9); fx.put(SHOCK, e.x, 0.4, e.z, 0, 0, 0, 0.9, 1, e.r * 1.06, DR, DG, DB, 0, 0, 0.1); fx.sparks(e.x, 2, e.z, fx.some(14), 18, 34, 1.5); pieces(e.x, e.z, low() ? 8 : floor(30 * fx.limit.k), 21, 0.34); fling(e.x, e.z, e.r * 0.95, { power: 1.9, n: 60 });
    },
    barrage(e, o) { fx.explode('m', e.x, e.z, e.r, 0, o?.dir); mud.push({ x: e.x, z: e.z, t, team: o?.team ?? 'mate' }); if (mud.length > 12) mud.shift(); stale = true; if (fx.whole()) return; fx.skirt(e.x, e.z, fx.some(12), 21, 1.5, 2.2); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + random(), q = SKILLS.rain.ru.wide * (0.45 + random() * 0.45), x = e.x + sin(a) * q, z = e.z + cos(a) * q; if (!roofAt(x, z)) fx.marks.crater(x, z, 0.8 + random() * 0.7); } pieces(e.x, e.z, low() ? 2 : 6, 9, 0.2); fling(e.x, e.z, e.r * 0.9, { power: 1.1, n: 20 }); },
    hornet(e) { fx.explode('s', e.x, e.z, e.r, roofAt(e.x, e.z)); if (fx.whole()) return; pieces(e.x, e.z, low() ? 1 : 3, 9, 0.14); fling(e.x, e.z, e.r * 0.9, { power: 1.1, n: 14 }); },
    lance(e, o) { fx.explode('m', e.x, e.z, e.r, 0, o?.dir); if (fx.whole()) return; const a = o?.dir ?? 0; for (let i = 0, n = fx.some(16) + 4; i < n; i++) { const v = 10 + random() * 20; fx.put(SPARK, e.x, 2.4, e.z, -sin(a) * v + rnd(16), 4 + random() * 12, -cos(a) * v + rnd(16), 0.7, 0.07, 0.05, 3.6, 1.7, 0.45, -20, 0.5); } fling(e.x, e.z, e.r * 0.9, { power: 1, n: 12 }); },
  };

  /** The ground a barrage has broken up, as long as the rules slow whoever walks there: one outline round all of it, and dust that crawls inside. */
  function slow(dt) {
    const A = SKILLS.rain.ru; for (let i = mud.length; i--;) if (t - mud[i].t > A.slow) { mud.splice(i, 1); stale = true; } if (stale) { stale = false; edge = ['me', 'mate', 'other'].flatMap(w => outline(mud.filter(m => m.team === w), A.wide).map(o => [...o, w])); } if (!mud.length) return;
    const left = A.slow - (t - mud[mud.length - 1].t), k = min(1, left / 0.8, (t - mud[0].t) / 0.2) * (DAY ? 0.8 : 0.5); edge.slice(0, 24).forEach(([x, z, a, half, w]) => { if (seen(x, z, 1.4)) half > 3.1 ? fx.guides.show(RING, x, z, A.wide, 0.16, WHOSE[w], { k }) : fx.guides.show(ARC, x, z, A.wide, 0.16, WHOSE[w], { k, dir: a, half: half * 1.08, over: w === 'me' }); });
    for (const m of mud.slice(-8)) if (seen(m.x, m.z)) fx.guides.show(DISC, m.x, m.z, A.wide, 0, EARTH, { k: k * 0.3, y: 0.12 });       // broken up: between houses the outline alone would lie under them
    if (left > 0.8 && !fx.whole()) for (const m of mud) if (seen(m.x, m.z) && often(low() ? 3 : 8, dt)) { const a = random() * TAU, q = sqrt(random()) * (A.wide - 1.5), x = m.x + sin(a) * q, z = m.z + cos(a) * q; if (!roofAt(x, z)) fx.ranked(0, () => fx.put(DUST, x, 0.5, z, rnd(2), 0.35, rnd(2), 1.7, 1.1, 2.6, DR * 0.85, DG * 0.85, DB * 0.85, 0, 1)); }
  }
  /** Europe's squad looks after everybody near by: the reach of it and the time that is left on the ground, three short strokes over whoever gets better, sparks of a torch where a barricade or the box of a lamp is mended. */
  function aid(u, p, dt) {
    const A = SKILLS.wick.ru, own = u.team === 'me', c = WHOSE[u.team], y = u.y + 0.2; if (ours(u)) { fx.guides.show(RING, u.x, u.z, A.r, 0.14, c, { k: (own ? 0.6 : 0.4) * (DAY ? 1 : 0.7), half: 24, y }); fx.guides.show(ARC, u.x, u.z, 6.4, 0.2, c, { k: own ? 0.85 : 0.5, dir: u.aim, half: PI * min(1, p.stanceT / A.time), y }); }
    if (fx.whole() || !seen(u.x, u.z)) return; const beat = floor(t / 0.55); if (u.beat !== beat) { u.beat = beat; const k = DAY ? 1.15 : 0.8; for (let i = 0; i < units.length; i++) { const q = state.players[i], w = units[i]; if (q.down || q.y > 5 || q.hp >= q.maxHp - 0.5 || hypot(w.x - u.x, w.z - u.z) > A.r) continue; for (const s of [-1, 1]) fx.put(HEAL, w.x + s * 1.1 + rnd(0.5), w.y + 2.2 + random() * 0.6, w.z + rnd(0.8), 0, 1.3, 0, 1.2, 0.6, 0.6, 0.95 * k, 0.70 * k, 0.32 * k); } }
    const weld = (x, y, z) => { fx.put(FLASH, x, y, z, 0, 0, 0, 0.09, 0.35, 0.7, 3.2, 2.2, 1); for (let i = 0; i < (low() ? 2 : 4); i++) fx.put(SPARK, x, y, z, rnd(7), 2 + random() * 5, rnd(7), 0.55, 0.05, 0.04, 3.2, 1.6, 0.5, -16, 0.4); if (random() < 0.3) fx.light(x, y + 1, z, 12, 70, 1, 0.7, 0.4, 0.12); };
    L.GATES.forEach((g, i) => { const G = state.gates[i]; if (G.hp >= G.maxHp || hypot(g.x - u.x, g.z - u.z) > GATE.repairRange) return; if (often(13, dt)) { const q = rnd(2 * g.half); weld(g.x - g.d[1] * q, 0.8 + random() * 1.8, g.z + g.d[0] * q); } if (often(3, dt)) { const q = rnd(1.7 * g.half); fx.put(HEAL, g.x - g.d[1] * q, 3.2, g.z + g.d[0] * q, 0, 1.3, 0, 1.2, 0.75, 0.75, 0.95, 0.70, 0.32); } });
    state.zones.forEach((o, i) => { if (!o.dark) return; const [x, z] = L.zones[i].relay; if (hypot(x - u.x, z - u.z) < ZONE.relightR && often(12, dt)) weld(x + rnd(1), 1 + random(), z + rnd(1)); });
  }
  /** Three strokes in front of Europe's tank, one for each quick shell; those that have left are only a shadow. */
  function rapid(u, p) { if (u.team !== 'me') return; const A = SKILLS.anvil.ru, gone = min(A.count, floor((A.time - p.stanceT) / A.every + 0.94)), s = sin(u.aim), c = cos(u.aim); for (let i = 0; i < A.count; i++) { const q = (i - 1) * 1.1; fx.guides.show(LINE, u.x + s * 6.2 + c * q, u.z + c * 6.2 - s * q, 1.8, 0.28, AMBER, { k: i < gone ? 0.18 : 0.95, dir: u.aim, over: true }); } }

  return {
    has: w => w in SHOT, shot: (e, u) => SHOT[e.w](e, u), lands: w => w in LAND, blast: (e, o) => LAND[e.w](e, o),
    /** One of the quick shells: brass out of the back of the turret, flame to both sides, a ring where it goes. */
    quick(e, u, x, y, z, dx, dz) { anim.recoil(u, 0.7); if (ours(u)) fx.guides.ring(e.tx, e.tz, 6, 0.14, WHOSE[u.team], { life: 0.4, k: 0.9, from: 9, over: u.team === 'me' }); if (fx.whole()) return; for (const s of [-1, 1]) for (let i = 0; i < 2; i++) fx.put(BALL, x, y, z, dz * s * (18 + i * 8) + dx * 14, 0.5, -dx * s * (18 + i * 8) + dz * 14, 0.35, 0.4, 1.3, 0.3, 0.14, 1, 0, 6); ufx.put(CHUNK, u.x - dx * 2, u.y + 2.6, u.z - dz * 2, -dx * 6 + rnd(3), 6, -dz * 6 + rnd(3), 1.8, 0.3, u.y, 0.42, 0.3, 0.12, 0.3, -20, 0, true); },
    frame(now, dt, s) { t = now; state = s; slow(dt); units.forEach((u, i) => { const p = s.players[i]; if (p.stance !== STANCE.act || p.down || !u.model) return; if (u.kind === 'wick' && u.sys === 'ru') fx.ranked(u.team === 'me' ? 3 : 2, () => aid(u, p, dt)); else if (u.kind === 'anvil') rapid(u, p); }); },
    begin(now) { t = now; }, reset() { mud.length = 0; edge = []; stale = false; }, stats: () => ({ mud: mud.length, edge: edge.length }),
  };
}
