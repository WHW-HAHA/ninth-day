// 第九日 · 连枷（火箭发射车）三个体系共用的骨架，第二版（五〇改）：影子和灯、脊梁、大车轮、转盘、发射箱的铰轴。
// 骨头的名字和 rain.js 完全一样（hull、launcher、box、wheel0L…），发射箱静止时抬起 0.5 弧度，游戏里的动画不用改。四轴的车多两根 wheel3L / wheel3R，动画按名字找轮子，会一起转。
// 每个体系只写自己的驾驶室、车身和发射器（rain-cn.js、rain-us.js、rain-ru.js），尺寸放在一张表 D 里交进来。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { disc, finish, headlight, heavy, mm, occludeKeeping, quad, slab, soot, wheel } from './arsenal-kit.js';
import { level } from './arsenal-tank.js';

const S = [-1, 1], HINGE = [0, 1.8, -3.3], PIVOT = [0, 1.35, -2.3], R = 0.68;      // 轮子画 0.68 米，整车缩到九成后是 0.61 米；动画从轮轴的高度读半径
/** 发射口：朝前或朝后的一个暗色多边形洞。n 边，face 是 1（朝车头）或 -1（朝车尾）。 */
export const mouth = (k, col, x, y, z, r, n, face) => disc(k, 'dark', col, x, y, z, r, n, 'z', face);
/**
 * D：{ use 这辆车交给骨架的参数（灯、光、缩放：lamp、lampThrow、lampHalo、tail、tailPool、box、ash、ashK、size 整车等比缩放：下面所有尺寸都按没缩的写，最外廓半宽缩完不超过 1.95 米）, axles [z…] 各轴的位置（前两个转向）, track 车轮中心的 x（一个数，或每根轴一个数）, tyre 胎宽（默认 0.56）, rim 轮盘色, hub 轮毂色, twin 灯壳顶的颜色：写了就用通用的两格小灯 headlight(), name 写了就在烘焙时量厚重感（heavy()，超了报警）, limit 改 heavy() 的上下限, zf, zr 车头车尾, half 半宽, spine 脊梁半宽, ash 烟灰渐变到哪个高度为止, lamps [x, y, z], tails [x, y, z],
 *      body(k, q) 驾驶室和车身（挂在 hull 上）, cradle(k, q) 转盘上的托架（挂在 launcher 上）, box(k, q) 发射器（挂在 box 上，按放平的样子画），返回 { tubes: [[x, y]…], front, back } 发射口在箱子正面的位置和前后两个面的 z }
 */
export function truck(p, { team, lite }, D) {
  const k = new Kit(), U = D.use, q = { p, team, lite, S }; k.push(0, 0, 0, 0, 0, 0, U.size);
  k.shadow(0, (D.zf + D.zr) / 2, D.half + 0.55, (D.zf - D.zr) / 2 + 0.7, 0.88); for (const s of S) k.throwLight(U.lamp, U.lampThrow, s * D.lamps[0], D.lamps[2] - 0.2, 2.1, 9); k.pool(U.tail, U.tailPool, 0, D.zr - 0.5, 2.4, 1.2);
  k.bone('hull', 'root', 0, 0.75, 0); slab(k, 'dark', p.dark, 0, 0.7, (D.zf + D.zr) / 2 - 0.2, D.spine * 2, 0.4, D.zf - D.zr - 0.6, 'ulrb'); D.body(k, q);
  for (const s of S) {
    const [x, y, z] = D.lamps; if (D.twin) headlight(k, U, p.dark, s * x, y, z, { lite, shell: D.twin }); else { quad(k, 'glow', U.lamp, [s * x - 0.16, y, z], [s * x + 0.16, y, z], [s * x + 0.16, y + 0.1, z], [s * x - 0.16, y + 0.1, z], [0, 0, 1]); k.halo(U.lamp, U.lampHalo, s * x, y + 0.06, z + 0.1, 0.42, 0.0026); }
    const [a, b, c] = D.tails; quad(k, 'glow', U.tail, [s * a - 0.09, b, c], [s * a + 0.09, b, c], [s * a + 0.09, b + 0.07, c], [s * a - 0.09, b + 0.07, c], [0, 0, -1]);
  }
  D.axles.forEach((z, i) => S.forEach(s => {
    wheel(k, 'wheel' + i + (s < 0 ? 'L' : 'R'), s * (D.track[i] ?? D.track), R, z, R, D.tyre ?? 0.56, { lite, rim: D.rim ?? p.dark, hub: D.hub ?? p.gun, ...(D.hub ? { hubR: 0.5, hubN: 8 } : {}) });
  }));
  k.bone('launcher', 'hull', ...PIVOT); k.push(0, 1.02, PIVOT[2]).lathe('dark', [C.pitch, p.dark], [[1.1, 0], [1.1, 0.26], [0, 0.27]], lite ? 7 : 10).pop(); D.cradle(k, q);
  k.bone('box', 'launcher', ...HINGE); k.push(0, HINGE[1] - HINGE[1] * U.box, HINGE[2] - HINGE[2] * U.box, 0, 0, 0, U.box); const B = D.box(k, q); k.pop(); k.pop();
  const rel = (x, y, z) => [x, y - HINGE[1], z - HINGE[2]].map(v => +(v * U.box * U.size).toFixed(3)), ys = B.tubes.map(t => t[1]), my = (Math.min(...ys) + Math.max(...ys)) / 2;
  level(k, D.ash * U.size); soot(k, U.ash, D.ash * U.size, 0.85 * U.size, U.ashK, ['root', 'hull'], [p.bone, team]);      // 烟灰只在车身下面一截；白漆、队伍带、转动的部件不染
  if (D.name) heavy(k, { white: p.bone, name: D.name + (lite ? '·远档' : ''), limit: D.limit });
  return finish(occludeKeeping(k, 0.2 * U.size, p.bone), { rest: { box: [-0.5, 0, 0] }, at: { muzzle: rel(0, my, B.front + 0.25), breech: rel(0, my, B.back - 0.4), tubes: B.tubes.map(([x, y]) => rel(x, y, B.front + 0.1)), vent: mm([0.6, 2.3, D.zf - 3.3].map(v => v * U.size)) } });
}
