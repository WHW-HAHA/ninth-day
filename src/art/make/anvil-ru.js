// 铁砧 · 俄系：T-90M 主战坦克，公约军改装。车体短而低，一座贴满方砖的圆炮塔，炮管伸出车头很长；车尾两只油桶，左侧挂一根原木，车头焊着钢筋栅。
// 骨架在 arsenal-tank.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { grow, rect } from '../kit.js';
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { cage, mast, plate, quad, reel, slab } from './arsenal-kit.js';

const PI = Math.PI;
export default function makeAnvilRu(p, v) {
  const lite = !!v.lite;
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick },
    wide: 0.93, long: 0.96, half: 2.0, track: [1.22, 1.9], zf: 3.4, zr: -3.3, run: [[-3.22, 0.55], [-2.85, 0.08], [2.5, 0.08], [3.2, 0.58], [3.24, 0.9], [2.9, 1.1], [-2.95, 1.1], [-3.25, 0.88]], wheels: [[2.7, 0.68, 0.6], [-2.74, 0.7, 0.6]],
    ring: [1.36, 0.35], ringR: 1.3, gun: [1.8, 1.2], lamps: [1.5, 1.04, 2.95], tails: [1.5, 1.06, -3.31],
    bore: [[0.17, 0], [0.15, 1.3], [0.215, 1.35], [0.215, 2.05], [0.135, 2.1], [0.125, 4.5], [0, 4.4]], boreCols: p => [p.hull, p.hullDark, p.hullDark, p.hull, p.steel, C.pitch],
    hull(k, { S, team }) {
      k.side('paint', [p.deep, p.hull, p.deep], [[-3.3, 0.5], [2.6, 0.45], [3.4, 0.8], [3.26, 0.96], [1.8, 1.36], [-3.1, 1.36], [-3.3, 1.2]], -1.26, 1.26, lite ? 0 : 0.1);
      for (const s of S) {
        k.plan('paint', p.hullDark, [[s * 1.2, -3.3], [s * 2.0, -3.3], [s * 2.0, 2.7], [s * 1.7, 3.15], [s * 1.2, 3.15]], [[1.02, 0], [1.13, 0]], { cap: p.hullDark });
        // 侧面：前面三只装甲盒，后面是栅栏
        const h = 0.66 * p.skirt, y = 1.12 - h; if (lite) slab(k, 'paint', p.era, s * 2.06, y, 1.0, 0.2, h, 3.7, s < 0 ? 'ul' : 'ur'); else for (let i = 0; i < 3; i++) slab(k, 'paint', [p.era, p.hull], s * 2.06, y - (i === 1 && s > 0 ? 0.1 : 0), 2.25 - i * 1.26, 0.2, h, 1.18, s < 0 ? 'ulfb' : 'urfb');
        cage(k, p.rebar, [s * 2.08, 0.42, -3.24], [s * 2.08, 0.42, -1.2], 0.7, 4, [s, 0, 0], { lite, posts: 4, t: 0.07 });
      }
      // 车尾两只油桶；左侧翼子板上绑一根原木
      for (const s of S) k.push(s * 0.66, 0.94, -3.62, 0, 0, PI / 2).lathe('paint', [p.hullDark, p.hull, p.hullDark], [[0, -0.6], [0.3, -0.6], [0.3, 0.6], [0, 0.6]], lite ? 6 : 8).pop();
      k.tube('cloth', p.log, [-1.72, 1.3, -2.9], [-1.72, 1.3, 1.2], 0.17, 0.15, lite ? 4 : 6, true, p.rebar);
      if (!lite) {
        const at = (u, x, n) => [x, 0.96 + 0.4 * u + n, 3.26 - 1.46 * u]; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { if (r === 1 && c === 3) continue; const x0 = -1.12 + c * 0.46, u0 = 0.12 + r * 0.42; quad(k, 'paint', p.era, at(u0, x0, 0.07), at(u0, x0 + 0.4, 0.07), at(u0 + 0.36, x0 + 0.4, 0.07), at(u0 + 0.36, x0, 0.07), [0, 1, 0]); quad(k, 'paint', p.hull, at(u0, x0, 0), at(u0, x0 + 0.4, 0), at(u0, x0 + 0.4, 0.07), at(u0, x0, 0.07), [0, 0, 1]); }      // 首上的方砖，掉了一块
        for (const s of S) quad(k, 'dark', C.pitch, [s * 0.25, 1.365, -2.2], [s * 1.0, 1.365, -2.2], [s * 1.0, 1.365, -1.5], [s * 0.25, 1.365, -1.5], [0, 1, 0]);
        for (let i = 0; i < 3; i++) k.push(1.68, 1.13, -0.6 - i * 0.42).cbox('dark', p.metal, 0, 0, 0, 0.44, 0.1, 0.32, 0).pop();                                                                  // 右侧翼子板上三块备用履带板
      }
      k.plan('paint', team, rect(-1.0, 1.0, -3.05, -2.38).map(grow(p.teamArea, 0, -2.71)), [[1.355, 0], [1.4, 0.02]]);      // 队伍色第二块：车尾的动力舱盖（炮塔转开也看得见）
      // 兽栏：车头焊的一道钢筋栅，中间往前顶
      cage(k, p.rebar, [-2.0, 0.22, 3.55], [0, 0.22, 3.98], 0.82, 3, [-0.2, 0, 1], { lite, posts: 3, t: 0.08 }); cage(k, p.rebar, [0, 0.22, 3.98], [2.0, 0.22, 3.55], 0.82, 3, [0.2, 0, 1], { lite, posts: 3, t: 0.08 });
      for (const s of S) slab(k, 'dark', p.rebar, s * 1.0, 0.5, 3.5, 0.12, 0.12, 0.6, 'ulr');
    },
    turret(k, { team, S }) {
      // 炮塔：一只扁圆的盘，顶是平的；顶沿的一圈是色带
      const n = lite ? 10 : 14; k.lathe('paint', [p.hullDark, p.hull, p.hull, p.band, p.hull], [[1.46, 1.42], [1.62, 1.66], [1.52, 1.9], [1.3, 2.05], [1.19, 2.1], [0, 2.1]], n, { off: 0.5 });
      plate(k, 'ru', v.no ?? p.no, 0, 2.115, 0.04, 1.8 * p.mark, 1.86 * p.mark, { col: p.bone });
      // 贴在炮塔前半圈的方砖，让开炮口
      if (!lite) for (let i = -4; i <= 4; i++) { if (!i) continue; const a = i * 0.36 - Math.sign(i) * 0.06; k.push(0, 0, 0, -a, 0); k.push(0, 1.6, 1.6, 0, -0.38); slab(k, 'paint', [p.era, p.hull], 0, 0, 0, 0.5, 0.36, 0.16, 'ulrf'); k.pop(); k.pop(); }
      // 尾舱：一只方箱，顶上是队伍色；两侧焊着钢筋栅
      k.cbox('paint', p.hullDark, 0, 1.56, -1.82, 2.2, 0.44, 1.0, lite ? 0 : 0.05); k.plan('paint', team, rect(-0.98, 0.98, -2.22, -1.42).map(grow(p.teamArea, 0, -1.82)), [[1.99, 0], [2.04, 0.02]]);
      for (const s of S) cage(k, p.rebar, [s * 2.08, 1.46, 0.35], [s * 1.72, 1.46, -1.3], 0.52, 3, [s, 0, -0.25], { lite, posts: 3, t: 0.07 });
      mast(k, -0.98, 2.0, -2.2, 1.7, { col: p.amber, halo: p.mastHalo, lite }); k.pool(p.amber, p.mastPool, -0.98, -2.2, 1.5, 1.5);
      reel(k, 0.5, 1.82, -2.5, 0.3, 0.3, 'x', lite ? 6 : 8);
      if (!lite) slab(k, 'dark', [p.metal, p.hullDark], -0.78, 1.7, 1.52, 0.4, 0.34, 0.3, 'ulrf');                                   // 炮口左边的探照灯盒（不亮）
    },
    mantlet(k) { k.cbox('dark', p.metal, 0, 1.58, 1.42, 0.5, 0.44, 0.5, lite ? 0 : 0.06); },
  });
}
