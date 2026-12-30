// 铁砧 · 中系：99 式 · 五〇改。一支矛：无人炮塔做成一整只七米长的楔子，两片六十厘米厚的刃从炮口两侧一直劈到车体外面；尾巴上一排五只一样的弹筒。
// 超大的东西：炮塔的两片刃和那根炮。俯视：箭头，倒钩伸出窄窄的车体，尾部是一把齐整的梳子，车头是一只实心的船艏。识别色：炮口两边的前刃和首块裙板，合起来是一支「红箭头」。五〇改：无人炮塔、140 毫米炮、可换的刃形装甲、两侧拦截弹箱、宽履带、车尾供电插座。
// 骨架（履带、骨头、炮管）在 arsenal-tank.js，改装套件在 arsenal-kit.js。v.no：换车号（默认用参数里的）；v.lite：远处用的简化版。
import { C } from '../tokens.js';
import { tank } from './arsenal-tank.js';
import { armour, beam, cable, patch, quad, shrine, slab, slash, socket, spool, stencil, strap } from './arsenal-kit.js';

const PI = Math.PI;
export default function makeAnvilCn(p, v) {
  const lite = !!v.lite, bevel = lite ? 0 : 0.07, skin = [p.hull, p.edge, p.hullDark], red = [p.id, p.id, p.idDark];
  return tank(p, v, {
    use: { lamp: p.lamp, lampThrow: p.lampThrow, lampHalo: p.lampHalo, tail: p.tail, tailPool: p.tailPool, turret: p.turret, gunLength: p.gunLength, gunThick: p.gunThick, size: p.size, ash: p.ash, ashK: p.ashK },
    half: 2.15, ash: 1.3, track: [0.9, 1.92], zf: 4.0, zr: -4.1, run: [[-4.0, 0.62], [-3.5, 0.08], [2.9, 0.08], [3.78, 0.64], [3.84, 1.0], [3.4, 1.26], [-3.6, 1.24], [-4.04, 0.96]], wheels: [[3.16, 0.72, 0.66], [-3.4, 0.7, 0.64]], road: [[1.8, 0.6, -0.6, -1.8], 0.46, 0.42],
    ring: [1.44, -0.1], ringR: 1.3, gun: [2.0, 2.15], lamps: [1.36, 1.24, 3.86], tails: [1.4, 1.12, -4.07],
    bore: [[0.4, 0], [0.4, 0.85], [0.31, 0.93], [0.305, 1.95], [0.305, 2.2], [0.28, 3.2], [0.43, 3.28], [0.43, 3.95], [0.19, 3.98], [0, 3.7]], boreCols: () => [p.hullDark, p.hullDark, p.gun, p.band, p.gun, p.dark, p.dark, p.dark, C.pitch],
    hull(k, { S }) {
      // 车体：又窄又长，首上两块厚板在中线上拼成一道脊；车尾甲板压低，炮塔朝后、压低炮口装弹时炮管从上面过得去
      k.side('paint', p.hullDark, [[-4.0, 0.52], [3.1, 0.42], [4.0, 0.84], [3.9, 1.0], [1.9, 1.4], [-2.6, 1.42], [-3.9, 1.42], [-4.06, 1.3]], -0.96, 0.96, 0, { cap: false, base: false });
      for (const s of S) {
        const g = (x, z, n) => [s * x, 1.0 + (3.9 - z) * 0.2 + n, z]; armour(k, skin, [g(0.05, 3.98, 0.22), g(0.92, 3.7, 0.12), g(0.92, 1.7, 0.12), g(0.05, 1.7, 0.22)], 0.24, { bevel, skip: [2] });
        k.plan('paint', p.hullDark, [[s * 0.9, -4.02], [s * 1.96, -4.02], [s * 1.96, 2.75], [s * 0.9, 2.75]], [[1.2, 0], [1.36, 0]], { cap: p.hullDark });                                      // 翼子板只到前轮，车头露出一大截宽履带
        for (let i = 0; i < (lite ? 1 : 3); i++) {                                                                                                                                              // 侧裙：三块一样的厚板，板间留暗缝
          const L = lite ? 6.8 : 2.22, z1 = 2.85 - i * (L + 0.08), z0 = z1 - L, x = s * 2.22, h = 0.84 * p.skirt; armour(k, i || lite ? skin : red, [[x - s * 0.04, 1.36, z0], [x - s * 0.04, 1.36, z1], [x, 1.36 - h * 0.6, z1], [x, 1.36 - h, z1 - (i ? 0 : 0.45)], [x, 1.36 - h, z0]], [-s * 0.28, 0, 0], { bevel, skip: [3] });
        }
        if (lite) continue; stencil(k, v.no ?? p.no, [s * 2.24, 0.97, 1.72], [0, 0, -s], [0, 1, 0], 0.6 * p.mark, { col: p.bone });
        quad(k, 'dark', C.pitch, [s * 0.5, 1.435, -3.74], [s * 0.86, 1.435, -3.74], [s * 0.86, 1.435, -2.9], [s * 0.5, 1.435, -2.9], [0, 1, 0]);                                                // 动力舱的两条进气格
        for (const z of [-3.45, -2.7, -2.0, -0.65]) slab(k, 'paint', [p.hull, p.hullDark], s * 2.26, 0.56, z, 0.16, 0.7, 0.2, s < 0 ? 'ulfb' : 'urfb');
      }
      // 车尾：供电插座、电话线盘，一根粗缆从插座接上动力舱
      socket(k, p.dark, -0.78, 1.1, -4.0, 0.32, lite ? 5 : 7); spool(k, 0.84, 1.1, -4.44, 0.42, 0.66, lite ? 5 : 7); if (!lite) cable(k, C.rubber, [[-0.78, 1.16, -4.2], [-0.76, 1.56, -4.1], [-0.68, 1.48, -2.9]]);
      // 兽栏：车头一只实心的船艏，两大块厚板在正中拼成锋
      for (const s of S) armour(k, [p.dark, p.steel, p.dark], [[s * 0.03, 1.12, 5.02], [s * 2.2, 1.02, 4.12], [s * 2.2, 0.98, 3.62], [s * 0.03, 1.08, 3.7]], [0, -0.92, 0.16], { bevel: lite ? 0 : 0.12, skip: [2, 3], cls: 'dark' });
    },
    turret(k, { team, S }) {
      // 炮塔芯：窄而长，顶面从车尾往炮口斜下去
      const roof = (_, z) => (z > -0.4 ? 2.5 - (z + 0.4) * 0.15 : 2.5), half = [[0.44, 2.5], [1.2, -0.4], [1.44, -1.2], [1.44, -2.75], [1.2, -3.02]], back = z => z - Math.sign(z) * 0.028, ringAt = (d, y) => [...half.map(([x, z]) => [-(x - d), y(x, z), back(z)]), ...[...half].reverse().map(([x, z]) => [x - d, y(x, z), back(z)])];
      k.loft('paint', [p.hullDark, p.edge], lite ? [ringAt(0.12, () => 1.56), ringAt(0.03, roof)] : [ringAt(0.12, () => 1.56), ringAt(0, (x, z) => roof(x, z) - 0.07), ringAt(0.07, roof)], { cap: false });
      for (let i = 0; i + 1 < half.length; i++) { const [a, z0] = half[i], [b, z1] = half[i + 1], A = back(z0), B = back(z1), d = lite ? 0.03 : 0.07; quad(k, 'paint', p.hull, [-(a - d), roof(0, z0), A], [a - d, roof(0, z0), A], [b - d, roof(0, z1), B], [-(b - d), roof(0, z1), B], [0, 1, 0]); }
      // 两片刃：厚楔形装甲，前后各一块，中间一道缝，后角倒钩伸出车体
      const face = (x, z) => 2.56 - 0.225 * Math.abs(x) - 0.15 * z;
      for (const s of S) {
        const g = (x, z) => [s * x, face(x, z), z];
        armour(k, red, [g(0.54, 2.95), g(0.92, 2.95), g(1.86, 1.08), g(2.01, 0.78), g(1.13, 0.78)], 0.62, { bevel, skip: [4] });
        armour(k, skin, [g(1.15, 0.7), g(2.05, 0.7), g(2.94, -1.06), g(2.6, -2.1), g(1.56, -1.28)], 0.64, { bevel });
        { const e = (x, z) => [s * x, face(x, z) + 0.02, z]; quad(k, 'glowS', p.strip, e(2.14, 0.24), e(2.21, 0.26), e(2.79, -0.86), e(2.72, -0.88), [0, 1, 0]); } if (lite) continue;
        k.push(s * 1.9, 2.18, -0.3, s * 0.44); slab(k, 'dark', [p.dark, C.pitch], 0, 0, 0, 0.5, 0.26, 0.7, 'ulrfb'); k.pop();                                                                    // 主动防御：两侧各一只低矮的拦截弹箱
      }
      if (!lite) { k.push(0, 2.4, 0.02).lathe('dark', [p.dark, p.gun], [[0.36, 0], [0.36, 0.22], [0, 0.34]], 7).pop(); patch(k, p.deep, [[-1.3, -0.62], [1.3, -0.62], [1.3, -0.57], [-1.3, -0.57]], roof); patch(k, p.deep, [[-0.03, -0.52], [0.03, -0.52], [0.03, -0.3], [-0.03, -0.3]], roof); }      // 周视镜；两道板缝
      stencil(k, v.no ?? p.no, [0, 2.522, -1.34], [-1, 0, 0], [0, 0, 1], 1.32 * p.mark, { col: p.bone });      // 编号
      slash(k, p.bone, [0, 1.3], p.slash, [[[[-1.13, -0.4], [1.13, -0.4], [0.37, 2.47], [-0.37, 2.47]], roof], [[[1.23, 0.62], [2.0, 0.62], [2.85, -1.05], [2.55, -1.98], [1.6, -1.2]], face], [[[-0.6, 2.87], [-0.88, 2.87], [-1.78, 1.05], [-1.9, 0.86], [-1.18, 0.86]], face], [[[-0.25, -0.35], [0.25, -0.35], [0.25, 0.35], [-0.25, 0.35]].map(([x, z]) => [1.9 + x * Math.cos(0.44) + z * Math.sin(0.44), -0.3 - x * Math.sin(0.44) + z * Math.cos(0.44)]), 2.44]]);      // 白斜条：炮塔顶，从左后的刃一直到右前的刃
      strap(k, team, [[-1.46, 1.9], [-1.46, 2.43], [-1.36, 2.522], [1.36, 2.522], [1.46, 2.43], [1.46, 1.9]], -2.44 - 0.22 * p.teamArea, -2.44);                                                     // 识别带：绕炮塔尾一圈
      // 尾筐：五只一样的弹筒，排成一把梳子，伸到车尾外面
      quad(k, 'dark', p.deep, [-1.5, 1.7, -3.0], [1.5, 1.7, -3.0], [1.5, 1.7, -4.3], [-1.5, 1.7, -4.3], [0, 1, 0]);
      for (let i = -2; i <= 2; i++) k.push(i * 0.6, 2.02, -3.0, 0, -PI / 2).lathe('paint', [p.hull, p.hullDark], [[0.27, 0], [0.27, 1.66], [0, 1.6]], lite ? 5 : 6, { off: 0.25 }).pop();
      for (const s of S) beam(k, [p.steel, p.dark], [s * 1.58, 1.86, -2.9], [s * 1.58, 1.86, -4.4], 0.16, 0.42); beam(k, [p.steel, p.dark], [-1.66, 1.8, -4.36], [1.66, 1.8, -4.36], 0.18, 0.24);
      shrine(k, 1.76, 1.98, -3.4, 1, { col: p.amber, halo: p.mastHalo, iron: p.dark, edge: p.gun, lite }); k.pool(p.amber, p.mastPool, 1.76, -3.4, 1.6, 1.6);                                                      // 灯龛
    },
    mantlet(k) { k.cbox('dark', p.dark, 0, 1.58, 2.05, 0.92, 0.8, 1.3, lite ? 0 : 0.09); },
  });
}
