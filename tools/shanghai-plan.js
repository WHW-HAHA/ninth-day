// 上海素材的示意布局：只给预览页和素材图用（tools/shanghai-page.js）。真正的布局由 src/shared/city/ 给，这里只是照 CITIES.md §0.1 的骨架草图摆一遍，看整条街、桥头、江岸的效果。
// 骨架：大江在东面拐一个弯，石楼沿弧线排开；北面的小河弯弯曲曲汇进大江，河口是钢桁架桥；六条路在塔下汇合，向外扇形散开；西南是老城厢的圆环路；西面是和主路成小角度的里弄。
const D2R = Math.PI / 180, T = { x: 2, z: 0, r: 13 };
export const pol = (r, deg) => [T.x + r * Math.cos(deg * D2R), T.z + r * Math.sin(deg * D2R)];
const arc = (r, a0, a1, step = 4, c = T) => { const o = [], n = Math.max(1, Math.round(Math.abs(a1 - a0) / step)); for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * D2R; o.push([c.x + r * Math.cos(a), c.z + r * Math.sin(a)]); } return o; };
const inPoly = (x, z, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const segDist = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
const lineDist = (x, z, pts) => { let d = 1e9; for (let i = 0; i + 1 < pts.length; i++) d = Math.min(d, segDist(x, z, pts[i], pts[i + 1])); return d; };
/** 沿折线每隔 step 取一点：[x, z, 切线角]。 */
const walk = (pts, step, from = 0) => { const o = []; let need = from; for (let i = 0; i + 1 < pts.length; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az); while (need <= L) { o.push([ax + (bx - ax) * need / L, az + (bz - az) * need / L, Math.atan2(bx - ax, bz - az)]); need += step; } need -= L; } return o; };

export function sketchPlan(R) {
  const BANK = 153.5, bankS = [[-330, -115], [-230, -103], [-165, -91], [-105, -107], [-45, -91], [15, -111], [62, -127], ...arc(BANK, -56, -56, 1)], bankArc = arc(BANK, -56, 58, 3), bankSE = [[92, 172], [100, 232], [105, 330]];
  const bankN = [[-330, -141], [-230, -129], [-165, -117], [-105, -133], [-45, -117], [15, -143], [58, -161], [82, -182], [96, -232], [100, -330]];
  const landA = [...bankS, ...bankArc.slice(1), ...bankSE, [-330, 330]], landB = [...bankN, [-330, -330]];
  const land = (x, z) => inPoly(x, z, landA) || inPoly(x, z, landB);

  /* ---- 路：中心线和半宽。六条在塔下汇合 ---- */
  const A1 = pol(120, -76), C1 = pol(158, -76), A2 = pol(125, -128), C2 = pol(164, -128), O = { x: -98, z: 128, r: 46 };
  const roads = [
    { id: 'truss', pts: [[T.x, T.z], A1, C1, [60, -330]], half: 7, main: 1 }, { id: 'flat', pts: [[T.x, T.z], A2, C2, [-140, -330]], half: 6, main: 1 },
    { id: 'west', pts: [[T.x, T.z], pol(100, 186), [-330, -30]], half: 8, main: 1 }, { id: 'sw', pts: [[T.x, T.z], pol(118, 124)], half: 6, main: 1 },
    { id: 'sse', pts: [[T.x, T.z], pol(150, 70), [70, 200], [74, 330]], half: 7, main: 1 }, { id: 'axis', pts: [[T.x, T.z], pol(62, 0)], half: 9, main: 1 },
    { id: 'arcE', pts: arc(67, -76, 70), half: 5 }, { id: 'arcW', pts: arc(96, 70, 232), half: 4.5 }, { id: 'fanN', pts: [pol(67, -36), pol(125, -36)], half: 5 }, { id: 'fanS', pts: [pol(67, 36), pol(125, 36)], half: 5 },
    { id: 'avenue', pts: [pol(113, -76), ...arc(125, -62, 58), pol(140, 66), pol(150, 70)], half: 8, main: 1, trees: 1 },
    { id: 'w2', pts: [pol(96, 212), [-330, -200]], half: 5 }, { id: 'w3', pts: [pol(96, 157), [-330, 130]], half: 5 }, { id: 's2', pts: [pol(96, 97), [-26, 330]], half: 5 },
    { id: 'ring', pts: arc(O.r, 0, 360, 8, O), half: 4.5 }, { id: 'ringS', pts: [[O.x, O.z + O.r], [O.x - 4, 330]], half: 5 },
  ];
  const bridges = [{ kind: 'truss', a: A1, c: C1, half: 7 }, { kind: 'flat', a: A2, c: C2, half: 6 }];
  const onRoad = (x, z, pad = 0) => roads.some(r => lineDist(x, z, r.pts) < r.half + pad), polar = (x, z) => [Math.hypot(x - T.x, z - T.z), ((Math.atan2(z - T.z, x - T.x) / D2R) + 360) % 360];
  const field = (x, z) => x > -188 && z < 188 && inPoly(x, z, landA);

  /* ---- 占位：2 米一格，楼不许叠 ---- */
  const N = 340, taken = new Uint8Array(N * N), cell = (x, z) => { const i = Math.floor((x + 340) / 2), j = Math.floor((z + 340) / 2); return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i; };
  const corners = (it, pad = 0, n = 5) => { const o = [], c = Math.cos(it.a ?? 0), s = Math.sin(it.a ?? 0); for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { const u = (i / (n - 1) - 0.5) * (it.w + pad * 2), v = (k / (n - 1) - 0.5) * (it.d + pad * 2); o.push([it.x + u * c + v * s, it.z - u * s + v * c]); } return o; };
  const fits = (it, pad = 3.2) => corners(it, 0, Math.max(3, Math.ceil(Math.max(it.w, it.d) / 4) + 1)).every(([x, z]) => land(x, z) && !onRoad(x, z, pad) && cell(x, z) >= 0 && !taken[cell(x, z)]);
  const take = (it, pad = 1.5) => { for (const [x, z] of corners(it, pad, Math.ceil(Math.max(it.w, it.d) + pad * 2))) { const c = cell(x, z); if (c >= 0) taken[c] = 1; } };
  const items = [], missed = [], put = (it, check = true) => { if (check && !fits(it, it.pad ?? 2)) { missed.push(it); return false; } take(it); items.push(it); return true; };
  const face = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);            // 正面朝着 (tx, tz)

  /* ---- 塔下一圈：东面六座朝着广场的窄高楼，西面三座尖头朝塔的尖角楼，南面是梧桐三角花园 ---- */
  for (const [deg, fl, v] of [[-62, 9, 0], [-38, 8, 3], [-15, 10, 0], [15, 10, 0], [36, 8, 3], [58, 9, 0]]) { const [x, z] = pol(47, deg); put({ kind: 'deco', x, z, a: face(x, z, T.x, T.z), w: 13.5, d: 26, floors: fl, v }, false); }
  for (const [deg, w, fl] of [[258, 30, 8], [209, 26, 9], [155, 34, 8]]) { const [x, z] = pol(49, deg); put({ kind: 'flatiron', x, z, a: face(T.x, T.z, x, z), w, d: 30, floors: fl, nose: 7 }, false); }
  { const [x, z] = pol(63, 97); put({ kind: 'garden', x, z, a: face(T.x, T.z, x, z), w: 50, d: 54, nose: 12 }, false); }
  /* ---- 江岸：弧线上五座石楼，正面朝江。中轴线的尽头是穹顶 ---- */
  for (const [deg, w, v, fl] of [[-47, 22, 2, 6], [-22, 19, 0, 6], [0, 36, 1, 7], [22, 19, 0, 6], [47, 22, 3, 7]]) { const [x, z] = pol(99, deg); put({ kind: 'bund', x, z, a: face(T.x, T.z, x, z), w, d: 33, floors: fl, v }, false); }
  /* ---- 北面：两桥之间和西面沿河是红砖仓库，正面朝城里 ---- */
  for (const [x, z, t] of walk(bankS.slice(1, 7), 37, 8)) { const nx = -Math.cos(t), nz = Math.sin(t), k = items.length, w = [34, 26, 30][k % 3], d = [24, 20, 22][k % 3]; put({ kind: 'godown', x: x + nx * (d / 2 + 7), z: z + nz * (d / 2 + 7), a: Math.atan2(nx, nz), w, d, floors: k % 3 === 1 ? 4 : 3, v: k % 3 }); }
  for (const [deg, r, w] of [[-90, 81, 22], [-112, 80, 20]]) { const [x, z] = pol(r, deg); put({ kind: 'deco', x, z, a: face(x, z, T.x, T.z), w, d: 15, floors: 6, v: deg === -90 ? 2 : 1 }); }
  /* ---- 医院：西面，院子朝南 ---- */
  put({ kind: 'hospital', x: -152, z: 23, a: 0.08, w: 50, d: 42, floors: 4 });
  /* ---- 东南：江边的两座装饰艺术楼 ---- */
  for (const [deg, r, w, d, fl, v] of [[64, 110, 18, 24, 7, 1], [84, 118, 26, 18, 6, 2], [108, 124, 24, 18, 7, 0]]) { const [x, z] = pol(r, deg); put({ kind: 'deco', x, z, a: face(x, z, T.x, T.z) + Math.PI * (deg > 80 ? 0 : 0), w, d, floors: fl, v }); }
  /* ---- 老城厢：圆环里面是朝着圆心乱摆的小铺面，中间一棵大树 ---- */
  for (let i = 0; i < 7; i++) { const a = (i / 7 * 360 + 12) * D2R, r = 26, x = O.x + Math.cos(a) * r, z = O.z + Math.sin(a) * r; put({ kind: 'lilong', x, z, a: face(x, z, O.x, O.z) + Math.PI, w: 17, d: 9, floors: 2 + (i % 3 === 0), v: 2 }, false); }
  /* ---- 沿街连成墙：顺着每条路的两边一栋挨一栋排，正面朝路。塔下一圈和江岸背后是装饰艺术楼，往外是里弄的沿街铺面 ---- */
  const clear = it => { const c = Math.cos(it.a), s = Math.sin(it.a), nu = Math.max(3, Math.ceil(it.w / 2.5)), nv = Math.max(3, Math.ceil(it.d / 2.5)); for (let i = 0; i <= nu; i++) for (let k = 0; k <= nv; k++) { const u = (i / nu - 0.5) * (it.w - 4.4), v = (k / nv - 0.5) * (it.d - 4.4), x = it.x + u * c + v * s, z = it.z - u * s + v * c, q = cell(x, z); if (q < 0 || taken[q] || !field(x, z) || onRoad(x, z, 0.8) || Math.hypot(x - T.x, z - T.z) < 33 || (x > 0 && Math.hypot(x - T.x, z - T.z) > 128)) return false; } return true; };
  for (const r of [...roads].sort((p, q) => (q.main ?? 0) - (p.main ?? 0))) for (const side of [-1, 1]) { const pts = walk(r.pts, 1, 0); let i = 4; while (i < pts.length - 8) {
    const [px, pz] = pts[i], rr = Math.hypot(px - T.x, pz - T.z), dc = rr < 104 && !(px < -40 && rr > 72), w = dc ? 13 + Math.floor(R() * 3) * 4 : 13.2 + Math.floor(R() * 4) * 4.4, d = dc ? 15 : 9.6, j = Math.min(pts.length - 1, i + Math.round(w / 2)), [mx, mz, mt] = pts[j], nx = Math.cos(mt) * side, nz = -Math.sin(mt) * side, off = r.half + 2.2 + d / 2;
    const it = { kind: dc ? 'deco' : 'lilong', x: mx + nx * off, z: mz + nz * off, a: Math.atan2(-nx, -nz), w, d, floors: dc ? 5 + Math.floor(R() * 4) : 2 + (R() < 0.3 ? 1 : 0), v: dc ? Math.floor(R() * 4) : 2, front: 1 };
    if (clear(it)) { take(it, 0.1); items.push(it); i += Math.round(w); } else i += 2; } }
  /* ---- 里弄：一片一片平行的联排，和主路成一个小角度；每 44 米一条支弄 ---- */
  const gates = [], laneLamps = [], fieldRows = (deg, pred, pitch = 14.5, vOf = () => 0) => {
    const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R), a = Math.atan2(-s, c), ok = (x, z) => field(x, z) && pred(x, z, ...polar(x, z)) && !onRoad(x, z, 2.4) && !taken[cell(x, z)], rows = [];
    for (let v = -400; v < 400; v += pitch) { let run = null; for (let u = -400; u <= 400; u += 2) { const x = u * c - v * s, z = u * s + v * c, in_ = ok(x, z) && ok(x - s * 4.6, z + c * 4.6) && ok(x + s * 4.6, z - c * 4.6) && ((u % 44) + 44) % 44 > 4.4; if (in_) run ??= u; if (run != null && (!in_ || u === 400)) { if (u - run >= 10) rows.push({ v, u0: run, u1: u - 2 }); run = null; } } }
    for (const r of rows) { const u = (r.u0 + r.u1) / 2, it = { kind: 'lilong', x: u * c - r.v * s, z: u * s + r.v * c, a, w: r.u1 - r.u0, d: 9.6, floors: R() < 0.25 ? 3 : 2, v: vOf(r) }; items.push(it); r.it = it; }
    for (const r of rows) take(r.it, 1.6);
    for (const r of rows) if (r.it.w > 16) for (let u = r.u0 + 9; u < r.u1 - 4; u += 30) { const v = r.v + 6.2; laneLamps.push({ kind: 'globe', x: u * c - v * s, z: u * s + v * c, a }); }
    for (const r of rows) for (const end of [1, -1]) { const q = rows.find(k => Math.abs(k.v - r.v - pitch) < 0.1 && Math.abs((end > 0 ? k.u1 - r.u1 : k.u0 - r.u0)) < 5); if (!q) continue; const u = (end > 0 ? Math.min(r.u1, q.u1) : Math.max(r.u0, q.u0)) - end * 1.3, v = r.v + pitch / 2, x = u * c - v * s, z = u * s + v * c, bx = x + end * c * 9, bz = z + end * s * 9; if (onRoad(bx, bz, 2) && gates.every(g => Math.hypot(g.x - x, g.z - z) > 24)) gates.push({ kind: 'gate', x, z, a: Math.atan2(end * c, end * s), span: pitch - 9.6 - 0.4, v: gates.length % 3 === 2 ? 1 : 0, red: gates.length % 2 }); }
  };
  const ring = (x, z) => Math.hypot(x - O.x, z - O.z) > O.r + 5;
  fieldRows(18, (x, z, r, t) => r > 70 && t > 186 && t < 232, 13.4, r => (r.it0 ? 0 : 0));
  fieldRows(-9, (x, z, r, t) => r > 70 && t > 124 && t < 186 && ring(x, z), 13.4, () => 0);
  fieldRows(8, (x, z, r, t) => r > 70 && t > 70 && t < 124 && ring(x, z), 13.4, () => 1);
  fieldRows(-14, (x, z, r, t) => r > 70 && t > 232 && t < 284, 13.4, () => 1);
  // 剩下的空地：同一个朝向、同一个行距，用一户户短排填满（和长排对齐，挨着就连成一排）
  const fill = (deg, pred, v) => { const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R), a = Math.atan2(-s, c); for (let q = -400; q < 400; q += 13.4) for (let u = -400; u < 400; u += 13.2) { const x = u * c - q * s, z = u * s + q * c; if (!pred(x, z, ...polar(x, z))) continue; const it = { kind: 'lilong', x, z, a, w: 13.2, d: 9.6, floors: 2, v }; if (clear(it)) { take(it, 0.1); items.push(it); } } };
  fill(18, (x, z, r, t) => r > 60 && t > 186 && t < 232, 0); fill(-9, (x, z, r, t) => r > 60 && t > 124 && t <= 186, 0); fill(8, (x, z, r, t) => r > 60 && t > 70 && t <= 124, 1); fill(-14, (x, z, r, t) => r > 60 && t >= 232 && t < 290, 1); fill(24, (x, z, r, t) => r > 60 && (t >= 290 || t <= 70), 2);
  items.push(...gates);

  /* ---- 路灯、梧桐、公告柱 ---- */
  const lamps = [], trees = [], free = (x, z) => field(x, z) && !taken[cell(x, z)] && Math.hypot(x - T.x, z - T.z) > 17;
  for (const r of roads) { let k = 0; for (const [x, z, t] of walk(r.pts, r.main ? 19 : 23, 11)) { const s = k++ % 2 ? 1 : -1, lx = x + Math.cos(t) * s * (r.half + 0.9), lz = z - Math.sin(t) * s * (r.half + 0.9); if (free(lx, lz) && !roads.some(q => q !== r && lineDist(lx, lz, q.pts) < q.half + 0.5)) lamps.push({ kind: 'lamp', x: lx, z: lz, a: Math.atan2(x - lx, z - lz) }); } }
  for (const r of roads) if (r.main) for (const [x, z, t] of walk(r.pts, r.trees ? 11 : 13, 6)) for (const s of [-1, 1]) { const o = r.half + (r.trees ? 2.6 : 2.2), tx = x + Math.cos(t) * s * o, tz = z - Math.sin(t) * s * o; if (free(tx, tz) && Math.hypot(tx - T.x, tz - T.z) > 31 && !roads.some(q => q !== r && lineDist(tx, tz, q.pts) < q.half + 2.5) && lamps.every(l => Math.hypot(l.x - tx, l.z - tz) > 3)) trees.push({ kind: 'tree', x: tx, z: tz, s: R.range(0.9, 1.2) }); }
  for (const [x, z] of arc(143, -52, 54, 5)) trees.push({ kind: 'tree', x, z, s: R.range(0.9, 1.15) });                       // 江堤上的一排
  trees.push({ kind: 'tree', x: O.x, z: O.z, s: 1.7 });
  const holos = [[31, -102], [31, 209], [31, 155], [31, -38], [31, 36], [74, -20], [74, 20], [103, 140], [103, 252]].map(([r, deg]) => { const [x, z] = pol(r, deg); return { kind: 'holo', x, z, a: 0 }; });

  /* ---- 线外：黑的一片屋顶 ---- */
  const outer = [];
  for (const [deg, pitch] of [[6, 14.2], [-11, 14.6]]) { const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R); for (let v = -330; v < 330; v += pitch) for (let u = -330; u < 330;) { const w = R.range(16, 40), x = (u + w / 2) * c - v * s, z = (u + w / 2) * s + v * c, far = !field(x, z) && land(x, z) && (deg > 0 ? z > -100 + (x < -188 ? -400 : 0) : z < -100) && Math.abs(x) < 322 && Math.abs(z) < 322; const it = { kind: 'outer', x, z, a: Math.atan2(-s, c), w, d: R.range(9, 13), floors: 1 + Math.floor(R() * R() * 4) }; if (far && !(x > -226 && x < -200) && R() < 0.97 && fits(it, 2.2)) { take(it, 0.4); outer.push(it); } u += w + (R() < 0.12 ? 6 : 1.2); } }

  const zoneAt = (x, z) => { if (!field(x, z) && !(Math.hypot(x - T.x, z - T.z) < BANK + 4 && x > 0)) return 255; const [r, t] = polar(x, z), sec = [284, 232, 186, 124, 70, 0].findIndex(a => t >= a), band = r < 65 ? 0 : r < 100 ? 1 : r < 150 ? 2 : 3; return (sec < 0 ? 0 : sec) * 4 + band; };
  lamps.push(...laneLamps);
  return { missed, T, O, BANK, roads, bridges, items, lamps, trees, holos, outer, landA, landB, bankS, bankN, bankArc, bankSE, land, field, zoneAt, onRoad, polar, pier: pol(BANK, 0),
    skyline: { x: T.x, z: T.z, r: 350, a0: -64 * D2R, a1: 66 * D2R, water: BANK }, maglev: { a: [-216, -330], c: [-208, 330], train: 0.52, side: 1 } };
}
