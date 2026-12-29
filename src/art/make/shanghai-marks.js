// 上海 · 河口的素材包（二）：地标和远景。钢桁架桥、平桥、静默塔、防汛墙和驳岸、渡轮码头、医院石楼院子、梧桐街心花园、磁浮梁、对岸天际线。
// 坐标约定同 shanghai.js：除了桥、墙、磁浮梁、天际线（它们自己拿世界坐标的端点），都在 b.push 之后的本地坐标里画，本地 +z 是正面。
// 每个地标在玩法上的用处写在函数说明里（CITIES.md §0.1 第 3 条）。
import { K, TAU, FLOOR, beam, deck, gable, hip, lathe, pane, prism, quad, ring, seen, sides, slab, slabless, tris, world, yawOf, ribs } from './shanghai.js';
import { planeTree, globeLamp } from './shanghai-street.js';

const yaw = (ax, az, cx, cz) => Math.atan2(cx - ax, cz - az);

/* ================= 钢桁架桥：全图压场的东西，也是北面的关口 ================= */
/**
 * o: { a: [x, z], c: [x, z]（两岸桥台）, half（路的半宽，桥面净宽 2 × half，坦克过得去）, rise }。两跨，弧形上弦，桁架只在两侧，桥面上空是敞开的。
 * out.lamps 里加四个桥头灯（矮灯）。返回 { walls, anchors }：桥头石柱可以刷字，上弦最高点可以挂电缆。
 */
export function trussBridge(b, P, o, out = {}) {
  const [ax, az] = o.a, [cx, cz] = o.c, L = Math.hypot(cx - ax, cz - az), hf = o.half, rise = o.rise ?? K.bridgeRise, tx = hf + 0.75, n = 6, res = { walls: [], anchors: [] };
  b.push((ax + cx) / 2, 0, (az + cz) / 2, yaw(ax, az, cx, cz));
  slab(b, 'ground', P.asphalt, 0, -0.8, 0, hf * 2 + 0.6, 0.8, L + 2); for (const s of [-1, 1]) { slab(b, 'metal', P.steelDark, s * tx, -1.1, 0, 1.0, 1.65, L); slab(b, 'ground', P.side, s * (tx + 1.75), -0.25, 0, 2.5, 0.4, L); beam(b, 'metal', P.steelDark, [s * (tx + 2.9), 1.25, -L / 2], [s * (tx + 2.9), 1.25, L / 2], 0.16); for (let i = 0; i <= 8; i++) beam(b, 'metal', P.steelDark, [s * (tx + 2.9), 0.15, -L / 2 + L * i / 8], [s * (tx + 2.9), 1.25, -L / 2 + L * i / 8], 0.12); }
  prism(b, 'wall', P.stoneDark, [[-hf - 4, -1.9], [hf + 4, -1.9], [hf + 7, 0], [hf + 4, 1.9], [-hf - 4, 1.9], [-hf - 7, 0]], -3.5, -1.1, ['wall', P.stoneDark]);       // 河心的船形桥墩
  for (const e of [-1, 1]) { slab(b, 'wall', P.stoneDark, 0, -3.5, e * (L / 2 + 0.6), hf * 2 + 9, 3.5, 3.2); for (const s of [-1, 1]) { const x = s * (tx + 0.2), z = e * (L / 2 + 0.9); slab(b, 'wall', P.stone, x, 0, z, 2.0, 3.8, 2.0, P.stonePale); slab(b, 'wall', P.stonePale, x, 3.8, z, 2.4, 0.35, 2.4); slabless(b, 'glow', P.lamp, x, 4.15, z, 0.7, 0.7, 0.7); (out.lamps ??= []).push({ p: world(b, x, 4.5, z), low: 1 }); res.walls.push(wallAt(b, x, 2, z + e * 1.0, 0, e, 2, 3.4)); } }
  // 两跨钢桁架：比路宽、比沿河的楼高。上弦、下弦、竖杆、X 形斜撑；两片桁架之间在头顶上有横联和交叉撑。夜里几盏琥珀灯从桥面往上洗亮钢架，不描线。
  const eh = 5.8, at = (z0, z1, i) => { const t = i / n; return [z0 + (z1 - z0) * t, 0.5 + eh + (rise - eh) * 4 * t * (1 - t)]; };
  for (const [z0, z1] of [[-L / 2 + 0.3, -0.35], [0.35, L / 2 - 0.3]]) {
    for (const s of [-1, 1]) {
      const x = s * tx; for (let i = 0; i <= n; i++) { const [z, y] = at(z0, z1, i), e = i % n ? 0.55 : 1.0; beam(b, 'metal', P.steel, [x, 0.5, z], [x, y, z], e, e); }
      for (let i = 0; i < n; i++) { const [za, ya] = at(z0, z1, i), [zb, yb] = at(z0, z1, i + 1); beam(b, 'metal', P.steel, [x, ya, za], [x, yb, zb], 0.95, 0.95); beam(b, 'metal', P.steelDark, [x, 0.85, za], [x, 0.85, zb], 0.7, 0.7); beam(b, 'metal', P.steel, [x, 0.9, za], [x, yb, zb], 0.4); beam(b, 'metal', P.steel, [x, 0.9, zb], [x, ya, za], 0.4); }
      for (const i of [1, n - 1]) { const [z] = at(z0, z1, i); slabless(b, 'glow', P.lamp, s * (tx - 1.0), 0.75, z, 0.5, 0.3, 0.5); (out.lamps ??= []).push({ p: world(b, s * (tx - 1.4), 2.2, z), low: 1 }); }
      res.anchors.push(world(b, x, 0.5 + rise + 0.5, (z0 + z1) / 2));
    }
    for (let i = 0; i <= n; i++) { const [z, y] = at(z0, z1, i); beam(b, 'metal', P.steel, [-tx, y, z], [tx, y, z], 0.6, 0.6); if (i < n) { const [zb, yb] = at(z0, z1, i + 1); beam(b, 'metal', P.steelDark, [-tx, y, z], [tx, yb, zb], 0.3); beam(b, 'metal', P.steelDark, [tx, y, z], [-tx, yb, zb], 0.3); } }
  }
  b.pop(); return res;
}
const wallAt = (b, x, y, z, nx, nz, w, h) => { const [X, Y, Z] = world(b, x, y, z), e = b.top.elements; return { x: X, y: Y, z: Z, nx: e[0] * nx + e[8] * nz, nz: e[2] * nx + e[10] * nz, w, h }; };

/** 平桥：厚石栏、两个桥墩、四个桥头灯柱。也是关口。o: { a, c, half }。 */
export function flatBridge(b, P, o, out = {}) {
  const [ax, az] = o.a, [cx, cz] = o.c, L = Math.hypot(cx - ax, cz - az), hf = o.half, res = { walls: [], anchors: [] };
  b.push((ax + cx) / 2, 0, (az + cz) / 2, yaw(ax, az, cx, cz)); slab(b, 'ground', P.asphalt, 0, -0.9, 0, hf * 2 + 0.6, 0.9, L + 2);
  for (const s of [-1, 1]) { slab(b, 'wall', P.stone, s * (hf + 0.8), -1.4, 0, 1.0, 2.65, L, P.stonePale); for (const z of [-L / 6, L / 6]) slab(b, 'wall', P.stonePale, s * (hf + 0.9), -1.4, z, 1.5, 3.0, 2.2); }
  for (const z of [-L / 6, L / 6]) slab(b, 'wall', P.stoneDark, 0, -3.5, z, hf * 2 + 5, 2.6, 2.4);
  for (const e of [-1, 1]) { slab(b, 'wall', P.stoneDark, 0, -3.5, e * (L / 2 + 0.6), hf * 2 + 6, 3.5, 3.0); for (const s of [-1, 1]) { const x = s * (hf + 0.9), z = e * (L / 2 + 0.8); slab(b, 'wall', P.stone, x, 0, z, 1.8, 3.0, 1.8, P.stonePale); slabless(b, 'glow', P.lamp, x, 3.0, z, 0.7, 0.7, 0.7); (out.lamps ??= []).push({ p: world(b, x, 3.4, z), low: 1 }); res.walls.push(wallAt(b, x, 1.6, z + e * 0.9, 0, e, 1.8, 2.6)); res.anchors.push(world(b, x, 3.7, z)); } }
  b.pop(); return res;
}

/* ================= 静默塔（上海）：混凝土三足、两层环台、长明灯、一根天线桅 ================= */
/** T: { x, z, r }。三只脚：一只朝北（藏在塔身后面），两只朝东南和西南，从镜头看是对称的。返回 { beacon, top, anchors（下层环台边上六个挂电缆的点） }。 */
export function shTower(b, P, T) {
  const H = K.towerH, rf = Math.min(K.towerFoot, T.r - 2.4), dl = K.deckLow, dh = K.deckHigh, jy = 25, res = { anchors: [] };
  b.push(T.x, 0, T.z);
  lathe(b, 'wall', P.concreteDark, 0, 0, 0, [[T.r, 0], [T.r, 0.5], [T.r - 1.5, 0.5], [T.r - 1.5, 0.9], [0, 0.9]], 18);
  const foot = [-Math.PI / 2, Math.PI / 6, Math.PI * 5 / 6].map(f => [Math.cos(f), Math.sin(f)]);
  for (const [cx, cz] of foot) { b.push(cx * rf, 0.9, cz * rf, Math.atan2(cx, cz)); slab(b, 'tower', P.concreteDark, 0, 0, 0, 4.2, 1.5, 4.6, P.concreteDark, 'wall'); b.pop(); beam(b, 'tower', P.concrete, [cx * rf, 2.2, cz * rf], [cx * 1.7, jy + 1, cz * 1.7], 3.7, 3.1, 2.3, 2.1); beam(b, 'tower', P.concreteDark, [cx * 3.1, jy + 2.6, cz * 3.1], [cx * 2.5, dl - 2.4, cz * 2.5], 0.8, 2.2, 0.8, 1.5); }
  for (let i = 0; i < 3; i++) { const [ax, az] = foot[i], [bx, bz] = foot[(i + 1) % 3], t = 0.36, r = rf + (1.3 - rf) * t, y = 2.2 + (jy - 1.2) * t; beam(b, 'tower', P.concreteDark, [ax * r, y, az * r], [bx * r, y, bz * r], 0.9, 1.2); }
  lathe(b, 'tower', P.concreteDark, 0, 0.9, 0, [[1.5, 0], [1.5, jy - 0.9]], 6); lathe(b, 'tower', P.concrete, 0, jy - 0.6, 0, [[3.9, 0], [3.9, 2.4], [2.8, 3.6]], 9);
  lathe(b, 'tower', P.concrete, 0, jy + 3, 0, [[2.8, 0], [1.9, H - 2 - jy - 3]], 9);
  for (const [y, r, nl] of [[dl, 8.4, 12], [dh, 5.8, 8]]) {
    lathe(b, 'tower', P.concrete, 0, y, 0, [[2.4, -3.4], [r, -0.5], [r + 0.2, -0.5], [r + 0.2, 0.95]], 12); lathe(b, 'wall', P.concreteDark, 0, y, 0, [[r + 0.2, 0.95], [r - 0.4, 0.95], [r - 0.4, 0.2], [2.2, 0.2]], 12);
    for (let i = 0; i < nl; i++) { const a = (i + 0.5) / nl * TAU; slabless(b, 'glow', P.tip, Math.cos(a) * (r - 0.1), y + 0.95, Math.sin(a) * (r - 0.1), 0.34, 0.3, 0.34); if (y === dl && i % 2 === 0) res.anchors.push(world(b, Math.cos(a) * (r + 0.2), y - 0.2, Math.sin(a) * (r + 0.2))); }
  }
  lathe(b, 'metal', P.steelDark, 0, H, 0, [[1.9, -2], [3.5, -0.5], [3.5, 0], [2.1, 0]], 8); lathe(b, 'glow', P.vigil, 0, H, 0, [[2.1, 0], [2.1, 3.2]], 8);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; beam(b, 'metal', P.steelDark, [Math.cos(a) * 2.18, H, Math.sin(a) * 2.18], [Math.cos(a) * 2.18, H + 3.2, Math.sin(a) * 2.18], 0.22); }
  lathe(b, 'wall', P.concreteDark, 0, H + 3.2, 0, [[3.3, 0], [3.3, 0.5], [0.6, 2.4], [0, 2.4]], 8);
  beam(b, 'metal', P.steelDark, [0, H + 5.4, 0], [0, H + 18, 0], 0.44, 0.44, 0.12, 0.12); for (const [y, e] of [[8, 3.4], [11, 2.5], [14, 1.6]]) beam(b, 'metal', P.steelDark, [-e, H + y, 0], [e, H + y, 0], 0.26);                 // 横担桅杆：和第八街区的塔同一样零件
  for (let i = 0; i < 3; i++) {                                           // 外倾的干扰板：三片，在三只脚之间，立在下层环台上（和第八街区的塔同一样零件）
    b.push(0, 0, 0, Math.PI / 3 + i * TAU / 3 + Math.PI / 2); const y0 = dl + 1.1, y1 = dl + 9.6, z0 = 6.9, z1 = 9.9, w = 3.6, u = 0.84;
    quad(b, 'tower', P.concreteDark, [-w, y0, z0], [w, y0, z0], [w * u, y1, z1], [-w * u, y1, z1], [0, y0, 0]); quad(b, 'wall', P.concreteDark, [-w, y0, z0 - 0.5], [w, y0, z0 - 0.5], [w * u, y1, z1 - 0.5], [-w * u, y1, z1 - 0.5], [0, y1, 60]);
    for (let k = 0; k < 4; k++) { const t0 = 0.12 + k * 0.22, t1 = t0 + 0.07, at = t => [y0 + (y1 - y0) * t, z0 + (z1 - z0) * t + 0.05, w * (1 + (u - 1) * t) * 0.9]; const [ya, za, wa] = at(t0), [yb, zb, wb] = at(t1); quad(b, 'metal', P.steelDark, [-wa, ya, za], [wa, ya, za], [wb, yb, zb], [-wb, yb, zb], [0, ya, 0]); }
    beam(b, 'metal', P.steelDark, [0, y0 + 3, z0 - 0.4], [0, y0 + 3.4, 2.4], 0.3); b.pop();
  } slabless(b, 'glow', P.tip, 0, H + 18, 0, 0.36, 0.36, 0.36);
  res.beacon = world(b, 0, H + 1.6, 0); res.top = H + 18; b.pop(); return res;
}

/* ================= 防汛墙和驳岸：河岸是开阔的射界，墙只到胸口高，挡不住视线和子弹 ================= */
/** 沿折线 pts（世界坐标 [[x, z], ...]）砌一道墙，墙身一直落到水里当驳岸。o: { h 墙顶离地（0.9 驳岸矮墙 / 1.3 防汛墙）, posts 隔几米一个墩, lamps 每几个墩一盏球灯 }。 */
export function quayWall(b, P, pts, o = {}, out = {}) {
  const h = o.h ?? 0.9, gap = o.posts ?? 0; let run = 0, k = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, az] = pts[i], [cx, cz] = pts[i + 1], L = Math.hypot(cx - ax, cz - az); b.push((ax + cx) / 2, 0, (az + cz) / 2, yaw(ax, az, cx, cz));
    slab(b, 'wall', P.quay, 0, -3.5, 0, 0.9, 3.5 + h, L + 0.5, P.stonePale);
    if (gap) for (let z = -L / 2 + (gap - run % gap) % gap; z < L / 2; z += gap, k++) { slab(b, 'wall', P.concrete, 0, 0, z, 1.3, h + 0.4, 1.3, P.stonePale); if (o.lamps && k % o.lamps === 0) globeLamp(b, P, 0, h + 0.4, z, out); }
    run += L; b.pop();
  }
}
/** 渡轮码头：一段栈桥、一只趸船、一条停着的渡轮。本地 +z 朝江心，原点在防汛墙的缺口。大路的中轴线落在这里：对称，临水。 */
export function ferryPier(b, P) {
  quad(b, 'ground', P.side, [-1.6, 0.1, 0], [1.6, 0.1, 0], [1.6, -2.2, 9], [-1.6, -2.2, 9], [0, -9, 4]); for (const s of [-1, 1]) beam(b, 'metal', P.steelDark, [s * 1.6, 1.1, 0], [s * 1.6, -1.2, 9], 0.14);
  slab(b, 'metal', P.hull, 0, -3.4, 13.5, 26, 1.3, 9, P.concreteDark); for (const s of [-1, 1]) for (const z of [10.5, 16.5]) beam(b, 'metal', P.steelDark, [s * 9, -2.1, z], [s * 9, 0.9, z], 0.26); gable(b, 'wall', P.roof, 0, 0.9, 13.5, 20, 7, 1.2, ['wall', P.roof]);
  prism(b, 'metal', P.hull, [[-17, 21], [13, 21], [19, 24], [13, 27], [-17, 27], [-19, 24]], -3.4, -1.3, ['wall', P.concreteDark]);
  slab(b, 'wall', P.cabin, -2, -1.3, 24, 22, 2.5, 4.8, P.roof); slab(b, 'wall', P.cabin, -2, 1.2, 24, 9, 2.2, 3.6, P.roof); lathe(b, 'metal', P.hull, -6, 3.4, 24, [[0.9, 0], [0.8, 3], [0, 3]], 6); pane(b, 'wall', P.slot, -2, -0.4, 21.58, 20, 1.0);
}

/* ================= 医院：石楼围着一个朝南开的院子，院子里是停机坪和补给点 ================= */
/** U 形，开口朝正面（+z）。返回的 court 是院子中心和半径（世界坐标），给停机坪用。 */
export function hospital(b, P, R, w, d, floors = 4, o = {}) {
  const h = floors * FLOOR, bd = Math.min(15, d * 0.38), sw = Math.min(13, w * 0.27), bh = K.base, stone = P.stonePale, len2 = d - bd, opt = { rib: P.stone, wall: stone };
  const wing = (x, z, W, D, turn) => { b.push(x, 0, z, turn ? Math.PI / 2 : 0); const A = turn ? D : W, B = turn ? W : D; slab(b, 'wall', P.stoneDark, 0, 0, 0, A + 0.8, bh, B + 0.8); ring(b, 'wall', stone, 0, bh, 0, A, B, h); sides(b, A, B, (len, id) => { const n = Math.max(1, Math.round(len / 5)), m = ribs(b, 'wall', P.stone, len, bh, h, n, K.rib, 0.4); for (const x2 of m) { pane(b, 'wall', P.slot, x2, bh + 0.3, 0.03, len / n - 1.5, h - bh - 0.6); for (let f = 1; f < floors - 1; f++) pane(b, 'wall', stone, x2, bh + f * FLOOR - 0.5, 0.07, len / n - 1.5, 0.9); if (R() < 0.3) pane(b, 'glow', P.win, x2, bh + Math.floor(R() * (floors - 1)) * FLOOR + 0.7, 0.09, len / n - 1.8, 1.6); } void id; }); slab(b, 'wall', P.stone, 0, h, 0, A + 1, 0.35, B + 1, P.roofRib); hip(b, 'wall', P.tileRed, 0, h + 0.35, 0, A + 0.4, B + 0.4, Math.min(A, B) * 0.26); b.pop(); };
  wing(0, -d / 2 + bd / 2, w, bd); for (const s of [-1, 1]) wing(s * (w - sw) / 2, bd / 2, sw, len2, true);
  // 正中的门楼：高一层，山花，白十字灯箱（不用红十字）
  b.push(0, 0, -d / 2 + bd + 1.2); slab(b, 'wall', P.stoneDark, 0, 0, 0, 11, bh, 3.4); ring(b, 'wall', stone, 0, bh, 0, 10, 2.6, h + FLOOR); for (const s of [-1, 1]) slabless(b, 'wall', P.stone, s * 4.4, bh, 1.5, 1.2, h + FLOOR - bh, 0.5); pane(b, 'wall', P.slot, 0, bh + 0.4, 1.33, 6.4, h - bh - 4.4); pane(b, 'wall', P.iron, 0, 0.1, 1.73, 3.4, bh - 0.6);
  b.push(0, h + FLOOR, 0, Math.PI / 2); gable(b, 'wall', P.tileRed, 0, 0, 0, 2.8, 10.6, 2.2, ['wall', stone]); b.pop(); slabless(b, 'glow', P.cross, 0, h - 3.6, 1.42, 0.9, 3, 0.14); slabless(b, 'glow', P.cross, 0, h - 2.55, 1.42, 3, 0.9, 0.14); b.pop();
  const cw = w - sw * 2, cz = bd / 2, res = { anchors: [], walls: [] }; deck(b, 'ground', P.paving, 0, 0.2, cz + 0.5, cw - 0.8, len2 + 1);
  for (const s of [-1, 1]) { slab(b, 'wall', P.stone, s * (cw / 2 - 1.2), 0, d / 2 + 0.6, 1.8, 3.2, 1.8, P.stonePale); (o.out ??= {}).lamps ??= []; globeLamp(b, P, s * (cw / 2 - 1.2), 3.2, d / 2 + 0.6, o.out); for (const z of [-1, 1]) res.anchors.push(world(b, s * w / 2, h, z * d / 2)); }
  const [x, , z] = world(b, 0, 0, cz); res.court = { x, z, r: Math.min(cw, len2) / 2 - 1.5 }; { const [px, py, pz] = world(b, 0, 0.23, cz); res.pad = { x: px, y: py, z: pz, w: cw - 2, d: len2 - 2, a: yawOf(b), n: [0, 1, 0], pitch: 0 }; } res.top = h + FLOOR + 2.2; return res;
}

/* ================= 梧桐街心花园：斜路夹出来的三角地。全图最暗的一块，树冠下面是步兵的掩护 ================= */
/** 占地是梯形：正面（+z）宽 w，另一头宽 o.nose（默认等于 w，就是矩形），进深 d。草地、碎石路、中间一个水池、宽的一头一座八角亭，四周一圈梧桐。out.lamps、out.trees。 */
export function garden(b, P, R, w, d, o = {}, out = {}) {
  const nose = o.nose ?? w, poly = g => [[-w / 2 + g, d / 2 - g], [w / 2 - g, d / 2 - g], [nose / 2 - g * (nose < w ? 0.4 : 1), -d / 2 + g], [-nose / 2 + g * (nose < w ? 0.4 : 1), -d / 2 + g]], half = z => (nose + (w - nose) * (z + d / 2) / d) / 2;
  prism(b, 'wall', P.stonePale, poly(0), 0, 0.45, ['ground', P.gravel]); prism(b, 'ground', P.grass, poly(1.6), 0.45, 0.5, ['ground', P.grass]);
  deck(b, 'ground', P.gravel, 0, 0.52, 0, 2.6, d - 4); const fz = -d * 0.08, fr = Math.min(4.2, half(fz) * 0.42); lathe(b, 'ground', P.gravel, 0, 0.53, fz, [[fr + 2.6, 0], [0, 0]], 14); lathe(b, 'wall', P.stonePale, 0, 0.5, fz, [[fr, 0], [fr, 0.7], [fr - 0.45, 0.7], [fr - 0.45, 0.3], [0, 0.3]], 12); lathe(b, 'water', P.water, 0, 0.85, fz, [[fr - 0.45, 0], [0, 0]], 12);
  const bz = d / 2 - Math.min(8, d * 0.2); lathe(b, 'wall', P.stonePale, 0, 0.5, bz, [[3.6, 0], [3.6, 0.6], [0, 0.6]], 8); for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * TAU; beam(b, 'metal', P.iron, [Math.cos(a) * 3.1, 1.1, bz + Math.sin(a) * 3.1], [Math.cos(a) * 3.1, 3.9, bz + Math.sin(a) * 3.1], 0.2); } lathe(b, 'wall', P.tileGrey, 0, 3.9, bz, [[4.1, 0], [1.0, 1.7], [0.3, 2.9], [0, 3.6]], 8);
  for (let z = -d / 2 + 4; z < d / 2 - 2; z += 9.5) for (const s of [-1, 1]) { const x = s * (half(z) - 3.2); if (Math.abs(x) < 3.5) continue; const [X, , Z] = world(b, x, 0, z); planeTree(b, P, R, x, z, R.range(0.95, 1.25), 0.45); (out.trees ??= []).push([X, Z]); }
  for (const z of [fz - fr - 4, fz + fr + 4]) { const x = 2.4; globeLamp(b, P, x, 0.5, z, out, 3.4); }
  const [px, py, pz] = world(b, 0, 0.55, 0); return { pad: { x: px, y: py, z: pz, w: Math.min(w, nose) - 4, d: d - 6, a: yawOf(b), n: [0, 1, 0], pitch: 0 }, anchors: [], walls: [] };
}

/* ================= 磁浮梁：线外的纯景，一条压在西边天际的长线 ================= */
/** o: { a: [x, z], c: [x, z], y 梁底高（默认 15）, train 列车停在几分之几处（不给就没有） }。朝城里的一侧有一条蓝色检修灯带，电路要接「常亮」。 */
export function maglev(b, P, o) {
  const [ax, az] = o.a, [cx, cz] = o.c, L = Math.hypot(cx - ax, cz - az), y = o.y ?? 15, side = o.side ?? 1;
  b.push((ax + cx) / 2, 0, (az + cz) / 2, yaw(ax, az, cx, cz));
  slab(b, 'wall', P.concreteDark, 0, y, 0, 3.4, 2.0, L, P.concreteDark); slabless(b, 'sky', P.maglev, side * 1.75, y + 0.5, 0, 0.12, 0.22, L - 2);
  for (let z = -L / 2 + 14; z < L / 2; z += 34) { ring(b, 'wall', P.concreteDark, 0, 0, z, 2.2, 3.2, y - 1.4, 1.7, 2.6); ring(b, 'wall', P.concreteDark, 0, y - 1.4, z, 1.7, 2.6, y, 5.2, 3.0); }
  if (o.train != null) { const z0 = -L / 2 + L * o.train; for (let i = 0; i < 3; i++) { const z = z0 + i * 25.5; slab(b, 'metal', P.train, 0, y + 2.0, z, 3.6, 3.3, 24.5, P.train); for (const s of [-1, 1]) if (seen(b, s, 0)) { b.push(s * 1.81, 0, z, s * Math.PI / 2); pane(b, 'metal', P.slot, 0, y + 3.6, 0.02, 22, 0.9); b.pop(); } } for (const [e, z] of [[-1, z0 - 12.25], [1, z0 + 51 + 12.25]]) tris(b, 'metal', P.train, [-1.8, y + 2, z, 1.8, y + 2, z, 0, y + 2.6, z + e * 6, -1.8, y + 5.3, z, 1.8, y + 5.3, z, 0, y + 2.6, z + e * 6, -1.8, y + 2, z, -1.8, y + 5.3, z, 0, y + 2.6, z + e * 6, 1.8, y + 2, z, 1.8, y + 5.3, z, 0, y + 2.6, z + e * 6], [0, y + 3.5, z]); }
  b.pop();
}

/* ================= 对岸天际线：2050，更高更密，全黑，只有几粒冷白光点；在江面上有倒影 ================= */
/**
 * o: { x, z（弧的圆心，一般是静默塔）, r（最近一层离圆心多远）, a0, a1（方位角范围，0 是正东，顺时针为正）, water（江岸离圆心多远：倒影从这里以外开始）}。
 * 三层薄片，都朝着圆心；写进 'sky' 这一类：接入时用发光件的材质、接「常亮」电路（夜里是纯黑剪影加冷白点）。每层塔的样子：板楼、收分塔、带尖的塔、阶梯塔、垂直农场（一层层伸出来的托盘）。
 */
export function skyline(b, P, R, o) {
  const dotsAt = [];
  for (let k = 0; k < 3; k++) {
    const r = o.r + k * 95, col = P.far[k], n = [9, 12, 10][k], step = (o.a1 - o.a0) / n;
    for (let i = 0; i < n; i++) {
      const a = o.a0 + (i + R.range(0.2, 0.8)) * step, x = o.x + Math.cos(a) * r, z = o.z + Math.sin(a) * r, kind = k === 0 && (i === 2 || i === 6) ? 4 : k === 1 && i === 5 ? 4 : Math.floor(R() * 4), H = (k === 0 ? R.range(230, 430) : k === 1 ? R.range(300, 560) : R.range(160, 380)) * (kind === 4 ? 0.85 : 1), w = R.range(34, 62) * (kind === 4 ? 1.25 : 1);
      b.push(x, 0, z, Math.atan2(o.x - x, o.z - z)); const rect = (x0, x1, y0, y1, x2 = x0, x3 = x1) => quad(b, 'sky', col, [x0, y0, 0], [x1, y0, 0], [x3, y1, 0], [x2, y1, 0]);
      rect(-w * 1.6, w * 1.6, -4, R.range(24, 60));                      // 裙房连成一道矮墙
      if (kind === 0) rect(-w / 2, w / 2, 0, H); else if (kind === 1) rect(-w / 2, w / 2, 0, H, -w * 0.28, w * 0.28); else if (kind === 2) { rect(-w / 2, w / 2, 0, H * 0.8, -w * 0.36, w * 0.36); rect(-w * 0.36, w * 0.36, H * 0.8, H * 0.86, -w * 0.05, w * 0.05); rect(-w * 0.04, w * 0.04, H * 0.86, H * 1.12); }
      else if (kind === 3) { rect(-w / 2, w / 2, 0, H * 0.55); rect(-w * 0.36, w * 0.36, H * 0.55, H * 0.82); rect(-w * 0.22, w * 0.22, H * 0.82, H); }
      else { rect(-w * 0.3, w * 0.3, 0, H); const m = Math.floor(H / 30); for (let j = 1; j <= m; j++) { const y = j * 30, e = w * (0.5 + 0.22 * ((j * 7) % 3)); rect(-e, e, y - 5, y); if (j % 2) rect(-e, -e + w * 0.22, y, y + 7, -e + w * 0.03, -e + w * 0.19); else rect(e - w * 0.22, e, y, y + 7, e - w * 0.19, e - w * 0.03); } }
      for (let q = 0; q < 3; q++) if (R() < 0.62) { const dy = H * R.range(0.3, 0.97), dx = R.range(-0.26, 0.26) * w, e = 2.6 + k; quad(b, 'sky', P.farDot, [dx - e, dy, 0.6], [dx + e, dy, 0.6], [dx + e, dy + e * 1.6, 0.6], [dx - e, dy + e * 1.6, 0.6]); if (!q && k < 2) dotsAt.push([a, r, dx]); }
      b.pop();
      if (k < 2 && o.water) {                                           // 倒影：从对岸朝我们这边躺在水面上，压扁到三分之一
        const r1 = r - 26, r0 = k === 0 ? o.water + 9 + (i % 3) * 14 : Math.max(o.water + 14, r1 - H * 0.34), hw = w * 0.5 / r, y = -2.72 + k * 0.01, pt = (rr, aa) => [o.x + Math.cos(aa) * rr, y, o.z + Math.sin(aa) * rr];
        quad(b, 'sky', P.refl, pt(r1, a - hw), pt(r1, a + hw), pt(r0, a + hw * (kind ? 0.5 : 1) * r1 / r0), pt(r0, a - hw * (kind ? 0.5 : 1) * r1 / r0), [o.x, -9, o.z]);
      }
    }
  }
  if (o.water) for (const [a, r, dx] of dotsAt) { const aa = a + dx / r * 0.2, r1 = r - 60 - R.range(0, 60), r0 = Math.max(o.water + 10, r1 - R.range(60, 150)), t = 0.5 / r1, pt = (rr, q) => [o.x + Math.cos(q) * rr, -2.69, o.z + Math.sin(q) * rr]; quad(b, 'sky', P.farDot, pt(r1, aa - t), pt(r1, aa + t), pt(r0, aa + t * 0.4), pt(r0, aa - t * 0.4), [o.x, -20, o.z]); }
}
