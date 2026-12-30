// 驮马 · 欧洲型（C-286）：主页精细版（src/portal/make/mule_eu.py）的低面数版本。拉长的八边乘员舱是全车最宽的一段，上半截往里收；短鼻子上一整块凸起的盖板；四道三折的平顶拱；
// 车斗和乘员舱隔一道缝，两只弹药箱露出斗沿，车尾挂一只备胎（p.spare 多大）。和亚洲型分得开靠这三样：中间宽、两头窄的腰，没有探出来的厚顶甲，车尾那只圆的备胎。它是吉普：没有履带、裙板、炮塔。
// 和精细版有意不同的，都是为了往下看 55 度的对局镜头：车门往里收 0.1，轮胎比轮拱伸出 0.24；备胎小一号，收进规则的外廓；挡板上多一只探照灯（夜里那道光从这里出来）。
// 骨头和挂点照旧：武器站的位置、枪高 2.46、枪口位置都没动。入口在 mule.js 的 makeMule()。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { ammoBox } from './ammo-kit.js';
import { armour, disc, finish, headlight, heavy, livery, mm, occludeKeeping, quad, ram, slab, soot, strap, tub, wheel } from './arsenal-kit.js';
import { flatArch } from './rain-ru.js';

const S = [-1, 1], PI = Math.PI;
export function muleRu(p, v) {
  const k = new Kit(), lite = !!v.lite, no = v.no ?? p.no, bevel = lite ? 0 : 0.05, top = [p.hull, p.hull, p.deep]; k.push(0, 0, 0, 0, 0, 0, p.size);
  const ROOF = 2.08, R = 0.6, OUT = 1.48, ARCH = 1.26, DOOR = 1.36, SILL = 1.45, TZ = -0.06, AX = [1.8, -1.7], hy = z => 1.6 - (z - 1.05) * 0.148;      // 车顶、轮半径、轮胎外沿、轮拱外沿、车门、腰线、武器站的 z、引擎盖的斜面
  k.shadow(0, 0, OUT + 0.45, 3.3, 0.88); for (const s of S) k.throwLight(p.lamp, p.lampThrow, s * 0.9, 2.7, 2.2, 10); k.pool(p.tail, p.tailPool, 0, -3.1, 1.8, 1);
  k.bone('hull', 'root', 0, 0.6, 0);
  // 乘员舱：下半是挂在外面的厚门板，V 形车底收进去；上半一只内收的整壳
  const side = (y, n = 0) => 1.33 + n - (y - SILL) * 0.27, front = y => 1.05 - (y - SILL) * 0.52;
  quad(k, 'paint', p.hullDark, [-1.33, SILL, 1.05], [1.33, SILL, 1.05], [side(ROOF), ROOF, front(ROOF)], [-side(ROOF), ROOF, front(ROOF)], [0, 0.5, 1]); quad(k, 'paint', p.deep, [-1.33, SILL, -1.05], [1.33, SILL, -1.05], [side(ROOF), ROOF, -0.95], [-side(ROOF), ROOF, -0.95], [0, 0, -1]);
  armour(k, top, [[-side(ROOF), ROOF, -0.97], [side(ROOF), ROOF, -0.97], [side(ROOF), ROOF, front(ROOF)], [-side(ROOF), ROOF, front(ROOF)]], 0.06, { bevel, skip: [0, 1, 2, 3].filter(() => lite) });
  const eye = (a, b) => quad(k, 'dark', C.pitch, [a, 1.56, front(1.56) + 0.02], [b, 1.56, front(1.56) + 0.02], [b * 0.93, 1.94, front(1.94) + 0.02], [a * 0.93, 1.94, front(1.94) + 0.02], [0, 0.5, 1]); if (lite) eye(-1.2, 1.2); else { eye(-1.2, -0.08); eye(0.08, 1.2); }      // 风挡：压在厚框里的两格
  for (const s of S) {
    quad(k, 'paint', p.hullDark, [s * 1.33, SILL, -1.05], [s * 1.33, SILL, 1.05], [s * side(ROOF), ROOF, front(ROOF)], [s * side(ROOF), ROOF, -0.95], [s, 0.3, 0]);
    const w = (z0, z1) => quad(k, 'dark', C.pitch, [s * side(1.6, 0.015), 1.6, z0], [s * side(1.6, 0.015), 1.6, z1], [s * side(1.88, 0.015), 1.88, z1], [s * side(1.88, 0.015), 1.88, z0], [s, 0.3, 0]); if (lite) w(-0.76, 0.54); else { w(-0.76, -0.24); w(0.02, 0.54); }
    slab(k, 'paint', [p.hull, p.deep], s * (DOOR - 0.08), 0.92, 0, 0.16, SILL + 0.02 - 0.92, 1.96, s < 0 ? 'ulfb' : 'urfb'); if (!lite) quad(k, 'paint', C.pitch, [s * (DOOR + 0.012), 0.92, -0.14], [s * (DOOR + 0.012), 0.92, -0.08], [s * (DOOR + 0.012), SILL, -0.08], [s * (DOOR + 0.012), SILL, -0.14], [s, 0, 0]);
    quad(k, 'dark', p.dark, [s * DOOR, 0.92, -1.0], [s * DOOR, 0.92, 1.0], [s * 0.86, 0.46, 1.0], [s * 0.86, 0.46, -1.0], [s, -0.6, 0]); slab(k, 'dark', [p.gun, p.dark], s * 1.28, 0.54, 0, 0.3, 0.12, 1.7, lite ? 'u' : s < 0 ? 'ul' : 'ur');                                       // V 形车底、踏板
    quad(k, 'paint', p.deep, [s * 0.92, 0.42, -2.6], [s * 0.92, 0.42, 2.5], [s * 0.92, 1.3, 2.5], [s * 0.92, 1.5, -2.6], [s, 0, 0]);                                                                              // 轮井的内壁，不露空
    flatArch(k, [p.deck, p.hullDark, p.deep], s, 0.9, ARCH, 1.68, 0.5, 1.5, 0.26, 0.28, 1.05); flatArch(k, [p.deck, p.deep, p.deep], s, 0.9, ARCH, -1.8, 0.5, 1.5, 0.26, 0.28, 1.05);
    slab(k, 'paint', [p.hull, p.deep], s * 1.13, 1.48, -1.8, 0.2, 0.38, 1.28, s < 0 ? 'ulrfb' : 'ulrfb'); if (!lite) quad(k, 'paint', C.pitch, [s * 1.242, 1.5, -1.83], [s * 1.242, 1.5, -1.77], [s * 1.242, 1.86, -1.77], [s * 1.242, 1.86, -1.83], [s, 0, 0]);      // 斗沿
    headlight(k, p, p.dark, s * 0.8, 1.0, 2.62, { lite, shell: p.hullDark }); quad(k, 'glow', p.tail, [s * 1.0, 1.1, -2.565], [s * 1.2, 1.1, -2.565], [s * 1.2, 1.2, -2.565], [s * 1.0, 1.2, -2.565], [0, 0, -1]);
  }
  // 鼻子：两肩中间高出一截的整块盖，直落到车首梁；上面再压一块凸起的厚盖板，斜条在它上面
  const h = (x, z, d = 0) => [x, hy(z) + d, z], panel = [[-0.76, 1.16], [0.76, 1.16], [0.76, 2.08], [0.56, 2.28], [-0.56, 2.28], [-0.76, 2.08]];
  armour(k, [p.hull, p.hull, p.hullDark], [h(-0.98, 1.05), h(0.98, 1.05), h(0.98, 2.42), h(-0.98, 2.42)], 0.24, { skip: [0] }); quad(k, 'paint', p.hullDark, [-0.98, 1.4, 2.42], [0.98, 1.4, 2.42], [0.98, 1.2, 2.56], [-0.98, 1.2, 2.56], [0, 0.6, 1]); quad(k, 'paint', p.deep, [-0.98, 0.5, 2.56], [0.98, 0.5, 2.56], [0.98, 1.2, 2.56], [-0.98, 1.2, 2.56], [0, 0, 1]);
  armour(k, [p.deck, p.deck, p.deep], panel.map(([x, z]) => h(x, z, 0.1)), 0.1, { bevel, skip: lite ? [1, 2, 3, 4, 5] : [0] }); quad(k, 'dark', C.pitch, [-0.36, 0.9, 2.572], [0.36, 0.9, 2.572], [0.36, 1.18, 2.572], [-0.36, 1.18, 2.572], [0, 0, 1]);
  ram(k, [[-1.5, 2.76], [-1.02, 2.93], [1.02, 2.93], [1.5, 2.76]], 0.42, 0.84, 2.41, { body: 3, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 3, worn: 0.12, lite });
  // 车斗：暗的底、尾板；车尾横梁；备胎挂在尾板上，偏左
  quad(k, 'dark', C.pitch, [-1.04, 1.46, -2.44], [1.04, 1.46, -2.44], [1.04, 1.46, -1.0], [-1.04, 1.46, -1.0], [0, 1, 0]); slab(k, 'paint', [p.hull, p.deep], 0, 0.9, -2.47, 2.46, 0.96, 0.18, 'ulrb'); slab(k, 'dark', p.dark, 0, 0.46, -2.74, 2.9, 0.4, 0.28, lite ? 'ulrb' : 'ulrfb');
  { const r = 0.52 * p.spare, n = lite ? 7 : 10, x = 0.45, y = 1.52; k.push(x, y, -2.56, 0, -PI / 2).lathe('rubber', [C.rubber, C.rubber], lite ? [[r, 0], [r, 0.28]] : [[r, 0], [r, 0.22], [r * 0.86, 0.29]], n).pop(); disc(k, 'dark', C.rubber, x, y, lite ? -2.84 : -2.85, lite ? r : r * 0.86, n, 'z', -1, 0); disc(k, 'dark', p.wheel, x, y, -2.862, r * 0.55, lite ? 5 : 7, 'z', -1); }
  // 白漆：斜条过引擎盖，车号在两扇后门；识别带绕乘员舱的后沿
  const lid = q => (x, z) => hy(z) + q; livery(k, no, p.bone, { slash: { at: [0, 1.72], w: p.slash, faces: [[bevel ? panel.map(([x, z]) => [x * 0.93, 1.7 + (z - 1.7) * 0.92]) : panel, lid(0.1)], ...S.map(s => [[[s * 0.76, 1.07], [s * 0.97, 1.07], [s * 0.97, 2.41], [s * 0.76, 2.41]], lid(0)]), ...(lite ? [] : S).map(s => [[[s * 0.99, 1.08], [s * 1.25, 1.08], [s * 1.25, 2.26], [s * 0.99, 2.26]], 1.5])] }, side: { x: DOOR + 0.014, y: 1.18, z: -0.54, h: 0.4 * p.mark } }, lite);
  { const a = y => side(y, 0.014); strap(k, v.team, [[-a(1.5), 1.5], [-a(ROOF), ROOF + 0.014], [a(ROOF), ROOF + 0.014], [a(1.5), 1.5]], -0.78 - 0.16 * p.teamArea, -0.78); }
  slab(k, 'glowS', p.amber, 0.84, ROOF, -0.56, 0.2, 0.16, 0.2, 'lrfb'); slab(k, 'dark', p.dark, 0.84, ROOF + 0.16, -0.56, 0.34, 0.08, 0.34, 'ulrfb'); k.halo(p.amber, p.mastHalo, 0.84, ROOF + 0.12, -0.56, 0.36, 0.0022);      // 警戒灯：比枪管低，转过来不碰
  if (!lite) k.tube('dark', p.dark, [1.0, ROOF, -0.86], [1.0, 3.1, -0.92], 0.03, 0.015, 3);
  AX.forEach((z, i) => S.forEach(s => { wheel(k, 'wheel' + i + (s < 0 ? 'L' : 'R'), s * (OUT - 0.28), R, z, R, 0.56, { lite: true, n: lite ? 8 : 10, rim: C.rubber }); disc(k, 'dark', p.wheel, s * (OUT + 0.01), R, z, R * 0.55, lite ? 6 : 8, 'x', s); if (!lite) disc(k, 'dark', p.gun, s * (OUT + 0.02), R, z, R * 0.22, 6, 'x', s); }));
  // 两只弹药箱：和卸在地上的是同一种（ammo-kit.js）；卸下一只少一只
  for (let i = 0; i < 2; i++) { const x = i ? 0.51 : -0.51, z = -1.72; k.bone('crate' + i, 'hull', x, 1.46, z); k.push(x, 1.46, z, PI / 2); ammoBox(k, 0, 0, 0, 1, { size: [1.2, 0.92, 0.6], band: 0.2, bed: true, lite, cols: { top: p.crate, side: p.crateDark, band: p.crateBand, iron: p.dark } }); k.pop(); }
  // 武器站：八边的矮围圈，里面一挺机枪，前面两片成箭头的厚挡板，左边供弹箱、右边瞄准镜，探照灯嵌在镜子前面；顶高 2.68
  const gy = 2.46; k.bone('turret', 'hull', 0, ROOF, TZ); tub(k, [p.hull, p.deep, C.pitch], 0, ROOF - 0.01, TZ, 0.4, 0.28, { t: 0.14, n: lite ? 6 : 8, lite: true });
  for (const s of S) armour(k, [p.hull, p.hull, p.hullDark], [[s * 0.12, 2.68, TZ + 0.5], [s * 0.54, 2.68, TZ + 0.2], [s * 0.54, 2.34, TZ + 0.24], [s * 0.12, 2.34, TZ + 0.54]], [-s * 0.05, 0, -0.12], { back: true, skip: lite ? [1, 2, 3] : [2] });
  slab(k, 'paint', [p.deck, p.deep], 0.31, 2.3, TZ - 0.08, 0.28, 0.34, 0.42, lite ? 'urb' : 'ulrb'); if (!lite) slab(k, 'dark', [p.gun, p.dark], -0.3, 2.3, TZ - 0.02, 0.26, 0.32, 0.3, 'ulrb');
  k.bone('gun', 'turret', 0, gy, TZ); slab(k, 'dark', [p.gun, p.dark], 0, 2.35, TZ + 0.12, 0.2, 0.24, 0.84, 'ulrfb');
  k.push(0, gy + 0.02, TZ + 0.5, 0, PI / 2).lathe('metal', lite ? [p.gun, p.dark] : [p.gun, p.gun, p.gun, p.dark], (lite ? [[0.09, 0], [0.055, 0.56], [0.055, 1.36]] : [[0.1, 0], [0.09, 0.5], [0.055, 0.54], [0.055, 1.36], [0, 1.34]]).map(([r, y]) => [r * p.gunThick, y]), lite ? 4 : 5).pop();
  const lx = -0.36, ly = 2.52, lz = TZ + 0.37; k.on('turret'); quad(k, 'glow', p.lamp, [lx - 0.09, ly - 0.07, lz - 0.03], [lx + 0.09, ly - 0.07, lz + 0.09], [lx + 0.09, ly + 0.07, lz + 0.075], [lx - 0.09, ly + 0.07, lz - 0.045], [-0.5, 0, 1]); k.halo(p.lamp, p.lampHalo, lx, ly, lz + 0.1, 0.32, 0.0026);
  k.pop(); soot(k, p.ash, 1.0 * p.size, 0.4 * p.size, p.ashK, ['root', 'hull'], [p.bone, v.team]);
  heavy(k, { white: p.bone, name: '驮马·欧洲型' + (lite ? '·远档' : ''), apart: ['turret'], limit: { flat: 0.7, stout: 0.5, white: [0.055, 0.15] /* 弹药箱盖上两道米色漆带没算进去，另有 3%；斜条再加宽就把引擎盖铺满，读不出是条 */, small: 12 + 16 /* 16 片是窗、格栅、门缝、斗沿的缝、弹药箱的包角 */ } });
  const z = a => mm(a.map(q => q * p.size)); return finish(occludeKeeping(k, 0.16 * p.size, [p.bone, p.deck, p.crateBand]), { at: { muzzle: z([0, 0.02, 1.9]), lamp: z([lx, ly - ROOF, 0.46]), vent: z([0.2, 1.6, 1.9]), crate: z([0, 0, -3.6]) } });
}
