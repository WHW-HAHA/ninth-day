// How the players' own units move: suspension, tracks and wheels, soldiers as single people, banking, damage, wrecks and the way back.
// Everything is worked out from the smoothed state the client already has. Poses are absolute every frame, so a unit that was off screen needs no catching up.
import { RESPAWN, UNITS } from '../shared/constants.js';
import { sightOf } from '../shared/federations.js';
import { SQUAD, bend } from './models.js';
import { look } from './look.js';
import { groundY, roofAt } from './world.js';
import { FLASH, SPARK, SMOKE, DUST, EMPTY, HEAL } from './fx.js';
import { fly, makeFlight, pool, LAMP } from './drone.js';
import { TORCH, HEAD, LANCE, SEARCH, NEAR, CONE, DISC } from './squad-light.js';
import { PUFF, FLAME, CHUNK, RING, DROP } from './unit-fx.js';
import { POOL } from './guides.js';
import { STANCE, braceTime, braced } from '../sim/brace.js';
import { BRACE } from '../shared/skill-data.js';

const PI = Math.PI, TAU = PI * 2, { sin, cos, abs, min, max, random, floor } = Math, hypot = (a, b) => Math.sqrt(a * a + b * b);      // Math.hypot leaves garbage behind at every call
const wrap = a => a - TAU * floor(a / TAU + 0.5), clamp = (v, a, b) => (v < a ? a : v > b ? b : v), ease = (a, b, dt, k) => a + (b - a) * (1 - Math.exp(-dt * k)), smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const kick = (age, len) => (age < 0 || age > len ? 0 : age < 0.03 ? age / 0.03 : (1 - (age - 0.03) / (len - 0.03)) ** 2), rnd = n => (random() - 0.5) * n, often = (rate, dt) => random() < rate * dt;
const BEAM = look.time === 'day' ? 22 : 11;                               // how bright a torch is on what it hits
const HEADK = look.time === 'day' ? 18 : 8, GLOW = 0.115;                 // headlights; the ground round a unit: hardly a light, but a body there is no longer black
const DAY = look.time === 'day', [AR, AG, AB] = DAY ? [0.62, 0.5, 0.35] : [0.50, 0.54, 0.58];      // what the street throws up: dust or spray

/** One damped spring in S[i] (value) and S[i + 1] (speed); small sub-steps keep it stable at 10 frames a second. */
function spring(S, i, goal, w, z, dt) { const n = Math.ceil(dt * w / 0.35) || 1, h = dt / n; for (let k = 0; k < n; k++) { S[i + 1] += ((goal - S[i]) * w * w - 2 * z * w * S[i + 1]) * h; S[i] += S[i + 1] * h; } return S[i]; }
const HALF = 0.95, FLAT = [0.2, 0.19, 0.32, 0.32];            // the dead: half their length, and how much of their thickness is left, so that nothing on their backs stands higher than 0.4 m
const LEVEL = 0.03, CLEAR = 0.45;                                // soldiers: a gun that fires points this far down; a muzzle never comes closer to the ground than this, metres
const MEN = UNITS.wick.main.men, TUBE = UNITS.wick.ability.rocket, FALL = [2, 1, 0, 3], FELL = FALL.map((_, i) => FALL.indexOf(i));      // FALL: in what order the wounded lie down (GDD C.26): the operator, the rocket man; the medic is the last
const SOOT = DAY ? 0.05 : 0.15;   // SOOT: on a black street really black smoke is no smoke at all
const PITCH = 0, ROLL = 2, HEAVE = 4, RACK = 6;

export function makeRig() {
  return { S: new Float32Array(8), brace: 0, recT: -9, recK: 0, bigT: -9, known: false, ry: 0, yaw: 0, fwd: 0, acc: 0, trk: 0, trkL: 0, trkR: 0, steer: 0, spin: random() * 6, power: 1, downT: -1, lit: 0, glow: 0, upT: -99, landed: true, code: -1, pulseT: -9, salvoT: -9, y0: 0, crashed: false, form: 0, turning: false, flip: false, next: 0, aimed: 0, wash: 0, seed: random() * 99, twist: 0, dip: 0, empty: -9, still: 0, sign: -9, deploy: 0, tube: 0, upAt: -9, boomT: -9, ends: false, turnT: -9, care: 0, stow: 0, left: 0, gone: 0, plus: 0, fly: makeFlight(random() * 3),
    men: SQUAD.map((s, i) => ({ x: 1e9, z: 0, vx: 0, vz: 0, ry: 0, ph: i * 1.9, kn: 0, prone: 0, nth: 0, off: 0, fireT: -9, load: 0, arm: 0.5, side: i === 2 ? -1 : 1, wait: 0.05 + (i * 0.37 % 1) * 0.5, turn: 0 })) };
}

export function createUnitAnim(fx, ufx, tier, beams) {
  let t = 0, low = false, far = false, wx = 0, wz = 0, fires = 0, all = null;
  const at = (u, a, x, z) => { const s = sin(a), c = cos(a); wx = u.x + x * c + z * s; wz = u.z - x * s + z * c; };
  const smoke = (x, y, z, dark, k, must, life = 9, soot = SOOT) => dark ? ufx.put(PUFF, x, y, z, 0.7 + rnd(0.8), 2.6 + random(), rnd(0.8), min(life, 1.5 + random() * 0.7), 0.7 * k, 3 * k, soot, soot * 0.93, soot * 0.88, 0.8, 0, 0, must) : ufx.put(PUFF, x, y, z, 0.7 + rnd(0.6), 1.9 + random() * 0.7, rnd(0.6), 1.1 + random() * 0.5, 0.5 * k, 1.9 * k, 0.46, 0.46, 0.47, 0.45, 0, 0, must);
  const flame = (x, y, z, s, must, life = 9) => ufx.put(FLAME, x, y, z, 0.25, 1.1, 0, min(life, 0.3 + random() * 0.25), s, s * 0.75, must ? 1.1 : 1.25, must ? 1.3 : 1.1, 1, 1, 0, 0, must);
  /** Ring of spray or dust pushed outwards along the ground. */
  const burst = (x, y, z, n, v, s) => { if (!low) for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(0.5), c = cos(a), q = sin(a); ufx.put(PUFF, x + c * s, y + 0.25, z + q * s, c * v, 0.9, q * v, (DAY ? 1.2 : 0.65) + random() * 0.3, s * 0.35, s * 0.95, AR, AG, AB, 0.42, 0, 0, true); } };
  const debris = (x, y, z, ground, n, v, s) => { for (let i = 0; i < n; i++) { const a = random() * TAU, r = v * (0.35 + random() * 0.65); ufx.put(CHUNK, x + cos(a) * 0.8, y + random() * 0.8, z + sin(a) * 0.8, cos(a) * r, v * (0.7 + random() * 0.8), sin(a) * r, 2.6 + random() * 1.8, s * (0.5 + random() * 0.8), ground, 0.04, 0.038, 0.035, 0.5 + random() * 0.5, -21, 0, true); } };

  /* ---------- the end and the way back ---------- */
  function dies(u) {
    const r = u.rig, g = u.floor ?? groundY(u.x, u.z);
    if (u.kind === 'wick') { fx.boom(u.x, u.y, u.z, 0.38, 6); burst(u.x, u.y, u.z, 7, 4, 1.1); return; }
    if (u.kind === 'owl') { fx.boom(u.x, u.y, u.z, 0.6, 8); debris(u.x, u.y, u.z, g, 5, 5, 0.22); return; }
    fx.boom(u.x, u.y + 0.8, u.z, 1.15, 16); fx.scorch(u.x, u.z, 4); debris(u.x, u.y + 1.4, u.z, g, 13, 9, 0.27); burst(u.x, u.y, u.z, 9, 8, 1.7);
    r.S[HEAVE + 1] = -2; r.S[PITCH + 1] = rnd(1.4); r.S[ROLL + 1] = 0.9; r.twist = 0.35 + random() * 0.5; if (random() < 0.5) r.twist *= -1;
    fx.later(0.4 + random() * 0.4, () => { if (r.downT >= 0 && u.shown) { fx.put(FLASH, u.x, u.y + 2, u.z, 0, 0, 0, 0.12, 2, 3, 2.6, 1.6, 0.7); for (let i = 0; i < 9; i++) fx.put(SPARK, u.x, u.y + 1.6, u.z, rnd(9), 6 + random() * 7, rnd(9), 0.7, 0.05, 0.05, 2.4, 1.1, 0.3, -18, 0.4); fx.light(u.x, u.y + 4, u.z, 20, 420, 1, 0.55, 0.2, 0.3); } });
  }
  function crash(u, y) { fx.boom(u.x, y, u.z, 1.0, 14); if (y < 1) fx.scorch(u.x, u.z, 3.4); debris(u.x, y + 0.6, u.z, y, 10, 8, 0.24); burst(u.x, y, u.z, 9, 8, 1.8); u.rig.S[HEAVE + 1] = -1.5; }
  function returns(u) { fx.wave(u.x, u.z, 7, 0.8, 1.2, 0.7, 0.25); fx.light(u.x, 5, u.z, 22, 420, 1, 0.7, 0.35, 0.7); }

  /** Every unit, seen or not: notices what changed since the last frame. */
  function notice(u, p, vis) {
    const r = u.rig, code = (p.upgrades?.[0] ?? -1) * 4 + (p.upgrades?.[1] ?? -1);
    if (p.down && r.downT < 0) { r.downT = r.known ? t : t - max(2, RESPAWN.time - p.respawnT); r.y0 = u.y; r.crashed = !r.known; r.twist = 0.5; r.left = p.respawnT; r.gone = 0; const [, , a, b] = r.men, s = (a.x - b.x) * cos(b.ry) < (a.z - b.z) * sin(b.ry) ? 1 : -1; for (const m of r.men) m.turn = rnd(1.4); a.turn = s * abs(a.turn); b.turn = s * abs(b.turn);      /* up to 40 degrees either way; the operator and the medic away from each other, or they would lie in one heap */ if (r.known && vis) dies(u); }
    else if (!p.down && r.downT >= 0) { r.downT = -1; r.gone = 0; r.upT = t; r.landed = false; r.S.fill(0); r.yaw = r.acc = r.fwd = 0; r.ry = u.ry; r.men[0].x = 1e9; r.brace = 0; if (u.kind === 'owl') u.y = (u.floor ?? 0) + 1.6; if (vis) returns(u); }
    if (code !== r.code) { if (r.known && !p.down) r.pulseT = t; r.code = code; } r.known = true;
  }

  /** Lamps, soot, the glow of a pick; shared by all four. */
  function wear(u, r, hp, dt) {
    const par = u.model.userData.par, up = t - r.upT, since = t - r.pulseT; let ch = clamp((0.62 - hp) * 0.95, 0, 0.55), em = 0, lamp = 1;
    if (hp < 0.3 && sin(t * 23 + r.seed) * sin(t * 7.1 + r.seed * 3) > 0.45) lamp = 0.3; if (up < 1) lamp = up < 0.45 ? 0 : sin(up * 60) > 0.2 || up > 0.8 ? 1 : 0.15;
    if (r.downT >= 0) { const q = t - r.downT; ch = min(1, 0.4 + q * 2); em = q < 0.3 ? q / 0.3 : max(0, 1.75 - q / 0.4); lamp = q >= 0.3 ? -min(1, (q - 0.3) / 0.3) - r.gone : sin(q * 70) > 0 ? 0.8 : 0; if (u.kind === 'wick') { ch = em = 0; lamp = -min(1, q / 0.3) - r.gone; } }
    par[0] = ch; par[1] = em; par[2] = lamp; par[3] = since < 0.55 ? 0.38 * (1 - since / 0.55) ** 2 : 0; u.model.scale.setScalar(since < 0.35 ? 1 + 0.07 * sin(since / 0.35 * PI) : 1);
  }
  const VENT = { anvil: [0.5, 1.7, -2.7], rain: [0.6, 2.2, 1.7], mule: [0.2, 1.5, 1.9], herd: [0.9, 2.05, 2], owl: [0, 0.8, -1.2], wick: [0, 1.7, 0] };      // where a model does not say it itself (at.vent)
  function hurt(u, hp, a, dt) {
    if (hp >= 0.6 || far) return; const v = u.model.userData.at.vent ?? VENT[u.kind], dark = hp < 0.3, men = u.kind === 'wick', k = men ? 0.6 : 1; at(u, a, v[0] + rnd(0.6), v[2] + rnd(0.5));
    if (often(dark ? 7.5 : 2.5 + (0.6 - hp) * 9, dt)) smoke(wx, u.y + v[1], wz, dark, k); if (dark && !men && !low && often(9, dt)) flame(wx, u.y + v[1] - 0.15, wz, 0.62 + random() * 0.3);
  }
  /** Flames and smoke of a wreck. Nothing lives longer than the wreck itself (left), and in its last second all of it gets smaller: no fire is ever left on an empty road (ART-285). */
  function burn(u, r, q, y, dt) {
    if (far) return; const left = r.left + 0.08, k = clamp((left - 0.25) / 0.7, 0, 1), h = u.model.scale.y, hot = q < 3.5, a = random() * TAU, d = random() * 1.3, x = u.x + cos(a) * d, z = u.z + sin(a) * d; if (k > 0.1 && often((hot ? 13 : 7) * (low ? 0.5 : 1), dt)) flame(x, y + (0.7 + random() * 0.7) * h, z, ((hot ? 0.95 : 0.65) + random() * 0.5) * k, true, left - 0.15);
    if (q > 0.6 && left > 0.4 && often(hot ? 7 : 4.5, dt)) smoke(x, y + 1.8 * h, z, true, 1.25 * min(1, 0.3 + left * 0.3), true, left, DAY ? SOOT : 0.03);
    if (fires++ < 5) fx.hold(u.x, y + 2.6, u.z, 13, (hot ? 95 : 55) * k * (0.8 + 0.2 * sin(t * 13 + u.slot) * sin(t * 7.7)), 1, 0.45, 0.12);
  }
  /** The end of a wreck: pressed down to 15 % of its height, and what is left of it goes under the road, all by the time its owner is back (r.gone, the clock the fallen soldiers use too). */
  function settle(u, r) { const m = u.model, g = u.kind === 'owl' ? u.floor ?? 0 : u.y, s = 1 - 0.85 * smooth(r.gone); m.scale.y *= s; m.position.y = g + (m.position.y - g) * s - (u.kind === 'owl' ? 0.7 : 0.45) * max(0, r.gone * 2 - 1) ** 2; }

  /* ---------- vehicles ---------- */
  function drive(u, r, dt) {
    const s = sin(u.ry), c = cos(u.ry), idt = dt > 0 ? 1 / dt : 0, dy = wrap(u.ry - r.ry), step = u.mx * s + u.mz * c, f = u.vx * s + u.vz * c; r.ry = u.ry;
    r.yaw = ease(r.yaw, clamp(dy * idt, -4, 4), dt, 9); r.acc = ease(r.acc, clamp((f - r.fwd) * idt, -22, 22), dt, 12); r.fwd = f; r.trk += step; const h = u.model.userData.half; r.trkL += step + dy * h; r.trkR += step - dy * h;
  }
  /** Down from the hoist: falls the last metre and sits into its springs. */
  function lands(u, r) { const q = t - r.upT, h = 1.3 - 9 * q * q; if (h > 0) return h; if (!r.landed) { r.landed = true; r.S[HEAVE + 1] = -2.4; r.S[PITCH + 1] = 0.5; burst(u.x, u.y, u.z, 9, 5, 1.7); } return 0; }
  function spray(u, r, x, z, rate, s) {                          // from under the tracks or the rear wheels, thrown backwards
    if (low && !run_ || far || DAY && !run_) return; const v = abs(r.fwd), run = run_ ? 1.9 : 1, k = clamp(v / 6, 0, 1.2) * run; if (v < 1.2) return; s *= run_ ? 1.35 : 1;
    for (const q of [-1, 1]) if (often(rate * k, dt_)) { at(u, u.ry, x * q + rnd(0.5), z + rnd(0.6)); const S = sin(u.ry), C = cos(u.ry), b = -1.4 - random() * 1.2; ufx.put(PUFF, wx, u.y + 0.3, wz, S * b + rnd(1), 1 + random() * 0.8, C * b + rnd(1), 0.5 + random() * 0.3, 0.22 * s, (0.7 + random() * 0.5) * s, AR, AG, AB, 0.42); if (random() < 0.6) ufx.put(DROP, wx, u.y + 0.25, wz, S * b * 2 + rnd(2), 2.2 + random() * 1.6, C * b * 2 + rnd(2), 0.42, 0.035, 0, AR, AG, AB, 0.9, -14); }
  }
  /* ---------- bracing: any vehicle the rules let brace (sim/brace.js) ---------- */
  /** The bones that take part, by name, and how far they go in metres of the game (C-319, docs/for-review/findings/2026-12-30-make-c319-addons-v1.md). At rest, k = 0, they are stowed. A model without them only sinks, throws up dust at its corners and slides back when it fires. */
  const FEET = { cn: { spade: 0.43, front: 0.41, rear: 0.33 }, us: { spade: 0.495, front: 0.46, rear: 0.46 } }, SIDES = ['L', 'R'], TOUCH = 0.7, SINK = { anvil: 0.07, rain: 0.05 }, REFILL = [0.9, 0.7];      // TOUCH: they meet the ground, and the last part of the time the body settles on them. REFILL: seconds the big tube stays empty, and the next round takes to slide in
  /** Call after the hull has its pose. The progress is that of the rules, run on between their ten steps a second; packing up is the same backwards. */
  function digIn(u, r, d, P, p, dt) {
    const time = braceTime(p), step = p.stance === STANCE.down ? 0.1 / (time || 1) : p.stance === STANCE.up ? -0.1 / BRACE.up : 0, goal = clamp(braced(p) + step, 0, 1), old = r.brace, most = dt * 1.3 / (goal > old && time ? time : BRACE.up); r.brace = old + clamp(goal - old, -most, most);
    const k = r.brace, F = FEET[u.sys] ?? FEET.us, H = P.hull, S = r.S, out = smooth(k / TOUCH), sink = SINK[u.kind] * smooth((k - TOUCH) / (1 - TOUCH));
    for (const s of SIDES) {
      const a = P['addon_spade_' + s], b = P['addon_leg_front_' + s], c = P['addon_leg_rear_' + s]; if (a) { const q = a.userData.p0; a.position.set(q.x, q.y - 0.93 * F.spade * out, q.z - 0.368 * F.spade * out); }      // straight down a slant, and with the body into the ground
      if (b) b.position.y = b.userData.p0.y - F.front * out + sink; if (c) c.position.y = c.userData.p0.y - F.rear * out + sink;                                      // their plates stay where they are when the body settles
    }
    if (u.kind === 'rain') tubeUp(u, r, P, out, p);
    if (old < TOUCH && k >= TOUCH) { S[HEAVE + 1] -= 0.8; S[PITCH + 1] -= 0.1; if (!far) grit(u, d, P, 1); } else if (old > TOUCH && k <= TOUCH && k > 0) { S[HEAVE + 1] += 0.6; if (!far) grit(u, d, P, 0.55); }
    const back = r.recK * kick(t - r.recT, 0.75) * (k > 0.5 ? 0.42 : 0.2), a = u.aim - u.ry; H.position.y -= sink; H.position.x = H.userData.p0.x - sin(a) * back; H.position.z = H.userData.p0.z - cos(a) * back;
  }
  /** The one large tube of the Americas on top of the rack: its cradle rises with the legs, its two rams keep pointing at each other, and after a shot the mouth stands empty for a moment before the next round (addon_round, if the model has one) comes up from behind.
   *  Whatever the model has, the rack dips to be loaded and comes up again. */
  function tubeUp(u, r, P, out, p) {
    const E = P.addon_erector, lo = P.addon_ram_low, rod = P.addon_ram_rod, shell = P.addon_round, th = -0.30 * out; if (E) E.rotation.x = E.userData.r0.x + th;
    if (E && lo && rod) { const e = E.userData.p0, a = lo.userData.p0, b = rod.userData.p0, c = cos(th), s = sin(th), was = Math.atan2(e.z + b.z - a.z, e.y + b.y - a.y), now = Math.atan2(e.z + b.y * s + b.z * c - a.z, e.y + b.y * c - b.z * s - a.y); lo.rotation.x = lo.userData.r0.x + now - was; rod.rotation.x = rod.userData.r0.x + now - was - th; }
    const q = t - r.bigT, in_ = p.ammo < 1 ? 0 : smooth((q - REFILL[0]) / REFILL[1]); if (shell) { shell.scale.setScalar(in_ > 0 ? 1 : 0.001); shell.position.z = shell.userData.p0.z - 1.6 * (1 - in_); }
    if (r.refill && q > REFILL[0] + REFILL[1]) { r.refill = false; r.S[HEAVE + 1] -= 0.45; }
  }
  /** Is the big tube being loaded again: the rack is down meanwhile. */
  const loading = (r, p) => { const q = t - r.bigT; return q > 0.45 && q < REFILL[0] + REFILL[1] && p.ammo >= 1; };
  /** Where they meet the road: a low puff at each foot. */
  const TOES = ['addon_spade_L', 'addon_spade_R', 'addon_leg_front_L', 'addon_leg_front_R', 'addon_leg_rear_L', 'addon_leg_rear_R'], CORNERS = { anvil: [[-0.8, 1], [0.8, 1]], rain: [[-1.1, 1], [1.1, 1], [-1.1, -0.9], [1.1, -0.9]] };
  function grit(u, d, P, k) {
    const n = low ? 1 : 4, one = (x, z) => { for (let i = 0; i < n; i++) { const a = random() * TAU, v = 2.2 + random() * 2.6; fx.put(DUST, x + cos(a) * 0.3, u.y + 0.3, z + sin(a) * 0.3, cos(a) * v, 0.5, sin(a) * v, (0.9 + random() * 0.5) * (0.6 + 0.4 * k), 0.4, 2 * k, AR * 0.8, AG * 0.8, AB * 0.8, 0, 2.6); } }; let some = false;
    for (const name of TOES) { const o = P[name]; if (!o) continue; some = true; o.updateWorldMatrix(true, false); const e = o.matrixWorld.elements; one(e[12], e[14]); } if (!some) for (const [x, z] of CORNERS[u.kind]) { at(u, u.ry, x * d.half, d.rear * z); one(wx, wz); }
  }
  /** A shot heavy enough to push the whole vehicle back; how far depends on whether it stands braced. big: it was the one round of the large tube. */
  function recoil(u, k, big = false) { const r = u.rig; r.recT = t; r.recK = k; if (big) { r.bigT = t; r.refill = true; } }
  let dt_ = 0, run_ = false;                                    // run_: the unit being posed is sprinting

  function anvil(u, r, d, P, dt) {
    const S = r.S, H = P.hull, q = t - r.downT, down = r.downT >= 0;
    if (down) {                                                  // the turret is lifted off its ring and comes down crooked
      const k = min(1, q / 0.75), w = smooth(k), m = P.turret, p0 = m.userData.p0; m.position.set(p0.x + 0.35 * k, p0.y + 7 * k * (1 - k) + 0.04 * k, p0.z - 0.4 * k); m.rotation.set(-0.35 * sin(k * PI) - 0.07 * w, r.twist * 1.6 * w + r.aimed, 0.17 * w + 0.4 * sin(k * PI)); P.gun.rotation.x = 0.13 * w;
      H.position.y = H.userData.p0.y - 0.13 * w + spring(S, HEAVE, 0, 15, 0.35, dt); H.rotation.set(spring(S, PITCH, 0.03, 11, 0.3, dt), 0, spring(S, ROLL, -0.07, 11, 0.3, dt)); if (k === 1 && !r.crashed) { r.crashed = true; S[HEAVE + 1] = -1.3; burst(u.x, u.y, u.z, 5, 3, 1.4); }
      d.fire(0, 9); P.turret.position.z = p0.z - 0.4 * k; d.fire(1, 9); P.turret.position.z = p0.z - 0.4 * k; u.model.position.y = u.y; return;
    }
    drive(u, r, dt); const fast = clamp(abs(r.fwd) / 7, 0, 1); d.roll(r.trkL, r.trkR);
    spring(S, PITCH, -r.acc * 0.0042, 12, 0.33, dt); spring(S, ROLL, r.yaw * r.fwd * 0.0055, 11, 0.4, dt); spring(S, HEAVE, 0, 15, 0.35, dt);
    H.rotation.set(clamp(S[PITCH], -0.12, 0.12) + fast * (0.0055 * sin(r.trk * 0.8) + 0.003 * sin(r.trk * 1.9 + 1)), 0, clamp(S[ROLL], -0.11, 0.11) + fast * 0.004 * sin(r.trk * 0.55)); H.position.y = H.userData.p0.y + clamp(S[HEAVE], -0.14, 0.14);
    r.aimed = P.turret.rotation.y = wrap(u.aim - u.ry); P.turret.rotation.x = P.turret.rotation.z = 0; r.dip = ease(r.dip, clamp((u.reload ?? 0) - 0.55, 0, 1) * (t - u.fire[u.side] > 0.35 ? 1 : 0), dt, 5); P.gun.rotation.x = 0.16 * r.dip; P.turret.position.copy(P.turret.userData.p0); d.fire(0, t - u.fire[0]); const z = P.turret.position.z; d.fire(1, t - u.fire[1]); P.turret.position.z = min(z, P.turret.position.z);
    u.model.position.y = u.y + lands(u, r); spray(u, r, d.half, d.rear, 17, 1);
  }
  /** Recoil of a gun or a rocket pushes the body away from where it points. */
  function shove(u, k) { const a = u.aim - u.ry, S = u.rig.S; S[PITCH + 1] -= k * cos(a); S[ROLL + 1] += k * 1.2 * sin(a); }

  function rain(u, r, d, P, dt, armed, p) {
    const S = r.S, H = P.hull, B = P.box, q = t - r.downT;
    if (r.downT >= 0) {                                          // rack knocked over sideways, nose down on burst tyres
      const w = smooth(q / 0.5), b = q < 0.5 ? 0 : 0.05 * Math.exp(-(q - 0.5) * 5) * sin((q - 0.5) * 22); H.position.y = H.userData.p0.y - 0.24 * w + spring(S, HEAVE, 0, 14, 0.35, dt); H.rotation.set(spring(S, PITCH, 0.055, 10, 0.32, dt), 0, spring(S, ROLL, 0.08, 10, 0.32, dt));
      P.launcher.rotation.set(0, r.aimed + r.twist * w, 0.3 * w + b); P.launcher.position.y = P.launcher.userData.p0.y - 0.3 * w; B.rotation.x = -0.5 + 0.42 * w; B.position.copy(B.userData.p0); for (let i = 0; i < d.wheels.length; i++) d.wheels[i].rotation.z = i % 2 ? -0.16 * w : 0.16 * w; u.model.position.y = u.y; return;
    }
    drive(u, r, dt); const fast = clamp(abs(r.fwd) / 9, 0, 1); r.steer = ease(r.steer, clamp(Math.atan(d.base * r.yaw / max(abs(r.fwd), 3)), -0.5, 0.5), dt, 12); d.roll(r.trk, r.steer);
    spring(S, PITCH, -r.acc * 0.0036, 10, 0.32, dt); spring(S, ROLL, r.yaw * r.fwd * 0.0062, 8.5, 0.36, dt); spring(S, HEAVE, 0, 13, 0.33, dt);
    H.rotation.set(clamp(S[PITCH], -0.1, 0.1) + fast * 0.005 * sin(r.trk * 0.9), 0, clamp(S[ROLL], -0.15, 0.15) + fast * 0.006 * sin(r.trk * 0.6)); H.position.y = H.userData.p0.y + clamp(S[HEAVE], -0.16, 0.16);
    r.aimed = P.launcher.rotation.y = wrap(u.aim - u.ry); P.launcher.rotation.x = P.launcher.rotation.z = 0; P.launcher.position.y = P.launcher.userData.p0.y;
    const sal = t - r.salvoT, up = u.reload > 0 || u.supply === 1 || loading(r, p) ? 0.05 : sal < 1.3 ? 0.80 : r.brace > 0 ? 0.52 + 0.28 * r.brace : armed || t - u.shotT < 5 ? 0.52 : 0.2; if (S[RACK] === 0) S[RACK] = up; B.rotation.x = -clamp(spring(S, RACK, up, sal < 1.3 ? 19 : 9, 0.55, dt), 0.05, 0.98); B.position.copy(B.userData.p0);
    u.model.position.y = u.y + lands(u, r); spray(u, r, d.half, d.rear, 11, 0.8);
  }
  /** The jeep: light on soft springs, it leans into every bend and squats when it starts; the gun and the searchlight beside it turn on the roof. */
  function mule(u, r, d, P, dt, p, own) {
    const S = r.S, H = P.hull, T = P.turret, q = t - r.downT; d.crates(p.charges);
    if (r.downT >= 0) {                                          // down on two burst tyres; on its side it showed a floor that is not there
      const w = smooth(q / 0.6), b = q < 0.6 ? 0 : 0.05 * Math.exp(-(q - 0.6) * 5) * sin((q - 0.6) * 20), m = r.twist > 0 ? 1 : -1; H.position.y = H.userData.p0.y - 0.2 * w; H.rotation.set(spring(S, PITCH, 0.05, 10, 0.32, dt), 0, m * (0.24 * w + b)); T.rotation.set(0, r.aimed + r.twist * w, 0);
      for (let i = 0; i < 4; i++) d.wheels[i].rotation.z = (i % 2 ? -0.3 : 0.3) * w; u.model.position.y = u.y; return;
    }
    drive(u, r, dt); const fast = clamp(abs(r.fwd) / 12, 0, 1); r.steer = ease(r.steer, clamp(Math.atan(d.base * r.yaw / max(abs(r.fwd), 3)), -0.55, 0.55), dt, 14); d.roll(r.trk, r.steer);
    spring(S, PITCH, -r.acc * 0.006, 11, 0.3, dt); spring(S, ROLL, r.yaw * r.fwd * 0.0075, 9, 0.32, dt); spring(S, HEAVE, 0, 14, 0.3, dt);
    H.rotation.set(clamp(S[PITCH], -0.12, 0.12) + fast * 0.008 * sin(r.trk * 0.9), 0, clamp(S[ROLL], -0.17, 0.17) + fast * 0.009 * sin(r.trk * 0.6)); H.position.y = H.userData.p0.y + clamp(S[HEAVE], -0.14, 0.14) + fast * 0.02 * sin(r.trk * 1.3);
    r.aimed = T.rotation.y = wrap(u.aim - u.ry); T.rotation.x = T.rotation.z = 0; d.fire(t - u.fire[0]); r.dip = ease(r.dip, u.reload > 0.05 ? 1 : 0, dt, 7); P.gun.rotation.x = -0.35 * r.dip;      // a new belt: the barrel goes up
    u.model.position.y = u.y + lands(u, r); spray(u, r, d.half, d.rear, 13, 0.8);
    if (own && !DAY) { d.lamp.updateWorldMatrix(true, false); const e = d.lamp.matrixWorld.elements; beams.set(0, e[12], e[13], e[14], sin(u.aim) * 22, -1.9, cos(u.aim) * 22, 3.05, 0.05 * r.lit); }      // the only searchlight whose ray one sees is one's own
  }
  /** One rocket leaves: the rack rocks, the truck squats a little, hot exhaust comes out behind and hits the road. */
  function rocketOff(u, x, y, z, k) {
    const S = u.rig.S, dx = sin(u.aim), dz = cos(u.aim); S[RACK + 1] += 1.5 * k; S[HEAVE + 1] -= 0.35 * k; shove(u, 0.1 * k); if (far) return;
    fx.put(FLASH, x - dx * 0.2, y - 0.2, z - dz * 0.2, 0, 0, 0, 0.07, 0.7, 1.0, 2.2, 1.2, 0.45); const v = 9 + random() * 5, g = u.y + 0.4;
    fx.put(SMOKE, x - dx * 0.6, y - 0.4, z - dz * 0.6, -dx * v + rnd(2), -2.5, -dz * v + rnd(2), 0.6 + random() * 0.3, 0.45, 1.5, 0.62, 0.30, 0.12, 0, 2.6); if (!low) { const a = rnd(2.4), c = cos(a), q = sin(a), X = -dx * c - dz * q, Z = -dz * c + dx * q; ufx.put(PUFF, x - dx * 2.2, g, z - dz * 2.2, X * v * 0.6, 0.5, Z * v * 0.6, 0.8 + random() * 0.4, 0.5, 1.7, AR, AG, AB, 0.42, 0, 0.09, true); }
  }

  /* ---------- the squad: however many people the model has ---------- */
  /** The rules count MEN magazines; every model soldier answers for his share of them. */
  const changing = (u, i, n) => { for (let k = floor(i * MEN / n); k < floor((i + 1) * MEN / n); k++) if (u.changing >> k & 1) return true; return false; };
  /** The hurt ones lie down in the order of FALL and fire now and then from there; on the march they limp behind. Healed, they get up again. */
  const hurtMen = (hp, n) => (hp < 0.3 ? Math.ceil(n / 2) : hp < 0.6 ? max(1, floor(n / 6)) : 0);
  function wick(u, r, d, dt, hp, own) {
    const M = d.soldiers, N = M.length, gat = u.gat > 0, bad = hurtMen(hp, N), pair = u.stance === STANCE.act && u.sys === 'us', tube = launcher(r, d, gat || pair, r.downT >= 0, dt, pair), care = tends(u, r, bad, dt, own), down = r.downT >= 0, q = t - r.downT, up = t - r.upT, moving = u.speed > 0.8, busy = t - u.shotT < 2.5, fight = !down && !run_ && (gat || t - u.shotT < 3.2);      // fight: eyes and rifles stay on the enemy, the feet go where they must: backwards or sideways. Only a sprint turns the back
    u.model.rotation.y = 0; u.model.position.set(u.x, u.y, u.z);
    // the group only turns round when it has a reason to; each man turns on his own
    const go_ = moving && !fight, want = go_ ? Math.atan2(u.vx, u.vz) : u.aim; let off = wrap(want - r.form); if (abs(off) > 1.75 && !fight) { r.form = wrap(r.form + PI); r.flip = !r.flip; r.ends = !r.ends; r.turnT = t; off = wrap(want - r.form); } // about turn: the last man leads, nobody runs through the others
    if (r.ends && t - r.turnT > 0.7) r.ends = false;                // and once they are on their way the gunner goes up to the front again and the medic falls back
     if (go_ || abs(off) > 0.9 || r.turning) { r.form += off * min(1, dt * (go_ ? 5 : 4)); r.turning = !go_ && abs(off) > 0.08; }
    const go = fight ? 0 : smooth(u.speed / 5), sf = sin(r.form), cf = cos(r.form), snap = r.men[0].x > 1e8 || abs(r.men[0].x - u.x) + abs(r.men[0].z - u.z) > 16; u.head = r.form; if (snap) r.form = u.aim;
    for (let i = 0; i < N; i++) {
      const j6 = (i === 0 || i === N - 1 ? r.ends : r.flip) ? N - 1 - i : i, b = M[i], m = r.men[i], K = SQUAD[j6], lag = j6 / (N - 1), tuber = i === 1 && tube > 0.01, weak = FELL[i] < bad && !tuber, age = t - m.fireT, gunner = gat && i === 0, nurse = i === 3 && care && !down;      // tuber: he gets up on a knee for his shot even when wounded
      if (!down) {
        const ox = K[0] * (1 + 0.12 * go) + go * 0.3 * sin(t * 0.7 + i * 2.1), oz = K[1] * (1 + 0.3 * go) - go * (lag + (weak ? 1.1 : 0)) - m.prone * 1.1; let tx = u.x + ox * cf + oz * sf, tz = u.z - ox * sf + oz * cf; if (nurse && !moving) { tx = CARE.x; tz = CARE.z; }
        if (snap) { m.x = tx; m.z = tz; m.vx = m.vz = 0; m.ry = u.aim; }
        const ex = tx - m.x, ez = tz - m.z, e = hypot(ex, ez), k = moving ? 3.4 - lag : 2.6, hold = !moving && e < (hypot(m.vx, m.vz) > 0.3 ? 0.06 : 0.4); let gx = hold ? 0 : u.vx * 0.9 + ex * k, gz = hold ? 0 : u.vz * 0.9 + ez * k; const g = hypot(gx, gz), cap = 9; if (g > cap) { gx *= cap / g; gz *= cap / g; }
        const o = up < 1.1 ? 0 : 1; m.vx = ease(m.vx, gx * o, dt, 9); m.vz = ease(m.vz, gz * o, dt, 9); m.x += m.vx * dt; m.z += m.vz * dt;
      } else if (snap) { m.x = u.x + K[0] * cf + K[1] * sf; m.z = u.z - K[0] * sf + K[1] * cf; m.ry = u.aim; }      // they fell where nobody was looking
      const v = down ? 0 : hypot(m.vx, m.vz), walk = smooth((v - 0.25) / 1.6), stride = 1.5 + 0.33 * v;
      const mine = nurse && !fight && walk < 0.3 ? Math.atan2(CARE.px - m.x, CARE.pz - m.z) : u.aim + (t - m.fireT < 0.8 ? m.off : 0), way = Math.atan2(m.vx, m.vz), rel = wrap(way - mine);      // mine: he may be on somebody of his own
      if (!fight || walk < 0.3) m.back = false; else if (abs(rel) > 1.75) m.back = true; else if (abs(rel) < 1.4) m.back = false; const hip = m.back ? wrap(rel + PI) : rel, face = walk > 0.3 ? (fight ? mine + clamp(hip * 0.65, -0.95, 0.95) : way) : mine; m.ph += (m.back ? -1 : 1) * v * dt / stride * TAU;      // the hips turn part of the way towards the step, the chest turns back
      if (!down) m.ry += wrap(face - m.ry) * min(1, dt * (walk > 0.3 ? 9 : 6 + i * 0.5));
      const engaged = busy && !weak, s = sin(m.ph), cc = cos(m.ph), amp = min(0.82, 0.26 + 0.09 * v) * walk; m.kn = ease(m.kn, (gat || nurse && !moving) && !down && walk < 0.2 ? 1 : SQUAD[i][2] && engaged && walk < 0.2 && !down ? 1 : 0, dt, 9); if (!down) m.prone = ease(m.prone, weak && walk < 0.2 && !moving ? 1 : 0, dt, 3.2); const kn = m.kn;
      // lying: thrown flat within 0.35 s, feet on the spot, each his own way round, gets up through a crouch
      let lie = 0, side = m.side; if (down) { const f = q - m.wait * 0.15; lie = f < 0 ? 0 : f < 0.26 ? (f / 0.26) ** 2 : 1 - 0.025 * Math.exp(-(f - 0.26) * 9) * abs(sin((f - 0.26) * 16)); if (m.prone > 0.5) { side = 1; lie = max(lie, smooth(m.prone)); } } else if (up < 2) { const f = up - 0.15 - m.wait * 1.1; lie = 1 - smooth(f / 0.6); side = 1; } const pr = m.prone > 0.01 && !lie ? smooth(m.prone) : 0; if (pr) { lie = pr; side = 1; }
      const dead = down ? lie : 0, away = down || up < 2 ? side * lie * HALF : 0, turn = m.ry + dead * m.turn, crouch = down ? sin(min(1, lie) * PI) * 0.5 : up < 2 || pr ? sin(min(1, lie) * PI) * 0.75 : 0, kk = max(kn, crouch);
      // the bone on the ground goes with the middle of the body and the shadow with it. The dead are pressed flat, or packs and drums would stand up like posts; before the squad comes back they sink into the street (r.gone)
      b.root.position.set(m.x - u.x + sin(turn) * away, dead && (max(groundY(m.x, m.z), groundY(m.x + sin(turn) * away, m.z + cos(turn) * away)) - u.y) * dead, m.z - u.z + cos(turn) * away); b.root.rotation.y = turn; b.root.scale.setScalar(1 - 0.2 * dead * r.gone); b.body.position.z = -away; b.body.scale.z = 1 - dead * (1 - FLAT[i] * (1 - 0.4 * r.gone));
      b.body.rotation.set(side * lie * 1.5, pr || down ? 0 : lie * 0.5, 0); b.body.position.y = -d.at.kneel * kk * (1 - lie) + 0.05 * abs(cc) * walk * (0.4 + v * 0.1) + (down ? side > 0 ? 0.05 : 0.11 : 0.2 + 0.14 * pr) * lie; const tall = b.body.position.y; b.body.position.y -= 0.4 * dead * r.gone;
      for (let j = 0; j < 2; j++) { const [th, sh] = b.legs[j], g = j ? -1 : 1, ths = j ? 0.15 : -1.45, shs = j ? 1.35 : 1.45, sth = j ? 0.2 : -0.22, w = 1 - max(walk, kk), a = max(0, kk - walk); bend(th, sth * w + ths * a - amp * s * g - 0.12 * walk + (lie - dead * 0.8) * (j ? 0.25 : -0.3) * (1 - kk)); bend(sh, 0.1 * w + shs * a + (0.25 + 1.25 * max(0, cc * g)) * amp * 1.1 + (lie - dead * 0.6) * 0.35); }
      m.load = ease(m.load, !down && !gunner && !tuber && (changing(u, i, N) || u.supply === 1 && !gat) ? 1 : 0, dt, 8); const reload = m.load * (1 - 0.6 * walk), hands = i === 3 ? r.stow * (1 - walk) : 0, rec = gunner && r.deploy > 0.98 ? 0.35 + 0.3 * sin(t * 90) : tuber ? 2.2 * kick(t - r.boomT, 0.3) : kick(age, 0.13), shooting = (age < 0.7 || gunner || tuber) && !down, twist = (shooting || fight && !weak) && walk > 0.2 ? clamp(wrap(mine - m.ry), -1.2, 1.2) : 0;
      const lean = down ? 0.13 * (1 - lie) : 0.13 * (1 - walk) + (m.back ? 0.05 : 0.14 + 0.02 * v + (run_ ? 0.22 : 0)) * walk + (0.34 + 0.05 * sin(t * 9 + i * 2)) * reload + hands * (0.42 + 0.05 * sin(t * 2.6)) + (weak ? 0.38 * (1 - pr) - 0.12 * pr : 0), yaw = 0.13 * s * walk + twist; b.torso.rotation.set(lean - 0.09 * rec, yaw, 0);
      // m.arm is how far the GUN points down, seen from the street, whatever the back does: the barrels are longer than an arm, a little too much and they are in the ground
      const back = b.body.rotation.x + lean * cos(yaw), raise = gunner ? LEVEL - (d.at.held ? 0 : 0.7 * sin(PI * r.deploy)) : tuber ? LEVEL - 0.6 * sin(PI * tube) : hands > 0.1 ? 0.75 + 0.16 * sin(t * 5.2) : shooting || engaged && (fight || walk < 0.3) ? LEVEL : i === 0 && d.at.held ? 0.2 : 0.42;      // the gatling hangs at the hip and is long: at rest it points down half as far as a rifle
      m.arm = ease(m.arm, down ? side > 0 ? back + 0.9 : 0.02 : reload > 0.1 ? 0.42 - 0.75 * reload : weak ? 0.45 * (1 - pr) - 0.1 * pr : raise, dt, 13);
      const mz = (i === 0 && r.deploy > 0.4 ? d.gatling : i === 1 && tube > 0.4 ? d.launcher : b).muzzle.position, R = hypot(mz.y, mz.z), hs = tall + d.at.size * (d.at.waist * cos(b.body.rotation.x) + d.at.neck * cos(back)), low_ = Math.atan2(mz.y, mz.z) - Math.asin(clamp(((down ? 0.14 : pr ? 0.4 : hands > 0.5 ? -0.7 : CLEAR) - hs) / R, -1, 1));
      b.arms.rotation.x = min(m.arm, low_) - back - 0.05 * rec; b.arms.rotation.y = 0.5 * reload + (i % 2 ? 0.4 : -0.4) * dead; b.arms.position.z = b.arms.userData.p0.z - 0.10 * rec;
    }
    // for the ability the gunner sets his gatling on its tripod (a retired model without at.held takes it off his back first)
    const g = d.gatling; if (g) { r.deploy = down ? max(0, r.deploy - dt * 4) : clamp(r.deploy + (gat ? dt : -dt) / UNITS.wick.ability.draw, 0, 1); g.deploy(r.deploy); if (gat && !down && r.deploy > 0.7) r.spin += dt; g.spin(r.spin); } d.launcher.deploy(tube); d.stow(r.stow);
    if (moving) { if (r.still > 1.5) r.sign = t; r.still = 0; } else r.still += dt; d.gesture?.(down ? 0 : smooth((t - r.sign) / 0.18) * (1 - smooth((t - r.sign - 0.7) / 0.3)));      // setting off: the leader waves them on
  }
  /** The rocket man (GDD C.26): from the tap `draw` seconds to get the launcher from his back to his shoulder, one rocket, `stow` seconds to put it back. If the rules send none (nobody in reach) he puts it away again. */
  function launcher(r, d, gat, down, dt, pair = false) {      // pair: two rockets one after the other, he keeps it up (skills-v1.md, Americas)
    if (gat && !r.was) r.upAt = t; r.was = gat; if (down) return smooth(r.tube = max(0, r.tube - dt * 4)); const up = t - r.upAt < TUBE.draw + (r.boomT > r.upAt ? 0 : 0.35) || t - r.boomT < 0.16 || pair; r.tube = clamp(r.tube + (up ? dt / (TUBE.draw - 0.08) : -dt / TUBE.stow), 0, 1); d.launcher.load(!pair && r.boomT > r.upAt - 1 && t - r.boomT < 5 ? 0 : 1); return smooth(r.tube);
  }
  const CARE = { x: 0, z: 0, px: 0, pz: 0 };
  /** The medic: whom he kneels beside, and the three short strokes that rise from that man and fade, warm and never still (ART-104), two or three lots at once. A squad of its own first, otherwise he turns to the neighbours he helps. Returns whether he is at it. */
  function tends(u, r, bad, dt, own) {
    const to = u.tend > 0 && r.downT < 0 ? all?.[u.tend - 1] : null; r.care = clamp(r.care + (to ? dt * 2.5 : -dt * 1.2), 0, 1); const at = r.care > 0.5, m = r.men[3], fighting = t - m.fireT < 1.1 || u.gat > 0 || t - u.shotT < 0.9; r.stow = clamp(r.stow + (at && !fighting && u.speed < 0.8 ? dt : -dt) / 0.4, 0, 1); if (!at) return false;
    const w = to ?? u, home = w === u, q = w.rig?.men[2]; if (!q || q.x > 1e8) return false; CARE.px = q.x; CARE.pz = q.z;
    if (home) { const K = SQUAD[3], s = sin(r.form), c = cos(r.form), dx = u.x + K[0] * c + K[1] * s - q.x, dz = u.z - K[0] * s + K[1] * c - q.z, l = max(0.3, hypot(dx, dz)); CARE.x = q.x + dx / l * 1.35; CARE.z = q.z + dz / l * 1.35; } else { const dx = w.x - u.x, dz = w.z - u.z, l = max(1, hypot(dx, dz)), k = min(4, max(0, l - 4)); CARE.x = u.x + dx / l * k; CARE.z = u.z + dz / l * k; }
    if (far || !to || !home && to.tend === to.slot + 1) return true;      // they have a medic of their own at it: one lot of signs is enough
    if ((r.plus -= dt) <= 0) { r.plus = own ? 0.9 : 1.6; const k = (own ? 1 : u.team === 'mate' ? 0.62 : 0.5) * (DAY ? 1 : 0.62); fx.ranked(own ? 3 : u.team === 'mate' ? 2 : 0, () => fx.put(HEAL, q.x + rnd(0.7), w.y + 1.7 + random() * 0.3, q.z + rnd(0.5), 0, 0.875, 0, 1.6, 0.45, 0.45, 0.871 * k, 0.680 * k, 0.381 * k)); } return true;
  }
  /** Lamps of other units are fainter than ours, and fainter still the more of them stand together, or thirty would bleach the street. One that stands alone is always a light. */
  function shareOf(u, own) { if (own) return 1; let n = 0; for (const o of all) if (o.shown && abs(o.x - u.x) < 26 && abs(o.z - u.z) < 26) n++; return 0.2 / max(1, n / 4); }
  /** What every unit lights up besides (squad-light.js), as far as the rules let it see: the ground right round it, and the headlights of the vehicles (on the jeep a searchlight), which follow the aim like the gun does. By day only in the dust of a fallen block. */
  function shine(u, r, dt, dark, own) {
    const share = shareOf(u, own), on = r.downT < 0 && (dark || !DAY && u.kind !== 'wick') ? 1 : 0; r.lit += (on - r.lit) * min(1, dt * 5); r.glow += ((r.downT < 0 ? dark ? 1 : 1.5 : 0) - r.glow) * min(1, dt * 5);
    if (!DAY && r.glow > 0.02) fx.disc(u.x, (u.kind === 'owl' ? u.floor ?? 0 : u.y) + 6, u.z, NEAR * DISC, GLOW * r.glow * (own ? 1 : min(1, share * 6)), 1, 0.86, 0.66);
    const H = u.kind === 'mule' ? LANCE : HEAD, far_ = sightOf(u.sys)[u.kind === 'mule' ? 'mule' : 'head'].reach; if (u.kind !== 'wick' && u.kind !== 'owl' && r.lit > 0.02) fx.cone(u.x, u.y + 2, u.z, far_ * CONE, H.half, u.aim, HEADK * (dark ? 1 : 0.6) * r.lit * share, 1, 0.9, 0.72);
  }
  /** The drone, its light, and the torches on the rifles (squad-light.js). All of it goes into the one map of moving light, so thirty squads cost no more to draw than one. */
  function drone(u, r, d, dt, dark, own) {
    const f = fly(u, r.fly, dt, t, u.gat > 0, r.downT >= 0), o = d.drone, m = u.model.position, z = u.model.scale.x; o.position.set((f.x - m.x) / z, (f.y - m.y) / z - 0.9 * r.gone, (f.z - m.z) / z); o.rotation.set(f.pitch, f.yaw, f.roll, 'YXZ');
    const p = pool(u, f, dt, dark, r.downT >= 0), k = p.k, g = groundY(p.x, p.z), w = p.w, share = shareOf(u, own);
    if (k > 0.02 && (own || dark)) { const l = max(1, hypot(p.x - f.x, p.z - f.z)), b = (1 - w) / l; fx.hold(p.x + (f.x - p.x) * b, g + LAMP.y + (LAMP.wide.y - LAMP.y) * w, p.z + (f.z - p.z) * b, LAMP.r + (LAMP.wide.r - LAMP.r) * w, (LAMP.k + (LAMP.wide.k - LAMP.k) * w) * k * share, LAMP.rgb[0], LAMP.rgb[1], LAMP.rgb[2], true); }
    // the light leaves the drone at a slant and lands ahead of the squad. While the drone circles only the pool stays: a ray that turns round the squad would tire the eye
    if (own && !DAY) { const ax = f.x + sin(f.yaw) * 0.45, az = f.z + cos(f.yaw) * 0.45, ay = f.y - 0.2; beams.set(4, ax, ay, az, p.x - ax, g + 0.1 - ay, p.z - az, 2.8, 0.07 * smooth((k * (1 - f.k) - 0.03) / 0.6)); }
    // torches: they follow the aim a little late, like hands do, and sink to the ground ahead at a sprint
    const on = r.downT < 0 && (!DAY || dark), TO = sightOf(u.sys).torch, ran = run_, to = u.aim, q = 1 - Math.exp(-dt * 11); if (f.tr === 0) { f.ta = to; f.tr = TO.reach; } f.ta = wrap(f.ta + wrap(to - f.ta) * q); f.tr += ((ran ? TO.run : TO.reach) - f.tr) * min(1, dt * 4); f.tk += ((on ? 1 : 0) - f.tk) * min(1, dt * 5);
    if (f.tk > 0.02) fx.cone(u.x, u.y + 2.6, u.z, f.tr * CONE, TORCH.half, f.ta, BEAM * (dark ? 1 : 0.7) * f.tk * share, 1, 0.93, 0.8);
    if (own && !DAY) for (let i = 0; i < d.soldiers.length; i++) { const n = r.men[i], [x, y, q] = !i && d.at.torchHeld || d.at.torch, e = d.soldiers[i].arms.matrixWorld.elements, k = 0.07 * f.tk * smooth(1 - n.load * 3) * smooth(1 - n.prone * 2) * (u.shown ? 1 : 0); /* the matrix is last frame's: nobody sees that */ beams.set(i, e[12] + e[0] * x + e[4] * y + e[8] * q, e[13] + e[1] * x + e[5] * y + e[9] * q, e[14] + e[2] * x + e[6] * y + e[10] * q, e[8] / z * 15, e[9] / z * 15 - 1.4, e[10] / z * 15, 2.3, k); }      // a man who changes his magazine points his gun at the sky: his beam goes out meanwhile
  }
  /** Where the drone is, for its shots. */
  const droneAt = (u, out) => { const f = u.rig.fly; return u.shown && f.on ? out.set(f.x, f.y - 0.3, f.z) : out.set(u.x, u.y + 9, u.z); };
  /** The muzzle of the launcher, and the open end at the back where the hot gas comes out. */
  const tuber = (u, out) => tip(u, 1, u.kind === 'wick' ? u.model.userData.launcher.muzzle : null, 1.6, out), breech = (u, out) => tip(u, 1, u.kind === 'wick' ? u.model.userData.launcher.breech : null, -1.4, out);
  /** Man i fires: false if he cannot (changing his magazine, or badly hurt); leaves the muzzle in out. */
  function rifle(u, i, delay, hp, out, to = u.aim) {
    const r = u.rig, S = u.model.userData.soldiers, N = S.length; if (i >= N || FELL[i] < hurtMen(hp, N) && ++r.men[i].nth % 3 || i === 0 && (u.gat > 0 || r.deploy > 0.4) || i === 1 && (r.tube > 0.3 || t - r.upAt < TUBE.draw) || changing(u, i, N)) return false; r.men[i].fireT = t + delay; const m = r.men[i], up = m.arm - LEVEL; if (up > 0.08 && m.prone < 0.3) { S[i].arms.rotation.x -= up; m.arm = LEVEL; }      // the first round does not leave a gun that still hangs down
    r.men[i].off = wrap(to - u.aim); tip(u, i, S[i].muzzle, 1.45, out); return true;
  }
  /** Where the muzzle of man i really is; for a squad nobody sees, about where it would be. */
  function tip(u, i, o, reach, out) { const m = u.rig.men[i]; if (o && u.shown && m.x < 1e8) { o.updateWorldMatrix(true, false); const e = o.matrixWorld.elements; return out.set(e[12], e[13], e[14]); } const x = m.x > 1e8 ? u.x : m.x, z = m.x > 1e8 ? u.z : m.z; return out.set(x + sin(u.aim) * reach, u.y + 1.5 - 0.5 * m.kn, z + cos(u.aim) * reach); }
  /** Muzzle of the gatling, and where its cases leave. */
  const gunner = (u, out) => tip(u, 0, u.kind === 'wick' ? u.model.userData.gatling?.muzzle : null, 1.9, out), ejector = (u, out) => tip(u, 0, u.kind === 'wick' ? u.model.userData.gatling?.eject : null, 0.3, out);

  /** Running: more dirt behind the vehicles, puffs under the boots, a longer streak of spray under the gunship. */
  function sprint(u, r, dt) {
    if (!run_ || far) return; const v = u.speed, S = u.vx / v, C = u.vz / v, base = u.kind === 'owl' ? u.floor ?? 0 : u.y, wide = u.kind === 'wick' ? 1.1 : u.kind === 'owl' ? 2.6 : 1.8, rate = (u.kind === 'wick' ? 9 : 13) * (low ? 0.5 : 1);
    if (often(rate, dt)) { const q = rnd(2) * wide, b = u.kind === 'wick' ? 1.4 : 3.4; ufx.put(PUFF, u.x - S * b + C * q, base + 0.35, u.z - C * b - S * q, -S * 1.5 + rnd(1), 0.9 + random() * 0.6, -C * 1.5 + rnd(1), (DAY ? 1.5 : 0.8) + random() * 0.4, 0.4, u.kind === 'wick' ? 1.1 : 2.3, AR, AG, AB, DAY ? 0.4 : 0.34); }
    if (!DAY && !low && u.kind !== 'owl' && often(rate, dt)) ufx.put(DROP, u.x - S * 1.5 + rnd(2) * wide, base + 0.2, u.z - C * 1.5 + rnd(2) * wide, -S * 2 + rnd(3), 2.6 + random() * 2, -C * 2 + rnd(3), 0.45, 0.04, 0, AR, AG, AB, 0.9, -14);
  }
  /** No rounds left for the main gun: a red blinking sign over the unit, for everybody to see. */
  function emptyMark(u, r, p) {
    const dry = u.kind === 'rain' ? p.ammo < 1 && p.spare < 1 : p.ammo < 1 && !(p.gat > 0); if (!dry || far || t - r.empty < 0.8) return; r.empty = t; const y = u.y + { anvil: 5.6, rain: 5.8, wick: 4.2, owl: 4, mule: 4.6, herd: 5 }[u.kind];
    fx.ranked(3, () => fx.put(EMPTY, u.x + u.vx * 0.2, y, u.z + u.vz * 0.2, u.vx * 0.8, 0, u.vz * 0.8, 0.52, 1.05, 1.05, 1.5, 0.2, 0.12));
  }

  /* ---------- gunship ---------- */
  /** The searchlight looks where the gunship aims, ahead and down, never straight below. It follows slowly, and ends on the first roof in its way. */
  const flatTop = (x, z) => { const h = roofAt(x, z); return h > 30 ? h - 6 : h; };      // roofAt adds the lift housing of the tallest houses
  function search(u, r, d, p, dt, base) {
    const own = u.team === 'me', h = u.y - base, s = sin(u.head), c = cos(u.head), reach = (r.far = ease(r.far ?? 30, clamp(p.aimR || 30, SEARCH.near, sightOf(u.sys).search.max), dt, 2.2)) * clamp(h / 24, 0.12, 1); let k = 1;
    for (let i = 4; i < 16; i++) { const q = i / 16; if (u.y * (1 - q) < flatTop(u.x + s * reach * q, u.z + c * reach * q)) { k = q; break; } }
    k = r.end = ease(r.end ?? 1, k, dt, 9); const f = reach * k, x = u.x + s * f, z = u.z + c * f, y = k > 0.97 ? groundY(x, z) : max(u.y * (1 - k), flatTop(x, z)), w = own ? 7.5 : 5.5; d.setLight(f, u.y - y, w); if (far) return;
    for (const o of [-0.42, 0, 0.42]) fx.guides.show(POOL, x + s * o * w, z + c * o * w, w, 0, [1, 0.92, 0.76], { k: own ? 0.2 : 0.14, y: y + 0.12 });
    fx.hold(x, y + 8, z, SEARCH.r * 1.25, 850 * (own ? 1 : max(0.3, 1.6 * shareOf(u, own))), 1, 0.92, 0.76);
  }
  function owl(u, r, d, P, dt, hp, p) {
    const S = r.S, m = u.model, base = u.floor ?? 0, q = t - r.downT;
    if (r.downT >= 0) {                                          // one rotor goes, it turns round the dead side and drops
      const y = max(base + 1.25, r.y0 - 11 * q * q), T = Math.sqrt(max(0, r.y0 - base - 1.25) / 11), k = clamp(q / max(T, 0.05), 0, 1), w = smooth(k); if (k === 1 && !r.crashed) { r.crashed = true; if (q < T + 1) crash(u, base); }
      r.power = ease(r.power, 0, dt, 2.2); r.spin += dt * 24 * r.power; P.rotorL.rotation.y = r.spin; P.rotorR.rotation.y = -r.spin * 0.3; m.rotation.y = u.head + 3.4 * k * k; m.position.set(u.x, (k < 1 ? y : base + 1.25) + spring(S, HEAVE, 0, 14, 0.4, dt) + 0.3 * w, u.z);
      d.lean(0.25 * w * (1 - 0.5 * w), 0.21 * w); P.ductL.rotation.x = 0.1 * w; P.ductR.rotation.x = -0.32 * w; P.gun.rotation.x = 0; d.setAltitude(max(0.2, m.position.y - base)); if (k < 1 && q > 0.4 && !far && often(34, dt)) smoke(u.x, y + 0.5, u.z, true, 1, true); return;
    }
    r.power = ease(r.power, 1, dt, 2.5); const old = u.head; u.head += wrap(u.aim - u.head) * min(1, dt * 7); r.yaw = ease(r.yaw, clamp(wrap(u.head - old) * (dt > 0 ? 1 / dt : 0), -3, 3), dt, 7);
    const s = sin(u.head), c = cos(u.head), f = u.vx * s + u.vz * c, l = u.vx * c - u.vz * s, sick = hp < 0.3 ? 0.045 : 0; m.position.set(u.x, u.y + sin(t * 1.7 + u.slot) * 0.25, u.z); m.rotation.y = u.head;
    spring(S, PITCH, clamp(f * 0.021, -0.32, 0.36), 6, 0.6, dt); spring(S, ROLL, clamp(-l * 0.026 - r.yaw * f * 0.011, -0.5, 0.5), 6, 0.55, dt); d.lean(S[PITCH] + sick * sin(t * 2.3), S[ROLL] + sick * 1.5 * sin(t * 1.7 + 1));
    P.ductL.rotation.x = clamp(f * 0.013 + r.yaw * 0.07, -0.28, 0.32); P.ductR.rotation.x = clamp(f * 0.013 - r.yaw * 0.07, -0.28, 0.32); r.spin += dt * 24 * (0.35 + 0.65 * r.power); P.rotorL.rotation.y = r.spin; P.rotorR.rotation.y = -r.spin;
    const a = t - u.shotT, rec = a < 0.3 ? 1 - (a % 0.09) / 0.09 : 0; P.gun.position.z = P.gun.userData.p0.z - 0.16 * rec * rec; P.gun.rotation.x = -0.02 * rec; d.setAltitude(max(1.2, u.y - base)); if (!DAY) search(u, r, d, p, dt, base);
    if (low || far || u.flat === false) return; const h = clamp(1.25 - (u.y - base) / 20, 0, 1); if (h <= 0) return; r.wash += dt * (1 + hypot(u.vx, u.vz) * 0.05); // the air it stands on, seen on the street under it
    if (r.wash > 0.42) { r.wash = rnd(0.06); ufx.put(RING, u.x, base + 0.16, u.z, u.vx * 0.3, 0, u.vz * 0.3, 0.95, 2.4, 7.2, AR, AG, AB, (DAY ? 0.3 : 0.17) * h / (1 + hypot(u.vx, u.vz) * 0.07)); }
    if (!DAY && often(9 * h, dt)) { const b = random() * TAU, R = 3 + random() * 1.4; ufx.put(PUFF, u.x + cos(b) * R, base + 0.25, u.z + sin(b) * R, cos(b) * 7 + u.vx * 0.2, 0.35, sin(b) * 7 + u.vz * 0.2, 0.7, 0.45, 1.5, AR, AG, AB, 0.28 * h); }
  }

  return {
    shove, recoil, rocketOff, rifle, gunner, ejector, notice, droneAt, tuber, breech,
    begin(now, quality, whole, units) { t = now; low = quality === 'low'; far = whole; fires = 0; all = units; ufx.begin(now); },
    end() { ufx.end(); beams.end(); },
    /** dark: the street lamps where it stands are out. own: the player's. */
    pose(u, p, dt, armed, dark = false, own = false) {
      const m = u.model, d = m.userData, P = d.parts, r = u.rig, hp = p.hp / p.maxHp, down = r.downT >= 0; dt_ = dt; run_ = !!p.run && u.speed > 1.5; u.reload = p.reload; u.gat = p.gat; u.changing = p.changing; u.supply = p.supply; u.tend = p.tend;
      if (down) { const e = p.respawnT - r.left; r.left += (abs(e) > 1 ? e : e * min(1, dt * 4)) - dt; const n = u.kind === 'wick' ? 0.5 : 0.6; r.gone = clamp((n - 0.08 - r.left) / n, 0, 1); }      // the clock of the rules comes in steps of a tenth; the last half second must run smoothly, and they are back one or two steps after it says 0
      if (u.kind === 'owl') owl(u, r, d, P, dt, hp, p); else if (u.kind === 'wick') wick(u, r, d, dt, hp, own); else { m.position.set(u.x, u.y, u.z); m.rotation.y = u.ry; u.kind === 'rain' ? rain(u, r, d, P, dt, armed, p) : u.kind === 'mule' ? mule(u, r, d, P, dt, p, own) : anvil(u, r, d, P, dt); if (!down && (u.kind === 'anvil' || u.kind === 'rain')) digIn(u, r, d, P, p, dt); }
      if (!down) { sprint(u, r, dt); emptyMark(u, r, p); } wear(u, r, hp, dt); if (r.gone && u.kind !== 'wick') settle(u, r); shine(u, r, dt, dark, own); if (u.kind === 'wick') drone(u, r, d, dt, dark, own); if (!down) hurt(u, hp, u.kind === 'owl' || u.kind === 'wick' ? u.head : u.ry, dt); else if (u.kind !== 'wick' && (u.kind !== 'owl' || r.crashed)) burn(u, r, t - r.downT, u.kind === 'owl' ? u.floor ?? 0 : u.y, dt);
    },
    clear() { ufx.clear(); },
  };
}
