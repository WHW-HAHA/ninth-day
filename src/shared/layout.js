// The map as pure data, shared by the simulation, the renderer and the server. One file per city in city/; the rules of the ground, the same for all, in city/bake.js. No three.js, no DOM.
//
// Rules, server, tools: ask for a map by id and keep it. layoutOf('tokyo'), or createSim({ city: 'tokyo' }).debug.L. Matches in different cities live side by side.
// Page: one city per page load. `layout` and every name below are live bindings to the city chosen with useCity(), Block 8 until then. Many modules work things out from the map as they load, so useCity() has to
// run before they do: put it in a module of its own and import that one first.
import { bakeLayout, EDGE, LINE, FLOOR_H, TOWER, GRID, SPAWN_DEPTH, cellOf, cellX, cellZ } from './city/bake.js';
import { plan as block8 } from './city/block8.js';
import { plan as shanghai } from './city/shanghai.js';
import { plan as tokyo } from './city/tokyo.js';

const PLANS = { block8, shanghai, tokyo }, baked = {};
export const CITY_IDS = Object.keys(PLANS);
export const isCity = id => Object.hasOwn(PLANS, id ?? '');
/** The map of a city, made on first use and then always the same object. Without an id: the chosen one. */
export function layoutOf(id = layout.id) { if (!isCity(id)) throw new Error('no such city: ' + id); return baked[id] ??= bakeLayout(PLANS[id]()); }

export { EDGE, LINE, FLOOR_H, TOWER, GRID, SPAWN_DEPTH, cellOf, cellX, cellZ };       // the same in every city
export let layout = null, RV, RH, CANAL, BRIDGES, GATES, MID, BLOCKED, BX, BZ, HOSPITAL, PARK, CORE_ZONE, zones, buildings, lots, helipad, park, depots, props, fences, grid, gateCells, walkable, unitFree, zoneAt, approachAt;
/** Chooses the city the names above stand for, and what createSim, rooms and sessions take when they are not told. Anything unknown means Block 8. Returns its layout. */
export function useCity(id) {
  layout = layoutOf(isCity(id) ? id : 'block8');
  ({ RV, RH, CANAL, BRIDGES, GATES, MID, BLOCKED, BX, BZ, HOSPITAL, PARK, CORE_ZONE, zones, buildings, lots, helipad, park, depots, props, fences, grid, gateCells, walkable, unitFree, zoneAt, approachAt } = layout); return layout;
}
useCity('block8');
export { layout as default };
