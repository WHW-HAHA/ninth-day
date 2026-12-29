// 变异兽共用的建模小件：病皮的上色（秃斑、肋条、背脊）、眼睛、薄片（耳朵、鬃）。规则见 ls-unit-design「动物类敌人」。
// 注意：烘焙只按每个素材自己的生成文件判断有没有变化；改了这个文件之后要 node tools/bake.mjs foe.buffalo foe.boar foe.elephant foe.bear --force
import * as THREE from 'three';
import { C, STELE } from '../tokens.js';

export const S = [-1, 1], AB = s => (s < 0 ? 'L' : 'R');
const fr = x => x - Math.floor(x), hash = (x, y, z) => fr(Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453), sm = t => t * t * (3 - 2 * t), V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ramp = (a, b, x) => sm(Math.min(1, Math.max(0, (x - a) / (b - a))));
/** 0..1 的平滑噪声，上色用（秃斑在哪）。 */
export function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = sm(x - X), v = sm(y - Y), w = sm(z - Z), l = (a, b, t) => a + (b - a) * t, h = (i, j, k) => hash(X + i, Y + j, Z + k);
  return l(l(l(h(0, 0, 0), h(1, 0, 0), u), l(h(0, 1, 0), h(1, 1, 0), u), v), l(l(h(0, 0, 1), h(1, 0, 1), u), l(h(0, 1, 1), h(1, 1, 1), u), v), w);
}
/** 病了的动物的皮：毛成片脱落露出深色皮肤，肋条一道一道，背脊和髋骨上毛最薄。给 Kit.sculpt 的 paint 用。
 *  o: fur 毛色, top 朝上的毛色, skin 露出的皮, dark 蹄和小腿, mange 0..1 秃了多少, f 秃斑的疏密, ribs [z0, z1, y0, y1, 几根], sock 这个高度以下是深色, extra(p, n, b, c) 物种自己的补笔 */
export function hide(o) {
  const fur = new THREE.Color(o.fur), top = new THREE.Color(o.top ?? o.fur), skin = new THREE.Color(o.skin), dark = new THREE.Color(o.dark ?? o.skin), c = new THREE.Color(), f = o.f ?? 1.6, th = .8 - .5 * o.mange;
  return (p, n, b) => {
    c.copy(fur).lerp(top, ramp(.2, .75, n.y));
    let bare = ramp(th - .05, th + .05, noise(p.x * f + 3.1, p.y * f * .8 + 7.3, p.z * f * .75 + 1.7) + (o.ridge && Math.abs(p.x) < o.ridge && n.y > .55 ? .22 : 0));     // the spine goes bald first
    if (o.ribs) { const [z0, z1, y0, y1, k] = o.ribs, side = ramp(.4, .7, Math.abs(n.x)) * ramp(z0, z0 + .12 * (z1 - z0), p.z) * (1 - ramp(z1 - .12 * (z1 - z0), z1, p.z)) * ramp(y0, y0 + .2 * (y1 - y0), p.y) * (1 - ramp(y1 - .2 * (y1 - y0), y1, p.y)); c.multiplyScalar(1 - .6 * side * Math.max(0, Math.sin(((p.z - z0) / (z1 - z0) + (p.y - y0) / (y1 - y0) * .22) * Math.PI * 2 * k)) ** 2); }
    c.lerp(skin, bare); if (o.sock !== undefined && /fore|shin/.test(b)) { const s = 1 - ramp(o.sock * .7, o.sock, p.y); c.lerp(dark, s); bare = Math.max(bare, s); }
    o.extra?.(p, n, b, c); return [c, [.94, 0, .06, 0]];
  };
}
/** 一只眼：朝 d 方向的小菱形，两个三角形。大小按游戏镜头定，不按解剖。 */
export function eye(k, col, x, y, z, r, d) {
  const n = V(...d).normalize(), u = V(0, 1, 0).cross(n).normalize(), v = n.clone().cross(u), P = (a, b) => V(x, y, z).addScaledVector(u, a * r).addScaledVector(v, b * r).addScaledVector(n, .01);
  return k.emit('eye', [[P(-1, 0), P(0, -.75), P(1, 0), col], [P(-1, 0), P(1, 0), P(0, .75), col]]);
}
/** 巨汉和喷吐者的眼（C-138）：换成兽的红以后，同样的自发光只有原来琥珀的一半亮，所以从第 from 个数往后的自发光改成 v（烘焙格式最大约 6.5）。 */
export const glare = (k, from, v = 5.6) => { for (let i = from + 2; i < k.a.s.length; i += 4) k.a.s[i] = v; };
/** 一张薄片（象耳、鬃）：poly 是片上的二维轮廓，at 原点，ex/ey 片上两条轴，t 厚度。两面都画得出来。 */
export function plate(k, cls, col, poly, at, ex, ey, t = .05) {
  const a = V(...ex), b = V(...ey), n = a.clone().cross(b).normalize(), ring = s => poly.map(([x, y]) => V(...at).addScaledVector(a, x).addScaledVector(b, y).addScaledVector(n, s * t / 2).toArray());
  const from = k.a.s.length; k.loft(cls, col, [ring(-1), ring(1)], { base: col }); for (let i = from; i < k.a.s.length; i++) k.a.s[i] = LEAF[(i - from) % 4]; return k;      // a leaf of skin: clean, no bumps
}
/** 一根弯的角或牙：一整张连续的皮，棱是硬的。pts: [[x, y, z, 半径]]，最后一点半径 0 就收成尖。 */
export function horn(k, cls, col, pts, n = 4) {
  const P = pts.map(q => V(q[0], q[1], q[2])); let u = null; return k.loft(cls, col, pts.map((q, i) => { const t = P[Math.min(i + 1, P.length - 1)].clone().sub(P[Math.max(i - 1, 0)]).normalize(); u = u ? u.addScaledVector(t, -u.dot(t)).normalize() : V(0, 1, 0).cross(t).normalize(); const v = t.clone().cross(u), r = Math.max(q[3], 1e-4); return Array.from({ length: n }, (_, j) => { const a = (j + .5) / n * Math.PI * 2; return P[i].clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r).toArray(); }); }), { base: false, cap: pts.at(-1)[3] > .001 ? col : false });
}

/* ---------- 天算加上去的东西（C-096）：切面、黑板、冷白点。规则见 ls-unit-design「动物类敌人」----------
   动物的部分是软的、圆的、暗红褐；天算的部分是平的、直的、无光的黑。两者之间永远是一刀切出来的平面，露着红肉。 */
// material rows of the game kit [roughness, metalness, own light, wound]. A metalness above .01 tells the shader "made, not grown": no mottling, no bumps
const MADE = [.94, .02, .03, 0], RAW = [.75, .02, .05, 0], LEAF = [.9, .02, .05, 0], COLD = [1, .02, 1.1, 0];      // own light above 1: seen in the dark, like the eyes
function put(k, tris, s) { const m = k.top, n = V(0, 0, 0), c = new THREE.Color(); for (const [a, b, d, col, W] of tris) { const P = [a, b, d].map(v => v.clone().applyMatrix4(m)); n.subVectors(P[1], P[0]).cross(V(0, 0, 0).subVectors(P[2], P[0])); if (n.lengthSq() < 1e-14) continue; n.normalize(); P.forEach((p, i) => k.vert(p, n, c.set(Array.isArray(col) ? col[i] : col), s, W?.[i][0], W?.[i][1])); } return k; }
const OUT = new THREE.Color(0, 0, 0), THREAD = new THREE.Color(C.steleCold).multiplyScalar(.75), FAINT = new THREE.Color(C.steleCold).multiplyScalar(.32);      // many threads side by side: each one dimmer, or they add up to a white block at playing distance
/** 一块黑板：站在 at（底面中心），宽 w（左右）、高 h、厚 t（前后）；rx 往前倾。五个面，10 个三角形。line: 顶面前沿一线冷白有多粗；down: 右前那条竖棱的上五分之一也亮，多粗，往下淡到零（STYLE 0.7，四种兽同一写法；都从顶边的右端接下来）。faint: 几块板并排时每条暗一档；wrap: 竖线绕到侧面，从旁边也看得见（只给单独一座方碑）。挂在当前的骨头上。 */
export function slab(k, at, w, h, t, { rx = 0, line = 0, down = line * .7, faint = false, wrap = !faint } = {}) {
  k.push(at[0], at[1], at[2], 0, rx); const x = w / 2, z = t / 2, cold = faint ? FAINT : THREAD, q = (a, b, c, d, col) => [[a, b, c, col], [a, c, d, col]], B = V(-x, 0, z), D = V(x, 0, z), E = V(x, 0, -z), F = V(-x, 0, -z), up = v => v.clone().setY(h);
  put(k, [...q(B, D, up(D), up(B), C.slabBlack), ...q(E, F, up(F), up(E), C.slabBlack), ...q(D, E, up(E), up(D), C.slabBlack), ...q(F, B, up(B), up(F), C.slabBlack), ...q(up(B), up(D), up(E), up(F), C.slabTop)], MADE);
  const e = .006; if (line) put(k, q(V(-x, h + e, z), V(x, h + e, z), V(x, h + e, z - line), V(-x, h + e, z - line), cold), COLD);
  if (down) { const y = h * (1 - STELE.lit), fall = (a, b, c, d) => put(k, [[a, b, c, [OUT, OUT, cold]], [a, c, d, [OUT, cold, cold]]], COLD);      // a, b: the lower end, gone dark; c, d: the end at the top
    fall(V(x - down, y, z + e), V(x, y, z + e), V(x, h, z + e), V(x - down, h, z + e)); if (wrap) fall(V(x + e, y, z), V(x + e, y, z - down), V(x + e, h, z - down), V(x + e, h, z)); }
  return k.pop();
}
/** 一根直的方条，从 a 到 b，粗 w：接在被切断的牙、腿上。tip: 远端的面是一点冷白。10 个三角形。 */
export function bar(k, a, b, w, { tip = false } = {}) {
  const A = V(...a), B = V(...b), d = B.clone().sub(A).normalize(), u = (Math.abs(d.y) > .7 ? V(1, 0, 0) : V(0, 1, 0)), x = u.clone().addScaledVector(d, -u.dot(d)).normalize(), y = d.clone().cross(x), R = (o, i) => { const g = i * Math.PI / 2 + Math.PI / 4; return o.clone().addScaledVector(x, Math.cos(g) * w * .7071).addScaledVector(y, Math.sin(g) * w * .7071); }, T = [];
  for (let i = 0; i < 4; i++) T.push([R(A, i), R(A, i + 1), R(B, i + 1), C.slabBlack], [R(A, i), R(B, i + 1), R(B, i), C.slabBlack]);
  put(k, T, MADE); const e = tip ? THREAD : C.slabTop; return put(k, [[R(B, 0), R(B, 1), R(B, 2), e], [R(B, 0), R(B, 2), R(B, 3), e]], tip ? COLD : MADE);
}
/** 一刀切平：从第 from 个顶点往后的皮肉里，把平面（过 at 点、朝 n）外侧的全部切掉，断面盖一片红肉。only(p, 骨头名) 限定切哪一段。max：断面最多几条边；lift：断面抬高多少（跨两块骨头的断面走路时会弯，抬一点皮才不会戳出来）。返回断面的角点（局部坐标）。 */
export function slice(k, from, at, n, { only, max = 10, grow = 1.03, lift = .004, col = C.beastRaw } = {}) {
  const a = k.a, inv = k.top.clone().invert(), nl = V(...n).normalize(), d = nl.dot(V(...at)), old = { p: a.p.splice(from * 3), n: a.n.splice(from * 3), c: a.c.splice(from * 3), s: a.s.splice(from * 4), i: a.i.splice(from * 4), w: a.w.splice(from * 4) }, rim = [];
  const get = i => ({ p: V(...old.p.slice(i * 3, i * 3 + 3)), n: V(...old.n.slice(i * 3, i * 3 + 3)), c: old.c.slice(i * 3, i * 3 + 3), s: old.s.slice(i * 4, i * 4 + 4), i: old.i.slice(i * 4, i * 4 + 4), w: old.w.slice(i * 4, i * 4 + 4) });
  const out = v => { a.p.push(v.p.x, v.p.y, v.p.z); a.n.push(v.n.x, v.n.y, v.n.z); a.c.push(...v.c); a.s.push(...v.s); a.i.push(...v.i); a.w.push(...v.w); };
  const mid = (u, v, t) => { const q = t < .5 ? u : v; return { ...q, p: u.p.clone().lerp(v.p, t), n: u.n.clone().lerp(v.n, t).normalize(), c: u.c.map((x, i) => x + (v.c[i] - x) * t) }; };
  for (let f = 0; f < old.p.length / 9; f++) {
    const T = [0, 1, 2].map(j => get(f * 3 + j)), L = T.map(v => v.p.clone().applyMatrix4(inv)), h = L.map(p => nl.dot(p) - d); if (h.every(x => x <= 0) || (only && !only(L[0].clone().add(L[1]).add(L[2]).divideScalar(3), k.bones[T[0].i[0]].name))) { T.forEach(out); continue; } if (h.every(x => x > 0)) continue;
    const keep = []; for (let j = 0; j < 3; j++) { const j2 = (j + 1) % 3; if (h[j] <= 0) keep.push(T[j]); if (h[j] <= 0 !== h[j2] <= 0) { const m = mid(T[j], T[j2], h[j] / (h[j] - h[j2])); keep.push(m); rim.push(m); } }
    for (let j = 1; j + 1 < keep.length; j++) [keep[0], keep[j], keep[j + 1]].forEach(out);
  }
  if (rim.length < 3) return [];
  // the face of the cut: the hull of its rim, thinned to max corners
  const u = Math.abs(nl.y) > .5 ? V(1, 0, 0) : V(0, 1, 0), e1 = u.addScaledVector(nl, -u.dot(nl)).normalize(), e2 = nl.clone().cross(e1), pts = rim.map(v => { const q = v.p.clone().applyMatrix4(inv); return { x: q.dot(e1), y: q.dot(e2), v }; }).sort((p, q) => p.x - q.x || p.y - q.y), X = (o, p, q) => (p.x - o.x) * (q.y - o.y) - (p.y - o.y) * (q.x - o.x);
  const half = l => { const r = []; for (const p of l) { while (r.length > 1 && X(r.at(-2), r.at(-1), p) <= 1e-9) r.pop(); r.push(p); } r.pop(); return r; }, H = [...half(pts), ...half([...pts].reverse())];
  while (H.length > max) { let b = 0, m = 1e9; H.forEach((p, i) => { const s = X(H.at(i - 1), p, H[(i + 1) % H.length]); if (s < m) { m = s; b = i; } }); H.splice(b, 1); }
  const cx = H.reduce((s, p) => s + p.x, 0) / H.length, cy = H.reduce((s, p) => s + p.y, 0) / H.length, P = H.map(p => nl.clone().multiplyScalar(d + lift).addScaledVector(e1, cx + (p.x - cx) * grow).addScaledVector(e2, cy + (p.y - cy) * grow)), W = H.map(p => [p.v.i, p.v.w]);
  const fan = []; for (let j = 1; j + 1 < P.length; j++) fan.push([P[0], P[j], P[j + 1], col, [W[0], W[j], W[j + 1]]]); put(k, fan, RAW); return P;
}
