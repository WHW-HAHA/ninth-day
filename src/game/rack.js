// The rack of a supply point as numbers only, no three.js, so that tools/depot-check.mjs can run it without a browser (spec docs/design/ninth-day/specs/city/depot-v3.md, C-312; C-187).
// When a rack on the ground is up is a RULE (stepRacks in src/sim/supply.js, the same for everybody online): shut, up within SUPPLY.rack.rise once one of ours is in the circle, and nothing is handed out before. Here it only gets its weight.
// The one thing the picture decides: nobody is lifted or run through. The rack gets out of the way of the units as they are DRAWN, and comes up as soon as they are off; what is handed out does not wait for that.
import { SUPPLY, DT } from '../shared/constants.js';
export { HATCH, blocks } from '../sim/supply.js';

const { min, max, sin, exp } = Math;
/** Metres. BASE: half the collar at its foot. TOP: the lid when the rack is up. BACK: from the middle of the hatch to the north edge of the lid. */
export const BASE = [2.6, 2], TOP = 5.88, BACK = 1.36;
/** Seconds. up, gone: a landing pad's rack, which stands as long as there is power, to rise and to sink. away: any rack, to sink before somebody. hold: it stays down that long after the way was last seen blocked, so a squad walking by cannot make it jerk. */
export const RACK = { up: 5, gone: 3, away: 0.7, hold: 0.6 };
/** The way up. latch: share of the time in which the bolts let go and the lid stands off by `pop` of the way; ring: how far it swings past the top when it stops, of the whole way; damp, beat: how fast that dies down, and how fast it swings, a second. */
export const FEEL = { latch: 0.2, pop: 0.022, ring: 0.045, damp: 10, beat: 40, hurry: 2 };

/** A landing pad, one picture. s: { u: 0 down .. 1 up, hold }. on: it has power. */
export function rackStep(s, dt, on, blocked) {
  s.hold = blocked ? RACK.hold : max(0, s.hold - dt); const clear = s.hold <= 0;
  s.u = on && clear ? min(1, s.u + dt / RACK.up) : max(0, s.u - dt / (clear ? RACK.gone : RACK.away)); return s.h = s.u;
}
/** Height at the share u of the time: a jolt, a stop, then all of it at once and hard against the stop; down it goes softly. */
const rise = u => { const { latch, pop } = FEEL, s = max(0, (u - latch) / (1 - latch)); return pop * min(1, u / latch * 3) + (1 - pop) * (1 - (1 - s ** 1.5) ** 1.5); }, sink = u => u * u * (3 - 2 * u);
export const fresh = air => (air ? { u: 1, h: 1, hold: 0 } : { u: 0, h: 0, hold: 0, been: false, up: false, off: 0, top: 9 });
/**
 * A depot on the ground, one picture. s: as fresh() makes it; s.h is the height to draw, 0 shut, 1 up. o, tick: depots[i] and tick of the state.
 * far: nobody can see it: it is simply where the rules have it.
 */
export function rackMove(s, dt, o, tick, blocked, far = false) {
  if (!o.open) s.been = false; else if (s.u === 1) s.been = true; s.hold = blocked ? (s.been ? RACK.hold : 0) : max(0, s.hold - dt);      // been: it has been right up for these people. The first time it does not wait any longer than the way is blocked
  const shy = blocked || s.hold > 0, K = SUPPLY.rack, up = o.open && !shy && (o.at - tick) * DT <= K.rise + 1e-6;       // later than that: the rules wait for somebody on the lid
  if (far) { s.u = s.h = shy ? 0 : o.up; s.up = o.open; s.off = 0; s.top = 9; return s.h; }
  if (up !== s.up) { s.up = up; s.off = s.h - (up ? rise : sink)(s.u); }                                     // it turns round on its way: no jump from one curve to the other
  const was = s.u; s.u = up ? min(1, s.u + dt / K.rise * (o.up - s.u > 0.3 ? FEEL.hurry : 1)) : max(0, s.u - dt / (shy ? RACK.away : K.sink)); s.off *= exp(-dt * 14); s.top = up && s.u === 1 ? (was < 1 ? 0 : s.top + dt) : 9;
  if (s.u === 0) s.off = 0; return s.h = max(0, (up ? rise : sink)(s.u) + s.off + (s.top < 1 ? FEEL.ring * exp(-FEEL.damp * s.top) * sin(FEEL.beat * s.top) : 0));
}
