// 第九日 · 公约军改装套件（STYLE.md §7）：三个军械体系的车辆、直升机、步兵共用的小件。都往 Kit 的「当前骨头」上加形状，颜色只用颜色表。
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

/* ---------- 第二版（STYLE.md §7「军械第二版」）：厚板、粗梁、模板字。车辆用；别的单位用得上也可以用 ---------- */
/**
 * 一块厚装甲板：顶面四周收一圈窄斜棱（磨亮的边），边墙往下落。重量感靠它：板与板之间留 6–10 厘米的暗缝，不要拼成一整块。
 * pts：这块板朝外那一面的轮廓（[x, y, z]，凸多边形、共面，绕着排，哪个方向都行）；drop：厚度，数字 = 往下，数组 = 往那个方向。
 * col：一个颜色，或 [面, 棱, 边墙]。o.bevel 棱宽（米；默认 0 = 不要棱，最省，重量靠顶面和边墙的明暗；要棱就点名，每辆车最多 6 块，C-211），o.skip 不画第几条边（从 pts[i] 到下一点；看不见的边省 4 个三角形），o.back 背面也画，o.cls 材质类。
 */
export function armour(k, col, pts, drop, o = {}) {
  const [top, edge, side] = Array.isArray(col) ? col : [col, col, col], P = pts.map(p => V3(...p)), n = P.length, D = Array.isArray(drop) ? V3(...drop) : V3(0, -drop, 0), b = o.bevel ?? 0, skip = o.skip ?? [], N = V3(), T = [];
  for (let i = 1; i + 1 < n; i++) N.add(V3().subVectors(P[i], P[0]).cross(V3().subVectors(P[i + 1], P[0]))); N.normalize(); const mid = P.reduce((s, p) => s.add(p), V3()).divideScalar(n).addScaledVector(D, 0.5), nn = V3();
  const tri = (a, c, d, hue) => { nn.subVectors(c, a).cross(V3().subVectors(d, a)); const w = nn.dot(V3().add(a).add(c).add(d).divideScalar(3).sub(mid)); T.push(w < 0 ? [a, d, c, hue] : [a, c, d, hue]); }, four = (a, c, d, e, hue) => { tri(a, c, d, hue); tri(a, d, e, hue); };
  const out = i => { const e = V3().subVectors(P[(i + 1) % n], P[i]).normalize(), m = V3().crossVectors(e, N); if (m.dot(V3().subVectors(P[i], mid)) < 0) m.negate(); return m; }, w = i => (skip.includes(i) ? 0 : b), lip = V3().copy(D).normalize().multiplyScalar(Math.min(b * 0.8, D.length() * 0.5));
  const I = !b ? P : P.map((p, i) => { const j = (i + n - 1) % n, u = out(j), v = out(i), c = u.dot(v), q = 1 - c * c, a = q < 1e-4 ? 0 : (w(j) - c * w(i)) / q, d = q < 1e-4 ? w(i) : (w(i) - c * w(j)) / q; return p.clone().addScaledVector(u, -a).addScaledVector(v, -d); }), R = b ? P.map(p => p.clone().add(lip)) : P;
  for (let i = 1; i + 1 < n; i++) tri(I[0], I[i], I[i + 1], top);
  for (let i = 0; i < n; i++) { if (skip.includes(i)) continue; const j = (i + 1) % n; if (b) four(R[i], R[j], I[j], I[i], edge); four(P[i].clone().add(D), P[j].clone().add(D), R[j], R[i], side); }
  if (o.back) for (let i = 1; i + 1 < n; i++) tri(P[0].clone().add(D), P[i].clone().add(D), P[i + 1].clone().add(D), side); return k.emit(o.cls ?? 'paint', T);
}
/** 一根方钢梁：a 到 b，w 宽，h 厚。只画顶面和两侧（6 个三角形）；o.ends 加两头，o.under 加底面。col 可以是 [顶面, 侧面]。 */
export function beam(k, col, a, b, w, h, o = {}) {
  const A = V3(...a), B = V3(...b), d = V3().subVectors(B, A).normalize(), s = Math.abs(d.y) > 0.95 ? V3(1, 0, 0) : V3().crossVectors(d, V3(0, 1, 0)).normalize(), u = V3().crossVectors(s, d).normalize(), [top, side] = Array.isArray(col) ? col : [col, col], cls = o.cls ?? 'dark';
  const p = (q, x, y) => q.clone().addScaledVector(s, x * w / 2).addScaledVector(u, y * h / 2).toArray(), f = (x0, y0, x1, y1, hue, n) => quad(k, cls, hue, p(A, x0, y0), p(B, x0, y0), p(B, x1, y1), p(A, x1, y1), n.toArray());
  f(-1, 1, 1, 1, top, u); f(1, -1, 1, 1, side, s); f(-1, -1, -1, 1, side, s.clone().negate()); if (o.under) f(-1, -1, 1, -1, side, u.clone().negate());
  if (o.ends) for (const [q, n] of [[A, d.clone().negate()], [B, d]]) quad(k, cls, side, p(q, -1, -1), p(q, 1, -1), p(q, 1, 1), p(q, -1, 1), n.toArray()); return k;
}
/** 一条绕过车身的窄漆带（识别带、体系色带）：path 是横截面上的折线 [x, y]（从左下绕过顶面到右下），z0–z1 是带宽。每段两个三角形。 */
export function strap(k, col, path, z0, z1, cls = 'paint') { const c = path.reduce((s, p) => [s[0] + p[0] / path.length, s[1] + p[1] / path.length], [0, 0]); for (let i = 0; i + 1 < path.length; i++) { const [ax, ay] = path[i], [bx, by] = path[i + 1]; quad(k, cls, col, [ax, ay, z0], [ax, ay, z1], [bx, by, z1], [bx, by, z0], [(ax + bx) / 2 - c[0], (ay + by) / 2 - c[1] + 0.01, 0]); } return k; }
/** 一个立着的圆片（负重轮、管口、轮毂）：只有朝外的一面，n - 2 个三角形。axis：'x' 或 'z'；face：1 或 -1，朝哪头。 */
export function disc(k, cls, col, x, y, z, r, n, axis, face, off = 0.5) { const P = Array.from({ length: n }, (_, i) => { const a = (i + off) / n * Math.PI * 2 * face, c = Math.cos(a) * r, s = Math.sin(a) * r; return axis === 'x' ? V3(x, y + s, z - c) : V3(x + c, y + s, z); }), T = []; for (let i = 1; i + 1 < n; i++) T.push([P[0], P[i], P[i + 1], col]); return k.emit(cls, T); }

// 模板字：漏板喷出来的数字，笔画之间有断口。每个数字是几块多边形，字高 1、字宽 0.56，y 向上。只有数字：车上、机上不写国别字（用户 12-29）。
const FLIP = c => c.map(([x, y]) => [0.56 - x, 1 - y]), LOBE = [[0.25, 0], [0.25, 0.17], [0.17, 0.17], [0.17, 0.83], [0.25, 0.83], [0.25, 1], [0.12, 1], [0, 0.88], [0, 0.12], [0.12, 0]], HOOK = [[0.32, 1], [0.44, 1], [0.56, 0.88], [0.56, 0.74], [0.39, 0.74], [0.39, 0.83], [0.32, 0.83]], BOWL = [[0.24, 0.46], [0.24, 0.62], [0.44, 0.62], [0.56, 0.5], [0.56, 0.12], [0.44, 0], [0.32, 0], [0.32, 0.17], [0.39, 0.17], [0.39, 0.46]];
const THREE_TOP = [[0, 0.72], [0, 0.88], [0.12, 1], [0.44, 1], [0.56, 0.88], [0.56, 0.6], [0.5, 0.535], [0.17, 0.535], [0.17, 0.66], [0.39, 0.66], [0.39, 0.83], [0.17, 0.83], [0.17, 0.72]], EIGHT = [[0.25, 1], [0.12, 1], [0, 0.88], [0, 0.6], [0.07, 0.5], [0, 0.4], [0, 0.12], [0.12, 0], [0.25, 0], [0.25, 0.17], [0.17, 0.17], [0.17, 0.41], [0.25, 0.41], [0.25, 0.58], [0.17, 0.58], [0.17, 0.83], [0.25, 0.83]];
const STENCIL = [[LOBE, FLIP(LOBE)], [[[0.2, 0], [0.38, 0], [0.38, 1], [0.24, 1], [0.08, 0.86], [0.08, 0.7], [0.2, 0.77]]], [[[0, 0.7], [0, 0.88], [0.12, 1], [0.44, 1], [0.56, 0.88], [0.56, 0.6], [0.23, 0.24], [0, 0.24], [0.39, 0.67], [0.39, 0.83], [0.17, 0.83], [0.17, 0.7]], [[0, 0], [0.56, 0], [0.56, 0.17], [0, 0.17]]], [THREE_TOP, THREE_TOP.map(([x, y]) => [x, 1 - y])],
  [[[0, 0.22], [0, 0.4], [0.24, 1], [0.42, 1], [0.18, 0.39], [0.32, 0.39], [0.32, 0.22]], [[0.38, 0], [0.55, 0], [0.55, 0.62], [0.38, 0.62]]], [[[0, 0.46], [0, 1], [0.53, 1], [0.53, 0.83], [0.17, 0.83], [0.17, 0.46]], [[0.24, 0.63], [0.44, 0.63], [0.56, 0.51], [0.56, 0.12], [0.44, 0], [0.12, 0], [0, 0.12], [0, 0.28], [0.17, 0.28], [0.17, 0.17], [0.39, 0.17], [0.39, 0.46], [0.24, 0.46]]], [LOBE, HOOK, BOWL], [[[0, 0.83], [0, 1], [0.56, 1], [0.56, 0.83]], [[0.35, 0.76], [0.54, 0.76], [0.32, 0], [0.13, 0]]], [EIGHT, FLIP(EIGHT)], [FLIP(LOBE), FLIP(HOOK), FLIP(BOWL)]];
const SPRAY = STENCIL.map(parts => parts.flatMap(c => { const q = area(c) < 0 ? [...c].reverse() : c; return THREE.ShapeUtils.triangulateShape(q.map(([x, y]) => new THREE.Vector2(x, y)), []).map(f => { const t = f.map(i => q[i]); return area(t) > 0 ? t : [t[0], t[2], t[1]]; }); }));
/** 一串模板数字排开有多宽（米）。 */
export const stencilWidth = (text, h, gap = 0.15) => (text.length * (0.56 + gap) - gap) * h;
/**
 * 三位数编号，漏板喷漆：直接喷在车身、机身的面上，不垫牌子、不描框。at：这串字正中；right：读的方向；up：字头朝哪；h：字高（米）；no：数字，不足三位补零。
 * 朝上的面、字头朝车头：right = [-1, 0, 0]，up = [0, 0, 1]；车侧（s = -1 左 / 1 右）：right = [0, 0, -s]，up = [0, 1, 0]。o.col 漆色，o.cls 材质类（默认 conc：粗糙、不自发光），o.gap 字距。返回用了多少三角形（每个数字 5–30 个）。
 */
export function stencil(k, no, at, right, up, h, o = {}) {
  const text = String(no).padStart(3, '0'), gap = o.gap ?? 0.15, R = V3(...right).normalize(), U = V3(...up).normalize(), O = V3(...at), T = []; let x = -stencilWidth(text, h, gap) / 2;
  for (const ch of text) { const P = ([u, v]) => O.clone().addScaledVector(R, x + u * h).addScaledVector(U, (v - 0.5) * h); for (const t of SPRAY[+ch]) T.push([P(t[0]), P(t[1]), P(t[2]), o.col ?? C.arsBone]); x += (0.56 + gap) * h; }
  k.emit(o.cls ?? 'conc', T); return T.length;
}
/** 几颗大锁紧螺栓：每颗一个贴着板面的暗色六边形（4 个三角形）。只在厚板的角上放，不要铺成铆钉阵。pts：[[x, y, z]…]；n：板面朝哪；r：半径。 */
export function bolts(k, col, pts, n, r = 0.09, cls = 'dark') { const N = V3(...n).normalize(), U = V3().crossVectors(Math.abs(N.y) > 0.9 ? V3(1, 0, 0) : V3(0, 1, 0), N).normalize(), W = V3().crossVectors(N, U), T = []; for (const q of pts) { const c = V3(...q).addScaledVector(N, 0.012), p = Array.from({ length: 6 }, (_, i) => c.clone().addScaledVector(U, Math.cos(i * Math.PI / 3) * r).addScaledVector(W, Math.sin(i * Math.PI / 3) * r)); for (let i = 1; i < 5; i++) T.push([p[0], p[i], p[i + 1], col]); } return k.emit(cls, T); }
/** 战役记号：守过几夜就刷几道竖线，五道一组。at 正中，right / up 同 stencil()，h 线高。每道 2 个三角形。 */
export function tally(k, count, at, right, up, h, col = C.arsBone) { const R = V3(...right).normalize(), U = V3(...up).normalize(), O = V3(...at), xs = [], T = []; let x = 0; for (let i = 0; i < count; i++) { xs.push(x); x += h * (i % 5 === 4 ? 0.72 : 0.36); } const mid = xs[xs.length - 1] / 2, P = (a, b) => O.clone().addScaledVector(R, a - mid).addScaledVector(U, b), w = h * 0.075; for (const a of xs) { const q = [P(a - w, -h / 2), P(a + w, -h / 2), P(a + w, h / 2), P(a - w, h / 2)]; T.push([q[0], q[1], q[2], col], [q[0], q[2], q[3], col]); } return k.emit('conc', T); }
/** 车上的灯龛：厚底座、一小条琥珀光、上面扣一只比它宽的重灯罩。代替细杆挑灯：灯是被供着的，不是插着的。x, y, z 底座底面正中；s 大小（默认 1，约 0.6 米见方、0.75 米高）。 */
export function shrine(k, x, y, z, s = 1, o = {}) {
  const col = o.col ?? C.arsLamp, iron = o.iron ?? C.arsHood, e = o.edge ?? C.steel; slab(k, 'dark', iron, x, y, z, 0.54 * s, 0.32 * s, 0.54 * s, 'ulrfb'); slab(k, 'glowS', col, x, y + 0.32 * s, z, 0.24 * s, 0.18 * s, 0.24 * s, 'lrfb');
  k.plan('dark', [iron, e], [[x - 0.31 * s, z - 0.31 * s], [x + 0.31 * s, z - 0.31 * s], [x + 0.31 * s, z + 0.31 * s], [x - 0.31 * s, z + 0.31 * s]], o.lite ? [[y + 0.5 * s, 0], [y + 0.72 * s, 0.04 * s]] : [[y + 0.5 * s, 0], [y + 0.66 * s, 0], [y + 0.76 * s, 0.12 * s]], { cap: iron }); if (o.halo !== 0) k.halo(col, o.halo ?? 0.6, x, y + 0.4 * s, z, o.size ?? 0.42, o.min ?? 0.0022); return k;
}
/** 外露的粗缆：沿着几个点走的一根管子，拐角处直接相接。r 半径，n 边数（默认 4）。 */
export function cable(k, col, pts, r = 0.1, n = 4) { for (let i = 0; i + 1 < pts.length; i++) k.tube('rubber', col, pts[i], pts[i + 1], r, r, n); return k; }
/** 供电插座：车尾一只厚圆口，插城里的干线。x, y, z 是底面圆心，朝 -z；r 半径。 */
export function socket(k, col, x, y, z, r, n = 7) { k.push(x, y, z, 0, -Math.PI / 2); k.lathe('dark', [col, C.pitch], [[r, 0], [r, 0.26], [0, 0.1]], n, { flat: true }); return k.pop(); }
/** 大线盘（车辆版，比 reel() 省一半）：轴横着的一卷缆，两头各一片铁盘。x, y, z 盘心；r 盘半径；w 总宽。 */
export function spool(k, x, y, z, r, w, n = 7) { k.push(x - w / 2, y, z, 0, 0, -Math.PI / 2).lathe('cloth', C.arsReel, [[r * 0.72, 0], [r * 0.72, w]], n).pop(); for (const s of [-1, 1]) { disc(k, 'dark', C.steel, x + s * w / 2, y, z, r, n, 'x', s); disc(k, 'dark', C.arsHood, x + s * (w / 2 - 0.03), y, z, r, n, 'x', -s); } return k; }
/** 板缝、补丁：贴在朝上的面上的一条或一块（2 个三角形）。四个点按 [x, z] 给，y(x, z) 是那个面的高度函数或一个数。 */
export function patch(k, col, pts, y, cls = 'paint') { const h = (x, z) => (typeof y === 'function' ? y(x, z) : y) + 0.01; return quad(k, cls, col, ...pts.map(([x, z]) => [x, h(x, z), z]), [0, 1, 0]); }
/**
 * 白斜条（nd-human-units 第 8 条）：所有载具同一道，和纵轴成 45 度，从左后往右前斜，刷在朝上的面上。所有车都用这一个函数，不要各写一遍。
 * at：条的中线经过哪一点 [x, z]；w：条宽（米）；faces：它压过的几块面 [[轮廓 [x, z]…（凸多边形）, 高度 y 或 y(x, z)]…]，每块面各截出自己的一段，两头齐着面的边。
 * 底下高低不平（一排管子、一架钢梁）时，在面后面再写 [板厚, 边墙色]：这一段是一块斜铺的薄钢板，不是漆。返回用了多少个三角形。flip：-1 = 换成另一个方向的 45 度（直升机两片短翼左右对称着刷，和主页精细版一样；车不用）。
 */
export function slash(k, col, at, w, faces, lift = 0.016, flip = 1) {
  const c = at[0] * flip + at[1], e = w / Math.SQRT2, T = [], cut = (P, f) => P.flatMap((p, i) => { const q = P[(i + 1) % P.length], a = f(p), b = f(q), o = a >= 0 ? [p] : []; if (a >= 0 !== b >= 0) { const t = a / (a - b); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } return o; });
  for (const [poly, y, plate] of faces) { let P = cut(cut(poly, ([x, z]) => x * flip + z - c + e), ([x, z]) => c + e - x * flip - z); if (P.length < 3) continue; if (area(P) > 0) P = P.reverse(); const V = P.map(([x, z]) => V3(x, (typeof y === 'function' ? y(x, z) : y) + lift, z)); if (plate) armour(k, [col, col, plate[1]], V.map(v => v.toArray()), plate[0], { bevel: 0, cls: 'conc' }); else for (let i = 1; i + 1 < V.length; i++) T.push([V[0], V[i], V[i + 1], col]); }
  k.emit('conc', T); return T.length;      // 哑光：几乎不自发光，夜里没有光晕
}
/** 黑黄警示条纹，贴在朝上的面上：沿 a → b（[x, z]）的一条，宽 w（往 a→b 的左手边），n 格。规矩：炮塔、发射架转起来会扫出车体的边角才刷，不当装饰。 */
export function sweep(k, a, b, w, n, y, warn, dark = C.arsHood) { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = -dz / l * w, nz = dx / l * w, sk = 0.5 / n, at = (u, q) => [a[0] + dx * u + nx * q, a[1] + dz * u + nz * q], c = u => Math.min(1, Math.max(0, u)); for (let i = 0; i <= n; i++) { const u0 = (i - 0.5) / n, u1 = (i + 0.5) / n; patch(k, i % 2 ? dark : warn, [at(c(u0 - sk / 2), 0), at(c(u1 - sk / 2), 0), at(c(u1 + sk / 2), 1), at(c(u0 + sk / 2), 1)], y); } return k; }
/** 一两位的大号编号（步兵的肩甲、背板）：和 stencil() 同一套漏板数字，只是不补零。参数同 stencil()。 */
export function digits(k, no, at, right, up, h, o = {}) {
  const text = String(no), gap = o.gap ?? 0.15, R = V3(...right).normalize(), U = V3(...up).normalize(), O = V3(...at), T = []; let x = -stencilWidth(text, h, gap) / 2;
  for (const ch of text) { const P = ([u, v]) => O.clone().addScaledVector(R, x + u * h).addScaledVector(U, (v - 0.5) * h); for (const t of SPRAY[+ch]) T.push([P(t[0]), P(t[1]), P(t[2]), o.col ?? C.arsBone]); x += (0.56 + gap) * h; }
  k.emit(o.cls ?? 'conc', T); return T.length;
}
/** 算暗角（Kit.occlude），但喷在外面的字不变暗：暗角是粗格子算的，偶尔会把贴着板面的整个数字压成底色。col：字的颜色，可以是一组（大块平板的颜色也写进来，板面就不会顺着三角形斜着变暗）。 */
export function occludeKeeping(k, cell, col) { const c = k.a.c, at = []; for (const q of [].concat(col)) { const h = new THREE.Color(q); for (let i = 0; i < c.length; i += 3) if (c[i] === h.r && c[i + 1] === h.g && c[i + 2] === h.b) at.push([i, h]); } k.occlude(cell); for (const [i, h] of at) { c[i] = h.r; c[i + 1] = h.g; c[i + 2] = h.b; } return k; }
/** 烟灰：低处成片的渐变（顶点色，不花三角形）。y0 以上干净，到 y1 最黑，amount 最多盖住几成。on：只染这几个部件（骨头名的数组，省略 = 全部）；keep：这几种颜色不染（识别色、编号）；发光的面不染。在 occlude() 之前调用。 */
export function soot(k, col, y0, y1, amount = 0.7, on = null, keep = []) {
  const a = k.a, c = new THREE.Color(col), ids = on && new Set(on.map(n => k.idx(n))), K = keep.map(h => new THREE.Color(h)); for (let v = 0; v < a.p.length / 3; v++) {
    const q = v * 3; if (a.s[v * 4 + 3] > 0 || (ids && !ids.has(a.i[v * 4])) || K.some(h => Math.abs(h.r - a.c[q]) + Math.abs(h.g - a.c[q + 1]) + Math.abs(h.b - a.c[q + 2]) < 1e-3)) continue;
    let t = Math.min(1, Math.max(0, (y0 - a.p[q + 1]) / (y0 - y1))); t = t * t * (3 - 2 * t) * amount; a.c[q] += (c.r - a.c[q]) * t; a.c[q + 1] += (c.g - a.c[q + 1]) * t; a.c[q + 2] += (c.b - a.c[q + 2]) * t; }
  return k;
}
/* ---------- 厚重感的通用件（C-211，规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 1 节）：五种车都用，不各写一遍。尺寸都是整车缩放前的 ---------- */
/**
 * 两条宽履带加负重轮。D 见 arsenal-tank.js：track、run、road、wheels。D.wheelCol 负重轮的颜色（默认暗铁；露在裙板下面的轮子给一种只有它用的亮一档的绿，骨架不给它蒙烟灰，才看得见一排轮子），D.wheelN 负重轮边数（默认 6），D.shoeCol 履带板的颜色（默认裸钢）。
 * 前后两只带履带板的轮各是一根骨头 linkFL / FR / RL / RR，车一走就看得见履带在动。远档：不画负重轮，履带是一整条深色块，仍露在外面。
 */
export function tracks(k, D, { p, lite }) {
  const [xi, xo] = D.track, xm = (xi + xo) / 2, tau = Math.PI * 2;
  for (const s of [-1, 1]) {
    k.side('rubber', C.rubber, D.run, Math.min(s * xi, s * xo), Math.max(s * xi, s * xo), 0, s < 0 ? { cap: false } : { base: false });
    if (!lite) { const [zs, y, r] = D.road; for (const z of zs) disc(k, 'dark', D.wheelCol ?? p.dark, s * (xo + 0.015), y, z, r, D.wheelN ?? 6, 'x', s); }
    D.wheels.forEach(([z, y, r], i) => {                                 // 带履带板的轮：几块履带板绕着它转，车一走就看得见履带在动
      const x = s * xm; k.bone('link' + (i ? 'R' : 'F') + (s < 0 ? 'L' : 'R'), 'root', x, y, z); const n = lite ? 3 : 5;
      for (let j = 0; j < n; j++) { k.push(x, y, z, 0, j / n * tau); slab(k, 'dark', D.shoeCol ?? C.steel, 0, r - 0.13, 0, xo - xi - 0.06, 0.13, 0.26, lite ? 'u' : 'uf'); k.pop(); }
    });
    k.on('root');
  }
  return k;
}
/** 一只大车轮，自带一根骨头 name（挂在 root 上）。x 是胎的正中（左负右正），y 轴高，r 半径，w 胎宽（不小于直径的 45%，外侧面和车身齐平或更靠外）。o.rim 轮盘色，o.hub 轮毂色（远档不画），o.hubR 轮毂占轮径几成（默认 0.4），o.hubN 轮毂边数（默认 5），o.n 边数（默认近 8、远 6），o.lite。 */
export function wheel(k, name, x, y, z, r, w, o = {}) {
  const s = Math.sign(x), a = Math.abs(x), n = o.n ?? (o.lite ? 6 : 8);
  k.bone(name, 'root', x, y, z); k.push(s * (a - w / 2), y, z, 0, 0, -s * Math.PI / 2).lathe('rubber', [C.rubber, C.rubber], o.lite ? [[r, 0], [r, w]] : [[r, 0], [r, w - 0.08], [r * 0.86, w]], n).pop();
  disc(k, 'dark', o.rim, s * (a + w / 2), y, z, o.lite ? r : r * 0.86, n, 'x', s, 0); if (!o.lite && o.hub) disc(k, 'dark', o.hub, s * (a + w / 2 + 0.012), y, z, r * (o.hubR ?? 0.4), o.hubN ?? 5, 'x', s); return k;
}
/**
 * 一道厚侧裙。s：-1 左、1 右；x 外侧面离中线多远；y0–y1 上下沿；z0–z1 后前两头；t 厚（不小于 0.29，缩放后约 0.25 米）。col = [顶面, 棱, 立面]。
 * o.n 切成几块（近档最多 3；远档一律一整块），o.gap 块间的暗缝（默认 0.1），o.cut 最前一块下角往后斜切多少，o.lean 上沿往里收多少，o.bevel。只画顶、外侧和前后两头；块和块之间露出的是后面近黑的履带。
 */
export function skirt(k, col, s, x, y0, y1, z0, z1, t, o = {}) {
  const n = o.lite ? 1 : o.n ?? 3, gap = o.gap ?? 0.1, L = (z1 - z0 - gap * (n - 1)) / n, lean = o.lean ?? 0, cut = o.cut ?? 0;
  for (let i = 0; i < n; i++) {
    const b = z1 - i * (L + gap), a = b - L, c = i ? 0 : cut, X = s * x, U = s * (x - lean), front = [[U, y1, b], ...(c ? [[s * (x - lean * 0.6), y0 + (y1 - y0) * 0.45, b]] : []), [X, y0, b - c]];
    armour(k, col, [[U, y1, a], ...front, [X, y0, a]], [-s * t, 0, 0], { bevel: o.bevel ?? 0, skip: [front.length, ...(i ? [1] : []), ...(i < n - 1 ? [front.length + 1] : [])] });
  }
  return k;
}
/** 炮盾：一只前低后高的厚楔，套在炮根上（挂在 gun 骨头上）。y 炮轴的高度，z 后端，w 宽（方炮塔、圆炮塔是炮管外径的 3 倍以上，楔形炮塔 2.5 倍以上；不许把炮管画粗来显重），h 高，d 前后长。近 14、远 8 个三角形。col 可以是 [顶面, 侧面]。 */
export function mantlet(k, col, y, z, w, h, d, o = {}) {
  const [top, side] = Array.isArray(col) ? col : [col, col], f = w * 0.36, a = w / 2, u = y + h / 2, b = y - h / 2, m = z + d * 0.45, e = z + d, v = u - h * 0.14, c = b + h * 0.12;
  quad(k, 'dark', top, [-a, u, z], [a, u, z], [a, u, m], [-a, u, m], [0, 1, 0]); quad(k, 'dark', top, [-a, u, m], [a, u, m], [f, v, e], [-f, v, e], [0, 1, 0.2]); quad(k, 'dark', side, [-f, v, e], [f, v, e], [f, c, e], [-f, c, e], [0, 0, 1]);
  for (const s of [-1, 1]) { quad(k, 'dark', side, [s * a, u, m], [s * f, v, e], [s * f, c, e], [s * a, b, m], [s, 0, 0.3]); if (!o.lite) quad(k, 'dark', side, [s * a, u, z], [s * a, u, m], [s * a, b, m], [s * a, b, z], [s, 0, 0]); } return k;
}
/**
 * 一大块实心厚甲：俯视轮廓 pts（[x, z]，凸多边形），顶面高 top（一个数，或 (x, z) => y 的斜面），底是平的 y0。和 armour() 的分别：armour() 是等厚的板，斜着放时底也跟着斜，下面会空出一道，像悬着的木板；
 * 这个底是平的，立面一直落到下面那一层上，压得住。col = [顶面, 棱, 立面] 或一个颜色；o.bevel 棱宽（默认 0），o.skip 不画第几条边。
 */
export function block(k, col, pts, top, y0, o = {}) {
  const [u, e, w] = Array.isArray(col) ? col : [col, col, col], n = pts.length, b = o.bevel ?? 0, I = b ? offset(pts, b) : pts, Y = typeof top === 'function' ? top : () => top, cx = pts.reduce((s, p) => s + p[0], 0) / n, cz = pts.reduce((s, p) => s + p[1], 0) / n, P = I.map(([x, z]) => V3(x, Y(x, z), z)), up = area(pts) > 0;
  k.emit(o.cls ?? 'paint', P.slice(2).map((q, i) => (up ? [P[0], q, P[i + 1], u] : [P[0], P[i + 1], q, u])));
  for (let i = 0; i < n; i++) { if (o.skip?.includes(i)) continue; const j = (i + 1) % n, [ax, az] = pts[i], [bx, bz] = pts[j], f = [(ax + bx) / 2 - cx, 0, (az + bz) / 2 - cz], lip = b * 0.8, ya = Y(ax, az) - lip, yb = Y(bx, bz) - lip;
    quad(k, o.cls ?? 'paint', w, [ax, y0, az], [bx, y0, bz], [bx, yb, bz], [ax, ya, az], f); if (b) quad(k, o.cls ?? 'paint', e, [ax, ya, az], [bx, yb, bz], P[j].toArray(), P[i].toArray(), [f[0], 1, f[2]]); } return k;
}
/** 武器站的矮围圈：一圈立着的厚装甲，枪从圈里伸出来。x, y, z 圈底正中，r 内半径，h 高（约 0.3），o.t 壁厚（默认 0.2），o.n 边数（默认近 8、远 5）。col = [圈顶, 外壁, 圈里]。 */
export function tub(k, col, x, y, z, r, h, o = {}) { const t = o.t ?? 0.2, R = r + t; k.push(x, y, z).lathe('paint', o.lite ? [col[1], col[0], col[2]] : [col[1], col[0], col[2], col[2]], o.lite ? [[R, 0], [R, h], [r, h], [0, h * 0.4]] : [[R, 0], [R, h], [r, h], [r, h * 0.2], [0, h * 0.2]], o.n ?? (o.lite ? 5 : 8), { flat: true, off: 0.5 }); return k.pop(); }
/**
 * 深色车首件：铁砧的铲、驮马和连枷的保险杠、牧犬的铲板是同一个母题（和精细版 kit.py 的 ram() 同一套规矩）：近黑的厚梁，板厚看得见 0.3 米以上，两头不窄于车体（body，写了就查）。
 * pts：正面上沿的俯视折线 [x, z]，从左到右；y0–y1 上下沿；back：后沿的 z（一条直线，两头的厚度 = 两头的 z - back，不小于 0.35）。o.lean 下沿往前伸多少，o.cols = { top, face, seam, worn }，o.seams 几道竖缝（近档 2 到 4），o.worn 下沿磨亮的一条有多高（0 不要）。
 */
export function ram(k, pts, y0, y1, back, o) {
  const { top, face, seam, worn } = o.cols, n = pts.length, [x0, z0] = pts[0], [x1, z1] = pts[n - 1], lean = o.lean ?? 0, W = o.worn ?? 0.14, at = (i, t, y, out = 0) => { const [ax, az] = pts[i], [bx, bz] = pts[i + 1]; return [ax + (bx - ax) * t, y, az + (bz - az) * t + lean * (y1 - y) / (y1 - y0) + out]; };
  if (Math.min(z0, z1) - back < 0.35 - 1e-6) throw new Error(`车首件两头只有 ${(Math.min(z0, z1) - back).toFixed(2)} 厚，不到 0.35`); if (o.body && x1 - x0 < o.body - 1e-6) throw new Error(`车首件宽 ${(x1 - x0).toFixed(2)}，窄于车体 ${o.body}`);
  k.emit('dark', Array.from({ length: n }, (_, i) => i).slice(1).map(i => [V3(x0, y1, back), V3(...at(i - 1, 0, y1)), V3(...at(i - 1, 1, y1)), top])); k.emit('dark', [[V3(x0, y1, back), V3(x1, y1, z1), V3(x1, y1, back), top]]);
  for (let i = 0; i + 1 < n; i++) { quad(k, 'dark', face, at(i, 0, y0), at(i, 1, y0), at(i, 1, y1), at(i, 0, y1), [0, 0, 1]); if (W && !o.lite) quad(k, 'dark', worn, at(i, 0, y0, 0.012), at(i, 1, y0, 0.012), at(i, 1, y0 + W, 0.012), at(i, 0, y0 + W, 0.012), [0, 0, 1]); }
  for (const [s, i, t] of [[-1, 0, 0], [1, n - 2, 1]]) quad(k, 'dark', face, [s < 0 ? x0 : x1, y0, back], at(i, t, y0), at(i, t, y1), [s < 0 ? x0 : x1, y1, back], [s, 0, 0]); quad(k, 'dark', face, [x0, y0, back], [x1, y0, back], [x1, y1, back], [x0, y1, back], [0, 0, -1]);
  if (!o.lite) for (let j = 1; j <= (o.seams ?? 3); j++) { const u = j / ((o.seams ?? 3) + 1) * (n - 1), i = Math.min(n - 2, Math.floor(u)), t = u - i, d = 0.03 / Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); quad(k, 'dark', seam, at(i, t - d, y0, 0.02), at(i, t + d, y0, 0.02), at(i, t + d, y1, 0.02), at(i, t - d, y1, 0.02), [0, 0, 1]); } return k;
}
/** 前灯：深色灯壳里并排两格小灯（和精细版 kit.py 的 lamps() 同一套）。每车最多左右各一组，正中（|x| < 0.35）不放。x, y, z：灯面底边正中，朝 +z；o.shell 灯壳顶色（省略 = p.dark）。远档并成一格。光晕照旧一只。 */
export function headlight(k, U, dark, x, y, z, o = {}) {
  if (Math.abs(x) < 0.35) throw new Error('车头正中不放灯（ART-730）'); slab(k, 'dark', [o.shell ?? dark, dark], x, y - 0.05, z - 0.18, 0.44, 0.24, 0.34, o.lite ? 'uf' : 'ulrf');
  for (const [a, b] of o.lite ? [[-0.15, 0.15]] : [[-0.16, -0.025], [0.025, 0.16]]) quad(k, 'glow', U.lamp, [x + a, y, z], [x + b, y, z], [x + b, y + 0.11, z], [x + a, y + 0.11, z], [0, 0, 1]); k.halo(U.lamp, U.lampHalo, x, y + 0.06, z + 0.1, 0.42, 0.0026); return k;
}
/**
 * 白漆一次刷齐：一道 45 度斜条加顶上的大号车号，近档再加两侧小号。规矩（规格单评审补充）：有大炮塔的车（铁砧）斜条压过炮塔；没有大炮塔的（牧犬、驮马、连枷）斜条在车头斜面、编号在后半（炮塔顶或后盖板）。
 * L.slash = { at, w, faces } 同 slash()；L.top = { at: [x, y, z], h, up? } 朝上的面，字头朝车头；L.side = { x, y, z, h }（只画近档，左右各一）。no 车号，col 用 rigWhite（夏冬都从参数来）。斜条和车号的白一共占俯视轮廓的 8% 到 15%，heavy() 会量。
 */
export function livery(k, no, col, L, lite) {
  if (L.slash) slash(k, col, L.slash.at, L.slash.w, L.slash.faces); if (L.top) stencil(k, no, L.top.at, [-1, 0, 0], L.top.up ?? [0, 0, 1], L.top.h, { col });
  if (L.side && !lite) for (const s of [-1, 1]) stencil(k, no, [s * L.side.x, L.side.y, L.side.z], [0, 0, -s], [0, 1, 0], L.side.h, { col }); return k;
}
/**
 * 自查厚重感（规格单第 1.2 节的表），在 finish() 之前调用，量的是缩放后的米。返回一张数表；超了的写在 bad 里，o.name 写了、又是在 node 里（烘焙）就打印出来。只量，不改模型。
 * o：bore 炮管外半径（缩放后），white 白漆颜色，track [内沿, 外沿]（缩放后），limit 改上下限，例如吉普 { flat: 0.7, stout: 0.5 }。
 * 颜色三档（ART-811、812）：俯视看到的履带、甲板顶、炮塔顶要由暗到亮，每档至少差 L.step 级；wheel 写负重轮的颜色，就查它比侧裙立面暗一档。级 = 模型底色的 0 到 255，没算光。
 * 炮塔（规格单 9.9）：limit.head [最小, 最大] 炮塔宽 ÷ 车体宽，limit.reach [最小, 最大] 炮口伸出车体前沿几米；limit.pod：炮塔侧面离中线这么远以外的挂件（牧犬的导弹箱）不算进炮塔宽。车体前沿 = 首上甲板外侧两角，不算船艏；不写就只量不查。
 * o.apart：这几根骨头上的东西和天线不算主体（吉普只量到车顶，写 ['turret']）；省略 = 都算。
 * 主体 = 炮、旋翼以外的部件里，最长边不小于 0.8 米的块（天线、灯、箱子这类小件不算）；小件 = 车轮、负重轮、履带板、漆和灯以外最长边 0.12 到 0.8 米的块。俯视用 4 厘米的格子从正上方看一遍。
 */
export function heavy(k, o = {}) {
  const A = k.a, P = A.p, n = P.length / 9, name = k.bones.map(b => b.name), up = new Map(), find = i => { while (up.get(i) !== i) i = up.get(i); return i; }, key = v => [0, 1, 2].map(j => Math.round(P[v * 3 + j] * 200)).join(), own = new Map(), white = new THREE.Color(o.white ?? C.arsBone), T = [];
  const isWhite = v => Math.abs(A.c[v * 3] - white.r) + Math.abs(A.c[v * 3 + 1] - white.g) + Math.abs(A.c[v * 3 + 2] - white.b) < 2e-3;
  for (let t = 0; t < n; t++) { const b = name[A.i[t * 12]], q = { t, b, gun: /^(gun|barrel)/.test(b), roll: /^(link|wheel|rotor)/.test(b), paint: isWhite(t * 3), glow: A.s[t * 12 + 3] > 0 }; T.push(q); up.set(t, t); if (!q.paint && !q.glow) for (let j = 0; j < 3; j++) { const h = b + key(t * 3 + j); if (own.has(h)) up.set(find(t), find(own.get(h))); else own.set(h, t); } }
  const G = new Map(); for (const q of T) { const r = find(q.t); let g = G.get(r); if (!g) G.set(r, g = { q, lo: [9e9, 9e9, 9e9], hi: [-9e9, -9e9, -9e9] }); for (let v = q.t * 9; v < q.t * 9 + 9; v++) { const j = v % 3; g.lo[j] = Math.min(g.lo[j], P[v]); g.hi[j] = Math.max(g.hi[j], P[v]); } }
  const lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9]; let small = 0, wide = 0;
  for (const g of G.values()) { if (g.q.gun || g.q.paint || g.q.glow || g.q.roll) continue; const L = Math.max(...g.hi.map((v, j) => v - g.lo[j])); if (L < 0.8) { if (L > 0.12 && g.q.b !== 'root') small++; continue; } if (o.apart && (o.apart.includes(g.q.b) || Math.max(g.hi[0] - g.lo[0], g.hi[2] - g.lo[2]) < 0.12)) continue; for (let j = 0; j < 3; j++) { lo[j] = Math.min(lo[j], g.lo[j]); hi[j] = Math.max(hi[j], g.hi[j]); } if (!/turret|launcher|box/.test(g.q.b)) wide = Math.max(wide, g.hi[0], -g.lo[0]); }
  const S = 0.04, w = Math.ceil((hi[0] - lo[0] + 1) / S), d = Math.ceil((hi[2] - lo[2] + 1) / S), Y = new Float32Array(w * d).fill(-1), W = new Uint8Array(w * d), B = new Int32Array(w * d).fill(-1), X0 = lo[0] - 0.5, Z0 = lo[2] - 0.5;
  for (const q of T) { if (q.gun) continue; const v = q.t * 9, [ax, ay, az, bx, by, bz, cx, cy, cz] = P.slice(v, v + 9), D = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(D) < 1e-7) continue;
    for (let i = Math.max(0, Math.floor((Math.min(ax, bx, cx) - X0) / S)); i <= Math.min(w - 1, (Math.max(ax, bx, cx) - X0) / S); i++) for (let j = Math.max(0, Math.floor((Math.min(az, bz, cz) - Z0) / S)); j <= Math.min(d - 1, (Math.max(az, bz, cz) - Z0) / S); j++) {
      const x = X0 + (i + 0.5) * S, z = Z0 + (j + 0.5) * S, e = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / D, f = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / D, y = e * ay + f * by + (1 - e - f) * cy; if (e < 0 || f < 0 || e + f > 1 || y <= Y[j * w + i]) continue; Y[j * w + i] = y; B[j * w + i] = q.t; W[j * w + i] = q.paint ? 1 : A.s[v / 3 * 4] === 0.72 && !q.b.startsWith('wheel') || q.b.startsWith('link') ? 2 : 3; } }
  let all = 0, ink = 0; const strip = []; for (let j = 0; j < d; j++) { let left = 0; for (let i = 0; i < w; i++) { const c = W[j * w + i]; if (c) all++; if (c === 1) ink++; if (c === 2 && X0 + i * S < 0) left++; } if (left) strip.push(left * S); } strip.sort((a, b) => a - b);
  const L = { flat: 0.58, stout: 0.47, bore: 1 / 7.3, white: [0.08, 0.15], small: 12, track: 0.85, share: 0.2, show: 0.44, step: 8, ...o.limit }, r = v => +v.toFixed(3), W2 = wide * 2, R = { 宽: r(W2), 长: r(hi[2] - lo[2]), 顶高: r(hi[1]), 高宽比: r(hi[1] / W2), 俯视宽长比: r(W2 / (hi[2] - lo[2])), 白占俯视: r(ink / all), 小件: small }, bad = [];
  if (R.高宽比 > L.flat) bad.push(`高宽比 ${R.高宽比} > ${L.flat}`); if (R.俯视宽长比 < L.stout) bad.push(`宽长比 ${R.俯视宽长比} < ${L.stout}`); if (R.白占俯视 < L.white[0] || R.白占俯视 > L.white[1]) bad.push(`白占 ${R.白占俯视}`); if (small > L.small) bad.push(`小件 ${small} > ${L.small}`);
  if (o.bore) { R.炮径 = r(o.bore * 2); R.炮径比宽 = `1/${(W2 / o.bore / 2).toFixed(1)}`; if (o.bore * 2 / W2 > L.bore) bad.push(`炮太粗 ${R.炮径比宽}`); }
  if (o.track) { const t = o.track[1] - o.track[0]; R.履带宽 = r(t); R.履带占比 = r(t / W2); R.俯视露出履带 = r(strip[strip.length >> 1] ?? 0); if (t < L.track - 1e-3) bad.push(`履带窄 ${R.履带宽}`); if (R.履带占比 < L.share) bad.push(`履带占比 ${R.履带占比}`); if (R.俯视露出履带 < L.show - S) bad.push(`俯视只露出 ${R.俯视露出履带} 履带`); }
  { const lev = v => 255 * (0.2126 * A.c[v * 3] + 0.7152 * A.c[v * 3 + 1] + 0.0722 * A.c[v * 3 + 2]) ** (1 / 2.2), med = l => (l.sort((a, b) => a - b), l[l.length >> 1]), top = [[], [], []], near = (v, c) => Math.abs(A.c[v * 3] - c.r) + Math.abs(A.c[v * 3 + 1] - c.g) + Math.abs(A.c[v * 3 + 2] - c.b) < 2e-3, skirt = [], rim = o.wheel && new THREE.Color(o.wheel); let head = 0, front = -9e9, muzzle = -9e9, ring = 0;
    for (const q of T) { if (q.glow || q.paint) continue; const v = q.t * 9, a = [0, 1, 2].map(j => lev(q.t * 3 + j)), l = (a[0] + a[1] + a[2]) / 3, paint = A.s[v / 3 * 4 + 1] === 0.12, tower = /turret|launcher|box/.test(q.b), [ax, ay, az, bx, by, bz, cx, cy, cz] = P.slice(v, v + 9), n = [(by - ay) * (cz - az) - (bz - az) * (cy - ay), (bz - az) * (cx - ax) - (bx - ax) * (cz - az), (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)], s = Math.hypot(...n);
      if (rim && near(q.t * 3, rim)) ring = Math.max(ring, l); if (q.b.startsWith('barrel')) muzzle = Math.max(muzzle, az, bz, cz); if (tower && paint && !(L.pod && Math.min(...[ax, bx, cx].map(Math.abs)) > L.pod - 1e-3)) head = Math.max(head, ...[ax, bx, cx].map(Math.abs)); if (paint && !tower && !q.roll && !q.gun && s) { if (Math.abs(n[0]) > 0.7 * s && Math.min(...[ax, bx, cx].map(Math.abs)) > wide * 0.9) skirt.push(l); if (Math.abs(n[1]) > 0.7 * s) for (const [x, z] of [[ax, az], [bx, bz], [cx, cz]]) if (Math.abs(x) > wide * 0.6) front = Math.max(front, z); } }
    for (let i = 0; i < w * d; i++) if (B[i] >= 0 && W[i] > 1) { const q = T[B[i]], v = q.t * 3, l = (lev(v) + lev(v + 1) + lev(v + 2)) / 3; if (W[i] === 2) top[0].push(l); else if (A.s[v * 4 + 1] === 0.12) top[/turret|launcher|box/.test(q.b) ? 2 : 1].push(l); }
    if (o.track && top.every(l => l.length)) { const [a, b, c] = top.map(med); R.三档 = [a, b, c].map(v => Math.round(v)).join('/'); if (b - a < L.step || c - b < L.step) bad.push(`履带、甲板顶、炮塔顶要由暗到亮，现在 ${R.三档}`); }
    if (rim && skirt.length) { const s = med(skirt); R.负重轮比侧裙 = `${Math.round(ring)}/${Math.round(s)}`; if (s - ring < L.step) bad.push(`负重轮不比侧裙暗 ${R.负重轮比侧裙}`); }
    if (head) { R.炮塔宽比车体 = r(head / wide); if (L.head && (R.炮塔宽比车体 < L.head[0] || R.炮塔宽比车体 > L.head[1])) bad.push(`炮塔宽比车体 ${R.炮塔宽比车体}`); } if (muzzle > -9e8 && front > -9e8) { R.炮管伸出 = r(muzzle - front); if (L.reach && (R.炮管伸出 < L.reach[0] || R.炮管伸出 > L.reach[1])) bad.push(`炮管伸出 ${R.炮管伸出}`); } }
  R.bad = bad; if (o.name && globalThis.process?.versions?.node) { const line = `厚重感 ${o.name} ` + Object.entries(R).filter(([q]) => q !== 'bad').map(([q, v]) => q + ' ' + v).join('，'); if (bad.length) console.warn(line + '；超了：' + bad.join('、')); else if (o.say || globalThis.process.env.HEAVY) console.log(line + '；全过'); } return R;
}
/** 收工：和 Kit.done('hard') 一样，只是换成干净漆面的材质（game/kit.js 的 MAT.clean：没有斑驳、没有雨痕，中弹才有焦黑）。军械的车、飞机、人都从这里收工。at 见各骨架文件。 */
export const finish = (k, o) => ({ ...k.done('hard', o), mat: 'clean' });
/** 把一组数保留到毫米。 */
export const mm = a => a.map(v => +v.toFixed(3));
