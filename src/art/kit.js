// 建模工具（只管几何，不管材质）：一个模型 = 一张蒙皮网格 + 一张贴地光影网格，活动部件是骨头。
// 材质、着色器和「盖章」（stamp）在 src/game/kit.js。生成函数在 src/art/make/，每个素材一个文件。
import * as THREE from 'three';
import { Builder } from '../builder.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;

/* ---------- the kit ---------- */
// class: roughness, metalness, self-light, glow
const CLS = { metal: [.42, .3, .15, 0], paint: [.5, .12, .17, 0], dark: [.5, .3, .10, 0], rubber: [.72, 0, .07, 0], cloth: [.8, 0, .15, 0], glass: [.1, .4, .05, 0], conc: [.85, 0, .05, 0], glow: [1, 0, 0, 1.9], glowS: [1, 0, 0, 1.0], eye: [1, 0, 2.6, 0], hide: [.5, 0, .05, 0], bone: [.6, 0, .08, 0] };

const area = p => p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0) / 2;
function inset(poly, d) {                                      // moves every edge of a polygon inwards by d
  if (!d) return poly; const n = poly.length, sg = Math.sign(area(poly));
  const L = poly.map(([x, y], i) => { const [a, b] = poly[(i + 1) % n], l = Math.hypot(a - x, b - y), nx = -(b - y) / l * sg, ny = (a - x) / l * sg; return [nx, ny, nx * x + ny * y + d]; });
  return poly.map((_, i) => { const [a, b, c] = L[(i + n - 1) % n], [e, f, g] = L[i], D = a * f - b * e; return Math.abs(D) < 1e-6 ? [poly[i][0] + e * d, poly[i][1] + f * d] : [(c * f - b * g) / D, (a * g - c * e) / D]; });
}
/** 把一块平面图形按面积放大 a 倍，绕 (cx, cz)。1 就是原样。用法：poly.map(grow(p.teamArea, 0, -.3)) */
export const grow = (a, cx, cz) => { const k = Math.sqrt(a); return ([x, z]) => k === 1 ? [x, z] : [cx + (x - cx) * k, cz + (z - cz) * k]; };
export const rect = (x0, x1, z0, z1, c = 0) => c ? [[x0 + c, z0], [x1 - c, z0], [x1, z0 + c], [x1, z1 - c], [x1 - c, z1], [x0 + c, z1], [x0, z1 - c], [x0, z0 + c]] : [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];

// edge collapse by quadric error: spends the triangle budget on curvature instead of spreading it evenly
function decimate(P, T, target) {
  const Q = P.map(() => new Float64Array(10)), inc = P.map(() => new Set()), a = V(), b = V(), n = V();
  T.forEach((t, i) => { a.subVectors(P[t[1]], P[t[0]]); b.subVectors(P[t[2]], P[t[0]]); n.crossVectors(a, b); const l = n.length() || 1e-9; n.divideScalar(l); const d = -n.dot(P[t[0]]), q = [n.x * n.x, n.x * n.y, n.x * n.z, n.x * d, n.y * n.y, n.y * n.z, n.y * d, n.z * n.z, n.z * d, d * d]; for (const v of t) { inc[v].add(i); for (let k = 0; k < 10; k++) Q[v][k] += q[k] * l; } });
  let live = T.length; const err = (q, p) => q[0] * p.x * p.x + 2 * q[1] * p.x * p.y + 2 * q[2] * p.x * p.z + 2 * q[3] * p.x + q[4] * p.y * p.y + 2 * q[5] * p.y * p.z + 2 * q[6] * p.y + q[7] * p.z * p.z + 2 * q[8] * p.z + q[9];
  const flips = (v, o, to) => { for (const i of inc[v]) { const t = T[i]; if (t.includes(o)) continue; const [x, y, z] = t.map(j => P[j]), [X, Y, Z] = t.map(j => j === v ? to : P[j]); n.crossVectors(a.subVectors(y, x), b.subVectors(z, x)); const m = V().crossVectors(a.subVectors(Y, X), b.subVectors(Z, X)); if (n.dot(m) < .25 * n.length() * m.length() || m.length() < 1e-7) return true; } return false; };
  const near = v => { const s = new Set(); for (const i of inc[v]) for (const j of T[i]) if (j !== v) s.add(j); return s; };
  for (let pass = 0; live > target && pass < 60; pass++) {
    const E = [], seen = new Set(), dirty = new Set(); let done = 0;
    T.forEach(t => { if (t) for (let k = 0; k < 3; k++) { const u = Math.min(t[k], t[(k + 1) % 3]), v = Math.max(t[k], t[(k + 1) % 3]), key = u * 1e6 + v; if (seen.has(key)) continue; seen.add(key); const q = Q[u].map((x, i) => x + Q[v][i]), len = P[u].distanceToSquared(P[v]); let best = null; for (const c of [P[u].clone().lerp(P[v], .5), P[u].clone(), P[v].clone()]) { const e = err(q, c) + len * len * 2e-3; if (!best || e < best[0]) best = [e, u, v, c]; } E.push(best); } });
    E.sort((x, y) => x[0] - y[0]); const cap = Math.max(20, E.length * .12);
    for (const [, u, v, c] of E) { if (live <= target || done > cap) break; if (dirty.has(u) || dirty.has(v)) continue; const nu = near(u), nv = near(v); let sh = 0; for (const x of nu) if (nv.has(x)) sh++; if (sh !== 2 || flips(u, v, c) || flips(v, u, c)) continue;
      P[u] = c; for (let k = 0; k < 10; k++) Q[u][k] += Q[v][k]; for (const i of inc[v]) { const t = T[i]; if (t.includes(u)) { for (const j of t) inc[j]?.delete(i); T[i] = null; live--; } else { t[t.indexOf(v)] = u; inc[u].add(i); } } inc[v] = new Set(); for (const x of nu) dirty.add(x); for (const x of nv) dirty.add(x); dirty.add(u); done++; }
    if (!done) break;
  }
  return T.filter(Boolean);
}

export class Kit extends Builder {
  constructor() { super(); this.bones = [{ name: 'root', parent: -1, at: V(0, 0, 0) }]; this.cur = 0; this.a = { p: [], n: [], c: [], s: [], i: [], w: [] }; this.f = { p: [], n: [], c: [], k: [], i: [], w: [] }; }
  // a moving part: pivot in model space (current push/pop applies); parts nest
  bone(name, parent, x, y, z) { this.bones.push({ name, parent: this.idx(parent), at: V(x, y, z).applyMatrix4(this.top) }); this.cur = this.bones.length - 1; return this; }
  idx(name) { const i = this.bones.findIndex(b => b.name === name); if (i < 0) throw new Error('no part ' + name); return i; }
  on(name) { this.cur = this.idx(name); return this; }
  vert(p, n, col, s, bi, bw) { const a = this.a; a.p.push(p.x, p.y, p.z); a.n.push(n.x, n.y, n.z); a.c.push(col.r, col.g, col.b); a.s.push(...s); a.i.push(...(bi ?? [this.cur, 0, 0, 0])); a.w.push(...(bw ?? [1, 0, 0, 0])); }
  // tris: [[a,b,c,col]] of local points, or with per-vertex normals [[a,b,c,col,[na,nb,nc]]]
  emit(cls, tris) {
    const m = this.top, nm = new THREE.Matrix3().getNormalMatrix(m), s = CLS[cls], c = new THREE.Color(), n = V();
    for (const [a, b, d, col, N] of tris) { const P = [a, b, d].map(v => v.clone().applyMatrix4(m)); n.subVectors(P[1], P[0]).cross(V().subVectors(P[2], P[0])); if (n.lengthSq() < 1e-12) continue; n.normalize(); c.set(col); P.forEach((p, i) => this.vert(p, N ? N[i].clone().applyMatrix3(nm).normalize() : n, c, s)); }
    return this;
  }
  // skin a stack of rings with the same number of points; o: cap/base colours (false = open), smooth
  loft(cls, col, rings, o = {}) {
    const R = rings.map(r => r.map(p => V(...p))), n = R[0].length, T = [], cen = R.map(r => r.reduce((s, p) => s.add(p), V()).divideScalar(n));
    const cols = i => Array.isArray(col) ? col[Math.min(i, col.length - 1)] : col;
    for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j < n; j++) {
      const k = (j + 1) % n, q = [R[i][j], R[i][k], R[i + 1][k], R[i + 1][j]], N = o.smooth ? [[i, j], [i, k], [i + 1, k], [i + 1, j]].map(([u, v]) => R[u][v].clone().sub(cen[u]).normalize()) : null, c = cols(i);
      T.push([q[0], q[1], q[2], c, N && [N[0], N[1], N[2]]], [q[0], q[2], q[3], c, N && [N[0], N[2], N[3]]]);
    }
    const cap = (r, c, rev) => { const P = R[r], u = V().subVectors(P[1], P[0]).normalize(); let w = V(); for (let i = 0; i < n; i++) w.add(V().crossVectors(V().subVectors(P[i], cen[r]), V().subVectors(P[(i + 1) % n], cen[r]))); w.normalize(); const v = V().crossVectors(w, u); const flat = P.map(p => new THREE.Vector2(p.clone().sub(cen[r]).dot(u), p.clone().sub(cen[r]).dot(v))); for (const [a, b, d] of THREE.ShapeUtils.triangulateShape(flat, [])) T.push(rev ? [P[a], P[d], P[b], c] : [P[a], P[b], P[d], c]); };
    const mark = T.length; cap(R.length - 1, o.cap || '#000', false); const m2 = T.length; cap(0, o.base || '#000', true);
    let vol = 0; for (const [a, b, c] of T) vol += a.dot(V().crossVectors(b, c)); if (vol < 0) for (const t of T) { [t[1], t[2]] = [t[2], t[1]]; if (t[4]) [t[4][1], t[4][2]] = [t[4][2], t[4][1]]; }
    const keep = T.filter((_, i) => i < mark || (i < m2 ? o.cap !== false : !!o.base)); for (let i = mark; i < T.length; i++) if (i < m2 && !o.cap) T[i][3] = cols(99);
    return this.emit(cls, keep);
  }
  // outline seen from above, stacked: levels [y, inset, dz]
  plan(cls, col, poly, levels, o) { return this.loft(cls, col, levels.map(([y, d, dz = 0]) => inset(poly, d).map(([x, z]) => [x, y, z + dz])), o); }
  // outline seen from the side ([z, y] points), extruded across the model with chamfered edges
  side(cls, col, poly, x0, x1, c = 0, o = {}) { const r = c ? [[x0, c], [x0 + c, 0], [x1 - c, 0], [x1, c]] : [[x0, 0], [x1, 0]]; return this.loft(cls, col, r.map(([x, d]) => inset(poly, d).map(([z, y]) => [x, y, z])), { base: Array.isArray(col) ? col[0] : col, ...o }); }
  // chamfered box; y is the bottom; no underside
  cbox(cls, col, x, y, z, sx, sy, sz, c = 0.05, o = {}) { return this.plan(cls, col, rect(x - sx / 2, x + sx / 2, z - sz / 2, z + sz / 2, o.cut), c ? [[y, 0], [y + sy - c, 0], [y + sy, c]] : [[y, 0], [y + sy, 0]], o); }
  // round thing around local y: profile [r, y]; col may be a list, one per band
  lathe(cls, col, prof, n, o = {}) {
    const P = (r, y, j) => { const a = (j + (o.off ?? 0)) / n * Math.PI * 2; return V(Math.cos(a) * r, y, Math.sin(a) * r); }, T = [];
    for (let i = 0; i + 1 < prof.length; i++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1], c = Array.isArray(col) ? col[Math.min(i, col.length - 1)] : col, ny = r0 - r1, nr = y1 - y0;
      for (let j = 0; j < n; j++) { const a = P(r0, y0, j), b = P(r0, y0, j + 1), d = P(r1, y1, j + 1), e = P(r1, y1, j), na = P(nr, ny, j), nb = P(nr, ny, j + 1), N = o.flat ? null : 1; if (r1 > 1e-4) T.push([a, d, b, c, N && [na, nb, nb]], [a, e, d, c, N && [na, na, nb]]); else T.push([a, e, b, c, N && [na, na, nb]]); if (r0 < 1e-4) T.splice(-2, 2, [a, e, d, c, N && [na, na, nb]]); } }
    return this.emit(cls, T);
  }
  tube(cls, col, a, b, r0, r1 = r0, n = 6, cap = false, capCol) {
    const A = V(...a), d = V(...b).sub(A), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
    this.stack.push(this.top.clone().multiply(new THREE.Matrix4().compose(A, q, V(1, 1, 1)))); this.lathe(cls, capCol ? [col, capCol] : col, cap ? [[r0, 0], [r1, len], [0, len]] : [[r0, 0], [r1, len]], n); return this.pop();
  }

  /* organic: smooth-union of capsules, meshed with surface nets; normals and occlusion come from the field itself */
  // prims: [bone, a, b, ra, rb, {k, sq:[x,y,z]}]; cut: capsules removed; paint(p, n, bone) -> [colour, [rough, metal, self-light, glow]]
  sculpt(prims, { cell, tris = 1e9, k = .15, cut = [], ck = .1, lump = 0, lumpF = 3, paint, soft = .12 }) {
    const pr = prims.map(([bone, a, b, ra, rb, o = {}]) => ({ bone: this.idx(bone), a: V(...a), d: V(...b).sub(V(...a)), ra, rb, k: o.k ?? k, sq: o.sq })), cu = cut.map(([a, b, ra, rb]) => ({ a: V(...a), d: V(...b).sub(V(...a)), ra, rb })), w = V();
    const cap = (q, p) => { w.copy(p).sub(q.a); if (q.sq) { w.x /= q.sq[0]; w.y /= q.sq[1]; w.z /= q.sq[2]; } const l = q.d.lengthSq(), t = l ? clamp(w.dot(q.d) / l) : 0, X = w.x - q.d.x * t, Y = w.y - q.d.y * t, Z = w.z - q.d.z * t; return (Math.sqrt(X * X + Y * Y + Z * Z) - mix(q.ra, q.rb, t)) * (q.sq ? Math.min(...q.sq) : 1); };
    const smin = (a, b, s) => { const h = Math.max(s - Math.abs(a - b), 0) / s; return Math.min(a, b) - h * h * s * .25; };
    const cutD = p => { let e = 1e9; for (const q of cu) e = smin(e, cap(q, p), ck); return e; };
    const f = p => { let d = 1e9; for (const q of pr) d = smin(d, cap(q, p), q.k); if (lump) d += lump * Math.sin(p.x * lumpF + 1) * Math.sin(p.y * lumpF * 1.1 + 2) * Math.sin(p.z * lumpF * .9); if (cu.length) d = -smin(-d, cutD(p), ck); return d; };
    const lo = V(1e9, 1e9, 1e9), hi = V(-1e9, -1e9, -1e9); for (const q of pr) for (const [c, r] of [[q.a, q.ra], [q.a.clone().add(q.sq ? q.d.clone().multiply(V(...q.sq)) : q.d), q.rb]]) { const m = r * Math.max(1, ...(q.sq ?? [1])) + cell * 1.5; lo.min(c.clone().addScalar(-m)); hi.max(c.clone().addScalar(m)); }
    const n = V().subVectors(hi, lo).divideScalar(cell).ceil(), [nx, ny, nz] = [n.x + 1, n.y + 1, n.z + 1], F = new Float32Array(nx * ny * nz), at = (x, y, z) => (z * ny + y) * nx + x, p = V();
    for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) F[at(x, y, z)] = f(p.set(lo.x + x * cell, lo.y + y * cell, lo.z + z * cell));
    const grad = q => { const e = cell * .3, g = V(); for (const c of ['x', 'y', 'z']) { const s = q[c]; q[c] = s + e; const a = f(q); q[c] = s - e; g[c] = a - f(q); q[c] = s; } return g.normalize(); };
    const id = new Map(), vs = [], CO = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    const vertex = (x, y, z) => {
      const key = at(x, y, z); if (id.has(key)) return id.get(key); const c = V(); let m = 0;
      for (const [a, b] of ED) { const A = CO[a], B = CO[b], fa = F[at(x + A[0], y + A[1], z + A[2])], fb = F[at(x + B[0], y + B[1], z + B[2])]; if (fa < 0 === fb < 0) continue; const t = fa / (fa - fb); c.x += mix(A[0], B[0], t); c.y += mix(A[1], B[1], t); c.z += mix(A[2], B[2], t); m++; }
      c.divideScalar(m); vs.push(V(lo.x + (x + c.x) * cell, lo.y + (y + c.y) * cell, lo.z + (z + c.z) * cell)); id.set(key, vs.length - 1); return vs.length - 1;
    };
    const finish = P => { let N = grad(P); P.addScaledVector(N, -clamp(f(P), -cell * .5, cell * .5)); N = grad(P);
      let occ = 0; for (const h of [1, 2.2, 4]) occ += clamp(1 - f(p.copy(P).addScaledVector(N, h * cell)) / (h * cell)) / h; const ao = clamp(1 - occ * .62, .12) * mix(.45, 1, clamp(N.y * .5 + .62));
      const by = new Map(); let best = 1e9; const ds = pr.map(q => [q.bone, cap(q, P)]); for (const [, d] of ds) best = Math.min(best, d); for (const [b, d] of ds) by.set(b, Math.max(by.get(b) ?? 0, Math.exp(-(d - best) / soft)));
      const top = [...by].sort((a, b) => b[1] - a[1]).slice(0, 4), sum = top.reduce((s, t) => s + t[1], 0); while (top.length < 4) top.push([0, 0]);
      const [col, s] = paint(P, N, this.bones[top[0][0]].name, cu.length ? cutD(P) : 1e9), C = new THREE.Color(col).multiplyScalar(s[3] > .5 ? 1 : ao); return { P, N, C, s, bi: top.map(t => t[0]), bw: top.map(t => t[1] / sum) };
    };
    const m4 = this.top, nm = new THREE.Matrix3().getNormalMatrix(m4), out = v => { this.vert(v.P.clone().applyMatrix4(m4), v.N.clone().applyMatrix3(nm).normalize(), v.C, v.s, v.bi, v.bw); };
    let T = []; const tri = (a, b, c) => T.push([a, b, c]);
    const quad = (flip, a, b, c, d) => { if (flip) [b, d] = [d, b]; const l = (i, j) => vs[i].distanceToSquared(vs[j]); if (l(a, c) < l(b, d)) { tri(a, b, c); tri(a, c, d); } else { tri(a, b, d); tri(b, c, d); } };
    for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const s = F[at(x, y, z)] < 0;
      if (F[at(x + 1, y, z)] < 0 !== s) quad(!s, vertex(x, y - 1, z - 1), vertex(x, y, z - 1), vertex(x, y, z), vertex(x, y - 1, z));
      if (F[at(x, y + 1, z)] < 0 !== s) quad(s, vertex(x - 1, y, z - 1), vertex(x, y, z - 1), vertex(x, y, z), vertex(x - 1, y, z));
      if (F[at(x, y, z + 1)] < 0 !== s) quad(!s, vertex(x - 1, y - 1, z), vertex(x, y - 1, z), vertex(x, y, z), vertex(x - 1, y, z)); }
    T = decimate(vs, T, tris); const fin = new Map(), get = i => { if (!fin.has(i)) fin.set(i, finish(vs[i].clone())); return fin.get(i); }; for (const t of T) for (const i of t) out(get(i));
    this.sculpted = this.a.p.length / 3; return this;
  }

  /* light on the ground, contact shadow, shafts */
  fxTri(pts, uv, kind, col, N) { const m = this.top, c = Array.isArray(col) ? { r: col[0], g: col[0], b: col[0] } : col; pts.forEach((p, i) => { const q = V(...p).applyMatrix4(m), f = this.f; f.p.push(q.x, q.y, q.z); const n = N ? N[i] : [0, 1, 0]; f.n.push(...n); f.c.push(c.r, c.g, c.b); f.k.push(...uv[i], kind); f.i.push(this.cur, 0, 0, 0); f.w.push(1, 0, 0, 0); }); }
  decal(kind, col, k, x, y, z, sx, sz) { const c = kind === 0 ? [k] : new THREE.Color(col).multiplyScalar(k), P = [[-1, -1], [-1, 1], [1, 1], [1, -1]], at = i => [x + P[i][0] * sx, y, z + P[i][1] * sz]; for (const t of [[0, 1, 2], [0, 2, 3]]) this.fxTri(t.map(at), t.map(i => P[i]), kind, c); return this; }
  // camera-facing halo; min: smallest radius as a share of the screen height, so it still reads from far away
  halo(col, k, x, y, z, size, min = 0) { const c = new THREE.Color(col).multiplyScalar(k), P = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (const t of [[0, 1, 2], [0, 2, 3]]) this.fxTri(t.map(() => [x, y, z]), t.map(i => P[i]), 5 + min * 20, c, t.map(() => [size, 0, 0])); return this; }
  shadow(x, z, sx, sz, k = .62, y = .045) { return this.decal(0, null, k, x, y, z, sx, sz); }
  pool(col, k, x, z, sx, sz, y = .06) { return this.decal(1, col, k, x, y, z, sx, sz); }
  throwLight(col, k, x, z, w, l, y = .065) { const c = new THREE.Color(col).multiplyScalar(k), P = [[-1, 0], [-1, 1], [1, 1], [1, 0]]; for (const t of [[0, 1, 2], [0, 2, 3]]) this.fxTri(t.map(i => [x + P[i][0] * w, y, z + P[i][1] * l]), t.map(i => P[i]), 3, c); return this; }
  shaft(col, k, a, b, r0, r1, n = 14) {
    const A = V(...a), d = V(...b).sub(A), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d.normalize()), c = new THREE.Color(col).multiplyScalar(k), pt = (j, e) => { const t = j / n * Math.PI * 2, r = e ? r1 : r0; return V(Math.cos(t) * r, Math.sin(t) * r, e * len).applyQuaternion(q).add(A).toArray(); }, no = j => { const t = j / n * Math.PI * 2; return V(Math.cos(t), Math.sin(t), 0).applyQuaternion(q).toArray(); };
    for (let j = 0; j < n; j++) { this.fxTri([pt(j, 0), pt(j + 1, 0), pt(j + 1, 1)], [[0, 0], [0, 0], [0, 1]], 2, c, [no(j), no(j + 1), no(j + 1)]); this.fxTri([pt(j, 0), pt(j + 1, 1), pt(j, 1)], [[0, 0], [0, 1], [0, 1]], 2, c, [no(j), no(j + 1), no(j)]); } return this;
  }

  scaled(x, y, z, sx, sy, sz, fn, ry = 0, rx = 0, rz = 0) { this.stack.push(this.top.clone().multiply(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V(sx, sy, sz)))); fn(this); return this.pop(); }
  // darkens corners and undersides: the finished triangles are dropped into a coarse voxel grid and each vertex looks around in it
  // steps: round the darkening to 1/steps, so that the baked file packs smaller (24: one step is 4%, not visible); 0 leaves it as it is
  occlude(cell = .2, k = .75, steps = 0) {
    const p = this.a.p, n = this.a.n, c = this.a.c, S = new Set(), key = (x, y, z) => Math.floor(x / cell) * 73856093 ^ Math.floor(y / cell) * 19349663 ^ Math.floor(z / cell) * 83492791, A = V(), B = V(), C = V();
    for (let i = 0; i < p.length; i += 9) { A.fromArray(p, i); B.fromArray(p, i + 3).sub(A); C.fromArray(p, i + 6).sub(A); const m = Math.min(60, Math.ceil(Math.max(B.length(), C.length(), B.distanceTo(C)) / cell * 1.3) + 1); for (let u = 0; u <= m; u++) for (let v = 0; v <= m - u; v++) { const s = u / m, t = v / m; S.add(key(A.x + B.x * s + C.x * t, A.y + B.y * s + C.y * t, A.z + B.z * s + C.z * t)); } }
    const D = Array.from({ length: 22 }, (_, i) => { const y = 1 - (i + .5) / 11, r = Math.sqrt(1 - y * y), a = i * 2.39996; return V(Math.cos(a) * r, y, Math.sin(a) * r); }), memo = new Map(), N = V();
    for (let i = this.sculpted ? this.sculpted * 3 : 0; i < p.length; i += 3) {
      const kk = [p[i], p[i + 1], p[i + 2], n[i], n[i + 1], n[i + 2]].map(x => Math.round(x * 50)).join(); let ao = memo.get(kk);
      if (ao === undefined) { N.fromArray(n, i); A.fromArray(p, i).addScaledVector(N, cell * 1.45); let o = 0, w = 0; for (const d of D) { const q = d.dot(N); if (q < .1) continue; w += q; for (let s = 0; s < 5; s++) { const t = cell * 1.2 * s, y = A.y + d.y * t; if (y < 0) { o += q * .5; break; } if (S.has(key(A.x + d.x * t, y, A.z + d.z * t))) { o += q * (1 - s * .16); break; } } } ao = 1 - k * o / w; if (steps) ao = Math.round(ao * steps) / steps; memo.set(kk, ao); }
      if (this.a.s[i / 3 * 4 + 3] < .01) { c[i] *= ao; c[i + 1] *= ao; c[i + 2] *= ao; }
    }
    return this;
  }

  /** 收工：得到可以反复盖章的一份。mat：材质名（game/kit.js 的 MAT）；rest：部件的静止姿势；at：运行时要用的点（枪口等），跟着参数走，也会烘焙进去。 */
  done(mat = 'hard', { rest = {}, at = {} } = {}) {
    const g = new THREE.BufferGeometry(), F = (n, a, s) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)), a = this.a;
    F('position', a.p, 3); F('normal', a.n, 3); F('color', a.c, 3); F('aS', a.s, 4); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(a.i, 4)); F('skinWeight', a.w, 4); g.computeBoundingSphere();
    const par = mat === 'hard' ? this.bones.length : 0; if (par) { const w = g.attributes.skinIndex.array; for (let i = 3; i < w.length; i += 4) w[i] = par; for (let i = 3; i < this.f.i.length; i += 4) this.f.i[i] = par; }
    let fg = null; if (this.f.p.length) { fg = new THREE.BufferGeometry(); const q = this.f; for (const [n, d, s] of [['position', q.p, 3], ['normal', q.n, 3], ['color', q.c, 3], ['aF', q.k, 3], ['skinWeight', q.w, 4]]) fg.setAttribute(n, new THREE.Float32BufferAttribute(d, s)); fg.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(q.i, 4)); fg.computeBoundingSphere(); }
    return { g, fg, mat, rest, at, par, bones: this.bones, inv: this.bones.map(b => new THREE.Matrix4().makeTranslation(-b.at.x, -b.at.y, -b.at.z)), tris: a.p.length / 9, fxTris: this.f.p.length / 9 };
  }
}
