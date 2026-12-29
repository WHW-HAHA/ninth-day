// 上海素材的预览页（docs/play/draft/shanghai/index.html，由 tools/shanghai-build.mjs 打包）。用游戏自己的材质、灯光体积、后期和镜头，布局是示意的（tools/shanghai-plan.js）。
// ?time=day|night ?tier=pad|high ?sheet=lilong|deco|bund|godown|tower|street（素材排队图） ?dark=3,7（这些街坊断电） ?rain=0
import * as THREE from 'three';
import { Builder, rng } from '../src/builder.js';
import { G, M, VOL, bakeLights, lampCones, streaks, C_TOWER, C_ON, C_OFF } from '../src/game/look.js';
import { createStage, TIERS } from '../src/game/stage.js';
import { DAY, DU } from '../src/game/day.js';
import { SKY, shanghaiPal, slab, deck, tris, lathe, quad, lilong, deco, bund, godown, flatiron } from '../src/art/make/shanghai.js';
import { trussBridge, flatBridge, shTower, quayWall, ferryPier, maglev, skyline, hospital, garden } from '../src/art/make/shanghai-marks.js';
import { signSet, signMaterial, drawSigns, planeTree, streetLamp, holo, lilongGate } from '../src/art/make/shanghai-street.js';
import { shanghaiItem } from '../src/art/make/shanghai-city.js';
import { sketchPlan, pol } from './shanghai-plan.js';
import { cityGround } from '../src/art/make/city-ground.js';
import { fortPlan, fortress, farBank, inside } from '../src/art/make/shanghai-fort.js';
import { Marks, loadMarkFonts, flat, onWall, LAYER } from '../src/art/make/style-marks.js';
import { cablesFromRoutes, buildCables } from '../src/art/make/style-cables.js';
import { surface } from '../src/game/look.js';
import { cityShade } from '../src/art/make/city-shade.js';
import { ash } from '../src/art/make/shanghai-ash.js';

Object.assign(VOL, { min: [-264, 0, -264], size: [528, 20, 528], cell: 2 });
const Q = new URLSearchParams(location.search), tier = TIERS[Q.get('tier')] ? Q.get('tier') : 'pad', sheet = Q.get('sheet'), P = shanghaiPal(DAY), sky = DAY ? SKY.day : SKY.night;
const stage = createStage(tier), { scene, camera, rig, renderer, look } = stage; stage.resize(); addEventListener('resize', stage.resize);
scene.background = new THREE.Color(sky.bg); scene.fog = new THREE.FogExp2(sky.fog, sky.fogK); const hemi = new THREE.HemisphereLight(sky.sky, sky.soil, sky.hemi), sun = new THREE.DirectionalLight(sky.sun, sky.sunK); scene.add(hemi, sun);
look.ex.value = sky.ex; look.sat.value = sky.sat; look.day.value = DAY ? 1 : 0; look.vg.value = DAY ? 0.42 : 0.55; G.uDay.value = DAY ? 1 : 0; DU.uHaze.value.set(sky.fog);
sun.position.set(DAY ? -230 : 170, DAY ? 300 : 230, DAY ? 140 : -120); sun.castShadow = DAY; Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 900 }); sun.shadow.mapSize.setScalar(DAY ? 4096 : 1024); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.16; sun.shadow.radius = 3; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
if (DAY) { // 白天的地面着色要一张「哪里是路」的图和一张阴影深度图（游戏里由 day-scene.js 给）；预览里全场算路、不投小阴影
  const rt = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: true, generateMipmaps: false }); rt.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); rt.depthTexture.compareFunction = THREE.LessEqualCompare; rt.depthTexture.minFilter = rt.depthTexture.magFilter = THREE.LinearFilter; renderer.setRenderTarget(rt); renderer.clear(); renderer.setRenderTarget(null); DU.tSh.value = rt.depthTexture;
  const t = new THREE.DataTexture(new Uint8Array([255, 255, 0, 255]), 1, 1); t.needsUpdate = true; DU.tGround.value = t; }
{ const z = new THREE.DataTexture(new Uint8Array(4), 1, 1); z.needsUpdate = true; DU.tStain.value = z; G.tBlood.value = z; }   // 血迹图由 gore.js 给；默认那张的不透明度是满的，会把整片地染红
// look.js 的 outside() 把第八街区的场地边界（±206、南 146）写死了；预览里换成上海的范围，接入时要改成按城市给
// 城市模式的材质：和游戏同一个 surface()，着色片段来自 city-shade.js（接入时游戏材质照这样调）
const CS = cityShade(), CM = { wall: surface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }), CS.wall, { xray: true }), metal: surface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.15 }), CS.metal, { xray: 'high' }), ground: surface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }), CS.ground) }; CM.hi = CM.wall; CM.tower = surface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), { color: CS.wall.color, emit: DAY ? '' : 'totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));' }, { xray: true, power: true });
for (const m of new Set([...Object.values(M), ...Object.values(CM)])) { const f0 = m.onBeforeCompile; if (!f0) continue; m.onBeforeCompile = (sh, r) => { f0.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace('max(max(abs(p.x)-206.,-206.-p.y),p.y-146.)', 'max(max(abs(p.x)-330.,-330.-p.y),p.y-330.)'); }; }

const b = new Builder(), R = rng(2050), S = signSet(), out = { lamps: [], trees: [] }, infos = []; const LATE = Q.get('ash') === 'late', lostSec = (x, z) => x < -62 && z > 58, FORT = Q.get('fort') === '1', GREY = Q.get('grey') === '1', labels = []; let plan = null, towerInfo = null, zoneAt = () => 0, T = { x: 2, z: 0, r: 13 };
const fan = (pts, y, cls, hex) => { const t = THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), []), v = []; for (const f of t) for (const i of f) v.push(pts[i][0], y, pts[i][1]); tris(b, cls, hex, v, [0, y - 50, 0]); };

if (sheet) buildSheet(); else buildCity();

function buildCity() {
  plan = sketchPlan(rng(77)); if (plan.missed.length && Q.get('log')) console.warn('没摆下：' + plan.missed.map(q => q.kind + '@' + Math.round(q.x) + ',' + Math.round(q.z)).join(' ')); zoneAt = plan.zoneAt; T = plan.T; const F = FORT ? fortPlan(plan) : null; window.__F = F; if (F) plan.outer = plan.outer.filter((_, i) => i % 3 !== 0 && i % 7 !== 0).map((q, i) => ({ ...q, floors: 1 + (i % 4 === 0), a: q.a + ((i * 37) % 11 - 5) * 0.07, w: q.w * (0.6 + (i % 5) * 0.1) }));   // 墙外是失守区：房子低、暗、残缺、不成排
  /* ---- 地和水 ---- */
  slab(b, 'water', P.river, 200, -3.2, 0, 1700, 0.4, 1400); fan(plan.landA, 0.11, 'ground', FORT ? P.lost : P.side); fan(plan.landB, 0.11, 'ground', FORT ? P.iron : P.side); if (FORT) { fan(inside(plan), 0.115, 'ground', P.side); slab(b, 'water', P.river, 200, -3.6, 0, 7000, 0.4, 7000); for (const [x, z, w, d] of [[-1825, 0, 3000, 7000], [2000, 0, 2600, 7000], [-90, -1800, 470, 2950], [-90, 1800, 470, 2950]]) slab(b, 'ground', P.lost, x, -0.9, z, w, 0.4, d); }   // 墙外的地压到比墙内的路还暗
  // 路：两座城共用的 city-ground.js（人行道宽条带上压沥青窄条带，路口自然连成一片）。街坊地面是我们自己的陆地多边形，所以它那张整幅的街坊地面给成零面积
  cityGround(b, { lot: P.side, walk: FORT ? P.concreteDark : P.paving, road: P.asphalt, paint: P.lane, court: P.gravel }, { roads: plan.roads.map(r => ({ ...r, kind: r.id === 'avenue' ? 'avenue' : 'street' })), bounds: { x0: 0, x1: 0, z0: 0, z1: 0 } }, { y: 0.12, margin: 0, ...(FORT ? { walk: () => 4 } : {}) });
  for (const r of plan.roads) for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [cx, cz] = r.pts[i + 1], L = Math.hypot(cx - ax, cz - az), nx = (cz - az) / L * r.half, nz = -(cx - ax) / L * r.half; if (!plan.land((ax + cx) / 2, (az + cz) / 2)) continue; quad(b, 'ground', P.asphalt, [ax + nx, 0.2, az + nz], [cx + nx, 0.2, cz + nz], [cx - nx, 0.2, cz - nz], [ax - nx, 0.2, az - nz], [0, -50, 0]); if (plan.land(cx, cz)) lathe(b, 'ground', P.asphalt, cx, 0.2, cz, [[r.half, 0], [0, 0]], 12); }
  quayWall(b, P, plan.bankS.slice(0, -1), { h: 0.9 }); quayWall(b, P, plan.bankN, { h: 0.9 }); quayWall(b, P, plan.bankSE, { h: 0.9 });
  if (!FORT) { const a = plan.bankArc, mid = a.findIndex(([, z]) => z > -5); quayWall(b, P, a.slice(0, mid + 1), { h: 1.3, posts: 9, lamps: 3 }, out); quayWall(b, P, [a[mid + 1], ...a.slice(mid + 2), plan.bankSE[0]], { h: 1.3, posts: 9, lamps: 3 }, out); }
  lathe(b, 'ground', P.paving, T.x, 0.3, T.z, [[plan.BANK - 0.5, 0], [134, 0]], 46, -57 * Math.PI / 180, 59 * Math.PI / 180); lathe(b, 'ground', P.side, T.x, 0, T.z, [[134.4, 0.2], [134.4, 0.3]], 46, -57 * Math.PI / 180, 59 * Math.PI / 180);
  lathe(b, 'ground', P.paving, T.x, 0.3, T.z, [[30, 0], [0, 0]], 24);
  // 旧电车轨：沿中轴线和临江大道；车道线很少、很旧
  for (const r of plan.roads) if (r.id === 'axis' || r.id === 'west' || r.id === 'avenue') for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [cx, cz] = r.pts[i + 1], L = Math.hypot(cx - ax, cz - az), nx = (cz - az) / L, nz = -(cx - ax) / L; if (Math.abs(ax) > 200 || Math.abs(cx) > 215) continue; for (const o of [-0.72, 0.72]) quad(b, 'ground', P.rail, [ax + nx * (o - 0.07), 0.33, az + nz * (o - 0.07)], [cx + nx * (o - 0.07), 0.33, cz + nz * (o - 0.07)], [cx + nx * (o + 0.07), 0.33, cz + nz * (o + 0.07)], [ax + nx * (o + 0.07), 0.33, az + nz * (o + 0.07)], [0, -50, 0]); }
  /* ---- 楼 ---- */
  for (const it of plan.items) { const lane = it.kind === 'lilong' || it.kind === 'mid', pad = it.kind === 'gate' || it.kind === 'garden' || lane ? 0 : 2.4; if (pad) { b.push(it.x, 0, it.z, it.a); slab(b, 'ground', P.paving, 0, 0, 0, it.w + pad * 2, 0.28, it.d + pad * 2); b.pop(); } if (it.kind === 'mid') continue; const r = shanghaiItem(b, P, R, it, S, out); if (r) infos.push({ it, r }); }
  for (const it of plan.outer) shanghaiItem(b, P, R, it, null, out);
  for (const q of plan.bridges) (q.kind === 'truss' ? trussBridge : flatBridge)(b, P, q, out);
  towerInfo = shTower(b, P, T);
  if (!FORT) { b.push(plan.pier[0], 0, plan.pier[1], Math.PI / 2); ferryPier(b, P); b.pop(); }
  for (const it of [...plan.lamps, ...plan.trees, ...plan.holos]) shanghaiItem(b, P, R, it, S, out);
  if (F && LATE) for (const it of plan.items) if (it.kind === 'mid' && it.x > -126 && it.x < -84 && it.z > 111 && it.z < 146) it.fallen = 1;
  if (F) fortress(b, P, plan, F, labels, out);
  if (F && !GREY) window.__ash = ash(b, P, plan, F, { sky: { ...plan.skyline, farR: plan.skyline.r * 2.5 }, late: LATE && { scorch: [[-108, 128, 30], [-150, 100, 22], [-80, 152, 18], [-132, 152, 16], [-165, 70, 16], [-120, 92, 12]], fires: [[-106, 131, 7], [-151, 101, 6], [-76, 151, 5]], smokes: [[-104, 127], [-153, 104]] } });
  maglev(b, P, plan.maglev); if (F) { const DUSK = Q.get('dusk'); farBank(b, P, { ...plan.skyline, haze: DUSK ? P.duskFog : sky.fog, zenith: DUSK ? P.duskBg : sky.bg, stele: DUSK ? P.duskStele : P.stele, far: DUSK ? [P.duskFar, P.duskFar2] : null, edgeSide: -1 }); } else skyline(b, P, rng(9), plan.skyline);
}

/* ---- 素材排队图：每种楼的变体排成一排 ---- */
function buildSheet() {
  slab(b, 'ground', P.asphalt, 0, -0.5, 0, 600, 0.5, 600); slab(b, 'ground', P.side, 0, 0, -6, 600, 0.17, 60);
  const row = (list, gap = 5) => { let w = -gap; for (const q of list) w += q.w + gap; let x = -w / 2; for (const q of list) { const it = { x: x + q.w / 2, z: -q.d / 2, a: 0, ...q }; if (it.kind === 'fn') { b.push(it.x, 0, it.z + (q.dz ?? 0), q.a ?? 0); q.fn(); b.pop(); } else shanghaiItem(b, P, rng(q.seed ?? 5), it, S, out); x += q.w + gap; } for (let lx = -w / 2 - 3; lx <= w / 2 + 3; lx += 22) { b.push(lx, 0, 6.5, Math.PI); streetLamp(b, P, out); b.pop(); } return w; };
  let w = 0;
  if (sheet === 'lilong') w = row([{ kind: 'lilong', w: 30, d: 10, floors: 2, v: 0 }, { kind: 'fn', w: 5, d: 10, dz: 4.2, fn: () => lilongGate(b, P, R, 4.4, { v: 0 }, S, out) }, { kind: 'lilong', w: 26, d: 10, floors: 3, v: 1, seed: 8 }, { kind: 'fn', w: 5, d: 10, dz: 4.4, fn: () => lilongGate(b, P, R, 4.4, { v: 1 }, S, out) }, { kind: 'lilong', w: 30, d: 10, floors: 2, v: 2, seed: 4 }, { kind: 'lilong', w: 22, d: 10, floors: 3, v: 2, seed: 11 }], 1.2);
  if (sheet === 'deco') w = row([{ kind: 'deco', w: 26, d: 18, floors: 8, v: 0 }, { kind: 'deco', w: 28, d: 18, floors: 7, v: 1, corner: 1, seed: 6 }, { kind: 'deco', w: 30, d: 16, floors: 6, v: 2, corner: 1, seed: 9 }, { kind: 'deco', w: 30, d: 18, floors: 9, v: 3, seed: 12 }, { kind: 'flatiron', w: 26, d: 28, floors: 8, a: Math.PI, seed: 3 }], 7);
  if (sheet === 'bund') w = row([{ kind: 'bund', w: 30, d: 26, floors: 6, v: 0 }, { kind: 'bund', w: 36, d: 30, floors: 7, v: 1, seed: 6 }, { kind: 'bund', w: 26, d: 26, floors: 6, v: 2, seed: 7 }, { kind: 'bund', w: 24, d: 26, floors: 7, v: 3, seed: 8 }, { kind: 'bund', w: 28, d: 24, floors: 5, v: 4, seed: 9 }], 6);
  if (sheet === 'godown') w = row([{ kind: 'godown', w: 34, d: 24, floors: 3, v: 0 }, { kind: 'godown', w: 30, d: 26, floors: 3, v: 1, seed: 6 }, { kind: 'godown', w: 28, d: 22, floors: 4, v: 2, seed: 7 }, { kind: 'hospital', w: 50, d: 40, floors: 4, seed: 2 }], 9);
  if (sheet === 'tower') { towerInfo = shTower(b, P, T = { x: 0, z: 0, r: 13 }); w = 40; }
  if (sheet === 'street') w = row([{ kind: 'tree', w: 9, d: 2 }, { kind: 'tree', w: 9, d: 2, s: 1.2, seed: 9 }, { kind: 'fn', w: 4, d: 2, fn: () => streetLamp(b, P, out), a: 0 }, { kind: 'holo', w: 5, d: 2 }, { kind: 'fn', w: 8, d: 4, fn: () => lilongGate(b, P, R, 4.4, { v: 0 }, S, out) }, { kind: 'fn', w: 8, d: 4, fn: () => lilongGate(b, P, R, 4.4, { v: 1 }, S, out) }, { kind: 'fn', w: 14, d: 4, fn: () => { for (let i = 0; i < 6; i++) { b.push(-6 + i * 2.4, 0, 0); b.push(0, 0, 0, Math.PI / 2); b.pop(); S.hang(b, P, rng(i + 3), 0, 1, 0, 6 + (i % 3), i === 5); b.pop(); } } }], 3);
  window.__sheetW = w; void [lilong, deco, bund, godown, flatiron, hospital, garden, holo, planeTree, deck, pol];
}

/* ---- 合批：小的类整城一块，大的类（墙、树叶）按 TILE 米见方分块好让镜头外的不画（和 world.js 的 addTiles 同一个办法） ---- */
const TILE = +(Q.get('tile') ?? 330), inField = (x, z) => (plan ? zoneAt(x, z) !== 255 : true), dark = new Set((Q.get('dark') ?? '').split(',').filter(Boolean).map(Number));
const circ = (cls, x, y, z) => cls === 'sky' ? C_ON : LATE && lostSec(x, z) ? C_OFF : Math.hypot(x - T.x, z - T.z) < 14 ? C_TOWER : inField(x, z) ? (sheet ? 0 : zoneAt(x, z)) : C_OFF;
// 白昼的地面：游戏的白昼地面着色是给沙漠小镇写的（沙色、污渍、沙堆），上海的路和石板进去是一片浑黄。预览里用最普通的受光材质，颜色就是颜色表里的；接入时要给地面着色加一个「城市」开关
const dayGround = new THREE.MeshLambertMaterial({ vertexColors: true }), greyMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });   // 灰模：所有东西去色、同一种不反光的材质
let cityTris = 0; const smokeMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.MultiplyBlending, premultipliedAlpha: true, toneMapped: false }), fireMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), meshes = [], skyMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide });   // 远景：不受光的顶点色加场景雾。游戏的材质会把场地外的东西压进黑里或沙尘里，剪影就没了
const only = Q.get('only');   // ?only=ground：只画地面和水，看路网和河认不认得出
for (const cls of Object.keys(b.parts)) { if (only === 'ground' && cls !== 'ground' && cls !== 'water') continue;
  const { p, n, c } = b.parts[cls], bins = new Map(), mat = cls === 'smoke' ? smokeMat : cls === 'fire' ? fireMat : GREY && cls !== 'sky' ? greyMat : cls === 'sky' ? skyMat : FORT && CM[cls] ? CM[cls] : cls === 'ground' && DAY ? dayGround : M[cls] ?? M.soft, needZ = cls === 'glow' || cls === 'tower' || cls === 'sky';
  for (let t = 0; t < p.length; t += 9) { const x = (p[t] + p[t + 3] + p[t + 6]) / 3, z = (p[t + 2] + p[t + 5] + p[t + 8]) / 3, one = cls === 'sky' || cls === 'smoke' || cls === 'fire' || p.length / 9 < 6000, k = one ? -1 : Math.floor((Math.max(-329, Math.min(329, x)) + 330) / TILE) * 100 + Math.floor((Math.max(-329, Math.min(329, z)) + 330) / TILE); let a = bins.get(k); if (!a) bins.set(k, a = []); a.push(t); }
  for (const list of bins.values()) {
    const V = list.length * 3, gp = new Float32Array(V * 3), gn = new Int8Array(V * 4), gc = new Uint16Array(V * 4), gz = needZ ? new Uint8Array(V) : null; let v = 0;
    for (const t of list) { const zc = needZ ? circ(cls, (p[t] + p[t + 3] + p[t + 6]) / 3, (p[t + 1] + p[t + 4] + p[t + 7]) / 3, (p[t + 2] + p[t + 5] + p[t + 8]) / 3) : 0; for (let k = 0; k < 3; k++, v++) { const s = t + k * 3; for (let q = 0; q < 3; q++) { gp[v * 3 + q] = p[s + q]; gn[v * 4 + q] = Math.round(n[s + q] * 127); gc[v * 4 + q] = Math.min(1, GREY ? (cls === 'water' ? 0.05 : cls === 'leaf' ? 0.1 : 0.04 + 0.96 * (0.3 * c[s] + 0.55 * c[s + 1] + 0.15 * c[s + 2])) : c[s + q]) * 65535; } gc[v * 4 + 3] = 65535; if (gz) gz[v] = zc; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(gp, 3)); g.setAttribute('normal', new THREE.BufferAttribute(gn, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(gc, 4, true)); if (gz) g.setAttribute('aZ', new THREE.BufferAttribute(gz, 1));
    const m = new THREE.Mesh(g, mat); m.castShadow = cls !== 'glow' && cls !== 'ground' && cls !== 'water' && cls !== 'sky'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.name = 'city'; if (cls === 'smoke' || cls === 'fire') { m.castShadow = m.receiveShadow = false; m.renderOrder = cls === 'fire' ? 4 : 3; m.frustumCulled = false; } g.computeBoundingSphere(); scene.add(m); meshes.push(m); cityTris += list.length;
  }
}
/* ---- 灰模的大字编号：一张画布、一次绘制（定稿后换成 style-marks.js 的骨白字） ---- */
// 大字：共用的骨白大字图集（style-marks.js），一个网格一次绘制
const markJob = labels.length ? loadMarkFonts().then(() => { const mk = new Marks(); for (const l of labels) mk.text(l.t, [l.x, l.y, l.z], { h: l.h, ...(l.flat ? flat(l.dir ?? 0) : onWall(0, 1)), layer: l.road ? LAYER.road : l.flat && !l.lit ? LAYER.roof : LAYER.wall, wear: l.road ? (DAY ? 0.7 : 0.35) : DAY ? 0.25 : 0.04 }); const mm = mk.build(surface, DAY ? {} : { glow: [0.04, 0.14, 0.32], k: [0.8, 0.9, 1] }); mm.name = 'city marks'; scene.add(mm); window.__marks = { ...mm.userData, missing: [...new Set(labels.flatMap(l => [...l.t]))].filter(c => !mk.A.glyph[c]).join('') }; }) : Promise.resolve();
// 供电干线：从静默塔拉到每座塔楼的裙座顶，再分到各组街墙楼的屋顶（style-cables.js）
if (FORT && window.__F) { const F = window.__F, top = [T.x, (towerInfo?.beacon?.[1] ?? 60) - 12, T.z], at = t => [t.x, 29.5, t.z + t.d / 2 + 4], dd = (p, q) => Math.hypot(p.x - q.x, p.z - q.z), inner = F.towers.filter(t => dd(t, T) < 100), routes = [], via = t => { if (inner.includes(t)) return [top, at(t)]; const n = inner.reduce((m, q) => (dd(q, t) < dd(m, t) ? q : m)); return [top, at(n), at(t)]; };
  for (const t of F.towers) routes.push({ zone: zoneAt(t.x, t.z), pts: via(t) }); const py = out.pylons ?? []; py.forEach((p, i) => { routes.push({ zone: zoneAt(p[0], p[2]), pts: [top, p] }); if (i) routes.push({ zone: zoneAt(p[0], p[2]), pts: [top, py[i - 1], p] }); });
  for (const it of plan.items) if (it.mark) { const t = F.towers.reduce((m, q) => (dd(q, it) < dd(m, it) ? q : m)); if (dd(t, it) < 95) routes.push({ zone: zoneAt(it.x, it.z), pts: [...via(t), [it.x, it.h + 3, it.z]] }); }
  const cb = buildCables(cablesFromRoutes(routes), { circ: G.tCirc, day: DAY, width: 0.36, maxWires: 3, sag: 1.4, live: '#241d16' }); scene.add(cb.mesh); window.__cables = { tris: cb.tris, spans: cb.spans, length: Math.round(cb.length) }; }
// 探照灯束：堤上每个炮位一束朝外的冷光（预览里是一个加色的网格；接入用 lampCones 那一类）
if (!DAY && out.beams?.length) { const pos = []; for (const { a, b: e } of out.beams) { const dx = e[0] - a[0], dz = e[2] - a[2], l = Math.hypot(dx, dz), nx = -dz / l * 3.2, nz = dx / l * 3.2, c = [[e[0] + nx, e[1], e[2] + nz], [e[0], e[1] + 3, e[2]], [e[0] - nx, e[1], e[2] - nz], [e[0], e[1] - 3, e[2]]]; for (let i = 0; i < 4; i++) pos.push(...a, ...c[i], ...c[(i + 1) % 4]); } const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); const bm = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ color: '#070b11', transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })); bm.name = 'city beams'; bm.frustumCulled = false; bm.renderOrder = 4; scene.add(bm); }
/* ---- 招牌：一张图、一次绘制 ---- */
const tex = new THREE.CanvasTexture(drawSigns(document.createElement('canvas'))); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
const signs = new THREE.Mesh(S.geometry(THREE, (x, y, z) => circ('glow', x, y, z)), signMaterial(THREE, G, tex, DAY)); signs.name = 'city'; signs.frustumCulled = false; if (S.count && !only && !GREY) scene.add(signs);

/* ---- 灯：和 world.js 一样烘进灯光体积，按电路开关 ---- */
const LAMP = '#efbe96';   // 路灯光池：比第八街区的琥珀收一点彩度和范围，有彩度的像素才压得进 5%
const lamps = out.lamps.map(l => ({ ...l, circ: circ('glow', l.p[0], l.p[1], l.p[2]) }));
const baked = lamps.map(({ p, circ, low, wash }) => ({ p, circ, c: LAMP, k: wash ? 170 : low ? 70 : 205, r: wash ? 34 : 27, ...(low ? {} : { to: [p[0], 0, p[2]], ang: 1.35, pen: 0.733 }) }));
for (const [x, z] of [[0, 13], [0, -13], [14, 0], [-14, 0]]) baked.push({ p: [T.x + x, 14, T.z + z], circ: C_TOWER, c: '#ffd9a0', k: 420, r: 45 });
const power = DAY ? { set() {}, flush() {} } : bakeLights(baked, (x, z) => (sheet ? 0 : zoneAt(x, z)));
if (!DAY) { for (const z of dark) power.set(z, 0); power.flush(); scene.add(lampCones(lamps.filter(l => !l.low)));
  const list = lamps.map(({ p, circ, low }) => ({ p, circ, c: LAMP, k: low ? 0.34 : 0.48, w: 0.9, l: low ? 2.6 : 3.6 })); if (towerInfo) list.push({ p: towerInfo.beacon, circ: C_TOWER, c: '#fff0c8', k: 1.1, w: 3, l: 12 }); scene.add(streaks(list)); }

/* ---- 镜头 ---- */
let free = null;
function frame() { if (free) { camera.fov = free.fov ?? 30; camera.near = free.near ?? 2; camera.far = 9000; camera.position.set(...free.pos); camera.lookAt(...free.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); } else { camera.fov = 30; rig.update(1, rig.tx ?? 0, rig.tz ?? 0, true); } for (const m of meshes) if (m.material === skyMat) m.visible = !!free || !rig.wantMap; scene.fog.density = sky.fogK * (free ? free.fog ?? 0.5 : 190 / rig.d); G.uClk.value = 12.3; stage.render(); }
window.__view = o => { free = null; rig.wantMap = !!o.map; rig.zoom = o.zoom ?? 1; rig.tx = o.x ?? 0; rig.tz = o.z ?? 0; frame(); frame(); };
window.__cam = o => { free = o; frame(); frame(); };
window.__stats = () => { const c = stage.census(), city = c.calls.filter(q => q.k.startsWith('scene city ')), sum = (l, k) => l.reduce((a, q) => a + q[k], 0); return { cityTrisAll: cityTris + S.count, meshes: meshes.length + 1, inView: { calls: sum(city, 'calls'), tris: sum(city, 'tris') }, frame: { calls: sum(c.calls.filter(q => q.k.startsWith('scene')), 'calls'), tris: sum(c.calls.filter(q => q.k.startsWith('scene')), 'tris') }, signs: S.count, lamps: lamps.length, items: plan?.items.length, byClass: Object.fromEntries(Object.entries(b.parts).map(([k, q]) => [k, q.p.length / 9])), programs: c.programs, textures: c.textures }; };
window.__infos = () => infos.map(({ it, r }) => ({ kind: it.kind, v: it.v, pad: r.pad && [r.pad.w, r.pad.d].map(v => +v.toFixed(1)), walls: r.walls?.length, anchors: r.anchors?.length }));
// 硬质占地：墙内 2 米一格，量楼和巨构的占地、路和铺装的占地、低层旧城的占地
window.__cover = () => { const poly = inside(plan), inP = (x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) if ((poly[i][1] > z) !== (poly[j][1] > z) && x < (poly[j][0] - poly[i][0]) * (z - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c; return c; }, F2 = window.__F, rect = (x, z, q, pad) => { const c = Math.cos(q.a ?? 0), sn = Math.sin(q.a ?? 0), dx = x - q.x, dz = z - q.z, u = dx * c - dz * sn, v = dx * sn + dz * c; return Math.abs(u) < q.w / 2 + pad && Math.abs(v) < q.d / 2 + pad; }; let n = 0, built = 0, paved = 0, low = 0; const its = plan.items.filter(q => q.w && q.d && q.kind !== 'gate'), lows = its.filter(q => q.kind === 'lilong' || q.kind === 'godown');
  for (let x = -190; x < 160; x += 2) for (let z = -130; z < 172; z += 2) { if (!inP(x, z)) continue; n++; if (lows.some(q => rect(x, z, q, 0.6))) low++; const r = Math.hypot(x - T.x, z - T.z); if (its.some(q => rect(x, z, q, 0.6)) || (F2 && (F2.towers.some(q => rect(x, z, q, 5)) || F2.walls.some(q => q.pts.some((p, i) => { const c = q.pts[i + 1]; if (!c) return false; const t = Math.max(0, Math.min(1, ((x - p[0]) * (c[0] - p[0]) + (z - p[1]) * (c[1] - p[1])) / ((c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2 || 1))); return Math.hypot(x - p[0] - (c[0] - p[0]) * t, z - p[1] - (c[1] - p[1]) * t) < 10; })))) || (x > 0 && r > plan.BANK - 14) || x < -180 || z > 162 || (Math.abs(r - 96) < 10 && (() => { const a = (Math.atan2(z - T.z, x - T.x) * 180 / Math.PI + 360) % 360; return a > 70 && a < 232; })())) built++; else if (plan.onRoad(x, z, 4) || r < 31 || (x > 0 && r > 128)) paved++; } return { cells: n, low: +(low / n * 100).toFixed(1), built: +(built / n * 100).toFixed(1), paved: +(paved / n * 100).toFixed(1), rest: +((n - built - paved) / n * 100).toFixed(1) }; };
window.__plan = plan; window.__power = power;
if (Q.get('dusk')) { scene.background.set(P.duskBg); scene.fog.color.set(P.duskFog); hemi.color.set(P.duskSky); hemi.groundColor.set(P.duskSoil); hemi.intensity = 1.0; sun.color.set(P.duskSun); sun.intensity = 4.2; sun.position.set(-150, 70, -330); sun.updateMatrixWorld(); DU.uHaze.value.set(P.duskFog);  look.ex.value *= 0.82; look.sat.value = 1.15; }
if (Q.get('units')) { const [ux, uz, ud = -90] = Q.get('units').split(',').map(Number), ug = new THREE.Group(), mo = new THREE.MeshBasicMaterial({ color: P.ours }), mt = new THREE.MeshBasicMaterial({ color: P.theirs }), box = (m, x, y, z, w, h, d) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y + h / 2, z); q.castShadow = true; ug.add(q); }; box(mo, ux, 0.3, uz, 3.6, 2.4, 7.2); box(mo, ux, 2.7, uz + 0.4, 2.4, 0.9, 2.8); for (const [dx, dz] of [[6, 2], [7.2, 3], [6.3, 4.4], [7.6, 5.2], [-6, -3], [-7, -1.8], [-6.2, -0.4], [-7.4, 0.6]]) box(mo, ux + dx, 0.3, uz + dz, 0.6, 1.8, 0.6); for (let k = 0; k < 9; k++) box(mt, ux - 3 + (k % 3) * 2.4 + (k * 7 % 3) * 0.5, 0.3, uz - 16 - Math.floor(k / 3) * 2.6, 0.7, 0.9, 1.5); box(mt, ux + 5, 0.3, uz - 21, 2.6, 2.8, 4.6); for (const q of ug.children) q.position.x -= ux, q.position.z -= uz; ug.position.set(ux, 0, uz); ug.rotation.y = Math.atan2(-Math.cos(ud * Math.PI / 180), -Math.sin(ud * Math.PI / 180)); scene.add(ug); }
if (Q.get('gaze')) { const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9;background:linear-gradient(118deg,transparent 41%,rgba(214,232,255,.05) 43%,rgba(224,238,255,.34) 47.5%,rgba(240,247,255,.5) 49%,rgba(224,238,255,.34) 50.5%,rgba(214,232,255,.05) 55%,transparent 57%);mix-blend-mode:screen'; const k = document.createElement('div'); k.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:8;backdrop-filter:saturate(.12) brightness(.62);-webkit-mask-image:linear-gradient(118deg,transparent 42%,#000 46%,#000 52%,transparent 56%);mask-image:linear-gradient(118deg,transparent 42%,#000 46%,#000 52%,transparent 56%)'; document.body.append(k, d); }
__view({ x: 0, z: 0 }); markJob.then(() => { frame(); frame(); window.__ready = true; });
