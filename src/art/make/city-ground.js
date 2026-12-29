// 城市的地面（两座城共用，C-080 返工）：从「路 = 中心线 + 宽」生成沥青路面、人行道、路口、旧车道线、广场和院子。
// 做法是一层压一层，不做多边形裁剪：最底下一整张街坊地面 → 人行道色的宽条带 → 沥青的窄条带 → 画线。每层抬 4 厘米。
// 路口不用单独算：所有沥青都在所有人行道上面，路和路相交的地方自然是一整片沥青；路的两头加半圆把接缝补上。
// 全部写进 Builder 的 'ground' 类：整城地面 1 次绘制（不分块时）。颜色由调用的人给，换一座城只换 col。
import { tris } from './tokyo-kit.js';

const hash = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
/** 一条沿折线的带子（拐弯处斜接，不留缺口），两头可加半圆。pts [[x, z]…]，hw 半宽。返回三角形数。 */
export function strip(b, col, pts, hw, y, caps = true, cls = 'ground') {
  const n = pts.length, v = [], L = [], Rt = []; if (n < 2 || hw <= 0) return 0;
  for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(n - 1, i + 1)], m = pts[i], d0 = [m[0] - a[0], m[1] - a[1]], d1 = [c[0] - m[0], c[1] - m[1]], l0 = Math.hypot(...d0) || 1, l1 = Math.hypot(...d1) || 1;
    const t0 = i === 0 ? [d1[0] / l1, d1[1] / l1] : [d0[0] / l0, d0[1] / l0], t1 = i === n - 1 ? t0 : [d1[0] / l1, d1[1] / l1]; let tx = t0[0] + t1[0], tz = t0[1] + t1[1]; const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
    const k = hw / Math.max(0.5, tx * t0[0] + tz * t0[1]), lx = tz * k, lz = -tx * k; L.push([m[0] + lx, m[1] + lz]); Rt.push([m[0] - lx, m[1] - lz]); }
  for (let i = 0; i < n - 1; i++) v.push(L[i][0], y, L[i][1], Rt[i][0], y, Rt[i][1], Rt[i + 1][0], y, Rt[i + 1][1], L[i][0], y, L[i][1], Rt[i + 1][0], y, Rt[i + 1][1], L[i + 1][0], y, L[i + 1][1]);
  if (caps) for (const [m, q] of [[pts[0], pts[1]], [pts[n - 1], pts[n - 2]]]) { const a0 = Math.atan2(m[1] - q[1], m[0] - q[0]); for (let k = 0; k < 4; k++) { const a = a0 - Math.PI / 2 + k * Math.PI / 4, c = a + Math.PI / 4; v.push(m[0], y, m[1], m[0] + Math.cos(c) * hw, y, m[1] + Math.sin(c) * hw, m[0] + Math.cos(a) * hw, y, m[1] + Math.sin(a) * hw); } }
  tris(b, cls, col, v); return v.length / 9;
}
/** 一个圆面（路口、广场、院子）。 */
export function disc(b, col, x, z, r, y, n = 20, cls = 'ground') { const v = []; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, c = (k + 1) / n * Math.PI * 2; v.push(x, y, z, x + Math.cos(c) * r, y, z + Math.sin(c) * r, x + Math.cos(a) * r, y, z + Math.sin(a) * r); } tris(b, cls, col, v); return n; }

/**
 * 整城的地面。
 * col: { lot 街坊里的地面, walk 人行道和路缘, road 沥青, paint 旧标线, court 院子（砂石）}
 * plan: { roads: [{ pts: [[x, z]…], half, kind }], bounds: { x0, x1, z0, z1 }, discs: [{ x, z, r, of: 'road' | 'walk' | 'court' }]（路口、广场、院子，可不给）}
 * o: { y 地面高度（默认 0）, margin 场地外再铺多远（默认 160）,
 *      walk(road) 这条路每侧人行道多宽（默认：half ≥ 5 的 1.8 米，更窄的巷子 0 = 整条都是沥青，只在两边留一道 0.35 米的浅边）,
 *      holes [{ x0, x1, z0, z1 }] 底板上留的洞（轴对齐的矩形；洞要在街坊里，不能压到路和人行道）,
 *      cls 写进 Builder 的哪个材质类（默认 'ground'）,
 *      dashed(road) 这条路画不画中线（默认 kind === 'avenue' 或 half ≥ 8）, wear 标线磨掉的比例（默认 0.45） }
 * → { tris, y: { walk, road, paint } }（paint 这个高度给斑马线、路面大字用）
 */
export function cityGround(b, col, plan, o = {}) {
  const y0 = o.y ?? 0, m = o.margin ?? 160, B = plan.bounds, walk = o.walk ?? (r => (r.half >= 5 ? 1.8 : 0)), dashed = o.dashed ?? (r => r.kind === 'avenue' || r.half >= 8), wear = o.wear ?? 0.45, yw = y0 + 0.04, yr = y0 + 0.08, yp = y0 + 0.12, cls = o.cls ?? 'ground'; let n = 2;
  { const H = o.holes ?? [], xs = [...new Set([B.x0 - m, B.x1 + m, ...H.flatMap(h => [h.x0, h.x1])])].sort((p, q) => p - q), zs = [...new Set([B.z0 - m, B.z1 + m, ...H.flatMap(h => [h.z0, h.z1])])].sort((p, q) => p - q), v = [];   // 底板；有洞（下沉的坑、站口）就按洞的边切成格子，洞里的格子不铺
    for (let i = 0; i + 1 < xs.length; i++) for (let j = 0; j + 1 < zs.length; j++) { const cx = (xs[i] + xs[i + 1]) / 2, cz = (zs[j] + zs[j + 1]) / 2; if (H.some(h => cx > h.x0 && cx < h.x1 && cz > h.z0 && cz < h.z1)) continue; v.push(xs[i], y0, zs[j + 1], xs[i + 1], y0, zs[j + 1], xs[i + 1], y0, zs[j], xs[i], y0, zs[j + 1], xs[i + 1], y0, zs[j], xs[i], y0, zs[j]); }
    tris(b, cls, col.lot, v); n += v.length / 9 - 2; }
  for (const r of plan.roads) n += strip(b, col.walk, r.pts, r.half + 0.35, yw, true, cls);
  for (const d of plan.discs ?? []) if (d.of !== 'road') n += disc(b, d.of === 'court' ? col.court : col.walk, d.x, d.z, d.r, yw + 0.01, 20, cls);
  for (const r of plan.roads) n += strip(b, col.road, r.pts, r.half - walk(r), yr, true, cls);
  for (const d of plan.discs ?? []) if (d.of === 'road') n += disc(b, col.road, d.x, d.z, d.r, yr, 20, cls);
  plan.roads.forEach((r, ri) => { if (!dashed(r)) return; let s = 0, k = 0; for (let i = 0; i < r.pts.length - 1; i++) { const a = r.pts[i], c = r.pts[i + 1], l = Math.hypot(c[0] - a[0], c[1] - a[1]), tx = (c[0] - a[0]) / l, tz = (c[1] - a[1]) / l; let t = (9 - s % 9) % 9;
      for (; t + 3.2 < l; t += 9, k++) if (hash(ri, k) > wear) n += strip(b, col.paint, [[a[0] + tx * t, a[1] + tz * t], [a[0] + tx * (t + 3.2), a[1] + tz * (t + 3.2)]], 0.1, yp, false, cls); s += l; } });
  return { tris: n, y: { walk: yw, road: yr, paint: yp } };
}
