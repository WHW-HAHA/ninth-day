// 连枷 · 俄系：「龙卷风-G」· 五〇改。一捆铁管架在一辆拖着家当的长头卡车上：三十二根粗管扎成四排，两道铁箍，驾驶室后面横放两只比车宽的油桶，左边捆一根原木。
// 超大的东西：那捆管子和伸得很长的车鼻子。俯视：窄鼻子、两块鼓出来的挡泥板、横桶像十字、后面一把管子。识别色：横着的油桶和铲（和铁砧一样，俄系是「横着的一道黄」）。五〇改：口径加大一档、车顶钢笼、车头两把带齿的分离铲。
// 骨架在 arsenal-truck.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { rect } from '../kit.js';
import { C } from '../tokens.js';
import { mouth, truck } from './arsenal-truck.js';
import { armour, beam, cable, patch, quad, shrine, slab, slash, socket, spool, stencil, strap } from './arsenal-kit.js';

const PI = Math.PI;
export default function makeRainRu(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.07, skin = [p.hull, p.edge, p.hullDark], iron = [p.rebar, p.dark];
  return truck(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, box: p.box, size: p.size, ash: p.ash, ashK: p.ashK },
    axles: [3.75, -1.55, -2.98], track: 1.14, zf: 5.4, zr: -4.1, half: 1.6, ash: 1.7, spine: 0.5, lamps: [1.12, 1.16, 4.64], tails: [0.9, 0.98, -4.12],
    body(k, { S }) {
      // 长鼻子：窄发动机罩，两边鼓出来的厚挡泥板；后面一只低矮的装甲驾驶室
      k.side('paint', [p.hullDark, p.edge, p.hullDark], [[3.1, 0.8], [5.3, 0.8], [5.42, 1.3], [5.2, 1.74], [3.1, 1.96]], -0.72, 0.72, lite ? 0 : 0.12, { cap: p.hullDark });
      k.side('paint', [p.hullDark, p.edge, p.hullDark], [[1.7, 0.95], [3.2, 0.95], [3.24, 1.9], [2.9, 2.44], [1.86, 2.5], [1.7, 2.34]], -1.36, 1.36, lite ? 0 : 0.12, { cap: p.hullDark });
      quad(k, 'dark', C.pitch, [-1.14, 2.02, 3.18], [1.14, 2.02, 3.18], [1.14, 2.24, 3.04], [-1.14, 2.24, 3.04], [0, 0.4, 1]); if (!lite) for (let i = 0; i < 3; i++) quad(k, 'dark', C.pitch, [-0.52, 0.98 + i * 0.2, 5.43], [0.52, 0.98 + i * 0.2, 5.43], [0.52, 1.1 + i * 0.2, 5.43], [-0.52, 1.1 + i * 0.2, 5.43], [0, 0, 1]);
      if (!lite) for (const x of [-0.3, 0.3]) quad(k, 'dark', C.pitch, [x - 0.18, 1.86, 4.5], [x + 0.18, 1.86, 4.5], [x + 0.18, 1.96, 3.5], [x - 0.18, 1.96, 3.5], [0, 1, 0]);
      for (const s of S) {
        armour(k, skin, [[s * 0.76, 1.5, 4.62], [s * 1.62, 1.44, 4.62], [s * 1.62, 1.44, 2.9], [s * 0.76, 1.5, 2.9]], 0.34, { bevel, skip: [3] });                                                                  // 厚挡泥板
        if (!lite) stencil(k, v.no ?? p.no, [s * 1.372, 1.68, 2.45], [0, 0, -s], [0, 1, 0], 0.52 * p.mark, { col: p.bone });
        armour(k, [p.id, p.edge, p.idDark], [[s * 0.5, 0.98, 5.62], [s * 1.86, 0.98, 5.3], [s * 1.86, 0.2, 5.5], [s * 0.5, 0.2, 5.82]], [0, 0, -0.24], { bevel: lite ? 0 : 0.09, back: true });                      // 兽栏：两把分开的带齿铲
        for (const x of [0.86, 1.5]) armour(k, [p.steel, p.steel, p.dark], [[s * x - 0.2, 0.56, 5.6 - x * 0.12], [s * x + 0.2, 0.56, 5.6 - x * 0.12], [s * x, 0.28, 6.3]], 0.22, { bevel: 0, skip: [0], cls: 'dark' });
        beam(k, p.dark, [s * 0.62, 0.62, 4.9], [s * 0.62, 0.62, 5.6], 0.24, 0.26); slab(k, 'dark', p.dark, s * 1.15, 0.18, -4.0, 0.42, 0.9, 0.3, 'lrb');
      }
      // 车顶钢笼：几根粗梁；两侧外沿各一条示廓灯
      for (const x of [-1.34, 0, 1.34]) beam(k, iron, [x, 2.84, 1.5], [x, 2.84, 3.5], 0.2, 0.2); for (const z of [1.6, 3.4]) beam(k, iron, [-1.62, 2.84, z], [1.62, 2.84, z], 0.2, 0.2);
      for (const s of S) { for (const z of [1.9, 2.8]) beam(k, p.dark, [s * 1.2, 2.3, z], [s * 1.34, 2.84, z], 0.18, 0.18); quad(k, 'glowS', p.strip, [s * 1.35, 2.955, 1.8], [s * 1.42, 2.955, 1.8], [s * 1.42, 2.955, 3.2], [s * 1.35, 2.955, 3.2], [0, 1, 0]); }
      // 驾驶室后面两只横放的油桶，两头伸出车体，前面一只整只识别色；压得低，发射箱放平转过来不碰；左侧一根原木
      for (const z of [1.02, 0.06]) { const own = z > 0.5; k.push(-2.16, 1.0, z, 0, 0, -PI / 2).lathe('paint', own ? [p.idDark, p.id, p.idDark] : [p.hullDark, p.hull, p.hullDark], [[0, 0.04], [0.46, 0], [0.46, 4.32], [0, 4.28]], lite ? 6 : 8, { off: 0.5 }).pop(); } if (!lite) for (const s of S) beam(k, p.steel, [s * 1.45, 1.47, 1.5], [s * 1.45, 1.47, -0.42], 0.18, 0.1);
      k.tube('cloth', p.log, [-1.86, 0.98, -3.6], [-1.86, 0.98, -0.55], 0.26, 0.22, lite ? 5 : 6, true, p.edge); k.push(-1.86, 0.98, -3.6, 0, -PI / 2).lathe('cloth', p.edge, [[0.26, 0], [0, 0.01]], lite ? 5 : 6).pop();
      slab(k, 'dark', p.deep, 0, 0.94, -2.4, 2.7, 0.14, 3.3, 'ulrfb'); spool(k, 1.76, 1.2, -1.1, 0.4, 0.5, lite ? 5 : 6); socket(k, p.dark, 0, 0.98, -4.0, 0.3, lite ? 5 : 7); if (!lite) { cable(k, C.rubber, [[1.6, 1.4, -1.3], [1.2, 1.12, -2.2], [0.9, 1.1, -3.9]], 0.1); }
    },
    cradle(k, { S }) {
      for (const s of S) k.side('dark', p.dark, [[-3.8, 1.25], [-2.2, 1.25], [-3.0, 2.05], [-3.62, 2.05]], Math.min(s * 1.54, s * 1.74), Math.max(s * 1.54, s * 1.74), 0, s < 0 ? { cap: false } : { base: false }); slab(k, 'dark', p.dark, 0, 1.22, -3.0, 3.2, 0.16, 1.0, 'ufb');
      shrine(k, 1.76, 1.42, -3.95, 0.95, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 1.76, -3.95, 1.5, 1.5);
    },
    box(k, { S, team }) {
      // 管子：四排八根。芯是一只暗箱；顶上一排和两侧看得见一根一根的圆脊
      const z0 = -4.15, z1 = 0.35, d = 0.35, r = 0.175, w = 1.4, y0 = 1.5, y1 = y0 + d * 4, tubes = [], P = (cx, cy, a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r], seg = lite ? 2 : 3;
      k.plan('paint', p.deep, rect(-w + 0.1, w - 0.1, z0, z1), [[y0, 0], [y1 - 0.06, 0]], { cap: false, base: p.deep });
      const pipe = (cx, cy, a0) => { for (let i = 0; i < seg; i++) { const [ax, ay] = P(cx, cy, a0 + i / seg * PI), [bx, by] = P(cx, cy, a0 + (i + 1) / seg * PI), m = a0 + (i + 0.5) / seg * PI; quad(k, 'metal', seg === 3 && i === 1 ? p.hull : p.hullDark, [ax, ay, z0], [ax, ay, z1], [bx, by, z1], [bx, by, z0], [Math.cos(m), Math.sin(m), 0]); } };
      for (let i = 0; i < 8; i++) pipe(-w + d * (i + 0.5), y1 - d / 2, 0);
      if (!lite) for (let j = 0; j < 3; j++) for (const s of S) { const cy = y0 + d * (j + 0.5), cx = s * (w - d / 2), a = s < 0 ? PI * 0.75 : -PI * 0.25; for (let i = 0; i < 2; i++) { const [ax, ay] = P(cx, cy, a + i * PI / 4), [bx, by] = P(cx, cy, a + (i + 1) * PI / 4); quad(k, 'metal', p.hullDark, [ax, ay, z0], [ax, ay, z1], [bx, by, z1], [bx, by, z0], [s, 0, 0]); } }
      for (const [z, f] of [[z1, 1], [z0, -1]]) quad(k, 'dark', p.dark, [-w, y0, z + f * 0.012], [w, y0, z + f * 0.012], [w, y1 - 0.04, z + f * 0.012], [-w, y1 - 0.04, z + f * 0.012], [0, 0, f]);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const x = -w + d * (i + 0.5), y = y0 + d * (j + 0.5); tubes.push([x, y]); if (!lite) mouth(k, C.pitch, x, y, z1 + 0.024, 0.145 * p.tube, 5, 1); }
      if (lite) for (let j = 0; j < 4; j++) quad(k, 'dark', C.pitch, [-w + 0.06, y0 + d * j + 0.08, z1 + 0.024], [w - 0.06, y0 + d * j + 0.08, z1 + 0.024], [w - 0.06, y0 + d * j + 0.27, z1 + 0.024], [-w + 0.06, y0 + d * j + 0.27, z1 + 0.024], [0, 0, 1]);
      // 前后两道箍；后面一块厚甲板压住管子，编号喷在它上面
      slab(k, 'paint', [p.id, p.idDark], 0, y0 - 0.06, -0.08, 2 * w + 0.24, y1 - y0 + 0.16, 0.46, 'ulrfb');      // 前箍：整只识别色
      armour(k, skin, [[-w - 0.16, y1 + 0.2, -1.12], [w + 0.16, y1 + 0.2, -1.12], [w + 0.16, y1 + 0.2, -3.2], [-w - 0.16, y1 + 0.2, -3.2]], 0.7, { bevel });
      stencil(k, v.no ?? p.no, [0, y1 + 0.222, -2.36], [-1, 0, 0], [0, 0, 1], 1.36 * p.mark, { col: p.bone }); slash(k, p.bone, [0, -0.68], p.slash, [[rect(-w - 0.1, w + 0.1, -1.52, 0.15), y1 + 0.2, [0.1, p.hullDark]]]);      // 白斜条：一条斜铺在管子上的薄钢板，从厚甲板搭到前箍
      if (!lite) { patch(k, p.deep, [[-1.48, -1.54], [1.48, -1.54], [1.48, -1.59], [-1.48, -1.59]], y1 + 0.2); }
      slab(k, 'dark', iron, 0, y0 - 0.06, -3.74, 2 * w + 0.24, y1 - y0 + 0.16, 0.34, 'ulrfb'); strap(k, team, [[-w - 0.13, 2.1], [-w - 0.13, y1 + 0.114], [w + 0.13, y1 + 0.114], [w + 0.13, 2.1]], -3.74 - 0.1 * p.teamArea, -3.74 + 0.1 * p.teamArea);                       // 识别带：刷在后箍上
      return { tubes, front: z1, back: z0 };
    },
  });
}
