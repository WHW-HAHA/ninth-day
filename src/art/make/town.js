// 街区里的建筑、地标和大件：都往 Builder 里加形状，由 world.js 摆放并合并成大块。
// P：调色板（夜 STYLES.A.pal / 昼 DAYPAL）；R：随机数，调用顺序决定每栋楼的样子，改动顺序会让整座城换样。
import { C } from '../tokens.js';
import { Builder } from '../../builder.js';
import { roof } from '../../city.js';
import { dayRoof, dayFront } from './town-day.js';

const dn3 = v => Math.floor(v / 3) * 3;
/** 一栋楼，原点在占地中心的街面。o: { col, plain（远处的方块）, roof, day（白昼版）, R2（白昼专用的随机数） }。 */
export function house(b, P, R, w, d, floors, o = {}) {
  const h = floors * 3.2, { R2 } = o;
  if (o.day) { const c = o.col ?? R2.pick(P.plaster); b.box('facade', c, 0, 0, 0, w, h, d); if (R2() < 0.6) b.box('wall', P.trim, 0, 3.12, 0, w + 0.24, 0.16, d + 0.24); dayRoof(b, R2, w, d, h, c, !o.plain); if (!o.plain) dayFront(b, R2, w, d, floors, c); if (o.plain) return; }
  if (!o.day) { b.box('facade', o.col ?? R.pick(P.walls), 0, 0, 0, w, h, d); b.box('wall', P.trim, 0, 3.15, 0, w + 0.5, 0.2, d + 0.5); }
  if (o.plain) b.box('wall', o.roof ?? P.roof, 0, h, 0, w, 0.4, d); else {
    if (!o.day) roof(b, P, R, w, d, h);
    if (floors > 7) { b.box('facade', P.walls[4], 0, h, 0, dn3(w * 0.5), 6.4, dn3(d * 0.5)); b.box('metal', P.dark, 0, h + 6.4, 0, 0.2, 9, 0.2); b.add('glow', 'ball', C.mastRed, 0, h + 15.4, 0, 0.7, 0.7, 0.7); }
    for (let i = 0; i < 4; i++) if (R() < 0.6) { const s = i % 2 ? 1 : -1, len = i < 2 ? w : d, u = (Math.floor(R() * (len / 3 - 2)) + 1.5) * 3 - len / 2, col = R.pick(P.awning), n = 8; b.push(i < 2 ? u : s * w / 2, 0, i < 2 ? s * d / 2 : u, i < 2 ? (s > 0 ? 0 : Math.PI) : s * Math.PI / 2); for (let k = 0; k < n; k++) b.box('cloth', k % 2 ? col : P.white, (k - n / 2 + 0.5) * 0.66, 2.7, 0.8, 0.66, 0.09, 1.7, 0, 0.32); b.pop(); }
    if (R() < 0.3) { const s = R() < 0.5 ? -1 : 1; b.box('metal', P.dark, s * w / 2, 4.5, d / 2 + 0.7, 0.4, Math.min(h - 5, 9), 1.4); b.box('glow', R.pick(P.neon), s * w / 2, 4.8, d / 2 + 0.7, 0.52, Math.min(h - 5.6, 8.4), 1.0); }
  }
}

/** 灯塔：石屋、塔身、灯室。T：{ x, z, r }。 */
export function lighthouse(b, P, T) {
  b.push(T.x, 0.18, T.z); b.add('wall', 'cyl', P.concrete, 0, 0, 0, T.r * 2, 0.6, T.r * 2); b.add('wall', 'cyl', P.trim, 0, 0.6, 0, 20, 0.6, 20); b.box('facade', C.towerHouse, 0, 0, 0, 12, 9.6, 12); b.pop();
  b.push(T.x, 9.8, T.z); b.box('wall', P.trim, 0, 0, 0, 13, 0.6, 13); for (let i = 0; i < 7; i++) { const w = 7.6 - i * 0.55; b.add('tower', 'cyl', i % 2 ? C.towerRed : C.towerPale, 0, 0.6 + i * 4, 0, w, 4, w); }
  b.add('metal', 'cyl', P.dark, 0, 28.6, 0, 7, 0.4, 7); b.add('metal', 'ring', P.dark, 0, 29.9, 0, 6.8, 1, 6.8); b.add('glow', 'cyl', C.beacon, 0, 29, 0, 3, 3.4, 3); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.box('metal', P.dark, Math.cos(a) * 1.8, 29, Math.sin(a) * 1.8, 0.16, 3.4, 0.16); } b.add('tower', 'cone', C.towerRed, 0, 32.4, 0, 5, 2.6, 5); b.pop();
}

/** 封路的集装箱：两层，最外侧一层。side = 1 时路是东西向。 */
export function containers(b, R, x, z, side) { for (let i = -3; i <= 3; i++) for (let k = 0; k < (Math.abs(i) < 2 ? 2 : 1); k++) b.box('metal', R.pick([C.crateRed, C.crateTeal, C.crateOchre, C.crateGrey]), x + (side ? 0 : i * 2.7), k * 2.6, z + (side ? i * 2.7 : 0), side ? 6.1 : 2.6, 2.5, side ? 2.6 : 6.1, R.range(-.06, .06)); }

/** 铁皮围栏，从 (x0, z0) 到 (x1, z1)。 */
export function fence(b, P, R, x0, z0, x1, z1) { const ew = z0 === z1, len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / 2.6)); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u, t = R.range(-.04, .04), h = R.range(2.2, 2.6); b.box('metal', R.pick([C.fenceA, C.fenceB, C.fenceC, C.fenceD]), x, 0, z, ew ? len / n - 0.08 : 0.1, h, ew ? 0.1 : len / n - 0.08, t, t); b.box('metal', P.dark, x + (ew ? len / n / 2 : 0), 0, z + (ew ? 0 : len / n / 2), 0.14, 2.9, 0.14); } b.box('metal', P.dark, (x0 + x1) / 2, 2.0, (z0 + z1) / 2, ew ? len : 0.08, 0.08, ew ? 0.08 : len); b.box('wall', P.barrier[0], (x0 + x1) / 2, 0, (z0 + z1) / 2, ew ? len : 0.7, 0.5, ew ? 0.7 : len); }

/** 停着的车（实例化，车身是白的，颜色由实例给）。 */
export function parkedCar(b) {
  const w = C.white;
  b.box('metal', w, 0, 0.42, 0, 1.85, 0.62, 4.3); b.add('metal', 'hull', w, 0, 1.02, -0.25, 1.72, 0.66, 2.6); b.add('glass', 'hull', C.carGlass, 0, 1.08, -0.25, 1.76, 0.5, 2.5); b.box('soft', C.carUnder, 0, 0.36, 0, 1.9, 0.2, 4.4);
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.add('soft', 'cyl', C.carTyre, x * 0.72, 0.36, z * 1.35, 0.72, 0.26, 0.72, 0, 0, -x * Math.PI / 2);
  for (const x of [-1, 1]) { b.box('glass', C.carLamp, x * 0.65, 0.66, 2.13, 0.36, 0.18, 0.08); b.box('glass', C.carTail, x * 0.65, 0.68, -2.13, 0.36, 0.16, 0.08); }
}
/** 车在小影子图里的样子：车身、车厢两个盒子（没有轮子和灯）。 */
export function carShade() { const b = new Builder(); b.box('soft', C.white, 0, 0.36, 0, 1.88, 0.68, 4.35); b.add('soft', 'hull', C.white, 0, 1.02, -0.25, 1.72, 0.66, 2.6); return b; }
