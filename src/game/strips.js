// How a big static city stays cheap to draw (C-095). Two things, both invisible in the picture:
// 1. strips(): Builder output as columns of the map, each one mesh a material. The triangles of a column lie in it row by row from north to south, so that the part a camera can see is one unbroken stretch of the list:
//    one draw a column, and only the rows in the picture. Triangles that turn their back on the camera are left out of that list, those that turn their face to the sun out of the list for the shadows (three draws those from the back).
// 2. herd(): many copies of one thing (parked cars, stalls). Only the copies in the picture are handed to the graphics card, and for the shadows only those the map of the sun covers.
import * as THREE from 'three';
import { facing } from './bank.js';

const ROW = 10, BIG = 60, away = facing(38, 80), BOX = new THREE.Box3(), BALL = new THREE.Sphere();
/** The frustum of the sun has parallel sides, that of a camera has not. */
export const dark = { lean: false };      // lean: the map of the sun is small (day-scene.js), so what is thinner than one of its dots throws nothing
/** Lives out here on purpose: made inside strips() it would keep the whole Builder alive, 50 MB. */
function free() { this.array = null; }
const sunny = f => f.planes[0].normal.dot(f.planes[1].normal) < -0.9999;

class Strip extends THREE.Mesh {
  /** rows: { box: six numbers a row, see, cast, lean: where each row begins in the lists of corners of the same name } */
  constructor(g, mat, rows, see, cast, lean) { super(g, mat); Object.assign(this, { rows, see, cast, lean, a: 0, b: 0, sa: 0, sb: 0 }); }
  /** Has to be called before the first picture; until then the triangles lie there plainly, for props.js and src/ruin to read. */
  settle() { this.geometry.setIndex(this.see); }
  intersectsFrustum(f) {
    if (!this.geometry.index) return f.intersectsObject(this);             // a page that never settles it (the asset desk turns its camera round the house) sees all of it, always
    const { box, n, see, cast, lean } = this.rows, sun = sunny(f), from = sun ? dark.lean ? lean : cast : see, loose = this.geometry.attributes.position.version ? 9 : 0;      // something in it has been knocked over (props.js) and may reach into the next row
    const hit = r => { const o = r * 6; if (from[r] === from[r + 1]) return false; BOX.min.set(box[o] - loose, box[o + 1], box[o + 2] - loose); BOX.max.set(box[o + 3] + loose, box[o + 4], box[o + 5] + loose); return f.intersectsBox(BOX); };
    let a = 0, b = n - 1; while (a < n && !hit(a)) a++; if (a === n) return false; while (!hit(b)) b--;
    if (sun) { this.sa = from[a]; this.sb = from[b + 1]; } else this.geometry.setDrawRange(this.a = from[a], (this.b = from[b + 1]) - from[a]); return true;
  }
  /** Triangles it gives the map of the sun, as of the last look (fixed-shadows.js). */
  get shade() { return this.geometry.index ? (this.sb - this.sa) / 3 : this.geometry.attributes.position.count / 3; }
  onBeforeShadow() { const g = this.geometry; if (!g.index) return; g.index = dark.lean ? this.lean : this.cast; g.setDrawRange(this.sa, this.sb - this.sa); }
  onAfterShadow() { const g = this.geometry; if (!g.index) return; g.index = this.see; g.setDrawRange(this.a, this.b - this.a); }
}

/**
 * b: Builder. mats: material of each class. wide: metres of a column, one number or a function of the class (Infinity: a single strip). shade: does this class throw a shadow. suns: directions to every light that ever throws one. thin: metres; triangles narrower than this are left out of the shadows when `dark.lean` is on.
 * falls(cls, x, y, z, r, g, b): is this triangle (its middle, its colour) part of something that can be knocked over? Then it is kept in every list, since lying down it shows other sides than standing.
 * extra(cls, x, y, z): a number 0..255 for each triangle (attribute aZ), or null. Returns the number of triangles.
 */
export function strips(scene, b, { mats, wide = () => 134, shade, suns, thin = 0, extra = () => null, falls = () => false }) {
  let tris = 0;
  for (const cls of Object.keys(b.parts)) {
    const { p, n, c } = b.parts[cls], mat = mats(cls), both = mat.side === THREE.DoubleSide, casts = shade(cls), W = wide(cls), cols = new Map();
    for (let t = 0; t < p.length; t += 9) {
      const x0 = Math.min(p[t], p[t + 3], p[t + 6]), x1 = Math.max(p[t], p[t + 3], p[t + 6]), z0 = Math.min(p[t + 2], p[t + 5], p[t + 8]), z1 = Math.max(p[t + 2], p[t + 5], p[t + 8]), big = x1 - x0 > BIG || z1 - z0 > BIG;      // what reaches across half the map would stretch its row to all of it: a strip of its own
      const k = big ? 'big' : W === Infinity ? 0 : Math.floor((x0 + x1) / 2 / W + 0.5), r = big ? 0 : Math.floor((z0 + z1) / 2 / ROW) + 500; let col = cols.get(k); if (!col) cols.set(k, col = new Map()); let l = col.get(r); if (!l) col.set(r, l = []); l.push(t);
    }
    for (const col of cols.values()) {
      const R = [...col.keys()].sort((u, v) => u - v), N = R.length, count = R.reduce((s, r) => s + col.get(r).length, 0), V = count * 3, gp = new Float32Array(V * 3), gn = new Int8Array(V * 4), gc = new Uint16Array(V * 4), box = new Float32Array(N * 6), rows = { box, n: N, see: new Uint32Array(N + 1), cast: new Uint32Array(N + 1), lean: new Uint32Array(N + 1) }, see = [], cast = [], lean = []; let gz = null, v = 0;
      R.forEach((r, i) => { const o = i * 6; box.set([1e9, 1e9, 1e9, -1e9, -1e9, -1e9], o); rows.see[i] = see.length; rows.cast[i] = cast.length; rows.lean[i] = lean.length;
        for (const t of col.get(r)) {
          const ax = p[t + 3] - p[t], ay = p[t + 4] - p[t + 1], az = p[t + 5] - p[t + 2], bx = p[t + 6] - p[t], by = p[t + 7] - p[t + 1], bz = p[t + 8] - p[t + 2], X = ay * bz - az * by, Y = az * bx - ax * bz, Z = ax * by - ay * bx, e = 1e-3 * Math.hypot(X, Y, Z);
          const mx = (p[t] + p[t + 3] + p[t + 6]) / 3, my = (p[t + 1] + p[t + 4] + p[t + 7]) / 3, mz = (p[t + 2] + p[t + 5] + p[t + 8]) / 3, all = both || falls(cls, mx, my, mz, c[t], c[t + 1], c[t + 2]);
          if (all || !away(X, Y, Z)) see.push(v, v + 1, v + 2); if (casts && (all || suns.some(s => X * s.x + Y * s.y + Z * s.z < e))) { cast.push(v, v + 1, v + 2); if (thin && e > 0 && e * 1e3 > thin * Math.max(Math.hypot(ax, ay, az), Math.hypot(bx, by, bz), Math.hypot(ax - bx, ay - by, az - bz))) lean.push(v, v + 1, v + 2); }
          const z = extra(cls, mx, my, mz); if (z !== null) gz ??= new Uint8Array(V);
          for (let k = 0; k < 3; k++, v++) { const s = t + k * 3; for (let q = 0; q < 3; q++) { const m = gp[v * 3 + q] = p[s + q]; if (m < box[o + q]) box[o + q] = m; if (m > box[o + 3 + q]) box[o + 3 + q] = m; gn[v * 4 + q] = Math.round(n[s + q] * 127); gc[v * 4 + q] = Math.min(1, c[s + q]) * 65535; } gc[v * 4 + 3] = 65535; if (gz) gz[v] = z; }
        } }); rows.see[N] = see.length; rows.cast[N] = cast.length; rows.lean[N] = lean.length;
      const g = new THREE.BufferGeometry(), A = V < 65536 ? Uint16Array : Uint32Array, list = l => { const a = new THREE.BufferAttribute(new A(l), 1); a.onUpload(free); return a; }; g.setAttribute('position', new THREE.BufferAttribute(gp, 3)); g.setAttribute('normal', new THREE.BufferAttribute(gn, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(gc, 4, true)); if (gz) g.setAttribute('aZ', new THREE.BufferAttribute(gz, 1)); for (const a of Object.values(g.attributes)) a.onUpload(free);
      const m = new Strip(g, mat, rows, list(see), list(cast), list(lean)); m.castShadow = casts && cast.length > 0; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); g.computeBoundingSphere(); scene.add(m); tris += count;
    }
  }
  return tris;
}

const slimmed = new WeakMap(), A3 = new THREE.Vector3(), B3 = new THREE.Vector3(), C3 = new THREE.Vector3();
/** A skinned model that stands still (a barricade): while `dark.lean` is on, its triangles narrower than `thin` metres throw no shadow. Models of one shape share the list. */
export function slim(m, thin) {
  const g = m.geometry; let l = slimmed.get(g); if (!l) {
    const P = g.attributes.position, x = g.index?.array, n = x ? x.length : P.count, out = []; for (let i = 0; i < n; i += 3) { const [a, b, c] = x ? [x[i], x[i + 1], x[i + 2]] : [i, i + 1, i + 2]; A3.fromBufferAttribute(P, a); B3.fromBufferAttribute(P, b).sub(A3); C3.fromBufferAttribute(P, c).sub(A3); const long = Math.max(B3.length(), C3.length(), B3.distanceTo(C3)); if (A3.crossVectors(B3, C3).length() > thin * long) out.push(a, b, c); }
    slimmed.set(g, l = { all: g.index, few: new THREE.BufferAttribute(P.count < 65536 ? new Uint16Array(out) : new Uint32Array(out), 1) }); }
  m.onBeforeShadow = () => { if (dark.lean) g.index = l.few; }; m.onAfterShadow = () => { g.index = l.all; };
}

/** parts: [[geometry, material, tinted]]; n copies of radius r around their own middle; full, lean: [[geometry, material]] what they throw shadows with (lean: when `dark.lean` is on), or null. Returns { meshes, set(i, matrix), tint(i, color) }. */
export function herd(scene, parts, n, r, full = null, lean = full) {
  const at = new Float32Array(n * 16), dye = new Float32Array(n * 3).fill(1); let version = 1;
  const group = (list, sun, few = null) => {
    const M = new THREE.InstancedBufferAttribute(new Float32Array(n * 16), 16), C = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3), on = new Uint16Array(n); let count = 0, done = 0; M.setUsage(THREE.DynamicDrawUsage); C.setUsage(THREE.DynamicDrawUsage);
    const pick = f => { let k = 0, same = done === version; for (let i = 0; i < n; i++) { const o = i * 16; BALL.center.set(at[o + 12], at[o + 13], at[o + 14]); BALL.radius = r; if (!f.intersectsSphere(BALL)) continue; if (k >= count || on[k] !== i) { same = false; on[k] = i; } k++; } if (k === count && same) return; count = k; done = version;
      for (let j = 0; j < k; j++) { const i = on[j]; for (let q = 0; q < 16; q++) M.array[j * 16 + q] = at[i * 16 + q]; C.array[j * 3] = dye[i * 3]; C.array[j * 3 + 1] = dye[i * 3 + 1]; C.array[j * 3 + 2] = dye[i * 3 + 2]; } M.needsUpdate = C.needsUpdate = true; };
    return list.map(([g, mat, tinted], j) => { const m = new THREE.InstancedMesh(g, mat, 0); m.instanceMatrix = M; if (tinted) m.instanceColor = C; m.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 400); m.receiveShadow = !sun; m.castShadow = sun; scene.add(m);
      m.intersectsFrustum = f => { if (sunny(f) !== sun || few !== null && few !== dark.lean) return false; if (j === 0) pick(f); m.count = count; return count > 0; }; return m; });
  };
  return { meshes: [...group(parts, false), ...(full === lean ? full ? group(full, true) : [] : [...group(full, true, false), ...group(lean, true, true)])], set(i, matrix) { matrix.toArray(at, i * 16); version++; }, tint(i, c) { c.toArray(dye, i * 3); version++; } };
}
