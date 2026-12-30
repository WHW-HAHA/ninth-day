// Lines on the ground that show the player what the weapon in hand would do right now (docs/design/TECH.md 8.6). Rebuilt every frame, always drawn.
import { layout as L } from '../shared/layout.js';
import { DAY } from './day.js';
import { UNITS, AUTO, FOES, SIGHT } from '../shared/constants.js';
import { RING, ARC, LINE } from './guides.js';
import { clear } from './arms.js';
import { ORANGE } from './support-view.js';
import * as W from '../sim/weapons.js';

const BAND = DAY ? 0.3 : 0.07, HOT = [1.15, 0.34, 0.035], BAD = [1.5, 0.2, 0.12], NOT = DAY ? [0.22, 0.24, 0.26] : [0.42, 0.45, 0.48], { sin, cos, min, max } = Math;
/** Metres a bullet flies on this bearing before the first living body or a wall: the rules' own function, so the line cannot say anything else.
 *  sees, spots: as in src/sim/sim.js (GDD C.28), asked of the light on the page (sight-view.js): nobody in the dark is picked for me, but where I point myself the line ends on whoever stands there. */
let light = null; const S = { field: null, L, state: { foes: [] }, priv: [{ cmd: { wide: false } }], sees: (p, c) => light.cell(c, DAY), spots: (p, f) => light.foe(f, DAY) || Math.hypot(f.x - p.x, f.z - p.z) - FOES[f.type].r <= SIGHT.near }, body = (x, z, a, far) => { const h = W.stop(S, x, z, a, far); return h.at < 0 ? h.wall : h.at; };
const AT = { a: 0, d: 0, hit: false }, SPOT = { t: -9, x: 0, z: 0, dx: 0, dz: 0, on: false }, ME = { slot: 0, x: 0, z: 0, y: 0, aim: 0, aimR: 0, aimed: true };
/** Where the squad's next bullet stops, asked of the rules: the elite it would take, somebody ahead, or nobody at all. */
function target(x, z, a, far) {
  ME.x = x; ME.z = z; ME.aim = a; const f = W.foeInCone(S, ME, far, AUTO.cone, false); if (f) { AT.a = Math.atan2(f.x - x, f.z - z); AT.d = Math.hypot(f.x - x, f.z - z); AT.hit = true; return AT; }
  const h = W.firstHit(S, ME, far); if (h) { AT.a = Math.atan2(h.dx, h.dz); AT.d = h.at; AT.hit = true; return AT; }
  AT.a = a; AT.d = W.stop(S, x, z, a, far).wall; AT.hit = false; return AT;
}
/** The end of the line must be calm (user, 12-28: the jumping circle was a nuisance). Whoever stands in front changes with every shot, so the mark ignores
 *  steps of less than STEP metres, stays for HOLD seconds when nobody is there for a moment, and glides to a new place instead of jumping. */
const EASE = { kind: '', t: 0, d: 0, goal: 0, a: 0, k: 0, seen: -9 }, STEP = 1.6, HOLD = 0.6, TAU = Math.PI * 2, turn = a => a - TAU * Math.floor(a / TAU + 0.5);
function glide(kind, t, d, a, hit) {
  const E = EASE, dt = t - E.t; E.t = t; if (hit) E.seen = t; const held = hit || t - E.seen < HOLD;
  if (E.kind !== kind || dt < 0 || dt > 0.5) { E.kind = kind; E.d = E.goal = d; E.a = a; E.k = hit ? 1 : 0; return E; }
  if (hit || !held) { if (Math.abs(d - E.goal) > STEP) E.goal = d; } else E.goal = min(E.goal, d);      // d without a hit is the wall: never draw through it
  { const go = (E.goal - E.d) * (1 - Math.exp(-dt * 4)), most = (hit ? 14 : 60) * dt; E.d += max(-most, min(most, go)); } E.a += turn(a - E.a) * (1 - Math.exp(-dt * 14)); E.k += ((held ? 1 : 0) - E.k) * (1 - Math.exp(-dt * 5)); return E;
}
/** u: the unit as drawn (place, aim). p: its state. aimR: how far away the player points. wide: he points with a thumb. sight: who can be seen (src/shared/sight.js). */
export function drawAim(guides, u, p, field, aimR, t, foes, sight, wide = false) {
  S.field = field; S.state.foes = foes; light = sight; ME.aimed = p.aimed !== false; S.priv[0].cmd.wide = wide;
  const U = UNITS[p.kind], M = U.main, x = u.x, z = u.z, a = u.aim, dx = sin(a), dz = cos(a), show = (...v) => guides.show(...v), dry = p.ammo < 1; if (p.run) return;
  if (p.kind === 'anvil') {
    const k = dry ? 0.16 : p.reload > 0.25 ? 0.42 : 1, wall = clear(x, z, dx, dz, M.range); let hit = -1; for (let s = 3; s < wall; s += 2) { const c = L.cellOf(x + dx * s, z + dz * s); if (c >= 0 && field.walkers[c] + field.runners[c] > 0.6) { hit = s; break; } }
    { const e = glide('anvil', t, hit < 0 ? wall : hit, a, hit >= 0); if (hit >= 0 || t - e.seen < HOLD) hit = min(e.d, wall); }
    const near = hit < 0 ? wall : hit, end = hit < 0 ? wall : min(wall, hit + M.pierce), g = 5.8; if (near > g) show(LINE, x + dx * g, z + dz * g, near - g, 0.07, HOT, { k: 0.6 * k, dir: a, half: 2.4 });
    if (hit >= 0) { const s = max(g, hit), X = x + dx * s, Z = z + dz * s, l = end - s; if (l > 1) { if (k === 1) show(LINE, X, Z, l, M.half, HOT, { k: BAND, dir: a }); for (const q of [-1, 1]) show(LINE, X + dz * q * M.half, Z - dx * q * M.half, l, 0.07, HOT, { k: k === 1 ? 0.8 : 0.3 * k, dir: a }); } show(RING, x + dx * end, z + dz * end, M.r, 0.1, HOT, { k: (DAY ? 0.5 : 0.3) * k }); }
    else if (wall < M.range) { const X = x + dx * wall, Z = z + dz * wall; show(LINE, X - dz * 2, Z + dx * 2, 4, 0.16, HOT, { k: 0.9 * k, dir: a + Math.PI / 2 }); }                      // stops at a wall: a short bar across
    if (p.charges > 0 && !(p.cd > 0) && hit >= 0 && hit < U.ability.range) show(ARC, x, z, U.ability.range, 0.07, HOT, { k: 0.35, dir: a, half: U.ability.half });
  } else if (p.kind === 'rain') {
    const bad = aimR < M.min, d = min(max(aimR, M.min), M.range), r = M.spread + M.scatter * d + M.r * (u.up_r ?? 1), k = dry ? 0.2 : p.reload > 0 ? 0.4 : 1, X = x + dx * d, Z = z + dz * d;
    show(RING, x, z, M.min, 0.12, bad ? NOT : ORANGE, { k: bad ? 0.9 : 0.3, over: true }); show(RING, x, z, M.range, 0.3, ORANGE, { k: 0.35, over: true });
    show(RING, X, Z, r, 0.16, bad ? NOT : ORANGE, { k: 0.95 * k, over: true }); show(RING, X, Z, 0.7, 0.12, bad ? NOT : ORANGE, { k: 0.9 * k, over: true });
    for (let i = 0; i < 4; i++) { const q = a + i * Math.PI / 2; show(LINE, X + sin(q) * (r - 2.2), Z + cos(q) * (r - 2.2), 2.2, 0.12, ORANGE, { k: 0.8 * k, dir: q, over: true }); }
  } else if (p.kind === 'wick' || p.kind === 'mule') {
    if (p.gat > 0) { const A = U.ability; for (const s of [-1, 1]) { const q = a + s * A.half, l = body(x, z, q, A.range); if (l > 6) show(LINE, x + sin(q) * 5, z + cos(q) * 5, l - 5, 0.05, HOT, { k: 0.16, dir: q }); } show(ARC, x, z, A.range, 0.1, HOT, { k: 0.6, dir: a, half: A.half }); }
    else {                                                             // one thin line to where the bullets stop. Fainter while the unit picks its own targets, and for pistols
      const o = target(x, z, a, dry && U.sidearm ? U.sidearm.range : M.range), e = glide(p.kind, t, o.d, o.a, o.hit), k = (p.aimed === false ? 0.6 : 1) * (dry ? 0.55 : 1), ux = sin(e.a), uz = cos(e.a), g = p.kind === 'mule' ? 4 : 2.6, l = e.d - g, solid = l * 0.62, part = (l - solid) / 5, base = (DAY ? 0.34 : 0.17) * k;
      if (l > 0.5) { show(LINE, x + ux * g, z + uz * g, solid, 0.045, HOT, { k: base, dir: e.a, y: 0.5 }); for (let i = 0; i < 5; i++) { const s = g + solid + i * part; show(LINE, x + ux * s, z + uz * s, part, 0.045, HOT, { k: base * (0.86 - i * 0.17), dir: e.a, y: 0.5 }); } }      // it fades out towards the enemy
      if (e.k > 0.03 && e.d > 3) show(ARC, x, z, e.d, 0.06, HOT, { k: (DAY ? 0.42 : 0.2) * k * e.k, dir: e.a, half: min(0.5, 2 / e.d), y: 0.5 });      // where the bullets stop: a short faint arc, soft at both ends; no closed circle
    }
  } else if (p.kind === 'herd') {                                       // the carrier: a line to the first body, a short strip as deep as a round goes through, and the mark of the elite its missile would take
    const o = target(x, z, a, M.range), e = glide('herd', t, o.d, o.a, o.hit), k = (dry ? 0.25 : p.reload > 0 ? 0.5 : 1) * (p.aimed === false ? 0.7 : 1), ux = sin(e.a), uz = cos(e.a), g = 5, l = e.d - g, qx = uz, qz = -ux; if (l > 0.5) show(LINE, x + ux * g, z + uz * g, l, 0.06, HOT, { k: (DAY ? 0.4 : 0.24) * k, dir: e.a, y: 0.5 });
    if (e.k > 0.03 && e.d > 4) for (const q of [-1, 1]) show(LINE, x + ux * e.d + qx * q * M.half, z + uz * e.d + qz * q * M.half, M.pierce, 0.07, HOT, { k: (DAY ? 0.7 : 0.45) * k * e.k, dir: e.a, y: 0.5 });
    if (p.charges > 0 && !(p.cd > 0)) { ME.x = x; ME.z = z; ME.aim = a; ME.aimR = aimR; const m = W.lock(S, ME); if (m?.f) { const r = FOES[m.f.type].r + 1.4; for (let i = 0; i < 4; i++) show(ARC, m.f.x, m.f.z, r, 0.14, HOT, { k: DAY ? 0.8 : 0.5, dir: Math.PI / 4 + i * Math.PI / 2, half: 0.32, y: 0.4 }); } }
  } else {                                                             // the gunship: the place its gun would strike now, as wide as the gun kills; a small cross where it points if there is nobody it can see
    if (t - SPOT.t > 0.1 || t < SPOT.t) { SPOT.t = t; ME.x = x; ME.z = z; ME.y = u.y; ME.aim = a; ME.aimR = min(M.range, max(4, aimR)); const f = W.foeInCone(S, ME, M.range, AUTO.cone, true), h = f ? [f.x, f.z] : W.below(S, ME, M.range); SPOT.on = !!h; SPOT.x = h ? h[0] : x + dx * ME.aimR; SPOT.z = h ? h[1] : z + dz * ME.aimR; }
    const col = p.hot ? BAD : HOT, k = (dry ? 0.3 : 1) * (p.aimed === false ? 0.6 : 1); SPOT.dx += (SPOT.x - SPOT.dx) * 0.35; SPOT.dz += (SPOT.z - SPOT.dz) * 0.35; if (Math.hypot(SPOT.x - SPOT.dx, SPOT.z - SPOT.dz) > 14) { SPOT.dx = SPOT.x; SPOT.dz = SPOT.z; }
    if (SPOT.on) { show(RING, SPOT.dx, SPOT.dz, M.r, 0.1, col, { k: 0.7 * k, y: 1.9 }); show(RING, SPOT.dx, SPOT.dz, 0.5, 0.1, col, { k: 0.8 * k, y: 1.9 }); } else for (const q of [0, Math.PI / 2]) show(LINE, SPOT.x - sin(q), SPOT.z - cos(q), 2, 0.09, col, { k: 0.5 * k, dir: q });
  }
}
