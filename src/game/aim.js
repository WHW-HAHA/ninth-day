// Lines on the ground that show the player what the weapon in hand would do right now (docs/design/TECH.md 8.6). Rebuilt every frame, always drawn.
import { layout as L } from '../shared/layout.js';
import { DAY } from './day.js';
import { AUTO, FOES, SIGHT } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';
import { RING, ARC, LINE } from './guides.js';
import { clear } from './arms.js';
import { ORANGE } from './support-view.js';
import * as W from '../sim/weapons.js';
import { skillOf, skillLoaded } from '../sim/skills.js';
import { STANCE } from '../sim/brace.js';
import { spots, outline } from './fx-skills.js';

const BAND = DAY ? 0.3 : 0.07, HOT = [1.15, 0.34, 0.035], BAD = [1.5, 0.2, 0.12], NOT = DAY ? [0.22, 0.24, 0.26] : [0.42, 0.45, 0.48], { sin, cos, min, max } = Math;
/** Metres a bullet flies on this bearing before the first living body or a wall: the rules' own function, so the line cannot say anything else.
 *  sees, spots: as in src/sim/sim.js (GDD C.28), asked of the light on the page (sight-view.js): nobody in the dark is picked for me, but where I point myself the line ends on whoever stands there. */
let light = null; const S = { field: null, L, state: { foes: [] }, priv: [{ cmd: { wide: false } }], sees: (p, c) => light.cell(c, DAY), spots: (p, f) => light.foe(f, DAY) || Math.hypot(f.x - p.x, f.z - p.z) - FOES[f.type].r <= SIGHT.near }, body = (x, z, a, far) => { const h = W.stop(S, x, z, a, far); return h.at < 0 ? h.wall : h.at; };
const AT = { a: 0, d: 0, hit: false }, SPOT = { t: -9, x: 0, z: 0, dx: 0, dz: 0, on: false }, ME = { slot: 0, x: 0, z: 0, y: 0, aim: 0, aimR: 0, arsenal: '', aimed: true };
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
/** While one of these is on the ground the mark of the main gun steps back, so that only one thing asks to be looked at, and it comes back once the ability has gone off. Not for one that is fired with the main gun. */
const CALM = { seen: -9, t: 0, k: 1 }; function calm(t, on, A) { if (on && A.id !== 'rapid') CALM.seen = t; const dt = t - CALM.t, want = CALM.seen >= 0 && t >= CALM.seen && t - CALM.seen < (A ? (A.time ?? 0) + 3 : 0) ? 0.14 : 1; CALM.t = t; return CALM.k = dt < 0 || dt > 0.5 ? want : CALM.k + (want - CALM.k) * (1 - Math.exp(-dt * 9)); }
/** Where the ability of a federation (sim/skills.js) would go: circles, strips and marks as large as the rules have them. Faint while it is ready, strong once the key is pressed and the legs go down, nothing while it cannot be used.
 *  Where it does not reach is told by a broken grey line from the place it would really hit to the place pointed at, and a small grey cross there. */
const cross = (show, x, z) => { for (const q of [Math.PI / 4, -Math.PI / 4]) show(LINE, x - sin(q) * 1.1, z - cos(q) * 1.1, 2.2, 0.16, NOT, { k: 0.9, dir: q, over: true }); };
function beyond(show, x, z, a, hit, want) { if (Math.abs(want - hit) < 2.5) return false; const s = min(hit, want), dx = sin(a), dz = cos(a); show(LINE, x + dx * s, z + dz * s, Math.abs(want - hit), 0.13, NOT, { k: 0.8, dir: a, half: 2.6, over: true }); cross(show, x + dx * want, z + dz * want); return true; }
const four = (show, f, k) => { const r = FOES[f.type].r + 1.4; for (let i = 0; i < 4; i++) show(ARC, f.x, f.z, r, 0.16, HOT, { k, dir: Math.PI / 4 + i * Math.PI / 2, half: 0.32, y: 0.4 }); };
function skillAim(show, A, U, p, x, z, a, aimR, foes) {
  const M = U.main, down = p.stance === STANCE.down; if (p.cd > 0 && !down || p.stance === STANCE.act || !skillLoaded(p)) return false; const k = down ? 1 : DAY ? 0.62 : 0.42, dx = sin(a), dz = cos(a), reach = (lo, hi) => max(lo, min(hi, aimR)), at = d => [x + dx * d, z + dz * d], wall = d => W.stop(S, x, z, a, d, Infinity).wall; ME.x = x; ME.z = z; ME.aim = a; ME.aimR = aimR; ME.kind = p.kind;
  if (A.id === 'howitzer') { const d = wall(reach(A.min, A.range)), [X, Z] = at(d); show(RING, X, Z, A.r, 0.22, HOT, { k, over: true }); show(RING, X, Z, 0.8, 0.14, HOT, { k, over: true }); beyond(show, x, z, a, d, aimR); show(ARC, x, z, A.range, 0.16, aimR > A.range ? NOT : HOT, { k: k * 0.7, dir: a, half: 0.3 }); }
  else if (A.id === 'sabot') {
    const f = W.foeInCone(S, ME, A.range, A.cone, false, false), b = f ? Math.atan2(f.x - x, f.z - z) : a, bx = sin(b), bz = cos(b), l = W.stop(S, x, z, b, A.range, Infinity).wall, g = 5.8; if (l > g) for (const s of [-1, 1]) show(LINE, x + bx * g + bz * s * A.half, z + bz * g - bx * s * A.half, l - g, 0.09, HOT, { k, dir: b, over: true });
    if (l < A.range - 2) show(LINE, x + bx * l - bz * 2, z + bz * l + bx * 2, 4, 0.2, HOT, { k, dir: b + Math.PI / 2, over: true }); if (aimR > l) beyond(show, x, z, b, l, aimR); let n = 0; for (const f of foes.values ? foes.values() : foes) { if (f.hp <= 0 || FOES[f.type].soft || n > 5) continue; const u = f.x - x, v = f.z - z, s = u * bx + v * bz; if (s > 0 && s < l && Math.abs(u * bz - v * bx) < FOES[f.type].r + A.half) { n++; four(show, f, k); } }
  } else if (A.id === 'rapid') { for (let i = 0; i < A.count; i++) { const q = (i - 1) * 1.1; show(LINE, x + dx * 6.2 + dz * q, z + dz * 6.2 - dx * q, 1.8, 0.24, HOT, { k: k * 0.8, dir: a, over: true }); } }
  else if (A.id === 'cluster') { const d = reach(M.min, M.range), [X, Z] = at(d), r = A.spread + A.ring + A.r; show(RING, X, Z, r, 0.2, HOT, { k, half: 30, over: true }); for (let i = 0; i < 7; i++) { const q = i * 2.4, s = r * 0.78 * Math.sqrt((i + 0.5) / 7); show(RING, X + sin(q) * s, Z + cos(q) * s, A.r, 0.1, HOT, { k: k * 0.6, over: true }); } beyond(show, x, z, a, d, aimR); }
  else if (A.id === 'breaker') { const d = reach(A.min, A.range); let [X, Z] = at(d), best = null, m = A.seek; for (const f of foes.values ? foes.values() : foes) { const q = Math.hypot(f.x - X, f.z - Z) - FOES[f.type].r, e = Math.hypot(f.x - x, f.z - z); if (f.hp > 0 && !FOES[f.type].soft && q < m && e >= A.min && e <= A.range + 5 && (ME.aimed || S.spots(ME, f))) { m = q; best = f; } }
    show(RING, X, Z, A.seek, 0.1, HOT, { k: k * 0.5, half: 20, over: true }); if (best) { X = best.x; Z = best.z; four(show, best, 1); } show(RING, X, Z, A.r, 0.3, HOT, { k, over: true }); for (let i = 0; i < 4; i++) { const q = i * Math.PI / 2; show(LINE, X + sin(q) * A.r, Z + cos(q) * A.r, 3, 0.24, HOT, { k, dir: q, over: true }); } beyond(show, x, z, a, d, aimR); }
  else if (A.id === 'barrage') { const d = reach(M.min, M.range), [X, Z] = at(d), list = spots(X, Z, a, A, min(A.count, Math.floor(p.ammo))); for (const [u, v, w, h] of outline(list, A.wide)) h > 3.1 ? show(RING, u, v, A.wide, 0.2, HOT, { k, over: true }) : show(ARC, u, v, A.wide, 0.2, HOT, { k, dir: w, half: h, over: true }); for (const o of list) show(RING, o.x, o.z, 0.9, 0.2, HOT, { k, over: true }); beyond(show, x, z, a, d, aimR); }
  else if (A.id === 'swarm') { show(RING, x, z, A.range, 0.16, aimR > A.range ? NOT : HOT, { k: k * 0.8, half: 40 }); if (aimR > A.range) beyond(show, x, z, a, A.range, aimR); }       // whom they pick is only known to the rules
  else if (A.id === 'lances') { const o = W.lock(S, ME, A), d = Math.hypot(o.x - x, o.z - z), b = Math.atan2(o.x - x, o.z - z); if (o.f) { four(show, o.f, 1); for (const s of [-1, 1]) { const sx = x + dz * s, sz = z - dx * s, l = Math.hypot(o.x - sx, o.z - sz) - FOES[o.f.type].r - 1.4; if (l > 4) show(LINE, sx, sz, l, 0.07, HOT, { k: k * 0.7, dir: Math.atan2(o.x - sx, o.z - sz), half: 3.2 }); } } else { show(RING, o.x, o.z, A.r, 0.12, HOT, { k: k * 0.7, half: 10 }); beyond(show, x, z, b, d, aimR); } }
  else if (A.id === 'aid') show(RING, x, z, A.r, 0.12, HOT, { k: k * 0.6, half: 24 });
  return true;
}
/** u: the unit as drawn (place, aim). p: its state. aimR: how far away the player points. wide: he points with a thumb. sight: who can be seen (src/shared/sight.js). point: his command, { ax, az } from the unit to the place he points at. */
export function drawAim(guides, u, p, field, aimR, t, foes, sight, wide = false, point = null) {
  S.field = field; S.state.foes = foes; light = sight; ME.aimed = p.aimed !== false; ME.arsenal = p.arsenal; S.priv[0].cmd.wide = wide;
  const U = unitOf(p.kind, p.arsenal), M = U.main, x = u.x, z = u.z, a = u.aim, dx = sin(a), dz = cos(a), show = (...v) => guides.show(...v), dry = p.ammo < 1, skill = skillOf(p.kind, p.arsenal); if (p.run) return; let on = false; if (skill) { const far = point ? Math.hypot(point.ax, point.az) : 0, own = far > 0.1 && far < 1e4 && skill.id !== 'rapid' && skill.id !== 'lances'; on = skillAim(show, skill, U, p, x, z, own ? Math.atan2(point.ax, point.az) : a, own ? min(far, 360) : aimR, foes); }      // an ability goes where the player points, while the gun goes on picking whoever stands near there (sim.js, skills.js step)
  const back = calm(t, on, skill);
  if (p.kind === 'anvil') {
    const k = dry ? 0.16 : p.reload > 0.25 ? 0.42 : 1, wall = clear(x, z, dx, dz, M.range); let hit = -1; for (let s = 3; s < wall; s += 2) { const c = L.cellOf(x + dx * s, z + dz * s); if (c >= 0 && field.walkers[c] + field.runners[c] > 0.6) { hit = s; break; } }
    { const e = glide('anvil', t, hit < 0 ? wall : hit, a, hit >= 0); if (hit >= 0 || t - e.seen < HOLD) hit = min(e.d, wall); }
    const near = hit < 0 ? wall : hit, end = hit < 0 ? wall : min(wall, hit + M.pierce), g = 5.8; if (near > g) show(LINE, x + dx * g, z + dz * g, near - g, 0.07, HOT, { k: 0.6 * k * back, dir: a, half: 2.4 });
    if (hit >= 0) { const s = max(g, hit), X = x + dx * s, Z = z + dz * s, l = end - s; if (l > 1) { if (k === 1) show(LINE, X, Z, l, M.half, HOT, { k: BAND * back, dir: a }); for (const q of [-1, 1]) show(LINE, X + dz * q * M.half, Z - dx * q * M.half, l, 0.07, HOT, { k: (k === 1 ? 0.8 : 0.3 * k) * back, dir: a }); } show(RING, x + dx * end, z + dz * end, M.r, 0.1, HOT, { k: (DAY ? 0.5 : 0.3) * k * back }); }
    else if (wall < M.range) { const X = x + dx * wall, Z = z + dz * wall; show(LINE, X - dz * 2, Z + dx * 2, 4, 0.16, HOT, { k: 0.9 * k * back, dir: a + Math.PI / 2 }); }                      // stops at a wall: a short bar across
    if (!skill && p.charges > 0 && !(p.cd > 0) && hit >= 0 && hit < U.ability.range) show(ARC, x, z, U.ability.range, 0.07, HOT, { k: 0.35, dir: a, half: U.ability.half });
  } else if (p.kind === 'rain') {
    const bad = aimR < M.min, d = min(max(aimR, M.min), M.range), r = M.spread + M.scatter * d + M.r * (u.up_r ?? 1), k = dry ? 0.2 : p.reload > 0 ? 0.4 : 1, X = x + dx * d, Z = z + dz * d;
    show(RING, x, z, M.min, 0.12, bad ? NOT : ORANGE, { k: bad ? 0.9 : 0.3, over: true }); show(RING, x, z, M.range, 0.3, ORANGE, { k: 0.35, over: true });
    show(RING, X, Z, r, 0.16, bad ? NOT : ORANGE, { k: 0.95 * k * back, over: true }); show(RING, X, Z, 0.7, 0.12, bad ? NOT : ORANGE, { k: 0.9 * k * (0.5 + 0.5 * back), over: true });
    for (let i = 0; i < 4; i++) { const q = a + i * Math.PI / 2; show(LINE, X + sin(q) * (r - 2.2), Z + cos(q) * (r - 2.2), 2.2, 0.12, ORANGE, { k: 0.8 * k * back, dir: q, over: true }); }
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
