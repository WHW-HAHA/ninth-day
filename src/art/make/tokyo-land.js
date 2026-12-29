// 东京 · 高架下：地标。砖拱高架（沿任意曲线排）、停着的电车、静默塔、全向路口的斑马线、神社和参道、商店街拱门和灯笼串、站台。
// 约定和 tokyo.js 一样：往 Builder 里写，原点在街面，摆放的人先 b.push。o.signs 招牌清单，o.out 收集灯光 / 电缆挂点。
// 每个地标在玩法上的作用写在各自的说明里（CITIES.md §0.1 第 3 条）。
import { C } from '../tokens.js';
import { DIM, mass } from './tokyo.js';
import { MODE, H } from './tokyo-signs.js';
import { tris, quad, box, flat, beam, prism, ribbon, at, sc } from './tokyo-kit.js';

const PI = Math.PI, HW = 6;                                             // HW：高架半宽
const light = (b, o, x, y, z, c, k, r, extra) => o.out?.lights?.push({ p: at(b, x, y, z), c, k, r, ...extra });
const hook = (b, o, x, y, z) => o.out?.hooks?.push({ p: at(b, x, y, z) });

/**
 * 把一条折线（[[x, z], ...]）抹圆成曲线。返回 { len 全长, pose(s) 走到 s 米处的 { x, z, ry 朝向角, tx, tz }, near(x, z) 离这一点最近处的 s }。
 * 高架、列车、沿弯路摆的东西都用它；ry 可以直接给 b.push（本地 +x 顺着曲线）。
 */
export function curve(line, step = 2) {
  const pts = [], cr = (a, c, d, e, t) => 0.5 * (2 * c + (-a + d) * t + (2 * a - 5 * c + 4 * d - e) * t * t + (-a + 3 * c - 3 * d + e) * t * t * t);
  for (let i = 0; i < line.length - 1; i++) { const p0 = line[Math.max(0, i - 1)], p1 = line[i], p2 = line[i + 1], p3 = line[Math.min(line.length - 1, i + 2)], n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step)); for (let k = 0; k < n; k++) pts.push([cr(p0[0], p1[0], p2[0], p3[0], k / n), cr(p0[1], p1[1], p2[1], p3[1], k / n)]); }
  pts.push([line.at(-1)[0], line.at(-1)[1]]); const s = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = s.at(-1), pose = d => { d = Math.min(len, Math.max(0, d)); let lo = 0, hi = s.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (s[m] <= d) lo = m; else hi = m; } const t = (d - s[lo]) / ((s[hi] - s[lo]) || 1), a = pts[Math.max(0, lo - 1)], c = pts[Math.min(pts.length - 1, hi + 1)]; let tx = c[0] - a[0], tz = c[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; return { x: pts[lo][0] + (pts[hi][0] - pts[lo][0]) * t, z: pts[lo][1] + (pts[hi][1] - pts[lo][1]) * t, ry: Math.atan2(-tz, tx), tx, tz }; };
  return { len, pose, pts, near(x, z) { let best = 0, bd = 1e9; for (let i = 0; i < pts.length; i++) { const q = Math.hypot(pts[i][0] - x, pts[i][1] - z); if (q < bd) { bd = q; best = i; } } return s[best]; } };
}
const side = (q, off) => [q.x + Math.sin(q.ry) * off, q.z + Math.cos(q.ry) * off];

/* ---------------- 砖拱高架 ---------------- */
/** 一孔砖拱（本地：x 顺着线路，z 横着）。两面都有拱；拱洞里三成多是还开着的居酒屋（暖光、暖帘、红灯笼），其余砌死或落了卷帘。 */
function bay(b, P, R, bw, o, idx) {
  const Hd = DIM.viaH, Ht = Hd + 0.9, pw = 0.75, a = bw / 2 - pw, ys = 2.4, n = 6, arc = [], S = o.signs; for (let k = 0; k <= n; k++) { const t = k / n * PI; arc.push([Math.cos(t) * a, ys + Math.sin(t) * a * 0.9]); } const yt = ys + a * 0.9;
  for (const s of [1, -1]) {
    const z = s * HW, v = [], F = (x0, y0, x1, y1, x2, y2) => (s > 0 ? v.push(x0, y0, z, x1, y1, z, x2, y2, z) : v.push(x0, y0, z, x2, y2, z, x1, y1, z)), h = bw / 2;
    F(a, 0, h, 0, h, ys); F(a, 0, h, ys, a, ys); F(-h, 0, -a, 0, -a, ys); F(-h, 0, -a, ys, -h, ys); F(a, ys, h, ys, h, Ht); for (let k = 0; k < 3; k++) F(arc[k][0], arc[k][1], h, Ht, arc[k + 1][0], arc[k + 1][1]); F(arc[3][0], arc[3][1], h, Ht, -h, Ht); for (let k = 3; k < 6; k++) F(arc[k][0], arc[k][1], -h, Ht, arc[k + 1][0], arc[k + 1][1]); F(-a, ys, -h, Ht, -h, ys); tris(b, 'wall', P.brick[0], v);
    const open = R() < (o.rate ?? DIM.openRate), dep = open ? 2.2 : 0.7, zi = s * (HW - dep), w = [], Q = (...q) => { if (s < 0) q = [q[0], q[3], q[2], q[1]]; w.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]); };
    for (let k = 0; k < n; k++) Q([arc[k][0], arc[k][1], z], [arc[k + 1][0], arc[k + 1][1], z], [arc[k + 1][0], arc[k + 1][1], zi], [arc[k][0], arc[k][1], zi]); Q([a, 0, zi], [a, 0, z], [a, ys, z], [a, ys, zi]); Q([-a, 0, z], [-a, 0, zi], [-a, ys, zi], [-a, ys, z]); tris(b, 'wall', P.brick[1], w);
    const back = (cls, col, x0, x1, y0, y1, zz) => (s > 0 ? quad(b, cls, col, [x0, y0, zz], [x1, y0, zz], [x1, y1, zz], [x0, y1, zz]) : quad(b, cls, col, [x1, y0, zz], [x0, y0, zz], [x0, y1, zz], [x1, y1, zz]));
    if (open) { back('wall', P.wood, -a, a, 0, yt, zi); back('glow', P.warm, -a * 0.72, a * 0.72, 0.3, 2.1, zi + s * 0.04); if (S) S.add(b, 'h', R.pick(H.noren), MODE.pale, R.pick(P.noren), a * 1.5, 0.8, 0, 2.55, s * (HW - 0.3), s > 0 ? 0 : PI); prism(b, 'glow', P.lantern, a + 0.25, 1.9, s * (HW + 0.36), 0.27, 0.72, 5); light(b, o, 0, 2.2, s * (HW + 2.6), C.tkLantern, 34, 11); }
    else if (R() < 0.5) back('wall', P.brick[1], -a, a, 0, yt, zi); else back('metal', P.shutter, -a, a, 0, yt, zi);
    box(b, 'wall', P.stone, 0, Hd - 0.3, s * (HW + 0.03), bw, 0.3, 0.06, s > 0 ? 's' : 'n'); flat(b, 'wall', P.stone, 0, Ht, s * (HW - 0.2), bw, 0.4); box(b, 'wall', P.brick[1], 0, Hd, s * (HW - 0.4), bw, 0.9, 0, s > 0 ? 'n' : 's');
  }
  flat(b, 'wall', P.ballast, 0, Hd, 0, bw, HW * 2 - 0.8);
  /* 每四孔一盏我们的灯，挂在墩子上往下洗墙：夜里这道砖墙要看得见 */
  if (idx % 4 === 2) for (const s of [1, -1]) { box(b, 'metal', P.dark, bw / 2, Hd - 1.2, s * (HW + 0.45), 0.3, 0.14, 0.9, 'tsnew'); box(b, 'glow', P.lamp, bw / 2, Hd - 1.36, s * (HW + 0.6), 0.26, 0.16, 0.5, 'bsnew'); o.out?.lamps?.push({ p: at(b, bw / 2, Hd - 1.4, s * (HW + 1.5)), foot: at(b, bw / 2, 0, s * (HW + 1.5)).filter((_, i) => i !== 1) }); }
  if (idx % 4 === 0) { const y1 = Hd + 6.2; for (const s of [-1, 1]) beam(b, 'metal', P.dark, [0, Ht, s * (HW - 0.2)], [0, y1, s * (HW - 0.2)], 0.14, 4); beam(b, 'metal', P.dark, [0, y1 - 0.2, -HW + 0.2], [0, y1 - 0.2, HW - 0.2], 0.13, 4); hook(b, o, 0, y1, HW - 0.2); hook(b, o, 0, y1, -HW + 0.2); }
}
/** 跨路的钢板梁桥：只有两侧的主梁、横梁和枕木，俯视看得见下面的路。本地 x 顺着线路，长 L。 */
function girder(b, P, L) {
  const Hd = DIM.viaH;
  for (const s of [-1, 1]) { box(b, 'metal', P.steel, 0, Hd - 1.6, s * (HW - 0.3), L, 2.4, 0.45); for (let x = -L / 2 + 1; x < L / 2; x += 2.4) box(b, 'metal', P.dark, x, Hd - 1.5, s * (HW - 0.06), 0.16, 2.2, 0.06, s > 0 ? 's' : 'n'); box(b, 'metal', P.steel, 0, Hd - 0.3, s * 2.9, L, 0.26, 0.5, 'tsn'); }
  for (let x = -L / 2 + 0.7; x < L / 2; x += 1.3) for (const s of [-1, 1]) box(b, 'wall', P.wood, x, Hd - 0.05, s * 2.9, 0.26, 0.22, 2.6, 'tew');
  for (let i = 0, n = Math.max(2, Math.round(L / 4.5)); i <= n; i++) box(b, 'metal', P.steel, -L / 2 + 0.3 + i * (L - 0.6) / n, Hd - 0.85, 0, 0.36, 0.55, HW * 2 - 0.9, 'tew');
}
/**
 * 砖拱高架，沿曲线 cv（curve() 的结果）排。**玩法：它是一道墙，地面上的东西只能从桥洞过；桥洞是咽喉。**
 * o: { gaps: [{ x, z, half } 或 { s, half }] 路穿过的地方和路的半宽; s0, s1 只建其中一段; rate 开着的居酒屋比例; signs; out }
 * 不在 push 里调用（它自己沿曲线摆）。高架半宽 6 米，桥面高 DIM.viaH。
 */
export function viaduct(b, P, R, cv, o = {}) {
  const Hd = DIM.viaH, s0 = o.s0 ?? 0, s1 = o.s1 ?? cv.len, gaps = (o.gaps ?? []).map(g => ({ s: g.s ?? cv.near(g.x, g.z), half: g.half + 1.3 })).filter(g => g.s > s0 && g.s < s1).sort((a, c) => a.s - c.s), runs = []; let a = s0, nb = 0;
  for (const g of gaps) { if (g.s - g.half > a + 3) runs.push([a, g.s - g.half]); a = g.s + g.half; } if (a < s1 - 3) runs.push([a, s1]);
  for (const [r0, r1] of runs) { const n = Math.max(1, Math.round((r1 - r0) / 6)), bw = (r1 - r0) / n;
    for (let i = 0; i < n; i++) { const q = cv.pose(r0 + (i + 0.5) * bw); b.push(q.x, 0, q.z, q.ry); bay(b, P, R, bw + 0.3, o, nb++); for (const e of [i === 0 && r0 > s0 ? -1 : 0, i === n - 1 && r1 < s1 ? 1 : 0]) if (e) box(b, 'wall', P.stone, e * (bw / 2 - 0.4), 0, 0, 1.5, Hd + 1.0, HW * 2 + 0.5); b.pop(); } }
  for (const g of gaps) { const A = cv.pose(g.s - g.half), B = cv.pose(g.s + g.half), L = Math.hypot(B.x - A.x, B.z - A.z); b.push((A.x + B.x) / 2, 0, (A.z + B.z) / 2, Math.atan2(-(B.z - A.z), B.x - A.x)); girder(b, P, L + 0.5); b.pop(); }
  for (let s = s0; s < s1 - 0.01; s += 6) { const q0 = cv.pose(s), q1 = cv.pose(Math.min(s1, s + 6)); for (const off of [-3.45, -2.35, 2.35, 3.45]) { const [x0, z0] = side(q0, off), [x1, z1] = side(q1, off); ribbon(b, 'metal', P.rail, [x0, Hd + 0.2, z0], [x1, Hd + 0.2, z1], 0.16); } }
  for (let s = s0; s < s1 - 0.01; s += 24) { const q0 = cv.pose(s), q1 = cv.pose(Math.min(s1, s + 24)); for (const off of [-2.9, 2.9]) { const [x0, z0] = side(q0, off), [x1, z1] = side(q1, off); ribbon(b, 'metal', P.wire, [x0, Hd + 5.3, z0], [x1, Hd + 5.3, z1], 0.1); } }
}

/* ---------------- 电车 ---------------- */
function car(b, P, first, last, panto) {
  const L = 19.6, W = 2.85; box(b, 'metal', P.train, 0, 0.95, 0, L, 2.75, W, 'snew'); flat(b, 'metal', P.trainTop, 0, 3.7, 0, L, W); box(b, 'metal', P.dark, 0, 0.1, 0, L - 2, 0.85, W - 0.5, 'sn'); box(b, 'metal', P.glass, 0, 2.3, 0, L - 1.6, 0.85, W + 0.06, 'sn'); box(b, 'metal', P.band, 0, 1.5, 0, L - 0.1, 0.5, W + 0.08, 'sn'); box(b, 'metal', P.line, 0, 2.06, 0, L - 0.1, 0.09, W + 0.08, 'sn');
  for (const s of [-1, 1]) box(b, 'metal', P.dark, s * 4.6, 3.7, 0, 3.4, 0.42, 1.9);
  if (first) { box(b, 'metal', P.glass, -L / 2, 2.1, 0, 0.06, 1.15, W - 0.5, 'w'); box(b, 'metal', P.band, -L / 2, 1.5, 0, 0.08, 0.5, W, 'w'); } if (last) { box(b, 'metal', P.glass, L / 2, 2.1, 0, 0.06, 1.15, W - 0.5, 'e'); box(b, 'metal', P.band, L / 2, 1.5, 0, 0.08, 0.5, W, 'e'); }
  if (panto) for (const s of [-1, 1]) { beam(b, 'metal', P.dark, [s * 1.3, 4.1, 0], [0, 4.9, 0], 0.07, 3); }
}
/**
 * 停在高架上的一列电车（没电）：银色车身、一条暮蓝色带加一道细线（自拟的线路色）。沿曲线 cv 从 s0 处排 n 节，能停在弯道上。
 * o: { y 轨面高度（默认高架上）, track 走哪一股道：-1 | 1 }。**玩法：纯景，是高架这道墙的一部分；白昼里是全图最亮的一条线，帮人找北。**
 */
export function train(b, P, R, cv, s0, n = 6, o = {}) {
  for (let i = 0; i < n; i++) { const q = cv.pose(s0 + (i + 0.5) * 20.2), [x, z] = side(q, (o.track ?? 1) * 2.9); b.push(x, o.y ?? DIM.viaH + 0.25, z, q.ry); car(b, P, i === 0, i === n - 1, i % 3 === 1); b.pop(); }
}
/** 站台：岛式，夹在两股道中间，顶棚下面一线暖光。本地 x 顺着线路，y = 0 是桥面。 */
export function platform(b, P, R, len, o = {}) {
  box(b, 'wall', P.platform, 0, 0, 0, len, 1.15, 2.7); box(b, 'metal', P.canopy, 0, 4.3, 0, len - 4, 0.25, 3.3); for (let x = -len / 2 + 5; x < len / 2 - 4; x += 8) beam(b, 'metal', P.dark, [x, 1.15, 0], [x, 4.3, 0], 0.13, 4);
  for (const s of [-1, 1]) box(b, 'glow', P.warm, 0, 4.12, s * 1.6, len - 5, 0.14, 0.08, s > 0 ? 's' : 'n'); for (let x = -len / 2 + 8; x < len / 2; x += 16) light(b, o, x, 4, 0, C.tkWarm, 40, 12);
}

/* ---------------- 静默塔 ---------------- */
/**
 * 东京静默塔：红白相间的钢格构广播塔。塔脚外张，站在路口的街角上，路从脚中间穿过；腰上一层平台，顶上是长明灯。比例是自己的：瘦，平台低。
 * o: { legs: 每只脚的方位角（弧度，0 = +x，往 +z 转；默认四只在对角线上；五六岔路口就给五六个，插在路与路之间）, footR 塔脚离中心, out }
 * 用 tower 材质（跟塔的电路走，自己带洗墙的暖光）。**玩法：全图的中心和最高点，脚下的路口是坦克阵地；塔脚是四根柱子，挡子弹不挡路。**
 * o.out.beacon 返回长明灯的位置。约 1,000 个三角形。
 */
export function silentTower(b, P, o = {}) {
  const Ht = DIM.towerH, yd = DIM.towerDeck, F = o.footR ?? DIM.towerFoot, legs = [...(o.legs ?? [PI / 4, 3 * PI / 4, 5 * PI / 4, 7 * PI / 4])].sort((a, c) => c - a), n = legs.length, R1 = o.waist ?? 7.4, LK = o.leg ?? 1, red = P.towerRed, wh = P.towerWhite, P3 = (a, r, y) => [Math.cos(a) * r, y, Math.sin(a) * r];
  const knee = legs.map(a => P3(a, F * 0.64, yd * 0.54)), ring = legs.map(a => P3(a, R1, yd));
  legs.forEach((a, i) => { const f = P3(a, F, 0); prism(b, 'wall', P.stone, f[0], 0, f[2], 1.8 * LK, 1.0 * LK, 4, 1.4 * LK, true, -a + PI / 4); beam(b, 'tower', red, [f[0], 0.9, f[2]], knee[i], 0.62 * LK, 4, 0.5 * LK); beam(b, 'tower', wh, knee[i], ring[i], 0.5 * LK, 4, 0.42 * LK);
    const j = (i + 1) % n, m = [(ring[i][0] + ring[j][0]) / 2, yd - 0.2, (ring[i][2] + ring[j][2]) / 2]; beam(b, 'tower', wh, knee[i], m, 0.24, 3); beam(b, 'tower', wh, knee[j], m, 0.24, 3); light(b, o, f[0] * 0.5, 7, f[2] * 0.5, C.tkWarm, 170, 34, { tower: true }); });
  const deck = legs.map(a => [Math.cos(a) * (R1 + 1), Math.sin(a) * (R1 + 1)]); mass(b, 'wall', o.deck ?? P.towerDeck, deck, yd, yd + 3.2, o.deck ?? P.towerDeck); mass(b, 'glow', P.win, deck.map(q => [q[0] * 1.012, q[1] * 1.012]), yd + 1.4, yd + 1.9); /* 平台：铁锈红，不自己发光，只被塔脚的灯照亮 */

  /* 外倾的干扰板：平台上一圈，一边一片，四角留缝（和第八街区、上海的静默塔是一家） */
  { const st = P.towerSteel, m = deck.length, y0 = yd + 3.2, hgt = 6.4; for (let i = 0; i < m; i++) { const a = deck[i], c = deck[(i + 1) % m], mx = (a[0] + c[0]) / 2, mz = (a[1] + c[1]) / 2, l = Math.hypot(mx, mz) || 1, ox = mx / l, oz = mz / l, k = 0.36, A = [mx + (a[0] - mx) * (1 - k * 0.3), mz + (a[1] - mz) * (1 - k * 0.3)], Cc = [mx + (c[0] - mx) * (1 - k * 0.3), mz + (c[1] - mz) * (1 - k * 0.3)], out2 = 3.0;
      const p0 = [A[0], y0, A[1]], p1 = [Cc[0], y0, Cc[1]], p2 = [Cc[0] + ox * out2, y0 + hgt, Cc[1] + oz * out2], p3 = [A[0] + ox * out2, y0 + hgt, A[1] + oz * out2]; quad(b, 'tower', st, p0, p1, p2, p3); quad(b, 'tower', sc(st, 0.55), p1, p0, p3, p2);
      for (const t of [0.3, 0.62]) { const q = (u, w) => [u[0] + (w[0] - u[0]) * t + ox * 0.08, u[1] + (w[1] - u[1]) * t, u[2] + (w[2] - u[2]) * t + oz * 0.08], q2 = (u, w) => [u[0] + (w[0] - u[0]) * (t + 0.07) + ox * 0.08, u[1] + (w[1] - u[1]) * (t + 0.07), u[2] + (w[2] - u[2]) * (t + 0.07) + oz * 0.08]; quad(b, 'tower', sc(st, 0.4), q(p0, p3), q(p1, p2), q2(p1, p2), q2(p0, p3)); } } }
  const yb = yd + 3.2, yt = Ht - 9, L = 6, SK = o.shaft ?? 1, BK = o.bar ?? 1, hw = t => (1.15 + 3.5 * Math.pow(1 - t, 1.6)) * SK;
  for (let i = 0; i < L; i++) { const y0 = yb + (yt - yb) * i / L, y1 = yb + (yt - yb) * (i + 1) / L, a0 = hw(i / L), a1 = hw((i + 1) / L), c = i % 2 ? wh : red, K = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
    K.forEach(([sx, sz], k) => { const [nx, nz] = K[(k + 1) % 4]; beam(b, 'tower', c, [sx * a0, y0, sz * a0], [sx * a1, y1, sz * a1], (0.3 - i * 0.025) * BK, 4); beam(b, 'tower', c, [sx * a1, y1, sz * a1], [nx * a1, y1, nz * a1], 0.16 * BK, 3); beam(b, 'tower', c, [sx * a0, y0, sz * a0], [nx * a1, y1, nz * a1], 0.13 * BK, 3); beam(b, 'tower', c, [nx * a0, y0, nz * a0], [sx * a1, y1, sz * a1], 0.13 * BK, 3); });
    if (i === 3) box(b, 'tower', wh, 0, y1 - 0.4, 0, a1 * 2 + 1.8, 0.8, a1 * 2 + 1.8); }
  beam(b, 'tower', wh, [0, yt, 0], [0, Ht - 4, 0], 0.75, 4, 0.5); for (const [dy, l] of [[1.4, 8.4], [3.4, 6.2], [5.2, 4.2], [6.8, 2.6]]) { box(b, 'tower', P.towerSteel, 0, yt + dy, 0, l, 0.34, 0.34); box(b, 'tower', P.towerSteel, 0, yt + dy + 0.8, 0, 0.34, 0.34, l * 0.6); } /* 桅杆上的四层横担 */ beam(b, 'tower', red, [0, Ht - 4, 0], [0, Ht, 0], 0.5, 4, 0.22); b.add('glow', 'ball1', P.beacon, 0, Ht + 0.7, 0, 2.4, 2.4, 2.4); if (o.out) o.out.beacon = at(b, 0, Ht + 0.7, 0);
}

/* ---------------- 路口的画线 ---------------- */
/** 一条斑马线：中心 (x, z)，a 是被横穿的那条路的方向（弧度），half 路的半宽，len 斑马线的宽度。任意角度。 */
export function zebra(b, P, x, z, a, half, len = 4, y = 0.03, cls = 'ground') {
  const dx = Math.cos(a), dz = Math.sin(a), px = -dz, pz = dx, v = [], hx = dx * len / 2, hz = dz * len / 2, wx = px * 0.27, wz = pz * 0.27;
  for (let t = -half + 0.7; t <= half - 0.7; t += 1.15) { const cx = x + px * t, cz = z + pz * t, A = [cx - hx - wx, y, cz - hz - wz], B = [cx + hx - wx, y, cz + hz - wz], Cc = [cx + hx + wx, y, cz + hz + wz], D = [cx - hx + wx, y, cz - hz + wz]; v.push(...A, ...D, ...Cc, ...A, ...Cc, ...B); }
  tris(b, cls, P.lane, v);
}
/**
 * 全向路口的画线：每条汇入的路一条斑马线，再加穿过路口中心的斜线（对角的街角两两相连）。原点在路口中心。
 * arms: [{ a 这条路离开路口的方向（弧度）, half 半宽 }]；o: { r 斑马线离中心多远 }。**玩法：宽阔的路口是坦克和火箭车的阵地，画线让人一眼找到它。**
 */
export function scramble(b, P, arms, o = {}) {
  const r = o.r ?? 15, as = arms.map(m => m.a).sort((a, c) => a - c), n = as.length; for (const m of arms) zebra(b, P, Math.cos(m.a) * (r + 2), Math.sin(m.a) * (r + 2), m.a, m.half);
  const cor = as.map((a, i) => (a + (i + 1 < n ? as[i + 1] : as[0] + 2 * PI)) / 2), h = Math.floor(n / 2);
  for (let i = 0; i < h; i++) { const c1 = cor[i], c2 = cor[i + h], x1 = Math.cos(c1) * (r - 1), z1 = Math.sin(c1) * (r - 1), x2 = Math.cos(c2) * (r - 1), z2 = Math.sin(c2) * (r - 1); zebra(b, P, (x1 + x2) / 2, (z1 + z2) / 2, Math.atan2(z2 - z1, x2 - x1) + PI / 2, Math.hypot(x2 - x1, z2 - z1) / 2, 3.6, 0.032 + i * 0.004); }
  return cor;                                                                                                           // 街角的方位角：塔脚就站在这些方向上
}

/* ---------------- 神社 ---------------- */
/** 鸟居：朱红的柱和贯，黑的笠木。人从本地 z 方向穿过。o: { s 大小，1 = 高 6.8 米 } */
export function torii(b, P, o = {}) {
  const s = o.s ?? 1, w = 3.3 * s, hgt = 6 * s, c = P.torii; for (const k of [-1, 1]) prism(b, 'wall', c, k * w, 0, 0, 0.38 * s, hgt, 6, 0.33 * s, false);
  box(b, 'wall', c, 0, hgt, 0, w * 2 + 1.6 * s, 0.42 * s, 0.62 * s); box(b, 'wall', P.toriiTop, 0, hgt + 0.42 * s, 0, w * 2 + 2.7 * s, 0.38 * s, 0.85 * s); box(b, 'wall', c, 0, hgt - 1.55 * s, 0, w * 2 + 1.1 * s, 0.42 * s, 0.34 * s); box(b, 'wall', c, 0, hgt - 1.13 * s, 0, 0.55 * s, 1.13 * s, 0.3 * s, 'sn');
}
/** 石灯笼。lit：火袋亮不亮。 */
export function toro(b, P, lit = true) { box(b, 'wall', P.lantStone, 0, 0, 0, 0.85, 0.3, 0.85); prism(b, 'wall', P.lantStone, 0, 0.3, 0, 0.2, 1.0, 4, 0.2, false, PI / 4); box(b, lit ? 'glow' : 'wall', lit ? P.warm : P.lantStone, 0, 1.3, 0, 0.5, 0.42, 0.5, 'snew'); prism(b, 'wall', P.lantStone, 0, 1.72, 0, 0.66, 0.45, 4, 0.06, true, PI / 4); }
/** 大樟树：粗树干上系着注连绳，一大团树冠。s 大小。 */
export function camphor(b, P, R, x, z, s = 1) {
  prism(b, 'wall', P.trunk, x, 0, z, 1.0 * s, 5.2 * s, 6, 0.7 * s, false); prism(b, 'wall', P.rope, x, 1.6 * s, z, 1.02 * s, 0.32 * s, 6, 0.98 * s, false);
  for (const [dx, dy, dz, k] of [[0, 8, 0, 9.5], [3.4, 6.4, 1, 7], [-3.2, 6.6, -1.2, 7.4], [0.6, 6.2, 3.4, 6.4], [-0.8, 6.8, -3.4, 6.6]]) b.add('leaf', 'ball0', P.leaf[k > 7 ? 0 : 1], x + dx * s, dy * s, z + dz * s, k * s, k * 0.72 * s, k * s, R() * 3);
}
/**
 * 参道：一条笔直的石板路，入口一座大鸟居，中途一座小些的，两侧石灯笼。从本地原点（街口）沿 -z 走 len 米到神社院子。
 * **玩法：全图最长的一条直线射界，机枪和坦克炮能从头打到尾；石灯笼只有 1.7 米高，不挡弹道。**
 */
export function sando(b, P, R, len, o = {}) {
  flat(b, 'ground', P.stone, 0, 0.03, -len / 2, 4.6, len); b.push(0, 0, -2); torii(b, P, { s: 1 }); b.pop(); if (len > 40) { b.push(0, 0, -len * 0.62); torii(b, P, { s: 0.8 }); b.pop(); }
  for (let z = -9, i = 0; z > -len + 3; z -= 11, i++) { for (const s of [-1, 1]) { b.push(s * 3.4, 0, z); toro(b, P, true); b.pop(); } light(b, o, 0, 2, z, C.tkStreetLamp, 16, 9); }
  light(b, o, 0, 5, -2, C.tkWarm, 60, 14); hook(b, o, 3.3, 6.8, -2);
}
/**
 * 神社的院子：碎石地、朱红玉垣、入母屋顶的拜殿（铜绿屋面、千木和坚鱼木）、大樟树、一排小鸟居通向稻荷小祠、石灯笼。w × d，正面（参道来的方向）朝 +z。
 * **玩法：对应第八街区的公园：一块开阔地，没有楼，夜里最暗；拜殿和树是仅有的掩体。**
 */
export function shrine(b, P, R, w, d, o = {}) {
  flat(b, 'ground', P.gravel, 0, 0.022, 0, w - 1, d - 1); flat(b, 'ground', P.stone, 0, 0.034, d / 4 - 1, 4.6, d / 2 + 2);
  for (const s of [-1, 1]) { box(b, 'wall', P.torii, s * (w / 2 - 0.4), 0, 0, 0.26, 1.3, d - 1.2, 'tew'); box(b, 'wall', P.torii, s * (w / 4 + 2.2), 0, d / 2 - 0.4, w / 2 - 4.8, 1.3, 0.26, 'tsn'); } box(b, 'wall', P.torii, 0, 0, -d / 2 + 0.4, w - 1.2, 1.3, 0.26, 'tsn');
  const zc = -d / 2 + 7.5; box(b, 'wall', P.stone, 0, 0, zc, 12.5, 0.8, 9.5); box(b, 'wall', P.wood, 0, 0.8, zc, 9, 3.0, 6, 'snew'); box(b, 'glow', P.warm, 0, 1.0, zc + 3.02, 3.6, 2.0, 0.04, 's');
  const E = 7.2, e = 5.6, I = 4.3, i2 = 2.7, y0 = 3.6, y1 = 5.7, y2 = 8.4, c = P.copper;
  quad(b, 'wall', c, [-E, y0, zc + e], [E, y0, zc + e], [I, y1, zc + i2], [-I, y1, zc + i2]); quad(b, 'wall', c, [E, y0, zc - e], [-E, y0, zc - e], [-I, y1, zc - i2], [I, y1, zc - i2]); quad(b, 'wall', c, [E, y0, zc + e], [E, y0, zc - e], [I, y1, zc - i2], [I, y1, zc + i2]); quad(b, 'wall', c, [-E, y0, zc - e], [-E, y0, zc + e], [-I, y1, zc + i2], [-I, y1, zc - i2]);
  quad(b, 'wall', c, [-I, y1, zc + i2], [I, y1, zc + i2], [I, y2, zc], [-I, y2, zc]); quad(b, 'wall', c, [I, y1, zc - i2], [-I, y1, zc - i2], [-I, y2, zc], [I, y2, zc]); tris(b, 'wall', P.plaster, [I, y1, zc + i2, I, y1, zc - i2, I, y2, zc, -I, y1, zc - i2, -I, y1, zc + i2, -I, y2, zc]);
  box(b, 'wall', P.tile[1], 0, y2 - 0.1, zc, I * 2 + 0.6, 0.35, 0.5, 'tsn'); for (const s of [-1, 1]) for (const k of [-1, 1]) beam(b, 'wall', P.wood, [s * I, y2 - 0.5, zc - k * 0.9], [s * I, y2 + 1.5, zc + k * 1.1], 0.13, 4); for (const k of [-1, 0, 1]) box(b, 'wall', P.wood, k * 2.4, y2 + 0.25, zc, 0.42, 0.42, 1.9);
  for (const s of [-1, 1]) { b.push(s * 3.4, 0, zc + 9); toro(b, P, true); b.pop(); box(b, 'wall', P.lantStone, s * 2.9, 0, zc + 6.3, 0.9, 1.3, 1.5); }
  camphor(b, P, R, w / 2 - 9, d / 2 - 12, 1.15); camphor(b, P, R, -w / 2 + 6, -d / 2 + 6, 0.6);
  const hx = -w / 2 + 7; for (let i = 0; i < 5; i++) { b.push(hx, 0, d / 2 - 7 - i * 1.9); torii(b, P, { s: 0.36 }); b.pop(); } box(b, 'wall', P.wood, hx, 0.5, d / 2 - 18.5, 1.6, 1.3, 1.6); box(b, 'wall', P.stone, hx, 0, d / 2 - 18.5, 2.2, 0.5, 2.2); prism(b, 'wall', c, hx, 1.8, d / 2 - 18.5, 1.5, 0.9, 4, 0.05, true, PI / 4);
  light(b, o, 0, 4, zc + 7, C.tkWarm, 70, 16); for (const s of [-1, 1]) hook(b, o, s * (w / 2 - 0.5), 1.3, d / 2 - 0.5);
}

/* ---------------- 商店街 ---------------- */
/**
 * 商店街两端的拱门牌坊：两根柱子、一块写着街名的牌子、上面一道弧。跨在 w 米宽的路上（本地 x 横跨，路沿 z）。不加顶棚。
 * o: { i 用哪块横招牌（默认「ともしび通り」）; signs; out }。**玩法：商店街是只有步兵和吉普进得去的窄路，拱门告诉人「从这里起是窄的」。**
 */
export function shotArch(b, P, R, w, o = {}) {
  const x = w / 2 + 0.35, S = o.signs; for (const s of [-1, 1]) { prism(b, 'metal', P.arch, s * x, 0, 0, 0.32, 6.4, 6, 0.27, false); b.add('glow', 'ball0', P.lanternPale, s * x, 6.85, 0, 0.8, 0.8, 0.8); }
  box(b, 'metal', P.arch, 0, 5.0, 0, w + 0.7, 1.5, 0.3); if (S) { S.add(b, 'h', o.i ?? H.arch, MODE.ink, P.bone, w - 0.4, 1.2, 0, 5.75, 0.17); S.add(b, 'h', o.i ?? H.arch, MODE.ink, P.bone, w - 0.4, 1.2, 0, 5.75, -0.17, PI); }
  for (let i = 0; i < 6; i++) { const q = t => [-x + 2 * x * t, 6.5 + Math.sin(t * PI) * 1.7, 0]; beam(b, 'metal', P.arch, q(i / 6), q((i + 1) / 6), 0.12, 3); }
  light(b, o, 0, 5, 0, C.tkWarm, 40, 12); hook(b, o, x, 6.4, 0); hook(b, o, -x, 6.4, 0);
}
/** 一串灯笼：a、c 两头（本地 [x, y, z]），n 只，红白相间。横着拉在商店街上空的高处，不成片盖住路面。 */
export function lanternString(b, P, a, c, n = 7) {
  const q = t => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t - 2 * t * (1 - t), a[2] + (c[2] - a[2]) * t]; for (let k = 0; k < 3; k++) ribbon(b, 'metal', P.wire, q(k / 3), q((k + 1) / 3), 0.08);
  for (let i = 0; i < n; i++) { const m = q((i + 0.5) / n); prism(b, 'glow', i % 2 ? P.lanternPale : P.lantern, m[0], m[1] - 0.62, m[2], 0.21, 0.5, 4); }
}
export { sc };
