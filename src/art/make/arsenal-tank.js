// 末街 · 铁砧（主战坦克）三个体系共用的骨架，第二版（五〇改）：影子和灯、两条宽履带和负重轮、车体骨头、炮塔座圈、火炮、炮管。
// 骨头的名字和 anvil.js 完全一样（hull、turret、gun、barrelL、barrelR、linkFL/RL/FR/RR），游戏里的动画不用改。
// 每个体系只写自己的车体、炮塔和火炮外形（anvil-cn.js、anvil-us.js、anvil-ru.js），尺寸放在一张表 D 里交进来。加第四个体系照着写一份。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { disc, finish, mm, occludeKeeping, quad, share, slab, soot } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI;
/**
 * 把车体上又高又大的板在 y 高度横切一刀（每切一个三角形多出一到两个），烟灰的渐变才停在一条平线上，不会顺着长三角形斜拉上去。在 soot() 之前调用。
 * 只切根和车体上、上下两头都离 y 超过 reach 米、而且够大的三角形：小面不切，省三角形。火箭车的骨架也用它。
 */
export function level(k, y, reach = 0.3) {
  const A = k.a, W = { p: 3, n: 3, c: 3, s: 4, i: 4, w: 4 }, keys = Object.keys(W), on = new Set(['root', 'hull'].map(n => k.idx(n))), N = Object.fromEntries(keys.map(q => [q, []]));
  const get = v => Object.fromEntries(keys.map(q => [q, A[q].slice(v * W[q], (v + 1) * W[q])])), put = v => { for (const q of keys) for (const e of v[q]) N[q].push(e); }, at = (a, b) => { const t = (y - a.p[1]) / (b.p[1] - a.p[1]), m = (u, v) => u.map((e, j) => e + (v[j] - e) * t); return { ...a, p: m(a.p, b.p), n: m(a.n, b.n), c: m(a.c, b.c) }; };
  for (let v = 0; v < A.p.length / 3; v += 3) {
    const T = [get(v), get(v + 1), get(v + 2)], ys = T.map(q => q.p[1]), u = T[1].p.map((e, j) => e - T[0].p[j]), w = T[2].p.map((e, j) => e - T[0].p[j]), big = Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) > 0.6;
    if (!big || T[0].s[3] > 0 || !on.has(T[0].i[0]) || Math.min(...ys) > y - 0.1 || Math.max(...ys) < y + reach) { T.forEach(put); continue; }
    for (const side of [1, -1]) { const P = []; for (let j = 0; j < 3; j++) { const a = T[j], b = T[(j + 1) % 3], ia = side * (y - a.p[1]) >= 0, ib = side * (y - b.p[1]) >= 0; if (ia) P.push(a); if (ia !== ib) P.push(at(a, b)); } for (let j = 1; j + 1 < P.length; j++) [P[0], P[j], P[j + 1]].forEach(put); }
  }
  k.a = N; return k;
}
/**
 * D：{ use 这辆车交给骨架的参数（灯、光、缩放、烟灰：lamp、lampThrow、lampHalo、tail、tailPool、turret、gunLength、gunThick、ash、ashK、size 整车等比缩放：下面所有尺寸都按没缩的写，最外廓半宽缩完不超过 2.55 米，两车才能在 12 米的街上交会）, half 车体最宽处的半宽（影子用）, track [内沿, 外沿], run [[z, y]…] 履带侧面轮廓,
 *      wheels [[z, y, 半径]×2] 前后两个带履带板的轮（先前后后）, road [[z…], y, 半径] 裙板下面露出来的负重轮, zf, zr 车头车尾, ash 烟灰渐变到哪个高度为止（裙板顶）, ring [y, z] 座圈, gun [y, z] 耳轴（炮塔里的坐标，z 从座圈中心算）,
 *      mg [x, y, z] 车长机枪的枪口（炮塔里的坐标，和 gun 同一套；不写就是炮旁边的并列机枪）, vent [x, y, z] 受伤冒烟的地方（不写就是动力舱盖）,
 *      bore [[半径, 长度]…] 炮管轮廓（从 gun 的 z 往前 0.5 米起）, boreCols() 每一段的颜色, lamps [x, y, z] 前灯, tails [x, y, z] 尾灯, hull(k, q)、turret(k, q)、mantlet(k, q)：各体系自己画。q = { p, team, lite, S } }
 */
export function tank(p, { team, lite }, D) {
  const k = new Kit(), U = D.use, q = { p, team, lite, S }, [xi, xo] = D.track, xm = (xi + xo) / 2; k.push(0, 0, 0, 0, 0, 0, U.size);
  k.shadow(0, (D.zf + D.zr) / 2, D.half + 0.95, (D.zf - D.zr) / 2 + 0.95, 0.9); for (const s of S) k.throwLight(U.lamp, U.lampThrow, s * D.lamps[0], D.lamps[2] + 0.5, 2.6, 9); k.pool(U.tail, U.tailPool, 0, D.zr - 0.75, 2.6, 1.3);
  for (const s of S) {
    k.side('rubber', C.rubber, D.run, Math.min(s * xi, s * xo), Math.max(s * xi, s * xo), 0, s < 0 ? { cap: false } : { base: false });
    if (!lite) { const [zs, y, r] = D.road; for (const z of zs) disc(k, 'dark', p.dark, s * (xo + 0.015), y, z, r, 6, 'x', s); }
    D.wheels.forEach(([z, y, r], i) => {                                 // 带履带板的轮：几块履带板绕着它转，车一走就看得见履带在动
      const x = s * xm; k.bone('link' + (i ? 'R' : 'F') + (s < 0 ? 'L' : 'R'), 'root', x, y, z); const n = lite ? 3 : 5;
      for (let j = 0; j < n; j++) { k.push(x, y, z, 0, j / n * PI * 2); slab(k, 'dark', C.steel, 0, r - 0.13, 0, xo - xi - 0.06, 0.13, 0.26, lite ? 'u' : 'uf'); k.pop(); }
    });
    k.on('root');
  }
  k.bone('hull', 'root', 0, 0.55, 0); D.hull(k, q);
  for (const s of S) {                                                   // 前灯埋在板缝里，只露一条；尾灯很小
    const [x, y, z] = D.lamps; slab(k, 'dark', p.dark, s * x, y - 0.03, z - 0.14, 0.46, 0.26, 0.26, 'ulr'); quad(k, 'glow', U.lamp, [s * x - 0.16, y + 0.03, z], [s * x + 0.16, y + 0.03, z], [s * x + 0.16, y + 0.13, z], [s * x - 0.16, y + 0.13, z], [0, 0, 1]); k.halo(U.lamp, U.lampHalo, s * x, y + 0.09, z + 0.1, 0.42, 0.0026);
    const [a, b, c] = D.tails; quad(k, 'glow', U.tail, [s * a - 0.09, b, c], [s * a + 0.09, b, c], [s * a + 0.09, b + 0.07, c], [s * a - 0.09, b + 0.07, c], [0, 0, -1]);
  }
  const [ry, rz] = D.ring; k.bone('turret', 'hull', 0, ry, rz); k.push(0, ry - ry * U.turret, rz, 0, 0, 0, U.turret);
  k.push(0, ry - 0.1, 0).lathe('dark', C.pitch, [[D.ringR ?? 1.3, 0], [D.ringR ?? 1.3, 0.24]], lite ? 8 : 10).pop();      // 座圈：炮塔和车体之间的一圈暗缝，炮塔像压在车上
  D.turret(k, q);
  const [gy, gz] = D.gun; k.bone('gun', 'turret', 0, gy, gz); D.mantlet(k, q);
  k.bone('barrelL', 'gun', 0, gy, gz + 0.5); k.bone('barrelR', 'gun', 0, gy, gz + 0.5); const from = k.a.p.length;
  k.push(0, gy, gz + 0.5, 0, PI / 2).lathe('metal', D.boreCols(), D.bore.map(([r, y]) => [r * U.gunThick, y * U.gunLength]), lite ? 5 : 7, { off: 0.25 }).pop(); share(k, from, 'barrelL', 'barrelR');
  k.pop(); k.pop();
  const L = Math.max(...D.bore.map(b => b[1])) + 0.1;
  level(k, D.ash * U.size); soot(k, U.ash, D.ash * U.size, 0.5 * U.size, U.ashK, ['root', 'hull'], [p.id, p.idDark, p.bone, p.band, team]);      // 烟灰只在车体下面一截；识别色、字、转动的部件不染
  // 动画和开火要用的尺寸都跟着模型走（src/game/models.js、unit-anim.js）：muzzle 相对炮管；mg 相对炮塔；links 前后轮的半径，履带按它转；vent 相对整车
  const T = U.turret * U.size, mg = D.mg ?? [0.36, gy + 0.05, gz + 1.1], vent = D.vent ?? [0.5, 2, D.zr + 1.1];
  return finish(occludeKeeping(k, 0.2 * U.size, p.bone), { at: { muzzle: [0, 0, +(L * U.gunLength * T).toFixed(3)], mg: mm([mg[0] * T, (mg[1] - ry) * T, mg[2] * T]), links: mm(D.wheels.map(w => w[2] * U.size)), vent: mm(vent.map(v => v * U.size)) } });
}
