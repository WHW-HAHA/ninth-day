// 铁砧 · 美洲型（C-301）：主页精细版 v8（src/portal/make/anvil_us_v8.py）的低面数版本。前低后高的直边炮塔：正面一整块往后仰的斜板，两侧各一排三只外挂装甲箱，后舱高一级、两只后角切掉；车头一把和车体同宽的深色直铲。
// 尺寸照精细版逐项搬（前半顶 2.14、后舱顶 2.34、斜板和箱子的外沿 2.17、炮口 z 6.45），炮塔本体半宽 1.70 小于车体 2.20，宽出去的只有外挂。
// 和精细版有意不同的，都是为了往下看 55 度的对局镜头：甲板每侧往里收 0.45，履带顶从甲板和侧裙中间露出来；箱子和本体的缝从 0.13 放到 0.20；侧裙七块并成三块；炮管粗一成半；车顶的 746 从 0.72 放大到 1.10，泄压板压暗一档，白字才读得出。
// 骨架在 arsenal-tank.js，通用件在 arsenal-kit.js。下面炮塔里的 z 都按整车坐标写（turret() 开头挪回去一次）。v.no：换车号；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { fit, only } from './kits.js';
import { armour, block, disc, livery, patch, quad, ram, shrine, skirt, slab, stencil } from './arsenal-kit.js';

const DECK = 1.36, HW = 1.48, Z0 = 2.1, NOSE = 3.7, TAIL = -3.95, SIDE = 2.2, RZ = 0.1;                           // 甲板高、甲板半宽、首上从哪开始、首上前沿、车尾、车体半宽、座圈中心
const LOW = 1.52, R0 = 2.14, R1 = 2.34, BODY = 1.7, CUT = 1.0, OUT = 2.17, IN = 1.86;                              // 炮塔下沿、前半顶、后舱顶、本体半宽、后角切掉以后的半宽、外挂的外沿和里沿
const ZB = 1.04, ZS = -0.42, ZK = -2.15, ZE = -3.1, X0 = 0.78, FOOT = 1.68, LEAN = 0.21, CHIN = 0.22;              // 前脸后沿、台阶、后角从哪切、后沿；前脸里端、斜板下沿的高、斜板往前探多少、下巴往回收多少
const glacis = (_, z) => DECK - Math.max(0, z - Z0) * 0.185, lip = x => 2.161 - (Math.abs(x) - X0) / (OUT - X0) * 0.395;      // 首上板的高；前脸顶沿往两边后掠
const flip = (P, s) => P.map(([x, z]) => [s * x, z]);

/** 改件装在哪（kits.js，C-325）。制退器接在炮口前面，炮加长 0.62 米，炮口的点跟着前移；驻锄比精细版往车体贴近一掌。 */
const FIT = {
  brake: { y: 1.86, z: 6.35, r: 0.32, long: 0.62 },
  spade: { x: [1.06, 2.08], box: 1.9, rod: 1.53, y: 1.17, z: -4.06, beam: [1.0, 2.04, 0.8, 0.95, -3.86, -4.04], clear: 0.46 },
};
export default (p, v) => only(makeAnvilUs(p, v), v, FIT, p.size, at => (v.kit === 'brake' ? { muzzle: [0, 0, +(at.muzzle[2] + FIT.brake.long * p.size * p.turret).toFixed(3)] } : {}));

function makeAnvilUs(p, v) {
  const lite = !!v.lite, skin = [p.hull, p.edge, p.hullDark], bevel = lite ? 0 : 0.05;
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    name: v.kit ? '' : '铁砧·美洲型', limit: { small: 12 + 16 /* 6 片是挂臂，3 片是泄压板，4 片是灯壳和灯龛，3 片是舱盖和并列机枪口，都贴在大面上 */ }, half: SIDE, ash: 1.14, track: [1.15, 2.06], zf: 3.75, zr: -3.85, run: [[-3.78, 0.6], [-3.34, 0.08], [2.8, 0.08], [3.5, 0.6], [3.56, 0.88], [3.2, 1.06], [-3.42, 1.06], [-3.8, 0.88]], wheels: [[3.02, 0.61, 0.53], [-3.3, 0.61, 0.53]], road: [[2.42, 1.57, 0.72, -0.13, -0.98, -1.83, -2.68], 0.47, 0.38], wheelCol: p.wheel, wheelN: 6, shoeCol: p.steel, flatCol: p.hull,
    ring: [DECK, RZ], ringR: 1.36, gun: [1.86, 1.6], mg: [-0.73, 2.58, 0.06], lamps: [1.2, 1.17, 3.5], twin: p.hullDark, tails: [1.28, 1.04, TAIL - 0.02], vent: [0.95, 1.6, -3.3], barrel: 0.262,
    // 炮：炮根套筒、隔热套、管、炮口一道粗箍，都是同色台阶，不画色箍（ART-810）
    bore: [[0.34, 0], [0.34, 0.66], [0.3, 0.7], [0.3, 2.5], [0.262, 2.54], [0.262, 3.78], [0.32, 3.82], ...(lite ? [[0.32, 4.25], [0, 4.25]] : [[0.32, 4.22], [0.18, 4.25], [0, 4.0]])], boreCols: () => [...Array(lite ? 7 : 8).fill(p.gun), C.pitch],
    hull(k, { S }) {
      slab(k, 'paint', p.deep, 0, 0.44, -0.1, 2.32, 0.6, 7.3, 'fb');                                                                                                                     // 车底封死
      quad(k, 'paint', p.deck, [-HW, DECK, TAIL], [HW, DECK, TAIL], [HW, DECK, Z0], [-HW, DECK, Z0], [0, 1, 0]);
      const g = (x, z) => [x, glacis(x, z), z]; armour(k, [p.deck, p.deck, p.deep], [g(-HW, Z0), g(HW, Z0), g(HW, NOSE), g(-HW, NOSE)], 0.28, { skip: [0] });                             // 首上：一整块斜板
      quad(k, 'paint', p.hullDark, [-HW, 0.52, TAIL], [HW, 0.52, TAIL], [HW, DECK, TAIL], [-HW, DECK, TAIL], [0, 0, -1]); quad(k, 'dark', p.dark, [-1.1, 0.74, TAIL - 0.015], [1.1, 0.74, TAIL - 0.015], [1.1, 1.18, TAIL - 0.015], [-1.1, 1.18, TAIL - 0.015], [0, 0, -1]);      // 车尾：直立的厚板，一整格百叶
      for (const s of S) {
        quad(k, 'paint', p.deep, [s * HW, 1.0, TAIL], [s * HW, 1.0, Z0], [s * HW, DECK, Z0], [s * HW, DECK, TAIL], [s, 0, 0]);
        skirt(k, [p.deck, p.deck, p.hullDark], s, SIDE, 0.49, 1.3, -3.85, 3.62, 0.28, { n: 3, gap: 0.07, cut: 0.4, lite });
        patch(k, p.dark, flip([[0.42, -3.78], [1.4, -3.78], [1.4, -2.3], [0.42, -2.3]], s), DECK, 'dark');                                                                               // 动力舱百叶：炮塔切掉的两只后角下面露出来
        if (!lite) patch(k, p.deep, flip([[0.95, Z0 + 0.05], [1.0, Z0 + 0.05], [1.0, NOSE - 0.03], [0.95, NOSE - 0.03]], s), glacis);
      }
      if (!lite) { patch(k, p.deep, [[-0.95, 2.96], [0.95, 2.96], [0.95, 3.01], [-0.95, 3.01]], glacis); patch(k, p.hullDark, [[-0.42, 2.3], [0.42, 2.3], [0.42, 2.84], [-0.42, 2.84]], (x, z) => glacis(x, z) + 0.01); }      // 首上中间一块厚板的缝；驾驶员舱盖
      livery(k, v.no ?? p.no, p.bone, { side: { x: SIDE + 0.015, y: 0.93, z: 2.28, h: 0.5 * p.mark } }, lite);
      ram(k, [[-SIDE, 3.98], [-1.25, 4.4], [1.25, 4.4], [SIDE, 3.98]], 0.24, 0.86, 3.6, { body: SIDE * 2, lean: 0.09, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 4, lite });
      fit(k, p, v, FIT, 'hull', [1.14 * p.size, 0.5 * p.size]);
    },
    turret(k, { team, S }) {
      k.push(0, 0, -RZ);
      quad(k, 'paint', C.pitch, [-1.95, 1.94, ZK], [1.95, 1.94, ZK], [1.95, 1.94, 1.2], [-1.95, 1.94, 1.2], [0, 1, 0]);                                                                  // 板缝的底：近黑，从所有的缝里透出来
      // 前半：一块平顶，接着两块前脸之间的一段
      quad(k, 'paint', p.hull, [-BODY, R0, ZS], [BODY, R0, ZS], [BODY, R0, 0.98], [-BODY, R0, 0.98], [0, 1, 0]); quad(k, 'paint', p.hull, [-0.72, R0, ZB], [0.72, R0, ZB], [0.72, R0, 1.74], [-0.72, R0, 1.74], [0, 1, 0]);
      // 后舱：高一级，两只后角切掉
      const cab = [[BODY, ZS], [BODY, ZK], [CUT, ZE], [-CUT, ZE], [-BODY, ZK], [-BODY, ZS]]; block(k, skin, cab, R1, LOW, { bevel });
      for (const s of S) {
        quad(k, 'paint', p.deep, [s * BODY, LOW, ZS], [s * BODY, LOW, 1.0], [s * BODY, R0, 1.0], [s * BODY, R0, ZS], [s, 0, 0]);
        // 前脸：顶平到前沿，正面一整块后仰的斜板，下面一道短下巴；和炮塔顶接平，中间一道缝
        const P = (x, y, z) => [s * x, y, z], a = lip(X0), b = lip(OUT);
        quad(k, 'paint', p.hull, P(X0, R0, ZB), P(OUT, R0, ZB), P(OUT, R0, b), P(X0, R0, a), [0, 1, 0]);
        quad(k, 'paint', p.hullDark, P(X0, R0, a), P(OUT, R0, b), P(OUT, FOOT, b + LEAN), P(X0, FOOT, a + LEAN), [0, 0.4, 1]); quad(k, 'paint', p.deep, P(X0, FOOT, a + LEAN), P(OUT, FOOT, b + LEAN), P(OUT, LOW, b + LEAN - CHIN), P(X0, LOW, a + LEAN - CHIN), [0, -0.6, 1]);
        quad(k, 'paint', p.hullDark, P(OUT, R0, ZB), P(OUT, R0, b), P(OUT, FOOT, b + LEAN), P(OUT, LOW, ZB), [s, 0, 0]); quad(k, 'paint', p.hullDark, P(OUT, LOW, ZB), P(OUT, FOOT, b + LEAN), P(OUT, LOW, b + LEAN - CHIN), P(OUT, LOW, b + LEAN - CHIN), [s, 0, 0]);
        if (!lite) {
          quad(k, 'paint', p.deep, P(X0, LOW, 1.7), P(X0, R0, 1.7), P(X0, R0, a), P(X0, FOOT, a + LEAN), [-s, 0, 0]);
          const m = 1.475, t = lip(m), w = 0.022; patch(k, C.pitch, [[s * (m - w), ZB], [s * (m + w), ZB], [s * (m + w), t], [s * (m - w), t]], R0); quad(k, 'paint', C.pitch, P(m - w, R0, t + 0.012), P(m + w, R0, t + 0.012), P(m + w, FOOT, t + LEAN + 0.014), P(m - w, FOOT, t + LEAN + 0.014), [0, 0, 1]);      // 中间一道竖缝，从顶面切到斜板
          patch(k, C.pitch, [[s * X0, a - 0.235], [s * OUT, b - 0.235], [s * OUT, b - 0.195], [s * X0, a - 0.195]], R0);                                                                  // 斜板的板厚：顶上一道和前沿平行的缝
          patch(k, p.dark, flip([[1.34, 0.84], [1.66, 0.84], [1.66, 1.25], [1.34, 1.25]], s), R0 + 0.015, 'dark');                                                                        // 挂座：跨过缝的一只铰
        }
        // 侧面一排三只装甲箱，和本体之间空一道缝，靠挂臂搭在本体上
        const n = lite ? 1 : 3, L = (ZB - 0.05 + 2.115 - 0.07 * (n - 1)) / n;
        for (let i = 0; i < n; i++) { const z = -2.115 + i * (L + 0.07); block(k, [p.hull, p.edge, p.hullDark], flip([[IN, z], [OUT, z], [OUT, z + L], [IN, z + L]], s), R0 + 0.01, 1.5, { bevel: 0, skip: [3] }); if (!lite) slab(k, 'dark', p.dark, s * 1.78, R0 + (i < 2 ? 0 : 0.02), z + L * (i === 0 ? 0.3 : 0.62), 0.36, 0.05, 0.13, 'u'); }
        if (!lite) { k.push(s * 1.41, 1.86, -2.66, s * 2.206); slab(k, 'dark', [p.gun, p.dark], 0, 0, 0, 0.56, 0.2, 0.16, 'ulrf'); k.pop(); }                                                // 切角上的一排发烟弹筒
      }
      // 尾舱篮：一只箱、一卷篷布、一只灯龛
      slab(k, 'dark', p.dark, 0, 1.74, -3.26, 1.92, 0.12, 0.34, 'ulrb'); if (!lite) slab(k, 'paint', [p.deck, p.hullDark], -0.54, 1.86, -3.26, 0.72, 0.27, 0.27, 'ulrb'); k.tube('cloth', p.log, [-0.12, 1.98, -3.26], [0.46, 1.98, -3.26], 0.13, 0.13, lite ? 4 : 6, true, p.log);
      shrine(k, 0.72, 1.86, -3.26, 0.6, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 0.72, -3.26, 1.6, 1.6);
      // 顶上：炮长镜、车长周视镜、遥控武器站、两只舱盖
      slab(k, 'dark', [p.hullDark, p.dark], 0.95, R0 - 0.02, 0.33, 0.58, 0.29, 0.66, lite ? 'uf' : 'ulrfb');
      slab(k, 'dark', [p.gun, p.dark], 0.82, R1 - 0.02, -1.12, 0.48, 0.36, 0.44, lite ? 'uf' : 'ulrfb');
      slab(k, 'dark', [p.gun, p.dark], -0.78, R1 - 0.02, -1.0, 0.62, 0.36, 0.66, lite ? 'uf' : 'ulrfb');
      if (!lite) {
        k.tube('dark', p.gun, [-0.73, 2.58, -0.68], [-0.73, 2.58, 0.1], 0.055, 0.05, 4); for (const [x, y, z, r] of [[-1.14, R0, -0.03, 0.32], [0.06, R1, -1.0, 0.29]]) k.push(x, y, z).lathe('paint', [p.deep, p.hullDark], [[r, 0], [r, 0.06], [0, 0.06]], 8, { flat: true }).pop();
      }
      // 白漆：斜条压过前脸、本体、后舱、右边的箱子；车号一个数字一块泄压板
      const h = 1.1 * p.mark, step = 0.8, zn = -2.13, face = [[X0, ZB], [OUT, ZB], [OUT, lip(OUT)], [X0, lip(X0)]];
      for (const i of [-1, 0, 1]) patch(k, p.hullDark, [[i * step - 0.37, zn - 0.6], [i * step + 0.37, zn - 0.6], [i * step + 0.37, zn + 0.6], [i * step - 0.37, zn + 0.6]], R1);
      stencil(k, v.no ?? p.no, [0, R1 + 0.026, zn], [-1, 0, 0], [0, 0, 1], h, { col: p.bone, gap: step / h - 0.56 });
      const r = BODY - bevel; livery(k, 0, p.bone, { slash: { at: [0, 0.2], w: p.slash, faces: [[[[-BODY, ZS], [BODY, ZS], [BODY, 0.98], [-BODY, 0.98]], R0], [[[-r, ZS - bevel], [r, ZS - bevel], [r, ZK], [CUT, ZE + 0.06], [-CUT, ZE + 0.06], [-r, ZK]], R1], ...S.flatMap(s => [[flip(face, s), R0], [flip([[IN, -2.115], [OUT, -2.115], [OUT, 0.99], [IN, 0.99]], s), R0 + 0.01]])] } }, lite);
      // 识别带：后舱顶后沿一条，翻到后壁上
      const q = 0.2 * p.teamArea; quad(k, 'paint', team, [-1.13, R1 + 0.014, -2.82], [1.13, R1 + 0.014, -2.82], [1.13 - q * 0.73, R1 + 0.014, -2.82 - q], [q * 0.73 - 1.13, R1 + 0.014, -2.82 - q], [0, 1, 0]); quad(k, 'paint', team, [-0.96, 2.16, ZE - 0.012], [0.96, 2.16, ZE - 0.012], [0.96, 2.27, ZE - 0.012], [-0.96, 2.27, ZE - 0.012], [0, 0, -1]);
      k.pop();
    },
    // 炮盾：和前脸同一种漆、同一条折线，往前凸一小截
    mantlet(k) {
      const w = 0.7, Z = z => z - RZ, y0 = R0 - 0.02, a = Z(2.24), c = a + LEAN; quad(k, 'paint', p.hull, [-w, y0, Z(1.72)], [w, y0, Z(1.72)], [w, y0, a], [-w, y0, a], [0, 1, 0]); quad(k, 'paint', p.hullDark, [-w, y0, a], [w, y0, a], [w, FOOT, c], [-w, FOOT, c], [0, 0.4, 1]); quad(k, 'paint', p.deep, [-w, FOOT, c], [w, FOOT, c], [w, 1.56, c - 0.19], [-w, 1.56, c - 0.19], [0, -0.6, 1]);
      for (const s of [-1, 1]) quad(k, 'paint', p.deep, [s * w, y0, Z(1.72)], [s * w, y0, a], [s * w, FOOT, c], [s * w, 1.56, Z(1.72)], [s, 0, 0]);
      if (!lite) disc(k, 'dark', C.pitch, 0.5, 1.9, a + 0.13, 0.075, 6, 'z', 1);      // 并列机枪口
      fit(k, p, v, FIT, 'gun');
    },
  });
}
