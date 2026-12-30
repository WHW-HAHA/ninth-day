// 铁砧 · 美系：M1A2 · 五〇改。一只锤头：炮塔和车体一样宽，是四大块平板拼起来的，后面拖着一座伸出车尾的巨大弹舱；两侧各挂一只导弹和无人机的箱架。
// 超大的东西：炮塔加弹舱这一整块平顶。俯视：最宽的方块，两边挂架凸出去，车头一把比车还宽的直铲。识别色：两侧挂架，「两条平行的蓝」。五〇改：无人炮塔、泄压弹舱、挂架、短而极粗的炮、尾部供电插座。
// 骨架在 arsenal-tank.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { armour, beam, cable, disc, patch, quad, shrine, slab, slash, socket, spool, stencil, strap } from './arsenal-kit.js';

export default function makeAnvilUs(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.08, skin = [p.hull, p.edge, p.hullDark], blue = [p.id, p.id, p.idDark];
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    half: 2.48, ash: 1.28, track: [1.18, 2.29], zf: 3.75, zr: -3.85, run: [[-3.76, 0.62], [-3.3, 0.08], [2.8, 0.08], [3.6, 0.62], [3.66, 0.98], [3.2, 1.22], [-3.4, 1.2], [-3.8, 0.95]], wheels: [[2.96, 0.7, 0.64], [-3.18, 0.7, 0.62]], road: [[2.0, 1.0, 0, -1.0, -2.0], 0.46, 0.4],
    mg: [-1.3, 2.62, 2.25], ring: [1.42, -0.15], ringR: 1.5, gun: [2.02, 1.62], lamps: [0.96, 1.2, 3.7], tails: [1.74, 1.1, -3.83],
    bore: [[0.5, 0], [0.5, 1.0], [0.38, 1.12], [0.375, 2.1], [0.375, 2.36], [0.35, 3.1], [0.46, 3.14], [0.46, 3.6], [0.24, 3.62], [0, 3.4]], boreCols: () => [p.hullDark, p.hullDark, p.gun, p.band, p.gun, p.dark, p.dark, p.dark, C.pitch],
    hull(k, { S }) {
      // 车体：一整块大平板
      k.side('paint', p.hullDark, [[-3.76, 0.55], [2.9, 0.42], [3.7, 0.8], [3.56, 0.98], [2.2, 1.32], [-3.6, 1.26], [-3.82, 1.12]], -1.24, 1.24, 0, { cap: false, base: false });
      const g = (x, z) => [x, 1.14 + (3.56 - z) * 0.26, z]; armour(k, skin, [g(-1.2, 3.66), g(1.2, 3.66), g(1.2, 2.1), g(-1.2, 2.1)], 0.28, { bevel, skip: [2] });
      for (const s of S) {
        k.plan('paint', p.hullDark, [[s * 1.16, -3.8], [s * 2.33, -3.8], [s * 2.33, 2.7], [s * 1.16, 2.7]], [[1.18, 0], [1.34, 0]], { cap: p.hullDark });
        for (let i = 0; i < (lite ? 1 : 2); i++) { const L = lite ? 6.6 : 3.26, z1 = 2.8 - i * (L + 0.08), z0 = z1 - L, x = s * 2.59, h = 0.84 * p.skirt; armour(k, skin, [[x - s * 0.08, 1.34, z0], [x - s * 0.08, 1.34, z1], [x, 1.34 - h * 0.55, z1], [x, 1.34 - h, z1 - (i ? 0 : 0.45)], [x, 1.34 - h, z0]], [-s * 0.28, 0, 0], { bevel, skip: [3] }); }      // 侧裙：每边只有两块，又长又厚
        if (!lite) stencil(k, v.no ?? p.no, [s * 2.61, 0.93, 1.42], [0, 0, -s], [0, 1, 0], 0.64 * p.mark, { col: p.bone });
      }
      // 兽栏：一把直的推土铲，两头往前收，把扑上来的东西兜住
      const blade = [[-2.84, 4.72], [-2.1, 4.26], [2.1, 4.26], [2.84, 4.72]]; for (let i = 0; i < 3; i++) { const [ax, az] = blade[i], [bx, bz] = blade[i + 1]; armour(k, [p.dark, p.steel, p.dark], [[ax, 1.24, az - 0.2], [bx, 1.24, bz - 0.2], [bx, 0.12, bz], [ax, 0.12, az]], [0, 0, -0.3], { bevel: lite ? 0 : 0.11, back: true, cls: 'dark', skip: i === 1 ? [] : [i ? 3 : 1] }); }
      for (const s of S) beam(k, p.dark, [s * 0.95, 0.66, 3.4], [s * 0.95, 0.66, 4.05], 0.32, 0.32);
    },
    turret(k, { team, S }) {
      // 底座：暗的一圈，只在板缝里看得见
      k.plan('paint', p.deep, [[-0.75, 1.9], [-1.85, 1.1], [-1.9, -1.6], [1.9, -1.6], [1.85, 1.1], [0.75, 1.9]], [[1.5, 0.12], [2.26, 0.06]], { cap: p.deep });
      for (const s of S) { armour(k, skin, [[s * 0.72, 2.4, 2.5], [s * 2.04, 2.4, 1.56], [s * 2.16, 2.4, 0.62], [s * 0.72, 2.4, 0.62]], [0, -0.88, 0], { bevel, skip: [3] }); }      // 炮口两边：两大块前装甲
      armour(k, skin, [[-2.16, 2.52, 0.54], [2.16, 2.52, 0.54], [2.2, 2.52, -1.72], [-2.2, 2.52, -1.72]], 0.98, { bevel });                                                                                                                                                       // 顶甲：一整块平板
      // 弹舱：和炮塔一样宽，一直伸到车尾外面；顶上三块泄压盖
      armour(k, skin, [[-2.04, 2.44, -1.8], [2.04, 2.44, -1.8], [2.04, 2.44, -4.2], [1.74, 2.44, -4.52], [-1.74, 2.44, -4.52], [-2.04, 2.44, -4.2]], 0.84, { bevel, skip: [0], back: !lite });
      for (let i = -1; i <= 1; i++) armour(k, [p.hullDark, p.hull, p.deep], [[i * 1.24 - 0.55, 2.51, -2.3], [i * 1.24 + 0.55, 2.51, -2.3], [i * 1.24 + 0.55, 2.51, -4.02], [i * 1.24 - 0.55, 2.51, -4.02]], 0.08, { bevel: 0, skip: lite ? [0, 1, 2, 3] : [0] });
      if (!lite) for (const s of S) for (const z of [-2.55, -3.2, -3.85]) slab(k, 'paint', [p.hull, p.hullDark], s * 2.12, 1.62, z, 0.2, 0.74, 0.26, s < 0 ? 'ulfb' : 'urfb');      // 弹舱两侧的扶壁
      strap(k, team, [[-2.06, 1.9], [-2.06, 2.38], [-1.96, 2.456], [1.96, 2.456], [2.06, 2.38], [2.06, 1.9]], -1.92 - 0.24 * p.teamArea, -1.92);                                                                                                                                  // 识别带
      stencil(k, v.no ?? p.no, [0, 2.538, -0.82], [-1, 0, 0], [0, 0, 1], 1.6 * p.mark, { col: p.bone }); if (!lite) { patch(k, p.deep, [[-0.03, 0.1], [0.03, 0.1], [0.03, 0.48], [-0.03, 0.48]], 2.52); patch(k, p.deep, [[-2.1, 0.02], [2.1, 0.02], [2.1, 0.07], [-2.1, 0.07]], 2.52); }      // 编号
      slash(k, p.bone, [0, 1.4], p.slash, [[[[-2.09, 0.1], [2.09, 0.1], [2.09, 0.47], [-2.09, 0.47]], 2.52], [[[2.07, 0.56], [1.98, 1.5], [0.8, 2.34], [-0.8, 2.34], [-1.98, 1.5], [-2.07, 0.56]], 2.56, [0.15, p.hullDark]]]);      // 白斜条：顶甲前沿（让开编号），接一块斜铺在两片前装甲上、跨过炮盾的薄钢板
      // 两侧挂架：四联装的箱子，挂在炮塔外面，中间留缝
      for (const s of S) {
        armour(k, blue, [[s * 2.28, 2.42, 0.8], [s * 3.0, 2.32, 0.8], [s * 3.0, 2.32, -2.06], [s * 2.28, 2.42, -2.06]], 0.68, { bevel, back: !lite }); quad(k, 'glowS', p.strip, [s * 2.83, 2.362, 0.55], [s * 2.9, 2.352, 0.55], [s * 2.9, 2.352, -1.8], [s * 2.83, 2.362, -1.8], [0, 1, 0]); if (lite) continue;
        for (const y of [1.88, 2.16]) for (const x of [2.47, 2.79]) disc(k, 'dark', C.pitch, s * x, y, 0.81, 0.12, 6, 'z', 1); beam(k, p.dark, [s * 2.05, 1.9, -0.45], [s * 2.36, 1.9, -0.45], 0.9, 0.2);
      }
      if (!lite) { k.push(1.35, 2.38, 1.12).lathe('dark', [p.dark, p.gun, p.dark], [[0.32, 0], [0.32, 0.22], [0.25, 0.34], [0, 0.36]], 8).pop(); slab(k, 'dark', [p.gun, p.dark], -1.3, 2.4, 1.02, 0.52, 0.34, 0.62, 'ulrfb'); k.tube('dark', p.dark, [-1.3, 2.6, 1.3], [-1.3, 2.62, 2.2], 0.09, 0.08, 5); }      // 周视镜；遥控机枪
      // 弹舱后面：线盘、插座、一只备用负重轮，粗缆从插座翻上弹舱
      spool(k, 0, 2.0, -4.86, 0.44, 0.7, lite ? 5 : 7); socket(k, p.dark, -1.1, 2.02, -4.5, 0.34, lite ? 5 : 7); if (!lite) { disc(k, 'rubber', C.rubber, 1.1, 2.02, -4.54, 0.4, 8, 'z', -1); cable(k, C.rubber, [[-1.1, 2.08, -4.68], [-1.02, 2.58, -4.6], [-0.62, 2.56, -2.4]]); }
      shrine(k, 1.76, 2.44, -3.96, 1, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 1.76, -3.96, 1.6, 1.6);                                                                                                                  // 灯龛
    },
    mantlet(k) { k.cbox('dark', p.dark, 0, 1.52, 1.55, 1.3, 0.94, 1.3, lite ? 0 : 0.09); },
  });
}
