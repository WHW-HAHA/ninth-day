// A plain walking crowd for the test page: goes the quickest way over or round the rubble (rules.js, Way), dies where something lands on it. Not the game's horde.
import * as THREE from 'three';
import { Builder, rng } from '../builder.js';
import { layout as L } from '../shared/layout.js';
import { M } from '../game/look.js';
import { Way, HOME, pace } from './rules.js';

export function createWalkers(scene, ruin, ground, n = 700) {
  const b = new Builder(); b.box('horde', '#3a3630', 0, 0.75, 0, 0.5, 0.75, 0.3); b.box('horde', '#5d5648', 0, 1.5, 0.04, 0.26, 0.3, 0.28); b.box('horde', '#26262a', -0.13, 0, 0.08, 0.18, 0.78, 0.2, 0, 0.12); b.box('horde', '#26262a', 0.13, 0, -0.08, 0.18, 0.78, 0.2, 0, -0.12); b.box('horde', '#544a3c', -0.31, 0.85, 0.16, 0.13, 0.6, 0.14, 0, -0.5); b.box('horde', '#544a3c', 0.31, 0.85, 0.2, 0.13, 0.6, 0.14, 0, -0.7);
  const mat = M.horde.clone(); mat.onBeforeCompile = M.horde.onBeforeCompile; mat.customProgramCacheKey = M.horde.customProgramCacheKey; const mesh = new THREE.InstancedMesh(b.geometry('horde'), mat, n); mesh.frustumCulled = false; mesh.name = 'walkers'; scene.add(mesh); mesh.count = n;
  const { floor, sin, cos, atan2, abs, min, max } = Math;
  const R = rng(91), x = new Float32Array(n), y = new Float32Array(n), z = new Float32Array(n), ry = new Float32Array(n), v = new Float32Array(n), dead = new Float32Array(n).fill(-1), under = new Uint8Array(n), way = new Way('horde'); let seen = -1, wait = 0, from = null, felled = 0; const A = mesh.instanceMatrix.array;
  way.start(ruin, HOME); way.work(); seen = ruin.changed;
  const foot = i => { const g = ground(x[i], z[i]), h = ruin.high[max(0, L.cellOf(x[i], z[i]))] / 10; return g < h + 2.5 ? g : h; };   // the cells are 4 m, the houses 3: a walker that brushes a wall stays in the street
  function place(i) { const g = from ?? L.GATES[floor(R() * 10)], a = R() * 26, s = (R() * 2 - 1) * (g.half ?? 6); x[i] = g.x - g.d[0] * a + g.d[1] * s; z[i] = g.z - g.d[1] * a + g.d[0] * s; v[i] = 1.2 + R() * 0.9; dead[i] = -1; under[i] = 0; y[i] = foot(i); }
   for (let i = 0; i < n; i++) place(i);
  return {
    mesh, way, get felled() { return felled; }, set felled(k) { felled = k; },
    /** Puts all of them on a stretch of street around a point, walking from there. */
    gather(cx, cz, r) { for (let i = 0; i < n; i++) for (let t = 0; t < 40; t++) { const a = R() * 6.283, d = Math.sqrt(R()) * r, X = cx + cos(a) * d, Z = cz + sin(a) * d, c = L.cellOf(X, Z); if (c < 0 || way.next[c] < 0 || ruin.solid(c)) continue; x[i] = X; z[i] = Z; dead[i] = -1; under[i] = 0; y[i] = foot(i); break; } },
    /** Something came down on a cell: everybody in it is dead. */
    crush(c) { const cx = L.cellX(c), cz = L.cellZ(c); for (let i = 0; i < n; i++) if (dead[i] < 0 && abs(x[i] - cx) < 2.1 && abs(z[i] - cz) < 2.1) { dead[i] = 0; under[i] = 1; felled++; } },
    blast(cx, cz, r) { for (let i = 0; i < n; i++) if (dead[i] < 0 && (x[i] - cx) ** 2 + (z[i] - cz) ** 2 < r * r) { dead[i] = 0; felled++; } },
    update(dt) {
      wait -= dt; if (way.busy) way.work(1600); else if (seen !== ruin.changed && wait <= 0) { seen = ruin.changed; wait = 0.5; way.start(ruin, HOME); }
      for (let i = 0; i < n; i++) {
        let lie = 0; if (dead[i] >= 0) { dead[i] += dt; lie = min(1, dead[i] * 4); if (dead[i] > 14) place(i); } else {
          const c = L.cellOf(x[i], z[i]), t = c < 0 ? -1 : way.next[c]; if (t < 0) { place(i); continue; } const j = (i % 7 - 3) * 0.42, k = (i % 5 - 2) * 0.5, tx = L.cellX(t) + j - x[i], tz = L.cellZ(t) + k - z[i], a = atan2(tx, tz), d = atan2(sin(a - ry[i]), cos(a - ry[i])); ry[i] += d * min(1, dt * 4); const s = v[i] / pace('horde', ruin.high[c]) * dt, nx = x[i] + sin(ry[i]) * s, nz = z[i] + cos(ry[i]) * s, q = L.cellOf(nx, nz); if (q === c || way.next[q] >= 0 || way.dist[q] === 0) { x[i] = nx; z[i] = nz; } else { x[i] += (L.cellX(c) - x[i]) * dt; z[i] += (L.cellZ(c) - z[i]) * dt; ry[i] += dt * 2; } }
        if (!under[i]) y[i] += (foot(i) - y[i]) * min(1, dt * 10); const o = i * 16, S = sin(ry[i]), K = cos(ry[i]), p = lie * 1.5, cp = cos(p), sp = sin(p); A[o] = K; A[o + 1] = 0; A[o + 2] = -S; A[o + 4] = S * sp; A[o + 5] = cp; A[o + 6] = K * sp; A[o + 8] = S * cp; A[o + 9] = -sp; A[o + 10] = K * cp; A[o + 12] = x[i]; A[o + 13] = y[i] + lie * 0.15; A[o + 14] = z[i]; A[o + 15] = 1;
      } mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
/** Draws the quickest way of each kind of unit from a place to the lighthouse. */
export function createTrails(scene, ruin, ground) {
  const kinds = [['horde', '#ff5a48'], ['wick', '#ff9a3a'], ['anvil', '#6f8fff'], ['rain', '#d9dde0']], way = kinds.map(([k]) => new Way(k)), lines = kinds.map(([, c]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(400 * 3), 3)); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: c, depthTest: false })); l.frustumCulled = false; l.renderOrder = 9; l.visible = false; l.layers.set(1); scene.add(l); return l; }); let at = null, seen = -1, k = 0;
  return { kinds, hide() { at = null; for (const l of lines) l.visible = false; }, from(x, z) { at = [x, z]; seen = -1; }, cost: () => way.map(w => (at ? w.dist[L.cellOf(...at)] : 0)),
    update() { if (!at) return; if (seen !== ruin.changed && !way[k].busy) way[k].start(ruin, HOME); if (!way[k].busy) return; if (!way[k].work(1600)) return; const p = lines[k].geometry.attributes.position; let c = L.cellOf(...at), n = 0; while (c >= 0 && n < 400) { const x = L.cellX(c) + (k - 1.5) * 0.7, z = L.cellZ(c) + (k - 1.5) * 0.7; p.setXYZ(n++, x, Math.min(20, ground(x, z)) + 0.5, z); c = way[k].next[c]; } p.needsUpdate = true; lines[k].geometry.setDrawRange(0, n); lines[k].visible = n > 1; if (++k === 4) { k = 0; seen = ruin.changed; } } };
}
