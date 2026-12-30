import { UNITS, RUN, CARS, SPAWN } from '../shared/constants.js'; import { unitOf } from '../shared/federations.js'; import { rooted } from './brace.js';

const TAU = Math.PI * 2;
const SLIDE = [[0.924, 0.383], [0.924, -0.383], [0.707, 0.707], [0.707, -0.707], [0.383, 0.924], [0.383, -0.924]];       // cosine and sine of a little to one side, then a little to the other
const SUNK = [1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2];              // shares of its radius: how much of a circle is still out of the wall
const ROUND = 0.35;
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
/** Where the squads start and come back: gates: the gate of each of them, by slot; back come as many [x, z]. In the order of the gates round the lighthouse, by turns on the two rings of SPAWN, so that the three of one gate stand together and nobody crosses the way of others. Who would stand in a supply truck moves along his ring, and inwards where that is not enough. */
export function middle(layout, gates) {
  const { TOWER: T, GATES: G, depots } = layout, { rings, blind, depot, apart, slack } = SPAWN, n = gates.length, half = (180 - blind / 2) * Math.PI / 180, bearing = g => Math.atan2(G[g].x - T.x, G[g].z - T.z), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), clear = q => depots.every(d => dist(q, [d.x, d.z]) >= depot);
  const at = (a, r) => landing(layout, T.x + Math.sin(a) * r, T.z + Math.cos(a) * r, UNITS.wick.r), order = gates.map((g, s) => s).sort((a, b) => bearing(gates[a]) - bearing(gates[b]) || a - b), all = order.map((s, k) => { const a = ((k + 0.5) / n * 2 - 1) * half, r = rings[k % rings.length]; return { s, a, r, q: at(a, r) }; });
  for (const o of all) if (!clear(o.q)) {
    let best = 1e9; for (let i = -20; i <= 20; i++) for (let j = 0; j <= slack * 2; j++) { const v = Math.abs(i) + j * 1.5, r = o.r - j / 2, a = o.a + i / 2 / o.r; if (v >= best || Math.abs(a) > half) continue; const q = at(a, r); if (clear(q) && Math.abs(dist(q, [T.x, T.z]) - o.r) <= slack && all.every(e => e === o || dist(e.q, q) >= apart)) { best = v; o.q = q; } }
  }
  const out = []; for (const { s, q } of all) out[s] = q; return out;
}
/** Which way a vehicle that has just come to x, z stands: the way it faced, or the nearest to that in which there is room for its whole length (UNITS.hull). Where there is none, the way it faced: it gets out by itself. */
export function berth(layout, kind, x, z, ry) {
  const { hull, r } = UNITS[kind]; if (hull) for (let k = 0; k <= 72; k++) { const a = wrap(ry + (k % 2 ? -1 : 1) * (k + 1 >> 1) * Math.PI / 36), s = Math.sin(a), c = Math.cos(a); if (hull.every(f => layout.unitFree(x + s * f, z + c * f, r))) return a; } return ry;
}
/** Vehicles: is the nose at a wall when the unit points from x, z to X, Z. Then it gets no nearer to there that way, and whoever steers it looks further along the way (sim/bots.js, game/nav.js). */
export function nosed(layout, kind, x, z, X, Z) { const { hull, r } = UNITS[kind]; if (!hull) return false; const q = (hull[0] + 0.7) / (Math.hypot(X - x, Z - z) || 1); return !layout.unitFree(x + (X - x) * q, z + (Z - z) * q, r); }
/** The place f metres behind barricade i along its road, k metres to the side. L.lanes: the way in from each gate as a point every ten metres, on maps whose roads bend; elsewhere it is a straight line. */
export function behind(L, i, f, k = 0) {
  const g = L.GATES[i], [d0, d1] = g.d; if (!L.lanes || f <= 0) { const m = d0 && d1 ? -1 : 1; return [g.x - d0 * f + d1 * k, g.z - d1 * f + d0 * k * m]; }
  k = Math.max(1.5 - g.half, Math.min(g.half - 1.5, k)); const P = L.lanes[i], n = Math.min(P.length - 2, Math.floor(f / 10)), a = P[n], b = P[n + 1], q = Math.min(1, f / 10 - n), dx = a[0] - b[0], dz = a[1] - b[1], l = Math.hypot(dx, dz) || 1; return [a[0] - dx * q + dz / l * k, a[1] - dz * q - dx / l * k];
}
/**
 * One movement step. Pure: reads unit { kind, arsenal, x, z, y, ry, aim, aimR, stamina, winded, gat, reload, call } and cmd { mx, mz, ax, az, run }, returns the changed fields.
 * mx, mz: world-axis stick, length 0..1. ax, az: aim point relative to the unit, metres. Angles are atan2(dx, dz).
 * run: sprint, as long as the stamina (0..1) lasts; not with a Gatling set up (gat > 0) and not while rain swaps its pod (reload > 0).
 * stance: braced (brace.js), or about to be: it stands still, the turret turns.
 * call 'wick': the crew is getting out. The unit stands still; an owl comes down to the nearest street by itself.
 * The client runs the same function for its own unit, so nothing here may depend on other units.
 */
export function moveUnit(unit, cmd, dt, layout) {
  const U = unitOf(unit.kind, unit.arsenal);
  const out = unit.call === 'wick', still = out || rooted(unit); let mx = still ? 0 : num(cmd.mx), mz = still ? 0 : num(cmd.mz), { x, z, ry, aim, aimR, stamina = 1, winded = false } = unit;
  if (out && unit.kind === 'owl') { const [lx, lz] = landing(layout, x, z), q = U.speed * dt; mx = (lx - x) / q; mz = (lz - z) / q; }
  const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
  const run = !!cmd.run && len > 0.3 && !winded && !(unit.gat > 0) && !(unit.kind === 'rain' && unit.reload > 0);
  stamina = run ? stamina - dt / RUN.last : Math.min(1, stamina + dt / RUN.refill); if (stamina < 1e-6) { stamina = 0; winded = true; } else if (stamina >= RUN.again) winded = false;
  const speed = U.speed * (run ? U.run : 1) * (unit.gat > 0 ? U.ability.slow : 1), steer = U.turn * (run ? RUN.turn : 1);
  if (len > (out ? 0 : 0.05)) {
    const want = Math.atan2(mx, mz), was = ry, bend = Math.abs(wrap(want - was)); ry = turn(ry, want, steer * dt);
    /* A vehicle is as long as its hull (UNITS.hull). A circle that is in a wall already when the step begins counts with as much of it as is still outside: it may stay and it may leave, but it gets no deeper; one that is in altogether does not count. The one in the middle always counts, whole. */
    const x0 = x, z0 = z, sin0 = Math.sin(was), cos0 = Math.cos(was), hull = U.hull, sunk = [-1, -1, -1], clear = (a, b, s, c) => { if (!hull) return true; for (let i = 0; i < hull.length; i++) { const f = hull[i], X = a + s * f, Z = b + c * f; if (layout.unitFree(X, Z, U.r)) continue; if (sunk[i] < 0) { sunk[i] = 0; for (let k = 0; k < SUNK.length; k++) if (layout.unitFree(x0 + sin0 * f, z0 + cos0 * f, U.r * SUNK[k])) { sunk[i] = U.r * SUNK[k]; break; } } const r = sunk[i]; if (r && (r === U.r || !layout.unitFree(X, Z, r))) return false; } return true; };
    if (hull && ry !== was) {
      const s = Math.sin(ry), c = Math.cos(ry), [nose] = U.hull, tail = U.hull.at(-1), back = U.speed * dt / 2, move = (dx, dz) => { const a = x + dx, b = z + dz; if (!layout.unitFree(a, b, U.r) || layout.steep?.(unit.kind, x, z, a, b) || !clear(a, b, s, c)) return false; x = a; z = b; return true; }, round = f => move(f * (sin0 - s), f * (cos0 - c));
      if (!clear(x, z, s, c)) {                                        // no room to turn round its middle, so in this order: straight back is as far one way as the other, then the way that is open;
        const by = bend > Math.PI - steer * dt / 4 ? -Math.sign(wrap(ry - was)) : 0; if (by && [0.3, 0.6, 0.9, 1.2, 1.5].every(t => clear(x, z, Math.sin(was + by * t), Math.cos(was + by * t)))) ry = wrap(was + by * Math.min(bend, steer * dt));
        else if (!round(nose) && !round(tail) && !move(-sin0 * back, -cos0 * back) && !move(sin0 * back, cos0 * back)) ry = turn(was, want, steer * dt / 3);       // round its nose, round its tail, backing off a little, pulling up a little; else round the middle all the same, slowly and into the wall: whoever cannot turn would never get away
      }
    }
    let vx = mx * speed * dt, vz = mz * speed * dt;
    if (CARS.includes(unit.kind)) {                                    // vehicles only go where they point
      const go = Math.max(0, Math.cos(want - ry)) * Math.min(1, len) * speed * dt; vx = Math.sin(ry) * go; vz = Math.cos(ry) * go;
    }
    if (unit.kind === 'owl') {
      const T = layout.TOWER, ox = x - T.x, oz = z - T.z, d = Math.hypot(ox, oz); if (d > 0 && Math.hypot(ox + vx, oz + vz) < Math.min(12, d)) { const v = Math.hypot(vx, vz), q = (vx * ox + vz * oz) / d / d; vx -= ox * q; vz -= oz * q; const t = (vz * ox - vx * oz) / d, m = Math.max(Math.abs(t), v * ROUND) * (t < 0 ? -1 : 1); vx = -oz / d * m; vz = ox / d * m; }       // round the lighthouse: it is as tall as the flight is high. Never slower than ROUND of its speed: headed straight for it there would be no sideways at all and it would hang there
      const R = !layout.airFree ? 0 : out ? U.r : U.sky.find(R => layout.airFree(x, z, R)) ?? 0; if (R && !layout.airFree(x + vx, z + vz, R) && layout.airFree(x, z, R)) {                  // round whatever stands higher than it flies, along the wall; called in close to one, it gets out first
        const s = SLIDE.find(([c, s]) => layout.airFree(x + (vx * c - vz * s) * c, z + (vx * s + vz * c) * c, R)); if (s) { const [c, q] = s; [vx, vz] = [(vx * c - vz * q) * c, (vx * q + vz * c) * c]; } else if (layout.airFree(x + vx, z, R)) vz = 0; else if (layout.airFree(x, z + vz, R)) vx = 0; else vx = vz = 0;
      }
      const far = layout.size / 2 - 80; x = Math.max(-far, Math.min(far, x + vx)); z = Math.max(-far, Math.min(far, z + vz));
    }
    else {
      const k = layout.drag ? layout.drag(unit.kind, x, z) : 1, s1 = Math.sin(ry), c1 = Math.cos(ry), free = (a, b) => layout.unitFree(a, b, U.r) && !layout.steep?.(unit.kind, x, z, a, b) && clear(a, b, s1, c1); vx *= k; vz *= k;       // rubble (C.27): slower the higher, and too high for wheels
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
