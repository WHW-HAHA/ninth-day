// From the plan of a city (block8.js; free.js for the ones with crooked streets) to the layout everybody works with. The rules of the ground are here and the same for every map: where one can stand, what stops a shot, who belongs to which block.
// Axes: x east, z south (north is -z). All lengths in metres. No three.js, no DOM.
export const EDGE = 204;                                              // Block 8: outer face of the outermost blocks
export const LINE = 184;                                              // and its barricade line; nothing on our side reaches past it
export const FLOOR_H = 3.2;
export const TOWER = { x: 2, z: 0, r: 13 };
export const SPAWN_DEPTH = [84, 136];
const frames = {};
/** The cells of a map `size` metres across, its middle at 0, 0: { size, n, cell, x0, z0, cellOf, cellX, cellZ }. n cells of 4 m a side; n is a multiple of 16. The same object for every map of that size. */
export function frameOf(size = 640) {
  if (frames[size]) return frames[size]; const n = size / 4, half = size / 2, mid = half - 2; if (n % 16) throw new Error('size of a map: a multiple of 64');
  return frames[size] = { size, n, cell: 4, x0: -half, z0: -half, cellOf: (x, z) => { const i = Math.floor((x + half) / 4), j = Math.floor((z + half) / 4); return i < 0 || j < 0 || i >= n || j >= n ? -1 : j * n + i; }, cellX: c => (c % n) * 4 - mid, cellZ: c => Math.floor(c / n) * 4 - mid };
}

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

/** In the cities the ground before a gate opens like a funnel (GDD C.37): from `from` metres out it gets `wide` metres wider to each side a metre, never wider than the ground without ruins there: half the gate + room + clear a metre (city-world.js). Block 8 has houses beside its roads. */
export const FLARE = { from: 14, wide: 0.42, room: 11, clear: 0.25 };
export const LANE = 4;                                                // pavement beside an approach road that the horde also fills

/**
 * plan: { id, name, GATES, MID, zones, zoneAt, CORE_ZONE, buildings, depots, props, bounds, ... } and what the renderer wants to know besides. ground, the shape of it:
 *   solids            everything that stops people, bullets and light: houses, a railway. Each with its bounding box x0, x1, z0, z1 and height h; one that stands askew also has x, z, w, d, f (city/free.js)
 *   inSolid(x, z, r)  is a round unit there inside one of them, r at most 4 m
 *   ours(x, z, r)     our side of the line, solids left out of account; r shrinks it for a round unit
 *   prune             close off ground that nobody can get to
 *   narrow            cells of lanes: open to people and hounds, shut to vehicles and the big beasts. A list, or null
 *   shut              cells nobody can stand in and everybody can shoot across, or null: a canal, the walls between two barricades of an inner line. A list of cells
 * GATES: first the barricades of the outer line, `outer` of them (all, where a map has one line), then those further in (docs/design/CITIES.md 0.5): the same thing in every way, except that nothing sets out from them and our side can walk through them.
 * size: metres from one end of the map to the other, the ground the horde comes over included. reach: { edge, line }, how far from the middle our side reaches at most, houses and barricades.
 */
export function bakeLayout({ ground, size = 640, reach: far = { edge: EDGE, line: LINE }, ...plan }) {
  const { n: N, cellOf, cellX, cellZ } = frameOf(size), half = size / 2, idx = (i, j) => j * N + i, EDGE = far.edge, LINE = far.line;
  const { GATES, zoneAt } = plan, { solids, inSolid, ours, prune, shut, narrow } = ground, outer = plan.outer ?? GATES.length;
  /** Index of the gate whose approach road (barricade row included) holds this point, or -1. */
  function approachAt(x, z) {
    for (let i = 0; i < outer; i++) { const g = GATES[i], f = (x - g.x) * g.d[0] + (z - g.z) * g.d[1], s = Math.abs((x - g.x) * g.d[1] - (z - g.z) * g.d[0]); if (f > 0 && s <= g.half + LANE) return i; }
    return -1;
  }
  /** The gate whose funnel holds cell c, the road itself left out, or -1. Dry ground only, and a cell of nobody's between two funnels: else people would walk over to the gate next door. */
  const fan = new Int8Array(N * N).fill(-1); if (plan.free && FLARE.wide) {
    for (let c = 0; c < N * N; c++) { const x = cellX(c), z = cellZ(c); if (ours(x, z, 0) || inSolid(x, z, 0)) continue; let by = 1e9; for (let i = 0; i < outer; i++) { const g = GATES[i], f = (x - g.x) * g.d[0] + (z - g.z) * g.d[1], s = Math.abs((x - g.x) * g.d[1] - (z - g.z) * g.d[0]) - g.half; if (f > FLARE.from && f <= SPAWN_DEPTH[1] && s <= Math.min(LANE + (f - FLARE.from) * FLARE.wide, FLARE.room + f * FLARE.clear) && s < by) { by = s; fan[c] = i; } } }
    const wet = c => (plan.water ?? []).some(w => { let y = false; const p = w.pts, x = cellX(c), z = cellZ(c); for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) y = !y; return y; });
    const drop = []; for (let c = N + 1; c < N * N - N - 1; c++) if (fan[c] >= 0 && approachAt(cellX(c), cellZ(c)) < 0 && ([1, -1, N, -N, N + 1, N - 1, 1 - N, -N - 1].some(d => fan[c + d] >= 0 && fan[c + d] !== fan[c]) || [0, 1, -1, N, -N].some(d => wet(c + d)))) drop.push(c); for (const c of drop) fan[c] = -1;
  }
  /** Can the horde stand here: streets, pavements, plaza, park, lots, bridges and the approach roads outside the gates. */
  function walkable(x, z) {
    if (approachAt(x, z) < 0 && !ours(x, z, 0)) return false;
    return Math.hypot(x - TOWER.x, z - TOWER.z) >= TOWER.r && !inSolid(x, z, 0);
  }

  const grid = { size, n: N, cell: 4, x0: -half, z0: -half, walk: new Uint8Array(N * N), zone: new Uint8Array(N * N).fill(255), solid: new Uint8Array(N * N), outside: new Uint8Array(N * N), gate: new Uint8Array(N * N).fill(255), nav: new Uint8Array(N * N) };
  // walk: horde can stand. zone: zone id or 255. solid: building, railway or tower (blocks direct fire). outside: beyond the barricade line.
  // gate: this cell is part of barricade g. nav: a vehicle fits here (used by bots).
  let closed = null;                                                    // 2: cells nobody can get to, yards between houses; 1: people can, but a vehicle would not get out again
  /** Can a ground unit of radius r stand here. Units never cross the barricade line, broken or not. */
  function unitFree(x, z, r) {
    return ours(x, z, r) && !(closed && closed[cellOf(x, z)] > (r > 2 ? 0 : 1)) && Math.hypot(x - TOWER.x, z - TOWER.z) >= TOWER.r + r && !inSolid(x, z, r);
  }
  /** Barricade cells, the row of cells the horde gnaws from, and the approach cells, per gate. */
  const gateCells = GATES.map(() => ({ wall: [], front: [], approach: [], spawn: [] })), thick = GATES.map(g => 4 * (Math.abs(g.d[0]) + Math.abs(g.d[1])));      // of a barricade: one that stands askew is as deep as it takes for its cells to touch side by side, or people would slip through between two corners
  for (let c = 0; c < N * N; c++) {
    const x = cellX(c), z = cellZ(c), road = approachAt(x, z), g = road < 0 ? fan[c] : road;
    grid.walk[c] = walkable(x, z) || (road < 0 && g >= 0) ? 1 : 0; grid.zone[c] = zoneAt(x, z);
    grid.solid[c] = inSolid(x, z, 0) || Math.hypot(x - TOWER.x, z - TOWER.z) < TOWER.r ? 1 : 0;
    grid.nav[c] = unitFree(x, z, 2.5) ? 1 : 0;
    if (g >= 0 && grid.walk[c]) {
      const G0 = GATES[g], f = (x - G0.x) * G0.d[0] + (z - G0.z) * G0.d[1], L = gateCells[g];
      if (f > SPAWN_DEPTH[1]) { grid.walk[c] = 0; continue; }
      grid.outside[c] = 1; L.approach.push(c);
      if (f < thick[g]) { L.wall.push(c); grid.gate[c] = g; } else if (f < thick[g] * 2) L.front.push(c);
      if (f >= SPAWN_DEPTH[0]) L.spawn.push(c);
    }
  }
  if (plan.free) {                                                     // where houses stand askew a corner may stick out between two cells that both have room: the tighter one of them goes
    const { nav } = grid, tight = c => [2.7, 2.9, 3.1, 3.4].findIndex(r => !unitFree(cellX(c), cellZ(c), r)), drop = new Set(); for (let c = N; c < N * N - N; c++) if (nav[c]) for (const d of [1, N, N + 1, N - 1]) { const t = c + d; if (!nav[t] || unitFree((cellX(c) + cellX(t)) / 2, (cellZ(c) + cellZ(t)) / 2, 2.42)) continue; if (d !== 1 && d !== N && !(nav[c + (d > N ? 1 : -1)] && nav[c + N])) continue; const a = tight(c) + 5 & 7, b = tight(t) + 5 & 7; drop.add(a <= b ? c : t); }
    for (const c of drop) nav[c] = 0;
  }
  if (shut) for (const c of shut) grid.walk[c] = grid.nav[c] = 0; if (narrow) { grid.narrow = new Uint8Array(N * N); for (const c of narrow) { grid.narrow[c] = 1; grid.nav[c] = 0; } }
  for (let i = outer; i < GATES.length; i++) { const g = GATES[i], w = g.half + LANE, r = w + thick[i] * 2; for (let z = g.z - r; z <= g.z + r + 4; z += 4) for (let x = g.x - r; x <= g.x + r + 4; x += 4) { const c = cellOf(x, z), X = cellX(c) - g.x, Z = cellZ(c) - g.z, f = X * g.d[0] + Z * g.d[1]; if (!grid.walk[c] || f < 0 || f >= thick[i] * 2 || Math.abs(X * g.d[1] - Z * g.d[0]) > w || gateCells[i].wall.includes(c) || gateCells[i].front.includes(c)) continue; if (f < thick[i]) { gateCells[i].wall.push(c); grid.gate[c] = i; } else gateCells[i].front.push(c); } }
  if (prune) { const { walk, nav } = grid, far = reach(walk, cellOf(TOWER.x, TOWER.z + 20), N), drive = reach(nav, cellOf(TOWER.x, TOWER.z + 20), N); closed = new Uint8Array(N * N); if (narrow) for (const c of narrow) closed[c] = 1; if (shut) for (const c of shut) closed[c] = 2; for (let c = 0; c < N * N; c++) { if (walk[c] && !far[c]) { walk[c] = 0; closed[c] = 2; } if (nav[c] && (!drive[c] || closed[c])) nav[c] = 0; } for (let c = N; c < N * N - N; c++) if (!closed[c] && !nav[c] && !nav[c - 1] && !nav[c + 1] && !nav[c - N] && !nav[c + N]) closed[c] = 1; for (const L of gateCells) for (const k in L) L[k] = L[k].filter(c => walk[c]); }
  if (plan.lines) layers(plan.zones, GATES, gateCells, grid, N);
  /** Straight fence runs [x0, z0, x1, z1] closing open ground at the barricade line; the renderer should draw something there. */
  const fences = plan.fences ?? [];
  if (!plan.fences) {
    const run = (inner, outer, at) => { let s = null; for (let k = 0; k <= N; k++) { const open = k < N && grid.walk[inner(k)] && !grid.walk[outer(k)] && !grid.solid[outer(k)]; if (open && s === null) s = k; if (!open && s !== null) { fences.push(at(s * 4 - half, k * 4 - half)); s = null; } } };
    const lo = (-LINE + half) / 4, hi = (LINE + half) / 4 - 1;
    run(k => idx(k, lo), k => idx(k, lo - 1), (a, b) => [a, -LINE, b, -LINE]);
    run(k => idx(lo, k), k => idx(lo - 1, k), (a, b) => [-LINE, a, -LINE, b]);
    run(k => idx(hi, k), k => idx(hi + 1, k), (a, b) => [LINE, a, LINE, b]);
  }
  return { ...plan, outer, size, EDGE, LINE, TOWER, FLOOR_H, SPAWN_DEPTH, solids, airbase: plan.depots.findIndex(d => d.air && d.always), fences, grid, closed, gateCells, walkable, unitFree, ours, approachAt, cellOf, cellX, cellZ };
}
/** zone.line: behind which line a block lies, most of it: the last one the horde goes through on the shortest way to it from any outer gate. */
function layers(zones, gates, cells, { walk, zone }, N) {
  const line = new Int8Array(N * N).fill(-1), at = new Map(cells.flatMap((g, i) => (gates[i].line ? g.wall.map(c => [c, gates[i].line]) : []))); let q = []; cells.forEach((g, i) => { if (!gates[i].line) for (const c of g.wall) { line[c] = 0; q.push(c); } });
  while (q.length) { const n = []; for (const c of q) for (const d of [1, -1, N, -N]) { const t = c + d; if (!walk[t] || line[t] >= 0) continue; line[t] = Math.max(line[c], at.get(t) ?? 0); n.push(t); } q = n; }
  const n = zones.map(() => [0, 0, 0, 0]); for (let c = 0; c < N * N; c++) if (line[c] >= 0 && zone[c] < 255) n[zone[c]][line[c]]++; zones.forEach((z, i) => { z.line = n[i].indexOf(Math.max(...n[i])); });
}
/** Everything that hangs together with cell c, by the steps people take: no squeezing past corners. */
function reach(mask, c, N) {
  const seen = new Uint8Array(N * N), q = [c]; seen[c] = 1; while (q.length) { const c = q.pop(), i = c % N, j = (c / N) | 0; for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const x = i + dx, z = j + dz, t = z * N + x; if (x < 0 || z < 0 || x >= N || z >= N || seen[t] || !mask[t] || (dx && dz && (!mask[c + dx] || !mask[c + dz * N]))) continue; seen[t] = 1; q.push(t); } } return seen;
}
/** The solids close to each cell, for cheap collision: list[cell] is null or an array. */
export function nearby(solids, reach = 4, size = 640) {
  const N = size / 4, half = size / 2, near = Array.from({ length: N * N }, () => null), lo = v => Math.max(0, Math.floor((v + half - reach) / 4)), hi = v => Math.min(N - 1, Math.floor((v + half + reach) / 4));
  for (const b of solids) for (let j = lo(b.z0); j <= hi(b.z1); j++) for (let i = lo(b.x0); i <= hi(b.x1); i++) (near[j * N + i] ??= []).push(b); return near;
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
