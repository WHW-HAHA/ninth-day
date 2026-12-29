// 连枷 · 美系：M142 · 五〇改。一只哑铃：前面一只夹在两堵厚侧墙中间的大楔子（方头，一条横贯的观察缝），后面一口几乎是正方形的巨箱，中间细腰；箱顶两根伸出去的吊装梁。
// 超大的东西：那一口六管的方箱，比驾驶室还高。俯视：方块、细腰、方块，箱子前面伸出两根梁像一把叉。识别色：两根吊装梁、车顶一块方板、后裙（和铁砧一样，美系是「两条平行的蓝」）。五〇改：只留一条观察缝的装甲驾驶室、自己吊装的单体大箱、后轮外的整块裙甲、车头直推板。
// 骨架在 arsenal-truck.js，改装套件在 arsenal-kit.js。v.no：换车号；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { mouth, truck } from './arsenal-truck.js';
import { armour, beam, cable, patch, quad, shrine, slab, socket, spool, stencil, strap, sweep, tally } from './arsenal-kit.js';

const PI = Math.PI;
export default function makeRainUs(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.09, skin = [p.hull, p.edge, p.hullDark];
  return truck(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, box: p.box, size: p.size, ash: p.ash, ashK: p.ashK },
    axles: [3.15, -1.6, -3.1], track: 1.24, zf: 4.75, zr: -4.1, half: 2.0, ash: 1.7, spine: 0.6, lamps: [1.12, 1.08, 4.86], tails: [1.0, 1.0, -4.12],
    body(k, { S }) {
      // 装甲驾驶室：一只前倾的大楔子，夹在两堵厚侧墙中间。从车顶一整块斜甲直落到车鼻，斜甲和顶板之间一条横贯的黑色观察缝（缝底是平的，从车后俯视也看得见）；车顶一块识别色方板
      const top = 2.62, sill = 2.44, g = (x, z) => [x, 2.44 - (z - 3.66) * 0.84, z];
      k.side('paint', p.hullDark, [[1.94, 0.98], [4.5, 0.98], [4.98, 1.24], [3.6, sill], [1.94, sill]], -1.64, 1.64, 0, { cap: false, base: false });
      armour(k, skin, [g(-1.6, 5.08), g(1.6, 5.08), g(1.6, 3.7), g(-1.6, 3.7)], [0, -0.2, -0.14], { bevel });
      quad(k, 'dark', C.pitch, [-1.62, sill + 0.01, 3.2], [1.62, sill + 0.01, 3.2], [1.62, sill + 0.01, 3.72], [-1.62, sill + 0.01, 3.72], [0, 1, 0]); quad(k, 'dark', C.pitch, [-1.62, sill, 3.29], [1.62, sill, 3.29], [1.62, top - 0.05, 3.29], [-1.62, top - 0.05, 3.29], [0, 0, 1]);
      armour(k, skin, [[-1.6, top, 1.96], [1.6, top, 1.96], [1.6, top, 3.28], [-1.6, top, 3.28]], 0.2, { bevel }); armour(k, [p.id, p.id, p.idDark], [[-0.86, top + 0.1, 2.16], [0.86, top + 0.1, 2.16], [0.86, top + 0.1, 3.06], [-0.86, top + 0.1, 3.06]], 0.12, { bevel });
      for (const s of S) {
        const [xa, xb] = s < 0 ? [-1.98, -1.62] : [1.62, 1.98]; k.side('paint', [p.edge, p.hull, p.edge], [[1.9, 0.9], [4.62, 0.9], [5.2, 1.3], [3.62, top + 0.12], [1.9, top + 0.12]], xa, xb, lite ? 0 : 0.08, { cap: p.hull, base: p.hull });      // 侧墙：和斜甲同一个坡度，比它高出一掌
        if (!lite) stencil(k, v.no ?? p.no, [s * 1.992, 1.62, 2.92], [0, 0, -s], [0, 1, 0], 0.84 * p.mark, { col: p.bone, cls: 'paint' });
        armour(k, [p.id, p.id, p.idDark], [[s * 1.78, 1.36, -0.6], [s * 1.78, 1.36, -4.06], [s * 1.86, 0.62, -4.06], [s * 1.86, 0.62, -0.82]], [-s * 0.26, 0, 0], { bevel, skip: [2] });                  // 后轮外的整块裙甲：识别色
        slab(k, 'dark', p.dark, s * 1.2, 0.18, -4.0, 0.42, 0.9, 0.3, 'lrb');
      }
      // 兽栏：一道厚重的直推板
      armour(k, [p.dark, p.steel, p.dark], [[-2.15, 1.04, 5.3], [2.15, 1.04, 5.3], [2.15, 0.2, 5.5], [-2.15, 0.2, 5.5]], [0, 0, -0.32], { bevel: lite ? 0 : 0.12, cls: 'dark' }); if (!lite) for (const s of S) beam(k, p.dark, [s * 1.0, 0.7, 4.5], [s * 1.0, 0.7, 5.18], 0.3, 0.3);
      // 细腰：左边一只发电箱，右边立着一只备用轮，中间线盘和粗缆
      slab(k, 'paint', [p.hull, p.hullDark], -0.98, 0.6, 0.62, 0.86, 0.84, 1.7, 'ulfb'); if (!lite) quad(k, 'dark', C.pitch, [-1.28, 1.45, 0.05], [-0.7, 1.45, 0.05], [-0.7, 1.45, 1.2], [-1.28, 1.45, 1.2], [0, 1, 0]);
      k.push(0.86, 0.78, 0.62, 0, 0, -PI / 2).lathe('rubber', [C.rubber, p.dark], [[0.68, 0], [0.68, 0.5], [0, 0.46]], lite ? 6 : 8).pop();
      spool(k, 0, 1.46, 1.35, 0.42, 0.62, lite ? 5 : 7); if (!lite) cable(k, C.rubber, [[0.1, 1.3, 1.0], [0.3, 1.14, -0.2], [0.3, 1.1, -1.0]], 0.11);
      slab(k, 'dark', p.deep, 0, 0.94, -2.4, 2.9, 0.14, 3.3, 'ulrfb'); socket(k, p.dark, 0, 0.98, -4.0, 0.3, lite ? 5 : 7);
    },
    cradle(k, { S }) {
      for (const s of S) k.side('dark', p.dark, [[-3.8, 1.25], [-2.2, 1.25], [-3.0, 2.05], [-3.62, 2.05]], Math.min(s * 1.86, s * 2.04), Math.max(s * 1.86, s * 2.04), 0, s < 0 ? { cap: false } : { base: false }); slab(k, 'dark', p.dark, 0, 1.22, -3.0, 3.7, 0.16, 1.0, 'ufb');
      shrine(k, -1.94, 1.42, -3.98, 0.68, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, -1.94, -3.98, 1.5, 1.5);
    },
    box(k, { S, team }) {
      const z0 = -4.15, z1 = -0.1, y0 = 1.48, y1 = 3.12, X = 1.72, tubes = [], box = [[-X, z0], [X, z0], [X, z1], [-X, z1]], blue = [p.id, p.idDark];
      k.plan('paint', [p.hull, p.edge], box, lite ? [[y0, 0], [y1, 0]] : [[y0, 0], [y1 - 0.1, 0], [y1, 0.1]], { cap: p.hullDark, base: p.deep });
      for (const [z, f] of [[z1, 1], [z0, -1]]) quad(k, 'dark', p.dark, [-X + 0.14, y0 + 0.12, z + f * 0.012], [X - 0.14, y0 + 0.12, z + f * 0.012], [X - 0.14, y1 - 0.16, z + f * 0.012], [-X + 0.14, y1 - 0.16, z + f * 0.012], [0, 0, f]);
      for (const y of [1.92, 2.64]) for (const x of [-1.02, 0, 1.02]) { tubes.push([x, y]); if (!lite) mouth(k, C.pitch, x, y, z1 + 0.024, 0.32 * p.tube, 8, 1); }
      // 顶上：一整块厚板，编号占满；两根吊装梁从箱尾一直伸到箱子前面（整根识别色），梁头一根横杠，上面一条示廓灯
      armour(k, skin, [[-1.27, y1 + 0.16, -0.42], [1.27, y1 + 0.16, -0.42], [1.27, y1 + 0.16, -3.3], [-1.27, y1 + 0.16, -3.3]], 0.18, { bevel });
      for (const s of S) { beam(k, blue, [s * 1.48, y1 + 0.13, z0 + 0.1], [s * 1.48, y1 + 0.13, z1 + 1.15], 0.24, 0.28, { ends: true, cls: 'paint' }); if (!lite) sweep(k, [s * 1.48 - 0.12, z1 + 1.12], [s * 1.48 - 0.12, z1 + 0.42], 0.24, 4, y1 + 0.27, p.warn); }
      beam(k, [p.steel, p.dark], [-1.5, y1 + 0.12, z1 + 0.98], [1.5, y1 + 0.12, z1 + 0.98], 0.24, 0.24, { under: true }); quad(k, 'glowS', p.strip, [-1.1, y1 + 0.255, z1 + 0.94], [1.1, y1 + 0.255, z1 + 0.94], [1.1, y1 + 0.255, z1 + 1.02], [-1.1, y1 + 0.255, z1 + 1.02], [0, 1, 0]);
      stencil(k, v.no ?? p.no, [0.05, y1 + 0.182, -1.95], [-1, 0, 0], [0, 0, 1], 1.12 * p.mark, { col: p.bone, cls: 'paint' }); if (!lite) { tally(k, 6, [0, y1 + 0.172, -0.86], [-1, 0, 0], [0, 0, 1], 0.26, p.bone); patch(k, p.deep, [[-1.12, -2.86], [1.12, -2.86], [1.12, -2.91], [-1.12, -2.91]], y1 + 0.16); }
      if (!lite) for (const s of S) { stencil(k, v.no ?? p.no, [s * (X + 0.014), 2.34, -1.94], [0, 0, -s], [0, 1, 0], 1.0 * p.mark, { col: p.bone, cls: 'paint' }); for (const z of [-0.36, -3.85]) slab(k, 'paint', [p.hull, p.hullDark], s * (X + 0.07), y0 - 0.02, z, 0.18, y1 - y0, 0.36, s < 0 ? 'ulfb' : 'urfb'); }      // 箱侧的扶壁
      strap(k, team, [[-X - 0.02, 2.2], [-X - 0.02, y1 - 0.1], [-X + 0.1, y1 + 0.014], [X - 0.1, y1 + 0.014], [X + 0.02, y1 - 0.1], [X + 0.02, 2.2]], -3.42 - 0.22 * p.teamArea, -3.42);                                                                          // 识别带
      return { tubes, front: z1, back: z0 };
    },
  });
}
