// The map as pure data, shared by the simulation, the renderer and the server. One file per city in city/; the rules of the ground, the same for all, in city/bake.js. No three.js, no DOM.
//
// Rules, server, tools: ask for a map by id and keep it. layoutOf('tokyo') is tokyo.1, or createSim({ city: 'tokyo.1' }).debug.L. Matches in different cities live side by side.
// Page: one city per page load. `layout` and every name below are live bindings to the city chosen with useCity(), Block 8 until then. Many modules work things out from the map as they load, so useCity() has to
// run before they do: put it in a module of its own and import that one first.
import { bakeLayout, FLOOR_H, TOWER, SPAWN_DEPTH } from './city/bake.js';
import { plan as block8 } from './city/block8.js';
import { plan as shanghai } from './city/shanghai.js';
import { plan as tokyo } from './city/tokyo.js';

/** Every city and its maps, the first of them first. A map's number is `shanghai.1`; the name of the city alone means its first map. The houses, landmarks and colours belong to the city (L.city), where they stand belongs to the map (L.id). */
export const CITIES = { block8: { 'block8': block8 }, shanghai: { 'shanghai.1': shanghai }, tokyo: { 'tokyo.1': tokyo } };
const cityOf = id => String(id ?? '').split('.')[0], baked = {};
export const MAP_IDS = Object.values(CITIES).flatMap(Object.keys);
/** The full number of a map, or null when there is none like that. */
export const mapId = id => { const maps = Object.hasOwn(CITIES, cityOf(id)) ? CITIES[cityOf(id)] : null; return !maps ? null : id === cityOf(id) ? Object.keys(maps)[0] : Object.hasOwn(maps, id) ? id : null; };
export const isCity = id => mapId(id) !== null;
/** A map, made on first use and then always the same object. Without an id: the chosen one. */
export function layoutOf(id = layout.id) { const k = mapId(id); if (!k) throw new Error('no such map: ' + id); return baked[k] ??= bakeLayout({ ...CITIES[cityOf(k)][k](), id: k, city: cityOf(k) }); }

export { FLOOR_H, TOWER, SPAWN_DEPTH };       // the same in every city
export let layout = null, EDGE, LINE, GRID, cellOf, cellX, cellZ, RV, RH, CANAL, BRIDGES, GATES, MID, BLOCKED, BX, BZ, HOSPITAL, PARK, CORE_ZONE, zones, buildings, lots, helipad, park, depots, props, fences, grid, gateCells, walkable, unitFree, zoneAt, approachAt;
/** Chooses the city the names above stand for, and what createSim, rooms and sessions take when they are not told. Anything unknown means Block 8. Returns its layout. */
export function useCity(id) {
  layout = layoutOf(isCity(id) ? id : 'block8');
  GRID = layout.grid; ({ EDGE, LINE, cellOf, cellX, cellZ, RV, RH, CANAL, BRIDGES, GATES, MID, BLOCKED, BX, BZ, HOSPITAL, PARK, CORE_ZONE, zones, buildings, lots, helipad, park, depots, props, fences, grid, gateCells, walkable, unitFree, zoneAt, approachAt } = layout); return layout;
}
useCity('block8');
export { layout as default };
