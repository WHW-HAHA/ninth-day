import * as THREE from 'three';
import { C } from '../tokens.js';
import { owlCn as cn } from './owl-cn.js';
import { owlRu as ru } from './owl-ru.js';
import { owlUs as us } from './owl-us.js';

const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
/* ================= 游隼（武装直升机）· 三个军械体系：入口和三家共用的件 =================
   每一型一个文件，都是主页精细版的低面数版本，都有近远两档（{ lite: 1 }）：亚洲型 owl-cn.js（C-227、C-251）、美洲型 owl-us.js（C-288）、欧洲型 owl-ru.js（C-294）。
   俯视分得开：亚洲型四片桨叶、后掠厚短翼、尾上一个斜放的大涵道环；美洲型五片桨叶、两级座舱的窄机身、尾端一只燕尾；欧洲型上下两层各三片、并排座舱的宽头、一道平尾两头各一片大端板。
   条和编号一律白漆；队伍色只有尾梁一圈细带和尾翼上一线；琥珀只有灯。没有国别字（用户 12-29）。
   部件名和挂点同 owl.js，换模型不用改动画：
     ground 地上的影子和光；body 机身（倾斜）；rotorL 主旋翼（欧洲型：上层）；rotorR 反着转的那一件（亚洲型尾桨的桨毂、美洲型倾斜盘、欧洲型下层旋翼）；
     ductL / ductR 左右尾翼（动画给它们一点俯仰）；gun 机炮；beam 探照灯光柱。at：muzzle（相对 gun）、podL / podR（相对 body，火箭箱口）。 */

/**
 * 一段壳：沿 z 排的截面 [z, [x, y], [x, y]…]，只写右半边、从肚子到背，左边镜像。每条侧棱、顶、底各用一个颜色，所以棱边可以亮、背甲和侧面可以不同色，不多花三角形。
 * cols：[从下到上每条侧面的颜色…, 顶, 底]；外面再套一层数组就是每一段各一组。o.front / o.back 两头封口的颜色（不写不封）。o.x 整个偏到一边（发动机舱、副舱）；o.hide 贴着机身的那一侧不画（1 = 右侧，-1 = 左侧）；o.cls 材质。
 */
export function shell(k, rows, cols, o = {}) {
  const m = rows[0].length - 1, n = m * 2, X = o.x ?? 0, R = rows.map(([z, ...h]) => [...h.map(([x, y]) => V(X + x, y, z)), ...h.slice().reverse().map(([x, y]) => V(X - x, y, z))]), T = [], per = Array.isArray(cols[0]);
  const hid = o.hide ?? 0, side = j => (j < m - 1 ? j : j === m - 1 ? m - 1 : j === n - 1 ? m : n - 2 - j);
  for (let i = 0; i + 1 < R.length; i++) { const c = per ? cols[Math.min(i, cols.length - 1)] : cols; for (let j = 0; j < n; j++) { const q = (j + 1) % n, col = c[side(j)]; if (!col || (hid > 0 ? j < m - 1 : hid < 0 && j >= m && j < n - 1)) continue; T.push([R[i][j], R[i][q], R[i + 1][q], col], [R[i][j], R[i + 1][q], R[i + 1][j], col]); } }
  const fan = (r, col, rev) => { for (let j = 1; j + 1 < n; j++) T.push(rev ? [r[0], r[j + 1], r[j], col] : [r[0], r[j], r[j + 1], col]); }; if (o.front) fan(R[R.length - 1], o.front, false); if (o.back) fan(R[0], o.back, true);
  // rows go from the tail to the nose (z rising): bottom to top on the right side is then outward
  if (rows[0][0] > rows[1][0]) for (const t of T) [t[1], t[2]] = [t[2], t[1]]; return k.emit(o.cls ?? 'paint', T);
}
/** 转起来的桨盘：只画外面一圈（特效层 4：会闪的虚影），里面空着，机身和机号看得清。 */
export function blur(k, a, y, R, r0, n = 12) {
  const c = new THREE.Color(C.rotorBlur).multiplyScalar(a), out = R / Math.cos(PI / n), P = (r, t) => [Math.cos(t) * r, y, Math.sin(t) * r], U = (r, t) => [Math.cos(t) * r, Math.sin(t) * r];
  for (let j = 0; j < n; j++) { const t0 = j / n * 2 * PI, t1 = (j + 1) / n * 2 * PI; k.fxTri([P(r0, t0), P(out, t0), P(out, t1)], [U(.1, t0), U(out / R, t0), U(out / R, t1)], 4, c); k.fxTri([P(r0, t0), P(out, t1), P(r0, t1)], [U(.1, t0), U(out / R, t1), U(.1, t1)], 4, c); } return k;
}
/** 地上的影子：俯视轮廓，一块一块不重叠的暗色（特效层 0，全取中间最实的那一点，所以边是硬的，不是一只圆晕）。rows：机身从尾到头的 [z, 半宽]；quads：翼、尾翼，每块四个角 [x, z]；a：浓淡。 */
export function groundShadow(k, rows, quads, a) {
  const face = P => { for (const t of [[0, 1, 2], [0, 2, 3]]) k.fxTri(t.map(i => [P[i][0], 0.045, P[i][1]]), t.map(() => [0, 0]), 0, [a]); };
  for (let i = 0; i + 1 < rows.length; i++) { const [z, x] = rows[i], [v, u] = rows[i + 1]; face([[-x, z], [-u, v], [u, v], [x, z]]); } quads.forEach(face);
}
/** 机腹的大探照灯（gun、beam 灯壳和光的颜色，shaft、pool 光柱和地上那片光的浓淡；y：灯的高度；远档不画）、光柱（起点动画按它算，三型一样）、地上的影子（shade 去画）和照地的光。 */
export function belly(k, { gun, beam, shaft, pool }, y, lite, shade) {
  if (!lite) k.push(0, y, 1.25, 0, 1.05).lathe('dark', gun, [[0.3, -0.2], [0.36, 0.22]], 6, { flat: true }).lathe('glow', beam, [[0.33, 0.2], [0, 0.22]], 6).pop();
  k.bone('beam', 'root', 0, -0.8, 1.15); k.shaft(beam, shaft, [0, -0.8, 1.15], [0, -1.8, 1.15], 0.14, 1, 8); k.on('ground'); shade(); k.pool(beam, pool, 0, 2.2, 4.4, 4.4); return k.on('body');
}
export const OWL = { cn, us, ru };
