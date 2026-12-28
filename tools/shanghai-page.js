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

Object.assign(VOL, { min: [-264, 0, -264], size: [528, 20, 528], cell: 2 });
const Q = new URLSearchParams(location.search), tier = TIERS[Q.get('tier')] ? Q.get('tier') : 'pad', sheet = Q.get('sheet'), P = shanghaiPal(DAY), sky = DAY ? SKY.day : SKY.night;
const stage = createStage(tier), { scene, camera, rig, renderer, look } = stage; stage.resize(); addEventListener('resize', stage.resize);
scene.background = new THREE.Color(sky.bg); scene.fog = new THREE.FogExp2(sky.fog, sky.fogK); const hemi = new THREE.HemisphereLight(sky.sky, sky.soil, sky.hemi), sun = new THREE.DirectionalLight(sky.sun, sky.sunK); scene.add(hemi, sun);
look.ex.value = sky.ex; look.sat.value = sky.sat; look.day.value = DAY ? 1 : 0; look.vg.value = DAY ? 0.42 : 0.85; G.uDay.value = DAY ? 1 : 0; DU.uHaze.value.set(sky.fog);
sun.position.set(DAY ? -230 : 170, DAY ? 300 : 230, DAY ? 140 : -120); sun.castShadow = DAY; Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 900 }); sun.shadow.mapSize.setScalar(DAY ? 4096 : 1024); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.16; sun.shadow.radius = 3; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
if (DAY) { // 白天的地面着色要一张「哪里是路」的图和一张阴影深度图（游戏里由 day-scene.js 给）；预览里全场算路、不投小阴影
  const rt = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: true, generateMipmaps: false }); rt.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); rt.depthTexture.compareFunction = THREE.LessEqualCompare; rt.depthTexture.minFilter = rt.depthTexture.magFilter = THREE.LinearFilter; renderer.setRenderTarget(rt); renderer.clear(); renderer.setRenderTarget(null); DU.tSh.value = rt.depthTexture;
  const t = new THREE.DataTexture(new Uint8Array([255, 255, 0, 255]), 1, 1); t.needsUpdate = true; DU.tGround.value = t; }
{ const z = new THREE.DataTexture(new Uint8Array(4), 1, 1); z.needsUpdate = true; DU.tStain.value = z; G.tBlood.value = z; }   // 血迹图由 gore.js 给；默认那张的不透明度是满的，会把整片地染红
// look.js 的 outside() 把第八街区的场地边界（±206、南 146）写死了；预览里换成上海的范围，接入时要改成按城市给
for (const m of new Set(Object.values(M))) { const f0 = m.onBeforeCompile; if (!f0) continue; m.onBeforeCompile = (sh, r) => { f0.call(m, sh, r); sh.fragmentShader = sh.fragmentShader.replace('max(max(abs(p.x)-206.,-206.-p.y),p.y-146.)', 'max(max(abs(p.x)-236.,-236.-p.y),p.y-236.)'); }; }

const b = new Builder(), R = rng(2050), S = signSet(), out = { lamps: [], trees: [] }, infos = []; let plan = null, towerInfo = null, zoneAt = () => 0, T = { x: 2, z: 0, r: 13 };
const fan = (pts, y, cls, hex) => { const t = THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), []), v = []; for (const f of t) for (const i of f) v.push(pts[i][0], y, pts[i][1]); tris(b, cls, hex, v, [0, y - 50, 0]); };

if (sheet) buildSheet(); else buildCity();

function buildCity() {
  plan = sketchPlan(rng(77)); if (plan.missed.length && Q.get('log')) console.warn('没摆下：' + plan.missed.map(q => q.kind + '@' + Math.round(q.x) + ',' + Math.round(q.z)).join(' ')); zoneAt = plan.zoneAt; T = plan.T;
  /* ---- 地和水 ---- */
  slab(b, 'water', P.river, 200, -3.2, 0, 1700, 0.4, 1400); fan(plan.landA, 0.11, 'ground', P.side); fan(plan.landB, 0.11, 'ground', P.side);
  // 路：中心线加半宽，铺在街坊的石板上面（预览的做法；接入时按布局的街坊多边形铺）
  for (const r of plan.roads) for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [cx, cz] = r.pts[i + 1], L = Math.hypot(cx - ax, cz - az), nx = (cz - az) / L * r.half, nz = -(cx - ax) / L * r.half; if (!plan.land((ax + cx) / 2, (az + cz) / 2)) continue; quad(b, 'ground', P.asphalt, [ax + nx, 0.2, az + nz], [cx + nx, 0.2, cz + nz], [cx - nx, 0.2, cz - nz], [ax - nx, 0.2, az - nz], [0, -50, 0]); if (plan.land(cx, cz)) lathe(b, 'ground', P.asphalt, cx, 0.2, cz, [[r.half, 0], [0, 0]], 12); }
  quayWall(b, P, plan.bankS.slice(0, -1), { h: 0.9 }); quayWall(b, P, plan.bankN, { h: 0.9 }); quayWall(b, P, plan.bankSE, { h: 0.9 });
  { const a = plan.bankArc, mid = a.findIndex(([, z]) => z > -5); quayWall(b, P, a.slice(0, mid + 1), { h: 1.3, posts: 9, lamps: 3 }, out); quayWall(b, P, [a[mid + 1], ...a.slice(mid + 2), plan.bankSE[0]], { h: 1.3, posts: 9, lamps: 3 }, out); }
  lathe(b, 'ground', P.paving, T.x, 0.3, T.z, [[plan.BANK - 0.5, 0], [134, 0]], 46, -57 * Math.PI / 180, 59 * Math.PI / 180); lathe(b, 'ground', P.side, T.x, 0, T.z, [[134.4, 0.2], [134.4, 0.3]], 46, -57 * Math.PI / 180, 59 * Math.PI / 180);
  lathe(b, 'ground', P.paving, T.x, 0.3, T.z, [[30, 0], [0, 0]], 24);
  // 旧电车轨：沿中轴线和临江大道；车道线很少、很旧
  for (const r of plan.roads) if (r.id === 'axis' || r.id === 'west' || r.id === 'avenue') for (let i = 0; i + 1 < r.pts.length; i++) { const [ax, az] = r.pts[i], [cx, cz] = r.pts[i + 1], L = Math.hypot(cx - ax, cz - az), nx = (cz - az) / L, nz = -(cx - ax) / L; if (Math.abs(ax) > 200 || Math.abs(cx) > 215) continue; for (const o of [-0.72, 0.72]) quad(b, 'ground', P.rail, [ax + nx * (o - 0.07), 0.33, az + nz * (o - 0.07)], [cx + nx * (o - 0.07), 0.33, cz + nz * (o - 0.07)], [cx + nx * (o + 0.07), 0.33, cz + nz * (o + 0.07)], [ax + nx * (o + 0.07), 0.33, az + nz * (o + 0.07)], [0, -50, 0]); }
  /* ---- 楼 ---- */
  for (const it of plan.items) { const lane = it.kind === 'lilong', pad = it.kind === 'gate' || it.kind === 'garden' || lane ? 0 : 2.4; if (pad) { b.push(it.x, 0, it.z, it.a); slab(b, 'ground', P.paving, 0, 0, 0, it.w + pad * 2, 0.28, it.d + pad * 2); b.pop(); } const r = shanghaiItem(b, P, R, it, S, out); if (r) infos.push({ it, r }); }
  for (const it of plan.outer) shanghaiItem(b, P, R, it, null, out);
  for (const q of plan.bridges) (q.kind === 'truss' ? trussBridge : flatBridge)(b, P, q, out);
  towerInfo = shTower(b, P, T);
  b.push(plan.pier[0], 0, plan.pier[1], Math.PI / 2); ferryPier(b, P); b.pop();
  for (const it of [...plan.lamps, ...plan.trees, ...plan.holos]) shanghaiItem(b, P, R, it, S, out);
  maglev(b, P, plan.maglev); skyline(b, P, rng(9), plan.skyline);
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
const circ = (cls, x, y, z) => cls === 'sky' ? C_ON : Math.hypot(x - T.x, z - T.z) < 14 ? C_TOWER : inField(x, z) ? (sheet ? 0 : zoneAt(x, z)) : C_OFF;
let cityTris = 0; const meshes = [], skyMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: true });   // 远景：不受光的顶点色加场景雾。游戏的材质会把场地外的东西压进黑里或沙尘里，剪影就没了
const only = Q.get('only');   // ?only=ground：只画地面和水，看路网和河认不认得出
for (const cls of Object.keys(b.parts)) { if (only === 'ground' && cls !== 'ground' && cls !== 'water') continue;
  const { p, n, c } = b.parts[cls], bins = new Map(), mat = cls === 'sky' ? skyMat : M[cls] ?? M.soft, needZ = cls === 'glow' || cls === 'tower' || cls === 'sky';
  for (let t = 0; t < p.length; t += 9) { const x = (p[t] + p[t + 3] + p[t + 6]) / 3, z = (p[t + 2] + p[t + 5] + p[t + 8]) / 3, one = cls === 'sky' || p.length / 9 < 6000, k = one ? -1 : Math.floor((Math.max(-329, Math.min(329, x)) + 330) / TILE) * 100 + Math.floor((Math.max(-329, Math.min(329, z)) + 330) / TILE); let a = bins.get(k); if (!a) bins.set(k, a = []); a.push(t); }
  for (const list of bins.values()) {
    const V = list.length * 3, gp = new Float32Array(V * 3), gn = new Int8Array(V * 4), gc = new Uint16Array(V * 4), gz = needZ ? new Uint8Array(V) : null; let v = 0;
    for (const t of list) { const zc = needZ ? circ(cls, (p[t] + p[t + 3] + p[t + 6]) / 3, (p[t + 1] + p[t + 4] + p[t + 7]) / 3, (p[t + 2] + p[t + 5] + p[t + 8]) / 3) : 0; for (let k = 0; k < 3; k++, v++) { const s = t + k * 3; for (let q = 0; q < 3; q++) { gp[v * 3 + q] = p[s + q]; gn[v * 4 + q] = Math.round(n[s + q] * 127); gc[v * 4 + q] = Math.min(1, c[s + q]) * 65535; } gc[v * 4 + 3] = 65535; if (gz) gz[v] = zc; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(gp, 3)); g.setAttribute('normal', new THREE.BufferAttribute(gn, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(gc, 4, true)); if (gz) g.setAttribute('aZ', new THREE.BufferAttribute(gz, 1));
    const m = new THREE.Mesh(g, mat); m.castShadow = cls !== 'glow' && cls !== 'ground' && cls !== 'water' && cls !== 'sky'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.name = 'city'; g.computeBoundingSphere(); scene.add(m); meshes.push(m); cityTris += list.length;
  }
}
/* ---- 招牌：一张图、一次绘制 ---- */
const tex = new THREE.CanvasTexture(drawSigns(document.createElement('canvas'))); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
const signs = new THREE.Mesh(S.geometry(THREE, (x, y, z) => circ('glow', x, y, z)), signMaterial(THREE, G, tex, DAY)); signs.name = 'city'; signs.frustumCulled = false; if (S.count && !only) scene.add(signs);

/* ---- 灯：和 world.js 一样烘进灯光体积，按电路开关 ---- */
const lamps = out.lamps.map(l => ({ ...l, circ: circ('glow', l.p[0], l.p[1], l.p[2]) }));
const baked = lamps.map(({ p, circ, low }) => ({ p, circ, c: '#ff9d45', k: low ? 90 : 275, r: 34, ...(low ? {} : { to: [p[0], 0, p[2]], ang: 1.35, pen: 0.733 }) }));
for (const [x, z] of [[0, 13], [0, -13], [14, 0], [-14, 0]]) baked.push({ p: [T.x + x, 14, T.z + z], circ: C_TOWER, c: '#ffd9a0', k: 420, r: 45 });
const power = DAY ? { set() {}, flush() {} } : bakeLights(baked, (x, z) => (sheet ? 0 : zoneAt(x, z)));
if (!DAY) { for (const z of dark) power.set(z, 0); power.flush(); scene.add(lampCones(lamps.filter(l => !l.low)));
  const list = lamps.map(({ p, circ, low }) => ({ p, circ, c: '#ff9d45', k: low ? 0.4 : 0.55, w: 0.9, l: low ? 2.6 : 3.6 })); if (towerInfo) list.push({ p: towerInfo.beacon, circ: C_TOWER, c: '#fff0c8', k: 1.1, w: 3, l: 12 }); scene.add(streaks(list)); }

/* ---- 镜头 ---- */
let free = null;
function frame() { if (free) { camera.fov = free.fov ?? 30; camera.near = free.near ?? 2; camera.far = 2600; camera.position.set(...free.pos); camera.lookAt(...free.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); } else { camera.fov = 30; rig.update(1, rig.tx ?? 0, rig.tz ?? 0, true); } for (const m of meshes) if (m.material === skyMat) m.visible = !!free || !rig.wantMap; scene.fog.density = sky.fogK * (free ? free.fog ?? 0.5 : 190 / rig.d); G.uClk.value = 12.3; stage.render(); }
window.__view = o => { free = null; rig.wantMap = !!o.map; rig.zoom = o.zoom ?? 1; rig.tx = o.x ?? 0; rig.tz = o.z ?? 0; frame(); frame(); };
window.__cam = o => { free = o; frame(); frame(); };
window.__stats = () => { const c = stage.census(), city = c.calls.filter(q => q.k.startsWith('scene city ')), sum = (l, k) => l.reduce((a, q) => a + q[k], 0); return { cityTrisAll: cityTris + S.count, meshes: meshes.length + 1, inView: { calls: sum(city, 'calls'), tris: sum(city, 'tris') }, frame: { calls: sum(c.calls.filter(q => q.k.startsWith('scene')), 'calls'), tris: sum(c.calls.filter(q => q.k.startsWith('scene')), 'tris') }, signs: S.count, lamps: lamps.length, items: plan?.items.length, byClass: Object.fromEntries(Object.entries(b.parts).map(([k, q]) => [k, q.p.length / 9])), programs: c.programs, textures: c.textures }; };
window.__infos = () => infos.map(({ it, r }) => ({ kind: it.kind, v: it.v, pad: r.pad && [r.pad.w, r.pad.d].map(v => +v.toFixed(1)), walls: r.walls?.length, anchors: r.anchors?.length }));
window.__plan = plan; window.__power = power;
__view({ x: 0, z: 0 }); window.__ready = true;
