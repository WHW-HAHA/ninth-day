// 共用风格套件 · 灯龛（STYLE.md §2「灯是仪式」）：每盏灯都有底座、灯罩和编号，像一座小神龛。路灯和配电箱（街坊的灯龛）。
// 状态和光不变：路灯的光还是 world.js 里那一盏（位置由 out 返回，和旧路灯完全相同）；配电箱还是 lit / dark 两块骨头，亮着琥珀、断电慢闪红。
import { Kit, rect } from '../kit.js';
import { C } from '../tokens.js';
import { face, prism, rectPoly, shade } from './style-fort.js';

/**
 * 路灯：方柱、两级底座、人字顶的灯罩。和 city.js 的 lamp() 同一个签名、同一个灯头位置（往 ry 方向伸出 2.3 米，高 7.3 米）。
 * 类只用 'metal' 和 'glow'，每个三角形的重心都在旧路灯的窄轮廓里（宽 ±0.3 米），所以 src/game/props.js 认得出它、撞倒它，不用改。44 个三角形。
 * F：{ post, hood, lamp }。
 */
export function lampShrine(b, F, x, z, ry, on, out) {
  b.push(x, 0, z, ry);
  prism(b, 'metal', F.post, rectPoly(0.56, 0.56), 0, 0.55, { top: shade(F.post, 1.1) }); prism(b, 'metal', F.post, rectPoly(0.4, 0.4), 0.55, 1.15, { top: shade(F.post, 1.1) });
  prism(b, 'metal', F.post, rectPoly(0.24, 0.24), 1.15, 7.2, { poly1: rectPoly(0.17, 0.17), top: false });
  face(b, 'metal', F.hood, [[-0.07, 7.15, 0], [0.07, 7.15, 0], [0.07, 7.5, 1.7], [-0.07, 7.5, 1.7]], [0, 1, -0.2]); for (const s of [-1, 1]) face(b, 'metal', F.hood, [[s * 0.07, 6.95, 0], [s * 0.07, 7.15, 0], [s * 0.07, 7.5, 1.7], [s * 0.07, 7.36, 1.7]], [s, 0, 0]);
  const y0 = 7.42, y1 = 7.86, w = 0.42, z0 = 1.62, z1 = 2.98;                                        // 灯罩：人字顶
  for (const s of [-1, 1]) face(b, 'metal', s > 0 ? F.hood : shade(F.hood, 1.25), [[s * w, y0, z0], [s * w, y0, z1], [0, y1, z1], [0, y1, z0]], [s, 1, 0]);
  face(b, 'metal', F.hood, [[-w, y0, z1], [w, y0, z1], [0, y1, z1]], [0, 0, 1]); face(b, 'metal', F.hood, [[-w, y0, z0], [w, y0, z0], [0, y1, z0]], [0, 0, -1]);
  const g = on ? 'glow' : 'metal', gc = on ? F.lamp : F.hood; face(b, g, gc, [[-0.17, 7.27, 1.86], [0.17, 7.27, 1.86], [0.17, 7.27, 2.74], [-0.17, 7.27, 2.74]], [0, -1, 0]); for (const s of [-1, 1]) face(b, g, gc, [[s * 0.17, 7.27, 1.86], [s * 0.17, 7.27, 2.74], [s * 0.17, 7.42, 2.74], [s * 0.17, 7.42, 1.86]], [s, 0, 0]); face(b, g, gc, [[-0.17, 7.27, 2.74], [0.17, 7.27, 2.74], [0.17, 7.42, 2.74], [-0.17, 7.42, 2.74]], [0, 0, 1]);
  b.pop();
  if (on) out.push([x + Math.sin(ry) * 2.3, 7.3, z + Math.cos(ry) * 2.3]);
}

/** 杆塔：电缆在空地上的支点（塔周围、公园边）。方锥柱、底座、一根横担。h：电缆挂点的高度。32 个三角形。类 'wall'。 */
export function pylon(b, F, x, z, ry, h = 16.5) {
  b.push(x, 0, z, ry);
  prism(b, 'wall', F.post, rectPoly(2.0, 2.0), 0, 0.9, { top: shade(F.post, 1.1) }); prism(b, 'wall', F.post, rectPoly(1.4, 1.4), 0.9, 2.2, { top: shade(F.post, 1.1) });
  prism(b, 'wall', F.post, rectPoly(0.95, 0.95), 2.2, h + 0.9, { poly1: rectPoly(0.5, 0.5), top: shade(F.post, 1.1) });
  prism(b, 'wall', F.hood, rectPoly(4.4, 0.42), h - 0.2, h + 0.25, { top: shade(F.hood, 1.3) });
  b.pop();
}

/* ================= 配电箱 = 街坊的灯龛。和 relay.js 同一套骨头（lit / dark）、同一盏灯、同一个光池，所以 src/game/models.js 的 relay() 不用改 ================= */
const S = [-1, 1], PI = Math.PI;
export default function makeRelayShrine() {
  const k = new Kit(), LIT = C.relayLit, OUT = C.relayOut, grey = C.boxGrey, g2 = C.boxGreyDark, hood = C.hoodDark; k.shadow(0, 0, 1.7, 1.2, .6);
  k.cbox('conc', C.boxPlinth, 0, 0, 0, 2.5, .2, 1.5, .03); k.cbox('conc', C.boxPlinth, 0, .2, 0, 2.0, .2, 1.1, .03);                                       // 两级台阶
  k.cbox('paint', [grey, g2], -.15, .4, 0, 1.3, 1.35, .62, .04); k.cbox('dark', C.pitch, -.15, .62, .3, .86, .9, .04, 0);                                 // 箱体和正面的龛
  k.side('dark', hood, [[-.62, 1.75], [.62, 1.75], [0, 2.22]], -.95, .65, 0);                                                                              // 人字顶
  for (const s of S) k.cbox('paint', g2, -.15 + s * .52, .62, .32, .1, .9, .05, 0);
  k.push(.95, .4, -.05).lathe('dark', [C.gunmetal, C.gunmetal, C.gunmetal], [[.17, 0], [.17, .3], [.07, .38], [.055, 4.3]], 6).pop();
  k.push(.95, 4.7, -.05).lathe('dark', C.gunmetal, [[.05, 0], [.2, .06], [.2, .1]], 6).pop(); k.push(.95, 5.2, -.05).lathe('dark', [hood, hood], [[.36, -.02], [.1, .2], [0, .23]], 6).pop(); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .4; k.tube('dark', C.gunmetal, [.95 + Math.cos(a) * .2, 4.78, -.05 + Math.sin(a) * .2], [.95 + Math.cos(a) * .2, 5.22, -.05 + Math.sin(a) * .2], .015, .015, 3); }
  for (const [n, c] of [['lit', LIT], ['dark', OUT]]) { k.bone(n, 'root', .95, 5, -.05); k.push(.95, 4.8, -.05).lathe('glow', c, [[.13, 0], [.16, .2], [.11, .4], [0, .42]], 6).pop(); k.cbox('glow', c, -.15, .78, .31, .3, .46, .05, 0); k.halo(c, n === 'lit' ? .9 : .75, .95, 5, -.05, 1.2, .011); k.pool(c, .17, .7, .2, 4, 4, .2); }
  return k.occlude(.14).done();
}
