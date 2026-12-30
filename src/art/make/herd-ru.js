// 牧犬 · 欧洲型（C-279）：主页精细版（src/portal/make/herd_eu.py）的低面数版本。舱顶、首上、尾箱共用一道通长的切角；车头切成半个六边形，右半一块深色百叶；箭头小炮塔，三管导弹箱挂在右后角；
// 车尾两只尾箱往后伸，中间凹进去的是跳板（p.notch 凹多深）。和亚洲型分得开靠这四样：切角的车头、切角的舱沿、右后的导弹箱、凹进去的车尾。
// 和精细版有意不同的，都是为了往下看 55 度的对局镜头：上半截侧墙往里收 0.43，履带顶从两边露出来；车首件收进规则的外廓。炮轴高 2.4 不变。入口在 herd.js 的 makeHerd()。
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { armour, block, disc, livery, mantlet, patch, quad, ram, shrine, skirt, slab, strap } from './arsenal-kit.js';

const DECK = 1.85, IN = 1.4, W = 1.62, LIP = 1.6, Z0 = 1.1, NOSE = 2.95, CUT = 2.42, TAIL = -3.66;      // 舱顶高、舱顶半宽、侧墙半宽、切角下沿、首上从哪开始、车鼻、车头切角从哪开始、车尾
const slope = z => Math.max(0, z - Z0) * 0.346, deck = (_, z) => DECK - slope(z);
export function herdRu(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.05, roof = [p.deck, p.deck, p.deep], RAMP = TAIL + p.notch;
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    name: '牧犬·欧洲型', limit: { flat: 0.68, stout: 0.55, head: [0, 0.55], reach: [0, 1.5] /* 从切角的后端量；离车鼻 0.95 */, pod: 1.06, small: 12 + 3 + 4 /* 3 片是导弹管口，4 片是灯壳和灯龛 */ }, half: 2.0, ash: 1.1, track: [1.14, 2.02], zf: 3.3, zr: -3.6,
    run: [[-3.44, 0.6], [-3.0, 0.08], [2.1, 0.08], [2.72, 0.6], [2.78, 0.88], [2.5, 1.12], [-3.2, 1.12], [-3.5, 0.9]], wheels: [[2.24, 0.62, 0.53], [-2.94, 0.62, 0.53]], road: [[1.46, 0.68, -0.1, -0.88, -1.66, -2.4], 0.46, 0.36], wheelCol: p.wheel, wheelN: 6, shoeCol: p.steel, flatCol: p.deck,
    mg: [-1.56, 2.47, -0.06], ring: [1.98, 0], ringR: 0.98, gun: [2.4, 0.8], lamps: [1.12, 1.43, 2.6], twin: p.hullDark, tails: [1.3, 1.58, TAIL - 0.01], vent: [-0.7, 1.7, 1.9], barrel: 0.08,
    bore: lite ? [[0.14, 0], [0.14, 0.7], [0.08, 0.78], [0.08, 2.6], [0, 2.6]] : [[0.14, 0], [0.14, 0.7], [0.08, 0.78], [0.08, 2.26], [0.105, 2.3], [0.105, 2.6], [0, 2.5]], boreCols: () => (lite ? [p.gun] : [p.gun, p.gun, p.gun, p.gun, p.gun, C.pitch]),
    hull(k, { S }) {
      slab(k, 'paint', p.deep, 0, 0.42, (RAMP + 2.8) / 2, 2.28, 0.8, 2.8 - RAMP, 'fb');                                                                                                      // 车底封死
      const g = (x, z) => [x, deck(x, z), z]; armour(k, roof, [g(-IN, Z0), g(IN, Z0), g(W, CUT), g(0.92, NOSE), g(-0.92, NOSE), g(-W, CUT)], [0, -0.26, 0], { bevel, skip: [0] });            // 首上：一整块长斜板，前面切掉两只角
      quad(k, 'paint', p.deck, [-IN, DECK, RAMP], [IN, DECK, RAMP], [IN, DECK, Z0], [-IN, DECK, Z0], [0, 1, 0]);
      patch(k, p.dark, [[-1.3, 1.3], [-0.16, 1.3], [-0.16, 2.42], [-1.3, 2.42]], (x, z) => deck(x, z) + 0.02, 'dark'); if (!lite) for (const z of [1.55, 1.83, 2.11]) patch(k, p.hullDark, [[-1.24, z], [-0.22, z], [-0.22, z + 0.07], [-1.24, z + 0.07]], (x, q) => deck(x, q) + 0.03, 'dark');      // 百叶：右半一整块
      for (const s of S) {
        // 侧墙和通长的切角：从车头角一直到尾箱后沿
        quad(k, 'paint', p.deep, [s * W, 1.06, TAIL], [s * W, 1.06, Z0], [s * W, LIP, Z0], [s * W, LIP, TAIL], [s, 0, 0]); quad(k, 'paint', p.deep, [s * W, 1.06, Z0], [s * W, 1.06, CUT], [s * W, deck(0, CUT), CUT], [s * W, LIP, Z0], [s, 0, 0]);
        quad(k, 'paint', p.hullDark, [s * IN, DECK, TAIL], [s * IN, DECK, Z0], [s * W, LIP, Z0], [s * W, LIP, TAIL], [s, 1, 0]); quad(k, 'paint', p.hullDark, [s * IN, DECK, Z0], [s * W, LIP, Z0], [s * W, deck(0, CUT), CUT], [s * W, deck(0, CUT), CUT], [s, 1, 0]);
        // 尾箱
        quad(k, 'paint', p.deck, [s * 0.98, DECK, TAIL], [s * IN, DECK, TAIL], [s * IN, DECK, RAMP], [s * 0.98, DECK, RAMP], [0, 1, 0]); quad(k, 'paint', p.deep, [s * 0.98, 0.9, TAIL], [s * 0.98, 0.9, RAMP], [s * 0.98, DECK, RAMP], [s * 0.98, DECK, TAIL], [-s, 0, 0]);
        quad(k, 'paint', p.hullDark, [s * 0.98, 0.9, TAIL], [s * W, 0.9, TAIL], [s * W, LIP, TAIL], [s * 0.98, LIP, TAIL], [0, 0, -1]); quad(k, 'paint', p.hullDark, [s * 0.98, LIP, TAIL], [s * W, LIP, TAIL], [s * IN, DECK, TAIL], [s * 0.98, DECK, TAIL], [0, 0, -1]);
        armour(k, [p.hull, p.hull, p.deep], [[s * 0.04, DECK + 0.12, -1.3], [s * 1.1, DECK + 0.12, -1.3], [s * 1.1, DECK + 0.12, RAMP + 0.1], [s * 0.04, DECK + 0.12, RAMP + 0.1]], 0.12, { bevel });      // 载员舱顶两扇长盖板，车号在这里
        skirt(k, [p.deck, p.deck, p.deep], s, 2.05, 0.5, 1.06, -3.35, 2.52, 0.3, { n: 3, gap: 0.08, cut: 0.42, lite });
        if (!lite) for (const z of [-1.9, -0.4]) { const e = s * (W + 0.012); quad(k, 'paint', C.pitch, [e, 1.1, z - 0.03], [e, 1.1, z + 0.03], [e, LIP, z + 0.03], [e, LIP, z - 0.03], [s, 0, 0]); }
      }
      armour(k, [p.hullDark, p.hullDark, p.deep], [[-0.96, 1.78, RAMP], [0.96, 1.78, RAMP], [0.96, 0.5, RAMP - 0.08], [-0.96, 0.5, RAMP - 0.08]], [0, 0, 0.18], { skip: [1, 3] });            // 跳板：缩在两只尾箱中间
      if (!lite) for (const x of [-0.38, 0.38]) quad(k, 'paint', C.pitch, [x - 0.03, 0.54, RAMP - 0.095], [x + 0.03, 0.54, RAMP - 0.095], [x + 0.03, 1.74, RAMP - 0.02], [x - 0.03, 1.74, RAMP - 0.02], [0, 0, -1]);
      ram(k, [[-2.05, 2.94], [-1.0, 3.5], [1.0, 3.5], [2.05, 2.94]], 0.28, 0.92, 2.56, { body: 4.1, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 4, lite });      // 车首件：两头往后切，和首上板平行
      livery(k, v.no ?? p.no, p.bone, { slash: { at: [0, 2.45], w: p.slash, faces: [[[[-IN, Z0], [IN, Z0], [W, CUT], [0.92, NOSE], [-0.92, NOSE], [-W, CUT]], deck], [[[-IN, -0.6], [IN, -0.6], [IN, Z0], [-IN, Z0]], DECK]] }, top: { at: [0, DECK + 0.142, (RAMP - 1.2) / 2], h: 0.98 * p.mark }, side: { x: W + 0.02, y: 1.34, z: -1.15, h: 0.42 * p.mark } }, lite);
      shrine(k, 1.2, DECK, -3.2, 0.58, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 1.2, -3.2, 1.6, 1.6);
    },
    turret(k, { team, S }) {
      // 箭头：前面收成窄口，立面往里斜，顶上一块平板
      const half = [[0.4, 1.2], [1.04, 0.36], [1.04, -1.02]], cap = [[0.34, 1.04], [0.84, 0.3], [0.84, -1.0]], loop = (P, y) => [...P.map(([x, z]) => [-x, y, z]), ...[...P].reverse().map(([x, z]) => [x, y, z])];
      k.loft('paint', lite ? [p.deep] : [p.deep, p.hullDark], lite ? [loop(half, 1.95), loop(cap, 2.52)] : [loop(half, 1.95), loop(half, 2.3), loop(cap, 2.52)], { cap: false }); quad(k, 'paint', p.hull, [-0.34, 2.52, 1.04], [0.34, 2.52, 1.04], [0.84, 2.52, 0.3], [-0.84, 2.52, 0.3], [0, 1, 0]); quad(k, 'paint', p.hull, [-0.84, 2.52, 0.3], [0.84, 2.52, 0.3], [0.84, 2.52, -1.0], [-0.84, 2.52, -1.0], [0, 1, 0]);
      slab(k, 'dark', [p.gun, p.dark], 0, 2.04, -1.24, 1.46, 0.38, 0.46, 'ulrb');                                                                                                          // 尾舱
      strap(k, team, [[-1.055, 2.0], [-1.055, 2.31], [-0.85, 2.535], [0.85, 2.535], [1.055, 2.31], [1.055, 2.0]], -0.74 - 0.2 * p.teamArea, -0.74);
      // 三联导弹箱：右后角，比炮塔顶高一点，坐在一条托臂上
      slab(k, 'paint', [p.hull, p.deep], -1.56, 2.27, -0.9, 0.84, 0.4, 1.44, 'ulrfb'); slab(k, 'dark', p.dark, -1.2, 2.04, -0.9, 0.9, 0.22, 0.7, lite ? 'f' : 'lfb'); if (!lite) patch(k, p.deep, [[-1.98, -0.92], [-1.14, -0.92], [-1.14, -0.86], [-1.98, -0.86]], 2.67);
      quad(k, 'dark', p.dark, [-1.92, 2.31, -0.17], [-1.2, 2.31, -0.17], [-1.2, 2.63, -0.17], [-1.92, 2.63, -0.17], [0, 0, 1]); if (!lite) for (const i of [-1, 0, 1]) disc(k, 'dark', C.pitch, -1.56 + i * 0.23, 2.47, -0.158, 0.1, 6, 'z', 1);
      if (!lite) slab(k, 'paint', [p.hull, p.deep], 1.22, 2.02, -0.5, 0.3, 0.38, 0.72, 'urfb');                                                                                             // 左侧供弹箱
      slab(k, 'dark', [p.hullDark, p.dark], 0.46, 2.51, 0.24, 0.42, 0.18, 0.46, lite ? 'uf' : 'ulrf'); if (!lite) { slab(k, 'dark', [p.hullDark, p.dark], -0.42, 2.51, -0.42, 0.36, 0.18, 0.38, 'ulrf'); quad(k, 'glowS', p.strip, [0.32, 2.57, 0.475], [0.6, 2.57, 0.475], [0.6, 2.64, 0.475], [0.32, 2.64, 0.475], [0, 0, 1]); }
    },
    mantlet(k) { mantlet(k, p.dark, 2.38, 0.74, 0.7, 0.44, 0.7, { lite }); },
  });
}
