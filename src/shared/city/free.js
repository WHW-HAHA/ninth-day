// Cities with crooked streets (docs/design/CITIES.md 0.1): from the plan that tools/city-make.mjs has drawn and written out (shanghai.js, tokyo.js) to the ground of bake.js. Nothing is computed here with sines or square roots that the plan could hold: page and server must come to the same cells.
import { SIGHT, UNITS } from '../constants.js';
import { TOWER, FLOOR_H, frameOf, nearby, rng, depotMaker } from './bake.js';

const { abs, min, max } = Math;
/** A box that stands askew: x, z middle, w along the front, d deep, f = [fx, fz] out of the front door, ry the same as an angle (a model that looks along +z is turned by ry). With its bounding box. */
export function box(x, z, w, d, fx, fz, h, more) { const a = (abs(fz) * w + abs(fx) * d) / 2, b = (abs(fx) * w + abs(fz) * d) / 2; return { x, z, w, d, f: [fx, fz], ry: Math.atan2(fx, fz), h, x0: x - a, x1: x + a, z0: z - b, z1: z + b, ...more }; }
/** Is x, z inside the box, r metres of margin included. */
export const within = (b, x, z, r) => { const dx = x - b.x, dz = z - b.z, [fx, fz] = b.f; return abs(dx * fz - dz * fx) < b.w / 2 + r && abs(dx * fx + dz * fz) < b.d / 2 + r; };

/** The ground before an outer gate where the horde dies: seventy metres out, getting wider like the searchlights do. For whoever draws it burnt. */
const killZone = g => ({ gate: g.id - 1, pts: [[2, -1], [2, 1], [72, 1], [72, -1]].map(([f, s]) => { const w = (g.half + 6 + (f - 2) * 0.22) * s; return [g.x + g.d[0] * f - g.d[1] * w, g.z + g.d[1] * f + g.d[0] * w].map(v => Math.round(v * 10) / 10); }) });
/** Pairs of numbers in base 36, skipped and taken, as a list of cells. */
const runs = s => { const o = []; let c = 0; for (const r of s ? s.split(' ') : []) { const [skip, n = 1] = r.split('.').map(v => parseInt(v, 36)); c += skip; for (let k = 0; k < n; k++) o.push(c++); } return o; };
/** May a flyer of radius r be here: what stands higher than it flies is a wall to it. True up to the r that airField() asks for (sim/field.js), one more than a flyer keeps away; 1.42: within() has square corners, and on a house that stands askew they reach that much further than r from its bounds. */
function sky(tall, size) { const { cellOf } = frameOf(size), near = nearby(tall, (UNITS.owl.sky[0] + 1) * 1.42, size); return (x, z, r) => { const list = near[cellOf(x, z)]; if (list) for (let k = 0; k < list.length; k++) if (within(list[k], x, z, r)) return false; return true; }; }

export function freePlan(D) {
  const size = D.size ?? 640, { n: N, cellOf } = frameOf(size);
  /* ---- blocks: every cell knows its own ---- */
  const zoneOf = new Uint8Array(N * N).fill(255); { let c = 0; for (const run of D.cells.split(' ')) { const [z, n = 1] = run.split('.').map(v => parseInt(v, 36)); zoneOf.fill(z ? z - 1 : 255, c, c + n); c += n; } }
  const zoneAt = (x, z) => { const c = cellOf(x, z); return c < 0 ? 255 : zoneOf[c]; };
  const zones = D.zones.map((z, id) => { const pts = z.blocks.flatMap(k => D.blocks[k]), X = pts.map(p => p[0]), Z = pts.map(p => p[1]); return { id, block: null, ...z, rect: [min(...X), min(...Z), max(...X), max(...Z)] }; });

  /* ---- what stands on them ---- */
  const R = rng(D.seed), buildings = D.houses.map(([x, z, w, d, fx, fz, floors, k, top], id) => box(x, z, w, d, fx, fz, floors * FLOOR_H, { id, floors, zone: zoneAt(x, z), block: null, kind: D.kinds[k], v: Math.round(R() * 1000) / 1000, ...(top ? { top } : {}), ...(floors > 8 ? { breaks: false } : {}) }));       // may stand askew: src/ruin/rules.js cuts it in its own directions. More than eight floors: armoured and stands for good, so that no heap of rubble shuts a whole avenue
  const walls = D.walls.map(([x, z, w, d, fx, fz, h, k]) => box(x, z, w, d, fx, fz, h, { kind: D.wallKinds[k] })), solids = [...buildings, ...walls], near = nearby(solids, 4, size);

  /* ---- the outline of our side: quay, flood wall, barricades. sides[k]: the stretches close to a cell; inside[k]: for cells with none, which side of it they are on ---- */
  const P = D.outline, side = P.map((a, i) => { const b = P[(i + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1]; return { ax: a[0], az: a[1], dx, dz, q: 1 / (dx * dx + dz * dz), x0: min(a[0], b[0]), x1: max(a[0], b[0]), z0: min(a[1], b[1]), z1: max(a[1], b[1]) }; }), sides = nearby(side, 4, size);
  const inside = (x, z) => { let o = false; for (let k = 0; k < side.length; k++) { const s = side[k], bz = s.az + s.dz; if (s.az > z !== bz > z && x < s.dx * (z - s.az) / s.dz + s.ax) o = !o; } return o; };
  const ground = {
    solids, prune: true, shut: D.shut ? runs(D.shut) : null, narrow: D.narrow ? runs(D.narrow) : null,
    inSolid(x, z, r) { const list = near[cellOf(x, z)]; if (list) for (let k = 0; k < list.length; k++) if (within(list[k], x, z, r)) return true; return false; },
    ours(x, z, r) {
      const c = cellOf(x, z); if (c < 0) return false; const list = sides[c]; if (list) for (let k = 0; k < list.length; k++) { const s = list[k], u = x - s.ax, v = z - s.az, t = max(0, min(1, (u * s.dx + v * s.dz) * s.q)), ex = u - t * s.dx, ez = v - t * s.dz; if (ex * ex + ez * ez < r * r) return false; }
      return list ? inside(x, z) : (within1[c] ||= inside(x, z) ? 1 : 2) === 1;
    },
  }, within1 = new Uint8Array(N * N);

  /* cables: from the lighthouse over the poles to each relay box: [x, z] from the box inwards. poles[k] = [x, z, the pole before it or -1: the lighthouse] */
  const cables = D.zones.map((z, zone) => { const pts = [z.relay]; for (let k = z.pole; k >= 0; k = D.poles[k][2]) pts.push([D.poles[k][0], D.poles[k][1]]); pts.push([TOWER.x, TOWER.z]); return { zone, pts }; }).filter(c => zones[c.zone].ring < 2);

  const GATES = D.gates.map((g, i) => ({ id: i + 1, x: g.x, z: g.z, d: g.d, half: g.half, side: g.side, name: g.name, road: g.road, door: g.door, ...(D.lines ? { line: g.line ?? 0, no: g.no, back: g.back ?? -1, out: SIGHT.gate.lines[g.line ?? 0] } : {}) })), depot = depotMaker(zoneAt);
  return {
    id: D.id, name: D.name, size, reach: D.reach, free: true, GATES, MID: D.mid, lanes: D.lanes, zones, zoneAt, CORE_ZONE: zones.findIndex(z => z.ring === 2), buildings, walls, rampart: D.rampart, towers: D.towers, fields: D.fields, yards: D.yards ?? [], share: D.share, outer: D.lines ? GATES.filter(g => !g.line).length : GATES.length, lines: D.lines ?? null, spans: D.spans ?? [], mouths: D.mouths ?? [], kills: GATES.filter(g => !g.line).map(killZone), airFree: sky(solids.filter(b => b.h > UNITS.owl.y - 3), size), helipad: D.helipad, park: null, lots: [], decor: D.decor, landmarks: D.landmarks, roads: D.roads, blocks: D.blocks, water: D.water, fences: D.fences, edge: D.edge, outline: P, poles: D.poles, cables, stops: D.stops, bounds: D.bounds, ground,
    // Names of Block 8's square plan. A city without one has nothing to put there: who draws a map by them must look at `free` first.
    RV: null, RH: null, BX: null, BZ: null, CANAL: null, BRIDGES: [], BLOCKED: [], HOSPITAL: null, PARK: null,
    depots: D.depots.map(([x, z, r, air, always, line, guard], id) => depot(id, x, z, { r, air: !!air, always: !!always, ...(D.lines ? { line, guard: guard ?? -1 } : {}) })),
    racks: D.racks,       // where the rack of each supply point stands, from its middle; for the picture only
    props: D.props.map(([t, x, z, ry, s, k], id) => ({ id, type: t ? 'tree' : 'lamp', x, z, ry, s, r: t ? 0.6 * s : 0.4, solid: false, kind: D.propKinds[k] })),
  };
}
