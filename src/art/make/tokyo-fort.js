// 东京 ·「层叠要塞」的堡垒件（STYLE.md 0.1、0.2、1.1，CITIES.md 0.2 / 0.5）：叠层高速（外环和穿城的一段）、关口门楼、塔楼级巨物和中塔、装甲街墙楼、
// 下沉的巨柱坑和站口、商店街的钢罩棚、街口装甲闸、围墙、跨街廊桥、装甲列车、墙外的失守区。
// 都是大而简单的盒子：干净的白灰面板和清楚的分缝，重量靠竖肋、扶垛、厚板、射击缝；夜里靠有序的灯（退台轮廓灯带、成列的红色障碍灯、门楼背光、桥腹灯）。
// 和 tokyo.js 同一个约定：写进合并的 Builder；带 b.push 的在本地坐标里画，沿曲线 / 折线 / 占地的自己摆。没有写死的坐标范围，地图变大只是折线变长。
// 颜色 C 用 fortC(P) 从东京的颜色表得到。
// 返回的 marks 给 style-marks.js 刷大字用：[{ p:[x,y,z], n:[nx,nz] | null（null = 平铺）, hd 平铺时字的朝向, h 字高, tag, kind: undefined 字 | 'hazard' 警示条（w, hh）| 'line' 线（a, c, w）}]。
// 返回的 lamps 是琥珀灯的位置（世界坐标），给烘光和光锥用。
import { box, beam, at, tris, quad, prism, sc } from './tokyo-kit.js';
import { mass } from './tokyo.js';

const zAxis = b => { const e = b.top.elements; return [e[8], e[10]]; }, xAxis = b => { const e = b.top.elements; return [e[0], e[2]]; }, neg = v => [-v[0], -v[1]];
/** 堡垒件的混凝土和钢板写进哪个材质类。默认 'wall'（游戏里带透视切开的那一类）；它现在的着色带第八街区的掉灰露砖，不合东京的干净面板，预览里先用 'soft'，等 look.js 有了干净面板又带透视切开的一类再换。 */
let CLS = 'wall'; export const fortClass = c => { CLS = c; };
const hsh = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

/** 堡垒件的颜色，从 TK(day) 那张表里取。 */
export const fortC = P => ({ wall: P.conc2, body: P.conc, body2: P.conc3, skirt: P.armor, dark: P.dark, deck: P.deck, girder: P.girder, rail: P.conc3, pier: sc(P.girder, 0.86), truck: P.armor, shutter: P.shutter, lane: P.lane, sign: P.signGreen, steel: P.steel, stair: P.stair,
  win: P.win, amber: P.lamp, rim: sc(P.lamp, 0.6), red: P.towerRed, patch: P.patch, pit: P.pit, lost: P.lost, glass: P.glass, white: P.towerWhite, col: P.conc3, roof: P.roofF, hatch: P.caution, seam: P.seam });

/**
 * 叠层高速：两三层高速路叠着沿曲线 cv 走。桥面薄、层间透空、成排的双柱桥墩、护栏、车道线、门架路牌（绿牌改成的编号牌）。
 * closed: true 是外环——最下一层封板成墙，关口处留洞（门楼另外用 gateHouse 摆）；false 是穿城的一段——桥下全空，能过坦克。
 * **玩法：外环是一道墙，尸潮只能从关口进，顶层是炮车阵地；穿城段不挡路，只挡视线（透视切开）。**
 * o: { s0, s1 走哪一段, w 路面宽（默认 15）, levels 各层路面高度（默认 [9.5, 16, 22.5]）, closed, gates [{ x, z, half } | { s, half }], outer 外侧是本地 z 的哪一边（1 | -1）,
 *      truckEvery 隔几段一辆炮车（0 = 不停）, signEvery 隔几段一个门架路牌（默认 6）, noPier(x, z) 这里不能落桥墩（路上）, ramps [{ s, side, dir, len }] 匝道, cls }
 * → { marks, lamps, len, gates [{ s, x, z, ry, half }], beams [{ p, d }] 炮车探照灯的位置和方向, belly [[x, y, z]…] 桥腹下能挂电缆的点, piers [[x, z]…] }
 */
export function expressway(b, C, cv, o = {}) {
  const cls = o.cls ?? CLS, W = o.w ?? 15, lv = o.levels ?? [9.5, 16, 22.5], nl = lv.length, s0 = o.s0 ?? 0, s1 = o.s1 ?? cv.len, out = o.outer ?? -1, closed = !!o.closed, n = Math.max(1, Math.round((s1 - s0) / 15)), L = (s1 - s0) / n, top = lv[nl - 1], marks = [], lamps = [], beams = [], belly = [], piers = [], every = o.truckEvery ?? 0, sg = o.signEvery ?? 6, noPier = o.noPier ?? (() => false), T = 1.1;
  const off = k => (k === nl - 1 ? 0 : (k % 2 ? -1 : 1) * 1.4 * out), gates = (o.gates ?? []).map(g => ({ ...g, s: g.s ?? cv.near(g.x, g.z) })).filter(g => g.s > s0 + 6 && g.s < s1 - 6);
  for (let i = 0; i < n; i++) { const s = s0 + (i + 0.5) * L, q = cv.pose(s), gate = gates.find(g => Math.abs(g.s - s) < g.half + L * 0.5), LL = L + 0.3, px = -L / 2; b.push(q.x, 0, q.z, q.ry); const zn = zAxis(b), xn = xAxis(b);
    lv.forEach((y, k) => { const z = off(k), w = k === nl - 1 ? W : W - 1; box(b, cls, C.girder, 0, y - T, z, LL, T, w, 'bsn'); box(b, cls, C.deck, 0, y - 0.01, z, LL, 0.01, w, 't'); for (const sd of [-1, 1]) box(b, cls, C.rail, 0, y, z + sd * (w / 2 - 0.2), LL, 0.9, 0.4, 'tsn');
      if (k === nl - 1) { for (const sd of [-1, 1]) box(b, cls, C.lane, 0, y + 0.06, sd * (w / 2 - 1.1), LL, 0.01, 0.22, 't'); if (i % 2 === 0) box(b, cls, C.lane, 0, y + 0.06, 0, 5, 0.01, 0.24, 't'); } });
    const pw = at(b, px, 0, 0), skip = !closed && noPier(pw[0], pw[2]), y0 = closed ? lv[0] : 0; belly.push(at(b, px, lv[0] - T - 1.4, off(0) + (W / 2 - 1.2)));
    if (closed && !gate) { box(b, cls, C.wall, 0, 0, off(0), LL, lv[0] - T, W - 3.4, 'sn'); box(b, cls, C.skirt, px, 0, off(0), 1.8, lv[0] - T, W - 1.8, 'snew'); box(b, cls, C.dark, 0, lv[0] - T - 2.8, off(0), LL, 0.7, W - 3.3, 'sn'); }       // 最下层封板 + 扶垛 + 射击缝
    if (!skip) { for (const sd of [-1, 1]) box(b, cls, C.pier, px, y0, sd * (W / 2 - 2.6), 1.7, top - T - y0, 1.7, 'snew'); for (let k = closed ? 1 : 0; k < nl; k++) box(b, cls, C.pier, px, lv[k] - T - 1.2, off(k), 2.1, 1.2, W - 0.8, 'bsnew');
      if (!closed) { piers.push([pw[0], pw[2]]); for (const sd of [-1, 1]) marks.push({ kind: 'hazard', p: at(b, px - 0.87, 1.3, sd * (W / 2 - 2.6)), n: neg(xn), w: 1.6, hh: 1.4 }, { kind: 'hazard', p: at(b, px + 0.87, 1.3, sd * (W / 2 - 2.6)), n: xn, w: 1.6, hh: 1.4 }); if (i % 3 === 1) marks.push({ p: at(b, px, 5, W / 2 - 2.6 + 0.87), n: zn, h: 2.2, tag: 'pier' }); } }      // 双柱墩 + 盖梁；穿城段的墩脚刷警示条和墩号
    else { box(b, 'glow', C.amber, px, lv[0] - T - 0.25, off(0), 1.6, 0.25, 0.5, 'bsn'); lamps.push(at(b, px, lv[0] - T - 0.4, off(0))); }                                                                      // 跨路的地方桥腹下挂一盏琥珀灯
    if (every && i % every === 1 && !gate) { gunTruck(b, C, 0, top, 0, out, cls); beams.push({ p: at(b, -1, top + 3.2, out * 1.5), d: [out * zn[0], -0.1, out * zn[1]] }); }
    if (sg && i % sg === 2) { const pz = (i % (2 * sg) < sg ? 1 : -1) * W * 0.17; for (const sd of [-1, 1]) box(b, cls, C.dark, 0, top, sd * (W / 2 - 0.6), 0.45, 6.2, 0.45, 'snew'); box(b, cls, C.dark, 0, top + 5.7, 0, 0.5, 0.6, W - 0.7, 'bsnew'); box(b, cls, C.sign, 0, top + 3.3, pz, 0.3, 2.7, 6.6, 'tew');
      marks.push({ p: at(b, 0.2, top + 4.65, pz), n: xn, h: 1.7, tag: 'sign' }, { p: at(b, -0.2, top + 4.65, pz), n: neg(xn), h: 1.7, tag: 'sign' }); }
    if (i % 7 === 4 && !gate) { marks.push({ p: at(b, 0, top + 0.09, 0), n: null, hd: Math.atan2(xn[1], xn[0]) + (xn[0] < 0 ? Math.PI : 0), h: 4.6, tag: 'deck' }); if (closed) for (const sd of [-1, 1]) marks.push({ p: at(b, 0, (lv[0] - T) * 0.45, off(0) + sd * ((W - 3.4) / 2 + 0.12)), n: sd > 0 ? zn : neg(zn), h: 4.2, tag: 'ringWall' }); }
    b.pop(); }
  for (const r of o.ramps ?? []) { const m = 7, len = r.len ?? 52, P = []; for (let j = 0; j <= m; j++) { const q = cv.pose(r.s + (r.dir ?? 1) * len * j / m), k = (r.side ?? 1) * (W / 2 + 0.4 + 3.4 * Math.min(1, j / 2)), y = lv[0] * (1 - j / m), sx = Math.sin(q.ry), sz = Math.cos(q.ry); P.push([[q.x + sx * (k - 2.6), y, q.z + sz * (k - 2.6)], [q.x + sx * (k + 2.6), y, q.z + sz * (k + 2.6)]]); }
    for (let j = 0; j < m; j++) { const [a, c] = P[j], [a2, c2] = P[j + 1], dn = (v, t) => [v[0], Math.max(0, v[1] - t), v[2]], D2 = (p0, p1, p2, p3, col) => { quad(b, cls, col, p0, p1, p2, p3); quad(b, cls, col, p3, p2, p1, p0); };
      D2(a, c, c2, a2, C.deck); D2(a, dn(a, T), dn(a2, T), a2, C.girder); D2(c, dn(c, T), dn(c2, T), c2, C.girder); D2(dn(a, 0), dn(a, -0.8), dn(a2, -0.8), dn(a2, 0), C.rail); D2(dn(c, 0), dn(c, -0.8), dn(c2, -0.8), dn(c2, 0), C.rail);
      if (j > 0 && j < m - 2) box(b, cls, C.pier, (a[0] + c[0]) / 2, 0, (a[2] + c[2]) / 2, 1.5, Math.max(0.5, a[1] - T), 1.5, 'snew'); } }
  return { marks, lamps, beams, belly, piers, len: s1 - s0, gates: gates.map(g => ({ ...g, ...cv.pose(g.s) })) };
}

/** 炮车：停在高速顶层（或墙顶）的轮式炮车，炮口朝本地 z 的 out 一边。 */
export function gunTruck(b, C, x, y, z, out = -1, cls = CLS) {
  box(b, cls, C.dark, x, y, z, 7.0, 0.7, 2.4, 'snew'); box(b, cls, C.truck, x, y + 0.7, z, 7.8, 1.2, 2.9); box(b, cls, C.truck, x + 2.9, y + 1.9, z, 2.0, 1.5, 2.7); box(b, cls, C.dark, x - 1.0, y + 1.9, z, 2.8, 1.2, 2.3); beam(b, cls, C.dark, [x - 1.0, y + 2.6, z], [x - 1.0, y + 4.6, z + out * 6.8], 0.3, 4);
}

/**
 * 关口门楼（15–25 米的装甲门）：两个带竖肋的门墩 + 横梁 + 半落的卷帘 + 门墩上的琥珀灯和一列红灯 + 横梁大字下面一道背光。本地：路沿 z 穿过原点，门洞宽 w。
 * o: { h 总高（默认 21）, depth 进深（默认 14）, clear 净空（默认 9）, pier 门墩宽（默认 6）, cls }。**玩法：防线上唯一能过的口，卷帘能落下；尸潮和坦克从门洞里过。** → { marks, lamps }
 */
export function gateHouse(b, C, w, o = {}) {
  const cls = o.cls ?? CLS, h = o.h ?? 21, D = o.depth ?? 14, cl = o.clear ?? 9, pw = o.pier ?? 6, zn = zAxis(b), X = w / 2 + pw / 2, marks = [], lamps = [], ly = cl + 3.2;
  for (const sx of [-1, 1]) { box(b, cls, C.body, sx * X, 0, 0, pw, h, D + 2); box(b, cls, C.skirt, sx * X, h, 0, pw + 0.9, 1.2, D + 2.9); box(b, cls, C.dark, sx * X, h + 1.2, 0, 2.4, 2.6, 2.4); box(b, cls, C.dark, sx * X, h - 4.5, 0, pw + 0.1, 0.8, D + 2.1, 'snew');
    for (const r of [-1, 1]) box(b, cls, C.wall, sx * (X + r * (pw / 2 - 0.9)), 0, 0, 1.0, h - 5, D + 3.2, 'tsn');                                                                                               // 竖肋
    for (const sz of [-1, 1]) { box(b, 'glow', C.amber, sx * X, 6.6, sz * (D / 2 + 1.64), 1.6, 0.55, 0.1, sz > 0 ? 's' : 'n'); lamps.push(at(b, sx * (X - 0.5), 7.2, sz * (D / 2 + 3))); marks.push({ kind: 'hazard', p: at(b, sx * X, 1.5, sz * (D / 2 + 1.66)), n: sz > 0 ? zn : neg(zn), w: pw - 0.6, hh: 1.6 });
      for (let k = 0; k < 3; k++) box(b, 'glow', C.red, sx * X, 10.5 + k * 2.6, sz * (D / 2 + 1.64), 0.5, 0.5, 0.1, sz > 0 ? 's' : 'n'); } }
  box(b, cls, C.skirt, 0, ly, 0, w, h - ly, D, 'tbsn'); box(b, cls, C.body, 0, h - 1.1, 0, w, 1.1, D + 0.6, 'tsn');
  for (const sz of [-1, 1]) { box(b, cls, C.shutter, 0, cl, sz * (D / 2 - 0.9), w, 3.2, 0.7, 'bsn'); box(b, 'glow', C.rim, 0, ly + 0.45, sz * (D / 2 + 0.06), w * 0.72, 0.3, 0.1, sz > 0 ? 's' : 'n');
    marks.push({ p: at(b, 0, (ly + h - 1.1) / 2 + 0.3, sz * (D / 2 + 0.12)), n: sz > 0 ? zn : neg(zn), h: Math.min(5, (h - ly) * 0.58), tag: 'gate' }, { kind: 'hazard', p: at(b, 0, cl + 0.7, sz * (D / 2 - 0.9) + sz * 0.37), n: sz > 0 ? zn : neg(zn), w: w - 0.4, hh: 1.0 }); }
  return { marks, lamps };
}

/* 塔顶的几种冠：广告牌钢架改的炮架、雷达、停机坪、烟囱、天线。返回最高点。 */
function crown(b, C, role, x, y, z, w, d, cls) {
  if (role === 'gun') { const fw = Math.max(w, 8), zf = z + d / 2 - 0.3; for (let i = -1; i <= 1; i++) beam(b, 'metal', C.steel, [x + i * fw / 2, y, zf], [x + i * fw / 2, y + 7.5, zf], 0.28, 3); for (const yy of [3.6, 7.5]) beam(b, 'metal', C.steel, [x - fw / 2, y + yy, zf], [x + fw / 2, y + yy, zf], 0.24, 3);
    for (const sx of [-1, 1]) beam(b, 'metal', C.steel, [x + sx * fw / 2, y, zf], [x, y + 7.5, zf], 0.2, 3); box(b, cls, C.dark, x, y, z, Math.min(w, 5), 1.8, Math.min(d, 5)); for (const sx of [-1, 1]) beam(b, cls, C.dark, [x + sx * 1.1, y + 1.4, z], [x + sx * 1.1, y + 5.2, z + 11.5], 0.42, 4); return [x, y + 7.8, zf]; }
  if (role === 'radar') { box(b, cls, C.dark, x, y, z, 2.6, 4.2, 2.6); box(b, cls, C.rail, x, y + 4.2, z, Math.max(w * 0.9, 8), 5.6, 0.8); beam(b, 'metal', C.steel, [x + w * 0.3, y, z - d * 0.3], [x + w * 0.3, y + 17, z - d * 0.3], 0.34, 3, 0.12); return [x + w * 0.3, y + 17, z - d * 0.3]; }
  if (role === 'pad') { box(b, cls, C.dark, x, y, z, 3.2, 2.4, 3.2); const r = Math.max(9.5, w * 0.62); prism(b, cls, C.deck, x, y + 2.4, z, r, 1.0, 8, r, true, Math.PI / 8); for (let i = 0; i < 4; i++) box(b, 'glow', C.amber, x + Math.cos(i * 1.5708 + 0.785) * (r - 1.2), y + 3.4, z + Math.sin(i * 1.5708 + 0.785) * (r - 1.2), 0.6, 0.25, 0.6); return null; }
  if (role === 'power') { for (let i = -1; i <= 1; i++) prism(b, cls, C.dark, x + i * Math.min(3.4, w * 0.3), y, z, 1.5, 8 + (i === 0 ? 3 : 0), 6, 1.1, false); box(b, cls, C.truck, x, y, z + d * 0.28, Math.min(w, 9), 2.4, 2.2); return [x, y + 11, z]; }
  const s = Math.max(2.2, Math.min(w, d) * 0.36), H = 21, P = (k, f) => [x + [1, -1, -1, 1][k] * s * (1 - f * 0.86), y + H * f, z + [1, 1, -1, -1][k] * s * (1 - f * 0.86)]; for (let k = 0; k < 4; k++) { beam(b, 'metal', C.white, P(k, 0), P(k, 1), 0.26, 3, 0.14); for (const f of [0.3, 0.62]) beam(b, 'metal', C.white, P(k, f), P((k + 1) % 4, f), 0.16, 3); beam(b, 'metal', C.white, P(k, 0), P((k + 1) % 4, 0.3), 0.13, 3); }
  beam(b, 'metal', C.white, [x, y + H, z], [x, y + H + 9, z], 0.14, 3, 0.05); return [x, y + H + 9, z];
}

/**
 * 塔楼级巨物（80–120 米）：每一座造型不同（kind 0–5：三段退台 / 板楼带高出的设备芯 / 颈上托停机坪 / 双子楼带连廊 / 四段收成针 / 朝一面退成台阶），
 * 低处 18 米是没有窗的装甲裙（竖肋、一圈射击缝、正面一道卷帘），身上是白灰面板和清楚的横缝、外挑的设备层、竖向窗槽、防锈红的外挂疏散梯，顶上按职能放一种冠。
 * 夜里：每一级退台的檐口一圈暗琥珀轮廓灯带，每一级的两个对角一盏红色障碍灯（从下到上成一列），最高处一盏。
 * 本地原点在占地中心，正面朝 +z。o: { kind 0–5, role 'gun' 广告牌钢架改的炮架 | 'radar' | 'pad' 停机坪 | 'power' | 'antenna' 天线冠, skirt 裙高, col 筒身颜色, cls }。
 * **玩法：挡视线的巨物，靠透视切开；远处认方向的地标。** → { marks, top:[x,y,z], niche:[x,y,z] 裙上的灯龛（电缆接到这里） }
 */
export function megaTower(b, C, w, d, h, o = {}) {
  const cls = o.cls ?? CLS, kind = (o.kind ?? 0) % 6, role = o.role ?? 'gun', sk = o.skirt ?? 18, zn = zAxis(b), col = o.col ?? C.body, y0 = sk + 2.2, Y = f => y0 + (h - y0) * f, marks = [];
  box(b, cls, C.skirt, 0, 0, 0, w + 5, sk, d + 5); box(b, cls, C.skirt, 0, sk, 0, w + 2.4, 2.2, d + 2.4); box(b, cls, C.dark, 0, sk - 3.2, 0, w + 5.1, 0.8, d + 5.1, 'snew'); box(b, cls, C.shutter, 0, 0, d / 2 + 2.56, Math.min(9, w * 0.5), 6.5, 0.1, 's');
  for (const s of [-1, 1]) for (const f of [-0.36, 0.36]) { box(b, cls, C.wall, f * (w + 5), 0, s * (d / 2 + 2.5), 1.5, sk - 4, 1.6, 'tsnew'); box(b, cls, C.wall, s * (w / 2 + 2.5), 0, f * (d + 5), 1.6, sk - 4, 1.5, 'tsnew'); }                           // 竖肋
  box(b, cls, C.patch, -w * 0.3, 7.5, d / 2 + 2.56, 3.2, 2.4, 0.1, 's'); marks.push({ kind: 'hazard', p: at(b, 0, 7.4, d / 2 + 2.62), n: zn, w: Math.min(9, w * 0.5), hh: 1.2 });
  const TI = [[[0, 0.7, 1, 1, 0, 0], [0.7, 0.88, 0.8, 0.8, 0, 0], [0.88, 1, 0.52, 0.52, 0, 0]], [[0, 0.9, 1, 0.62, 0, 0], [0, 1, 0.3, 0.9, -0.42, 0], [0.9, 0.96, 0.7, 0.5, 0.1, 0]], [[0, 0.78, 1, 1, 0, 0], [0.78, 0.94, 0.72, 0.72, 0, 0], [0.94, 1, 0.3, 0.3, 0, 0]],
    [[0, 1, 0.42, 1, -0.29, 0], [0, 0.86, 0.42, 1, 0.29, 0]], [[0, 0.58, 1, 1, 0, 0], [0.58, 0.78, 0.74, 0.74, 0, 0], [0.78, 0.92, 0.5, 0.5, 0, 0], [0.92, 1, 0.28, 0.28, 0, 0]], [[0, 0.52, 1, 1, 0, 0], [0.52, 0.78, 1, 0.7, 0, -0.15], [0.78, 1, 1, 0.42, 0, -0.29]]][kind];
  let tt = TI[0]; TI.forEach((t, i) => { const tw = w * t[2], td = d * t[3], yt = Y(t[1]), cx = w * t[4], cz = d * t[5]; box(b, cls, i % 2 ? sc(col, 0.93) : col, cx, Y(t[0]), cz, tw, yt - Y(t[0]), td); box(b, 'glow', C.rim, cx, yt - 0.75, cz, tw + 0.9, 0.3, td + 0.9, 'tsnew');
    for (const s of [-1, 1]) for (const s2 of [-1, 1]) box(b, 'glow', C.red, cx + s * (tw / 2 - 0.4), yt, cz + s2 * (td / 2 - 0.4), 0.5, 0.5, 0.5); if (t[1] > tt[1] || (t[1] === tt[1] && t[2] * t[3] < tt[2] * tt[3])) tt = t; });
  const m = TI[0], mw = w * m[2], md = d * m[3], mx = w * m[4], mz = d * m[5], mt = Y(m[1]), sx = kind === 3 || kind === 1 ? -1 : 1;
  for (const s of [-1, 1]) { box(b, cls, C.glass, mx + s * mw * 0.22, y0 + 5, mz, mw * 0.12, mt - y0 - 10, md + 0.3, 'sn'); box(b, cls, C.glass, mx, y0 + 5, mz + s * md * 0.22, mw + 0.3, mt - y0 - 10, md * 0.12, 'ew'); }                       // 竖向窗槽
  for (let y = y0 + 9; y < mt - 4; y += 9.6) box(b, cls, C.seam, mx, y, mz, mw + 0.12, 0.3, md + 0.12, 'snew');                                                                                                      // 面板的横缝
  for (const f of [0.34, 0.67]) box(b, cls, C.dark, mx, y0 + (mt - y0) * f, mz, mw + 1.5, 2.8, md + 1.5, 'tbsnew');                                                                                               // 外挑的设备层
  { const x = mx + sx * (mw / 2 + 0.85); let k = 0; for (let y = y0 + 1; y + 6 < mt - 2; y += 6, k++) beam(b, 'metal', C.stair, [x, y, mz + (k % 2 ? 2.7 : -2.7)], [x, y + 6, mz + (k % 2 ? -2.7 : 2.7)], 0.5, 3); for (const s of [-1, 1]) beam(b, 'metal', C.stair, [x, y0, mz + s * 3.1], [x, y0 + 1 + k * 6, mz + s * 3.1], 0.17, 3); }   // 外挂疏散梯
  [[0.2, -0.2], [0.47, 0.18], [0.8, -0.1]].forEach(([f, ox]) => box(b, 'glow', C.win, mx + ox * mw, y0 + (mt - y0) * f, mz, mw * 0.3, 0.55, md + 0.4, 'sn'));                                                         // 夜里几条亮着的窗
  if (kind === 3) for (const f of [0.3, 0.55, 0.8]) box(b, cls, C.dark, 0, Y(f), 0, w * 0.2, 3, d * 0.4, 'tbsn');
  const tx = w * tt[4], tz = d * tt[5], ty = Y(tt[1]), tip = crown(b, C, role, tx, ty, tz, w * tt[2], d * tt[3], cls); if (tip) box(b, 'glow', C.red, tip[0], tip[1], tip[2], 0.8, 0.8, 0.8);
  const hh = Math.min(mw * 0.42, 12), ym = mt - hh - 4; marks.push({ p: at(b, mx, ym, mz + md / 2 + 0.2), n: zn, h: hh, tag: 'tower' }, { p: at(b, mx, ym, mz - md / 2 - 0.2), n: neg(zn), h: hh, tag: 'tower' });
  if (role === 'pad') marks.push({ p: at(b, tx, ty + 3.48, tz), n: null, hd: 0, h: 9, tag: 'pad' });
  box(b, cls, C.dark, w * 0.3, 10.5, d / 2 + 2.7, 1.6, 2.2, 0.5); box(b, 'glow', C.amber, w * 0.3, 11.2, d / 2 + 2.96, 0.9, 0.9, 0.05, 's');
  return { marks, top: at(b, tx, ty, tz), niche: at(b, w * 0.3, 12.7, d / 2 + 2.7) };
}

/** 中塔（60–80 米），两三座用廊桥连成一组用：装甲裙、筒身、一次退台、窗槽、设备层、疏散梯、檐口轮廓灯带和红灯，屋顶 kind 0 水箱加广告牌钢架 / 1 小天线 / 2 机枪巢。本地原点在占地中心，正面朝 +z。→ { marks } */
export function midTower(b, C, w, d, h, o = {}) {
  const cls = o.cls ?? CLS, kind = (o.kind ?? 0) % 3, sk = o.skirt ?? 13, col = o.col ?? C.body2, zn = zAxis(b), hs = h * 0.82;
  box(b, cls, C.skirt, 0, 0, 0, w + 3, sk, d + 3); box(b, cls, C.dark, 0, sk - 2.6, 0, w + 3.1, 0.7, d + 3.1, 'snew'); box(b, cls, col, 0, sk, 0, w, hs - sk, d); box(b, cls, sc(col, 0.93), 0, hs, -d * 0.12, w * 0.74, h - hs, d * 0.7);
  box(b, 'glow', C.rim, 0, hs - 0.7, 0, w + 0.25, 0.3, d + 0.25, 'snew'); box(b, 'glow', C.rim, 0, h - 0.7, -d * 0.12, w * 0.74 + 0.25, 0.3, d * 0.7 + 0.25, 'snew'); for (const s of [-1, 1]) box(b, 'glow', C.red, s * (w / 2 - 0.4), hs, s * (d / 2 - 0.4), 0.6, 0.6, 0.6);
  for (const s of [-1, 1]) { box(b, cls, C.glass, s * w * 0.22, sk + 4, 0, w * 0.13, hs - sk - 8, d + 0.3, 'sn'); box(b, cls, C.wall, s * (w / 2 + 0.6), 0, d / 2 + 1.5, 1.3, sk - 3.4, 1.3, 'tsnew'); } box(b, cls, C.dark, 0, sk + (hs - sk) * 0.55, 0, w + 1.2, 2.4, d + 1.2, 'tbsnew'); box(b, 'glow', C.win, w * 0.1, sk + (hs - sk) * 0.3, 0, w * 0.34, 0.5, d + 0.4, 'sn');
  for (let y = sk + 8; y < hs - 3; y += 9.6) box(b, cls, C.seam, 0, y, 0, w + 0.12, 0.3, d + 0.12, 'snew');
  { const x = (kind % 2 ? -1 : 1) * (w / 2 + 0.8); let k = 0; for (let y = sk + 1; y + 6 < hs - 1; y += 6, k++) beam(b, 'metal', C.stair, [x, y, k % 2 ? 2.4 : -2.4], [x, y + 6, k % 2 ? -2.4 : 2.4], 0.45, 3); }
  if (kind === 0) { prism(b, cls, C.rail, w * 0.12, h, -d * 0.12, 1.9, 2.6, 6, 1.9); for (const s of [-1, 0, 1]) beam(b, 'metal', C.steel, [s * w * 0.34, hs, d / 2 - 0.4], [s * w * 0.34, hs + 5.5, d / 2 - 0.4], 0.22, 3); for (const yy of [2.6, 5.5]) beam(b, 'metal', C.steel, [-w * 0.34, hs + yy, d / 2 - 0.4], [w * 0.34, hs + yy, d / 2 - 0.4], 0.2, 3); }
  else if (kind === 1) { beam(b, 'metal', C.white, [0, h, -d * 0.12], [0, h + 14, -d * 0.12], 0.3, 3, 0.08); for (const yy of [4, 8]) beam(b, 'metal', C.white, [-1.8, h + yy, -d * 0.12], [1.8, h + yy, -d * 0.12], 0.12, 3); box(b, 'glow', C.red, 0, h + 14, -d * 0.12, 0.6, 0.6, 0.6); }
  else { box(b, cls, C.dark, 0, h, -d * 0.12, 3.4, 1.4, 3.4); beam(b, cls, C.dark, [0, h + 1.1, -d * 0.12], [0, h + 2.6, -d * 0.12 + 5.5], 0.24, 4); }
  const hh = Math.min(w * 0.42, 8); return { marks: [{ p: at(b, 0, hs - hh - 3, d / 2 + 0.2), n: zn, h: hh, tag: 'mid' }] };
}

/**
 * 装甲街墙楼：一块占地（世界坐标的凸多边形 pts）拉起来的楼。低处 skirt 米是没有窗的装甲裙，裙上沿一道射击缝；临街那条边（front = [a, c]，面朝外 n）落一道卷帘、两道竖肋，有的带一块钢板补丁；
 * 上面是白灰面板的楼身，带横向窗带，高的楼顶上退一台。整排同高，连成街墙。
 * o: { skirt 裙高（默认 13）, col 楼身颜色, front [[x,z],[x,z]] 临街的那条边, n [nx,nz] 那条边朝外的方向, setback 顶上退不退台, lit 0 = 没有亮着的窗, patch 带不带补丁, cls }
 * **玩法：挡路挡弹道的实体（占地 = pts）；高出镜头的靠透视切开。** → 卷帘中心 [x, y, z]（给刷编号用）或 null
 */
export function wallBlock(b, C, pts, h, o = {}) {
  const cls = o.cls ?? CLS, sk = Math.min(o.skirt ?? 13, h * 0.6), col = o.col ?? C.body, q = [...pts]; let a2 = 0, cx = 0, cz = 0; q.forEach((v, k) => { const c = q[(k + 1) % q.length]; a2 += v[0] * c[1] - c[0] * v[1]; cx += v[0] / q.length; cz += v[1] / q.length; }); if (a2 > 0) q.reverse();
  const hb = o.setback ? h - 6.4 : h, rim = sc(col, 0.97), top2 = o.setback ? q.map(v => [cx + (v[0] - cx) * 0.78, cz + (v[1] - cz) * 0.78]) : q; mass(b, cls, C.skirt, q, 0, sk, null); mass(b, cls, col, q, sk, hb, rim); if (o.setback) mass(b, cls, sc(col, 0.93), top2, hb, h, rim);
  // 屋顶：一圈女儿墙的亮边 + 下沉的屋面板 + 一件屋顶设备（水箱、空调排、检修口），游戏镜头里看得最多的就是屋顶
  { const inn = top2.map(v => { const l = Math.hypot(cx - v[0], cz - v[1]) || 1, m = Math.min(1.1, l * 0.4); return [v[0] + (cx - v[0]) / l * m, v[1] + (cz - v[1]) / l * m]; }), t = []; for (let i = 1; i < inn.length - 1; i++) t.push(inn[0][0], h + 0.06, inn[0][1], inn[i][0], h + 0.06, inn[i][1], inn[i + 1][0], h + 0.06, inn[i + 1][1]); tris(b, cls, C.roof, t);
    let bl = 0, ex = 1, ez = 0, rmin = 1e9; top2.forEach((v, k) => { const c = top2[(k + 1) % top2.length], l = Math.hypot(c[0] - v[0], c[1] - v[1]); if (l > bl) { bl = l; ex = (c[0] - v[0]) / l; ez = (c[1] - v[1]) / l; } rmin = Math.min(rmin, Math.abs((cx - v[0]) * (c[1] - v[1]) - (cz - v[1]) * (c[0] - v[0])) / (l || 1)); });
    const g = o.gear ?? 0; if (g && rmin > 3.4 && h > 6) { b.push(cx, h + 0.06, cz, Math.atan2(-ez, ex)); const sx = Math.min(bl * 0.22, 5) * (g > 4 ? -1 : 1), k = (g - 1) % 4;
      if (k === 0) { box(b, 'metal', C.dark, sx, 0, 0, 5, 0.45, 2.4); for (const i of [-1, 1]) prism(b, 'metal', C.white, sx + i * 1.2, 0.45, 0, 1.0, 1.9, 6); }
      else if (k === 1) { box(b, 'metal', C.white, sx, 0, 0, Math.min(6, bl * 0.3), 1.2, 1.8); box(b, 'metal', C.dark, sx, 1.2, 0, Math.min(6, bl * 0.3) - 0.6, 0.08, 1.1, 't'); }
      else if (k === 2) { box(b, cls, C.skirt, sx, 0, 0, 3.2, 0.9, 3.2); box(b, cls, C.hatch, sx, 0.9, 0, 2.4, 0.06, 2.4, 't'); }
      else { box(b, cls, col, sx, 0, 0, 3, 2.6, 3); box(b, 'metal', C.dark, sx, 2.6, 0, 0.16, 3.2, 0.16, 'snew'); }
      b.pop(); } }
  if (!o.front || !o.n) return null; const [a, c] = o.front, n = o.n, l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (l < 3) return null; const tx = (c[0] - a[0]) / l, tz = (c[1] - a[1]) / l, mx = (a[0] + c[0]) / 2 + n[0] * 0.12, mz = (a[1] + c[1]) / 2 + n[1] * 0.12, flip = tx * n[1] - tz * n[0] > 0;
  const band = (kcls, kc, y, y1, half, sh = 0) => { const p0 = [mx + tx * (sh - half), y, mz + tz * (sh - half)], p1 = [mx + tx * (sh + half), y, mz + tz * (sh + half)], p2 = [p1[0], y1, p1[2]], p3 = [p0[0], y1, p0[2]]; if (flip) quad(b, kcls, kc, p1, p0, p3, p2); else quad(b, kcls, kc, p0, p1, p2, p3); };
  band(cls, C.shutter, 0, 4.8, Math.min(l / 2 - 1, 3.8)); band(cls, C.dark, sk - 2.3, sk - 1.6, l / 2 - 0.6); for (const s of [-1, 1]) band(cls, C.wall, 0, sk - 2.3, 0.5, s * (l / 2 - 0.7)); if (o.patch) band(cls, C.patch, 6.2, 8.6, 1.5, (o.patch % 2 ? 1 : -1) * l * 0.18);
  for (let y = sk + 3.4, k = 0; y < hb - 2.2; y += 6.4, k++) { const lit = o.lit && k === (o.lit % 3); band(lit ? 'glow' : cls, lit ? C.win : C.glass, y, y + (lit ? 0.9 : 1.5), lit ? l * 0.22 : l / 2 - 1.1, lit ? (o.lit % 2 ? 1 : -1) * l * 0.15 : 0); }
  return [mx + n[0] * 0.05, 2.6, mz + n[1] * 0.05];
}

/**
 * 跨街的廊桥 / 平台 / 管线：a、c 是两端（世界坐标 [x, z]），y 是底面高度。空中一层（15–40 米）靠它：主要街道上方都要有东西跨过去。
 * o: { w 宽（默认 5）, t 厚（默认 3）, pipes 旁边再挂几根管线, col, cls }。**玩法：纯景，不挡路；透视切开时一起切。**
 */
export function skyBridge(b, C, a, c, y, o = {}) {
  const cls = o.cls ?? CLS, w = o.w ?? 5, t = o.t ?? 3, dx = c[0] - a[0], dz = c[1] - a[1], l = Math.hypot(dx, dz); if (l < 1) return;
  b.push((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, Math.atan2(-dz, dx)); box(b, cls, o.col ?? C.wall, 0, y, 0, l, t, w, 'tbsn'); if (t > 2.6) { box(b, cls, C.glass, 0, y + t * 0.42, 0, l - 1.2, t * 0.3, w + 0.2, 'sn'); box(b, 'glow', C.rim, 0, y + 0.1, 0, l - 1.2, 0.25, w + 0.2, 'sn'); }
  for (let i = 0; i < (o.pipes ?? 0); i++) box(b, cls, C.dark, 0, y - 2.2 - i * 1.4, (i % 2 ? -1 : 1) * (w / 2 + 1.4), l, 0.8, 0.8, 'tbsn'); b.pop();
}

/**
 * 下沉的巨柱坑（地下放水路露出来的一段）：一个矩形大坑（世界坐标，轴对齐，r = { x0, x1, z0, z1 }），坑底在街面以下 depth 米，一排排长圆巨柱的柱顶齐着街面，俯视能看进去。
 * 坑口一圈矮墙，一条坡道贴着西壁下去。**玩法：不能走进去的坑（占地 = r），绕着走；坑沿是补给点的广场。地面要在这里留洞（city-ground.js 的 holes）。**
 * o: { depth（默认 15）, gx, gz 柱距（默认 10 × 12）, cls } → { marks, cols, lights [{ p, k, r }] }
 */
export function sunkenHall(b, C, r, o = {}) {
  const cls = o.cls ?? CLS, D = o.depth ?? 15, gx = o.gx ?? 10, gz = o.gz ?? 12, { x0, x1, z0, z1 } = r, lights = []; let cols = 0;
  quad(b, cls, C.pit, [x0, -D, z1], [x1, -D, z1], [x1, -D, z0], [x0, -D, z0]); quad(b, cls, C.wall, [x0, -D, z0], [x1, -D, z0], [x1, 0, z0], [x0, 0, z0]); quad(b, cls, sc(C.wall, 0.8), [x1, -D, z1], [x0, -D, z1], [x0, 0, z1], [x1, 0, z1]);
  quad(b, cls, sc(C.wall, 0.9), [x0, -D, z1], [x0, -D, z0], [x0, 0, z0], [x0, 0, z1]); quad(b, cls, sc(C.wall, 0.9), [x1, -D, z0], [x1, -D, z1], [x1, 0, z1], [x1, 0, z0]);
  const nx = Math.max(2, Math.floor((x1 - x0 - 9) / gx) + 1), nz = Math.max(2, Math.floor((z1 - z0 - 8) / gz) + 1), ox = (x0 + x1 + 5) / 2 - (nx - 1) * gx / 2, oz = (z0 + z1) / 2 - (nz - 1) * gz / 2;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = ox + i * gx, z = oz + j * gz; box(b, cls, C.col, x, -D, z, 2.6, D - 1.5, 6, 'snew'); box(b, cls, C.rail, x, -1.5, z, 3.8, 1.3, 7.4); if (i < nx - 1) box(b, cls, C.girder, x + gx / 2, -2.4, z, gx - 3.8, 1.2, 1.8, 'tsn'); cols++; if ((i + j) % 2 === 0) lights.push({ p: [x + gx / 2, -4, z + gz / 2], k: 90, r: 18 }); }
  const run = Math.min(z1 - z0 - 3, D * 2.1), rw = 4.2; quad(b, cls, C.girder, [x0, 0, z1 - 1], [x0 + rw, 0, z1 - 1], [x0 + rw, -D, z1 - 1 - run], [x0, -D, z1 - 1 - run]); tris(b, cls, sc(C.girder, 0.8), [x0 + rw, 0, z1 - 1, x0 + rw, -D, z1 - 1, x0 + rw, -D, z1 - 1 - run]);
  for (const [x, z, w, d] of [[(x0 + x1) / 2, z0 - 0.3, x1 - x0 + 1.2, 0.6], [(x0 + x1) / 2, z1 + 0.3, x1 - x0 + 1.2, 0.6], [x0 - 0.3, (z0 + z1) / 2, 0.6, z1 - z0], [x1 + 0.3, (z0 + z1) / 2, 0.6, z1 - z0]]) box(b, cls, C.rail, x, 0, z, w, 1.1, d);
  return { cols, lights, marks: [{ p: [(x0 + x1 + rw) / 2, -D + 0.1, (z0 + z1) / 2], n: null, hd: 0, h: Math.min(9, (z1 - z0) * 0.3), tag: 'hall' }, { kind: 'hazard', p: [(x0 + x1) / 2, 0.55, z1 + 0.62], n: [0, 1], w: x1 - x0, hh: 0.9 }] };
}

/**
 * 下沉的站口：地面上一个长方形的口子，台阶往下，尽头是亮着琥珀灯的门洞，口子上方一个钢门架挂站牌。本地：台阶沿 +x 往下；摆的时候 ry 只能是 90° 的倍数（地面的洞是轴对齐的）。
 * o: { len（默认 14）, w（默认 6.5）, depth（默认 5.5）, cls } → { marks, lamps, rect { x0, x1, z0, z1 }（世界坐标，占地）, hole（世界坐标，给地面留洞）}。**玩法：景；口子不能走（占地 = rect）。**
 */
export function sunkenEntry(b, C, o = {}) {
  const cls = o.cls ?? CLS, len = o.len ?? 14, w = o.w ?? 6.5, D = o.depth ?? 5.5, xa = -len / 2, xb = len / 2, xl = xb - 3.2, xn = xAxis(b), R = (p, q) => ({ x0: Math.min(p[0], q[0]), x1: Math.max(p[0], q[0]), z0: Math.min(p[2], q[2]), z1: Math.max(p[2], q[2]) });
  quad(b, cls, C.girder, [xa, 0, w / 2], [xl, -D, w / 2], [xl, -D, -w / 2], [xa, 0, -w / 2]); quad(b, cls, C.pit, [xl, -D, w / 2], [xb, -D, w / 2], [xb, -D, -w / 2], [xl, -D, -w / 2]);
  quad(b, cls, C.wall, [xa, -D, -w / 2], [xb, -D, -w / 2], [xb, 0, -w / 2], [xa, 0, -w / 2]); quad(b, cls, C.wall, [xb, -D, w / 2], [xa, -D, w / 2], [xa, 0, w / 2], [xb, 0, w / 2]); quad(b, cls, C.dark, [xb, -D, -w / 2], [xb, -D, w / 2], [xb, 0, w / 2], [xb, 0, -w / 2]);
  box(b, 'glow', C.amber, xb - 0.06, -D + 3.1, 0, 0.1, 0.5, w - 1.4, 'w'); box(b, 'glow', C.win, xb - 0.05, -D, 0, 0.1, 2.9, w - 2.2, 'w');
  for (const [x, z, bw, bd] of [[0, w / 2 + 0.25, len + 1, 0.5], [0, -w / 2 - 0.25, len + 1, 0.5], [xb + 0.25, 0, 0.5, w]]) box(b, cls, C.rail, x, 0, z, bw, 1.0, bd);
  for (const s of [-1, 1]) box(b, cls, C.dark, xa + 0.6, 0, s * (w / 2 + 0.25), 0.4, 4.6, 0.4, 'snew'); box(b, cls, C.dark, xa + 0.6, 3.4, 0, 0.3, 1.3, w + 0.9, 'tbew');
  return { rect: R(at(b, xa - 0.5, 0, -w / 2 - 0.5), at(b, xb + 0.5, 0, w / 2 + 0.5)), hole: R(at(b, xa, 0, -w / 2), at(b, xb, 0, w / 2)), lamps: [at(b, xl + 1, 3.2, 0)], marks: [{ p: at(b, xa + 0.44, 4.05, 0), n: neg(xn), h: 1.0, tag: 'entry' }] };
}

/**
 * 钢罩棚：把一条老街连两侧的矮房整个罩住的透空格构（旧城被封装）。沿曲线 cv，半宽 half，底面高 y。横肋每 step 米一道，纵向五道檩条，两侧每四跨一根柱。
 * o: { s0, s1, half（默认 15）, y（默认 15.5）, step（默认 5.2，格子越疏越不挡下面的单位）, cls } → { len, posts }。**玩法：纯景，不挡路不挡弹道；柱子很细，不算障碍。白天在街面上投一片格子影。**
 */
export function steelCanopy(b, C, cv, o = {}) {
  const cls = o.cls ?? 'metal', s0 = o.s0 ?? 0, s1 = o.s1 ?? cv.len, hf = o.half ?? 15, y = o.y ?? 15.5, n = Math.max(2, Math.round((s1 - s0) / (o.step ?? 5.2))), L = (s1 - s0) / n; let posts = 0;
  for (let i = 0; i <= n; i++) { const q = cv.pose(s0 + i * L); b.push(q.x, 0, q.z, q.ry); const end = i === 0 || i === n; box(b, cls, C.steel, 0, y, 0, end ? 1.6 : 0.7, end ? 1.6 : 0.5, 2 * hf, 'tbew');
    if (i < n) for (let k = -2; k <= 2; k++) box(b, cls, C.steel, L / 2, y + (Math.abs(k) === 2 ? -0.6 : 0.5), k * hf / 2, L + 0.3, Math.abs(k) === 2 ? 1.7 : 0.5, Math.abs(k) === 2 ? 0.9 : 0.6, 'tbsn');
    if (i % 3 === 0) for (const s of [-1, 1]) { box(b, cls, C.dark, 0, 0, s * hf, 1.3, y, 1.3, 'snew'); posts++; } b.pop(); }
  return { len: s1 - s0, posts };
}

/**
 * 街口装甲闸 / 路障（三道防线上的口子，CITIES.md 0.5）：两个矮门墩，一道门架，两扇横拉的装甲板（open 0 关死 – 1 全开），门墩顶一盏琥珀灯；
 * 朝外一侧的地面画停止线和射界线（扇形两条边 + 10 米一道的距离刻度）。本地：路沿 z 穿过原点，+z 是朝外（敌人来的方向），路宽 w（8–20 米）。
 * o: { h 板高（默认 6.5）, open（默认 0.45）, range 射界线画多远（默认 30）, cls } → { marks, lamps, solid [[x, z, w, d]…]（本地的实体，给规则当障碍）}
 * **玩法：外层被突破以后往里一层层守的口子；板子合上就是一堵墙，打开只留中间一条缝。**
 */
export function streetGate(b, C, w, o = {}) {
  const cls = o.cls ?? CLS, h = o.h ?? 6.5, op = o.open ?? 0.45, rg = o.range ?? 30, zn = zAxis(b), xn = xAxis(b), X = w / 2 + 1.5, lw = (w / 2) * (1 - op) + 0.2, marks = [], lamps = [], solid = [];
  for (const s of [-1, 1]) { box(b, cls, C.body, s * X, 0, 0, 3, h + 1.6, 3.6); box(b, cls, C.dark, s * X, h + 1.6, 0, 1.6, 0.9, 1.6); box(b, 'glow', C.amber, s * X, h + 2.5, 0, 0.9, 0.45, 0.9); lamps.push(at(b, s * (X - 1.2), h + 2.2, 1.2)); solid.push([s * X, 0, 3, 3.6]);
    const lx = s * (w / 2 - lw / 2); box(b, cls, C.shutter, lx, 0, 0, lw, h, 0.9); box(b, cls, C.dark, lx, h * 0.62, 0, lw + 0.05, 0.5, 1.0, 'sn'); solid.push([lx, 0, lw, 0.9]);
    marks.push({ kind: 'hazard', p: at(b, lx, 0.9, 0.47), n: zn, w: lw - 0.3, hh: 1.3 }, { kind: 'hazard', p: at(b, s * X, 1.2, 1.82), n: zn, w: 2.8, hh: 1.6 }, { p: at(b, lx, h * 0.62 - 1.9, 0.47), n: zn, h: 1.9, tag: 'bar' }, { p: at(b, lx, h * 0.62 - 1.9, -0.47), n: neg(zn), h: 1.9, tag: 'bar' });
    marks.push({ kind: 'line', a: at(b, s * w / 2, 0.14, 2.4), c: at(b, s * (w / 2 + rg * 0.47), 0.14, 2.4 + rg), w: 0.22 }); }
  box(b, cls, C.dark, 0, h + 0.3, 0, w + 6, 0.7, 1.3, 'tbsn'); marks.push({ kind: 'line', a: at(b, -w / 2, 0.14, 4.2), c: at(b, w / 2, 0.14, 4.2), w: 0.5 });
  for (let r = 10; r <= rg; r += 10) { const hw = w / 2 + r * 0.47 - 0.6; marks.push({ kind: 'line', a: at(b, -hw, 0.14, 2.4 + r), c: at(b, -hw + 2.6, 0.14, 2.4 + r), w: 0.22 }, { kind: 'line', a: at(b, hw - 2.6, 0.14, 2.4 + r), c: at(b, hw, 0.14, 2.4 + r), w: 0.22 }, { p: at(b, hw - 4.8, 0.14, 2.4 + r), n: null, hd: Math.atan2(xn[1], xn[0]), h: 1.5, tag: 'range', r }); }
  return { marks, lamps, solid };
}

/**
 * 沿一条折线的厚墙（北半边的围墙、神社四周的峡谷墙）：一段一段的厚板加扶垛和一道射击缝，open 里的点附近留缺口。walk: 墙顶是带护墙的走道，隔几段停一辆炮车。
 * pts [[x, z]…]（世界坐标）；o: { h 高 | h(tx, tz), t 厚（默认 4）, closed, open [{ x, z, r }], seg 一段多长（默认 14）, walk, out 外侧是本地 z 的哪一边, truckEvery, cls }
 * → { marks（每隔几段，墙的两面各一个）, len, beams }。**玩法：一道墙，只有缺口能过。**
 */
export function wallLine(b, C, pts, o = {}) {
  const cls = o.cls ?? CLS, t = o.t ?? 4, seg = o.seg ?? 14, open = o.open ?? [], hOf = typeof o.h === 'function' ? o.h : () => o.h ?? 14, n = pts.length, marks = [], beams = [], out = o.out ?? -1; let len = 0, k = 0;
  for (let i = 0; i < (o.closed ? n : n - 1); i++) { const a = pts[i], c = pts[(i + 1) % n], l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (l < 0.5) continue; const m = Math.max(1, Math.round(l / seg)), tx = (c[0] - a[0]) / l, tz = (c[1] - a[1]) / l, ry = Math.atan2(-tz, tx), h = hOf(tx, tz);
    for (let j = 0; j < m; j++, k++) { const x = a[0] + tx * l * (j + 0.5) / m, z = a[1] + tz * l * (j + 0.5) / m; if (open.some(q => Math.hypot(q.x - x, q.z - z) < q.r + l / m / 2)) continue; b.push(x, 0, z, ry); const sl = l / m + 0.4, zn = zAxis(b);
      box(b, cls, C.wall, 0, 0, 0, sl, h, t, o.walk ? 'sn' : 'tsn'); box(b, cls, C.skirt, -l / m / 2, 0, 0, 2.2, h + (o.walk ? 0 : 1.2), t + 1.8, 'tsnew'); box(b, cls, C.dark, 0, h - 3.4, 0, sl, 0.8, t + 0.1, 'sn');
      if (o.walk) { box(b, cls, C.deck, 0, h - 0.01, 0, sl, 0.01, t, 't'); for (const s of [-1, 1]) box(b, cls, C.rail, 0, h, s * (t / 2 - 0.3), sl, 1.1, 0.6, 'tsn'); if (o.truckEvery && k % o.truckEvery === 1) { gunTruck(b, C, 0, h, 0, out, cls); beams.push({ p: at(b, -1, h + 3.2, out * 1.5), d: [out * zn[0], -0.1, out * zn[1]] }); } }
      if (k % 5 === 2) marks.push({ p: at(b, 0, h * 0.42, t / 2 + 0.12), n: zn, h: Math.min(5.5, h * 0.3), tag: 'wall' }, { p: at(b, 0, h * 0.42, -t / 2 - 0.12), n: neg(zn), h: Math.min(5.5, h * 0.3), tag: 'wall' }); b.pop(); len += l / m; } }
  return { marks, len, beams };
}

/** 装甲列车：停在高架上的电车换成装甲车厢，隔一节一座炮塔。沿曲线 cv 从 s0 起排 n 节。o: { y 轨面高度, track -1 | 1 股道, cls }。**玩法：会动的炮台（现在只是停着的景）。** */
export function armoredTrain(b, C, cv, s0, n = 5, o = {}) {
  const cls = o.cls ?? 'metal', y = o.y ?? 6.65, off = (o.track ?? 1) * 2.9;
  for (let i = 0; i < n; i++) { const q = cv.pose(s0 + (i + 0.5) * 20.2); b.push(q.x + Math.sin(q.ry) * off, y, q.z + Math.cos(q.ry) * off, q.ry); box(b, cls, C.body, 0, 0.5, 0, 19.4, 3.4, 3.1); box(b, cls, C.dark, 0, 0, 0, 18.6, 1.3, 3.5, 'sn'); box(b, cls, C.dark, 0, 2.6, 0, 16, 0.45, 3.2, 'sn');
    if (i % 2 === 0) { box(b, cls, C.dark, 0, 3.9, 0, 5, 1.5, 2.7); beam(b, cls, C.dark, [0, 4.7, 0], [(i % 4 ? 1 : -1) * 2, 6.2, -6], 0.3, 4); } else box(b, cls, C.dark, 0, 3.9, 0, 9, 0.7, 2.2);
    b.pop(); }
}

/** 屋顶机枪巢：水箱的位置换成一圈钢板加一挺枪。本地 (x, y, z) 是屋面上的位置。 */
export function gunNest(b, C, x, y, z, cls = 'metal') { box(b, cls, C.dark, x, y, z, 2.8, 1.1, 2.8); beam(b, cls, C.dark, [x, y + 1.2, z], [x, y + 1.9, z + 2.4], 0.14, 3); }

/**
 * 墙外的失守区：比墙内暗一档的地面，上面一片低、残、没有灯的街区剪影；贴着墙留一条空的射界。全部写进调用的人给的 Builder（单独一个网格，一次绘制）。
 * outline 是城的外轮廓（世界坐标的闭合折线）。o: { from 射界宽（默认 30）, to 铺到多远（默认 190）, n 多少栋（默认 520）, far 地面铺到多远（默认 520）, seed, avoid(x, z) 这里不放（出城的路、高架）, cls }
 * → { tris }。**玩法：场地外，进不去；尸潮从这里来。**
 */
export function lostZone(b, C, outline, o = {}) {
  const cls = o.cls ?? 'soft', n = outline.length, from = o.from ?? 30, to = o.to ?? 190, far = o.far ?? 520, N = o.n ?? 520, ar = outline.reduce((s, a, i) => { const c = outline[(i + 1) % n]; return s + a[0] * c[1] - c[0] * a[1]; }, 0), sg = ar > 0 ? 1 : -1, g = sc(C.lost, 0.72), v = [];
  let cx = 0, cz = 0; for (const q of outline) { cx += q[0] / n; cz += q[1] / n; } const nrm = outline.map((q, i) => { const a = outline[(i + n - 1) % n], c = outline[(i + 1) % n], nx = (c[1] - a[1]) * sg, nz = -(c[0] - a[0]) * sg, l = Math.hypot(nx, nz) || 1; return [nx / l, nz / l]; });
  const fp = i => { const q = outline[i], l = Math.hypot(q[0] - cx, q[1] - cz) || 1; return [cx + (q[0] - cx) / l * far, cz + (q[1] - cz) / l * far]; };
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = outline[i], c = outline[j], fa = fp(i), fc = fp(j), y = 0.2; for (const [p0, p1, p2] of [[a, fa, fc], [a, fc, c]]) { const up = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]) < 0; v.push(p0[0], y, p0[1], ...(up ? [p1[0], y, p1[1], p2[0], y, p2[1]] : [p2[0], y, p2[1], p1[0], y, p1[1]])); } }
  tris(b, cls, g, v); let made = 0;
  for (let t = 0; t < N * 3 && made < N; t++) { const i = Math.floor(hsh(t, 1 + (o.seed ?? 0)) * n), j = (i + 1) % n, f = hsh(t, 2), dist = from + 6 + Math.pow(hsh(t, 3), 1.4) * (to - from), bx = outline[i][0] + (outline[j][0] - outline[i][0]) * f, bz = outline[i][1] + (outline[j][1] - outline[i][1]) * f, nx = nrm[i][0] + (nrm[j][0] - nrm[i][0]) * f, nz = nrm[i][1] + (nrm[j][1] - nrm[i][1]) * f, x = bx + nx * dist, z = bz + nz * dist;
    if (o.avoid?.(x, z)) continue; const pile = hsh(t, 12) < 0.5, w = pile ? 11 : 9 + hsh(t, 4) * 15, d = pile ? 11 : 8 + hsh(t, 5) * 12, h = pile ? 3.2 : 2.5 + hsh(t, 6) * hsh(t, 7) * 15, col = sc(C.lost, pile ? 1.7 : 0.95 + hsh(t, 8) * 0.5); b.push(pile ? Math.round(x / 16) * 16 : x, 0.2, pile ? Math.round(z / 16) * 16 : z, pile ? 0 : Math.atan2(nx, nz) + (hsh(t, 9) - 0.5) * 0.5);   // 一半是瓦砾：等高、等大、对齐成格的方堆（整齐得不对劲）
    box(b, cls, col, 0, 0, 0, w, h, d); if (!pile && hsh(t, 10) < 0.55) box(b, cls, col, -w * 0.22, h, d * 0.1, w * 0.5, h * (0.25 + hsh(t, 11) * 0.5), d * 0.7); b.pop(); made++; }
  return { tris: v.length / 9 + made * 15 };
}
