// 连枷 · 俄系：「龙卷风-G」火箭炮，公约军改装。长头卡车（发动机罩伸在驾驶室前面），后面是四排十根、一共四十根发射管扎成的一捆；风挡上焊着钢筋，侧面绑着原木。
// 骨架在 arsenal-truck.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { grow, rect } from '../kit.js';
import { C } from '../tokens.js';
import { mouth, truck } from './arsenal-truck.js';
import { cage, mast, plate, quad, reel, slab } from './arsenal-kit.js';

const PI = Math.PI;
export default function makeRainRu(p, v) {
  const lite = !!v.lite;
  return truck(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, box: p.box },
    axles: [3.3, -1.55, -2.95], zf: 4.9, zr: -4.2, half: 1.36, lamps: [1.08, 1.24, 4.17], tails: [1.08, 1.1, -4.21],
    body(k, { team, S }) {
      // 长头：窄的发动机罩，两边各一块挡泥板；后面是方驾驶室
      k.side('paint', [p.deep, p.hull, p.deep], [[3.0, 0.85], [4.8, 0.85], [4.9, 1.3], [4.76, 1.7], [3.0, 1.86]], -0.72, 0.72, lite ? 0 : 0.1);
      k.side('paint', [p.deep, p.hull, p.deep], [[1.45, 0.85], [3.0, 0.85], [3.02, 1.86], [2.86, 2.5], [1.62, 2.58], [1.45, 2.4]], -1.2, 1.2, lite ? 0 : 0.1);
      quad(k, 'glass', C.glassDark, [-1.02, 1.92, 3.03], [1.02, 1.92, 3.03], [1.02, 2.42, 2.9], [-1.02, 2.42, 2.9], [0, 0.2, 1]); quad(k, 'dark', C.pitch, [-0.5, 1.0, 4.89], [0.5, 1.0, 4.89], [0.5, 1.6, 4.8], [-0.5, 1.6, 4.8], [0, 0.1, 1]);
      cage(k, p.rebar, [-1.1, 1.88, 3.1], [1.1, 1.88, 3.1], 0.6, 3, [0, 0.2, 1], { lite, posts: 4, t: 0.05 });                         // 风挡上焊的钢筋
      k.plan('paint', team, rect(-0.95, 0.95, 1.68, 2.72).map(grow(p.teamArea, 0, 2.2)), [[2.56, 0], [2.63, 0.02]]);
      for (const s of S) {
        slab(k, 'paint', [p.hullDark, p.deep], s * 1.08, 1.12, 3.4, 0.62, 0.3, 1.5, s < 0 ? 'ulfb' : 'urfb');
        if (!lite) quad(k, 'glass', C.glassDark, [s * 1.21, 1.9, 1.85], [s * 1.21, 1.9, 2.8], [s * 1.21, 2.35, 2.72], [s * 1.21, 2.35, 1.85], [s, 0, 0]);
        cage(k, p.rebar, [s * 1.38, 0.42, 1.3], [s * 1.38, 0.42, -0.7], 0.66, 3, [s, 0, 0], { lite, posts: 3, t: 0.07 });
        slab(k, 'dark', p.metal, s * 1.05, 0.2, -4.02, 0.3, 0.9, 0.22, 'lrb');
      }
      // 兽栏：车头焊的一道钢筋栅，中间往前顶
      cage(k, p.rebar, [-1.4, 0.3, 4.95], [0, 0.3, 5.32], 0.95, 3, [-0.2, 0, 1], { lite, posts: 3, t: 0.08 }); cage(k, p.rebar, [0, 0.3, 5.32], [1.4, 0.3, 4.95], 0.95, 3, [0.2, 0, 1], { lite, posts: 3, t: 0.08 });
      slab(k, 'dark', p.deep, 0, 1.06, -1.4, 2.56, 0.14, 5.6, 'ulrb');
      // 驾驶室后面：线盘、油箱；左侧绑一根原木
      reel(k, 0.35, 1.54, 0.75, 0.32, 0.32, 'x', lite ? 6 : 8); k.push(1.0, 0.8, 0.2, 0, PI / 2).lathe('paint', [p.hullDark, p.hull, p.hullDark], [[0, 0], [0.3, 0], [0.3, 1.1], [0, 1.1]], lite ? 5 : 7).pop();
      k.tube('cloth', p.log, [-1.42, 1.34, -0.9], [-1.42, 1.34, 2.9], 0.16, 0.14, lite ? 4 : 6, true, p.rebar); if (!lite) k.tube('cloth', p.cloth, [-0.9, 1.4, 0.3], [-0.3, 1.4, 1.2], 0.2, 0.2, 5);
    },
    cradle(k, { S }) {
      for (const s of S) k.side('dark', p.metal, [[-3.75, 1.3], [-1.9, 1.3], [-2.9, 2.2], [-3.6, 2.2]], Math.min(s * 1.28, s * 1.4), Math.max(s * 1.28, s * 1.4), 0, { base: false });
      mast(k, -1.53, 1.2, -3.75, 2.4, { col: p.amber, halo: p.mastHalo, lite }); k.pool(p.amber, p.mastPool, -1.53, -3.75, 1.5, 1.5);
    },
    box(k, { team }) {
      // 一捆管子：四排十根。顶上一排看得见一根一根的脊；压着一块钢板写车号，前后各一道铁箍是色带
      const z0 = -3.95, z1 = -0.9, w = 1.25, y0 = 1.62, y1 = 2.56, tubes = [], d = 2 * w / 10;
      k.plan('paint', p.hullDark, rect(-w, w, z0, z1), [[y0, 0], [y1, 0]], { cap: false });
      for (let i = 0; i < 10; i++) { const x = -w + i * d; quad(k, 'paint', p.hull, [x, y1, z0], [x, y1, z1], [x + d / 2, y1 + 0.1, z1], [x + d / 2, y1 + 0.1, z0], [-0.5, 1, 0]); quad(k, 'paint', p.hullDark, [x + d / 2, y1 + 0.1, z0], [x + d / 2, y1 + 0.1, z1], [x + d, y1, z1], [x + d, y1, z0], [0.5, 1, 0]); }
      for (const [z, f] of [[z1, 1], [z0, -1]]) { quad(k, 'dark', p.metal, [-w, y0, z + f * 0.012], [w, y0, z + f * 0.012], [w, y1 + 0.02, z + f * 0.012], [-w, y1 + 0.02, z + f * 0.012], [0, 0, f]);
        for (let r = 0; r < 4; r++) { const y = y0 + 0.13 + r * 0.235; if (lite || f < 0) quad(k, 'dark', C.pitch, [-w + 0.04, y - 0.075, z + f * 0.024], [w - 0.04, y - 0.075, z + f * 0.024], [w - 0.04, y + 0.075, z + f * 0.024], [-w + 0.04, y + 0.075, z + f * 0.024], [0, 0, f]);
          for (let i = 0; i < 10; i++) { const x = -w + (i + 0.5) * d; if (f > 0) { tubes.push([x, y]); if (!lite) mouth(k, C.pitch, x, y, z + f * 0.024, 0.098 * p.tube, 6, f); } } } }
      for (const z of [z1 - 0.22, z0 + 0.22]) { slab(k, 'paint', p.band, 0, y1 + 0.1, z, 2 * w + 0.06, 0.03, 0.2, 'ufb'); for (const s of [-1, 1]) quad(k, 'paint', p.band, [s * (w + 0.03), y0 + 0.2, z - 0.1], [s * (w + 0.03), y0 + 0.2, z + 0.1], [s * (w + 0.03), y1 + 0.13, z + 0.1], [s * (w + 0.03), y1 + 0.13, z - 0.1], [s, 0, 0]); }
      slab(k, 'paint', [p.steel, p.metal], 0, y1 + 0.1, -2.42, 1.9, 0.04, 2.5, 'ulrfb');
      k.plan('paint', team, rect(-0.85, 0.85, -3.6, -2.98).map(grow(p.teamArea, 0, -3.29)), [[y1 + 0.14, 0], [y1 + 0.19, 0.02]]);      // 队伍色第二块：发射器顶面的车尾一端（号在前，色在后）
      plate(k, 'ru', v.no ?? p.no, 0, y1 + 0.155, -2.02, 1.7 * p.mark, 1.75 * p.mark, { col: p.bone });
      return { tubes, front: z1, back: z0 };
    },
  });
}
