// 街坊 → 地块（两座城共用，C-080 返工）。输入一个街坊多边形，输出沿街连成一道墙的一排地块，再把街坊里面填上矮房的地块。
// 纯数据：不依赖 three.js、不碰 DOM，同一个 seed 结果一字不差，规则那边（楼塌按栋算）可以直接拿 pts 当底面。
//
// 一个地块 lot：
//   { x, z      中心（世界坐标，米）
//     ry        朝向角：正面（临街那面）朝 (sin ry, cos ry)，直接给 b.push(x, 0, z, ry)
//     w, d      面宽、进深
//     pts       底面多边形（世界坐标，逆时针或顺时针不保证，凸的）：普通地块四个点，转角地块三到四个点
//     corner    是不是转角（转角地块按 pts 用多边形楼去盖，不要按 w/d 盖方盒子）
//     inner     是不是街坊里面的（不临街）
//     edge      临街坊多边形的第几条边；road 临哪条路（传了 roads 才有，没有是 null）
//     n         向外的法线 [nx, nz]（= 正面朝向） }
//
// 用法：
//   const front = perimeterLots(block, { depth: 12, minW: 6, maxW: 11, seed: 7, roads, free: lot => !hitsLandmark(lot) });
//   const back  = innerLots(block, front, { size: 7.5, seed: 7 });
//   footprints([...front, ...back])  →  [[ [x, z], … ], …]

const TAU = Math.PI * 2;
/** 确定性的随机数：rnd(seed)() → [0, 1)。 */
export const rnd = seed => { let a = (seed * 2654435761) >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const area2 = p => p.reduce((s, a, i) => { const c = p[(i + 1) % p.length]; return s + a[0] * c[1] - c[0] * a[1]; }, 0);
/** 点在不在多边形里（任意简单多边形）。 */
export const inside = (x, z, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], q = p[j]; if ((a[1] > z) !== (q[1] > z) && x < (q[0] - a[0]) * (z - a[1]) / (q[1] - a[1]) + a[0]) c = !c; } return c; };
/** 点到多边形边界的距离，和最近的是第几条边。 */
export const edgeDist = (x, z, p) => { let best = 1e9, at = 0; for (let i = 0; i < p.length; i++) { const a = p[i], c = p[(i + 1) % p.length], dx = c[0] - a[0], dz = c[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); if (d < best) { best = d; at = i; } } return [best, at]; };
const roadOf = (x, z, roads) => { if (!roads) return null; let best = 1e9, id = null; for (const r of roads) { const [d] = edgeDist(x, z, r.pts.length > 2 ? [...r.pts, ...[...r.pts].reverse()] : [r.pts[0], r.pts[1], r.pts[0]]); if (d - (r.half ?? 0) < best) { best = d - (r.half ?? 0); id = r.id ?? null; } } return best < 6 ? id : null; };
const sat = (A, B) => { for (const P of [A, B]) for (let i = 0; i < P.length; i++) { const a = P[i], c = P[(i + 1) % P.length], nx = c[1] - a[1], nz = a[0] - c[0]; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const q of A) { const t = q[0] * nx + q[1] * nz; a0 = Math.min(a0, t); a1 = Math.max(a1, t); } for (const q of B) { const t = q[0] * nx + q[1] * nz; b0 = Math.min(b0, t); b1 = Math.max(b1, t); } if (a1 <= b0 + 0.05 || b1 <= a0 + 0.05) return false; } return true; };
/** 两个凸多边形有没有压在一起（贴边不算）。 */
export const overlaps = sat;

/**
 * 沿街坊的边切出一排临街地块：楼贴着边线、朝向跟着所在那一段的切线、相邻地块之间只留 gap（默认 0.15 米，等于共墙）。
 * poly: [[x, z], …] 街坊多边形（顺逆时针都行；弯的边就是折线，拐角小于 turn 的顶点当成弯，不当转角）。
 * o: { depth 进深（默认 12；街坊太窄会自动减到 minDepth，再不够就不放）, minDepth（默认 6）
 *      minW, maxW 面宽范围（默认 6–11；一段边按这个范围切，再整体缩放到正好排满，不留缺口）
 *      setback 从边线退进去多少（默认 0.3）, gap 相邻地块的缝（默认 0.15）
 *      corner 'wedge' 转角给一块多边形地块（默认） | 'none' 转角空着
 *      turn 拐过多少弧度算转角（默认 0.6，约 35°）
 *      seed, roads [{ id, pts, half }]（给了就标出每块地临哪条路）
 *      free(lot) 返回 false 的地块不要（地标、补给点、高架占的地方由调用的人在这里挡掉） }
 * → lot[]（顺着多边形的边排好序）
 */
export function perimeterLots(poly, o = {}) {
  const { depth = 12, minDepth = 6, minW = 6, maxW = 11, setback = 0.3, gap = 0.15, corner = 'wedge', turn = 0.6, seed = 1, roads = null, free = null } = o;
  const P = area2(poly) < 0 ? [...poly].reverse() : [...poly], n = P.length, R = rnd(seed), out = [];     // 统一成 area2 > 0：边的左手边是里面
  const E = P.map((a, i) => { const c = P[(i + 1) % n], dx = c[0] - a[0], dz = c[1] - a[1], len = Math.hypot(dx, dz) || 1e-6; return { a, c, len, t: [dx / len, dz / len], n: [dz / len, -dx / len] }; });   // n 朝外
  const ang = i => { const p = E[(i + n - 1) % n].t, q = E[i].t; return Math.atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1]); };       // 顶点 i 处的转角：正 = 凸角
  const fits = (pts, d) => pts.every(q => inside(q[0], q[1], P) || edgeDist(q[0], q[1], P)[0] < 0.25) && !(free && !free(d));
  const clash = pts => out.some(l => sat(pts, l.pts));
  const lotAt = (a0, c, e, dWant) => {     // 在 a→c 这一截边线上放一块地；和已经放下的压在一起（弯道内侧、街坊太窄）就先减进深，再从挨着上一块的那头收窄
   for (const trim of [0, 0.18, 0.36, 0.54]) { const a = [a0[0] + (c[0] - a0[0]) * trim, a0[1] + (c[1] - a0[1]) * trim];
    const dx = c[0] - a[0], dz = c[1] - a[1], w = Math.hypot(dx, dz) - gap; if (w < 2.5) return null; const tx = dx / (w + gap), tz = dz / (w + gap), nx = tz, nz = -tx, mx = (a[0] + c[0]) / 2, mz = (a[1] + c[1]) / 2;
    for (let d = dWant; d >= minDepth - 0.01; d -= 1.5) { const f = setback, r = setback + d, h = w / 2, pts = [[mx - tx * h - nx * f, mz - tz * h - nz * f], [mx + tx * h - nx * f, mz + tz * h - nz * f], [mx + tx * h - nx * r, mz + tz * h - nz * r], [mx - tx * h - nx * r, mz - tz * h - nz * r]];
      const lot = { x: mx - nx * (f + d / 2), z: mz - nz * (f + d / 2), ry: Math.atan2(nx, nz), w, d, pts, corner: false, inner: false, edge: e, road: null, n: [nx, nz] };
      if (!clash(pts) && fits([pts[2], pts[3], [lot.x, lot.z]], lot)) { lot.road = roadOf(mx + nx, mz + nz, roads); return lot; } } }
    return null; };
  // 找转角，转角之间是一段一段的「街面」
  const corners = []; for (let i = 0; i < n; i++) if (Math.abs(ang(i)) > turn) corners.push(i); if (!corners.length) corners.push(0);
  const cut = new Array(n).fill(0);          // 每个转角顶点两侧各让出多长给转角地块
  for (const i of corners) { const a = ang(i), ep = E[(i + n - 1) % n], en = E[i]; if (a <= turn) { cut[i] = a < 0 ? depth + setback : 0; continue; }
    const th = Math.PI - a, k = Math.tan(th / 2), D = Math.min(depth, k * Math.min(ep.len, en.len) * 0.45), run = D / k; cut[i] = run + gap;      // th：内角
    if (corner !== 'wedge' || D < 3.5) continue; const V = P[i], p1 = [V[0] - ep.t[0] * run, V[1] - ep.t[1] * run], p2 = [V[0] + en.t[0] * run, V[1] + en.t[1] * run], bx = -(ep.n[0] + en.n[0]), bz = -(ep.n[1] + en.n[1]), bl = Math.hypot(bx, bz) || 1, q = [V[0] + bx / bl * D / Math.sin(th / 2), V[1] + bz / bl * D / Math.sin(th / 2)];
    const s = setback, sh = ([x, z]) => [x + bx / bl * s, z + bz / bl * s], pts = [p1, V, p2, q].map(sh), cx = pts.reduce((m, v) => m + v[0], 0) / 4, cz = pts.reduce((m, v) => m + v[1], 0) / 4;
    const lot = { x: cx, z: cz, ry: Math.atan2(-bx / bl, -bz / bl), w: Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), d: D, pts, corner: true, inner: false, edge: i, road: null, n: [-bx / bl, -bz / bl] };
    if (!clash(pts) && fits([pts[3], [cx, cz]], lot)) { lot.road = roadOf(V[0] - bx / bl, V[1] - bz / bl, roads); out.push(lot); } }
  // 每段街面：从一个转角走到下一个转角，按面宽切开
  for (let ci = 0; ci < corners.length; ci++) { const i0 = corners[ci], i1 = corners[(ci + 1) % corners.length], line = []; let i = i0; do { line.push(E[i]); i = (i + 1) % n; } while (i !== i1);
    const total = line.reduce((s, e) => s + e.len, 0), s0 = cut[i0], s1 = total - (corners.length > 1 || cut[i1] ? cut[i1] : 0), L = s1 - s0; if (L < minW * 0.7) continue;
    const ws = []; let sum = 0; while (sum < L) { const w = minW + (maxW - minW) * R() * R(); ws.push(w); sum += w; } if (ws.length > 1 && sum - L > ws[ws.length - 1] * 0.5) sum -= ws.pop(); const k = L / sum;
    const at = s => { let e = 0; while (e < line.length - 1 && s > line[e].len) { s -= line[e].len; e++; } const q = line[e]; return [[q.a[0] + q.t[0] * s, q.a[1] + q.t[1] * s], (i0 + e) % n]; };
    let s = s0; for (const w of ws) { const [a, e] = at(s + 0.001), [c] = at(s + w * k - 0.001), lot = lotAt(a, c, e, depth); if (lot) out.push(lot); s += w * k; } }
  return out;
}

/**
 * 街坊里面的矮房：临街那一排后面剩下的地方，按一张顺着街坊最长边的网格填满，留出天井大小的缝。
 * poly 街坊多边形；taken 已经占掉的地块（perimeterLots 的结果，加上地标的底面也行，只看 pts）。
 * o: { size 一块地的边长（默认 7.5，实际在 ±15% 里变）, gap 地块之间（默认 0.8）, margin 离街坊边线至少多远（默认 2：不许挤到街面上）,
 *      skip 留空的比例（默认 0.12：小院、天井）, seed, free(lot) }
 * → lot[]（inner: true；朝向取最近那条街的方向，edge 是最近的边）
 */
export function innerLots(poly, taken = [], o = {}) {
  const { size = 7.5, gap = 0.8, margin = 2, skip = 0.12, seed = 1, free = null } = o, P = area2(poly) < 0 ? [...poly].reverse() : [...poly], n = P.length, R = rnd(seed + 977), out = [];
  let li = 0, ll = 0; for (let i = 0; i < n; i++) { const c = P[(i + 1) % n], l = Math.hypot(c[0] - P[i][0], c[1] - P[i][1]); if (l > ll) { ll = l; li = i; } }
  const a0 = P[li], c0 = P[(li + 1) % n], ux = (c0[0] - a0[0]) / ll, uz = (c0[1] - a0[1]) / ll, vx = -uz, vz = ux, step = size + gap; let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
  for (const q of P) { const u = q[0] * ux + q[1] * uz, v = q[0] * vx + q[1] * vz; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const boxes = taken.map(t => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const q of t.pts) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); } return [x0, x1, z0, z1, t.pts]; });
  for (let u = u0 + step / 2; u < u1; u += step) for (let v = v0 + step / 2; v < v1; v += step) {
    const r1 = R(), r2 = R(), r3 = R(); if (r3 < skip) continue; const w = size * (0.85 + 0.3 * r1), d = size * (0.85 + 0.3 * r2), x = ux * u + vx * v, z = uz * u + vz * v; if (!inside(x, z, P)) continue;
    const [dist, e] = edgeDist(x, z, P); if (dist < margin + Math.max(w, d) * 0.72) continue; const a = P[e], c = P[(e + 1) % n], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = (c[1] - a[1]) / l, nz = -(c[0] - a[0]) / l;
    const hw = Math.min(w, size) / 2, hd = Math.min(d, size) / 2, pts = [[-hw, hd], [hw, hd], [hw, -hd], [-hw, -hd]].map(([p, q]) => [x + ux * p + vx * q, z + uz * p + vz * q]);        // 底面顺着网格，不会互相压
    const turned = Math.abs(nx * ux + nz * uz) >= Math.abs(nx * vx + nz * vz), face = turned ? (nx * ux + nz * uz > 0 ? [ux, uz] : [-ux, -uz]) : (nx * vx + nz * vz > 0 ? [vx, vz] : [-vx, -vz]);
    const lot = { x, z, ry: Math.atan2(face[0], face[1]), w: (turned ? hd : hw) * 2, d: (turned ? hw : hd) * 2, pts, corner: false, inner: true, edge: e, road: null, n: face };
    let hit = false; for (const [x0, x1, z0, z1, tp] of boxes) { if (x + size < x0 || x - size > x1 || z + size < z0 || z - size > z1) continue; if (sat(pts, tp)) { hit = true; break; } } if (hit || (free && !free(lot))) continue; out.push(lot); }
  return out;
}

/** 给规则用的底面列表：每栋一个多边形 [[x, z], …]，顺序和传进来的地块一样。 */
export const footprints = lots => lots.map(l => l.pts.map(q => [+q[0].toFixed(2), +q[1].toFixed(2)]));
