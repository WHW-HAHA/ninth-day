// 第九日 · 游隼（武装直升机）美洲型（C-288）：主页精细版（src/portal/make/owl_us_v1.py）的低面数版本。参数文件 unit.owl.us.json。入口在 owl-arsenal.js 的 OWL。
// 坐标是游戏里的（精细版停在地上，整体高 1.6）。骨头和挂点的名字游戏在用，说明见 owl-arsenal.js 开头。v.lite：远处用的简化版，骨头一样多、次序一样。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { armour, disc, finish, heavy, mm, occludeKeeping, quad, slab, slash, soot, stencil } from './arsenal-kit.js';
import { blur, shell } from './owl-arsenal.js';

const S = [-1, 1], PI = Math.PI, RIM = 0.89, CANT = 44 / 180 * PI;      // RIM：桨盘虚影从半径的几成画起（同亚洲型）；CANT：燕尾每片往外倒多少

/** 地上的影子：机身、短翼、燕尾的俯视轮廓，一块一块不重叠的暗色（特效层 0，全取中间最实的那一点，所以边是硬的）。做法同 owl-cn.js。 */
function ground(k, W, a) {
  const face = (...P) => { for (const t of [[0, 1, 2], [0, 2, 3]]) k.fxTri(t.map(i => [P[i][0], 0.045, P[i][1]]), t.map(() => [0, 0]), 0, [a]); }, R = [[-7.7, 0.25], [-3.6, 0.5], [-2.6, 1.3], [1, 1.3], [1.06, 1.02], [4.2, 1.02], [5.86, 0.3]];
  for (let i = 0; i + 1 < R.length; i++) { const [z, x] = R[i], [v, u] = R[i + 1]; face([-x, z], [-u, v], [u, v], [x, z]); }
  for (const s of S) { face([s * 1.3, 1], [s * 1.3, -0.75], [s * W, -0.6], [s * W, 0.9]); face([s * 0.25, -6.6], [s * 0.25, -7.7], [s * 1.35, -8.3], [s * 1.35, -7.7]); }
}

/**
 * 串列两级座舱的窄机身：前舱低、后舱高，各压一块厚顶甲，像两级台阶；背上一块喷机号的背甲；两台发动机装在外挂的方短舱里，撑出肩膀；细长的尾梁，尾端两片往外倒的厚板，俯视是一只燕尾，没有尾桨、没有平尾；固定的主起落架。
 * 旋翼五片，直径 13.8 米，和全长差不多（用户 12-30：「直升机终究要能飞起来」）。和精细版有意不同的：短翼的弦从 1.25 加到 1.8、四联方管放大到 0.84 × 0.8（都照规格单 2.5 节）；炮座从机腹挪到机头下，炮口伸出机头 0.45 米；背甲加宽到 1.5 米，机号放大；机腹多一只大探照灯；多一圈队伍识别带。
 */
export function owlUs(p, { team, lite: thin }) {
  const k = new Kit(), lite = !!thin, bevel = lite ? 0 : 0.06, W = p.wing, top = [p.hull, p.edge, p.hullDark], mid = [p.deck, p.hullDark, p.deep]; k.bone('ground', 'root', 0, 0, 0); k.bone('body', 'root', 0, 0, 0);
  const face = (cls, col, a, b, c, d, n) => quad(k, cls, col, a, b, c, d, n);
  // 机身：近黑的平底浴盆，上面是直立的侧甲；前面收成凿形的机头；后面收进细长的尾梁
  const HW = 0.72, BACK = 0.35, main = [[0.45, -0.75], [HW, -0.47], [HW, BACK]], root = [[0.36, -0.3], [0.5, -0.12], [0.44, 0.58]], tip = [[0.14, 0.14], [0.23, 0.24], [0.2, 0.6]], H = [p.dark, p.hullDark, p.deck, p.dark];
  shell(k, [[-7.9, ...tip], [-3.6, ...root], [-2.6, ...main], [4.4, ...main], [5.3, [0.3, -0.55], [0.44, -0.4], [0.42, 0.1]]], [[p.deep, p.hullDark, p.deck, null], [p.deep, p.hullDark, p.deck, p.deep], H, H], { front: p.dark, back: p.deep });
  face('paint', p.deck, [-0.42, 0.12, 5.3], [0.42, 0.12, 5.3], [0.2, -0.02, 5.86], [-0.2, -0.02, 5.86], [0, 1, 0]); face('paint', p.hullDark, [-0.2, -0.02, 5.86], [0.2, -0.02, 5.86], [0.2, -0.16, 5.86], [-0.2, -0.16, 5.86], [0, 0, 1]); face('dark', C.pitch, [-0.2, -0.16, 5.85], [0.2, -0.16, 5.85], [0.38, -0.5, 5.31], [-0.38, -0.5, 5.31], [0, -0.5, 1]);      // 鼻盖，下面压一只多面窗
  for (const s of S) {
    face('paint', p.hullDark, [s * 0.42, 0.12, 5.3], [s * 0.2, -0.02, 5.86], [s * 0.2, -0.16, 5.86], [s * 0.42, -0.2, 5.3], [s, 0, 0]);
    // 侧甲：一整条厚板鼓在机身外面，前头往里收
    const X = 1.02, a = -0.65, b = -0.06; face('paint', p.hullDark, [s * X, a, -0.5], [s * X, a, 4.2], [s * X, b, 4.2], [s * X, b, -0.5], [s, 0, 0]); face('paint', p.deck, [s * X, b, -0.5], [s * X, b, 4.2], [s * 0.7, b + 0.1, 4.2], [s * 0.7, b + 0.1, -0.5], [0, 1, 0]); face('paint', p.hullDark, [s * X, a, 4.2], [s * 0.5, a + 0.14, 5.0], [s * 0.5, b - 0.08, 5.0], [s * X, b, 4.2], [s, 0, 0.8]); face('paint', p.deck, [s * X, b, 4.2], [s * 0.5, b - 0.08, 5.0], [s * 0.5, b + 0.1, 4.6], [s * 0.7, b + 0.1, 4.2], [0, 1, 0]);
  }
  // 座舱：前低后高，两圈窗缝，两块厚顶甲，后一块上有白斜条
  const FY = 0.72, RY = 1.06, sideWin = (s, x, y0, y1, z0, z1) => face('dark', C.pitch, [s * x, y0, z0], [s * x, y0, z1], [s * x, y1, z1], [s * x, y1, z0], [s, 0, 0]);
  for (const s of S) { sideWin(s, 0.64, BACK, FY, 3.05, 4.45); face('dark', C.pitch, [s * 0.64, BACK, 4.45], [s * 0.4, 0.16, 5.2], [s * 0.4, 0.16, 5.2], [s * 0.64, FY, 4.45], [s, 0.4, 0.4]); sideWin(s, 0.64, BACK, RY, 1.4, 3.05); if (!lite) for (const z of [2.12, 2.9]) face('paint', p.hullDark, [s * 0.655, BACK, z], [s * 0.655, BACK, z + 0.12], [s * 0.655, RY, z + 0.12], [s * 0.655, RY, z], [s, 0, 0]); }
  face('dark', C.pitch, [-0.4, 0.16, 5.2], [0.4, 0.16, 5.2], [0.64, FY, 4.45], [-0.64, FY, 4.45], [0, 1, 1]); face('dark', C.pitch, [-0.64, FY, 3.05], [0.64, FY, 3.05], [0.64, RY, 3.05], [-0.64, RY, 3.05], [0, 0, 1]);
  armour(k, top, [[-0.72, 0.9, 3.0], [0.72, 0.9, 3.0], [0.72, 0.9, 4.46], [0.46, 0.9, 4.74], [-0.46, 0.9, 4.74], [-0.72, 0.9, 4.46]], 0.2, { skip: [0] }); if (!lite) face('paint', p.hullDark, [-0.05, 0.71, 4.72], [0.05, 0.71, 4.72], [0.05, 0.18, 5.22], [-0.05, 0.18, 5.22], [0, 1, 1]);
  const roof = [[-0.74, 1.14], [0.74, 1.14], [0.74, 3.24], [-0.74, 3.24]]; armour(k, top, roof.map(([x, z]) => [x, 1.26, z]), 0.22, { bevel });
  slash(k, p.bone, [0, 2.24], 0.8, [[roof.map(([x, z]) => [x * 0.9, z < 2 ? z + 0.08 : z - 0.08]), 1.26]]);
  // 减速器的脊和背甲（喷机号）；两台发动机挂在机身外两侧，各一只方短舱
  const DECK = 1.2, DW = 0.75; for (const s of S) face('paint', p.deep, [s * 0.5, BACK, -2.6], [s * 0.5, BACK, 1.2], [s * 0.5, 1.06, 1.2], [s * 0.5, 1.06, -2.6], [s, 0, 0]); face('paint', p.deep, [-0.5, 1.08, -2.6], [0.5, 1.08, -2.6], [0.3, 0.6, -3.9], [-0.3, 0.6, -3.9], [0, 1, -0.4]); if (!lite) for (const s of S) face('paint', p.deep, [s * 0.5, BACK, -2.6], [s * 0.5, 1.08, -2.6], [s * 0.3, 0.6, -3.9], [s * 0.3, 0.5, -3.9], [s, 0, -0.4]);
  armour(k, top, [[-DW, DECK, -2.72], [DW, DECK, -2.72], [DW, DECK, 1.02], [-DW, DECK, 1.02]], 0.2, { bevel, skip: lite ? [2] : [] });
  stencil(k, p.no, [0, DECK + 0.012, -1.72], [-1, 0, 0], [0, 0, 1], p.numH, { col: p.bone });
  for (const s of S) {
    shell(k, [[-2.5, [0.3, -0.36], [0.46, -0.24], [0.46, 0.24], [0.3, 0.38]], [1.0, [0.3, -0.36], [0.46, -0.24], [0.46, 0.24], [0.3, 0.38]]].map(([z, ...h]) => [z, ...h.map(([x, y]) => [x, y + 0.5])]), [p.deep, p.hullDark, p.deck, p.deck, p.deep], { x: s * 1.14, hide: -s, front: p.dark, back: p.dark });
    if (!lite) { disc(k, 'dark', C.pitch, s * 1.16, 0.5, 1.012, 0.28, 6, 'z', 1); disc(k, 'dark', C.pitch, s * 1.16, 0.5, -2.512, 0.26, 6, 'z', -1); for (const z of [-0.66, 0.62]) { const x = s * 1.614, i = s * 1.45; face('paint', C.pitch, [x, 0.26, z], [x, 0.26, z + 0.07], [x, 0.752, z + 0.07], [x, 0.752, z], [s, 0, 0]); face('paint', C.pitch, [x, 0.752, z], [x, 0.752, z + 0.07], [i, 0.892, z + 0.07], [i, 0.892, z], [s, 1, 0]); } stencil(k, p.no, [s * 1.614, 0.5, 0.0], [0, 0, -s], [0, 1, 0], 0.42, { col: p.bone }); }
  }
  // 平直的厚短翼、翼尖挂轨和弹、里面一只四联方管、外面一只火箭筒
  const wy = 0.12, out = {};
  for (const s of S) {
    const T = [[0.7, 1.05], [W - 0.2, 0.9], [W - 0.2, -0.75], [0.7, -0.75]]; armour(k, mid, T.map(([x, z]) => [s * x, wy, z]), 0.36, { bevel, skip: [3] }); slash(k, p.bone, [s * 1.72 + 0.14, 0.06], p.slash, [[T.map(([x, z]) => [s * (x < 1 ? 1.04 : x - 0.06), z > 0 ? z - 0.06 : z + 0.06]), wy]]);
    slab(k, 'paint', [p.hull, p.hullDark], s * (W - 0.1), -0.2, 0.05, 0.2, 0.36, 2.1, lite ? (s > 0 ? 'urf' : 'ulf') : s > 0 ? 'urfb' : 'ulfb');
    const X = 1.5, w = 0.84; slab(k, 'paint', [p.deck, p.hullDark], s * X, -1.14, 0.2, w, 0.8, 2.2, lite ? 'ulrf' : 'ulrfb'); out[s] = mm([s * X, -0.74, 1.35]);
    if (lite) face('dark', C.pitch, [s * X - 0.32, -1.04, 1.312], [s * X + 0.32, -1.04, 1.312], [s * X + 0.32, -0.44, 1.312], [s * X - 0.32, -0.44, 1.312], [0, 0, 1]); else for (const x of S) for (const y of S) { const cx = s * X + x * 0.19, cy = -0.74 + y * 0.18; face('dark', C.pitch, [cx - 0.14, cy - 0.13, 1.312], [cx + 0.14, cy - 0.13, 1.312], [cx + 0.14, cy + 0.13, 1.312], [cx - 0.14, cy + 0.13, 1.312], [0, 0, 1]); }
    k.push(s * 2.3, -0.66, -0.75, 0, PI / 2).lathe('paint', lite ? [p.hullDark, p.dark] : [p.deep, p.hullDark, p.deck, p.dark], lite ? [[0.27, 0], [0.27, 1.9], [0, 1.92]] : [[0.17, 0], [0.27, 0.16], [0.27, 1.75], [0.2, 1.95], [0, 1.9]], lite ? 5 : 6, { flat: true }).pop();
    face('glow', p.amber, [s * (W - 0.17), -0.08, -1.012], [s * (W - 0.03), -0.08, -1.012], [s * (W - 0.03), 0.05, -1.012], [s * (W - 0.17), 0.05, -1.012], [0, 0, -1]); k.halo(p.amber, p.lampHalo, s * (W - 0.1), 0.02, -1.05, 0.28, 0.0015);
    // 固定的主起落架：拖臂和宽轮，拖臂根上一只小灯
    const wx = 1.5, wh = 0.17, r = 0.44; disc(k, 'dark', C.rubber, s * (wx + wh), -1.16, 2.9, r, lite ? 6 : 8, 'x', s); for (const d of S) face('dark', C.rubber, [s * (wx - wh), -1.16 + r * 0.7, 2.9 + d * r * 0.7], [s * (wx + wh), -1.16 + r * 0.7, 2.9 + d * r * 0.7], [s * (wx + wh), -1.16 - r * 0.7, 2.9 + d * r * 0.7], [s * (wx - wh), -1.16 - r * 0.7, 2.9 + d * r * 0.7], [0, 0, d]); face('dark', C.rubber, [s * (wx - wh), -1.16 + r * 0.7, 2.6], [s * (wx + wh), -1.16 + r * 0.7, 2.6], [s * (wx + wh), -1.16 + r * 0.7, 3.2], [s * (wx - wh), -1.16 + r * 0.7, 3.2], [0, 1, 0]);
    if (!lite) disc(k, 'dark', p.gun, s * (wx + wh + 0.012), -1.16, 2.9, 0.22, 6, 'x', s);
    k.tube('dark', p.gun, [s * 0.9, -0.5, 3.8], [s * (wx - wh), -1.12, 2.92], 0.13, 0.11, 4); face('glow', p.lamp, [s * 1.0 - 0.14, -0.78, 4.12], [s * 1.0 + 0.14, -0.78, 4.12], [s * 1.0 + 0.14, -0.65, 4.14], [s * 1.0 - 0.14, -0.65, 4.14], [0, 0, 1]); if (!lite) slab(k, 'dark', p.gun, s * 1.0, -0.8, 4.0, 0.36, 0.2, 0.22, 'ulr'); k.halo(p.lamp, p.lampHalo, s * 1.0, -0.71, 4.2, 0.34, 0.002);
  }
  // 尾梁：识别带；燕尾：两片往外倒的厚板，每片两只嵌在里面的小风扇。两片各挂在 ductL / ductR 上，动画给它们俯仰，像全动的尾翼
  { const z1 = -4.75, z0 = z1 - 0.24 * p.teamArea, at = z => { const t = (z + 7.9) / 4.3; return [0, 1, 2].map(i => [0, 1].map(j => tip[i][j] + (root[i][j] - tip[i][j]) * t + 0.014)); }, a = at(z0), b = at(z1); for (const s of S) face('paint', team, [s * a[1][0], a[1][1], z0], [s * b[1][0], b[1][1], z1], [s * b[2][0], b[2][1], z1], [s * a[2][0], a[2][1], z0], [s, 0.3, 0]); face('paint', team, [-a[2][0], a[2][1], z0], [a[2][0], a[2][1], z0], [b[2][0], b[2][1], z1], [-b[2][0], b[2][1], z1], [0, 1, 0]); }
  for (const s of S) {
    const d = [s * Math.sin(CANT), Math.cos(CANT)], n = [-s * Math.cos(CANT), Math.sin(CANT)], th = 0.26, P = (u, z, o = 0) => [s * 0.14 + d[0] * u + n[0] * o, 0.46 + d[1] * u + n[1] * o, z];      // d 沿板往上，n 朝里朝上（从上面看得见的那一面）
    k.bone(s < 0 ? 'ductL' : 'ductR', 'body', s * 0.14, 0.46, -7.2);
    armour(k, [p.hull, p.edge, p.hullDark], [[0, -6.5], [1.45, -7.5], [1.8, -7.74], [1.8, -8.16], [1.62, -8.3], [0, -7.75]].map(([u, z]) => P(u, z, th / 2)), [-n[0] * th, -n[1] * th, 0], { back: true, bevel: lite ? 0 : 0.05, skip: [5] });
    for (const [u, z, r] of lite ? [[0.68, -7.45, 0.33]] : [[0.68, -7.45, 0.33], [1.33, -7.83, 0.24]]) { const q = Array.from({ length: 6 }, (_, i) => P(u + Math.cos(i * PI / 3) * r, z + Math.sin(i * PI / 3) * r, th / 2 + 0.012)); face('dark', C.pitch, q[0], q[1], q[2], q[3], [n[0], n[1], 0]); face('dark', C.pitch, q[3], q[4], q[5], q[0], [n[0], n[1], 0]); if (!lite) for (const e of [0.6, 2.17]) { const c = Math.cos(e), f = Math.sin(e), g = 0.05; face('dark', p.steel, P(u + c * r - f * g, z + f * r + c * g, th / 2 + 0.02), P(u + c * r + f * g, z + f * r - c * g, th / 2 + 0.02), P(u - c * r + f * g, z - f * r - c * g, th / 2 + 0.02), P(u - c * r - f * g, z - f * r + c * g, th / 2 + 0.02), [n[0], n[1], 0]); } }
    face('paint', team, P(0.35, -7.72, th / 2 + 0.012), P(1.5, -8.12, th / 2 + 0.012), P(1.5, -8.22, th / 2 + 0.012), P(0.35, -7.83, th / 2 + 0.012), [n[0], n[1], 0]); k.on('body');
  }
  slab(k, 'dark', p.dark, 0, 0.6, -7.3, 0.26, 0.14, 0.36, 'ulrfb'); slab(k, 'glowS', p.amber, 0, 0.74, -7.3, 0.18, 0.16, 0.2, lite ? 'ufb' : 'ulrfb'); k.halo(p.amber, p.lampHalo, 0, 0.82, -7.3, 0.42, 0.0022);
  if (!lite) { armour(k, [p.deep, p.deep, p.deep], [[0.09, 0.16, -6.9], [0.09, 0.16, -7.5], [0.09, -1.34, -7.7], [0.09, -1.34, -7.5]], [-0.18, 0, 0], { back: true, skip: [0, 2] }); for (const s of S) disc(k, 'dark', C.rubber, s * 0.12, -1.38, -7.6, 0.22, 6, 'x', s); }      // 尾轮的腿
  // 主旋翼：桨毂贴着一块八边扁盖，五片桨叶，往上锥 2 度；桨尖一道窄白环，夜里靠它看出旋翼有多大。rotorR 是桨毂下面反着转的倾斜盘
  const HUB = 1.7, HZ = 0.5, n = lite ? 6 : 8; k.push(0, 0, HZ).lathe('paint', p.hullDark, [[0.6, DECK - 0.1], [0.34, HUB]], n, { flat: true }).pop();
  k.bone('rotorR', 'body', 0, HUB - 0.2, HZ); k.push(0, HUB - 0.2, HZ).lathe('dark', p.steel, [[0.48, 0], [0.48, 0.1], [0.3, 0.12]], 5, { flat: true }).pop(); k.on('body');
  k.bone('rotorL', 'body', 0, HUB, HZ); k.push(0, HUB, HZ).lathe('dark', lite ? [p.dark, p.deck] : [p.dark, p.gun, p.hullDark, p.deck], lite ? [[0.5, 0], [0.5, 0.34], [0, 0.4]] : [[0.44, 0], [0.44, 0.24], [0.58, 0.26], [0.56, 0.42], [0, 0.48]], n, { flat: true }).pop();
  for (let i = 0; i < 5; i++) { k.push(0, HUB + 0.12, HZ, i * PI * 2 / 5 + 0.55); const c = p.chord / 2, r = p.rotor, dy = (r - 0.9) * 0.035, f = (z, x, y) => [x, y + Math.max(0, z - 0.9) / (r - 0.9) * dy, z], q = (z0, z1, a, b, h, col, cls = 'dark', cut = 0) => face(cls, col, f(z0, -a, h), f(z0, a, h), f(z1, b, h), f(z1, -b + cut, h), [0, 1, 0]);
    if (!lite) { q(0.36, 1.1, 0.16, 0.16, 0.1, p.gun); for (const s of S) face('dark', p.dark, f(1.1, s * c, -0.07), f(r, s * c * 0.7, -0.07), f(r, s * c * 0.7, 0.05), f(1.1, s * c, 0.05), [s, 0, 0]); } q(lite ? 0.36 : 1.0, r, c, c * 0.8, 0.05, p.blade); if (!lite) q(r - 0.62, r - 0.4, c * 0.8, c * 0.8, 0.065, p.bone, 'conc'); k.pop(); }
  k.on('body'); k.push(0, 0, HZ); blur(k, p.blur, HUB + 0.32, p.rotor, p.rotor * RIM, 10); k.pop();
  // 机头下的方炮座和炮
  const gy = -0.98, gz = 3.7, end = p.gunTip; k.bone('gun', 'body', 0, -0.78, gz); slab(k, 'dark', [p.gun, p.dark], 0, -1.2, gz, 0.6, 0.48, 0.94, lite ? 'lrfb' : 'ulrfb'); if (!lite) slab(k, 'dark', p.gun, 0.38, -1.14, gz - 0.16, 0.18, 0.32, 0.5, 'urfb');
  { const L = end - (gz + 0.46), g = p.gunThick; k.push(0, gy, gz + 0.46, 0, PI / 2).lathe('metal', lite ? [p.gun] : [p.gun, p.steel, p.gun, p.gun, C.pitch], (lite ? [[0.12, 0], [0.1, L]] : [[0.14, 0], [0.09, 0.4], [0.09, L - 0.3], [0.125, L - 0.28], [0.125, L], [0, L - 0.06]]).map(([r, y]) => [r * g, y]), lite ? 4 : 6).pop(); } k.on('body');
  // 机腹的大探照灯、光柱（起点和旧的一样，动画按它算）、地上的影子
  if (!lite) k.push(0, -0.86, 1.25, 0, 1.05).lathe('dark', p.gun, [[0.3, -0.2], [0.36, 0.22]], 6, { flat: true }).lathe('glow', p.beam, [[0.33, 0.2], [0, 0.22]], 6).pop();
  k.bone('beam', 'root', 0, -0.8, 1.15); k.shaft(p.beam, p.beamShaft, [0, -0.8, 1.15], [0, -1.8, 1.15], 0.14, 1, 8); k.on('ground'); ground(k, W, p.shadow); k.pool(p.beam, p.beamPool, 0, 2.2, 4.4, 4.4); k.on('body');
  soot(k, p.ash, -0.1, -1.15, p.ashK, ['body', 'gun'], [p.bone]);
  heavy(k, { white: p.bone, name: '游隼·美洲型' + (lite ? '·远档' : ''), apart: ['rotorL', 'rotorR'], limit: { flat: 0.58, stout: 0.3, white: [0.065, 0.15], small: 12 + 36 /* 白的占比把旋翼也算进轮廓；36 片是贴在面上的颜色和圆片：八只发射管口、四只小风扇和它们的桨叶、短舱板缝、窗柱、轮盘、灯 */ } });
  return finish(occludeKeeping(k, 0.18, [p.bone, p.hull, p.deck, p.hullDark]), { at: { muzzle: mm([0, gy + 0.78, end + 0.04 - gz]), podL: out[-1], podR: out[1] } });
}
