// Review page for models.js: docs/play/models.html
// ?m=<name|squad4>  ?view=game|close|top  ?sil=1  ?t=<pose seconds>  ?s=<pose state>  ?ry=<degrees, 0 = facing up the screen>  ?team=me|mate|other  ?w=<road width>
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Builder, rng } from '../builder.js';
import { STYLES } from '../styles.js';
import { lamp } from '../city.js';
import { VOL, lightVolume, streaks } from '../lite.js';
import { N3, vol, addParts, cone, rain, stage } from '../night.js';
import * as X from './models.js';

const Q = new URLSearchParams(location.search), P = STYLES.A.pal, num = (k, d) => Q.has(k) ? +Q.get(k) : d;
const m = Q.get('m') ?? 'anvil', viewName = Q.get('view') ?? 'close', sil = Q.get('sil') === '1', t = num('t', .6), team = X.TEAM[Q.get('team') ?? 'me'], ry = num('ry', viewName === 'close' ? 145 : 30) * Math.PI / 180, w = num('w', 18), state = Q.get('s');
const PLAYER = { anvil: X.anvil, rain: X.rain, wick: X.wick, owl: X.owl }, ALT = m === 'owl' || m === 'units' ? 12 : 0;
const SIZE = { anvil: 8, rain: 9, wick: 6.5, owl: 10, units: 40, brute: 4, spitter: 4, boss: 34, barricade: 21, relay: 6.5, respawn: 34 }[m] ?? 9, MID = { boss: 9, relay: 2.6, wick: .9, brute: 1.4, spitter: 1.3, respawn: 0 }[m] ?? 1.2;
const BY = viewName === 'close' ? num('ry', 25) * Math.PI / 180 : Math.PI + ry;                 // barricade: 0 = outside faces the camera
Object.assign(VOL, { min: [-48, 0, -48], size: [96, 16, 96], cell: 1 });

const el = viewName === 'top' ? 89.9 : viewName === 'game' ? 55 : num('el', 27), e = el * Math.PI / 180, fov = viewName === 'close' ? 30 : 38, D = viewName === 'game' ? num('d', 150) : SIZE / (2 * Math.tan(fov * Math.PI / 360)) * num('zoom', 1.12), cy = viewName === 'game' && m !== 'owl' ? 0 : ALT + MID;
const view = { pos: [0, cy + Math.sin(e) * D, Math.cos(e) * D], look: [0, cy, 0], up: viewName === 'top' ? [0, 0, -1] : null, fov, exposure: 1.4, vignette: viewName === 'game' ? .85 : .5 };
const { renderer, scene, camera, composer } = stage(view);
const controls = new OrbitControls(camera, renderer.domElement); controls.target.set(...view.look); if (viewName === 'top') controls.enabled = false; else controls.update();

if (sil) scene.background = new THREE.Color('#8a8f94');
else {
  const b = new Builder(), R = rng(8), lamps = [];
  b.box('ground', P.asphalt, 0, -.5, 0, 240, .5, 300); for (const s of [-1, 1]) { b.box('ground', P.curb, s * (m === 'units' || m === 'crowd' ? 70 : 21), 0, 0, 24, .17, 300); b.box('ground', P.side, s * (m === 'units' || m === 'crowd' ? 70 : 21.2), .02, 0, 23.9, .17, 300); }
  for (let z = -120; z < 120; z += 6) { b.box('ground', P.lane, 0, 0, z, .18, .02, 2.6); for (const s of [-1, 1]) b.box('ground', P.lane, s * 4.5, 0, z + 3, .14, .02, 2.6); }
  if (m !== 'units' && m !== 'respawn' && m !== 'crowd') for (const s of [-1, 1]) for (let i = -3; i < 4; i++) { const h = (4 + Math.floor(R() * 3)) * 3.2; b.box(R() < .7 ? 'facade' : 'facadeDark', R.pick(P.walls), s * 24, 0, i * 30, 18, h, 27); b.box('wall', P.roof, s * 24, h, i * 30, 18.4, .5, 27.4); }
  if (m === 'units') { lamp(b, P, -11, -8, 0, true, lamps); lamp(b, P, 11, -8, 0, true, lamps); } else { lamp(b, P, -9.8, -5, Math.PI / 2, true, lamps); lamp(b, P, 9.8, 7, -Math.PI / 2, true, lamps); } addParts(scene, b, false);
  const big = Math.max(1, SIZE / 12), baked = lamps.map(p => ({ p, c: '#ff9d45', k: 290, r: 34, to: [p[0], 0, p[2]], ang: 1.2, pen: .7 }));
  if (m === 'barricade') for (const s of state === 'broken' ? [] : state === 'hurt' ? [1] : [-1, 1]) { const at = (x, z) => [x * Math.cos(BY) + z * Math.sin(BY), z * Math.cos(BY) - x * Math.sin(BY)], [a, c] = at(s * w / 2, .5), [d, f] = at(s * w * .3, 22); baked.push({ p: [a, 5.5, c], c: '#dfeaff', k: 520, r: 50, to: [d, 0, f], ang: .75, pen: .6 }); }
  if (m === 'boss') baked.push({ p: [Math.sin(Math.PI + ry) * 6, 3, Math.cos(Math.PI + ry) * 6], c: '#ff6a1e', k: 90, r: 20 });
  if (m === 'relay' && state !== 'dark') baked.push({ p: [0, 4.6, .5], c: '#ffa63a', k: 90, r: 20 });
  if (m === 'respawn') for (const [x, z] of [[0, 14], [0, -14], [14, 0], [-14, 0]]) baked.push({ p: [x, 12, z], c: '#ffd9a0', k: 420, r: 45 });
  Object.assign(vol, lightVolume(baked)); scene.background = new THREE.Color('#0a1018'); scene.fog = new THREE.FogExp2('#101a26', viewName === 'game' ? .0028 : .006);
  scene.add(new THREE.HemisphereLight('#6f8fb5', '#1b1a1c', .95)); const moon = new THREE.DirectionalLight('#8fb2e0', .95); moon.position.set(60, 90, -45); moon.castShadow = true; Object.assign(moon.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 10, far: 220 }); moon.shadow.mapSize.set(2048, 2048); moon.shadow.bias = -.0004; moon.shadow.normalBias = .05; scene.add(moon);
  const fx = new THREE.Group(); scene.add(fx); for (const p of lamps) cone(fx, p, [p[0], 0, p[2]], '#ff9d45', 5, .12);
  if (viewName === 'game') rain(fx, [-60, 60, 40, -60, 60], 5000, 1, .1); else rain(fx, [-14, 14, 14, -14, 14], Math.round(700 * big), .5, .22);
  scene.add(streaks(lamps.map(p => ({ p, c: '#ff9d45', k: .55, w: .9, l: 3.6 })), N3, 'if(abs(w.x)>9.)discard;'));
}

/* ---------- the subject ---------- */
const all = [];
function put(name, x = 0, z = 0, tm = team) {
  const G = name === 'barricade' ? X.barricade(w) : name === 'relay' ? X.relay() : name === 'respawn' ? X.respawnMark() : (PLAYER[name] ?? X[name])(tm), u = G.userData; G.position.set(x, name === 'owl' ? 12 : 0, z); G.rotation.y = name === 'barricade' ? BY : Math.PI + ry;
  if (name === 'relay') { G.rotation.y = ry; u.setLit(state !== 'dark'); }
  if (name === 'barricade') u.setState(state ?? 'ok');
  if (name === 'anvil') { u.parts.turret.rotation.y = num('aim', 0) * Math.PI / 180; if (Q.has('fire')) u.fire(0, num('fire', .05)); }
  if (name === 'rain') u.parts.launcher.rotation.y = num('aim', 0) * Math.PI / 180;
  if (name === 'owl') u.setAltitude(12);
  G.traverse(o => { if (sil && o.isMesh) { if (o === u.body || o.userData.solid) o.material = new THREE.MeshBasicMaterial({ color: '#000' }); else o.visible = false; } if (sil && (o.isPoints || o.isSprite)) o.visible = false; });
  scene.add(G); all.push([name, G]); return G;
}
const T0 = performance.now(); if (m === 'units') ['anvil', 'rain', 'wick', 'owl'].forEach((n, i) => put(n, (i - 1.5) * 11, n === 'owl' ? 12 * Math.cos(e) / Math.sin(e) : 0)); else if (m === 'crowd') for (let i = 0; i < 81; i++) put(i < 30 ? ['anvil', 'rain', 'wick', 'owl'][i % 4] : i < 60 ? 'brute' : i < 80 ? 'spitter' : 'boss', (i % 9 - 4) * 10, (Math.floor(i / 9) - 4) * 10, Object.values(X.TEAM)[i % 3]); else put(m);
const buildMs = Math.round(performance.now() - T0);
function pose(T) {
  X.tickModels(T);
  for (const [n, G] of all) { const u = G.userData; if (n === 'owl') u.spin(T); else if (n === 'wick') u.pose(T, state ?? 'aim'); else if (n === 'relay') u.tick(T); else u.pose?.(T, state ?? 'walk'); }
}
pose(t);

let frames = 0; const live = Q.get('live') === '1', t0 = performance.now();
(function loop() { requestAnimationFrame(loop); if (live) pose((performance.now() - t0) / 1000); if (live || frames < 8) composer.render(); if (++frames === 6) { renderer.info.reset(); window.__ready = { m, buildMs, tris: Object.fromEntries(all.map(([n, G]) => [n, { tris: G.userData.tris, fx: G.userData.fxTris }])) }; } })();
controls.addEventListener('change', () => { frames = Math.min(frames, 7); });
window.__bench = n => { const g = renderer.getContext(), q = new Uint8Array(4), sync = () => { g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, q); return performance.now(); }, run = k => { for (let i = 0; i < k; i++) { pose(i / 60); composer.render(); } }; run(10); renderer.info.autoReset = false; renderer.info.reset(); composer.render(); const calls = renderer.info.render.calls; renderer.info.autoReset = true; const a = sync(); run(n); const on = (sync() - a) / n; for (const [, G] of all) G.visible = false; run(5); const b = sync(); run(n); return { calls, withModels: on, empty: (sync() - b) / n }; };
addEventListener('resize', () => location.reload());
const bar = document.getElementById('bar');
if (bar && Q.get('ui') !== '0') bar.innerHTML = [['anvil', '铁砧'], ['rain', '连枷'], ['wick', '灯芯'], ['owl', '游隼'], ['units', '四种并排'], ['brute', '巨汉'], ['spitter', '喷吐者'], ['boss', '噬灯者'], ['barricade', '路障'], ['relay', '配电箱'], ['respawn', '重生点']].map(([k, n]) => `<a class="${k === m ? 'on' : ''}" href="?m=${k}&live=1&view=${k === 'units' ? 'game' : 'close'}">${n}</a>`).join('');
