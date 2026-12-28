// docs/play/ruin-test.html: the real city, and buildings that break (GDD C.27, step one). Built by tools/ruin-build.mjs.
// ?time=day|night ?tier=high|mid|pad|low ?at=x,z ?zoom= ?manual=1 (time only moves through __step) ?ui=0
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { UNITS } from '../shared/constants.js';
import { G, M } from '../game/look.js';
import { worldSteps, groundY } from '../game/world.js';
import { createStage, TIERS } from '../game/stage.js';
import { createFx, SMOKE } from '../game/fx.js';
import { DAY } from '../game/day.js';
import { createDay } from '../game/day-scene.js';
import { compileAll, breathe, until } from '../game/start.js';
import { loadModels } from '../art/baked.js';
import { MOBILE } from '../game/device.js';
import { Ruin, bays, houses, FLOOR, DT, BAYS } from './rules.js';
import { createRuinView } from './view.js';
import { createWalkers, createTrails } from './crowd.js';

const Q = new URLSearchParams(location.search), $ = id => document.getElementById(id), tier = TIERS[Q.get('tier')] ? Q.get('tier') : MOBILE ? 'pad' : 'high', { min, max, hypot, floor } = Math; if (Q.get('ui') === '0') document.body.classList.add('bare');
const NIGHT = NIGHT_SKY;                                               // copied out of src/game/main.js when this page is built, so it can never be an old one
const stage = createStage(tier), { scene, camera, rig, renderer, look } = stage; stage.resize(); addEventListener('resize', stage.resize);
scene.background = new THREE.Color(NIGHT.bg); scene.fog = new THREE.FogExp2(NIGHT.fog, NIGHT.fogK); const hemi = new THREE.HemisphereLight(NIGHT.sky, NIGHT.soil, NIGHT.hemi), moon = new THREE.DirectionalLight(NIGHT.sun, NIGHT.sunK); scene.add(hemi, moon); look.ex.value = NIGHT.ex;
moon.position.set(170, 230, -120); moon.castShadow = DAY || stage.tier.moon; Object.assign(moon.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 700 }); moon.shadow.mapSize.setScalar(stage.tier.shadow); moon.shadow.bias = -0.0005; moon.shadow.normalBias = 0.12; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;

let fx, world, sunny = null, view = null, walkers, trails, time = 0, acc = 0, speed = 1, tool = 'shell', holdAll = Q.get('manual') === '1', shadowAge = 9, shadowDue = false; const at = { x: 0, z: -112 }, cost = { sim: 0, all: 0, ruin: 0, draw: 0 }, later = [];
if (Q.has('at')) [at.x, at.z] = Q.get('at').split(',').map(Number); rig.zoom = +(Q.get('zoom') ?? 1);
const ruin = new Ruin(e => { view?.on(e); if (e.t === 'land') walkers?.crush(e.cell); });

/* ---------- weapons: only as much of a picture as the test needs; the explosions are the game's ---------- */
const NAME = { shell: '坦克主炮', salvo: '火箭车齐射', strike: '空袭', bazooka: '火箭筒' }, in_ = (t, f) => later.push({ t: time + t, f });
function boom(w, x, y, z, dx = 0, dz = 0) { const r = w === 'rocket' ? UNITS.rain.main.r : w === 'bomb' ? UNITS.owl.ability.r : w === 'shell' ? UNITS.anvil.main.r : 5, low = y < 1.5; if (low) fx.explode(w === 'rocket' ? 'l' : 'm', x, z, r); else fx.boom(x - dx * 0.8, y, z - dz * 0.8, w === 'rocket' ? 1.5 : 0.9, 10, 0.9); if (low) walkers.blast(x, z, r); ruin.hit(w, x, y, z, 0, dx, dz); }
function fire(kind, p) {
  if (kind === 'shell' || kind === 'bazooka') { const s = kind === 'shell' ? 55 : 28, ax = p.x + p.nx * s + p.nz * s * 0.35, az = p.z + p.nz * s + p.nx * s * 0.35, d = hypot(p.x - ax, p.z - az) || 1, v = kind === 'shell' ? 700 : 90; if (!p.nx && !p.nz) return boom(kind, p.x, p.y, p.z); fx.tracer(ax, 2.2, az, p.x, p.y, p.z, v, kind === 'shell' ? 0.3 : 0.16, 3, 2, 1, 0, kind === 'shell' ? 25 : 4); if (kind === 'bazooka') fx.trail(ax, 2, az, (p.x - ax) / d * v, (p.y - 2) / d * v, (p.z - az) / d * v, 0, d / v, 0.22, 1.1, 8, 0.6); in_(d / v, () => boom(kind, p.x, p.y, p.z, (p.x - ax) / d, (p.z - az) / d)); }
  if (kind === 'salvo') for (let i = 0; i < 8; i++) { const a = i * 2.4, r = 5.5 * Math.sqrt(i / 8), x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r, f = 0.7; in_(i * 0.12, () => { const y = roof(x, z); fx.trail(x + 60, y + 52, z + 30, -60 / f, -52 / f, -30 / f, 0, f, 0.45, 2, 10, 0.75); in_(f, () => boom('rocket', x, roof(x, z), z)); }); }
  if (kind === 'strike') for (let i = 0; i < 8; i++) { const x = p.x + (i - 3.5) * 7.5 * (p.nx ? 0 : 1), z = p.z + (i - 3.5) * 7.5 * (p.nx ? 1 : 0), f = 0.45; in_(i * 0.11, () => { const y = roof(x, z); fx.trail(x - 8, y + 45, z, 8 / f, -45 / f, 0, 0, f, 0.3, 1.2, 6, 0.7); in_(f, () => boom('bomb', x, roof(x, z), z)); }); }
}
const roof = (x, z) => { const h = view.ground(x, z); return h > 1 ? h : 0; };
const ray = new THREE.Vector3(), hitP = { x: 0, y: 0, z: 0, nx: 0, nz: 0 };
/** What the mouse points at: the nearest standing bay, or the street. */
function pick(px, py) {
  ray.set(px / stage.W * 2 - 1, 1 - py / stage.H * 2, 0.5).unproject(camera).sub(camera.position).normalize(); const o = camera.position; let best = (0.3 - o.y) / ray.y, n = [0, 0]; for (const b of bays) { const l = ruin.left[b.id]; if (!l) continue; let a = 0, z = best, m = null; for (const [p, d, lo, hi, q] of [[o.x, ray.x, b.x0, b.x1, 0], [o.y, ray.y, 0, l * FLOOR, 1], [o.z, ray.z, b.z0, b.z1, 2]]) { let t0 = (lo - p) / d, t1 = (hi - p) / d, s = -1; if (t0 > t1) { [t0, t1] = [t1, t0]; s = 1; } if (t0 > a) { a = t0; m = [q, s]; } z = min(z, t1); } if (a < z && m) { best = a; n = m[0] === 0 ? [m[1], 0] : m[0] === 2 ? [0, m[1]] : [0, 0]; } }
  hitP.x = o.x + ray.x * best; hitP.y = max(0, o.y + ray.y * best); hitP.z = o.z + ray.z * best; [hitP.nx, hitP.nz] = n; return hitP;
}

/* ---------- one frame ---------- */
const zones = L.zones.map(() => ({ dark: false, light: 1 })), rays = [{ a: 3.0, k: 0.55 }, { a: 0.95, k: 0.55 }];
function frame(real, draw = true) {
  const t0 = performance.now(), dt = real * speed; time += dt; G.uClk.value = time % 1000;
  for (let i = 0; i < later.length; i++) if (later[i].t <= time) { const f = later[i].f; later.splice(i--, 1); f(); } acc += dt; const ts = performance.now(); while (acc >= DT) { acc -= DT; ruin.step(); ruin.takeNews(); } cost.sim = performance.now() - ts;
  rig.update(real, at.x, at.z, false); if (DAY) { sunny.zones(zones, dt, '', -1); sunny.sky(0, 0, 0); } else scene.fog.density = NIGHT.fogK * 190 / rig.d;
  const ta = performance.now(); view.frame(dt, rig); cost.ruin = performance.now() - ta; walkers.update(dt); trails.update();
  world.power.flush(); fx.beams.position.set(...world.beacon); fx.aimBeams(rays, DAY ? 0 : 1, dt, 1); fx.far.d = rig.d; const c = fx.rain.c.value, q = min(3, max(0.5, rig.d / 200)); c.copy(rig.focus); fx.rain.box.value.set(125 * q, 70 * q, 85 * q); fx.rain.len.value = 0.95 * min(q, 1.3); fx.rain.k.value = 0.1; if (fx.update(time, camera, renderer.domElement.height)) lit = true;
  look.vg.value = DAY ? 0.42 : 0.85; shadowAge += real; if (shadowDue && shadowAge > stage.tier.sunGap) { shadowDue = false; shadowAge = 0; renderer.shadowMap.needsUpdate = true; }
  const t1 = performance.now(); if (draw) { if (DAY) { sunny.frame(dt); sunny.castShadows([], { group: view.casters }); } if (lit) { lit = false; fx.paint(renderer); } stage.render(); } cost.draw = performance.now() - t1; cost.all = performance.now() - t0;
}
let lit = true;

async function boot() {
  await loadModels(); fx = createFx(scene, { dust: stage.tier.dust }); fx.quality(tier); const steps = worldSteps(scene, renderer); for (;;) { const r = steps.next(); if (r.done) { world = r.value; break; } await breathe(); } world.power.flush();
  if (DAY) { sunny = createDay({ scene, stage, fx, world, sun: moon, hemi }); sunny.jump(zones); }
  if (Q.get('plain') !== '1') view = createRuinView({ scene, renderer, fx, tier, onMoved: now => { shadowDue = true; if (now) shadowAge = max(shadowAge, stage.tier.cast ? 9 : stage.tier.sunGap - 0.25); } }); else view = { on() {}, set() {}, frame() {}, warm() {}, ground: () => 0, casters: new THREE.Group(), stats: {} };   // ?plain=1: the city without this feature, for comparing pictures
  walkers = createWalkers(scene, ruin, view.ground, tier === 'pad' || tier === 'low' ? 350 : 700); trails = createTrails(scene, ruin, view.ground); if (Q.get('crowd') === '0') walkers.mesh.visible = false; view.set(ruin); rig.update(0.016, at.x, at.z, true);
  if (view.rehearse) for (const _ of view.rehearse()) await breathe();
  const shaders = compileAll(stage, () => view.warm(() => { if (DAY) sunny.castShadows([], { group: view.casters }); stage.render(); }));
  for (const o of [...scene.children]) if (o.isMesh && !o.isInstancedMesh && !o.matrixAutoUpdate && o.frustumCulled && !o.name) stage.keep(o); world.gates.forEach((o, i) => stage.keep(o, L.GATES[i].half + 16)); for (const o of world.relays) stage.keep(o, 8, true); stage.keep(world.mark, 22);
  await until(shaders.ready); await shaders.collect(); renderer.shadowMap.needsUpdate = true; view.warm(() => { if (DAY) sunny.castShadows([], { group: view.casters }); stage.render(); }); renderer.shadowMap.needsUpdate = true; frame(1 / 60); fx.blast(rig.focus.x, rig.focus.z + 400, 4); frame(1 / 60); fx.clear(); ui();
  let prev = performance.now(), n = 0; const slow = []; requestAnimationFrame(function loop(now) { requestAnimationFrame(loop); const ms = now - prev; prev = now; if (holdAll) { if (++n === 4) window.__ready = true; return; } frame(min(0.05, ms / 1000)); if (++n === 4) window.__ready = true; slow.push(ms); if (slow.length > 60) slow.shift(); if (n % 12 === 0) { const s = view.stats; $('hud').textContent = `每帧 ${(slow.reduce((a, b) => a + b, 0) / slow.length).toFixed(1)} 毫秒，最慢 ${max(...slow).toFixed(0)}\n倒塌脚本 ${cost.ruin.toFixed(2)} 毫秒\n飞着的碎块 ${s.moving}（最多 ${s.peak}）　停下的 ${s.resting}\n有瓦砾的格子 ${s.cells}　露出的房间 ${s.rooms}\n砸死和炸死 ${walkers.felled}`; } });
}
/* ---------- mouse and buttons ---------- */
function ui() {
  const b = (id, items, get, set) => { const e = $(id); for (const [k, t] of items) { const q = document.createElement('button'); q.textContent = t; q.onclick = () => { set(k); [...e.children].forEach(o => o.classList.toggle('on', o === q)); }; q.classList.toggle('on', get === k); e.append(q); } };
  b('tools', Object.entries(NAME), tool, k => { tool = k; }); b('pace', [[1, '正常'], [0.25, '慢放'], [0.1, '更慢'], [0, '停']], 1, k => { speed = k; });
  b('time', [['night', '夜'], ['day', '昼']], DAY ? 'day' : 'night', k => { const q = new URLSearchParams(location.search); q.set('time', k); q.set('at', `${at.x.toFixed(0)},${at.z.toFixed(0)}`); location.search = q; });
  $('reset').onclick = reset; $('many').onclick = () => collapse(20); $('map').onclick = () => { rig.wantMap = !rig.wantMap; }; $('near').onclick = () => { rig.zoom = rig.zoom < 0.6 ? 1 : 0.45; }; $('lead').onclick = () => walkers.gather(at.x, at.z, 24);
  $('ways').onclick = () => { if ($('ways').classList.toggle('on')) trails.from(at.x, at.z); else trails.hide(); };
  const v = renderer.domElement; let down = null; v.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, ax: at.x, az: at.z, far: false }; v.setPointerCapture(e.pointerId); });
  v.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (hypot(dx, dy) > 6) down.far = true; if (down.far) { const k = 2 * rig.d * Math.tan(Math.PI / 12) / stage.H; at.x = max(-220, min(220, down.ax - dx * k)); at.z = max(-230, min(170, down.az - dy * k * 1.2)); } });
  v.addEventListener('pointerup', e => { if (down && !down.far) fire(tool, { ...pick(e.clientX, e.clientY) }); down = null; }); v.addEventListener('wheel', e => { rig.zoom = max(0.2, min(1.8, rig.zoom * (e.deltaY > 0 ? 1.12 : 0.89))); }, { passive: true }); addEventListener('keydown', e => { if (e.key === 'm') rig.wantMap = !rig.wantMap; if (e.key === 'r') reset(); });
}
function reset() { ruin.reset(); view.set(ruin); later.length = 0; fx.clear(); walkers.felled = 0; view.stats.peak = 0; }
/** n houses near the middle of the picture come down at once. */
function collapse(n, ids = null) { const l = ids ? ids.map(i => houses[i]) : [...houses].sort((a, b) => hypot(a.cx - at.x, a.cz - at.z) - hypot(b.cx - at.x, b.cz - at.z)).slice(0, n); l.forEach((h, k) => { for (let i = h.first; i < h.first + h.count; i++) ruin.drop(bays[i], 0, ruin.tick + 6 + k + (i % h.nx), k * 5 % 16, 0); }); }

/* ---------- for the tools ---------- */
const sync = () => { const g = renderer.getContext(), q = new Uint8Array(4); renderer.setRenderTarget(null); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, q); return performance.now(); };
Object.assign(window, { __hold: v => { holdAll = v; }, __step: (dt = 1 / 60, n = 1) => { for (let i = 0; i < n; i++) frame(dt, i === n - 1 || n < 4); return { ...view.stats }; }, __ruin: ruin, __view: () => view, __houses: houses, __bays: bays, __at: (x, z, zoom = 1) => { at.x = x; at.z = z; rig.zoom = zoom; for (let i = 0; i < 2; i++) rig.update(0.016, x, z, true); }, __map: v => { rig.wantMap = v; rig.update(1, at.x, at.z, true); }, __fire: (k, p) => fire(k, { nx: 0, nz: 0, y: 1.5, ...p }), __collapse: collapse, __reset: reset, __walkers: () => walkers, __rig: rig, __trails: () => trails, __cost: cost, __stage: stage, __fx: fx, __sync: sync, __programs: () => renderer.info.programs.length, __calls: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles }) });
boot().catch(e => { console.error(e); $('hud').textContent = String(e.stack ?? e); });
