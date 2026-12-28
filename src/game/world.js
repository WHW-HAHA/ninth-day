// The district built from src/shared/layout.js, drawn the way src/district.js draws it. Static geometry only; anything that switches or moves is returned as a handle.
import * as THREE from 'three';
import { Builder, rng } from '../builder.js';
import { STYLES } from '../styles.js';
import { roof, lamp, tree } from '../city.js';
import { layout as L } from '../shared/layout.js';
import { M, VOL, G, GATE0, C_TOWER, C_ON, C_OFF, CIRCUITS, bakeLights, lampCones, streaks, surface } from './look.js';
import * as X from './models.js';
import { DAY, DAYPAL } from './day.js';
import { dayRoof, dayFront, palm, shrub, dressStreets, pyres, createMarket, bakeGround } from './day-town.js';

const P = DAY ? DAYPAL : STYLES.A.pal, up3 = v => Math.ceil(v / 3) * 3, dn3 = v => Math.floor(v / 3) * 3;
Object.assign(VOL, { min: [-264, 0, -264], size: [528, 20, 528], cell: 2 });
export const zoneCirc = (x, z) => { const q = L.zoneAt(x, z); return q === 255 ? C_ON : q; };
const nearRoad = (v, roads, pad) => roads.some(([c, w]) => Math.abs(v - c) < w + pad);
/** Pavements are 19 cm up, everything else is street level. */
export const groundY = (x, z) => { let a = false; for (const [x0, x1] of L.BX) if (x > x0 && x < x1) { a = true; break; } if (!a) return 0; for (const [z0, z1] of L.BZ) if (z > z0 && z < z1) return 0.19; return 0; };
export function roofAt(x, z, r = 0) { let h = 0; for (const b of L.buildings) if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r) h = Math.max(h, b.h + (b.floors > 7 ? 7 : 1)); return h; }

/* Builder output cut into 134 m tiles so that the frustum can skip most of the city; packed small because phones have to hold it. */
const TILE = 134;
function addTiles(scene, b, power) {
  let tris = 0;
  for (const cls of Object.keys(b.parts)) {
    const { p, n, c } = b.parts[cls], bins = new Map(), mat = M[cls] ?? M.soft, needZ = cls === 'glow' || cls === 'facade' || cls === 'tower';
    for (let t = 0; t < p.length; t += 9) { const x = (p[t] + p[t + 3] + p[t + 6]) / 3, z = (p[t + 2] + p[t + 5] + p[t + 8]) / 3, k = Math.floor((x + 402) / TILE) * 100 + Math.floor((z + 402) / TILE); let a = bins.get(k); if (!a) bins.set(k, a = []); a.push(t); }
    for (const list of bins.values()) {
      const V = list.length * 3, gp = new Float32Array(V * 3), gn = new Int8Array(V * 4), gc = new Uint16Array(V * 4), gz = needZ ? new Uint8Array(V) : null; let v = 0;
      for (const t of list) {
        const zc = needZ ? power(cls, (p[t] + p[t + 3] + p[t + 6]) / 3, (p[t + 1] + p[t + 4] + p[t + 7]) / 3, (p[t + 2] + p[t + 5] + p[t + 8]) / 3) : 0;
        for (let k = 0; k < 3; k++, v++) { const s = t + k * 3; for (let q = 0; q < 3; q++) { gp[v * 3 + q] = p[s + q]; gn[v * 4 + q] = Math.round(n[s + q] * 127); gc[v * 4 + q] = Math.min(1, c[s + q]) * 65535; } gc[v * 4 + 3] = 65535; if (gz) gz[v] = zc; }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(gp, 3)); g.setAttribute('normal', new THREE.BufferAttribute(gn, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(gc, 4, true)); if (gz) g.setAttribute('aZ', new THREE.BufferAttribute(gz, 1));
      const m = new THREE.Mesh(g, mat); m.castShadow = cls !== 'glow' && cls !== 'ground' && cls !== 'water'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); scene.add(m); tris += list.length; for (const a of Object.values(g.attributes)) a.onUpload(function () { this.array = null; });
      g.computeBoundingSphere();
    }
  }
  return tris;
}

export function buildWorld(scene, renderer) {
  const b = new Builder(), R = rng(30303), lamps = [], cars = [], { RV, RH, BX, BZ, CANAL, EDGE, GATES, TOWER: T } = L, plan = { sky: [] }, R2 = rng(4242), prints = [];   // R2, prints: daylight only

  /* ---------------- ground ---------------- */
  b.box('ground', P.asphalt, 0, -0.5, (CANAL[0] - 400) / 2, 800, 0.5, CANAL[0] + 400); b.box('ground', P.asphalt, 0, -0.5, (CANAL[1] + 400) / 2, 800, 0.5, 400 - CANAL[1]);
  b.box('water', DAY ? P.water : '#1c2c34', 0, -3.2, (CANAL[0] + CANAL[1]) / 2, 800, 0.4, CANAL[1] - CANAL[0]);
  const quay = []; { let a = -400; for (const q of L.BRIDGES) { quay.push([a, q.x - q.half]); a = q.x + q.half; } quay.push([a, 400]); }
  for (const z of CANAL) { b.box('wall', P.concrete, 0, -3.2, z, 800, 3.4, 0.8); for (const [x0, x1] of quay) b.box('wall', P.trim, (x0 + x1) / 2, 0.2, z, x1 - x0, 0.75, 0.5); }
  for (const [x0, x1] of BX) for (const [z0, z1] of BZ) { const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, plaza = L.zoneAt(cx, cz) === L.CORE_ZONE; b.box('ground', P.curb, cx, 0, cz, w, 0.17, d); b.box('ground', plaza ? P.paving : P.side, cx, 0.02, cz, w - 0.5, 0.17, d - 0.5); }
  for (const [c, w] of RV) for (let z = -EDGE - 96; z < 112; z += 6) if (!nearRoad(z, RH, 5)) { b.box('ground', P.lane, c, 0, z, 0.18, 0.02, 2.6); if (w > 8) for (const s of [-1, 1]) b.box('ground', P.lane, c + s * 4.5, 0, z, 0.14, 0.02, 2.6); }
  for (const [c, w] of RH) for (let x = -EDGE - 96; x < EDGE + 96; x += 6) if (!nearRoad(x, RV, 5)) { b.box('ground', P.lane, x, 0, c, 2.6, 0.02, 0.18); if (w > 8) for (const s of [-1, 1]) b.box('ground', P.lane, x, 0, c + s * 4.5, 2.6, 0.02, 0.14); }
  for (const [vx, vw] of RV) for (const [hz, hw] of RH) for (const s of [-1, 1]) { for (let i = -vw + 1; i < vw; i += 1.1) b.box('ground', P.lane, vx + i, 0, hz + s * (hw + 2), 0.5, 0.022, 2.4); for (let i = -hw + 1; i < hw; i += 1.1) b.box('ground', P.lane, vx + s * (vw + 2), 0, hz + i, 2.4, 0.022, 0.5); }
  for (const { x, half } of L.BRIDGES) { const z = (CANAL[0] + CANAL[1]) / 2, w = CANAL[1] - CANAL[0]; b.box('ground', P.asphalt, x, -0.6, z, half * 2 + 1, 0.65, w + 2); for (let k = -9; k <= 9; k += 6) b.box('ground', P.lane, x, 0.05, z + k, 0.18, 0.02, 2.6);
    for (const s of [-1, 1]) { b.box('wall', P.trim, x + s * (half + 0.3), 0, z, 0.6, 1.1, w + 3); b.box('wall', P.concrete, x, -3, z + s * 5, half * 2, 2.5, 1.6); for (const q of CANAL) { b.box('wall', P.trim, x + s * (half + 0.3), 0, q, 1.3, 2.6, 1.3); b.add('glow', 'ball', P.lamp, x + s * (half + 0.3), 3, q, 0.8, 0.8, 0.8); lamps.push({ p: [x + s * (half + 0.3), 3, q], circ: zoneCirc(x + s * 3, q) }); } } }

  /* ---------------- buildings ---------------- */
  function house(x0, x1, z0, z1, floors, o = {}) {
    const h = floors * 3.2, w = x1 - x0, d = z1 - z0; if (w < 6 || d < 6) return;
    if (DAY) { prints.push([x0, x1, z0, z1]); const c = o.col ?? R2.pick(P.plaster); b.push((x0 + x1) / 2, 0, (z0 + z1) / 2); b.box('facade', c, 0, 0, 0, w, h, d); if (R2() < 0.6) b.box('wall', P.trim, 0, 3.12, 0, w + 0.24, 0.16, d + 0.24); dayRoof(b, R2, w, d, h, c, !o.plain); if (!o.plain) dayFront(b, R2, w, d, floors, c); b.pop(); if (o.plain) return; }
    b.push((x0 + x1) / 2, 0, (z0 + z1) / 2); if (!DAY) b.box('facade', o.col ?? R.pick(P.walls), 0, 0, 0, w, h, d); if (!DAY) b.box('wall', P.trim, 0, 3.15, 0, w + 0.5, 0.2, d + 0.5);
    if (o.plain) b.box('wall', o.roof ?? P.roof, 0, h, 0, w, 0.4, d); else {
      if (!DAY) roof(b, P, R, w, d, h);
      if (floors > 7) { b.box('facade', P.walls[4], 0, h, 0, dn3(w * 0.5), 6.4, dn3(d * 0.5)); b.box('metal', P.dark, 0, h + 6.4, 0, 0.2, 9, 0.2); b.add('glow', 'ball', '#ff3020', 0, h + 15.4, 0, 0.7, 0.7, 0.7); }
      for (let i = 0; i < 4; i++) if (R() < 0.6) { const s = i % 2 ? 1 : -1, len = i < 2 ? w : d, u = (Math.floor(R() * (len / 3 - 2)) + 1.5) * 3 - len / 2, col = R.pick(P.awning), n = 8; b.push(i < 2 ? u : s * w / 2, 0, i < 2 ? s * d / 2 : u, i < 2 ? (s > 0 ? 0 : Math.PI) : s * Math.PI / 2); for (let k = 0; k < n; k++) b.box('cloth', k % 2 ? col : P.white, (k - n / 2 + 0.5) * 0.66, 2.7, 0.8, 0.66, 0.09, 1.7, 0, 0.32); b.pop(); }
      if (R() < 0.3) { const s = R() < 0.5 ? -1 : 1; b.box('metal', P.dark, s * w / 2, 4.5, d / 2 + 0.7, 0.4, Math.min(h - 5, 9), 1.4); b.box('glow', R.pick(P.neon), s * w / 2, 4.8, d / 2 + 0.7, 0.52, Math.min(h - 5.6, 8.4), 1.0); }
    }
    b.pop();
  }
  for (const q of L.buildings) house(q.x0, q.x1, q.z0, q.z1, q.floors, q.kind === 'hospital' ? { col: DAY ? '#d9d0bc' : '#9a978c' } : {});
  { const { x, z, r } = L.helipad; b.add('ground', 'cyl', '#55585a', x, 0.2, z, r * 2, 0.06, r * 2); for (const [dx, w, d] of [[-3, 1, 8], [3, 1, 8], [0, 6, 1]]) b.box('ground', P.lane, x + dx, 0.27, z, w, 0.02, d); }
  { const q = L.park; for (let k = 0; k < 30; k++) { const x = R.range(q.x0 + 5, q.x1 - 5), z = R.range(q.z0 + 5, q.z1 - 5); DAY ? (k % 3 ? palm(b, R, x, z, R.range(0.9, 1.2)) : shrub(b, R, x, z, R.range(1, 1.7))) : tree(b, P, R, x, z, R.range(1, 1.6)); } }
  for (const q of L.lots) for (let k = 0; k * 3 + 3 < q.x1 - q.x0; k++) if (R() < 0.8) cars.push({ x: q.x0 + 2 + k * 3, z: (q.z0 + q.z1) / 2 + (k % 2 ? 5 : -5), ry: k % 2 ? 0 : Math.PI });
  // the rest of the world: dark blocks beyond the line, leaving the approach roads open; low ones south of a road so they never cover the fight
  const cols = [[-400, -330], [-320, -270], [-260, -211], ...BX.map(([a, c]) => [a + 5, c - 5]), [211, 260], [270, 320], [330, 400]], rows = [[-400, -340], [-330, -275], [-265, -211], ...BZ.slice(0, 4).map(([a, c]) => [a + 5, c - 5]), [84, 111], [152, 205], [215, 270], [280, 340]];
  for (const [x0, x1] of cols) for (const [z0, z1] of rows) {
    if (x0 > -EDGE - 1 && x1 < EDGE + 1 && z0 > -EDGE - 1 && z1 < 116) continue; const side = Math.abs((x0 + x1) / 2) > EDGE && z0 > -200 && z0 < 116;
    // lots of uneven width and depth, a few left empty, so that no two blocks repeat
    for (let x = up3(x0); x < x1 - 9;) { let w = 12 + Math.floor(R() * 6) * 3; if (x1 - x - w < 12) w = dn3(x1) - x; const cut = z1 - z0 > 42 && R() < 0.7 ? up3(z0 + (z1 - z0) * R.range(0.35, 0.65)) : 0;
      for (const [a, c] of cut ? [[up3(z0), cut - 3], [cut + 3, dn3(z1)]] : [[up3(z0), dn3(z1)]]) if (R() < 0.9) { const back = Math.floor(R() * 3) * 3, floors = DAY ? 1 + (R() < 0.3) : z0 > 140 ? 1 + Math.floor(R() * 2) : side ? 1 + Math.floor(R() * 3) : 2 + Math.floor(R() * R() * 7); house(x, x + w, a + (R() < 0.5 ? back : 0), c, floors, { plain: true, roof: R.pick(['#1c2024', '#23262a', '#171b1f', '#282725']) }); }
      x += w + (R() < 0.35 ? 6 : 3); } }

  /* ---------------- the lighthouse ---------------- */
  b.push(T.x, 0.18, T.z); b.add('wall', 'cyl', P.concrete, 0, 0, 0, T.r * 2, 0.6, T.r * 2); b.add('wall', 'cyl', P.trim, 0, 0.6, 0, 20, 0.6, 20); b.box('facade', '#8a8170', 0, 0, 0, 12, 9.6, 12); b.pop();
  b.push(T.x, 9.8, T.z); b.box('wall', P.trim, 0, 0, 0, 13, 0.6, 13); for (let i = 0; i < 7; i++) { const w = 7.6 - i * 0.55; b.add('tower', 'cyl', i % 2 ? '#a34632' : '#b9b2a2', 0, 0.6 + i * 4, 0, w, 4, w); }
  b.add('metal', 'cyl', P.dark, 0, 28.6, 0, 7, 0.4, 7); b.add('metal', 'ring', P.dark, 0, 29.9, 0, 6.8, 1, 6.8); b.add('glow', 'cyl', '#fff2d0', 0, 29, 0, 3, 3.4, 3); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.box('metal', P.dark, Math.cos(a) * 1.8, 29, Math.sin(a) * 1.8, 0.16, 3.4, 0.16); } b.add('tower', 'cone', '#a34632', 0, 32.4, 0, 5, 2.6, 5); b.pop();
  const beacon = [T.x, 40.6, T.z];
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; if (Math.abs(Math.cos(a)) > 0.94 || Math.abs(Math.sin(a)) > 0.94) continue; DAY ? palm(b, R, T.x + Math.cos(a) * 27, T.z + Math.sin(a) * 27, 1.1) : tree(b, P, R, T.x + Math.cos(a) * 27, T.z + Math.sin(a) * 27, 1); }

  /* ---------------- street furniture ---------------- */
  const post = (x, z, ry) => { const out = []; lamp(b, P, x, z, ry, true, out); lamps.push({ p: out[0], circ: zoneCirc(x, z), foot: [x, z] }); };
  for (const [c, w] of RV) for (let z = -178, k = 0; z < 112; z += 27, k++) if (!nearRoad(z, RH, 3)) { const s = k % 2 ? 1 : -1; post(c + s * (w + 0.8), z, -s * Math.PI / 2); }
  for (const [c, w] of RH) for (let x = -178, k = 0; x < 182; x += 27, k++) if (!nearRoad(x, RV, 3)) { const s = k % 2 ? 1 : -1; post(x, c + s * (w + 0.8), s > 0 ? Math.PI : 0); }
  for (let x = -178; x < 182; x += 22) if (!nearRoad(x, RV, 2)) post(x, 115, Math.PI);
  for (let i = 0; i < 150 && cars.length < 100; i++) { const v = R() < 0.5, [c, w] = R.pick(v ? RV : RH), t = R.range(-176, v ? 106 : 176), o = R.pick([-1, 1]) * (w - 1.2); if (nearRoad(t, v ? RH : RV, 7) || GATES.some(g => Math.hypot((v ? c : t) - g.x, (v ? t : c) - g.z) < 34)) continue; const x = v ? c + o : t, z = v ? t : c + o; if (Math.hypot(x - T.x, z - T.z) < 30 || cars.some(q => Math.hypot(q.x - x, q.z - z) < 6)) continue; cars.push({ x, z, ry: (v ? 0 : Math.PI / 2) + R.range(-.1, .1) }); }
  for (const [x, z, side] of L.BLOCKED) for (let i = -3; i <= 3; i++) for (let k = 0; k < (Math.abs(i) < 2 ? 2 : 1); k++) b.box('metal', R.pick(['#7a3326', '#2f5a66', '#8a6a2c', '#54585a']), x + (side ? 0 : i * 2.7), k * 2.6, z + (side ? i * 2.7 : 0), side ? 6.1 : 2.6, 2.5, side ? 2.6 : 6.1, R.range(-.06, .06));
  // sheet-metal fence wherever open ground meets the line, or players would run into thin air
  for (const [x0, z0, x1, z1] of L.fences) { const ew = z0 === z1, len = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(len / 2.6)); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u, t = R.range(-.04, .04), h = R.range(2.2, 2.6); b.box('metal', R.pick(['#5a6468', '#4b5357', '#6a5a48', '#54606a']), x, 0, z, ew ? len / n - 0.08 : 0.1, h, ew ? 0.1 : len / n - 0.08, t, t); b.box('metal', P.dark, x + (ew ? len / n / 2 : 0), 0, z + (ew ? 0 : len / n / 2), 0.14, 2.9, 0.14); } b.box('metal', P.dark, (x0 + x1) / 2, 2.0, (z0 + z1) / 2, ew ? len : 0.08, 0.08, ew ? 0.08 : len); b.box('wall', P.barrier[0], (x0 + x1) / 2, 0, (z0 + z1) / 2, ew ? len : 0.7, 0.5, ew ? 0.7 : len); }

  const inside = (x, z) => Math.abs(x) < EDGE + 1 && z > -EDGE - 1 && z < 146;
  const stalls = DAY ? dressStreets(b, lamps) : null; if (DAY) { pyres(b); bakeGround(prints); }
  const tris = addTiles(scene, b, (cls, x, y, z) => cls === 'tower' ? C_TOWER : Math.hypot(x - T.x, z - T.z) < 8 && y > 30 ? C_TOWER : inside(x, z) ? zoneCirc(x, z) : C_OFF);

  /* ---------------- light ---------------- */
  const baked = lamps.map(({ p, circ }) => ({ p, circ, c: '#ff9d45', k: p[1] > 5 ? 290 : 90, r: 34, ...(p[1] > 5 ? { to: [p[0], 0, p[2]], ang: 1.2, pen: 0.7 } : {}) }));
  GATES.forEach((g, i) => { const [dx, dz] = g.d; for (const s of [-1, 1]) { const w = g.half + 3.5, x = g.x - dz * s * w + dx * 1.5, z = g.z + dx * s * w + dz * 1.5; baked.push({ p: [x, 6, z], circ: GATE0 + i, c: '#dfeaff', k: 900, r: 62, to: [x + dx * 20 + dz * s * 6, 0, z + dz * 20 - dx * s * 6], ang: 0.8, pen: 0.65 }); } });
  for (const [x, z] of [[0, 13], [0, -13], [14, 0], [-14, 0]]) baked.push({ p: [T.x + x, 14, T.z + z], circ: C_TOWER, c: '#ffd9a0', k: 420, r: 60 });
  const power = DAY ? { power: new Float32Array(CIRCUITS).fill(1), set(i, v) { this.power[i] = v; }, flush() {} } : bakeLights(baked, L.zoneAt);
  const cones = lampCones(lamps.filter(l => l.p[1] > 5)); if (!DAY) scene.add(cones);
  const wetLights = streaks([...lamps.map(({ p, circ }) => ({ p, circ, c: '#ff9d45', k: 0.55, w: 0.9, l: 3.6 })), ...lamps.filter(l => l.p[2] > 112).map(({ p, circ }) => ({ p: [p[0], p[1] + 3, p[2]], circ, c: '#ff9d45', k: 0.9, w: 1.2, l: 7 })), { p: beacon, circ: C_TOWER, c: '#fff0c8', k: 1.1, w: 3, l: 12 }]); if (!DAY) scene.add(wetLights);
  { // where streets are, 1 m a pixel, for the see-through cut
    const n = 640, a = new Uint8Array(n * n).fill(0); for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) { const c = L.cellOf(x - 320, z - 320); a[z * n + x] = L.grid.walk[c] || Math.hypot(x - 320 - T.x, z - 320 - T.z) < T.r + 2 ? 255 : 0; }
    for (const q of L.buildings) for (let z = Math.max(0, Math.floor(q.z0 + 320)); z < q.z1 + 320; z++) a.fill(0, z * n + Math.floor(q.x0 + 320), z * n + Math.floor(q.x1 + 320));
    const t = new THREE.DataTexture(a, n, n, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; G.tWalk.value = t;
  }

  /* ---------------- things that change ---------------- */
  const gates = GATES.map(g => { const o = X.barricade(g.half * 2 + 8), u = o.userData; for (const s of ['broken', 'hurt', 'ok']) u.setState(s); o.position.set(g.x + g.d[0] * 0.7, 0, g.z + g.d[1] * 0.7); o.rotation.y = Math.atan2(g.d[0], g.d[1]); scene.add(o); o.traverse(q => { q.castShadow = DAY && !!q.isMesh && !q.material.transparent; }); return o; });
  const relays = L.zones.map(q => { const o = X.relay(); o.position.set(q.relay[0], groundY(...q.relay), q.relay[1]); scene.add(o); o.traverse(m => { m.castShadow = DAY && !!m.isMesh && !m.material.transparent; }); return o; });
  const mark = X.respawnMark(15.5, 0.2); mark.position.set(T.x, 0, T.z); mark.traverse(q => { q.castShadow = false; }); scene.add(mark);
  const fleet = createCars(scene, cars, R), market = DAY ? createMarket(scene, stalls) : null;
  return { market, power, gates, relays, mark, beacon, cones, wetLights, fleet, tris, lamps };
}

/* ---------------- parked cars: solid enough to look right, light enough that a vehicle can shove them aside ---------------- */
function createCars(scene, list, R) {
  const b = new Builder({ cyl: 'cyl6' }), w = '#ffffff';
  b.box('metal', w, 0, 0.42, 0, 1.85, 0.62, 4.3); b.add('metal', 'hull', w, 0, 1.02, -0.25, 1.72, 0.66, 2.6); b.add('glass', 'hull', '#10161c', 0, 1.08, -0.25, 1.76, 0.5, 2.5); b.box('soft', '#1d1f21', 0, 0.36, 0, 1.9, 0.2, 4.4);
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.add('soft', 'cyl', '#141416', x * 0.72, 0.36, z * 1.35, 0.72, 0.26, 0.72, 0, 0, -x * Math.PI / 2);
  for (const x of [-1, 1]) { b.box('glass', '#b8b2a6', x * 0.65, 0.66, 2.13, 0.36, 0.18, 0.08); b.box('glass', '#7a1510', x * 0.65, 0.68, -2.13, 0.36, 0.16, 0.08); }
  const n = list.length, meshes = Object.keys(b.parts).map(cls => { const m = new THREE.InstancedMesh(b.geometry(cls), M[cls], n); m.receiveShadow = true; m.castShadow = DAY; m.frustumCulled = false; scene.add(m); return [cls, m]; });
  const col = new THREE.Color(), o = new THREE.Object3D(), put = i => { const c = list[i]; o.position.set(c.x, c.y, c.z); o.rotation.set(0, c.ry, c.tilt); o.scale.set(1, c.flat, 1); o.updateMatrix(); for (const [, m] of meshes) { m.setMatrixAt(i, o.matrix); m.instanceMatrix.needsUpdate = true; } };
  list.forEach((c, i) => { c.y = groundY(c.x, c.z); c.tilt = 0; c.flat = 1; meshes.find(q => q[0] === 'metal')[1].setColorAt(i, col.set(R.pick(P.cars))); put(i); });
  return {
    list,
    /** A vehicle of radius r stands at x, z: whatever it touches slides away, or is flattened when it has nowhere to go. Returns true on a fresh crunch. */
    shove(x, z, r) {
      let hit = false;
      for (let i = 0; i < n; i++) { const c = list[i], dx = c.x - x, dz = c.z - z, reach = r + 1.5, d2 = dx * dx + dz * dz; if (d2 > reach * reach || c.flat < 1) continue; const d = Math.sqrt(d2) || 0.01, push = reach - d, X = c.x + dx / d * push, Z = c.z + dz / d * push;
        if (L.unitFree(X, Z, 1.2) && !c.stuck) { c.x = X; c.z = Z; c.ry += (dx * Math.cos(c.ry) - dz * Math.sin(c.ry) > 0 ? 1 : -1) * push * 0.18; c.y = groundY(X, Z); } else { c.stuck = true; c.flat = 0.42; c.tilt = 0.07; hit = true; } put(i); }
      return hit;
    },
    solid(x, z) { for (const c of list) { const dx = x - c.x, dz = z - c.z, s = Math.sin(c.ry), k = Math.cos(c.ry); if (Math.abs(dx * k - dz * s) < 1.1 && Math.abs(dx * s + dz * k) < 2.4) return true; } return false; },
  };
}
