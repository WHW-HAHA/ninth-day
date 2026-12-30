// 牧犬 · 美洲型（C-288）：主页精细版（src/portal/make/herd_us.py）的低面数版本。高箱子、钝车头：没有铲，两条宽履带从车头两角往前伸出来；侧面上下两排厚装甲块，块和块之间的暗缝一直切到顶面；首上板右半是深色百叶；车尾两只储物箱夹着跳板。
// 和另外两型分得开靠这四样：车头两角的履带、一格一格的侧墙顶、白斜条在车尾盖板上（亚洲、欧洲型在车头）、直边方炮塔。
// 和精细版有意不同的，都是为了往下看 55 度的对局镜头：侧墙往里收 0.43，履带顶从两边露出来；车鼻往后收 0.15，履带才探得出去；炮管收短 0.2；车号放大。炮轴高 2.4 不变。入口在 herd.js 的 makeHerd()。
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { armour, disc, livery, mantlet, patch, quad, shrine, skirt, slab, stencil, strap } from './arsenal-kit.js';

const DECK = 1.85, IN = 1.4, W = 1.62, Z0 = 1.9, NOSE = 3.05, TAIL = -3.68, RAMP = -3.4;      // 舱顶高、舱顶半宽、侧墙半宽、首上从哪开始、车鼻、储物箱后沿、跳板
const deck = (_, z) => DECK - Math.max(0, z - Z0) * 0.44;
const TILES = [-2.36, -1.04, 0.28, 1.6];                                                                   // 侧墙四道竖缝：一边五块
export function herdUs(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.05, LIP = DECK - p.ledge, TOP = DECK + (lite ? 0.02 : 0.12);                                     // 侧墙顶高、舱盖顶高
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    name: '牧犬·美洲型', limit: { flat: 0.68, stout: 0.55, head: [0, 0.55], reach: [0, 1], pod: 1.1, small: 12 + 15 /* 3 片是导弹管口，4 片是灯壳和灯龛，8 片是侧墙的竖缝 */ }, half: 2.0, ash: 1.1, track: [1.14, 2.02], zf: 3.45, zr: -3.6,
    run: [[-3.44, 0.6], [-3.0, 0.08], [2.4, 0.08], [3.2, 0.6], [3.46, 0.92], [3.2, 1.14], [-3.2, 1.14], [-3.5, 0.9]], wheels: [[2.9, 0.65, 0.52], [-2.94, 0.62, 0.53]], road: [[1.7, 0.86, 0.02, -0.82, -1.66, -2.4], 0.46, 0.36], wheelCol: p.wheel, wheelN: 5, shoeCol: p.steel, flatCol: p.deck,
    mg: [-1.51, 2.27, 0.44], ring: [1.98, 0.1], ringR: 1.0, gun: [2.4, 0.86], lamps: [1.36, 1.36, 3.17], twin: p.hullDark, tails: [1.3, 1.6, TAIL - 0.01], vent: [-1.1, 1.9, 1.4], barrel: 0.08,
    bore: lite ? [[0.15, 0], [0.15, 0.85], [0.08, 0.92], [0.08, 2.5], [0, 2.5]] : [[0.15, 0], [0.15, 0.85], [0.08, 0.92], [0.08, 2.16], [0.11, 2.2], [0.11, 2.5], [0, 2.4]], boreCols: () => (lite ? [p.gun] : [p.gun, p.gun, p.gun, p.gun, p.gun, C.pitch]),
    hull(k, { S }) {
      slab(k, 'paint', p.deep, 0, 0.42, -0.3, 2.28, 0.76, 6.2, 'b');                                                                                                                       // 车底封死
      const g = (x, z) => [x, deck(x, z), z]; armour(k, [p.deck, p.deck, p.deep], [g(-W, Z0), g(W, Z0), g(W, NOSE), g(-W, NOSE)], [0, -0.2, 0], { bevel, skip: [0, 1, 3] });              // 首上：一整块斜板，端头露出板厚
      quad(k, 'paint', p.deck, [-IN, DECK, RAMP], [IN, DECK, RAMP], [IN, DECK, Z0], [-IN, DECK, Z0], [0, 1, 0]);
      quad(k, 'paint', p.hullDark, [-W, 0.94, NOSE + 0.08], [W, 0.94, NOSE + 0.08], [W, 1.3, NOSE], [-W, 1.3, NOSE], [0, 0, 1]); quad(k, 'paint', p.deep, [-1.14, 0.42, 2.3], [1.14, 0.42, 2.3], [1.14, 0.94, NOSE + 0.08], [-1.14, 0.94, NOSE + 0.08], [0, -0.4, 1]);      // 钝车头：近乎直立的前板，下面往后收
      patch(k, p.dark, [[-1.42, 2.02], [-0.14, 2.02], [-0.14, 2.9], [-1.42, 2.9]], (x, z) => deck(x, z) + 0.02, 'dark');                                                                   // 百叶：右半一整块
      if (!lite) {
        for (const z of [2.27, 2.59]) patch(k, p.hullDark, [[-1.36, z], [-0.2, z], [-0.2, z + 0.06], [-1.36, z + 0.06]], (x, q) => deck(x, q) + 0.03, 'dark');
        const h = (x, z) => [x, deck(x, z) + 0.1, z]; armour(k, [p.hull, p.hull, p.deep], [h(0.42, 2.16), h(1.22, 2.16), h(1.22, 2.74), h(0.42, 2.74)], 0.1, { skip: [0] }); patch(k, p.dark, [[-1.5, 0.95], [-1.1, 0.95], [-1.1, 1.75], [-1.5, 1.75]], DECK, 'dark');      // 驾驶员舱盖；右前的排气口
      }
      for (const s of S) {
        if (!lite) quad(k, 'rubber', C.rubber, [s * 1.142, 0.1, 2.2], [s * 1.142, 0.6, 3.2], [s * 1.142, 0.92, 3.46], [s * 1.142, 1.12, 2.7], [-s, 0, 0]);                        // 履带前头的里侧：没有铲挡着，从前面看得见
        // 侧墙：上面一排五块，缝从立面切到顶
        quad(k, 'paint', p.hullDark, [s * W, 1.06, RAMP], [s * W, 1.06, Z0], [s * W, LIP, Z0], [s * W, LIP, RAMP], [s, 0, 0]); quad(k, 'paint', p.hullDark, [s * W, 1.06, Z0], [s * W, 0.94, NOSE], [s * W, deck(0, NOSE), NOSE], [s * W, LIP, Z0], [s, 0, 0]);
        quad(k, 'paint', p.deck, [s * IN, DECK, RAMP], [s * IN, DECK, Z0], [s * W, LIP, Z0], [s * W, LIP, RAMP], [s, 1, 0]);
        if (!lite) for (const z of TILES) { const e = 0.014, a = z - 0.045, b = z + 0.045; quad(k, 'paint', C.pitch, [s * (W + e), 1.1, a], [s * (W + e), 1.1, b], [s * (W + e), LIP + e, b], [s * (W + e), LIP + e, a], [s, 0, 0]); quad(k, 'paint', C.pitch, [s * IN, DECK + e, a], [s * IN, DECK + e, b], [s * (W + e), LIP + e, b], [s * (W + e), LIP + e, a], [s, 1, 0]); }
        skirt(k, [p.hullDark, p.hullDark, p.hullDark], s, 2.04, 0.5, 1.08, -3.35, 2.62, 0.3, { n: 3, gap: 0.09, cut: 0.42, lite });                                                        // 下面一排厚裙板
        slab(k, 'paint', [p.hullDark, p.deep], s * 1.29, 0.98, (TAIL + RAMP) / 2, 0.66, 0.79, RAMP - TAIL, lite ? 'ub' : 'ulrb');      // 车尾两角的储物箱
        const lid = [[0.04, -1.42], [1.26, -1.42], [1.26, -3.3], [0.04, -3.3]].map(([x, z]) => [s * x, TOP, z]); if (lite) quad(k, 'paint', p.hullDark, ...lid, [0, 1, 0]); else armour(k, [p.hullDark, p.hullDark, p.deep], lid, 0.12);      // 载员舱顶两扇长盖板，暗一档，白斜条才跳得出来
      }
      quad(k, 'paint', p.hullDark, [-0.96, 1.8, RAMP - 0.1], [0.96, 1.8, RAMP - 0.1], [0.96, 0.52, RAMP - 0.16], [-0.96, 0.52, RAMP - 0.16], [0, 0, -1]); quad(k, 'paint', p.deck, [-0.96, 1.8, RAMP - 0.1], [0.96, 1.8, RAMP - 0.1], [0.96, DECK, RAMP], [-0.96, DECK, RAMP], [0, 1, 0]);      // 跳板
      if (!lite) for (const x of [-0.45]) quad(k, 'paint', C.pitch, [x - 0.03, 0.62, RAMP - 0.17], [x + 0.03, 0.62, RAMP - 0.17], [x + 0.03, 1.66, RAMP - 0.12], [x - 0.03, 1.66, RAMP - 0.12], [0, 0, -1]);
      const rear = [[0.05, -1.43], [1.25, -1.43], [1.25, -3.29], [0.05, -3.29]];
      livery(k, v.no ?? p.no, p.bone, { slash: { at: [0, -2.36], w: p.slash, faces: S.map(s => [rear.map(([x, z]) => [s * x, z]), TOP]) }, side: { x: 2.05, y: 0.8, z: -0.36, h: 0.46 * p.mark } }, lite);
      shrine(k, 1.38, DECK - 0.05, -3.12, 0.56, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 1.38, -3.12, 1.6, 1.6);
    },
    turret(k, { team, S }) {
      // 直边方炮塔：前面两块颊板收成钝角，侧板近乎直立
      const half = [[0.44, 1.08], [1.06, 0.6], [1.06, -0.98], [0.86, -1.36]], cap = [[0.42, 0.92], [0.94, 0.5], [0.94, -0.93], [0.78, -1.24]], loop = (P, y) => [...P.map(([x, z]) => [-x, y, z]), ...[...P].reverse().map(([x, z]) => [x, y, z])];
      k.loft('paint', [p.hullDark], [loop(half, 1.95), loop(cap, 2.54)], { cap: p.hull });
      strap(k, team, [[-1.075, 1.98], [-0.955, 2.555], [0.955, 2.555], [1.075, 1.98]], -0.96, -0.76 + 0.2 * (p.teamArea - 1));
      stencil(k, v.no ?? p.no, [0, 2.556, -0.4], [-1, 0, 0], [0, 0, 1], 0.62 * p.mark, { col: p.bone });
      // 三联导弹箱：挂在炮塔右侧（行车方向），和炮塔之间一道暗缝
      slab(k, 'paint', [p.hull, p.deep], -1.51, 2.09, -0.3, 0.8, 0.36, 1.42, 'ulrfb'); quad(k, 'dark', p.dark, [-1.86, 2.13, 0.42], [-1.16, 2.13, 0.42], [-1.16, 2.41, 0.42], [-1.86, 2.41, 0.42], [0, 0, 1]); if (!lite) for (const i of [-1, 0, 1]) disc(k, 'dark', C.pitch, -1.51 + i * 0.225, 2.27, 0.432, 0.1, 6, 'z', 1);
      if (!lite) slab(k, 'dark', p.dark, 1.1, 2.08, -0.5, 0.2, 0.38, 0.56, 'urf');                                                                                                       // 左侧的拦截弹箱
      slab(k, 'dark', [p.gun, p.dark], 0.52, 2.52, 0.2, 0.42, 0.18, 0.42, lite ? 'uf' : 'ulrf'); if (!lite) { slab(k, 'dark', [p.gun, p.dark], -0.6, 2.52, 0.22, 0.42, 0.15, 0.46, 'ulrf'); quad(k, 'glowS', p.strip, [0.4, 2.58, 0.415], [0.64, 2.58, 0.415], [0.64, 2.65, 0.415], [0.4, 2.65, 0.415], [0, 0, 1]); }      // 车长和炮长的镜子，顶 2.70
    },
    mantlet(k) { mantlet(k, p.dark, 2.37, 0.8, 0.74, 0.44, 0.7, { lite }); },
  });
}
