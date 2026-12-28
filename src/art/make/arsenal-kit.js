// 末街 · 公约军改装套件（STYLE.md §7）：三个军械体系的车辆、直升机、步兵共用的小件。都往 Kit 的「当前骨头」上加形状，颜色只用颜色表。
// 大字是字形轮廓切成的三角形，和车身同一张网格、同一个材质：受灯光影响、不多一次绘制、不要贴图。以后要换成标记图集，只改 mark() 一处。
// 用法见 owl-arsenal.js、wick-arsenal.js。加新的小件写在这里，接口保持「k 在前，位置其次，可选项最后」。
import * as THREE from 'three';
import { C } from '../tokens.js';
import { GLYPHS } from './arsenal-glyphs.js';

/** 三个体系各自的字、色带。底色、布色写在各素材的参数文件里（引用颜色表 arsenal 组）。 */
export const SYSTEM = { cn: { glyph: '中', band: C.arsBone, name: '中系' }, us: { glyph: '美', band: C.arsGold, name: '美系' }, ru: { glyph: '俄', band: C.arsRed, name: '俄系' } };

const area = p => p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0) / 2, pairs = c => { const o = []; for (let i = 0; i < c.length; i += 2) o.push([c[i] / 1000, c[i + 1] / 1000]); return o; };
const inside = ([x, y], p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const CUT = new Map();
/** 一个字切好的三角形（字身单位，y 向上，逆时针），只切一次。 */
function cut(ch) {
  let t = CUT.get(ch); if (t) return t; const g = GLYPHS[ch]; if (!g) throw new Error(`标记字形里没有「${ch}」（src/art/make/arsenal-glyphs.js）`);
  const cs = g[1].map(pairs), ink = cs.filter(c => area(c) < 0), holes = cs.filter(c => area(c) > 0), own = holes.map(h => { let best = -1, a = 1e9; ink.forEach((o, i) => { const s = -area(o); if (s < a && inside(h[0], o)) { a = s; best = i; } }); return best; }), V = p => p.map(([x, y]) => new THREE.Vector2(x, y)); t = [];
  ink.forEach((o, i) => { const hs = holes.filter((_, j) => own[j] === i), all = [...o, ...hs.flat()]; for (const f of THREE.ShapeUtils.triangulateShape(V(o), hs.map(V))) { const P = f.map(j => all[j]), s = area(P); if (Math.abs(s) > 1e-6) t.push(s > 0 ? P : [P[0], P[2], P[1]]); } });
  CUT.set(ch, t); return t;
}
// 汉字占满字身；数字只有 0.7 个字身高、等宽排。都换算成「字高 = 1」。
const box = ch => (GLYPHS[ch][0] >= 900 ? { y0: -0.106, s: 1 / 0.978, w: 1 / 0.978, x0: 0 } : { y0: -0.008, s: 1 / 0.72, w: 0.47 / 0.72, x0: (GLYPHS[ch][0] / 1000 - 0.47) / 2 });
/** 一串大字排开有多宽（米）。 */
export function markWidth(text, h, gap = 0.08) { let w = 0; for (const ch of text) w += ch === ' ' ? 0.3 * h : box(ch).w * h + gap * h; return w - gap * h; }
/**
 * 骨白大字（体系字、三位数字）。at：这串字正中的位置；right：读的方向；up：字头朝哪（都是数组，互相垂直，不必是单位长度）；h：字高（米）。
 * 字面朝 right × up。刷在朝上的面上、字头朝车头（+z）时：right = [-1, 0, 0]，up = [0, 0, 1]。贴着面抬高两三厘米，免得和面打架。
 * o.col 颜色（默认骨白），o.gap 字距（字高的几分之几），o.cls 材质类（默认 paint）。返回用了多少个三角形。
 */
export function mark(k, text, at, right, up, h, o = {}) {
  const R = new THREE.Vector3(...right).normalize(), U = new THREE.Vector3(...up).normalize(), O = new THREE.Vector3(...at), gap = o.gap ?? 0.08, col = o.col ?? C.arsBone, T = []; let x = -markWidth(text, h, gap) / 2;
  for (const ch of text) { if (ch === ' ') { x += 0.3 * h; continue; } const b = box(ch), P = ([u, v]) => O.clone().addScaledVector(R, x + (u - b.x0) * b.s * h).addScaledVector(U, ((v - b.y0) * b.s - 0.5) * h); for (const t of cut(ch)) T.push([P(t[0]), P(t[1]), P(t[2]), col]); x += (b.w + gap) * h; }
  k.emit(o.cls ?? 'paint', T); return T.length;
}
/** 一串字要多少三角形（做预算时先问）。 */
export const markTris = text => [...text].reduce((n, ch) => n + (ch === ' ' ? 0 : cut(ch).length), 0);

/**
 * 带罩的琥珀灯：一小块发光的灯体，上面扣一块比它宽的暗铁罩，外加一圈很小的光晕。俯视看见的是罩和罩下漏出的光，不是一颗裸灯。
 * x, y, z：灯体底面正中。o.r 灯体半宽（默认 0.11 米），o.halo 光晕亮度（0 不要），o.size 光晕大小（米），o.min 远处最小光晕（占屏幕高度的比例），o.col，o.lite 省掉灯罩的檐。
 */
export function lamp(k, x, y, z, o = {}) {
  const r = o.r ?? 0.11, col = o.col ?? C.arsLamp; k.cbox('glowS', col, x, y, z, r * 2, r * 2.2, r * 2, 0); k.cbox('dark', C.arsHood, x, y + r * 2.2, z, r * 3.4, r * 0.7, r * 3.4, o.lite ? 0 : r * 0.3);
  if (o.halo !== 0) k.halo(col, o.halo ?? 0.8, x, y + r * 1.1, z, o.size ?? 0.36, o.min ?? 0.0022); return k;
}
/** 灯桅：一根短杆，顶上一盏带罩的灯。x, y, z 是杆脚，h 杆高。 */
export function mast(k, x, y, z, h, o = {}) { k.tube('metal', o.pole ?? C.gunmetal, [x, y, z], [x, y + h, z], o.thick ?? 0.05, (o.thick ?? 0.05) * 0.8, 4); return lamp(k, x, y + h, z, o); }
/** 色带：套在一段圆柱（尾梁、炮塔座、火箭筒）外面的一圈。a、b 是轴上的两点，r 是比里面那根粗一点的半径。 */
export function band(k, col, a, b, r, n = 6) { return k.tube('paint', col, a, b, r, r, n); }
/** 电话线盘：两片暗铁盘夹着一卷线。x, y, z 是盘心；r 盘半径，w 盘宽；axis：轴朝哪（'x' 横着，'z' 顺着车身）。 */
export function reel(k, x, y, z, r, w, axis = 'x', n = 8) {
  k.push(x, y, z, axis === 'x' ? 0 : Math.PI / 2, 0, Math.PI / 2); k.lathe('dark', [C.arsHood, C.arsHood], [[0, -w / 2 - 0.02], [r, -w / 2 - 0.02], [r, -w / 2]], n, { flat: true }); k.lathe('cloth', C.arsReel, [[r * 0.72, -w / 2], [r * 0.72, w / 2]], n);
  k.lathe('dark', [C.arsHood, C.arsHood], [[r, w / 2], [r, w / 2 + 0.02], [0, w / 2 + 0.02]], n, { flat: true }); return k.pop();
}
/** 机号、车号：同一个体系里用不同的三位数。默认每个体系一个号，够摆样子；以后按玩家的座位给号时传 n。 */
export const serial = (sys, n) => SYSTEM[sys].glyph + String(n ?? { cn: 107, us: 214, ru: 317 }[sys]).padStart(3, '0');

/* ---------- 车辆用的小件（C-085：铁砧、连枷的三个体系）。直升机、步兵用得上也可以用 ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
/** 把俯视轮廓（[x, z] 的列表）的每条边往里收 d 米；负数往外放。 */
export const offset = (poly, d) => {                       // 把俯视轮廓的每条边往里收 d（负数往外放）
  if (!d) return poly; const n = poly.length, sg = Math.sign(area(poly)), L = poly.map(([x, y], i) => { const [a, b] = poly[(i + 1) % n], l = Math.hypot(a - x, b - y), nx = -(b - y) / l * sg, ny = (a - x) / l * sg; return [nx, ny, nx * x + ny * y + d]; });
  return poly.map((_, i) => { const [a, b, c] = L[(i + n - 1) % n], [e, f, g] = L[i], D = a * f - b * e; return Math.abs(D) < 1e-6 ? [poly[i][0] + e * d, poly[i][1] + f * d] : [(c * f - b * g) / D, (a * g - c * e) / D]; });
};
/** 一块四边形的面。四个点是 [x, y, z]，绕着排；face：这块面朝哪边（数组），绕反了会自动翻过来。省三角形用：一个方盒只画看得见的那几面。 */
export function quad(k, cls, col, a, b, c, d, face) {
  let P = [a, b, c, d].map(p => V3(...p)); if (face) { const n = V3().subVectors(P[1], P[0]).cross(V3().subVectors(P[2], P[0])); if (n.dot(V3(...face)) < 0) P = [P[0], P[3], P[2], P[1]]; }
  return k.emit(cls, [[P[0], P[1], P[2], col], [P[0], P[2], P[3], col]]);
}
/** 方块，只画点名的面。x, z 是中心，y 是底；faces 里写要哪几面：u 顶 d 底 l(-x) r(+x) f(+z) b(-z)。一面两个三角形。col 可以是 [顶面色, 侧面色]。 */
export function slab(k, cls, col, x, y, z, sx, sy, sz, faces = 'ulrfb') {
  const x0 = x - sx / 2, x1 = x + sx / 2, y1 = y + sy, z0 = z - sz / 2, z1 = z + sz / 2, top = Array.isArray(col) ? col[0] : col, side = Array.isArray(col) ? col[1] : col;
  const F = { u: [[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [0, 1, 0]], d: [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [0, -1, 0]], l: [[x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]], r: [[x1, y, z0], [x1, y1, z0], [x1, y1, z1], [x1, y, z1], [1, 0, 0]], f: [[x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]], b: [[x0, y, z0], [x0, y1, z0], [x1, y1, z0], [x1, y, z0], [0, 0, -1]] };
  for (const f of faces) { const [a, b, c, d, n] = F[f]; quad(k, cls, f === 'u' ? top : side, a, b, c, d, n); } return k;
}
/** 沿着一圈俯视轮廓（[x, z] 的列表）围一条带子：从高度 y0（往里收 d0）到 y1（往里收 d1）。y0 = y1 就是贴在顶面边上的一圈平带。朝外、朝上。 */
export function ring(k, cls, col, poly, y0, y1, d0 = 0, d1 = 0) {
  const A = offset(poly, d0), B = offset(poly, d1), n = poly.length, cx = poly.reduce((s, p) => s + p[0], 0) / n, cz = poly.reduce((s, p) => s + p[1], 0) / n;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, mx = (A[i][0] + A[j][0]) / 2 - cx, mz = (A[i][1] + A[j][1]) / 2 - cz; quad(k, cls, col, [A[i][0], y0, A[i][1]], [A[j][0], y0, A[j][1]], [B[j][0], y1, B[j][1]], [B[i][0], y1, B[i][1]], y0 === y1 ? [0, 1, 0] : [mx, 0.4, mz]); } return k;
}
/**
 * 色带（车辆版）：套在炮塔、车厢、发射箱顶沿的一圈。俯视看是顶面的一圈细边，侧面看是一条横带。poly 是那个面的俯视轮廓，y 是顶沿的高度。
 * o.top 顶面上那一圈有多宽（默认 0.13 米），o.side 侧面那一条有多高（默认 0.16 米，0 不要），o.out 比车体鼓出多少（默认 0.015 米）。
 */
export function trim(k, col, poly, y, o = {}) {
  const out = -(o.out ?? 0.015), top = o.top ?? 0.13, side = o.side ?? 0.16; if (top) ring(k, 'paint', col, poly, y + 0.012, y + 0.012, out, top); if (side) ring(k, 'paint', col, poly, y - side, y + 0.012, out, out); return k;
}
/**
 * 大字车号：上面一个体系字，下面三位数字，摆满一块朝上的长方形（宽 w、前后 d，中心 x, z，高度 y）。字头朝车头；o.flip 字头朝车尾；o.row 改成一行排开（长条形的面）。
 * 字的材质用 conc（粗糙、几乎不自发光）：受灯光影响，夜里靠车自己的灯和街灯读出来。返回用了多少三角形。
 */
export function plate(k, sys, n, x, y, z, w, d, o = {}) {
  const text = serial(sys, n), s = o.flip ? -1 : 1, R = [-s, 0, 0], U = [0, 0, s], cls = o.cls ?? 'conc', col = o.col, fit = (t, h, gap) => Math.min(h, h * w / markWidth(t, h, gap));
  if (o.row) { const h = fit(text[0] + ' ' + text.slice(1), d, 0.1); return mark(k, text[0] + ' ' + text.slice(1), [x, y, z], R, U, h, { cls, col, gap: 0.1 }); }
  const g = d * 0.07, hc = fit(text[0], d * 0.55, 0), hd = fit(text.slice(1), d * 0.38, 0.14), top = (hc + g + hd) / 2;
  return mark(k, text[0], [x, y, z + s * (top - hc / 2)], R, U, hc, { cls, col }) + mark(k, text.slice(1), [x, y, z - s * (top - hd / 2)], R, U, hd, { cls, col, gap: 0.14 });
}
/**
 * 兽栏 · 栅栏甲：立着的一片横栅，挡犬群和冲阵兽。a、b 是这片栅栏底边的两端 [x, y, z]，h 高，bars 几根横条，out 朝外的方向（数组）。
 * 每根横条只画朝外和朝上两面；o.posts 立柱数（默认 3），o.t 条的粗细（默认 0.06 米），o.lite 只画一整片暗板。
 */
export function cage(k, col, a, b, h, bars, out, o = {}) {
  const A = V3(...a), B = V3(...b), N = V3(...out).normalize(), t = o.t ?? 0.06, at = (u, y, n = 0) => A.clone().lerp(B, u).add(V3(0, y, 0)).addScaledVector(N, n).toArray(), U = [0, 1, 0];
  if (o.lite) { quad(k, 'dark', col, at(0, 0), at(1, 0), at(1, h), at(0, h), N.toArray()); return k; }
  for (let i = 0; i < bars; i++) { const y = h * (i + 0.5) / bars - t / 2 + (bars === 1 ? h / 2 - t : 0); quad(k, 'dark', col, at(0, y, t), at(1, y, t), at(1, y + t, t), at(0, y + t, t), N.toArray()); quad(k, 'dark', col, at(0, y + t, 0), at(1, y + t, 0), at(1, y + t, t), at(0, y + t, t), U); }
  const posts = o.posts ?? 3, len = A.distanceTo(B), w = t / len; for (let i = 0; i < posts; i++) { const u = posts === 1 ? 0.5 : i / (posts - 1) * (1 - w); quad(k, 'dark', col, at(u, 0, t * 1.2), at(u + w, 0, t * 1.2), at(u + w, h, t * 1.2), at(u, h, t * 1.2), N.toArray()); }
  return k;
}
/**
 * 兽栏 · 铲板：车头的一块斜板，把扑上来的东西铲到两边。pts 是俯视的前沿折线（[x, z]，从左到右），y0 底、y1 顶，lean 顶沿比底沿往后收多少。
 * 朝前的斜面一色、顶上一条窄边；o.ribs 竖筋的位置（0–1，沿折线），o.back 板厚（默认 0.1 米）。
 */
export function plough(k, col, edge, pts, y0, y1, lean, o = {}) {
  const t = o.back ?? 0.1;
  for (let i = 0; i + 1 < pts.length; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1]; quad(k, 'dark', col, [ax, y0, az], [bx, y0, bz], [bx, y1, bz - lean], [ax, y1, az - lean], [0, 0.3, 1]); quad(k, 'dark', edge, [ax, y1, az - lean], [bx, y1, bz - lean], [bx, y1, bz - lean - t], [ax, y1, az - lean - t], [0, 1, 0]); }
  for (const u of o.ribs ?? []) { const f = u * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), q = f - i, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, z = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q; slab(k, 'dark', edge, x, y0, z - lean / 2 + 0.05, 0.07, y1 - y0 + 0.03, lean + 0.12, 'ulrf'); }
  return k;
}
/** 车尾的警示斜纹（STYLE §3：只用在会动的机器的车尾和关口）：一条横杠上深浅相间的几格。a、b 是横杠朝外那面底边的两端，h 高，n 格数，face 朝哪边。 */
export function hazard(k, a, b, h, n, face, dark = C.arsHood, pale = C.arsBone) {
  const A = V3(...a), B = V3(...b), at = (u, y) => { const p = A.clone().lerp(B, Math.min(1, Math.max(0, u))); p.y += y; return p.toArray(); };
  for (let i = 0; i < n; i++) quad(k, 'paint', i % 2 ? dark : pale, at((i - 0.35) / n, 0), at((i + 0.65) / n, 0), at((i + 1) / n, h), at(i / n, h), face); return k;
}
/** 让一段已经加好的形状同时跟着两根骨头，各占一半（一根炮管、两个后坐骨头：谁开火都往后缩半程）。from：这段形状开始前的 k.a.p.length。 */
export function share(k, from, boneA, boneB) { const a = k.idx(boneA), b = k.idx(boneB); for (let v = from / 3; v < k.a.p.length / 3; v++) { k.a.i[v * 4] = a; k.a.i[v * 4 + 1] = b; k.a.w[v * 4] = 0.5; k.a.w[v * 4 + 1] = 0.5; } return k; }
