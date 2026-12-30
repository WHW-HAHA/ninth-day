// The falcon's rockets (GDD C.29): out of the two pods in turn, straight to the place aimed at. The rules and the picture both ask here, so what is seen is what is hit.
import { UNITS } from './constants.js'; import { unitOf } from './federations.js';

const { sin, cos, sqrt, max, min, abs } = Math, TURN = 2.4;             // radians from one rocket's place to the next: an even spread without rows
/** Share of the way from a to b that is free, 1 when no house is in it. */
export function free(L, ax, ay, az, bx, by, bz) {
  let best = 1; const dx = bx - ax, dy = by - ay, dz = bz - az;
  const T = L.TOWER; for (const b of [...(L.stand ?? L.solids), ...[[6, 9.6], [3.8, 33]].map(([r, h]) => ({ x0: T.x - r, x1: T.x + r, z0: T.z - r, z1: T.z + r, h }))]) { let lo = 0, hi = best; const f = b.f, ex = ax - b.x, ez = az - b.z; for (const [p, d, n, m] of f ? [[ex * f[1] - ez * f[0], dx * f[1] - dz * f[0], -b.w / 2, b.w / 2], [ex * f[0] + ez * f[1], dx * f[0] + dz * f[1], -b.d / 2, b.d / 2], [ay, dy, -1, b.h]] : [[ax, dx, b.x0, b.x1], [az, dz, b.z0, b.z1], [ay, dy, -1, b.h]]) { if (abs(d) < 1e-6) { if (p < n || p > m) hi = -1; } else { const u = (n - p) / d, v = (m - p) / d; lo = max(lo, min(u, v)); hi = min(hi, max(u, v)); } if (hi <= lo) break; } if (hi > lo) best = lo; }
  return best;
}
/** Where the aim (bearing, metres) lands, held to what the rockets can reach. arsenal: whose falcon it is, here and below (federations.js). */
export const strikeMark = (x, z, aim, r, arsenal) => { const A = unitOf('owl', arsenal).ability, d = max(A.min, min(A.range, r)); return [x + sin(aim) * d, z + cos(aim) * d]; };
/** The rockets of one salvo from a falcon at x, z to tx, tz: { side: -1 left, 1 right; at: seconds until it leaves; ft: seconds in the air; x, y, z: where it goes off; house: on a house, above the heads of the street }. */
export function strikePlan(L, x, z, tx, tz, arsenal) {
  const A = unitOf('owl', arsenal).ability, y = UNITS.owl.y, a = Math.atan2(tx - x, tz - z), out = [];
  for (let k = 0; k < A.count; k++) {
    const r = A.spread * sqrt((k + 0.5) / A.count), q = a + k * TURN, X = tx + sin(q) * r, Z = tz + cos(q) * r, f = free(L, x, y, z, X, 0.3, Z), hx = x + (X - x) * f, hz = z + (Z - z) * f, hy = y + (0.3 - y) * f;
    out.push({ side: k % 2 ? 1 : -1, at: A.draw + (k >> 1) * A.every * 2 + (k % 2) * A.every, ft: sqrt((hx - x) ** 2 + (hy - y) ** 2 + (hz - z) ** 2) / A.velocity, x: hx, y: hy, z: hz, house: f < 1 && hy > A.r });
  }
  return out;
}
