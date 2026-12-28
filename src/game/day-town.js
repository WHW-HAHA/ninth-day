// Daylight look, part 2: what the desert town has that the rainy one does not. Everything here is scenery: footprints, heights and collision come from layout.js untouched.
// The parts themselves (roof things, balconies, palms, kerb clutter, the stall) are made in src/art/make/town-day.js.
import * as THREE from 'three';
import { Builder, rng } from '../builder.js';
import { layout as L } from '../shared/layout.js';
import { DAYPAL as P, DU, GROUND_SIZE } from './day.js';
import { M } from './look.js';
import { KERB, dayRoof, dayFront, gateBags, palm, pennant, pyre, shrub, stall } from '../art/make/town-day.js';

export { dayRoof, dayFront, palm, shrub };



/* ---------------- street dressing on the pavements ---------------- */
const nearRoad = (v, roads, pad) => roads.some(([c, w]) => Math.abs(v - c) < w + pad);
export function dressStreets(b, lamps) {
  const R = rng(7171), stalls = [], { BX, BZ, GATES, TOWER: T } = L, busy = [];
  const clear = (x, z, r) => !busy.some(o => Math.hypot(o[0] - x, o[1] - z) < o[2] + r); for (const l of lamps) busy.push([l.foot?.[0] ?? l.p[0], l.foot?.[1] ?? l.p[2], 1.3]); for (const q of L.zones) busy.push([...q.relay, 4.5]);
  const palms = (x, z, s) => { if (!clear(x, z, 1)) return; palm(b, R, x, z, s); busy.push([x, z, 1.1]); };
  BX.forEach(([x0, x1], i) => BZ.forEach(([z0, z1], j) => {
    const park = i === L.PARK[0] && j === L.PARK[1], core = L.zoneAt((x0 + x1) / 2, (z0 + z1) / 2) === L.CORE_ZONE;
    // each side of a block: [along x?, start, end, line, facing]
    for (const [ew, a, c, line, ry] of [[1, x0, x1, z1, 0], [1, x0, x1, z0, Math.PI], [0, z0, z1, x1, Math.PI / 2], [0, z0, z1, x0, -Math.PI / 2]]) {
      const inn = ry === 0 || ry === Math.PI / 2 ? -1 : 1; if (Math.abs(line) > 196) continue;
      for (let u = a + 9 + R() * 8; u < c - 7; u += R.range(19, 30)) palms(ew ? u : line + inn * 1.1, ew ? line + inn * 1.1 : u, 0.92);
      if (R() < (core ? 0.9 : park ? 0.3 : 0.52)) { const n = 3 + Math.floor(R() * 5), s0 = a + 6 + R() * Math.max(0, c - a - 12 - n * 3.1); for (let k = 0; k < n; k++) { const u = s0 + k * 3.1, x = ew ? u : line + inn * 1.75, z = ew ? line + inn * 1.75 : u; if (u > c - 6 || !clear(x, z, 1.5) || GATES.some(g => Math.hypot(x - g.x, z - g.z) < 24) || Math.hypot(x - T.x, z - T.z) < 32 || Math.abs(x) > 181 || z < -181) continue; stalls.push({ x, z, ry: ry + R.range(-.06, .06), c: Math.floor(R() * 5) }); busy.push([x, z, 1.7]); } }
      // things left standing against the kerb
      for (let u = a + 4; u < c - 4; u += R.range(9, 22)) { const x = ew ? u : line + inn * R.range(0.8, 2.6), z = ew ? line + inn * R.range(0.8, 2.6) : u; if (!clear(x, z, 1)) continue; busy.push([x, z, 1]); const r = R(); b.push(x, 0.19, z, R() * 3);
        KERB[r < 0.4 ? 'crates' : r < 0.62 ? 'drums' : r < 0.8 ? 'bags' : 'rubble'](b, R); b.pop(); }
    }
    if (core) for (let gx = x0 + 9; gx < x1 - 8; gx += 5.2) for (let gz = z0 + 9; gz < z1 - 8; gz += 6.4) { const far = Math.hypot(gx - T.x, gz - T.z); if (far < 46 || (i + j) % 2 || !clear(gx, gz, 1.8) || R() < 0.12) continue; stalls.push({ x: gx, z: gz, ry: R.range(-.05, .05), c: Math.floor(R() * 5) }); busy.push([gx, gz, 1.8]); }
  }));
  // sandbag walls either side of a gate, on the pavement so the lane stays free
  for (const g of GATES) for (const s of [-1, 1]) { const w = g.half + 2.4, x = g.x - g.d[0] * 9 + Math.abs(g.d[1]) * s * w, z = g.z - g.d[1] * 9 + Math.abs(g.d[0]) * s * w; if (!L.walkable(x, z) || g.side === 'S') continue; b.push(x, 0.19, z, g.d[0] ? Math.PI / 2 : 0); gateBags(b, R, g.d[1]); b.pop(); }
  // a pennant on every relay mast corner: whose block this is
  for (const q of L.zones) { pennant(b, ...q.relay); }
  return stalls;
}
/** Burnt-out things under the smoke columns, beyond the line. */
export const PYRES = [[-34, -238, 1], [31, -266, 1.25], [101, -236, 0.9], [236, -38, 1.1], [246, 36, 0.9], [232, 100, 0.8], [-238, 40, 1.1], [-252, -108, 1.2], [-104, 176, 1], [22, 196, 1.2], [112, 182, 0.85]];
export function pyres(b) { const R = rng(5); for (const [x, z, s] of PYRES) { b.push(x, 0, z, R() * 3, 0, 0, s); pyre(b, R); b.pop(); } }

/* ---------------- market stalls: instanced, and a vehicle flattens them ---------------- */
const STRIPE = ['#b8382a', '#2c6598', '#3b7d4a', '#c8912f', '#c9c0a8'];
export function createMarket(scene, list) {
  const b = new Builder(); stall(b, rng(99));
  const n = list.length, meshes = Object.keys(b.parts).map(cls => { const m = new THREE.InstancedMesh(b.geometry(cls), M[cls === 'dye' ? 'cloth' : cls], n); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return [cls, m]; }), o = new THREE.Object3D(), col = new THREE.Color();
  const put = i => { const c = list[i]; o.position.set(c.x, 0.19, c.z); o.rotation.set(c.flat ? 0.05 : 0, c.ry + (c.flat ? 0.35 : 0), c.flat ? -0.06 : 0); o.scale.set(c.flat ? 1.18 : 1, c.flat ? 0.10 : 1, c.flat ? 1.15 : 1); o.updateMatrix(); for (const [, m] of meshes) { m.setMatrixAt(i, o.matrix); m.instanceMatrix.needsUpdate = true; } };
  list.forEach((c, i) => { meshes.find(q => q[0] === 'dye')[1].setColorAt(i, col.set(STRIPE[c.c % STRIPE.length])); put(i); });
  return { list, crush(x, z, r) { let hit = null; for (let i = 0; i < n; i++) { const c = list[i]; if (c.flat) continue; const dx = c.x - x, dz = c.z - z, q = r + 1.0; if (dx * dx + dz * dz < q * q) { c.flat = true; put(i); hit = c; } } return hit; }, reset() { list.forEach((c, i) => { if (c.flat) { c.flat = false; put(i); } }); } };
}

/** Once at load, 1 m a pixel. r: near a wall (dirt and shade collect there), g: this is a road, b: how close to the kerb. */
export function bakeGround(houses) {
  const n = GROUND_SIZE, H = n / 2, wall = new Float32Array(n * n), tmp = new Float32Array(n * n), a = new Uint8Array(n * n * 4), cl = v => Math.max(0, Math.min(n, Math.round(v + H)));
  for (const [x0, x1, z0, z1] of houses) for (let z = cl(z0); z < cl(z1); z++) wall.fill(1, z * n + cl(x0), z * n + cl(x1));
  const blur = (src, dst, step, r) => { const k = 1 / (2 * r + 1); for (let i = 0; i < n; i++) { let s = 0; const at = q => src[step === 1 ? i * n + q : q * n + i]; for (let q = 0; q < r; q++) s += at(q); for (let q = 0; q < n; q++) { if (q + r < n) s += at(q + r); if (q - r - 1 >= 0) s -= at(q - r - 1); dst[step === 1 ? i * n + q : q * n + i] = s * k; } } };
  blur(wall, tmp, 1, 2); blur(tmp, wall, n, 2); blur(wall, tmp, 1, 1); blur(tmp, wall, n, 1);
  const road = (v, list) => { let best = 9; for (const [c, w] of list) best = Math.min(best, Math.abs(v - c) / w); return best; }, cx = [], cz = []; for (let i = 0; i < n; i++) { cx.push(road(i + 0.5 - H, L.RV)); cz.push(road(i + 0.5 - H, L.RH)); }
  for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) { const o = (z * n + x) * 4, q = Math.min(cx[x], cz[z]), Z = z - H; a[o] = Math.min(255, wall[z * n + x] * 255); a[o + 1] = q < 1.04 && (Z < 116 || cx[x] < 1.04) ? 255 : 0; a[o + 2] = Math.min(1, q) ** 2 * 255; a[o + 3] = 255; }
  const t = new THREE.DataTexture(a, n, n); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; DU.tGround.value = t;
}
