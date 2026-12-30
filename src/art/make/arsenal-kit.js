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

/* ---------- 第二版（STYLE.md §7「军械第二版」）：厚板、粗梁、模板字。车辆用；别的单位用得上也可以用 ---------- */
/**
 * 一块厚装甲板：顶面四周收一圈窄斜棱（磨亮的边），边墙往下落。重量感靠它：板与板之间留 6–10 厘米的暗缝，不要拼成一整块。
 * pts：这块板朝外那一面的轮廓（[x, y, z]，凸多边形、共面，绕着排，哪个方向都行）；drop：厚度，数字 = 往下，数组 = 往那个方向。
 * col：一个颜色，或 [面, 棱, 边墙]。o.bevel 棱宽（默认 0.06 米，0 不要，最省），o.skip 不画第几条边（从 pts[i] 到下一点；看不见的边省 4 个三角形），o.back 背面也画，o.cls 材质类。
 */
export function armour(k, col, pts, drop, o = {}) {
  const [top, edge, side] = Array.isArray(col) ? col : [col, col, col], P = pts.map(p => V3(...p)), n = P.length, D = Array.isArray(drop) ? V3(...drop) : V3(0, -drop, 0), b = o.bevel ?? 0.06, skip = o.skip ?? [], N = V3(), T = [];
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
 * 底下高低不平（一排管子、一架钢梁）时，在面后面再写 [板厚, 边墙色]：这一段是一块斜铺的薄钢板，不是漆。返回用了多少个三角形。
 */
export function slash(k, col, at, w, faces, lift = 0.016) {
  const c = at[0] + at[1], e = w / Math.SQRT2, T = [], cut = (P, f) => P.flatMap((p, i) => { const q = P[(i + 1) % P.length], a = f(p), b = f(q), o = a >= 0 ? [p] : []; if (a >= 0 !== b >= 0) { const t = a / (a - b); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } return o; });
  for (const [poly, y, plate] of faces) { let P = cut(cut(poly, ([x, z]) => x + z - c + e), ([x, z]) => c + e - x - z); if (P.length < 3) continue; if (area(P) > 0) P = P.reverse(); const V = P.map(([x, z]) => V3(x, (typeof y === 'function' ? y(x, z) : y) + lift, z)); if (plate) armour(k, [col, col, plate[1]], V.map(v => v.toArray()), plate[0], { bevel: 0, cls: 'conc' }); else for (let i = 1; i + 1 < V.length; i++) T.push([V[0], V[i], V[i + 1], col]); }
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
/** 算暗角（Kit.occlude），但喷在外面的字不变暗：暗角是粗格子算的，偶尔会把贴着板面的整个数字压成底色。col：字的颜色。 */
export function occludeKeeping(k, cell, col) { const c = k.a.c, h = new THREE.Color(col), at = []; for (let i = 0; i < c.length; i += 3) if (c[i] === h.r && c[i + 1] === h.g && c[i + 2] === h.b) at.push(i); k.occlude(cell); for (const i of at) { c[i] = h.r; c[i + 1] = h.g; c[i + 2] = h.b; } return k; }
/** 烟灰：低处成片的渐变（顶点色，不花三角形）。y0 以上干净，到 y1 最黑，amount 最多盖住几成。on：只染这几个部件（骨头名的数组，省略 = 全部）；keep：这几种颜色不染（识别色、编号）；发光的面不染。在 occlude() 之前调用。 */
export function soot(k, col, y0, y1, amount = 0.7, on = null, keep = []) {
  const a = k.a, c = new THREE.Color(col), ids = on && new Set(on.map(n => k.idx(n))), K = keep.map(h => new THREE.Color(h)); for (let v = 0; v < a.p.length / 3; v++) {
    const q = v * 3; if (a.s[v * 4 + 3] > 0 || (ids && !ids.has(a.i[v * 4])) || K.some(h => Math.abs(h.r - a.c[q]) + Math.abs(h.g - a.c[q + 1]) + Math.abs(h.b - a.c[q + 2]) < 1e-3)) continue;
    let t = Math.min(1, Math.max(0, (y0 - a.p[q + 1]) / (y0 - y1))); t = t * t * (3 - 2 * t) * amount; a.c[q] += (c.r - a.c[q]) * t; a.c[q + 1] += (c.g - a.c[q + 1]) * t; a.c[q + 2] += (c.b - a.c[q + 2]) * t; }
  return k;
}
/** 收工：和 Kit.done('hard') 一样，只是换成干净漆面的材质（game/kit.js 的 MAT.clean：没有斑驳、没有雨痕，中弹才有焦黑）。军械的车、飞机、人都从这里收工。at 见各骨架文件。 */
export const finish = (k, o) => ({ ...k.done('hard', o), mat: 'clean' });
/** 把一组数保留到毫米。 */
export const mm = a => a.map(v => +v.toFixed(3));
