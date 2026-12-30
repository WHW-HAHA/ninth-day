import * as THREE from 'three';
import { C } from '../tokens.js';

/* ================= 犬群：每座城两种比例、一副骨架，每只不超过 120 个三角形 =================
   上海：野狗（瘦长、垂耳、细尾拖着）+ 貉（矮圆、黑脸黑腿、短粗尾）。东京：野犬（立耳、卷尾翻在背上）+ 狐（窄身、大耳、和身子一样长的大尾巴）。
   不走 Kit：它们像尸群一样实例化，一个顶点最多挂两块骨头，姿态从一张小表里查（beast-pack.js）。朝 +z。
   骨头：hips > chest > neck > head，hips > tail > tail2，chest > armL/R > foreL/R，hips > thighL/R > shinL/R。 */
const V = (x, y, z) => new THREE.Vector3(x, y, z), PI2 = Math.PI * 2;
export const BONES = ['hips', 'chest', 'neck', 'head', 'tail', 'tail2', 'armL', 'foreL', 'armR', 'foreR', 'thighL', 'shinL', 'thighR', 'shinR'], PARENT = [-1, 0, 1, 2, 0, 4, 1, 6, 1, 8, 0, 10, 0, 12];
const bi = n => { const i = BONES.indexOf(n); if (i < 0) throw new Error('no bone ' + n); return i; };

class Pelt {
  constructor() { this.p = []; this.n = []; this.c = []; this.b = []; this.i = []; }
  add(q, n, col, bone, code) { const c = new THREE.Color(col), [a, b, w] = Array.isArray(bone) ? [bi(bone[0]), bi(bone[1]), bone[2]] : [bi(bone), 0, 0]; this.p.push(q.x, q.y, q.z); this.n.push(n.x, n.y, n.z); this.c.push(c.r, c.g, c.b); this.b.push(a, b, w, code); return this.p.length / 3 - 1; }
  // a skin over a row of rings. ring: { at, r: [across, along the second axis], bone, col, under (colour of the lowest point), code }. cap: 1 the far end, 2 the near end. skip: sides left open
  tube(path, sides, { turn = 0, cap = 0, skip = [] } = {}) {
    const P = path.map(q => V(...q.at)), pts = [], tri = []; let u = null;
    path.forEach((q, i) => { const t = P[Math.min(i + 1, P.length - 1)].clone().sub(P[Math.max(i - 1, 0)]).normalize(); u = u ? u.clone().addScaledVector(t, -u.dot(t)).normalize() : (Math.abs(t.y) > .8 ? V(0, 0, 1) : V(0, 1, 0)).cross(t).normalize(); const v = t.clone().cross(u);
      for (let j = 0; j < sides; j++) { const a = (j + turn) / sides * PI2; pts.push(P[i].clone().addScaledVector(u, Math.cos(a) * q.r[0]).addScaledVector(v, Math.sin(a) * q.r[1])); } });
    for (let i = 0; i + 1 < path.length; i++) for (let j = 0; j < sides; j++) { if (skip.includes(j)) continue; const a = i * sides + j, b = i * sides + (j + 1) % sides, c = b + sides, d = a + sides; tri.push([a, b, d], [b, c, d]); }
    this.end = pts.slice(-sides); const e = (path.length - 1) * sides; if (cap & 1) for (let j = 1; j + 1 < sides; j++) tri.push([e, e + j, e + j + 1]); if (cap & 2) for (let j = 1; j + 1 < sides; j++) tri.push([0, j + 1, j]);
    const x = V(), y = V(), real = tri.filter(([a, b, c]) => x.subVectors(pts[b], pts[a]).cross(y.subVectors(pts[c], pts[a])).lengthSq() > 1e-12); tri.length = 0; tri.push(...real);   // a ring of radius 0 (the tip of a tail) makes triangles with no area: not kept
    const N = pts.map(() => V(0, 0, 0)); for (const [a, b, c] of tri) { x.subVectors(pts[b], pts[a]).cross(y.subVectors(pts[c], pts[a])); N[a].add(x); N[b].add(x); N[c].add(x); }
    const low = Array.from({ length: sides }, (_, j) => Math.sin((j + turn) / sides * PI2)).reduce((m, s, j, l) => (s < l[m] ? j : m), 0);
    const id = pts.map((q, k) => { const r = path[Math.floor(k / sides)]; return this.add(q, N[k].lengthSq() ? N[k].normalize() : V(0, 1, 0), r.under && k % sides === low ? r.under : r.col, r.bone, r.code ?? 0); });
    for (const t of tri) this.i.push(...t.map(k => id[k])); return this;
  }
  // a flat piece seen from both sides (an ear), or from one (an eye)
  flat(a, b, c, bone, col, code = 0, both = true) { const n = V().subVectors(V(...b), V(...a)).cross(V().subVectors(V(...c), V(...a))).normalize(), k = [a, b, c].map(q => this.add(V(...q), n, col, bone, code)); this.i.push(...k); if (both) { const m = n.clone().negate(), j = [a, c, b].map(q => this.add(V(...q), m, col, bone, code)); this.i.push(...j); } return this; }
  // what has been done to it (C-096, C-175): the tail is cut off square and shows dark flesh; between the shoulder blades a cut, and in it one black slab, upright, a needle of red light down the middle of its front and of its back: the only thing on the animal that gives light
  quad(a, b, c, d, bone, col, code) { this.flat(a, b, c, bone, col, code, false); return this.flat(a, c, d, bone, col, code, false); }
  stump() { const [a, b, c] = this.end, n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(), g = [a, b, c].map(q => q.clone().addScaledVector(n, .004).toArray()); return this.flat(...g, 'tail', C.beastCut, 0, false); }
  // W, D: half width and half depth of the chest it stands in. The flesh is a sharp lozenge lying on the two slopes of the back, not a mat over them; the slab goes down far enough to stand in it
  slab(z, y, [w, h, t], W, D) {
    const x = w / 2, a = z + t / 2, b = z - t / 2, k = y - x / W * D - .03, q = y + h, B = C.slabBlack, at = this.p.length, r = .72, F = [0, y + .016, z + .15], E = [0, y + .016, z - .3]; for (const s of [1, -1]) this.flat(...(s > 0 ? [F, [r * W + .014, y - r * D + .014, z - .04], E] : [E, [-r * W - .014, y - r * D + .014, z - .04], F]), 'chest', C.beastCut, 0, false);
    this.quad([-x, k, a], [x, k, a], [x, q, a], [-x, q, a], 'chest', B, 0).quad([x, k, b], [-x, k, b], [-x, q, b], [x, q, b], 'chest', B, 0).quad([x, k, a], [x, k, b], [x, q, b], [x, q, a], 'chest', B, 0).quad([-x, k, b], [-x, k, a], [-x, q, a], [-x, q, b], 'chest', B, 0);
    this.quad([-x, q, a], [x, q, a], [x, q, b], [-x, q, b], 'chest', C.slabTop, 0); const n = w / 16, y0 = y + h * .42, y1 = y + h * .96, red = new THREE.Color(C.logosRed).multiplyScalar(.8 / 6);      // the top is plain; one triangle a face keeps the count at 119: wide at the top (an eighth of the slab), a point at the bottom
    this.flat([-n, y1, a + .004], [0, y0, a + .004], [n, y1, a + .004], 'chest', red, 9, false).flat([n, y1, b - .004], [0, y0, b - .004], [-n, y1, b - .004], 'chest', red, 9, false);
    for (let i = at + 18; i < this.p.length; i += 3) this.p[i + 2] -= (this.p[i + 1] - y) * .14; return this;      // it trots and runs with the chest dipped: leaned back by that much, the slab is upright on the move
  }
}

/** 一只犬科动物。o 是比例（米）：L 肩到髋，hS 肩高，hH 髋高，w/d 胸的半宽和半深，waist [半宽, 半深]，neck 颈长，up 颈抬多少（弧度），head [长, 半宽, 半高, 嘴半宽]，leg 腿粗，knee/hock 前膝和后跗的高度，ear、tail 见下。 */
function canine(o, c) {
  const f = new Pelt(), zS = o.L / 2, zH = -o.L / 2, yC = o.hS - o.d, top = (o.hS + o.hH) / 2 - .015, zN = zS + .1 + o.neck * Math.cos(o.up), yN = o.hS - o.d * .45 + o.neck * Math.sin(o.up), [hl, hw, hh, mw] = o.head, yHp = o.hH - o.d * .7;
  const at = { hips: [0, o.hH - o.d * .6, zH + .04], chest: [0, yC, zS - .1], neck: [0, o.hS - o.d * .55, zS + .08], head: [0, yN, zN - .02], tail: [0, o.hH - o.d * .3, zH - .13], tail2: null };
  f.tube([{ at: [0, o.hH - o.d * .42, zH - .17], r: [0, 0], bone: 'hips', col: c.fur, under: c.under, code: 1 }, { at: [0, o.hH - o.d * .62, zH], r: [o.w * .95, o.d * .62], bone: 'hips', col: c.fur, under: c.under, code: 1 },
    { at: [0, top - o.waist[1], -o.L * .08], r: o.waist, bone: ['hips', 'chest', .5], col: c.fur, under: c.under, code: 2 }, { at: [0, yC, zS - .06], r: [o.w, o.d], bone: 'chest', col: c.fur, under: c.under, code: 3 },
    { at: [0, o.hS - o.d * .62, zS + .13], r: [o.w * .5, o.d * .62], bone: ['chest', 'neck', .5], col: c.fur, under: c.chest ?? c.under, code: 4 }, { at: [0, yN, zN], r: [hw * .62, hh * .95], bone: ['neck', 'head', .5], col: c.fur, under: c.chest ?? c.under, code: 4 }], 4);
  f.tube([{ at: [0, yN + .01, zN - .05], r: [hw, hh], bone: 'head', col: c.fur, code: 4 }, { at: [0, yN, zN + hl * .42], r: [hw * .95, hh * .95], bone: 'head', col: c.face ?? c.fur }, { at: [0, yN - hh * .5, zN + hl], r: [mw, mw * .9], bone: 'head', col: c.nose ?? c.face ?? c.fur }], 4, { cap: 1 });
  for (const s of [-1, 1]) { const a = s < 0 ? 'L' : 'R', turn = s < 0 ? 1.5 : 0, xF = s * o.w * .8, xH = s * o.w * .74, g = o.leg;
    at['arm' + a] = [xF, yC - o.d * .2, zS - .02]; at['fore' + a] = [xF, o.knee, zS - .03]; const yK = o.hock + (yHp - o.hock) * .5, zK = zH + .15 * o.hH, zT = zH - .25 * o.hH, zP = zH - .13 * o.hH;      // the hind leg is a Z: stifle forward, hock back, paw under the hip
    at['thigh' + a] = [xH, yHp, zH + .03]; at['shin' + a] = [xH, yK, zK];
    f.tube([{ at: [xF, yC - o.d * .15, zS - .02], r: [g * 1.3, g * 1.8], bone: 'arm' + a, col: c.fur, code: 3 }, { at: [xF, o.knee, zS - .03], r: [g * .95, g * 1.1], bone: ['arm' + a, 'fore' + a, .5], col: c.legs }, { at: [xF, .035, zS + .04], r: [g * .75, g * 1.05], bone: 'fore' + a, col: c.legs }], 3, { turn, skip: [1] });
    f.tube([{ at: [xH, yHp, zH + .04], r: [g * 1.6, g * 2.9], bone: 'thigh' + a, col: c.fur, code: 1 }, { at: [xH, yK, zK], r: [g * 1.25, g * 1.7], bone: ['thigh' + a, 'shin' + a, .4], col: c.fur, code: 1 }, { at: [xH, o.hock * .8, zT], r: [g * .8, g * .85], bone: 'shin' + a, col: c.legs }, { at: [xH, .035, zP], r: [g * .9, g * 1.3], bone: 'shin' + a, col: c.legs }], 3, { turn, skip: [1] });
    const e = o.ear, ex = s * hw, ey = yN + hh * .75, ez = zN + .02;                                           // ear: [kind, size]
    if (e[0] === 'lop') f.flat([ex * .5, ey + hh * .25, ez + .05], [ex * .95, ey, ez - .03], [ex * 1.35, ey - e[1], ez + .06], 'head', c.ear ?? c.fur, 0, false);
    else f.flat([ex * .25, ey + hh * .2, ez + .06], [ex * 1.0, ey - hh * .2, ez - .02], [ex * (e[0] === 'round' ? .95 : 1.05), ey + e[1], ez - .02], 'head', c.ear ?? c.fur, 0, false);
    f.flat([ex * .62, yN + hh * .62, zN + hl * .46], [ex * .95, yN + hh * .34, zN + hl * .42], [ex * .76, yN + hh * .42, zN + hl * .56], 'head', c.eye, 0, false); }      // the eyes give no light (C-175)
  const T = o.tail.map(([y, z, r]) => [y, z, r]), half = 1; at.tail2 = [0, T[half][0], zH + T[half][1]];
  f.tube(T.map(([y, z, r], i) => ({ at: [0, y, zH + z], r: [r, r], bone: 'tail', col: c.tailCol ?? c.fur, code: i < half ? 1 : 5 })), 3, { turn: .25 });
  f.stump(); f.slab(zS - .02, o.hS, o.slab, o.w, o.d);
  return { ...f, at, tris: f.i.length / 3 };
}

/** 一座城的两种：{ kinds: [{ name, p, n, c, b, i, tris, at: 骨头位置 }], bones, parent, mange, bare, size }。p 是参数文件解出来的。 */
export default function makeDogs(p, city) {
  const tk = city === 'tokyo', A = { fur: p.furA, under: p.underA, legs: p.underA, eye: p.eye }, B = { fur: p.furB, under: p.underB, legs: p.underB, eye: p.eye };
  const kinds = tk ? [
    ['野犬', canine({ L: .7, hS: .8, hH: .78, w: .25, d: .2, waist: [.115, .12], neck: .2, up: .5, head: [.38, .18, .11, .075], leg: .065, knee: .4, hock: .36, ear: ['prick', .17], tail: [[.74, -.12, .07], [.93, -.24, .075]], slab: [.27, .5, .13] }, { ...A, chest: p.underA, tailCol: p.underA })],
    ['狐', canine({ L: .56, hS: .5, hH: .5, w: .185, d: .12, waist: [.085, .085], neck: .2, up: .55, head: [.32, .14, .08, .04], leg: .045, knee: .26, hock: .24, ear: ['prick', .22], tail: [[.45, -.1, .05], [.38, -.62, .17]], slab: [.22, .44, .11] }, { ...B, chest: p.markB, ear: p.underB })],
  ] : [
    ['野狗', canine({ L: .8, hS: .86, hH: .84, w: .25, d: .215, waist: [.11, .105], neck: .22, up: .35, head: [.42, .175, .105, .08], leg: .065, knee: .44, hock: .4, ear: ['lop', .15], tail: [[.76, -.13, .06], [.6, -.36, .05]], slab: [.27, .5, .13] }, A)],
    ['貉', canine({ L: .5, hS: .47, hH: .47, w: .25, d: .17, waist: [.2, .16], neck: .12, up: .3, head: [.26, .17, .095, .055], leg: .055, knee: .2, hock: .18, ear: ['round', .09], tail: [[.4, -.1, .1], [.3, -.4, .14]], slab: [.27, .42, .13] }, { ...B, face: p.markB, nose: p.markB, tailCol: p.furB })],
  ];
  for (const [, k] of kinds) { for (let i = 0; i < k.p.length; i++) k.p[i] *= p.size; for (const n in k.at) k.at[n] = k.at[n].map(v => v * p.size); }
  return { kinds: kinds.map(([name, k]) => ({ name, ...k })), bones: BONES, parent: PARENT, mange: p.mange, bare: p.skin, size: p.size };
}
