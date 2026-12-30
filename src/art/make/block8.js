// 第八街区 · 新外观（C-084，STYLE.md §6）：标准的堡垒街区，像教范里的插图。没有霓虹、没有招牌；只有编号和教范用语。
// C-105 接进了游戏（src/game/block-world.js）：颜色换成和上海、东京同一族的浅水泥灰和炭灰，屋顶上的东西和街上的划线由 src/game/city-dress.js 做，和两座城是同一批。
// 布局一律来自 src/shared/layout.js（86 栋楼、10 个关口、路、医院、公园、补给点），这里只管样子。全部往 Builder 里加形状，由调用的人合并成每类一个网格。
// 用到的类：ground、water、wall（素水泥）、fort（有门窗的墙，着色器在 style-fort.js 的 FORT）、far（街区外的楼，用 wall 的材质）、tower、metal、glow、soft（树干）、leaf。
import { C } from '../tokens.js';
import { face, prism, ledge, rectPoly, fortBlock, roofPiece, rib, shade } from './style-fort.js';
import { lampShrine, pylon } from './style-shrine.js';
import { flat, flatTo, onWall, LAYER } from './style-marks.js';
import { planCables } from './style-cables.js';

const PI = Math.PI, SIDE = { N: '北', E: '东', S: '南', W: '西' };
/** 这一套颜色（都在 tokens.js 的 block8、style 两组里）。day：白昼。dusk：黄昏小样（C-169）：有带 K 的名字就用它，没有就用昼的值；day 仍是 false，规则和画法按夜。 */
export function palette(day, dusk = false) {
  const t = n => C[dusk && (n + 'K') in C ? n + 'K' : n + (day || dusk ? 'D' : 'N')];
  return { walls: [t('b8WallA'), t('b8WallA'), t('b8WallB'), t('b8WallC'), t('b8WallC'), t('b8WallD'), t('b8WallE')], hospital: t('b8Hospital'), plinthTop: t('b8PlinthTop'), rib: t('b8Rib'), band: t('b8Band'), cap: t('b8Cap'), capIn: t('b8CapIn'), deck: t('b8Deck'), piece: t('b8Piece'),
    tower: t('b8Tower'), towerDark: t('b8TowerDark'), towerSteel: t('b8TowerSteel'), post: t('b8Post'), leaf: [t('b8Leaf'), t('b8Leaf2')], far: t('b8Far'), cars: [t('b8CarA'), t('b8CarB'), t('b8CarC')], crate: [t('b8Crate'), t('b8Crate2')], hood: C.hoodDark, brick: t('b8Brick'), beacon: C.beacon, bone: C.bone, boneDim: C.boneDim, day, dusk,
    armor: C.b8ArmorK, armorTop: C.b8ArmorTopK, armorSeam: C.b8ArmorSeamK, pierInk: C.b8PierInkK, hazard: C.hazard };
}

/* ---------------- 楼 ---------------- */
/** 一栋楼。q：layout.buildings 里的一项。o.bare：哪一面不排竖肋（要写大字的山墙）'s' | 'n' | 'e' | 'w'。返回屋面的数据（世界坐标）：{ x, z, y, num: { x, z, h }, lamp: [x, y, z], piece, kind, zone }。 */
export function house(b, F, R, q, T, o = {}) {
  const w = q.x1 - q.x0, d = q.z1 - q.z0, m = Math.min(w, d), cx = (q.x0 + q.x1) / 2, cz = (q.z0 + q.z1) / 2, r = [R(), R(), R(), R()];
  const kind = q.kind === 'hospital' ? 'slab' : q.floors >= 8 ? 'keep' : q.floors <= 3 && m >= 14 && r[0] < 0.75 ? 'bunker' : q.floors >= 5 && m >= 17 && r[0] < 0.45 ? 'step' : 'slab';
  b.push(cx, 0, cz); const f = fortBlock(b, F, R, w, d, q.h, { kind, tight: o.bare, col: q.kind === 'hospital' ? F.hospital : kind === 'keep' ? F.walls[6] : kind === 'step' ? F.walls[2] : kind === 'bunker' ? F.walls[5] : r[3] < 0.7 ? F.walls[3] : F.walls[0] }), [x0, z0, x1, z1] = f.roof, rw = x1 - x0, rd = z1 - z0, long = rw >= rd;
  // 街坊号占屋面的大半；屋面够长时号靠一头，另一头放一件大东西
  let hn = Math.min(rd * 0.7, rw * 0.62, 16), nx = 0, nz = 0, piece = null; const sx = r[1] < 0.5 ? -1 : 1;
  if (m >= 11 && Math.max(rw, rd) >= m * 1.45 && Math.max(rw, rd) - hn * 1.1 > 7) { const off = (Math.max(rw, rd) - hn * 1.1) / 2 - 0.6; if (long) nx = -sx * off; else nz = -sx * off; piece = [long ? sx * (rw / 2 - 3.4) : 0, long ? 0 : sx * (rd / 2 - 3.4), 1]; }
  else if (m >= 17) { hn *= 0.82; piece = [sx * (rw / 2 - 3), -(rd / 2 - 3), 0.8]; }
  if (piece && !o.bare) { b.push(piece[0], f.roofY, piece[1], long ? 0 : PI / 2); roofPiece(b, F, ['tank', 'vent', 'array'][Math.floor(r[2] * 3)], piece[2]); b.pop(); }
  // 旧砖修补：朝南那面两肋之间一大片砖（每个街坊最多一栋，block8City 定）。颜色偏红，FORT 着色器看到这个颜色就画砖缝、不开窗
  if (o.brick && kind === 'slab') { const bw = Math.min(w * 0.46, 13), bx = (r[1] - 0.5) * (w - bw - 3), y0 = 4.3, y1 = Math.max(y0 + 3, q.h * 0.72), zf = d / 2 + (o.bare ? -0.13 : 0.07); for (const [u0, u1, top] of [[bx - bw / 2, bx + bw * 0.12, y1], [bx + bw * 0.12, bx + bw / 2, y0 + (y1 - y0) * 0.62]]) face(b, 'fort', F.brick, [[u0, y0, zf], [u1, y0, zf], [u1, top, zf], [u0, top, zf]], [0, 0, 1]); }
  // 屋顶角灯的小灯座：放在离塔最近的那个角上
  const lx = (T.x < cx ? x0 + 0.5 : x1 - 0.5), lz = (T.z < cz ? z0 + 0.5 : z1 - 0.5); prism(b, 'wall', F.band, rectPoly(1.0, 1.0, 0, lx, lz), f.roofY, f.roofY + 0.9, { top: shade(F.band, 1.1) }); prism(b, 'wall', F.hood, rectPoly(0.26, 0.26, 0, lx, lz), f.roofY + 0.9, f.roofY + 2.0, { top: false });
  b.pop();
  return { x: cx, z: cz, y: f.roofY, w: rw, d: rd, num: { x: cx + nx, z: cz + nz, h: hn, big: m >= 13 }, rect: [cx + x0, cz + z0, cx + x1, cz + z1], lamp: [cx + lx, f.roofY + 2.15, cz + lz], kind, zone: q.zone, tris: f.tris, q };
}

/* ---------------- 静默塔 ---------------- */
/**
 * 静默塔：广播塔改成的干扰塔（WORLD.md「静默」）。八角的三级台基，四片扶壁夹着塔身，三十米处一圈平台托着四面朝外倾的干扰板，上面是长明灯的灯室、灯罩和桅杆。全高 64 米。
 * T：{ x, z, r }。类：tower（夜里被自己的灯洗亮）、glow（灯室）。o.low：游戏里用，到灯罩为止（顶 44.8 米，和原来的灯塔一样高），不要桅杆和桅杆脚下的小干扰板。返回 { beacon: [x, y, z]（长明灯，两道光从这里出）, cable: { x, y, z, r }（电缆出线的一圈）, tris }。
 */
export function spire(b, F, T, o = {}) {
  const n0 = count(b), oct = (r, a0 = PI / 8) => Array.from({ length: 8 }, (_, i) => [Math.cos(a0 + i * PI / 4) * r, Math.sin(a0 + i * PI / 4) * r]), cls = 'tower', dk = F.towerDark, st = F.towerSteel, tw = F.tower;
  b.push(T.x, 0, T.z);
  prism(b, cls, dk, oct(T.r, 0), 0.18, 0.8, { top: shade(dk, 0.9) }); prism(b, cls, dk, oct(12.3, 0), 0.8, 2.4, { top: shade(dk, 0.95) });                // 三级台基
  prism(b, cls, tw, oct(9.4), 2.4, 13, { poly1: oct(6.0), top: shade(dk, 1.0) }); prism(b, cls, tw, oct(4.1), 13, 30.5, { poly1: oct(3.5), top: false });      // 斜收的底座、塔身
  for (let i = 0; i < 4; i++) {                                           // 扶壁：对角方向四片，下厚上薄
    b.push(0, 0, 0, PI / 4 + i * PI / 2); const t = 1.1, R0 = 11.6, R1 = 4.9, Y0 = 6.2, Y1 = 26, low = [[3, 2.4], [R0, 2.4], [R0, Y0], [R1, Y1], [3, Y1]], up = [[3, Y1], [R1, Y1], [R1, 30.5], [3, 30.5]];
    for (const s of [-1, 1]) { face(b, cls, shade(tw, 0.93), low.map(([r, y]) => [s * t, y, r]), [s, 0, 0]); face(b, cls, shade(tw, 0.93), up.map(([r, y]) => [s * t, y, r]), [s, 0, 0]); }
    face(b, cls, tw, [[-t, 2.4, R0], [t, 2.4, R0], [t, Y0, R0], [-t, Y0, R0]], [0, 0, 1]); face(b, cls, shade(tw, 1.08), [[-t, Y0, R0], [t, Y0, R0], [t, Y1, R1], [-t, Y1, R1]], [0, 0.3, 1]); face(b, cls, tw, [[-t, Y1, R1], [t, Y1, R1], [t, 30.5, R1], [-t, 30.5, R1]], [0, 0, 1]);
    for (let k = 0; k < 4; k++) { const y = 8.5 + k * 4.2, r = R0 - (y - Y0) * (R0 - R1) / (Y1 - Y0); face(b, cls, shade(dk, 0.8), [[-t - 0.02, y, r + 0.03], [t + 0.02, y, r + 0.03], [t + 0.02, y + 0.5, r - 0.14], [-t - 0.02, y + 0.5, r - 0.14]], [0, 0.3, 1]); }    // 扶壁上的横缝
    if (F.dusk) for (const y of [13.5, 15.3]) { const at = (x, v) => [x, v, R0 - (v - Y0) * (R0 - R1) / (Y1 - Y0) + 0.06]; face(b, cls, F.hazard, [at(-t, y), at(t, y + 1.27), at(t, y + 2.47), at(-t, y + 1.2)], [0, 0.3, 1]); }    // 黄昏：每片扶壁朝外的斜面上一组双道橙条（1.2 + 0.6 + 1.2，和地面夹 60 度），夹在第二、三道横缝之间
    b.pop();
  }
  prism(b, cls, dk, oct(6.7), 22.2, 23.4, { top: shade(dk, 1.05) });                                   // 电缆出线的一圈
  prism(b, cls, dk, oct(5.2), 28.9, 30.5, { poly1: oct(7.8), top: false }); prism(b, cls, dk, oct(7.8), 30.5, 32.3, { top: shade(dk, 0.85) });   // 平台
  const baffle = (y, w, h, z0, z1, th, slats) => { for (let i = 0; i < 4; i++) {                       // 干扰板：四面，朝外倾，四角留缝
    b.push(0, y, 0, i * PI / 2); const P = (x, k, back) => [x, k * h, z0 + (z1 - z0) * k - (back ? th : 0)];
    face(b, cls, st, [P(-w, 0), P(w, 0), P(w, 1), P(-w, 1)], [0, 0, 1]); face(b, cls, shade(st, 0.7), [P(-w, 0, 1), P(w, 0, 1), P(w, 1, 1), P(-w, 1, 1)], [0, 0, -1]); face(b, cls, shade(st, 1.3), [P(-w, 1), P(w, 1), P(w, 1, 1), P(-w, 1, 1)], [0, 1, 0]);
    for (const s of [-1, 1]) face(b, cls, shade(st, 0.85), [P(s * w, 0), P(s * w, 1), P(s * w, 1, 1), P(s * w, 0, 1)], [s, 0, 0]);
    for (let k = 0; k < slats; k++) { const a = 0.12 + k * 0.84 / slats, c = a + 0.42 / slats, e = w * 0.1, za = z0 + (z1 - z0) * a, zc = z0 + (z1 - z0) * c; face(b, cls, F.dusk ? shade(st, 1.6) : shade(tw, 0.9), [[-w + e, a * h, za + 0.05], [w - e, a * h, za + 0.05], [w - e, c * h, zc + 0.5], [-w + e, c * h, zc + 0.5]], [0, 0.4, 1]); face(b, cls, shade(st, 0.5), [[-w + e, c * h, zc + 0.5], [w - e, c * h, zc + 0.5], [w - e, c * h + 0.25, zc + 0.07], [-w + e, c * h + 0.25, zc + 0.07]], [0, 1, 0.2]); }
    b.pop(); } };
  baffle(32.3, 4.7, 8.6, 6.0, 8.7, 1.2, 4);
  prism(b, cls, tw, rectPoly(5.4, 5.4), 32.3, 37.6, { poly1: rectPoly(4.6, 4.6), top: false }); prism(b, cls, dk, oct(3.9), 37.6, 38.5, { top: shade(dk, 0.9) });
  prism(b, 'glow', F.beacon, oct(2.3), 38.5, 42.7, { top: false });                                                       // 长明灯
  for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; prism(b, cls, st, rectPoly(0.5, 0.5, 0, Math.cos(a) * 3.1, Math.sin(a) * 3.1), 38.5, 42.7, { top: false }); }
  prism(b, cls, st, oct(4.6), 42.7, 43.1, { top: false }); prism(b, cls, st, oct(4.6), 43.1, o.low ? 44.8 : 46, { poly1: oct(1.5), cols: [st, shade(st, 1.2)], top: shade(st, 1.3) });      // 灯罩
  if (!o.low) baffle(47.2, 1.7, 3.4, 1.5, 2.9, 0.5, 2);                                                                                // 桅杆脚下的第二层小干扰板
  if (!o.low) prism(b, cls, st, rectPoly(1.0, 1.0), 46, 64, { poly1: rectPoly(0.3, 0.3), top: shade(st, 1.3) });                      // 桅杆和四层横担
  if (!o.low) for (const [y, l] of [[52.6, 9.4], [56.2, 6.8], [59.4, 4.6], [62, 2.6]]) { prism(b, cls, st, rectPoly(l, 0.36), y, y + 0.4, { top: shade(st, 1.3) }); prism(b, cls, st, rectPoly(0.36, l * 0.6), y + 0.9, y + 1.3, { top: shade(st, 1.3) }); }
  b.pop();
  return { beacon: [T.x, 40.6, T.z], cable: { x: T.x, y: 23.1, z: T.z, r: 6.5 }, tris: count(b) - n0 };
}
const count = b => { let n = 0; for (const k in b.parts) n += b.parts[k].p.length; return n / 9; };

/* ---------------- 街上的东西 ---------------- */
/** 枯树：被围两年，树砍了烧了。一根斜干加三根光秃的枝，24 个三角形；stump = true 时只剩树桩，8 个。全在 'soft'（颜色是 P.trunk，props.js 靠它认树），没有叶子。 */
export function tree(b, P, F, R, x, z, s = 1, stump = false) {
  const sq = (w, px, pz) => rectPoly(w, w, 0, px, pz), col = shade(P.trunk, 0.8);
  if (stump) { prism(b, 'soft', col, sq(0.7 * s, x, z), 0, 0.55 * s, { poly1: sq(0.56 * s, x, z), top: shade(P.trunk, 1.5) }); return; }
  const lx = R.range(-.5, .5) * s, lz = R.range(-.5, .5) * s, h = R.range(3.2, 4.4) * s; prism(b, 'soft', col, sq(0.5 * s, x, z), 0, h, { poly1: sq(0.26 * s, x + lx, z + lz), top: false });
  for (let i = 0, a0 = R() * 6.28; i < 3; i++) { const a = a0 + i * 2.1 + R.range(-.4, .4), t = 0.55 + i * 0.2, l = R.range(1.6, 2.6) * s, bx = x + lx * t, bz = z + lz * t; prism(b, 'soft', col, sq(0.2 * s, bx, bz), h * t, h * t + l * 0.8, { poly1: sq(0.07 * s, bx + Math.cos(a) * l * 0.6, bz + Math.sin(a) * l * 0.6), top: false }); }
}
/** 停着的车（实例化用）：车身、车舱、底下一圈暗边，全在 'metal' 一个类里；车身是白的，颜色由实例给，窗和底边本来就暗。28 个三角形。 */
export function parkedCar(b) {
  prism(b, 'metal', '#ffffff', rectPoly(1.85, 4.3), 0.32, 0.98, { top: '#ffffff' }); prism(b, 'metal', '#10161c', rectPoly(1.72, 2.5, 0, 0, -0.25), 0.98, 1.56, { poly1: rectPoly(1.44, 1.9, 0, 0, -0.25), top: '#ffffff' }); prism(b, 'metal', '#141416', rectPoly(1.9, 4.36), 0.08, 0.32, { top: false });
}
/** 封路的集装箱：两层，颜色压成灰。x、z：路口；side = 1 时路是东西向。 */
export function containers(b, F, R, x, z, side) { for (let i = -3; i <= 3; i++) for (let k = 0; k < (Math.abs(i) < 2 ? 2 : 1); k++) { b.push(x + (side ? 0 : i * 2.7), k * 2.6, z + (side ? i * 2.7 : 0), R.range(-.05, .05)); const c = R.pick(F.crate); prism(b, 'wall', c, rectPoly(side ? 6.1 : 2.6, side ? 2.6 : 6.1), 0, 2.5, { top: shade(c, 0.8) }); b.pop(); } }
/** 水泥板围墙，从 (x0, z0) 到 (x1, z1)，每 6 米一根墩子。 */
export function wallRun(b, F, x0, z0, x1, z1) { const len = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0); b.push((x0 + x1) / 2, 0, (z0 + z1) / 2, a); prism(b, 'wall', F.band, rectPoly(0.34, len), 0, 2.5, { top: shade(F.band, 0.8) }); for (let i = 0, n = Math.max(1, Math.round(len / 6)); i <= n; i++) prism(b, 'wall', F.rib, rectPoly(0.6, 0.6, 0, 0, -len / 2 + len * i / n), 0, 2.9, { top: shade(F.rib, 0.9) }); b.pop(); }

/* ---------------- 地面 ---------------- */
const nearRoad = (v, roads, pad) => roads.some(([c, w]) => Math.abs(v - c) < w + pad);
/** 路面、人行道、运河和桥。车道线很少、很旧（只有两条大道中间有一道虚线），斑马线只在大道的路口（STYLE §4）。P：游戏的调色板（asphalt、side、curb、paving、concrete、trim、water）。 */
export function ground(b, L, P, F, lamps, zoneOf) {
  const { RV, RH, BX, BZ, CANAL, EDGE } = L, lane = F.boneDim, y = 0.022, quad = (x0, z0, x1, z1) => face(b, 'ground', lane, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], [0, 1, 0]);
  b.box('ground', P.asphalt, 0, -0.5, (CANAL[0] - 400) / 2, 800, 0.5, CANAL[0] + 400); b.box('ground', P.asphalt, 0, -0.5, (CANAL[1] + 400) / 2, 800, 0.5, 400 - CANAL[1]);
  face(b, 'water', F.day ? P.water : '#1c2c34', [[-400, -2.8, CANAL[0]], [400, -2.8, CANAL[0]], [400, -2.8, CANAL[1]], [-400, -2.8, CANAL[1]]], [0, 1, 0]);
  const quay = []; { let a = -400; for (const q of L.BRIDGES) { quay.push([a, q.x - q.half]); a = q.x + q.half; } quay.push([a, 400]); }
  for (const z of CANAL) { b.box('wall', P.concrete, 0, -3.2, z, 800, 3.4, 0.8); for (const [x0, x1] of quay) b.box('wall', P.trim, (x0 + x1) / 2, 0.2, z, x1 - x0, 0.75, 0.5); }
  for (const [x0, x1] of BX) for (const [z0, z1] of BZ) { const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, plaza = L.zoneAt(cx, cz) === L.CORE_ZONE; prism(b, 'ground', P.curb, rectPoly(w, d, 0, cx, cz), 0, 0.17, { top: P.curb }); face(b, 'ground', plaza ? P.paving : P.side, rectPoly(w - 0.5, d - 0.5, 0, cx, cz).map(p => [p[0], 0.19, p[1]]), [0, 1, 0]); }
  for (const [c, w] of RV) if (w > 8) for (let z = -EDGE - 90; z < 112; z += 12) if (!nearRoad(z, RH, 8) && Math.abs(z - L.TOWER.z) > 30) quad(c - 0.11, z - 1.6, c + 0.11, z + 1.6);
  for (const [c, w] of RH) if (w > 8) for (let x = -EDGE - 90; x < EDGE + 90; x += 12) if (!nearRoad(x, RV, 8) && Math.abs(x - L.TOWER.x) > 30) quad(x - 1.6, c - 0.11, x + 1.6, c + 0.11);
  for (const [vx, vw] of RV) for (const [hz, hw] of RH) { if (vw > 8 === hw > 8) continue; for (const s of [-1, 1]) if (vw > 8) for (let i = -hw + 1; i < hw; i += 1.3) quad(vx + s * (vw + 2) - 1.2, hz + i - 0.25, vx + s * (vw + 2) + 1.2, hz + i + 0.25); else for (let i = -vw + 1; i < vw; i += 1.3) quad(vx + i - 0.25, hz + s * (hw + 2) - 1.2, vx + i + 0.25, hz + s * (hw + 2) + 1.2); }
  for (const { x, half } of L.BRIDGES) { const z = (CANAL[0] + CANAL[1]) / 2, w = CANAL[1] - CANAL[0]; b.box('ground', P.asphalt, x, -0.6, z, half * 2 + 1, 0.65, w + 2);
    for (const s of [-1, 1]) { b.box('wall', P.trim, x + s * (half + 0.3), 0, z, 0.6, 1.1, w + 3); b.box('wall', P.concrete, x, -3, z + s * 5, half * 2, 2.5, 1.6); for (const q of CANAL) { const px = x + s * (half + 0.3); prism(b, 'wall', F.rib, rectPoly(1.3, 1.3, 0, px, q), 0, 2.5, { top: false }); prism(b, 'wall', F.hood, rectPoly(1.7, 1.7, 0, px, q), 3.3, 3.5, { poly1: rectPoly(0.5, 0.5, 0, px, q), top: false }); prism(b, 'glow', P.lamp, rectPoly(0.8, 0.8, 0, px, q), 2.5, 3.3, { top: false }); lamps.push({ p: [px, 3, q], circ: zoneOf(x + s * 3, q) }); } } }
}

/* ---------------- 整座街区 ---------------- */
/**
 * 把第八街区的静态模型全部加进 b。L：layout；P：游戏的调色板（夜 STYLES.A.pal，昼 DAYPAL）；F：palette(day)；R：随机数；zoneOf(x, z)：这一点归哪条电路（world.js 的 zoneCirc）。
 * o（游戏里用，C-105）：bare 屋顶不放大件（由 city-dress.js 放）；low 塔不要桅杆；gone(x, z) 街区外的这一块已经烧平了；outside 收下还立着的外面的楼。
 * 返回 { lamps: [{ p, circ, foot? }]（路灯，给 bakeLights / lampCones）, roofs（每栋楼的屋面数据）, beacon, cable（塔上的出线圈）, hubs（杆塔顶）, cars: [{ x, z, ry }], prints（白昼烘地面用的占地）, walls: [{ gate, x, y, z, n, h }]（关口山墙上写字的位置）, tris: { 各部分的三角形数 } }。
 */
export function block8City(b, L, P, F, R, zoneOf, o = {}) {
  const { RV, RH, BX, BZ, EDGE, GATES, TOWER: T } = L, lamps = [], cars = [], prints = [], tris = {}, tick = (k, n0) => { tris[k] = (tris[k] ?? 0) + count(b) - n0; return count(b); }; let n = count(b);
  ground(b, L, P, F, lamps, zoneOf); n = tick('ground', n);
  // 关口两侧的山墙：离关口最近、夹着那条路的两栋楼，朝南的那面不排竖肋，留给大字
  const gable = new Map(); for (const g of GATES) for (const s of [-1, 1]) { let best = null, bd = 90; for (const q of L.buildings) { const cx = (q.x0 + q.x1) / 2, cz = (q.z0 + q.z1) / 2, side = (cx - g.x) * -g.d[1] + (cz - g.z) * g.d[0], along = -((cx - g.x) * g.d[0] + (cz - g.z) * g.d[1]), dd = Math.abs(along) + Math.abs(Math.abs(side) - g.half - 12); if (side * s > 0 && Math.abs(side) < g.half + 40 && along > -30 && dd < bd && q.x1 - q.x0 >= 10 && !gable.has(q.id) && !L.buildings.some(o => o !== q && o.x0 < q.x1 - 1 && o.x1 > q.x0 + 1 && o.z0 >= q.z1 - 1 && o.z0 - q.z1 < 16)) { bd = dd; best = q; } } if (best && !gable.has(best.id)) gable.set(best.id, { g, s }); }
  const bricked = new Set(), roofs = L.buildings.map(q => { prints.push([q.x0, q.x1, q.z0, q.z1]); const brick = !bricked.has(q.zone) && q.kind !== 'hospital' && q.floors > 3 && q.floors < 8 && q.x1 - q.x0 >= 14 && !gable.has(q.id) && R() < 0.5; const r = house(b, F, R, q, T, { brick, bare: o.bare }); if (brick && r.kind === 'slab') bricked.add(q.zone); return r; }); n = tick('buildings', n);
  const walls = []; for (const r of roofs) { const gs = gable.get(r.q.id); if (!gs) continue; const g = gs.g; const q = r.q, top = Math.min(q.h, r.kind === 'step' ? q.h * 0.58 : q.h) - 0.4, lo = r.kind === 'bunker' ? 1.2 : 4.4, w = q.x1 - q.x0; walls.push({ gate: g, s: gs.s, x: r.x, y: (top + lo) / 2 + 0.3, z: q.z1 - (r.kind === 'bunker' ? Math.min(1.5, q.h * 0.14) * ((top + lo) / 2 + 0.3) / q.h : r.kind === 'keep' ? 1.1 : r.kind === 'step' ? 0.8 : 0.9) + 0.06, h: Math.min(top - lo - 1, w * 0.5, 10), slope: r.kind === 'bunker' ? Math.min(1.5, q.h * 0.14) / q.h : 0 }); }
  { const { x, z, r } = L.helipad; b.add('ground', 'cyl', P.pad ?? (F.day ? '#8d8a80' : '#55585a'), x, 0.2, z, r * 2, 0.06, r * 2); }
  { let i = 0; for (const p of L.props) if (p.type === 'tree') { const k = i++ % 7; if (k === 0 || k === 3) tree(b, P, F, R, p.x, p.z, p.s ?? 1, k === 3); } }   // 七棵里留一棵枯树、一个树桩 n = tick('trees', n);
  for (const q of L.lots) for (let k = 0; k * 3 + 3 < q.x1 - q.x0; k++) if (R() < 0.8) cars.push({ x: q.x0 + 2 + k * 3, z: (q.z0 + q.z1) / 2 + (k % 2 ? 5 : -5), ry: k % 2 ? 0 : PI });
  const parked = cars.length;
  for (let i = 0; i < 150 && cars.length < 100; i++) { const v = R() < 0.5, [c, w] = R.pick(v ? RV : RH), t = R.range(-176, v ? 106 : 176), o = R.pick([-1, 1]) * (w - 1.2); if (nearRoad(t, v ? RH : RV, 7) || GATES.some(g => Math.hypot((v ? c : t) - g.x, (v ? t : c) - g.z) < 34)) continue; const x = v ? c + o : t, z = v ? t : c + o; if (Math.hypot(x - T.x, z - T.z) < 30 || cars.some(q => Math.hypot(q.x - x, q.z - z) < 6)) continue; cars.push({ x, z, ry: (v ? 0 : PI / 2) + R.range(-.1, .1) }); }
  for (const q of cars.slice(parked)) for (const d of L.depots) { const dx = q.x - d.x, dz = q.z - d.z; if (d.air || Math.hypot(dx, dz) > 11) continue; if (Math.abs(Math.sin(q.ry)) > 0.7) q.x = d.x + Math.sign(dx) * Math.sqrt(121 - dz * dz); else q.z = d.z + Math.sign(dz) * Math.sqrt(121 - dx * dx); }       // 路边的车不压补给点的线，沿着路挪开（ART-486）
  // 街区外：越过防线就是黑的方块，只有顶和四面；留出通向关口的路
  const up3 = v => Math.ceil(v / 3) * 3, dn3 = v => Math.floor(v / 3) * 3, cols = [[-400, -330], [-320, -270], [-260, -211], ...BX.map(([a, c]) => [a + 5, c - 5]), [211, 260], [270, 320], [330, 400]], rows = [[-400, -340], [-330, -275], [-265, -211], ...BZ.slice(0, 4).map(([a, c]) => [a + 5, c - 5]), [84, 111], [152, 205], [215, 270], [280, 340]];
  for (const [x0, x1] of cols) for (const [z0, z1] of rows) {
    if (x0 > -EDGE - 1 && x1 < EDGE + 1 && z0 > -EDGE - 1 && z1 < 116) continue; const side = Math.abs((x0 + x1) / 2) > EDGE && z0 > -200 && z0 < 116;
    for (let x = up3(x0); x < x1 - 9;) { let w = 12 + Math.floor(R() * 6) * 3; if (x1 - x - w < 12) w = dn3(x1) - x; const cut = z1 - z0 > 42 && R() < 0.7 ? up3(z0 + (z1 - z0) * R.range(0.35, 0.65)) : 0;
      for (const [a, c] of cut ? [[up3(z0), cut - 3], [cut + 3, dn3(z1)]] : [[up3(z0), dn3(z1)]]) if (R() < 0.9) { const back = Math.floor(R() * 3) * 3, floors = F.day ? 1 + (R() < 0.3) : z0 > 140 ? 1 + Math.floor(R() * 2) : side ? 1 + Math.floor(R() * 3) : 2 + Math.floor(R() * R() * 7), a2 = a + (R() < 0.5 ? back : 0); if (w >= 6 && c - a2 >= 6) { if (o.gone?.(x, c, w, a2)) continue; o.outside?.push({ x0: x, x1: x + w, z0: a2, z1: c }); prism(b, 'far', shade(F.far, 0.8 + R() * 0.4), [[x, a2], [x + w, a2], [x + w, c], [x, c]], 0, floors * 3.2, { top: shade(F.far, 0.7) }); if (F.day) prints.push([x, x + w, a2, c]); } }
      x += w + (R() < 0.35 ? 6 : 3); } }
  n = tick('far', n);
  const tower = spire(b, F, T, o); n = tick('tower', n);
  const hubs = o.bare ? [] : [[38, 13], [38, -13], [-38, 13], [-38, -13]].map(([dx, dz]) => { pylon(b, F, T.x + dx, T.z + dz, dz > 0 ? 0.33 : -0.33, 16.5); return { x: T.x + dx, y: 16.6, z: T.z + dz }; });
  for (const p of L.props) if (p.type === 'lamp') { const out = []; lampShrine(b, { post: F.post, hood: F.hood, lamp: P.lamp }, p.x, p.z, p.ry, true, out); lamps.push({ p: out[0], circ: zoneOf(p.x, p.z), foot: [p.x, p.z] }); }
  for (const [x, z, side] of L.BLOCKED) containers(b, F, R, x, z, side); for (const [x0, z0, x1, z1] of L.fences) wallRun(b, F, x0, z0, x1, z1); n = tick('street', n);
  return { lamps, roofs, beacon: tower.beacon, cable: tower.cable, hubs, cars, prints, walls, tris };
}

/* ---------------- 大字 ---------------- */
/**
 * 第八街区的全部标记，加进 marks（style-marks.js 的 Marks）。city：block8City 的返回值。
 * 关口：路面上竖着写「北」和关口号（字头朝外，从城里走向关口时是正的）、内侧一道斜纹；路障外 50 / 100 / 150 米各一条横线和数字；两侧山墙上一个大数字。
 * 塔：周围一圈常用句。屋顶：街坊号。配电箱旁：街坊号和细线框。停机坪：H。贴片总数 ≤ 400。
 */
export function block8Marks(marks, L, city, groundY = () => 0) {
  const { GATES, TOWER: T } = L, two = n => String(n).padStart(2, '0'), Y = 0.035;
  for (const g of GATES) {
    const [dx, dz] = g.d, F = { ...flatTo(dx, dz), layer: LAYER.road }, at = (k, s = 0) => [g.x + dx * k - dz * s, Y, g.z + dz * k + dx * s], h = g.half > 8 ? 10 : 7.4;
    marks.text(SIDE[g.side], at(-11 - h / 2), { ...F, h, wear: 0.55 }).text(String(g.id), at(-11 - h * 1.62), { ...F, h: h * 0.92, num: 1, wear: 0.55 });
    marks.hazard(at(-4.6), g.half * 2 - 1, 1.8, 1.0, { ...F, wear: 0.4 });
    for (const m of [50, 100, 150]) { const Fm = m > 50 ? { ...F, layer: LAYER.roof } : F; marks.bar(at(m), g.half * 2 - 0.6, 0.7, { ...Fm, wear: 0.5 }).text(String(m), at(m - 4), { ...Fm, h: 5, num: 1, wear: 0.5 }); }   // 100、150 在灯照不到的地方，用屋顶那一层的微光，夜里隐约看得见
  }
  for (const w of city.walls) if (w.h > 3) { const l = Math.hypot(1, w.slope); marks.text(w.s < 0 ? SIDE[w.gate.side] : String(w.gate.id), [w.x, w.y, w.z], { right: [1, 0, 0], up: [0, 1 / l, -w.slope / l], n: [0, w.slope / l, 1 / l], h: w.h, num: w.s < 0 ? 0 : 1, layer: LAYER.wall, wear: 0.35 }); }
  marks.ring('灯亮着的地方是我们的 中枢 08 灯亮着的地方是我们的 中枢 08 ', [T.x, Y + 0.19, T.z], 20.4, { h: 3.2, gap: 0.86, start: PI * 1.5, layer: LAYER.road, wear: 0.3 });
  const top = new Map(); for (const r of city.roofs) { const o = top.get(r.zone); if (!o || r.w * r.d > o.w * o.d) top.set(r.zone, r); }                  // 屋面够大的才写号；每个街坊最大的那个屋面一定写
  for (const r of city.roofs) if (top.get(r.zone) === r) marks.text(two(r.zone + 1), [r.num.x, r.y + 0.04, r.num.z], { ...flat(0), h: r.num.h, num: 1, track: 0.02, layer: LAYER.roof, wear: 0.45 });
  for (const z of L.zones) { const [x, zz] = z.relay, sx = x > (z.rect[0] + z.rect[2]) / 2 ? -1 : 1, P = [x + sx * 3.6, groundY(x, zz) + 0.03, zz]; marks.text(two(z.id + 1), P, { ...flat(0), h: 1.9, num: 1, layer: LAYER.road, wear: 0.2 }).frame(P, 4.2, 2.9, 0.16, { ...flat(0), layer: LAYER.road, wear: 0.2 }); }
  for (const r of city.roofs) if (r.q.kind === 'hospital') { const mx = 2 * r.x - r.num.x, mz = 2 * r.z - r.num.z, far = Math.hypot(mx - r.num.x, mz - r.num.z) > r.num.h * 1.6, cx = far ? mx : r.x + (r.w >= r.d ? r.w * 0.3 : 0), cz = far ? mz : r.z + (r.w >= r.d ? 0 : r.d * 0.3), s = Math.min(r.w, r.d) * 0.42, o = { ...flat(0), layer: LAYER.roof, wear: 0.4 }; marks.bar([cx, r.y + 0.04, cz], s, s * 0.3, o).bar([cx, r.y + 0.04, cz], s * 0.3, s, o); }   // 医院屋顶的白十字（通用的医疗记号，不是商标）
  { const { x, z, r } = L.helipad; marks.text('H', [x, 0.3, z], { ...flat(0), h: r * 0.9, num: 1, layer: LAYER.road, wear: 0.3 }).frame([x, 0.3, z], r * 1.3, r * 1.3, 0.4, { ...flat(0), layer: LAYER.road, wear: 0.3 }); }
  return marks;
}

/* ---------------- 电缆 ---------------- */
/** 第八街区的电缆怎么走：塔 → 四座杆塔 → 沿楼角 → 每个街坊的配电箱。返回 planCables 的结果。relayY：配电箱灯的高度。 */
export function block8Cables(L, city, relayY = 5.3) {
  const { BX, BZ, TOWER: T } = L, anchors = [], inBlock = (x, z) => BX.some(([a, c]) => x > a && x < c) && BZ.some(([a, c]) => z > a && z < c);
  for (const r of city.roofs) { const q = r.q, y = Math.min(q.h, 12) + (q.h <= 12.5 ? 1.1 : 0), in_ = r.kind === 'bunker' ? 1.6 : 0.95, xs = [q.x0 + in_, q.x1 - in_], zs = [q.z0 + in_, q.z1 - in_]; if (q.x1 - q.x0 > 30) xs.splice(1, 0, (q.x0 + q.x1) / 2); if (q.z1 - q.z0 > 30) zs.splice(1, 0, (q.z0 + q.z1) / 2); for (const x of xs) for (const z of zs) if (x === xs[0] || x === xs[xs.length - 1] || z === zs[0] || z === zs[zs.length - 1]) anchors.push({ x, y, z }); }
  const hit = (a, b, q, m) => { let t0 = 0, t1 = 1; for (const [p, d, lo, hi] of [[a.x, b.x - a.x, q.x0 + m, q.x1 - m], [a.z, b.z - a.z, q.z0 + m, q.z1 - m]]) { if (Math.abs(d) < 1e-9) { if (p <= lo || p >= hi) return false; continue; } let u = (lo - p) / d, v = (hi - p) / d; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 >= t1) return false; } return true; };
  const blocked = (a, b) => { const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2; if (Math.hypot(mx - T.x, mz - T.z) < 30) return !(a.kind === 1 || b.kind === 1) || Math.hypot(mx - T.x, mz - T.z) < 22; for (const q of L.buildings) if (hit(a, b, q, 1.5)) return true; return false; };
  const weight = (a, b) => { const dx = Math.abs(b.x - a.x), dz = Math.abs(b.z - a.z), l = Math.hypot(dx, dz) || 1, diag = 2 * dx * dz / (l * l); return (inBlock((a.x + b.x) / 2, (a.z + b.z) / 2) ? 1 : 1.5) * (1 + 0.7 * diag); };
  const plan = planCables({ tower: city.cable, hubs: city.hubs, relays: L.zones.map(z => ({ x: z.relay[0] + 0.95, y: relayY, z: z.relay[1] - 0.05, zone: z.id })), anchors, maxSpan: 34, blocked, weight });
  for (const s of plan.spans) if (s.a[0] === city.cable.x && s.a[2] === city.cable.z) { const dx = s.b[0] - s.a[0], dz = s.b[2] - s.a[2], l = Math.hypot(dx, dz); s.a = [s.a[0] + dx / l * city.cable.r, s.a[1], s.a[2] + dz / l * city.cable.r]; }
  return plan;
}

/* ---------------- 装甲墙和闸墩（黄昏小样，C-169；尺寸出自 docs/for-review/findings/2026-12-29-art-block8-v1.md 第五节） ---------------- */
// 对局镜头朝北俯视：只看得见朝南的面和顶面，所以朝北的面一律不做；「斜」做在轮廓上（墩和扶垛四面往里收，墙的断头也收）。
const LEAN = Math.tan(25 * PI / 180), SLASH = 1 / Math.tan(60 * PI / 180);
/** 把凸多边形 poly（[[u, v], ...]）切到 A*u + B*v <= C 的一侧。 */
const clip = (poly, A, B, C0) => { const out = []; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], dp = A * p[0] + B * p[1] - C0, dq = A * q[0] + B * q[1] - C0; if (dp <= 0) out.push(p); if (dp * dq < 0) { const t = dp / (dp - dq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } } return out; };
/** 一道斜条：面上的坐标 u（沿墙）、v（从脚往上）。从 (u, v0) 起宽 w，升到 v1，一路往右斜（从朝南那面看是左下到右上，和地面夹 60 度）。at(u, v)：面上一点的世界坐标（已经抬离面一点）。cut：把条切在面里的几条边 [A, B, C]。 */
function slash(b, col, at, hint, u, w, v0, v1, cut = []) { let poly = [[u + v0 * SLASH, v0], [u + w + v0 * SLASH, v0], [u + w + v1 * SLASH, v1], [u + v1 * SLASH, v1]]; for (const [A, B, C0] of cut) poly = clip(poly, A, B, C0); if (poly.length >= 3) face(b, 'wall', col, poly.map(([p, q]) => at(p, q)), hint); }
/**
 * 一段斜装甲墙，沿 x 从 x0 到 x1；zn 是朝北那一面（竖直，不做）。高 5 米，墙顶走道 0.9 米，朝南的一面往后倒 25 度，墙脚宽约 3.2 米。
 * o.open0 / open1：这一头是断头（路从这里过），也往里收。每 12 米一个四面收的扶垛，比墙高一点；每 o.every 跨（默认 3，就是 36 米）一组双道工业橙斜条（1.2 + 0.6 + 1.2），从墙脚刷到墙顶、翻过走道。o.h：墙高，默认 5 米。
 */
export function armorWall(b, F, x0, x1, zn, o = {}) {
  const h = o.h ?? 5, top = 0.9, run = h * LEAN, zt = zn + top, zf = zt + run, e0 = o.open0 ? run : 0, e1 = o.open1 ? run : 0, sl = Math.hypot(h, run), ny = run / sl, nz = h / sl;
  for (let i = 0, n = Math.max(1, Math.ceil((x1 - x0) / 48)); i < n; i++) {      // 一面最长 48 米：横跨半张图的三角形在 strips.js 里要单独一次绘制
    const a = x0 + (x1 - x0) * i / n, c = x0 + (x1 - x0) * (i + 1) / n, a1 = i ? a : a + e0, c1 = i < n - 1 ? c : c - e1;
    face(b, 'wall', F.armor, [[a, 0, zf], [c, 0, zf], [c1, h, zt], [a1, h, zt]], [0, ny, nz]);
    face(b, 'wall', F.armorTop, [[a1, h, zt], [c1, h, zt], [c1, h, zn], [a1, h, zn]], [0, 1, 0]);
  }
  if (o.open0) face(b, 'wall', F.armor, [[x0, 0, zn], [x0, 0, zf], [x0 + e0, h, zt], [x0 + e0, h, zn]], [-1, 0.4, 0]);
  if (o.open1) face(b, 'wall', F.armor, [[x1, 0, zf], [x1, 0, zn], [x1 - e1, h, zn], [x1 - e1, h, zt]], [1, 0.4, 0]);
  const every = o.every ?? 3, hb = h + 0.7, zb = zf + 0.9 * h / 5, zc = zt + 0.45, onSlope = (u, v) => [u, v * nz + ny * 0.05, zf - v * ny + nz * 0.05], onTop = (u, v) => [u, h + 0.05, zt - (v - sl)];
  let bay = 0; for (let c = x0 + (o.first ?? 6); c < x1 - 3; c += 12, bay++) {
    face(b, 'wall', F.armor, [[c - 1.5, 0, zb], [c + 1.5, 0, zb], [c + 0.75, hb, zc], [c - 0.75, hb, zc]], [0, 0.3, 1]);
    face(b, 'wall', F.armor, [[c - 1.5, 0, zn], [c - 1.5, 0, zb], [c - 0.75, hb, zc], [c - 0.75, hb, zn]], [-1, 0.2, 0]); face(b, 'wall', F.armor, [[c + 1.5, 0, zb], [c + 1.5, 0, zn], [c + 0.75, hb, zn], [c + 0.75, hb, zc]], [1, 0.2, 0]);
    face(b, 'wall', F.armorTop, [[c - 0.75, hb, zc], [c + 0.75, hb, zc], [c + 0.75, hb, zn], [c - 0.75, hb, zn]], [0, 1, 0]);
    if (bay % every === (o.phase ?? 0) % every && c + 10.5 < x1 - e1) for (const u of [c + 2, c + 3.8]) { slash(b, F.hazard, onSlope, [0, ny, nz], u, 1.2, 0, sl); slash(b, F.hazard, onTop, [0, 1, 0], u, 1.2, sl, sl + top); }
  }
}
/**
 * 闸墩：四面往里收的台体。底 6.0 × 4.2，顶 3.0 × 1.8，高 6.5 米（o.s 整体缩放，比例不变）。(x, z)：底的中心。朝南的面是顶比底 1 比 2 的梯形，六成高处一道横缝。
 * o.stripes：朝南的面刷双道橙条（0.9 + 0.45 + 0.9），只给西边那个墩。返回朝南那个面的数据，给编号用：{ at(u, v), up, n, len }。
 */
export function gatePier(b, F, x, z, o = {}) {
  const s = o.s ?? 1, W = 6 * s, D = 4.2 * s, w = 3 * s, d = 1.8 * s, h = 6.5 * s, back = (D - d) / 2, fl = Math.hypot(h, back), ny = back / fl, nz = h / fl, k = (W - w) / 2 / fl, edges = [[1, k, W / 2], [-1, k, W / 2]];
  prism(b, 'wall', F.armor, rectPoly(W, D, 0, x, z), 0, h, { poly1: rectPoly(w, d, 0, x, z), top: F.armorTop, skip: i => i === 0 });
  const at = (u, v, lift = 0.05) => [x + u, v * nz + ny * lift, z + D / 2 - v * ny + nz * lift], hint = [0, ny, nz];
  face(b, 'wall', F.armorSeam, clipAll([[-W, fl * 0.6], [W, fl * 0.6], [W, fl * 0.6 + 0.15 * s], [-W, fl * 0.6 + 0.15 * s]], edges).map(([p, q]) => at(p, q, 0.03)), hint);
  if (o.stripes) for (const u of [-W / 2 + 0.55 * s, -W / 2 + 1.9 * s]) slash(b, F.hazard, at, hint, u, 0.9 * s, 0, fl, edges);
  return { at, up: [0, nz, -ny], n: hint, len: fl };
}
const clipAll = (poly, cut) => { for (const [A, B, C0] of cut) poly = clip(poly, A, B, C0); return poly; };
/**
 * 四面的装甲墙和十个闸的闸墩（C-183；北面那一段是 C-169 的小样）。墙立在街区边缘外 15 米：北、东、西在最外一排楼的外面，南面在运河南岸的桥头（z 从 CANAL[1] + 6 起）。
 * 那里除了通向关口的路以外没有人能走：按 L.grid.walk 一格一格查，可走的格子留出来，墙和墩一格也不占（返回的 prints 是占地，tools 里查过）。
 * 北、东、西高 5 米，朝里的一面是斜的；北墙每 36 米一组橙条（C-169 评审过的样子，不动），另外三面每 24 米一组（闸口图里只看得见两三组，36 米时橙色到不了 0.3%）；南墙在小队和镜头之间，高 2.8 米（扶垛 3.5，闸墩 3.25），斜面朝外，也就是朝镜头。东西墙到运河北岸为止，断头往里收；运河从墙的缺口流出去。
 * 路从墙里穿过的每一处两侧各一个闸墩，都朝南（镜头看得见的那一面）：一个刷双道橙条，一个写闸号。返回 { piers: [{ x, z, gate, s, face? }]（face：写号的那一面，gatePier 的返回值）, prints: [[x0, x1, z0, z1]], tris }。
 */
export function armorRing(b, L, F) {
  const n0 = count(b), E = L.EDGE + 15, ZS = L.CANAL[1] + 6, CELL = L.size / L.grid.n, G = Math.ceil((E + 1) / CELL) * CELL, ZN = Math.floor(L.CANAL[0] / CELL) * CELL, piers = [], prints = [];
  // 每一面：to(u, w) 把「沿墙 u、从墙的外皮往斜面那边 w」换成世界坐标；ry 是 Builder 里同一个变换的转角
  const SIDES = [
    { side: 'N', u0: -G, u1: G, h: 5, s: 1, o: [0, -E], ry: 0, to: (u, w) => [u, -E + w] },
    { side: 'S', u0: -G, u1: G, h: 2.8, s: 0.5, every: 2, o: [0, ZS], ry: 0, to: (u, w) => [u, ZS + w] },
    { side: 'E', u0: -G, u1: ZN, h: 5, s: 1, every: 2, o: [E, 0], ry: -PI / 2, to: (u, w) => [E - w, u], end1: true },
    { side: 'W', u0: -ZN, u1: G, h: 5, s: 1, every: 2, o: [-E, 0], ry: PI / 2, to: (u, w) => [-E + w, -u], end0: true },
  ];
  for (const S of SIDES) {
    const ns = S.ry === 0, deep = 0.9 + S.h * LEAN + 0.9 * S.h / 5, walk = u => [0.5, deep - 0.1].some(w => L.grid.walk[L.cellOf(...S.to(u, w))]), runs = [], along = (ns ? 3.6 : 2.7) * S.s, in_ = (ns ? 2.0 : 2.9) * S.s;
    let a = null; for (let u = S.u0; u <= S.u1; u += CELL) { const solid = u < S.u1 && !walk(u + CELL / 2); if (solid && a === null) a = u; if (!solid && a !== null) { runs.push([a, u]); a = null; } }
    for (const [i, [ua, ub]] of runs.entries()) {
      const gate0 = i > 0, gate1 = i < runs.length - 1, pier = (u, stripes) => { const [x, z] = S.to(u, in_), [gx, gz] = S.to(stripes ? ub + (runs[i + 1][0] - ub) / 2 : ua - (ua - runs[i - 1][1]) / 2, 0), gate = L.GATES.filter(g => g.side === S.side).sort((p, q) => Math.hypot(p.x - gx, p.z - gz) - Math.hypot(q.x - gx, q.z - gz))[0], face = gatePier(b, F, x, z, { s: S.s, stripes }); piers.push({ x, z, gate, s: S.s, face: stripes ? null : face }); prints.push([x - 3 * S.s, x + 3 * S.s, z - 2.1 * S.s, z + 2.1 * S.s]); };
      if (gate0) pier(ua + along, false); if (gate1) pier(ub - along, true);
      const w0 = gate0 ? ua + along : ua + (S.end0 ? 0.6 : 0), w1 = gate1 ? ub - along : ub - (S.end1 ? 0.6 : 0), [p, q] = [S.to(w0, 0), S.to(w1, deep)]; prints.push([Math.min(p[0], q[0]), Math.max(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[1], q[1])]);
      b.push(S.o[0], 0, S.o[1], S.ry); armorWall(b, F, w0, w1, 0, { h: S.h, every: S.every, open0: !gate0 && !!S.end0, open1: !gate1 && !!S.end1, first: gate0 ? 9.4 : 6, phase: gate0 ? 0 : 1 }); b.pop();
    }
  }
  return { piers, prints, tris: count(b) - n0 };
}
