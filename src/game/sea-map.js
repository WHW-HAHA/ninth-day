// The sea outside the wall as every picture of it reads it (GDD C.37): one table of how thick the crowd stands, for the ground under it (swarm.js) and for the small map. Two readings of it cannot name different gates.
// 16 m squares, smoothed: it says how many there are thereabouts, never who stands where. No edge anywhere: towards the rim, the river and the canal it thins out to nothing (ART-105).
import { layout as L } from '../shared/layout.js';
import { seaMap } from '../sim/sea.js';

const { min, max, floor, sin, sqrt } = Math, clamp = v => (v < 0 ? 0 : v > 1 ? 1 : v), soft = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const hash = (i, j) => { const s = sin(i * 127.1 + j * 311.7) * 43758.5453; return s - floor(s); };
/** Slow bumps, -1 to 1, about s metres from one to the next. */
const bumps = (x, z, s) => { x /= s; z /= s; const i = floor(x), j = floor(z), u = soft(x - i), v = soft(z - j); return 2 * ((hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v) - 1; };
const inPoly = (x, z, p) => { let y = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) y = !y; return y; };

/** Bodies a cell between which the red before a gate climbs to the second of its four levels, the surge (STYLE.md 0.3). */
const RISE = [0.8, 4.5], REACH = [38, 92];                                // REACH: metres from the gate, all of it and nothing of it

let tables = null, at = null;
/**
 * The table of the map that is being played: { Q, level, cover, up, lay }.
 *   level[q]   bodies a cell in the squares round q (smoothed), as of the last lay(field)
 *   cover[q]   how far the sea counts there at all, 0 to 1: nothing on water and beyond the rim, everything well inside. Fixed.
 *   up[q]      0 the tide .. 1 the surge. Only before the gates the horde is making for: those under attack during a wave, those of the next one from the moment the wave is over. Never both at once, or the map would point two ways (GD-054). Which gates: the rules' own word, gates[].hot and gates[].next; how much: how thick they stand there
 */
export function seaTable() {
  if (tables && at === L) return tables; at = L;
  const M = seaMap(L), N = M.N, C = N * N, Q = N >> 2, sq = c => (floor(c / N) >> 2) * Q + ((c % N) >> 2), open = Uint8Array.from(M.land); for (let i = 0; i < M.outer; i++) for (const c of L.gateCells[i].approach) if (!M.home[c]) open[c] = 1;
  const cells = [], where = []; for (let c = 0; c < C; c++) if (open[c]) { cells.push(c); where.push(sq(c)); }
  // metres to the nearest water, and to where the land of the sea ends
  const wet = new Float32Array(C).fill(1e3), out = new Float32Array(C).fill(1e3), canal = L.CANAL, water = L.water ?? [], sweep = d => {
    const see = (c, i, j, a, b) => { const x = i + a, z = j + b, v = x < 0 || z < 0 || x >= N || z >= N ? (d === out ? 0 : 1e3) : d[z * N + x]; d[c] = min(d[c], v + (a && b ? 5.66 : 4)); };
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const c = j * N + i; see(c, i, j, -1, 0); see(c, i, j, 0, -1); see(c, i, j, -1, -1); see(c, i, j, 1, -1); }
    for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) { const c = j * N + i; see(c, i, j, 1, 0); see(c, i, j, 0, 1); see(c, i, j, 1, 1); see(c, i, j, -1, 1); }
  };
  for (let c = 0; c < C; c++) if (!open[c] && !M.home[c]) { const x = L.cellX(c), z = L.cellZ(c); if (canal && z > canal[0] - 6 && z < canal[1] + 6 || water.some(w => inPoly(x, z, w.pts))) wet[c] = 0; } sweep(wet);
  for (let c = 0; c < C; c++) if (!open[c] && !M.home[c] && wet[c] > 10) out[c] = 0; sweep(out);       // nobody stands on the last metres of a bank, but that is not the rim
  const cover = new Float32Array(Q * Q), room = new Float32Array(Q * Q), fade = L.free ? 66 : 46; for (const q of where) room[q]++;
  for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { let v = 0; for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) { const c = (j * 4 + b) * N + i * 4 + a, x = L.cellX(c), z = L.cellZ(c); v += min(soft((out[c] + 0.32 * fade * (0.6 * bumps(x, z, 62) + 0.4 * bumps(x + 900, z, 37)) - 6) / fade), soft((wet[c] - 8) / 32)); } cover[j * Q + i] = v / 16; }
  // before a gate the sea reaches nearly to the water and to the end of the land: there it may only be thicker than elsewhere, never thinner (ART-168)
  for (const g of L.GATES.slice(0, M.outer)) for (let q = 0; q < Q * Q; q++) { const x = L.grid.x0 + (q % Q) * 16 + 8, z = L.grid.z0 + floor(q / Q) * 16 + 8, k = 1 - soft((Math.hypot(x - g.x, z - g.z) - 34) / 60); if (k <= 0 || !room[q]) continue; let v = 0; for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) v += soft((wet[(floor(q / Q) * 4 + b) * N + (q % Q) * 4 + a] - 2) / 18); cover[q] = max(cover[q], k * v / 16 * min(1, room[q] / 8)); }
  const level = new Float32Array(Q * Q), sum = new Float32Array(Q * Q), half = new Float32Array(Q * Q), blur = (a, to) => { for (let q = 0; q < Q * Q; q++) { const i = q % Q; half[q] = 4 * a[q] + (i ? a[q - 1] : 0) + (i < Q - 1 ? a[q + 1] : 0); } for (let q = 0; q < Q * Q; q++) to[q] = 4 * half[q] + (q >= Q ? half[q - Q] : 0) + (q < Q * Q - Q ? half[q + Q] : 0); }, per = new Float32Array(Q * Q); blur(room, per); for (let q = 0; q < Q * Q; q++) per[q] = per[q] > 0 ? 1 / per[q] : 0;
  const list = Int32Array.from(cells), to = Int32Array.from(where), up = new Float32Array(Q * Q), pull = new Float32Array(M.outer);
  const by = L.GATES.slice(0, M.outer).map(g => { const l = []; for (let q = 0; q < Q * Q; q++) { const x = L.grid.x0 + (q % Q) * 16 + 8 - g.x - g.d[0] * 14, z = L.grid.z0 + floor(q / Q) * 16 + 8 - g.z - g.d[1] * 14, k = 1 - soft((Math.hypot(x, z) - REACH[0]) / (REACH[1] - REACH[0])); if (k > 0) l.push([q, k]); } return l; });
  return tables = { Q, outer: M.outer, level, cover, up, laid: 0,
    /** Ordinary walkers and runners only: beasts and the big ones are not in these two arrays and never show here (GD-053). */
    lay({ walkers: W, runners: R, gates = null, next = null }) { sum.fill(0); for (let k = 0; k < list.length; k++) { const c = list[k]; sum[to[k]] += W[c] + R[c]; } blur(sum, level); for (let q = 0; q < level.length; q++) level[q] *= per[q];
      if (gates) for (let i = 0; i < pull.length; i++) pull[i] += ((gates[i].hot || gates[i].next || next?.includes(i) ? 1 : 0) - pull[i]) * 0.15;             // about a second and a half
      up.fill(0); for (let i = 0; i < pull.length; i++) if (pull[i] > 0.01) for (const [q, k] of by[i]) up[q] = max(up[q], pull[i] * k * (0.65 + 0.25 * soft((level[q] - RISE[0]) / (RISE[1] - RISE[0])))); this.laid++; },
  };
}

let pic = null;
/** On the small map (about four times a second). g: a canvas whose units are the metres of the city. field: state.field. */
export function drawSea(g, field) {
  const T = seaTable(), { Q, level, cover, up } = T, S = Q * 2; if (pic?.T !== T) { const can = document.createElement('canvas'); can.width = can.height = S; const o = can.getContext('2d'); pic = { T, can, o, img: o.createImageData(S, S), a: new Float32Array(S * Q), b: new Float32Array(S * Q), laid: -1, deep: null }; pic.deep = grow(cover, Q, pic.a, new Float32Array(S * S)); pic.now = new Float32Array(S * S); pic.high = new Float32Array(S * S); }
  if (pic.laid === T.laid) T.lay(field); pic.laid = T.laid;             // whoever draws the ground has just counted them
  const { img: { data: d }, deep } = pic, now = grow(level, Q, pic.a, pic.now), high = grow(up, Q, pic.a, pic.high);
  for (let q = 0; q < S * S; q++) { const k = deep[q] * soft(now[q] / 0.34), t = high[q], v = 0.62 + 0.38 * soft(now[q] / 1.9), o = q * 4; d[o] = (74 + 96 * t) * v; d[o + 1] = (20 + 14 * t) * v; d[o + 2] = (20 + 12 * t) * v; d[o + 3] = 235 * k; }
  pic.o.putImageData(pic.img, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(pic.can, L.grid.x0, L.grid.z0, L.grid.n * 4, L.grid.n * 4);
}
/** The table at twice its size, with the same soft curve the ground uses. */
const NEXT = [0.0026, 0.3151, 0.6120, 0.0703], PAST = [0.0703, 0.6120, 0.3151, 0.0026];      // a quarter of a square before and behind its middle
function grow(v, Q, a, out) {
  const S = Q * 2, at = i => (i < 0 ? 0 : i > Q - 1 ? Q - 1 : i);
  for (let i = 0; i < S; i++) { const h = i >> 1, w = i & 1 ? PAST : NEXT, p = at(h - (i & 1 ? 1 : 2)), q = at(h - (i & 1 ? 0 : 1)), r = at(h + (i & 1 ? 1 : 0)), s = at(h + (i & 1 ? 2 : 1)); for (let j = 0; j < Q; j++) a[j * S + i] = v[j * Q + p] * w[0] + v[j * Q + q] * w[1] + v[j * Q + r] * w[2] + v[j * Q + s] * w[3]; }
  for (let j = 0; j < S; j++) { const h = j >> 1, w = j & 1 ? PAST : NEXT, p = at(h - (j & 1 ? 1 : 2)) * S, q = at(h - (j & 1 ? 0 : 1)) * S, r = at(h + (j & 1 ? 1 : 0)) * S, s = at(h + (j & 1 ? 2 : 1)) * S; for (let i = 0; i < S; i++) out[j * S + i] = a[p + i] * w[0] + a[q + i] * w[1] + a[r + i] * w[2] + a[s + i] * w[3]; }
  return out;
}
/** Metres the map shows beyond the wall on each side with land: x0, x1, z0, z1. */
export function seaRim(B, wide) { const M = seaMap(L), out = { ...B }; for (const c of M.cells) { const x = L.cellX(c), z = L.cellZ(c); if (x < out.x0) out.x0 = x; if (x > out.x1) out.x1 = x; if (z < out.z0) out.z0 = z; if (z > out.z1) out.z1 = z; } return { x0: max(out.x0, B.x0 - wide), x1: min(out.x1, B.x1 + wide), z0: max(out.z0, B.z0 - wide), z1: min(out.z1, B.z1 + wide) }; }
