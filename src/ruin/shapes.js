// What broken masonry is made of: outlines cut beforehand, kept in one small texture, so that every piece in the air and on the ground is drawn with one geometry, whatever its shape.
import * as THREE from 'three';
import { rng } from '../builder.js';

export const K = 10;                                                  // corners of an outline
const R = rng(5150), TAU = Math.PI * 2;
/** Exactly K points round a polygon: the longest edges are split, and the new points pushed about a little so that no edge stays straight. */
function ragged(poly, amp) { const p = poly.map(q => [...q, 0]); while (p.length < K) { let b = 0, m = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length], d = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]); if (d > m) { m = d; b = i; } } const q = p[(b + 1) % p.length], a = p[b], t = R.range(0.35, 0.65), nx = -(q[1] - a[1]) / m, ny = (q[0] - a[0]) / m, k = R.range(-1, 0.45) * amp * m; p.splice(b + 1, 0, [a[0] + (q[0] - a[0]) * t - nx * k, a[1] + (q[1] - a[1]) * t - ny * k, 1]); } return p.slice(0, K).map(q => [q[0], q[1]]); }
const half = (poly, nx, ny, c) => { const o = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], da = a[0] * nx + a[1] * ny - c, db = b[0] * nx + b[1] * ny - c; if (da <= 0) o.push(a); if (da * db < 0) { const t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return o; };
const area = p => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - a[1] * b[0]; } return s / 2; };
const mid = p => { let x = 0, y = 0, s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], c = a[0] * b[1] - a[1] * b[0]; x += (a[0] + b[0]) * c; y += (a[1] + b[1]) * c; s += c; } return [x / s / 3, y / s / 3]; };
const RECT = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
/** { pts, cx, cy: middle in the parent's own square, hx, hy: half its size there, share: of the parent's area, kids: shapes that together make this one } */
export const SHAPES = []; const put = (poly, amp, kids = []) => { const [cx, cy] = mid(poly), pts = ragged(poly.map(([x, y]) => [x - cx, y - cy]), amp); let hx = 0, hy = 0; for (const [x, y] of pts) { hx = Math.max(hx, Math.abs(x)); hy = Math.max(hy, Math.abs(y)); } SHAPES.push({ pts, cx, cy, hx, hy, share: area(poly), kids }); return SHAPES.length - 1; };
export const PANELS = [], ROCKS = [];
for (let v = 0; v < 7; v++) {                                          // a panel of wall or floor, and the three to five pieces it breaks into
  const seeds = [], n = 3 + v % 3; for (let i = 0; i < n; i++) { let b = null, m = -1; for (let t = 0; t < 12; t++) { const q = [R.range(-.42, .42), R.range(-.42, .42)], d = Math.min(9, ...seeds.map(s => Math.hypot(s[0] - q[0], s[1] - q[1]))); if (d > m) { m = d; b = q; } } seeds.push(b); }
  const kids = seeds.map((s, i) => { let p = RECT; seeds.forEach((o, j) => { if (j !== i) { const nx = o[0] - s[0], ny = o[1] - s[1]; p = half(p, nx, ny, nx * (o[0] + s[0]) / 2 + ny * (o[1] + s[1]) / 2); } }); return put(p, 0.045); });
  const edge = RECT.map(([x, y]) => [x * R.range(0.93, 1.0), y * R.range(0.94, 1.0)]); PANELS.push(put(edge, 0.035, kids));
}
for (let v = 0; v < 7; v++) { const p = []; const n = 5 + v % 3; for (let i = 0; i < n; i++) { const a = (i + R.range(-.3, .3)) / n * TAU, r = R.range(0.34, 0.55); p.push([Math.cos(a) * r, Math.sin(a) * r]); } ROCKS.push(put(p, 0.1)); }

/** x, y of a corner on the face, then on the back, which is a little smaller and crooked: a piece is never a clean slice. */
export const tShape = (() => { const n = SHAPES.length, a = new Float32Array(K * 2 * n * 4); SHAPES.forEach((s, j) => s.pts.forEach(([x, y], i) => { const rock = ROCKS.includes(j), o = (j * K * 2 + i * 2) * 4, k = rock ? R.range(0.45, 0.95) : R.range(0.88, 1.0); a.set([x, y, rock ? R.range(0.55, 1) : 1, 0, x * k, y * k, rock ? R.range(0.5, 1) : 1, 0], o); })); const t = new THREE.DataTexture(a, K * 2, n, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; })();

/** One piece: face, back, rim and four iron bars. c: corner number (K: the middle), face or back (0, 1), 0 body or 1 + bar; f: which surface, and for a bar how far out and to which side. */
export function pieceGeometry() {
  const c = [], f = [], v = (i, s, surf) => { c.push(i, s, 0); f.push(surf, 0, 0); };
  for (let i = 0; i < K; i++) { const j = (i + 1) % K; v(K, 0, 0); v(i, 0, 0); v(j, 0, 0); v(K, 1, 1); v(j, 1, 1); v(i, 1, 1); v(i, 0, 2); v(i, 1, 2); v(j, 1, 2); v(i, 0, 2); v(j, 1, 2); v(j, 0, 2); }
  for (let b = 0; b < 4; b++) for (let k = 0; k < 2; k++) for (const [t, s] of [[k, -1], [k, 1], [k + 1, 1], [k, -1], [k + 1, 1], [k + 1, -1]]) { c.push(b, 0, 1 + b); f.push(3, t / 2, s); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('f', new THREE.Float32BufferAttribute(f, 3)); g.instanceCount = 0; return g;
}

/** The same for a small screen (C-111), where most of the triangles above end in less than a pixel: only the face that looks at the camera (corner y = 2: the vertex shader picks it), straight bars, and with `small` every other corner and no bars. A box has no visible back, so the picture is the same. */
export function leanGeometry(small = false) {
  const c = [], f = [], step = small ? 2 : 1, v = (i, s, surf) => { c.push(i, s, 0); f.push(surf, 0, 0); };
  for (let i = 0; i < K; i += step) { const j = (i + step) % K; v(K, 2, 0); v(i, 2, 0); v(j, 2, 0); v(i, 0, 2); v(i, 1, 2); v(j, 1, 2); v(i, 0, 2); v(j, 1, 2); v(j, 0, 2); }
  if (!small) for (let b = 0; b < 4; b++) for (const [t, s] of [[0, -1], [0, 1], [1, 1], [0, -1], [1, 1], [1, -1]]) { c.push(b, 0, 1 + b); f.push(3, t, s); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('f', new THREE.Float32BufferAttribute(f, 3)); g.instanceCount = 0; return g;
}

/** Only for the moving shadows of the day (C-228): 18 triangles instead of 56. The face turned to the sun with all its corners (corner y = 2, the shader picks it: the camera of that map stands in the sun), and the rim over every other corner. The far face lies behind these two whatever way the piece is turned, and iron of 4 cm is less than a texel (11.5 cm). */
export function shadeGeometry() {
  const c = [], f = [], v = (i, s, surf) => { c.push(i, s, 0); f.push(surf, 0, 0); };
  for (let i = 1; i + 1 < K; i++) { v(0, 2, 0); v(i, 2, 0); v(i + 1, 2, 0); }
  for (let i = 0; i < K; i += 2) { const j = (i + 2) % K; v(i, 0, 2); v(i, 1, 2); v(j, 1, 2); v(i, 0, 2); v(j, 1, 2); v(j, 0, 2); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('f', new THREE.Float32BufferAttribute(f, 3)); g.instanceCount = 0; return g;
}

/** The loose stuff on one 4 x 4 m square of rubble: slabs on edge, blocks, bricks, bent bars. In the order of size, so that drawing only the beginning leaves the big ones. e: x, z of the block it belongs to, height at which it shows, sort (0 concrete, 1 brick, 2 plaster, 3 iron, 4 wood). */
export function litterGeometry(n = 9) {
  const p = [], e = [], M = new THREE.Matrix4(), V = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), SIZE = [2.7, 2.1, 1.6, 1.25, 1.0, 0.9, 0.7, 0.6, 0.5]; let small = 0;
  for (let i = 0; i < n; i++) {
    const s = SIZE[i], slab = i < 4 || i === 6, sides = 5 + i % 3, x = i === 0 ? 0.3 : R.range(-1.9, 1.9), z = i === 0 ? -0.4 : R.range(-1.9, 1.9), show = [0.35, 0.6, 0.25, 0.9, 0.12, 0.45, 0.2, 0.08, 0.5][i], sort = [0, 2, 0, 1, 0, 0, 2, 1, 0][i];
    const top = [], bot = []; for (let k = 0; k < sides; k++) { const a = (k + R.range(-.28, .28)) / sides * TAU, r = s * R.range(0.36, 0.56); top.push([Math.cos(a) * r, (slab ? 0.13 : s * R.range(0.18, 0.36)), Math.sin(a) * r]); const q = R.range(0.75, 1.1); bot.push([Math.cos(a) * r * q, -(slab ? 0.13 : s * R.range(0.2, 0.36)), Math.sin(a) * r * q]); }
    M.compose(V.set(0, slab ? s * 0.12 : s * 0.06, 0), Q.setFromEuler(E.set(R.range(-.55, .55) * (slab ? 1 : 0.7), R() * TAU, R.range(-.55, .55) * (slab ? 1 : 0.7))), new THREE.Vector3(1, 1, 1)); for (const l of [top, bot]) l.forEach((q, k) => { V.set(...q).applyMatrix4(M); l[k] = [V.x, V.y, V.z]; });
    const tri = (...t) => { for (const q of t) { p.push(...q); e.push(x, z, show, sort); } }; for (let k = 1; k + 1 < sides; k++) { tri(top[0], top[k + 1], top[k]); } for (let k = 0; k < sides; k++) { const j = (k + 1) % sides; tri(top[k], top[j], bot[j]); tri(top[k], bot[j], bot[k]); }
    if (i === 0 || i === 2) for (let b = 0; b < 3; b++) { const a = top[b], d = R.range(0.5, 1.1), u = [a[0] * 1.0, a[1] - 0.08, a[2]], w = [a[0] * (1.4 + d * 0.3), a[1] + d * 0.35, a[2] * (1.4 + d * 0.2)], t = [w[0] * 1.12, w[1] + R.range(-.35, .4), w[2] * 1.12], k = 0.035; for (const [A, B] of [[u, w], [w, t]]) for (const [ox, oy] of [[k, 0], [0, k]]) { const q = (P, g) => { p.push(P[0] + ox * g, P[1] + oy * g, P[2] + (ox ? k * 0.3 : 0) * g); e.push(x, z, show, 3); }; q(A, -1); q(A, 1); q(B, 1); q(A, -1); q(B, 1); q(B, -1); } }
    if (i === 3) small = p.length / 3;
  }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('e', new THREE.Float32BufferAttribute(e, 4)); g.instanceCount = 0; g.userData = { all: p.length / 3, few: small }; return g;
}

/** The big stones of g, the very same ones, and of their iron only the flat side of two bars in three: 7 cm are half a pixel on a tablet (C-111). */
export function leanLitter(g) {
  const P = g.attributes.position.array, E = g.attributes.e.array, p = [], e = []; let bar = 0; for (let i = 0; i < g.userData.few;) { const iron = E[i * 4 + 3] === 3, n = iron ? 12 : 3, k = iron ? bar++ % 6 < 4 ? 6 : 0 : 3; for (let j = i; j < i + k; j++) { p.push(P[j * 3], P[j * 3 + 1], P[j * 3 + 2]); e.push(E[j * 4], E[j * 4 + 1], E[j * 4 + 2], E[j * 4 + 3]); } i += n; }
  const o = new THREE.InstancedBufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); o.setAttribute('e', new THREE.Float32BufferAttribute(e, 4)); o.instanceCount = 0; return o;
}

/** 64 x 64 numbers from 0 to 255: how the drawn surface of the rubble differs from the smooth one, every metre. The page's physics and the shaders read the same ones. */
export const NOISE = Uint8Array.from({ length: 4096 }, () => R() * 256 | 0), tNoise = new THREE.DataTexture(NOISE, 64, 64, THREE.RedFormat); tNoise.needsUpdate = true;

/** Broken concrete seen from above, tiling (12 m, 5 cm a pixel): slope in x and z, light (below 1 only on the side turned from the sun of the picture, so no shard ever has a line all round it), and which shard it is.
 * Flat plates with three to five straight edges and sharp corners, from a hand to two and a half metres wide, thrown over each other in any order (ART-166: round stones of one size, each with a dark ring, are a cobbled street). Worked out once at start. */
export function rubbleTexture() {
  for (let i = 0; i < 1734; i++) R();                                  // the loose stones (litterGeometry) come next in the same row of numbers and stay as they are
  const S = 256, Q = rng(1660), a = new Uint8Array(S * S * 4).fill(255), n = 520;
  for (let k = 0; k < n; k++) {
    const r = k < 90 ? 26 : 4 + 22 * Q() ** 2.2, x0 = Q() * S, y0 = Q() * S, m = 3 + Math.floor(Q() * 3), turn = Q() * TAU, long = 0.55 + Q() * 0.45, c = Math.cos(turn), s = Math.sin(turn), e = [], id = Q() * 255, gx = 127.5 + (Q() - 0.5) * 46, gy = 127.5 + (Q() - 0.5) * 46, cast = 1.5 + r * 0.14, B = Math.ceil(r * 1.5 + cast);
    for (let i = 0; i < m; i++) { const w = (i + (Q() - 0.5) * 0.55) / m * TAU; e.push(Math.cos(w), Math.sin(w), r * (0.55 + Q() * 0.35)); }
    const out = (x, y) => { const u = x * c + y * s, v = (y * c - x * s) / long; let d = -99; for (let i = 0; i < e.length; i += 3) d = Math.max(d, u * e[i] + v * e[i + 1] - e[i + 2]); return d; };
    for (let j = -B; j <= B; j++) for (let i = -B; i <= B; i++) { if (i * i + j * j > B * B) continue; const o = ((Math.floor(y0) + j + S * 2) % S * S + (Math.floor(x0) + i + S * 2) % S) * 4; if (out(i, j) <= 0) { a[o] = gx; a[o + 1] = gy; a[o + 2] = 255; a[o + 3] = id; } else if (out(i - cast, j - cast * 0.8) <= 0) a[o + 2] = Math.min(a[o + 2], 70); }
  }
  const t = new THREE.DataTexture(a, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

/** The inside of one bay on one floor, all parts of it; the vertex shader folds away what an instance does not have (see KIT in skins.js). q: part, side, place along, corner. The parts a small screen can do without come last. */
export function roomGeometry() {
  const p = [], q = [], v = (part, side, i, e, x = 0, y = 0, z = 0) => { p.push(x, y, z); q.push(part, side, i, e); }, quad = (part, side, a, b, c, d) => { for (const [i, e] of [a, b, c, a, c, d]) v(part, side, i, e); }, N = 12;
  for (let s = 0; s < 4; s++) for (let i = 0; i < N; i++) { v(0, s, 0, 2); v(0, s, i, 0); v(0, s, i + 1, 0); quad(0, s, [i, 0], [i + 1, 0], [i + 1, 1], [i, 1]); }                    // floor slab: a fan to the middle, and its broken edge
  for (let s = 0; s < 4; s++) for (let i = 0; i < N; i++) { quad(1, s, [i, 0], [i + 1, 0], [i + 1, 1], [i, 1]); quad(1, s, [i, 1], [i + 1, 1], [i + 1, 2], [i, 2]); }                     // inside of the outer walls, and the top of what is left of them
  for (let s = 0; s < 2; s++) for (let i = 0; i < N; i++) { quad(2, s, [i, 0], [i + 1, 0], [i + 1, 1], [i, 1]); quad(2, s, [i, 1], [i + 1, 1], [i + 1, 2], [i, 2]); quad(2, s, [i, 3], [i + 1, 3], [i + 1, 2], [i, 2]); }   // two walls across
  const few = p.length / 3, box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0).toNonIndexed().attributes.position.array;
  for (let k = 0; k < 4; k++) for (let i = 0; i < box.length; i += 3) v(4, k, 0, 0, box[i], box[i + 1], box[i + 2]);
  for (let k = 0; k < 4; k++) for (let i = 0; i < box.length; i += 3) v(5, k, 0, 0, box[i], box[i + 1], box[i + 2]);
  for (let s = 0; s < 4; s++) for (let b = 0; b < 7; b++) for (const [a, c] of [[0, 1], [1, 2]]) quad(3, s, [b, a * 2], [b, a * 2 + 1], [b, c * 2 + 1], [b, c * 2]);
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('q', new THREE.Float32BufferAttribute(q, 4)); g.instanceCount = 0; g.userData = { all: p.length / 3, few }; return g;
}
/** What roomGeometry() shows of a bay without its small parts, in two geometries, for a small screen with many rooms open (C-111). There, three of four triangles are folded away because a side is whole. Here a whole room (part 10, 11) has one
 * triangle of floor and one pane of wall for every side that is whole, and a strip (part 9) is an instance of its own for every broken edge: which one is told in the flags, side * 65536, + 262144 for the wall. */
export function plainRooms() {
  const p = [], q = [], v = (part, side, i, e) => { p.push(0, 0, 0); q.push(part, side, i, e); }; for (let s = 0; s < 4; s++) { v(10, s, 0, 2); v(10, s, 0, 0); v(10, s, 12, 0); for (const [i, e] of [[0, 0], [12, 0], [12, 1], [0, 0], [12, 1], [0, 1]]) v(11, s, i, e); }
  const few = p.length / 3; for (let s = 0; s < 4; s++) for (const [i, e] of [[0, 0], [12, 0], [12, 1], [0, 0], [12, 1], [0, 1]]) v(10, s, i, e); const g = kit(p, q); g.userData = { all: p.length / 3, few }; return g;      // last, for a big screen only: the edge of the floor on a whole side. Under the roof of a cracked house it shows as a thin dark line
}
export function brokenEdge() {
  const p = [], q = [], v = (i, e) => { p.push(0, 0, 0); q.push(9, 0, i, e); }; for (let i = 0; i < 12; i++) for (const e of [0, 1]) for (const [a, b] of [[i, e], [i + 1, e + 1], [i, e + 1], [i, e], [i + 1, e], [i + 1, e + 1]]) v(a, b); return kit(p, q);
}
/** What plainRooms() and brokenEdge() leave out of roomGeometry(): the walls across, the bars at a broken edge, the posts and what stood in the room, in the same order. The three together draw what roomGeometry() draws, to the pixel, without the triangles it folds away (C-217).
 * Whole floors, the only thing a bay shows that is itself unhurt, have none of these. */
export function innerRooms() {
  const a = roomGeometry(), P = a.attributes.position.array, Q = a.attributes.q.array, { few } = a.userData, n = P.length / 3; let from = 0; while (Q[from * 4] < 1.5) from++; const g = kit(P.slice(from * 3), Q.slice(from * 4)); g.userData = { all: n - from, few: few - from }; return g;
}
const kit = (p, q) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('q', new THREE.Float32BufferAttribute(q, 4)); g.instanceCount = 0; return g; };
