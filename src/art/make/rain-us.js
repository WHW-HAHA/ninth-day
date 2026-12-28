// 连枷 · 美系：M142 火箭发射车，公约军改装。三轴六轮的短车，一只多面体的装甲驾驶室，后面单独一只发射箱；车身上挂满储物箱、油桶和备用轮。
// 骨架在 arsenal-truck.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { grow, rect } from '../kit.js';
import { C } from '../tokens.js';
import { mouth, truck } from './arsenal-truck.js';
import { cage, hazard, mast, plate, quad, reel, slab } from './arsenal-kit.js';

const PI = Math.PI;
export default function makeRainUs(p, v) {
  const lite = !!v.lite;
  return truck(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, box: p.box },
    axles: [3.0, -1.6, -3.0], zf: 4.45, zr: -4.2, half: 1.36, lamps: [0.9, 1.0, 4.46], tails: [1.08, 1.1, -4.21],
    body(k, { team, S }) {
      // 装甲驾驶室：风挡大角度后仰，只留两条窄窗
      k.side('paint', [p.deep, p.hull, p.deep], [[2.2, 0.85], [4.35, 0.85], [4.45, 1.35], [4.22, 1.78], [3.55, 2.62], [2.45, 2.7], [2.2, 2.5]], -1.24, 1.24, lite ? 0 : 0.12);
      for (const s of S) {
        quad(k, 'glass', C.glassDark, [s * 0.16, 1.98, 4.09], [s * 1.0, 1.98, 4.09], [s * 1.0, 2.42, 3.75], [s * 0.16, 2.42, 3.75], [0, 0.6, 1]);
        if (!lite) quad(k, 'glass', C.glassDark, [s * 1.25, 1.95, 2.75], [s * 1.25, 1.95, 3.6], [s * 1.25, 2.35, 3.35], [s * 1.25, 2.35, 2.75], [s, 0, 0]);
        cage(k, p.steel, [s * 1.38, 0.42, 2.0], [s * 1.38, 0.42, -0.75], 0.66, 3, [s, 0, 0], { lite, posts: 4 });
        if (s < 0) slab(k, 'paint', [p.stow, p.hullDark], s * 1.02, 1.2, 0.85, 0.6, 0.5, 1.7, 'ulfb');                                           // 左边一只长储物箱
        slab(k, 'dark', p.metal, s * 1.05, 0.2, -4.02, 0.3, 0.9, 0.22, 'lrb');
      }
      k.plan('paint', team, rect(-0.95, 0.95, 2.48, 3.42).map(grow(p.teamArea, 0, 2.95)), [[2.66, 0], [2.74, 0.02]]);
      for (const s of S) cage(k, p.steel, [s * 1.12, 2.68, 2.3], [s * 1.12, 2.68, 3.5], 0.24, 2, [s, 0, 0], { lite, posts: 2, t: 0.05 }); cage(k, p.steel, [-1.12, 2.68, 2.3], [1.12, 2.68, 2.3], 0.24, 2, [0, 0, -1], { lite, posts: 3, t: 0.05 });      // 驾驶室顶的一圈储物栏
      cage(k, p.steel, [-1.3, 0.45, 4.64], [1.3, 0.45, 4.64], 0.95, 3, [0, 0, 1], { lite, posts: 4 }); slab(k, 'dark', p.metal, 0, 0.5, 4.5, 2.5, 0.3, 0.22, 'ulrf');
      slab(k, 'dark', p.deep, 0, 1.06, -1.2, 2.56, 0.14, 6.0, 'ulrb');
      // 驾驶室后面：一排油桶、线盘、篷布卷
      k.push(1.3, 1.3, 0.75, 0, 0, -PI / 2).lathe('rubber', [C.rubber, C.rubber, p.metal], [[0.62, 0], [0.62, 0.32], [0.4, 0.38], [0, 0.32]], lite ? 6 : 8).pop();      // 右边挂一只备用轮，鼓出车身
      if (!lite) for (let i = 0; i < 3; i++) slab(k, 'paint', [p.stow, p.hullDark], 0.62 + i * 0.26, 1.7, 0.72, 0.2, 0.46, 0.4, 'ulrfb');
      reel(k, 0.2, 1.54, 0.55, 0.32, 0.32, 'x', lite ? 6 : 8); if (!lite) k.tube('cloth', p.cloth, [-1.05, 1.86, 0.05], [-1.05, 1.86, 1.65], 0.17, 0.17, 5);
      if (!lite) hazard(k, [-1.25, 0.72, -4.215], [1.25, 0.72, -4.215], 0.24, 8, [0, 0, -1]);
    },
    cradle(k, { S }) {
      for (const s of S) k.side('dark', p.metal, [[-3.75, 1.3], [-1.6, 1.3], [-2.9, 2.2], [-3.6, 2.2]], Math.min(s * 0.93, s * 1.07), Math.max(s * 0.93, s * 1.07), 0, { base: false });
      mast(k, -1.2, 1.2, -3.75, 2.5, { col: p.amber, halo: p.mastHalo, lite }); k.pool(p.amber, p.mastPool, -1.2, -3.75, 1.5, 1.5);
    },
    box(k, { team }) {
      // 一只发射箱，六个大发射口；顶沿的斜边是色带
      const z0 = -4.05, z1 = -0.4, tubes = [];
      k.plan('paint', [p.hullDark, p.band], rect(-0.9, 0.9, z0, z1), [[1.55, 0], [2.74, 0], [2.8, 0.07]], { cap: p.field });      // 箱顶刷成深色，衬出骨白的车号
      for (const [z, f] of [[z1, 1], [z0, -1]]) { quad(k, 'dark', p.metal, [-0.82, 1.63, z + f * 0.012], [0.82, 1.63, z + f * 0.012], [0.82, 2.66, z + f * 0.012], [-0.82, 2.66, z + f * 0.012], [0, 0, f]);
        for (const y of [1.89, 2.41]) for (const x of [-0.54, 0, 0.54]) { if (f > 0) tubes.push([x, y]); if (!lite) mouth(k, C.pitch, x, y, z + f * 0.024, 0.21 * p.tube, 8, f); } }
      if (!lite) for (const z of [-3.2, -1.25]) for (const s of [-1, 1]) slab(k, 'dark', p.metal, s * 0.92, 1.7, z, 0.06, 1.0, 0.16, s < 0 ? 'lfb' : 'rfb');      // 箱子两侧的吊装框
      k.plan('paint', team, rect(-0.78, 0.78, -3.92, -3.2).map(grow(p.teamArea, 0, -3.56)), [[2.8, 0], [2.85, 0.02]]);      // 队伍色第二块：发射器顶面的车尾一端（号在前，色在后）
      plate(k, 'us', v.no ?? p.no, 0, 2.815, -1.82, 1.6 * p.mark, 2.5 * p.mark, { col: p.bone });
      return { tubes, front: z1, back: z0 };
    },
  });
}
