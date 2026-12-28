// Street lamps and trees that go down when something heavy drives over them (layout.props: the rules let everything pass).
// world.js has already drawn them, melted into big street tiles. This finds the triangles of each one there, and turns just those over when it is hit; nothing new is drawn.
// Has to be made before the first picture: the tiles let go of their data once it is on the graphics card.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { UNITS } from '../shared/constants.js';
import { STYLES } from '../styles.js';
import { M } from './look.js';
import { groundY } from './world.js';
import { SPARK, DUST } from './fx.js';

const { sin, cos, hypot, min, max } = Math, FALL = 0.55, TRUNKS = [STYLES.A.pal.trunk, '#7d6244', '#8a6f50', '#735a3f'];

export function createProps(scene, { fx }) {
  const t0 = performance.now();
  const items = L.props.filter(p => p.type === 'lamp').map(p => ({ ...p, tris: [], t: -1, dx: 0, dz: 1 })), lamps = items.length, tiles = scene.children.filter(o => o.isMesh && !o.isInstancedMesh && o.geometry.attributes.position?.array && o.geometry.attributes.color && !o.geometry.index), of = m => tiles.filter(o => o.material === m);
  const near = new Map(), key = (x, z) => Math.floor(x / 8) * 4096 + Math.floor(z / 8), file = (o, r) => { for (let a = Math.floor((o.x - r) / 8); a <= Math.floor((o.x + r) / 8); a++) for (let b = Math.floor((o.z - r) / 8); b <= Math.floor((o.z + r) / 8); b++) { const k = a * 4096 + b; near.has(k) ? near.get(k).push(o) : near.set(k, [o]); } };
  const each = (mesh, f) => { const p = mesh.geometry.attributes.position.array; for (let i = 0; i < p.length; i += 9) f((p[i] + p[i + 3] + p[i + 6]) / 3, (p[i + 1] + p[i + 4] + p[i + 7]) / 3, (p[i + 2] + p[i + 5] + p[i + 8]) / 3, i); };
  const take = (o, mesh, i) => { let r = o.tris[o.tris.length - 1]; if (r?.mesh === mesh && r.end === i) r.end = i + 9; else o.tris.push({ mesh, start: i, end: i + 9 }); };
  // lamps: whatever lies inside the narrow outline of one, in its own directions
  for (const o of items) file(o, 3); for (const m of [M.metal, M.glow, M.glass]) for (const mesh of of(m)) each(mesh, (x, y, z, i) => { if (y > 7.9 || y < -0.1) return; for (const o of near.get(key(x, z)) ?? []) { const dx = x - o.x, dz = z - o.z, a = dx * cos(o.ry) - dz * sin(o.ry), b = dx * sin(o.ry) + dz * cos(o.ry); if (Math.abs(a) < 0.3 && b > -0.3 && b < (y > 6.9 ? 2.95 : 0.3)) { take(o, mesh, i); break; } } });
  // trees: trunks are known by their colour, the leaves belong to the nearest trunk
  near.clear(); const wood = TRUNKS.map(c => new THREE.Color(c)), soft = of(M.soft), trunk = (mesh, i) => { const c = mesh.geometry.attributes.color.array; const k = i / 3 * 4, q = 65535; return wood.some(w => Math.abs(c[k] / q - w.r) + Math.abs(c[k + 1] / q - w.g) + Math.abs(c[k + 2] / q - w.b) < 0.002); }, tree = (x, z, r) => { let b = null, bd = r; for (const o of near.get(key(x, z)) ?? []) { const d = hypot(x - o.x, z - o.z); if (d < bd) { bd = d; b = o; } } return b; };
  for (const mesh of soft) each(mesh, (x, y, z, i) => { if (y < 1.1 && trunk(mesh, i) && !tree(x, z, 0.8)) { const o = { type: 'tree', x, z, ry: 0, r: 0.7, tris: [], t: -1, dx: 0, dz: 1 }; items.push(o); file(o, 5); } });
  for (const mesh of soft) each(mesh, (x, y, z, i) => { if (y < 11 && trunk(mesh, i)) { const o = tree(x, z, 1.6); if (o) take(o, mesh, i); } }); for (const mesh of of(M.leaf)) each(mesh, (x, y, z, i) => { if (y < 1.6) return; const o = tree(x, z, 4.6); if (o) take(o, mesh, i); });
  // (positions are 3 floats a corner; normals and colours 4 small whole numbers)
  // keep a copy of these triangles; the tiles themselves may forget their data
  let bytes = 0; for (const o of items) for (const r of o.tris) { const A = r.mesh.geometry.attributes; r.p = A.position.array.slice(r.start, r.end); r.n = A.normal.array.slice(r.start / 3 * 4, r.end / 3 * 4); bytes += r.p.byteLength + r.n.byteLength; }
  const beams = scene.children.filter(o => o.geometry?.attributes.ip && o.geometry.attributes.aZ).map(o => o.geometry.attributes.ip);                     // light cones and wet reflections, one entry per lamp
  for (const o of items.slice(0, lamps)) { const hx = o.x + sin(o.ry) * 2.3, hz = o.z + cos(o.ry) * 2.3; o.beams = beams.flatMap(a => { const l = []; for (let i = 0; i < a.count; i++) if (hypot(a.getX(i) - hx, a.getZ(i) - hz) < 0.4) l.push([a, i, a.getY(i)]); return l; }); }
  const moving = new Set(), hash = new Map(); items.forEach(o => { const k = L.cellOf(o.x, o.z); hash.has(k) ? hash.get(k).push(o) : hash.set(k, [o]); });

  /** A tile that has let go of its data gets an empty sheet to write on: only the parts that change are ever sent. */
  const data = (a, Type) => { a.onUploadCallback = () => {}; return a.array ??= new Type(a.count * a.itemSize); };
  /** Writes one at angle a (0 upright … about 1.5 flat), squeezed to `flat` of its height. */
  function lay(o, a, flat) {
    const c = cos(a), s = sin(a), { x, z, dx, dz } = o, g = groundY(x, z); for (const r of o.tris) { const A = r.mesh.geometry.attributes, P = data(A.position, Float32Array), N = data(A.normal, Int8Array);
      for (let i = 0; i < r.p.length; i += 3) { const px = r.p[i] - x, py = r.p[i + 1] - g, pz = r.p[i + 2] - z, f = px * dx + pz * dz, q = f * c + py * s, y = py * c - f * s, k = r.start + i, j = i / 3 * 4, m = k / 3 * 4, nx = r.n[j], ny = r.n[j + 1], nz = r.n[j + 2], nf = nx * dx + nz * dz, e = nf * c + ny * s; P[k] = x + px + (q - f) * dx; P[k + 1] = a ? g + max(0.04, (y + 0.12 * s) * flat) : r.p[i + 1]; P[k + 2] = z + pz + (q - f) * dz; N[m] = nx + (e - nf) * dx; N[m + 1] = ny * c - nf * s; N[m + 2] = nz + (e - nf) * dz; }
      A.position.addUpdateRange(r.start, r.end - r.start); A.normal.addUpdateRange(r.start / 3 * 4, (r.end - r.start) / 3 * 4); A.position.needsUpdate = A.normal.needsUpdate = true; }
  }
  function knock(o, dx, dz, t) {
    if (o.t >= 0) return; const l = hypot(dx, dz) || 1; o.dx = dx / l; o.dz = dz / l; o.t = t; moving.add(o); for (const [a, i] of o.beams ?? []) { a.setY(i, -500); a.needsUpdate = true; }
    if (o.type === 'lamp') for (let i = 0; i < 10; i++) fx.put(SPARK, o.x, 0.6 + Math.random() * 5, o.z, (Math.random() - 0.5) * 9, 3 + Math.random() * 5, (Math.random() - 0.5) * 9, 0.6, 0.05, 0.05, 2.8, 1.7, 0.7, -18, 0.4); for (let i = 0; i < 5; i++) fx.put(DUST, o.x + o.dx * i, 0.6, o.z + o.dz * i, (Math.random() - 0.5) * 3, 0.8, (Math.random() - 0.5) * 3, 1.3, 0.8, 2.8, 0.34, 0.33, 0.3, 0, 2, 0.3); self.onFall?.();
  }
  /** Everything within r of a place goes down, away from it or along (dx, dz). */
  function hit(x, z, r, t, dx, dz) { const n = Math.ceil((r + 1) / 4); for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) for (const o of hash.get(L.cellOf(x + i * 4, z + j * 4)) ?? []) if (o.t < 0 && hypot(o.x - x, o.z - z) < r + o.r) knock(o, dx ?? o.x - x, dz ?? o.z - z, t); }
  const self = {
    items, onFall: null, hit, bytes, ms: 0,
    frame(dt, t, units, foes) {
      for (const u of units) if ((u.kind === 'anvil' || u.kind === 'rain') && u.speed > 0.5 && u.rig.downT < 0) hit(u.x, u.z, UNITS[u.kind].r * 0.95, t, u.vx, u.vz); for (const f of foes.values()) if (f.type === 'boss') hit(f.x, f.z, 5, t);
      for (const o of moving) { const q = min(1, (t - o.t) / FALL), a = q < 1 ? 1.5 * q * q : 1.5, flat = 1 - (o.type === 'tree' ? 0.62 : 0.4) * max(0, (q - 0.55) / 0.45); lay(o, a, flat); if (q >= 1) { moving.delete(o); self.onFall?.(); } }
    },
    reset() { moving.clear(); for (const o of items) if (o.t >= 0) { o.t = -1; lay(o, 0, 1); for (const [a, i, y] of o.beams ?? []) { a.setY(i, y); a.needsUpdate = true; } } self.onFall?.(); },
  };
  self.ms = performance.now() - t0; window.__props = self; return self;
}
