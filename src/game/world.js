// The district built from src/shared/layout.js, drawn the way src/district.js draws it. Static geometry only; anything that switches or moves is returned as a handle.
import * as THREE from 'three';
import { Builder, rng } from '../builder.js';
import { STYLES } from '../styles.js';
import { lamp, tree } from '../city.js';
import { layout as L } from '../shared/layout.js';
import { M, VOL, G, GATE0, C_TOWER, C_ON, C_OFF, CIRCUITS, bakeLights, lampCones, streaks, surface } from './look.js';
import * as X from './models.js';
import { carShade, containers, fence, house as makeHouse, lighthouse, parkedCar } from '../art/make/town.js';
import { DAY, DAYPAL, SUN } from './day.js';
import { strips, herd, slim } from './strips.js';
import { bake } from './bank.js';
import { palm, shrub, dressStreets, pyres, createMarket, bakeGround } from './day-town.js';
import { citySteps, cityY, within } from './city-world.js';

const P = DAY ? DAYPAL : STYLES.A.pal, up3 = v => Math.ceil(v / 3) * 3, dn3 = v => Math.floor(v / 3) * 3;
if (!L.free) Object.assign(VOL, { min: [-264, 0, -264], size: [528, 20, 528], cell: 2 });        // a city: city-world.js
export const zoneCirc = (x, z) => { const q = L.zoneAt(x, z); return q === 255 ? C_ON : q; };
const nearRoad = (v, roads, pad) => roads.some(([c, w]) => Math.abs(v - c) < w + pad);
/** Pavements are 19 cm up, everything else is street level. */
const flatY = L.free ? cityY : (x, z) => { let a = false; for (const [x0, x1] of L.BX) if (x > x0 && x < x1) { a = true; break; } if (!a) return 0; for (const [z0, z1] of L.BZ) if (z > z0 && z < z1) return 0.19; return 0; };
let lift = null; /** Rubble raises the ground (ruin.js). */ export const setLift = f => { lift = f; };
export const groundY = (x, z) => (lift ? Math.max(flatY(x, z), lift(x, z)) : flatY(x, z));
export function roofAt(x, z, r = 0) { let h = 0; for (const b of L.stand ?? L.buildings) if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r && (!b.f || within(b, x, z, r))) h = Math.max(h, b.h + (b.floors > 7 ? 7 : 1)); return h; }

/* Builder output cut into columns of 134 m (strips.js), so that a frame only draws the rows it shows. Kinds that hardly weigh anything are one strip across the whole map: a draw saved is worth more than their triangles. */
const THIN = new Set(['facade', 'tower', 'water', 'glow', 'glass', 'ground']), SUNS = (DAY ? [SUN] : [new THREE.Vector3(170, 230, -120), new THREE.Vector3(250, 120, -90)]).map(v => v.clone().normalize());      // by night the moon and the sun of the last morning (main.js)
/** What props.js knows a tree by. */
export const TRUNKS = [STYLES.A.pal.trunk, '#7d6244', '#8a6f50', '#735a3f'];
/** Lamps and trunks: what a vehicle can knock over (props.js). */
const falling = () => { const wood = TRUNKS.map(c => new THREE.Color(c)), at = new Set(), key = (x, z) => Math.floor(x / 4) * 4096 + Math.floor(z / 4); for (const p of L.props) if (p.type === 'lamp') for (const i of [-3, 0, 3]) for (const j of [-3, 0, 3]) at.add(key(p.x + i, p.z + j));
  return (cls, x, y, z, r, g, b) => cls === 'soft' ? y < 11 && wood.some(w => Math.abs(r - w.r) + Math.abs(g - w.g) + Math.abs(b - w.b) < 0.002) : (cls === 'metal' || cls === 'glow' || cls === 'glass') && y < 7.9 && at.has(key(x, z)); };
const addTiles = (scene, b, power) => strips(scene, b, { mats: cls => M[cls] ?? M.soft, wide: cls => THIN.has(cls) ? Infinity : 134, shade: cls => cls !== 'glow' && cls !== 'ground' && cls !== 'water', suns: SUNS, thin: DAY ? 0.16 : 0, falls: falling(), extra: (cls, x, y, z) => cls === 'glow' || cls === 'facade' || cls === 'tower' ? power(cls, x, y, z) : null });

/** 一口气建完。 */
export function buildWorld(scene, renderer) { const s = worldSteps(scene, renderer); for (;;) { const r = s.next(); if (r.done) return r.value; } }
/** 分段建：每个 yield 处可以先去响应界面，见 start.js 的 unroll。 */
export function* worldSteps(scene, renderer) {
  if (L.free) return yield* citySteps(scene, { createCars });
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

  yield;
  /* ---------------- buildings ---------------- */
  function house(x0, x1, z0, z1, floors, o = {}) {
    const h = floors * 3.2, w = x1 - x0, d = z1 - z0; if (w < 6 || d < 6) return; if (DAY) prints.push([x0, x1, z0, z1]);
    b.push((x0 + x1) / 2, 0, (z0 + z1) / 2); makeHouse(b, P, R, w, d, floors, { ...o, day: DAY, R2 }); b.pop();
  }
  for (const q of L.buildings) house(q.x0, q.x1, q.z0, q.z1, q.floors, q.kind === 'hospital' ? { col: DAY ? '#d9d0bc' : '#9a978c' } : {});
  yield;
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

  yield;
  /* ---------------- the lighthouse ---------------- */
  lighthouse(b, P, T);
  const beacon = [T.x, 40.6, T.z];
  for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283; if (Math.abs(Math.cos(a)) > 0.94 || Math.abs(Math.sin(a)) > 0.94) continue; DAY ? palm(b, R, T.x + Math.cos(a) * 27, T.z + Math.sin(a) * 27, 1.1) : tree(b, P, R, T.x + Math.cos(a) * 27, T.z + Math.sin(a) * 27, 1); }

  /* ---------------- street furniture ---------------- */
  const post = (x, z, ry) => { const out = []; lamp(b, P, x, z, ry, true, out); lamps.push({ p: out[0], circ: zoneCirc(x, z), foot: [x, z] }); };
  for (const [c, w] of RV) for (let z = -178, k = 0; z < 112; z += 27, k++) if (!nearRoad(z, RH, 3)) { const s = k % 2 ? 1 : -1; post(c + s * (w + 0.8), z, -s * Math.PI / 2); }
  for (const [c, w] of RH) for (let x = -178, k = 0; x < 182; x += 27, k++) if (!nearRoad(x, RV, 3)) { const s = k % 2 ? 1 : -1; post(x, c + s * (w + 0.8), s > 0 ? Math.PI : 0); }
  for (let x = -178; x < 182; x += 22) if (!nearRoad(x, RV, 2)) post(x, 115, Math.PI);
  for (let i = 0; i < 150 && cars.length < 100; i++) { const v = R() < 0.5, [c, w] = R.pick(v ? RV : RH), t = R.range(-176, v ? 106 : 176), o = R.pick([-1, 1]) * (w - 1.2); if (nearRoad(t, v ? RH : RV, 7) || GATES.some(g => Math.hypot((v ? c : t) - g.x, (v ? t : c) - g.z) < 34)) continue; const x = v ? c + o : t, z = v ? t : c + o; if (Math.hypot(x - T.x, z - T.z) < 30 || cars.some(q => Math.hypot(q.x - x, q.z - z) < 6)) continue; cars.push({ x, z, ry: (v ? 0 : Math.PI / 2) + R.range(-.1, .1) }); }
  for (const [x, z, side] of L.BLOCKED) containers(b, R, x, z, side);
  // sheet-metal fence wherever open ground meets the line, or players would run into thin air
  for (const [x0, z0, x1, z1] of L.fences) fence(b, P, R, x0, z0, x1, z1);

  const inside = (x, z) => Math.abs(x) < EDGE + 1 && z > -EDGE - 1 && z < 146;
  yield; const stalls = DAY ? dressStreets(b, lamps) : null; if (DAY) { pyres(b); bakeGround(prints); } yield;
  const tris = addTiles(scene, b, (cls, x, y, z) => cls === 'tower' ? C_TOWER : Math.hypot(x - T.x, z - T.z) < 8 && y > 30 ? C_TOWER : inside(x, z) ? zoneCirc(x, z) : C_OFF); b.parts = {};      // it is on the graphics card by now; the closures below would keep 130 MB of numbers alive

  /* ---------------- light ---------------- */
  const baked = lamps.map(({ p, circ }) => ({ p, circ, c: '#ff9d45', k: p[1] > 5 ? 275 : 90, r: 34, ...(p[1] > 5 ? { to: [p[0], 0, p[2]], ang: 1.35, pen: 0.733 } : {}) }));
  GATES.forEach((g, i) => { const [dx, dz] = g.d; for (const s of [-1, 1]) { const w = g.half + 3.5, x = g.x - dz * s * w + dx * 1.5, z = g.z + dx * s * w + dz * 1.5; baked.push({ p: [x, 6, z], circ: GATE0 + i, c: '#dfeaff', k: 900, r: 62, to: [x + dx * 20 + dz * s * 6, 0, z + dz * 20 - dx * s * 6], ang: 0.8, pen: 0.65 });
    // the long beams: they lie on the street outside, so that a crowd is seen coming while the gate still stands. Bodies stay dark by themselves; a fallen gate is black
    baked.push({ p: [x, 9, z], circ: GATE0 + i, c: '#dfeaff', k: 2400, r: 95, to: [g.x + dx * 46, 0, g.z + dz * 46], ang: 0.42, pen: 0.8 }); } });
  // the rules see 20 m on the inner side of a standing gate too (GDD C.28), and the crates of every supply point
  // and as wide a strip outside as the road opens to: one lamp high over the middle, so that no wall beside the gate burns out
  GATES.forEach((g, i) => { const [dx, dz] = g.d; baked.push({ p: [g.x + dx * 2, 14, g.z + dz * 2], circ: GATE0 + i, c: '#dfeaff', k: 2000, r: 98, to: [g.x + dx * 66, 0, g.z + dz * 66], ang: 0.62, pen: 0.75 }, { p: [g.x - dx * 5, 10, g.z - dz * 5], circ: GATE0 + i, c: '#dfeaff', k: 130, r: 28, to: [g.x - dx * 7, 0, g.z - dz * 7], ang: 1.25, pen: 0.75 }); });
  for (const d of L.depots) if (!d.always) baked.push({ p: [d.x, 7, d.z], circ: zoneCirc(d.x, d.z), c: '#ffd9a0', k: 130, r: 17 });
  for (const [x, z] of [[0, 13], [0, -13], [14, 0], [-14, 0]]) baked.push({ p: [T.x + x, 14, T.z + z], circ: C_TOWER, c: '#ffd9a0', k: 420, r: 45 });
  yield; const power = DAY ? { power: new Float32Array(CIRCUITS).fill(1), set(i, v) { this.power[i] = v; }, flush() {} } : bakeLights(baked, L.zoneAt);
  const cones = lampCones(lamps.filter(l => l.p[1] > 5)); if (!DAY) scene.add(cones);
  const wetLights = streaks([...lamps.map(({ p, circ }) => ({ p, circ, c: '#ff9d45', k: 0.55, w: 0.9, l: 3.6 })), ...lamps.filter(l => l.p[2] > 112).map(({ p, circ }) => ({ p: [p[0], p[1] + 3, p[2]], circ, c: '#ff9d45', k: 0.9, w: 1.2, l: 7 })), { p: beacon, circ: C_TOWER, c: '#fff0c8', k: 1.1, w: 3, l: 12 }]); if (!DAY) scene.add(wetLights);
  yield;
  { // where streets are, 1 m a pixel, for the see-through cut
    const n = 640, a = new Uint8Array(n * n).fill(0); for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) { const c = L.cellOf(x - 320, z - 320); a[z * n + x] = L.grid.walk[c] || Math.hypot(x - 320 - T.x, z - 320 - T.z) < T.r + 2 ? 255 : 0; }
    for (const q of L.buildings) for (let z = Math.max(0, Math.floor(q.z0 + 320)); z < q.z1 + 320; z++) a.fill(0, z * n + Math.floor(q.x0 + 320), z * n + Math.floor(q.x1 + 320));
    const t = new THREE.DataTexture(a, n, n, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; G.tWalk.value = t;
  }

  /* ---------------- things that change ---------------- */
  const gates = GATES.map(g => { const o = X.barricade(g.half * 2 + 8), u = o.userData; for (const s of ['broken', 'hurt', 'ok']) u.setState(s); o.position.set(g.x + g.d[0] * 0.7, 0, g.z + g.d[1] * 0.7); o.rotation.y = Math.atan2(g.d[0], g.d[1]); scene.add(o); o.traverse(q => { if (q.castShadow = DAY && !!q.isMesh && !q.material.transparent) slim(q, 0.16); }); return o; });
  const relays = L.zones.map(q => { const o = X.relay(); o.position.set(q.relay[0], groundY(...q.relay), q.relay[1]); scene.add(o); o.traverse(m => { m.castShadow = DAY && !!m.isMesh && !m.material.transparent; }); return o; });
  if (DAY) { // the shadows of all relay boxes in one draw, for the small map of the sun (day-scene.js then switches off their own)
    const o = X.relay(); o.userData.setLit(true); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(bake(o)[0].position, 3)); const h = herd(scene, [], relays.length, 6, [], [[g, M.soft]]); relays.forEach((q, i) => { q.updateMatrix(); h.set(i, q.matrix); });
  }
  const mark = X.respawnMark(15.5, 0.2); mark.position.set(T.x, 0, T.z); mark.traverse(q => { q.castShadow = false; }); scene.add(mark);
  const fleet = createCars(scene, cars, R), market = DAY ? createMarket(scene, stalls) : null;
  return { market, power, gates, relays, mark, beacon, cones, wetLights, fleet, tris, lamps };
}

/* ---------------- parked cars: solid enough to look right, light enough that a vehicle can shove them aside ---------------- */
function createCars(scene, list, R) {
  const b = new Builder({ cyl: 'cyl6' }); parkedCar(b);
  const n = list.length, all = new Builder(); all.parts.all = { p: Object.values(b.parts).flatMap(q => q.p), n: Object.values(b.parts).flatMap(q => q.n), c: Object.values(b.parts).flatMap(q => q.c) }; const cars = herd(scene, Object.keys(b.parts).map(cls => [b.geometry(cls), M[cls], cls === 'metal']), n, 4, DAY ? [[all.geometry('all'), M.soft]] : null, DAY ? [[carShade().geometry('soft'), M.soft]] : null);
  const col = new THREE.Color(), o = new THREE.Object3D(), put = i => { const c = list[i]; o.position.set(c.x, c.y, c.z); o.rotation.set(0, c.ry, c.tilt); o.scale.set(1, c.flat, 1); o.updateMatrix(); cars.set(i, o.matrix); };
  list.forEach((c, i) => { c.y = groundY(c.x, c.z); c.tilt = 0; c.flat = 1; cars.tint(i, col.set(R.pick(P.cars))); put(i); });
  let files = null; const near = () => { if (files) return files; files = new Map(); for (const c of list) for (let i = Math.floor((c.x - 3) / 8); i <= Math.floor((c.x + 3) / 8); i++) for (let k = Math.floor((c.z - 3) / 8); k <= Math.floor((c.z + 3) / 8); k++) { const q = i * 1000 + k; files.has(q) ? files.get(q).push(c) : files.set(q, [c]); } return files; };
  return {
    list,
    /** A vehicle of radius r stands at x, z: whatever it touches slides away, or is flattened when it has nowhere to go. Returns true on a fresh crunch. */
    shove(x, z, r) {
      let hit = false;
      for (let i = 0; i < n; i++) { const c = list[i], dx = c.x - x, dz = c.z - z, reach = r + 1.5, d2 = dx * dx + dz * dz; if (d2 > reach * reach || c.flat < 1) continue; const d = Math.sqrt(d2) || 0.01, push = reach - d, X = c.x + dx / d * push, Z = c.z + dz / d * push;
        if (L.unitFree(X, Z, 1.2) && !c.stuck) { c.x = X; c.z = Z; c.ry += (dx * Math.cos(c.ry) - dz * Math.sin(c.ry) > 0 ? 1 : -1) * push * 0.18; c.y = groundY(X, Z); } else { c.stuck = true; c.flat = 0.42; c.tilt = 0.07; hit = true; } files = null; put(i); }
      return hit;
    },
    /** Asked for every square metre of the district when the crowd is set up, so cars are filed by 8 m squares first. */
    solid(x, z) { const l = near().get(Math.floor(x / 8) * 1000 + Math.floor(z / 8)); if (l) for (const c of l) { const dx = x - c.x, dz = z - c.z, s = Math.sin(c.ry), k = Math.cos(c.ry); if (Math.abs(dx * k - dz * s) < 1.1 && Math.abs(dx * s + dz * k) < 2.4) return true; } return false; },
  };
}
