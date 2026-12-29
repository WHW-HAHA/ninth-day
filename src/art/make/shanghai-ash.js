// 上海的「灰烬」这一层（C-079 v7；STYLE 0.5：开局是 EVA，打到后面是灰烬）。只画墙外、关口前和失守的那一段，不碰没打到的街。
// 三个材质类，各一次绘制，全是合批的面片，没有后处理、没有粒子：
//   smoke —— 正片叠底（顶点色是乘数，白 = 不变）：地上的焦痕、弹坑、墙面的烟熏、烟柱。昼夜、任何底色上边缘都是软的。
//   fire  —— 加色：火（两片交叉的三角面片）、余烬红点、火脚下的地面红光、对岸脚下的火光带。
//   ground / wall —— 弹坑的灰圈、残骸的大形（照常受光）。
// 接入：灰是「画上去的」——焦痕和烟熏以后可以烘进地面光照图；火和烟柱的数量在 out.count 里（平板档上限：火 40、烟柱 24）。
import { Color } from 'three';
import { beam } from './shanghai.js';
import { WEST, SOUTH } from './shanghai-fort.js';
const g = v => new Color(v, v, v), K = new Color(0, 0, 0);

/** 外墙上的闸口：{ x, z, nx, nz（朝外）, half }。和 fortress() 里开闸的判断同一条（路穿过墙线的地方）。 */
export function ashGates(plan, F) {
  const res = [], T = plan.T;
  for (const q of F.walls) { if ((q.names?.[0] ?? '').startsWith('北')) continue; for (let i = 0; i + 1 < q.pts.length; i++) { const [ax, az] = q.pts[i], [cx, cz] = q.pts[i + 1], L = Math.hypot(cx - ax, cz - az), n = Math.max(1, Math.round(L / 5)); let run = null;
    for (let k = 0; k <= n; k++) { const t = (k + 0.5) / n, x = ax + (cx - ax) * t, z = az + (cz - az) * t, gate = k < n && plan.onRoad(x, z, 2); if (gate) run ??= k; else if (run !== null) { const m = (run + k) / 2 / n, gx = ax + (cx - ax) * m, gz = az + (cz - az) * m; let nx = (cz - az) / L, nz = -(cx - ax) / L; if (nx * (gx - T.x) + nz * (gz - T.z) < 0) nx = -nx, nz = -nz; res.push({ x: gx, z: gz, nx, nz, half: (k - run) * L / n / 2 }); run = null; } } } }
  return res;
}

/** o：{ sky（对岸：{ x, z, r, farR }）, late（打到后面：{ fires: [[x,z,w]], smokes: [[x,z]], scorch: [[x,z,r]] }）}。返回 { fires, columns, embers } 的数量。 */
export function ash(b, P, plan, F, o = {}) {
  const part = c => (b.parts[c] ??= { p: [], n: [], c: [] }), S = part('smoke'), FI = part('fire'), GR = part('ground');
  const put = (q, pts, cs) => { for (let i = 0; i < 3; i++) { q.p.push(pts[i][0], pts[i][1], pts[i][2]); q.n.push(0, 1, 0); q.c.push(cs[i].r, cs[i].g, cs[i].b); } };
  const quad = (q, a, c, d, e, ca, cc, cd, ce) => { put(q, [a, c, d], [ca, cc, cd]); put(q, [a, d, e], [ca, cd, ce]); };
  const fire = new Color(P.fire), deep = new Color(P.fireDeep), ember = new Color(P.ember), ashC = new Color(P.ash), count = { fires: 0, columns: 0, embers: 0 };
  // 一片有形状的色块：中心一种颜色、边上一种颜色；rx、rz 是两个半径，rot 是长轴方向，wob 是边的起伏
  const blob = (q, x, z, rx, rz, rot, cIn, cOut, y = 0.3, wob = 0.26, seed = 0, n = 12) => { const c = Math.cos(rot), s = Math.sin(rot), pt = i => { const a = i / n * 6.2832, r = 1 + wob * Math.sin(i * 2.4 + seed) * Math.cos(i * 1.3 + seed * 2), u = Math.cos(a) * rx * r, v = Math.sin(a) * rz * r; return [x + u * c - v * s, y, z + u * s + v * c]; }; for (let i = 0; i < n; i++) put(q, [[x, y, z], pt(i + 1), pt(i)], [cIn, cOut, cOut]); };
  const ring = (q, x, z, r0, r1, col, y) => { const n = 8; for (let i = 0; i < n; i++) { const a0 = i / n * 6.2832, a1 = (i + 1) / n * 6.2832, p = (r, a) => [x + Math.cos(a) * r, y, z + Math.sin(a) * r]; quad(q, p(r0, a0), p(r0, a1), p(r1, a1), p(r1, a0), col, col, col, col); } };
  // 火：两片交叉的三角面片（底亮、尖上是黑），脚下一圈地面红光
  const flame = (x, z, w, h, y = 0) => { for (const [dx, dz] of [[1, 0], [0, 1]]) put(FI, [[x - dx * w / 2, y, z - dz * w / 2], [x + dx * w / 2, y, z + dz * w / 2], [x + dx * w * 0.12, y + h, z + dz * w * 0.12]], [fire, fire, K]); blob(FI, x, z, w * 2.6, w * 2.6, 0, deep.clone().multiplyScalar(0.55), K, y + 0.45, 0.1, x, 8); count.fires++; };
  const emberAt = (x, z) => { const y = 0.5, r = 0.55; quad(FI, [x - r, y, z - r], [x - r, y, z + r], [x + r, y, z + r], [x + r, y, z - r], ember, ember, ember, ember); blob(FI, x, z, 3, 3, 0, deep.clone().multiplyScalar(0.4), K, 0.45, 0, 0, 6); count.embers++; };
  // 烟柱：朝塔的一条逐段变宽、顺同一个风向歪的带子，底下深、往上散掉
  const column = (x, z, h, w0, lean, base = 0.3, lit = 0) => { const T = plan.T, d = Math.hypot(T.x - x, T.z - z) || 1, rx = -(T.z - z) / d, rz = (T.x - x) / d, st = [[0, 0, 1, base], [0.16, 0.33, 1.4, base + 0.16], [0.5, 0.66, 1.9, base + 0.4], [1, 1, 2.5, 1]]; for (let i = 0; i < 3; i++) { const [l0, t0, k0, m0] = st[i], [l1, t1, k1, m1] = st[i + 1], p = (l, t, k, sgn) => [x + lean * l + rx * sgn * w0 * k / 2, t * h, z + rz * sgn * w0 * k / 2]; quad(S, p(l0, t0, k0, -1), p(l0, t0, k0, 1), p(l1, t1, k1, 1), p(l1, t1, k1, -1), g(m0), g(m0), g(m1), g(m1)); } if (lit) { const c0 = new Color(0.16, 0.05, 0.025), c1 = new Color(0.03, 0.03, 0.034); for (let i = 0; i < 3; i++) { const [l0, t0, k0] = st[i], [l1, t1, k1] = st[i + 1], p = (l, t, k, sgn) => [x + lean * l + rx * sgn * w0 * k / 2, t * h, z + rz * sgn * w0 * k / 2], a = [c0, c1, c1.clone().multiplyScalar(0.5), K]; quad(FI, p(l0, t0, k0, -1), p(l0, t0, k0, 1), p(l1, t1, k1, 1), p(l1, t1, k1, -1), a[i], a[i], a[i + 1], a[i + 1]); } } count.columns++; };
  // 龟裂：一条折线，几段细长的深色面片
  const crack = (x, z, dir, len, w, seed) => { let px = x, pz = z, a = dir; for (let i = 0; i < 5; i++) { a = dir + Math.sin(seed + i * 2.1) * 0.7; const qx = px + Math.cos(a) * len / 5, qz = pz + Math.sin(a) * len / 5, ox = -Math.sin(a) * w / 2, oz = Math.cos(a) * w / 2, m = g(0.42); quad(S, [px - ox, 0.33, pz - oz], [px + ox, 0.33, pz + oz], [qx + ox, 0.33, qz + oz], [qx - ox, 0.33, qz - oz], m, m, m, m); px = qx; pz = qz; } };

  // 1 失守区：成片的焦痕（墙西、墙南），烧过的残骸大形排成一行，三处成排的火，远处四根不动的烟柱
  for (let i = 0; i < 16; i++) { const west = i % 2 === 0, x = west ? WEST - 44 - (i * 67) % 230 : -290 + (i * 97) % 330, z = west ? -280 + (i * 131) % 560 : SOUTH + 44 + (i * 53) % 120; blob(S, x, z, 24 + (i * 7) % 26, 16 + (i * 5) % 18, i * 0.9, g(0.3), g(1), 0.3, 0.3, i); crack(x - 30, z + 10, i * 1.3, 90, 0.9, i); crack(x + 20, z - 30, i * 0.7 + 2, 70, 0.7, i + 5); }
  for (let i = 0; i < 4; i++) { b.push(WEST - 150, 0, -120 + i * 62, 0.5); beam(b, 'wall', P.wreck, [-24, 2.5, 0], [24, 9.5, 0], 8, 6); beam(b, 'wall', P.wreck, [-6, 0, 7], [-6, 13, 4], 3, 3); b.pop(); blob(S, WEST - 150, -120 + i * 62, 34, 15, 0.5, g(0.3), g(1), 0.3, 0.2, i + 3); }
  for (const [x, z, dx, dz] of [[WEST - 118, -64, 0, 9], [WEST - 72, 138, 0, 9], [-64, SOUTH + 88, 9, 0]]) { for (let k = 0; k < 4; k++) flame(x + dx * k, z + dz * k, 3.4, 6.5); blob(S, x + dx * 1.5, z + dz * 1.5, 30, 22, dx ? 0 : 1.57, g(0.26), g(1), 0.3, 0.25, x); }
  for (const [x, z] of [[-640, -260], [-820, 130], [-560, 520], [-190, 760]]) { column(x, z, 520, 26, 150, 0.3, 1); flame(x, z, 16, 28); }

  // 2 关口前的杀伤区：闸口向外 70 米，焦痕最重，两排弹坑，几处余烬；外墙朝外那一面，自闸口向上一片成块的烟熏
  for (const q of ashGates(plan, F)) { const { x, z, nx, nz, half } = q, tx = -nz, tz = nx, at = (u, v, y = 0) => [x + nx * u + tx * v, y, z + nz * u + tz * v], rot = Math.atan2(nz, nx);
    blob(S, ...[at(48, 0)[0], at(48, 0)[2]], 42, half + 20, rot, g(0.3), g(1), 0.3, 0.16, x); blob(S, ...[at(30, 0)[0], at(30, 0)[2]], 24, half + 7, rot, g(0.5), g(1), 0.34, 0.2, z);
    for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const [cx, , cz] = at(22 + k * 11, s * (half * 0.5 + 5)), r = 3 + ((k * 3 + (s > 0 ? 1 : 0)) % 4) * 0.8; blob(GR, cx, cz, r + 1.1, r + 1.1, 0, ashC, ashC, 0.34, 0.14, k + s, 9); blob(S, cx, cz, r, r, 0, g(0.16), g(0.5), 0.4, 0.14, k + s, 9); }
    for (let k = 0; k < 4; k++) crack(...[at(14 + k * 16, (k % 2 ? 1 : -1) * (half + 8))[0], at(14 + k * 16, (k % 2 ? 1 : -1) * (half + 8))[2]], rot + (k % 2 ? 0.9 : -0.9), 34, 0.6, k + x);
    for (let k = 0; k < 5; k++) { const [ex, , ez] = at(26 + (k * 37) % 44, ((k * 53) % 17 - 8) * (half + 10) / 9); emberAt(ex, ez); }
    for (const s of [-1, 1]) { const SO = 15.1, a = half + 1.6, c = half + 34; const m = a + 13; quad(S, at(SO, s * a, 0), at(SO, s * m, 0), at(SO, s * m, 14), at(SO, s * a, 14), g(0.18), g(0.5), g(0.72), g(0.4)); quad(S, at(SO, s * m, 0), at(SO, s * c, 0), at(SO, s * c, 14), at(SO, s * m, 14), g(0.5), g(1), g(1), g(0.72)); const p1 = half + 11.4; quad(S, at(6.8, s * a, 14), at(6.8, s * p1, 14), at(6.8, s * p1, 27), at(6.8, s * a, 27), g(0.42), g(0.6), g(1), g(0.8)); }
    quad(S, at(5.8, -half - 1.5, 15), at(5.8, half + 1.5, 15), at(5.8, half + 1.5, 22), at(5.8, -half - 1.5, 22), g(0.36), g(0.36), g(0.62), g(0.62)); }

  // 3 对岸脚下的一条暗红火光带（很远、很淡）
  if (o.sky) { const { x, z, farR: R } = o.sky, lo = deep.clone().multiplyScalar(0.2); for (let a = -62; a < 62; a += 8) { const p = (d, y) => [x + Math.cos(d * Math.PI / 180) * (R - 70), y, z + Math.sin(d * Math.PI / 180) * (R - 70)]; quad(FI, p(a, -10), p(a + 8, -10), p(a + 8, 95), p(a, 95), lo, lo, K, K); } }

  // 4 打到后面：失守的那一段——街面的焦痕、几处大火、两根近处的烟柱（塌楼的灰堆在 fortress() 里，楼标了 fallen 就画成灰堆）
  if (o.late) { for (const [x, z, r] of o.late.scorch ?? []) { blob(S, x, z, r, r * 0.7, x * 0.3, g(0.24), g(1), 0.3, 0.3, x); blob(S, x + r * 0.2, z, r * 0.4, r * 0.3, z, g(0.45), g(1), 0.34, 0.3, z); }
    for (const [x, z, w = 6] of o.late.fires ?? []) { flame(x, z, w, w * 1.8, 1.5); emberAt(x + w, z + 2); emberAt(x - w * 0.8, z - 3); }
    for (const [x, z] of o.late.smokes ?? []) { column(x, z, 150, 9, 46, 0.22, 1); } }
  return count;
}
