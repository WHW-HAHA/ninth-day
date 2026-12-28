// 铁砧 · 中系：99A 式主战坦克，公约军改装。长而低的车体，箭头形的楔形炮塔，炮塔尾一圈整齐的栅栏筐；加挂的东西排成行。
// 骨架（履带、骨头、炮管）在 arsenal-tank.js，改装套件在 arsenal-kit.js。v.no：换车号（默认用参数里的）；v.lite：远处用的简化版。
import { grow, rect } from '../kit.js';
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { cage, hazard, mast, offset, plate, plough, quad, reel, slab } from './arsenal-kit.js';

export default function makeAnvilCn(p, v) {
  const lite = !!v.lite;
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick },
    wide: 0.93, long: 1.07, half: 1.95, track: [1.18, 1.86], zf: 3.75, zr: -3.7, run: [[-3.62, 0.55], [-3.2, 0.08], [2.75, 0.08], [3.52, 0.6], [3.56, 0.95], [3.2, 1.16], [-3.3, 1.16], [-3.64, 0.9]], wheels: [[3.0, 0.7, 0.62], [-3.08, 0.7, 0.62]],
    ring: [1.5, 0.15], ringR: 1.32, gun: [1.98, 1.5], lamps: [1.5, 1.14, 3.2], tails: [1.5, 1.2, -3.71],
    bore: [[0.19, 0], [0.17, 1.6], [0.225, 1.65], [0.225, 2.4], [0.145, 2.46], [0.13, 4.3], [0, 4.2]], boreCols: p => [p.hull, p.hullDark, p.hullDark, p.hull, p.steel, C.pitch],
    hull(k, { S, team }) {
      // 车体：首上是一整块浅斜面，车尾的动力舱抬高一截
      k.side('paint', [p.deep, p.hull, p.deep], [[-3.7, 0.5], [2.9, 0.45], [3.75, 0.92], [3.62, 1.08], [1.75, 1.5], [-1.75, 1.5], [-1.95, 1.66], [-3.55, 1.66], [-3.7, 1.4]], -1.22, 1.22, lite ? 0 : 0.1);
      for (const s of S) {
        k.plan('paint', p.hullDark, [[s * 1.15, -3.7], [s * 1.95, -3.7], [s * 1.95, 3.0], [s * 1.6, 3.56], [s * 1.15, 3.56]], [[1.12, 0], [1.24, 0]], { cap: p.hullDark });      // 翼子板
        // 侧裙：前面五块一样大的板，后面两块的位置换成栅栏（兽栏）
        const h = 0.74 * p.skirt, y = 1.14 - h; if (lite) slab(k, 'paint', p.hullDark, s * 1.97, y, 0.92, 0.06, h, 4.1, s < 0 ? 'l' : 'r'); else for (let i = 0; i < 5; i++) slab(k, 'paint', i % 2 ? p.hull : p.hullDark, s * 1.97, y, 2.56 - i * 0.82, 0.06, h, 0.76, s < 0 ? 'lfb' : 'rfb');
        cage(k, p.steel, [s * 2.0, 0.42, -3.62], [s * 2.0, 0.42, -1.2], 0.74, 4, [s, 0, 0], { lite, posts: 4 });
        if (!lite) for (let i = 0; i < 3; i++) slab(k, 'paint', [p.hull, p.hullDark], s * 1.58, 1.24, -0.55 - i * 0.82, 0.62, 0.24, 0.7, s < 0 ? 'ulfb' : 'urfb');             // 翼子板上一排一样的工具箱
      }
      if (!lite) {
        const at = (u, x, n) => [x, 1.08 + 0.42 * u + n, 3.62 - 1.87 * u]; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x0 = -1.08 + c * 0.55, u0 = 0.14 + r * 0.36; quad(k, 'paint', p.hullDark, at(u0, x0, 0.05), at(u0, x0 + 0.5, 0.05), at(u0 + 0.31, x0 + 0.5, 0.05), at(u0 + 0.31, x0, 0.05), [0, 1, 0]); }      // 首上的附加装甲块，两排四列
        for (const s of S) quad(k, 'dark', C.pitch, [s * 0.2, 1.665, -2.62], [s * 1.05, 1.665, -2.62], [s * 1.05, 1.665, -2.1], [s * 0.2, 1.665, -2.1], [0, 1, 0]);                                // 动力舱格栅
        hazard(k, [-1.15, 0.72, -3.715], [1.15, 0.72, -3.715], 0.24, 8, [0, 0, -1]);
      }
      k.plan('paint', team, rect(-1.0, 1.0, -3.5, -2.74).map(grow(p.teamArea, 0, -3.12)), [[1.655, 0], [1.7, 0.02]]);      // 队伍色第二块：车尾的动力舱盖（炮塔转开也看得见）
      // 兽栏：车头一块尖的铲板
      plough(k, p.metal, p.steel, [[-2.0, 3.86], [0, 4.6], [2.0, 3.86]], 0.2, 0.98, 0.24, { ribs: lite ? [] : [0.22, 0.78] }); for (const s of S) slab(k, 'dark', p.metal, s * 0.95, 0.5, 3.86, 0.16, 0.2, 0.7, 'ulr');
    },
    turret(k, { team, S }) {
      // 炮塔：俯视是一支箭头。顶沿的斜边就是色带，不多花三角形
      const P = [[-0.36, 2.18], [-1.3, 1.3], [-1.6, 0.25], [-1.5, -1.25], [-1.2, -1.75], [1.2, -1.75], [1.5, -1.25], [1.6, 0.25], [1.3, 1.3], [0.36, 2.18]], T = [[-0.52, 1.12], [-1.2, 0.8], [-1.48, 0.2], [-1.4, -1.2], [-1.12, -1.64], [1.12, -1.64], [1.4, -1.2], [1.48, 0.2], [1.2, 0.8], [0.52, 1.12]];
      const lay = (poly, y) => poly.map(([x, z]) => [x, y, z]); k.loft('paint', [p.hullDark, p.hull, p.band], [lay(offset(P, 0.24), 1.56), lay(P, 1.84), lay(T, 2.27), lay(offset(T, 0.1), 2.32)], { cap: p.hull });      // 前面两块楔形装甲从顶面斜着落到箭头尖
      k.plan('paint', team, rect(-1.08, 1.08, -1.56, -0.82).map(grow(p.teamArea, 0, -1.19)), [[2.31, 0], [2.36, 0.02]]);          // 队伍色：炮塔尾的一整块板（号在前，色在后）
      plate(k, 'cn', v.no ?? p.no, 0, 2.335, 0.2, 2.0 * p.mark, 1.74 * p.mark, { col: p.bone });
      // 炮塔尾的栅栏筐：里面一排一样的油桶，一卷篷布
      quad(k, 'dark', p.deep, [-1.28, 1.8, -1.7], [1.28, 1.8, -1.7], [1.28, 1.8, -2.5], [-1.28, 1.8, -2.5], [0, 1, 0]);
      cage(k, p.steel, [-1.3, 1.8, -2.5], [1.3, 1.8, -2.5], 0.46, 3, [0, 0, -1], { lite, posts: 4 }); for (const s of S) cage(k, p.steel, [s * 1.3, 1.8, -1.72], [s * 1.3, 1.8, -2.5], 0.46, 3, [s, 0, 0], { lite, posts: 2 });
      if (!lite) { for (let i = 0; i < 4; i++) slab(k, 'paint', [p.hull, p.hullDark], 0.9 - i * 0.44, 1.81, -2.22, 0.34, 0.4, 0.42, 'ulrb'); k.tube('cloth', p.cloth, [-1.12, 1.99, -1.94], [0.2, 1.99, -1.94], 0.15, 0.15, 5); }
      mast(k, -1.16, 1.8, -2.36, 1.95, { col: p.amber, halo: p.mastHalo, lite }); k.pool(p.amber, p.mastPool, -1.16, -2.36, 1.5, 1.5);
      reel(k, 0.7, 2.02, -2.74, 0.3, 0.3, 'x', lite ? 6 : 8);
      if (!lite) {
        k.push(-1.14, 2.32, -0.66).lathe('dark', [p.metal, p.hullDark], [[0.19, 0], [0.19, 0.26], [0, 0.3]], 6).pop();        // 车长镜
        slab(k, 'dark', [p.hullDark, p.metal], 1.12, 2.32, -0.62, 0.36, 0.26, 0.36, 'ulrfb');                                   // 炮塔右后的方盒
        for (const s of S) slab(k, 'dark', p.metal, s * 1.66, 1.9, -0.55, 0.2, 0.26, 0.95, s < 0 ? 'ulfb' : 'urfb');            // 两侧各一排烟幕弹筒
      }
    },
    mantlet(k) { k.cbox('dark', p.metal, 0, 1.68, 1.62, 0.8, 0.56, 0.9, lite ? 0 : 0.08); },
  });
}
