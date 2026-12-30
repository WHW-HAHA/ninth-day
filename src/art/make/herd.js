// 第九日 · 牧犬（步兵车）三个军械体系。亚洲型是 C-224 重做的，和主页精细版同一辆；欧洲型在 herd-ru.js（C-279）；美洲型还是 C-099 的临时形体。参数文件 unit.herd.*。
// 借坦克的骨架 arsenal-tank.js，骨头完全一样（hull、turret、gun、barrelL、barrelR、linkFL/RL/FR/RR）；at.mg 是导弹筒口，游戏里当 tube 用。v.no：换车号（默认用参数里的）；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { herdRu } from './herd-ru.js';
import { armour, block, disc, livery, mantlet, patch, quad, ram, shrine, skirt, slab, slash, socket, stencil, strap } from './arsenal-kit.js';

/**
 * 牧犬 · 亚洲型（C-224）：主页精细版（src/portal/make/herd.py）的低面数版本。一只前低后高的厚箱子坐在两条宽履带上：首上一整块长斜板到车鼻，两道厚侧墙，载员舱顶两扇长盖板，车尾一整块跳板；
 * 小炮塔偏前，细炮，右侧（行车方向）挂一只横排三管的导弹箱；车首一道和车一样宽的近黑厚铲。和精细版有意不同的，都是为了往下看 55 度的对局镜头：侧墙往里收 0.43，履带顶从两边露出来；全长压到 7.2，落在规则的外廓里。
 * 三层台阶，越低越暗：履带近黑，甲板和舱盖中绿，侧墙顶和炮塔顶亮绿；立面一律最深的绿。
 */
function herdCn(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.05, skin = [p.hull, p.hull, p.deep], roof = [p.deck, p.deck, p.deep], DECK = 1.82, WALL = 1.9, BEND = 1.36, NOSE = 3.0, W = 1.62, slope = z => (z > BEND ? (z - BEND) * 0.32 : 0), deck = (_, z) => DECK - slope(z), wall = (_, z) => WALL - slope(z);
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    name: '牧犬·亚洲型', limit: { flat: 0.68, stout: 0.55, head: [0, 0.55], reach: [0, 1], pod: 1.14, small: 12 + 7 /* 7 片是导弹管口和侧墙的竖缝 */ }, half: 2.0, ash: 1.1, track: [1.14, 2.02], zf: 3.5, zr: -3.6,
    run: [[-3.44, 0.6], [-3.0, 0.08], [2.3, 0.08], [2.98, 0.6], [3.04, 0.9], [2.76, 1.16], [-3.2, 1.16], [-3.5, 0.92]], wheels: [[2.46, 0.64, 0.56], [-2.92, 0.62, 0.54]], road: [[1.6, 0.78, -0.04, -0.86, -1.68, -2.4], 0.46, 0.37], wheelCol: p.wheel, wheelN: 6, shoeCol: p.steel, flatCol: p.deck,
    mg: [-1.55, 2.25, 0.84], ring: [2.0, 0.3], ringR: 1.03, gun: [2.4, 0.9], lamps: [1.0, 1.12, 3.12], twin: p.hullDark, tails: [1.42, 1.5, -3.62], vent: [0.9, 1.9, 2.0], barrel: 0.08,
    bore: lite ? [[0.13, 0], [0.13, 0.5], [0.08, 0.56], [0.08, 2.2], [0, 2.2]] : [[0.13, 0], [0.13, 0.5], [0.08, 0.56], [0.08, 1.88], [0.105, 1.91], [0.105, 2.2], [0, 2.1]], boreCols: () => (lite ? [p.gun] : [p.gun, p.gun, p.gun, p.gun, p.gun, C.pitch]),
    hull(k, { S }) {
      // 车底封死；舱体芯只画缝里看得见的顶、车头车尾两面
      slab(k, 'paint', p.deep, 0, 0.42, -0.25, 2.28, 0.8, 6.5, 'fb'); quad(k, 'paint', C.pitch, [-1.34, 1.7, -3.52], [1.34, 1.7, -3.52], [1.34, 1.7, BEND], [-1.34, 1.7, BEND], [0, 1, 0]); quad(k, 'paint', C.pitch, [-1.34, 1.7, BEND], [1.34, 1.7, BEND], [1.34, 1.12, NOSE], [-1.34, 1.12, NOSE], [0, 1, 0]);
      quad(k, 'paint', p.deep, [-W, 1.1, -3.52], [W, 1.1, -3.52], [W, 1.72, -3.52], [-W, 1.72, -3.52], [0, 0, -1]);
      const g = (x, z) => [x, deck(x, z), z]; armour(k, roof, [g(-1.26, NOSE + 0.04), g(1.26, NOSE + 0.04), g(1.26, BEND), g(-1.26, BEND)], [0, -0.24, 0], { bevel });                                   // 首上：一整块长斜板一直到车鼻，不切缝，端头露出板厚
      if (lite) quad(k, 'paint', p.deck, [-1.26, DECK, BEND - 0.08], [1.26, DECK, BEND - 0.08], [1.26, DECK, -0.9], [-1.26, DECK, -0.9], [0, 1, 0]); else armour(k, roof, [[-1.26, DECK, BEND - 0.08], [1.26, DECK, BEND - 0.08], [1.26, DECK, -0.9], [-1.26, DECK, -0.9]], 0.12, { skip: [0] });                                                          // 炮塔下面的甲板
      for (const s of S) {
        const lid = [[s * 0.05, DECK, -1.02], [s * 1.26, DECK, -1.02], [s * 1.26, DECK, -3.52], [s * 0.05, DECK, -3.52]]; if (lite) quad(k, 'paint', p.deck, ...lid, [0, 1, 0]); else armour(k, roof, lid, 0.12, { bevel });                                                        // 载员舱顶两扇长盖板，中间一道缝
        // 侧墙：两掌厚，前低后高，底坐在履带上；近档两道竖缝
        const cut = (z0, z1) => [[s * 1.34, z0], [s * W, z0], [s * W, z1], [s * 1.34, z1]]; block(k, skin, cut(-3.6, BEND), wall, 1.1, { bevel, skip: [2] }); block(k, skin, cut(BEND, NOSE), wall, 1.1, { bevel, skip: [0] });
        skirt(k, [p.hullDark, p.hullDark, p.deep], s, 2.05, 0.5, 1.08, -3.3, 2.86, 0.3, { n: 3, gap: 0.08, cut: 0.42, lite });                                                                         // 裙板：只盖履带上面一截，顶藏在履带顶下面，从上面看得见整条履带
        if (lite) continue;
        for (const z of [-1.3, 0.96]) { const e = s * (W + 0.012); quad(k, 'paint', C.pitch, [e, 1.16, z - 0.035], [e, 1.16, z + 0.035], [e, WALL - 0.04, z + 0.035], [e, WALL - 0.04, z - 0.035], [s, 0, 0]); }
      }
      // 车尾一整块跳板：比立面亮一档，从车后往前看是最大的一块；两道竖缝中间是一扇门
      const r = (x, y, n = 0) => [x, y, -3.56 - (1.76 - y) * 0.1 - n]; armour(k, [p.hullDark, p.hullDark, p.deep], [r(-1.24, 1.76), r(1.24, 1.76), r(1.08, 0.52), r(-1.08, 0.52)], [0, 0, 0.2], { bevel });
      if (!lite) for (const x of [-0.45, 0.45]) quad(k, 'paint', C.pitch, r(x - 0.035, 0.56, 0.012), r(x + 0.035, 0.56, 0.012), r(x + 0.035, 1.7, 0.012), r(x - 0.035, 1.7, 0.012), [0, 0, -1]);
      ram(k, [[-2.05, 3.46], [2.05, 3.46]], 0.28, 0.96, 3.1, { body: 4.1, lean: 0.06, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 4, lite });                             // 车首的近黑厚铲：和铁砧、连枷同一件，和车一样宽
      livery(k, v.no ?? p.no, p.bone, { slash: { at: [0, 2.2], w: p.slash, faces: [[[[-1.21, NOSE], [1.21, NOSE], [1.21, BEND], [-1.21, BEND]], deck], [[[-1.24, BEND - 0.1], [1.24, BEND - 0.1], [1.24, -0.88], [-1.24, -0.88]], DECK], ...S.flatMap(s => [[[[s * 1.38, NOSE - 0.04], [s * 1.58, NOSE - 0.04], [s * 1.58, BEND], [s * 1.38, BEND]], wall], [[[s * 1.38, BEND], [s * 1.58, BEND], [s * 1.58, -0.6], [s * 1.38, -0.6]], WALL]])] }, side: { x: W + 0.02, y: 1.47, z: -0.17, h: 0.6 * p.mark } }, lite);      // 白斜条：车头斜面，从左前角斜到炮塔右前的甲板；车号喷在侧墙中间那块
      if (lite) { slab(k, 'glowS', p.amber, 1.42, WALL, -3.32, 0.2, 0.32, 0.2, 'lrfb'); slab(k, 'dark', p.dark, 1.42, WALL + 0.32, -3.32, 0.38, 0.1, 0.38, 'ub'); k.halo(p.amber, p.mastHalo, 1.42, WALL + 0.24, -3.32, 0.42, 0.0022); } else shrine(k, 1.42, WALL, -3.32, 0.62, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun }); k.pool(p.amber, p.mastPool, 1.42, -3.32, 1.6, 1.6);                                       // 灯龛：右后角的墙顶上
    },
    turret(k, { team, S }) {
      const half = [[0.5, 1.14], [1.0, 0.5], [1.0, -0.95], [0.66, -1.28]], poly = [...half.map(([x, z]) => [-x, z]), ...[...half].reverse()]; k.plan('paint', lite ? [p.deep] : [p.deep, p.hull], poly, lite ? [[1.92, 0], [2.5, 0.06]] : [[1.92, 0], [2.42, 0.04], [2.5, 0.12]], { cap: p.hull, base: false });
      if (!lite) for (const s of S) block(k, skin, [[s * 0.98, 0.42], [s * 1.12, 0.42], [s * 1.12, -0.64], [s * 0.98, -0.64]], 2.42, 1.98, { skip: [3] });                                             // 两侧附加甲
      slab(k, 'dark', [p.gun, p.dark], 0, 2.0, -1.42, 1.3, 0.42, 0.36, 'ulrb');                                                                                                                      // 炮塔尾的弹箱
      strap(k, team, [[-1.02, 2.1], [-1.0, 2.42], [-0.88, 2.514], [0.88, 2.514], [1.0, 2.42], [1.02, 2.1]], -0.72 - 0.2 * p.teamArea, -0.72);                                                        // 识别带：绕炮塔尾一圈
      stencil(k, v.no ?? p.no, [0, 2.516, -0.22], [-1, 0, 0], [0, 0, 1], 0.84 * p.mark, { col: p.bone });
      // 导弹箱：挂在炮塔右侧（行车方向）的扁长箱，和炮塔之间一道暗缝；箱口横排三管（规则是 3 发）
      slab(k, 'paint', [p.hull, p.deep], -1.55, 2.07, 0.0, 0.8, 0.36, 1.4, 'ulrfb'); if (!lite) slab(k, 'dark', p.dark, -1.12, 2.14, -0.05, 0.12, 0.2, 0.8, 'u');
      patch(k, C.pitch, [[-1.95, 0.4], [-1.15, 0.4], [-1.15, 0.5], [-1.95, 0.5]], 2.43); quad(k, 'dark', p.dark, [-1.9, 2.12, 0.71], [-1.2, 2.12, 0.71], [-1.2, 2.38, 0.71], [-1.9, 2.38, 0.71], [0, 0, 1]); if (!lite) for (const i of [-1, 0, 1]) disc(k, 'dark', C.pitch, -1.55 + i * 0.225, 2.25, 0.722, 0.1, 6, 'z', 1);
      slab(k, 'dark', [p.hullDark, p.dark], 0.5, 2.5, 0.54, 0.38, 0.2, 0.4, lite ? 'uf' : 'ulrfb'); if (!lite) quad(k, 'glowS', p.strip, [0.36, 2.57, 0.745], [0.64, 2.57, 0.745], [0.64, 2.64, 0.745], [0.36, 2.64, 0.745], [0, 0, 1]);      // 周视镜：炮塔上最高的一件，顶 2.70
    },
    mantlet(k) { mantlet(k, p.dark, 2.38, 0.9, 0.72, 0.46, 0.66, { lite }); },
  });
}

/** 三型的入口：参数里有车尾凹口 notch 的是欧洲型（herd-ru.js，C-279），有甲板色 deck 的是亚洲型，其余还是 C-099 的旧形体。 */
export const makeHerd = (p, v) => (p.notch ? herdRu(p, v) : p.deck ? herdCn(p, v) : herdOld(p, v));

/** 旧形体，美洲型还在用：长 7 米、宽 3.5 米。比坦克窄而高：车体是一只装人的高箱子，车尾一整块跳板；炮塔小而低，一根细长的机炮，左边挂一只双联导弹箱。 */
function herdOld(p, v) {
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
