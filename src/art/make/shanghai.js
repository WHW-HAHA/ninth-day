// 上海 · 河口的素材包（一）：调色板、省面零件、四种街坊的楼和尖角楼。见 docs/design/CITIES.md §0.1、§2 和 STYLE.md。
// 约定（整个上海套件都一样）：
//   · 每个生成函数都在「当前 b.push 之后」的本地坐标里画：原点在占地中心的街面，本地 +z 是正面，w 是面宽（沿 x），d 是进深（沿 z）。
//     摆放的人只做 b.push(x, 0, z, a)：a 是绕 y 轴的角度，正面的朝向是 (sin a, cos a)。任意角度都可以，不假设轴对齐。
//   · 镜头永远朝北，看不见朝北的墙面：朝北的面只留体块，不加肋和窗（按 b.top 自动判断）。
//   · 不用 'facade' 材质（它的窗户按世界坐标轴画，斜着摆会歪）：窗是竖肋之间的暗窗带加零星暖窗（'glow'，跟着街坊电路亮灭）。
//   · 每个楼的函数返回 { pad, walls, anchors }（世界坐标），给刷大字和挂电缆的共用套件用，字段见 ls-scene-design「城市套件」。
import { Color } from 'three';
import { C, resolve } from '../tokens.js';
import file from '../../../assets/params/city.shanghai.json';

const p = resolve(file);
export const FLOOR = 3.2, TAU = Math.PI * 2;
/** 可调的数（assets/params/city.shanghai.json），别的上海文件从这里取。 */
export const K = {
  unit: p.unit, pitch: p.pitch, dormer: p.dormer, laundry: p.laundry, rib: p.rib, base: p.base, lit: p.lit,
  towerH: p.towerH, towerFoot: p.towerFoot, deckLow: p.deckLow, deckHigh: p.deckHigh, bridgeRise: p.bridgeRise, tree: p.tree, signGain: p.signGain, signOff: p.signOff,
};
/** 天和光：夜（梅雨夜，比第八街区略暖）和昼（台风前的黄灰天）。接进游戏的人拿去设背景、雾、天光、太阳和曝光。 */
export const SKY = {
  night: { bg: C.shNSkyBg, fog: C.shNSkyFog, sky: C.shNSkySky, soil: C.shNSkySoil, sun: C.shNSkySun, hemi: p.nHemi, sunK: p.nSun, ex: p.nEx, fogK: p.nFog, sat: p.nSat },
  day: { bg: C.shDSkyBg, fog: C.shDSkyFog, sky: C.shDSkySky, soil: C.shDSkySoil, sun: C.shDSkySun, hemi: p.dHemi, sunK: p.dSun, ex: p.dEx, fogK: p.dFog, sat: p.dSat },
};

const NAMES = ['Stone', 'StoneDark', 'StonePale', 'BrickGrey', 'BrickGrey2', 'BrickRed', 'BrickDark', 'Deco', 'DecoPale', 'DecoGrey', 'TileRed', 'TileGrey', 'Roof', 'RoofRib', 'Copper', 'Iron', 'Slot', 'Steel', 'SteelDark', 'Concrete', 'ConcreteDark',
  'Bark', 'BarkDark', 'LeafA', 'LeafB', 'LeafC', 'ClothA', 'ClothB', 'ClothC', 'Bamboo', 'Solar', 'Asphalt', 'Lane', 'Side', 'Paving', 'Gravel', 'Grass', 'Rail', 'Water', 'River', 'Quay', 'Hull', 'Cabin', 'Train',
  'Lamp', 'Win', 'NeonRed', 'NeonGold', 'Wash', 'Clock', 'Vigil', 'Tip', 'Maglev', 'FarDot', 'Edge', 'Hazard', 'Warn', 'Lost', 'Mast', 'Stele', 'SteleEdge', 'Wreck', 'DuskStele', 'DuskFar2', 'Ours', 'Theirs', 'Ash', 'Fire', 'FireDeep', 'Ember', 'DuskBg', 'DuskFog', 'DuskSky', 'DuskSoil', 'DuskSun', 'DuskFar', 'Holo', 'Cross', 'Far1', 'Far2', 'Far3', 'Refl', 'OuterA', 'OuterB', 'OuterWall', 'Board'];
/** 上海的调色板：夜一套、昼一套，名字相同（P.stone、P.brickGrey……），全部来自颜色表的 shanghai 组。 */
export function shanghaiPal(day) {
  const P = { day: !!day }; for (const k of NAMES) P[k[0].toLowerCase() + k.slice(1)] = C[(day ? 'shD' : 'shN') + k];
  P.leaf = [P.leafA, P.leafB, P.leafC]; P.cloth = [P.clothA, P.clothA, P.clothB, P.clothC]; P.far = [P.far1, P.far2, P.far3]; return P;
}

/* ================= 省面零件：直接写三角形，只写看得见的面 ================= */
const COLS = new Map(), lin = h => { let c = COLS.get(h); if (!c) COLS.set(h, c = new Color(h)); return c; }, W9 = new Float64Array(9);
/** 本地坐标 → 世界坐标。 */
export function world(b, x, y, z) { const e = b.top.elements; return [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; }
/** 本地方向 (x, z) 在世界里的方向。 */
export function dirOf(b, x, z) { const e = b.top.elements; return [e[0] * x + e[8] * z, e[2] * x + e[10] * z]; }
/** 当前本地坐标系的朝向角（本地 +z 在世界里指向哪）。 */
export const yawOf = b => Math.atan2(b.top.elements[8], b.top.elements[10]);
/** 本地法线 (x, z) 的面，镜头看得见吗（镜头朝北，朝北的面永远看不见）。 */
export const seen = (b, x, z) => dirOf(b, x, z)[1] > -0.35;
/** v：九个数一个三角形。o：形状里面的一个点，给了就把每个面都翻成背向它（不用操心绕向）。 */
export function tris(b, cls, hex, v, o) {
  const q = (b.parts[cls] ??= { p: [], n: [], c: [] }), e = b.top.elements, c = lin(hex), O = o && world(b, o[0], o[1], o[2]);
  for (let i = 0; i < v.length; i += 9) {
    for (let k = 0; k < 9; k += 3) { const x = v[i + k], y = v[i + k + 1], z = v[i + k + 2]; W9[k] = e[0] * x + e[4] * y + e[8] * z + e[12]; W9[k + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; W9[k + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; }
    let nx = (W9[4] - W9[1]) * (W9[8] - W9[2]) - (W9[5] - W9[2]) * (W9[7] - W9[1]), ny = (W9[5] - W9[2]) * (W9[6] - W9[0]) - (W9[3] - W9[0]) * (W9[8] - W9[2]), nz = (W9[3] - W9[0]) * (W9[7] - W9[1]) - (W9[4] - W9[1]) * (W9[6] - W9[0]); const l = Math.hypot(nx, ny, nz); if (l < 1e-9) continue; nx /= l; ny /= l; nz /= l;
    if (O && nx * ((W9[0] + W9[3] + W9[6]) / 3 - O[0]) + ny * ((W9[1] + W9[4] + W9[7]) / 3 - O[1]) + nz * ((W9[2] + W9[5] + W9[8]) / 3 - O[2]) < 0) { for (let k = 0; k < 3; k++) { const t = W9[3 + k]; W9[3 + k] = W9[6 + k]; W9[6 + k] = t; } nx = -nx; ny = -ny; nz = -nz; }
    for (let k = 0; k < 9; k += 3) { q.p.push(W9[k], W9[k + 1], W9[k + 2]); q.n.push(nx, ny, nz); q.c.push(c.r, c.g, c.b); }
  }
}
export const quad = (b, cls, hex, A, B, D, E, o) => tris(b, cls, hex, [A[0], A[1], A[2], B[0], B[1], B[2], D[0], D[1], D[2], A[0], A[1], A[2], D[0], D[1], D[2], E[0], E[1], E[2]], o);
/** 贴在 z 这个面上、朝本地 +z 的一块板（两个三角形）：暗窗、亮窗、卷帘、门。x 是中心，y 是下沿。 */
export const pane = (b, cls, hex, x, y, z, w, h) => quad(b, cls, hex, [x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]);
/** 朝上的一块板。 */
export const deck = (b, cls, hex, x, y, z, w, d) => quad(b, cls, hex, [x - w / 2, y, z + d / 2], [x + w / 2, y, z + d / 2], [x + w / 2, y, z - d / 2], [x - w / 2, y, z - d / 2]);
/** 四面墙，没有顶和底。W2、D2：顶上的宽深（收分）。 */
export function ring(b, cls, hex, x, y0, z, W, D, y1, W2 = W, D2 = D) {
  const a = W / 2, c = D / 2, a2 = W2 / 2, c2 = D2 / 2, o = [x, (y0 + y1) / 2, z];
  for (const [sx, sz, tx, tz] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) quad(b, cls, hex, [x + sx * a, y0, z + sz * c], [x + tx * a, y0, z + tz * c], [x + tx * a2, y1, z + tz * c2], [x + sx * a2, y1, z + sz * c2], o);
}
/** 实心块：四面墙加一个顶（比 b.box 少底面）。 */
export function slab(b, cls, hex, x, y, z, W, H, D, top = hex, topCls = cls) { ring(b, cls, hex, x, y, z, W, D, y + H); deck(b, topCls, top, x, y + H, z, W, D); }
/** 两坡顶，屋脊沿本地 x。ends：山墙那两个三角形用什么 [材质, 颜色]，不给就不画。 */
export function gable(b, cls, hex, x, y, z, L, D, H, ends) {
  const a = L / 2, c = D / 2, o = [x, y, z], A0 = [x - a, y, z - c], A1 = [x + a, y, z - c], B0 = [x - a, y, z + c], B1 = [x + a, y, z + c], R0 = [x - a, y + H, z], R1 = [x + a, y + H, z];
  quad(b, cls, hex, A0, A1, R1, R0, o); quad(b, cls, hex, B0, B1, R1, R0, o); if (ends) tris(b, ends[0], ends[1], [...A0, ...B0, ...R0, ...A1, ...B1, ...R1], o);
}
/** 四坡顶（W2、D2 是顶上平台的宽深，都给 0 就是尖顶；D2 = 0 是屋脊沿 x 的四坡顶）。 */
export function hip(b, cls, hex, x, y, z, W, D, H, W2 = Math.max(0, W - D), D2 = 0, top) {
  ring(b, cls, hex, x, y, z, W, D, y + H, W2, D2); if (top && W2 > 0 && D2 > 0) deck(b, top[0], top[1], x, y + H, z, W2, D2);
}
/** 方截面的杆，从 A 到 B。w 是横向的宽，h 是另一个方向的厚；w2、h2 是 B 端的。只有四个侧面（8 个三角形）。 */
export function beam(b, cls, hex, A, B, w, h = w, w2 = w, h2 = h) {
  let dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2]; const L = Math.hypot(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
  let sx, sy = 0, sz; if (Math.abs(dy) > 0.999) { sx = 1; sz = 0; } else { const l = Math.hypot(dz, dx); sx = dz / l; sz = -dx / l; }
  const ux = sy * dz - sz * dy, uy = sz * dx - sx * dz, uz = sx * dy - sy * dx, o = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2];
  const at = (P, i, k, w, h) => [P[0] + sx * i * w / 2 + ux * k * h / 2, P[1] + sy * i * w / 2 + uy * k * h / 2, P[2] + sz * i * w / 2 + uz * k * h / 2];
  for (const [i0, k0, i1, k1] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) quad(b, cls, hex, at(A, i0, k0, w, h), at(A, i1, k1, w, h), at(B, i1, k1, w2, h2), at(B, i0, k0, w2, h2), o);
}
/** 旋转体。prof：[[半径, 高], ...]，从下往上沿外侧走（半径变小的水平段是朝上的面）。seg：一圈几段。绕轴方向是圆滑的，沿剖面是硬棱。 */
export function lathe(b, cls, hex, x, y, z, prof, seg = 8, a0 = 0, a1 = TAU) {
  const q = (b.parts[cls] ??= { p: [], n: [], c: [] }), e = b.top.elements, c = lin(hex);
  const put = (r, h, a, nr, ny) => { const X = x + Math.cos(a) * r, Y = y + h, Z = z + Math.sin(a) * r, nx = Math.cos(a) * nr, nz = Math.sin(a) * nr; q.p.push(e[0] * X + e[4] * Y + e[8] * Z + e[12], e[1] * X + e[5] * Y + e[9] * Z + e[13], e[2] * X + e[6] * Y + e[10] * Z + e[14]); q.n.push(e[0] * nx + e[4] * ny + e[8] * nz, e[1] * nx + e[5] * ny + e[9] * nz, e[2] * nx + e[6] * ny + e[10] * nz); q.c.push(c.r, c.g, c.b); };
  for (let i = 0; i + 1 < prof.length; i++) {
    const [r0, h0] = prof[i], [r1, h1] = prof[i + 1], dr = r1 - r0, dh = h1 - h0, l = Math.hypot(dr, dh); if (l < 1e-6) continue; const nr = dh / l, ny = -dr / l;
    for (let s = 0; s < seg; s++) {
      const u0 = a0 + (a1 - a0) * s / seg, u1 = a0 + (a1 - a0) * (s + 1) / seg;
      // 从外面看逆时针：角度增大的方向在 xz 平面里是顺时针（z 朝南），所以先 u1 后 u0
      if (r0 > 1e-6) { put(r0, h0, u1, nr, ny); put(r0, h0, u0, nr, ny); put(r1, h1, u0, nr, ny); }
      if (r1 > 1e-6) { put(r0, h0, u1, nr, ny); put(r1, h1, u0, nr, ny); put(r1, h1, u1, nr, ny); }
    }
  }
}
/** 凸多边形柱体的侧面。poly：[[x, z], ...]。top：给了就封顶 [材质, 颜色]。 */
export function prism(b, cls, hex, poly, y0, y1, top, inset = 0) {
  let cx = 0, cz = 0; for (const [x, z] of poly) { cx += x; cz += z; } cx /= poly.length; cz /= poly.length; const o = [cx, (y0 + y1) / 2, cz], up = ([x, z]) => [cx + (x - cx) * (1 - inset), z * 0 + cz + (z - cz) * (1 - inset)];
  for (let i = 0; i < poly.length; i++) { const A = poly[i], B = poly[(i + 1) % poly.length], A2 = up(A), B2 = up(B); quad(b, cls, hex, [A[0], y0, A[1]], [B[0], y0, B[1]], [B2[0], y1, B2[1]], [A2[0], y1, A2[1]], o); }
  if (top) { const v = []; for (let i = 1; i + 1 < poly.length; i++) for (const q of [poly[0], poly[i], poly[i + 1]]) { const u = up(q); v.push(u[0], y1, u[1]); } tris(b, top[0], top[1], v, [cx, y1 - 1, cz]); }
}
/** 四个侧面各进一次自己的坐标系：面在 z = 0、朝 +z，沿 x 从 -len/2 到 len/2。fn(len, 哪一面 'f'|'r'|'l'|'b', 看得见吗)。 */
export function sides(b, W, D, fn, all = false) {
  for (const [x, z, ry, len, id] of [[0, D / 2, 0, W, 'f'], [W / 2, 0, Math.PI / 2, D, 'r'], [-W / 2, 0, -Math.PI / 2, D, 'l'], [0, -D / 2, Math.PI, W, 'b']]) { b.push(x, 0, z, ry); const ok = seen(b, 0, 1); if (ok || all) fn(len, id, ok); b.pop(); }
}
/** 一道墙面上的竖肋：n 个开间，肋在开间线上（含两端）。返回开间中心。 */
export function ribs(b, cls, hex, len, y0, y1, n, w, proud, ends = true) {
  const mids = []; for (let i = 0; i <= n; i++) { const x = -len / 2 + len * i / n; if (ends || (i > 0 && i < n)) slabless(b, cls, hex, Math.max(-len / 2 + w / 2, Math.min(len / 2 - w / 2, x)), y0, proud / 2, w, y1 - y0, proud); if (i < n) mids.push(x + len / n / 2); } return mids;
}
/** 贴墙的凸块：正面、两个侧面和顶（没有背面和底）。 */
export function slabless(b, cls, hex, x, y, z, w, h, d) {
  const a = w / 2, c = d / 2, o = [x, y + h / 2, z];
  quad(b, cls, hex, [x - a, y, z + c], [x + a, y, z + c], [x + a, y + h, z + c], [x - a, y + h, z + c], o); quad(b, cls, hex, [x + a, y, z + c], [x + a, y, z - c], [x + a, y + h, z - c], [x + a, y + h, z + c], o);
  quad(b, cls, hex, [x - a, y, z - c], [x - a, y, z + c], [x - a, y + h, z + c], [x - a, y + h, z - c], o); quad(b, cls, hex, [x - a, y + h, z + c], [x + a, y + h, z + c], [x + a, y + h, z - c], [x - a, y + h, z - c], o);
}

/* ================= 楼的共用部分 ================= */
/** 封死的厚底座：比楼身宽一圈；看得见的面上是铁黑的卷帘和钢板，正面中间一扇封住的门。 */
function plinth(b, P, R, W, D, h, hex, out = 0.5) {
  slab(b, 'wall', hex, 0, 0, 0, W + out * 2, h, D + out * 2);
  sides(b, W + out * 2, D + out * 2, (len, id) => { const n = Math.max(1, Math.round(len / 7)); for (let i = 0; i < n; i++) { const x = -len / 2 + len * (i + 0.5) / n, door = id === 'f' && i === (n >> 1); if (door || R() < 0.7) pane(b, 'wall', P.iron, x, 0.1, 0.04, door ? 3.2 : Math.min(3.6, len / n - 2.2), door ? h - 0.6 : h - 1.1); } });
}
/** 墙面的窗：竖肋之间一条暗窗带，按楼层隔开，零星几扇暖窗。在 sides() 的坐标系里用。 */
function bays(b, P, R, len, y0, y1, n, o = {}) {
  const w = o.w ?? K.rib, proud = o.proud ?? 0.45, mids = ribs(b, o.cls ?? 'wall', o.rib, len, y0, o.top ?? y1, n, w, proud), sw = len / n - w - (o.gap ?? 0.5), fl = Math.max(1, Math.round((y1 - y0) / FLOOR)), fh = (y1 - y0) / fl;
  for (const x of mids) { pane(b, o.cls ?? 'wall', P.slot, x, y0 + 0.3, 0.03, sw, y1 - y0 - 0.6); for (let f = 0; f < fl; f++) { if (f && !o.plain) pane(b, o.cls ?? 'wall', o.wall, x, y0 + f * fh - 0.45, 0.07, sw, 0.9); if (R() < (o.lit ?? K.lit)) pane(b, 'glow', P.win, x, y0 + f * fh + 0.75, 0.09, sw * 0.86, fh - 1.6); } }
  return mids;
}
/** 平屋顶：女儿墙（内侧和压顶）、屋面、两道肋、最多一件大设备；留出一块平整的空地（pad）。返回 pad 的本地中心和尺寸。 */
function flatRoof(b, P, R, W, D, h, o = {}) {
  const ph = o.parapet ?? 0.9, t = 0.45, wall = o.wall ?? P.roofRib;
  ring(b, o.cls ?? 'wall', o.side ?? wall, 0, h, 0, W, D, h + ph);                                      // 女儿墙外侧（接着楼身往上）
  { const a = W / 2 - t, c = D / 2 - t; for (const [sx, sz, tx, tz] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) { quad(b, 'wall', wall, [tx * a, h, tz * c], [sx * a, h, sz * c], [sx * a, h + ph, sz * c], [tx * a, h + ph, tz * c]); quad(b, 'wall', wall, [sx * W / 2, h + ph, sz * D / 2], [tx * W / 2, h + ph, tz * D / 2], [tx * a, h + ph, tz * c], [sx * a, h + ph, sz * c], [0, h, 0]); } }
  deck(b, 'wall', o.roof ?? P.roof, 0, h, 0, W - t * 2, D - t * 2);
  const side = o.gear === 0 ? 0 : R() < 0.5 ? -1 : 1, gw = side ? Math.min(7, W * 0.28) : 0, pw = W - t * 2 - gw - 1.2, pd = D - t * 2 - 1.2, px = -side * gw / 2;
  if (side) { const gx = side * (W / 2 - t - gw / 2); slabless(b, 'wall', P.roofRib, gx - side * gw / 2, h, 0, 0.4, 0.5, D - t * 2); gear(b, P, R, gx, h, 0, Math.min(gw - 1, 5), Math.min(pd, 9), o.gear); }
  if (pd > 14) for (const s of [-1, 1]) slabless(b, 'wall', P.roofRib, px, h, s * (pd / 2 + 0.1), pw, 0.35, 0.4);
  return { x: px, y: h + 0.03, z: 0, w: pw, d: Math.min(pd, 26) };
}
/** 屋顶上的一件大设备。kind：1 水箱 2 风机房 3 天线阵 4 太阳能板。占地 w × d。 */
export function gear(b, P, R, x, y, z, w, d, kind) {
  kind ||= 1 + Math.floor(R() * 4); b.push(x, y, z);
  if (kind === 1) { const r = Math.min(w, d, 4.4) / 2; for (const [i, k] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) beam(b, 'metal', P.steelDark, [i * r * 0.7, 0, k * r * 0.7], [i * r * 0.7, 1.6, k * r * 0.7], 0.22); lathe(b, 'metal', P.concreteDark, 0, 1.6, 0, [[r, 0], [r, 2.6], [0, 3.5]], 8); }
  else if (kind === 2) { slab(b, 'wall', P.concreteDark, 0, 0, 0, w, 2.6, Math.min(d, 6), P.roofRib); if (seen(b, 0, 1)) pane(b, 'wall', P.iron, 0, 0.5, Math.min(d, 6) / 2 + 0.03, w * 0.7, 1.6); lathe(b, 'metal', P.steelDark, 0, 2.6, 0, [[1.1, 0], [1.1, 1.3], [0, 1.3]], 6); }
  else if (kind === 3) { slab(b, 'wall', P.concreteDark, 0, 0, 0, 2.4, 1.2, 2.4); beam(b, 'metal', P.steelDark, [0, 1.2, 0], [0, 11, 0], 0.34, 0.34, 0.14, 0.14); for (const [h, l] of [[6.2, 3.6], [8.2, 2.6]]) beam(b, 'metal', P.steelDark, [-l / 2, h, 0], [l / 2, h, 0], 0.14); lathe(b, 'metal', P.concrete, 0.9, 4.2, 0, [[0.1, 0], [1.2, 0.5], [0, 0.5]], 6); slabless(b, 'glow', P.tip, 0, 11, 0, 0.3, 0.3, 0.3); }
  else { const n = Math.max(2, Math.floor(d / 2.6)); for (let i = 0; i < n; i++) { const zz = (i - (n - 1) / 2) * 2.6; quad(b, 'metal', P.solar, [-w / 2, 0.35, zz + 0.9], [w / 2, 0.35, zz + 0.9], [w / 2, 1.35, zz - 0.7], [-w / 2, 1.35, zz - 0.7]); quad(b, 'metal', P.steelDark, [w / 2, 0.3, zz - 0.7], [-w / 2, 0.3, zz - 0.7], [-w / 2, 1.35, zz - 0.7], [w / 2, 1.35, zz - 0.7]); } }
  b.pop();
}
/** 楼返回的数据：屋顶空地、可刷字的墙、挂电缆的点。都换成世界坐标。 */
function info(b, W, D, h, pad, walls = []) {
  const a = yawOf(b), o = { anchors: [], walls: [] };
  if (pad) { const [x, y, z] = world(b, pad.x, pad.y, pad.z); let n = [0, 1, 0]; if (pad.pitch) { const [dx, dz] = dirOf(b, ...(pad.dn ?? [0, 1])); n = [dx * Math.sin(pad.pitch), Math.cos(pad.pitch), dz * Math.sin(pad.pitch)]; } o.pad = { x, y, z, w: pad.w, d: pad.d, a: a + (pad.turn ?? 0), n, pitch: pad.pitch ?? 0 }; }
  for (const [x, z] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) o.anchors.push(world(b, x * W / 2, h, z * D / 2));
  for (const q of walls) { const [x, y, z] = world(b, q.x, q.y, q.z), [nx, nz] = dirOf(b, q.nx, q.nz); if (nz > -0.35) o.walls.push({ x, y, z, nx, nz, w: q.w, h: q.h }); }
  return o;
}
const pickV = (R, o, n) => o.v ?? Math.floor(R() * n);

/* ================= 一、里弄：石库门联排 ================= */
/**
 * 一排联排房子，屋脊沿面宽方向。正面（本地 +z）是弄堂一侧：天井围墙和石库门。
 * o.v：0 老式石库门（青灰砖、红砖带、天井高墙）、1 新式里弄（三层、红砖、红瓦、矮院墙）、2 沿街铺面（正面山花女儿墙，底层全封）；不给就随机。
 * o.S：招牌集合（shanghai-street.js 的 signSet），给了沿街铺面会挂竖招牌。
 */
export function lilong(b, P, R, w, d, floors = 2, o = {}) {
  const v = pickV(R, o, 3), L = w, D = d, h = floors * FLOOR, n = Math.max(1, Math.round(L / K.unit)), u = L / n, front = seen(b, 0, 1);
  const brick = v === 1 ? P.brickRed : R() < 0.6 ? P.brickGrey : P.brickGrey2, band = v === 1 ? P.decoPale : P.brickRed, tile = v === 1 || R() < 0.3 ? P.tileRed : P.tileGrey;
  const cy = D < 8.5 || v === 2 ? 0 : v === 0 ? 2.4 : 1.6, bd = D - cy, zc = -cy / 2, H = bd * K.pitch, span = bd + 0.8;
  ring(b, 'wall', brick, 0, 0, zc, L, bd, h);
  for (let f = 1; f <= floors; f++) ring(b, 'wall', band, 0, f * FLOOR - 0.3, zc, L + 0.12, bd + 0.12, f * FLOOR);
  gable(b, 'wall', tile, 0, h, zc, L - 0.5, span, H);
  // 山墙和分户墙：高出屋面一截，从上面看是一道一道的肋
  for (let i = 0; i <= n; i += (i === 0 || i >= n - 2 || v === 0 ? 1 : 2)) { const end = i === 0 || i === n, x = -L / 2 + i * u + (i === 0 ? 0.25 : i === n ? -0.25 : 0); gable(b, 'wall', end ? brick : P.stonePale, x, h, zc, end ? 0.5 : 0.3, bd + 0.3, H + (end ? 0.7 : 0.4), ['wall', end ? brick : P.stonePale]); if (end) slab(b, 'wall', P.stonePale, x, h + H + 0.5, zc, 0.6, 0.5, 1.5); if (i === n) break; }
  // 后墙和正面二层的窗；老虎窗
  const win = (z, s) => { b.push(0, 0, z, s > 0 ? 0 : Math.PI); if (seen(b, 0, 1)) for (let i = 0; i < n; i++) for (let f = cy ? 1 : v === 2 ? 1 : 0; f < floors; f++) { const x = (-L / 2 + (i + 0.5) * u) * s; pane(b, 'wall', P.slot, x, f * FLOOR + 0.9, 0.03, u * 0.5, 1.6); if (R() < K.lit) pane(b, 'glow', P.win, x, f * FLOOR + 0.95, 0.06, u * 0.44, 1.5); } b.pop(); };
  win(zc + bd / 2, 1); win(zc - bd / 2, -1);
  for (let i = 0; i < n; i++) for (const s of [1, -1]) if (seen(b, 0, s) && R() < (s > 0 ? K.dormer : K.dormer * 0.6)) {
    const x = -L / 2 + (i + 0.5) * u, zr = span * 0.24, yb = h + H * 0.52 - 0.5; b.push(x, yb, zc + s * zr, s > 0 ? 0 : Math.PI);
    slabless(b, 'wall', brick, 0, 0, 0.1, 1.7, 1.25, 1.5); b.push(0, 1.25, 0.1, Math.PI / 2); gable(b, 'wall', tile, 0, 0, 0, 1.9, 2.1, 0.55, ['wall', brick]); b.pop();
    const lit = R() < 0.3; pane(b, lit ? 'glow' : 'wall', lit ? P.win : P.slot, 0, 0.4, 0.87, 1.1, 0.7); b.pop();
  }
  const walls = [{ x: -L / 2, y: h / 2, z: zc, nx: -1, nz: 0, w: bd, h }, { x: L / 2, y: h / 2, z: zc, nx: 1, nz: 0, w: bd, h }];
  if (cy && front) {                                                    // 天井：高围墙、隔墙、石库门（石门框、黑门、门楣）
    const wh = v === 0 ? 3.7 : 1.5, z = D / 2;
    slabless(b, 'wall', brick, 0, 0, z - 0.17, L, wh, 0.34); slabless(b, 'wall', P.stonePale, 0, wh, z - 0.17, L + 0.1, 0.14, 0.46);
    for (let i = 0; i <= n; i++) slabless(b, 'wall', brick, -L / 2 + i * u + (i === 0 ? 0.15 : i === n ? -0.15 : 0), 0, z - cy / 2, 0.28, wh - 0.3, cy);
    if (v === 0) for (let i = 0; i < n; i++) { const x = -L / 2 + (i + 0.5) * u; slabless(b, 'wall', P.stonePale, x, 0, z + 0.06, 1.9, 2.9, 0.12); pane(b, 'wall', P.iron, x, 0, z + 0.13, 1.25, 2.35); b.push(x, 2.9, z + 0.06, Math.PI / 2); gable(b, 'wall', P.stonePale, 0, 0, 0, 0.14, 2.1, 0.6, ['wall', P.stonePale]); b.pop(); }
    for (let i = 0; i < n; i++) if (R() < K.laundry) laundry(b, P, R, -L / 2 + (i + R.range(0.3, 0.7)) * u, 4.7, z - cy, 3.6 + cy);
  }
  if (v === 2 && front) {                                               // 沿街：底层封死，正面女儿墙上隔两户一个山花
    const z = D / 2; slabless(b, 'wall', P.stoneDark, 0, 0, z + 0.2, L + 0.3, FLOOR - 0.2, 0.4); for (let i = 0; i < n; i++) if (R() < 0.75) pane(b, 'wall', P.iron, -L / 2 + (i + 0.5) * u, 0.1, z + 0.43, u - 1.1, 2.5);
    slabless(b, 'wall', brick, 0, h, z - 0.2, L, 1.0, 0.4); for (let i = 0; i + 1 < n; i += 2) { b.push(-L / 2 + (i + 1) * u, h + 1.0, z - 0.2, Math.PI / 2); gable(b, 'wall', P.stonePale, 0, 0, 0, 0.4, u * 1.3, 1.1, ['wall', P.stonePale]); b.pop(); }
    if (o.S) for (let i = 0; i < n; i++) if (R() < 0.3) o.S.hang(b, P, R, -L / 2 + (i + 0.5) * u, FLOOR + 0.3, z + 0.45, Math.min(h - FLOOR + 0.6, 4.2));
  }
  return info(b, L, D, h, { x: 0, y: h + H * 0.5 + 0.05, z: zc + (seen(b, 0, 1) ? 1 : -1) * span * 0.25, w: L - 2, d: span * 0.5 / Math.cos(Math.atan(2 * H / span)), pitch: Math.atan(2 * H / span), dn: [0, seen(b, 0, 1) ? 1 : -1] }, walls);
}
/** 晾衣竿：从 (x, y, z) 朝本地 +z 伸出 len 米，挂两三件布。 */
export function laundry(b, P, R, x, y, z, len) {
  beam(b, 'soft', P.bamboo, [x, y, z], [x, y - 0.25, z + len], 0.09); let t = 0.25;
  while (t < 0.9) { const l = R.range(0.7, 1.2) / len, hh = R.range(0.8, 1.4), z0 = z + t * len, z1 = z + Math.min(0.97, t + l) * len, yy = y - 0.25 * t - 0.05, c = R.pick(P.cloth); for (const s of [1, -1]) quad(b, 'soft', c, [x + s * 0.02, yy - hh, s > 0 ? z1 : z0], [x + s * 0.02, yy - hh, s > 0 ? z0 : z1], [x + s * 0.02, yy, s > 0 ? z0 : z1], [x + s * 0.02, yy, s > 0 ? z1 : z0]); t += l + 0.06; }
}

/* ================= 二、装饰艺术风的公寓和百货楼 ================= */
/**
 * o.v：0 阶梯公寓（中间一座退台的塔）、1 百货楼（一角有塔，檐口有轮廓灯）、2 流线公寓（一端是圆的，横带）、3 双塔楼（两翼高、中间低）。
 * o.corner：-1 / 1，百货楼的塔和流线公寓的圆头在哪一端（本地 x）。o.S：招牌集合。
 */
export function deco(b, P, R, w, d, floors = 7, o = {}) {
  const v = pickV(R, o, 4), W = w, D = d, bh = K.base, wall = R.pick([P.deco, P.decoGrey, P.deco, P.decoPale]), rib = wall === P.decoPale ? P.decoGrey : P.decoPale, cn = o.corner ?? (R() < 0.5 ? -1 : 1);
  const h = floors * FLOOR, nb = len => Math.max(1, Math.round(len / 5.4)), opt = { rib, wall };
  let pad, top = h;
  plinth(b, P, R, W, D, bh, P.stoneDark);
  if (v === 0 || v === 3) {
    const twin = v === 3, sh = h - (twin ? 3 : 2) * FLOOR, tw = twin ? Math.max(7, Math.round(W * 0.3)) : Math.max(9, Math.min(16, W * 0.42)), td = Math.min(D, Math.max(9, D * 0.7)), tz = (D - td) / 2;
    ring(b, 'wall', wall, 0, bh, 0, W, D, sh); sides(b, W, D, len => bays(b, P, R, len, bh, sh, nb(len), opt));
    pad = flatRoof(b, P, R, W, D, sh, { side: wall, gear: 0 });
    for (const s of twin ? [-1, 1] : [0]) { const x = s * (W - tw) / 2; b.push(x, 0, tz); ring(b, 'wall', wall, 0, sh, 0, tw, td, h); sides(b, tw, td, len => bays(b, P, R, len, sh, h, Math.max(1, Math.round(len / 4.6)), { ...opt, top: h + 1.6, w: 0.9 }));
      slab(b, 'wall', wall, 0, h, 0, tw - 1.6, 1.8, td - 1.6, P.roof); slab(b, 'wall', rib, 0, h + 1.8, 0, tw - 4.4, 1.6, td - 4.4, P.roof); beam(b, 'metal', P.steelDark, [0, h + 3.4, 0], [0, h + 9.5, 0], 0.3, 0.3, 0.1, 0.1); slabless(b, 'glow', P.tip, 0, h + 9.5, 0, 0.3, 0.3, 0.3); b.pop(); }
    if (twin) pad = { x: 0, y: sh + 0.03, z: 0, w: W - tw * 2 - 1.5, d: D - 2 }; else { const side = R() < 0.5 ? -1 : 1, gw = (W - tw) / 2; gear(b, P, R, side * (tw / 2 + gw / 2), sh, -D * 0.1, Math.min(gw - 2, 5), Math.min(D - 4, 8)); pad = { x: -side * (tw / 2 + gw / 2), y: sh + 0.03, z: 0, w: gw - 1.5, d: D - 2 }; }
    top = h + 3.4;
  } else if (v === 1) {
    const tw = Math.max(8, Math.min(11, W * 0.34)), th = h + 3 * FLOOR, tx = cn * (W - tw) / 2, tz = (D - tw) / 2;
    ring(b, 'wall', wall, 0, bh, 0, W, D, h); sides(b, W, D, (len, id) => { bays(b, P, R, len, bh, h, nb(len), opt); if (id === 'f') slabless(b, 'glow', P.wash, 0, h + 0.75, 0.12, len - 0.4, 0.14, 0.14); });
    pad = flatRoof(b, P, R, W, D, h, { side: wall, gear: 0 }); pad = { x: -cn * tw / 2, y: h + 0.03, z: 0, w: W - tw - 2.5, d: D - 2 };
    b.push(tx, 0, tz); ring(b, 'wall', wall, 0, h, 0, tw, tw, th); sides(b, tw, tw, len => { bays(b, P, R, len, h, th, 2, { ...opt, top: th + 1.4, w: 1.0, lit: 0.25 }); slabless(b, 'glow', P.wash, 0, th - 0.2, 0.55, len + 0.6, 0.14, 0.14); });
    slab(b, 'wall', wall, 0, th, 0, tw - 1.8, 2.2, tw - 1.8, P.roof); lathe(b, 'wall', rib, 0, th + 2.2, 0, [[tw * 0.3, 0], [tw * 0.3, 1.8], [tw * 0.19, 1.8], [tw * 0.19, 3.4], [0, 3.4]], 8); beam(b, 'metal', P.steelDark, [0, th + 5.6, 0], [0, th + 13, 0], 0.34, 0.34, 0.1, 0.1); slabless(b, 'glow', P.tip, 0, th + 13, 0, 0.32, 0.32, 0.32);
    if (o.S) { b.push(cn * (tw / 2 + 0.2), 0, tw / 2 - 1); o.S.hang(b, P, R, 0, h - 2 * FLOOR, 0.5, 9, true); b.pop(); } b.pop(); top = th + 5.6;
    if (seen(b, 0, 1)) slabless(b, 'wall', rib, 0, bh, D / 2 + 1.1, W + 0.6, 0.4, 2.2);                    // 底座上一道厚雨篷
  } else {
    const r = D / 2, bw = W - r; b.push(-cn * r / 2, 0, 0); ring(b, 'wall', wall, 0, bh, 0, bw, D, h);
    sides(b, bw, D, (len, id) => { if ((id === 'r' && cn > 0) || (id === 'l' && cn < 0)) return; bays(b, P, R, len, bh, h, nb(len), { ...opt, plain: true }); for (let f = 1; f * FLOOR < h - bh; f++) slabless(b, 'wall', rib, 0, bh + f * FLOOR - 0.5, 0.3, len, 0.9, 0.6); });
    b.pop(); b.push(cn * (W / 2 - r), 0, 0);
    lathe(b, 'wall', wall, 0, bh, 0, [[r, 0], [r, h - bh + 0.9], [r - 0.45, h - bh + 0.9], [r - 0.45, h - bh]], 10, cn > 0 ? -Math.PI / 2 : Math.PI / 2, cn > 0 ? Math.PI / 2 : Math.PI * 1.5);
    for (let f = 1; f * FLOOR < h - bh; f++) lathe(b, 'wall', rib, 0, bh + f * FLOOR - 0.5, 0, [[r + 0.3, 0], [r + 0.3, 0.9], [r, 0.9]], 10, cn > 0 ? -Math.PI / 2 : Math.PI / 2, cn > 0 ? Math.PI / 2 : Math.PI * 1.5);
    lathe(b, 'wall', P.roof, 0, h, 0, [[r - 0.45, 0], [0, 0]], 10, cn > 0 ? -Math.PI / 2 : Math.PI / 2, cn > 0 ? Math.PI / 2 : Math.PI * 1.5);
    lathe(b, 'wall', rib, 0, h, 0, [[r * 0.5, 0], [r * 0.5, 2.8], [0, 2.8]], 10); beam(b, 'metal', P.steelDark, [0, h + 2.8, 0], [0, h + 10, 0], 0.3, 0.3, 0.1, 0.1); slabless(b, 'glow', P.tip, 0, h + 10, 0, 0.3, 0.3, 0.3); b.pop();
    b.push(-cn * r / 2, 0, 0); const q = flatRoof(b, P, R, bw, D, h, { side: wall }); pad = { ...q, x: q.x - cn * r / 2 }; b.pop(); top = h + 2.8;
  }
  const r = info(b, W, D, h, pad, [{ x: -W / 2, y: (bh + h) / 2, z: 0, nx: -1, nz: 0, w: D, h: h - bh }, { x: W / 2, y: (bh + h) / 2, z: 0, nx: 1, nz: 0, w: D, h: h - bh }]); r.top = top; return r;
}

/* ================= 三、尖角楼：两条斜路夹出的三角街坊 ================= */
/** 占地是梯形：正面（+z）宽 w，尖头（-z）宽 nose，进深 d。尖头是一座圆塔。o.nose：尖头宽（默认 6）。 */
export function flatiron(b, P, R, w, d, floors = 8, o = {}) {
  const nose = o.nose ?? 6, bh = K.base, h = floors * FLOOR, wall = o.stone ? P.stone : R.pick([P.deco, P.decoGrey]), rib = P.decoPale, rr = nose / 2 + 1.2, zb = -d / 2 + rr;
  const poly = (g, k = 1) => [[-w / 2 - g, d / 2 + g], [w / 2 + g, d / 2 + g], [(nose / 2 + g) * k, zb], [-(nose / 2 + g) * k, zb]];
  prism(b, 'wall', P.stoneDark, poly(0.5), 0, bh, ['wall', P.stoneDark]); prism(b, 'wall', wall, poly(0), bh, h + 0.9); prism(b, 'wall', P.roof, poly(-0.45), h, h + 0.01, ['wall', P.roof]);
  { const q = poly(-0.45), o2 = [0, h, 0]; for (let i = 0; i < 4; i++) { const A = q[i], B = q[(i + 1) % 4]; quad(b, 'wall', P.roofRib, [A[0], h, A[1]], [B[0], h, B[1]], [B[0], h + 0.9, B[1]], [A[0], h + 0.9, A[1]], [A[0] * 3, h, A[1] * 3 + 0.01]); } void o2; }
  // 三个看得见的面上的肋和窗：正面，和两条斜边
  const L = Math.hypot((w - nose) / 2, d - rr), ang = Math.atan2((w - nose) / 2, d - rr);
  b.push(0, 0, d / 2); if (seen(b, 0, 1)) { bays(b, P, R, w, bh, h, Math.max(1, Math.round(w / 5.4)), { rib, wall }); pane(b, 'wall', P.iron, 0, 0.1, 0.55, 3.2, bh - 0.6); } b.pop();
  for (const s of [-1, 1]) { b.push(s * (w + nose) / 4, 0, (d / 2 + zb) / 2, s * (Math.PI / 2 + ang)); if (seen(b, 0, 1)) bays(b, P, R, L, bh, h, Math.max(1, Math.round(L / 5.4)), { rib, wall }); b.pop(); }
  // 尖头的圆塔：高出两层，顶上是阶梯的鼓座和旗杆
  const th = h + 2 * FLOOR; lathe(b, 'wall', P.stoneDark, 0, 0, zb, [[rr + 0.5, 0], [rr + 0.5, bh], [rr, bh]], 10); lathe(b, 'wall', wall, 0, bh, zb, [[rr, 0], [rr, th - bh], [rr - 0.9, th - bh], [rr - 0.9, th - bh + 1.6], [rr - 2.2, th - bh + 1.6], [rr - 2.2, th - bh + 3], [0, th - bh + 3]], 10);
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; b.push(Math.sin(a) * rr, 0, zb + Math.cos(a) * rr, a); if (seen(b, 0, 1)) { if (i % 2) slabless(b, 'wall', rib, 0, bh, 0.2, 0.8, th - bh + 1, 0.4); else { pane(b, 'wall', P.slot, 0, bh + 0.4, 0.04, 1.3, th - bh - 0.8); if (R() < 0.5) pane(b, 'glow', P.win, 0, bh + FLOOR * Math.floor(R() * (floors - 1)) + 0.8, 0.07, 1.1, 1.6); } } b.pop(); }
  beam(b, 'metal', P.steelDark, [0, th + 3, zb], [0, th + 11, zb], 0.32, 0.32, 0.1, 0.1); slabless(b, 'glow', P.tip, 0, th + 11, zb, 0.3, 0.3, 0.3); lathe(b, 'glow', P.wash, 0, th - 0.1, zb, [[rr + 0.12, 0], [rr + 0.12, 0.16]], 10);
  const gz = d / 2 - Math.min(6, d * 0.2); gear(b, P, R, 0, h, gz - 1, Math.min(w * 0.4, 5), 5); slabless(b, 'wall', P.roofRib, 0, h, gz - 4.6, w * 0.7, 0.5, 0.4);
  const pz = (gz - 5 + zb + rr + 6) / 2, pd = Math.max(8, gz - 5 - (zb + rr + 3)), pw = Math.max(8, nose + (w - nose) * (pz - pd / 2 - zb) / (d - rr) - 2);
  const r = info(b, w, d, h, { x: 0, y: h + 0.03, z: pz, w: pw, d: pd }, [{ x: 0, y: (bh + h) / 2, z: d / 2, nx: 0, nz: 1, w, h: h - bh }]); r.top = th + 3; return r;
}

/* ================= 四、江岸石楼 ================= */
/**
 * 正面（+z）朝江。只有底座和柱廊是 'tower' 材质（有电时被洗墙灯照亮）；上面的墙是普通的墙，只吃路灯的光，没灯的面沉进黑里。
 * o.v：0 柱廊和山花、1 穹顶、2 钟楼、3 尖顶塔楼、4 石板斜顶的府邸。
 */
export function bund(b, P, R, w, d, floors = 6, o = {}) {
  const v = pickV(R, o, 5), W = w, D = d, bh = K.base + 1.2, h = floors * FLOOR, stone = R.pick([P.stone, P.stone, P.stonePale]), at = h - FLOOR, opt = { cls: 'wall', rib: stone, wall: stone, w: 1.1, proud: 0.6, gap: 0.7 }, nb = len => Math.max(1, Math.round(len / 4.6));
  // 厚底座（两级），封死；楼身的墙是暗的窗带色，石头是贴在外面的肋和顶层
  slab(b, 'tower', P.stoneDark, 0, 0, 0, W + 2.2, 1.3, D + 2.2); slab(b, 'tower', P.stoneDark, 0, 1.3, 0, W + 1.0, bh - 1.3, D + 1.0);
  sides(b, W + 1, D + 1, (len, id) => { const n = Math.max(1, Math.round(len / 8)); for (let i = 0; i < n; i++) { const x = -len / 2 + len * (i + 0.5) / n, door = id === 'f' && i === (n >> 1); pane(b, 'wall', P.iron, x, 1.3, 0.04, door ? 3.6 : 2.6, door ? bh - 1.8 : bh - 2.6); } });
  ring(b, 'wall', stone, 0, bh, 0, W, D, at + 0.01); ring(b, 'wall', stone, 0, at, 0, W + 0.5, D + 0.5, h + 1.0);
  sides(b, W, D, (len, id) => { const colon = id === 'f' && (v === 0 || v === 1) && len > 20, n = nb(len);
    if (!colon) { bays(b, P, R, len, bh, at, n, opt); return; }
    const cw = Math.min(len - 9, v === 1 ? 17 : 22), sw = (len - cw) / 2, sn = Math.max(1, Math.round(sw / 4.6));        // 中间是柱廊，两边是肋
    for (const s of [-1, 1]) { b.push(s * (cw + sw) / 2, 0, 0); bays(b, P, R, sw, bh, at, sn, opt); b.pop(); }
    pane(b, 'tower', P.slot, 0, bh, 0.03, cw, at - bh); const nc = Math.max(4, Math.round(cw / 3.6)); for (let i = 0; i < nc; i++) lathe(b, 'tower', stone, -cw / 2 + cw * (i + 0.5) / nc, bh, 1.0, [[0.72, 0], [0.6, at - bh - 0.9], [0.9, at - bh - 0.9], [0.9, at - bh]], 6);
    slabless(b, 'tower', stone, 0, at - 0.01, 0.95, cw + 0.4, 1.0, 1.9); slabless(b, 'tower', P.stoneDark, 0, bh - 0.01, 0.95, cw + 1.2, 0.3, 1.9);
    if (v === 0) { b.push(0, h + 1.0, 0.6, Math.PI / 2); gable(b, 'wall', P.roofRib, 0, 0, 0, 1.4, cw + 1.6, cw * 0.17, ['wall', stone]); b.pop(); }
  });
  slab(b, 'wall', P.stonePale, 0, h + 1.0, 0, W + 1.5, 0.35, D + 1.5, P.roofRib);                              // 檐口
  if (seen(b, 0, 1)) slabless(b, 'glow', P.wash, 0, h + 1.4, D / 2 + 0.6, W + 0.6, 0.16, 0.2);                  // 2050 年加的洗墙灯带
  for (const s of [-1, 1]) if (seen(b, s, 0)) { b.push(s * (W / 2 + 0.6), 0, 0, s * Math.PI / 2); slabless(b, 'glow', P.wash, 0, h + 1.4, 0, D + 0.6, 0.16, 0.2); b.pop(); }
  const y = h + 1.35; let pad = { x: 0, y: y + 0.03, z: -D * 0.12, w: W - 4, d: D * 0.6 }, top = y;
  deck(b, 'wall', P.roof, 0, y + 0.01, 0, W + 0.6, D + 0.6);
  if (v === 1) {                                                         // 穹顶：鼓座、铜绿的顶、顶上的小亭
    const r = Math.min(W, D) * 0.2, z = D * 0.18; slab(b, 'wall', stone, 0, y, z, r * 2.9, 2.2, r * 2.9, P.roofRib, 'wall'); lathe(b, 'wall', stone, 0, y + 2.2, z, [[r * 1.08, 0], [r * 1.08, 3.2], [r, 3.2]], 10);
    lathe(b, 'wall', P.copper, 0, y + 5.4, z, [[r, 0], [r * 0.93, r * 0.36], [r * 0.72, r * 0.68], [r * 0.4, r * 0.9], [r * 0.16, r * 0.98], [0, r * 0.98]], 10); lathe(b, 'glow', P.vigil, 0, y + 5.4 + r * 0.98, z, [[0.7, 0], [0.7, 1.5]], 6); lathe(b, 'wall', P.copper, 0, y + 6.9 + r * 0.98, z, [[1.0, 0], [0, 1.6]], 6);
    for (let i = 0; i < 10; i += 1) { const a = (i + 0.5) / 10 * TAU; if (Math.cos(a) > -0.2) { b.push(Math.sin(a) * r * 1.08, y + 2.6, z + Math.cos(a) * r * 1.08, a); pane(b, 'wall', P.slot, 0, 0, 0.03, r * 0.36, 2.4); b.pop(); } }
    pad = { x: 0, y: y + 0.03, z: -D * 0.26, w: W - 4, d: Math.max(8, D * 0.42) }; top = y + 8.5 + r;
  } else if (v === 2 || v === 3) {                                       // 钟楼 / 尖顶塔楼：从正面中间升起来
    const tw = Math.max(8, Math.min(11, W * 0.34)), z = D / 2 - tw / 2 - 0.5, th = v === 2 ? 20 : 15; b.push(0, y, z);
    ring(b, 'wall', stone, 0, 0, 0, tw, tw, th * 0.62); sides(b, tw, tw, len => { ribs(b, 'wall', stone, len, 0, th * 0.62 + 1, 2, 1.2, 0.5); pane(b, 'wall', P.slot, -len / 4, 1, 0.03, 1.4, th * 0.62 - 2); pane(b, 'wall', P.slot, len / 4, 1, 0.03, 1.4, th * 0.62 - 2); });
    slab(b, 'wall', P.stonePale, 0, th * 0.62, 0, tw + 1, 0.4, tw + 1, P.roofRib); const t2 = tw - 2.4; ring(b, 'wall', stone, 0, th * 0.62 + 0.4, 0, t2, t2, th);
    if (v === 2) { sides(b, t2, t2, () => { b.push(0, th * 0.82, 0.08, 0, Math.PI / 2); lathe(b, 'glow', P.clock, 0, 0, 0, [[2.3, 0], [0, 0]], 12); b.pop(); slabless(b, 'wall', P.iron, 0, th * 0.82 - 0.1, 0.12, 0.22, 1.9, 0.06); slabless(b, 'wall', P.iron, 0.6, th * 0.82 - 0.1, 0.12, 1.4, 0.2, 0.06); }, true);
      slab(b, 'wall', P.stonePale, 0, th, 0, t2 + 0.8, 0.4, t2 + 0.8, P.roofRib); ring(b, 'wall', stone, 0, th + 0.4, 0, t2 - 2, t2 - 2, th + 3.6); hip(b, 'wall', P.copper, 0, th + 3.6, 0, t2 - 1.4, t2 - 1.4, 4.2, 0, 0); top = y + th + 7.8; }
    else { hip(b, 'wall', P.copper, 0, th, 0, t2 + 0.6, t2 + 0.6, 11, 0, 0); lathe(b, 'glow', P.wash, 0, th + 11, 0, [[0.35, 0], [0.35, 0.8]], 4); top = y + th + 11; }
    beam(b, 'metal', P.steelDark, [0, top - y, 0], [0, top - y + 6, 0], 0.26, 0.26, 0.08, 0.08); b.pop(); top += 6;
    pad = { x: 0, y: y + 0.03, z: -D * 0.2, w: W - 4, d: Math.max(8, D - tw - 6) };
  } else if (v === 4) {                                                  // 石板斜顶，两头各一个小亭
    hip(b, 'wall', P.tileGrey, 0, y, 0, W - 1, D - 1, 3.4, W - 8, D - 8, ['wall', P.roof]); for (const s of [-1, 1]) { const x = s * (W / 2 - 3.2), z = D / 2 - 3.2; slab(b, 'wall', stone, x, y, z, 4.4, 3.6, 4.4, P.roofRib, 'wall'); hip(b, 'wall', P.copper, x, y + 3.6, z, 4.8, 4.8, 2.6, 0, 0); }
    pad = { x: 0, y: y + 3.43, z: 0, w: W - 9, d: D - 9 }; top = y + 6.2;
  } else { slab(b, 'wall', stone, 0, y, -D * 0.05, W * 0.5, 2.6, D * 0.4, P.roof, 'wall'); pad = { x: 0, y: y + 2.63, z: -D * 0.05, w: W * 0.5 - 1, d: D * 0.4 - 1 }; top = y + 2.6; }
  if (pad.w < 12 || pad.d < 8) { pad.w = Math.max(pad.w, Math.min(12, W - 3)); pad.d = Math.max(pad.d, Math.min(8, D - 3)); }
  const r = info(b, W + 1, D + 1, h + 1, pad, [{ x: -W / 2 - 0.5, y: bh / 2 + 0.6, z: 0, nx: -1, nz: 0, w: D, h: bh - 1.3 }, { x: W / 2 + 0.5, y: bh / 2 + 0.6, z: 0, nx: 1, nz: 0, w: D, h: bh - 1.3 }]); r.top = top; return r;
}

/* ================= 五、红砖仓库 ================= */
/** o.v：0 连排山墙的货栈、1 锯齿顶的厂房带一根砖烟囱、2 平顶的多层栈房，顶上一只大水箱。o.S：招牌集合（山墙上刷栈名）。 */
export function godown(b, P, R, w, d, floors = 3, o = {}) {
  const v = pickV(R, o, 3), W = w, D = d, h = floors * FLOOR + (v === 2 ? 0 : 1), brick = R() < 0.7 ? P.brickDark : P.brickRed, n = Math.max(1, Math.round(W / 11)), g = W / n;
  slab(b, 'wall', P.stoneDark, 0, 0, 0, W + 0.8, 1.4, D + 0.8); ring(b, 'wall', brick, 0, 1.4, 0, W, D, h);
  sides(b, W, D, (len, id) => { const m = id === 'f' || id === 'b' ? n : Math.max(1, Math.round(len / 9)); for (let i = 0; i <= m; i++) slabless(b, 'wall', brick, Math.max(-len / 2 + 0.5, Math.min(len / 2 - 0.5, -len / 2 + len * i / m)), 0, 0.3, 1.0, h + (v === 2 ? 0.9 : 0.2), 0.6);
    for (let i = 0; i < m; i++) { const x = -len / 2 + len * (i + 0.5) / m, bw = len / m; pane(b, 'wall', P.iron, x, 0.1, 0.04, Math.min(4, bw - 3), 3.6); slabless(b, 'wall', P.stonePale, x, 3.7, 0.12, Math.min(4.8, bw - 2.2), 0.5, 0.24); for (let f = 1; f < floors; f++) { pane(b, 'wall', P.slot, x, f * FLOOR + 1.9, 0.03, bw - 3.4, 1.3); if (R() < K.lit * 0.6) pane(b, 'glow', P.win, x, f * FLOOR + 1.95, 0.06, bw - 3.8, 1.2); } } });
  let pad;
  if (v === 0) { for (let i = 0; i < n; i++) { b.push(-W / 2 + (i + 0.5) * g, h, 0, Math.PI / 2); gable(b, 'wall', i % 2 ? P.tileGrey : P.roof, 0, 0, 0, D - 0.4, g, g * 0.26, ['wall', brick]); b.pop(); if (seen(b, 0, 1)) beam(b, 'metal', P.steelDark, [-W / 2 + (i + 0.5) * g, h + g * 0.26 - 0.5, D / 2 - 0.2], [-W / 2 + (i + 0.5) * g, h + g * 0.26 - 0.5, D / 2 + 1.6], 0.2); }
    const side = seen(b, 1, 0) ? 1 : -1; pad = { x: side * g / 4 + (n % 2 ? 0 : side * g / 2), y: h + g * 0.13 + 0.05, z: 0, w: D - 2, d: g * 0.5 / Math.cos(Math.atan(0.52)), pitch: Math.atan(0.52), dn: [side, 0], turn: Math.PI / 2 };
    if (o.S && seen(b, 0, 1)) o.S.paint(b, 0, h - 2.6, D / 2 + 0.05, Math.min(W * 0.6, 12)); }
  else if (v === 1) { const m = Math.max(2, Math.round(D / 7)), t = D / m; for (let i = 0; i < m; i++) { const z0 = -D / 2 + i * t, z1 = z0 + t, a = W / 2 - 0.2, o2 = [0, h, (z0 + z1) / 2]; quad(b, 'wall', P.roof, [-a, h, z1], [a, h, z1], [a, h + 2.6, z0 + 0.8], [-a, h + 2.6, z0 + 0.8], o2); quad(b, 'wall', P.slot, [-a, h, z0], [a, h, z0], [a, h + 2.6, z0 + 0.8], [-a, h + 2.6, z0 + 0.8], o2); for (const s of [-1, 1]) tris(b, 'wall', brick, [s * a, h, z0, s * a, h, z1, s * a, h + 2.6, z0 + 0.8], o2); }
    const cx = (R() < 0.5 ? -1 : 1) * (W / 2 + 3.2), cz = -D / 4; slab(b, 'wall', P.stoneDark, cx, 0, cz, 4.4, 3, 4.4); lathe(b, 'wall', brick, cx, 3, cz, [[1.7, 0], [1.05, 24], [1.3, 24], [1.3, 25.2], [0.8, 25.2]], 8); lathe(b, 'wall', P.iron, cx, 21, cz, [[1.2, 0], [1.14, 1.2]], 8);
    pad = { x: 0, y: h + 1.35, z: (m % 2 ? 0 : t / 2) + 0.4, w: W - 2, d: Math.hypot(t - 0.8, 2.6), pitch: Math.atan(2.6 / (t - 0.8)), dn: [0, 1] }; }
  else { const q = flatRoof(b, P, R, W, D, h, { side: brick, gear: 1 }); pad = q; if (o.S && seen(b, 0, 1)) o.S.paint(b, 0, h - 3.2, D / 2 + 0.05, Math.min(W * 0.6, 12)); }
  const r = info(b, W, D, h, pad, [{ x: -W / 2, y: h / 2 + 1, z: 0, nx: -1, nz: 0, w: D, h: h - 4 }, { x: W / 2, y: h / 2 + 1, z: 0, nx: 1, nz: 0, w: D, h: h - 4 }, { x: 0, y: h / 2 + 2, z: D / 2, nx: 0, nz: 1, w: W, h: h - 5 }]); r.top = h + 3; return r;
}

/** 线外的房子：一个盒子加一个坡顶，全黑的剪影。 */
export function outerRow(b, P, R, w, d, floors = 2) { const h = floors * FLOOR; ring(b, 'wall', P.outerWall, 0, 0, 0, w, d, h); if (R() < 0.7) gable(b, 'wall', R() < 0.5 ? P.outerA : P.outerB, 0, h, 0, w, d + 0.6, d * 0.28, ['wall', P.outerWall]); else deck(b, 'wall', P.outerA, 0, h, 0, w, d); }
