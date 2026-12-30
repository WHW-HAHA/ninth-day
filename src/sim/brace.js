// Bracing (skill-design-v1.md 4, C-318): the heavy guns of Asia and the Americas stop and let their spades or legs down before the ability goes off. How long that takes stands in shared/skill-data.js.
// Two fields of a unit say all of it, and they are what goes over the wire: `stance`, and `stanceT`, the seconds the change still takes.
import { BRACE } from '../shared/skill-data.js';

/** act: no bracing at all, but an ability that lasts is under way (a squad's first aid, Europe's rapid fire); stanceT is what is left of it. */
export const STANCE = { free: 0, down: 1, set: 2, up: 3, act: 4 };
/** Seconds this vehicle takes to brace, 0 for one that fires on the move. */
export const braceTime = p => BRACE[p.kind]?.[p.arsenal] ?? 0;
/** Do the legs touch the ground: it cannot drive and nobody pushes it. moveUnit() asks this too, so the page's own guess stands still as well. */
export const rooted = p => p.stance > 0 && p.stance < STANCE.act;
export const steady = p => (p.stance === STANCE.set ? BRACE.steady : 1);
/** For the page: how far the legs are down, 0 to 1. */
export function braced(p) { const time = braceTime(p); return p.stance === STANCE.set ? 1 : p.stance === STANCE.down ? Math.max(0, 1 - p.stanceT / (time || 1)) : p.stance === STANCE.up ? Math.min(1, p.stanceT / BRACE.up) : 0; }

/** Down it goes, from wherever the legs are just now. */
export function lower(p) { p.stanceT = braceTime(p) * (1 - braced(p)); p.stance = STANCE.down; }
export function raise(p) { if (p.stance !== STANCE.down && p.stance !== STANCE.set) return; p.stanceT = BRACE.up * braced(p); p.stance = p.stanceT > 1e-6 ? STANCE.up : STANCE.free; if (!p.stance) p.stanceT = 0; }
/** At once, without packing up: fallen, got out, another vehicle, another federation. */
export function unbrace(p) { if (!p.stance) return; p.stance = STANCE.free; p.stanceT = 0; }
/** One step of dt seconds. True in the step in which it comes to stand. */
export function stepBrace(p, dt) {
  if (p.stance !== STANCE.down && p.stance !== STANCE.up) return false; p.stanceT -= dt; if (p.stanceT > 1e-6) return false;
  p.stanceT = 0; if (p.stance === STANCE.up) { p.stance = STANCE.free; return false; } p.stance = STANCE.set; return true;
}

/** Both fields in one whole number for the wire: it only changes when the stance does, because what is sent is the tick it ends at. */
export const packStance = (p, tick, dt) => (p.stance ? (p.stanceT > 1e-6 ? tick + Math.round(p.stanceT / dt) : 0) * 8 + p.stance : 0);
export function unpackStance(p, v, tick, dt) { p.stance = v & 7; p.stanceT = v ? Math.max(0, (Math.floor(v / 8) - tick) * dt) : 0; }
