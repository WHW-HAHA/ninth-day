// 驮马 · 美洲型（C-292）：主页精细版（src/portal/make/mule_us.py）的低面数版本。每侧一整块厚侧框：前拱、门槛、后拱连成一条不断的肩，轮子的位置是切出来的缺口；引擎盖中间一道宽鼓包，车头方，格栅夹在两拱中间；
// 腰线以上整只座舱暗一档，后面是装满的车斗。和另外两型分得开靠这三样：从上面看亮、暗、亮三段；白斜条在车斗上（亚洲、欧洲型在引擎盖）、引擎盖上是车号；右前翼子板上一只进气箱（p.scoop 多大）。它是吉普：没有履带、裙板、炮塔。
// 和精细版有意不同的，都是为了往下看 55 度的对局镜头：侧框往里收，轮胎伸出 0.24；引擎盖上的号放大；挡板旁多一只探照灯（夜里那道光从这里出来）。
// 骨头和挂点照旧：武器站的位置、枪高 2.46、枪口位置都没动。入口在 mule.js 的 makeMule()。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { armour, disc, finish, headlight, heavy, mm, occludeKeeping, patch, quad, ram, slab, slash, soot, stencil, strap, tub, wheel } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI;
export function muleUs(p, v) {
  const k = new Kit(), lite = !!v.lite, no = v.no ?? p.no, bevel = lite ? 0 : 0.05; k.push(0, 0, 0, 0, 0, 0, p.size);
  const ROOF = 2.08, BELT = 1.54, R = 0.6, OUT = 1.5, FRAME = 1.26, IN = 0.98, TZ = -0.06, AX = [1.8, -1.7], BAND = [0, -2.02], hy = z => 1.7 - (z - 1.05) * 0.15;      // 车顶、腰线、轮半径、轮胎外沿、侧框外沿、引擎盖半宽、武器站的 z、斜条的中线、引擎盖的斜面
  k.shadow(0, 0, OUT + 0.45, 3.3, 0.88); for (const s of S) k.throwLight(p.lamp, p.lampThrow, s * 1.0, 2.7, 2.2, 10); k.pool(p.tail, p.tailPool, 0, -3.1, 1.8, 1);
  k.bone('hull', 'root', 0, 0.6, 0);
  const side = (y, n = 0) => 1.24 + n - (y - BELT) * 0.36, front = y => 1.06 - (y - BELT) * 1.0;      // 座舱上半截的侧面和前面
  for (const s of S) {
    const X = s * FRAME, U = s * 0.88, F = (a, b, c, d) => quad(k, 'paint', p.hullDark, [X, a[1], a[0]], [X, b[1], b[0]], [X, c[1], c[0]], [X, d[1], d[0]], [s, 0, 0]);
    quad(k, 'paint', p.deep, [s * 0.86, 0.42, -2.6], [s * 0.86, 0.42, 2.56], [s * 0.86, 1.3, 2.56], [s * 0.86, 1.4, -2.6], [s, 0, 0]);      // 轮井的内壁，不露空
    // 侧框：上沿一条不断的肩；外侧面绕着两只轮子切
    const T = [[2.72, 0.84], [2.72, 1.12], [2.22, 1.45], [0.98, 1.54], [-2.14, 1.5], [-2.64, 1.14], [-2.64, 0.84]]; for (let i = 0; i + 1 < T.length; i++) { const [az, ay] = T[i], [bz, by] = T[i + 1]; quad(k, 'paint', i === 2 || i === 3 ? p.deck : i === 1 || i === 4 ? p.hullDark : p.deep, [U, ay, az], [X, ay, az], [X, by, bz], [U, by, bz], [0, 1, i < 3 ? 1 : i > 3 ? -1 : 0]); }
    const cut = c => [[c + 0.68, 0.84], [c + 0.32, 1.25], [c - 0.32, 1.25], [c - 0.68, 0.84]], [a, b] = AX.map(cut);
    F(T[0], T[1], a[1], a[0]); F(T[1], T[2], a[1], a[1]); F(T[2], T[3], a[2], a[1]); F(T[3], [0.98, 0.84], a[3], a[2]); F([-0.9, 1.52], [-0.9, 0.84], b[0], b[1]); F([-0.9, 1.52], T[4], b[2], b[1]); F(T[4], T[5], b[2], b[2]); F(T[5], T[6], b[3], b[2]);
    // 车门：一整块外挂的厚板嵌在两拱中间，一道门缝；下面近黑的门槛
    slab(k, 'paint', [p.deck, p.hullDark], s * (FRAME - 0.06), 0.82, 0.04, 0.16, 0.71, 1.88, s < 0 ? 'ul' : 'ur'); slab(k, 'dark', [p.gun, p.dark], s * 1.12, 0.46, 0.04, 0.4, 0.36, 2.0, s < 0 ? 'l' : 'r'); if (!lite) for (const z of [0.05]) quad(k, 'paint', C.pitch, [s * 1.292, 0.84, z - 0.03], [s * 1.292, 0.84, z + 0.03], [s * 1.292, 1.52, z + 0.03], [s * 1.292, 1.52, z - 0.03], [s, 0, 0]);
    // 座舱侧面和一条窗缝
    quad(k, 'paint', p.hullDark, [s * side(BELT), BELT, -0.98], [s * side(BELT), BELT, front(BELT)], [s * side(ROOF), ROOF, front(ROOF)], [s * side(ROOF), ROOF, -0.9], [s, 0.3, 0]);
    const w = (z0, z1, z2 = z1) => quad(k, 'dark', C.pitch, [s * side(1.63, 0.015), 1.63, z0], [s * side(1.63, 0.015), 1.63, z1], [s * side(1.9, 0.015), 1.9, z2], [s * side(1.9, 0.015), 1.9, z0], [s, 0.3, 0]); if (lite) w(-0.78, 0.78, 0.52); else { w(-0.78, -0.06); w(0.08, 0.8, 0.54); }
    headlight(k, p, p.dark, s * 1.08, 0.98, 2.76, { lite, shell: p.hullDark }); quad(k, 'glow', p.tail, [s * 0.9, 1.14, -2.855], [s * 1.12, 1.14, -2.855], [s * 1.12, 1.23, -2.862], [s * 0.9, 1.23, -2.862], [0, 0, -1]);
  }
  // 座舱前后、两格风挡；顶甲一整块厚板，前角切掉
  quad(k, 'paint', p.hullDark, [-side(BELT), BELT, front(BELT)], [side(BELT), BELT, front(BELT)], [side(ROOF), ROOF, front(ROOF)], [-side(ROOF), ROOF, front(ROOF)], [0, 0.6, 1]); quad(k, 'paint', p.deep, [-side(BELT), BELT, -0.98], [side(BELT), BELT, -0.98], [side(ROOF), ROOF, -0.9], [-side(ROOF), ROOF, -0.9], [0, 0, -1]);
  const eye = (a, b) => quad(k, 'dark', C.pitch, [a, 1.63, front(1.63) + 0.02], [b, 1.63, front(1.63) + 0.02], [b * 0.92, 1.95, front(1.95) + 0.02], [a * 0.92, 1.95, front(1.95) + 0.02], [0, 0.6, 1]); if (lite) eye(-1.1, 1.1); else { eye(-1.1, -0.08); eye(0.08, 1.1); }
  armour(k, [p.hullDark, p.hullDark, p.deep], [[-0.84, ROOF, 0.62], [0.84, ROOF, 0.62], [1.12, ROOF, 0.36], [1.12, ROOF, -0.94], [-1.12, ROOF, -0.94], [-1.12, ROOF, 0.36]], 0.14, { bevel });
  // 引擎盖：两肩往外落，中间一道宽鼓包；前沿露出板厚，压在格栅上
  const h = (x, z, d = 0) => [x, hy(z) + d, z]; armour(k, [p.hull, p.hull, p.hullDark], [h(-IN, 1.04), h(IN, 1.04), h(IN, 2.62), h(-IN, 2.62)], 0.24, { skip: [0] }); armour(k, [p.hull, p.hull, p.deep], [h(-0.7, 1.12, 0.09), h(0.7, 1.12, 0.09), h(0.62, 2.6, 0.09), h(-0.62, 2.6, 0.09)], 0.1, { bevel, skip: [0] });
  // 车头：近黑的格栅、正中一道竖梁；直的保险杠整梁，两头往后收
  quad(k, 'dark', C.pitch, [-0.86, 0.72, 2.64], [0.86, 0.72, 2.64], [0.86, 1.26, 2.62], [-0.86, 1.26, 2.62], [0, 0, 1]); if (!lite) { slab(k, 'dark', p.gun, 0, 0.76, 2.67, 0.2, 0.48, 0.08, 'f'); for (const y of [0.92, 1.08]) quad(k, 'dark', p.gun, [-0.82, y, 2.66], [0.82, y, 2.66], [0.82, y + 0.05, 2.66], [-0.82, y + 0.05, 2.66], [0, 0, 1]); }
  ram(k, [[-1.5, 2.77], [-1.0, 2.92], [1.0, 2.92], [1.5, 2.77]], 0.44, 0.84, 2.42, { body: 3, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 2, worn: 0.12, lite });
  { const g = p.scoop; slab(k, 'paint', [p.deck, p.hullDark], -1.13, 1.48, 1.26, 0.26 * g, 0.34 * g, 0.5 * g, lite ? 'ulf' : 'ulrfb'); if (!lite) quad(k, 'dark', C.pitch, [-1.13 - 0.1 * g, 1.6, 1.265 + 0.25 * g], [-1.13 + 0.1 * g, 1.6, 1.265 + 0.25 * g], [-1.13 + 0.1 * g, 1.48 + 0.3 * g, 1.265 + 0.25 * g], [-1.13 - 0.1 * g, 1.48 + 0.3 * g, 1.265 + 0.25 * g], [0, 0, 1]); }      // 进气箱
  // 车斗：前面一块盖板、两面厚墙、一整块尾板，里面两只弹药箱
  quad(k, 'dark', C.pitch, [-1.0, 1.44, -2.76], [1.0, 1.44, -2.76], [1.0, 1.44, -0.98], [-1.0, 1.44, -0.98], [0, 1, 0]); slab(k, 'paint', [p.hull, p.deep], 0, 1.5, -1.31, 1.96, 0.28, 0.62, lite ? 'ub' : 'ufb');
  for (const s of S) slab(k, 'paint', [p.hull, p.hullDark], s * 1.1, 1.4, -1.86, 0.24, 0.4, 1.76, 'ulrf'), quad(k, 'paint', p.deep, [s * 1.2, 0.96, -2.71], [s * 1.2, 0.96, -2.14], [s * 1.2, 1.5, -2.14], [s * 1.2, 1.5, -2.71], [s, 0, 0]);      // 斗墙下面填实
  slab(k, 'paint', [p.hull, p.hullDark], 0, 0.96, -2.78, 2.44, 0.84, 0.14, lite ? 'ub' : 'ulrfb'); slab(k, 'dark', p.dark, 0, 0.5, -2.74, 2.84, 0.42, 0.28, lite ? 'ulrb' : 'ulrfb'); if (!lite) stencil(k, no, [0, 1.46, -2.864], [-1, 0, 0], [0, 1, 0], 0.46 * p.mark, { col: p.bone });
  slash(k, p.bone, BAND, p.slash, [[[[-0.98, -1.62], [0.98, -1.62], [0.98, -1.0], [-0.98, -1.0]], 1.78], ...S.map(s => [[[s * 0.98, -2.7], [s * 1.22, -2.7], [s * 1.22, -0.98], [s * 0.98, -0.98]], 1.8])]);
  // 车号：引擎盖上一只大的，两扇后门各一只；识别带绕座舱的后沿
  stencil(k, no, h(0, 1.84, 0.108), [-1, 0, 0], [0, -0.15, 1], 0.6 * p.mark, { col: p.bone }); if (!lite) for (const s of S) stencil(k, no, [s * 1.296, 1.18, -0.44], [0, 0, -s], [0, 1, 0], 0.4 * p.mark, { col: p.bone });
  strap(k, v.team, [[-1.135, 1.98], [-1.135, ROOF + 0.014], [1.135, ROOF + 0.014], [1.135, 1.98]], -0.72 - 0.16 * p.teamArea, -0.72);
  slab(k, 'glowS', p.amber, 0.9, ROOF, -0.52, 0.2, 0.16, 0.2, 'lrfb'); slab(k, 'dark', p.dark, 0.9, ROOF + 0.16, -0.52, 0.34, 0.08, 0.34, 'ulrfb'); k.halo(p.amber, p.mastHalo, 0.9, ROOF + 0.12, -0.52, 0.36, 0.0022);      // 警戒灯：比枪管低，转过来不碰
  if (!lite) k.tube('dark', p.dark, [1.1, 1.78, -2.55], [1.1, 3.1, -2.6], 0.03, 0.015, 3);
  AX.forEach((z, i) => S.forEach(s => { wheel(k, 'wheel' + i + (s < 0 ? 'L' : 'R'), s * (OUT - 0.295), R, z, R, 0.56, { lite: true, n: lite ? 8 : 10, rim: C.rubber }); disc(k, 'dark', p.wheel, s * (OUT - 0.008), R, z, R * 0.55, lite ? 6 : 8, 'x', s); if (!lite) disc(k, 'dark', p.gun, s * OUT, R, z, R * 0.22, 6, 'x', s); }));
  // 两只弹药箱：亮盖、暗身、两道铁箍，斜条刷过箱盖；卸下一只少一只，斜条也少一段
  for (let i = 0; i < 2; i++) {
    const s = i ? 1 : -1, x = s * 0.46, z = -2.19, y = 1.46, H = 0.48; k.bone('crate' + i, 'hull', x, y, z); slab(k, 'paint', [p.crate, p.crateDark], x, y, z, 0.87, H, 0.88, 'ulrfb');
    slash(k, p.bone, BAND, p.slash, [[[[x - 0.435, z - 0.44], [x + 0.435, z - 0.44], [x + 0.435, z + 0.44], [x - 0.435, z + 0.44]], y + H]]); if (!lite) for (const q of S) patch(k, p.dark, [[x + q * 0.3 - 0.035, z - 0.45], [x + q * 0.3 + 0.035, z - 0.45], [x + q * 0.3 + 0.035, z + 0.45], [x + q * 0.3 - 0.035, z + 0.45]], y + H + 0.02, 'dark');
  }
  // 武器站：八边的矮围圈里一挺机枪，前面两块厚挡板、两侧各一块翼板围成一只方盾；右边供弹箱，左边探照灯；顶高 2.68
  const gy = 2.46; k.bone('turret', 'hull', 0, ROOF, TZ); tub(k, [p.hullDark, p.deep, C.pitch], 0, ROOF - 0.01, TZ, 0.42, 0.29, { t: 0.13, n: lite ? 5 : 8, lite: true });
  for (const s of S) { const f = (x, y) => [s * x, y, TZ + 0.46 - (y - 2.34) * 0.2]; armour(k, [p.hull, p.hull, p.hullDark], [f(0.12, 2.68), f(0.54, 2.68), f(0.54, 2.34), f(0.12, 2.34)], [0, -0.02, -0.12], { back: true, skip: lite ? [1, 2, 3] : [2] }); if (!lite) armour(k, [p.hull, p.hull, p.hullDark], [f(0.54, 2.68), [s * 0.58, 2.62, TZ - 0.12], [s * 0.58, 2.34, TZ - 0.12], f(0.54, 2.34)], [-s * 0.1, 0, 0], { back: true, skip: [2, 3] }); }
  k.bone('gun', 'turret', 0, gy, TZ); slab(k, 'dark', [p.gun, p.dark], 0, 2.34, TZ + 0.12, 0.2, 0.26, 0.84, lite ? 'ulrf' : 'ulrfb'); if (!lite) slab(k, 'paint', [p.hullDark, p.deep], 0.27, 2.3, TZ - 0.06, 0.26, 0.28, 0.4, 'urb');
  k.push(0, gy + 0.02, TZ + 0.5, 0, PI / 2).lathe('metal', lite ? [p.gun, p.dark] : [p.gun, p.gun, p.gun, p.dark], (lite ? [[0.09, 0], [0.055, 0.56], [0.055, 1.36]] : [[0.1, 0], [0.09, 0.5], [0.055, 0.54], [0.055, 1.36], [0, 1.34]]).map(([r, y]) => [r * p.gunThick, y]), lite ? 4 : 5).pop();
  const lx = -0.33, ly = 2.52, lz = TZ + 0.45; k.on('turret'); quad(k, 'glow', p.lamp, [lx - 0.09, ly - 0.07, lz + 0.01], [lx + 0.09, ly - 0.07, lz + 0.01], [lx + 0.09, ly + 0.07, lz - 0.018], [lx - 0.09, ly + 0.07, lz - 0.018], [0, 0, 1]); k.halo(p.lamp, p.lampHalo, lx, ly, lz + 0.08, 0.32, 0.0026);      // 探照灯：嵌在挡板上，跟着枪转
  k.pop(); soot(k, p.ash, 1.0 * p.size, 0.4 * p.size, p.ashK, ['root', 'hull'], [p.bone, v.team]);
  heavy(k, { white: p.bone, name: '驮马·美洲型' + (lite ? '·远档' : ''), apart: ['turret'], limit: { flat: 0.7, stout: 0.5, small: 12 + 16 /* 16 片是窗、格栅、门缝、弹药箱的箍和车灯壳 */ } });
  const z = a => mm(a.map(q => q * p.size)); return finish(occludeKeeping(k, 0.16 * p.size, [p.bone, p.hull, p.deck]), { at: { muzzle: z([0, 0.02, 1.9]), lamp: z([lx, ly - ROOF, lz + 0.05 - TZ]), vent: z([0.2, 1.6, 1.9]), crate: z([0, 0, -3.6]) } });
}
