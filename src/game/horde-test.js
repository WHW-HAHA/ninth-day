// Test bench for the horde renderer: a made-up density field, no game rules.
// ?tier=high|mid|pad|low  ?view=game|near|far|top|front  ?field=street|full  ?rain=1  ?t=seconds to run before the first frame  ?manual=1 (advance only through __step)
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Builder, rng } from '../builder.js';
import { STYLES } from '../styles.js';
import { lamp, sandbags } from '../city.js';
import { VOL, lightVolume, streaks } from '../lite.js';
import { M, N3, vol, addParts, cone, rain, stage, sprites } from '../night.js';
import { createHorde } from './horde.js';

const Q = new URLSearchParams(location.search), P = STYLES.A.pal, FULL = Q.get('field') === 'full', TIER = Q.get('tier') ?? 'high', MANUAL = Q.get('manual') === '1';
const VIEWS = {
  game: { pos: [-8, 130, 92], look: [-14, 0, 0], fov: 30, fog: 0.0018, exposure: 1.5 },                 // the camera of the match, turned so that the street runs across
  gate: { pos: [-6, 46, 33], look: [-9, 0, 0], fov: 30, fog: 0.0018, exposure: 1.5 },
  near: { pos: [10, 10, 4.5], look: [-9, 0.5, -1], fov: 38, fog: 0.005, exposure: 1.4 },
  front: { pos: [4.5, 3.2, 3.5], look: [-6, 1.2, -1], fov: 45, fog: 0.005, exposure: 1.4 },          // eye level, to judge poses
  side: { pos: [-60, 2.2, 7.4], look: [-61, 1, 0], fov: 50, fog: 0.004, exposure: 2.2 },                  // walkers passing by, to check that planted feet stay put
  far: { pos: [44, 44, 5], look: [-24, 0, 0], fov: 38, fog: 0.004, exposure: 1.5 },
  top: { pos: [-24, 88, 0.1], look: [-24, 0, 0], fov: 38, fog: 0.002, exposure: 1.6, vignette: 0.3 },
  crowd: { pos: [20, 20, 0], look: [-40, 0, 0], fov: 55, fog: 0.004, exposure: 1.5 },
  full: { pos: [62, 74, 0], look: [-52, 0, 0], fov: 52, fog: 0.003, exposure: 1.6 },
};
const VKEY = VIEWS[Q.get('view')] ? Q.get('view') : FULL ? 'full' : 'near', view = VIEWS[VKEY];
Object.assign(VOL, { min: [-220, 0, -90], size: [260, 14, 180], cell: 2 });

/* ---------- the field: same grid and rules of thumb as the simulation (upwind push, 10 per cell) ---------- */
const N = 160, CAP = 15.5, shut = new Uint8Array(N * N), walkers = new Float32Array(N * N), runners = new Float32Array(N * N), flow = new Int8Array(N * N * 2), walk = new Uint8Array(N * N), at = (i, j) => j * N + i;
const I0 = FULL ? 44 : 30, WALL = 79, J0 = FULL ? 62 : 78, J1 = FULL ? 97 : 81, R = rng(11); let I1 = WALL;                 // street: x -200..0, z -8..8, shut at x = 0
for (let j = J0; j <= J1; j++) for (let i = I0; i <= 96; i++) { walk[at(i, j)] = 1; flow[at(i, j) * 2] = 127; if (i === WALL + 1) shut[at(i, j)] = 1; }
for (let j = J0; j <= J1; j++) for (let i = I0; i <= I1; i++) { const x = (i - I0) / (I1 - I0); if (FULL) walkers[at(i, j)] = 14.6; else { const n = x > 0.82 ? 14 : x > 0.35 ? 5 + 3 * Math.sin(i * 0.7 + j) : 6; walkers[at(i, j)] = Math.max(0, n) * 0.88; runners[at(i, j)] = Math.max(0, n) * 0.12; } }
let simT = 0, events = [], nextBlast = 1.2, nextShot = 0.1;
function push(A, B, v) { for (let i = I1 - 1; i >= I0; i--) for (let j = J0; j <= J1; j++) { const c = at(i, j), room = Math.max(0, CAP - A[c + 1] - B[c + 1]), m = Math.min(A[c] * v * 0.1 / 4, room); A[c] -= m; A[c + 1] += m; } }
function kill(x, z, r, n) {
  const cells = []; let sum = 0; for (let j = J0; j <= J1; j++) for (let i = I0; i <= I1; i++) { const d = Math.hypot(i * 4 - 318 - x, j * 4 - 318 - z), w = Math.max(0, Math.min(1, (r + 2 - d) / 3)) * (walkers[at(i, j)] + runners[at(i, j)]); if (w > 0) { cells.push([at(i, j), w]); sum += w; } }
  const k = Math.min(1, n / (sum || 1)); let dead = 0; for (const [c, w] of cells) { const a = walkers[c] + runners[c], q = w * k / a; dead += w * k; walkers[c] *= 1 - q; runners[c] *= 1 - q; } if (dead > 0) events.push({ type: 'kills', x, z, r, n: dead });
}
const booms = [];
function simStep() {
  simT += 0.1; push(walkers, runners, 1.2); push(runners, walkers, 3);
  for (let i = I0; i <= I1; i++) for (let j = J0; j < J1; j++) for (const A of [walkers, runners]) { const a = at(i, j), b = at(i, j + 1), m = (A[a] - A[b]) * 0.02; A[a] -= m; A[b] += m; }
  for (let j = J0; j <= J1; j++) { const c = at(I0, j), wave = 1 + 0.7 * Math.sin(simT * 0.35 + j), add = (FULL ? 0.12 : 0.55) * wave, room = CAP - walkers[c] - runners[c]; walkers[c] += Math.min(room, add) * 0.86; runners[c] += Math.min(room, add) * 0.14; }
  if (simT >= nextBlast) { nextBlast += 1.5; const x = R.range(FULL ? -90 : -26, -5), z = FULL ? R.range(-60, 60) : R.range(-6, 6); kill(x, z, 4, 30); booms.push([x, z]); }
  if (simT >= nextShot) { nextShot += 0.2; kill(R.range(-7, -1), R.range(-7, 7), 1.2, 1.4); }
}

/* ---------- set ---------- */
const { renderer, scene, camera, composer } = stage(view), controls = new OrbitControls(camera, renderer.domElement); controls.target.set(...view.look); controls.maxPolarAngle = 1.5; if (VKEY !== 'top') controls.update();
const b = new Builder(), bags = new Builder(), lamps = [], baked = [];
b.box('ground', P.asphalt, -60, -0.5, 0, 500, 0.5, 400); for (let x = -200; x < 60; x += 6) b.box('ground', P.lane, x, 0, 0, 2.6, 0.02, 0.18);
if (!FULL) for (const s of [-1, 1]) for (let x = -201, k = 0; x < 48; x += 27, k++) { const w = 24, h = (4 + (k * 5 + (s > 0 ? 2 : 0)) % 4) * 3.2; b.box('facade', P.walls[(k + (s > 0 ? 3 : 0)) % 6], x + 12, 0, s * 17, w, h, 18); b.box('wall', P.trim, x + 12, h, s * 17, w + 0.4, 0.5, 18.4); }
const HZ = FULL ? 72 : 8; for (let z = -HZ + 2.4; z < HZ; z += 4.6) sandbags(bags, P, R, 0.75, z, Math.PI / 2, 6, 3);
for (let x = -186, k = 0; x < 30; x += 24, k++) lamp(b, P, x, (k % 2 ? 1 : -1) * (HZ - 0.2), k % 2 ? Math.PI : 0, true, lamps);
for (const z of FULL ? [-60, -36, -12, 12, 36, 60] : [-7, 7]) { b.box('metal', P.dark, 3, 0, z, 0.18, 6, 0.18); b.box('glow', '#e6f1ff', 2.7, 5.7, z, 0.9, 0.55, 0.9); baked.push({ p: [2, 6, z], c: '#dfeaff', k: 700, r: 60, to: [-9, 0, z * 0.6], ang: 1.0, pen: 0.6 }); }
addParts(scene, b, false); const wallGroup = new THREE.Group(); addParts(wallGroup, bags, false); scene.add(wallGroup);
for (const p of lamps) baked.push({ p, c: '#ff9d45', k: 290, r: 34, to: [p[0], 0, p[2]], ang: 1.2, pen: 0.7 });
Object.assign(vol, lightVolume(baked)); scene.background = new THREE.Color('#0a1018'); scene.fog = new THREE.FogExp2('#101a26', view.fog); scene.add(new THREE.HemisphereLight('#6f8fb5', '#1b1a1c', 0.95));
const moon = new THREE.DirectionalLight('#8fb2e0', 0.95); moon.position.set(60, 230, -120); moon.castShadow = true; Object.assign(moon.shadow.camera, { left: -220, right: 220, top: 160, bottom: -160, near: 10, far: 500 }); moon.shadow.mapSize.set(2048, 2048); moon.shadow.bias = -0.0005; moon.shadow.normalBias = 0.12; scene.add(moon);
const flash = new THREE.PointLight('#ff8a3a', 0, 34, 1.6); scene.add(flash);
const fx = new THREE.Group(); scene.add(fx); for (const p of lamps) cone(fx, p, [p[0], 0, p[2]], '#ff9d45', 5, 0.12); if (Q.get('rain') === '1') rain(fx, [view.pos[0] - 70, view.pos[0] + 20, 40, -40, 40], 7000, 1, 0.16);
scene.add(streaks(lamps.map(p => ({ p, c: '#ff9d45', k: 0.55, w: 0.9, l: 3.6 })), N3, 'if(abs(w.z)>8.)discard;'));

/* ---------- horde ---------- */
const horde = createHorde({ renderer, scene, materials: M, tier: TIER, walk, cap: CAP });
const live = []; function boom(x, z) { const g = new THREE.Group(), L = []; for (let i = 0; i < 14; i++) { const a = R() * 6.28, r = R() * 2.6; L.push({ x: x + Math.cos(a) * r, y: 0.8 + R() * 2.6, z: z + Math.sin(a) * r, s: R.range(2, 4), a: 0.55, c: ['#ffd080', '#ff9a3a', '#ff6a20'][i % 3] }); } sprites(g, L, true); fx.add(g); live.push({ g, t: 0 }); flash.position.set(x, 3.5, z); flash.userData.t = 0; }
let time = 0, acc = 0;
function advance(dt) {
  acc += dt; time += dt; while (acc >= 0.1 - 1e-6) { acc -= 0.1; simStep(); } for (const [x, z] of booms.splice(0)) boom(x, z);
  flash.userData.t = (flash.userData.t ?? 9) + dt; flash.intensity = 260 * Math.exp(-flash.userData.t * 7);
  for (let i = live.length - 1; i >= 0; i--) { const o = live[i]; o.t += dt; const k = Math.max(0, 1 - o.t / 0.55); o.g.children.forEach(s => { s.material.opacity = 0.55 * k * k; }); o.g.position.y = o.t * 2.5; if (k === 0) { fx.remove(o.g); o.g.children.forEach(s => s.material.dispose()); live.splice(i, 1); } }
  const e = events; events = []; horde.update(dt, { walkers, runners, flow, shut, camera, events: e, time, height: renderer.domElement.height });
}
for (let k = 0, m = +(Q.get('t') ?? 6) * 30; k < m; k++) advance(1 / 30);

let prev = 0, frames = 0; const hud = document.getElementById('hud');
const draw = () => composer.render(), ready = () => ({ tier: TIER, view: VKEY, triPerLod: horde.tris, figures: horde.x, ...horde.stats });
(function loop(t = 0) { requestAnimationFrame(loop); if (window.__hold || (MANUAL && frames > 5)) return; const dt = Math.min(0.05, (t - prev) / 1000 || 0.016); prev = t; if (!MANUAL) advance(dt); draw(); if (++frames === 2) renderer.shadowMap.autoUpdate = false; if (frames === 6) window.__ready = ready(); if (hud && frames % 20 === 0) hud.textContent = `${horde.stats.alive} 只 · ${horde.stats.corpses} 尸体 · ${(horde.stats.tris / 1000).toFixed(0)}k 三角形 · 更新 ${horde.stats.ms.toFixed(2)} ms`; })();
window.__breach = () => { I1 = 96; shut.fill(0); wallGroup.visible = false; };   // the barricade gives way
window.__horde = horde; window.__camera = camera; window.__field = { walkers, runners, flow, walk };
window.__step = (dt, n = 1) => { for (let i = 0; i < n; i++) advance(dt); draw(); return { ...horde.stats }; };
const sync = () => { const g = renderer.getContext(), q = new Uint8Array(4); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, q); return performance.now(); };
// whole frame: field step, horde.update and drawing, with the GPU forced to finish at both ends
window.__bench = n => { window.__hold = true; for (let i = 0; i < 5; i++) { advance(1 / 60); draw(); } const a = sync(); for (let i = 0; i < n; i++) { advance(1 / 60); draw(); } const t = (sync() - a) / n; window.__hold = false; return t; };
window.__benchDetail = n => { window.__hold = true; const u = []; let tris = 0; for (let i = 0; i < n; i++) { advance(1 / 60); u.push(horde.stats.ms); draw(); tris += horde.stats.tris; } horde.group.visible = false; draw(); const a = sync(); for (let i = 0; i < n; i++) draw(); const empty = (sync() - a) / n; horde.group.visible = true; window.__hold = false; u.sort((x, y) => x - y); return { updateAvg: u.reduce((s, v) => s + v, 0) / n, updateP95: u[Math.floor(n * 0.95)], updateMax: u[n - 1], sceneWithoutHorde: empty, tris: tris / n, ...horde.stats }; };
addEventListener('resize', () => location.reload());
const bar = document.getElementById('bar');
if (Q.get('ui') === '0') document.body.classList.add('bare'); else if (bar) { const link = (o, name, on) => { const q = new URLSearchParams(location.search); for (const k in o) q.set(k, o[k]); return `<a class="${on ? 'on' : ''}" href="?${q}">${name}</a>`; }; bar.innerHTML = [['game', '游戏'], ['gate', '关口'], ['near', '近'], ['front', '平视'], ['far', '远'], ['top', '俯视']].map(([k, m]) => link({ view: k }, m, k === VKEY)).join('') + '<i></i>' + [['high', '高'], ['mid', '中'], ['pad', '平板'], ['low', '低']].map(([k, m]) => link({ tier: k }, m, k === TIER)).join(''); }
