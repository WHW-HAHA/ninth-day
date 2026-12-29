// 东京 · 高架下：楼和街上物件。都往 Builder 里写形状，原点在占地中心的街面，**正面朝本地 +z**；
// 摆放的人先 b.push(x, 0, z, 朝向角) 再调用，任何角度都行（不靠轴对齐的窗格着色，窗是几何）。
// P：TK(day) 给的调色板。R：随机数（rng(seed)），调用顺序决定样子。o.signs：招牌清单（tokyo-signs.js 的 SignList），不给就不挂招牌。
// o.out：{ lights, lamps, pads, gables, hooks } 里有哪个数组就往哪个里填（世界坐标），给灯光烘焙和共用的「标记 / 电缆」套件用：
//   lights  [{ p:[x,y,z], c:色, k:亮度, r:半径 }]        招牌、店面照到街上的光（跟街坊电路走）
//   lamps   [{ p:[x,y,z], foot:[x,z] }]                  电线杆上的路灯（我们的琥珀灯）
//   pads    [{ p:[x,y,z], w, d, ry }]                    屋顶上留出的平整空地：中心、宽（沿 ry 的右手方向）、深、朝向角。刷街坊号用
//   gables  [{ p:[x,y,z], n:[nx,nz], w, h }]             没有窗的山墙面：中心、朝外的法线、宽、高。关口两侧刷大字用
//   hooks   [{ p:[x,y,z] }]                              能挂电缆的点：楼角、电线杆顶
import file from '../../../assets/params/city.tokyo.json';
import { C, resolve } from '../tokens.js';
import { MODE, H } from './tokyo-signs.js';
import { tris, quad, box, flat, beam, prism, ribbon, at, sc } from './tokyo-kit.js';

const p = resolve(file), PI = Math.PI;
/** 整套素材共用的尺寸和亮度（来自参数文件）。 */
export const DIM = { FL: p.floor, viaH: p.viaductH, towerH: p.towerH, towerDeck: p.towerDeck, towerFoot: p.towerFoot, neon: p.neon, openRate: p.openRate, sag: p.wireSag };
const FL = DIM.FL;

/** 调色板：TK(false) 夜，TK(true) 昼。 */
export const TK = day => { const n = k => C['tk' + k + (day ? 'D' : 'N')], c = k => C['tk' + k]; return { day,
  walls: [1, 2, 3, 4, 5, 6, 7].map(i => n('Wall' + i)), base: n('Base'), shutter: n('Shutter'), roof: n('Roof'), roofs: [n('Roof'), n('Roof'), n('Roof2')], trim: n('Trim'), tile: [n('Tile'), n('Tile2')], wood: n('Wood'), plaster: n('Plaster'), brick: [n('Brick'), n('Brick2')], stone: n('Stone'), steel: n('Steel'), ballast: n('Ballast'), rail: n('Rail'),
  train: n('Train'), trainTop: n('TrainTop'), band: p.trainBand, line: c('TrainLine'), copper: n('Copper'), gravel: n('Gravel'), lantStone: n('LantStone'), leaf: [n('Leaf'), n('Leaf2')], pole: n('Pole'), xfmr: n('Xfmr'), asphalt: n('Asphalt'), lane: n('Lane'), side: n('Side'), curb: n('Curb'),
  capsule: [n('Capsule'), n('Capsule2')], ac: n('AC'), tank: [n('Tank'), n('Tank2')], stair: n('Stair'), torii: n('Torii'), toriiTop: c('ToriiTop'), far: n('Far'), farRim: n('FarRim'), shop: n('Shop'), canopy: n('Canopy'), dark: n('Dark'), glass: n('Glass'), trunk: c('Trunk'), wire: c('Wire'), rope: c('Rope'), towerRed: c('TowerRed'), towerWhite: c(day ? 'TowerWhiteD' : 'TowerWhite'),
  neon: [c('NeonRed'), c('NeonRed'), c('NeonYellow'), c('NeonYellow'), c('Warm'), c('NeonMint')], lot: n('Lot'), towerDeck: c('TowerDeck'), towerSteel: c('TowerSteel'), conc: n('Conc'), conc2: n('Conc2'), conc3: n('Conc3'), armor: n('Armor'), girder: n('Girder'), deck: n('Deck'), seam: n('Seam'), pit: n('Pit'), lost: n('Lost'), patch: c('Patch'), signGreen: c('SignGreen'), search: c('Search'), roofF: n('RoofF'), caution: c('Caution'), bone: sc(c('Bone'), 0.5), warm: sc(c('Warm'), p.warm), win: sc(c('Warm'), p.warm * 0.2), lantern: sc(c('Lantern'), p.lantern), lanternPale: sc(c('LanternPale'), p.lantern * 0.75), vendGlow: [sc(c('Warm'), 0.6), sc(c('VendGreen'), 0.5)], vend: [c('VendRed'), c('VendBlue'), c('VendPale')],
  brands: [[c('BrandA'), c('BrandA2'), MODE.pale], [c('BrandB'), c('BrandB2'), MODE.pale], [c('BrandC'), c('BrandC2'), MODE.ink]], board: c('Board'), noren: [c('Noren'), c('NorenRed')], holo: [c('HoloA'), c('HoloB')], beacon: c('Beacon'), lamp: c('StreetLamp'), arch: c('Arch'), platform: c('Platform') }; };

/* ---------------- 共用的小件 ---------------- */
/** 梯形底面的四个角：正面宽 w，背面宽 w2，背面中心偏 sk；in 往里收，rear / front 再把背面 / 正面往里推。顺序从上面看是逆时针（外墙朝外）。 */
const poly4 = (w, d, w2 = w, sk = 0, i = 0, rear = 0, front = 0) => [[-w / 2 + i, d / 2 - i - front], [w / 2 - i, d / 2 - i - front], [w2 / 2 + sk - i, -d / 2 + i + rear], [-w2 / 2 + sk + i, -d / 2 + i + rear]];
/** 把一个凸多边形底面拉成体块：外墙，cap 给了颜色就加顶面。 */
export function mass(b, cls, col, pts, y0, y1, cap = null) {
  const v = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length]; if (Math.hypot(a[0] - c[0], a[1] - c[1]) < 0.05) continue; v.push(a[0], y0, a[1], c[0], y0, c[1], c[0], y1, c[1], a[0], y0, a[1], c[0], y1, c[1], a[0], y1, a[1]); } tris(b, cls, col, v);
  if (cap) top(b, cls, cap, pts, y1);
}
const top = (b, cls, col, pts, y) => { const t = []; for (let i = 1; i < pts.length - 1; i++) t.push(pts[0][0], y, pts[0][1], pts[i][0], y, pts[i][1], pts[i + 1][0], y, pts[i + 1][1]); tris(b, cls, col, t); };
const shrink = (pts, k) => { const cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cz = pts.reduce((s, q) => s + q[1], 0) / pts.length; return pts.map(([x, z]) => { const l = Math.hypot(cx - x, cz - z) || 1, m = Math.min(k * 1.35, l * 0.5); return [x + (cx - x) / l * m, z + (cz - z) / l * m]; }); };
/** 平屋顶：一圈真的女儿墙（白天有影子，夜里接得住一点光），里面是压暗的屋面。pts 是外墙，y 是屋面高度，外墙要砌到 y + PAR。 */
const PAR = 0.6;
const roofTop = (b, P, pts, y, R) => { const inn = shrink(pts, 0.3), v = []; top(b, 'wall', R ? R.pick(P.roofs) : P.roof, inn, y); mass(b, 'wall', P.trim, [...inn].reverse(), y, y + PAR);
  for (let i = 0; i < pts.length; i++) { const j = (i + 1) % pts.length, a = pts[i], c = pts[j], e = inn[j], g = inn[i], Y = y + PAR; v.push(a[0], Y, a[1], c[0], Y, c[1], e[0], Y, e[1], a[0], Y, a[1], e[0], Y, e[1], g[0], Y, g[1]); } tris(b, 'wall', P.trim, v); };
/** 招牌配色：一半是骨白底墨字（没有彩度），其余是霓虹色。返回 [样式, 颜色]。 */
const style = (P, R) => { const r = R(); return r < 0.45 ? [MODE.ink, P.bone] : r < 0.72 ? [MODE.pale, R.pick(P.neon)] : [MODE.neon, R.pick(P.neon)]; };
const yaw = b => Math.atan2(b.top.elements[8], b.top.elements[10]);
const pad = (b, o, x, y, z, w, d) => { if (o.out?.pads && w >= 3.5 && d >= 3.5) o.out.pads.push({ p: at(b, x, y, z), w, d, ry: yaw(b) }); };
const hook = (b, o, x, y, z) => o.out?.hooks?.push({ p: at(b, x, y, z) });
const light = (b, o, x, y, z, c, k, r) => o.out?.lights?.push({ p: at(b, x, y, z), c, k, r });
/** 招牌打到地上的光只留暖色（STYLE：不许比我们的灯抢眼）：红招牌打红光，金和暖白打暖白，青绿的不往地上打光。 */
const ground = c => (c === C.tkNeonMint || c === C.tkHoloA ? null : c === C.tkNeonRed ? C.tkLantern : C.tkWarm);
const gable = (b, o, x, y, z, nx, nz, w, h) => { if (!o.out?.gables) return; const e = b.top.elements; o.out.gables.push({ p: at(b, x, y, z), n: [e[0] * nx + e[8] * nz, e[2] * nx + e[10] * nz], w, h }); };

/** 屋顶上的一件大设备（每栋最多一两件）。kind: tank 水箱 / ac 室外机组 / hut 楼梯间 / pods 胶囊住宅。 */
export function roofGear(b, P, R, kind, x, y, z, w, col) {
  if (kind === 'tank') { const n = w > 6 ? 2 : 1; box(b, 'metal', P.dark, x, y, z, n * 2.3 + 0.3, 0.5, 2.3); for (let i = 0; i < n; i++) prism(b, 'metal', P.tank[i], x + (i - (n - 1) / 2) * 2.3, y + 0.5, z, 1.0, 1.9, 6); }
  else if (kind === 'ac') { const l = Math.min(w - 1.6, 5); box(b, 'metal', P.ac, x, y, z, l, 1.25, 1.7); flat(b, 'metal', P.dark, x, y + 1.27, z, l - 0.5, 1.1); }
  else if (kind === 'hut') { box(b, 'wall', col, x, y, z, 2.8, 2.5, 2.8); flat(b, 'wall', P.roof, x, y + 2.52, z, 2.4, 2.4); }
  else { // pods：两三只胶囊错开叠着，是 2050 年加上去的住处
    const n = w > 7 ? 3 : 2; for (let i = 0; i < n; i++) { const px = x + (i - (n - 1) / 2) * 2.7 * (i < 2 ? 1 : 0) + (i === 2 ? 0.4 : 0), py = y + (i === 2 ? 2.45 : 0.25), pz = z + (i % 2 ? 0.7 : -0.3) + (i === 2 ? 0.5 : 0);
      box(b, 'wall', P.capsule[i === 1 ? 1 : 0], px, py, pz, 2.5, 2.3, 4.0); quad(b, 'glow', i === 1 ? P.glass : P.win, [px - 0.55, py + 0.7, pz + 2.03], [px + 0.55, py + 0.7, pz + 2.03], [px + 0.55, py + 1.7, pz + 2.03], [px - 0.55, py + 1.7, pz + 2.03]); } }
}

/* ---------------- 铅笔楼 ---------------- */
/**
 * 铅笔楼：6–12 米宽、4–9 层的窄楼。封死的厚底座（卷帘）、上面一层层暗窗、屋顶一件大设备、临街一摞竖招牌、背面外挂楼梯。
 * w 临街宽，d 进深。o: { var 0 横窗带 / 1 顶层退台 / 2 竖长窗 / 3 楼梯间高出一截; col; w2 背面宽（小于 w 就是楔形地块，0 是三角）; skew 背面中心偏移;
 *   stairs 强制背面楼梯; gear 指定屋顶设备; open: { l, r } 哪一侧没有邻居（给山墙）; sign 0 不挂 | 1 挂一摞 | 2 两侧各一摞加门头（商店街；不写按参数里的比例）; signs; out }
 */
export function pencil(b, P, R, w, d, floors, o = {}) {
  const S = o.signs, h = floors * FL, w2 = o.w2 ?? w, sk = o.skew ?? 0, v = o.var ?? Math.floor(R() * 4), col = o.col ?? R.pick(P.walls), south = b.top.elements[10], wedge = w2 < w * 0.7, back = south < -0.35;
  const st = (back || o.stairs) && d > 10 && !wedge ? 1.5 : 0, y0 = FL + 0.2, zf = d / 2 - 0.25, zr = -d / 2 + 0.25 + st, body = poly4(w, d, w2, sk, 0.25, st), wr = w2 + (w - w2) * (st + 0.25) / d;
  mass(b, 'wall', P.base, poly4(w, d, w2, sk), 0, y0, P.base);
  if (!back) for (let i = 0, n = w > 8 ? 2 : 1; i < n; i++) { const x = (i - (n - 1) / 2) * w / n; box(b, 'metal', P.shutter, x, 0.15, d / 2 + 0.02, Math.min(3.4, w / n - 1.4), 2.6, 0.08, 's'); }
  let cut = 0, hb = h; if (v === 1 && floors > 4 && !wedge) { cut = 2.6; hb = (floors - 1 - (floors > 6)) * FL; }
  const tp = cut ? poly4(w, d, w2, sk, 0.25, st, cut) : body; mass(b, 'wall', col, body, y0, cut ? hb : h + PAR); if (cut) { top(b, 'wall', P.roof, body, hb); mass(b, 'wall', col, tp, hb, h + PAR); }
  roofTop(b, P, tp, h, R);
  if (v === 3 && w >= 8 && !wedge) { const x = (R() < 0.5 ? -1 : 1) * (w / 2 - 1.9); box(b, 'wall', col, x, h, zr + 1.9, 3, FL, 3); flat(b, 'wall', P.roof, x, h + FL + 0.02, zr + 1.9, 2.6, 2.6); }
  // 窗：朝街的一面（背对镜头的楼画在背面）。横窗带或竖长窗，都是压暗的玻璃；守住的街坊零星亮一两扇暖窗
  const face = (z, s, half, f0, f1) => { if (half < 1.2) return;
    if (v === 2) { const n = Math.max(1, Math.round(half * 2 / 3)); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (half * 2 / n); box(b, 'metal', P.glass, x, f0 * FL + 0.9, z, 1.3, (f1 - f0) * FL - 1.5, 0.06, s); } }
    else for (let f = f0; f < f1; f++) box(b, 'metal', P.glass, 0, f * FL + 1.15, z, half * 2 - 0.3, 1.2, 0.06, s);
    for (let i = 0, n = R() < 0.55 ? 1 + Math.floor(R() * 2) : 0; i < n; i++) { const f = f0 + Math.floor(R() * (f1 - f0)), x = (R() - 0.5) * (half * 2 - 2); box(b, 'glow', P.win, x, f * FL + 1.2, z + (s === 's' ? 0.03 : -0.03), 1.5, 1.1, 0.06, s); } };
  const fl1 = Math.round(hb / FL);
  if (!back) { face(zf, 's', w / 2 - 0.9, 1, fl1); if (cut) face(zf - cut, 's', w / 2 - 0.9, fl1, floors); } else face(zr, 'n', wr / 2 - 0.9, 1, floors);
  // 屋顶：背面一侧一件大设备，其余留成一块平地
  const gz = zr + 2.1, kind = o.gear ?? (R() < p.capsuleRate && floors >= 4 && !wedge ? 'pods' : R.pick(['tank', 'ac', 'ac', 'hut', 'none']));
  if (!wedge && kind !== 'none') roofGear(b, P, R, kind, sk * 0.8 + (kind === 'hut' ? (R() < 0.5 ? -1 : 1) * (wr / 2 - 2) : 0), h + 0.05, kind === 'pods' ? gz + 0.6 : gz, wr, col);
  if (kind !== 'pods') { const z0 = wedge || kind === 'none' ? zr + 0.8 : gz + 1.7, z1 = zf - cut - 0.7; pad(b, o, sk * (1 - (z0 + z1) / d) * 0.5, h + 0.06, (z0 + z1) / 2, Math.min(w, w2 + (w - w2) * 0.5) - 1.6, z1 - z0); }
  // 背面的外挂楼梯：站在底座上，一折一折到顶
  if (st) { const xs = sk, zs = -d / 2 + 0.25 + 0.7, n = floors - 1; for (let f = 0; f < n; f++) { const ya = y0 + f * (h - y0) / n, yb = y0 + (f + 1) * (h - y0) / n, up = f % 2 === 0; quad(b, 'metal', P.stair, [xs - 1.7, up ? ya : yb, zs + 0.6], [xs + 1.7, up ? yb : ya, zs + 0.6], [xs + 1.7, up ? yb : ya, zs - 0.6], [xs - 1.7, up ? ya : yb, zs - 0.6]); }
    for (const s of [-1, 1]) beam(b, 'metal', P.stair, [xs + s * 1.75, y0, zs - 0.6], [xs + s * 1.75, h, zs - 0.6], 0.09, 3); }
  // 招牌：一摞竖招牌挑出墙外，底座上一块横门头。背对镜头的楼不挂（看不见），偶尔在屋顶立一块朝后的
  let lit = null; const want = o.sign ?? (R() < p.signRate ? 1 : 0);
  if (S && want && !back) for (const sx of want >= 2 ? [-1, 1] : [R() < 0.5 ? -1 : 1]) { const x = sx * (w / 2 - 0.9), z = d / 2 + 0.85, n = Math.round((cut ? hb : h) / FL) - 1; let k = 0;
    for (let f = 1; f <= n; f++) if (R() < 0.82) { const [m, c] = style(P, R); S.two(b, 'v', Math.floor(R() * 20), m, c, 1.15, FL - 0.4, x, f * FL + FL / 2 + 0.1, z, PI / 2); if (m !== MODE.ink) lit ??= c; k++; }
    if (k) box(b, 'metal', P.dark, x, y0, z, 0.1, n * FL + 0.1, 1.4, 'ts'); }
  if (S && !back && R() < (want >= 2 ? 1 : want ? 0.7 : 0.25)) { const [m, c] = style(P, R); S.add(b, 'h', R.pick(H.shop), m, c, Math.min(w - 1.4, 5), 0.8, 0, y0 - 0.5, d / 2 + 0.06); if (m !== MODE.ink) lit ??= c; }
  if (S && back && !wedge && R() < 0.18 * (want ? 2 : 1)) { const [m, c] = style(P, R), bw = Math.min(wr - 1.4, 6); S.add(b, 'h', R.pick(H.shop), m, c, bw, bw / 4, sk, h + 2.1, zr + 0.5, PI); quad(b, 'metal', P.dark, [sk - bw / 2, h + 1.1, zr + 0.55], [sk + bw / 2, h + 1.1, zr + 0.55], [sk + bw / 2, h + 3.1, zr + 0.55], [sk - bw / 2, h + 3.1, zr + 0.55]); for (const s of [-1, 1]) beam(b, 'metal', P.dark, [sk + s * bw * 0.35, h, zr + 0.5], [sk + s * bw * 0.35, h + 1.2, zr + 0.5], 0.1, 3); }
  if (S && floors >= 6 && !wedge && R() < p.holoRate) holoSign(b, P, R, { signs: S, x: 0, y: h + 0.4, z: zf - cut - 0.6, w: Math.min(w - 1.5, 5), h: 5 });
  if (lit && ground(lit)) light(b, o, 0, 3.6, d / 2 + 2.6, ground(lit), want >= 2 ? 60 : 34, 12);
  hook(b, o, -w / 2 + 0.3, Math.min(h, 12.8), d / 2 - 0.3);
  if (o.open?.l) gable(b, o, -(w + w2) / 4 + sk / 2 + 0.25, (y0 + h) / 2, 0, -1, 0, d - 1, h - y0); if (o.open?.r) gable(b, o, (w + w2) / 4 + sk / 2 - 0.25, (y0 + h) / 2, 0, 1, 0, d - 1, h - y0);
}
/** 转角楼 / 三角地块的楼：任意凸多边形底面（本地坐标 [x, z]，从上面看逆时针），最长的一条边当正面。o 同 pencil。 */
export function wedge(b, P, R, pts, floors, o = {}) {
  const S = o.signs, h = floors * FL, y0 = FL + 0.2, col = o.col ?? R.pick(P.walls), body = shrink(pts, 0.25); mass(b, 'wall', P.base, pts, 0, y0, P.base); mass(b, 'wall', col, body, y0, h + PAR); roofTop(b, P, body, h, R);
  let cx = 0, cz = 0; for (const q of pts) { cx += q[0] / pts.length; cz += q[1] / pts.length; }
  for (let i = 0; i < body.length; i++) { const a = body[i], c = body[(i + 1) % body.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (l < 4) continue; const ux = (c[0] - a[0]) / l, uz = (c[1] - a[1]), nx = -uz / l, nz = ux, ry = Math.atan2(nx, nz); b.push((a[0] + c[0]) / 2 + nx * 0.03, 0, (a[1] + c[1]) / 2 + nz * 0.03, ry);
    if (b.top.elements[10] > -0.35) { for (let f = 1; f < floors; f++) box(b, 'metal', P.glass, 0, f * FL + 1.15, 0, l - 2, 1.2, 0.06, 's'); box(b, 'metal', P.shutter, 0, 0.15, 0.25, Math.min(3.4, l - 3), 2.6, 0.08, 's');
      if (S && R() < 0.6) { const [m, c2] = style(P, R); S.add(b, 'h', R.pick(H.shop), m, c2, Math.min(l - 2, 6), 0.9, 0, y0 - 0.5, 0.3); if (m !== MODE.ink) if (ground(c2)) light(b, o, 0, 3.6, 2.6, ground(c2), 30, 12); } }
    b.pop(); }
  const r = Math.min(...pts.map(q => Math.hypot(q[0] - cx, q[1] - cz))); pad(b, o, cx, h + 0.06, cz, r * 1.1, r * 1.1); for (const q of pts) hook(b, o, q[0] + (cx - q[0]) * 0.08, Math.min(h, 12.8), q[1] + (cz - q[1]) * 0.08);
}

/* ---------------- 町屋 ---------------- */
/**
 * 低矮的木造町屋：瓦顶，屋脊顺着街。门窗钉了木板；还开着的（open）挂暖帘和红灯笼。
 * o: { floors 1 | 2; var 0 木板墙 / 1 上白下木 / 2 土藏（白墙黑腰，没有门窗）/ 3 带一面披檐; open; signs; out }
 */
export function machiya(b, P, R, w, d, o = {}) {
  const fl = o.floors ?? (R() < 0.6 ? 2 : 1), v = o.var ?? Math.floor(R() * 4), he = fl === 2 ? 5.5 : 3.1, yr = he + Math.min(d, 10) * 0.27, e = d / 2 + 0.55, g = w / 2 + 0.35, ye = he - 0.25, open = o.open ?? R() < 0.3, kura = v === 2;
  box(b, 'wall', kura ? P.dark : P.wood, 0, 0, 0, w, 2.7, d, 'snew'); box(b, 'wall', kura || v === 1 ? P.plaster : P.wood, 0, 2.7, 0, w - 0.1, he - 2.7, d - 0.1, 'snew');
  for (const s of [1, -1]) { for (let i = 0; i < 2; i++) { const z0 = e * i / 2, z1 = e * (i + 1) / 2, ya = yr + (ye - yr) * i / 2, yb = yr + (ye - yr) * (i + 1) / 2, c = P.tile[kura ? 1 : i]; if (s > 0) quad(b, 'wall', c, [-g, yb, z1], [g, yb, z1], [g, ya, z0], [-g, ya, z0]); else quad(b, 'wall', c, [g, yb, -z1], [-g, yb, -z1], [-g, ya, -z0], [g, ya, -z0]); }
    tris(b, 'wall', kura || v === 1 ? P.plaster : P.wood, s > 0 ? [w / 2, he, d / 2, w / 2, he, -d / 2, w / 2, yr - 0.1, 0] : [-w / 2, he, -d / 2, -w / 2, he, d / 2, -w / 2, yr - 0.1, 0]); }
  box(b, 'wall', P.tile[1], 0, yr - 0.08, 0, w + 0.9, 0.3, 0.5, 'tsn');
  if (fl === 2 || v === 3) quad(b, 'wall', P.tile[0], [-w / 2, 2.45, d / 2 + 1.0], [w / 2, 2.45, d / 2 + 1.0], [w / 2, 2.95, d / 2], [-w / 2, 2.95, d / 2]);
  if (!kura) { if (fl === 2) box(b, 'metal', P.glass, 0, 3.5, d / 2 - 0.02, w - 1.6, 1.0, 0.06, 's');
    if (open) { box(b, 'glow', P.warm, -w / 4 + 0.2, 0.5, d / 2 + 0.03, w / 2 - 0.8, 1.5, 0.06, 's'); if (o.signs) o.signs.add(b, 'h', R.pick(H.noren), MODE.pale, R.pick(P.noren), Math.min(2.6, w / 2 - 0.4), 0.75, w / 4, 2.0, d / 2 + 0.1); prism(b, 'glow', P.lantern, w / 2 - 0.5, 1.5, d / 2 + 0.5, 0.26, 0.7, 5); light(b, o, 0, 2.2, d / 2 + 2, C.tkLantern, 26, 10); }
    else box(b, 'metal', P.shutter, 0, 0.2, d / 2 + 0.02, w - 1.8, 2.1, 0.06, 's'); }
  hook(b, o, -w / 2, he, d / 2);
}

/* ---------------- 便利店 ---------------- */
/**
 * 便利店：通长灯箱（三个自拟的牌子：ひるよる 24 紫、まちかど屋 陶红、よあけマート 芥黄；都是单色加一个字，没有条纹），卷帘落到一半，门缝里漏出暖白的光。
 * o: { brand 0..2; above 上面再叠几层住宅; signs; out }
 */
export function konbini(b, P, R, w, d, o = {}) {
  const k = o.brand ?? Math.floor(R() * 3), [c1, , mode] = P.brands[k], up = o.above ?? 0, h0 = 4, h = h0 + up * FL, S = o.signs, col = R.pick(P.walls);
  box(b, 'wall', P.shop, 0, 0, 0, w, h0, d, 'snew'); box(b, 'metal', P.shutter, 0, 1.15, d / 2 + 0.02, w - 1.6, 1.75, 0.06, 's'); box(b, 'glow', P.warm, 0, 0.2, d / 2 + 0.02, w - 1.6, 0.95, 0.06, 's');
  box(b, 'glow', sc(c1, 0.42), 0, 3.0, 0.15, w + 0.3, 0.95, d, 'sew'); if (S) { S.add(b, 'h', H.konbini[k], mode, sc(c1, 0.9), Math.min(w - 1, 6), 0.9, 0, 3.47, d / 2 + 0.17); }
  if (up) { const body = poly4(w, d, w, 0, 0.25); top(b, 'wall', P.roof, poly4(w, d), h0); mass(b, 'wall', col, body, h0, h + PAR); roofTop(b, P, body, h, R); if (b.top.elements[10] > -0.35) for (let f = 0; f < up; f++) box(b, 'metal', P.glass, 0, h0 + f * FL + 1.15, d / 2 - 0.25, w - 2.1, 1.2, 0.06, 's'); }
  else { box(b, 'wall', P.shop, 0, h0, 0, w, PAR, d, 'snew'); roofTop(b, P, poly4(w, d), h0, R); }
  roofGear(b, P, R, 'ac', 0, h + 0.05, -d / 2 + 2, w, col); pad(b, o, 0, h + 0.06, 1.2, w - 1.6, d - 5.5);
  const px = w / 2 - 0.7, pz = d / 2 - 0.7; if (!up) { beam(b, 'metal', P.dark, [px, h0, pz], [px, h0 + 3.2, pz], 0.12, 4); box(b, 'glow', sc(c1, 0.5), px, h0 + 3.2, pz, 1.7, 1.7, 0.35); if (S) S.two(b, 'h', H.konbini[k], mode, sc(c1, 0.9), 1.6, 0.5, px, h0 + 4.05, pz + 0.19); }
  light(b, o, 0, 3, d / 2 + 3, C.tkWarm, 80, 15); hook(b, o, -w / 2 + 0.3, h, d / 2 - 0.3);
}

/* ---------------- 车站 ---------------- */
/**
 * 车站楼：砖砌的中央大厅，正面一扇半圆大窗和站名，铜绿屋顶；两翼低一层，封着卷帘。背面贴着高架。
 * o: { var 0 筒拱顶 / 1 人字顶 / 2 平顶带天窗; signs; out }。占地 w × d，正面朝 +z（站前广场）。
 */
export function station(b, P, R, w, d, o = {}) {
  const v = o.var ?? 0, S = o.signs, hw = Math.min(w * 0.42, 17), hh = 9.6, wing = (w - hw) / 2, wh = 6.4, zf = d / 2;
  for (const s of [-1, 1]) { const x = s * (hw / 2 + wing / 2); box(b, 'wall', P.walls[4], x, 0, -1.2, wing, wh + PAR, d - 2.4, 'snew'); roofTop(b, P, [[x - wing / 2, zf - 2.4], [x + wing / 2, zf - 2.4], [x + wing / 2, -zf], [x - wing / 2, -zf]], wh); box(b, 'metal', P.shutter, x, 0.15, zf - 2.38, wing - 2.4, 2.7, 0.06, 's'); box(b, 'metal', P.glass, x, 4.2, zf - 2.38, wing - 1.6, 1.2, 0.06, 's');
    box(b, 'metal', P.canopy, x, 3.3, zf - 1.2, wing, 0.25, 2.4, 'tsew'); roofGear(b, P, R, s > 0 ? 'ac' : 'tank', x, wh + 0.05, -zf + 2.4, wing, P.walls[4]); pad(b, o, x, wh + 0.06, 0.6, wing - 1.6, d - 8.5); }
  box(b, 'wall', P.brick[0], 0, 0, 0, hw, hh, d, 'snew'); box(b, 'wall', P.stone, 0, 0, zf + 0.02, hw + 0.4, 0.9, 0.3, 'tsew');
  const r = Math.min(hw / 2 - 1.6, 4.6), yc = 3.9, fan = []; for (let i = 0; i < 6; i++) { const a0 = i / 6 * PI, a1 = (i + 1) / 6 * PI; fan.push(0, yc, zf + 0.04, Math.cos(a0) * r, yc + Math.sin(a0) * r, zf + 0.04, Math.cos(a1) * r, yc + Math.sin(a1) * r, zf + 0.04); } tris(b, 'glow', P.warm, fan);
  box(b, 'metal', P.shutter, 0, 0.9, zf + 0.04, r * 2, yc - 1.1, 0.06, 's'); box(b, 'wall', P.stone, 0, yc - 0.22, zf + 0.06, r * 2 + 0.8, 0.3, 0.2, 'ts'); for (const s of [-1, 0, 1]) box(b, 'wall', P.brick[1], s * r * 0.5, yc, zf + 0.07, 0.22, r * (s ? 0.86 : 1), 0.1, 's');
  if (S) S.add(b, 'h', H.station, MODE.pale, sc(P.copper, 0.8), Math.min(hw - 2, 11), 1.5, 0, hh - 0.95, zf + 0.08);
  if (v === 0) { const n = 6, g = hw / 2 + 0.3, v2 = []; for (let i = 0; i < n; i++) { const a0 = i / n * PI, a1 = (i + 1) / n * PI, x0 = Math.cos(a0) * g, y0 = hh + Math.sin(a0) * 3.4, x1 = Math.cos(a1) * g, y1 = hh + Math.sin(a1) * 3.4; v2.push(x0, y0, zf + 0.3, x0, y0, -zf, x1, y1, -zf, x0, y0, zf + 0.3, x1, y1, -zf, x1, y1, zf + 0.3, 0, hh, zf, x0, y0, zf, x1, y1, zf); } tris(b, 'wall', P.copper, v2); }
  else if (v === 1) { const g = hw / 2 + 0.4, yr = hh + 3.6; quad(b, 'wall', P.copper, [0, yr, zf + 0.4], [0, yr, -zf], [-g, hh - 0.2, -zf], [-g, hh - 0.2, zf + 0.4]); quad(b, 'wall', P.copper, [g, hh - 0.2, zf + 0.4], [g, hh - 0.2, -zf], [0, yr, -zf], [0, yr, zf + 0.4]); tris(b, 'wall', P.brick[0], [-hw / 2, hh, zf, hw / 2, hh, zf, 0, yr - 0.1, zf]); }
  else { box(b, 'wall', P.brick[0], 0, hh, 0, hw, PAR, d, 'snew'); roofTop(b, P, [[-hw / 2, zf], [hw / 2, zf], [hw / 2, -zf], [-hw / 2, -zf]], hh); box(b, 'glow', sc(C.tkWarm, 0.22), 0, hh + 0.05, 0, hw * 0.3, 1.1, d * 0.7); }
  light(b, o, 0, 5, zf + 6, C.tkWarm, 150, 22); hook(b, o, -w / 2 + 0.5, wh, zf - 2.6); hook(b, o, w / 2 - 0.5, wh, zf - 2.6);
}

/* ---------------- 街上的东西 ---------------- */
/**
 * 水泥电线杆。o: { arm: 路灯伸向哪边的角度（本地，0 = +z；不写就没有灯）; box: 有没有变压器; out }。返回杆顶 [x, y, z]（世界坐标），拉线用。
 */
export function pole(b, P, R, o = {}) {
  const hgt = 9.4; prism(b, 'wall', P.pole, 0, 0, 0, 0.19, hgt, 5, 0.13, false); for (const [y, l] of [[8.7, 2.0], [8.0, 1.5]]) box(b, 'metal', P.dark, 0, y, 0, l, 0.12, 0.12, 'tsn');
  if (o.box ?? R() < 0.35) { prism(b, 'metal', P.xfmr, 0.5, 6.4, 0, 0.4, 1.0, 6); box(b, 'metal', P.dark, 0.3, 6.3, 0, 0.7, 0.1, 0.5, 'sn'); }
  if (o.arm !== undefined) { const dx = Math.sin(o.arm), dz = Math.cos(o.arm); beam(b, 'metal', P.dark, [0, 7.0, 0], [dx * 1.7, 7.5, dz * 1.7], 0.06, 3); b.push(dx * 1.9, 7.3, dz * 1.9, o.arm); box(b, 'metal', P.dark, 0, 0.12, 0, 0.5, 0.14, 0.9, 'tsnew'); box(b, 'glow', P.lamp, 0, -0.06, 0, 0.42, 0.18, 0.86, 'snewb'); b.pop(); o.out?.lamps?.push({ p: at(b, dx * 1.9, 7.3, dz * 1.9), foot: at(b, 0, 0, 0).filter((q, i) => i !== 1) }); }
  hook(b, o, 0, hgt, 0); return at(b, 0, hgt - 0.6, 0);
}
/** 两根杆子之间的旧电线：一束三根，微微下垂。a、c 是世界坐标（pole() 返回的杆顶）；在没有 push 的 Builder 上调用。o: { n 根数, sag } */
export function wires(b, P, a, c, o = {}) {
  const n = o.n ?? 3, sag = o.sag ?? p.wireSag, dx = c[0] - a[0], dz = c[2] - a[2], l = Math.hypot(dx, dz) || 1, sx = -dz / l, sz = dx / l;
  for (let i = 0; i < n; i++) { const off = (i - (n - 1) / 2) * 0.55, y = -i * 0.32, q = t => [a[0] + dx * t + sx * off, a[1] + (c[1] - a[1]) * t + y - sag * (1 + i * 0.3) * 4 * t * (1 - t), a[2] + dz * t + sz * off]; for (let k = 0; k < 3; k++) ribbon(b, 'metal', P.wire, q(k / 3), q((k + 1) / 3), i ? 0.1 : 0.16); }
}
/** 一排自动售货机（n 台），背靠本地 -z。灯是暖白或绿，不用冷白。 */
export function vending(b, P, R, n = 3, o = {}) {
  let any = false; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 1.12, g = R() < 0.3 ? 1 : 0; box(b, 'metal', R.pick(P.vend), x, 0, 0, 1.02, 1.85, 0.75); box(b, 'glow', P.vendGlow[g], x, 0.75, 0.39, 0.82, 0.95, 0.04, 's'); any = true; }
  if (any) light(b, o, 0, 1.4, 1.6, C.tkWarm, 16, 7);
}
/** 路缘护栏：白色钢管，两道横杆。沿本地 x，长 len。 */
export function guardRail(b, P, len) { for (const y of [0.42, 0.8]) box(b, 'metal', P.plaster, 0, y, 0, len, 0.09, 0.07, 'tsn'); for (let i = 0, n = Math.max(2, Math.round(len / 2) + 1); i < n; i++) box(b, 'metal', P.plaster, -len / 2 + i * len / (n - 1), 0, 0, 0.08, 0.86, 0.08, 'sn'); }
/** 全息招牌：一个金属框，里面是光。亮着时发光，灭了只剩框。o: { signs, x, y, z（框的下边中点）, w, h, kind 'v'|'h', i, col } */
export function holoSign(b, P, R, o = {}) {
  const { x = 0, y = 0, z = 0, w = 4, h = 5 } = o, r = 0.09, c = [[x - w / 2, y + 0.6, z], [x + w / 2, y + 0.6, z], [x + w / 2, y + 0.6 + h, z], [x - w / 2, y + 0.6 + h, z]];
  for (let i = 0; i < 4; i++) beam(b, 'metal', P.dark, c[i], c[(i + 1) % 4], r, 3); for (const s of [-1, 1]) beam(b, 'metal', P.dark, [x + s * w / 2, y, z], [x + s * w / 2, y + 0.6, z], r * 1.3, 3);
  o.signs?.add(b, o.kind ?? 'v', o.i ?? Math.floor(R() * 20), MODE.holo, o.col ?? R.pick(P.holo), (o.kind ?? 'v') === 'v' ? Math.min(w, h / 3.1) : w, (o.kind ?? 'v') === 'v' ? h - 0.3 : Math.min(h, w / 4), x, y + 0.6 + h / 2, z);
}
/** 街上的方块广告牌：深灰绿的箱体，三面平贴一圈支架色的边框（箱体大小不变），朝镜头的一面零星几粒暖灯。黑的方块和冷白的点只给天算（ART-112）。 */
export function farBlock(b, P, R, w, d, h, o = {}) {
  box(b, 'soft', P.far, 0, 0, 0, w, h, d); for (let i = 0, n = o.dots ?? Math.floor(R() * 3); i < n; i++) { const x = (R() - 0.5) * (w - 3), y = 6 + R() * (h - 9); box(b, 'glow', P.lamp, x, y, d / 2 + 0.05, 0.9, 0.7, 0.05, 's'); }
  const t = 0.5, rim = (f, x, z, l) => { const ns = f === 's', a = (u, y, wu, hu) => box(b, 'soft', P.farRim, ns ? u : x, y, ns ? z : u, ns ? wu : 0.05, hu, ns ? 0.05 : wu, f); a(0, 0, l, t); a(0, h - t, l, t); a(-l / 2 + t / 2, t, t, h - 2 * t); a(l / 2 - t / 2, t, t, h - 2 * t); }; rim('s', 0, d / 2 + 0.03, w); rim('e', w / 2 + 0.03, 0, d); rim('w', -w / 2 - 0.03, 0, d);
}
/** 废弃的无人机航道灯架：两根桅杆撑着一个六角环，环上的灯都灭了。架在高架上方，纯景。o: { span 两根桅杆的间距, hgt } */
export function droneGate(b, P, R, o = {}) {
  const sp = (o.span ?? 15) / 2, hgt = o.hgt ?? 19, r = 4.6, tilt = o.tilt ?? 0.5; for (const s of [-1, 1]) { beam(b, 'metal', P.dark, [0, 0, s * sp], [0, hgt, s * sp * 0.4], 0.22, 3, 0.14); }
  beam(b, 'metal', P.dark, [0, hgt, -sp * 0.4], [0, hgt, sp * 0.4], 0.14, 3);
  for (let i = 0; i < 6; i++) { const a0 = i / 6 * 2 * PI, a1 = (i + 1) / 6 * 2 * PI, q = a => [Math.sin(a) * r * Math.sin(tilt), hgt + 0.2 + r + Math.cos(a) * r * -1, Math.sin(a) * r * Math.cos(tilt)]; beam(b, 'metal', P.steel, q(a0), q(a1), 0.2, 3); const m = q(a0); box(b, 'metal', P.dark, m[0], m[1] - 0.3, m[2], 0.7, 0.6, 0.7); }
}

/**
 * 和上海套件同一种返回值（ls-scene-design「城市套件」）：built(o, () => pencil(b, P, R, w, d, fl, o)) → { pad, walls, anchors }，世界坐标。
 * pad { x, y, z, w, d, a, n, pitch } 空屋面（没有就是 null）；walls [{ x, y, z, nx, nz, w, h }] 能刷字的山墙；anchors [{ x, y, z }] 电缆挂点。
 */
export function built(o, f) {
  const t = o.out ??= {}; for (const k of ['pads', 'gables', 'hooks']) t[k] ??= []; const n = [t.pads.length, t.gables.length, t.hooks.length]; f(); const q = t.pads[n[0]];
  return { pad: q ? { x: q.p[0], y: q.p[1], z: q.p[2], w: q.w, d: q.d, a: q.ry, n: [0, 1, 0], pitch: 0 } : null, walls: t.gables.slice(n[1]).map(g => ({ x: g.p[0], y: g.p[1], z: g.p[2], nx: g.n[0], nz: g.n[1], w: g.w, h: g.h })), anchors: t.hooks.slice(n[2]).map(h => ({ x: h.p[0], y: h.p[1], z: h.p[2] })) };
}
