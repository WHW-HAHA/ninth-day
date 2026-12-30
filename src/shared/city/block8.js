// Block 8, the training district. Nothing here may change: tools/city-check.mjs compares it with the map as it was before there were cities.
import { EDGE, LINE, TOWER, FLOOR_H, frameOf, nearby, rng, spans, band, gate as G, numbered, depotMaker, propMaker, clearOf } from './bake.js';

export function plan() {
  const RV = [[-140, 5], [-62, 6], [0, 9], [70, 6], [142, 5]];         // north-south roads: centre x, half width
  const RH = [[-145, 5], [-70, 6], [0, 9], [72, 6]];                   // east-west roads: centre z, half width
  const CANAL = [117, 141], BRIDGES = [{ x: -62, z0: 117, z1: 144, half: 6 }, { x: 70, z0: 117, z1: 144, half: 6 }];
  const GATES = numbered([
    G(-62, -184, 0, -1, 6, 'N'), G(0, -184, 0, -1, 9, 'N'), G(70, -184, 0, -1, 6, 'N'),
    G(184, -70, 1, 0, 6, 'E'), G(184, 0, 1, 0, 9, 'E'), G(184, 72, 1, 0, 6, 'E'),
    G(70, 144, 0, 1, 6, 'S'), G(-62, 144, 0, 1, 6, 'S'),
    G(-184, 72, -1, 0, 6, 'W'), G(-184, -70, -1, 0, 6, 'W'),
  ]);
  const MID = [[-62, -70], [0, -70], [70, -70], [70, 0], [70, 72], [0, 72], [-62, 72], [-62, 0]];
  const BLOCKED = [[-140, -196, 0], [142, -196, 0], [-196, -145, 1], [196, -145, 1], [-196, 0, 1]];       // x, z, 1 = the road runs east-west
  const BX = spans(RV, -EDGE, EDGE), BZ = [...spans(RH, -EDGE, EDGE).slice(0, 4), [78, 116]], HOSPITAL = [1, 1], PARK = [4, 3];      // block indices [i, j]
  const isCore = (i, j) => (i === 2 || i === 3) && (j === 2 || j === 3);

  /* ---- zones: 6 x 5 blocks, the middle four merged into the lighthouse plaza ---- */
  const zones = [], zoneOfBlock = [];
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
  // Roads are split down their centre line, so every cell inside the district belongs to a zone.
  const zoneAt = (x, z) => (Math.abs(x) > EDGE || z < -EDGE || z > 144 ? 255 : zoneOfBlock[band(z, RH) * 6 + band(x, RV)]);

  /* ---- buildings: own random stream, so drawing code can never shift the map ---- */
  const up3 = v => Math.ceil(v / 3) * 3, dn3 = v => Math.floor(v / 3) * 3;
  const buildings = [];      // { id, x0, x1, z0, z1, floors, h, zone, block, kind: 'house' | 'hospital' }
  const lots = [];           // parking lots { x0, x1, z0, z1, zone }
  let helipad = null, park = null;       // { x, z, r }, { x0, x1, z0, z1, zone }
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

  /* ---- supply depots, lamp posts, trees ---- */
  const depot = depotMaker(zoneAt), depots = [
    depot(0, 28, 24, { always: true }),
    depot(1, -10.7, -92), depot(2, 92, 10.7), depot(3, 10.7, 91), depot(4, -104, -10.7),        // north, east, south, west: 75-115 m behind the gates of that side
    depot(5, -24, -26, { air: true, always: true, r: 10 }), depot(6, helipad.x, helipad.z, { air: true, r: 10 }),
  ];
  const racks = [[1.7, -6.2], [-4.4, -1.2], [-5.1, 3], [1.4, -5.2], [5.1, -3], [7.4, -7.4], [7.4, -7.4]];       // where the rack of each stands, metres east and south of the middle: off the road, clear of the walls, out of the way of those who come (GD-210; tools/depot-check.mjs). For the picture only
  const { props, add } = propMaker(), R = rng(417);
  for (const [c, w] of RV) for (let z = -178, k = 0; z < 112; z += 27, k++) if (clearOf(z, RH, 3)) { const s = k % 2 ? 1 : -1; add('lamp', c + s * (w + 0.8), z, -s * Math.PI / 2, 1); }
  for (const [c, w] of RH) for (let x = -178, k = 0; x < 182; x += 27, k++) if (clearOf(x, RV, 3)) { const s = k % 2 ? 1 : -1; add('lamp', x, c + s * (w + 0.8), s > 0 ? Math.PI : 0, 1); }
  for (let x = -178; x < 182; x += 22) if (clearOf(x, RV, 2)) add('lamp', x, 115, Math.PI, 1);
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; if (Math.abs(Math.cos(a)) <= 0.94 && Math.abs(Math.sin(a)) <= 0.94) add('tree', TOWER.x + Math.cos(a) * 27, TOWER.z + Math.sin(a) * 27, 0, 1); }
  for (let k = 0; k < 30; k++) add('tree', park.x0 + 5 + R() * (park.x1 - park.x0 - 10), park.z0 + 5 + R() * (park.z1 - park.z0 - 10), 0, 1 + R() * 0.6);

  /* ---- the ground: a square cut off by the canal, two bridges, and the stubs of street behind the containers ---- */
  const { cellOf } = frameOf(), near = nearby(buildings), ground = {
    solids: buildings,
    inSolid(x, z, r) { const list = near[cellOf(x, z)]; if (list) for (const b of list) if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r) return true; return false; },
    ours(x, z, r) {
      if (Math.abs(x) <= LINE - r && z >= -LINE + r && z <= CANAL[0] - r) return true;
      for (let k = 0; k < 2; k++) { const b = BRIDGES[k]; if (Math.abs(x - b.x) <= b.half + 0.5 - r && z >= b.z0 - 2 * r - 1 && z <= b.z1 - r) return true; }
      if (Math.max(Math.abs(x), Math.abs(z)) >= LINE - 2 * r - 1) for (const [bx, bz, ew] of BLOCKED) {
        const along = ew ? x : z, across = ew ? z - bz : x - bx, s = Math.sign(ew ? bx : bz), v = along * s;
        if (Math.abs(across) <= 8 - r && v >= LINE - 2 * r - 1 && v <= 192 - r) return true;
      }
      return false;
    },
  };
  return {
    id: 'block8', name: { zh: '第八街区', en: 'BLOCK 8' }, RV, RH, CANAL, BRIDGES, GATES, MID, BLOCKED, BX, BZ, HOSPITAL, PARK, zones, zoneAt, CORE_ZONE: zones.findIndex(z => z.ring === 2), buildings, lots, helipad, park, depots, racks, props, ground,
    landmarks: [{ type: 'tower', kind: 'silent', x: TOWER.x, z: TOWER.z, r: TOWER.r }, ...BRIDGES.map(b => ({ type: 'bridge', kind: 'flat', ...b })), { type: 'helipad', ...helipad }], bounds: { x0: -EDGE, x1: EDGE, z0: -EDGE, z1: 144 },
  };
}
