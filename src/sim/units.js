import { UNITS, RUN, CARS } from '../shared/constants.js';

const TAU = Math.PI * 2;
const SLIDE = [[0.924, 0.383], [0.924, -0.383], [0.707, 0.707], [0.707, -0.707], [0.383, 0.924], [0.383, -0.924]];       // cosine and sine of a little to one side, then a little to the other
export const wrap = a => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
const turn = (from, to, max) => { const d = wrap(to - from); return wrap(from + (Math.abs(d) <= max ? d : Math.sign(d) * max)); };
const num = v => (v >= -1e4 && v <= 1e4 ? +v : 0);                   // also turns NaN from the network into 0

/** The nearest spot in the street where a unit of radius r can stand: [x, z]. For a squad that gets out and for a vehicle that arrives. */
export function landing(layout, x, z, r = 2) {
  const fits = (x, z) => layout.unitFree(x, z, r) && (r <= 2 || !layout.free || layout.grid.nav[layout.cellOf(x, z)] === 1);       // a yard with room for a tank and no way out for one is no place to arrive (city/free.js)
  if (layout.unitFree(x, z, r)) return [x, z]; let bx = 0, bz = 0; for (let R = 24, bd = 1e9; bd > 1e8 && R < 700; R *= 2) for (let j = Math.floor((z - R) / 4); j <= (z + R) / 4; j++) for (let i = Math.floor((x - R) / 4); i <= (x + R) / 4; i++) {
    const X = i * 4 + 2, Z = j * 4 + 2, d = Math.hypot(X - x, Z - z); if (d < bd && d <= R && fits(X, Z)) { bd = d; bx = X; bz = Z; }
  } return [bx, bz];
}
/** The place f metres behind barricade i along its road, k metres to the side. L.lanes: the way in from each gate as a point every ten metres, on maps whose roads bend; elsewhere it is a straight line. */
export function behind(L, i, f, k = 0) {
  const g = L.GATES[i], [d0, d1] = g.d; if (!L.lanes || f <= 0) { const m = d0 && d1 ? -1 : 1; return [g.x - d0 * f + d1 * k, g.z - d1 * f + d0 * k * m]; }
  k = Math.max(1.5 - g.half, Math.min(g.half - 1.5, k)); const P = L.lanes[i], n = Math.min(P.length - 2, Math.floor(f / 10)), a = P[n], b = P[n + 1], q = Math.min(1, f / 10 - n), dx = a[0] - b[0], dz = a[1] - b[1], l = Math.hypot(dx, dz) || 1; return [a[0] - dx * q + dz / l * k, a[1] - dz * q - dx / l * k];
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
    if (CARS.includes(unit.kind)) {                                    // vehicles only go where they point
      const go = Math.max(0, Math.cos(want - ry)) * Math.min(1, len) * speed * dt; vx = Math.sin(ry) * go; vz = Math.cos(ry) * go;
    }
    if (unit.kind === 'owl') {
      const T = layout.TOWER, ox = x - T.x, oz = z - T.z, d = Math.hypot(ox, oz); if (d > 0 && Math.hypot(ox + vx, oz + vz) < Math.min(12, d)) { const q = (vx * ox + vz * oz) / d / d; vx -= ox * q; vz -= oz * q; }       // round the lighthouse: it is as tall as the flight is high
      if (layout.airFree && !layout.airFree(x + vx, z + vz, U.r) && layout.airFree(x, z, U.r)) {                  // round whatever stands higher than it flies, along the wall; called in close to one, it gets out first
        const s = SLIDE.find(([c, s]) => layout.airFree(x + (vx * c - vz * s) * c, z + (vx * s + vz * c) * c, U.r)); if (s) { const [c, q] = s; [vx, vz] = [(vx * c - vz * q) * c, (vx * q + vz * c) * c]; } else if (layout.airFree(x + vx, z, U.r)) vz = 0; else if (layout.airFree(x, z + vz, U.r)) vx = 0; else vx = vz = 0;
      }
      const far = layout.size / 2 - 80; x = Math.max(-far, Math.min(far, x + vx)); z = Math.max(-far, Math.min(far, z + vz));
    }
    else {
      const k = layout.drag ? layout.drag(unit.kind, x, z) : 1, free = (a, b) => layout.unitFree(a, b, U.r) && !layout.steep?.(unit.kind, x, z, a, b); vx *= k; vz *= k;       // rubble (C.27): slower the higher, and too high for wheels
      const slant = layout.free && (vx || vz) && !free(x + vx, z + vz) && SLIDE.find(([c, s]) => free(x + (vx * c - vz * s) * c, z + (vx * s + vz * c) * c));       // maps with houses askew: along the wall, whichever way it runs
      if (slant) { const [c, s] = slant; [x, z] = [x + (vx * c - vz * s) * c, z + (vx * s + vz * c) * c]; }
      else if (free(x + vx, z + vz)) { x += vx; z += vz; }
      else if (free(x + vx, z)) x += vx;                               // slide along walls
      else if (free(x, z + vz)) z += vz;
    }
  }
  const ax = num(cmd.ax), az = num(cmd.az), ar = Math.hypot(ax, az);
  if (ar > 0.1) { aim = turn(aim, Math.atan2(ax, az), U.aimTurn * dt); aimR = Math.min(ar, 360); }
  return { x, z, y: U.y, ry, aim, aimR, stamina, winded, run };
}
