// Things of one kind that stand about a city in great number (C-090): relay boxes, the barricades around the tower. Each is a skinned model of its own, two draws apiece;
// here all of them are two meshes, body and light. Every state of the model is worked out once, and a thing that changes its state has its stretch of the arrays written over.
// The result is still a skinned mesh, with a single bone that does nothing, so it uses the very same shaders.
import * as THREE from 'three';

/** The camera of the match looks north, always (stage.js: PITCH, MAP_PITCH, 30 degrees high, up to 21:9 wide). A triangle that turns its back on every line of sight is never drawn, so a city does not have to carry it: a third of all walls. n: any vector along its normal. */
/** lo, hi: the steepest and the flattest look down that can happen, in degrees. */
export const facing = (lo, hi) => { const sight = []; for (const p of [lo, hi]) for (const a of [-0.68, 0.68]) sight.push([a, -Math.sin(p * Math.PI / 180), -Math.cos(p * Math.PI / 180)]); return (x, y, z) => sight.every(s => s[0] * x + s[1] * y + s[2] * z >= 0); };
export const turned = facing(38, 72);

const NAMES = ['position', 'normal', 'color', 'aF', 'aS'], P = new THREE.Vector3(), I = new THREE.Matrix4();
/** The two meshes of a model as it stands now, posed: { body: { attribute: array }, fx } */
export function bake(o) {
  o.updateMatrixWorld(true); const out = [];
  for (const m of [o.userData.body, o.userData.fx]) { if (!m) { out.push(null); continue; }
    m.skeleton.update(); const g = m.geometry, A = g.attributes, ix = g.index?.array, n = ix ? ix.length : A.position.count, r = { n, mat: m.material, sizes: {} }, mats = m.skeleton.bones.map((b, i) => (b ? new THREE.Matrix4().multiplyMatrices(b.matrixWorld, m.skeleton.boneInverses[i]) : I)), M = new THREE.Matrix4();
    for (const k of NAMES) if (A[k]) { const q = r.sizes[k] = k === 'normal' ? 3 : A[k].itemSize; r[k] = new Float32Array(n * q); }      // stored normals may be packed in fours
    for (let i = 0; i < n; i++) { const v = ix ? ix[i] : i; M.elements.fill(0); for (let q = 0; q < 4; q++) { const w = A.skinWeight.getComponent(v, q); if (w > 0) { const e = mats[A.skinIndex.getComponent(v, q)].elements; for (let j = 0; j < 16; j++) M.elements[j] += e[j] * w; } }
      for (const k of NAMES) { const a = A[k]; if (!a) continue; if (k === 'position') P.fromBufferAttribute(a, v).applyMatrix4(M); else if (k === 'normal') { const x = a.getX(v), y = a.getY(v), z = a.getZ(v), e = M.elements; P.set(e[0] * x + e[4] * y + e[8] * z, e[1] * x + e[5] * y + e[9] * z, e[2] * x + e[6] * y + e[10] * z); } else { for (let j = 0; j < a.itemSize; j++) r[k][i * a.itemSize + j] = a.getComponent(v, j); continue; } P.toArray(r[k], i * 3); } }
    if (r.mat.isShaderMaterial !== true) for (let i = 0; i < n * 3; i += 9) { const p = r.position, a = [0, 1, 2].map(k => p[i + 3 + k] - p[i + k]), b = [0, 1, 2].map(k => p[i + 6 + k] - p[i + k]);      // a triangle without area has no normal either. Far from the origin rounding would open it into a sliver, one black pixel of "not a number", and the bloom spreads that over the whole picture
      if (Math.hypot(a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]) < 1e-6 || !Math.hypot(...r.normal.subarray(i, i + 3))) { p.copyWithin(i + 3, i, i + 3); p.copyWithin(i + 6, i, i + 3); } }
    out.push(r); }
  return out;
}
/** poses: { name: model }, all of one kind; spots: [{ x, y, z, ry }]. Returns { meshes, set(i, name) }. */
export function createBank(poses, spots) {
  const V = Object.fromEntries(Object.entries(poses).map(([k, o]) => [k, bake(o)])), first = Object.values(V)[0], state = new Array(spots.length).fill(''), bone = new THREE.Bone(), sk = new THREE.Skeleton([bone]); sk.update(); sk.update = () => {};
  const mid = new THREE.Vector3(); for (const s of spots) mid.add(P.set(s.x, s.y, s.z)); mid.divideScalar(spots.length); const far = Math.max(...spots.map(s => mid.distanceTo(P.set(s.x, s.y, s.z)))) + 24;
  const show = [[], []], from = [[], []];      // show[w][i][state]: the triangles of thing i that can be seen; from[w][i]: where its stretch begins
  const meshes = [0, 1].map(w => { if (!first[w]) return null; let n = 0; for (const [i, s] of spots.entries()) { const c = Math.cos(s.ry), q = Math.sin(s.ry), o = show[w][i] = {}; let cap = 0; for (const k in V) { const { position: p, n: m } = V[k][w], l = o[k] = []; for (let t = 0; t < m * 3; t += 9) { const [ax, ay, az, bx, by, bz] = [p[t + 3] - p[t], p[t + 4] - p[t + 1], p[t + 5] - p[t + 2], p[t + 6] - p[t], p[t + 7] - p[t + 1], p[t + 8] - p[t + 2]], X = ay * bz - az * by, Y = az * bx - ax * bz, Z = ax * by - ay * bx; if (w || (X || Y || Z) && !turned(X * c + Z * q, Y, Z * c - X * q)) l.push(t / 3); } cap = Math.max(cap, l.length * 3); } from[w][i] = n; n += cap; } from[w].push(n); const g = new THREE.BufferGeometry(); for (const k in first[w].sizes) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n * first[w].sizes[k]), first[w].sizes[k]));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(n * 4), 4)); const sw = new Uint8Array(n * 4); for (let i = 0; i < n; i++) sw[i * 4] = 1; g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); g.boundingSphere = new THREE.Sphere(mid.clone(), far);
    const m = new THREE.SkinnedMesh(g, first[w].mat); m.bind(sk, I); m.boundingSphere = g.boundingSphere.clone(); m.matrixAutoUpdate = false; m.receiveShadow = !w; if (w) { m.layers.set(1); m.renderOrder = 2; } return m; });
  function set(i, name) {
    if (state[i] === name) return; const fresh = !state[i]; state[i] = name; const { x, y, z, ry } = spots[i], c = Math.cos(ry), s = Math.sin(ry);
    meshes.forEach((m, w) => { if (!m) return; const v = V[name][w], l = show[w][i][name], cap = from[w][i + 1] - from[w][i]; for (const k in v.sizes) { const a = m.geometry.attributes[k], q = v.sizes[k], o = from[w][i] * q, src = v[k]; let d = o; for (const j of l) if (k !== 'position' && k !== 'normal') { a.array.set(src.subarray(j * q, (j + 3) * q), d); d += 3 * q; } else for (let e = j * 3; e < j * 3 + 9; e += 3, d += 3) { const X = src[e], Z = src[e + 2], t = k === 'position'; a.array[d] = X * c + Z * s + (t ? x : 0); a.array[d + 1] = src[e + 1] + (t ? y : 0); a.array[d + 2] = Z * c - X * s + (t ? z : 0); }
      a.array.fill(k === 'position' ? -50 : 0, d, o + cap * q); if (!fresh) a.addUpdateRange(o, cap * q); a.needsUpdate = true; } }); }
  return { meshes: meshes.filter(Boolean), set, get: i => state[i] };
}
