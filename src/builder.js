// Collects simple shapes into one vertex-coloured mesh per material class, so a whole city block is a handful of draw calls.
import * as THREE from 'three';

// 每加一个形状都要用到的临时对象，反复用同一份（一座城要加两万多个形状）
const M4 = new THREE.Matrix4(), M3 = new THREE.Matrix3(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3(), QT = new THREE.Quaternion(), EU = new THREE.Euler(), COLS = new Map();
const linear = v => { if (typeof v !== 'string') return new THREE.Color(v); let c = COLS.get(v); if (!c) COLS.set(v, c = new THREE.Color(v)); return c; };
const flat = g => { const n = g.index ? g.toNonIndexed() : g; n.computeVertexNormals(); return n; };
const smooth = g => (g.index ? g.toNonIndexed() : g);
const SHAPES = {
  box: smooth(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)),
  cyl: smooth(new THREE.CylinderGeometry(0.5, 0.5, 1, 14).translate(0, 0.5, 0)),
  cyl6: smooth(new THREE.CylinderGeometry(0.5, 0.5, 1, 6).translate(0, 0.5, 0)),
  taper: smooth(new THREE.CylinderGeometry(0.36, 0.5, 1, 6).translate(0, 0.5, 0)),
  cone: smooth(new THREE.ConeGeometry(0.5, 1, 7).translate(0, 0.5, 0)),
  ball: smooth(new THREE.IcosahedronGeometry(0.5, 2)),
  ball1: smooth(new THREE.IcosahedronGeometry(0.5, 1)), ball0: smooth(new THREE.IcosahedronGeometry(0.54, 0)),
  taper4: smooth(new THREE.CylinderGeometry(0.4, 0.54, 1, 4, 1, true).translate(0, 0.5, 0)),
  rock: flat(new THREE.IcosahedronGeometry(0.5, 1)),
  ring: smooth(new THREE.TorusGeometry(0.5, 0.07, 8, 28).rotateX(Math.PI / 2)),
  ringthin: smooth(new THREE.TorusGeometry(0.5, 0.014, 6, 64).rotateX(Math.PI / 2)),
  // lumpy ball for cotton-wool / drawn smoke
  puff: (() => {
    const g = new THREE.IcosahedronGeometry(0.5, 4), p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = v.clone().normalize(); const n = Math.sin(k.x * 7 + 1) * Math.sin(k.y * 6 + 2) * Math.sin(k.z * 7) + 0.5 * Math.sin(k.x * 13) * Math.sin(k.y * 14 + 1) * Math.sin(k.z * 12 + 2); v.multiplyScalar(1 + n * 0.2); p.setXYZ(i, v.x, v.y, v.z); }
    // shared normals: weld by position so the lumps shade smoothly
    g.computeVertexNormals(); const N = g.attributes.normal, map = new Map(), key = i => [p.getX(i), p.getY(i), p.getZ(i)].map(x => x.toFixed(4)).join();
    for (let i = 0; i < p.count; i++) { const q = map.get(key(i)) ?? new THREE.Vector3(); q.x += N.getX(i); q.y += N.getY(i); q.z += N.getZ(i); map.set(key(i), q); }
    for (let i = 0; i < p.count; i++) { const q = map.get(key(i)).clone().normalize(); N.setXYZ(i, q.x, q.y, q.z); }
    return smooth(g);
  })(),
  // a box whose top is smaller: vehicle hulls, turrets
  hull: (() => {
    const g = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.5) { p.setX(i, p.getX(i) * 0.78); p.setZ(i, p.getZ(i) * 0.8); }
    return flat(g);
  })(),
};

export class Builder {
  // swap: { shape: cheaperShape } for low-detail versions of the same model
  constructor(swap = {}) { this.swap = swap; this.parts = {}; this.stack = [new THREE.Matrix4()]; }
  get top() { return this.stack[this.stack.length - 1]; }
  push(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, s = 1) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(s, s, s));
    this.stack.push(this.top.clone().multiply(m)); return this;
  }
  pop() { this.stack.pop(); return this; }
  // y is the bottom of the shape (except ball / rock / ring, which are centred)
  add(cls, shape, col, x, y, z, sx, sy, sz, ry = 0, rx = 0, rz = 0) {
    const part = (this.parts[cls] ??= { p: [], n: [], c: [] });
    const m = M4.compose(V1.set(x, y, z), QT.setFromEuler(EU.set(rx, ry, rz, 'YXZ')), V2.set(sx, sy, sz)).premultiply(this.top), g = SHAPES[this.swap[shape] ?? shape];
    const nm = M3.getNormalMatrix(m), P = g.attributes.position.array, N = g.attributes.normal.array, v = V3, { r, g: gr, b } = linear(col), { p, n, c } = part;
    for (let i = 0; i < P.length; i += 3) {
      v.set(P[i], P[i + 1], P[i + 2]).applyMatrix4(m); p.push(v.x, v.y, v.z);
      v.set(N[i], N[i + 1], N[i + 2]).applyMatrix3(nm).normalize(); n.push(v.x, v.y, v.z);
      c.push(r, gr, b);
    }
    return this;
  }
  box(cls, col, x, y, z, sx, sy, sz, ry, rx, rz) { return this.add(cls, 'box', col, x, y, z, sx, sy, sz, ry, rx, rz); }
  // a thin bar between two points
  bar(cls, col, a, b, r, shape = 'cyl6') {
    const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), len = d.length();
    const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), 'YXZ');
    return this.add(cls, shape, col, ...a, r * 2, len, r * 2, e.y, e.x, e.z);
  }
  geometry(cls) {
    const q = this.parts[cls]; if (!q) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(q.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(q.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(q.c, 3));
    return g;
  }
}

export function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.range = (lo, hi) => lo + f() * (hi - lo);
  f.pick = arr => arr[Math.floor(f() * arr.length)];
  return f;
}
