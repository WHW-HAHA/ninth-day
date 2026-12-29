// Dogs of one city standing still in one ordinary mesh: the shapes and the poses are the game's (beast-dog.js, beast-pose.js); the game itself draws them by instancing (beast-pack.js), whose shader knows no turntable and casts no shadow.
import * as THREE from 'three';
import makeDogs from '../../art/make/beast-dog.js';
import { pose } from '../../art/make/beast-pose.js';

const bh = n => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x); };      // the same dice as beast-pack.js, so coats are lost in the same way
/** list: [{ x, z, ry, kind 0 | 1, state, t, seed }] */
export function pack(p, city, list) {
  const D = makeDogs(p, city), out = { p: [], c: [], e: [] }, bare = new THREE.Color(D.bare), c = new THREE.Color(), v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), m = new THREE.Matrix4();
  for (const o of list) {
    const K = D.kinds[o.kind], root = new THREE.Group(), P = {}, bones = D.bones.map((name, i) => { const q = new THREE.Object3D(), to = K.at[name], from = D.parent[i] < 0 ? [0, 0, 0] : K.at[D.bones[D.parent[i]]]; q.position.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]); q.userData.p0 = q.position.clone(); q.userData.r0 = q.rotation.clone(); P[name] = q; return q; });
    bones.forEach((q, i) => (D.parent[i] < 0 ? root : bones[D.parent[i]]).add(q)); pose(P, 'dog', o.t, o.state, { wide: K.at.armR[0] * 1.3 }); root.position.set(o.x, 0, o.z); root.rotation.y = o.ry; root.updateMatrixWorld(true);
    const M = bones.map((q, i) => new THREE.Matrix4().multiplyMatrices(q.matrixWorld, m.makeTranslation(...K.at[D.bones[i]].map(n => -n)))), at = [];
    for (let i = 0; i < K.p.length / 3; i++) { v.set(K.p[i * 3], K.p[i * 3 + 1], K.p[i * 3 + 2]); const k = K.b[i * 4 + 2]; a.copy(v).applyMatrix4(M[K.b[i * 4]]); b.copy(v).applyMatrix4(M[K.b[i * 4 + 1]]); at.push(a.lerp(b, k).clone()); }
    for (const i of K.i) { const mark = K.b[i * 4 + 3], eye = mark > 8.5; c.setRGB(K.c[i * 3], K.c[i * 3 + 1], K.c[i * 3 + 2]); if (mark > .5 && !eye && bh(o.seed * 7.3 + mark) < D.mange) c.copy(bare).multiplyScalar(.8 + .45 * bh(o.seed + mark)); else if (!eye) c.multiplyScalar(.78 + .34 * bh(o.seed * 3.1)); out.p.push(at[i].x, at[i].y, at[i].z); out.c.push(c.r, c.g, c.b); out.e.push(eye ? 1.1 : 0); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(out.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(out.c, 3)); g.setAttribute('aE', new THREE.Float32BufferAttribute(out.e, 1)); g.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, metalness: 0, side: THREE.DoubleSide }); mat.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aE;varying float vE;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvE=aE;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vE;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vColor.rgb*vE;'); };
  const mesh = new THREE.Mesh(g, mat); mesh.castShadow = mesh.receiveShadow = true; mesh.userData.tris = out.e.length / 3; return mesh;
}
