// 末街 · 铁砧（主战坦克）三个体系共用的骨架：影子和灯、两条履带、车体骨头、炮塔座圈、火炮、炮管。
// 骨头的名字和 anvil.js 完全一样（hull、turret、gun、barrelL、barrelR、linkFL/RL/FR/RR），游戏里的动画不用改。
// 每个体系只写自己的车体、炮塔和火炮外形（anvil-cn.js、anvil-us.js、anvil-ru.js），尺寸放在一张表 D 里交进来。加第四个体系照着写一份。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { quad, share, slab } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI;
/**
 * D：{ use 这辆车交给骨架的参数（灯、光、缩放：lamp、lampThrow、lampHalo、tail、tailPool、turret、gunLength、gunThick）, half 履带外沿半宽, track [内沿, 外沿], run [[z, y]…] 履带侧面轮廓, wheels [[z, y, 半径]×2] 前后两个带齿的轮（先前后后）,
 *      zf, zr 车头车尾, ring [y, z] 座圈, gun [y, z] 耳轴（炮塔里的坐标）, bore [[半径, 长度]…] 炮管轮廓, boreCols, lamps [x, y, z] 前灯, tails [x, y, z] 尾灯,
 *      hull(k, q)、turret(k, q)、mantlet(k, q)：各体系自己画。q = { p, team, lite, S } }
 */
export function tank(p, { team, lite }, D) {
  const k = new Kit(), U = D.use, q = { p, team, lite, S }, [xi, xo] = D.track, xm = (xi + xo) / 2, sx = D.wide ?? 1, sz = D.long ?? 1, len = (D.zf - D.zr) * sz, wide = fn => k.scaled(0, 0, 0, sx, 1, sz, fn);      // wide、long：同一套车体整个拉宽、拉长（炮塔不跟着变），三个体系的轮廓靠它拉开
  k.shadow(0, (D.zf + D.zr) / 2 * sz, D.half * sx + 0.95, len / 2 + 0.95, 0.8); for (const s of S) k.throwLight(U.lamp, U.lampThrow, s * D.lamps[0] * sx, D.lamps[2] * sz + 0.5, 2.6, 9); k.pool(U.tail, U.tailPool, 0, D.zr * sz - 0.75, 2.6, 1.3);
  for (const s of S) {
    wide(() => k.side('rubber', C.rubber, D.run, Math.min(s * xi, s * xo), Math.max(s * xi, s * xo), 0, s < 0 ? { cap: false } : { base: false }));
    D.wheels.forEach(([z, y, r], i) => {                                 // 带齿的轮：几块履带板绕着它转，车一走就看得见履带在动
      z *= sz; const x = s * xm * sx; k.bone('link' + (i ? 'R' : 'F') + (s < 0 ? 'L' : 'R'), 'root', x, y, z); const n = lite ? 4 : 6;
      for (let j = 0; j < n; j++) { k.push(x, y, z, 0, j / n * PI * 2); slab(k, 'dark', p.steel, 0, r - 0.13, 0, (xo - xi) * sx - 0.06, 0.13, 0.2, lite ? 'u' : 'ufb'); k.pop(); }
    });
    k.on('root');
  }
  k.bone('hull', 'root', 0, 0.55, 0); wide(() => D.hull(k, q));
  wide(() => { for (const s of S) {                                                   // 前灯、尾灯
    const [x, y, z] = D.lamps; slab(k, 'dark', p.metal, s * x, y, z - 0.16, 0.42, 0.26, 0.3, 'ulr'); quad(k, 'glow', U.lamp, [s * x - 0.15, y + 0.04, z], [s * x + 0.15, y + 0.04, z], [s * x + 0.15, y + 0.21, z], [s * x - 0.15, y + 0.21, z], [0, 0, 1]); k.halo(U.lamp, U.lampHalo, s * x, y + 0.14, z + 0.1, 0.5, 0.003);
    const [a, b, c] = D.tails; quad(k, 'glow', U.tail, [s * a - 0.13, b, c], [s * a + 0.13, b, c], [s * a + 0.13, b + 0.1, c], [s * a - 0.13, b + 0.1, c], [0, 0, -1]);
  } });
  const ry = D.ring[0], rz = D.ring[1] * sz; k.bone('turret', 'hull', 0, ry, rz); k.push(0, ry - ry * U.turret, rz, 0, 0, 0, U.turret);
  k.push(0, ry - 0.04, 0).lathe('dark', C.pitch, [[D.ringR ?? 1.3, 0], [D.ringR ?? 1.3, 0.14]], lite ? 8 : 12).pop();      // 座圈：炮塔和车体之间的一圈暗缝
  D.turret(k, q);
  const [gy, gz] = D.gun; k.bone('gun', 'turret', 0, gy, gz); D.mantlet(k, q);
  k.bone('barrelL', 'gun', 0, gy, gz + 0.5); k.bone('barrelR', 'gun', 0, gy, gz + 0.5); const from = k.a.p.length;
  k.push(0, gy, gz + 0.5, 0, PI / 2).lathe('metal', D.boreCols(p), D.bore.map(([r, y]) => [r * U.gunThick, y * U.gunLength]), lite ? 5 : 7).pop(); share(k, from, 'barrelL', 'barrelR');
  k.pop();
  const L = D.bore[D.bore.length - 1][1] + 0.1;
  return k.occlude(0.2).done('hard', { at: { muzzle: [0, 0, L * U.gunLength * U.turret] } });
}
