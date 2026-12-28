// docs/play/style-test.html：第八街区按 STYLE.md 重做的样子（C-084），真实的布局、游戏的镜头和灯光。由 tools/style-build.mjs 打包。
// ?time=day|night ?tier=high|mid|pad|low ?at=x,z ?zoom= ?ui=0 ?lost=half|all|1,2,3 ?rain=0
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { G } from '../game/look.js';
import { DU } from '../game/day.js';
import { createStage, TIERS } from '../game/stage.js';
import { createFx } from '../game/fx.js';
import { DAY } from '../game/day.js';
import { createDay } from '../game/day-scene.js';
import { breathe } from '../game/start.js';
import { loadModels } from '../art/baked.js';
import { MOBILE } from '../game/device.js';
import { buildWorld } from './world.js';
import { worldSteps } from '../game/world.js';                        // 只读：?old=1 时用游戏现在的街区，同一个镜头下做新旧对比

/** 旧的第八街区：游戏自己的 worldSteps，一行不改。 */
async function oldWorld(scene, renderer) { const steps = worldSteps(scene, renderer); let w; for (;;) { const r = steps.next(); if (r.done) { w = r.value; break; } await breathe(); } let cars = 0; scene.traverse(o => { if (o.isInstancedMesh) cars += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * o.count; }); w.stats = { old: true, static: w.tris, cars, total: w.tris + cars, marks: 0, patches: 0, cables: 0, cableSpans: 0, cableLength: 0, dots: 0 }; return w; }

const Q = new URLSearchParams(location.search), $ = id => document.getElementById(id), tier = TIERS[Q.get('tier')] ? Q.get('tier') : MOBILE ? 'pad' : 'high', { min, max, hypot } = Math; if (Q.get('ui') === '0') document.body.classList.add('bare');
const NIGHT = NIGHT_SKY;                                               // 打包时从 src/game/main.js 抄出来，不会是旧的
const stage = createStage(tier), { scene, camera, rig, renderer, look } = stage; stage.resize(); addEventListener('resize', stage.resize);
scene.background = new THREE.Color(NIGHT.bg); scene.fog = new THREE.FogExp2(NIGHT.fog, NIGHT.fogK); const hemi = new THREE.HemisphereLight(NIGHT.sky, NIGHT.soil, NIGHT.hemi), moon = new THREE.DirectionalLight(NIGHT.sun, NIGHT.sunK); scene.add(hemi, moon); look.ex.value = NIGHT.ex;
moon.position.set(170, 230, -120); moon.castShadow = DAY || stage.tier.moon; Object.assign(moon.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 700 }); moon.shadow.mapSize.setScalar(stage.tier.shadow); moon.shadow.bias = -0.0005; moon.shadow.normalBias = 0.12; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;

{ const none = () => { const t = new THREE.DataTexture(new Uint8Array(4), 1, 1); t.needsUpdate = true; return t; }; G.tBlood.value = none(); DU.tStain.value = none(); }   // 没有血：游戏里这两张图由 gore.js 给，默认的那张是「满地都是」
let fx, world, sunny = null, time = 0, free = null, shape = null, lit = true; const at = { x: 0, z: 30 }, zones = L.zones.map(() => ({ dark: false, light: 1 })), rays = [{ a: 3.0, k: 0.55 }, { a: 0.95, k: 0.55 }], nobody = { group: new THREE.Group() }, cost = { all: 0 };
if (Q.has('at')) [at.x, at.z] = Q.get('at').split(',').map(Number); rig.zoom = +(Q.get('zoom') ?? 1);

function hold(i, v) { zones[i].dark = !v; zones[i].light = v ? 1 : 0; world.power.set(i, v ? 1 : 0); world.relays[i].userData.setLit(v); }
function holdSet(k) { const ids = k === 'all' ? L.zones.map(z => z.id) : k === 'half' ? L.zones.filter(z => z.rect[0] + z.rect[2] > 8 || z.id % 5 === 0).map(z => z.id) : k === 'none' || !k ? [] : String(k).split(',').map(Number); L.zones.forEach(z => hold(z.id, !ids.includes(z.id))); if (DAY) sunny.jump(zones); }

function frame(real, draw = true) {
  const t0 = performance.now(); time += real; G.uClk.value = time % 1000;
  rig.update(real, at.x, at.z, false); if (DAY) { sunny.zones(zones, real, '', -1); sunny.sky(0, 0, 0); } else scene.fog.density = NIGHT.fogK * 190 / rig.d;
  if (free) { camera.position.set(...free.p); camera.lookAt(...free.t); camera.near = 2; camera.far = 1400; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); if (!DAY) scene.fog.density = NIGHT.fogK * 0.6; }
  for (const o of world.relays) o.userData.tick(time); world.market?.frame?.(time);
  world.power.flush(); fx.beams.position.set(...world.beacon); fx.aimBeams(rays, DAY ? 0 : 1, real, 1); fx.far.d = rig.d; const c = fx.rain.c.value, q = min(3, max(0.5, rig.d / 200)); c.copy(rig.focus); fx.rain.box.value.set(125 * q, 70 * q, 85 * q); fx.rain.len.value = 0.95 * min(q, 1.3); fx.rain.k.value = Q.get('rain') === '0' ? 0 : 0.1; if (fx.update(time, camera, renderer.domElement.height)) lit = true;
  look.vg.value = DAY ? 0.42 : 0.85;
  if (draw) { if (shape) { renderer.setRenderTarget(null); renderer.render(shape.scene, shape.cam); } else { if (DAY) { sunny.frame(real); sunny.castShadows([], nobody); } if (lit) { lit = false; fx.paint(renderer); } stage.render(); } } cost.all = performance.now() - t0;
}

async function boot() {
  await loadModels(); fx = createFx(scene, { dust: stage.tier.dust }); fx.quality(tier); world = Q.get('old') === '1' ? await oldWorld(scene, renderer) : await buildWorld(scene); await breathe(); world.power.flush();
  if (DAY) { sunny = createDay({ scene, stage, fx, world, sun: moon, hemi }); sunny.jump(zones); }
  if (Q.has('lost')) holdSet(Q.get('lost')); rig.update(0.016, at.x, at.z, true); renderer.shadowMap.needsUpdate = true; frame(1 / 60); renderer.shadowMap.needsUpdate = true; frame(1 / 60); ui();
  let prev = performance.now(), n = 0; const slow = [];
  requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); const ms = now - prev; prev = now; frame(min(0.05, ms / 1000)); if (++n === 6) window.__ready = true; slow.push(ms); if (slow.length > 60) slow.shift();
    if (n % 15 === 0) { const s = world.stats, r = renderer.info.render; $('hud').textContent = `每帧 ${(slow.reduce((a, b) => a + b, 0) / slow.length).toFixed(1)} 毫秒（${tier} 档）\n这一帧：${r.calls} 次绘制，${(r.triangles / 1000).toFixed(1)} 千三角形\n静态模型 ${(s.total / 1000).toFixed(1)} 千：楼和街 ${(s.static / 1000).toFixed(1)}，标记 ${s.marks}（${s.patches} 片），电缆 ${s.cables}（${s.cableSpans} 跨 ${s.cableLength} 米），车 ${s.cars}\n小灯 ${s.dots} 盏`; } });
}
function ui() {
  const b = (id, items, get, set) => { const e = $(id); for (const [k, t] of items) { const q = document.createElement('button'); q.textContent = t; q.onclick = () => { set(k); [...e.children].forEach(o => o.classList.toggle('on', o === q)); }; q.classList.toggle('on', get === k); e.append(q); } };
  b('time', [['night', '夜'], ['day', '昼']], DAY ? 'day' : 'night', k => { const q = new URLSearchParams(location.search); q.set('time', k); q.set('at', `${at.x.toFixed(0)},${at.z.toFixed(0)}`); location.search = q; });
  b('hold', [['none', '全守住'], ['half', '一半失守'], ['all', '全失守']], Q.get('lost') ?? 'none', holdSet);
  b('go', [['0,30', '塔'], ['0,-150', '北 2'], ['150,0', '东 5'], ['70,112', '南 7'], ['-86,-100', '医院']], '', k => { [at.x, at.z] = k.split(',').map(Number); rig.wantMap = false; });
  $('map').onclick = () => { rig.wantMap = !rig.wantMap; }; $('ui').onclick = () => document.body.classList.add('bare');
  const v = renderer.domElement, p = { x: 0, z: 0 }; let down = null; v.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, ax: at.x, az: at.z, far: false }; v.setPointerCapture(e.pointerId); });
  v.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (hypot(dx, dy) > 6) down.far = true; if (down.far) { const k = 2 * rig.d * Math.tan(Math.PI / 12) / stage.H; at.x = max(-220, min(220, down.ax - dx * k)); at.z = max(-230, min(170, down.az - dy * k * 1.2)); } });
  v.addEventListener('pointerup', e => { if (down && !down.far) { stage.ground(e.clientX, e.clientY, p); const z = L.zoneAt(p.x, p.z); if (z !== 255) { hold(z, zones[z].dark); if (DAY) sunny.jump(zones); } } down = null; }); v.addEventListener('wheel', e => { rig.zoom = max(0.2, min(1.8, rig.zoom * (e.deltaY > 0 ? 1.12 : 0.89))); }, { passive: true }); addEventListener('keydown', e => { if (e.key === 'm') rig.wantMap = !rig.wantMap; if (e.key === 'h') document.body.classList.toggle('bare'); });
}

/* ---------- 给工具用 ---------- */
/** 静默塔的纯黑剪影：只画塔，灰底，从正南平视。 */
function towerShape(on) { if (!on || !world.tower) { shape = null; return; } const s = new THREE.Scene(); s.background = new THREE.Color('#8a8a8a'); s.add(new THREE.Mesh(world.tower.geometry, new THREE.MeshBasicMaterial({ color: '#000000' }))); const lamp = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 4.2, 8), new THREE.MeshBasicMaterial({ color: '#000000' })); lamp.position.set(...world.beacon); s.add(lamp); const cam = new THREE.PerspectiveCamera(22, stage.W / stage.H, 1, 800); cam.position.set(L.TOWER.x + 36, 28, L.TOWER.z + 196); cam.lookAt(L.TOWER.x, 32, L.TOWER.z); shape = { scene: s, cam }; }
Object.assign(window, { __step: (dt = 1 / 60, n = 1) => { for (let i = 0; i < n; i++) frame(dt, i === n - 1); }, __at: (x, z, zoom = 1) => { free = null; at.x = x; at.z = z; rig.zoom = zoom; rig.wantMap = false; for (let i = 0; i < 2; i++) rig.update(1, x, z, true); }, __map: v => { free = null; rig.wantMap = v; rig.update(1, at.x, at.z, true); }, __cam: (p, t) => { free = p ? { p, t } : null; },
  __lost: holdSet, __shape: towerShape, __stage: stage, __world: () => world, __rig: rig, __cost: cost, __marks: (glow, k) => { const u = world.markMesh?.userData; if (!u) return; if (glow) u.glow.set(...glow); if (k) u.k.set(...k); },
  __stats: () => { frame(1 / 60); const r = renderer.info.render; return { ...world.stats, city: undefined, calls: r.calls, tris: r.triangles, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries, tier, day: DAY, ms: cost.all }; },
  __sync: () => { const g = renderer.getContext(), q = new Uint8Array(4); renderer.setRenderTarget(null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, q); return performance.now(); } });
boot().catch(e => { console.error(e); $('hud').textContent = String(e.stack ?? e); });
