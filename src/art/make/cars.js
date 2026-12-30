// 第九日 · 驮马（吉普车）和牧犬（步兵车）：C-099 的临时模型，三个军械体系共用一个形体，只换颜色（参数文件 unit.mule.* / unit.herd.*）。
// 用户 12-29：美术他以后统一设计，先把规则和手感做出来。所以形体简单干净、比例像真车；以后换正式模型只要保持骨头名字和 at 里的锚点，游戏代码不用改。
// 驮马的骨头：hull、wheel0L…wheel1R、turret（车顶机枪座）、gun（在 turret 里俯仰）、crate0 / crate1（车斗里的两只弹药箱，卸下一只少一只）。牧犬借坦克的骨架 arsenal-tank.js，骨头完全一样，at.mg 是导弹筒口。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { level, tank } from './arsenal-tank.js';
import { armour, beam, disc, finish, mm, occludeKeeping, quad, slab, slash, socket, soot, stencil, strap } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI, R = 0.52;

/** 驮马：长 5.3 米、宽 2.5 米、车顶高 2 米。车头短、驾驶室在中间、后面是敞着的车斗；车顶一挺遥控机枪，旁边一只跟着它转的探照灯。 */
export function makeMule(p, v) {
  const k = new Kit(), lite = !!v.lite, bevel = lite ? 0 : 0.05, skin = [p.hull, p.edge, p.hullDark], X = 1.18; k.push(0, 0, 0, 0, 0, 0, p.size);
  k.shadow(0, 0, X + 0.5, 3.2, 0.86); for (const s of S) k.throwLight(p.lamp, p.lampThrow, s * 0.8, 2.6, 2.2, 10); k.pool(p.tail, p.tailPool, 0, -3.1, 1.8, 1);
  k.bone('hull', 'root', 0, 0.6, 0);
  // 车底和轮子之间的窄身，上面才是车宽；轮拱是从车身上伸出来的四块厚板
  k.side('paint', p.deep, [[-2.5, 0.52], [2.3, 0.52], [2.5, 0.74], [2.5, 1.06], [-2.5, 1.06]], -0.8, 0.8, 0, { cap: p.deep, base: p.deep });
  k.side('paint', p.hullDark, [[-2.55, 1.02], [2.6, 1.02], [2.6, 1.2], [1.2, 1.42], [-2.55, 1.42]], -X, X, 0, { cap: p.hullDark, base: p.hullDark });
  armour(k, skin, [[-1.02, 1.26, 2.56], [1.02, 1.26, 2.56], [1.02, 1.47, 1.26], [-1.02, 1.47, 1.26]], 0.1, { bevel });      // 引擎盖
  quad(k, 'dark', C.pitch, [-0.62, 0.66, 2.62], [0.62, 0.66, 2.62], [0.62, 1.14, 2.62], [-0.62, 1.14, 2.62], [0, 0, 1]);      // 散热口
  beam(k, [p.steel, p.dark], [-1.24, 0.74, 2.82], [1.24, 0.74, 2.82], 0.26, 0.34, { ends: true }); if (!lite) for (const s of S) beam(k, p.dark, [s * 0.62, 0.9, 2.84], [s * 0.62, 1.3, 2.72], 0.1, 0.1);      // 保险杠：撞开小物件用的
  // 驾驶室：前后斜、侧面直；窗是一条暗带
  k.side('paint', p.hull, [[1.24, 1.4], [0.72, 2.0], [-0.72, 2.0], [-0.84, 1.4]], -X + 0.06, X - 0.06, 0, { cap: p.hull, base: p.hull });
  quad(k, 'dark', C.pitch, [-0.96, 1.5, 1.166], [0.96, 1.5, 1.166], [0.9, 1.9, 0.82], [-0.9, 1.9, 0.82], [0, 0.6, 1]);
  for (const s of S) { const x = s * (X - 0.045); quad(k, 'dark', C.pitch, [x, 1.5, 1.0], [x, 1.5, 0.16], [x, 1.88, 0.16], [x, 1.88, 0.74], [s, 0, 0]); quad(k, 'dark', C.pitch, [x, 1.5, 0.04], [x, 1.5, -0.68], [x, 1.88, -0.62], [x, 1.88, 0.04], [s, 0, 0]); }
  armour(k, [p.id, p.id, p.idDark], [[-0.98, 2.08, 0.66], [0.98, 2.08, 0.66], [0.98, 2.08, -0.68], [-0.98, 2.08, -0.68]], 0.1, { bevel }); slash(k, p.bone, [0, 0], p.slash, [[[[-0.95, 0.63], [0.95, 0.63], [0.95, -0.65], [-0.95, -0.65]], 2.08], ...S.map(s => [[[s * 0.99, -0.71], [s * 0.99, 0.71], [s * 1.115, 0.71], [s * 1.115, -0.71]], 2]),
    [[[1.04, -2.5], [1.04, -0.9], [1.16, -0.9], [1.16, -2.5]], 1.7], [[[-0.97, 1.31], [-0.68, 1.31], [-0.68, 1.6], [-0.97, 1.6]], (x, z) => 1.47 - (z - 1.26) * 0.1615], [[[-1.16, 1.24], [-1.04, 1.24], [-1.04, 2.5], [-1.16, 2.5]], (x, z) => 1.42 - (z - 1.2) * 0.157], [[[-1.31, 1.1], [-1.19, 1.1], [-1.19, 2.14], [-1.31, 2.14]], 1.18], [[[1.31, -1.1], [1.19, -1.1], [1.19, -2.14], [1.31, -2.14]], 1.18]]);      // 车顶；白斜条中间被机枪座挡住，两头接到左边的斗沿、左后和右前的轮拱上
  strap(k, v.team, [[-X - 0.015, 1.08], [-X - 0.015, 1.4], [-X + 0.05, 1.45], [X - 0.05, 1.45], [X + 0.015, 1.4], [X + 0.015, 1.08]], -1.12 - 0.2 * p.teamArea, -1.12);       // 识别带
  // 车斗：三面矮墙，暗的底
  quad(k, 'dark', p.dark, [-1.0, 1.43, -2.42], [1.0, 1.43, -2.42], [1.0, 1.43, -0.9], [-1.0, 1.43, -0.9], [0, 1, 0]);
  for (const s of S) slab(k, 'paint', [p.edge, p.hull], s * (X - 0.08), 1.4, -1.72, 0.14, 0.3, 1.68, s < 0 ? 'ulrfb' : 'ulrfb'); slab(k, 'paint', [p.edge, p.id], 0, 1.4, -2.5, 2.2, 0.3, 0.12, 'ufb');
  k.push(0, 1.06, -2.62, 0, -PI / 2).lathe('rubber', [C.rubber, p.dark], [[R * 0.82, 0], [R * 0.82, 0.24], [0, 0.26]], lite ? 6 : 9).pop();                                       // 备胎
  for (const s of S) {
    slab(k, 'glow', p.lamp, s * 0.88, 0.98, 2.6, 0.3, 0.14, 0.04, 'f'); k.halo(p.lamp, p.lampHalo, s * 0.88, 1.05, 2.7, 0.36, 0.0024); slab(k, 'glow', p.tail, s * 1.04, 1.12, -2.58, 0.18, 0.1, 0.03, 'b');
    if (!lite) { stencil(k, v.no ?? p.no, [s * (X + 0.012), 1.22, 0.1], [0, 0, -s], [0, 1, 0], 0.32 * p.mark, { col: p.bone }); slab(k, 'dark', [p.steel, p.dark], s * (X + 0.05), 0.5, 0, 0.24, 0.1, 1.9, 'ulrfb'); }                                  // 踏板
    for (const z of [1.62, -1.62]) k.side('paint', [p.edge, p.hullDark, p.edge], [[z - 0.76, 0.92], [z - 0.52, 1.18], [z + 0.52, 1.18], [z + 0.76, 0.92], [z + 0.76, 1.0], [z + 0.56, 1.26], [z - 0.56, 1.26], [z - 0.76, 1.0]].slice(0, 4), Math.min(s * 0.8, s * 1.32), Math.max(s * 0.8, s * 1.32), 0, { cap: p.hullDark, base: p.hullDark });      // 轮拱
  }
  if (!lite) { stencil(k, v.no ?? p.no, [0, 1.384, 1.92], [-1, 0, 0], [0, -0.1615, 1], 0.6 * p.mark, { col: p.bone }); k.tube('dark', p.dark, [-1.02, 1.6, -0.82], [-1.06, 3.1, -1.02], 0.03, 0.015, 3); }
  [1.62, -1.62].forEach((z, i) => S.forEach(s => {
    k.bone('wheel' + i + (s < 0 ? 'L' : 'R'), 'root', s * 1.06, R, z); k.push(s * 0.84, R, z, 0, 0, -s * PI / 2).lathe('rubber', [C.rubber, C.rubber], lite ? [[R, 0], [R, 0.42]] : [[R, 0], [R, 0.34], [R * 0.86, 0.42]], lite ? 7 : 10).pop();
    disc(k, 'dark', p.gun, s * 1.263, R, z, lite ? R : R * 0.86, lite ? 7 : 10, 'x', s, 0); if (!lite) disc(k, 'dark', p.dark, s * 1.275, R, z, R * 0.42, 5, 'x', s);
  }));
  for (let i = 0; i < 2; i++) { const x = i ? 0.48 : -0.48; k.bone('crate' + i, 'hull', x, 1.44, -1.64); slab(k, 'paint', [p.crate, p.crateDark], x, 1.44, -1.64, 0.84, 0.5, 1.2, 'ulrfb'); slab(k, 'dark', p.dark, x, 1.43, -1.64, 0.86, 0.53, 0.12, 'ulr'); }
  // 车顶机枪座：转盘、一块挡板、机枪、弹箱，左边是探照灯
  const tz = -0.06, ty = 2.08, gy = 2.46; k.bone('turret', 'hull', 0, ty, tz); k.push(0, ty, tz).lathe('dark', [p.dark, p.gun, p.dark], [[0.5, 0], [0.5, 0.12], [0.3, 0.2], [0, 0.21]], lite ? 7 : 10).pop();
  slab(k, 'dark', p.dark, 0, ty + 0.1, tz, 0.24, 0.36, 0.4, 'lrfb'); slab(k, 'paint', [p.hull, p.hullDark], 0.34, ty + 0.2, tz - 0.05, 0.3, 0.3, 0.5, 'ulrfb');
  armour(k, skin, [[-0.6, 2.86, tz + 0.36], [0.6, 2.86, tz + 0.36], [0.56, 2.22, tz + 0.56], [-0.56, 2.22, tz + 0.56]], [0, -0.02, -0.07], { bevel: lite ? 0 : 0.04, back: true });
  k.bone('gun', 'turret', 0, gy, tz); slab(k, 'dark', [p.gun, p.dark], 0, gy - 0.08, tz - 0.1, 0.18, 0.2, 0.9, 'ulrfb'); k.push(0, gy + 0.02, tz + 0.3, 0, PI / 2).lathe('metal', [p.gun, p.gun, p.dark, p.dark], [[0.07, 0], [0.055, 0.5], [0.042, 1.36], [0.07, 1.38], [0.07, 1.56]].map(([r, y]) => [r * p.gunThick, y]), lite ? 4 : 6).pop();
  slab(k, 'dark', [p.gun, p.dark], -0.42, gy - 0.12, tz + 0.02, 0.34, 0.34, 0.42, 'ulrb'); disc(k, 'glow', p.lamp, -0.42, gy + 0.05, tz + 0.24, 0.16, lite ? 6 : 8, 'z', 1); k.halo(p.lamp, p.lampHalo, -0.42, gy + 0.05, tz + 0.34, 0.5, 0.003);
  k.pop(); level(k, 1.0 * p.size, 0.2); soot(k, p.ash, 1.0 * p.size, 0.45 * p.size, p.ashK, ['root', 'hull'], [p.bone, v.team]);
  const z = a => mm(a.map(q => q * p.size)); return finish(occludeKeeping(k, 0.16 * p.size, p.bone), { at: { muzzle: z([0, 0.02, 1.9]), lamp: z([-0.42, gy + 0.05 - ty, 0.36]), vent: z([0.2, 1.5, 1.9]), crate: z([0, 0, -3.6]) } });
}

/** 牧犬：长 7 米、宽 3.5 米。比坦克窄而高：车体是一只装人的高箱子，车尾一整块跳板；炮塔小而低，一根细长的机炮，左边挂一只双联导弹箱。 */
export function makeHerd(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.07, skin = [p.hull, p.edge, p.hullDark];
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    half: 1.76, ash: 1.15, track: [1.02, 1.6], zf: 3.45, zr: -3.45, run: [[-3.3, 0.6], [-2.9, 0.08], [2.4, 0.08], [3.2, 0.66], [3.26, 0.96], [2.9, 1.14], [-3.0, 1.12], [-3.34, 0.9]], wheels: [[2.62, 0.68, 0.54], [-2.76, 0.64, 0.52]], road: [[1.75, 0.88, 0, -0.88, -1.76], 0.42, 0.36],
    mg: [-1.3, 2.5, 0.95], ring: [2.0, 0.3], ringR: 1.02, gun: [2.4, 0.98], lamps: [1.12, 1.16, 3.36], tails: [1.42, 1.3, -3.5], vent: [0.9, 2.05, 2.0],
    bore: [[0.17, 0], [0.17, 0.5], [0.1, 0.56], [0.085, 2.1], [0.14, 2.12], [0.14, 2.46], [0, 2.36]], boreCols: () => [p.hullDark, p.hullDark, p.gun, p.dark, p.dark, C.pitch],
    hull(k, { S }) {
      k.side('paint', p.deep, [[-3.3, 0.5], [2.6, 0.42], [3.3, 0.86], [3.2, 1.12], [-3.4, 1.12]], -1.04, 1.04, 0, { cap: false, base: false });
      // 车体：一只高箱子，前面一整块长斜甲
      k.side('paint', p.hullDark, [[-3.45, 1.08], [3.3, 1.08], [3.36, 1.2], [1.86, 1.94], [-3.45, 1.94]], -1.66, 1.66, 0, { cap: p.hullDark, base: p.hullDark });
      const g = (x, z) => [x, 1.99 - (z - 1.86) * 0.493, z]; armour(k, skin, [g(-1.56, 3.34), g(1.56, 3.34), g(1.56, 1.92), g(-1.56, 1.92)], [0, -0.14, -0.05], { bevel });
      armour(k, skin, [[-1.6, 2.06, 1.76], [1.6, 2.06, 1.76], [1.6, 2.06, -0.86], [-1.6, 2.06, -0.86]], 0.12, { bevel });
      for (const s of S) armour(k, [p.id, p.id, p.idDark], [[s * 0.1, 2.06, -0.96], [s * 1.6, 2.06, -0.96], [s * 1.6, 2.06, -3.4], [s * 0.1, 2.06, -3.4]], 0.12, { bevel });      // 载员舱顶上两扇长盖板
      slash(k, p.bone, [0, -2.3], p.slash, S.map(s => [[[s * 0.17, -1.03], [s * 1.53, -1.03], [s * 1.53, -3.33], [s * 0.17, -3.33]], 2.06]));      // 白斜条：车尾甲板
      for (const s of S) {
        for (let i = 0; i < (lite ? 1 : 3); i++) { const L = lite ? 5.9 : 1.92, z1 = 2.6 - i * 2.0, z0 = z1 - L; armour(k, skin, [[s * 1.72, 1.72, z0], [s * 1.72, 1.72, z1], [s * 1.8, 1.2, z1], [s * 1.8, 0.72, z1 - (i ? 0 : 0.3)], [s * 1.8, 0.72, z0]], [-s * 0.14, 0, 0], { bevel, skip: [3] }); }                                                // 侧甲：三块厚板，跟在车边的人靠它挡着
        if (!lite) stencil(k, v.no ?? p.no, [s * 1.825, 1.2, -0.36], [0, 0, -s], [0, 1, 0], 0.62 * p.mark, { col: p.bone });
        slab(k, 'dark', p.dark, s * 0.98, 0.5, 3.36, 0.3, 0.36, 0.3, 'ulrf');
      }
      armour(k, [p.hull, p.edge, p.dark], [[-1.34, 1.9, -3.5], [1.34, 1.9, -3.5], [1.34, 0.62, -3.62], [-1.34, 0.62, -3.62]], [0, 0, 0.12], { bevel }); if (!lite) { slab(k, 'dark', p.dark, 0, 1.0, -3.62, 0.7, 0.5, 0.06, 'ulrb'); socket(k, p.dark, 1.46, 1.6, -3.46, 0.16, 6); }      // 跳板
    },
    turret(k, { team, S }) {
      const poly = [[-0.62, 1.12], [-1.0, 0.5], [-1.0, -1.2], [-0.72, -1.46], [0.72, -1.46], [1.0, -1.2], [1.0, 0.5], [0.62, 1.12]]; k.plan('paint', [p.hullDark, p.edge], poly, lite ? [[2.06, 0], [2.74, 0.1]] : [[2.06, 0], [2.66, 0.04], [2.74, 0.14]], { cap: p.hull, base: false });
      strap(k, team, [[-1.02, 2.3], [-1.0, 2.62], [-0.86, 2.755], [0.86, 2.755], [1.0, 2.62], [1.02, 2.3]], -0.9 - 0.22 * p.teamArea, -0.9);                                          // 识别带
      if (!lite) stencil(k, v.no ?? p.no, [0, 2.756, -0.18], [-1, 0, 0], [0, 0, 1], 0.6 * p.mark, { col: p.bone });
      slab(k, 'paint', [p.id, p.idDark], -1.3, 2.26, 0.2, 0.46, 0.44, 1.36, 'ulrfb'); slab(k, 'dark', p.dark, -1.06, 2.36, 0.2, 0.12, 0.2, 0.4, 'uf'); for (const y of [2.38, 2.58]) disc(k, 'dark', C.pitch, -1.3, y, 0.892, 0.085, lite ? 5 : 7, 'z', 1);                        // 双联导弹箱
      slab(k, 'dark', [p.gun, p.dark], 0.62, 2.72, 0.34, 0.36, 0.34, 0.4, 'ulrfb'); quad(k, 'glowS', p.strip, [0.5, 2.88, 0.55], [0.74, 2.88, 0.55], [0.74, 2.94, 0.55], [0.5, 2.94, 0.55], [0, 0, 1]);                                                                                  // 瞄准镜
    },
    mantlet(k) { k.cbox('dark', p.dark, 0, 2.18, 1.1, 0.66, 0.42, 0.62, lite ? 0 : 0.06); },
  });
}
