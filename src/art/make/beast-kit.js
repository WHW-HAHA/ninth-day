// 变异兽共用的建模小件：病皮的上色（秃斑、肋条、背脊）、眼睛、薄片（耳朵、鬃）。规则见 ls-unit-design「动物类敌人」。
// 注意：烘焙只按每个素材自己的生成文件判断有没有变化；改了这个文件之后要 node tools/bake.mjs foe.buffalo foe.boar foe.elephant foe.bear --force
import * as THREE from 'three';

export const S = [-1, 1], AB = s => (s < 0 ? 'L' : 'R');
const fr = x => x - Math.floor(x), hash = (x, y, z) => fr(Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453), sm = t => t * t * (3 - 2 * t), V = (x, y, z) => new THREE.Vector3(x, y, z);
export const ramp = (a, b, x) => sm(Math.min(1, Math.max(0, (x - a) / (b - a))));
/** 0..1 的平滑噪声，上色用（秃斑在哪）。 */
export function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = sm(x - X), v = sm(y - Y), w = sm(z - Z), l = (a, b, t) => a + (b - a) * t, h = (i, j, k) => hash(X + i, Y + j, Z + k);
  return l(l(l(h(0, 0, 0), h(1, 0, 0), u), l(h(0, 1, 0), h(1, 1, 0), u), v), l(l(h(0, 0, 1), h(1, 0, 1), u), l(h(0, 1, 1), h(1, 1, 1), u), v), w);
}
/** 病了的动物的皮：毛成片脱落露出深色皮肤，肋条一道一道，背脊和髋骨上毛最薄。给 Kit.sculpt 的 paint 用。
 *  o: fur 毛色, top 朝上的毛色, skin 露出的皮, dark 蹄和小腿, mange 0..1 秃了多少, f 秃斑的疏密, ribs [z0, z1, y0, y1, 几根], sock 这个高度以下是深色, extra(p, n, b, c) 物种自己的补笔 */
export function hide(o) {
  const fur = new THREE.Color(o.fur), top = new THREE.Color(o.top ?? o.fur), skin = new THREE.Color(o.skin), dark = new THREE.Color(o.dark ?? o.skin), c = new THREE.Color(), f = o.f ?? 1.6, th = .8 - .5 * o.mange;
  return (p, n, b) => {
    c.copy(fur).lerp(top, ramp(.2, .75, n.y));
    let bare = ramp(th - .05, th + .05, noise(p.x * f + 3.1, p.y * f * .8 + 7.3, p.z * f * .75 + 1.7) + (o.ridge && Math.abs(p.x) < o.ridge && n.y > .55 ? .22 : 0));     // the spine goes bald first
    if (o.ribs) { const [z0, z1, y0, y1, k] = o.ribs, side = ramp(.4, .7, Math.abs(n.x)) * ramp(z0, z0 + .12 * (z1 - z0), p.z) * (1 - ramp(z1 - .12 * (z1 - z0), z1, p.z)) * ramp(y0, y0 + .2 * (y1 - y0), p.y) * (1 - ramp(y1 - .2 * (y1 - y0), y1, p.y)); c.multiplyScalar(1 - .42 * side * Math.max(0, Math.sin(((p.z - z0) / (z1 - z0) + (p.y - y0) / (y1 - y0) * .22) * Math.PI * 2 * k)) ** 2); }
    c.lerp(skin, bare); if (o.sock !== undefined && /fore|shin/.test(b)) { const s = 1 - ramp(o.sock * .7, o.sock, p.y); c.lerp(dark, s); bare = Math.max(bare, s); }
    o.extra?.(p, n, b, c); return [c, [bare > .5 ? .62 : .92, 0, bare > .5 ? .05 : .075, 0]];
  };
}
/** 一只眼：朝 d 方向的小菱形，两个三角形。大小按游戏镜头定，不按解剖。 */
export function eye(k, col, x, y, z, r, d) {
  const n = V(...d).normalize(), u = V(0, 1, 0).cross(n).normalize(), v = n.clone().cross(u), P = (a, b) => V(x, y, z).addScaledVector(u, a * r).addScaledVector(v, b * r).addScaledVector(n, .01);
  return k.emit('eye', [[P(-1, 0), P(0, -.75), P(1, 0), col], [P(-1, 0), P(1, 0), P(0, .75), col]]);
}
/** 一张薄片（象耳、鬃）：poly 是片上的二维轮廓，at 原点，ex/ey 片上两条轴，t 厚度。两面都画得出来。 */
export function plate(k, cls, col, poly, at, ex, ey, t = .05) {
  const a = V(...ex), b = V(...ey), n = a.clone().cross(b).normalize(), ring = s => poly.map(([x, y]) => V(...at).addScaledVector(a, x).addScaledVector(b, y).addScaledVector(n, s * t / 2).toArray());
  return k.loft(cls, col, [ring(-1), ring(1)], { base: col });
}
/** 一根弯的角或牙：沿一串点连起来的细管。pts: [[x, y, z, 半径]]。 */
export function horn(k, cls, col, pts, n = 3) { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1]; k.tube(cls, col, a.slice(0, 3), b.slice(0, 3), a[3], b[3], n); } return k; }
