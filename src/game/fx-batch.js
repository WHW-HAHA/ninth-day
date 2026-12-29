// The light and shadow on the ground under every unit is a skinned mesh of its own (kit.js: stamp), some sixty triangles in one draw each. Thirty units in one square: thirty draws for next to nothing (C-095).
// From MANY on they are one: all their triangles in one mesh, whose skeleton is made of the few bones they hang on. Below that nothing is different, not by a single pixel.
// Aircraft are a mesh of their own: they hang above the others, and their beams and rotors have to be laid over what is on the ground.
import * as THREE from 'three';
import { FX } from './kit.js';

const MANY = 8, FLYING = 4, SLACK = 1, SIZES = { position: 3, normal: 3, color: 3, aF: 3 }, I = new THREE.Matrix4(), M = new THREE.Matrix4(), known = new WeakMap();
/** What a unit's mesh of light brings along: its corners, and which bones they use. par: the slot of its wear and tear (kit.js: PAR). */
function read(g) {
  let r = known.get(g); if (r) return r; const A = g.attributes, ix = g.index?.array, n = ix ? ix.length : A.position.count, bones = [], bone = new Uint16Array(n); r = { n, bones, bone, par: 0 };
  for (const k in SIZES) { const a = A[k], s = SIZES[k], v = r[k] = new Float32Array(n * s); for (let i = 0; i < n; i++) for (let q = 0; q < s; q++) v[i * s + q] = a.getComponent(ix ? ix[i] : i, q); }
  for (let i = 0; i < n; i++) { const e = ix ? ix[i] : i, b = A.skinIndex.getX(e); let j = bones.indexOf(b); if (j < 0) j = bones.push(b) - 1; bone[i] = j; r.par = Math.max(r.par, A.skinIndex.getW(e)); } known.set(g, r); return r;
}
function batch(scene, many, mine) {
  let mesh = null, room = 0, slots = 0, used = [], list = [];
  function build(corners, bones) {
    mesh?.removeFromParent(); mesh?.geometry.dispose(); mesh?.skeleton.dispose(); room = corners; slots = bones; const g = new THREE.BufferGeometry(), sw = new Uint8Array(room * 4); for (let i = 0; i < room; i++) sw[i * 4] = 1;
    for (const k in SIZES) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(room * SIZES[k]), SIZES[k]).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint16Array(room * 4), 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    const sk = new THREE.Skeleton(new Array(slots).fill(null), new Array(slots).fill(I)); sk.update = pose; mesh = new THREE.SkinnedMesh(g, FX); mesh.name = 'unit-ground'; mesh.bind(sk, I); mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 999); mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.layers.set(1); mesh.renderOrder = 2; scene.add(mesh);
  }
  /** Asked for by the renderer once everybody's bones are where they belong this frame. */
  function pose() { const m = this.boneMatrices; let o = 0; for (const { r, u } of used) { const { bones, boneInverses } = u.body.skeleton; for (const b of r.bones) { M.multiplyMatrices(bones[b].matrixWorld, boneInverses[b]).toArray(m, o * 16); o++; } if (r.par) m.set(u.par, o++ * 16); } if (this.boneTexture) this.boneTexture.needsUpdate = true; }
  function fill() {
    let n = 0, b = 0; for (const { r } of used) { n += r.n; b += r.bones.length + 1; } if (!mesh || n > room || b > slots) build(Math.max(n, Math.ceil(room * 1.5)), Math.max(b, slots, 160));
    const A = mesh.geometry.attributes; let v = 0, o = 0; for (const { r } of used) { for (const k in SIZES) A[k].array.set(r[k], v * SIZES[k]); const w = r.par ? o + r.bones.length : 0, S = A.skinIndex.array; for (let i = 0; i < r.n; i++) { S[(v + i) * 4] = o + r.bone[i]; S[(v + i) * 4 + 3] = w; } v += r.n; o += r.bones.length + (r.par ? 1 : 0); }
    for (const k of [...Object.keys(SIZES), 'skinIndex']) { A[k].clearUpdateRanges(); A[k].addUpdateRange(0, v * A[k].itemSize); A[k].needsUpdate = true; } mesh.geometry.setDrawRange(0, v);
  }
  /** Lights lie over one another in the order the renderer would take them, far ones first. By less than SLACK metres nobody trades places, so that the mesh is not written anew every frame. */
  const depth = q => { const p = q.u.group.position; return p.z * 0.55 + p.y * 0.83; };
  function sort() { let moved = false; for (const q of used) q.d = depth(q); for (let i = 1; i < used.length; i++) for (let j = i; j > 0 && used[j - 1].d > used[j].d + SLACK; j--) { const o = used[j]; used[j] = used[j - 1]; used[j - 1] = o; moved = true; } return moved; }
  return units => {
    let k = 0; for (const u of units) if (u.shown && mine(u.model.userData)) k++; const on = k >= many; list.length = 0; if (on) for (const u of units) if (u.shown && mine(u.model.userData)) list.push(u);
    let same = list.length === used.length; if (same) for (const q of used) if (!list.some(u => u.model === q.u.group && u.model.userData.fx.geometry === q.g)) { same = false; break; }
    if (!same) { for (const q of used) q.u.fx.visible = true; used.length = 0; for (const u of list) { const d = u.model.userData, g = d.fx.geometry; used.push({ u: { fx: d.fx, body: d.body, par: d.par, group: u.model }, g, r: read(g), d: 0 }); d.fx.visible = false; } }
    if ((sort() || !same) && used.length) fill(); if (!mesh) return; mesh.visible = on; if (on) { const c = mesh.boundingSphere.center.set(0, 5, 0); for (const q of used) c.addScaledVector(q.u.group.position, 1 / used.length); }
  };
}
/** frame(units): once a frame, after the units have been posed. units: those of actors.js; with none everybody draws his own. */
export function createFxBatch(scene) { const all = [batch(scene, MANY, d => d.fx && !d.setAltitude), batch(scene, FLYING, d => d.fx && d.setAltitude)]; return { frame(units) { for (const f of all) f(units); } }; }
