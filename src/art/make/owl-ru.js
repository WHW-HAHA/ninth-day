// 第九日 · 游隼（武装直升机）欧洲型（C-294）：主页精细版（src/portal/make/owl_eu.py）的低面数版本。参数文件 unit.owl.ru.json。入口在 owl-arsenal.js 的 OWL。
// 坐标是游戏里的（精细版停在地上，整体高 1.6）。骨头和挂点的名字游戏在用，说明见 owl-arsenal.js 开头。v.lite：远处用的简化版，骨头一样多、次序一样。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { armour, disc, finish, heavy, mm, occludeKeeping, quad, slab, slash, soot, stencil } from './arsenal-kit.js';
import { belly, blur, groundShadow, shell } from './owl-arsenal.js';

const S = [-1, 1], PI = Math.PI, RIM = 0.92;      // RIM：桨盘虚影从半径的几成画起。两层各一圈，圈收得比另两型窄，半透明的面积不比旧模型多
/** 地上影子的轮廓：机身、短翼、平尾和端板。 */
const SHADE = [[-6.8, 0.28], [-1.4, 0.68], [0.5, 0.68], [1.2, 1.12], [3.9, 1.12], [5.5, 0.6]], shade = W => S.flatMap(s => [[[s * 0.68, 1], [s * 0.68, -1.1], [s * W, -1.25], [s * W, 0.75]], [[s * 0.34, -5.6], [s * 0.28, -6.75], [s * 2.1, -7], [s * 2.1, -5.6]]]);

/**
 * 并排座舱的宽头，后面收腰，一路收到尾；座舱顶上一块厚顶甲压着一圈窗缝；肩上两台八边的发动机短舱夹着一块喷机号的背甲；
 * 一根粗桅杆托着上下两层旋翼，各三片、反着转、直径 13.2 米（机身全长 12.6 米；用户 12-30：「直升机终究要能飞起来」），所以没有尾桨；一道平尾两头各立一片厚端板。
 * 和精细版有意不同的：短翼的弦 1.4 加到 1.8 以上、火箭筒直径 0.64 加到 0.84、六根导弹管加粗、并成一块（规格单 2.5 节），火箭筒因此往外挪 0.25 让开主轮；端板往外倒 17 度，从上面看得见；
 * 机炮往外挪 0.2、炮管加长 0.6，炮口的前后和高低同旧模型；背甲加宽，机号放大；座舱顶多一道白斜条，机腹多一只大探照灯，多一圈队伍识别带。
 */
export function owlRu(p, { team, lite: thin }) {
  const k = new Kit(), lite = !!thin, bevel = lite ? 0 : 0.06, W = p.wing, top = [p.hull, p.edge, p.hullDark]; k.bone('ground', 'root', 0, 0, 0); k.bone('body', 'root', 0, 0, 0);
  const face = (cls, col, a, b, c, d, n) => quad(k, cls, col, a, b, c, d, n);
  // 机身：下沿一圈近黑的浴盆，上面冷灰；座舱段最宽，后面收腰。机背比顶甲、背甲、短翼暗一档，从上面看是一级一级叠起来的
  const cab = [[0.7, -0.8], [1.05, -0.42], [1.05, 0.33], [0.8, 0.55]], mid = [[0.38, -0.8], [0.68, -0.45], [0.68, 0.3], [0.48, 0.55]], end = [[0.2, 0.12], [0.28, 0.22], [0.28, 0.56], [0.2, 0.66]], nose = [[0.42, -0.58], [0.6, -0.46], [0.6, -0.14], [0.46, -0.02]], H = [p.dark, p.hullDark, p.hullDark, p.hullDark, p.dark];
  shell(k, [[-6.8, ...end], [-1.4, ...mid], [0.5, ...mid], [1.2, ...cab], [3.9, ...cab], [5.5, ...nose]], [H, H, H, H, [p.dark, p.hullDark, p.hull, p.hull, p.dark]], { front: p.dark, back: p.deep });
  if (!lite) face('dark', C.pitch, [-0.42, -0.4, 5.512], [0.42, -0.4, 5.512], [0.42, -0.22, 5.512], [-0.42, -0.22, 5.512], [0, 0, 1]);      // 机头尖上一道不发光的观察窗
  for (const s of S) {
    // 座舱两侧的厚甲板，中间一道缝，前半块喷机号
    const X = s * 1.12; armour(k, [p.hullDark, p.hullDark, p.hull], [[X, -0.42, 1.26], [X, -0.42, 3.84], [X, 0.33, 3.84], [X, 0.33, 1.26]], [-s * 0.2, 0, 0], { skip: [0] });
    if (!lite) { face('paint', C.pitch, [X + s * 0.01, -0.42, 2.2], [X + s * 0.01, -0.42, 2.26], [X + s * 0.01, 0.33, 2.26], [X + s * 0.01, 0.33, 2.2], [s, 0, 0]); stencil(k, p.no, [X + s * 0.012, -0.04, 3.05], [0, 0, -s], [0, 1, 0], 0.5, { col: p.bone }); }
  }
  // 座舱：一圈窗缝，风挡是一整面斜板，中间一根立柱，下沿一条防弹板；上面压一整块厚顶甲
  for (const s of S) { face('dark', C.pitch, [s * 0.92, 0.42, 1.3], [s * 0.92, 0.42, 3.75], [s * 0.92, 0.94, 3.75], [s * 0.92, 0.94, 1.3], [s, 0, 0]); face('dark', C.pitch, [s * 0.92, 0.42, 3.75], [s * 0.62, 0.2, 4.8], [s * 0.92, 0.94, 3.75], [s * 0.92, 0.94, 3.75], [s, 0, 0.3]); }
  { const g = (x, t, n = 0.02) => [x * (0.92 - 0.3 * t), 0.94 - 0.74 * t + n, 3.75 + 1.05 * t + n], pane = (col, x0, x1, t0, t1, n, cls = 'paint') => face(cls, col, g(x0, t0, n), g(x1, t0, n), g(x1, t1, n), g(x0, t1, n), [0, 1, 0.7]); pane(C.pitch, -1, 1, 0, 1, 0, 'dark'); pane(p.hull, -1, 1, 0.8, 1.02, 0.03); if (!lite) { pane(p.hull, -0.08, 0.08, 0, 0.82, 0.03); for (const s of S) pane(p.hull, s * 0.9, s * 1.01, 0, 0.82, 0.02); } }
  if (!lite) for (const s of S) for (const z of [1.3, 2.5, 3.66]) face('paint', p.hullDark, [s * 0.935, 0.42, z], [s * 0.935, 0.42, z + 0.1], [s * 0.935, 0.94, z + 0.1], [s * 0.935, 0.94, z], [s, 0, 0]);
  face('paint', p.hullDark, [-0.92, 0.5, 1.3], [0.92, 0.5, 1.3], [0.92, 0.94, 1.3], [-0.92, 0.94, 1.3], [0, 0, -1]);
  const roof = [[-1, 1.2], [1, 1.2], [1, 3.6], [0.72, 3.95], [-0.72, 3.95], [-1, 3.6]], BROW = 1.12; armour(k, top, roof.map(([x, z]) => [x, BROW, z]), 0.2, { bevel }); slash(k, p.bone, [0, 2.6], 0.7, [[roof.map(([x, z]) => [x * 0.93, z < 2 ? z + 0.07 : z - 0.07]), BROW]]);
  // 减速器的脊、背甲（喷机号）、两台八边短舱：前面进气口，后面排气管往外撇
  const DECK = 1.2, DW = 0.8; slab(k, 'paint', p.deep, 0, 0.5, -0.8, 1.1, 0.62, 3.7, lite ? 'lrb' : 'lrfb'); armour(k, top, [[-DW, DECK, -2.7], [DW, DECK, -2.7], [DW, DECK, 1.1], [-DW, DECK, 1.1]], 0.18, { bevel, skip: lite ? [2] : [] });
  stencil(k, p.no, [0, DECK + 0.012, -1.62], [-1, 0, 0], [0, 0, 1], p.numH, { col: p.bone });
  for (const s of S) {
    const o = r => [[r * 0.414, -r], [r, -r * 0.414], [r, r * 0.414], [r * 0.414, r]].map(([x, y]) => [x, y + 0.7]), N = [p.deep, p.hullDark, p.hull, p.hull, p.deep]; shell(k, lite ? [[-2.3, ...o(0.36)], [0.8, ...o(0.36)]] : [[-2.3, ...o(0.36)], [0.62, ...o(0.36)], [0.86, ...o(0.29)]], N, { x: s * 0.94, hide: -s, front: p.dark, back: p.dark });
    if (!lite) { disc(k, 'dark', C.pitch, s * 0.94, 0.7, 0.872, 0.24, 6, 'z', 1); }
    k.tube('dark', p.gun, [s * 1.0, 0.72, -2.1], [s * 1.36, 0.78, -2.64], 0.26, 0.26, lite ? 5 : 6, true, C.pitch);
  }
  // 厚短翼、翼尖长舱、火箭筒、两排三根的导弹管
  const wy = x => 0.18 - (Math.abs(x) - 0.58) * 0.07, xt = W - 0.34, out = {};
  for (const s of S) {
    const T = [[0.6, 1.0], [xt, 0.7], [xt, -1.1], [0.6, -1.1]]; armour(k, [p.hull, p.edge, p.hullDark], T.map(([x, z]) => [s * x, wy(x), z]), 0.35, { bevel, skip: [1, 3] }); slash(k, p.bone, [s * 2 + 0.1, -0.2], p.slash, [[T.map(([x, z]) => [s * (x < 1 ? 0.72 : x - 0.04), z > 0 ? z - 0.06 : z + 0.06]), wy]]);
    shell(k, [[-1.25, [0.19, -0.44], [0.19, 0.06]], [0.7, [0.19, -0.44], [0.19, 0.06]], [1.3, [0.08, -0.29], [0.08, -0.09]]], [p.hullDark, p.hull, p.deep], { x: s * (W - 0.19), front: p.dark, back: p.dark });
    const X = 1.95, Y = -0.8, R = 0.42, z0 = -1.15, L = 2.35; out[s] = mm([s * X, Y, z0 + L + 0.05]); k.push(s * X, Y, z0, 0, PI / 2).lathe('paint', lite ? [p.hullDark, p.dark] : [p.deep, p.hull, C.pitch], lite ? [[R, 0], [R, L], [0, L]] : [[0.28, 0], [R, 0.16], [R, L], [0, L - 0.01]], lite ? 6 : 8, { flat: true }).pop();
    if (!lite) for (let i = 0; i < 4; i++) { const a = i * PI / 2 + PI / 4, q = 0.2, x = s * X + Math.cos(a) * q, y = Y + Math.sin(a) * q, e = 0.11, z = z0 + L + 0.012; face('dark', p.steel, [x - e, y, z], [x, y - e, z], [x + e, y, z], [x, y + e, z], [0, 0, 1]); }
    const M = 2.79, my = -0.48; slab(k, 'dark', p.gun, s * X, -0.42, 0, 0.3, 0.2, 1.1, 'lrf'); slab(k, 'dark', p.gun, s * M, my, -0.1, 0.8, 0.14, 1.2, lite ? 'lrf' : 'lrfb');
    slab(k, 'paint', [p.hull, p.hullDark], s * M, my - 0.54, 0, 0.8, 0.54, 2.0, lite ? 'ulrf' : 'ulrfb'); if (!lite) { face('paint', C.pitch, [s * (M + 0.412), my - 0.3, -1], [s * (M + 0.412), my - 0.3, 1], [s * (M + 0.412), my - 0.24, 1], [s * (M + 0.412), my - 0.24, -1], [s, 0, 0]); for (const i of [-1, 0, 1]) for (const j of [0, 1]) { const x = s * M + i * 0.26, y = my - 0.14 - j * 0.26, e = 0.1; face('dark', C.pitch, [x - e, y - e, 1.012], [x + e, y - e, 1.012], [x + e, y + e, 1.012], [x - e, y + e, 1.012], [0, 0, 1]); } }      // 六根管并成一块，口上画六个孔
    face('glow', p.amber, [s * (W - 0.26), -0.12, -1.262], [s * (W - 0.12), -0.12, -1.262], [s * (W - 0.12), 0.01, -1.262], [s * (W - 0.26), 0.01, -1.262], [0, 0, -1]); k.halo(p.amber, p.lampHalo, s * (W - 0.19), -0.04, -1.3, 0.28, 0.0015);
    // 主轮：上半只盖在厚护板里
    const wheel = (x, y, z, r, w, n) => { disc(k, 'dark', C.rubber, x + s * w, y, z, r, n, 'x', s); const h = r * 0.7; for (const d of S) face('dark', C.rubber, [x - w, y + h, z + d * h], [x + w, y + h, z + d * h], [x + w, y - h, z + d * h], [x - w, y - h, z + d * h], [0, 0, d]); face('dark', C.rubber, [x - w, y - h, z - h], [x + w, y - h, z - h], [x + w, y - h, z + h], [x - w, y - h, z + h], [0, -1, 0]); };
    wheel(s * 1.24, -1.18, -0.5, 0.42, 0.16, lite ? 6 : 8); armour(k, [p.hullDark, p.hullDark, p.hull], [[s * 1.48, -0.56, 0.07], [s * 1.48, -0.56, -1.07], [s * 1.48, -1.1, -0.92], [s * 1.48, -1.1, -0.08]], [-s * 0.14, 0, 0], { skip: lite ? [0, 2] : [2] }); slab(k, 'paint', [p.hullDark, p.dark], s * 1.0, -0.68, -0.5, 0.96, 0.12, 1.14, 'ufb');
    // 前轮一对，下颌两侧的小灯
    if (!lite) wheel(s * 0.26, -1.3, 3.7, 0.3, 0.12, 6); face('glow', p.lamp, [s * 0.7 - 0.15, -0.64, 5.13], [s * 0.7 + 0.15, -0.64, 5.13], [s * 0.7 + 0.15, -0.5, 5.15], [s * 0.7 - 0.15, -0.5, 5.15], [0, 0, 1]); if (!lite) slab(k, 'dark', p.gun, s * 0.7, -0.67, 5.0, 0.38, 0.2, 0.24, 'ulr'); k.halo(p.lamp, p.lampHalo, s * 0.7, -0.57, 5.2, 0.34, 0.002);
  }
  if (lite) slab(k, 'dark', C.rubber, 0, -1.58, 3.7, 0.7, 0.5, 0.5, 'lrfb'); slab(k, 'dark', p.gun, 0, -1.3, 3.7, 0.18, 0.55, 0.22, 'lrfb');
  k.push(0, -0.98, 4.7).lathe('dark', p.gun, [[0.2, 0], [0.32, 0.16], [0.32, 0.5]], lite ? 5 : 6, { flat: true }).pop();      // 机头下的观瞄球
  if (!lite) face('dark', C.pitch, [-0.14, -0.84, 5.0], [0.14, -0.84, 5.0], [0.14, -0.64, 5.0], [-0.14, -0.64, 5.0], [0, 0, 1]);
  // 尾：识别带；平尾分左右两半，各带一片往外倒的厚端板，挂在 ductL / ductR 上，像全动的尾翼
  { const z1 = -4.5, z0 = z1 - 0.24 * p.teamArea, at = z => { const t = (z + 6.8) / 5.4; return [1, 2, 3].map(i => [0, 1].map(j => end[i][j] + (mid[i][j] - end[i][j]) * t + 0.014)); }, a = at(z0), b = at(z1); for (const s of S) for (const i of [0, 1]) face('paint', team, [s * a[i][0], a[i][1], z0], [s * b[i][0], b[i][1], z1], [s * b[i + 1][0], b[i + 1][1], z1], [s * a[i + 1][0], a[i + 1][1], z0], [s, i, 0]); face('paint', team, [-a[2][0], a[2][1], z0], [a[2][0], a[2][1], z0], [b[2][0], b[2][1], z1], [-b[2][0], b[2][1], z1], [0, 1, 0]); }
  for (const s of S) {
    const y = 0.52, lean = u => 1.7 + (u + 0.15) * 0.3; k.bone(s < 0 ? 'ductL' : 'ductR', 'body', s * 0.26, 0.44, -6.1);
    armour(k, top, [[s * 0.24, y, -5.6], [s * 1.75, y, -5.6], [s * 1.75, y, -6.75], [s * 0.24, y, -6.75]], 0.18, { skip: [1, 3] }); face('paint', team, [s * 0.36, y + 0.012, -6.52], [s * 1.7, y + 0.012, -6.52], [s * 1.7, y + 0.012, -6.64], [s * 0.36, y + 0.012, -6.64], [0, 1, 0]);
    armour(k, [p.hull, p.edge, p.hull], [[-5.35, -0.15], [-5.95, 1.3], [-6.85, 1.3], [-7.1, -0.15]].map(([z, u]) => [s * (lean(u) + 0.24), u, z]), [-s * 0.24, 0.07, 0], { back: true, bevel: lite ? 0 : 0.05, skip: [3] });
    if (!lite) { const q = (z, u) => [s * (lean(u) + 0.255), u, z]; face('paint', C.pitch, q(-6.58, -0.12), q(-6.64, -0.12), q(-6.54, 1.24), q(-6.48, 1.24), [s, 0, 0]); } k.on('body');
  }
  slab(k, 'dark', p.dark, 0, 0.64, -6.3, 0.26, 0.12, 0.36, 'ulrfb'); slab(k, 'glowS', p.amber, 0, 0.76, -6.3, 0.18, 0.16, 0.2, lite ? 'ufb' : 'ulrfb'); k.halo(p.amber, p.lampHalo, 0, 0.84, -6.3, 0.42, 0.0022); if (!lite) slab(k, 'dark', p.gun, 0, -0.14, -6.4, 0.18, 0.3, 0.5, 'lrfb');
  // 共轴旋翼：粗桅杆，两层各三片，转向相反，错开 60 度，往上锥 2 度；桨尖后掠，一道窄白环，夜里靠它看出旋翼有多大。rotorL 上层，rotorR 下层
  const HZ = 0.3, LOW = 1.82, GAP = 1, n = lite ? 6 : 8; k.push(0, 0, HZ).lathe('paint', lite ? [p.hullDark, p.dark] : [p.hullDark, p.gun, p.dark, p.gun], lite ? [[0.6, DECK - 0.05], [0.36, 1.5], [0.24, LOW + GAP]] : [[0.62, DECK - 0.05], [0.4, 1.5], [0.26, LOW + 0.44], [0.38, LOW + 0.48], [0.24, LOW + GAP]], lite ? 6 : 7, { flat: true }).pop();
  const layer = (name, y, spin, phase) => { k.bone(name, 'body', 0, y, HZ); k.push(0, y, HZ).lathe('dark', [p.dark, p.gun], [[0.48, -0.12], [0.48, 0.16], [0, 0.22]], n, { flat: true }).pop();
    for (let i = 0; i < 3; i++) { k.push(0, y, HZ, i * PI * 2 / 3 + phase); const c = p.chord / 2, r = p.rotor, f = (z, x, h, b = 0) => [-spin * (x + b), h + Math.max(0, z - 0.9) / (r - 0.9) * (r - 0.9) * 0.035, z], q = (z0, z1, a0, a1, b0, b1, h, col, cls = 'dark') => face(cls, col, f(z0, a0, h), f(z0, a1, h), f(z1, b1, h), f(z1, b0, h), [0, 1, 0]);
      if (lite) q(0.36, r, -c * 0.9, c * 0.9, -c * 0.8, c * 0.9, 0.05, p.blade); else { q(0.36, 1.3, -0.17, 0.17, -0.15, 0.15, 0.1, p.gun); q(1.05, r - 0.9, -c, c, -c, c, 0.05, p.blade); q(r - 0.9, r, -c, c, c * 0.35, c * 1.75, 0.05, p.blade); q(r - 1.24, r - 1.0, -c, c, -c, c, 0.065, p.bone, 'conc'); for (const e of S) face('dark', p.dark, f(1.05, e * c, -0.07), f(r - 0.9, e * c, -0.07), f(r - 0.9, e * c, 0.05), f(1.05, e * c, 0.05), [-spin * e, 0, 0]); } k.pop(); }
    k.on('body'); k.push(0, 0, HZ); blur(k, p.blur, y + 0.26, p.rotor, p.rotor * RIM, 10); k.pop(); };
  layer('rotorR', LOW, -1, 1.1); layer('rotorL', LOW + GAP, 1, 1.1 + PI / 3);
  // 机身左侧的炮箱和长炮
  const gx = 1.3, gy = -0.6, gz = 1.55, tip = p.gunTip; slab(k, 'dark', p.dark, 1.0, -0.76, gz, 0.34, 0.3, 1.0, lite ? 'fb' : 'dfb'); if (!lite) slab(k, 'dark', p.gun, 1.12, -0.72, 3.2, 0.42, 0.24, 0.16, 'urfb');
  k.bone('gun', 'body', gx, gy, gz); slab(k, 'dark', [p.gun, p.dark], gx, gy - 0.22, gz, 0.38, 0.44, 1.3, lite ? 'urfb' : 'udrfb');
  { const z = gz + 0.65, L = tip - z, g = p.gunThick; k.push(gx, gy, z, 0, PI / 2).lathe('metal', lite ? [p.gun] : [p.gun, p.steel, p.gun, p.gun, C.pitch], (lite ? [[0.12, 0], [0.1, L]] : [[0.15, 0], [0.095, 0.55], [0.095, L - 0.32], [0.125, L - 0.3], [0.125, L], [0, L - 0.06]]).map(([r, y]) => [r * g, y]), lite ? 4 : 5).pop(); } k.on('body');
  belly(k, { gun: p.gun, beam: p.beam, shaft: p.beamShaft, pool: p.beamPool }, -0.86, lite, () => groundShadow(k, SHADE, shade(W), p.shadow));
  soot(k, p.ash, -0.1, -1.15, p.ashK, ['body', 'gun'], [p.bone]);
  heavy(k, { white: p.bone, name: '游隼·欧洲型' + (lite ? '·远档' : ''), apart: ['rotorL', 'rotorR'], limit: { flat: 0.58, stout: 0.3, white: [0.065, 0.15], small: 12 + 36 /* 白的占比把旋翼也算进轮廓；36 片同美洲型：火箭筒口、导弹管口、板缝、窗柱、轮盘、灯 */ } });
  return finish(occludeKeeping(k, 0.18, [p.bone, p.hull, p.hullDark]), { at: { muzzle: mm([0, 0, tip + 0.04 - gz]), podL: out[-1], podR: out[1] } });
}
