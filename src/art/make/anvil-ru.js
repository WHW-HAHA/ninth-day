// 铁砧 · 俄系：T-90M · 五〇改。一只笼子：车短而低，小圆炮塔围着一圈楔形砖，头上顶着一座焊死的钢梁大笼，檐口斜着伸到车体外面。
// 超大的东西：顶笼，还有那根 152 毫米的长炮。俯视：两边是梯子一样透空的笼檐，中间露出圆炮塔；车尾两只横放的油桶，再横一根比车宽的原木。识别色：油桶、铲和笼子最前面的一整道檐（连同两个斜角），都是「横着的一道黄」。五〇改：无人炮塔、反无人机顶笼、152 炮、两把带齿的分离铲。
// 骨架在 arsenal-tank.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { armour, beam, cable, patch, quad, shrine, slab, slash, socket, spool, stencil, strap } from './arsenal-kit.js';

const PI = Math.PI;
export default function makeAnvilRu(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.06, brick = [p.hull, p.edge, p.hullDark], skin = brick, iron = [p.rebar, p.dark], yellow = [p.id, p.edge, p.idDark];
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    half: 2.27, ash: 1.2, track: [1.02, 2.05], zf: 3.35, zr: -3.35, run: [[-3.24, 0.58], [-2.85, 0.08], [2.45, 0.08], [3.24, 0.58], [3.3, 0.94], [2.85, 1.16], [-2.95, 1.14], [-3.28, 0.9]], wheels: [[2.65, 0.68, 0.62], [-2.74, 0.68, 0.6]], road: [[1.75, 0.88, 0, -0.88, -1.75], 0.44, 0.38],
    ring: [1.34, 0.35], ringR: 1.24, gun: [1.95, 1.05], lamps: [0.78, 1.08, 3.24], tails: [1.5, 0.96, -3.3],
    bore: [[0.34, 0], [0.34, 0.34], [0.46, 0.42], [0.46, 1.2], [0.31, 1.3], [0.3, 2.6], [0.3, 2.86], [0.27, 4.5], [0.34, 4.54], [0.34, 4.9], [0.18, 4.92], [0, 4.65]], boreCols: () => [p.hullDark, p.gun, p.hull, p.gun, p.gun, p.band, p.gun, p.dark, p.dark, p.dark, C.pitch],
    hull(k, { S }) {
      k.side('paint', p.hullDark, [[-3.25, 0.5], [2.45, 0.42], [3.3, 0.76], [3.16, 0.92], [1.8, 1.28], [-3.08, 1.24], [-3.3, 1.08]], -1.08, 1.08, 0, { cap: false, base: false });
      for (const s of S) {
        k.plan('paint', p.hullDark, [[s * 1.02, -3.28], [s * 2.09, -3.28], [s * 2.09, 2.4], [s * 1.02, 2.4]], [[1.12, 0], [1.24, 0]], { cap: p.hullDark });
        const h = 0.76 * p.skirt; if (lite) slab(k, 'paint', [p.hull, p.hullDark], s * 2.19, 1.26 - h, -0.42, 0.34, h, 5.6, s < 0 ? 'ulfb' : 'urfb'); else for (let i = 0; i < 4; i++) slab(k, 'paint', [p.hull, i % 2 ? p.hull : p.hullDark], s * 2.19, 1.26 - h, 1.7 - i * 1.44, 0.34, h, 1.36, s < 0 ? 'ulfb' : 'urfb');      // 侧面：一排又厚又方的砖
        if (!lite) stencil(k, v.no ?? p.no, [s * 2.372, 0.88, 1.7], [0, 0, -s], [0, 1, 0], 0.56 * p.mark, { col: p.bone });
        // 车尾两只横放的油桶
        k.push(s * 0.05, 0.82, -3.82, 0, 0, -s * PI / 2).lathe('paint', [p.id, p.id, p.idDark], [[0.46, 0], [0.46, 1.5], [0, 1.46]], lite ? 6 : 8).pop();
        // 兽栏：每条履带前面一把带齿的铲，中间空着
        armour(k, yellow, [[s * 0.66, 1.02, 3.84], [s * 2.4, 1.02, 3.84], [s * 2.4, 0.14, 4.08], [s * 0.66, 0.14, 4.08]], [0, 0, -0.24], { bevel: lite ? 0 : 0.09, back: true, cls: 'dark' }); beam(k, p.dark, [s * 0.9, 0.6, 3.1], [s * 0.9, 0.6, 3.85], 0.26, 0.28);
        if (!lite) for (let i = 0; i < 2; i++) { const x = s * (1.05 + i * 0.92); armour(k, [p.steel, p.steel, p.dark], [[x - 0.24, 0.56, 4.02], [x + 0.24, 0.56, 4.02], [x, 0.24, 4.86]], 0.24, { bevel: 0, skip: [0], cls: 'dark' }); }
      }
      // 首上两排厚砖
      const g = (x, z) => [x, 1.06 + (3.16 - z) * 0.265, z]; if (lite) armour(k, brick, [g(-1.05, 3.16), g(1.05, 3.16), g(1.05, 1.8), g(-1.05, 1.8)], 0.22, { bevel: 0, skip: [2] }); else for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const x = -1.06 + c * 0.72, z = 3.16 - r * 0.72; armour(k, brick, [g(x, z), g(x + 0.66, z), g(x + 0.66, z - 0.66), g(x, z - 0.66)], 0.2, { bevel: 0, skip: [2] }); }
      // 横在最后面的原木，比车还宽；两道铁箍
      k.tube('cloth', p.log, [-2.5, 0.76, -4.52], [2.5, 0.76, -4.52], 0.27, 0.23, lite ? 4 : 6, true, p.edge); k.push(-2.5, 0.76, -4.52, 0, 0, PI / 2).lathe('cloth', p.edge, [[0.27, 0], [0, 0.01]], lite ? 4 : 6).pop();
      for (const s of S) { beam(k, p.dark, [s * 0.75, 0.84, -3.2], [s * 0.75, 0.84, -4.74], 0.2, 0.34); }
      spool(k, -1.4, 1.62, -2.7, 0.42, 0.62, lite ? 4 : 6); socket(k, p.dark, 1.44, 1.4, -3.2, 0.3, lite ? 5 : 7); if (!lite) cable(k, C.rubber, [[1.44, 1.44, -3.4], [1.3, 1.8, -3.2], [0.5, 1.42, -1.9]]);
    },
    turret(k, { team, S }) {
      // 炮塔：小而圆，顶是平的；前面大半圈是往外张的楔形砖
      const n = lite ? 7 : 11; k.lathe('paint', [p.hullDark, p.hull, p.edge, p.hull], [[1.26, 1.4], [1.4, 1.62], [1.3, 1.98], [1.16, 2.08], [0, 2.12]], n, { off: 0.5, flat: true });
      const N = 4; for (let i = 0; i < N; i++) { const a = (i - (N - 1) / 2) * (lite ? 1.15 : 1.02), w = 1.6, dir = a + Math.sign(a) * (lite ? 0.12 : 0.06); k.push(0, 0, 0, dir); armour(k, brick, [[-0.3 * w, 2.06, 1.28], [0.3 * w, 2.06, 1.28], [0.49 * w, 1.72, 2.06], [-0.49 * w, 1.72, 2.06]], 0.42, { bevel, skip: [0] }); k.pop(); }
      k.cbox('paint', p.hullDark, 0, 1.5, -1.62, 1.9, 0.52, 1.1, 0);
      // 顶笼：中间平、两边斜着往下伸出去的钢梁架，立在四根柱子上
      const Y = 3.02, E = 2.56, X = 1.62, F = 2.84, z0 = -2.75, z1 = 1.85, t = 0.26, xs = lite ? [-X, X] : [-X, -0.56, 0.56, X];
      for (const x of xs) beam(k, iron, [x, Y, x * x < 1 ? -0.7 : z0], [x, Y, z1], t, t); for (const z of [z0, -0.62, z1]) beam(k, z === z1 ? [p.id, p.idDark] : iron, [-X, Y, z], [X, Y, z], t, t, { cls: z === z1 ? 'paint' : 'dark' });
      for (const s of S) { beam(k, iron, [s * F, E, z0], [s * F, E, z1], t, t); for (const z of lite ? [z0, z1] : [z0, -0.45, z1]) beam(k, z === z1 ? [p.id, p.idDark] : iron, [s * X, Y, z], [s * F, E, z], t, t, { cls: z === z1 ? 'paint' : 'dark' }); if (!lite) for (const z of [-2.05, 0.1]) beam(k, p.dark, [s * 0.98, 1.7, z], [s * X, Y, z], 0.22, 0.22); }
      armour(k, skin, [[-X - 0.14, Y + 0.2, -0.42], [X + 0.14, Y + 0.2, -0.42], [X + 0.14, Y + 0.2, -2.52], [-X - 0.14, Y + 0.2, -2.52]], 0.22, { bevel });                                                                 // 笼顶后半压着一块二十厘米厚的顶甲，车号直接喷在甲板上
      if (!lite) { patch(k, p.deep, [[-1.62, -0.9], [1.62, -0.9], [1.62, -0.95], [-1.62, -0.95]], Y + 0.2) }      // 顶甲的板缝
      for (const s of S) quad(k, 'glowS', p.strip, [s * (F + 0.02), E + 0.14, -0.75], [s * (F + 0.1), E + 0.14, -0.75], [s * (F + 0.1), E + 0.14, z0 + 0.95], [s * (F + 0.02), E + 0.14, z0 + 0.95], [0, 1, 0]);      // 示廓灯：笼檐外沿一条冷青
      stencil(k, v.no ?? p.no, [0, Y + 0.222, -1.69], [-1, 0, 0], [0, 0, 1], 1.4 * p.mark, { col: p.bone });      // 编号
      slash(k, p.bone, [0, 0.72], p.slash, [[[[-X - 0.13, -0.42], [X + 0.13, -0.42], [X + 0.13, z1 + 0.13], [-X - 0.13, z1 + 0.13]], Y + t / 2 + 0.05, [0.06, p.hullDark]]]);      // 白斜条：一条斜铺在笼顶前半的薄钢板，从顶甲搭到最前面那根梁
      { const w = 0.14 * p.teamArea, y = Y + 0.15, e = E + 0.15; strap(k, team, [[-F, e], [-X, y], [X, y], [F, e]], z0 - w / 2 - 0.02, z0 + w / 2 + 0.02); }                                                                                     // 识别带：刷在笼子最后面那根梁上
      shrine(k, F - 0.17, E + 0.08, z0 + 0.5, 0.86, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, F - 0.17, z0, 1.6, 1.6);                                                                   // 灯龛：焊在笼檐的角上
    },
    mantlet(k) { k.cbox('dark', p.dark, 0, 1.54, 1.3, 0.8, 0.8, 0.7, lite ? 0 : 0.07); },
  });
}
