// 第九日 · 游隼（武装直升机）亚洲型（C-227）：主页精细版（src/portal/make/owl.py，v7）的低面数版本。参数文件 unit.owl.cn.json。
// 坐标是游戏里的（精细版停在地上，整体高 1.6）。骨头和挂点的名字游戏在用，改形体不改名字，说明见 owl-arsenal.js 开头。v.lite：远处用的简化版，骨头一样多、次序一样。
import * as THREE from 'three';
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { armour, disc, finish, heavy, mm, occludeKeeping, quad, slab, slash, soot, stencil } from './arsenal-kit.js';
import { blur, shell } from './owl-arsenal.js';

const S = [-1, 1], PI = Math.PI;

/** 地上的影子：机身、短翼、尾环的俯视轮廓，一块一块不重叠的暗色（特效层 0，全取中间最实的那一点，所以边是硬的，不是一只圆晕）。a：浓淡。 */
function ground(k, W, a) {
  const face = (...P) => { for (const t of [[0, 1, 2], [0, 2, 3]]) k.fxTri(t.map(i => [P[i][0], 0.045, P[i][1]]), t.map(() => [0, 0]), 0, [a]); }, R = [[-8.25, 0.5], [-7.55, 1.2], [-6.45, 1.2], [-5.85, 0.45], [-3.9, 0.72], [-2.6, 1.5], [3.6, 1.5], [5.86, 0.5]];
  for (let i = 0; i + 1 < R.length; i++) { const [z, x] = R[i], [v, u] = R[i + 1]; face([-x, z], [-u, v], [u, v], [x, z]); }
  face([-W, -1.3], [-W, 0.5], [-1.5, 2.1], [-1.5, -0.1]); face([1.5, -0.1], [1.5, 2.1], [W, 0.5], [W, -1.3]);
}

/**
 * 一架又宽又深的重直升机：机身 3 米宽，一整面直立的侧甲压在近黑的平底浴盆上；前面收成钝头的楔；座舱是一只矮舱，厚顶甲像帽檐压着一圈窗缝；背上一整块发动机背甲，喷机号；
 * 两片厚短翼各挂一只方火箭箱；尾梁根粗尾细，尾端一只斜放的大涵道环。和精细版有意不同的，都是为了往下看 55 度的对局镜头：炮管多伸出机头 0.5 米，机腹多一只大探照灯（夜里那道光从这里出来），多一圈队伍识别带。
 * 明暗：旋翼、浴盆、炮座近黑，侧甲和肩深绿，机背、短翼、尾梁中绿，座舱顶甲和发动机背甲亮绿：越高越亮，从上面看是一级一级叠起来的。
 */
export function owlCn(p, { team, lite: thin }) {
  const k = new Kit(), lite = !!thin, bevel = lite ? 0 : 0.06, W = p.wing, top = [p.hull, p.edge, p.hullDark], mid = [p.deck, p.hullDark, p.deep]; k.bone('ground', 'root', 0, 0, 0); k.bone('body', 'root', 0, 0, 0);
  // 机身：上半是军绿的侧甲、肩、机背，从尾梁尾端一直到机头；下半是近黑的浴盆，平底，比侧甲往里收一级
  const main = [[1.5, -0.42], [1.5, 0.3], [1.12, 0.76]], root = [[0.72, -0.05], [0.72, 0.6], [0.52, 0.8]], hull = [[-5.8, [0.36, 0.3], [0.36, 0.62], [0.27, 0.76]], [-3.9, ...root], [-2.6, ...main], [3.6, ...main], [5.86, [0.56, -0.34], [0.56, 0], [0.38, 0.18]]];
  shell(k, hull, [p.hullDark, p.hullDark, p.deck, p.dark], { front: p.hullDark });
  shell(k, [[-5.8, [0.27, 0.2], [0.36, 0.3]], [-3.9, [0.5, -0.3], [0.72, -0.05]], [-2.66, [1.12, -0.98], [1.42, -0.45]], [3.6, [1.12, -0.98], [1.42, -0.45]], [5.74, [0.4, -0.64], [0.52, -0.36]]], [[p.deep, null, p.deep], [p.deep, null, p.deep], [p.dark, null, p.dark], [p.dark, null, p.dark]], { front: p.dark });
  const over = (z0, z1, col, n = 0.012) => { for (const s of S) { quad(k, 'paint', col, [s * (1.5 + n), -0.42, z0], [s * (1.5 + n), -0.42, z1], [s * (1.5 + n), 0.3 + n, z1], [s * (1.5 + n), 0.3 + n, z0], [s, 0, 0]); quad(k, 'paint', col, [s * (1.5 + n), 0.3 + n, z0], [s * (1.5 + n), 0.3 + n, z1], [s * (1.12 + n), 0.76 + n, z1], [s * (1.12 + n), 0.76 + n, z0], [s, 1, 0]); } };
  if (!lite) for (const z of [3.56, 1.4, -0.6, -2.6]) over(z, z + 0.07, C.pitch);                                                                                  // 竖板缝：只用颜色画
  if (!lite) quad(k, 'dark', C.pitch, [-0.32, -0.22, 5.872], [0.32, -0.22, 5.872], [0.32, -0.08, 5.872], [-0.32, -0.08, 5.872], [0, 0, 1]);                          // 机头尖上一只不发光的观察窗
  // 座舱：矮舱体、一圈窗缝、一整块厚顶甲
  const SILL = 0.87, EAVE = 1.12, CAB = 1.34; shell(k, [[1.1, [0.98, 0.72], [0.88, SILL]], [2.7, [0.98, 0.72], [0.84, SILL]], [4.9, [0.5, 0.36], [0.44, 0.38]]], [[p.hullDark, null, null], [p.deck, p.deck, null]]);
  { const G = [[-0.82, 1.5], [-0.82, 2.6], [-0.54, 2.96], [0.54, 2.96], [0.82, 2.6], [0.82, 1.5]], wall = (cls, col, a, b, n) => quad(k, cls, col, [a[0], SILL - 0.02, a[1]], [b[0], SILL - 0.02, b[1]], [b[0], EAVE, b[1]], [a[0], EAVE, a[1]], n); for (let i = 0; i < 5; i++) wall('dark', C.pitch, G[i], G[i + 1], [(G[i][0] + G[i + 1][0]) / 2, 0, i === 2 ? 1 : 0.01]);
    for (const s of S) wall('paint', p.hullDark, [s * 0.86, 1.14], [s * 0.86, 1.54], [s, 0, 0]); wall('paint', p.hullDark, [-0.86, 1.14], [0.86, 1.14], [0, 0, -1]); }
  armour(k, top, [[-0.62, CAB, 3.12], [0.62, CAB, 3.12], [0.9, CAB, 2.74], [0.9, CAB, 1.12], [-0.9, CAB, 1.12], [-0.9, CAB, 2.74]], CAB - EAVE + 0.02, { bevel });
  // 发动机：两台并成一整块，前面两只进气口、后面两只排气口；上面压一整块背甲
  const DECK = 1.36; slab(k, 'paint', p.deep, 0, 0.74, -0.85, 2.24, 0.42, 3.3, 'lrfb'); armour(k, top, [[-1.26, DECK, -2.56], [1.26, DECK, -2.56], [1.26, DECK, 0.86], [-1.26, DECK, 0.86]], 0.25, { bevel });
  if (!lite) for (const s of S) { quad(k, 'dark', C.pitch, [s * 0.5, 0.8, 0.81], [s * 1.05, 0.8, 0.81], [s * 1.05, 1.08, 0.81], [s * 0.5, 1.08, 0.81], [0, 0, 1]); k.push(s * 0.78, 0.94, -2.46, 0, -PI / 2, 0).lathe('dark', [p.gun, C.pitch], [[0.2, 0], [0.2, 0.34], [0, 0.2]], 6, { flat: true }).pop(); }
  stencil(k, p.no, [0, DECK + 0.012, -1.86], [-1, 0, 0], [0, 0, 1], p.numH, { col: p.bone });
  // 厚短翼、翼尖端板、方火箭箱
  const wy = x => 0.2 - (x - 1.3) * 0.106, out = {};
  for (const s of S) {
    const T = [[1.3, 2.3], [W - 0.04, 0.5], [W - 0.04, -1.3], [1.3, 0.2]]; armour(k, mid, T.map(([x, z]) => [s * x, wy(x), z]), 0.38, { bevel, skip: [3], back: !lite });
    slab(k, 'paint', [p.hull, p.hullDark], s * (W - 0.09), -0.44, -0.4, 0.18, 0.54, 2.0, lite ? (s > 0 ? 'urfb' : 'ulfb') : 'ulrfb');
    slash(k, p.bone, [s * 2.2, 0.2], p.slash, [[T.map(([x, z]) => [s * x, z]), x => wy(s * x)]], 0.016, s);
    const X = 2.17, w = 0.9; slab(k, 'paint', [p.deck, p.hullDark], s * X, -1.18, 0.15, w, 0.88, 2.6, 'ulrfb'); out[s] = [s * X, -0.74, 1.5]; quad(k, 'dark', C.pitch, [s * X - 0.31, -1.03, 1.456], [s * X + 0.31, -1.03, 1.456], [s * X + 0.31, -0.45, 1.456], [s * X - 0.31, -0.45, 1.456], [0, 0, 1]);
    if (!lite) { for (const x of S) for (const y of S) disc(k, 'dark', p.gun, s * X + x * 0.15, -0.74 + y * 0.145, 1.462, 0.12, 6, 'z', 1); quad(k, 'dark', p.dark, [s * X - 0.31, -1.03, -1.156], [s * X + 0.31, -1.03, -1.156], [s * X + 0.31, -0.45, -1.156], [s * X - 0.31, -0.45, -1.156], [0, 0, -1]);
      quad(k, 'paint', p.deck, [s * 2.632, -1.18, 0.35], [s * 2.632, -1.18, 0.65], [s * 2.632, -0.32, 0.65], [s * 2.632, -0.32, 0.35], [s, 0, 0]); }
    quad(k, 'glow', p.amber, [s * (W - 0.15), -0.14, -1.41], [s * (W - 0.03), -0.14, -1.41], [s * (W - 0.03), -0.02, -1.41], [s * (W - 0.15), -0.02, -1.41], [0, 0, -1]); k.halo(p.amber, p.lampHalo, s * (W - 0.09), -0.06, -1.44, 0.28, 0.0015);
    // 主轮舱：厚护板盖住上半只轮子，前脸上一只小灯
    if (!lite) { const q = (z, y) => [s * 1.92, y, z], i = (z, y) => [s * 1.1, y, z]; quad(k, 'paint', p.hullDark, q(2.06, -0.46), q(3.44, -0.46), q(3.3, -1.14), q(2.2, -1.14), [s, 0, 0]); quad(k, 'paint', p.deck, q(2.06, -0.46), q(3.44, -0.46), i(3.44, -0.46), i(2.06, -0.46), [0, 1, 0]); quad(k, 'dark', p.dark, q(3.44, -0.46), q(3.3, -1.14), i(3.3, -1.14), i(3.44, -0.46), [0, 0, 1]); quad(k, 'dark', p.dark, q(2.06, -0.46), q(2.2, -1.14), i(2.2, -1.14), i(2.06, -0.46), [0, 0, -1]);
      disc(k, 'dark', C.rubber, s * 1.88, -1.14, 2.75, 0.46, 8, 'x', s); for (const d of S) quad(k, 'dark', C.rubber, [s * 1.46, -1.14, 2.75 + d * 0.43], [s * 1.88, -1.14, 2.75 + d * 0.43], [s * 1.88, -1.56, 2.75 + d * 0.18], [s * 1.46, -1.56, 2.75 + d * 0.18], [0, 0, d]);
      quad(k, 'glow', p.lamp, [s * 1.34, -0.84, 3.4], [s * 1.62, -0.84, 3.4], [s * 1.62, -0.7, 3.43], [s * 1.34, -0.7, 3.43], [0, 0, 1]); stencil(k, p.no, [s * 1.512, -0.06, 2.9], [0, 0, -s], [0, 1, 0], 0.52, { col: p.bone }); }
    k.halo(p.lamp, p.lampHalo, s * 1.48, -0.77, 3.48, 0.34, 0.002);
  }
  slash(k, p.bone, [1.3, 0.42], 0.8, [[[[1.5, -2.6], [1.5, 3.6], [1.12, 3.6], [1.12, -2.6]], x => 0.3 + (1.5 - x) * 1.21]], 0.03);                                      // 座舱后面那块肩甲上再一道，只有左侧
  // 尾部：识别带、平尾、垂尾和顶灯、厚腹鳍和尾轮、斜放的大涵道环
  { const z0 = -4.72 - 0.2 * p.teamArea, z1 = -4.72, at = z => { const t = (z + 5.8) / 1.9, m = (i, j) => hull[0][i + 1][j] + (root[i][j] - hull[0][i + 1][j]) * t + 0.014; return [0, 1, 2].map(i => [m(i, 0), m(i, 1)]); }, a = at(z0), b = at(z1); for (const s of S) for (let i = 0; i < 2; i++) quad(k, 'paint', team, [s * a[i][0], a[i][1], z0], [s * b[i][0], b[i][1], z1], [s * b[i + 1][0], b[i + 1][1], z1], [s * a[i + 1][0], a[i + 1][1], z0], [s, 0.5, 0]); quad(k, 'paint', team, [-a[2][0], a[2][1], z0], [a[2][0], a[2][1], z0], [b[2][0], b[2][1], z1], [-b[2][0], b[2][1], z1], [0, 1, 0]); }
  for (const s of S) { k.bone(s < 0 ? 'ductL' : 'ductR', 'body', s * 0.3, 0.5, -4.8); armour(k, mid, [[s * 0.3, 0.6, -4.2], [s * 1.8, 0.54, -4.95], [s * 1.8, 0.54, -5.6], [s * 0.3, 0.6, -5.35]], 0.26, { skip: [3] }); quad(k, 'paint', team, [s * 0.5, 0.606, -5.22], [s * 1.74, 0.556, -5.42], [s * 1.74, 0.556, -5.54], [s * 0.5, 0.606, -5.34], [0, 1, 0]); k.on('body'); }
  armour(k, [p.hullDark, p.hullDark, p.hull], [[0.13, 0.72, -4.5], [0.13, 1.82, -5.8], [0.13, 1.82, -6.4], [0.13, 0.72, -5.6]], [-0.26, 0, 0], { back: true, skip: [3] }); slab(k, 'dark', p.dark, 0, 1.82, -6.1, 0.3, 0.12, 0.36, 'ulrfb'); slab(k, 'glowS', p.amber, 0, 1.94, -6.1, 0.2, 0.16, 0.2, 'ulrfb'); k.halo(p.amber, p.lampHalo, 0, 2.02, -6.1, 0.42, 0.0022);
  armour(k, [p.deep, p.deep, p.deep], [[0.2, 0, -4.2], [0.2, 0.24, -5.62], [0.2, -0.94, -5.62], [0.2, -0.94, -5.0]], [-0.4, 0, 0], { back: true, skip: [0] }); if (!lite) { for (const s of S) disc(k, 'dark', C.rubber, s * 0.14, -1.2, -5.32, 0.3, 6, 'x', s); quad(k, 'dark', C.rubber, [-0.14, -0.94, -5.6], [0.14, -0.94, -5.6], [0.14, -1.46, -5.47], [-0.14, -1.46, -5.47], [0, 0, -1]); }
  { const R = p.duct, y = 0.5, z = -7.0, n = lite ? 10 : 14; k.push(0, y, z, 0, 0, -p.cant).lathe('paint', lite ? [p.hullDark, p.hull] : [p.hullDark, p.hull, p.deep], (lite ? [[R, -0.24], [R, 0.2], [R - 0.34, 0.2]] : [[R - 0.03, -0.26], [R, 0.2], [R - 0.34, 0.24], [R - 0.34, -0.2]]), n, { flat: true });
    for (let i = 0; i < 5; i++) { k.push(0, 0, 0, i * 2 * PI / 5 + 0.3); quad(k, 'dark', p.gun, [0.16, 0.03, -0.13], [R - 0.32, 0.03, -0.2], [R - 0.32, -0.03, 0.16], [0.16, -0.03, 0.12], [0, 1, 0]); k.pop(); } if (!lite) k.lathe('dark', [p.dark, p.gun], [[0.26, -0.1], [0.26, 0.14], [0.1, 0.2]], 6, { flat: true }); k.decal(4, C.rotorBlur, p.blur * 1.6, 0, 0.1, 0, R - 0.32, R - 0.32); k.pop();
    k.bone('rotorR', 'body', 0, y, z); k.push(0, y, z).lathe('dark', p.gun, [[lite ? 0.28 : 0.16, 0.1], [0, 0.3]], 5, { flat: true }).pop(); k.on('body'); }
  // 主旋翼：粗墩一样的桨毂，五片宽桨叶
  const HUB = 1.68; k.push(0, 0, 0).lathe('paint', lite ? [p.hullDark] : [p.hullDark, p.deck], lite ? [[0.7, DECK], [0.46, HUB + 0.06]] : [[0.72, DECK], [0.72, DECK + 0.1], [0.46, HUB + 0.04]], lite ? 6 : 8, { flat: true }).pop();
  k.bone('rotorL', 'body', 0, HUB, 0); k.lathe('dark', lite ? [p.dark, p.gun] : [p.dark, p.gun, p.dark], lite ? [[0.46, HUB], [0.4, HUB + 0.3], [0, HUB + 0.34]] : [[0.46, HUB], [0.46, HUB + 0.24], [0.32, HUB + 0.34], [0, HUB + 0.36]], lite ? 6 : 8, { flat: true });
  for (let i = 0; i < 5; i++) { k.push(0, HUB + 0.12, 0, i * 2 * PI / 5 + 0.35); const c = p.chord / 2, r = p.rotor, d = 0.18, f = (z, x, y) => [x, y - Math.max(0, z - 0.9) / (r - 0.9) * d, z], q = (z0, z1, w, h, col) => { quad(k, 'dark', col, f(z0, -w, h), f(z0, w, h), f(z1, w, h), f(z1, -w, h), [0, 1, 0]); if (!lite) for (const s of S) quad(k, 'dark', p.dark, f(z0, s * w, h - 0.12), f(z1, s * w, h - 0.12), f(z1, s * w, h), f(z0, s * w, h), [s, 0, 0]); }; if (!lite) q(0.36, 1.0, 0.17, 0.1, p.gun); q(lite ? 0.36 : 0.86, r, c, 0.05, p.blade); k.pop(); }
  k.on('body'); blur(k, p.blur, HUB + 0.16, p.rotor, p.rotor * 0.62, 10);
  // 机头下的方炮座和炮
  const gy = -1.2, gz = 3.9, tip = p.gunTip; k.bone('gun', 'body', 0, -1.0, gz); slab(k, 'dark', [p.gun, p.dark], 0, -1.4, gz, 0.74, 0.46, 0.96, lite ? 'lrfb' : 'ulrfb'); if (!lite) { slab(k, 'dark', p.gun, 0, -1.35, gz + 0.6, 0.36, 0.3, 0.3, 'ulrf'); slab(k, 'dark', p.gun, 0.48, -1.36, gz - 0.2, 0.24, 0.32, 0.5, 'urfb'); }
  { const L = tip - (gz + 0.46), g = p.gunThick; k.push(0, gy, gz + 0.46, 0, PI / 2).lathe('metal', lite ? [p.gun] : [p.gun, p.steel, p.gun, p.gun, C.pitch], (lite ? [[0.12, 0], [0.1, L]] : [[0.14, 0], [0.095, 0.5], [0.095, L - 0.3], [0.13, L - 0.28], [0.13, L], [0, L - 0.06]]).map(([r, y]) => [r * g, y]), lite ? 4 : 6).pop(); } k.on('body');
  // 机腹的大探照灯、光柱（起点和旧的一样，动画按它算）、地上的影子
  if (!lite) k.push(0, -1.04, 1.25, 0, 1.05).lathe('dark', p.gun, [[0.3, -0.2], [0.36, 0.22]], 6, { flat: true }).lathe('glow', p.beam, [[0.33, 0.2], [0, 0.22]], 6).pop();
  k.bone('beam', 'root', 0, -0.8, 1.15); k.shaft(p.beam, p.beamShaft, [0, -0.8, 1.15], [0, -1.8, 1.15], 0.14, 1, 8); k.on('ground'); ground(k, W, p.shadow); k.pool(p.beam, p.beamPool, 0, 2.2, 4.4, 4.4); k.on('body');
  soot(k, p.ash, -0.1, -1.15, p.ashK, ['body', 'gun'], [p.bone]);
  heavy(k, { white: p.bone, name: '游隼·亚洲型' + (lite ? '·远档' : ''), apart: ['rotorL', 'rotorR'], limit: { flat: 0.58, stout: 0.38, white: [0.065, 0.15], small: 12 + 18 /* 白的占比把旋翼也算进轮廓；18 片是发射管、板缝、轮子、灯、炮座 */ } });
  return finish(occludeKeeping(k, 0.18, [p.bone, p.hull, p.deck, p.hullDark]), { at: { muzzle: mm([0, gy + 1.0, tip + 0.04 - gz]), podL: out[-1], podR: out[1] } });
}
