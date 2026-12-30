// 连枷 · 中系：PHL-16 · 五〇改。一条长车扛两口棺：四轴八轮，截了尖的楔形装甲车头，后面并排两只五米长的方箱，中间一道缝，一副鞍形的厚箍把两只箱子锁在一起。
// 超大的东西：两只发射箱，比车还宽。俯视：楔形头、细腰（一节一节一样的弹药筒）、宽肩。识别色：车头左右两道前刃（和铁砧一样，中系是「红箭头」），箱前一道箍。五〇改：没有风挡的装甲驾驶室（一圈窄观察缝）、大口径四联箱、车尾供电插座。
// 骨架在 arsenal-truck.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { rect } from '../kit.js';
import { C } from '../tokens.js';
import { mouth, truck } from './arsenal-truck.js';
import { armour, cable, patch, quad, shrine, slab, slash, socket, spool, stencil, strap } from './arsenal-kit.js';

export default function makeRainCn(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.08, skin = [p.hull, p.edge, p.hullDark], red = [p.id, p.id, p.idDark];
  return truck(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, box: p.box, size: p.size, ash: p.ash, ashK: p.ashK },
    axles: [4.35, 2.85, -1.75, -3.25], track: 1.12, zf: 5.9, zr: -4.2, half: 1.7, ash: 1.7, spine: 0.55, lamps: [0.98, 1.06, 5.52], tails: [0.95, 1.0, -4.22],
    body(k, { S }) {
      // 装甲车头：一只截了尖的楔子，本体全是中性灰绿：一大块梯形首上甲、一条横贯的窄观察缝、一块平顶板。识别色只有两道，压在左右前刃上（和铁砧炮口两边的刃是同一支箭头）；后片中性，伸到车体外面
      const top = 2.6, sill = 2.42, w = z => 0.7 + (5.6 - z) * 0.36, n = z => 1.78 + (5.6 - z) * 0.4, g = (x, z) => [x, 2.463 - 0.38 * (Math.abs(x) - 0.78) - 0.338 * (z - 3.64), z], b = (x, z) => [x, 3.444 - 0.341 * Math.abs(x) - 0.21 * z, z];
      k.plan('paint', p.hullDark, [[-1.24, 2.4], [1.24, 2.4], [1.24, 4.0], [0.7, 5.5], [-0.7, 5.5], [-1.24, 4.0]], [[1.0, 0.04], [1.6, 0]], { cap: p.hullDark }); k.plan('paint', p.hullDark, [[-1.16, 2.38], [1.16, 2.38], [1.16, 3.98], [-1.16, 3.98]], [[1.6, 0], [sill, 0]], { cap: C.pitch });
      armour(k, skin, [[-w(5.6), n(5.6), 5.6], [w(5.6), n(5.6), 5.6], [w(3.98), n(3.98), 3.98], [-w(3.98), n(3.98), 3.98]], 0.34, { bevel }); armour(k, skin, [[-1.14, top, 2.44], [1.14, top, 2.44], [1.14, top, 3.5], [-1.14, top, 3.5]], 0.2, { bevel });
      quad(k, 'dark', C.pitch, [-1.14, sill, 3.51], [1.14, sill, 3.51], [1.14, top - 0.05, 3.51], [-1.14, top - 0.05, 3.51], [0, 0, 1]);
      for (const s of S) {
        armour(k, red, [g(s * 0.76, 5.68), g(s * 1.2, 5.68), g(s * 2.0, 3.64), g(s * 1.48, 3.64)], 0.46, { bevel }); armour(k, skin, [b(s * 1.2, 3.56), b(s * 2.05, 3.56), b(s * 2.15, 3.36), b(s * 2.15, 2.36), b(s * 1.2, 2.36)], 0.52, { bevel });
        { const e = (x, z) => { const q = b(x, z); return [s * q[0], q[1] + 0.02, z]; }; quad(k, 'glowS', p.strip, e(1.96, 3.3), e(2.03, 3.3), e(2.03, 2.56), e(1.96, 2.56), [0, 1, 0]); }      // 示廓灯
      }
      armour(k, [p.dark, p.steel, p.dark], [[-0.78, 1.02, 6.0], [0.78, 1.02, 6.0], [0.78, 1.02, 5.4], [-0.78, 1.02, 5.4]], [0, -0.76, 0.12], { bevel: lite ? 0 : 0.1, skip: [1, 2, 3], cls: 'dark' });
      for (const s of S) {
        armour(k, [p.dark, p.steel, p.dark], [[s * 0.8, 1.02, 6.0], [s * 1.86, 1.02, 5.3], [s * 1.86, 1.02, 4.86], [s * 0.8, 1.02, 5.4]], [0, -0.76, 0.12], { bevel: lite ? 0 : 0.1, skip: [2, 3], cls: 'dark' });      // 兽栏：实心的铲艏，中间平、两边往后收
        armour(k, skin, [[s * 1.62, 1.5, 4.62], [s * 1.62, 1.5, 2.3], [s * 1.7, 0.98, 2.3], [s * 1.7, 0.98, 4.4]], [-s * 0.3, 0, 0], { bevel, skip: [2] });                                               // 前轮外面的厚裙
        slab(k, 'dark', p.dark, s * 1.2, 0.18, -4.06, 0.42, 0.9, 0.3, 'lrb');                                                                                                                            // 车尾的驻锄
      }
      // 细腰：两边各四只一样的弹药筒，中间是脊梁和粗缆
      for (const s of S) for (let i = 0; i < 4; i++) { const z = 1.86 - i * 0.68; if (lite) { if (!i) slab(k, 'paint', [p.hull, p.hullDark], s * 1.0, 0.5, 0.84, 0.78, 0.92, 2.66, s < 0 ? 'ulfb' : 'urfb'); } else k.cbox('paint', [p.hullDark, p.hull], s * 1.0, 0.5, z, 0.78, 0.92, 0.56, 0.08); }
      slab(k, 'dark', p.deep, 0, 0.94, -2.55, 2.7, 0.14, 3.2, 'ulrfb'); spool(k, 0, 1.52, 1.82, 0.42, 0.72, lite ? 5 : 7); if (!lite) cable(k, C.rubber, [[0.2, 1.3, 1.5], [0.3, 1.2, 0.1], [0.3, 1.1, -0.9]], 0.11);
      socket(k, p.dark, 0, 0.98, -4.1, 0.3, lite ? 5 : 7);
    },
    cradle(k, { S }) {
      for (const s of S) k.side('dark', p.dark, [[-3.8, 1.25], [-2.2, 1.25], [-3.0, 2.0], [-3.62, 2.0]], Math.min(s * 1.78, s * 1.96), Math.max(s * 1.78, s * 1.96), 0, s < 0 ? { cap: false } : { base: false }); slab(k, 'dark', p.dark, 0, 1.22, -3.0, 3.6, 0.16, 1.0, 'ufb');
      shrine(k, -1.94, 1.42, -3.98, 0.68, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, -1.94, -3.98, 1.5, 1.5);
    },
    box(k, { S, team }) {
      const z0 = -4.2, z1 = 0.75, y0 = 1.5, y1 = 2.94, tubes = [];
      for (const s of S) {
        const a = Math.min(s * 0.12, s * 1.74), b = Math.max(s * 0.12, s * 1.74); k.plan('paint', [p.hull, p.edge], rect(a, b, z0, z1), lite ? [[y0, 0], [y1, 0]] : [[y0, 0], [y1 - 0.08, 0], [y1, 0.08]], { cap: p.hull, base: p.deep });
        for (const [z, f] of [[z1, 1], [z0, -1]]) quad(k, 'dark', p.dark, [s * 0.22, y0 + 0.1, z + f * 0.012], [s * 1.64, y0 + 0.1, z + f * 0.012], [s * 1.64, y1 - 0.12, z + f * 0.012], [s * 0.22, y1 - 0.12, z + f * 0.012], [0, 0, f]);
        for (const x of [0.58, 1.28]) for (const y of [1.89, 2.53]) { tubes.push([s * x, y]); if (!lite) mouth(k, C.pitch, s * x, y, z1 + 0.024, 0.29 * p.tube, 7, 1); }
        for (const z of lite ? [0.1] : [0.1, -3.55]) { slab(k, 'paint', z > 0 ? [p.id, p.idDark] : skin, s * 0.93, y1 - 0.02, z, 1.74, 0.1, 0.36, 'ufb'); slab(k, 'paint', z > 0 ? [p.id, p.idDark] : p.hullDark, s * 1.78, y0 - 0.04, z, 0.12, y1 - y0 + 0.12, 0.36, s < 0 ? 'ulfb' : 'urfb'); }      // 箱子上的粗箍，前面一道识别色
        if (!lite) { stencil(k, v.no ?? p.no, [s * 1.752, 2.0, -1.64], [0, 0, -s], [0, 1, 0], 0.84 * p.mark, { col: p.bone }); }
      }
      // 鞍箍：一块厚甲横跨两只箱子，编号喷在它上面
      armour(k, skin, [[-1.92, y1 + 0.2, -0.62], [1.92, y1 + 0.2, -0.62], [1.92, y1 + 0.2, -2.5], [-1.92, y1 + 0.2, -2.5]], 0.62, { bevel }); if (!lite) { patch(k, p.deep, [[-1.84, -0.98], [1.84, -0.98], [1.84, -1.03], [-1.84, -1.03]], y1 + 0.2); }
      stencil(k, v.no ?? p.no, [0, y1 + 0.222, -1.77], [-1, 0, 0], [0, 0, 1], 1.36 * p.mark, { col: p.bone });
      slash(k, p.bone, [0, -0.1], p.slash, [[rect(-1.84, 1.84, -0.98, 0.7), y1 + 0.2, [0.2, p.hullDark]]]);      // 白斜条：箱顶前段斜铺的一块钢板，从鞍箍一直到箱口，跨过两只箱子中间的缝
      for (const s of S) strap(k, team, s < 0 ? [[-1.76, 2.2], [-1.76, y1 - 0.08], [-1.66, y1 + 0.014], [-0.2, y1 + 0.014]] : [[0.2, y1 + 0.014], [1.66, y1 + 0.014], [1.76, y1 - 0.08], [1.76, 2.2]], -3.86 - 0.2 * p.teamArea, -3.86);                  // 识别带
      return { tubes, front: z1, back: z0 };
    },
  });
}
