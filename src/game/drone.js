// The drone of every infantry squad (GDD C.26): where it flies, how it leans, and the light it throws. Only a picture; the rules know nothing but "9 metres above the squad".
// Calm on purpose (C.24, tired eyes): it glides after the squad, its light has a slow mind of its own and never follows a quick turn of the gun, and nothing about it blinks.
import { layout as L } from '../shared/layout.js';
import { UNITS } from '../shared/constants.js';
import { DAY } from './day.js';
import { groundY } from './world.js';
import { POOL } from './squad-light.js';

const { sin, cos, abs, min, max, atan2 } = Math, hypot = (a, b) => Math.sqrt(a * a + b * b), TAU = Math.PI * 2, wrap = a => a - TAU * Math.floor(a / TAU + 0.5), clamp = (v, a, b) => (v < a ? a : v > b ? b : v), ease = (dt, k) => 1 - Math.exp(-dt * k);
const HIGH = UNITS.wick.ability.drone.y, LEAD = 1.5, ROUND = 12, SPIN = 0.95, SIDE = 1.7;            // metres above the street; metres towards the aim; radius of the circle; radians a second round it; clear of a wall
/** How the pool is drawn: a lamp y metres above its middle with reach r. Wide: the same while the drone circles. The light has faded at about three quarters of r, which is where the rules end it. Less on a street whose own lamps burn, and never brighter than one of them. */
export const LAMP = { y: 8, r: POOL.r * 1.3, k: DAY ? 900 : 340, lit: 0.55, rgb: [1, 0.8, 0.55], wide: { y: 17, r: POOL.round * 1.18, k: DAY ? 3000 : 1250 } };
const BOX = L.buildings.map(b => ({ x0: b.x0 - SIDE, x1: b.x1 + SIDE, z0: b.z0 - SIDE, z1: b.z1 + SIDE, h: b.h + 2.6 })), T = L.TOWER, KEEP = 9;
export const makeFlight = i => ({ on: false, t: -9, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, a: i * 2.4, k: 0, r: ROUND, yaw: 0, pitch: 0, roll: 0, up: 0, lx: 0, lz: 0, la: 0, lk: 0, lw: 0, tk: 0, ta: 0, tr: 0, tx: 0, tz: 0, seen: -9, nx: 1e9, nz: 1e9, near: [] });
let near = BOX;
/** Of the hundred houses only those round the squad matter; the list is made anew every few metres. */
function nearby(u, f) { if (abs(u.x - f.nx) + abs(u.z - f.nz) > 6) { f.nx = u.x; f.nz = u.z; f.near.length = 0; for (const b of BOX) if (u.x > b.x0 - 48 && u.x < b.x1 + 48 && u.z > b.z0 - 48 && u.z < b.z1 + 48) f.near.push(b); } near = f.near; }

/** How far one can go from x, z on bearing a before a house is nearer than SIDE. Only houses that stand higher than the drone flies count. */
function room(x, z, a, far, y) {
  const dx = sin(a), dz = cos(a); for (const b of near) { if (b.h < y || x + far < b.x0 || x - far > b.x1 || z + far < b.z0 || z - far > b.z1) continue;
    let lo = 0, hi = far; if (abs(dx) < 1e-6) { if (x < b.x0 || x > b.x1) continue; } else { const p = (b.x0 - x) / dx, q = (b.x1 - x) / dx; lo = max(lo, min(p, q)); hi = min(hi, max(p, q)); }
    if (abs(dz) < 1e-6) { if (z < b.z0 || z > b.z1) continue; } else { const p = (b.z0 - z) / dz, q = (b.z1 - z) / dz; lo = max(lo, min(p, q)); hi = min(hi, max(p, q)); } if (hi > lo) far = lo; }
  return far;
}
/** A place that lies in a house is moved out of it by the shortest way. */
const OUT = { x: 0, z: 0, hit: 0 };
function outside(x, z, y) {
  OUT.hit = 0; for (const b of near) { if (b.h < y || x <= b.x0 || x >= b.x1 || z <= b.z0 || z >= b.z1) continue; const l = x - b.x0, r = b.x1 - x, t = z - b.z0, u = b.z1 - z, m = min(l, r, t, u); OUT.hit = b.h; if (m === l) x = b.x0; else if (m === r) x = b.x1; else if (m === t) z = b.z0; else z = b.z1; }
  const dx = x - T.x, dz = z - T.z, d = hypot(dx, dz); if (d < KEEP) { const a = d > 0.1 ? atan2(dx, dz) : 0; x = T.x + sin(a) * KEEP; z = T.z + cos(a) * KEEP; }
  OUT.x = x; OUT.z = z; return OUT;
}

/** One squad, one frame. u: the unit as drawn; f: its flight (u.rig.fly); down: the squad is lost. */
export function fly(u, f, dt, t, gat, down) {
  nearby(u, f);
  const sa = sin(u.aim), ca = cos(u.aim), base = groundY(u.x, u.z), snap = !f.on || t - f.t > 0.6 || t < f.t || hypot(f.x - u.x, f.z - u.z) > 34; f.t = t;
  if (snap) { f.on = true; f.x = u.x + sa * LEAD; f.z = u.z + ca * LEAD; f.y = base + HIGH; f.vx = f.vy = f.vz = 0; f.yaw = u.aim; f.k = gat ? 1 : 0; f.up = 0; f.la = u.aim; f.lk = 0; f.r = ROUND; const o = outside(f.x, f.z, f.y); f.x = o.x; f.z = o.z; }
  // the circle: it starts where the drone happens to be and closes up where houses leave no room
  if (gat && f.k < 0.05) f.a = atan2(f.x - u.x, f.z - u.z); f.k += ((gat && !down ? 1 : 0) - f.k) * ease(dt, gat ? 3 : 2); if (f.k > 0.02) f.a += SPIN * dt;
  let gx, gz; if (f.k > 0.02) { const want = min(ROUND, room(u.x, u.z, f.a, ROUND, f.y), room(u.x, u.z, f.a + 0.35, ROUND, f.y)); f.r += (want - f.r) * ease(dt, want < f.r ? 6 : 2); const r = max(1.5, f.r); gx = u.x + sin(f.a) * r * f.k + sa * LEAD * (1 - f.k); gz = u.z + cos(f.a) * r * f.k + ca * LEAD * (1 - f.k); } else { gx = u.x + sa * LEAD; gz = u.z + ca * LEAD; }
  { const o = outside(gx, gz, base + HIGH); gx = o.x; gz = o.z; }
  const ex = gx - f.x, ez = gz - f.z, e = hypot(ex, ez), pull = 1.9 + 1.4 * f.k, cap = e > 14 ? 26 : 17; let wx = u.vx * 0.92 + ex * pull, wz = u.vz * 0.92 + ez * pull; const w = hypot(wx, wz); if (w > cap) { wx *= cap / w; wz *= cap / w; }
  const q = ease(dt, 4.5), ax = (wx - f.vx) * q, az = (wz - f.vz) * q; f.vx += ax; f.vz += az; f.x += f.vx * dt; f.z += f.vz * dt;
  // a wall in between: slide along it; the squad is round the block: over the roof
  const o = outside(f.x, f.z, f.y - 0.1); if (o.hit) { f.up = e > 5 ? o.hit + 0.6 : 0; f.x = o.x; f.z = o.z; } else if (f.up && e < 4) f.up = 0;
  const over = f.up || roofUnder(f.x, f.z), gy = down ? base + 0.35 : max(base + HIGH + 0.14 * sin(t * 1.3 + u.slot) * (1 - f.k), over); f.vy += (clamp((gy - f.y) * 2.4, down ? -7 : -5, 11) - f.vy) * ease(dt, 5); f.y += f.vy * dt;
  // it looks where the squad looks; while it fires, at whom it fires; otherwise along its circle
  const to = f.k > 0.4 ? (t - f.seen < 0.9 ? atan2(f.tx - f.x, f.tz - f.z) : atan2(f.vx, f.vz)) : u.aim; f.yaw += wrap(to - f.yaw) * ease(dt, f.k > 0.4 ? 4 : 2.4); const s = sin(f.yaw), c = cos(f.yaw), idt = dt > 0 ? 1 / dt : 0, F = f.vx * s + f.vz * c, R = f.vx * c - f.vz * s;
  f.pitch += (clamp(F * 0.02 + (ax * s + az * c) * idt * 0.008, -0.34, 0.34) - f.pitch) * ease(dt, 6); f.roll += (clamp(-R * 0.022 - (ax * c - az * s) * idt * 0.008, -0.38, 0.38) - f.roll) * ease(dt, 6);
  return f;
}
const roofUnder = (x, z) => { for (const b of near) if (b.h > HIGH && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) return b.h; return 0; };

const SPOT = { x: 0, z: 0, k: 0, w: 0 };
/** Where its light falls: in front of the squad, drawn in where a house stands close. It turns after the gun slowly and not at all for small turns, and it stays level with the squad on the march. */
export function pool(u, f, dt, dark, down) {
  const off = wrap(u.aim - f.la); if (abs(off) > 0.3 || f.turning) { f.turning = abs(off) > 0.06; f.la = wrap(f.la + clamp(off * 1.5, -1.1, 1.1) * dt); }
  const far = clamp(room(u.x, u.z, f.la, POOL.ahead + 5, 3) - 5, 2.5, POOL.ahead); if (!f.lit) { f.lit = true; f.lr = far; } f.lr += (far - f.lr) * ease(dt, 1.4);
  const want = down ? 0 : DAY ? (dark ? 1 : 0) : dark ? 1 : LAMP.lit; f.lk += (want - f.lk) * ease(dt, 1.6); f.lw += (f.k - f.lw) * ease(dt, 2.2); const w = f.lw, l = f.lr * (1 - w); SPOT.x = u.x + sin(f.la) * l; SPOT.z = u.z + cos(f.la) * l; SPOT.k = f.lk; SPOT.w = w; return SPOT;
}
