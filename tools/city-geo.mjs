// Plane geometry for making cities (tools/city-make.mjs). x east, z south, metres. A road or shore is a list of points; a house is { x, z, w, d, f: [fx, fz] }: middle, width along the front, depth, unit vector out of the front door.
const { min, max, abs, hypot, floor, ceil, sqrt } = Math;
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** A soft line through all the points (centripetal Catmull-Rom), about `step` metres from point to point. */
export function smooth(p, step = 5) {
  if (p.length < 3) return p.map(q => [...q]); const o = [], ext = [[2 * p[0][0] - p[1][0], 2 * p[0][1] - p[1][1]], ...p, [2 * p.at(-1)[0] - p.at(-2)[0], 2 * p.at(-1)[1] - p.at(-2)[1]]];
  for (let i = 1; i < ext.length - 2; i++) {
    const [a, b, c, d] = ext.slice(i - 1, i + 3), k = (u, v) => sqrt(hypot(u[0] - v[0], u[1] - v[1])), t0 = 0, t1 = k(a, b), t2 = t1 + k(b, c), t3 = t2 + k(c, d), n = max(1, Math.round(hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let s = 0; s < n; s++) { const t = t1 + (t2 - t1) * s / n, L = (u, v, p, q) => [0, 1].map(m => (u[m] * (q - t) + v[m] * (t - p)) / (q - p)), A = L(a, b, t0, t1), B = L(b, c, t1, t2), C = L(c, d, t2, t3); o.push(L(L(A, B, t0, t2), L(B, C, t1, t3), t1, t2)); }
  } o.push([...p.at(-1)]); return o;
}
export class Line {
  constructor(pts) { this.pts = pts; this.at0 = [0]; for (let i = 1; i < pts.length; i++) this.at0.push(this.at0[i - 1] + hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); this.len = this.at0.at(-1); }
  /** The point t metres along, with the direction there; before 0 and beyond the end straight on. */
  at(t) { const { pts, at0 } = this; let i = 1; while (i < pts.length - 1 && at0[i] < t) i++; const [ax, az] = pts[i - 1], [bx, bz] = pts[i], l = at0[i] - at0[i - 1] || 1e-9, q = (t - at0[i - 1]) / l, tx = (bx - ax) / l, tz = (bz - az) / l; return { x: ax + (bx - ax) * q, z: az + (bz - az) * q, tx, tz }; }
  /** { d, t, side }: metres to the nearest point, how far along that is, 1 when x, z lies to the right of the way. */
  near(x, z) { let d = 1e9, t = 0, side = 1; const { pts, at0 } = this; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], dx = pts[i][0] - ax, dz = pts[i][1] - az, ll = dx * dx + dz * dz || 1e-9, q = max(0, min(1, ((x - ax) * dx + (z - az) * dz) / ll)), e = hypot(ax + dx * q - x, az + dz * q - z); if (e < d) { d = e; t = at0[i - 1] + q * sqrt(ll); side = dx * (z - az) - dz * (x - ax) >= 0 ? 1 : -1; } } return { d, t, side }; }
  dist(x, z) { return this.near(x, z).d; }
  part(a, b) { const o = [this.at(a)]; this.at0.forEach((t, i) => { if (t > a + 0.5 && t < b - 0.5) o.push({ x: this.pts[i][0], z: this.pts[i][1] }); }); o.push(this.at(b)); return o.map(p => [p.x, p.z]); }
  /** The same line o metres to the right (left if negative). */
  beside(o) { return this.pts.map((p, i) => { const a = this.at(max(0, this.at0[i] - 0.5)), b = this.at(min(this.len, this.at0[i] + 0.5)), dx = b.x - a.x, dz = b.z - a.z, l = hypot(dx, dz) || 1; return [p[0] - dz / l * o, p[1] + dx / l * o]; }); }
}
export const inPoly = (p, x, z) => { let o = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, az] = p[i], [bx, bz] = p[j]; if (az > z !== bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) o = !o; } return o; };
export const area = p => { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return s / 2; };
/** Corners of a house, the front left one first. */
export const corners = b => { const [fx, fz] = b.f, w = b.w / 2, d = b.d / 2; return [[-w, d], [w, d], [w, -d], [-w, -d]].map(([u, v]) => [b.x + fz * u + fx * v, b.z - fx * u + fz * v]); };
/** Points all over a house, at most `step` apart. */
export function* dots(b, step = 2.5) { const n = ceil(b.w / step), m = ceil(b.d / step), [fx, fz] = b.f; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const u = b.w * (i / n - 0.5), v = b.d * (j / m - 0.5); yield [b.x + fz * u + fx * v, b.z - fx * u + fz * v]; } }
/** Do two houses overlap, with `gap` metres wanted between them. */
export function clash(a, b, gap = 0) {
  if (hypot(a.x - b.x, a.z - b.z) > (hypot(a.w, a.d) + hypot(b.w, b.d)) / 2 + gap) return false;
  for (const [p, q] of [[a, b], [b, a]]) for (const [ux, uz, h] of [[p.f[0], p.f[1], p.d / 2], [p.f[1], -p.f[0], p.w / 2]]) { const c = abs((q.x - p.x) * ux + (q.z - p.z) * uz), r = abs(q.f[0] * ux + q.f[1] * uz) * q.d / 2 + abs(q.f[1] * ux - q.f[0] * uz) * q.w / 2; if (c > h + r + gap - 0.05) return false; } return true;
}
/** Fewer points for the same shape, none of the dropped ones more than e metres off. */
export function thin(p, e) { if (p.length < 3) return p; const [a, b] = [p[0], p.at(-1)], l = hypot(b[0] - a[0], b[1] - a[1]); let k = 0, m = 0; for (let i = 1; i < p.length - 1; i++) { const d = l < 1e-6 ? hypot(p[i][0] - a[0], p[i][1] - a[1]) : new Line([a, b]).dist(p[i][0], p[i][1]); if (d > m) { m = d; k = i; } } return m > e ? [...thin(p.slice(0, k + 1), e).slice(0, -1), ...thin(p.slice(k), e)] : [a, b]; }
/** Outline of the cells of a mask (n x n) that hold v, as closed lists of grid corners, the longest first. */
export function outlines(mask, n, v) {
  const on = (i, j) => i >= 0 && j >= 0 && i < n && j < n && mask[j * n + i] === v, next = new Map(), key = (i, j) => j * (n + 1) + i, add = (a, b) => { if (!next.has(a)) next.set(a, []); next.get(a).push(b); };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (on(i, j)) { if (!on(i, j - 1)) add(key(i, j), key(i + 1, j)); if (!on(i + 1, j)) add(key(i + 1, j), key(i + 1, j + 1)); if (!on(i, j + 1)) add(key(i + 1, j + 1), key(i, j + 1)); if (!on(i - 1, j)) add(key(i, j + 1), key(i, j)); }
  const out = []; for (const [s] of next) while (next.get(s)?.length) { const o = []; let k = s; do { o.push([k % (n + 1), floor(k / (n + 1))]); k = next.get(k).pop(); } while (k !== s && next.get(k)?.length); if (o.length > 3) out.push(o); } return out.sort((a, b) => b.length - a.length);
}
