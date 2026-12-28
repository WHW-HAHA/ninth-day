// 东京素材的省面零件：直接往 Builder 里写三角形（只写看得见的面），比 Builder 自带的整只盒子省一半以上。
// 坐标都是「当前 b.push 之后」的本地坐标；颜色是色号或 THREE.Color。面的朝向：从外面看逆时针。
import * as THREE from 'three';

const COLS = new Map(), W = new Float64Array(9);
export const lin = c => { if (typeof c !== 'string') return c; let q = COLS.get(c); if (!q) COLS.set(c, q = new THREE.Color(c)); return q; };
/** 把一个颜色调暗或调亮（发光件的亮度就是颜色的大小）。 */
export const sc = (c, k) => { const key = c + '*' + k; let q = COLS.get(key); if (!q) COLS.set(key, q = new THREE.Color(c).multiplyScalar(k)); return q; };

/** v：本地坐标，九个数一个三角形。 */
export function tris(b, cls, col, v) {
  const part = (b.parts[cls] ??= { p: [], n: [], c: [] }), m = b.top.elements, q = lin(col), { p, n, c } = part;
  for (let i = 0; i < v.length; i += 9) {
    for (let k = 0; k < 9; k += 3) { const x = v[i + k], y = v[i + k + 1], z = v[i + k + 2]; W[k] = m[0] * x + m[4] * y + m[8] * z + m[12]; W[k + 1] = m[1] * x + m[5] * y + m[9] * z + m[13]; W[k + 2] = m[2] * x + m[6] * y + m[10] * z + m[14]; }
    const ux = W[3] - W[0], uy = W[4] - W[1], uz = W[5] - W[2], vx = W[6] - W[0], vy = W[7] - W[1], vz = W[8] - W[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    for (let k = 0; k < 9; k += 3) { p.push(W[k], W[k + 1], W[k + 2]); n.push(nx, ny, nz); c.push(q.r, q.g, q.b); }
  }
}
/** 四个角，从外面看逆时针。 */
export const quad = (b, cls, col, a, e, f, g) => tris(b, cls, col, [a[0], a[1], a[2], e[0], e[1], e[2], f[0], f[1], f[2], a[0], a[1], a[2], f[0], f[1], f[2], g[0], g[1], g[2]]);
/** 盒子：x、z 是中心，y 是底。f 里写要哪几个面：t 顶 b 底 s 南(+z) n 北(-z) e 东(+x) w 西(-x)。默认不要底。 */
export function box(b, cls, col, x, y, z, w, h, d, f = 'tsnew') {
  const x0 = x - w / 2, x1 = x + w / 2, y1 = y + h, z0 = z - d / 2, z1 = z + d / 2;
  for (const s of f) quad(b, cls, col, ...(s === 't' ? [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]] : s === 's' ? [[x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1]] : s === 'n' ? [[x1, y, z0], [x0, y, z0], [x0, y1, z0], [x1, y1, z0]]
    : s === 'e' ? [[x1, y, z1], [x1, y, z0], [x1, y1, z0], [x1, y1, z1]] : s === 'w' ? [[x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0]] : [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]]));
}
/** 朝上的平面（地面画线、屋面）。 */
export const flat = (b, cls, col, x, y, z, w, d) => quad(b, cls, col, [x - w / 2, y, z + d / 2], [x + w / 2, y, z + d / 2], [x + w / 2, y, z - d / 2], [x - w / 2, y, z - d / 2]);
/** 两点之间的细杆：n 边形截面，没有端面。r2：另一头的粗细。 */
export function beam(b, cls, col, a, c, r, n = 3, r2 = r) {
  let dx = c[0] - a[0], dy = c[1] - a[1], dz = c[2] - a[2]; const l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l;
  let ax = 0, ay = 1, az = 0; if (Math.abs(dy) > 0.9) { ax = 1; ay = 0; }
  let ux = dy * az - dz * ay, uy = dz * ax - dx * az, uz = dx * ay - dy * ax; const ul = Math.hypot(ux, uy, uz); ux /= ul; uy /= ul; uz /= ul; const vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux, v = [];
  for (let i = 0; i < n; i++) { const t0 = (i + 0.5) / n * 6.2832, t1 = (i + 1.5) / n * 6.2832, c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const p = (o, k, cs, sn) => [o[0] + (ux * cs + vx * sn) * k, o[1] + (uy * cs + vy * sn) * k, o[2] + (uz * cs + vz * sn) * k], a0 = p(a, r, c0, s0), a1 = p(a, r, c1, s1), e0 = p(c, r2, c0, s0), e1 = p(c, r2, c1, s1); v.push(...a0, ...a1, ...e1, ...a0, ...e1, ...e0); }
  tris(b, cls, col, v);
}
/** 竖着的 n 边柱：r 底下半径，r2 顶上半径；cap 要不要顶面。 */
export function prism(b, cls, col, x, y, z, r, h, n = 6, r2 = r, cap = true, turn = 0) {
  const v = [];
  for (let i = 0; i < n; i++) { const t0 = turn + i / n * 6.2832, t1 = turn + (i + 1) / n * 6.2832, c0 = Math.cos(t0), s0 = -Math.sin(t0), c1 = Math.cos(t1), s1 = -Math.sin(t1);
    v.push(x + c0 * r, y, z + s0 * r, x + c1 * r, y, z + s1 * r, x + c1 * r2, y + h, z + s1 * r2); if (r2 > 0.001) v.push(x + c0 * r, y, z + s0 * r, x + c1 * r2, y + h, z + s1 * r2, x + c0 * r2, y + h, z + s0 * r2);
    if (cap && r2 > 0.001) v.push(x, y + h, z, x + c0 * r2, y + h, z + s0 * r2, x + c1 * r2, y + h, z + s1 * r2); }
  tris(b, cls, col, v);
}
/** 朝上的窄带（电线、铁轨），两头可以不一样高。 */
export function ribbon(b, cls, col, a, c, w) {
  const dx = c[0] - a[0], dz = c[2] - a[2], l = Math.hypot(dx, dz) || 1, sx = -dz / l * w / 2, sz = dx / l * w / 2;
  quad(b, cls, col, [a[0] + sx, a[1], a[2] + sz], [c[0] + sx, c[1], c[2] + sz], [c[0] - sx, c[1], c[2] - sz], [a[0] - sx, a[1], a[2] - sz]);
}
/** 本地一点在世界里的位置（给灯光、招牌用）。 */
export function at(b, x, y, z) { const m = b.top.elements; return [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]]; }
/** 一共多少三角形。 */
export const count = b => Object.values(b.parts).reduce((n, q) => n + q.p.length / 9, 0);
