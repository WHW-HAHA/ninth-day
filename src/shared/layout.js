// The district as pure data: shared by the simulation, the renderer and the server. No three.js, no DOM.
// Axes: x east, z south (north is -z). All lengths in metres.

/* ---------------- plan ---------------- */
export const RV = [[-140, 5], [-62, 6], [0, 9], [70, 6], [142, 5]];   // north-south roads: centre x, half width
export const RH = [[-145, 5], [-70, 6], [0, 9], [72, 6]];             // east-west roads: centre z, half width
export const EDGE = 204;                                              // outer face of the outermost blocks
export const LINE = 184;                                              // barricade line; nothing on our side reaches past it
export const CANAL = [117, 141];
export const BRIDGES = [{ x: -62, z0: 117, z1: 144, half: 6 }, { x: 70, z0: 117, z1: 144, half: 6 }];
export const TOWER = { x: 2, z: 0, r: 13 };

// Clockwise from the north-west. d points outwards, towards the horde. half = half width of the road.
const G = (x, z, dx, dz, half, side) => ({ x, z, d: [dx, dz], half, side });
export const GATES = [
  G(-62, -184, 0, -1, 6, 'N'), G(0, -184, 0, -1, 9, 'N'), G(70, -184, 0, -1, 6, 'N'),
  G(184, -70, 1, 0, 6, 'E'), G(184, 0, 1, 0, 9, 'E'), G(184, 72, 1, 0, 6, 'E'),
  G(70, 144, 0, 1, 6, 'S'), G(-62, 144, 0, 1, 6, 'S'),
  G(-184, 72, -1, 0, 6, 'W'), G(-184, -70, -1, 0, 6, 'W'),
].map((g, i) => ({ id: i + 1, ...g }));

export const MID = [[-62, -70], [0, -70], [70, -70], [70, 0], [70, 72], [0, 72], [-62, 72], [-62, 0]];
export const BLOCKED = [[-140, -196, 0], [142, -196, 0], [-196, -145, 1], [196, -145, 1], [-196, 0, 1]];   // x, z, 1 = the road runs east-west

const spans = (roads, lo, hi) => { const o = []; let a = lo; for (const [c, w] of roads) { o.push([a, c - w]); a = c + w; } o.push([a, hi]); return o; };
export const BX = spans(RV, -EDGE, EDGE);
export const BZ = [...spans(RH, -EDGE, EDGE).slice(0, 4), [78, 116]];
export const HOSPITAL = [1, 1], PARK = [4, 3];                        // block indices [i, j]
const isCore = (i, j) => (i === 2 || i === 3) && (j === 2 || j === 3);

/* ---------------- zones: 6 x 5 blocks, the middle four merged into the lighthouse plaza ---------------- */
export const zones = [];
const zoneOfBlock = [];
for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) {
  if (isCore(i, j)) {
    if (i === 2 && j === 2) zones.push({ id: zones.length, block: [2, 2], ring: 2, rect: [BX[2][0], BZ[2][0], BX[3][1], BZ[3][1]], relay: [20, 14] });
    zoneOfBlock[j * 6 + i] = isCore(i, j) && !(i === 2 && j === 2) ? zoneOfBlock[2 * 6 + 2] : zones.length - 1;
    continue;
  }
  const [x0, x1] = BX[i], [z0, z1] = BZ[j], ring = i === 0 || i === 5 || j === 0 || j === 4 ? 0 : 1;
  // The relay box stands on the pavement at the corner facing the lighthouse, clear of the building line (3.5 m in).
  const relay = [i <= 2 ? x1 - 1.7 : x0 + 1.7, j <= 2 ? z1 - 1.7 : z0 + 1.7];
  zoneOfBlock[j * 6 + i] = zones.length;
  zones.push({ id: zones.length, block: [i, j], ring, rect: [x0, z0, x1, z1], relay });
}
export const CORE_ZONE = zones.findIndex(z => z.ring === 2);
// Roads are split down their centre line, so every cell inside the district belongs to a zone.
const band = (v, roads) => { let k = 0; while (k < roads.length && v >= roads[k][0]) k++; return k; };
export function zoneAt(x, z) {
  if (Math.abs(x) > EDGE || z < -EDGE || z > 144) return 255;
  return zoneOfBlock[band(z, RH) * 6 + band(x, RV)];
}

/* ---------------- buildings: own random stream, so drawing code can never shift the map ---------------- */
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const up3 = v => Math.ceil(v / 3) * 3, dn3 = v => Math.floor(v / 3) * 3;
export const FLOOR_H = 3.2;
export const buildings = [];      // { id, x0, x1, z0, z1, floors, h, zone, block, kind: 'house' | 'hospital' }
export const lots = [];           // parking lots { x0, x1, z0, z1, zone }
export let helipad = null;        // { x, z, r }
export let park = null;           // { x0, x1, z0, z1, zone }
{
  const R = rng(909);            // this seed gives 86 buildings with the three lots spread out
  const house = (x0, x1, z0, z1, floors, block, kind = 'house') => buildings.push({ id: buildings.length, x0, x1, z0, z1, floors, h: floors * FLOOR_H, zone: zoneAt((x0 + x1) / 2, (z0 + z1) / 2), block, kind });
  BX.forEach(([x0, x1], i) => BZ.forEach(([z0, z1], j) => {
    const a = up3(x0 + 3.5), c = dn3(x1 - 3.5), e = up3(z0 + 3.5), f = dn3(z1 - 3.5), W = c - a, D = f - e, core = isCore(i, j), block = [i, j];
    if (i === PARK[0] && j === PARK[1]) { park = { x0, x1, z0, z1, zone: zoneOfBlock[j * 6 + i] }; return; }
    if (i === HOSPITAL[0] && j === HOSPITAL[1]) {
      house(a, c, e, e + 21, 6, block, 'hospital'); house(a, a + 21, e + 21, f, 4, block, 'hospital'); helipad = { x: c - 14, z: f - 13, r: 10 }; return;
    }
    const nx = W > 36 ? 2 : 1, nz = D > 36 ? 2 : 1, wx = dn3((W - (nx - 1) * 6) / nx), wz = dn3((D - (nz - 1) * 6) / nz);
    for (let p = 0; p < nx; p++) for (let q = 0; q < nz; q++) {
      const X0 = p ? c - wx : a, Z0 = q ? f - wz : e, cx = X0 + wx / 2, cz = Z0 + wz / 2;
      const r = [R(), R(), R(), R(), R()];                              // same draws per plot whatever ends up on it
      if (core && Math.hypot(cx - TOWER.x, cz - TOWER.z) < 47) continue;
      if (!core && r[0] < 0.07) { lots.push({ x0: X0, x1: X0 + wx, z0: Z0, z1: Z0 + wz, zone: zoneAt(cx, cz) }); continue; }
      const near = Math.hypot(cx, cz) < 110;
      house(X0, X0 + wx - (r[1] < 0.4 ? 3 : 0), Z0, Z0 + wz - (r[2] < 0.4 ? 3 : 0), near ? 4 + Math.floor(r[3] * 5) : r[4] < 0.1 ? 9 : 3 + Math.floor(r[3] * 3), block);
    }
  }));
}

/* ---------------- supply depots ---------------- */
// Crates and a lamp on the pavement. `always`: works while the lighthouse stands; the others only while their zone is lit. air: for owls, and only for them.
const depot = (id, x, z, more = {}) => ({ id, x, z, r: 8, zone: zoneAt(x, z), air: false, always: false, ...more });
export const depots = [
  depot(0, 28, 24, { always: true }),
  depot(1, -10.7, -92), depot(2, 92, 10.7), depot(3, 10.7, 91), depot(4, -104, -10.7),        // north, east, south, west: 75-115 m behind the gates of that side
  depot(5, -24, -26, { air: true, always: true, r: 10 }), depot(6, helipad.x, helipad.z, { air: true, r: 10 }),
];

/* ---------------- lamp posts and trees ---------------- */
// solid: false means units drive straight over them and the simulation ignores them; whoever draws them should flatten one when a ground unit comes within r.
export const props = [];          // { id, type: 'lamp' | 'tree', x, z, ry, s, r, solid: false }
{
  const R = rng(417), clearOf = (v, roads, pad) => !roads.some(([c, w]) => Math.abs(v - c) < w + pad);
  const add = (type, x, z, ry, s) => props.push({ id: props.length, type, x, z, ry, s, r: type === 'lamp' ? 0.4 : 0.6 * s, solid: false });
  for (const [c, w] of RV) for (let z = -178, k = 0; z < 112; z += 27, k++) if (clearOf(z, RH, 3)) { const s = k % 2 ? 1 : -1; add('lamp', c + s * (w + 0.8), z, -s * Math.PI / 2, 1); }
  for (const [c, w] of RH) for (let x = -178, k = 0; x < 182; x += 27, k++) if (clearOf(x, RV, 3)) { const s = k % 2 ? 1 : -1; add('lamp', x, c + s * (w + 0.8), s > 0 ? Math.PI : 0, 1); }
  for (let x = -178; x < 182; x += 22) if (clearOf(x, RV, 2)) add('lamp', x, 115, Math.PI, 1);
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; if (Math.abs(Math.cos(a)) <= 0.94 && Math.abs(Math.sin(a)) <= 0.94) add('tree', TOWER.x + Math.cos(a) * 27, TOWER.z + Math.sin(a) * 27, 0, 1); }
  for (let k = 0; k < 30; k++) add('tree', park.x0 + 5 + R() * (park.x1 - park.x0 - 10), park.z0 + 5 + R() * (park.z1 - park.z0 - 10), 0, 1 + R() * 0.6);
}

/* ---------------- where things can stand ---------------- */
export const GRID = { n: 160, cell: 4, x0: -320, z0: -320 };
const N = GRID.n, idx = (i, j) => j * N + i;
export const cellOf = (x, z) => { const i = Math.floor((x + 320) / 4), j = Math.floor((z + 320) / 4); return i < 0 || j < 0 || i >= N || j >= N ? -1 : idx(i, j); };
export const cellX = c => (c % N) * 4 - 318, cellZ = c => Math.floor(c / N) * 4 - 318;

const inBuilding = (x, z, r) => { for (const b of buildings) if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r) return true; return false; };
const LANE = 4;                                                       // pavement beside an approach road that the horde also fills
/** Index of the gate whose approach road (barricade row included) holds this point, or -1. */
export function approachAt(x, z) {
  for (let i = 0; i < GATES.length; i++) { const g = GATES[i], f = (x - g.x) * g.d[0] + (z - g.z) * g.d[1], s = Math.abs((x - g.x) * g.d[1]) + Math.abs((z - g.z) * g.d[0]); if (f > 0 && s <= g.half + LANE) return i; }
  return -1;
}
// Our side of the line, before buildings are taken out. r shrinks it for a round unit.
function ours(x, z, r) {
  if (Math.abs(x) <= LINE - r && z >= -LINE + r && z <= CANAL[0] - r) return true;
  for (const b of BRIDGES) if (Math.abs(x - b.x) <= b.half + 0.5 - r && z >= b.z0 - 2 * r - 1 && z <= b.z1 - r) return true;
  for (const [bx, bz, ew] of BLOCKED) {                               // the stub of street up to the containers
    const along = ew ? x : z, across = ew ? z - bz : x - bx, s = Math.sign(ew ? bx : bz), v = along * s;
    if (Math.abs(across) <= 8 - r && v >= LINE - 2 * r - 1 && v <= 192 - r) return true;
  }
  return false;
}
/** Can the horde stand here: streets, pavements, plaza, park, lots, bridges and the approach roads outside the gates. */
export function walkable(x, z) {
  if (approachAt(x, z) < 0 && !ours(x, z, 0)) return false;
  return Math.hypot(x - TOWER.x, z - TOWER.z) >= TOWER.r && !inBuilding(x, z, 0);
}

/* ---------------- baked grids ---------------- */
export const grid = { ...GRID, walk: new Uint8Array(N * N), zone: new Uint8Array(N * N).fill(255), solid: new Uint8Array(N * N), outside: new Uint8Array(N * N), gate: new Uint8Array(N * N).fill(255), nav: new Uint8Array(N * N) };
// walk: horde can stand. zone: zone id or 255. solid: building or tower (blocks direct fire). outside: beyond the barricade line.
// gate: this cell is part of barricade g. nav: a vehicle fits here (used by bots).
const near = Array.from({ length: N * N }, () => null);               // buildings close to each cell, for cheap collision
for (const b of buildings) for (let j = Math.floor((b.z0 + 316) / 4); j <= Math.floor((b.z1 + 324) / 4); j++) for (let i = Math.floor((b.x0 + 316) / 4); i <= Math.floor((b.x1 + 324) / 4); i++) (near[idx(i, j)] ??= []).push(b);

/** Can a ground unit of radius r stand here. Units never cross the barricade line, broken or not. */
export function unitFree(x, z, r) {
  if (!ours(x, z, r) || Math.hypot(x - TOWER.x, z - TOWER.z) < TOWER.r + r) return false;
  const list = near[cellOf(x, z)];
  if (list) for (const b of list) if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r) return false;
  return true;
}
/** Barricade cells, the row of cells the horde gnaws from, and the approach cells, per gate. */
export const gateCells = GATES.map(() => ({ wall: [], front: [], approach: [], spawn: [] }));
export const SPAWN_DEPTH = [84, 136];
for (let c = 0; c < N * N; c++) {
  const x = cellX(c), z = cellZ(c), g = approachAt(x, z);
  grid.walk[c] = walkable(x, z) ? 1 : 0; grid.zone[c] = zoneAt(x, z);
  grid.solid[c] = inBuilding(x, z, 0) || Math.hypot(x - TOWER.x, z - TOWER.z) < TOWER.r ? 1 : 0;
  grid.nav[c] = unitFree(x, z, 2.5) ? 1 : 0;
  if (g >= 0 && grid.walk[c]) {
    const G0 = GATES[g], f = (x - G0.x) * G0.d[0] + (z - G0.z) * G0.d[1], L = gateCells[g];
    if (f > SPAWN_DEPTH[1]) { grid.walk[c] = 0; continue; }
    grid.outside[c] = 1; L.approach.push(c);
    if (f < 4) { L.wall.push(c); grid.gate[c] = g; } else if (f < 8) L.front.push(c);
    if (f >= SPAWN_DEPTH[0]) L.spawn.push(c);
  }
}
/** Straight fence runs [x0, z0, x1, z1] closing open ground at the barricade line; the renderer should draw something there. */
export const fences = [];
{
  const run = (inner, outer, at) => { let s = null; for (let k = 0; k <= N; k++) { const open = k < N && grid.walk[inner(k)] && !grid.walk[outer(k)] && !grid.solid[outer(k)]; if (open && s === null) s = k; if (!open && s !== null) { fences.push(at(s * 4 - 320, k * 4 - 320)); s = null; } } };
  const lo = (-LINE + 320) / 4, hi = (LINE + 320) / 4 - 1;
  run(k => idx(k, lo), k => idx(k, lo - 1), (a, b) => [a, -LINE, b, -LINE]);
  run(k => idx(lo, k), k => idx(lo - 1, k), (a, b) => [-LINE, a, -LINE, b]);
  run(k => idx(hi, k), k => idx(hi + 1, k), (a, b) => [LINE, a, LINE, b]);
}

export const layout = { RV, RH, EDGE, LINE, CANAL, BRIDGES, TOWER, GATES, MID, BLOCKED, BX, BZ, HOSPITAL, PARK, FLOOR_H, CORE_ZONE, SPAWN_DEPTH, zones, buildings, lots, helipad, park, depots, props, fences, grid, gateCells, walkable, unitFree, zoneAt, approachAt, cellOf, cellX, cellZ };
export default layout;
