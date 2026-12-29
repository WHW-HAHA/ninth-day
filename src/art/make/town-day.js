// 白昼小镇的零件：屋顶上的东西、阳台、棕榈、路边的东西、摊位。都往 Builder 里加形状；颜色来自白昼调色板（src/game/day.js 的 DAYPAL）。
import * as THREE from 'three';
import { Builder } from '../../builder.js';
import { DAYPAL as P } from '../../game/day.js';

/* ---------------- roofs: most of what this camera sees ---------------- */
export const THING = {
  tank(b, R, x, y, z) { const c = R.pick(P.tanks), n = R() < 0.4 ? 2 : 1; b.push(x, y, z, R() * 3); b.box('metal', P.dark, 0, 0, 0, n * 1.7, 0.5, 1.5); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * 1.7; b.add('soft', 'cyl', c, u, 0.5, 0, 1.45, 1.55, 1.45); b.add('soft', 'cone', c, u, 2.05, 0, 1.45, 0.3, 1.45); b.add('soft', 'cyl6', P.dark, u, 2.25, 0, 0.45, 0.14, 0.45); } b.pop(); },
  ac(b, R, x, y, z) { b.push(x, y, z, R.pick([0, 0, 1.57])); for (let i = 0, n = 1 + Math.floor(R() * 2.4); i < n; i++) { b.box('metal', '#c2bca9', (i - (n - 1) / 2) * 1.35, 0.12, 0, 1.15, 0.85, 0.8); b.add('metal', 'cyl', P.dark, (i - (n - 1) / 2) * 1.35, 0.97, 0, 0.62, 0.03, 0.62); } b.pop(); },
  hut(b, R, x, y, z, col) { b.box('wall', col, x, y, z, 2.7, 2.4, 2.6); b.box('wall', P.trim, x, y + 2.4, z, 3.0, 0.14, 2.9); b.box('metal', R.pick([P.shutter, '#6d3f28', '#4a5f66']), x, y, z + 1.32, 0.9, 1.9, 0.06); if (R() < 0.5) THING.dish(b, R, x + 0.6, y + 2.5, z); },
  solar(b, R, x, y, z) { for (let i = 0, n = 1 + Math.floor(R() * 2.5); i < n; i++) { b.box('metal', P.solar, x, y + 0.45, z + (i - (n - 1) / 2) * 1.5, 2.3, 0.07, 1.15, 0, 0.42); b.box('metal', P.metal, x, y + 0.42, z + (i - (n - 1) / 2) * 1.5, 2.4, 0.05, 1.22, 0, 0.42); } },
  dish(b, R, x, y, z) { b.box('metal', P.dark, x, y, z, 0.08, 0.7, 0.08); b.push(x, y + 0.85, z, 2.2 + R() * 0.8, 0.9); b.add('metal', 'cyl', '#cfc8b6', 0, 0, 0, 1.15, 0.07, 1.15); b.box('metal', P.dark, 0, 0.05, 0, 0.05, 0.5, 0.05); b.pop(); },
  wash(b, R, x, y, z) { const w = 3.6, a = R.pick([0, 1.57, 0.3]); b.push(x, y, z, a); for (const s of [-1, 1]) b.box('metal', P.dark, s * w / 2, 0, 0, 0.08, 1.9, 0.08); b.box('metal', P.dark, 0, 1.82, 0, w, 0.03, 0.03); let u = -w / 2 + 0.35; while (u < w / 2 - 0.5) { const l = R.range(0.45, 0.95); b.box('cloth', R.pick(P.cloth), u + l / 2, 1.8 - R.range(0.8, 1.3), 0, l, R.range(0.8, 1.2), 0.03, 0, R.range(-.12, .12)); u += l + 0.12; } b.pop(); },
  shade(b, R, x, y, z) { const c = R.pick(P.awning), W = 3.4, D = 2.6, n = 8, a = R.pick([0, 0, 1.57]), t = R.range(-.08, .08), plain = R() < 0.4; b.push(x, y, z, a); for (const i of [-1, 1]) for (const k of [-1, 1]) b.box('soft', P.wood, i * W / 2 * 0.94, 0, k * D / 2 * 0.94, 0.09, 2.05, 0.09); for (let i = 0; i < n; i++) b.box('cloth', plain ? c : i % 2 ? c : P.white, (i - n / 2 + 0.5) * W / n, 2.05, 0, W / n, 0.05, D, 0, t); b.box('soft', R.pick(P.cloth), 0, 0, 0, 2, 0.06, 1.5); b.pop(); },
  junk(b, R, x, y, z) { for (let i = 0, n = 2 + Math.floor(R() * 4); i < n; i++) { const s = R.range(0.4, 0.85); b.box('soft', R.pick([P.crate, P.wood, '#7d7565', '#5f6f70', '#8b5a3a']), x + R.range(-.9, .9), y, z + R.range(-.9, .9), s * 1.2, s * R.range(0.6, 1.1), s, R() * 3); } },
  mat(b, R, x, y, z) { b.box('soft', R.pick(P.cloth), x, y, z, R.range(1.6, 2.6), 0.04, R.range(1.0, 1.7), R() * 0.5); },
  mast(b, R, x, y, z) { b.box('metal', P.dark, x, y, z, 0.07, 3.6, 0.07); for (let k = 0; k < 4; k++) b.box('metal', P.dark, x, y + 2 + k * 0.4, z, 1.4 - k * 0.2, 0.04, 0.04); },
};
const DEAL = ['tank', 'tank', 'tank', 'ac', 'ac', 'ac', 'ac', 'hut', 'solar', 'dish', 'dish', 'wash', 'shade', 'junk', 'junk', 'mat', 'mast'];
/** In the house's own space (origin in the middle of its footprint, street level). */
export function dayRoof(b, R, w, d, h, col, rich = 1) {
  if (R() < (rich ? 0.10 : 0.24)) { // corrugated sheet, laid in rows with odd ones patched in
    const n = Math.max(3, Math.round(w / 1.05)), c = R.pick(['#7f8f94', '#8d8a80', '#94694c', '#6f8288']); for (let i = 0; i < n; i++) b.box('metal', R() < 0.16 ? R.pick(['#a05a38', '#b0a995', '#5f7a84']) : c, (i - (n - 1) / 2) * w / n, h + 0.1 + (i % 2) * 0.05, 0, w / n * 0.96, 0.07, d + 0.5, 0, 0.012 * (i % 3 - 1)); if (rich) THING.tank(b, R, w * 0.25, h + 0.2, d * 0.2); return;
  }
  b.box('wall', R.pick(P.roofs), 0, h, 0, w - 0.3, 0.1, d - 0.3); const top = R() < 0.6 ? P.trim : col, ph = R.range(0.55, 1.0);
  for (const s of [-1, 1]) { b.box('wall', top, 0, h, s * (d / 2 - 0.15), w + 0.12, ph, 0.32); b.box('wall', top, s * (w / 2 - 0.15), h, 0, 0.32, ph, d + 0.12); }
  const nx = Math.max(1, Math.floor((w - 2.4) / 3.7)), nz = Math.max(1, Math.floor((d - 2.4) / 3.7)), spots = []; for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) spots.push([(i - (nx - 1) / 2) * (w - 2.4) / nx, (k - (nz - 1) / 2) * (d - 2.4) / nz]);
  for (let i = spots.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [spots[i], spots[j]] = [spots[j], spots[i]]; }
  const n = Math.max(1, Math.round(spots.length * (rich ? R.range(0.38, 0.6) : 0.2))); for (let i = 0; i < n; i++) THING[i === 0 && rich && w > 9 && d > 9 ? 'hut' : R.pick(DEAL)](b, R, spots[i][0] + R.range(-.35, .35), h + 0.1, spots[i][1] + R.range(-.35, .35), col);
}
/** Balconies, wall coolers and hanging rugs on the three walls the camera can see; they sit on the 3 m window grid. */
export function dayFront(b, R, w, d, floors, col) {
  for (const [len, off, ry] of [[w, d / 2, 0], [d, w / 2, Math.PI / 2], [d, w / 2, -Math.PI / 2]]) { b.push(0, 0, 0, ry); const n = Math.round(len / 3);
    for (let f = 1; f < floors; f++) for (let i = 0; i < n; i++) { const u = (i + 0.5) * 3 - len / 2, r = R(), y = f * 3.2;
      if (r < 0.13) { b.box('wall', P.trim, u, y + 0.35, off + 0.5, 2.5, 0.14, 1.05); const solid = R() < 0.45; if (solid) b.box('wall', col, u, y + 0.49, off + 0.98, 2.5, 0.72, 0.1); else { b.box('metal', P.dark, u, y + 1.24, off + 0.98, 2.5, 0.06, 0.06); for (let k = 0; k <= 8; k++) b.box('metal', P.dark, u - 1.22 + k * 0.305, y + 0.49, off + 0.98, 0.035, 0.78, 0.035); } for (const s of [-1, 1]) b.box(solid ? 'wall' : 'metal', solid ? col : P.dark, u + s * 1.22, y + 0.49, off + 0.5, 0.07, solid ? 0.72 : 0.8, 1.0); if (R() < 0.55) b.box('cloth', R.pick(P.cloth), u + R.range(-.6, .6), y + 0.45, off + 1.06, R.range(0.7, 1.1), 0.85, 0.04); }
      else if (r < 0.22) b.box('metal', '#c6c0ad', u + (R() < 0.5 ? -0.55 : 0.5), y + 0.12, off + 0.22, 0.85, 0.55, 0.42);
      else if (r < 0.26) b.box('cloth', R.pick(P.cloth), u, y + 0.2, off + 0.07, 1.1, 0.9, 0.04);
    } b.pop(); }
}

/* ---------------- palms: a ringed trunk and fronds cut into leaflets, so that shadow and crown both read from above ---------------- */
export function palm(b, R, x, z, s = 1) {
  const H = R.range(6.2, 8.6) * s, lean = R.range(0, 0.9), la = R() * 6.283, y0 = 0.1; let px = x, pz = z;
  for (let i = 0; i < 5; i++) { const t = (i + 1) / 5, X = x + Math.cos(la) * lean * t * t, Z = z + Math.sin(la) * lean * t * t; b.add('soft', 'cyl6', i % 2 ? '#8a6f50' : '#735a3f', (px + X) / 2, y0 + H * i / 5, (pz + Z) / 2, 0.42 - t * 0.14, H / 5 + 0.05, 0.42 - t * 0.14, i); px = X; pz = Z; }
  const part = (b.parts.leaf ??= { p: [], n: [], c: [] }), c = new THREE.Color(), n = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), tri = (...v) => { A.set(v[3] - v[0], v[4] - v[1], v[5] - v[2]); B.set(v[6] - v[0], v[7] - v[1], v[8] - v[2]); n.crossVectors(A, B).normalize(); if (n.y < 0) n.negate(); part.p.push(...v); for (let k = 0; k < 3; k++) { part.n.push(n.x, n.y, n.z); part.c.push(c.r, c.g, c.b); } };
  const top = y0 + H, F = 11; for (let f = 0; f < F; f++) { const a = f / F * 6.283 + R.range(-.2, .2), l = R.range(2.5, 3.4) * s, dry = f > 8 && R() < 0.6, up = dry ? -0.2 : R.range(0.35, 0.95), dx = Math.cos(a), dz = Math.sin(a), at = t => [px + dx * l * t, top + up * l * 0.55 * t - (dry ? 1.6 : 1.15) * l * 0.42 * t * t, pz + dz * l * t]; c.set(dry ? '#8d7440' : R.pick(P.leaf)).multiplyScalar(R.range(0.85, 1.25));
    const N = 7; for (let i = 0; i < N; i++) { const t = 0.08 + i / N * 0.92, q = at(t), r = at(Math.min(1, t + 0.16)), wd = 0.78 * s * Math.sin(Math.min(1, t * 1.15 + 0.16) * 2.7) + 0.06; for (const g of [-1, 1]) tri(...q, ...r, q[0] + (r[0] - q[0]) * 1.5 - dz * wd * g, q[1] - 0.24 * s, q[2] + (r[2] - q[2]) * 1.5 + dx * wd * g); } }
}
export function shrub(b, R, x, z, s) { for (let i = 0; i < 4; i++) b.add('leaf', 'rock', R.pick(['#6a7040', '#77753f', '#59633a']), x + R.range(-.6, .6) * s, 0.4 * s, z + R.range(-.6, .6) * s, R.range(0.9, 1.5) * s, R.range(0.7, 1.1) * s, R.range(0.9, 1.5) * s, R() * 3); }

/* ---------------- things left standing against the kerb, sandbag walls beside a gate, pennants ---------------- */
export const KERB = {
  crates(b, R) { for (let k = 0, m = 2 + Math.floor(R() * 4); k < m; k++) b.box('soft', R.pick([P.crate, '#8f6a42', '#b08a58']), k < 3 ? (k - 1) * 0.95 : -0.4, k < 3 ? 0 : 0.7, R.range(-.15, .15), 0.85, 0.7, 0.75, R.range(-.2, .2)); },
  drums(b, R) { for (let k = 0; k < 3; k++) b.add('metal', 'cyl', R.pick(['#3f6679', '#7a4426', '#8a8a7c', '#a8402c']), (k - 1) * 0.72, 0, (k % 2) * 0.3, 0.62, 0.92, 0.62); },
  bags(b, R) { for (let k = 0; k < 6; k++) b.add('soft', 'ball1', R.pick(P.sand), R.range(-.9, .9), 0.18 + (k > 3 ? 0.3 : 0), R.range(-.4, .4), 0.9, 0.42, 0.55, R() * 3); },
  rubble(b, R) { for (let k = 0; k < 4; k++) b.box('wall', R.pick(['#a99a80', '#96866c', '#a8694a']), R.range(-1, 1), 0, R.range(-.6, .6), R.range(0.3, 0.8), R.range(0.15, 0.4), R.range(0.3, 0.6), R() * 3, R.range(-.3, .3)); },
};
export function gateBags(b, R, dz = 0) { for (let r = 0; r < 3; r++) for (let i = 0; i < 5 - (r === 2); i++) b.add('soft', 'ball1', R.pick(P.sand), (i - 2 + (r % 2 ? 0.45 : 0)) * 0.78, 0.2 + r * 0.32, R.range(-.05, .05), 0.92, 0.44, 0.56, R.range(-.12, .12)); b.box('soft', P.crate, 0.2, 0, -dz * 1.3 || 1.2, 1.1, 0.6, 0.7, 0.2); }
export function pennant(b, x, z) { b.box('soft', P.dark, x - 1.0, 0.19, z - 0.5, 0.09, 7.4, 0.09); for (let k = 0; k < 4; k++) b.box('cloth', '#e0862c', x - 0.72 + k * 0.5, 6.05 - k * 0.05, z - 0.5 + Math.sin(k * 1.4) * 0.12, 0.52, 1.35 - k * 0.12, 0.03, Math.cos(k * 1.4) * 0.35); }
export function pyre(b, R) { b.box('soft', '#171412', 0, 0.3, 0, 1.9, 0.6, 4.3); b.add('soft', 'hull', '#1d1815', 0, 0.9, -0.2, 1.7, 0.6, 2.4); for (let k = 0; k < 7; k++) b.box('soft', R.pick(['#231d18', '#3a2f26']), R.range(-2.6, 2.6), 0, R.range(-3, 3), R.range(0.4, 1.2), R.range(0.1, 0.5), R.range(0.4, 1), R() * 3); }

/* ---------------- market stall. 'dye' parts take the colour of each instance ---------------- */
export function stall(b, R) {
  const w = '#ffffff', N = 8, W = 2.7, D = 2.1, s = W / N;
  for (const x of [-1, 1]) for (const z of [-1, 1]) b.box('soft', P.wood, x * (W / 2 - 0.08), 0, z * (D / 2 - 0.12), 0.08, z > 0 ? 2.1 : 2.55, 0.08);
  for (let i = 0; i < N; i++) { const x = (i - N / 2 + 0.5) * s; b.box(i % 2 ? 'dye' : 'cloth', i % 2 ? w : P.white, x, 2.3, 0.05, s, 0.05, D + 0.35, 0, 0.19); b.box(i % 2 ? 'dye' : 'cloth', i % 2 ? w : P.white, x, 1.88, D / 2 + 0.21, s, 0.27, 0.04); }
  b.box('soft', P.wood, 0, 0, 0.15, W - 0.3, 0.75, 1.25); for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) { const x = (i - 1.5) * 0.6, z = -0.12 + k * 0.6; b.box('soft', '#9a7348', x, 0.75 + (1 - k) * 0.14, z, 0.56, 0.16, 0.54, 0, 0.12); b.box('soft', R.pick(['#a8321f', '#c06a1f', '#5d7a2c', '#c9a03a', '#7d2f3f', '#6f8a3a']), x, 0.86 + (1 - k) * 0.14, z, 0.47, 0.1, 0.45, 0, 0.12); }
  b.box('soft', P.crate, W / 2 + 0.35, 0, 0.5, 0.6, 0.5, 0.6, 0.3);
}
/** The stall in a small map of the sun: its canopy as one slab with the valance, the table, the crate. Same outline, a ninth of the triangles. */
export function stallShade() { const b = new Builder(), W = 2.7, D = 2.1, w = '#ffffff'; b.box('soft', w, 0, 2.3, 0.05, W, 0.05, D + 0.35, 0, 0.19); b.box('soft', w, 0, 1.88, D / 2 + 0.21, W, 0.27, 0.04); b.box('soft', w, 0, 0, 0.15, W - 0.3, 0.9, 1.25); b.box('soft', w, W / 2 + 0.35, 0, 0.5, 0.6, 0.5, 0.6, 0.3); return b; }
