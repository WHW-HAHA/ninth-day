// Burnt-out cars, trucks and masts (C-093): beside the fields of fire and along the roads outside. Baked into the tiles of the city, no draw of their own.
// By themselves, away from ash.js: city-world.js needs them, and whoever it imports runs before the size of the light volume is known (VOL). airlight.js writes that size into its shader, so nothing imported here may lead to it.
import { layout as L } from '../shared/layout.js';
import { rng } from '../builder.js';
import { DAY } from './day.js';
import { burns } from './ash-map.js';

const { sin, cos, atan2, hypot, floor, PI } = Math;

/* ---------- wrecks: silhouettes, 40 to 130 triangles ---------- */
const HULL = DAY ? '#24262b' : '#141519', TOP = DAY ? '#4a4e56' : '#33363d', RUST = DAY ? '#3a2b25' : '#211814';
/** Where the crowd has to go round: [x, z, radius]. */
const lumps = [];
export const inWreck = (x, z) => lumps.some(o => (o[0] - x) ** 2 + (o[1] - z) ** 2 < o[2] * o[2]);
/** b: Builder. kit: { slab, beam } of art/make/shanghai.js. free(x, z): may something stand here. */
export function wrecks(b, { slab, beam }, beyond, free) {
  const R = rng(60606), box = (c, x, y, z, w, h, d, t = TOP) => slab(b, 'wall', c, x, y, z, w, h, d, t), rod = (p, q, w, c = HULL) => beam(b, 'wall', c, p, q, w); lumps.length = 0;
  const car = () => { box(HULL, 0, 0.12, 0, 1.9, 0.62, 4.5); const s = R() < 0.5 ? 1 : -1; for (const x of [-0.8, 0.8]) for (const z of [-0.9, 1.1]) rod([x, 0.7, z], [x * 0.82, 1.45 - (x * s > 0 ? 0.35 : 0), z * 0.72], 0.17); box(RUST, 0, 1.18, 0.1, 1.45, 0.12, 1.7); box(RUST, R() - 0.5, 0.72, -1.9, 1.5, 0.14, 1.2); };
  const truck = () => { box(HULL, 0, 0.5, -0.6, 2.4, 0.5, 8.2); box(RUST, 0, 0.5, 4.5, 2.5, 2.2, 2.2, TOP); for (let i = 0; i < 5; i++) { const z = -4.2 + i * 1.75, h = i === 2 ? 2.1 : 3.1, k = i === 2 ? 0.8 : 0; rod([-1.15, 1, z], [-1.15 + k, h, z], 0.2); rod([1.15, 1, z], [1.15 + k, h, z + k * 0.6], 0.2); rod([-1.15 + k, h, z], [1.15 + k, h, z + k * 0.6], 0.2); } };
  const bus = () => { for (const x of [-1.25, 1.25]) box(HULL, x, 0.3, 0, 0.18, 1.2, 10.6); box(HULL, 0, 0.3, 0, 2.4, 0.3, 10.6); box(HULL, 0, 0.3, 5.3, 2.6, 2.4, 0.3); for (let i = 0; i < 6; i++) { const z = -5 + i * 2, h = 2.9 - (i > 3 ? (i - 3) * 0.55 : 0); for (const x of [-1.25, 1.25]) rod([x, 1.4, z], [x, h, z], 0.18); rod([-1.25, h, z], [1.25, h, z], 0.18); } for (const x of [-1.25, 1.25]) rod([x, 2.9, -5], [x, 2.9, 1], 0.2); };
  const mast = () => { const l = 17, y = 1.1; for (const x of [-0.8, 0.8]) rod([x, 0.4 + (x > 0 ? 0.5 : 0), -l / 2], [x * 0.5, y, l / 2], 0.28); for (let i = 0; i < 8; i++) { const z = -l / 2 + i * l / 8, s = i % 2 ? 1 : -1; rod([0.8 * s, 0.7, z], [-0.75 * s, 0.9, z + l / 8], 0.18); } box(HULL, 0, 0, -l / 2, 2.6, 1.1, 2.2); };
  const KIND = [[car, 2.6], [truck, 4.6], [bus, 5], [mast, 0]], put = (k, x, z, a) => { b.push(x, 0, z, a); KIND[k][0](); b.pop(); if (KIND[k][1]) { const s = sin(a), c = cos(a), n = k ? 3 : 1; for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) * 3.2; lumps.push([x + s * t, z + c * t, 2.1]); } } };
  for (const o of burns) if (o.side) {
    const g = L.GATES[o.gate], an = atan2(g.d[0], g.d[1]);
    if (o.side > 0 === (o.gate % 2 > 0)) { const n = 5, dx = sin(an), dz = cos(an); for (let i = 0; i < n; i++) { const x = o.x + dx * (i - 2) * 4.6, z = o.z + dz * (i - 2) * 4.6; if (free(x, z, 3)) put(0, x, z, an + PI / 2); } }      // somebody has put these in a row, all alike, the same step apart
    else if (free(o.x, o.z, 5)) { put(o.gate % 3 === 0 ? 2 : 1, o.x, o.z, an + (R() - 0.5) * 1.6); const x = o.x + sin(an) * 13, z = o.z + cos(an) * 13; if (free(x, z, 6)) put(3, x, z, an + 0.9 + R()); }
  }
  for (let i = 0, n = 0; i < 900 && n < 46; i++) { const r = L.roads[floor(R() * L.roads.length)], k = floor(R() * (r.pts.length - 1)), [ax, az] = r.pts[k], [cx, cz] = r.pts[k + 1], t = R(), l = hypot(cx - ax, cz - az), v = (R() < 0.5 ? -1 : 1) * (r.half + 1.5), x = ax + (cx - ax) * t + (cz - az) / l * v, z = az + (cz - az) * t - (cx - ax) / l * v, o = beyond(x, z); if (o < 74 || o > 170 || !free(x, z, 5) || inWreck(x, z)) continue; put(R() < 0.6 ? 0 : R() < 0.6 ? 1 : 2, x, z, atan2(cx - ax, cz - az) + (R() - 0.5)); n++; }
}
