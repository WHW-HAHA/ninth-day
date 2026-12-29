// Heaps across streets (C-097, docs/design/CITIES.md 0.5): what a squad has put up of armour plates and sandbags, kerb to kerb. All of them together are two draws, body and light, and none while there is none.
// The rules know the cells (src/sim/lines.js); here a row of plates 2.4 m wide stands on the line through them. Written anew only when one comes, goes, or is battered.
import * as THREE from 'three';
import { LINES } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';
import { bake, turned } from './bank.js';
import { groundY } from './world.js';
import { DAY } from './day.js';
import * as X from './models.js';

const W = 2.4, WORN = 0.5, { max, min, hypot, ceil } = Math;
/** The plates of a heap: [{ x, z }], from kerb to kerb on the line through its middle. */
export function plates(o) {
  const u = Math.cos(o.dir), v = -Math.sin(o.dir); let a = 0, b = 0; for (const c of o.cells) { const q = (L.cellX(c) - o.x) * u + (L.cellZ(c) - o.z) * v; a = min(a, q - 1.6); b = max(b, q + 1.6); }
  const n = max(1, ceil((b - a) / W - 0.15)), step = (b - a) / n; return Array.from({ length: n }, (_, i) => { const q = a + (i + 0.5) * step; return { x: o.x + u * q, z: o.z + v * q }; });
}

export function createHeaps(scene) {
  let kit = null, key = ''; const bone = new THREE.Bone(), sk = new THREE.Skeleton([bone]), I = new THREE.Matrix4(), ball = new THREE.Sphere(new THREE.Vector3(), 1); sk.update(); sk.update = () => {};
  function room(want) {
    const V = kit?.V ?? [0, 1].map(st => bake(X.roadblock(st))); if (kit && kit.cap >= want) return; const cap = max(16, want, (kit?.cap ?? 0) * 2);
    const meshes = [0, 1].map(w => {
      const f = V[0][w], n = max(V[0][w].n, V[1][w].n) * cap, g = new THREE.BufferGeometry(); for (const k in f.sizes) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(n * f.sizes[k]), f.sizes[k]));
      g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(n * 4), 4)); const q = new Uint8Array(n * 4); for (let i = 0; i < n; i++) q[i * 4] = 1; g.setAttribute('skinWeight', new THREE.BufferAttribute(q, 4)); g.boundingSphere = ball;
      const m = new THREE.SkinnedMesh(g, f.mat); m.bind(sk, I); m.boundingSphere = ball; m.matrixAutoUpdate = false; if (w) { m.layers.set(1); m.renderOrder = 2; } else { m.receiveShadow = true; m.castShadow = DAY; } scene.add(m); return m;
    }); for (const m of kit?.meshes ?? []) { m.removeFromParent(); m.geometry.dispose(); } kit = { V, meshes, cap };
  }
  function write(posts) {
    const list = posts.flatMap(o => plates(o).map(q => ({ ...q, dir: o.dir, worn: o.hp < o.maxHp * WORN }))); if (list.length) room(list.length); if (!kit) return; for (const m of kit.meshes) m.visible = !!list.length; if (!list.length) return;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of list) { x0 = min(x0, p.x); x1 = max(x1, p.x); z0 = min(z0, p.z); z1 = max(z1, p.z); } ball.center.set((x0 + x1) / 2, 0, (z0 + z1) / 2); ball.radius = hypot(x1 - x0, z1 - z0) / 2 + 4;
    kit.meshes.forEach((m, w) => { let d = 0; const A = m.geometry.attributes; for (const p of list) {
      const V = kit.V[+p.worn][w], c = Math.cos(p.dir), s = Math.sin(p.dir), y = groundY(p.x, p.z), at = V.position, nr = V.normal;
      for (let i = 0; i < V.n; i += 3) { if (!w && turned(nr[i * 3] * c + nr[i * 3 + 2] * s, nr[i * 3 + 1], nr[i * 3 + 2] * c - nr[i * 3] * s)) continue; for (let j = i; j < i + 3; j++, d++) {
        A.position.setXYZ(d, at[j * 3] * c + at[j * 3 + 2] * s + p.x, at[j * 3 + 1] + y, at[j * 3 + 2] * c - at[j * 3] * s + p.z); A.normal.setXYZ(d, nr[j * 3] * c + nr[j * 3 + 2] * s, nr[j * 3 + 1], nr[j * 3 + 2] * c - nr[j * 3] * s);
        for (const k in V.sizes) if (k !== 'position' && k !== 'normal') { const q = V.sizes[k]; for (let e = 0; e < q; e++) A[k].array[d * q + e] = V[k][j * q + e]; } } } }
      m.geometry.setDrawRange(0, d); for (const k in A) if (!k.startsWith('skin')) { A[k].clearUpdateRanges(); A[k].addUpdateRange(0, d * A[k].itemSize); A[k].needsUpdate = true; } });
  }
  return {
    /** After a step of the match. True when something has changed, so that the shadows are drawn anew. */
    sync(posts) { const k = posts.map(o => o.id + (o.hp < o.maxHp * WORN ? 'w' : '')).join(); if (k === key) return false; key = k; write(posts); return true; },
    get draws() { return kit?.meshes.filter(m => m.visible).length ?? 0; },
  };
}
