// 素材台里看单个素材的那一格：docs/art/view.html（素材台用 iframe 嵌它，art-sheet 用它出图）。
// 夜战和白昼用的是游戏里那座真实的街区和光；棚拍、剪影在高空拍，不受街灯影响。
// ?time=night|day。外面用 postMessage({ show: {...} }) 或 window.__show({...}) 控制，字段见 show()。
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { M, G } from '../game/look.js';
import { buildWorld, groundY, roofAt } from '../game/world.js';
import { createStage } from '../game/stage.js';
import { createFx } from '../game/fx.js';
import { createDay } from '../game/day-scene.js';
import { DAY, DAYPAL, SUN } from '../game/day.js';
import { STYLES } from '../styles.js';
import * as X from '../game/models.js';
import { CATALOG, byId } from './catalog.js';
import { arsenalRig } from './arsenal-rig.js';                  // 己方单位：和游戏同一份动作代码
import { loadModels, override, proto } from './baked.js';
import { stamp, MAT } from '../game/kit.js';
import { beast } from './make/beast-pack.js';                 // 变异兽：游戏里的 models.js 还没有它们时，素材台自己装上材质和动作

// 与 src/game/main.js 的 NIGHT 同一组数（那边是局部常量；art-check 会核对两边一致）
const NIGHT = { bg: '#030609', fog: '#060b11', sky: '#6486b0', soil: '#141416', hemi: 0.24, sun: '#86abdc', sunK: 0.17, ex: 1.32, fogK: 0.0018 };
const TAN = Math.tan(15 * Math.PI / 180), PITCH = 55 * Math.PI / 180, PXM = 10.4, UP = 600, rad = v => v * Math.PI / 180, P = DAY ? DAYPAL : STYLES.A.pal;
const stage = createStage('high'), { scene, renderer, camera, look, rig, composer } = stage; stage.resize();
const hemi = new THREE.HemisphereLight(NIGHT.sky, NIGHT.soil, NIGHT.hemi), sun = new THREE.DirectionalLight(NIGHT.sun, NIGHT.sunK), rim = new THREE.DirectionalLight('#ffffff', 0); scene.background = new THREE.Color(NIGHT.bg); scene.fog = new THREE.FogExp2(NIGHT.fog, NIGHT.fogK); scene.add(hemi, sun, rim, rim.target);
sun.position.set(170, 230, -120); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 700 }); sun.shadow.mapSize.setScalar(4096); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.12; renderer.shadowMap.autoUpdate = false;
const root = new THREE.Group(), eye = new THREE.PerspectiveCamera(30, 1, 1, 2000), black = new THREE.MeshBasicMaterial({ color: '#000', fog: false }); scene.add(root); eye.layers.enable(1);
let fx, world, sunny = null, S = { id: 'unit.anvil.cn', v: null, light: DAY ? 'day' : 'night', size: 'near', team: 'me', yaw: 35, pitch: 27, zoom: 1, live: false, patch: null }, model = null, dirty = 3, clock = 0.6, spot = [0, 0], held = null;

/* ---------- 摆在哪 ---------- */
const shaded = (x, z) => { for (let s = 2; s < 60; s += 2) if (roofAt(x + SUN.x * s, z + SUN.z * s) > SUN.y * s + 0.5) return true; return false; };
/** 一处空的路面，旁边有路灯、没有停着的车。 */
function openStreet() { let best = null, top = -1e9; for (const l of world.lamps) if (l.p[1] > 5) for (const [a, b] of [[7, 0], [-7, 0], [0, 7], [0, -7]]) { const x = l.foot[0] + a, z = l.foot[1] + b; if (!L.unitFree(x, z, 5) || Math.hypot(x, z) < 45 || z > 60) continue; const car = Math.min(...world.fleet.list.map(c => Math.hypot(c.x - x, c.z - z))), s = Math.min(car, 16) - (DAY && shaded(x, z) ? 30 : 0) - Math.abs(Math.hypot(a, b) - 7) - Math.abs(z + 60) * 0.02; if (s > top) { top = s; best = [x, z]; } } return best ?? [0, -60]; }
function where(a) {
  if (a.site === 'lighthouse') return { x: L.TOWER.x, z: L.TOWER.z, there: true }; const mid = q => ({ x: (q.x0 + q.x1) / 2, z: (q.z0 + q.z1) / 2, there: true });
  if (a.site === 'hospital') return mid(L.buildings.find(q => q.kind === 'hospital')); if (a.site === 'far') return { x: -236, z: -120, there: true };
  if (a.site?.startsWith('floors:')) { const n = +a.site.slice(7); return mid([...L.buildings].filter(q => q.kind !== 'hospital').sort((p, q) => Math.abs(p.floors - n) - Math.abs(q.floors - n) || Math.hypot(p.x0, p.z0) - Math.hypot(q.x0, q.z0))[0]); }
  return { x: spot[0], z: spot[1], there: false };
}

/* ---------- 造一个 ---------- */
function build(a, s) {
  const team = X.TEAM[s.team], v = s.v ?? a.variants?.[0] ?? {}; let o;
  if (a.from === 'live') {
    const k = a.id.split('.')[1]; o = a.like ? arsenalRig(a, team, v) : k === 'barricade' ? X.barricade(v.w) : k === 'relay' ? X.relay() : k === 'roadblock' ? X.roadblock(v.st) : k === 'respawn' ? X.respawnMark(v.r, v.y) : X[k] ? X[k](team) : beast(stamp(proto(a.id)), MAT.brute); if (k === 'barricade') o.userData.setState(['ok', 'hurt', 'broken'][v.st]);
    o.userData.move = t => { const u = o.userData; if (k === 'owl') u.spin(t); else if (k === 'relay') u.tick(t); else u.pose?.(t, k === 'wick' ? s.state ?? 'aim' : s.state ?? 'walk'); };
  } else { o = new THREE.Group(); const b = a.make(P, DAY); for (const c of Object.keys(b.parts)) { const g = b.geometry(c); if (c === 'glow' || c === 'facade' || c === 'tower') g.setAttribute('aZ', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count), 1)); o.add(new THREE.Mesh(g, M[c] ?? M.soft)); } o.userData.solidAll = true; }
  o.traverse(m => { if (m.isMesh) { m.frustumCulled = false; m.castShadow = !m.material.transparent; m.receiveShadow = true; } }); return o;
}
function drop() { if (model) { root.remove(model); model = null; } }

/** id, v 变体, light: night|day|studio|black|card, size: near|game|map, team: me|mate|other, yaw/pitch（度）, zoom, shift 画面平移（占画面的比例）, live 动起来, patch 临时参数, state 姿势, bg 棚拍底色 */
export function show(next) {
  const was = S; S = { ...S, ...next }; if (next.id && next.id !== was.id) { override(was.id, null); if (!('patch' in next)) S.patch = null; if (!('v' in next)) S.v = null; S.state = next.state; } const a = byId(S.id); if (!a || a.from === 'note') return drop();
  if ('patch' in next || next.id !== undefined) override(a.id, S.patch); drop(); model = build(a, S); const air = S.light === 'studio' || S.light === 'black' || S.light === 'card', at = where(a), yaw = rad(S.yaw), H = stage.H;
  held = { a, air, at }; if (air) model.position.set(0, UP + (a.fly ? 0 : 0), 0); else model.position.set(at.x, a.fly ?? groundY(at.x, at.z), at.z);
  if (a.fly) { model.userData.setAltitude(air ? 0.9 : a.fly); if (air) { const f = model.userData.fx; if (f) f.visible = false; } }
  model.visible = air || !at.there; model.rotation.y = air || !S.fixed ? yaw : 0; root.add(model);
  if (S.light === 'black') model.traverse(m => { if (m.isMesh || m.isPoints || m.isSprite) { if (m.isMesh && (model.userData.solidAll ? !m.material.transparent : m === model.userData.body || m.userData.solid)) m.material = black; else m.visible = false; } });
  const size = (a.size ?? 8) * (S.size === 'map' ? 1 : 1), y = S.size === 'game' && !air ? 0 : a.mid ?? 1; let d, pitch;
  if (S.size === 'game') { d = H / (2 * TAN * PXM) / S.zoom; pitch = PITCH; } else if (S.size === 'map') { d = Math.max(430 / (2 * TAN), 470 / (2 * TAN * stage.W / H)) * 0.99 / S.zoom; pitch = 64 * Math.PI / 180; } else { d = size / (2 * TAN) * 1.12 / Math.min(1, stage.W / H / 1.2) / S.zoom; pitch = rad(S.pitch); }
  const cx = air ? 0 : S.size === 'map' ? 0 : at.x, cz = air ? 0 : S.size === 'map' ? -24 : at.z, base = model.position.y * (S.size === 'map' ? 0 : 1) - (a.fly && !air && S.size === 'game' ? a.fly * 0 : 0), spin = at.there && !air && S.size === 'near' ? yaw : 0, cy = base + (S.size === 'map' ? 0 : y);
  eye.fov = 30; eye.aspect = stage.W / H; eye.near = Math.max(0.5, d - 170); eye.far = d + 420; eye.position.set(cx + Math.sin(spin) * Math.cos(pitch) * d, cy + Math.sin(pitch) * d, cz + Math.cos(spin) * Math.cos(pitch) * d); eye.lookAt(cx, cy, cz); if (S.shift) eye.setViewOffset(stage.W, stage.H, S.shift[0] * stage.W, S.shift[1] * stage.H, stage.W, stage.H); else eye.clearViewOffset(); eye.updateProjectionMatrix(); eye.updateMatrixWorld(); eye.userData.px = 2 * TAN / renderer.domElement.height;
  camera.position.copy(eye.position); camera.quaternion.copy(eye.quaternion); camera.updateMatrixWorld(); rig.d = d; rig.focus.set(cx, 0, cz); rig.map = S.size === 'map' ? 1 : 0; composer.passes[0].camera = eye; light(air); dirty = 3; info();
}
function light(air) {
  const n = NIGHT; rim.intensity = 0; look.hurt.value = 0; look.sat.value = 1; world.cones && (world.cones.visible = !air);
  if (air) { const card = S.light === 'card'; scene.background = new THREE.Color(S.bg ?? (S.light === 'black' ? '#8a8f94' : '#23272c')); scene.fog.density = 0; look.vg.value = 0; look.day.value = 0; look.ex.value = 1.5; hemi.color.set('#cfd6de'); hemi.groundColor.set('#3a3836'); hemi.intensity = card ? 1.9 : 1.9; sun.color.set(card ? '#fff6ea' : '#ffffff'); sun.intensity = card ? 3.9 : 3.3; sun.position.set(-120, 230, 160); sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld(); if (card) { rim.color.set('#9fc4ff'); rim.intensity = 6; rim.position.set(90, UP + 60, -120); rim.target.position.set(0, UP, 0); rim.target.updateMatrixWorld(); } G.uXr.value.set(0, 0, 1, 0); return; }
  if (DAY) { sunny.placeSun(); hemi.color.set('#ffffff'); sunny.sky(0, 0, 0); if (scene.background?.isColor !== true) scene.background = new THREE.Color('#cbb796'); look.vg.value = 0.42; }
  else { scene.background = new THREE.Color(n.bg); scene.fog.density = n.fogK * 190 / rig.d; hemi.color.set(n.sky); hemi.groundColor.set(n.soil); hemi.intensity = n.hemi; sun.color.set(n.sun); sun.intensity = n.sunK; sun.position.set(170, 230, -120); sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld(); look.ex.value = n.ex; look.day.value = 0; look.vg.value = 0.85; look.sat.value = 0.92; }
  G.uXr.value.set(held.at.x, held.at.z, 62, S.size === 'game' && held.a.from === 'live' && !held.at.there ? 1 : 0); renderer.shadowMap.needsUpdate = true;
}
function info() { const u = model?.userData ?? {}; let tris = u.tris ?? 0; if (!u.tris) model?.traverse(m => { if (m.isMesh) tris += m.geometry.attributes.position.count / 3; }); const msg = { ready: true, id: S.id, day: DAY, tris: Math.round(tris), light: S.light, size: S.size }; parent !== window && parent.postMessage(msg, '*'); return msg; }

/* ---------- 画 ---------- */
function draw(t) {
  X.tickModels(t); G.uClk.value = t; model?.userData.move?.(t); fx.far.d = rig.d; if (!held?.air && DAY) { sunny.zones(zones, 0.016, '', 0); sunny.frame(0.5); sunny.castShadows([root], crowd); }
  fx.update(t, eye, renderer.domElement.height); fx.rain.k.value = held?.air || DAY ? 0 : 0.1 * (S.size === 'map' ? 0.2 : 1); fx.rain.c.value.copy(rig.focus); fx.beams.visible = false; stage.render();
}
const zones = L.zones.map(() => ({ dark: false, light: 1 })), crowd = { group: new THREE.Group() };
/** 出图用：摆好、画几帧，返回画布。 */
window.__show = o => { show(o); for (let i = 0; i < 3; i++) draw(clock); return info(); };
window.__png = (type = 'image/png', q) => { draw(clock); return renderer.domElement.toDataURL(type, q); };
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
  await loadModels(); fx = createFx(scene); world = buildWorld(scene, renderer); if (DAY) sunny = createDay({ scene, stage, fx, world, sun, hemi }); else { for (let i = 0; i < 38; i++) world.power.set(i, 1); world.power.flush(); }
  spot = openStreet(); addEventListener('resize', () => { stage.resize(); show({}); }); const q = new URLSearchParams(location.search); if (q.has('id')) S.id = q.get('id'); show({}); window.__ready = info(); const t0 = performance.now();
  requestAnimationFrame(function loop() { requestAnimationFrame(loop); if (window.__still) return; if (S.live) clock = (performance.now() - t0) / 1000; if (S.live || dirty > 0) { dirty--; draw(clock); } });
})();
export { CATALOG };
