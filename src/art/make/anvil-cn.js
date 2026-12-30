// 铁砧 · 亚洲型：一支矛。宽而低的车体坐在两条露在外面的宽履带上，上面压一只楔形无人炮塔：前尖后宽的炮塔芯，两侧各两块六十厘米厚的刃，后角倒钩伸出车体；车头一只近黑的实心船艏，车尾一只整箱加一盏灯龛。
// 它是主页精细版（src/portal/make/anvil.py）的低面数版本：刃、船艏、周视镜、拦截弹箱、白斜条、三处 208 都对得上。为了在往下看 55 度的对局镜头里压得住，车体比精细版宽一成多（全宽 4.33 米，再宽转弯会蹭进楼角：4.40 时量到 0.102%，线是 0.1%），履带的顶面从翼子板和侧裙中间露出来（规格单 armour-v1.md 第 1.3、2.1 节）。
// 三层台阶，越低越暗：履带近黑，甲板顶中绿，炮塔顶亮绿。没有逐板的亮棱；立面一律用最深的绿，夜里从上面才分得出顶和侧。骨架在 arsenal-tank.js，通用件在 arsenal-kit.js。v.no：换车号（默认用参数里的）；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { fit, only } from './kits.js';
import { armour, block, livery, mantlet, patch, quad, ram, shrine, skirt, slab, strap } from './arsenal-kit.js';

/** 改件装在哪（kits.js，C-325）；尺寸按没缩放的写。弹药箱占侧裙中间那一块的位置，车不变宽；驻锄比精细版往车体贴近一掌，贴墙时少蹭楼。 */
const FIT = {
  ammo: { x: [2.12, 2.5], y: [0.6, 1.33], at: [[-1.45, -0.47], [-0.3, 0.68]], hide: [[2.25, 2.5, 0.51, 1.27, -1.463, 0.693]] },
  spade: { x: [1.24, 2.16], box: 1.9, rod: 1.66, y: 1.19, z: -4.17, beam: [0.8, 2.06, 0.84, 1.0, -3.9, -4.15], clear: 0.462 },
};
export default (p, v) => only(makeAnvilCn(p, v), v, FIT, p.size);

function makeAnvilCn(p, v) {
  const lite = !!v.lite, skin = [p.hull, p.hull, p.deep], roof = (_, z) => (z > -0.4 ? 2.5 - (z + 0.4) * 0.15 : 2.5), face = (x, z) => 2.68 - 0.2 * Math.abs(x) - 0.12 * z;      // 炮塔顶、刃的顶面各在多高
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    name: v.kit ? '' : '铁砧·亚洲型', half: 2.48, ash: 1.3, track: [1.25, 2.32], zf: 4.0, zr: -4.1, run: [[-4.0, 0.62], [-3.5, 0.08], [2.9, 0.08], [3.78, 0.64], [3.84, 0.96], [3.4, 1.2], [-3.6, 1.2], [-4.04, 0.96]], wheels: [[3.2, 0.66, 0.58], [-3.44, 0.65, 0.57]], road: [[2.2, 1.25, 0.25, -0.8, -1.9, -2.85], 0.5, 0.4], wheelCol: p.wheel, wheelN: 8, shoeCol: p.steel,
    ring: [1.44, -0.1], ringR: 1.36, gun: [2.0, 2.15], lamps: [1.46, 1.24, 3.34], twin: p.hullDark, tails: [1.5, 1.02, -4.1], barrel: 0.305,
    // 炮：一根一色，不画色箍（ART-810），只留炮根一级同色台阶和炮口的制退器；比近黑的船艏亮一档，俯视压在船艏上才看得见
    bore: [[0.39, 0], [0.39, 0.85], [0.305, 0.95], [0.305, 3.2], [0.39, 3.26], ...(lite ? [[0.39, 3.98], [0, 3.98]] : [[0.39, 3.95], [0.2, 3.98], [0, 3.7]])], boreCols: () => [p.gun, p.gun, p.gun, p.gun, p.gun, ...(lite ? [] : [p.gun]), C.pitch],
    hull(k, { S }) {
      // 车底封死；甲板连翼子板一整块，两侧各让出一条履带
      slab(k, 'paint', p.deep, 0, 0.45, -0.38, 2.5, 0.6, 7.3, 'fb'); const e = 1.79;
      quad(k, 'paint', p.deck, [-e, 1.39, -4.0], [e, 1.39, -4.0], [e, 1.39, 1.8], [-e, 1.39, 1.8], [0, 1, 0]); quad(k, 'paint', p.deck, [-e, 1.39, 1.8], [e, 1.39, 1.8], [e, 1.16, 3.3], [-e, 1.16, 3.3], [0, 1, 0]);      // 顶面比立面亮两档，黄昏里和履带分得开（ART-811）
      quad(k, 'paint', p.deep, [-e, 1.02, -4.06], [e, 1.02, -4.06], [e, 1.39, -4.0], [-e, 1.39, -4.0], [0, 0, -1]); quad(k, 'paint', p.deep, [-e, 1.0, 3.3], [e, 1.0, 3.3], [e, 1.16, 3.3], [-e, 1.16, 3.3], [0, 0, 1]);
      for (const s of S) {
        const g = (x, z, n) => [s * x, 1.0 + (3.9 - z) * 0.2 + n, z]; quad(k, 'paint', p.deep, [s * e, 1.0, -4.04], [s * e, 1.0, 1.8], [s * e, 1.39, 1.8], [s * e, 1.39, -4.0], [s, 0, 0]);
        armour(k, [p.deck, p.deck, p.deep], [g(0.02, 3.92, 0.08), g(e, 3.36, 0.02), g(e, 1.75, 0.02), g(0.02, 1.75, 0.08)], 0.3);                 // 首上：两块厚板在中线上拼成一道脊
        skirt(k, skin, s, 2.5, 0.51, 1.27, -3.72, 2.95, 0.25, { n: 3, gap: 0.1, cut: 0.5, lite });                                                                               // 侧裙：上面盖住履带的六成，下面露出一排负重轮
        if (!lite) quad(k, 'dark', C.pitch, [s * 0.5, 0.62, -4.06], [s * 1.2, 0.62, -4.06], [s * 1.2, 0.96, -4.06], [s * 0.5, 0.96, -4.06], [0, 0, -1]);                                    // 车尾两片排气格
      }
      livery(k, v.no ?? p.no, p.bone, { side: { x: 2.515, y: 0.87, z: 1.55, h: 0.56 * p.mark } }, lite);                                                                                    // 裙板上的车号
      ram(k, [[-2.5, 4.4], [0, 5.06], [2.5, 4.4]], 0.14, 1.1, 4.0, { body: 5, lean: 0.06, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 3, lite });          // 车头的实心船艏
      fit(k, p, v, FIT, 'hull', [1.3 * p.size, 0.5 * p.size]);
    },
    turret(k, { team, S }) {
      // 炮塔芯：前尖后宽，顶面从车尾往炮口斜下去
      const half = [[0.7, 2.25], [1.38, -0.4], [1.52, -1.1], [1.52, -2.45], [1.26, -2.7]], at = (d, y) => [...half.map(([x, z]) => [-(x - d), y(x, z), z]), ...[...half].reverse().map(([x, z]) => [x - d, y(x, z), z])];
      k.loft('paint', [p.deep], [at(0.12, () => 1.6), at(0, roof)], { cap: false });
      for (let i = 0; i + 1 < half.length; i++) { const [a, z0] = half[i], [b, z1] = half[i + 1]; quad(k, 'paint', p.hull, [-a, roof(0, z0), z0], [a, roof(0, z0), z0], [b, roof(0, z1), z1], [-b, roof(0, z1), z1], [0, 1, 0]); }
      for (const s of S) {
        const g = (x, z, n = 0) => [s * x, face(x, z) + n, z];
        // 两片刃：前后各一块，中间一道 0.2 的暗缝；底是平的，立面一直落到甲板上方；后角倒钩伸出车体
        const cut = l => l.map(([x, z]) => [s * x, z]), bevel = lite ? 0 : 0.06;
        block(k, skin, cut([[0.78, 2.75], [1.2, 2.75], [2.12, 1.1], [2.2, 0.88], [1.15, 0.88]]), face, 1.47, { bevel, skip: [3] });
        block(k, skin, cut([[1.15, 0.68], [2.3, 0.68], [2.94, -1.0], [2.64, -2.15], [1.54, -1.4]]), face, 1.47, { bevel, skip: [4] });
        quad(k, 'paint', p.deep, g(1.0, 0.92, -0.35), g(2.16, 0.92, -0.35), g(2.26, 0.62, -0.35), g(1.0, 0.62, -0.35), [0, 1, 0]);
        if (lite) continue; k.push(s * 1.9, 2.24, -0.3, s * 0.44); slab(k, 'dark', [p.hullDark, p.dark], 0, 0, 0, 0.52, 0.32, 0.7, 'ulrf'); k.pop();                                          // 主动防御：两侧各一只低矮的拦截弹箱
      }
      if (!lite) k.push(0, 2.3, 0.62).lathe('dark', [p.hullDark, p.gun], [[0.4, 0], [0.4, 0.4], [0, 0.46]], 7).pop();                                                                         // 周视镜
      if (!lite) patch(k, p.deep, [[-1.36, -0.5], [1.36, -0.5], [1.38, -0.42], [-1.38, -0.42]], roof);                                                                                        // 顶板上一道板缝
      // 白漆：斜条从左后的刃压过炮塔顶到右前的刃；车号在炮塔顶后半（两侧裙板上的在 hull 里画，不跟着炮塔转）
      const box = [[-0.26, -0.35], [0.26, -0.35], [0.26, 0.35], [-0.26, 0.35]].map(([x, z]) => [1.9 + x * Math.cos(0.44) + z * Math.sin(0.44), -0.3 - x * Math.sin(0.44) + z * Math.cos(0.44)]);
      livery(k, v.no ?? p.no, p.bone, { slash: { at: [0, 1.25], w: p.slash, faces: [[[[-1.36, -0.4], [1.36, -0.4], [0.7, 2.25], [-0.7, 2.25]], roof], [[[1.24, 0.61], [2.25, 0.61], [2.86, -1.0], [2.59, -2.03], [1.56, -1.34]], face], [[[-0.84, 2.68], [-1.16, 2.68], [-2.05, 1.09], [-2.11, 0.95], [-1.2, 0.95]], face], ...(lite ? [] : [[box, 2.56]])] }, top: { at: [0, 2.522, -1.42], h: 1.32 * p.mark } }, lite);
      strap(k, team, [[-1.54, 1.9], [-1.54, 2.43], [-1.44, 2.522], [1.44, 2.522], [1.54, 2.43], [1.54, 1.9]], -2.2 - 0.22 * p.teamArea, -2.2);                                             // 识别带：绕炮塔尾一圈
      // 尾箱：一只整箱，坐在炮塔后面，和炮塔芯之间留一道暗缝；灯龛在右后角
      armour(k, skin, [[-1.42, 2.34, -2.86], [1.42, 2.34, -2.86], [1.42, 2.34, -3.86], [-1.42, 2.34, -3.86]], 0.62, { skip: [0], bevel: lite ? 0 : 0.06 }); if (!lite) for (const x of [-0.48, 0.48]) patch(k, p.deep, [[x - 0.03, -2.94], [x + 0.03, -2.94], [x + 0.03, -3.78], [x - 0.03, -3.78]], 2.34); quad(k, 'paint', p.deep, [-1.24, 2.1, -2.69], [1.24, 2.1, -2.69], [1.24, 2.1, -2.88], [-1.24, 2.1, -2.88], [0, 1, 0]);
      shrine(k, 1.7, 1.74, -3.3, 1, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 1.7, -3.3, 1.6, 1.6);
    },
    mantlet(k) { mantlet(k, p.dark, 2.0, 1.4, 1.42, 0.8, 1.35, { lite }); },
  });
}
