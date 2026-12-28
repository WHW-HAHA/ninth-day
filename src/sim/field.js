// The horde: a density field pushed down a distance field. Cost depends on occupied cells, never on head count.
import { HORDE, DT } from '../shared/constants.js';

const N = 160, C = N * N, STEP = [[1, 0, 10], [-1, 0, 10], [0, 1, 10], [0, -1, 10], [1, 1, 14], [1, -1, 14], [-1, 1, 14], [-1, -1, 14]];
export const UNIT = 0.4;                                               // metres per distance unit
const FAR = 0xffff;

/** Integer Dijkstra with buckets. seeds: [[cell, startDistance]]. Fills dist, returns cells in settling order. */
export function spread(mask, seeds, dist) {
  dist.fill(FAR); const buckets = [], order = []; const put = (d, c) => (buckets[d] ??= []).push(c);
  for (const [c, d] of seeds) if (d < dist[c]) { dist[c] = d; put(d, c); }
  for (let d = 0; d < buckets.length; d++) {
    const b = buckets[d]; if (!b) continue;
    for (let k = 0; k < b.length; k++) {
      const c = b[k]; if (dist[c] !== d) continue; order.push(c); const i = c % N, j = (c / N) | 0;
      for (const [dx, dz, w] of STEP) {
        const x = i + dx, z = j + dz; if (x < 0 || z < 0 || x >= N || z >= N) continue; const t = z * N + x;
        if (!mask[t] || d + w >= dist[t] || (w === 14 && (!mask[c + dx] || !mask[c + dz * N]))) continue;       // no squeezing past corners
        dist[t] = d + w; put(d + w, t);
      }
    }
  }
  return order;
}
let towerSeeds = null, towerDist = null;
export function towerField(layout) {
  if (!towerDist) {
    towerSeeds = []; const { grid, TOWER, cellX, cellZ } = layout;
    for (let c = 0; c < C; c++) if (grid.walk[c] && Math.hypot(cellX(c) - TOWER.x, cellZ(c) - TOWER.z) < TOWER.r + 4) towerSeeds.push([c, 0]);
    towerDist = new Uint16Array(C); spread(grid.walk, towerSeeds, towerDist);
  }
  return towerDist;
}
export const footCells = layout => (towerField(layout), towerSeeds.map(s => s[0]));
const navCache = new Map();
/** Distance to a point for vehicles; cached for the life of the process since the map never changes. */
export function navField(layout, x, z) {
  const key = layout.cellOf(x, z); let d = navCache.get(key);
  if (!d) {
    let c = key, best = Infinity;
    if (!layout.grid.nav[c]) for (let k = 0; k < C; k++) if (layout.grid.nav[k]) { const e = Math.hypot(layout.cellX(k) - layout.cellX(key), layout.cellZ(k) - layout.cellZ(key)); if (e < best) { best = e; c = k; } }      // from the cell, not the exact point: the cache outlives the match
    d = new Uint16Array(C); spread(layout.grid.nav, [[c, 0]], d); navCache.set(key, d);
  }
  return d;
}
export function relayCells(layout) {                                   // the walkable cell nearest to each relay box
  return layout.zones.map(o => { let best = 1e9, at = 0; for (let c = 0; c < C; c++) if (layout.grid.walk[c]) { const e = Math.hypot(layout.cellX(c) - o.relay[0], layout.cellZ(c) - o.relay[1]); if (e < best) { best = e; at = c; } } return at; });
}
let relays = null;

/**
 * Where the horde goes, given which zones are dark. Pure function of `dark` (array of booleans, one per zone),
 * so a client can rebuild it instead of downloading it. Returns { dist, order, nb, wt, side, flow }.
 * Barricades are not in here: the way is the same, it is just shut.
 */
export function buildFlow(layout, dark, out = null) {
  out ??= { dist: new Uint16Array(C), order: [], nb: new Int32Array(C * 3), wt: new Float32Array(C * 3), side: new Int32Array(C * 2), flow: new Int8Array(C * 2) };
  const T = towerField(layout); relays ??= relayCells(layout);
  const seeds = [...towerSeeds]; layout.zones.forEach((o, i) => { if (!dark[i] && o.ring < 2) seeds.push([relays[i], Math.round(T[relays[i]] * HORDE.lure)]); });
  const { dist, nb, wt, side, flow } = out, walk = layout.grid.walk; out.order = spread(walk, seeds, dist);
  nb.fill(-1); wt.fill(0); side.fill(-1); flow.fill(0);
  const cand = [];
  for (const c of out.order) {
    const i = c % N, j = (c / N) | 0, d = dist[c]; cand.length = 0; let ns = 0;
    for (const [dx, dz, w] of STEP) {
      const x = i + dx, z = j + dz; if (x < 0 || z < 0 || x >= N || z >= N) continue; const t = z * N + x;
      if (!walk[t] || (w === 14 && (!walk[c + dx] || !walk[c + dz * N]))) continue;
      if (dist[t] < d) cand.push([(d - dist[t]) / w, t, dx, dz, w]); else if (w === 10 && dist[t] <= d + 10 && ns < 2) side[c * 2 + ns++] = t;
    }
    cand.sort((a, b) => b[0] - a[0] || a[1] - b[1]); let sum = 0, fx = 0, fz = 0; const m = Math.min(3, cand.length);
    for (let k = 0; k < m; k++) { cand[k][0] **= 3; sum += cand[k][0]; }                                       // cubed: mostly downhill, a little to the sides
    for (let k = 0; k < m; k++) { const [s, t, dx, dz, w] = cand[k], q = s / sum; nb[c * 3 + k] = t; wt[c * 3 + k] = q * 10 / w; fx += dx * q * 10 / w; fz += dz * q * 10 / w; }
    const l = Math.hypot(fx, fz); if (l > 0) { flow[c * 2] = Math.round(fx / l * 127); flow[c * 2 + 1] = Math.round(fz / l * 127); }
  }
  return out;
}

export class Field {
  constructor(layout) {
    this.L = layout; this.walkers = new Float32Array(C); this.runners = new Float32Array(C);
    this.shut = new Uint8Array(C);                                     // 1 barricade, 2 vehicle in the way
    this.slowT = new Int32Array(C); this.cover = new Float32Array(C);
    this.toll = 1; this.ebb = 1; this.zoneMul = new Float32Array(256).fill(HORDE.dark); this.route = null; this.version = 0; this.foot = footCells(layout);
    // cells sorted by bearing from the lighthouse, so sweeping the beam touches only the cells it newly covers
    this.ring = Array.from({ length: 360 }, () => []);
    for (let c = 0; c < C; c++) if (layout.grid.walk[c]) { const dx = layout.cellX(c) - layout.TOWER.x, dz = layout.cellZ(c) - layout.TOWER.z; if (Math.hypot(dx, dz) < HORDE.beamRange) this.ring[Math.floor((Math.atan2(dx, dz) + Math.PI) / (Math.PI * 2) * 360) % 360].push(c); }
  }
  reroute(dark) {
    this.route = buildFlow(this.L, dark, this.route); this.flow = this.route.flow; this.version++;
    for (let i = 0; i < dark.length; i++) this.zoneMul[i] = dark[i] ? HORDE.dark : 1;
  }
  sweep(a0, a1, tick) {                                                // two opposite beams
    const until = tick + Math.round(HORDE.beamLinger / DT), deg = a => ((Math.floor((a + Math.PI) / (Math.PI * 2) * 360) % 360) + 360) % 360;
    for (const s of [0, Math.PI]) for (let k = deg(a0 + s), e = deg(a1 + s), g = 0; g < 20; k = (k + 1) % 360, g++) { for (const c of this.ring[k]) this.slowT[c] = until; if (k === e) break; }
  }
  around(x, z, r, fn) {
    const i0 = Math.max(0, Math.floor((x - r + 320) / 4)), i1 = Math.min(N - 1, Math.floor((x + r + 320) / 4)), j0 = Math.max(0, Math.floor((z - r + 320) / 4)), j1 = Math.min(N - 1, Math.floor((z + r + 320) / 4));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(i * 4 - 318 - x, j * 4 - 318 - z); if (d < r + 2) fn(j * N + i, d); }
  }
  at(x, z) { const c = this.L.cellOf(x, z); return c < 0 ? 0 : this.walkers[c] + this.runners[c]; }
  count(x, z, r) { let s = 0; this.around(x, z, r, (c, d) => { s += (this.walkers[c] + this.runners[c]) * Math.min(1, (r + 2 - d) / 4); }); return s; }

  step(tick) {
    const { walkers: W, runners: R, shut, slowT, zoneMul } = this, { order, nb, wt, side } = this.route, zone = this.L.grid.zone, out = this.L.grid.outside, cap = HORDE.cap;
    const fw = HORDE.walker * DT / 4, fr = HORDE.runner * DT / 4;
    for (let o = 0; o < order.length; o++) {                           // front first, so a moving column does not jam on itself
      const c = order[o], w = W[c], r = R[c]; if (w + r < 1e-4) continue;
      let m = out[c] ? HORDE.dark * this.ebb : zoneMul[zone[c]]; if (slowT[c] >= tick) m *= HORDE.beam;
      let cw = 0, cr = 0;                                              // what could not move yet
      for (let k = c * 3, e = k + 3; k < e; k++) {
        const t = nb[k]; if (t < 0) break; cw += w * fw * m * wt[k]; cr += r * fr * m * wt[k];
        if (shut[t]) continue; const want = cw + cr, room = cap - W[t] - R[t]; if (room <= 0 || want <= 0) continue;
        const q = room >= want ? 1 : room / want, mw = Math.min(cw * q, W[c]), mr = Math.min(cr * q, R[c]);
        W[c] -= mw; R[c] -= mr; W[t] += mw; R[t] += mr; cw -= mw; cr -= mr;
      }
      const left = cw + cr; if (left < 0.01) continue; const n = W[c] + R[c];
      for (let k = c * 2, e = k + 2; k < e; k++) {                     // jammed: spill sideways into emptier ground
        const t = side[k]; if (t < 0) break; if (shut[t]) continue; const nt = W[t] + R[t], a = Math.min(left * 2, (n - nt) * 0.12, cap - nt); if (a <= 0) continue;
        const q = Math.min(0.4, a / n), mw = W[c] * q, mr = R[c] * q; W[c] -= mw; R[c] -= mr; W[t] += mw; R[t] += mr;
      }
    }
  }
  /** Bodies close to a ground unit turn on it: each cell nearby leans one cell towards the unit. */
  pull(x, z) {
    const { walkers: W, runners: R, shut } = this, walk = this.L.grid.walk, out = this.L.grid.outside, home = this.L.cellOf(x, z), i0 = home % N, j0 = (home / N) | 0, cap = HORDE.cap;
    for (let j = -HORDE.scent; j <= HORDE.scent; j++) for (let i = -HORDE.scent; i <= HORDE.scent; i++) {
      if (!i && !j) continue; const u = i0 + i, v = j0 + j; if (u < 0 || v < 0 || u >= N || v >= N) continue; const c = v * N + u, n = W[c] + R[c]; if (n < 0.05 || !walk[c]) continue;
      const t = (v - Math.sign(j)) * N + u - Math.sign(i); if (!walk[t] || out[c] !== out[t] || shut[t] & 1) continue; const room = cap - W[t] - R[t]; if (room <= 0) continue;
      const q = Math.min(1, room / n), mw = W[c] * Math.min(q, HORDE.walker * DT / 4 * HORDE.turn), mr = R[c] * Math.min(q, HORDE.runner * DT / 4 * HORDE.turn); W[c] -= mw; R[c] -= mr; W[t] += mw; R[t] += mr;
    }
  }
  /** Take up to n bodies out of a circle, spread by density. Returns the number killed. */
  cull(x, z, r, n) {
    const { walkers: W, runners: R } = this; CELLS.length = 0; let avail = 0;
    this.around(x, z, r, (c, d) => { const s = W[c] + R[c]; if (s <= 0) return; const a = s * Math.min(1, (r + 2 - d) / 4); avail += a; CELLS.push(c, a); });
    return this.take(avail, n, HORDE.share);
  }
  /** The same for a strip: from x, z along the unit vector dx, dz for len metres, half metres to each side. */
  strip(x, z, dx, dz, len, half, n, share = HORDE.share) {
    const avail = this.mass(x, z, dx, dz, len, half); return this.take(avail, n, share);
  }
  /** Bodies in a strip; leaves them in the list that take() works on. Walks it in patches of one square metre. */
  mass(x, z, dx, dz, len, half) {
    const { walkers: W, runners: R, cover } = this, w = Math.max(1, Math.round(half * 2)), seen = SEEN; seen.length = 0; CELLS.length = 0;
    for (let d = 0.5; d < len; d++) for (let k = 0; k < w; k++) { const s = k - (w - 1) / 2, c = this.L.cellOf(x + dx * d - dz * s, z + dz * d + dx * s); if (c < 0) continue; if (!cover[c]) seen.push(c); cover[c] += 1 / 16; }
    let avail = 0; for (const c of seen) { const a = (W[c] + R[c]) * Math.min(1, cover[c]); cover[c] = 0; if (a > 0) { avail += a; CELLS.push(c, a); } } return avail;
  }
  take(avail, n, share) {
    const { walkers: W, runners: R, toll } = this, cells = CELLS; if (avail <= 0 || n <= 0) return 0; const q = Math.min(1, n / avail, Math.max(share, 1.2 / avail)); let dead = 0;
    for (let k = 0; k < cells.length; k += 2) {
      const c = cells[k], s = W[c] + R[c]; let a = Math.min(s, cells[k + 1] * q * toll); if (s - a < 0.05) a = s;       // no crumbs of a body left behind
      const f = 1 - a / s; W[c] *= f; R[c] *= f; dead += s - (W[c] + R[c]);
    }
    return dead;
  }
  total() { let s = 0; for (let c = 0; c < C; c++) s += this.walkers[c] + this.runners[c]; return s; }
}
const CELLS = [], SEEN = [];
