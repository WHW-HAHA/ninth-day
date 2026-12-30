// 铁砧 · 欧洲型（C-279）：主页精细版（src/portal/make/anvil_eu.py）的低面数版本。一只箭头：炮塔本体比车身窄，两边隔着一道暗缝各挂两块厚装甲（前楔、肩块），前端两只尖夹着深色炮盾；后面一只长尾舱，车号在尾舱顶，尾筐里一卷篷布一盏灯龛。
// 车体低平，首上一整块斜板切掉两角，车首件跟着切；侧裙前三分之一是更厚更高的外挂模块。和精细版有意不同的，都是为了往下看 55 度的对局镜头：甲板每侧往里收 0.45，履带顶从甲板和侧裙中间露出来；挂装甲的缝从 0.14 放到 0.2；炮管粗一成半；前后收进规则的外廓。
// 三层台阶，越低越暗：履带近黑，甲板深蓝灰，炮塔顶和外挂装甲蓝灰；立面一律最深。炮塔本体半宽 1.72 小于车体 2.19，宽出去的只有外挂装甲。骨架在 arsenal-tank.js，通用件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { armour, block, livery, mantlet, offset, patch, quad, ram, shrine, skirt, slab, strap } from './arsenal-kit.js';

const DECK = 1.38, HW = 1.48, Z0 = 2.2, BODY = 1.72, OUT = 2.54, LOW = 1.5, ROOF = 2.2, SIDE = 2.19;      // 甲板高、甲板半宽、首上板从哪开始、炮塔本体半宽、外挂装甲外沿、炮塔和外挂装甲的下沿、本体的顶、车体半宽
const glacis = (_, z) => DECK - Math.max(0, z - Z0) * 0.14, roof = (_, z) => ROOF - Math.max(0, z - 0.25) * 0.057, top = (_, z) => 2.38 - Math.max(0, z - 0.3) * 0.045;
export default function makeAnvilRu(p, v) {
  const lite = !!v.lite, skin = [p.hull, p.hull, p.deep], bevel = lite ? 0 : 0.1;
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    name: '铁砧·欧洲型', limit: { small: 12 + 4 /* 4 片是灯壳和灯龛，规格单说不算 */, show: lite ? 0.36 : 0.44 /* 远档外挂装甲不倒角，多盖住一点履带 */ }, half: 2.22, ash: 1.14, track: [1.15, 2.06], zf: 3.7, zr: -3.75, run: [[-3.68, 0.6], [-3.24, 0.08], [2.75, 0.08], [3.42, 0.6], [3.48, 0.88], [3.14, 1.05], [-3.36, 1.05], [-3.7, 0.88]], wheels: [[2.94, 0.61, 0.53], [-3.2, 0.61, 0.53]], road: [[2.1, 1.16, 0.22, -0.72, -1.66, -2.5], 0.47, 0.38], wheelCol: p.wheel, wheelN: 7, shoeCol: p.steel, flatCol: p.deck,
    ring: [1.4, 0], ringR: 1.3, gun: [1.92, 1.25], mg: [-0.45, 2.41, 0.42], lamps: [1.16, 1.27, 3.52], twin: p.hullDark, tails: [1.36, 1.16, -3.76], vent: [0.6, 1.6, -3.2], barrel: 0.265,
    // 炮：炮根套筒、中段抽烟筒、炮口一道粗箍，都是同色台阶，不画色箍（ART-810）
    bore: [[0.33, 0], [0.33, 1.05], [0.265, 1.15], ...(lite ? [] : [[0.265, 1.85], [0.325, 1.98], [0.325, 2.8], [0.265, 2.92]]), [0.265, 3.95], [0.33, 4.0], ...(lite ? [[0.33, 4.65], [0, 4.65]] : [[0.33, 4.62], [0.17, 4.65], [0, 4.4]])], boreCols: () => [...Array(lite ? 5 : 10).fill(p.gun), C.pitch],
    hull(k, { S }) {
      slab(k, 'paint', p.deep, 0, 0.45, -0.15, 2.32, 0.6, 7.1, 'fb');                                                                                                                        // 车底封死
      quad(k, 'paint', p.deck, [-HW, DECK, -3.72], [HW, DECK, -3.72], [HW, DECK, Z0], [-HW, DECK, Z0], [0, 1, 0]); quad(k, 'paint', p.deep, [-HW, 0.98, -3.72], [HW, 0.98, -3.72], [HW, DECK, -3.72], [-HW, DECK, -3.72], [0, 0, -1]);
      const g = (x, z) => [x, glacis(x, z), z]; armour(k, [p.deck, p.deck, p.deep], [g(-HW, Z0), g(HW, Z0), g(HW, 3.5), g(0.98, 3.95), g(-0.98, 3.95), g(-HW, 3.5)], 0.28, { bevel: lite ? 0 : 0.05, skip: [0] });      // 首上：一整块平板，前面切掉两只角
      for (const s of S) {
        quad(k, 'paint', p.deep, [s * HW, 1.0, -3.72], [s * HW, 1.0, Z0], [s * HW, DECK, Z0], [s * HW, DECK, -3.72], [s, 0, 0]);
        skirt(k, [p.deck, p.deck, p.deep], s, SIDE, 0.49, 1.17, 0.86, 3.4, 0.28, { n: 2, gap: 0.08, cut: 0.42, lite });                                                                      // 侧裙：前三分之一是更厚更高的外挂模块，后面两块矮一截、窄一截
        skirt(k, [p.deck, p.deck, p.deep], s, SIDE - 0.07, 0.49, 1.08, -3.6, 0.78, 0.22, { n: 2, gap: 0.08, lite });
        if (!lite) patch(k, C.pitch, [[s * 0.3, -3.5], [s * 1.36, -3.5], [s * 1.36, -2.0], [s * 0.3, -2.0]], DECK);                                                                         // 动力舱百叶：炮塔转开才看见
      }
      if (!lite) patch(k, p.deep, [[-0.025, Z0 + 0.1], [0.025, Z0 + 0.1], [0.025, 3.86], [-0.025, 3.86]], glacis);
      slab(k, 'paint', [p.hullDark, p.deep], 0, 0.7, -3.93, 1.9, 0.54, 0.4, 'ulrb');                                                                                                         // 车尾横着的储物箱
      livery(k, v.no ?? p.no, p.bone, { side: { x: SIDE - 0.055, y: 0.79, z: -2.5, h: 0.46 * p.mark } }, lite);
      ram(k, [[-SIDE, 3.88], [-1.12, 4.42], [1.12, 4.42], [SIDE, 3.88]], 0.24, 0.94, 3.5, { body: SIDE * 2, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 5, lite });      // 车首件：两头跟着首上板往后切
    },
    turret(k, { team, S }) {
      // 本体：中间一块平顶，两边各一片颊，往前伸成两只夹着炮盾的尖
      const cheek = [[0.7, 1.3], [0.7, 3.0], [0.98, 3.0], [BODY, 0.25], [BODY, -1.3], [0.7, -1.3]], wedge = [[1.28, 2.76], [2.06, 2.18], [OUT, 0.34], [1.91, 0.34]], shoulder = [[1.92, 0.12], [OUT, 0.12], [OUT, -0.82], [2.24, -1.16], [1.92, -1.16]], m = (P, s) => P.map(([x, z]) => [s * x, z]), inner = P => (bevel ? offset(P, bevel) : P);
      quad(k, 'paint', p.hull, [-0.7, ROOF, -1.3], [0.7, ROOF, -1.3], [0.7, ROOF, 1.3], [-0.7, ROOF, 1.3], [0, 1, 0]);
      for (const s of S) {
        block(k, skin, m(cheek, s), roof, LOW, { skip: [5] });
        block(k, skin, m(wedge, s), top, LOW, { bevel }); block(k, skin, m(shoulder, s), top, LOW, { bevel });      // 外挂装甲：都比本体的顶高，和本体之间空一道 0.2 的缝
        if (!lite) for (const [x, z, a] of [[1.52, 1.32, 0.25], [1.82, -0.5, 0]]) { k.push(s * x, ROOF - 0.03, z, s * (PI2 - a)); slab(k, 'dark', p.dark, 0, 0, 0, 0.17, 0.12, 0.62, 'ulr'); k.pop(); }      // 挂臂：根在本体顶上，跨过缝吊着装甲
      }
      // 尾舱：两边一道切角，和本体之间一道暗缝；后面的尾筐里横一卷篷布
      const A = -1.5, B = -3.74; quad(k, 'paint', C.pitch, [-1.1, 2.02, -1.28], [1.1, 2.02, -1.28], [1.1, 2.02, A], [-1.1, 2.02, A], [0, 1, 0]);
      quad(k, 'paint', p.hull, [-1.2, ROOF, B], [1.2, ROOF, B], [1.2, ROOF, A], [-1.2, ROOF, A], [0, 1, 0]);
      for (const s of S) { quad(k, 'paint', p.hullDark, [s * 1.2, ROOF, B], [s * 1.2, ROOF, A], [s * 1.42, 1.98, A], [s * 1.42, 1.98, B], [s, 1, 0]); quad(k, 'paint', p.deep, [s * 1.42, 1.98, B], [s * 1.42, 1.98, A], [s * 1.42, 1.68, A], [s * 1.42, 1.8, B], [s, 0, 0]); }
      quad(k, 'paint', p.deep, [-1.42, 1.8, B], [1.42, 1.8, B], [1.2, ROOF, B], [-1.2, ROOF, B], [0, 0, -1]); quad(k, 'paint', p.deep, [-1.42, 1.68, A], [1.42, 1.68, A], [1.2, ROOF, A], [-1.2, ROOF, A], [0, 0, 1]);
      if (!lite) patch(k, p.deep, [[-0.025, -3.45], [0.025, -3.45], [0.025, -1.55], [-0.025, -1.55]], ROOF);
      slab(k, 'dark', p.dark, 0, 1.76, -3.94, 2.68, 0.12, 0.42, 'ulrb'); k.tube('cloth', p.log, [-1.26, 2.0, -3.94], [0.6, 2.0, -3.94], 0.18, 0.18, lite ? 4 : 6, true, p.log);
      shrine(k, 1.02, 1.88, -3.93, 0.62, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 1.02, -3.93, 1.6, 1.6);
      // 顶上三件：炮长镜、车长周视镜、遥控武器站
      slab(k, 'dark', [p.hullDark, p.dark], 1.1, ROOF - 0.02, 0.02, 0.54, 0.28, 0.86, lite ? 'uf' : 'ulrf');
      if (!lite) { slab(k, 'dark', [p.hullDark, p.dark], -0.45, ROOF, 0.62, 0.42, 0.33, 0.44, 'ulrf'); slab(k, 'dark', [p.hullDark, p.dark], -0.45, ROOF, -0.75, 0.56, 0.32, 0.6, 'ulrf'); k.tube('dark', p.gun, [-0.45, 2.41, -0.45], [-0.45, 2.41, 0.4], 0.055, 0.05, 4); }
      // 白漆：斜条压过本体和外挂装甲，车号在尾舱顶；识别带绕尾舱后沿一圈
      livery(k, v.no ?? p.no, p.bone, { slash: { at: [0, 1.1], w: p.slash, faces: [[[[-0.7, -1.3], [0.7, -1.3], [0.7, 1.3], [-0.7, 1.3]], ROOF], ...S.flatMap(s => [[m(cheek, s), roof], [m(inner(wedge), s), top], [m(inner(shoulder), s), top]])] }, top: { at: [0, ROOF + 0.022, -2.46], h: 1.2 * p.mark } }, lite);
      strap(k, team, [[-1.435, 1.8], [-1.435, 1.985], [-1.205, 2.215], [1.205, 2.215], [1.435, 1.985], [1.435, 1.8]], -3.48 - 0.22 * p.teamArea, -3.48);
    },
    mantlet(k) { mantlet(k, p.dark, 1.92, 1.2, 1.3, 0.62, 1.2, { lite }); },
  });
}
const PI2 = Math.PI / 2;
