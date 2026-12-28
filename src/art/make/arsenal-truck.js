// 末街 · 连枷（火箭发射车）三个体系共用的骨架：影子和灯、大梁、车轮、转盘、发射箱的铰轴。
// 骨头的名字和 rain.js 完全一样（hull、launcher、box、wheel0L…），发射箱静止时抬起 0.5 弧度，游戏里的动画不用改。四轴的车多两根 wheel3L / wheel3R，动画按名字找轮子，会一起转。
// 每个体系只写自己的驾驶室、车身和发射器（rain-cn.js、rain-us.js、rain-ru.js），尺寸放在一张表 D 里交进来。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { quad, slab } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI, HINGE = [0, 1.8, -3.3], PIVOT = [0, 1.35, -2.3];
/** 发射口：朝前或朝后的一个暗色多边形洞。n 边，face 是 1（朝车头）或 -1（朝车尾）。 */
export function mouth(k, col, x, y, z, r, n, face) { const P = Array.from({ length: n }, (_, i) => { const a = (i + 0.5) / n * PI * 2; return [x + Math.cos(a) * r, y + Math.sin(a) * r, z]; }); for (let i = 1; i + 1 < n; i++) quad(k, 'dark', col, P[0], P[i], P[i + 1], P[i + 1], [0, 0, face]); return k; }
/**
 * D：{ use 这辆车交给骨架的参数（灯、光、缩放：lamp、lampThrow、lampHalo、tail、tailPool、box）, axles [z…] 各轴的位置（第一轴转向）, zf, zr 车头车尾, half 半宽, lamps [x, y, z], tails [x, y, z],
 *      body(k, q) 驾驶室和车身（挂在 hull 上）, cradle(k, q) 转盘上的托架（挂在 launcher 上）, box(k, q) 发射器（挂在 box 上，按放平的样子画），返回 { tubes: [[x, y]…], front, back } 发射口在箱子正面的位置和前后两个面的 z }
 */
export function truck(p, { team, lite }, D) {
  const k = new Kit(), U = D.use, q = { p, team, lite, S };
  k.shadow(0, (D.zf + D.zr) / 2, D.half + 0.55, (D.zf - D.zr) / 2 + 0.7, 0.8); for (const s of S) k.throwLight(U.lamp, U.lampThrow, s * D.lamps[0], D.lamps[2] - 0.2, 2.1, 9); k.pool(U.tail, U.tailPool, 0, D.zr - 0.5, 2.4, 1.2);
  k.bone('hull', 'root', 0, 0.75, 0); slab(k, 'dark', p.metal, 0, 0.78, (D.zf + D.zr) / 2 - 0.2, 0.95, 0.3, D.zf - D.zr - 0.6, 'ulrb'); D.body(k, q);
  for (const s of S) {
    const [x, y, z] = D.lamps; quad(k, 'glow', U.lamp, [s * x - 0.14, y, z], [s * x + 0.14, y, z], [s * x + 0.14, y + 0.16, z], [s * x - 0.14, y + 0.16, z], [0, 0, 1]); k.halo(U.lamp, U.lampHalo, s * x, y + 0.08, z + 0.1, 0.5, 0.003);
    const [a, b, c] = D.tails; quad(k, 'glow', U.tail, [s * a - 0.1, b, c], [s * a + 0.1, b, c], [s * a + 0.1, b + 0.1, c], [s * a - 0.1, b + 0.1, c], [0, 0, -1]);
  }
  D.axles.forEach((z, i) => S.forEach(s => { k.bone('wheel' + i + (s < 0 ? 'L' : 'R'), 'root', s * 1.0, 0.63, z); k.push(s * 0.9, 0.63, z, 0, 0, -s * PI / 2).lathe('rubber', [C.rubber, C.rubber, p.metal], lite ? [[0.63, 0], [0.63, 0.36], [0, 0.36]] : [[0.63, 0], [0.63, 0.34], [0.44, 0.4], [0, 0.34]], lite ? 6 : 8).pop(); }));
  k.bone('launcher', 'hull', ...PIVOT); k.push(0, 1.05, PIVOT[2]).lathe('dark', [C.pitch, p.metal], [[0.95, 0], [0.95, 0.22], [0.7, 0.3]], lite ? 8 : 10).pop(); D.cradle(k, q);
  k.bone('box', 'launcher', ...HINGE); k.push(0, HINGE[1] - HINGE[1] * U.box, HINGE[2] - HINGE[2] * U.box, 0, 0, 0, U.box); const B = D.box(k, q); k.pop();
  const rel = (x, y, z) => [x, y - HINGE[1], z - HINGE[2]].map(v => +(v * U.box).toFixed(3)), ys = B.tubes.map(t => t[1]), my = (Math.min(...ys) + Math.max(...ys)) / 2;
  return k.occlude(0.2).done('hard', { rest: { box: [-0.5, 0, 0] }, at: { muzzle: rel(0, my, B.front + 0.25), breech: rel(0, my, B.back - 0.4), tubes: B.tubes.map(([x, y]) => rel(x, y, B.front + 0.1)) } });
}
