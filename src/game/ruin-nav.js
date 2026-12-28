// Rubble for the finder of ways of the player's own unit (nav.js): what a metre of it costs his kind of unit, and which of the kept maps are out of date.
import { UNITS } from '../shared/constants.js';
import { pace } from '../ruin/rules.js';
import { RULES } from '../sim/ruin.js';

const kindOf = r => (UNITS.anvil.r === r ? 'anvil' : UNITS.rain.r === r ? 'rain' : 'wick');
/** Cost of a node with `base` (0 blocked, 1 open, 4 only just wide enough) for a unit of radius r. A heap a vehicle cannot climb is a wall to it. */
export function weigh(L, r, x, z, base) { if (!base || !L.ground?.heaps.length) return base; const d = L.rubble(x, z) * 10; if (d < 1) return base; const k = kindOf(r); return d > (RULES.steep[k] ?? 255) ? 0 : Math.min(250, Math.round(base * pace(k, d))); }
/** Is it better to look for a way than to walk straight through here. */
export const rough = (L, x, z) => !!L.ground?.heaps.length && L.rubble(x, z) > 0.7;
