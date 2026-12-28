// 连枷 · 中系：PHL-16 箱式火箭炮，公约军改装。四轴八轮的长车，平头驾驶室在最前面，后面并排两只发射箱，中间一道缝；加挂的东西排成行。
// 骨架在 arsenal-truck.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { grow, rect } from '../kit.js';
import { C } from '../tokens.js';
import { mouth, truck } from './arsenal-truck.js';
import { cage, hazard, mast, plate, quad, reel, slab } from './arsenal-kit.js';

export default function makeRainCn(p, v) {
  const lite = !!v.lite;
  return truck(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, box: p.box },
    axles: [4.0, 2.6, -1.7, -3.15], zf: 5.05, zr: -4.3, half: 1.36, lamps: [0.92, 1.0, 5.06], tails: [1.08, 1.1, -4.31],
    body(k, { team, S }) {
      // 平头驾驶室：一只切了角的方盒，风挡略向后仰
      k.side('paint', [p.deep, p.hull, p.deep], [[3.15, 0.85], [5.0, 0.85], [5.05, 1.5], [4.8, 2.5], [4.3, 2.66], [3.15, 2.66]], -1.3, 1.3, lite ? 0 : 0.1);
      quad(k, 'glass', C.glassDark, [-1.08, 1.64, 5.04], [1.08, 1.64, 5.04], [1.08, 2.4, 4.85], [-1.08, 2.4, 4.85], [0, 0.2, 1]);
      k.plan('paint', team, rect(-1.0, 1.0, 3.3, 4.22).map(grow(p.teamArea, 0, 3.76)), [[2.65, 0], [2.71, 0.02]]);
      for (const s of S) {
        if (!lite) quad(k, 'glass', C.glassDark, [s * 1.31, 1.75, 3.7], [s * 1.31, 1.75, 4.65], [s * 1.31, 2.35, 4.55], [s * 1.31, 2.35, 3.7], [s, 0, 0]);
        cage(k, p.steel, [s * 1.38, 0.42, 1.75], [s * 1.38, 0.42, -0.85], 0.66, 3, [s, 0, 0], { lite, posts: 4 });                 // 兽栏：两轴之间的栅栏
        slab(k, 'dark', p.metal, s * 1.05, 0.2, -4.12, 0.3, 0.9, 0.22, 'lrb');                                                     // 车尾的驻锄
      }
      cage(k, p.steel, [-1.32, 0.45, 5.24], [1.32, 0.45, 5.24], 1.05, 4, [0, 0, 1], { lite, posts: 5 }); slab(k, 'dark', p.metal, 0, 0.5, 5.1, 2.5, 0.3, 0.22, 'ulrf');      // 兽栏：车头的格栅
      // 驾驶室后面：一只动力舱，上面摆着线盘；两侧一排一样的箱子
      slab(k, 'paint', [p.hull, p.hullDark], 0, 1.08, 2.15, 2.3, 0.92, 1.6, 'ulrfb'); reel(k, 0.55, 2.34, 2.15, 0.32, 0.32, 'x', lite ? 6 : 8);
      if (!lite) for (let i = 0; i < 3; i++) slab(k, 'paint', [p.hullDark, p.deep], -0.72 + i * 0.36 - 0.3, 2.0, 2.15, 0.26, 0.3, 0.9, 'ulrfb');
      slab(k, 'dark', p.deep, 0, 1.06, -1.55, 2.56, 0.14, 5.5, 'ulrb');
      if (!lite) hazard(k, [-1.25, 0.72, -4.315], [1.25, 0.72, -4.315], 0.24, 8, [0, 0, -1]);
    },
    cradle(k, { S }) {
      for (const s of S) k.side('dark', p.metal, [[-3.75, 1.3], [-2.0, 1.3], [-2.9, 2.15], [-3.6, 2.15]], Math.min(s * 1.39, s * 1.5), Math.max(s * 1.39, s * 1.5), 0, { base: false });
      mast(k, -1.62, 1.2, -3.75, 2.5, { col: p.amber, halo: p.mastHalo, lite }); k.pool(p.amber, p.mastPool, -1.62, -3.75, 1.5, 1.5);
    },
    box(k, { S, team }) {
      // 两只一样的发射箱，顶沿的斜边是色带；车号横跨两只箱子，「中」字的一竖正压在缝上
      const z0 = -4.05, z1 = -0.4, tubes = [];
      for (const s of S) {
        k.plan('paint', [p.hullDark, p.band], rect(Math.min(s * 0.11, s * 1.36), Math.max(s * 0.11, s * 1.36), z0, z1), [[1.55, 0], [2.74, 0], [2.8, 0.07]], { cap: p.hull });
        for (const [z, f] of [[z1, 1], [z0, -1]]) { quad(k, 'dark', p.metal, [s * 0.2, 1.63, z + f * 0.012], [s * 1.27, 1.63, z + f * 0.012], [s * 1.27, 2.66, z + f * 0.012], [s * 0.2, 2.66, z + f * 0.012], [0, 0, f]);
          [[0.4, 1.88], [0.735, 1.88], [1.07, 1.88], [0.57, 2.38], [0.9, 2.38]].forEach(([x, y]) => { if (lite) return; mouth(k, C.pitch, s * x, y, z + f * 0.024, 0.15 * p.tube, 6, f); }); }
        for (const [x, y] of [[0.4, 1.88], [0.735, 1.88], [1.07, 1.88], [0.57, 2.38], [0.9, 2.38]]) tubes.push([s * x, y]);
      }
      k.plan('paint', team, rect(-1.22, 1.22, -3.92, -3.2).map(grow(p.teamArea, 0, -3.56)), [[2.8, 0], [2.85, 0.02]]);      // 队伍色第二块：发射器顶面的车尾一端（号在前，色在后）
      plate(k, 'cn', v.no ?? p.no, 0, 2.815, -1.82, 2.35 * p.mark, 2.5 * p.mark, { col: p.bone });
      return { tubes, front: z1, back: z0 };
    },
  });
}
