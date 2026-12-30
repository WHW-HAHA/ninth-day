// 第九日 · 驮马（吉普车）三个军械体系。亚洲型是 C-225 重做的，和主页精细版同一辆；美洲型、欧洲型还是 C-099 的临时形体，只换颜色。参数文件 unit.mule.*。
// 骨头：hull、wheel0L…wheel1R、turret（车顶机枪座）、gun（在 turret 里俯仰）、crate0 / crate1（车斗里的两只弹药箱，卸下一只少一只）。at 里的锚点游戏在用，改形体不改名字。v.no：换车号（默认用参数里的）；v.lite：远处用的简化版。
import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { level } from './arsenal-tank.js';
import { armour, beam, disc, finish, headlight, heavy, livery, mm, occludeKeeping, quad, ram, slab, slash, soot, stencil, strap, tub, wheel } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI, R = 0.52;

/** 轮拱：一块实心的厚拱。O 是外缘、I 是内缘的侧面折线 [z, y]，一一对应；只画外侧面和朝上、朝前后的几面，拱底和里侧看不见，不画。 */
function arch(k, p, s, x0, x1, O, I) {
  const X = s * x1, U = s * x0; for (let i = 0; i + 1 < O.length; i++) {
    const [az, ay] = O[i], [bz, by] = O[i + 1], [cz, cy] = I[i + 1], [dz, dy] = I[i], up = Math.abs(bz - az) > Math.abs(by - ay); quad(k, 'paint', p.deep, [X, ay, az], [X, by, bz], [X, cy, cz], [X, dy, dz], [s, 0, 0]);
    quad(k, 'paint', up ? p.deck : i ? p.hullDark : p.deep, [U, ay, az], [X, ay, az], [X, by, bz], [U, by, bz], [0, up ? 1 : 0, (az + bz) / 2 - (I[0][0] + I[I.length - 1][0]) / 2]);
  }
}

/**
 * 驮马 · 亚洲型（C-225）：主页精细版（src/portal/make/mule.py）的低面数版本。一辆又矮又宽的吉普：四只大轮顶在四个角上，上面四块实心厚拱；引擎盖是一整块往前收窄、往下斜的厚板，
 * 直落到近黑的厚保险杠；一整块厚顶甲压着一圈窄窗缝；车斗里两只钢弹药箱露出斗沿。它没有履带、裙板、炮塔。和精细版有意不同的，都是为了往下看 55 度的对局镜头：轮拱和车门往里收，轮胎比轮拱伸出 0.24，
 * 从上面看得见四个角上四块黑的，中间一道腰；武器站往后挪一点，让出车顶前沿的车号；挡板上多一只探照灯（夜里那道光从这里出来）。
 * 明暗：轮胎、保险杠近黑，立面最深的绿，引擎盖、轮拱、斗沿中绿，顶甲和箱盖亮绿。
 */
function muleCn(p, v) {
  const k = new Kit(), lite = !!v.lite, no = v.no ?? p.no, bevel = lite ? 0 : 0.05, top = [p.hull, p.hull, p.deep], mid = [p.deck, p.deck, p.deep]; k.push(0, 0, 0, 0, 0, 0, p.size);
  const ROOF = 2.08, BELT = 1.68, R = 0.6, OUT = 1.5, ARCH = 1.26, DOOR = 1.16, TZ = -0.56, AX = [1.84, -1.84], hood = (_, z) => 1.74 - (z - 1) * 0.21;
  k.shadow(0, 0, OUT + 0.45, 3.3, 0.88); for (const s of S) k.throwLight(p.lamp, p.lampThrow, s * 1.0, 2.7, 2.2, 10); k.pool(p.tail, p.tailPool, 0, -3.1, 1.8, 1);
  k.bone('hull', 'root', 0, 0.6, 0);
  for (const s of S) quad(k, 'paint', p.deep, [s * 0.9, 0.42, -2.6], [s * 0.9, 0.42, 2.6], [s * 0.9, 1.2, 2.6], [s * 0.9, 1.52, -2.6], [s, 0, 0]);                                                                                                        // 车底封死，轮子之间不露空
  // 引擎盖：一整块厚板，往前收窄；前沿直落到保险杠的车鼻板，正中三道百叶
  const h = (x, z) => [x, hood(x, z), z]; armour(k, mid, [h(-0.84, 2.64), h(0.84, 2.64), h(1.08, 1.0), h(-1.08, 1.0)], 0.2, { bevel, skip: [2] });
  quad(k, 'paint', p.hullDark, [-0.84, 1.24, 2.62], [0.84, 1.24, 2.62], [0.84, 0.8, 2.7], [-0.84, 0.8, 2.7], [0, 0, 1]);
  if (!lite) { const g = y => 2.635 + (1.24 - y) * 0.182; for (let i = 0; i < 3; i++) { const y = 0.95 + i * 0.1; quad(k, 'dark', C.pitch, [-0.32, y, g(y)], [0.32, y, g(y)], [0.32, y + 0.06, g(y + 0.06)], [-0.32, y + 0.06, g(y + 0.06)], [0, 0, 1]); } }
  ram(k, [[-1.5, 2.73], [-0.88, 2.93], [0.88, 2.93], [1.5, 2.73]], 0.38, 0.88, 2.38, { body: 3, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 2, worn: 0.12, lite });      // 保险杠：和铁砧、牧犬的铲同一件
  slab(k, 'dark', p.dark, 0, 0.44, -2.71, 2.9, 0.42, 0.32, 'ulrb');                                                                                                  // 车尾横梁
  for (const s of S) {
    const far = l => (lite ? l.filter((_, i) => i !== 3) : l); arch(k, p, s, 0.74, ARCH, far([[1.0, 0.7], [1.0, 1.56], [2.2, 1.49], [2.68, 1.22], [2.72, 0.86]]), far([[1.18, 0.7], [1.48, 1.25], [2.2, 1.25], [2.5, 1.0], [2.54, 0.86]]));
    arch(k, p, s, 0.74, ARCH, far([[-1.0, 0.7], [-1.0, 1.55], [-2.52, 1.55], [-2.74, 1.36], [-2.74, 0.86]]), far([[-1.18, 0.7], [-1.48, 1.25], [-2.2, 1.25], [-2.5, 1.0], [-2.54, 0.86]]));
    // 车门：一整面厚板，窗下 1.16 高；一道门缝；下面是近黑的门槛
    const d = (y, n = 0) => s * (DOOR + n - (y - 0.52) * 0.04); quad(k, 'paint', p.deep, [d(0.52), 0.52, -0.95], [d(0.52), 0.52, 0.95], [d(BELT), BELT, 0.95], [d(BELT), BELT, -0.95], [s, 0, 0]); quad(k, 'paint', p.deck, [d(BELT), BELT, -0.95], [d(BELT), BELT, 0.95], [s * 0.95, BELT, 0.95], [s * 0.95, BELT, -0.95], [0, 1, 0]);
    slab(k, 'dark', p.dark, s * 1.02, 0.36, 0, 0.4, 0.17, 1.96, s < 0 ? 'ul' : 'ur'); if (!lite) quad(k, 'paint', C.pitch, [d(0.56, 0.012), 0.56, 0.18], [d(0.56, 0.012), 0.56, 0.25], [d(1.64, 0.012), 1.64, 0.25], [d(1.64, 0.012), 1.64, 0.18], [s, 0, 0]);
    slab(k, 'paint', [p.deck, p.deep], s * 1.05, 1.5, -1.88, 0.16, 0.3, 1.68, s < 0 ? 'ul' : 'ur');                                                                                 // 车斗的侧墙：比轮拱往里收一级
    headlight(k, p, p.dark, s * 1.02, 1.02, 2.76, { lite, shell: p.hullDark }); quad(k, 'glow', p.tail, [s * 1.0, 1.2, -2.805], [s * 1.2, 1.2, -2.805], [s * 1.2, 1.28, -2.8], [s * 1.0, 1.28, -2.8], [0, 0, -1]);
  }
  // 驾驶室：一整圈窄窗缝，缝里几根厚柱；上面压一整块 0.22 厚的顶甲，前角切掉
  const W = 1.05, H = ROOF - 0.22, Y = BELT - 0.02, F = y => 0.92 - (y - Y) * 0.9; quad(k, 'dark', C.pitch, [-W, Y, F(Y)], [W, Y, F(Y)], [W, H, F(H)], [-W, H, F(H)], [0, 0, 1]); quad(k, 'paint', p.deep, [-W, 1.38, -0.98], [W, 1.38, -0.98], [W, H, -0.98], [-W, H, -0.98], [0, 0, -1]);
  const post = (x0, x1) => quad(k, 'paint', p.hullDark, [x0, Y, F(Y) + 0.02], [x1, Y, F(Y) + 0.02], [x1, H, F(H) + 0.02], [x0, H, F(H) + 0.02], [0, 0, 1]); if (!lite) post(-0.07, 0.07);
  for (const s of S) { const x = s * W, e = s * (W + 0.02), bar = (z0, z1, u0 = z0, u1 = z1) => quad(k, 'paint', p.hullDark, [e, Y, z0], [e, Y, z1], [e, H, u1], [e, H, u0], [s, 0, 0]); quad(k, 'dark', C.pitch, [x, Y, -0.98], [x, Y, F(Y)], [x, H, F(H)], [x, H, -0.98], [s, 0, 0]); bar(-0.98, -0.56); if (lite) continue; bar(F(Y) - 0.18, F(Y), F(H) - 0.18, F(H)); bar(0.06, 0.24); post(s * (W - 0.2), s * W); }
  armour(k, top, [[-0.9, ROOF, 0.9], [0.9, ROOF, 0.9], [1.14, ROOF, 0.6], [1.14, ROOF, -1.02], [-1.14, ROOF, -1.02], [-1.14, ROOF, 0.6]], 0.22, { bevel });
  strap(k, v.team, [[-1.152, 1.88], [-1.152, 2.092], [1.152, 2.092], [1.152, 1.88]], -0.8 - 0.18 * p.teamArea, -0.8);                    // 识别带：绕顶甲的后沿
  // 车斗：暗的底、一整块尾板，板上两道竖缝
  quad(k, 'dark', C.pitch, [-1.0, 1.4, -2.7], [1.0, 1.4, -2.7], [1.0, 1.4, -0.98], [-1.0, 1.4, -0.98], [0, 1, 0]);
  const t = (x, y, n = 0) => [x, y, -2.72 - (1.8 - y) * 0.08 - n]; armour(k, [p.hullDark, p.hullDark, p.deck], [t(-1.26, 1.8), t(1.26, 1.8), t(1.26, 0.86), t(-1.26, 0.86)], [0, 0, 0.18], { bevel, skip: [2] }); if (!lite) for (const x of [-0.72, 0.72]) quad(k, 'paint', C.pitch, t(x - 0.03, 0.86, 0.012), t(x + 0.03, 0.86, 0.012), t(x + 0.03, 1.78, 0.012), t(x - 0.03, 1.78, 0.012), [0, 0, -1]);
  // 白漆：引擎盖一道斜条；车号在顶甲前沿、尾板和两扇车门
  livery(k, no, p.bone, { slash: { at: [0, 1.98], w: p.slash, faces: [[[[-0.82, 2.6], [0.82, 2.6], [1.05, 1.03], [-1.05, 1.03]], hood]] }, top: { at: [0, ROOF + 0.016, 0.52], h: 0.6 * p.mark }, side: { x: DOOR - 0.005, y: 1.1, z: -0.4, h: 0.48 * p.mark } }, lite); if (!lite) stencil(k, no, t(0, 1.36, 0.016), [-1, 0, 0], [0, 1, 0.08], 0.64 * p.mark, { col: p.bone });
  slab(k, 'glowS', p.amber, 0.9, ROOF, -0.58, 0.2, 0.18, 0.2, 'lrfb'); slab(k, 'dark', p.dark, 0.9, ROOF + 0.18, -0.58, 0.36, 0.08, 0.36, 'ulrfb'); k.halo(p.amber, p.mastHalo, 0.9, ROOF + 0.12, -0.58, 0.36, 0.0022);      // 警戒灯：顶甲的右后角，比枪管低，转过来不碰
  if (!lite) k.tube('dark', p.dark, [1.05, 1.8, -2.5], [1.05, 3.1, -2.56], 0.03, 0.015, 3);
  AX.forEach((z, i) => S.forEach(s => { wheel(k, 'wheel' + i + (s < 0 ? 'L' : 'R'), s * (OUT - 0.295), R, z, R, 0.55, { lite: true, n: lite ? 8 : 10, rim: C.rubber }); disc(k, 'dark', p.wheel, s * (OUT - 0.01), R, z, R * 0.55, lite ? 6 : 8, 'x', s); if (!lite) disc(k, 'dark', p.gun, s * OUT, R, z, R * 0.22, 6, 'x', s); }));      // 胎侧一整片近黑，轮盘只占五成五：轮胎才显得厚
  // 两只弹药箱：钢箱，盖上一道白漆带、两道深色的箍；卸下一只少一只
  for (let i = 0; i < 2; i++) { const x = i ? 0.49 : -0.49, z = -1.84, u = 2.0, band = (col, z0, z1, cls) => quad(k, cls, col, [x - 0.46, u + 0.012, z0], [x + 0.46, u + 0.012, z0], [x + 0.46, u + 0.012, z1], [x - 0.46, u + 0.012, z1], [0, 1, 0]); k.bone('crate' + i, 'hull', x, 1.42, z); slab(k, 'paint', [p.crate, p.crateDark], x, 1.42, z, 0.92, 0.58, 1.3, 'ulrb'); band(p.bone, z - 0.16, z + 0.16, 'conc'); if (!lite) for (const s of S) band(p.dark, z + s * 0.44 - 0.05, z + s * 0.44 + 0.05, 'dark'); }
  // 武器站：矮围圈里一挺机枪，两块前挡板夹着枪，两侧各一块翼板；顶高 2.64
  const gy = 2.46; k.bone('turret', 'hull', 0, ROOF, TZ); tub(k, [p.hullDark, p.deep, C.pitch], 0, ROOF - 0.01, TZ, 0.42, 0.28, { t: 0.16, n: lite ? 6 : 8, lite: true });
  for (const s of S) { const f = (x, y) => [s * x, y, TZ + 0.43 - (y - 2.2) * 0.3]; armour(k, top, [f(0.13, 2.64), f(0.42, 2.64), f(0.42, 2.34), f(0.13, 2.34)], [0, -0.02, -0.12], { back: true, skip: lite ? [1, 2, 3] : [2] }); if (!lite) armour(k, top, [f(0.42, 2.64), [s * 0.58, 2.6, TZ + 0.02], [s * 0.58, 2.34, TZ + 0.02], f(0.42, 2.34)], [-s * 0.1, 0, -0.04], { back: true, skip: [2, 3] }); }
  k.bone('gun', 'turret', 0, gy, TZ); slab(k, 'dark', [p.gun, p.dark], 0, 2.34, TZ + 0.34, 0.24, 0.3, 0.32, 'ulrf'); slab(k, 'dark', [p.gun, p.dark], 0, 2.36, TZ - 0.14, 0.19, 0.22, 0.66, 'ulb'); if (!lite) slab(k, 'paint', [p.hullDark, p.deep], -0.25, 2.3, TZ - 0.06, 0.28, 0.28, 0.44, 'ulb');
  k.push(0, gy + 0.02, TZ + 0.5, 0, PI / 2).lathe('metal', lite ? [p.gun, p.dark] : [p.gun, p.gun, p.gun, p.dark], (lite ? [[0.09, 0], [0.055, 0.56], [0.055, 1.36]] : [[0.1, 0], [0.09, 0.5], [0.055, 0.54], [0.055, 1.36], [0, 1.34]]).map(([r, y]) => [r * p.gunThick, y]), lite ? 4 : 5).pop();
  { const y = 2.51, z = TZ + 0.35, x = -0.275; k.on('turret'); quad(k, 'glow', p.lamp, [x - 0.09, y - 0.07, z + 0.02], [x + 0.09, y - 0.07, z + 0.02], [x + 0.09, y + 0.07, z - 0.02], [x - 0.09, y + 0.07, z - 0.02], [0, 0, 1]); k.halo(p.lamp, p.lampHalo, x, y, z + 0.08, 0.32, 0.0026); }      // 探照灯：嵌在左挡板上，跟着枪转
  k.pop(); soot(k, p.ash, 1.0 * p.size, 0.4 * p.size, p.ashK, ['root', 'hull'], [p.bone, v.team]);
  heavy(k, { white: p.bone, name: '驮马·亚洲型' + (lite ? '·远档' : ''), apart: ['turret'], limit: { flat: 0.7, stout: 0.5, small: 12 + 12 /* 12 片是窗柱、百叶、尾板和车门的缝 */ } });
  const z = a => mm(a.map(q => q * p.size)); return finish(occludeKeeping(k, 0.16 * p.size, [p.bone, p.deck]), { at: { muzzle: z([0, 0.02, 1.9]), lamp: z([-0.275, 0.43, 0.42]), vent: z([0.2, 1.6, 1.9]), crate: z([0, 0, -3.6]) } });
}

/** 三型的入口：参数里有甲板色 deck 的（现在只有亚洲型）用新形体，其余还是 C-099 的旧形体，等用户点头再换。 */
export const makeMule = (p, v) => (p.deck ? muleCn(p, v) : muleOld(p, v));

/** 旧形体，美洲型和欧洲型还在用：长 5.3 米、宽 2.5 米、车顶高 2 米。车头短、驾驶室在中间、后面是敞着的车斗；车顶一挺遥控机枪，旁边一只跟着它转的探照灯。 */
function muleOld(p, v) {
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
