// From the plan of a city (block8.js; free.js for the ones with crooked streets) to the layout everybody works with. The rules of the ground are here and the same for every map: where one can stand, what stops a shot, who belongs to which block.
// Axes: x east, z south (north is -z). All lengths in metres. No three.js, no DOM.
export const EDGE = 204;                                              // outer face of the outermost blocks
export const LINE = 184;                                              // barricade line; nothing on our side reaches past it
export const FLOOR_H = 3.2;
export const TOWER = { x: 2, z: 0, r: 13 };
export const GRID = { n: 160, cell: 4, x0: -320, z0: -320 };
export const SPAWN_DEPTH = [84, 136];
const N = GRID.n, idx = (i, j) => j * N + i;
export const cellOf = (x, z) => { const i = Math.floor((x + 320) / 4), j = Math.floor((z + 320) / 4); return i < 0 || j < 0 || i >= N || j >= N ? -1 : idx(i, j); };
export const cellX = c => (c % N) * 4 - 318, cellZ = c => Math.floor(c / N) * 4 - 318;

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** The ground between roads: [[from, to], ...]. */
export const spans = (roads, lo, hi) => { const o = []; let a = lo; for (const [c, w] of roads) { o.push([a, c - w]); a = c + w; } o.push([a, hi]); return o; };
/** Between which roads v lies: 0 before the first. */
export const band = (v, roads) => { let k = 0; while (k < roads.length && v >= roads[k][0]) k++; return k; };
/** A barricade. d points outwards, towards the horde; half = half width of the road. List them clockwise from the north-west. */
export const gate = (x, z, dx, dz, half, side) => ({ x, z, d: [dx, dz], half, side });
export const numbered = list => list.map((g, i) => ({ id: i + 1, ...g }));

export const LANE = 4;                                                // pavement beside an approach road that the horde also fills

/**
 * plan: { id, name, GATES, MID, zones, zoneAt, CORE_ZONE, buildings, depots, props, bounds, ... } and what the renderer wants to know besides. ground, the shape of it:
 *   solids            everything that stops people, bullets and light: houses, a railway. Each with its bounding box x0, x1, z0, z1 and height h; one that stands askew also has x, z, w, d, f (city/free.js)
 *   inSolid(x, z, r)  is a round unit there inside one of them, r at most 4 m
 *   ours(x, z, r)     our side of the line, solids left out of account; r shrinks it for a round unit
 *   prune             close off ground that nobody can get to
 */
export function bakeLayout({ ground, ...plan }) {
  const { GATES, zoneAt } = plan, { solids, inSolid, ours, prune } = ground;
  /** Index of the gate whose approach road (barricade row included) holds this point, or -1. */
  function approachAt(x, z) {
    for (let i = 0; i < GATES.length; i++) { const g = GATES[i], f = (x - g.x) * g.d[0] + (z - g.z) * g.d[1], s = Math.abs((x - g.x) * g.d[1] - (z - g.z) * g.d[0]); if (f > 0 && s <= g.half + LANE) return i; }
    return -1;
  }
  /** Can the horde stand here: streets, pavements, plaza, park, lots, bridges and the approach roads outside the gates. */
  function walkable(x, z) {
    if (approachAt(x, z) < 0 && !ours(x, z, 0)) return false;
    return Math.hypot(x - TOWER.x, z - TOWER.z) >= TOWER.r && !inSolid(x, z, 0);
  }

  const grid = { ...GRID, walk: new Uint8Array(N * N), zone: new Uint8Array(N * N).fill(255), solid: new Uint8Array(N * N), outside: new Uint8Array(N * N), gate: new Uint8Array(N * N).fill(255), nav: new Uint8Array(N * N) };
  // walk: horde can stand. zone: zone id or 255. solid: building, railway or tower (blocks direct fire). outside: beyond the barricade line.
  // gate: this cell is part of barricade g. nav: a vehicle fits here (used by bots).
  let closed = null;                                                    // 2: cells nobody can get to, yards between houses; 1: people can, but a vehicle would not get out again
  /** Can a ground unit of radius r stand here. Units never cross the barricade line, broken or not. */
  function unitFree(x, z, r) {
    return ours(x, z, r) && !(closed && closed[cellOf(x, z)] > (r > 2 ? 0 : 1)) && Math.hypot(x - TOWER.x, z - TOWER.z) >= TOWER.r + r && !inSolid(x, z, r);
  }
  /** Barricade cells, the row of cells the horde gnaws from, and the approach cells, per gate. */
  const gateCells = GATES.map(() => ({ wall: [], front: [], approach: [], spawn: [] }));
  for (let c = 0; c < N * N; c++) {
    const x = cellX(c), z = cellZ(c), g = approachAt(x, z);
    grid.walk[c] = walkable(x, z) ? 1 : 0; grid.zone[c] = zoneAt(x, z);
    grid.solid[c] = inSolid(x, z, 0) || Math.hypot(x - TOWER.x, z - TOWER.z) < TOWER.r ? 1 : 0;
    grid.nav[c] = unitFree(x, z, 2.5) ? 1 : 0;
    if (g >= 0 && grid.walk[c]) {
      const G0 = GATES[g], f = (x - G0.x) * G0.d[0] + (z - G0.z) * G0.d[1], L = gateCells[g];
      if (f > SPAWN_DEPTH[1]) { grid.walk[c] = 0; continue; }
      grid.outside[c] = 1; L.approach.push(c);
      if (f < 4) { L.wall.push(c); grid.gate[c] = g; } else if (f < 8) L.front.push(c);
      if (f >= SPAWN_DEPTH[0]) L.spawn.push(c);
    }
  }
  if (prune) { const { walk, nav } = grid, far = reach(walk, cellOf(TOWER.x, TOWER.z + 20)), drive = reach(nav, cellOf(TOWER.x, TOWER.z + 20)); closed = new Uint8Array(N * N); for (let c = 0; c < N * N; c++) { if (walk[c] && !far[c]) { walk[c] = 0; closed[c] = 2; } if (nav[c] && (!drive[c] || closed[c])) nav[c] = 0; } for (let c = N; c < N * N - N; c++) if (!closed[c] && !nav[c] && !nav[c - 1] && !nav[c + 1] && !nav[c - N] && !nav[c + N]) closed[c] = 1; for (const L of gateCells) for (const k in L) L[k] = L[k].filter(c => walk[c]); }
  /** Straight fence runs [x0, z0, x1, z1] closing open ground at the barricade line; the renderer should draw something there. */
  const fences = plan.fences ?? [];
  if (!plan.fences) {
    const run = (inner, outer, at) => { let s = null; for (let k = 0; k <= N; k++) { const open = k < N && grid.walk[inner(k)] && !grid.walk[outer(k)] && !grid.solid[outer(k)]; if (open && s === null) s = k; if (!open && s !== null) { fences.push(at(s * 4 - 320, k * 4 - 320)); s = null; } } };
    const lo = (-LINE + 320) / 4, hi = (LINE + 320) / 4 - 1;
    run(k => idx(k, lo), k => idx(k, lo - 1), (a, b) => [a, -LINE, b, -LINE]);
    run(k => idx(lo, k), k => idx(lo - 1, k), (a, b) => [-LINE, a, -LINE, b]);
    run(k => idx(hi, k), k => idx(hi + 1, k), (a, b) => [LINE, a, LINE, b]);
  }
  return { ...plan, EDGE, LINE, TOWER, FLOOR_H, SPAWN_DEPTH, solids, airbase: plan.depots.findIndex(d => d.air && d.always), fences, grid, closed, gateCells, walkable, unitFree, ours, approachAt, cellOf, cellX, cellZ };
}
/** Everything that hangs together with cell c, by the steps people take: no squeezing past corners. */
function reach(mask, c) {
  const seen = new Uint8Array(N * N), q = [c]; seen[c] = 1; while (q.length) { const c = q.pop(), i = c % N, j = (c / N) | 0; for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const x = i + dx, z = j + dz, t = z * N + x; if (x < 0 || z < 0 || x >= N || z >= N || seen[t] || !mask[t] || (dx && dz && (!mask[c + dx] || !mask[c + dz * N]))) continue; seen[t] = 1; q.push(t); } } return seen;
}
/** The solids close to each cell, for cheap collision: list[cell] is null or an array. */
export function nearby(solids, reach = 4) {
  const near = Array.from({ length: N * N }, () => null), lo = v => Math.max(0, Math.floor((v + 320 - reach) / 4)), hi = v => Math.min(N - 1, Math.floor((v + 320 + reach) / 4));
  for (const b of solids) for (let j = lo(b.z0); j <= hi(b.z1); j++) for (let i = lo(b.x0); i <= hi(b.x1); i++) (near[idx(i, j)] ??= []).push(b); return near;
}

/* ---------------- helpers for plans ---------------- */
/** Crates and a lamp on the pavement. `always`: works while the lighthouse stands; the others only while their zone is lit. air: for owls, and only for them. */
export const depotMaker = zoneAt => (id, x, z, more = {}) => ({ id, x, z, r: 8, zone: zoneAt(x, z), air: false, always: false, ...more });
/** Lamp posts and trees. solid: false means units drive straight over them and the simulation ignores them; whoever draws them should flatten one when a ground unit comes within r. */
export function propMaker() {
  const props = [], add = (type, x, z, ry, s = 1, more = null) => props.push({ id: props.length, type, x, z, ry, s, r: type === 'lamp' ? 0.4 : 0.6 * s, solid: false, ...more });
  return { props, add };
}
/** Is v clear of every road by pad metres. */
export const clearOf = (v, roads, pad) => !roads.some(([c, w]) => Math.abs(v - c) < w + pad);
