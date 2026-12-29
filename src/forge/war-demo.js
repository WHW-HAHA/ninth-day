// The city's stock as the portal shows it: DEMO numbers, computed from the clock (src/portal/war.js). The only link from the works to the portal's code; when the real war server exists, replace this one function.
import { state } from '../portal/war.js'; import { LINES } from './rules.js';
/** 0..100 for every city. Heavy equipment has a number per kind; ammunition, lamps, barricades and medicine share one, the city's supply. */
export const stock = (now, item) => Object.fromEntries(state(now).cities.map(c => [c.id, LINES.crates.includes(item) ? c.supply : c.stock[item]]));
/** Which heavy equipment a city has least of. */
export const scarce = (now, city) => { const c = state(now).cities.find(q => q.id === city).stock; return LINES.assembly.reduce((a, b) => (c[b] < c[a] ? b : a)); };
