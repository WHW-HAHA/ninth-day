// The rack of a supply point as numbers only, no three.js, so that tools/depot-check.mjs can run it without a browser (C-187; spec docs/design/ninth-day/specs/city/depot-v2.md).
// Nothing here is solid and no rule is touched: the rack gets out of the way of the units as they are DRAWN, not the other way round.
import { UNITS } from '../shared/constants.js';

const { abs, min, max, sin, cos, hypot } = Math;
/** Metres. HATCH: half the opening, east and south. BASE: half the collar at its foot. TOP: the lid when the rack is up. BACK: from the middle of the hatch to the north edge of the lid. */
export const HATCH = [1.95, 1.4], BASE = [2.6, 2], TOP = 5.88, BACK = 1.36;
/** Seconds. ahead: how far it looks along a unit's way (GD-211). up, gone, away: to rise, to sink without power, to sink before somebody. hold: it stays down that long after the way was last seen blocked, so a squad walking by cannot make it jerk. */
export const RACK = { ahead: 0.9, up: 5, gone: 3, away: 0.7, hold: 0.6 };

/** Does the stretch from x, z on by dx, dz come within the box of half size w, d round the origin. */
function meets(x, z, dx, dz, w, d) {
  let a = 0, b = 1; for (const [p, v, h] of [[x, dx, w], [z, dz, d]]) { if (abs(v) < 1e-6) { if (abs(p) >= h) return false; continue; } const s = (-h - p) / v, t = (h - p) / v; a = max(a, min(s, t)); b = min(b, max(s, t)); } return a < b;
}
/** Is a ground unit on the hatch at hx, hz, or will it be within RACK.ahead seconds. x, z, ry, vx, vz: as drawn. The rules move ten times a second and most pictures show no step at all, so a speed taken from them picture by picture is nothing or far too much (ART-480).
 *  A vehicle is as long as in the rules (UNITS.hull): its nose reaches the hatch well before its middle. */
export function blocks(kind, x, z, ry, vx, vz, hx, hz) {
  x -= hx; z -= hz; if (abs(x) + abs(z) > 45) return false;
  const U = UNITS[kind], w = HATCH[0] + U.r, d = HATCH[1] + U.r, nose = U.hull?.[0] ?? 0, tail = U.hull?.at(-1) ?? 0, s = sin(ry), c = cos(ry);
  const v = hypot(vx, vz), top = U.speed * (U.run ?? 1), k = v > top ? top / v : 1, ax = vx * k * RACK.ahead, az = vz * k * RACK.ahead;       // a unit put right by the server jumps: no jump is faster than it can run
  return meets(x + s * tail, z + c * tail, s * (nose - tail), c * (nose - tail), w, d) || v > 0.3 && (meets(x + s * nose, z + c * nose, ax, az, w, d) || meets(x + s * tail, z + c * tail, ax, az, w, d));
}
/** One picture. s: { u: 0 down .. 1 up, hold }. on: it has power. */
export function rackStep(s, dt, on, blocked) {
  s.hold = blocked ? RACK.hold : max(0, s.hold - dt); const clear = s.hold <= 0;
  s.u = on && clear ? min(1, s.u + dt / RACK.up) : max(0, s.u - dt / (clear ? RACK.gone : RACK.away)); return s.u;
}
