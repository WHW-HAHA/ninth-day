// 连枷 · 美洲型（C-292）：主页精细版（src/portal/make/rain_us.py）的低面数版本。平头卡车：多面体的装甲驾驶室压在前轴上，前脸先往外鼓、再一整面斜到车顶，顶上压一块厚檐；三轴大轮露在外面；
// 一块平直的宽甲板；车尾一只近黑的笼子托着一整只八管发射箱，箱顶两根吊装梁一直伸到箱口外面。和另外两型分得开靠这三样：一前两后的三轴、箱顶两道黑梁、白斜条在箱子上（亚洲、欧洲型在驾驶室上）。
// 和精细版有意不同的，都是为了往下看 55 度的对局镜头：驾驶室压低 0.2、和甲板一起往里收，轮胎伸出 0.3，从上面看得见；箱子和笼子加宽到 3.2 米（规格单）；吊装梁挪到箱顶两边，中间让给大号车号；撑杆没做（箱子放平时会穿过去）。
// 三层台阶，越低越暗：轮、车首件、笼子近黑，甲板和立面暗沙黄，驾驶室顶和箱顶最亮。骨架在 arsenal-truck.js，通用件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { mouth, truck } from './arsenal-truck.js';
import { armour, livery, patch, quad, ram, shrine, slab, stencil, strap } from './arsenal-kit.js';

const K = 1 / 0.9, m = a => a.map(v => +(v * K).toFixed(4));      // 下面的形状按游戏里的米写；骨架要的是整车缩到 0.9 以前的数，交给它的都乘回去
const DECK = 1.45, ROOF = 2.42, TYRE = 1.93, MID = 1.84, REAR = 1.6, TAIL = -3.86;      // 甲板高、驾驶室顶高、轮胎外沿、甲板中段和后段的半宽、甲板后沿
const CAB = [[1.5, 1.28, 2.95, 5.08], [1.62, 1.56, 2.95, 5.36], [1.62, 1.86, 2.95, 5.36], [1.38, ROOF, 3.08, 4.8]];      // 驾驶室的四圈：半宽、高、后 z、前 z

export default function makeRainUs(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.05, no = v.no ?? p.no;
  return truck(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, box: p.box, size: p.size, ash: p.ash, ashK: p.ashK }, name: '连枷·美洲型', limit: { flat: 0.8, stout: 0.4, small: 12 + 36 /* 24 片是箱口和箱尾的管口圆片，其余是侧窗、门缝、箱子的板缝、格栅、灯箱 */ },
    axles: m([3.85, -1.35, -2.85]), track: (TYRE - 0.29) * K, tyre: 0.58 * K, rim: C.rubber, hub: p.wheel, zf: 5.66 * K, zr: -3.92 * K, half: 1.94 * K, ash: 1.3, spine: 0.7, lamps: m([1.58, 1.08, 5.4]), twin: p.hullDark, tails: m([1.45, 1.0, -3.922]),
    body(k, { S }) {
      k.push(0, 0, 0, 0, 0, 0, K);
      // 甲板：中段宽，压在两只外挂的箱子上；后段收窄，两对后轮露出来
      for (const [x, a, b] of [[MID, -0.52, 2.93], [REAR, TAIL, -0.52]]) quad(k, 'paint', p.deck, [-x, DECK, a], [x, DECK, a], [x, DECK, b], [-x, DECK, b], [0, 1, 0]);
      if (!lite) for (const z of [0.42, 1.3]) patch(k, C.pitch, [[-MID, z], [MID, z], [MID, z + 0.05], [-MID, z + 0.05]], DECK);
      for (const s of S) {
        quad(k, 'paint', p.deep, [s * 1.3, 0.42, TAIL], [s * 1.3, 0.42, 5.2], [s * 1.3, 1.3, 5.2], [s * 1.3, 1.3, TAIL], [s, 0, 0]);                                                                 // 大梁：封到底，轮子之间不露空
        quad(k, 'paint', p.hullDark, [s * REAR, 1.24, TAIL], [s * REAR, 1.24, -0.52], [s * REAR, DECK, -0.52], [s * REAR, DECK, TAIL], [s, 0, 0]);
        slab(k, 'paint', p.hullDark, s * (MID - 0.27), 0.58, 1.205, 0.54, DECK - 0.58, 3.45, s < 0 ? 'lfb' : 'rfb');                                                                                   // 油箱、设备箱：一整面 0.87 高的厚板
        slab(k, 'paint', [p.deck, p.deep], s * 1.58, 0.72, 4.94, 0.62, 0.58, 0.8, lite ? 'uf' : 'ulrfb');                                                                                                      // 前角的灯箱
        if (lite) continue; const e = s * (MID + 0.012); for (const z of [1.16, 0.3, 2.06]) quad(k, 'paint', C.pitch, [e, 0.58, z - 0.03], [e, 0.58, z + 0.03], [e, 1.36, z + 0.03], [e, 1.36, z - 0.03], [s, 0, 0]);
      }
      quad(k, 'paint', p.deep, [-1.3, 0.42, TAIL], [1.3, 0.42, TAIL], [1.3, 0.8, TAIL], [-1.3, 0.8, TAIL], [0, 0, -1]);                                                                                          // 车尾横梁下面封死
      // 驾驶室：腰线鼓在外面，上半截四面都往里斜
      k.loft('paint', [p.deep, p.hullDark, p.hullDark], CAB.map(([x, y, a, b]) => [[-x, y, a], [-x, y, b], [x, y, b], [x, y, a]]), { cap: p.hull });
      quad(k, 'paint', p.deck, [-1.62, 1.862, 5.362], [1.62, 1.862, 5.362], [1.38, ROOF + 0.002, 4.802], [-1.38, ROOF + 0.002, 4.802], [0, 1, 1]);                                                                     // 前脸斜面亮一档
      const f = (x, t) => [x * (1 - t * 0.148), 1.86 + 0.56 * t, 5.375 - 0.56 * t], eye = (a, b) => quad(k, 'dark', C.pitch, f(a, 0.3), f(b, 0.3), f(b, 0.74), f(a, 0.74), [0, 1, 1]); if (lite) eye(-1.44, 1.44); else { eye(-1.44, -0.08); eye(0.08, 1.44); }      // 风挡：两格厚框里的窄缝
      slab(k, 'paint', [p.hull, p.hullDark], 0, ROOF, 4.6, 2.9, 0.13, 0.62, lite ? 'uf' : 'ulrfb');                                                                                                       // 厚檐
      quad(k, 'dark', C.pitch, [-1.26, 0.9, 5.2], [1.26, 0.9, 5.2], [1.26, 1.4, 5.2], [-1.26, 1.4, 5.2], [0, 0, 1]); if (!lite) for (const y of [1.06, 1.2]) quad(k, 'dark', p.gun, [-1.2, y, 5.215], [1.2, y, 5.215], [1.2, y + 0.06, 5.215], [-1.2, y + 0.06, 5.215], [0, 0, 1]);      // 格栅
      ram(k, [[-1.94, 5.64], [1.94, 5.64]], 0.48, 0.96, 5.24, { body: 3.88, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 4, lite });                                        // 车首件：直的一整根
      if (!lite) for (const s of S) {
        const g = (t, z) => [s * (1.635 - 0.24 * t), 1.86 + 0.56 * t, z]; quad(k, 'dark', C.pitch, g(0.3, 3.5), g(0.3, 4.78), g(0.76, 4.5), g(0.76, 3.55), [s, 0.3, 0]);                                    // 侧窗
        quad(k, 'paint', C.pitch, [s * 1.632, 1.56, 3.32], [s * 1.632, 1.56, 3.37], [s * 1.632, 1.86, 3.37], [s * 1.632, 1.86, 3.32], [s, 0, 0]); stencil(k, no, [s * 1.636, 1.71, 4.2], [0, 0, -s], [0, 1, 0], 0.27 * p.mark, { col: p.bone });      // 门缝、门上的车号
      }
      // 驾驶室后面：右边进排气塔，左边一只电源箱
      slab(k, 'dark', [p.gun, p.dark], -1.36, DECK, 2.56, 0.62, 0.72, 0.64, 'ulrb'); slab(k, 'paint', [p.hull, p.hullDark], 0.74, DECK, 2.26, 1.84, 0.5, 1.26, 'ulrb');
      if (!lite) { patch(k, C.pitch, [[-1.56, 2.36], [-1.16, 2.36], [-1.16, 2.76], [-1.56, 2.76]], DECK + 0.72, 'dark'); patch(k, C.pitch, [[0.72, 1.64], [0.77, 1.64], [0.77, 2.88], [0.72, 2.88]], DECK + 0.5); const h = [[-0.95, 3.4], [-0.25, 3.4], [-0.25, 4.1], [-0.95, 4.1]]; armour(k, [p.deck, p.deck, p.deep], h.map(([x, z]) => [x, ROOF + 0.09, z]), 0.09); }      // 排气口、箱盖的缝、舱盖
      slab(k, 'dark', p.dark, 0, 0.78, TAIL + 0.04, 3.6, 0.46, 0.2, 'ulrb');                                                                                                                               // 车尾横梁
      shrine(k, 1.02, ROOF, 3.5, 0.5, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 1.02, 3.5, 1.5, 1.5); k.pop();
    },
    cradle(k, { S }) {
      // 托架：两片 0.28 厚的耳轴侧板，后高前低；中间一张托盘把箱子下面填实
      k.push(0, 0, 0, 0, 0, 0, K); for (const s of S) k.side('dark', p.gun, [[-3.6, DECK], [-0.6, DECK], [-1.1, 1.72], [-2.6, 2.16], [-3.4, 2.16]], Math.min(s * 1.58, s * 1.86), Math.max(s * 1.58, s * 1.86), 0, { cap: p.gun, base: p.gun });
      slab(k, 'dark', [p.gun, p.dark], 0, 1.2, -1.75, 2.9, 0.38, 2.9, 'uf'); k.pop();
    },
    box(k, { S, team }) {
      const z0 = -3.28, z1 = 1.42, y0 = 1.68, y1 = 2.82, x1 = 1.34, w = 0.15, X = 1.57, tubes = []; k.push(0, 0, 0, 0, 0, 0, K);
      k.plan('paint', p.hullDark, [[-x1, z0], [x1, z0], [x1, z1], [-x1, z1]], [[y0, 0], [y1, 0]], { cap: p.hull, base: C.pitch });
      for (const [z, n] of [[z1, 1], [z0, -1]]) quad(k, 'dark', n > 0 ? C.pitch : p.dark, [-x1 + w, y0 + w, z + n * 0.012], [x1 - w, y0 + w, z + n * 0.012], [x1 - w, y1 - w, z + n * 0.012], [-x1 + w, y1 - w, z + n * 0.012], [0, 0, n]);      // 箱口：看得见板厚的一圈，里面近黑
      for (const y of [2.05, 2.46]) for (const x of [-0.9, -0.3, 0.3, 0.9]) { tubes.push(m([x, y])); mouth(k, p.gun, x, y, z1 + 0.024, 0.2 * p.tube, lite ? 5 : 8, 1); if (!lite) { mouth(k, C.pitch, x, y, z1 + 0.034, 0.14 * p.tube, 6, 1); mouth(k, p.gun, x, y, z0 - 0.024, 0.17 * p.tube, 5, -1); } }
      // 笼子：两根通长的底梁、箱口一道门框、箱尾一道框；顶上两根吊装梁
      for (const s of S) {
        slab(k, 'dark', [p.gun, p.dark], s * (x1 + X) / 2, 1.62, -1.0, X - x1, 0.4, 4.56, s < 0 ? 'ulfb' : 'urfb'); if (!lite) slab(k, 'dark', [p.gun, p.dark], s * (x1 + X) / 2, 2.02, 1.1, X - x1, 0.82, 0.24, s < 0 ? 'lfb' : 'rfb');
        slab(k, 'dark', [p.gun, p.dark], s * 1.13, y1, -0.86, 0.34, 0.15, 4.72, lite ? 'ulrf' : 'ulrfb');
      }
      slab(k, 'dark', [p.gun, p.dark], 0, y1 + 0.02, 1.1, X * 2, 0.13, 0.24, 'ulrfb'); slab(k, 'dark', [p.gun, p.dark], 0, y1 - 0.14, z0 - 0.02, x1 * 2, 0.16, 0.1, 'ub');
      if (!lite) for (const z of [-2.0, -0.2]) for (const s of S) quad(k, 'paint', C.pitch, [s * (x1 + 0.012), 2.02, z - 0.03], [s * (x1 + 0.012), 2.02, z + 0.03], [s * (x1 + 0.012), y1, z + 0.03], [s * (x1 + 0.012), y1, z - 0.03], [s, 0, 0]);
      // 白漆：斜条横过箱顶和两根梁；大号车号在两根梁中间、箱子后半，近档箱侧各一个
      const beam = s => [[s * 0.96, -3.22], [s * 1.3, -3.22], [s * 1.3, 0.97], [s * 0.96, 0.97]];
      patch(k, p.hullDark, [[-0.955, -2.76], [0.955, -2.76], [0.955, -1.63], [-0.955, -1.63]], y1);      // 车号垫一块暗漆，夜里才读得出
      livery(k, no, p.bone, { slash: { at: [0, -0.1], w: p.slash, faces: [[[[-0.96, z0], [0.96, z0], [0.96, 0.97], [-0.96, 0.97]], y1], ...S.map(s => [beam(s), y1 + 0.15])] }, top: { at: [0, y1 + 0.02, -2.18], h: 0.92 * p.mark }, side: { x: x1 + 0.016, y: 2.42, z: -1.1, h: 0.62 * p.mark } }, lite);
      strap(k, team, [[-x1 - 0.015, 2.1], [-x1 - 0.015, y1 + 0.014], [x1 + 0.015, y1 + 0.014], [x1 + 0.015, 2.1]], -2.84 - 0.2 * p.teamArea, -2.84); k.pop();                                              // 识别带：绕箱子的后段一圈
      return { tubes, front: z1 * K, back: z0 * K };
    },
  });
}
