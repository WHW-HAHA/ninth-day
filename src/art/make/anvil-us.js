// 铁砧 · 美系：M1A2 主战坦克，公约军改装。又宽又平的车体，一座方正的大炮塔几乎和车体一样宽，尾舱是一个塞满东西的大储物筐；到处是储物箱和备用件。
// 骨架在 arsenal-tank.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { grow, rect } from '../kit.js';
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { cage, hazard, mast, plate, plough, quad, reel, slab } from './arsenal-kit.js';

export default function makeAnvilUs(p, v) {
  const lite = !!v.lite;
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick },
    wide: 1.08, half: 2.1, track: [1.3, 2.0], zf: 3.7, zr: -3.8, run: [[-3.72, 0.6], [-3.3, 0.08], [2.8, 0.08], [3.5, 0.58], [3.54, 0.92], [3.2, 1.14], [-3.4, 1.14], [-3.74, 0.94]], wheels: [[2.98, 0.68, 0.6], [-3.18, 0.72, 0.62]],
    ring: [1.46, 0], ringR: 1.45, gun: [1.94, 1.7], lamps: [1.6, 1.12, 3.3], tails: [1.62, 1.14, -3.81],
    bore: [[0.2, 0], [0.165, 0.25], [0.165, 1.7], [0.245, 1.75], [0.245, 2.55], [0.165, 2.6], [0.155, 4.1], [0, 4.0]], boreCols: p => [p.metal, p.hull, p.hullDark, p.hullDark, p.hull, p.hull, C.pitch],
    hull(k, { S, team }) {
      // 车体：首上几乎是平的，整个顶面是一块大平板，车尾略低
      k.side('paint', [p.deep, p.hull, p.deep], [[-3.8, 0.55], [2.95, 0.45], [3.7, 0.86], [3.56, 1.06], [2.05, 1.44], [-3.58, 1.46], [-3.8, 1.3]], -1.34, 1.34, lite ? 0 : 0.1);
      for (const s of S) {
        k.plan('paint', p.hullDark, [[s * 1.28, -3.8], [s * 2.1, -3.8], [s * 2.1, 3.3], [s * 1.95, 3.5], [s * 1.28, 3.5]], [[1.1, 0], [1.22, 0]], { cap: p.hullDark });
        const h = 0.72 * p.skirt, y = 1.12 - h; if (lite) slab(k, 'paint', p.hull, s * 2.12, y, 1.0, 0.06, h, 4.6, s < 0 ? 'l' : 'r'); else for (let i = 0; i < 5; i++) slab(k, 'paint', i % 2 ? p.hullDark : p.hull, s * 2.12, y, 2.82 - i * 0.93, 0.06, h, 0.87, s < 0 ? 'lfb' : 'rfb');      // 侧裙：五块大板
        cage(k, p.steel, [s * 2.15, 0.42, -3.72], [s * 2.15, 0.42, -1.4], 0.72, 4, [s, 0, 0], { lite, posts: 4 });
        if (!lite) {
          k.push(s * 1.72, 1.22, -3.1).lathe('rubber', [C.rubber, p.metal], [[0.36, 0], [0.36, 0.14], [0, 0.2]], 8).pop();                                    // 翼子板上平放的备用负重轮
          for (let i = 0; i < 2; i++) slab(k, 'paint', [p.stow, p.hullDark], s * 1.72, 1.22, 1.9 + i * 0.62 - (s < 0 ? 0 : 3.0), 0.5, 0.3, 0.52, s < 0 ? 'ulfb' : 'urfb');      // 储物箱：左前两个，右后两个，哪里有空塞哪里
        }
      }
      if (!lite) {
        for (let i = -1; i <= 1; i++) quad(k, 'dark', C.pitch, [i * 0.82 - 0.36, 1.468, -2.66], [i * 0.82 + 0.36, 1.468, -2.66], [i * 0.82 + 0.36, 1.468, -2.15], [i * 0.82 - 0.36, 1.468, -2.15], [0, 1, 0]);      // 动力舱三块大格栅
        for (let i = 0; i < 4; i++) k.push(-0.62 + i * 0.4, 1.3, 2.6, 0, 0.25).cbox('dark', p.metal, 0, 0, 0, 0.3, 0.1, 0.44, 0).pop();                                                                  // 首上压着一排备用履带板
        hazard(k, [-1.25, 0.74, -3.815], [1.25, 0.74, -3.815], 0.24, 8, [0, 0, -1]);
      }
      k.plan('paint', team, rect(-1.1, 1.1, -3.5, -2.76).map(grow(p.teamArea, 0, -3.13)), [[1.455, 0], [1.5, 0.02]]);      // 队伍色第二块：车尾的动力舱盖（炮塔转开也看得见）
      // 兽栏：一整块又宽又直的推土铲
      plough(k, p.metal, p.steel, [[-2.2, 3.98], [-1.75, 4.2], [1.75, 4.2], [2.2, 3.98]], 0.16, 1.04, 0.28, { ribs: lite ? [] : [0.25, 0.5, 0.75] }); for (const s of S) slab(k, 'dark', p.metal, s * 1.0, 0.5, 3.72, 0.18, 0.2, 0.6, 'ulr');
    },
    turret(k, { team, S }) {
      // 炮塔：一块方正的大平板，前面两个面略向后折；顶沿的斜边是色带
      const P = [[-0.72, 1.98], [-1.74, 1.36], [-1.82, -1.3], [-1.6, -1.56], [1.6, -1.56], [1.82, -1.3], [1.74, 1.36], [0.72, 1.98]];
      k.plan('paint', [p.hullDark, p.hull, p.band], P, [[1.54, 0.18], [1.8, 0], [2.27, 0.04], [2.32, 0.14]], { cap: p.field });      // 顶面刷成深色，骨白的车号在灰沙色上才读得出
      plate(k, 'us', v.no ?? p.no, 0, 2.335, 0.12, 2.5 * p.mark, 2.2 * p.mark, { col: p.bone });
      // 尾舱储物筐：中间一块盖板是队伍色，两头塞着油桶和篷布卷
      quad(k, 'dark', p.deep, [-1.6, 1.72, -1.5], [1.6, 1.72, -1.5], [1.6, 1.72, -2.72], [-1.6, 1.72, -2.72], [0, 1, 0]);
      cage(k, p.steel, [-1.62, 1.72, -2.72], [1.62, 1.72, -2.72], 0.44, 3, [0, 0, -1], { lite, posts: 5 }); for (const s of S) cage(k, p.steel, [s * 1.62, 1.72, -1.56], [s * 1.62, 1.72, -2.72], 0.44, 3, [s, 0, 0], { lite, posts: 3 });
      k.plan('paint', team, rect(-0.98, 0.98, -2.6, -1.66).map(grow(p.teamArea, 0, -2.13)), [[1.74, 0], [2.14, 0], [2.19, 0.03]]);
      if (!lite) {
        for (let i = 0; i < 2; i++) slab(k, 'paint', [p.stow, p.hullDark], 1.3, 1.73, -1.9 - i * 0.46, 0.34, 0.44, 0.36, 'ulrfb'); k.tube('cloth', p.cloth, [-1.3, 1.92, -1.72], [-1.3, 1.92, -2.6], 0.19, 0.19, 5);
        for (const s of S) { slab(k, 'paint', [p.stow, p.hullDark], s * 1.92, 1.72, -0.35, 0.24, 0.36, 1.8, s < 0 ? 'ulfb' : 'urfb'); slab(k, 'dark', p.metal, s * 1.9, 1.84, 0.98, 0.2, 0.26, 0.5, s < 0 ? 'ulfb' : 'urfb'); }      // 炮塔两侧的长储物箱和烟幕弹盒
        k.push(-1.22, 2.32, 0.92).lathe('dark', [p.metal, p.hullDark], [[0.2, 0], [0.2, 0.3], [0, 0.34]], 6).pop();                  // 车长周视镜
        slab(k, 'paint', [p.hullDark, p.hull], 1.18, 2.32, 0.72, 0.5, 0.28, 0.62, 'ulrfb');                                            // 炮长镜的方盒
        slab(k, 'dark', p.metal, 1.24, 2.32, -0.86, 0.3, 0.2, 0.34, 'ulrfb'); k.tube('dark', p.metal, [1.24, 2.5, -0.8], [1.24, 2.52, -0.05], 0.035, 0.03, 4);      // 车顶机枪
      }
      mast(k, -1.46, 1.72, -2.56, 2.0, { col: p.amber, halo: p.mastHalo, lite }); k.pool(p.amber, p.mastPool, -1.46, -2.56, 1.5, 1.5);
      reel(k, 0.8, 1.95, -2.95, 0.3, 0.3, 'x', lite ? 6 : 8);
    },
    mantlet(k) { k.cbox('dark', p.metal, 0, 1.64, 1.78, 1.25, 0.62, 0.7, lite ? 0 : 0.08); },
  });
}
