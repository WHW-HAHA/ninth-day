import * as THREE from 'three';
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { digits, finish as clean, lamp, occludeKeeping, quad, slash, soot, stencil } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z), lerp = (a, b, t) => a + (b - a) * t;
/* ================= 游隼 · 三个军械体系 · 第二版（STYLE.md §7「军械第二版」）：现役型号的 2050 改型 =================
   共同点：在原机上加了二十多年的东西。座舱玻璃缩成装甲框里的一条；发动机上盖一整块背甲，机号喷在上面；短翼加长加厚，挂成排的发射箱；机腹一只大探照灯；不露起落架。
   基准（STYLE.md §0.2、§0.3）：第一眼是干净的大色块和剪影——大块纯色面、板缝清楚、黑底大字、一处高饱和识别色、少量冷青编队灯条、露在外面的粗缆；重量只靠体量给（炮太粗、板太厚、发射箱成排），做旧只在棱边。
   俯视三样：中 = 长刀（细长机身、后掠翼、尾上一个斜放的大涵道环）；美 = 砧台（宽肩、平直宽翼、桅顶一只大雷达鼓、机尾宽平尾）；俄 = 钟（圆胖机身、上下两层旋翼、翼尖两只长筒、尾巴上两片大端板，没有尾桨）。
   颜色：中性的装甲面 + 近黑的背甲 + 一种识别色（中系朱砂红、美系钴蓝、俄系铬黄，占可见面 7–10%）。识别色涂在各自的形状上：中 = 后掠翼的外段；美 = 平直翼外侧的方格和雷达鼓上一道；俄 = 翼尖长筒的一段和桅杆座的一圈；三架都有尾梁一段、桨尖一线。
   队伍色只有尾梁一圈细带和平尾后缘一线；琥珀只有灯；黑黄只在会动的尾桨旁边。机号是三位骨白模板字，没有国别字（用户 12-29）。
   部件名和挂点同 owl.js，换模型不用改动画：
     ground 地上的影子和光；body 机身（倾斜）；rotorL 主旋翼（俄：上层）；rotorR 尾桨的桨毂（俄：下层旋翼，动画里本来就和 rotorL 反着转）；
     ductL / ductR 左右平尾（动画给它们一点俯仰）；gun 机炮；beam 探照灯光柱。at：muzzle（相对 gun）、podL / podR（相对 body，火箭箱口）。
   只有一个精度：天上最多几架，远处不另做简版（{ lite: 1 } 拿到的是同一个）。 */

/* ---------- 小件 ---------- */
/**
 * 一段壳：沿 z 排的截面 [z, [x, y], [x, y]…]，只写右半边、从肚子到背，左边镜像。每条侧棱、顶、底各用一个颜色，所以棱边可以亮、背甲和侧面可以不同色，不多花三角形。
 * cols：[从下到上每条侧面的颜色…, 顶, 底]；外面再套一层数组就是每一段各一组。o.front / o.back 两头封口的颜色（不写不封）。o.x 整个偏到一边（发动机舱、副舱）；o.hide 贴着机身的那一侧不画（1 = 右侧，-1 = 左侧）；o.cls 材质。
 */
function shell(k, rows, cols, o = {}) {
  const m = rows[0].length - 1, n = m * 2, X = o.x ?? 0, R = rows.map(([z, ...h]) => [...h.map(([x, y]) => V(X + x, y, z)), ...h.slice().reverse().map(([x, y]) => V(X - x, y, z))]), T = [], per = Array.isArray(cols[0]);
  const hid = o.hide ?? 0, side = j => (j < m - 1 ? j : j === m - 1 ? m - 1 : j === n - 1 ? m : n - 2 - j);
  for (let i = 0; i + 1 < R.length; i++) { const c = per ? cols[Math.min(i, cols.length - 1)] : cols; for (let j = 0; j < n; j++) { const q = (j + 1) % n, col = c[side(j)]; if (!col || (hid > 0 ? j < m - 1 : hid < 0 && j >= m && j < n - 1)) continue; T.push([R[i][j], R[i][q], R[i + 1][q], col], [R[i][j], R[i + 1][q], R[i + 1][j], col]); } }
  const fan = (r, col, rev) => { for (let j = 1; j + 1 < n; j++) T.push(rev ? [r[0], r[j + 1], r[j], col] : [r[0], r[j], r[j + 1], col]); }; if (o.front) fan(R[R.length - 1], o.front, false); if (o.back) fan(R[0], o.back, true);
  // rows go from the tail to the nose (z rising): bottom to top on the right side is then outward
  if (rows[0][0] > rows[1][0]) for (const t of T) [t[1], t[2]] = [t[2], t[1]]; return k.emit(o.cls ?? 'paint', T);
}
/** 截面表在某个 z 处的右半边。 */
const cutAt = (rows, z) => { for (let i = 0; i + 1 < rows.length; i++) { const [a, ...p] = rows[i], [b, ...q] = rows[i + 1]; if ((z - a) * (z - b) <= 0) { const t = (z - a) / (b - a); return p.map(([x, y], j) => [lerp(x, q[j][0], t), lerp(y, q[j][1], t)]); } } return rows[rows.length - 1].slice(1); };
/** 细色带：贴着壳绕过背和两侧的一圈。from：从第几个点往上才画（肚子不画，没人看得见）。 */
function stripe(k, col, rows, z0, z1, from = 1) {
  const A = cutAt(rows, z0), B = cutAt(rows, z1), g = .018, P = (p, z, s) => [s * (p[0] + g), p[1] + g, z], n = A.length;
  for (const s of S) for (let j = from; j + 1 < n; j++) quad(k, 'paint', col, P(A[j], z0, s), P(B[j], z1, s), P(B[j + 1], z1, s), P(A[j + 1], z0, s), [s, .6, 0]); quad(k, 'paint', col, P(A[n - 1], z0, 1), P(B[n - 1], z1, 1), P(B[n - 1], z1, -1), P(A[n - 1], z0, -1), [0, 1, 0]);
}
/** 背甲：一整块近黑的厚板盖住发动机，机号喷在上面（黑底大字）。俯视轮廓 poly（[x, z]），从 y0 到 y1；上沿只比板面亮一点点，不描边，免得像一块牌子。 */
const deck = (k, p, poly, y0, y1, c) => k.plan('paint', [p.hullDark, p.deckSide], poly, [[y0, 0], [y1 - c * .6, 0], [y1, c]], { cap: p.deck });
const mirror = half => [...half, ...half.slice().reverse().map(([x, z]) => [-x, z])];
/** 短翼、平尾、垂尾：四边形的厚板，pts 是上表面四个角 [x, y, z]，n 是厚度方向；前后左右收一圈亮边。 */
function fin(k, p, pts, n, o = {}) {
  const c = [0, 1, 2].map(i => pts.reduce((s, q) => s + q[i], 0) / 4), g = o.inset ?? .1, down = pts.map(q => q.map((v, i) => v - n[i])), len = i => Math.hypot(...pts[i].map((v, a) => v - c[a])), top = pts.map((q, i) => q.map((v, a) => v + (c[a] - v) * g / len(i) * 1.3)), edge = pts.map(q => q.map((v, i) => v - n[i] * .3));
  return k.loft('paint', [o.side ?? p.hullDark, p.edge], [down, edge, top], { cap: o.top ?? p.hull, base: Math.abs(n[0]) > Math.abs(n[1]) ? p.hullDark : null });
}
/** 机背上的机号：三位模板数字，和车辆同一套（arsenal-kit 的 stencil / digits）。stack：竖着排，一位一行，从机头往机尾念。 */
function number(k, no, y, z, h, p, stack) { const o = { col: p.bone }; if (!stack) return stencil(k, no, [0, y, z], [-1, 0, 0], [0, 0, 1], h, o); [...String(no).padStart(3, '0')].forEach((ch, i) => digits(k, ch, [0, y, z + (1 - i) * h * 1.16], [-1, 0, 0], [0, 0, 1], h, o)); }
/** 识别色块、板缝：贴在一块翼面上的一格。pts 和 fin() 的一样（翼根前、翼尖前、翼尖后、翼根后），u0–u1 沿翼展、v0–v1 沿前后。 */
function panel(k, col, pts, u0, u1, v0, v1, d = .012) { const L = (a, b, t) => a.map((q, i) => q + (b[i] - q) * t), at = (u, v) => { const q = L(L(pts[0], pts[1], u), L(pts[3], pts[2], u), v); return [q[0], q[1] + d, q[2]]; }; quad(k, 'paint', col, at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1), [0, 1, 0]); }
/** 白斜条在短翼上的一段：两边各一段、朝同一边斜，中间被机身打断。pts 和 fin() 的一样；c 是中线的 x + z。 */
const wingSlash = (k, p, pts, c) => { const [a, b] = pts, m = [0, 2].map(i => pts.reduce((s, q) => s + q[i], 0) / 4); slash(k, p.bone, [c, 0], p.slash, [[pts.map(q => [lerp(q[0], m[0], .06), lerp(q[2], m[1], .1)]), x => lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0]))]]); };
/** 一副旋翼：骨头 name 在 (x, y, z)，n 片桨叶，半径 R。桨根细、桨叶宽、桨尖后掠；尖上一线体系色。 */
function rotor(k, name, y, R, n, p, band, o = {}) {
  const c = (o.chord ?? .34) / 2, d = o.droop ?? .12, sw = o.sweep ?? .16; k.bone(name, 'body', 0, y, 0); k.push(0, y, 0);
  const at = (r, w, yy, b) => [[r, yy - .02, -w - b], [r, yy + .05, -b - w * .2], [r, yy - .02, w - b]], r0 = .3, r1 = R * .24, r2 = R * .9;
  for (let i = 0; i < n; i++) { k.push(0, 0, 0, i * 2 * PI / n + (o.phase ?? 0)); { const L = [at(r0, .12, .03, 0), at(r1, c, 0, 0), at(r2, c * .95, -d * .85, 0), at(R, c * .5, -d, sw)]; for (let j = 0; j < 3; j++) for (const e of [0, 1]) quad(k, 'dark', j ? p.blade : p.metal, L[j][e], L[j + 1][e], L[j + 1][e + 1], L[j][e + 1], [0, 1, 0]); }
    const e = R * .955, f = R * .925, yy = -d * .9 + .062, b = sw * .42; quad(k, 'paint', band, [f, yy, -c * .8 - b], [e, yy, -c * .72 - b], [e, yy, c * .66 - b], [f, yy, c * .74 - b], [0, 1, 0]); k.pop(); }
  k.lathe('dark', [p.metal, p.steel, p.metal], [[.42, -.1], [.36, .12], [.2, .2], [0, .22]], 6, { flat: true }); k.pop(); return k.on('body');
}
/** 转起来的桨盘：只画外面一圈（特效层 4：会闪的虚影），里面空着，机身和机号看得清。 */
function blur(k, a, y, R, r0, n = 12) {
  const c = new THREE.Color(C.rotorBlur).multiplyScalar(a), out = R / Math.cos(PI / n), P = (r, t) => [Math.cos(t) * r, y, Math.sin(t) * r], U = (r, t) => [Math.cos(t) * r, Math.sin(t) * r];
  for (let j = 0; j < n; j++) { const t0 = j / n * 2 * PI, t1 = (j + 1) / n * 2 * PI; k.fxTri([P(r0, t0), P(out, t0), P(out, t1)], [U(.1, t0), U(out / R, t0), U(out / R, t1)], 4, c); k.fxTri([P(r0, t0), P(out, t1), P(r0, t1)], [U(.1, t0), U(out / R, t1), U(.1, t1)], 4, c); } return k;
}
/** 方形发射箱：一整块，口上 cols × rows 个深色的方孔。x, y 是箱心，z0 尾、z1 口。 */
function rack(k, p, x, y, z0, z1, w, h, cols, rows) {
  const a = w / 2, b = h / 2, c = .07; shell(k, [[z0, [a - c, y - b], [a, y - b + c], [a, y + b - c], [a - c, y + b]], [z1, [a - c, y - b], [a, y - b + c], [a, y + b - c], [a - c, y + b]]], [p.edge, p.hullDark, p.edge, p.hull, p.deep], { x, front: p.edge, back: p.deep });
  const cw = w * .86 / cols, ch = h * .86 / rows, e = .4; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const cx = x + (i - (cols - 1) / 2) * cw, cy = y + (j - (rows - 1) / 2) * ch; quad(k, 'dark', C.pitch, [cx - cw * e, cy - ch * e, z1 + .006], [cx + cw * e, cy - ch * e, z1 + .006], [cx + cw * e, cy + ch * e, z1 + .006], [cx - cw * e, cy + ch * e, z1 + .006], [0, 0, 1]); }
  return [x, y, z1 + .05];
}
/** 圆筒：尾锥、筒身、一圈亮口。holes：口上画几个孔（0 = 实心的头锥）。 */
function barrel(k, p, x, y, z0, L, r, holes, n = 8, mark = .12) {
  const cone = !holes; k.push(x, y, z0, 0, PI / 2).lathe('paint', cone ? [p.deep, p.hullDark, p.ident, p.hullDark] : [p.deep, p.hullDark, p.edge, p.deep], cone ? [[r * .3, 0], [r, .45], [r, L - .7 - mark], [r, L - .7], [0, L]] : [[r * .4, 0], [r, .3], [r, L - .16], [r * .94, L], [0, L - .02]], n, { flat: true }).pop();
  for (let i = 0; i < holes; i++) { const a = i * PI / 3 + .3, q = i === 6 ? 0 : r * .58, cx = x + Math.cos(a) * q, cy = y + Math.sin(a) * q, e = r * .2, zz = z0 + L + .008; quad(k, 'dark', C.pitch, [cx - e, cy, zz], [cx, cy - e, zz], [cx + e, cy, zz], [cx, cy + e, zz], [0, 0, 1]); }
  return [x, y, z0 + L + .05];
}
/** 机腹的大探照灯（位置和 owl.js 一样，动画按它算光柱）、光柱、地上的影子和光。y：肚子的高度。 */
function lights(k, p, y, sx, sz, zc) {
  k.on('body'); k.push(0, y - .1, 1.25, 0, 1.05).lathe('dark', [C.arsHood, p.metal, p.edge], [[.2, -.3], [.36, -.12], [.36, .22], [.3, .24]], 8, { flat: true }).lathe('glow', p.beam, [[.3, .2], [0, .23]], 8).pop();
  k.bone('beam', 'root', 0, -.8, 1.15); k.shaft(p.beam, p.beamShaft, [0, -.8, 1.15], [0, -1.8, 1.15], .14, 1, 12); k.on('ground'); k.shadow(0, zc, sx, sz, .5); k.pool(p.beam, p.beamPool, 0, 2.2, 4.4, 4.4); return k.on('body');
}
/** 机头灯的灯面：一块朝前的亮面加一小圈光晕。中系一道长缝，美系两只方灯，俄系一只大圆灯（步兵的头盔灯同一套）。 */
const bright = (k, p, a, b, c, d) => { quad(k, 'glow', p.beam, a, b, c, d, [0, 0, 1]); k.halo(p.beam, .3, (a[0] + b[0]) / 2, (a[1] + c[1]) / 2, a[2] + .05, .5, .0018); };
/** 黄黑警示条：一圈（涵道环的上沿、桅杆根）。每一段一个颜色，不多花三角形。r0,y0 → r1,y1 是那一圈的内外沿，绕当前的竖轴。 */
function warnRing(k, p, r0, y0, r1, y1, n, lit = j => j % 2) { const P = (r, y, j) => [Math.cos(j / n * 2 * PI) * r, y, Math.sin(j / n * 2 * PI) * r]; for (let j = 0; j < n; j++) { const a = (j + .5) / n * 2 * PI; quad(k, 'paint', lit(j) ? p.edge : p.deep, P(r0, y0, j), P(r0, y0, j + 1), P(r1, y1, j + 1), P(r1, y1, j), [Math.cos(a) * (r1 >= r0 ? .4 : 1), 1, Math.sin(a) * (r1 >= r0 ? .4 : 1)]); } }
/** 黄黑斜条：贴在朝上的平面上的一段，从 z0 到 z1，半宽 w，n 格。 */
function warnBar(k, p, x, y, z0, z1, w, n) { const d = (z1 - z0) / n; for (let i = 0; i < n; i++) { const a = z0 + i * d; quad(k, 'paint', i % 2 ? p.deep : p.edge, [x - w, y, a], [x + w, y, a + d * .5], [x + w, y, a + d * 1.5], [x - w, y, a + d], [0, 1, 0]); } }
/** 战役划记：一场仗一道骨白短杠，排成一行；第五道横着划掉。 */
function tally(k, p, x, y, z, n, h = .24, gap = .13) { for (let i = 0; i < n; i++) { const u = x - (i - (n - 1) / 2) * gap; quad(k, 'paint', p.bone, [u - .028, y, z - h / 2], [u + .028, y, z - h / 2], [u + .028, y, z + h / 2 - (i * 7 % 3) * .02], [u - .028, y, z + h / 2 - (i * 7 % 3) * .02], [0, 1, 0]); } }
/** 编队灯条：贴在朝上的面上的一道很暗的冷青光。夜里机身融进黑地面时，靠这几道线看出它有多长多宽。 */
const strip = (k, x, y, z0, z1, w = .05) => quad(k, 'glowS', C.airStrip, [x - w, y, z0], [x + w, y, z0], [x + w, y, z1], [x - w, y, z1], [0, 1, 0]);
/** 露在外面的粗缆：几个点连成的折线。 */
const cable = (k, pts, r = .06) => { for (let i = 0; i + 1 < pts.length; i++) k.tube('dark', C.arsHood, pts[i], pts[i + 1], r, r, 3); };
const amber = (k, p, x, y, z, r = .085) => lamp(k, x, y, z, { r, halo: p.lampHalo, size: .3, lite: true });
/** 灯桅：垂尾顶上一盏带檐罩的琥珀灯，比翼尖的灯大一号，像供着的一盏灯。 */
const shrine = (k, p, x, y, z) => { k.cbox('dark', p.metal, x, y - .06, z, .22, .1, .3, 0); lamp(k, x, y + .04, z, { r: .13, halo: p.lampHalo, size: .42 }); };
const start = () => { const k = new Kit(); k.bone('ground', 'root', 0, 0, 0); k.bone('body', 'root', 0, 0, 0); return k; };
const finish = (k, p, at) => clean(occludeKeeping(soot(k, p.soot, .25, -1.15, .8, ['body', 'gun'], [p.bone]), .2, p.bone), { at });

/* ---------- 中系 · 直-10 · 五〇改「长刀」：13 米长、最宽处一米四；菱形截面，一道亮棱从机头拉到尾；后掠翼；尾上斜放的大涵道环；机号竖排在长长的背脊上 ---------- */
function cn(p, { team }) {
  const k = start(), band = p.ident, W = p.wing, H = [p.deep, p.edge, p.hullDark, p.hull, p.deep];
  const body = [[-6.1, [.1, .1], [.24, .26], [.23, .33], [.16, .5]], [-4.5, [.18, -.04], [.44, .22], [.42, .31], [.37, .62]], [-1.4, [.32, -.6], [.74, -.02], [.71, .1], [.47, .84]], [.3, [.38, -.84], [.8, -.16], [.77, -.03], [.45, .86]], [1.7, [.36, -.9], [.76, -.24], [.73, -.12], [.38, .66]], [3.7, [.28, -.84], [.6, -.3], [.57, -.2], [.28, .16]], [5.1, [.17, -.66], [.36, -.36], [.34, -.29], [.15, -.1]], [6.0, [.05, -.46], [.09, -.4], [.09, -.36], [.03, -.32]]];
  shell(k, body, H, { front: p.edge });
  // two stepped cockpits: armour all round, a slit of dark glass on each side and a sloping pane in front
  const slit = [[p.glass, p.hull, p.deep], [p.glass, p.hull, p.deep], [p.glass, p.glass, p.deep]];
  shell(k, [[3.0, [.34, .2], [.24, .56]], [3.9, [.36, .0], [.22, .46]], [4.75, [.2, -.1], [.1, .0]]], [slit[0], slit[2]], { cls: 'glass' }); shell(k, [[.9, [.44, .6], [.3, 1.02]], [2.3, [.38, .42], [.25, 1.0]], [3.05, [.28, .4], [.17, .56]]], [slit[0], slit[2]], { cls: 'glass' });
  for (const s of S) {
    shell(k, [[-2.9, [.1, .3], [.17, .4], [.17, .56], [.1, .64]], [-2.2, [.2, .06], [.28, .16], [.28, .62], [.18, .75]], [.7, [.2, .04], [.28, .16], [.28, .62], [.18, .75]], [1.4, [.12, .16], [.2, .24], [.2, .5], [.12, .6]]], [p.deep, p.hullDark, p.edge, p.hull, p.deep], { x: s * .74, front: C.pitch, back: C.pitch, hide: -s });     // slim engine nacelles laid along the spine
    { const q = [[s * .6, -.1, 2.1], [s * W, -.26, .1], [s * W, -.26, -.95], [s * .6, -.1, -.35]]; fin(k, p, q, [0, .3, 0], { inset: .11 }); wingSlash(k, p, q, s > 0 ? 1.5 : -1.8); }                         // swept wing with a droop
    shell(k, [[-1.5, [.06, -.44], [.1, -.3], [.06, -.16]], [1.2, [.06, -.44], [.1, -.3], [.06, -.16]]], [p.hullDark, p.edge, p.edge, p.deep], { x: s * (W + .05), front: p.deep, back: p.deep });      // wingtip rail
    rack(k, p, s * 2.36, -.86, -1.0, 1.35, .7, .66, 2, 2); k.cbox('dark', p.metal, s * 1.5, -.5, .2, .18, .3, .9, 0);
    amber(k, p, s * (W + .05), -.16, -.9);
  }
  const podL = barrel(k, p, -1.5, -.86, -.7, 2.65, .36, 7), podR = barrel(k, p, 1.5, -.86, -.7, 2.65, .36, 7);
  // the long spine plate: the number stands on it one digit under the other
  deck(k, p, mirror([[.4, .7], [.54, .1], [.54, -1.3], [.38, -4.5]]), .68, 1.0, .05); number(k, p.no, 1.012, -2.1, p.numH, p, true);
  for (const s of S) strip(k, s * .74, .765, -2.0, .5);
  stripe(k, band, body, -4.62, -5.3); stripe(k, team, body, -5.38, -5.5);
  // tail: the ducted fan, a big ring canted towards the sky so that it reads as a ring from above; its hub is the bone the game spins
  { const R = p.duct, y = .62, z = -7.0, tilt = p.cant; k.push(0, y, z, 0, 0, tilt).lathe('paint', [p.hullDark, p.edge], [[R - .05, -.16], [R, .08], [R - .08, .16]], 12, { flat: true }).lathe('paint', [p.hullDark], [[R - .34, .06], [R - .28, -.16]], 12, { flat: true }); warnRing(k, p, R - .34, .06, R - .08, .16, 12, j => j % 6 === 0);
    for (let i = 0; i < 5; i++) { k.push(0, 0, 0, i * 2 * PI / 5 + .3); quad(k, 'dark', p.steel, [.16, .06, -.1], [R - .3, .06, -.16], [R - .3, -.04, .13], [.16, -.04, .08], [0, 1, 0]); k.pop(); } k.decal(4, C.rotorBlur, p.blur * 1.6, 0, .08, 0, R - .3, R - .3); k.pop();
    k.bone('rotorR', 'body', 0, y, z); k.push(0, y, z, 0, 0, tilt).lathe('dark', [p.metal, p.steel], [[.24, -.14], [.2, .12], [0, .22]], 6, { flat: true }).pop(); k.on('body');
    fin(k, p, [[.06, .5, -5.5], [.06, 1.75, -6.5], [.06, 1.75, -7.0], [.06, .5, -6.15]], [.12, 0, 0], { inset: .08 }); shrine(k, p, 0, 1.72, -6.72); }
  for (const s of S) { k.bone(s < 0 ? 'ductL' : 'ductR', 'body', s * .3, .34, -5.3); fin(k, p, [[s * .25, .36, -4.7], [s * 1.75, .3, -5.65], [s * 1.75, .3, -6.15], [s * .25, .36, -5.7]], [0, .1, 0], { inset: .07 }); quad(k, 'paint', team, [s * .45, .372, -5.68], [s * 1.7, .32, -6.03], [s * 1.7, .32, -6.12], [s * .45, .372, -5.78], [0, 1, 0]); k.on('body'); }
  k.lathe('dark', [p.hullDark, p.metal], [[.46, .84], [.38, 1.16], [.2, 1.3]], 6, { flat: true }); rotor(k, 'rotorL', 1.34, p.rotor, 5, p, band, { chord: .34, sweep: .22 }); blur(k, p.blur, 1.36, p.rotor, p.rotor * .6);
  // one very long gun in a turret under the front seat
  k.bone('gun', 'body', 0, -.86, 3.5); k.push(0, -1.3, 3.5).lathe('dark', [p.metal, p.hullDark], [[.26, 0], [.42, .12], [.38, .54]], 6, { flat: true }).pop(); k.tube('metal', p.metal, [0, -1.06, 3.6], [0, -1.06, 5.0], .17, .15, 5); k.tube('metal', p.steel, [0, -1.06, 5.0], [0, -1.06, 6.1], .1, .09, 5); k.tube('metal', p.metal, [0, -1.06, 5.9], [0, -1.06, 6.4], .16, .16, 5, true, C.pitch); k.on('body'); for (const s of S) cable(k, [[s * .3, -1.0, 3.7], [s * .62, -.62, 3.0], [s * .66, -.5, 1.6]]);
  k.cbox('dark', C.arsHood, 0, -.8, 5.05, .62, .2, .5, 0); bright(k, p, [-.26, -.75, 5.306], [.26, -.75, 5.306], [.26, -.65, 5.306], [-.26, -.65, 5.306]);                 // head lamp: one long slit under the nose
  lights(k, p, -.86, 1.9, 6.2, -1);
  return finish(k, p, { muzzle: [0, -.2, 2.95], podL, podR });
}

/* ---------- 美系 · AH-64E · 五〇改「砧台」：两侧副舱把肩膀撑到三米宽，平直的宽翼、方端板、四只方发射箱排成一排齿；桅顶一只两米的雷达鼓；机尾宽平尾 ---------- */
function us(p, { team }) {
  const k = start(), band = p.ident, W = p.wing, H = [p.deep, p.hullDark, p.edge, p.hull, p.deep];
  const body = [[-6.9, [.2, .06], [.3, .14], [.3, .4], [.22, .5]], [-3.5, [.28, -.14], [.44, -.02], [.44, .46], [.34, .6]], [-2.5, [.5, -.8], [.8, -.5], [.8, .5], [.66, .7]], [.9, [.6, -1.0], [.92, -.74], [.92, .4], [.62, .82]], [2.5, [.54, -1.02], [.84, -.78], [.84, -.02], [.58, .34]], [4.0, [.42, -.94], [.64, -.74], [.64, -.24], [.46, .0]], [4.7, [.3, -.72], [.42, -.58], [.42, -.36], [.3, -.24]]];
  shell(k, body, H, { front: p.edge }); k.cbox('dark', p.metal, 0, -.66, 4.95, .66, .34, .5, .06); quad(k, 'glass', p.glass, [-.24, -.58, 5.206], [.24, -.58, 5.206], [.24, -.4, 5.206], [-.24, -.4, 5.206], [0, 0, 1]);
  const slit = [p.glass, p.hull, p.deep], pane = [p.glass, p.glass, p.deep];
  shell(k, [[2.7, [.5, .2], [.36, .66]], [3.5, [.48, .06], [.36, .6]], [4.0, [.38, -.02], [.28, .08]]], [slit, pane], { cls: 'glass' }); shell(k, [[.8, [.56, .6], [.42, 1.12]], [2.2, [.52, .4], [.42, 1.1]], [2.75, [.42, .4], [.34, .66]]], [slit, pane], { cls: 'glass' });
  for (const s of S) {
    shell(k, [[-1.2, [.3, -.9], [.44, -.76], [.44, -.3], [.32, -.18]], [3.1, [.3, -.98], [.44, -.84], [.44, -.3], [.32, -.18]], [3.8, [.22, -.8], [.3, -.7], [.3, -.5], [.22, -.42]]], H, { x: s * 1.18, front: p.edge, back: p.deep, hide: -s });              // the sponson along the flank: the wide shoulders
    shell(k, [[-3.3, [.3, .16], [.36, .24], [.36, .74], [.3, .82]], [-2.8, [.42, -.02], [.5, .08], [.5, .8], [.42, .9]], [.3, [.42, -.02], [.5, .08], [.5, .8], [.42, .9]]], H, { x: s * 1.2, front: p.edge, back: C.pitch, hide: -s }); quad(k, 'dark', C.pitch, [s * 1.2 - .36, .12, .306], [s * 1.2 + .36, .12, .306], [s * 1.2 + .36, .76, .306], [s * 1.2 - .36, .76, .306], [0, 0, 1]);     // the engine: a box
    { const q = [[s * .9, -.12, 1.45], [s * W, -.12, 1.45], [s * W, -.12, -.5], [s * .9, -.12, -.5]]; fin(k, p, q, [0, .38, 0], { inset: .12 }); wingSlash(k, p, q, s * 2.2 + .47); }                                    // the wing: a plank
    k.cbox('paint', [p.hullDark, p.edge], s * (W + .1), -.5, .45, .2, .62, 2.7, .05, { cap: p.hull });                                                                 // the end plate
    rack(k, p, s * 2.98, -.94, -.8, 2.2, .84, .78, 2, 2);
    amber(k, p, s * (W + .1), .12, -.65); strip(k, s * (W + .1), .135, .0, 1.6);
  }
  const podL = rack(k, p, -2.02, -.94, -.8, 2.05, .92, .82, 3, 3), podR = rack(k, p, 2.02, -.94, -.8, 2.05, .92, .82, 3, 3);
  deck(k, p, mirror([[.7, -.1], [1.7, -.4], [1.7, -3.1]]), .82, 1.1, .06); number(k, p.no, 1.112, -1.66, p.numH, p);                             // one deck over both engines: the number fills it
  for (const s of S) for (let i = 0; i < 4; i++) k.cbox('paint', p.edge, s * 1.64, -.8, 2.5 - i * 1.05, .1, .56, .16, 0);                              // buttress ribs down the sponson
  stripe(k, band, body, -3.6, -4.2); stripe(k, team, body, -4.3, -4.42); { const [, , , t] = cutAt(body, -4.9); warnBar(k, p, 0, t[1] + .02, -5.25, -4.55, t[0] - .02, 4); }
  fin(k, p, [[.09, .44, -5.3], [.09, 2.0, -6.5], [.09, 2.0, -7.15], [.09, .4, -6.9]], [.18, 0, 0], { inset: .1 }); shrine(k, p, 0, 1.97, -6.82);
  { const R = 1.15, x = .34, y = 1.5, z = -6.65; k.bone('rotorR', 'body', x, y, z); k.push(x, y, z).lathe('dark', p.steel, [[.13, -.13], [.13, .13], [0, .17]], 5, { flat: true }).pop(); k.on('body');
    for (const a of [.5, -.5]) { k.push(x + .06, y, z, 0, a); k.loft('dark', p.blade, [[[-.03, -R, -.1], [.03, -R, -.1], [.03, -R, .1], [-.03, -R, .1]], [[-.03, R, -.1], [.03, R, -.1], [.03, R, .1], [-.03, R, .1]]], { base: p.blade }); k.pop(); } k.push(x + .1, y, z, 0, 0, PI / 2).decal(4, C.rotorBlur, p.blur * 1.2, 0, 0, 0, R, R).pop(); }
  for (const s of S) { k.bone(s < 0 ? 'ductL' : 'ductR', 'body', s * .5, .2, -6.4); fin(k, p, [[s * .2, .24, -5.75], [s * 2.3, .24, -5.85], [s * 2.3, .24, -6.95], [s * .2, .24, -7.05]], [0, .14, 0], { inset: .09 }); quad(k, 'paint', team, [s * .5, .255, -6.8], [s * 2.2, .255, -6.76], [s * 2.2, .255, -6.88], [s * .5, .255, -6.94], [0, 1, 0]); k.on('body'); }
  k.lathe('dark', [p.hullDark, p.metal], [[.56, .8], [.46, 1.14], [.24, 1.34]], 6, { flat: true }); rotor(k, 'rotorL', 1.4, p.rotor, 4, p, band, { chord: .46, phase: PI / 4, sweep: .12 }); blur(k, p.blur, 1.42, p.rotor, p.rotor * .6);
  k.push(0, 1.6, 0).lathe('paint', [p.metal, p.hullDark, p.hullDark, p.edge, p.hull], [[.22, 0], [.26, .2], [p.radar, .24], [p.radar, .6], [p.radar - .12, .7], [0, .72]], 10, { flat: true }).pop(); { const r = p.radar * .86; quad(k, 'paint', p.ident, [-r, 2.33, -.24], [r, 2.33, -.24], [r, 2.33, .24], [-r, 2.33, .24], [0, 1, 0]); }                 // the radar drum over the mast
  k.bone('gun', 'body', 0, -.98, 2.9); k.cbox('dark', p.hullDark, 0, -1.5, 2.8, .74, .5, 1.0, .08); k.tube('metal', p.metal, [0, -1.24, 3.2], [0, -1.24, 4.4], .22, .2, 6); k.tube('metal', p.steel, [0, -1.24, 4.4], [0, -1.24, 5.2], .15, .14, 6); k.tube('metal', p.metal, [0, -1.24, 4.95], [0, -1.24, 5.35], .22, .22, 6, true, C.pitch); k.on('body'); for (const s of S) cable(k, [[s * .34, -1.3, 2.7], [s * .8, -1.0, 2.1], [s * .95, -.6, 1.6]], .07);
  for (const s of S) bright(k, p, [s * 1.18 - .19, -.72, 3.806], [s * 1.18 + .19, -.72, 3.806], [s * 1.18 + .19, -.5, 3.806], [s * 1.18 - .19, -.5, 3.806]);                 // head lamps: a square one in each shoulder
  lights(k, p, -1.02, 2.7, 5.8, -1);
  return finish(k, p, { muzzle: [0, -.26, 2.5], podL, podR });
}

/* ---------- 俄系 · 卡-52 · 五〇改「钟」：并排座舱的圆胖机身，肩上贴两排大方砖；一根粗桅杆托着上下两层宽桨叶，没有尾桨；翼尖两只三米多的长筒；短尾巴两头各一片大端板 ---------- */
function ru(p, { team }) {
  const k = start(), band = p.ident, W = p.wing, H = [p.deep, p.hullDark, p.hull, p.hull, p.deep];
  const body = [[-5.6, [.18, .12], [.32, .28], [.31, .42], [.2, .56]], [-3.4, [.3, -.22], [.56, .06], [.55, .36], [.38, .74]], [-1.3, [.56, -.82], [1.0, -.25], [1.0, .32], [.72, .96]], [.9, [.72, -1.04], [1.16, -.45], [1.16, .2], [.76, .98]], [2.7, [.72, -1.02], [1.14, -.5], [1.14, .05], [.7, .7]], [3.9, [.58, -.88], [.94, -.52], [.94, -.14], [.56, .2]], [4.5, [.34, -.68], [.56, -.48], [.56, -.24], [.34, -.06]]];
  shell(k, body, H, { front: p.hullDark });
  shell(k, [[1.5, [.84, .5], [.62, 1.12]], [2.9, [.9, .2], [.62, 1.06]], [3.95, [.6, .1], [.42, .3]]], [[p.glass, p.hull, p.deep], [p.glass, p.glass, p.deep]], { cls: 'glass' }); quad(k, 'paint', p.edge, [-.07, 1.08, 2.9], [.07, 1.08, 2.9], [.07, .31, 3.98], [-.07, .31, 3.98], [0, .6, 1]);        // one wide canopy, two seats side by side
  for (const s of S) {
    for (let i = 0; i < 3; i++) k.plan('paint', [p.edge], [[s * .8, 1.25 - i * .62 - .27], [s * 1.2, 1.25 - i * .62 - .27], [s * 1.2, 1.25 - i * .62 + .27], [s * .8, 1.25 - i * .62 + .27]], [[.52, 0], [.96, .05]], { cap: p.brick });                       // big bricks on the shoulders
    k.push(s * 1.05, .52, -2.1, 0, PI / 2).lathe('paint', [C.pitch, p.hullDark, p.hull, p.hullDark], [[.24, .1], [.33, 0], [.36, .6], [.36, 1.6], [.2, 1.95]], 7, { flat: true }).pop(); k.tube('dark', p.steel, [s * 1.15, .62, -1.95], [s * 1.62, .92, -2.5], .24, .3, 6, true, C.pitch);     // round engine, a fat pipe out of its side
    { const q = [[s * 1.0, -.16, 1.2], [s * W, -.16, .95], [s * W, -.16, -.4], [s * 1.0, -.16, -.6]]; fin(k, p, q, [0, .34, 0], { inset: .11 }); wingSlash(k, p, q, s * 1.95 + .3); }
    barrel(k, p, s * (W + .34), -.24, -1.8, 4.1, .46, 0, 7, 2.1); amber(k, p, s * (W + .34), .19, -.9); strip(k, s * (W + .34), .195, -.6, 1.2);
  }
  const podL = barrel(k, p, -2.0, -.92, -1.0, 2.7, .46, 7), podR = barrel(k, p, 2.0, -.92, -1.0, 2.7, .46, 7); for (const s of S) k.cbox('dark', p.metal, s * 2.0, -.44, .1, .2, .12, 1.0, 0);
  deck(k, p, mirror([[.8, -.2], [1.36, -.6], [1.3, -2.0], [.5, -3.3]]), .72, 1.14, .06); number(k, p.no, 1.152, -1.6, p.numH, p);
  stripe(k, band, body, -3.32, -4.0); stripe(k, team, body, -4.07, -4.18);
  fin(k, p, [[.09, .5, -4.1], [.09, 1.45, -5.0], [.09, 1.45, -5.6], [.09, .4, -5.6]], [.18, 0, 0], { inset: .09 }); shrine(k, p, 0, 1.42, -5.3);
  for (const s of S) { k.bone(s < 0 ? 'ductL' : 'ductR', 'body', s * .5, .4, -4.9); fin(k, p, [[s * .2, .44, -4.4], [s * 2.0, .44, -4.6], [s * 2.0, .44, -5.5], [s * .2, .44, -5.55]], [0, .14, 0], { inset: .08 }); quad(k, 'paint', team, [s * .45, .455, -5.36], [s * 1.8, .455, -5.32], [s * 1.8, .455, -5.43], [s * .45, .455, -5.48], [0, 1, 0]);
    fin(k, p, [[s * 1.85, -.3, -4.3], [s * 2.4, 1.35, -4.9], [s * 2.4, 1.35, -5.9], [s * 1.85, -.3, -5.7]], [s * .16, -.05, 0], { inset: .1 }); k.on('body'); }     // the big end plates lean outwards, so they show from above
  // the thick mast and the two tiers; the lower one is rotorR and turns the other way
  k.lathe('paint', [p.ident, p.metal], [[.72, 1.0], [.5, 1.3]], 8, { flat: true }).lathe('dark', [p.metal], [[.32, 1.36], [.26, 2.86]], 6, { flat: true }); warnRing(k, p, .5, 1.3, .32, 1.36, 8); rotor(k, 'rotorR', 1.6, p.rotor, 3, p, band, { chord: .5, phase: PI / 3, droop: .1, sweep: .1 }); rotor(k, 'rotorL', 2.95, p.rotor, 3, p, band, { chord: .5, droop: .14, sweep: .1 }); blur(k, p.blur, 2.97, p.rotor, p.rotor * .6);
  // the long gun on the right flank, in its own armoured box
  k.bone('gun', 'body', -1.2, -.55, 1.5); k.cbox('dark', p.hullDark, -1.38, -.92, 1.5, .56, .66, 1.8, 0); k.tube('metal', p.metal, [-1.42, -.58, 2.3], [-1.42, -.58, 3.7], .2, .18, 6); k.tube('metal', p.steel, [-1.42, -.58, 3.7], [-1.42, -.58, 5.0], .12, .11, 5, true, C.pitch); k.on('body'); cable(k, [[-1.3, -.36, .9], [-1.24, .1, .2], [-1.1, .3, -.5]], .08);
  k.push(0, -.42, 4.44, 0, PI / 2).lathe('dark', [C.arsHood, p.edge], [[.3, 0], [.3, .16], [.23, .18]], 8, { flat: true }).lathe('glow', p.beam, [[.23, .16], [0, .19]], 8).pop(); k.halo(p.beam, .35, 0, -.42, 4.7, .7, .002);                 // head lamp: one big round one in the nose
  lights(k, p, -1.0, 2.6, 5.2, -.6);
  return finish(k, p, { muzzle: [-.22, -.03, 3.55], podL, podR });
}
export const OWL = { cn, us, ru };
