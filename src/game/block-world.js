// 第八街区（训练街区）的样子，C-105：和上海、东京同一套颜色、同一批屋顶和街上的东西。只管样子：路网、楼的位置和高度、关口、补给点、碰撞都来自 src/shared/layout.js，这里一个数也不改。
// 楼、塔、围墙、集装箱：src/art/make/block8.js。屋顶上的机器和停机坪、门牌黑板、路边线、停止线、箭头、集结场、楼间电缆：src/game/city-dress.js，和两座城用的是同一个文件。
// 一帧里比原来少画几样：棕榈、遮阳棚、摊位没有了；大字和划线合起来一次绘制。
import * as THREE from 'three';
import { Builder, rng } from '../builder.js';
import { layout as L } from '../shared/layout.js';
import { C } from '../art/tokens.js';
import { palette, block8City, block8Cables, armorRing } from '../art/make/block8.js';
import { ND1 } from './b8-dusk.js';
import { shanghaiPal, tris as sheet } from '../art/make/shanghai.js';
import { shade } from '../art/make/style-fort.js';
import { Marks, loadMarkFonts, flat, flatTo, onWall, LAYER } from '../art/make/style-marks.js';
import * as dress from './city-dress.js';
import { M, G, GATE0, C_TOWER, C_OFF, CIRCUITS, bakeLights, lampCones, streaks, surface, onlyNear, onlyFar, QUIET } from './look.js';
import { farBank } from './world-far.js';
import * as X from './models.js';
import { DAY } from './day.js';
import { pyres } from './day-town.js';
import { herd, slim } from './strips.js';
import { bake } from './bank.js';

const { sin, cos, atan2, hypot, abs, min, max } = Math, p2 = n => String(n).padStart(2, '0'), INK = '#14181e', GATE = { N: '北', E: '东', S: '南', W: '西' };
const S = shanghaiPal(DAY), F = palette(DAY, ND1), T = L.TOWER, road = ND1 ? C.b8RoadK : '#' + new THREE.Color(S.asphalt).multiplyScalar(DAY ? 1.2 : 1.35).getHexString();      // ND1：黄昏小样（b8-dusk.js），路和地面的颜色在颜色表里带 K 的名字
/** 名字和 city-world.js 的 K 相同，city-dress.js 认的就是这一套。 */
const K = { body: S.concrete, dark: S.concreteDark, slot: S.slot, steel: S.steelDark, edge: S.edge, lamp: S.lamp, warn: S.warn, roof: S.roof, road, walk: ND1 ? C.b8WalkK : S.side, plaza: ND1 ? C.b8PlazaK : S.paving, lane: S.lane, hazard: S.hazard, win: S.win };
/** block8.js 画地面、桥、路灯要的几种颜色。 */
/** 白昼的人行地面压到白楼和深路之间的中灰，略偏暖（ART-092）；夜里不动。 */
const floor = c => { if (!DAY) return c; const q = new THREE.Color(c); q.setRGB(q.r * 0.578, q.g * 0.568, q.b * 0.560); return '#' + q.getHexString(); };
const P = { asphalt: road, side: ND1 ? C.b8WalkK : floor(S.side), curb: ND1 ? C.b8CurbK : S.concreteDark, paving: ND1 ? C.b8PlazaK : floor(S.paving), concrete: S.concreteDark, trim: S.concrete, water: DAY ? '#20333a' : '#111d28', lamp: S.lamp, pad: road, trunk: C.b8Trunk };
/** 枯树和树桩的颜色：props.js 靠它认树（world.js 的 TRUNKS）。 */
export const WOOD = [shade(P.trunk, 0.8), shade(P.trunk, 1.5)];

/** 换成 city-dress.js 看得懂的地图：一条路是一串点，一栋楼有朝向。 */
const E = L.EDGE, H = q => ({ x: (q.x0 + q.x1) / 2, z: (q.z0 + q.z1) / 2, w: q.x1 - q.x0, d: q.z1 - q.z0, h: q.h, f: [0, 1], ry: 0, zone: q.zone });
const MAP = L.free ? null : { TOWER: T, helipad: L.helipad, depots: L.depots, buildings: L.buildings.map(H), walls: [], water: [], GATES: ND1 ? [] : L.GATES.map(g => ({ ...g, line: 0 })), roads: [...L.RV.map(([c, w]) => ({ half: w, pts: [[c, -E], [c, 114]] })), ...L.RH.map(([c, w]) => ({ half: w, pts: [[-E, c], [E, c]] }))] };
const beyond = (x, z) => max(max(abs(x) - 206, -206 - z), z - 146), wet = (x, z) => z > L.CANAL[0] - 2;
/** 街区外一半的地块已经烧平了，尸潮在那里站得开（GDD C.37；和以前同一个算法、同一个比例）。 */
const gone = (x, z, w = 0, z0 = z) => { if (ND1 && x < L.EDGE + 23 && x + w > -L.EDGE - 23 && z > -L.EDGE - 23 && z0 < L.CANAL[1] + 11) return true; const v = sin(x * 12.9898 + z * 78.233) * 43758.5453; return v - Math.floor(v) < 0.56; };      // 黄昏：四面墙外 8 米内不留楼（占地 x 到 x + w、z0 到 z 碰到这一圈的都不建），墙前是一片空地
const barrier = w => X.barricade(w, ND1);      // 黄昏的路障：隔离墩刷双道橙斜条（barricade.js 的 nd，ART-321）

/** 黑电缆：塔 → 塔四周最近的楼角 → 沿楼角 → 每个街坊的配电箱。走线是 block8.js 算的；画成薄片并进素水泥那一批，不多一次绘制。越靠近塔，一束里的线越多。 */
function cables(b, city) {
  const hubs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, k]) => { let m = null, g = 1e9; for (const r of city.roofs) { const q = r.q, x = i > 0 ? q.x0 + 0.5 : q.x1 - 0.5, z = k > 0 ? q.z0 + 0.5 : q.z1 - 0.5, e = hypot(x - T.x, z - T.z); if ((x - T.x) * i > 6 && (z - T.z) * k > 6 && e < g) { g = e; m = { x, y: min(q.h, 12) + 1, z }; } } return m; }).filter(Boolean), plan = block8Cables(L, { ...city, hubs });
  if (plan.missed.length) console.warn('电缆没连上的街坊：', plan.missed);
  for (const { a, b: c, zones } of plan.spans) { const dx = c[0] - a[0], dz = c[2] - a[2], l = hypot(dx, dz) || 1, n = max(2, min(6, Math.round(l / 8))), sag = min(l * 0.09, 2.6), wires = zones.length < 3 ? 1 : zones.length < 7 ? 2 : 3, v = [];
    for (let w = 0; w < wires; w++) { const off = (w - (wires - 1) / 2) * 0.55, nx = -dz / l, nz = dx / l, at = (t, e) => [a[0] + dx * t + nx * (off + e), a[1] + (c[1] - a[1]) * t - sag * (1 + w * 0.18) * 4 * t * (1 - t), a[2] + dz * t + nz * (off + e)]; for (let i = 0; i < n; i++) { const p = at(i / n, -0.15), q = at((i + 1) / n, -0.15), r = at((i + 1) / n, 0.15), o = at(i / n, 0.15); v.push(...p, ...q, ...r, ...p, ...r, ...o); } } sheet(b, 'metal', K.slot, v, [0, -99, 0]); }
}
/** 电缆的角 alpha 记 0：look.js 靠它知道这是电缆，压在小队上面的整段让开（XCUT.high）。认颜色：M.metal 里高过 5 米又是这种黑的只有它。 */
function cableAlpha(meshes) {
  const slot = new THREE.Color(K.slot); for (const m of meshes) { if (m.material !== M.metal) continue; const p = m.geometry.attributes.position.array, c = m.geometry.attributes.color.array; for (let i = 0; i < p.length / 3; i++) if (p[i * 3 + 1] > 5 && abs(c[i * 4] / 65535 - slot.r) + abs(c[i * 4 + 1] / 65535 - slot.g) + abs(c[i * 4 + 2] / 65535 - slot.b) < 0.003) c[i * 4 + 3] = 0; }
}

/** 街区的地面到 400 米为止，全图的上面两个角会露出背景色，是一条斜的直边（ART-117）。这一圈把路面、运河和岸接到 1500 米外，只在全图画，多一次绘制。 */
function apron() {
  const p = [], c = [], n = [], A = 400, B = 1500, [z0, z1] = L.CANAL, put = (col, x0, x1, a, b, y) => { const q = new THREE.Color(col); for (const [x, z] of [[x0, a], [x0, b], [x1, b], [x0, a], [x1, b], [x1, a]]) { p.push(x, y, z); n.push(0, 1, 0); c.push(q.r, q.g, q.b); } };
  put(P.asphalt, -B, B, -B, -A, 0); put(P.asphalt, -B, B, A, B, 0);
  for (const [x0, x1] of [[-B, -A], [A, B]]) { put(P.asphalt, x0, x1, -A, z0, 0); put(P.asphalt, x0, x1, z1, A, 0); put(P.water, x0, x1, z0, z1, -2.8); for (const z of [z0, z1]) put(P.trim, x0, x1, z - 0.25, z + 0.25, 0.95); }
  const g = new THREE.BufferGeometry(); for (const [k, v] of [['position', p], ['normal', n], ['color', c]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, 3)); const o = new THREE.Mesh(g, M.ground); o.name = 'apron'; o.receiveShadow = true; return onlyFar(o);
}
/** 用旧了的地面（ART-092，只在白昼）。旧渍是路面上的顶点色：中间深，边上就是路的颜色，所以没有边线；并进地面那一批，不多一次绘制。 */
function stains(b, R) {
  const g = b.parts.ground, c0 = new THREE.Color(road), dark = [c0.r * 0.42, c0.g * 0.37, c0.b * 0.34], rim = [c0.r, c0.g, c0.b], N = 14;
  for (const q of L.GATES) for (const [u, v, r] of [[7, -0.25, 0.62], [11, 0.35, 0.5], [15, -0.1, 0.4]]) { const [dx, dz] = q.d, cx = q.x - dx * u - dz * v * q.half, cz = q.z - dz * u + dx * v * q.half, out = [], mid = [];
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, k = q.half * r * (0.72 + 0.5 * R()), e = 0.45 + 0.25 * R(), x = cos(a) * k, z = sin(a) * k; out.push([cx + x, cz + z]); mid.push([cx + x * e, cz + z * e]); }
    const put = (p, c) => { g.p.push(p[0], 0.028 + r * 0.01, p[1]); g.n.push(0, 1, 0); g.c.push(...c); };
    for (let i = 0; i < N; i++) { const j = (i + 1) % N; put([cx, cz], dark); put(mid[j], dark); put(mid[i], dark); put(mid[i], dark); put(mid[j], dark); put(out[j], rim); put(mid[i], dark); put(out[j], rim); put(out[i], rim); } }
}
/** 路口的轮胎弧线：两道细的深色弧，从一条路拐进另一条。旧刻度：新刻度线下面一层褪色的，量的是同一段路，当年画歪了一点。都进大字和划线那一次绘制。 */
function worn(mk, R) {
  const o = { layer: LAYER.road, tint: '#17191d' };
  for (const [x, hx] of L.RV) for (const [z, hz] of L.RH) { if (R() < 0.45 || hypot(x - T.x, z - T.z) < 40) continue; const sx = R() < 0.5 ? -1 : 1, sz = R() < 0.5 ? -1 : 1, r = min(hx, hz) + 3 + R() * 3, ox = x + sx * r, oz = z + sz * r, a0 = 0.15 + R() * 0.25, a1 = 1.1 + R() * 0.35, n = 7;
    for (const w of [0, 1.7]) { const at = k => { const a = a0 + (a1 - a0) * k / n; return [ox - sx * cos(a) * (r + w - 1), 0.05, oz - sz * sin(a) * (r + w - 1)]; }; for (let k = 0; k < n; k++) mk.line(at(k), at(k + 1.08), 0.26, o); } }
  for (const g of L.GATES) { const [dx, dz] = g.d, w = g.half, at = (u, v) => [g.x + dx * u - dz * v, 0.05, g.z + dz * u + dx * v], old = { layer: LAYER.road, wear: 0.95, tint: '#7d7f7e' }; for (const u of [-10, -14, -18, 23, 43]) { mk.line(at(u, -w * 0.96), at(u + 0.7, -w * 0.96 + 3.4), 0.26, old); mk.line(at(u + 0.4, w * 0.96 - 3.4), at(u + 1.1, w * 0.96), 0.26, old); } mk.line(at(22.4, -w), at(23.6, w), 0.3, old); mk.text('20', at(24.6, w - 2.4), { ...flat(0), ...old, h: 2.2 }); }
}

/** 和 world.js 的 worldSteps 一样分段建。tools：world.js 里两边共用的几个函数。 */
export function* blockSteps(scene, { createCars, addTiles, zoneCirc, groundY }) {
  let fonts = false; loadMarkFonts().then(() => { fonts = true; });
  const b = new Builder(), R = rng(8088), R3 = rng(6161), late = [], outside = [], { GATES } = L, inside = (x, z) => abs(x) < E + 1 && z > -E - 1 && z < 146; yield;
  const city = block8City(b, L, P, F, R, zoneCirc, { bare: true, low: true, gone, outside }), { lamps, beacon } = city, armor = ND1 ? armorRing(b, L, F) : null; yield;      // 黄昏：四面的斜装甲墙和十个闸的闸墩，并进素水泥那一批

  /* ---------- 屋顶、墙上、楼与楼之间 ---------- */
  const no = new Map(), code = r => { const n = (no.get(r.zone) ?? 0) + 1; no.set(r.zone, n); return p2(r.zone + 1) + (n > 1 ? '-' + n : ''); };
  let pads = 0; const wide = [...city.roofs].sort((a, c) => a.zone - c.zone || c.w * c.d - a.w * a.d), signed = new Set(city.walls.map(w => w.x + '/' + w.z));
  for (const r of wide) { const [x0, z0, x1, z1] = r.rect, name = code(r); let n = 0; const roll = () => { const v = R3(); return ++n === 2 && v < 1 / 6 && pads++ % 6 ? v + (pads % 2 ? 4 : 5) / 6 : v; };      // 第二次掷的是屋顶样式，头六分之一是停机坪：这里的楼多半够大，六栋里就有两三栋画着 H，只留六分之一，其余写编号
    dress.roof(b, roll, { x: (x0 + x1) / 2, y: r.y + 0.02, z: (z0 + z1) / 2, w: x1 - x0 - 1.4, d: z1 - z0 - 1.4, a: 0 }, K, T, ND1 ? [] /* 黄昏小样：民居屋顶不刷编号、线框和斜条，只留机器 */ : late, name, r.q.floors > 6); if (r.kind === 'slab' && !signed.has(r.x + '/' + r.z)) dress.front(b, R3, H(r.q), K, late, R3() < 0.5 ? name : null, 0.2); }
  cables(b, city); if (DAY) { pyres(b); stains(b, rng(7011)); } yield;
  for (const k of ['far', 'fort']) { const to = k === 'far' ? 'wall' : 'facade', q = b.parts[k]; if (!q) continue; const a = (b.parts[to] ??= { p: [], n: [], c: [] }); for (const v of ['p', 'n', 'c']) a[v] = a[v].concat(q[v]); delete b.parts[k]; }      // 街区外的楼归素水泥，有窗的墙归 M.facade：房子塌了露出的断面、碎块的颜色都从这两种材质认
  const were = scene.children.length, tris = addTiles(scene, b, (cls, x, y, z) => cls === 'tower' ? C_TOWER : hypot(x - T.x, z - T.z) < 8 && y > 30 ? C_TOWER : inside(x, z) ? zoneCirc(x, z) : C_OFF); b.parts = {}; cableAlpha(scene.children.slice(were)); scene.add(apron()); yield;

  /* ---------- 大字和划线：一个材质，一次绘制 ---------- */
  for (let i = 0; i < 400 && !fonts; i++) yield;
  const mk = new Marks(), flatN = { ...flat(0), layer: LAYER.road };
  if (DAY) worn(mk, rng(7012)); for (const f of late) f(mk); dress.streets(mk, MAP, K, false, { beyond, yOf: groundY, wet, R: R3 }); yield;
  for (const g of GATES) { const [dx, dz] = g.d, w = g.half, at = (u, v = 0) => [g.x + dx * u - dz * v, 0.09, g.z + dz * u + dx * v], ns = abs(dz) > 0.5;
    mk.text(GATE[g.side] + '闸-' + p2(g.id), at(-17), { ...flatN, h: ns ? min(4, w * 0.5) : 3.4, wear: 0.4 }); for (const r of [20, 40, 60]) mk.text(String(r), at(r, w + 1.6), { ...flatN, h: 2.2, wear: 0.8 }); mk.line(at(20, -w), at(20, w), 0.35, { layer: LAYER.road, wear: 0.8 }); }
  if (ND1) { // 闸前一道骨白停止线，不留橙黑纹（橙黑只给会动的机械）；射界的字和两侧的虚线照旧。闸号写在东墩朝南的面上
    for (const g of GATES) { const [dx, dz] = g.d, w = g.half, at = (u, v = 0) => [g.x + dx * u - dz * v, 0.06, g.z + dz * u + dx * v], o = { layer: LAYER.road, wear: 0.7 }; mk.line(at(-4.6, -w + 0.3), at(-4.6, w - 0.3), 0.6, { layer: LAYER.road, wear: 0.15 }); mk.text('射界', at(33), { ...flatN, h: 4.4, wear: 0.75 }); for (const v of [-1, 1]) for (let u = 8; u < 62; u += 9) mk.line(at(u, v * (w + 0.4)), at(u + 6, v * (w + 0.4)), 0.4, o); }
    for (const { face: p, gate, s } of armor.piers) if (p) mk.text(p2(gate.id), p.at(gate.side === 'E' ? -0.85 : 0, p.len * 0.5, 0.08), { right: [1, 0, 0], up: p.up, n: p.n, h: (gate.side === 'E' ? 2.04 : 2.4) * s, num: 1, layer: LAYER.wall, tint: F.pierInk, wear: 0.1 });      // 每个闸一个墩写闸号，都在朝南的面上。东面的墙从正面接上来，盖住墩的右下角，所以那三个号往街区里侧挪、缩小一成半（ART-500）
    { const a = Math.cos(Math.PI / 8), z0 = 9.4 * a, back = (9.4 - 6) * a, l = hypot(10.6, back), ny = back / l, nz = 10.6 / l, k = 0.42; mk.text('08', [T.x, 2.4 + 10.6 * k + ny * 0.08, T.z + z0 - back * k + nz * 0.08], { right: [1, 0, 0], up: [0, nz, -ny], n: [0, ny, nz], h: 3.6, num: 1, layer: LAYER.wall, tint: F.pierInk, wear: 0.1 }); }      // 中枢斜收的底座朝南那一面写街区号（block8.js 的 spire：底 9.4、顶 6.0 的八角台，2.4 到 13 米）
  }
  // 关口两侧山墙上的黑底门牌
  for (const w of city.walls) if (w.h > 3) { const q = L.buildings.find(o => o.x0 < w.x && o.x1 > w.x && o.z0 < w.z && o.z1 + 1 > w.z), W = min((q ? q.x1 - q.x0 : 16) * 0.6, 11), at = e => [w.x, w.y, (q?.z1 ?? w.z) + 0.55 + e], o = { ...onWall(0, 1), layer: LAYER.wall }; mk.bar(at(0), W, W * 0.3, { ...o, tint: INK, wear: 0.05 }).text(GATE[w.gate.side] + '闸-' + p2(w.gate.id), at(0.08), { ...o, h: W * 0.19, wear: 0.2 }); }
  mk.ring('灯亮着的地方是我们的 中枢 08 灯亮着的地方是我们的 中枢 08 ', [T.x, 0.23, T.z], 20.4, { h: 2.6, gap: 1.4, start: Math.PI * 1.5, layer: LAYER.road, wear: 0.35 });
  if (!ND1) for (const [x, z, side] of L.BLOCKED) { const s = Math.sign(side ? x : z) * -1; mk.hazard(side ? [x + s * 5.4, 0.06, z] : [x, 0.06, z + s * 5.4], 17, 1.3, 1.1, { ...flatTo(side ? 1 : 0, side ? 0 : 1), layer: LAYER.road, tint: K.hazard, wear: 0.25 }); }      // 封死的路口：集装箱前面一道斜纹
  for (const z of L.zones) { const [x, zz] = z.relay, sx = x > (z.rect[0] + z.rect[2]) / 2 ? -1 : 1, at = [x + sx * 3.6, groundY(x, zz) + 0.04, zz]; mk.text(p2(z.id + 1), at, { ...flatN, h: 1.9, num: 1, wear: 0.2 }).frame(at, 4.2, 2.9, 0.16, { ...flatN, wear: 0.2 }); }
  { const { x, z, r } = L.helipad, y = 0.3; mk.text('H', [x, y, z], { ...flatN, h: r * 0.9, num: 1, wear: 0.25 }).frame([x, y, z], r * 1.3, r * 1.3, 0.4, { ...flatN, tint: K.hazard, wear: 0.25 }); }
  const marks = mk.build((m, b, o) => surface(m, { ...b, color: b.color + QUIET }, o), DAY ? { glow: [0, 0, 0], k: [0.8, 0.5, 0.9] } : { glow: [0.02, 0.05, 0.10], k: [0.7, 0.8, 0.9] }); M.marks = marks.material; scene.add(marks); yield;

  /* ---------- 灯：位置和强度和以前一样，关口的探照灯改成我们的暖色（冷白留给天算，STYLE.md 0） ---------- */
  const flood = '#ffc78a', baked = lamps.map(({ p, circ }) => ({ p, circ, c: '#ff9d45', k: p[1] > 5 ? 275 : 90, r: 34, ...(p[1] > 5 ? { to: [p[0], 0, p[2]], ang: 1.35, pen: 0.733 } : {}) }));
  GATES.forEach((g, i) => { const [dx, dz] = g.d, circ = GATE0 + i; for (const s of [-1, 1]) { const w = g.half + 3.5, x = g.x - dz * s * w + dx * 1.5, z = g.z + dx * s * w + dz * 1.5;
    // 长的那一道照在外面的街上：关口还立着的时候看得见尸群过来；关口倒了就是一片黑
    baked.push({ p: [x, 6, z], circ, c: flood, k: 900, r: 62, to: [x + dx * 20 + dz * s * 6, 0, z + dz * 20 - dx * s * 6], ang: 0.8, pen: 0.65 }, { p: [x, 9, z], circ, c: flood, k: 2400, r: 95, to: [g.x + dx * 46, 0, g.z + dz * 46], ang: 0.42, pen: 0.8 }); }
    // 关口里侧 20 米也看得见（GDD C.28）；外面再加一盏高的，把整条路的宽度照满
    baked.push({ p: [g.x + dx * 2, 14, g.z + dz * 2], circ, c: flood, k: 2000, r: 98, to: [g.x + dx * 66, 0, g.z + dz * 66], ang: 0.62, pen: 0.75 }, { p: [g.x - dx * 5, 10, g.z - dz * 5], circ, c: flood, k: 130, r: 28, to: [g.x - dx * 7, 0, g.z - dz * 7], ang: 1.25, pen: 0.75 }); });
  for (const d of L.depots) if (!d.always) baked.push({ p: [d.x, 7, d.z], circ: zoneCirc(d.x, d.z), c: '#ffc98c', k: 130, r: 17 });
  for (const [x, z] of [[0, 13], [0, -13], [14, 0], [-14, 0]]) baked.push({ p: [T.x + x, 14, T.z + z], circ: C_TOWER, c: '#ffc98c', k: 420, r: 45 });
  yield; const power = DAY ? { power: new Float32Array(CIRCUITS).fill(1), set(i, v) { this.power[i] = v; }, flush() {} } : bakeLights(baked, L.zoneAt);
  const cones = lampCones(lamps.filter(l => l.p[1] > 5)); if (!DAY) scene.add(cones);
  const wetLights = streaks([...lamps.map(({ p, circ }) => ({ p, circ, c: '#ff9d45', k: 0.55, w: 0.9, l: 3.6 })), ...lamps.filter(l => l.p[2] > 112).map(({ p, circ }) => ({ p: [p[0], p[1] + 3, p[2]], circ, c: '#ff9d45', k: 0.9, w: 1.2, l: 7 })), { p: beacon, circ: C_TOWER, c: '#ffe2b0', k: 1.1, w: 3, l: 12 }]); if (!DAY) scene.add(wetLights); yield;
  { // 街在哪里，1 米一个像素：挡住视线的楼从这里切开
    const n = 640, a = new Uint8Array(n * n).fill(0); for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) { const c = L.cellOf(x - 320, z - 320); a[z * n + x] = L.grid.walk[c] || hypot(x - 320 - T.x, z - 320 - T.z) < T.r + 2 ? 255 : 0; }
    for (const q of L.buildings) for (let z = max(0, Math.floor(q.z0 + 320)); z < q.z1 + 320; z++) a.fill(0, z * n + Math.floor(q.x0 + 320), z * n + Math.floor(q.x1 + 320));
    const t = new THREE.DataTexture(a, n, n, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; G.tWalk.value = t;
  }

  /* ---------- 会变的东西 ---------- */
  const warmed = new Map(), lampOf = o => o.traverse(q => { if (q.geometry && q === o.userData.fx) q.geometry = warmed.get(q.geometry) ?? (() => { const g = q.geometry.clone(), c = g.attributes.color, f = g.attributes.aF; for (let i = 0; i < c.count; i++) if (f.getZ(i) > 0.5 && c.getZ(i) > c.getX(i) * 0.6) c.setXYZ(i, c.getX(i) * 1.05, c.getY(i) * 0.70, c.getZ(i) * 0.38); warmed.set(q.geometry, g); return g; })(); });
  for (const w of new Set(GATES.map(g => g.half * 2 + 8))) { const o = barrier(w); for (const s of ['hurt', 'broken']) { yield; o.userData.setState(s); } yield; }      // 路障不在模型包里（catalog.js 的 pack: false）：六个现场生成，一次一个，中间让页面喘口气；下面用的是缓存
  const near = o => o.traverse(q => { if (q.isMesh) onlyNear(q); }), states = ['ok', 'hurt', 'broken'], farGate = farBank(scene, GATES.map(g => ({ kind: g.half * 2 + 8, spot: { x: g.x + g.d[0] * 0.7, y: 0, z: g.z + g.d[1] * 0.7, ry: atan2(g.d[0], g.d[1]) } })), states, (w, s) => { const o = barrier(+w); o.userData.setState(s); if (!DAY) lampOf(o.children[0]); return o.children[0]; });      // 全图里一次画完（world-far.js）
  const gates = GATES.map((g, no) => { const o = barrier(g.half * 2 + 8), u = o.userData, turn = u.setState; for (const s of ['broken', 'hurt', 'ok']) turn(s); u.setState = s => { turn(s); farGate(no, s); }; near(o); if (!DAY) for (const c of o.children) lampOf(c); o.position.set(g.x + g.d[0] * 0.7, 0, g.z + g.d[1] * 0.7); o.rotation.y = atan2(g.d[0], g.d[1]); scene.add(o); o.traverse(q => { if (q.castShadow = DAY && !!q.isMesh && !q.material.transparent) slim(q, 0.16); }); return o; });
  const box3 = (lit, dark) => { const o = X.relay(), p = o.userData.parts; p.lit.scale.setScalar(lit ? 1 : 1e-4); p.dark.scale.setScalar(dark ? 1 : 1e-4); return o; }, poses3 = { lit: box3(1, 0), red: box3(0, 1), out: box3(0, 0) }, farBox = farBank(scene, L.zones.map(q => ({ kind: 'box', spot: { x: q.relay[0], y: groundY(...q.relay), z: q.relay[1], ry: 0 } })), ['lit', 'red', 'out'], (k, s) => poses3[s]);
  const relays = L.zones.map((q, i) => { const o = X.relay(), u = o.userData, { setLit, tick } = u; let on = true; u.setLit = v => { setLit.call(u, v); if (v !== on) { on = v; farBox(i, v ? 'lit' : 'red'); } }; if (tick) u.tick = t => { tick.call(u, t); if (!on) farBox(i, sin(t * Math.PI * 1.25) > -0.3 ? 'red' : 'out'); }; near(o); o.position.set(q.relay[0], groundY(...q.relay), q.relay[1]); scene.add(o); o.traverse(m => { m.castShadow = DAY && !!m.isMesh && !m.material.transparent; }); return o; });
  if (DAY) { // 所有配电箱的影子合成一次绘制，给太阳的小影子图用（day-scene.js 会关掉它们各自的影子）
    const o = X.relay(); o.userData.setLit(true); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(bake(o)[0].position, 3)); const h = herd(scene, [], relays.length, 6, [], [[g, M.soft]]); relays.forEach((q, i) => { q.updateMatrix(); h.set(i, q.matrix); });
  }
  const mark = X.respawnMark(15.5, 0.2); mark.position.set(T.x, 0, T.z); mark.traverse(q => { q.castShadow = false; }); scene.add(mark);
  return { market: null, power, gates, relays, mark, beacon, cones, wetLights, fleet: createCars(scene, city.cars, R, F.cars), tris: tris + mk.quads * 2, lamps, outside };
}
