import { UNITS, RUN } from '../shared/constants.js';

const TAU = Math.PI * 2;
export const wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
const turn = (from, to, max) => { const d = wrap(to - from); return wrap(from + (Math.abs(d) <= max ? d : Math.sign(d) * max)); };
const num = v => (v >= -1e4 && v <= 1e4 ? +v : 0);                   // also turns NaN from the network into 0

/** The nearest spot in the street where a unit of radius r can stand: [x, z]. For a squad that gets out and for a vehicle that arrives. */
export function landing(layout, x, z, r = 2) {
  if (layout.unitFree(x, z, r)) return [x, z]; let bx = 0, bz = 0; for (let R = 24, bd = 1e9; bd > 1e8 && R < 700; R *= 2) for (let j = Math.floor((z - R) / 4); j <= (z + R) / 4; j++) for (let i = Math.floor((x - R) / 4); i <= (x + R) / 4; i++) {
    const X = i * 4 + 2, Z = j * 4 + 2, d = Math.hypot(X - x, Z - z); if (d < bd && d <= R && layout.unitFree(X, Z, r)) { bd = d; bx = X; bz = Z; }
  } return [bx, bz];
}
/**
 * One movement step. Pure: reads unit { kind, x, z, y, ry, aim, aimR, stamina, winded, gat, reload, call } and cmd { mx, mz, ax, az, run }, returns the changed fields.
 * mx, mz: world-axis stick, length 0..1. ax, az: aim point relative to the unit, metres. Angles are atan2(dx, dz).
 * run: sprint, as long as the stamina (0..1) lasts; not with a Gatling set up (gat > 0) and not while rain swaps its pod (reload > 0).
 * call 'wick': the crew is getting out. The unit stands still; an owl comes down to the nearest street by itself.
 * The client runs the same function for its own unit, so nothing here may depend on other units.
 */
export function moveUnit(unit, cmd, dt, layout) {
  const U = UNITS[unit.kind];
  const out = unit.call === 'wick'; let mx = out ? 0 : num(cmd.mx), mz = out ? 0 : num(cmd.mz), { x, z, ry, aim, aimR, stamina = 1, winded = false } = unit;
  if (out && unit.kind === 'owl') { const [lx, lz] = landing(layout, x, z), q = U.speed * dt; mx = (lx - x) / q; mz = (lz - z) / q; }
  const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
  const run = !!cmd.run && len > 0.3 && !winded && !(unit.gat > 0) && !(unit.kind === 'rain' && unit.reload > 0);
  stamina = run ? stamina - dt / RUN.last : Math.min(1, stamina + dt / RUN.refill); if (stamina < 1e-6) { stamina = 0; winded = true; } else if (stamina >= RUN.again) winded = false;
  const speed = U.speed * (run ? U.run : 1) * (unit.gat > 0 ? U.ability.slow : 1), steer = U.turn * (run ? RUN.turn : 1);
  if (len > (out ? 0 : 0.05)) {
    const want = Math.atan2(mx, mz); ry = turn(ry, want, steer * dt);
    let vx = mx * speed * dt, vz = mz * speed * dt;
    if (unit.kind === 'anvil' || unit.kind === 'rain') {               // vehicles only go where they point
      const go = Math.max(0, Math.cos(want - ry)) * Math.min(1, len) * speed * dt; vx = Math.sin(ry) * go; vz = Math.cos(ry) * go;
    }
    if (unit.kind === 'owl') {
      const T = layout.TOWER, ox = x - T.x, oz = z - T.z, d = Math.hypot(ox, oz); if (d > 0 && Math.hypot(ox + vx, oz + vz) < Math.min(12, d)) { const q = (vx * ox + vz * oz) / d / d; vx -= ox * q; vz -= oz * q; }       // round the lighthouse: it is as tall as the flight is high
      x = Math.max(-240, Math.min(240, x + vx)); z = Math.max(-240, Math.min(240, z + vz));
    }
    else if (layout.unitFree(x + vx, z + vz, U.r)) { x += vx; z += vz; }
    else if (layout.unitFree(x + vx, z, U.r)) x += vx;                 // slide along walls
    else if (layout.unitFree(x, z + vz, U.r)) z += vz;
  }
  const ax = num(cmd.ax), az = num(cmd.az), ar = Math.hypot(ax, az);
  if (ar > 0.1) { aim = turn(aim, Math.atan2(ax, az), U.aimTurn * dt); aimR = Math.min(ar, 360); }
  return { x, z, y: U.y, ry, aim, aimR, stamina, winded, run };
}
