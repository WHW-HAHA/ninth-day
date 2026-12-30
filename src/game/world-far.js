// What the view of the whole city draws instead of the street view (C-114). From up there everything is in the picture at once and a metre is one or two pixels: tile by tile and gate by gate that was 160 to 230 draws.
//   shared(): the houses and walls. One set of arrays on the graphics card; every tile is a stretch of it, and from afar one mesh takes all stretches in one draw, without the smallest triangles.
//   farBank(): barricades and relay boxes, all of one kind in two draws (bank.js), following the state of the real ones.
// Which of the two is drawn is decided in look.js (fromAfar), from the picture itself. The sun always draws the single things, so no shadow changes on the way up.
import * as THREE from 'three';
import { onlyNear, onlyFar, fromAfar } from './look.js';
import { createBank } from './bank.js';

const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), area = (p, a, b, c) => { A.fromBufferAttribute(p, a); B.fromBufferAttribute(p, b).sub(A); C.fromBufferAttribute(p, c).sub(A); return A.crossVectors(B, C).length() / 2; };
function free() { this.array = null; }

/**
 * attrs: { name: BufferAttribute } of the whole family; pieces: [{ from, count, shade, name }] in corners, one a tile. Adds the tiles and the far mesh to the scene.
 * Until stage.keep() has settled them the tiles are empty and the far mesh stands for all, also in the shadows: whoever reads the triangles (props.js, src/ruin) finds each of them once.
 */
export function shared(scene, mat, attrs, pieces, least = 0.5) {
  attrs.aH ??= new THREE.BufferAttribute(new Uint16Array(attrs.position.count), 1);      // whose house a corner is (glass-pass.js)
  const P = attrs.position, big = []; for (let i = 0; i < P.count; i += 3) if (area(P, i, i + 1, i + 2) >= least) big.push(i, i + 1, i + 2);
  const whole = (g => { for (const k in attrs) g.setAttribute(k, attrs[k]); return g; }), g = whole(new THREE.BufferGeometry()); g.computeBoundingSphere(); let ready = false;
  const put = (m, shade) => { m.castShadow = shade; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); scene.add(m); return m; };
  const far = put(new THREE.Mesh(g, mat), true), was = far.intersectsFrustum; far.name = pieces[0].name + '-far'; far.intersectsFrustum = f => (ready ? fromAfar(f) : was.call(far, f)); far.settle = () => { ready = true; g.setIndex(new THREE.BufferAttribute(P.count < 65536 ? new Uint16Array(big) : new Uint32Array(big), 1)); g.index.onUpload(free); };
  for (const q of pieces) {
    const e = new THREE.BufferGeometry(); for (const k in attrs) e.setAttribute(k, new THREE.BufferAttribute(new P.array.constructor(0), attrs[k].itemSize, attrs[k].normalized)); e.boundingSphere = new THREE.Sphere();
    const box = new THREE.Box3(); for (let i = q.from; i < q.from + q.count; i++) box.expandByPoint(A.fromBufferAttribute(P, i)); const ball = box.getBoundingSphere(new THREE.Sphere()); let r = 0; for (let i = q.from; i < q.from + q.count; i++) r = Math.max(r, ball.center.distanceToSquared(A.fromBufferAttribute(P, i))); ball.radius = Math.sqrt(r);
    const m = put(onlyNear(new THREE.Mesh(e, mat)), q.shade); m.name = q.name; m.settle = () => { const t = whole(new THREE.BufferGeometry()); t.setDrawRange(q.from, q.count); t.boundingSphere = ball; m.geometry = t; };
  }
  for (const k in attrs) attrs[k].onUpload(free);
}

/** A model without its smallest triangles, as createBank reads it. */
const plain = (o, least) => { const m = o.userData.body, g = m.geometry, P = g.attributes.position, x = g.index?.array, n = x ? x.length : P.count, few = []; for (let i = 0; i < n; i += 3) { const [a, b, c] = x ? [x[i], x[i + 1], x[i + 2]] : [i, i + 1, i + 2]; if (area(P, a, b, c) >= least) few.push(a, b, c); }
  return { updateMatrixWorld: v => o.updateMatrixWorld(v), userData: { body: { skeleton: m.skeleton, material: m.material, geometry: { attributes: g.attributes, index: { array: few } } }, fx: o.userData.fx } }; };
/** things: [{ kind, spot: { x, y, z, ry } }]; make(kind, state): the model as it looks in that state. Returns set(i, state). */
export function farBank(scene, things, states, make, least = 0.1) {
  const poses = {}; for (const { kind } of things) for (const s of states) poses[kind + ':' + s] ??= plain(make(kind, s), least);
  const bank = createBank(poses, things.map(t => t.spot)); scene.add(...bank.meshes.map(onlyFar)); things.forEach((t, i) => bank.set(i, t.kind + ':' + states[0])); return (i, s) => bank.set(i, things[i].kind + ':' + s);
}
