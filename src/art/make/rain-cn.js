// 连枷 · 亚洲型：八只大轮顶着一根通长的厚车身，前面一只截了尖的楔形装甲车头加近黑的实心大铲，后面并排两只四联长箱，中间一道缝，一副厚鞍箍把两只箱子锁在一起。
// 它是主页精细版（src/portal/make/rain.py）的低面数版本：两道前刃、肩板、观察缝、白斜条、鞍箍、两处 463 都对得上。和精细版不一样的三处，都是为了往下看 55 度的对局镜头和楼角：车头比精细版短约 0.4 米、车尾短约 0.2 米；后面四只轮子往外移，从上面看得见；箱顶前段的钢板从中间分成两块，两只箱子的缝才读得出。
// 三层台阶，越低越暗：轮和铲近黑，设备舱顶中绿，车头和箱顶亮绿；立面压暗。没有逐板的亮棱。骨架在 arsenal-truck.js，通用件在 arsenal-kit.js。v.no：换车号（默认用参数里的）；v.lite：远处用的简化版。
import { rect } from '../kit.js';
import { C } from '../tokens.js';
import { mouth, truck } from './arsenal-truck.js';
import { fit, only } from './kits.js';
import { armour, block, livery, patch, quad, ram, shrine, skirt, slab, strap } from './arsenal-kit.js';

/** 改件装在哪（kits.js，C-325）；尺寸按没缩放的写。十二管换掉原来的八管；备弹架不越过 z = 1.27，发射箱放平转过去才扫不到；四条支腿换掉车尾两条不能动的。 */
const FIT = {
  tubes: { col: [0.525, 0.93, 1.335], row: [1.965, 2.475], front: 0.75, back: -4.2, r: 0.2, hide: [[0.36, 1.49, 1.7, 2.74, 0.77, 0.79], [0.36, 1.49, 1.7, 2.74, -4.23, -4.22]] },
  rack: { x: 1.64, y: 1.34, rows: [1.95, 2.24], cols: [1.42, 1.7, 1.98], r: 0.142 },
  legs: { front: { x: 1.71, z: 0.055, y: [0.68, 1.36], size: [0.46, 0.42], foot: [1.84, 0.6, 0.62], clear: 0.456 }, rear: { x: 1.77, z: -4.1, y: [0.57, 1.03], size: [0.54, 0.42], foot: [1.8, 0.68, 0.54], clear: 0.367 }, hide: [[1.25, 1.75, 0.14, 0.42, -4.08, -3.84]] },
};
/** 开火一管接一管，照 tubes 这张表的顺序（models.js 的 load()）：十二管排成相邻两发至少隔两列，步长是几都不会连着打相邻的两管。 */
const TWELVE = Array.from({ length: 12 }, (_, i) => { const c = [0, 3, 1, 4, 2, 5][i % 6], { col, row } = FIT.tubes; return [c < 3 ? -col[2 - c] : col[c - 3], row[(i + (i > 5)) % 2]]; });
export default (p, v) => only(makeRainCn(p, v), v, FIT, p.size, at => (v.kit === 'tubes' ? { tubes: at.tubes } : {}));

function makeRainCn(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.06, skin = [p.hull, p.hull, p.deep], ROOF = 2.6, TOP = 3.12;
  const nose = (_, z) => 1.78 + (5.3 - z) * 0.4, wide = z => 0.7 + (5.3 - z) * 0.36, blade = (x, z) => 2.463 - 0.38 * (Math.abs(x) - 0.78) - 0.338 * (z - 3.34), shoulder = (x, z) => 3.38 - 0.341 * Math.abs(x) - 0.21 * z;      // 首上甲、前刃、肩板的顶面各在多高
  return truck(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, box: p.box, size: p.size, ash: p.ash, ashK: p.ashK }, name: v.kit ? '' : '连枷·亚洲型', limit: { flat: 0.8, stout: 0.4, small: 12 + 24 /* 24 片是箱口和箱尾的管口圆片 */ },
    axles: [4.05, 2.6, -1.75, -3.15], track: [1.43, 1.43, 1.66, 1.66], tyre: 0.66, rim: C.rubber, hub: p.wheel, zf: 5.5, zr: -4.05, half: 2.0, ash: 1.3, spine: 0.7, lamps: [1.0, 1.1, 5.34], twin: p.hullDark, tails: [1.35, 0.62, -4.09],
    body(k, { S }) {
      // 车头的芯：一圈深色直壁，上面是首上甲、横贯的观察缝、平顶板；顶板后面让出一条近黑的平台，灯龛坐在上面：从车后往前看时，箱子和车头靠它分开
      k.plan('paint', p.deep, [[-1.24, 2.1], [1.24, 2.1], [1.24, 3.7], [0.7, 5.2], [-0.7, 5.2], [-1.24, 3.7]], [[0.95, 0], [1.6, 0]], { cap: C.pitch }); k.plan('paint', p.deep, rect(-1.18, 1.18, 2.08, 3.7), [[1.6, 0], [2.42, 0]], { cap: C.pitch });
      block(k, skin, [[-0.7, 5.3], [0.7, 5.3], [wide(3.68), 3.68], [-wide(3.68), 3.68]], nose, 1.5, { bevel, skip: [2] }); armour(k, skin, [[-1.16, ROOF, 2.6], [1.16, ROOF, 2.6], [1.16, ROOF, 3.24], [-1.16, ROOF, 3.24]], 0.18, { bevel });
      if (!lite) patch(k, p.deep, [[-0.9, 4.56], [0.9, 4.56], [0.92, 4.5], [-0.92, 4.5]], nose);
      ram(k, [[-2.05, 5.14], [-0.8, 5.52], [0.8, 5.52], [2.05, 5.14]], 0.26, 1.04, 4.78, { body: 4.08, lean: 0.06, cols: { top: p.dark, face: p.dark, seam: C.pitch, worn: p.steel }, seams: 2, lite });      // 实心的铲，和铁砧的船艏同一件
      for (const s of S) {
        const cut = l => l.map(([x, z]) => [s * x, z]);
        block(k, skin, cut([[0.78, 5.38], [1.24, 5.38], [2.04, 3.4], [1.45, 3.4]]), blade, 1.2, { bevel, skip: [3] }); block(k, skin, cut([[1.2, 3.22], [1.95, 3.22], [2.06, 3.02], [2.06, 2.22], [1.2, 2.22]]), shoulder, 1.3, { bevel, skip: [4] });      // 前刃、肩板：底是平的整块，立面一直落到前轮上面
        skirt(k, [p.hullDark, p.hullDark, p.deep], s, 2.04, 0.96, 1.5, 1.98, 3.94, 0.29, { n: 1, cut: 0.3, lite });                                                                                                     // 前轮外面的厚裙：只盖上面一截
      }
      // 设备舱：和车轮齐平的一整块，把车头和发射箱连起来；后轮之间是转盘座，顶面往车尾斜下去，让开抬起来的箱底
      slab(k, 'paint', [p.deck, p.hullDark], 0, 0.42, 0.43, 3.6, 0.92, 2.86, 'ulrfb'); k.side('paint', [p.deep, p.deck, p.deep], [[-4.0, 0.45], [-1.0, 0.45], [-1.0, 1.24], [-3.0, 1.24], [-4.0, 0.84]], -1.3, 1.3);
      slab(k, 'dark', p.dark, 0, 0.42, -3.96, 3.5, 0.46, 0.24, 'ulrb');
      livery(k, v.no ?? p.no, p.bone, { slash: { at: [0, 4.36], w: p.slash, faces: [[[[0.7, 5.3], [-0.7, 5.3], [-wide(3.68), 3.68], [wide(3.68), 3.68]], nose], ...S.map(s => [[[s * 0.78, 5.38], [s * 1.24, 5.38], [s * 2.04, 3.4], [s * 1.45, 3.4]], blade])] } }, lite);      // 白斜条：没有大炮塔的车画在车头斜面上
      shrine(k, 0.8, 2.42, 2.33, 0.62, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 0.8, 2.33, 1.6, 1.6);
      fit(k, p, v, FIT, 'hull', [1.3 * p.size, 0.85 * p.size]); if (lite) return;
      for (const s of S) { for (const z of [-0.05, 0.9]) quad(k, 'paint', C.pitch, [s * 1.812, 0.42, z - 0.035], [s * 1.812, 0.42, z + 0.035], [s * 1.812, 1.34, z + 0.035], [s * 1.812, 1.34, z - 0.035], [s, 0, 0]); slab(k, 'dark', p.dark, s * 1.5, 0.14, -3.96, 0.5, 0.28, 0.24, 'lrb'); }      // 舱侧两道竖缝；车尾两条支腿
    },
    cradle(k, { S }) {
      for (const s of S) k.side('dark', p.dark, [[-3.86, 1.42], [-1.35, 1.42], [-2.85, 2.1], [-3.62, 2.1]], Math.min(s * 1.79, s * 2.1), Math.max(s * 1.79, s * 2.1), 0); slab(k, 'dark', p.dark, 0, 1.36, -3.1, 3.6, 0.14, 0.9, 'ufb');
    },
    box(k, { S, team }) {
      const z0 = -4.2, z1 = 0.75, y0 = 1.5, y1 = 2.94, xa = 0.13, xb = 1.72, w = 0.2, tubes = [];
      for (const s of S) {
        const a = Math.min(s * xa, s * xb), b = Math.max(s * xa, s * xb), X = d => s * (xa + d), Z = s * xb;
        k.plan('paint', p.hullDark, rect(a, b, z0, z1), [[y0, 0], [y1, 0]], { cap: p.hull, base: C.pitch });
        // 箱口：两掌厚的箱壁围着一只凹进去的深框，里面四根粗管
        quad(k, 'dark', C.pitch, [X(w), y0 + w, z1 + 0.012], [Z - s * w, y0 + w, z1 + 0.012], [Z - s * w, y1 - w, z1 + 0.012], [X(w), y1 - w, z1 + 0.012], [0, 0, 1]); quad(k, 'dark', p.dark, [X(w), y0 + w, z0 - 0.012], [Z - s * w, y0 + w, z0 - 0.012], [Z - s * w, y1 - w, z0 - 0.012], [X(w), y1 - w, z0 - 0.012], [0, 0, -1]);
        for (const x of [0.62, 1.23]) for (const y of [1.965, 2.475]) { tubes.push([s * x, y]); mouth(k, p.gun, s * x, y, z1 + 0.024, 0.25 * p.tube, lite ? 5 : 8, 1); if (!lite) { mouth(k, C.pitch, s * x, y, z1 + 0.034, 0.18 * p.tube, 6, 1); mouth(k, p.gun, s * x, y, z0 - 0.024, 0.22 * p.tube, 5, -1); } }
        // 箱顶前段的厚钢板，一只箱子一块，中间让出一道缝；箱口下面一道粗箍
        armour(k, skin, [[s * xa, TOP, -0.74], [s * 1.78, TOP, -0.74], [s * 1.78, TOP, 0.82], [s * xa, TOP, 0.82]], 0.36, { bevel }); if (!lite) slab(k, 'paint', p.hull, s * 1.75, y0 - 0.04, 0.16, 0.1, y1 - y0, 0.42, s < 0 ? 'lfb' : 'rfb');
      }
      quad(k, 'dark', C.pitch, [-1.7, y1 + 0.012, -0.92], [1.7, y1 + 0.012, -0.92], [1.7, y1 + 0.012, -0.74], [-1.7, y1 + 0.012, -0.74], [0, 1, 0]);
      armour(k, skin, [[-1.8, TOP + 0.04, -0.92], [1.8, TOP + 0.04, -0.92], [1.8, TOP + 0.04, -2.72], [-1.8, TOP + 0.04, -2.72]], 0.6, { bevel });      // 鞍箍：一块六十厘米厚的整甲横跨两只箱子，编号喷在它上面，从上面看和铁砧的 208 一样大
      // 白漆：车号在鞍箍顶和两只箱子的外侧
      livery(k, v.no ?? p.no, p.bone, { top: { at: [0, TOP + 0.062, -1.82], h: 1.25 * p.mark }, side: { x: 1.735, y: 2.05, z: -1.82, h: 0.86 * p.mark } }, lite);
      for (const s of S) strap(k, team, s < 0 ? [[-1.735, 2.2], [-1.735, y1 - 0.06], [-1.68, y1 + 0.014], [-xa, y1 + 0.014]] : [[xa, y1 + 0.014], [1.68, y1 + 0.014], [1.735, y1 - 0.06], [1.735, 2.2]], -3.7 - 0.24 * p.teamArea, -3.7);                  // 识别带：绕两只箱子的后段一圈，和铁砧炮塔尾上的同一条
      fit(k, p, v, FIT, 'box'); return { tubes: v.kit === 'tubes' ? TWELVE : tubes, front: z1, back: z0 };
    },
  });
}
