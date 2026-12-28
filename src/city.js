// The test block: one main street (along x), one cross street, a plaza on the camera side.
// Everything is seeded, so all three styles show exactly the same layout.
import { rng } from './builder.js';

export const BOUND = { x0: -46, x1: 84, z0: -44, z1: 44 };   // the playable tile (style B shows it as a cut-out slab)
const ROAD = 7, WALK = 11, CX0 = 26, CX1 = 38;                // road half width, building line, cross street edges

function windows(b, P, R, w, h, floors, fh, lit, shop) {
  // facade in local space: x along the wall, z = 0 is the wall plane, facing +z
  const bays = Math.max(2, Math.floor((w - 1) / 2.7)), step = (w - 0.8) / bays;
  for (let f = shop ? 1 : 0; f < floors; f++) for (let i = 0; i < bays; i++) {
    const x = -w / 2 + 0.4 + step * (i + 0.5), y = f * fh + 1.0;
    b.box('wall', P.trim, x, y - 0.12, 0, 1.55, 1.95, 0.16);
    const on = R() < lit;
    b.box(on ? 'glow' : 'glass', on ? R.pick(P.lit) : P.glass, x, y, 0.03, 1.22, 1.65, 0.16);
    b.box('wall', P.trim, x, y + 0.78, 0.06, 1.22, 0.08, 0.16);
    b.box('wall', P.trim, x, y - 0.2, 0.1, 1.8, 0.13, 0.36);
    const r = R();
    if (r < 0.16) { b.box('metal', P.metal, x, y - 0.75, 0.3, 0.95, 0.55, 0.5); b.add('metal', 'cyl', P.dark, x, y - 0.48, 0.54, 0.4, 0.04, 0.4, 0, Math.PI / 2); }
    else if (r < 0.3) for (const s of [-1, 1]) b.box('wall', P.shutter, x + s * 0.98, y, 0.08, 0.5, 1.65, 0.08);
    else if (r < 0.36 && f > 0) {
      b.box('wall', P.trim, x, y - 0.5, 0.6, 2.3, 0.14, 1.2);
      for (let k = -4; k <= 4; k++) b.box('metal', P.dark, x + k * 0.27, y - 0.36, 1.12, 0.04, 0.85, 0.04);
      b.box('metal', P.dark, x, y + 0.46, 1.12, 2.3, 0.07, 0.07);
    }
  }
  for (let f = 1; f <= floors; f++) b.box('wall', P.trim, 0, f * fh - 0.1, 0, w + 0.1, 0.16, 0.2);
  if (shop) {
    const n = Math.max(1, Math.round(w / 5)), s = w / n;
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + s * (i + 0.5), open = R() < 0.45;
      b.box('wall', P.dark, x, 0, 0, s - 0.7, 2.7, 0.14);
      if (open) { b.box(R() < 0.5 ? 'glow' : 'glass', R.pick(P.lit), x, 0.7, 0.04, s - 1.2, 1.8, 0.14); }
      else for (let k = 0; k < 8; k++) b.box('metal', P.metal, x, 0.12 + k * 0.31, 0.08, s - 1, 0.24, 0.1);
      const col = R.pick(P.awning), m = Math.round((s - 0.6) / 0.6);
      if (R() < 0.75) for (let k = 0; k < m; k++) b.box('cloth', k % 2 ? col : P.white, x - (s - 0.6) / 2 + (k + 0.5) * ((s - 0.6) / m), 2.72, 0.75, (s - 0.6) / m, 0.09, 1.7, 0, 0.32);
      else b.box('glow', R.pick(P.neon), x, 2.85, 0.12, s - 1.2, 0.55, 0.16);
    }
  }
}

export function roof(b, P, R, w, d, h) {
  b.box('wall', P.roof, 0, h, 0, w - 0.3, 0.1, d - 0.3);
  for (const s of [-1, 1]) {
    b.box('wall', P.trim, 0, h, s * (d / 2 - 0.15), w + 0.2, 0.85, 0.34);
    b.box('wall', P.trim, s * (w / 2 - 0.15), h, 0, 0.34, 0.85, d + 0.2);
  }
  const n = 2 + Math.floor(w * d / 60);
  for (let i = 0; i < n; i++) {
    const x = R.range(-w / 2 + 1.8, w / 2 - 1.8), z = R.range(-d / 2 + 1.8, d / 2 - 1.8), r = R();
    if (r < 0.3) { b.add('metal', 'cyl', R.pick([P.tank, P.metal]), x, h + 0.7, z, 1.9, 1.9, 1.9); b.add('metal', 'cone', P.dark, x, h + 2.6, z, 2.1, 0.6, 2.1); for (const [a, c] of [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]]) b.box('metal', P.dark, x + a, h, z + c, 0.12, 0.8, 0.12); }
    else if (r < 0.6) { b.box('metal', P.metal, x, h + 0.1, z, 1.7, 1.0, 1.2, R() * 0.3); b.add('metal', 'cyl', P.dark, x, h + 1.1, z, 0.9, 0.08, 0.9); }
    else if (r < 0.75) { b.box('wall', P.walls[1], x, h, z, 2.8, 2.5, 2.6); b.box('wall', P.trim, x, h + 2.5, z, 3.1, 0.16, 2.9); b.box('metal', P.dark, x, h, z + 1.32, 0.9, 1.9, 0.06); }
    else if (r < 0.88) { b.box('metal', P.solar, x, h + 0.5, z, 2.6, 0.08, 1.5, 0, 0.45); }
    else { b.box('metal', P.dark, x, h, z, 0.08, 3.4, 0.08); for (let k = 0; k < 4; k++) b.box('metal', P.dark, x, h + 1.8 + k * 0.4, z, 1.3 - k * 0.2, 0.04, 0.04); }
  }
}

function building(b, P, R, x0, x1, z0, z1, floors, o = {}) {
  const w = x1 - x0, d = z1 - z0, fh = 3.2, h = floors * fh, col = o.col ?? R.pick(P.walls), lit = o.lit ?? P.litRate;
  b.push((x0 + x1) / 2, 0, (z0 + z1) / 2);
  b.box('wall', col, 0, 0, 0, w, h, d);
  b.box('wall', P.concrete, 0, 0, 0, w + 0.24, 0.6, d + 0.24);
  const sides = [[0, d / 2, 0, w], [0, -d / 2, Math.PI, w], [w / 2, 0, Math.PI / 2, d], [-w / 2, 0, -Math.PI / 2, d]];
  sides.forEach(([x, z, ry, len], i) => { if (o.sides && !o.sides.includes(i)) return; b.push(x, 0, z, ry); windows(b, P, R, len, h, floors, fh, lit, o.shop?.includes(i)); b.pop(); });
  roof(b, P, R, w, d, h);
  b.pop();
}

// The corner building with its near corner blown off: floor slabs, broken wall cells, bent rebar
function ruin(b, P, R, x0, x1, z0, z1, floors) {
  const fh = 3.2, c = 1.6, nx = Math.round((x1 - x0) / c), nz = Math.round((z1 - z0) / c), col = P.walls[0];
  const gone = (x, y, z) => { const dx = (x - x1) / 12.5, dy = (y - floors * fh) / 11.5, dz = (z - z1) / 15; return dx * dx + dy * dy + dz * dz < 1 + (R() - 0.5) * 0.35; };
  const wallCell = (x, z, along, f, i) => {
    for (let k = 0; k < 2; k++) {
      const y = f * fh + k * fh / 2; if (gone(x, y + 0.8, z)) continue;
      const sx = along ? c : 0.4, sz = along ? 0.4 : c;
      if (i % 2 && k === 0) { b.box('wall', col, x, y, z, sx, 0.9, sz); b.box('glass', P.glass, x, y + 0.9, z, along ? c : 0.12, 0.75, along ? 0.12 : c); }
      else if (i % 2 && k === 1) { b.box('wall', col, x, y + 0.7, z, sx, 0.9, sz); b.box('glass', P.glass, x, y, z, along ? c : 0.12, 0.7, along ? 0.12 : c); }
      else b.box('wall', col, x, y, z, sx, fh / 2, sz);
    }
  };
  for (let f = 0; f < floors; f++) {
    for (let i = 0; i < nx; i++) { wallCell(x0 + (i + 0.5) * c, z1 - 0.2, true, f, i); wallCell(x0 + (i + 0.5) * c, z0 + 0.2, true, f, i); }
    for (let i = 0; i < nz; i++) { wallCell(x1 - 0.2, z0 + (i + 0.5) * c, false, f, i); wallCell(x0 + 0.2, z0 + (i + 0.5) * c, false, f, i); }
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const x = x0 + (i + 0.5) * c, z = z0 + (j + 0.5) * c, y = (f + 1) * fh - 0.25;
      if (gone(x, y - 1.5, z)) { if (!gone(x, y - 1.5, z) && R() < 0.8) b.bar('metal', P.rust, [x, y, z], [x + R.range(0.5, 1.6), y - R.range(0, 0.9), z + R.range(0.3, 1.2)], 0.035); continue; }
      b.box('wall', f === floors - 1 ? P.roof : P.concrete, x, y, z, c, 0.25, c);
      if (f < floors - 1 && R() < 0.09) b.box('cloth', R.pick(P.awning), x, y + 0.25, z, 1.1, 0.7, 0.8, R() * 3);
    }
    if (f) b.box('wall', P.walls[2], (x0 + x1) / 2 - 2, f * fh, (z0 + z1) / 2, 0.2, fh - 0.25, z1 - z0 - 1);
  }
  rubble(b, P, R, x1 - 0.5, z1 + 0.5, 7.5, 260, 2.6);
}

export function rubble(b, P, R, cx, cz, rad, n, height) {
  for (let i = 0; i < n; i++) {
    const a = R() * 6.28, r = rad * Math.pow(R(), 0.65), s = R.range(0.2, 1) * (1.25 - r / rad * 0.7), y = Math.max(0, height * (1 - r / rad) * R());
    b.box('wall', R.pick(P.rubble), cx + Math.cos(a) * r, y, cz + Math.sin(a) * r, s * 1.5, s * 0.55, s, R() * 3, R.range(-.5, .5), R.range(-.5, .5));
  }
}

export function car(b, P, R, x, z, ry, o = {}) {
  const col = o.col ?? R.pick(P.cars);
  b.push(x, o.y ?? 0, z, ry, o.rx ?? 0, o.rz ?? 0);
  b.box('metal', col, 0, 0.42, 0, 1.85, 0.62, 4.3); b.add('metal', 'hull', col, 0, 1.02, -0.25, 1.72, 0.66, 2.6);
  b.add('glass', 'hull', P.glass, 0, 1.08, -0.25, 1.76, 0.5, 2.5); b.box('metal', P.dark, 0, 0.36, 0, 1.9, 0.2, 4.4);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.add('soft', 'cyl', P.tyre, sx * 0.72, 0.36, sz * 1.35, 0.72, 0.26, 0.72, 0, 0, -sx * Math.PI / 2);
  for (const sx of [-1, 1]) { b.box('glass', P.white, sx * 0.65, 0.66, 2.13, 0.36, 0.18, 0.08); b.box('glass', P.tail, sx * 0.65, 0.68, -2.13, 0.36, 0.16, 0.08); }
  b.pop();
}

export function lamp(b, P, x, z, ry, on, out) {
  b.push(x, 0, z, ry);
  b.add('metal', 'cyl6', P.dark, 0, 0, 0, 0.5, 0.5, 0.5); b.add('metal', 'cyl6', P.dark, 0, 0, 0, 0.17, 7.2, 0.17);
  b.bar('metal', P.dark, [0, 7.1, 0], [0, 7.5, 2.1], 0.07);
  b.box('metal', P.dark, 0, 7.42, 2.3, 0.42, 0.16, 1.0); b.box(on ? 'glow' : 'glass', on ? P.lamp : P.glass, 0, 7.34, 2.3, 0.32, 0.09, 0.8);
  b.pop();
  if (on) out.push([x + Math.sin(ry) * 2.3, 7.3, z + Math.cos(ry) * 2.3]);
}

export function tree(b, P, R, x, z, s) {
  b.add('soft', 'taper', P.trunk, x, 0, z, 0.5 * s, 2.6 * s, 0.5 * s);
  for (let i = 0; i < 9; i++) { const a = R() * 6.28, r = R.range(0, 1.2) * s; b.add('leaf', 'rock', R.pick(P.leaf), x + Math.cos(a) * r, (2.7 + R() * 1.9) * s, z + Math.sin(a) * r, R.range(1.3, 2.1) * s, R.range(1.1, 1.6) * s, R.range(1.3, 2.1) * s, R() * 3); }
}

export function sandbags(b, P, R, x, z, ry, len, rows) {
  b.push(x, 0, z, ry);
  for (let r = 0; r < rows; r++) for (let i = 0; i < len; i++) b.add('soft', 'ball', R.pick(P.sand), (i - len / 2 + (r % 2 ? 0.5 : 0)) * 0.78, 0.2 + r * 0.32, R.range(-.05, .05), 0.9, 0.42, 0.55, R.range(-.12, .12));
  b.pop();
}

export function buildCity(b, P, { outer }) {
  const R = rng(20261228), lamps = [], { x0, x1, z0, z1 } = BOUND, ex = outer ? 130 : 0;
  // ground
  b.box('ground', P.asphalt, (x0 + x1) / 2, -0.5, 0, x1 - x0 + ex * 2, 0.5, z1 - z0 + ex * 2);
  const walk = (a, c, e, f, col = P.side) => { b.box('ground', P.curb, (a + c) / 2, 0, (e + f) / 2, c - a, 0.17, f - e); b.box('ground', col, (a + c) / 2, 0.02, (e + f) / 2, c - a - 0.36, 0.17, f - e - 0.36); };
  const X0 = x0 - ex, X1 = x1 + ex, Z0 = z0 - ex, Z1 = z1 + ex;
  walk(X0, CX0 - 0, Z0, -ROAD); walk(CX1, X1, Z0, -ROAD); walk(CX1, X1, ROAD, Z1); walk(X0, CX0, ROAD, Z1, P.paving);
  // paving joints on the plaza
  for (let x = -30; x < CX0 - 1; x += 2) b.box('ground', P.joint, x, 0.185, 25.6, 0.07, 0.012, 36);
  for (let z = 8.5; z < 43; z += 2) b.box('ground', P.joint, -2.5, 0.185, z, 56, 0.012, 0.07);
  // road paint
  for (let x = X0; x < X1; x += 5) if (x < CX0 - 7 || x > CX1 + 4) b.box('ground', P.lane, x, 0, 0, 2.4, 0.02, 0.18);
  for (let z = Z0; z < Z1; z += 5) if (Math.abs(z) > 12) b.box('ground', P.lane, (CX0 + CX1) / 2, 0, z, 0.18, 0.02, 2.4);
  for (let i = -6; i <= 6; i++) { b.box('ground', P.lane, CX0 - 2.6, 0, i, 2.6, 0.022, 0.5); b.box('ground', P.lane, CX1 + 2.6, 0, i, 2.6, 0.022, 0.5); }
  for (let i = -5; i <= 5; i++) for (const s of [-1, 1]) b.box('ground', P.lane, (CX0 + CX1) / 2 + i, 0, s * (ROAD + 2.4), 0.5, 0.022, 2.6);
  for (let i = 0; i < 26; i++) b.box('ground', P.patch, R.range(x0 + 3, x1 - 3), 0, R.range(-6, 6), R.range(1, 4), 0.012, R.range(0.8, 2.4), R.range(-.1, .1));
  for (const [x, z] of [[-24, 3], [-6, -3.4], [50, 3]]) b.add('ground', 'cyl', P.dark, x, 0, z, 1.1, 0.025, 1.1);

  // north side of the main street
  building(b, P, R, -46, -31, -27, -WALK, 4, { shop: [0], col: P.walls[3] });
  building(b, P, R, -30, -17, -26, -WALK, 3, { shop: [0], col: P.walls[1] });
  building(b, P, R, -16.4, 5, -28, -WALK, 5, { shop: [0], col: P.walls[4] });
  ruin(b, P, R, 6.4, 22.4, -27, -WALK, 4);
  building(b, P, R, 42, 57, -27, -WALK, 5, { shop: [0, 3], col: P.walls[2] });
  building(b, P, R, 58, 70, -25, -WALK, 3, { shop: [0], col: P.walls[0] });
  building(b, P, R, 71, 84, -27, -WALK, 4, { shop: [0], col: P.walls[5] });
  // second row
  for (const [a, c, f] of [[-46, -28, 3], [-26, -8, 4], [-6, 12, 3], [13, 22, 5], [42, 60, 3], [62, 84, 4]]) building(b, P, R, a, c, -44, -30, f);
  // south side: only beyond the cross street, low enough not to hide the fight
  building(b, P, R, 42, 56, WALK, 25, 2, { shop: [1, 3], col: P.walls[5] });
  building(b, P, R, 57.5, 70, WALK, 24, 3, { shop: [1], col: P.walls[1] });
  building(b, P, R, 71, 84, WALK, 26, 2, { shop: [1], col: P.walls[3] });
  building(b, P, R, 42, 62, 28, 44, 3); building(b, P, R, 64, 84, 28, 44, 2);
  building(b, P, R, -46, -32, 16, 32, 2, { shop: [1, 2], col: P.walls[2] });
  // the big vertical sign gives the corner a landmark
  b.push(5.6, 0, -10.2); b.box('metal', P.dark, 0, 7, 0, 0.5, 9.4, 1.6); P.sign.forEach((c, i) => b.box('glow', c, 0, 7.4 + i * 1.75, 0, 0.62, 1.35, 1.2)); b.pop();
  if (outer) for (let i = -3; i < 9; i++) for (let j = -5; j < 6; j++) {
    const a = -110 + i * 24 + 60, e = j * 20 - 6, B = [a, a + R.range(14, 20), e, e + R.range(12, 16)];
    if (B[1] > x0 - 1 && B[0] < x1 + 1 && B[3] > z0 - 1 && B[2] < z1 + 1) continue;
    if ((B[3] > -WALK && B[2] < WALK) || (B[1] > CX0 - 4 && B[0] < CX1 + 4)) continue;
    building(b, P, R, ...B, 2 + Math.floor(R() * 4));
  }

  // plaza: kiosk, fountain, trees, benches
  b.push(8, 0.18, 33); b.box('wall', P.walls[5], 0, 0, 0, 8, 3, 5); b.box('wall', P.trim, 0, 3, 0, 9.4, 0.3, 6.4); for (let k = 0; k < 14; k++) b.box('cloth', k % 2 ? P.awning[0] : P.white, -4.3 + k * 0.66, 2.75, -3.6, 0.66, 0.08, 2, 0, -0.3); b.box('glow', P.lit[0], 0, 1.1, -2.5, 5.5, 1.3, 0.12); b.pop();
  b.push(-8, 0.18, 24); b.add('wall', 'cyl', P.concrete, 0, 0, 0, 8, 0.7, 8); b.add('glass', 'cyl', P.water, 0, 0.62, 0, 7.2, 0.12, 7.2); b.add('wall', 'cyl', P.concrete, 0, 0.5, 0, 1.6, 2.2, 1.6); b.add('wall', 'cyl', P.trim, 0, 2.6, 0, 3.2, 0.3, 3.2); b.pop();
  for (const [x, z, s] of [[-19, 13.5, 1.1], [-25, 19.5, 0.95], [18, 14, 1.05], [21.5, 24, 1.2], [-20, 31, 1.2], [-3, 36, 1.1], [18, 36, 1.0], [-27, 13, 0.9]]) { b.box('wall', P.concrete, x, 0.15, z, 2, 0.4, 2); tree(b, P, R, x, z, s); }
  for (const [x, z] of [[-14, 17.5], [1, 17.5], [12, 24]]) { b.box('soft', P.wood, x, 0.62, z, 2.2, 0.1, 0.6); b.box('soft', P.wood, x, 0.9, z + 0.32, 2.2, 0.45, 0.08); b.box('metal', P.dark, x - 0.8, 0.18, z, 0.1, 0.45, 0.5); b.box('metal', P.dark, x + 0.8, 0.18, z, 0.1, 0.45, 0.5); }

  // cafe terrace between the kiosk and the road
  for (const [x, z, c] of [[3, 25.5, 0], [8.5, 23, 1], [13.5, 27.5, 0], [-1, 30, 2], [16.5, 21.5, 2]]) {
    b.add('metal', 'cyl6', P.dark, x, 0.18, z, 0.09, 2.7, 0.09); b.add('cloth', 'cone', P.awning[c], x, 2.3, z, 3.4, 0.75, 3.4); b.add('soft', 'cyl', P.white, x, 0.95, z, 1.2, 0.07, 1.2);
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + x; b.box('soft', P.wood, x + Math.cos(a) * 1.15, 0.18, z + Math.sin(a) * 1.15, 0.45, 0.5, 0.45, a, i === 1 ? 1.4 : 0); }
  }
  // street furniture
  let k = 0;
  for (const x of [-38, -20, -2, 16, 44, 62, 80]) { lamp(b, P, x, -ROAD - 0.7, 0, ![2, 5].includes(k++), lamps); }
  for (const x of [-30, 9, 53, 72]) lamp(b, P, x, ROAD + 0.7, Math.PI, x !== 72, lamps);
  const poles = [-44, -14, 15, 46, 76].map(x => [x, 9, -9.6]);
  for (const [x, y, z] of poles) { b.add('soft', 'cyl6', P.wood, x, 0, z, 0.32, y + 0.6, 0.32); b.box('soft', P.wood, x, y, z, 0.16, 0.18, 2.2); }
  for (let i = 0; i < poles.length - 1; i++) for (const o of [-0.9, 0.9]) { let prev = [poles[i][0], 9.2, -9.6 + o]; for (let s = 1; s <= 8; s++) { const t = s / 8, q = [poles[i][0] + (poles[i + 1][0] - poles[i][0]) * t, 9.2 - Math.sin(t * Math.PI) * 1.3, -9.6 + o]; b.bar('metal', P.dark, prev, q, 0.03); prev = q; } }

  // wrecks the horde has to flow around
  const wrecks = [[13, 4.4, 1.2], [19.5, -4.8, 2.0], [31, 3.6, 0.5], [47, -3.2, 1.75], [55, 4.2, 1.4], [66, -1, 0.9], [34, -16, 0.2], [30, 19, 0.1], [-33, 5.3, 1.57], [-40, -5.2, 1.6]];
  for (const [x, z, r] of wrecks) car(b, P, R, x, z, r);
  car(b, P, R, 1.5, -8.6, 1.4, { rz: 0.5, y: 0.5 });
  // a bus on its side half-blocks the street
  b.push(12, 1.25, -4.2, 0.28, 0, Math.PI / 2 * 0.97); b.box('metal', P.bus, 0, -1.3, 0, 2.5, 2.7, 9.6); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) b.box('glass', P.glass, s * 1.24, 0, -3.8 + i * 1.5, 0.08, 0.95, 1.15); b.box('metal', P.white, 0, -0.45, 0, 2.54, 0.25, 9.62); for (const z of [-3, 3]) for (const s of [-1, 1]) b.add('soft', 'cyl', P.tyre, s * 1.05, -1.3, z, 0.95, 0.3, 0.95, 0, 0, -s * Math.PI / 2); b.pop();

  // the defence line
  sandbags(b, P, R, -11.5, 5.2, Math.PI / 2 + 0.12, 5, 3); sandbags(b, P, R, -10.5, -5.4, Math.PI / 2 - 0.1, 5, 3); sandbags(b, P, R, -8.5, 10.3, Math.PI / 2 - 0.35, 7, 3);
  for (const [x, z, r] of [[-7.4, 7.6, 1.5], [-7.6, -7.5, 1.7], [-9, 14, 1.2]]) { b.push(x, 0, z, r); b.add('wall', 'hull', P.barrier[0], 0, 0, 0, 2.8, 1.05, 0.75); b.box('wall', P.barrier[1], 0, 0.55, 0.27, 2.2, 0.2, 0.16, 0, -0.1); b.pop(); }
  for (const [x, z] of [[-14.6, 6.8], [-15.2, 7.7], [-13.9, 7.9]]) b.box('soft', P.crate, x, 0, z, 0.9, 0.7, 0.7, R());
  b.box('soft', P.crate, -14.8, 0.7, 7.3, 0.9, 0.7, 0.7, 0.4);
  rubble(b, P, R, 24, -2, 5.5, 90, 0.5); rubble(b, P, R, 48, -12, 5, 90, 1.4); rubble(b, P, R, -2, -8, 3, 40, 0.5);
  return { lamps, obstacles: [...wrecks.map(([x, z]) => [x, z, 2.4]), [12, -4.2, 3.4], [14, -3.2, 3], [9.5, -5, 2.6], [22, -10.5, 6.5]] };
}
