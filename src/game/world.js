// What every map shares: the height of the ground and of the roofs, Builder output cut into strips, parked cars. Block 8 itself is built in block-world.js, the cities in city-world.js.
import * as THREE from 'three';
import { Builder } from '../builder.js';
import { STYLES } from '../styles.js';
import { layout as L } from '../shared/layout.js';
import { M, VOL, C_ON } from './look.js';
import { carShade, parkedCar } from '../art/make/town.js';
import { DAY, DAYPAL, SUN } from './day.js';
import { strips, herd } from './strips.js';
import { blockSteps, WOOD } from './block-world.js';
import { citySteps, cityY, within } from './city-world.js';

const P = DAY ? DAYPAL : STYLES.A.pal;
if (!L.free) Object.assign(VOL, { min: [-264, 0, -264], size: [528, 20, 528], cell: 2 });        // a city: city-world.js
export const zoneCirc = (x, z) => { const q = L.zoneAt(x, z); return q === 255 ? C_ON : q; };
/** Pavements are 19 cm up, everything else is street level. */
const flatY = L.free ? cityY : (x, z) => { let a = false; for (const [x0, x1] of L.BX) if (x > x0 && x < x1) { a = true; break; } if (!a) return 0; for (const [z0, z1] of L.BZ) if (z > z0 && z < z1) return 0.19; return 0; };
let lift = null; /** Rubble raises the ground (ruin.js). */ export const setLift = f => { lift = f; };
export const groundY = (x, z) => (lift ? Math.max(flatY(x, z), lift(x, z)) : flatY(x, z));
export function roofAt(x, z, r = 0) { let h = 0; for (const b of L.stand ?? L.buildings) if (x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r && (!b.f || within(b, x, z, r))) h = Math.max(h, b.h + (b.floors > 7 ? 7 : 1)); return h; }

/* Builder output cut into columns of 134 m (strips.js), so that a frame only draws the rows it shows. Kinds that hardly weigh anything are one strip across the whole map: a draw saved is worth more than their triangles. */
const THIN = new Set(['facade', 'tower', 'water', 'glow', 'glass', 'ground']), SUNS = (DAY ? [SUN] : [new THREE.Vector3(170, 230, -120), new THREE.Vector3(250, 120, -90)]).map(v => v.clone().normalize());      // by night the moon and the sun of the last morning (main.js)
/** What props.js knows a tree by. */
export const TRUNKS = [STYLES.A.pal.trunk, '#7d6244', '#8a6f50', '#735a3f', ...WOOD];
/** Lamps and trunks: what a vehicle can knock over (props.js). */
const falling = () => { const wood = TRUNKS.map(c => new THREE.Color(c)), at = new Set(), key = (x, z) => Math.floor(x / 4) * 4096 + Math.floor(z / 4); for (const p of L.props) if (p.type === 'lamp') for (const i of [-3, 0, 3]) for (const j of [-3, 0, 3]) at.add(key(p.x + i, p.z + j));
  return (cls, x, y, z, r, g, b) => cls === 'soft' ? y < 11 && wood.some(w => Math.abs(r - w.r) + Math.abs(g - w.g) + Math.abs(b - w.b) < 0.002) : (cls === 'metal' || cls === 'glow' || cls === 'glass') && y < 7.9 && at.has(key(x, z)); };
const addTiles = (scene, b, power) => strips(scene, b, { mats: cls => M[cls] ?? M.soft, wide: cls => THIN.has(cls) ? Infinity : 134, shade: cls => cls !== 'glow' && cls !== 'ground' && cls !== 'water', suns: SUNS, thin: DAY ? 0.16 : 0, falls: falling(), extra: (cls, x, y, z) => cls === 'glow' || cls === 'facade' || cls === 'tower' ? power(cls, x, y, z) : null });

/** 一口气建完。 */
export function buildWorld(scene, renderer) { const s = worldSteps(scene, renderer); for (;;) { const r = s.next(); if (r.done) return r.value; } }
/** 分段建：每个 yield 处可以先去响应界面，见 start.js 的 unroll。 */
export function* worldSteps(scene, renderer) {
  if (L.free) return yield* citySteps(scene, { createCars });
  return yield* blockSteps(scene, { createCars, addTiles, zoneCirc, groundY });
}

/* ---------------- parked cars: solid enough to look right, light enough that a vehicle can shove them aside ---------------- */
function createCars(scene, list, R, colours = P.cars) {
  const b = new Builder({ cyl: 'cyl6' }); parkedCar(b);
  const n = list.length, all = new Builder(); all.parts.all = { p: Object.values(b.parts).flatMap(q => q.p), n: Object.values(b.parts).flatMap(q => q.n), c: Object.values(b.parts).flatMap(q => q.c) }; const cars = herd(scene, Object.keys(b.parts).map(cls => [b.geometry(cls), M[cls], cls === 'metal']), n, 4, DAY ? [[all.geometry('all'), M.soft]] : null, DAY ? [[carShade().geometry('soft'), M.soft]] : null);
  const col = new THREE.Color(), o = new THREE.Object3D(), put = i => { const c = list[i]; o.position.set(c.x, c.y, c.z); o.rotation.set(0, c.ry, c.tilt); o.scale.set(1, c.flat, 1); o.updateMatrix(); cars.set(i, o.matrix); };
  list.forEach((c, i) => { c.y = groundY(c.x, c.z); c.tilt = 0; c.flat = 1; cars.tint(i, col.set(R.pick(colours))); put(i); });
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
