// 连枷 · 欧洲型（C-286）：主页精细版（src/portal/make/rain_eu.py）的低面数版本。平头驾驶室前面收成半个八边形，风挡两格窄缝；每两只轮子一道三折的平顶拱；中间一段低平的甲板，两边是齐平的储物箱；
// 后面一只横宽的八管发射箱，两道箍，箍中间一块暗漆喷车号。和亚洲型分得开靠这三样：平头的车头、一整只横宽的箱子、中间空出来的长甲板。
// 和精细版有意不同的，都是为了往下看 55 度的对局镜头：轮拱、驾驶室、储物箱往里收，轮胎比轮拱伸出 0.17，从上面看得见八块黑的；撑杆没做（箱子放平时会穿过去）；整车收进规则的外廓。
// 三层台阶，越低越暗：轮、车首件、托架近黑，甲板和轮拱深蓝灰，驾驶室顶和箱顶最亮；立面一律最深。骨架在 arsenal-truck.js，通用件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { mouth, truck } from './arsenal-truck.js';
import { armour, livery, patch, quad, ram, shrine, slab, slash, strap } from './arsenal-kit.js';

const K = 1 / 0.9, m = a => a.map(v => +(v * K).toFixed(4));      // 下面的形状按游戏里的米写；骨架要的是整车缩到 0.9 以前的数，交给它的都乘回去
const DECK = 1.5, ROOF = 2.35, CAB = 1.56, TOP = 1.34, ARCH = 1.76, TYRE = 1.93, FACE = 5.35;      // 甲板高、驾驶室顶高、驾驶室半宽、它的顶半宽、轮拱外沿、轮胎外沿、前脸的 z

/** 三折的平顶轮拱，驮马欧洲型也用。zc 正中，half 平顶的半长，top 顶高，t 厚，run 两头斜下去多少，low 下沿；只画外侧面、朝上和朝前后的面，拱底和里侧看不见，不画。col = [平顶, 斜面, 外侧面]。 */
export function flatArch(k, col, s, x0, x1, zc, half, top, t, run, low) {
  const e = t * 0.41, O = [[zc - half - run - t, low], [zc - half - e, top], [zc + half + e, top], [zc + half + run + t, low]], I = [[zc - half - run, low], [zc - half, top - t], [zc + half, top - t], [zc + half + run, low]], U = s * x0, X = s * x1;
  for (let i = 0; i < 3; i++) { const [az, ay] = O[i], [bz, by] = O[i + 1], [cz, cy] = I[i + 1], [dz, dy] = I[i]; quad(k, 'paint', col[2], [X, ay, az], [X, by, bz], [X, cy, cz], [X, dy, dz], [s, 0, 0]); quad(k, 'paint', col[i === 1 ? 0 : 1], [U, ay, az], [X, ay, az], [X, by, bz], [U, by, bz], [0, 1, i - 1]); }
}

export default function makeRainRu(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.05, no = v.no ?? p.no;
  return truck(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, box: p.box, size: p.size, ash: p.ash, ashK: p.ashK }, name: '连枷·欧洲型', limit: { flat: 0.8, stout: 0.4, small: 12 + 26 /* 24 片是箱口和箱尾的管口圆片，2 片是侧窗 */ },
    axles: m([4.25, 2.85, -1.45, -2.85]), track: (TYRE - 0.29) * K, tyre: 0.58 * K, rim: C.rubber, hub: p.wheel, zf: 5.64 * K, zr: -3.92 * K, half: 1.94 * K, ash: 1.3, spine: 0.7, lamps: m([1.06, 1.12, 5.44]), twin: p.hullDark, tails: m([1.5, 0.76, -3.922]),
    body(k, { S }) {
      k.push(0, 0, 0, 0, 0, 0, K);
      // 大梁：两边封到底，前面一段甲板和驾驶室一样宽，后面让出一格低的，坐转盘
      for (const s of S) quad(k, 'paint', p.deep, [s * 1.3, 0.4, -3.8], [s * 1.3, 0.4, 5.0], [s * 1.3, DECK, 5.0], [s * 1.3, DECK, -3.8], [s, 0, 0]);
      quad(k, 'paint', p.deck, [-1.34, DECK, -0.5], [1.34, DECK, -0.5], [1.34, DECK, 3.45], [-1.34, DECK, 3.45], [0, 1, 0]); quad(k, 'dark', C.pitch, [-1.34, 1.2, -3.8], [1.34, 1.2, -3.8], [1.34, 1.2, -0.5], [-1.34, 1.2, -0.5], [0, 1, 0]); quad(k, 'paint', p.deep, [-1.34, 1.1, -0.5], [1.34, 1.1, -0.5], [1.34, DECK, -0.5], [-1.34, DECK, -0.5], [0, 0, -1]);
      if (!lite) for (const z of [0.98, 2.02]) patch(k, C.pitch, [[-1.34, z], [1.34, z], [1.34, z + 0.05], [-1.34, z + 0.05]], DECK);
      // 驾驶室：下半直壁，腰线以上往里收；前面切掉两只角，成半个八边形
      const loop = (x, y, z, cx, cz, yf = y) => [[-x, y, 3.45], [-x, y, cz], [-cx, yf, z], [cx, yf, z], [x, y, cz], [x, y, 3.45]];
      k.loft('paint', [p.deep, p.hullDark], [loop(CAB, 0.92, FACE, 1.28, 5.05), loop(CAB, 2.06, FACE, 1.28, 5.05, 1.92), loop(TOP, ROOF, 5.05, 1.14, 4.83)], { cap: p.hull });
      const sill = 1.97, head = 2.29, wz = y => FACE - (y - 1.92) * 0.3 / 0.43 + 0.015, eye = (a, b) => quad(k, 'dark', C.pitch, [a, sill, wz(sill)], [b, sill, wz(sill)], [b * 0.93, head, wz(head)], [a * 0.93, head, wz(head)], [0, 0.6, 1]); if (lite) eye(-1.2, 1.2); else { eye(-1.2, -0.07); eye(0.07, 1.2); }      // 风挡：两格窄缝
      slab(k, 'paint', [p.hull, p.hullDark], 0, 1.5, 5.4, 2.6, 0.38, 0.18, lite ? 'uf' : 'ulrf'); quad(k, 'dark', C.pitch, [-0.72, 1.0, FACE + 0.012], [0.72, 1.0, FACE + 0.012], [0.72, 1.4, FACE + 0.012], [-0.72, 1.4, FACE + 0.012], [0, 0, 1]);      // 前脸甲、下面的格栅
      ram(k, [[-1.94, 5.3], [-1.42, 5.63], [1.42, 5.63], [1.94, 5.3]], 0.4, 0.95, 4.92, { body: 3.88, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 5, lite });
      for (const s of S) {
        const arch = (zc, half) => flatArch(k, [p.deck, p.hullDark, p.deep], s, 1.2, ARCH, zc, half, DECK, 0.24, 0.35, 0.95); arch(3.45, 1.24); arch(-2.05, 1.2);
        slab(k, 'paint', [p.deck, p.deep], s * 1.55, 0.55, 0.68, 0.46, DECK - 0.55, 1.66, s < 0 ? 'ulfb' : 'urfb');                                                                      // 两组轴中间的储物箱，和轮拱齐平
        if (lite) continue; const e = s * 1.792; for (const z of [0.68, -0.13, 1.49]) quad(k, 'paint', C.pitch, [e, 0.55, z - 0.03], [e, 0.55, z + 0.03], [e, DECK, z + 0.03], [e, DECK, z - 0.03], [s, 0, 0]);
        const x = s * (CAB + 0.012); quad(k, 'dark', C.pitch, [x, 1.78, 4.12], [x, 1.78, 4.72], [x, 2.02, 4.72], [x, 2.02, 4.12], [s, 0, 0]); quad(k, 'paint', C.pitch, [x, DECK, 3.94], [x, DECK, 3.99], [x, 2.06, 3.99], [x, 2.06, 3.94], [s, 0, 0]);      // 侧窗、门缝
      }
      // 设备舱：左边一只柜子，斜条接到它顶上；右边是矮一截的散热器，近黑的百叶
      slab(k, 'paint', [p.hull, p.deep], 0.87, DECK, 2.76, 1.3, 0.56, 1.16, 'ulrb'); slab(k, 'dark', [p.dark, p.deep], -0.87, DECK, 2.76, 1.3, 0.38, 1.16, 'ulrb');
      if (!lite) { for (let i = 0; i < 3; i++) patch(k, p.hullDark, [[-1.42, 2.36 + i * 0.32], [-0.32, 2.36 + i * 0.32], [-0.32, 2.46 + i * 0.32], [-1.42, 2.46 + i * 0.32]], DECK + 0.38, 'dark'); slab(k, 'dark', [p.gun, p.dark], -1.3, 1.88, 3.2, 0.34, 0.5, 0.32, 'ulb'); slab(k, 'paint', [p.hullDark, p.deep], -0.66, ROOF, 4.1, 0.92, 0.16, 0.86, 'ulrfb'); }      // 进气筒、车顶空调机
      slab(k, 'dark', p.dark, 0, 0.62, -3.82, 3.6, 0.4, 0.2, 'ulrb');                                                                                                                     // 车尾横梁
      const chamfer = x => ROOF - (Math.abs(x) - TOP) * 0.29 / (CAB - TOP), f = [[[[-TOP, 3.45], [TOP, 3.45], [TOP, 4.83], [1.14, 5.05], [-1.14, 5.05], [-TOP, 4.83]], ROOF], [[[0.22, 2.18], [1.52, 2.18], [1.52, 3.34], [0.22, 3.34]], DECK + 0.56]]; if (!lite) for (const s of S) f.push([[[s * TOP, 3.45], [s * CAB, 3.45], [s * CAB, 5.05], [s * TOP, 4.83]], chamfer]);
      livery(k, no, p.bone, { slash: { at: [0, 4.22], w: p.slash, faces: f } }, lite); if (!lite) slash(k, p.bone, [0, 4.22], p.slash, [[[[-1.12, 3.67], [-0.2, 3.67], [-0.2, 4.53], [-1.12, 4.53]], ROOF + 0.16]]);
      shrine(k, 1.02, ROOF, 3.72, 0.5, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 1.02, 3.72, 1.5, 1.5); k.pop();
    },
    cradle(k, { S }) {
      // 托架：两片 0.28 厚的侧板夹着箱子，坐在轮拱上；中间一张托盘把箱子下面填实
      k.push(0, 0, 0, 0, 0, 0, K); for (const s of S) k.side('dark', p.gun, [[-3.5, 1.52], [-0.2, 1.52], [-0.75, 2.46], [-3.3, 2.12]], Math.min(s * 1.58, s * 1.86), Math.max(s * 1.58, s * 1.86), 0);
      slab(k, 'dark', [p.gun, p.dark], 0, 1.22, -1.75, 2.9, 0.4, 2.9, 'uf'); k.pop();
    },
    box(k, { S, team }) {
      const z0 = -3.4, z1 = 0.75, y0 = 1.72, y1 = 3.0, x1 = 1.56, w = 0.17, tubes = []; k.push(0, 0, 0, 0, 0, 0, K);
      k.plan('paint', p.hullDark, [[-x1, z0], [x1, z0], [x1, z1], [-x1, z1]], [[y0, 0], [y1, 0]], { cap: p.hull, base: C.pitch });
      // 箱口：看得见板厚的一圈，里面近黑，正中一道竖隔板，两边各四管
      for (const [a, b] of lite ? [[-x1 + w, x1 - w]] : [[-x1 + w, -0.07], [0.07, x1 - w]]) quad(k, 'dark', C.pitch, [a, y0 + w, z1 + 0.012], [b, y0 + w, z1 + 0.012], [b, y1 - w, z1 + 0.012], [a, y1 - w, z1 + 0.012], [0, 0, 1]); quad(k, 'dark', p.dark, [-x1 + w, y0 + w, z0 - 0.012], [x1 - w, y0 + w, z0 - 0.012], [x1 - w, y1 - w, z0 - 0.012], [-x1 + w, y1 - w, z0 - 0.012], [0, 0, -1]);
      for (const y of [2.13, 2.59]) for (const x of [-1.08, -0.38, 0.38, 1.08]) { tubes.push(m([x, y])); mouth(k, lite ? p.gun : p.tubeRim, x, y, z1 + 0.024, 0.225 * p.tube, lite ? 5 : 8, 1); if (!lite) { mouth(k, C.pitch, x, y, z1 + 0.034, 0.165 * p.tube, 6, 1); mouth(k, p.gun, x, y, z0 - 0.024, 0.19 * p.tube, 5, -1); } }
      // 两道厚箍包到两侧；中间一块暗漆，车号喷在上面：蓝灰和白在夜里只差一档多，垫暗了才读得出
      for (const z of [-2.55, -0.15]) armour(k, [p.hull, p.hull, p.deep], [[-1.66, 3.1, z - 0.17], [1.66, 3.1, z - 0.17], [1.66, 3.1, z + 0.17], [-1.66, 3.1, z + 0.17]], 0.5, { bevel });
      patch(k, p.deck, [[-1.52, -2.36], [1.52, -2.36], [1.52, -0.34], [-1.52, -0.34]], y1); for (const s of S) quad(k, 'paint', p.deep, [s * (x1 + 0.01), 1.76, -2.36], [s * (x1 + 0.01), 1.76, -0.34], [s * (x1 + 0.01), 2.98, -0.34], [s * (x1 + 0.01), 2.98, -2.36], [s, 0, 0]);
      livery(k, no, p.bone, { top: { at: [0, y1 + 0.032, -1.35], h: 1.26 * p.mark }, side: { x: x1 + 0.025, y: 2.38, z: -1.35, h: 0.82 * p.mark } }, lite);
      strap(k, team, [[-x1 - 0.015, 2.2], [-x1 - 0.015, y1 + 0.014], [x1 + 0.015, y1 + 0.014], [x1 + 0.015, 2.2]], -3.0 - 0.2 * p.teamArea, -3.0); k.pop();                                                    // 识别带：绕箱子的后段一圈
      return { tubes, front: z1 * K, back: z0 * K };
    },
  });
}
