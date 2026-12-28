import * as THREE from 'three';
import { Kit } from '../kit.js';
import { C } from '../tokens.js';

const PI = Math.PI;
/* ================= respawn mark: a ring of 30 bays round the foot of the lighthouse, one per player ================= */
export default function makeRespawn(p, { r, y }) {
  const k = new Kit(), pt = (a, q) => [Math.sin(a) * q, y + .03, Math.cos(a) * q], c = v => new THREE.Color(C.markAmber).multiplyScalar(v), arc = (a0, a1, r0, r1, col, n = 1) => { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n; k.fxTri([pt(a, r0), pt(b, r0), pt(b, r1)], [[0, 0], [0, 0], [0, 0]], 6, col); k.fxTri([pt(a, r0), pt(b, r1), pt(a, r1)], [[0, 0], [0, 0], [0, 0]], 6, col); } };
  for (let i = 0; i < 30; i++) { const a = i / 30 * PI * 2, d = PI / 30, m = .74; arc(a - d, a + d, r, r + .16, c(.55), 2); const s = d * m; arc(a - s, a - s + .012, r + .5, r + 2.6, c(.34)); arc(a + s - .012, a + s, r + .5, r + 2.6, c(.34)); arc(a - s, a + s, r + 2.6, r + 2.72, c(.34)); k.fxTri([pt(a - s * .4, r + 1.3), pt(a + s * .4, r + 1.3), pt(a, r + 1.95)], [[0, 0], [0, 0], [0, 0]], 6, c(.22)); k.push(...pt(a, r - .3), a).cbox('dark', C.gunmetal, 0, -.03, 0, .34, .1, .2, 0).cbox('glowS', C.markAmber, 0, .07, 0, .2, .02, .09, 0).pop(); }
  return k.done();
}
