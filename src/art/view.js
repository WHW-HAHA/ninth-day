// 素材台里看单个素材的那一格：docs/art/view.html（素材台用 iframe 嵌它，art-sheet 用它出图）。
// 夜战和白昼用的是游戏里那座真实的街区和光；棚拍、剪影在高空拍，不受街灯影响。
// ?time=night|day&city=block8|shanghai|tokyo（不写就是第八街区）。C-135：每项摆在它出现的城里；棚拍底板中性灰；local = 物件所在位置的全图裁切。外面用 postMessage({ show: {...} }) 或 window.__show({...}) 控制，字段见 show()。
import '../game/city.js';                                       // 第一个：按 ?city= 选城，下面的模块加载时就按地图算东西
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { M, G, SEEN, C_ON, C_TOWER } from '../game/look.js';
import { worldSteps, groundY, roofAt } from '../game/world.js';
import { walkerGeometry, walkerMaterial } from '../game/walker.js';
import { PYRES } from '../game/day-town.js';
import * as B8 from './make/block8.js';
import { lampShrine } from './make/style-shrine.js';
import { prism, rectPoly, shade } from './make/style-fort.js';
import { shanghaiPal } from './make/shanghai.js';
import { createPack } from './make/beast-pack.js';
import { resolve } from './tokens.js';
import { Builder, rng } from '../builder.js';
import pPackSh from '../../assets/params/foe.packsh.json';
import pPackTk from '../../assets/params/foe.packtk.json';
import { createStage } from '../game/stage.js';
import { createFx } from '../game/fx.js';
import { createDay } from '../game/day-scene.js';
import { DAY, DAYPAL, SUN, DU } from '../game/day.js';
import { C } from './tokens.js';
import { STYLES } from '../styles.js';
import * as X from '../game/models.js';
import { CATALOG, byId } from './catalog.js';
import { arsenalRig } from './arsenal-rig.js';                  // 己方单位：和游戏同一份动作代码
import { loadModels, override, proto } from './baked.js';
import { stamp, MAT } from '../game/kit.js';
import { beast } from './make/beast-pack.js';                 // 变异兽：游戏里的 models.js 还没有它们时，素材台自己装上材质和动作

// 与 src/game/main.js 的 NIGHT 同一组数（那边是局部常量；art-check 会核对两边一致）
const NIGHT = { bg: '#110d05', fog: '#171104', sky: '#f6fbff', soil: '#434446', hemi: 0.384, sun: '#fafeff', sunK: 0.383, ex: 1.32, fogK: 0.0018 };
if (L.free) Object.assign(NIGHT, { bg: '#0b0f15', fog: '#10161f', sky: '#a9b6c6', soil: '#252d3a', hemi: L.city === 'tokyo' ? 1.5 : 1.2, sun: '#c6d2e2', sunK: 0.8, ex: 1.4, fogK: 0.0010 });      // 同 main.js
const MOON = L.free ? [-190, 230, 90] : [170, 230, -120], FLAT_BG = '#4e4e4e', BLACK_BG = '#7a7a7a';
const TAN = Math.tan(15 * Math.PI / 180), PITCH = 55 * Math.PI / 180, PXM = 10.4, UP = 600, rad = v => v * Math.PI / 180, P = DAY ? DAYPAL : STYLES.A.pal;
const stage = createStage('high'), { scene, renderer, camera, look, rig, composer } = stage; stage.resize();
const hemi = new THREE.HemisphereLight(NIGHT.sky, NIGHT.soil, NIGHT.hemi), sun = new THREE.DirectionalLight(NIGHT.sun, NIGHT.sunK), rim = new THREE.DirectionalLight('#ffffff', 0); scene.background = new THREE.Color(NIGHT.bg); scene.fog = new THREE.FogExp2(NIGHT.fog, NIGHT.fogK); scene.add(hemi, sun, rim, rim.target);
sun.position.set(...MOON); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 700 }); sun.shadow.mapSize.setScalar(4096); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.12; renderer.shadowMap.autoUpdate = false;
const root = new THREE.Group(), eye = new THREE.PerspectiveCamera(30, 1, 1, 2000), black = new THREE.MeshBasicMaterial({ color: '#000', fog: false }); scene.add(root); eye.layers.enable(1);
let fx, world, sunny = null, S = { id: 'unit.anvil.cn', v: null, light: DAY ? 'day' : 'night', size: 'near', team: 'me', yaw: 35, pitch: 27, zoom: 1, live: false, patch: null }, model = null, dirty = 3, clock = 0.6, spots = {}, held = null;

/* ---------- 摆在哪 ---------- */
const shaded = (x, z) => { for (let s = 2; s < 60; s += 2) if (roofAt(x + SUN.x * s, z + SUN.z * s) > SUN.y * s + 0.5) return true; return false; };
/** 从南面 55° 看过去有没有被楼挡住：朝镜头方向每 2 米量一次楼高。 */
const hidden = (x, z, y = 1, r = 0) => { for (let s = r + 1; s < 70; s += 2) if (roofAt(x, z + s) > y + s * Math.tan(PITCH)) return true; return false; };
const inMap = (x, z) => Math.abs(x) < L.size / 2 - 10 && Math.abs(z) < L.size / 2 - 10;
/** 一处空地：周围 r 米走得通，没被楼挡住，离塔不远不近，最好挨着路灯、没有停着的车。第八街区和原来的挑法一致。 */
function openStreet(r = 5) {
  let best = null, top = -1e9; const lamps = world.lamps.filter(l => l.p[1] > 5).map(l => l.foot ?? [l.p[0], l.p[2]]);
  for (const [lx, lz] of lamps) for (const k of [7, 10, 14, 20, 28]) for (let i = 0; i < 8; i++) {
    const x = lx + Math.cos(i * Math.PI / 4) * k, z = lz + Math.sin(i * Math.PI / 4) * k, far = Math.hypot(x - L.TOWER.x, z - L.TOWER.z); if (!inMap(x, z) || far < 45 || !L.unitFree(x, z, r)) continue;
    const car = Math.min(99, ...world.fleet.list.map(c => Math.hypot(c.x - x, c.z - z))), v = Math.min(car, r + 11) - (DAY && shaded(x, z) ? 30 : 0) - (hidden(x, z, 1, 0) ? 40 : 0) - Math.abs(k - 7) - Math.abs(far - 90) * 0.04;
    if (v > top) { top = v; best = [x, z]; }
  }
  return best;
}
/** 给一件放进城里的东西找地方：需要的半径越大越难找，找不到就缩小。 */
function room(r) { for (let q = Math.min(r, 34); q >= 3; q *= 0.8) { const p = openStreet(q); if (p) return p; } return [0, 60]; }
const pickNear = (list, pos, ref = [L.TOWER.x, L.TOWER.z + 70]) => [...list].sort((p, q) => { const [a, b] = pos(p), [c, d] = pos(q); return Math.hypot(a - ref[0], b - ref[1]) - Math.hypot(c - ref[0], d - ref[1]); });
const boxR = q => Math.max(q.x1 - q.x0, q.z1 - q.z0) / 2, mid = q => [(q.x0 + q.x1) / 2, (q.z0 + q.z1) / 2];
/** 城里现成的一栋：种类对、10 层以下（更高的游戏画成装甲塔）、南面没有更高的楼挡着、占地大。 */
function house(kind) {
  const l = L.buildings.filter(q => q.kind === kind); if (!l.length) return null;
  const score = q => { const [x, z] = mid(q); return (q.floors < 10 ? 100 : 0) + (hidden(x, z, q.h * 0.6, (q.z1 - q.z0) / 2) ? 0 : 60) + Math.min(boxR(q), 30) - Math.hypot(x - L.TOWER.x, z - L.TOWER.z) * 0.1; };
  return l.sort((p, q) => score(q) - score(p))[0];
}
const floorsOf = n => [...L.buildings].filter(q => q.kind !== 'hospital').sort((p, q) => Math.abs(p.floors - n) - Math.abs(q.floors - n) || Math.hypot(p.x0, p.z0) - Math.hypot(q.x0, q.z0))[0];
const farHouse = () => pickNear(world.outside.filter(q => q.x1 - q.x0 > 12), mid, [-236, -40])[0];
const at = (x, z, r, h, extra) => ({ x, z, r, h, there: true, ...extra }), ofHouse = q => at(...mid(q), boxR(q), q.h, { house: q });
const landmark = (type, kind) => L.landmarks.find(m => m.type === type && (!kind || m.kind === kind));
/** 这一项在当前这座城里是哪一个现成的东西；城里没有就返回 null（另外摆一个）。 */
function real(a) {
  const id = a.id, T = L.TOWER;
  if (!L.free) {
    if (id === 'building.low') return ofHouse(floorsOf(3)); if (id === 'building.mid') return ofHouse(floorsOf(6)); if (id === 'building.tower') return ofHouse(floorsOf(10));
    if (id === 'landmark.hospital') return ofHouse(L.buildings.find(q => q.kind === 'hospital')); if (id === 'building.far') { const q = farHouse(); return at(...mid(q), boxR(q), 9, { house: q }); }
    if (id === 'landmark.lighthouse') return at(T.x, T.z, T.r, 45); if (id === 'landmark.respawn') return at(T.x, T.z, 17, 4);
    if (id === 'prop.barricade') { const g = L.GATES.find(q => q.d[1] < -0.9) ?? L.GATES[0]; return at(g.x + g.d[0] * 0.7, g.z + g.d[1] * 0.7, g.half + 4, 3); }
    if (id === 'prop.relay') { const [x, z] = pickNear(L.zones.map(q => q.relay), p => p).find(p => !hidden(p[0], p[1], 3)); return at(x, z, 1.5, 6); }
    if (id === 'prop.lamp') { const p = pickNear(L.props.filter(q => q.type === 'lamp'), q => [q.x, q.z]).find(q => !hidden(q.x, q.z, 3)); return at(p.x, p.z, 2, 8); }
    if (id === 'prop.tree') { const all = L.props.filter(q => q.type === 'tree').filter((q, i) => i % 7 === 0), p = pickNear(all, q => [q.x, q.z]).find(q => !hidden(q.x, q.z, 2)) ?? all[0]; return at(p.x, p.z, 2.5, 5); }
    if (id === 'prop.car') { const c = pickNear(world.fleet.list, q => [q.x, q.z]).find(q => !hidden(q.x, q.z, 1)); return at(c.x, c.z, 2.5, 1.6); }
    if (id === 'prop.containers') { const [x, z] = pickNear(L.BLOCKED, p => p)[0]; return at(x, z, 10, 5); }
    if (id === 'prop.fence') { const [x0, z0, x1, z1] = [...L.fences].sort((p, q) => Math.hypot(q[2] - q[0], q[3] - q[1]) - Math.hypot(p[2] - p[0], p[3] - p[1])).find(f => !hidden((f[0] + f[2]) / 2, (f[1] + f[3]) / 2, 2)) ?? L.fences[0]; return at((x0 + x1) / 2, (z0 + z1) / 2, Math.min(12, Math.hypot(x1 - x0, z1 - z0) / 2), 3); }
    if (id === 'prop.pyre' && DAY) return at(PYRES[0][0], PYRES[0][1], 5, 2);
    return null;
  }
  const kind = { 'building.tk-pencil': 'pencil', 'building.tk-station': 'station', 'landmark.tk-shrine': 'shrine', 'building.sh-lilong': 'lilong', 'building.sh-deco': 'deco', 'building.sh-bund': 'bund', 'building.sh-godown': 'godown', 'city.tokyo': 'pencil', 'city.shanghai': 'deco' }[id];
  if (kind) { const q = house(kind); if (!q) return null; const o = ofHouse(q); if (a.kind === 'building' && id.startsWith('city.')) o.r = 45; return o; }
  if (id === 'landmark.tk-tower') return at(T.x, T.z, 16, 108); if (id === 'landmark.sh-tower') return at(T.x, T.z, 16, 78);
  if (id === 'landmark.sh-truss') { const m = landmark('bridge', 'truss'); return at(m.x, m.z, (m.len ?? 40) / 2 + 2, 12); }
  if (id === 'landmark.tk-viaduct') { const m = landmark('viaduct'), p = m.pts, q = p ? p[Math.floor(p.length / 2)] : [m.x, m.z]; return at(q[0], q[1], 40, 12); }
  return null;
}
const FIXED = { 'foe.walker': 4, 'foe.packsh': 3, 'foe.packtk': 3 };
function where(a) {
  const o = real(a); if (o) return o;
  if (!spots[a.id]) spots[a.id] = room(FIXED[a.id] ?? Math.max(5, (a.size ?? 8) * 0.45));
  const [x, z] = spots[a.id]; return { x, z, r: (a.size ?? 8) / 2, h: a.mid ? a.mid * 2 : 3, there: false };
}

/* ---------- 现在游戏里用的生成函数（C-105 之后第八街区换过的，登记表里还是旧的；棚拍按现在的拍） ---------- */
const F8 = () => B8.palette(DAY), centred = q => ({ ...q, x0: -(q.x1 - q.x0) / 2, x1: (q.x1 - q.x0) / 2, z0: -(q.z1 - q.z0) / 2, z1: (q.z1 - q.z0) / 2 });
const b8house = (b, o) => B8.house(b, F8(), rng(41), centred(o.house), { x: 0, z: 100 });
const NOW = L.free ? {} : {
  'building.low': b8house, 'building.mid': b8house, 'building.tower': b8house, 'landmark.hospital': b8house,
  'building.far': (b, o) => { const q = centred(o.house), F = F8(); prism(b, 'far', F.far, [[q.x0, q.z0], [q.x1, q.z0], [q.x1, q.z1], [q.x0, q.z1]], 0, 9.6, { top: shade(F.far, 0.7) }); },
  'landmark.lighthouse': b => B8.spire(b, F8(), { x: 0, z: 0, r: L.TOWER.r }, { low: true }),
  'prop.lamp': b => { const F = F8(); lampShrine(b, { post: F.post, hood: F.hood, lamp: shanghaiPal(DAY).lamp }, 0, 0, 0, true, []); },
  'prop.tree': b => { B8.tree(b, { trunk: C.b8Trunk }, F8(), rng(7), -2, 0, 1.2); B8.tree(b, { trunk: C.b8Trunk }, F8(), rng(7), 2, 0, 1.2, true); },
  'prop.containers': b => B8.containers(b, F8(), rng(5), 0, 0, 0),
  'prop.fence': b => B8.wallRun(b, F8(), -9, 0, 9, 0),
};
/** 行尸：和尸群同一套几何和顶点动作，状态贴图里手填几具（x, y, z, 朝向, 步子相位, 走还是跑）。 */
function walkers(x, y, z, yaw) {
  const list = [[-2.6, 0.4, 0, .10], [-1.1, -0.9, 0, .35], [0.2, 0.7, 0, .62], [1.5, -0.5, 1, .22], [2.8, 0.5, 0, .80]], n = list.length, a = new Uint32Array(n * 4), c = new Uint32Array(n * 4), f = new Float32Array(1), u = new Uint32Array(f.buffer), bits = v => { f[0] = v; return u[0]; };
  list.forEach(([dx, dz, run, ph], i) => { const cs = Math.cos(yaw), sn = Math.sin(yaw), vx = Math.sin(yaw) * (run ? 3 : 1.2), vz = Math.cos(yaw) * (run ? 3 : 1.2), head = Math.round(((yaw / (2 * Math.PI)) % 1 + 1) % 1 * 512) & 511;
    a.set([bits(x + dx * cs + dz * sn), bits(z - dx * sn + dz * cs), bits(vx), bits(vz)], i * 4); c.set([bits(y), 0, 0, (1 | run << 3 | Math.round(ph * 511) << 4 | head << 13 | (97 + i * 211) << 22) >>> 0], i * 4); });
  const tex = d => { const t = new THREE.DataTexture(d, n, 1, THREE.RGBAIntegerFormat, THREE.UnsignedIntType); t.internalFormat = 'RGBA32UI'; t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; }, blank = new THREE.DataTexture(new Uint8Array(4), 1, 1), heap = new THREE.DataTexture(new Float32Array(4), 1, 1, THREE.RGBAFormat, THREE.FloatType); blank.needsUpdate = heap.needsUpdate = true;
  const geo = walkerGeometry(0); geo.instanceCount = n; const mesh = new THREE.Mesh(geo, walkerMaterial(M.horde, { s0: { value: tex(a) }, s1: { value: tex(c) }, f0: { value: blank }, f2: { value: blank }, tHeap: { value: heap }, uLive: { value: n }, uT: { value: 0.6 }, uGrow: { value: 1 }, uSky: { value: 0.85 }, uSpd: { value: new THREE.Vector2(1.2, 3) } }));
  return { mesh, bodies: [mesh], box: [6.4, 2.1, 2.6] };
}
/** 犬群：和游戏同一个 createPack，两种各一只。 */
function packs(city, x, y, z, yaw) {
  const p = createPack(resolve(city === 'tokyo' ? pPackTk : pPackSh), city, { base: M.horde, seen: SEEN, night: !DAY, max: 2 }), dx = Math.cos(yaw) * 1.1, dz = -Math.sin(yaw) * 1.1;
  for (let k = 0; k < 2; k++) p.set(k, x + (k ? dx : -dx), y, z + (k ? dz : -dz), yaw, 0, k, 3 + k); p.count(2); return { mesh: p.mesh, bodies: [p.body], box: [4.2, 1.3, 2.2] };
}
/** 顶点在着色器里摆的那几种，剪影：换不了材质，就在原材质后面把颜色写死成黑。 */
function darken(mesh) { const m = mesh.material, old = m.onBeforeCompile, key = m.customProgramCacheKey(); m.onBeforeCompile = (sh, r) => { old(sh, r); sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor=vec4(0.,0.,0.,1.);'); }; m.customProgramCacheKey = () => 'black' + key; m.fog = false; m.needsUpdate = true; }

/* ---------- 造一个 ---------- */
function build(a, s, spot, air) {
  const team = X.TEAM[s.team], v = s.v ?? a.variants?.[0] ?? {}; let o;
  if (FIXED[a.id]) { const yaw = rad(s.yaw), y = air ? UP : groundY(spot.x, spot.z), c = a.id === 'foe.walker' ? walkers(air ? 0 : spot.x, y, air ? 0 : spot.z, yaw) : packs(a.id === 'foe.packtk' ? 'tokyo' : 'shanghai', air ? 0 : spot.x, y, air ? 0 : spot.z, yaw); o = c.mesh; o.userData.custom = c; o.traverse(m => { m.frustumCulled = false; }); return o; }
  if (a.from === 'live') {
    const k = a.id.split('.')[1]; o = a.like ? arsenalRig(a, team, v) : k === 'barricade' ? X.barricade(v.w, v.nd) : k === 'relay' ? X.relay() : k === 'roadblock' ? X.roadblock(v.st) : k === 'respawn' ? X.respawnMark(v.r, v.y) : X[k] ? X[k](team) : beast(stamp(proto(a.id)), MAT.brute); if (k === 'barricade') o.userData.setState(['ok', 'hurt', 'broken'][v.st]);
    o.userData.move = t => { const u = o.userData; if (k === 'owl') u.spin(t); else if (k === 'relay') u.tick(t); else u.pose?.(t, k === 'wick' ? s.state ?? 'aim' : s.state ?? 'walk'); };
  } else { o = new THREE.Group(); const now = NOW[a.id], b = now ? new Builder() : a.make(a.look === 'day' ? DAYPAL : P, DAY);      /* 只有白昼的物件，夜里那一页也用白昼的颜色生成 */ if (now) now(b, spot); for (const c of Object.keys(b.parts)) { const g = b.geometry(c), cls = c === 'far' ? 'wall' : c === 'fort' ? 'facade' : c; if (cls !== 'soft' && cls !== 'metal') g.setAttribute('aZ', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count), 1)); o.add(new THREE.Mesh(g, M[cls] ?? M.soft)); }      o.userData.solidAll = true; if (a.id === 'prop.car') o.traverse(m => { if (m.isMesh) { const c = m.geometry.attributes.color, k = new THREE.Color((DAY ? DAYPAL : STYLES.A.pal).cars?.[0] ?? '#8a8f96'); if (!L.free) k.set(F8().cars[0]); for (let i = 0; i < c.count; i++) if (c.getX(i) > 0.9 && c.getY(i) > 0.9 && c.getZ(i) > 0.9) c.setXYZ(i, k.r, k.g, k.b); } }); }
  o.traverse(m => { if (m.isMesh) { m.frustumCulled = false; m.castShadow = !m.material.transparent; m.receiveShadow = true; } }); return o;
}
function drop() { if (model) { root.remove(model); model = null; } }

/** id, v 变体, light: night|day|studio|black|card, size: near|game|map|local|fit, team: me|mate|other, yaw/pitch（度）, zoom, shift 画面平移（占画面的比例）, live 动起来, patch 临时参数, state 姿势, bg 棚拍底色。fit：按实际外框取景（C-135 的标准图） */
export function show(next) {
  const was = S; S = { ...S, ...next }; if (next.id && next.id !== was.id) { override(was.id, null); if (!('patch' in next)) S.patch = null; if (!('v' in next)) S.v = null; S.state = next.state; } const a = byId(S.id); if (!a || (a.from === 'note' && !FIXED[a.id])) return drop();
  if ('patch' in next || next.id !== undefined) override(a.id, S.patch); drop(); const air = S.light === 'studio' || S.light === 'black' || S.light === 'card', spot = where(a), yaw = rad(S.yaw), H = stage.H;
  model = build(a, S, spot, air); const custom = model.userData.custom; held = { a, air, at: spot, mark: null };
  if (!custom) { if (air) model.position.set(0, UP, 0); else model.position.set(spot.x, a.fly ?? groundY(spot.x, spot.z), spot.z); }
  if (a.fly) { model.userData.setAltitude(air ? 0.9 : a.fly); if (air) { const f = model.userData.fx; if (f) f.visible = false; } }
  if (!custom) { model.visible = air || !spot.there; model.rotation.y = air || !S.fixed ? yaw : 0; } root.add(model);
  if (S.light === 'black') { if (custom) custom.bodies.forEach(darken); else model.traverse(m => { if (m.isMesh || m.isPoints || m.isSprite) { if (m.isMesh && (model.userData.solidAll ? !m.material.transparent : m === model.userData.body || m.userData.solid)) m.material = black; else m.visible = false; } }); }
  if (custom && air) custom.mesh.children.forEach(m => { if (!custom.bodies.includes(m)) m.visible = false; });
  const size = a.size ?? 8, y = S.size === 'game' && !air ? 0 : a.mid ?? 1; let d, pitch, centre = null;
  if (S.size === 'fit') {                                   // 按外框取景：near 27°，其余和游戏一样 55°
    const box = air || !spot.there ? bounds(air) : new THREE.Box3(new THREE.Vector3(spot.x - spot.r, 0, spot.z - spot.r), new THREE.Vector3(spot.x + spot.r, spot.h, spot.z + spot.r));
    pitch = S.light === 'studio' ? rad(S.pitch) : PITCH; centre = box.getCenter(new THREE.Vector3()); const game = H / (2 * TAN * PXM); d = fit(box, centre, pitch, S.light === 'studio' ? 0.78 : 0.72);
    if (!air) d = Math.max(d, game / (a.kind === 'building' || a.kind === 'landmark' ? 1.4 : 2));      // 街上的图最多比游戏里放大两倍（大东西 1.4 倍）
  } else if (S.size === 'local') { pitch = rad(64); d = Math.max(260, spot.r * 6) / (2 * TAN * 16 / 9); centre = new THREE.Vector3(spot.x, 0, spot.z); }
  else if (S.size === 'game') { d = H / (2 * TAN * PXM) / S.zoom; pitch = PITCH; } else if (S.size === 'map') { d = Math.max(430 / (2 * TAN), 470 / (2 * TAN * stage.W / H)) * 0.99 / S.zoom; pitch = 64 * Math.PI / 180; } else { d = size / (2 * TAN) * 1.12 / Math.min(1, stage.W / H / 1.2) / S.zoom; pitch = rad(S.pitch); }
  const cx = centre ? centre.x : air ? 0 : S.size === 'map' ? 0 : spot.x, cz = centre ? centre.z : air ? 0 : S.size === 'map' ? -24 : spot.z, base = (air ? UP : model.position.y) * (S.size === 'map' ? 0 : 1), spin = spot.there && !air && S.size === 'near' ? yaw : 0, cy = centre ? centre.y : base + (S.size === 'map' ? 0 : y);
  place(cx, cy, cz, d, pitch, spin); if (S.shift) eye.setViewOffset(stage.W, stage.H, S.shift[0] * stage.W, S.shift[1] * stage.H, stage.W, stage.H); else eye.clearViewOffset(); eye.updateProjectionMatrix(); eye.updateMatrixWorld(); eye.userData.px = 2 * TAN / renderer.domElement.height;
  if (S.size === 'local') held.mark = outline(new THREE.Box3(new THREE.Vector3(spot.x - spot.r, 0, spot.z - spot.r), new THREE.Vector3(spot.x + spot.r, spot.h, spot.z + spot.r)));
  camera.position.copy(eye.position); camera.quaternion.copy(eye.quaternion); camera.updateMatrixWorld(); rig.d = d; rig.focus.set(cx, 0, cz); rig.map = S.size === 'map' || S.size === 'local' ? 1 : 0; composer.passes[0].camera = eye; light(air); dirty = 3; info();
}
function place(cx, cy, cz, d, pitch, spin = 0) { eye.fov = 30; eye.aspect = stage.W / stage.H; eye.near = Math.max(0.5, d - 220); eye.far = d + (held?.air ? 380 : 600); eye.position.set(cx + Math.sin(spin) * Math.cos(pitch) * d, cy + Math.sin(pitch) * d, cz + Math.cos(spin) * Math.cos(pitch) * d); eye.lookAt(cx, cy, cz); eye.clearViewOffset(); eye.updateProjectionMatrix(); eye.updateMatrixWorld(); }
const corners = b => Array.from({ length: 8 }, (_, i) => new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(eye));
/** 把外框摆到占画面 k 那么大要多远。 */
function fit(box, c, pitch, k) { let d = 100; for (let i = 0; i < 4; i++) { place(c.x, c.y, c.z, d, pitch); const m = Math.max(...corners(box).map(p => Math.max(Math.abs(p.x), Math.abs(p.y)))); d = Math.max(4, d * m / k); } return d; }
function outline(box) { const l = corners(box), x = l.map(p => (p.x + 1) / 2), y = l.map(p => (1 - p.y) / 2); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; }
/** 模型真正看得见的部分有多大（不算地上的影子片和光效）。 */
function bounds(air) {
  const custom = model.userData.custom;
  if (custom) { const [w, h, dp] = custom.box, x = air ? 0 : held.at.x, z = air ? 0 : held.at.z, y = air ? UP : groundY(x, z), r = Math.max(w, dp) / 2; return new THREE.Box3(new THREE.Vector3(x - r, y, z - r), new THREE.Vector3(x + r, y + h, z + r)); }
  model.updateMatrixWorld(true); const b = new THREE.Box3(), one = new THREE.Box3(), skip = model.userData.fx;
  model.traverseVisible(m => { if (!m.isMesh || m === skip || m.material.transparent) return; if (m.isSkinnedMesh) { m.computeBoundingBox(); one.copy(m.boundingBox); } else { m.geometry.computeBoundingBox(); one.copy(m.geometry.boundingBox); } b.union(one.applyMatrix4(m.matrixWorld)); });
  return b.isEmpty() ? b.setFromCenterAndSize(model.position, new THREE.Vector3(4, 4, 4)) : b;
}
function light(air) {
  const n = NIGHT; rim.intensity = 0; look.hurt.value = 0; look.sat.value = 1; world.cones && (world.cones.visible = !air);
  if (air) { const card = S.light === 'card'; scene.background = new THREE.Color(S.bg ?? (S.light === 'black' ? BLACK_BG : S.light === 'card' ? '#23272c' : FLAT_BG)); scene.fog.density = 0; look.vg.value = 0; look.day.value = 0; look.ex.value = 1.5; hemi.color.set('#cfd6de'); hemi.groundColor.set('#3a3836'); hemi.intensity = card ? 1.9 : 1.9; sun.color.set(card ? '#fff6ea' : '#ffffff'); sun.intensity = card ? 3.9 : 3.3; sun.position.set(-120, 230, 160); sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld(); if (card) { rim.color.set('#9fc4ff'); rim.intensity = 6; rim.position.set(90, UP + 60, -120); rim.target.position.set(0, UP, 0); rim.target.updateMatrixWorld(); } G.uXr.value.set(0, 0, 1, 0); return; }
  if (DAY) { sunny.placeSun(); hemi.color.set('#ffffff'); sunny.sky(0, 0, 0); if (scene.background?.isColor !== true) scene.background = new THREE.Color('#cbb796'); look.vg.value = 0.42; }
  else { scene.background = new THREE.Color(n.bg); scene.fog.density = n.fogK * 190 / rig.d; hemi.color.set(n.sky); hemi.groundColor.set(n.soil); hemi.intensity = n.hemi; sun.color.set(n.sun); sun.intensity = n.sunK; sun.position.set(...MOON); sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld(); look.ex.value = n.ex; look.day.value = 0; look.vg.value = 0.85; look.sat.value = 0.92; }
  G.uXr.value.set(held.at.x, held.at.z, 62, S.size === 'game' && held.a.from === 'live' && !held.at.there ? 1 : 0); renderer.shadowMap.needsUpdate = true;
}
function info() { const where = held && { x: Math.round(held.at.x), z: Math.round(held.at.z), there: held.at.there, air: held.air, city: L.city ?? 'block8' }; const u = model?.userData ?? {}; let tris = u.tris ?? 0; if (!u.tris) model?.traverse(m => { if (m.isMesh) tris += m.geometry.attributes.position.count / 3; }); const msg = { ready: true, id: S.id, day: DAY, tris: Math.round(tris), light: S.light, size: S.size, where }; parent !== window && parent.postMessage(msg, '*'); return msg; }

/* ---------- 画 ---------- */
function draw(t) {
  X.tickModels(t); G.uClk.value = t; model?.userData.move?.(t); fx.far.d = rig.d; if (!held?.air && DAY) { sunny.zones(zones, 0.016, '', 0); sunny.frame(0.5); sunny.castShadows([root], crowd); }
  fx.update(t, eye, renderer.domElement.height); fx.rain.k.value = held?.air || DAY ? 0 : 0.1 * (S.size === 'map' ? 0.2 : 1); fx.rain.c.value.copy(rig.focus); fx.beams.visible = false; stage.render();
}
const zones = L.zones.map(() => ({ dark: false, light: 1 })), crowd = { group: new THREE.Group() };
/** 出图用：摆好、画几帧，返回画布。 */
window.__show = o => { show(o); for (let i = 0; i < 3; i++) draw(clock); return info(); };
window.__png = (type = 'image/png', q) => {
  draw(clock); const src = renderer.domElement; if (!held?.mark) return src.toDataURL(type, q);
  const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d'); g.drawImage(src, 0, 0); const [a, b, e, f] = held.mark, w = Math.max(30, (e - a) * c.width + 8), h = Math.max(30, (f - b) * c.height + 8), x = (a + e) / 2 * c.width - w / 2, y = (b + f) / 2 * c.height - h / 2;
  g.strokeStyle = '#000'; g.lineWidth = 5; g.strokeRect(x, y, w, h); g.strokeStyle = '#35f0ff'; g.lineWidth = 2; g.strokeRect(x, y, w, h); return c.toDataURL(type, q);
};
/** 透明底：同一画面用黑底和白底各拍一次，两次的差就是透明度。 */
window.__cut = async (o, w, h, type = 'image/webp', q = 0.92) => {
  const grab = bg => { window.__show({ ...o, bg }); draw(clock); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(renderer.domElement, 0, 0, w, h); return [c, g, g.getImageData(0, 0, w, h)]; };
  const bloom = stage.bloom.enabled; stage.bloom.enabled = !o.sharp; const [c, g, A] = grab('#000000'), B = grab('#ffffff')[2], a = A.data, b = B.data, a0 = [a[0], a[1], a[2]], b0 = [b[0], b[1], b[2]]; stage.bloom.enabled = bloom; let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let i = 0; i < a.length; i += 4) { let k = 0; for (let q2 = 0; q2 < 3; q2++) k += (b[i + q2] - a[i + q2]) / Math.max(1, b0[q2] - a0[q2]) / 3; let f = 1 - k; f = f < 0.02 ? 0 : f > 0.985 ? 1 : f; const glow = Math.max(a[i] - a0[0], a[i + 1] - a0[1], a[i + 2] - a0[2], 0) / 255; f = Math.max(f, glow > 0.03 ? Math.min(1, glow) : 0); for (let q2 = 0; q2 < 3; q2++) a[i + q2] = f ? Math.min(255, Math.max(0, a[i + q2] - a0[q2] * (1 - f)) / f) : 0; a[i + 3] = f * 255; const x = i / 4 % w, y = i / 4 / w | 0; if (f < 0.98) { const m = Math.min(x, y, w - 1 - x, h - 1 - y) / (Math.min(w, h) * 0.14); if (m < 1) a[i + 3] *= m * m * (3 - 2 * m); } else { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
  g.putImageData(A, 0, 0); return { url: c.toDataURL(type, q), box: [x0, y0, x1, y1] };
};
/** 剪影排队：所有单位和敌人，按游戏里的角度和大小排成一排。k：放大几倍。 */
window.__row = (ids, k = 1, gap = 3) => {
  drop(); S = { ...S, light: 'black', size: 'game', id: ids[0], patch: null }; held = { a: byId(ids[0]), air: true, at: { x: 0, z: 0 } }; const g = new THREE.Group(), out = []; let x = 0;
  for (const id of ids) { const a = byId(id), o = build(a, { ...S, v: null, state: undefined }); o.rotation.y = rad(35); if (a.fly) o.userData.setAltitude(0.9); o.userData.move?.(0.6); o.updateMatrixWorld(true); const body = o.userData.body, box = new THREE.Box3().setFromObject(body, true), w = box.max.x - box.min.x; o.position.x = x - box.min.x; o.position.z = -(box.max.z + box.min.z) / 2; out.push([id, x + w / 2, w]); x += w + gap; o.traverse(m => { if (m.isMesh) { if (m === body || m.userData.solid) m.material = black; else m.visible = false; } }); g.add(o); }
  g.position.set(-(x - gap) / 2, UP, 0); root.add(g); model = g; const d = stage.H / (2 * TAN * PXM * k); eye.aspect = stage.W / stage.H; eye.near = Math.max(0.5, d - 170); eye.far = d + 420; eye.position.set(0, UP + Math.sin(PITCH) * d, Math.cos(PITCH) * d); eye.lookAt(0, UP, 0); eye.updateProjectionMatrix(); eye.updateMatrixWorld(); composer.passes[0].camera = eye; rig.d = d; light(true); for (let i = 0; i < 3; i++) draw(clock); return out.map(([id, c, w]) => ({ id, x: stage.W / 2 + (c - (x - gap) / 2) * PXM * k, w: w * PXM * k }));
};

/* ---------- 拖动旋转、滚轮缩放 ---------- */
const el = renderer.domElement; let drag = null; el.style.touchAction = 'none';
el.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, S.yaw, S.pitch]; el.setPointerCapture(e.pointerId); }); el.addEventListener('pointerup', () => { drag = null; });
el.addEventListener('pointermove', e => { if (!drag) return; const k = held?.at.there && !held.air ? -1 : 1; show({ yaw: drag[2] + (e.clientX - drag[0]) * 0.5 * k, pitch: Math.min(88, Math.max(2, drag[3] + (e.clientY - drag[1]) * 0.3)) }); });
el.addEventListener('wheel', e => { e.preventDefault(); show({ zoom: Math.min(8, Math.max(0.3, S.zoom * Math.exp(-e.deltaY * 0.0012))) }); }, { passive: false });
addEventListener('message', e => { if (e.data?.show) show(e.data.show); if (e.data?.row) window.__row(e.data.row, e.data.k); });

(async () => {
  await loadModels();
  // 血迹贴图在游戏里由 gore.js 给。不给的话默认那一格不透明，整张地面（连棚拍的底座）都被刷成血红（C-135 查出：评审看到的红地面就是这个）
  { const none = new THREE.DataTexture(new Uint8Array(4), 1, 1); none.needsUpdate = true; G.tBlood.value = DU.tStain.value = none; }
  fx = createFx(scene); { const g = worldSteps(scene, renderer); for (;;) { const r = g.next(); if (r.done) { world = r.value; break; } await new Promise(f => setTimeout(f)); } }      // 分步建：路面大字要等字体
  if (DAY) sunny = createDay({ scene, stage, fx, world, sun, hemi }); else { for (let i = 0; i <= C_ON; i++) world.power.set(i, 1); world.power.flush(); }
  addEventListener('resize', () => { stage.resize(); show({}); }); const q = new URLSearchParams(location.search); if (q.has('id')) S.id = q.get('id'); show({}); window.__ready = info(); const t0 = performance.now();
  requestAnimationFrame(function loop() { requestAnimationFrame(loop); if (window.__still) return; if (S.live) clock = (performance.now() - t0) / 1000; if (S.live || dirty > 0) { dirty--; draw(clock); } });
})();
export { CATALOG };
