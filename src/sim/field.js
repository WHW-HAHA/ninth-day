// The horde: a density field pushed down a distance field. Cost depends on occupied cells, never on head count.
import { HORDE, LINES, DT } from '../shared/constants.js';

const STEP = [[1, 0, 10], [-1, 0, 10], [0, 1, 10], [0, -1, 10], [1, 1, 14], [1, -1, 14], [-1, 1, 14], [-1, -1, 14]];
export const UNIT = 0.4;                                               // metres per distance unit
const FAR = 0xffff;

/** Integer Dijkstra with buckets. seeds: [[cell, startDistance]]. Fills dist, returns cells in settling order. cost: tenths of the usual price of a cell (10: open street), for rubble (src/sim/ruin.js). */
export function spread(mask, seeds, dist, cost = null) {
  const N = Math.sqrt(mask.length); dist.fill(FAR); const buckets = [], order = []; const put = (d, c) => (buckets[d] ??= []).push(c);
  for (const [c, d] of seeds) if (d < dist[c]) { dist[c] = d; put(d, c); }
  for (let d = 0; d < buckets.length; d++) {
    const b = buckets[d]; if (!b) continue;
    for (let k = 0; k < b.length; k++) {
      const c = b[k]; if (dist[c] !== d) continue; order.push(c); const i = c % N, j = (c / N) | 0;
      for (const [dx, dz, w] of STEP) {
        const x = i + dx, z = j + dz; if (x < 0 || z < 0 || x >= N || z >= N) continue; const t = z * N + x;
        const e = cost ? d + Math.round(w * (cost[c] + cost[t]) / 20) : d + w; if (!mask[t] || e >= dist[t] || (w === 14 && (!mask[c + dx] || !mask[c + dz * N]))) continue;       // no squeezing past corners
        dist[t] = e; put(e, t);
      }
    }
  }
  return order;
}
/** What a map gives once and for all, worked out when first asked for and kept as long as the map: a process may run matches in several cities. */
const KEEP = new WeakMap(), keep = layout => { let k = KEEP.get(layout); if (!k) KEEP.set(layout, k = { seeds: null, tower: null, roads: null, nav: new Map(), relays: null }); return k; };
/** Cells round the foot of the tower and the way to them from everywhere. */
function foot(layout) {
  layout = layout.base ?? layout; const k = keep(layout); if (k.tower) return k; const { grid, TOWER, cellX, cellZ } = layout; k.seeds = []; const C = grid.walk.length;
  for (let c = 0; c < C; c++) if (grid.walk[c] && Math.hypot(cellX(c) - TOWER.x, cellZ(c) - TOWER.z) < TOWER.r + 4) k.seeds.push([c, 0]);
  k.tower = new Uint16Array(C); spread(grid.walk, k.seeds, k.tower); return k;
}
export const towerField = layout => foot(layout).tower;
/** The same way for the big beasts, which do not fit into a lane (grid.narrow); where a map has none it is everybody's way. */
export const beastField = layout => { layout = layout.base ?? layout; const k = foot(layout), { walk, narrow } = layout.grid; if (!narrow) return k.tower; if (!k.wide) spread(walk.map((v, c) => (narrow[c] ? 0 : v)), k.seeds, k.wide = new Uint16Array(walk.length)); return k.wide; };
export const footCells = layout => foot(layout).seeds.map(s => s[0]);
/**
 * The way to the lighthouse for something wider than an alley: `next[c]` is the cell after c, -1 at the end. Ground closer than `room` metres
 * to a building costs `cost` times as much, so it keeps to the middle of the roads, but nothing is shut to it and it cannot get stuck.
 * The map never changes, so this is worked out once.
 */
export function roadField(layout, room = 7, cost = 10) {
  layout = layout.base ?? layout; const kept = foot(layout); if (kept.roads) return kept.roads; const { walk, n: N } = layout.grid, C = N * N, mid = N * 2 - 2, { cellX, cellZ } = layout, dear = new Uint8Array(C).fill(1), dist = new Uint32Array(C).fill(0xffffffff), next = new Int32Array(C).fill(-1), buckets = [];
  const lo = v => Math.max(0, Math.floor((v - room + mid) / 4)), hi = v => Math.min(N - 1, Math.ceil((v + room + mid) / 4)); for (const b of layout.solids) for (let j = lo(b.z0); j <= hi(b.z1); j++) for (let i = lo(b.x0); i <= hi(b.x1); i++) { const c = j * N + i; const x = cellX(c) - (b.f ? b.x : 0), z = cellZ(c) - (b.f ? b.z : 0); if ((b.f ? Math.hypot(Math.max(0, Math.abs(x * b.f[1] - z * b.f[0]) - b.w / 2), Math.max(0, Math.abs(x * b.f[0] + z * b.f[1]) - b.d / 2)) : Math.hypot(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.z0 - z, 0, z - b.z1))) < room) dear[c] = cost; }
  const put = (d, c) => (buckets[d] ??= []).push(c); for (const [c] of kept.seeds) { dist[c] = 0; put(0, c); }
  for (let d = 0; d < buckets.length; d++) { const b = buckets[d]; if (b) for (const c of b) { if (dist[c] !== d) continue; const i = c % N, j = (c / N) | 0;
    for (const [dx, dz, w] of STEP) { const x = i + dx, z = j + dz; if (x < 0 || z < 0 || x >= N || z >= N) continue; const t = z * N + x, e = d + w * (dear[c] + dear[t]) / 2; if (!walk[t] || e >= dist[t] || (w === 14 && (!walk[c + dx] || !walk[c + dz * N]))) continue; dist[t] = e; next[t] = c; put(e, t); }
  } } return kept.roads = { dist, next };
}
/** Distance to a point for vehicles; kept, since the map never changes. */
export function navField(layout, x, z, kind = 'anvil') {
  const way = layout.way?.(x, z, kind); if (way) return way; layout = layout.base ?? layout;      // round the rubble, once there is some
  const { nav } = keep(layout), C = layout.grid.walk.length, key = layout.cellOf(x, z); let d = nav.get(key);
  if (!d) {
    let c = key, best = Infinity;
    if (!layout.grid.nav[c]) for (let k = 0; k < C; k++) if (layout.grid.nav[k]) { const e = Math.hypot(layout.cellX(k) - layout.cellX(key), layout.cellZ(k) - layout.cellZ(key)); if (e < best) { best = e; c = k; } }      // from the cell, not the exact point: the cache outlives the match
    d = new Uint16Array(C); spread(layout.grid.nav, [[c, 0]], d); nav.set(key, d);
  }
  return d;
}
/** The same for flyers, on maps where some houses stand higher than they fly: distance to the nearest open sky to x, z. The latest 48 are kept, for flyers go everywhere. */
export function airField(layout, x, z) {
  layout = layout.base ?? layout; const k = keep(layout), C = layout.grid.walk.length, { cellX, cellZ } = layout; if (!k.sky) { k.sky = new Uint8Array(C); k.air = new Map(); for (let c = 0; c < C; c++) k.sky[c] = layout.airFree(cellX(c), cellZ(c), 3) ? 1 : 0; }
  let key = layout.cellOf(x, z); if (key < 0) return null; if (!k.sky[key]) { let best = Infinity, at = -1; for (let c = 0; c < C; c++) if (k.sky[c]) { const e = Math.hypot(cellX(c) - x, cellZ(c) - z); if (e < best) { best = e; at = c; } } key = at; }
  let d = k.air.get(key); if (d) k.air.delete(key); else { d = k.air.size < 48 ? new Uint16Array(C) : k.air.get(k.air.keys().next().value); if (k.air.size >= 48) k.air.delete(k.air.keys().next().value); spread(k.sky, [[key, 0]], d); } k.air.set(key, d); return d;
}
export function relayCells(layout) {                                   // the walkable cell nearest to each relay box
  return layout.zones.map(o => { let best = 1e9, at = 0; for (let c = 0; c < layout.grid.walk.length; c++) if (layout.grid.walk[c]) { const e = Math.hypot(layout.cellX(c) - o.relay[0], layout.cellZ(c) - o.relay[1]); if (e < best) { best = e; at = c; } } return at; });
}

/**
 * Where the horde goes, given which zones are dark. Pure function of `dark` (array of booleans, one per zone),
 * so a client can rebuild it instead of downloading it. Returns { dist, order, nb, wt, side, flow }.
 * The barricades of the outer line are not in here: the way is the same, it is just shut. broken: how those further in stand (innerDown in lines.js), on maps that have some: a breach close by is worth a detour. heaps: cells of streets a squad has blocked.
 */
export function buildFlow(layout, dark, out = null, broken = null, heaps = null) {
  const N = layout.grid.n, C = N * N; out ??= { dist: new Uint16Array(C), order: [], nb: new Int32Array(C * 3), wt: new Float32Array(C * 3), side: new Int32Array(C * 2), flow: new Int8Array(C * 2) };
  const kept = foot(layout), T = kept.tower, relays = kept.relays ??= relayCells(layout.base ?? layout), seeds = [...kept.seeds]; layout.zones.forEach((o, i) => { if (!dark[i] && o.ring < 2) seeds.push([relays[i], Math.round(T[relays[i]] * HORDE.lure)]); });
  const { dist, nb, wt, side, flow } = out, walk = layout.grid.walk; let cost = layout.ground?.age ? layout.heavy : null;
  if (layout.lines) { const base = cost; cost = out.cost ??= new Uint8Array(C); if (base) cost.set(base); else cost.fill(10); for (let i = layout.outer; i < layout.GATES.length; i++) { const v = broken?.[i - layout.outer] ?? 0; if (v !== 1) for (const c of layout.gateCells[i].wall) cost[c] = v ? LINES.firm : LINES.detour; if (v === 2) for (const c of layout.gateCells[i].front) cost[c] = LINES.firm; } }
  if (heaps) { if (!layout.lines) { const base = cost; cost = out.cost ??= new Uint8Array(C); if (base) cost.set(base); else cost.fill(10); } for (const c of heaps) cost[c] = LINES.detour; }
  out.order = spread(walk, seeds, dist, cost);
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

/**
 * Who goes for whom. One search outwards from all ground units at once, over ground the horde can walk and never through a standing barricade: a cell belongs to the unit it is nearest to.
 * Uses nothing but positions, gates and the crowd itself, so a page in a networked match works it out like the server does; nothing is sent.
 * cells: those that are drawn to somebody, nearest first; next[c]: the cell they go to (-1: they are there); walkers[c], runners[c]: the share that goes.
 * drift: for whoever draws the crowd. The same form as flow (two signed bytes a cell), and the same values except in cells[], where it is the way the people there really move, taken together.
 */
export class Hunt {
  constructor(layout) { const C = layout.grid.walk.length; this.L = layout; this.cells = []; this.next = new Int32Array(C).fill(-1); this.walkers = new Float32Array(C); this.runners = new Float32Array(C); this.drift = new Int8Array(C * 2); this.version = 0; this.seen = []; this.far = new Uint8Array(C).fill(255); this.src = new Uint8Array(C); this.shut = new Uint8Array(C); this.key = ''; this.flow = null; this.flowAt = -1; this.line = Array.from({ length: Math.ceil(HORDE.hunt.runner * 2.5) + 1 }, () => []); }
  /** field: { walkers, runners, flow, flowVersion }, as in state.field. */
  update(players, gates, field) {
    const H = HORDE.hunt, { L, cells, next, far, src, line, drift, walkers: hw, runners: hr, shut } = this, { walkers: W, runners: R, flow } = field, { walk, n: N } = L.grid, top = line.length - 1, near = H.near * 2.5, wr = H.walker * 2.5, rr = H.runner * 2.5;
    if (this.flow !== flow || this.flowAt !== field.flowVersion) { drift.set(flow); this.flow = flow; this.flowAt = field.flowVersion; } else for (const c of cells) { drift[c * 2] = flow[c * 2]; drift[c * 2 + 1] = flow[c * 2 + 1]; }
    for (const c of cells) hw[c] = hr[c] = 0; cells.length = 0; for (const c of this.seen) { far[c] = 255; next[c] = -1; } this.seen.length = 0;
    const key = gates.map(g => +g.broken).join(''); if (key !== this.key) { this.key = key; shut.fill(0); gates.forEach((g, i) => { if (!g.broken) for (const c of L.gateCells[i].wall) shut[c] = 1; }); }
    const left = HUNTED; players.forEach((p, i) => { left[i] = H.bodies; if (p.down || p.kind === 'owl') return; let c = L.cellOf(p.x, p.z); if (c >= 0 && !walk[c]) c = beside(L, p.x, p.z); if (c >= 0 && far[c]) { if (far[c] === 255) this.seen.push(c); far[c] = 0; src[c] = i; line[0].push(c); } });
    for (let d = 0; d <= top; d++) {
      const b = line[d]; for (let k = 0; k < b.length; k++) {
        const c = b[k], s = src[c]; if (far[c] !== d || left[s] <= 0) continue; const w = W[c], r = R[c], f = d <= near ? 0 : d - near, a = d > wr ? 0 : 1 - f / (wr - near) * (1 - H.far), e = 1 - f / (rr - near) * (1 - H.far), i = c % N, j = (c / N) | 0;
        if (w + r > 0.01) { const n = w * a + r * e; hw[c] = a; hr[c] = e; cells.push(c); left[s] -= n; if (next[c] >= 0) { const o = next[c], q = n / (w + r), x = (o % N - i), z = ((o / N) | 0) - j, l = Math.hypot(x, z), X = x / l * q * 127 + flow[c * 2] * (1 - q), Z = z / l * q * 127 + flow[c * 2 + 1] * (1 - q), m = Math.hypot(X, Z) || 1; drift[c * 2] = Math.round(X / m * 127); drift[c * 2 + 1] = Math.round(Z / m * 127); } else drift[c * 2] = drift[c * 2 + 1] = 0; }
        for (const [dx, dz, q] of STEP) { const x = i + dx, z = j + dz, g = d + q; if (g > top || x < 0 || z < 0 || x >= N || z >= N) continue; const t = z * N + x; if (!walk[t] || shut[t] || g >= far[t] || (q === 14 && (!walk[c + dx] || !walk[c + dz * N] || shut[c + dx] || shut[c + dz * N]))) continue; if (far[t] === 255) this.seen.push(t); far[t] = g; src[t] = s; next[t] = c; line[g].push(t); }
      } b.length = 0;
    }
    this.version++;
  }
}
const HUNTED = new Float32Array(64);
/** For somebody who stands close to a wall, in a cell whose middle nobody can walk on: the nearest cell next to it that the horde can stand in, or -1. */
function beside(L, x, z) { const N = L.grid.n, c = L.cellOf(x, z), i = c % N, j = (c / N) | 0; let best = -1, bd = 1e9; for (const [dx, dz] of STEP) { const u = i + dx, v = j + dz, t = v * N + u; if (u < 0 || v < 0 || u >= N || v >= N || !L.grid.walk[t]) continue; const d = Math.hypot(L.cellX(t) - x, L.cellZ(t) - z); if (d < bd) { bd = d; best = t; } } return best; }

export class Field {
  constructor(layout) {
    const N = this.N = layout.grid.n, C = this.C = N * N; if (PATCH.length < 16 * C) PATCH = new Uint32Array(16 * C); this.L = layout; this.walkers = new Float32Array(C); this.runners = new Float32Array(C);
    this.shut = new Uint8Array(C);                                     // 1 barricade, 2 vehicle in the way
    this.slowT = new Int32Array(C); this.cover = new Float32Array(C);
    this.toll = 1; this.ebb = 1; this.haste = 1; this.zoneMul = new Float32Array(256).fill(HORDE.dark); this.route = null; this.version = 0; this.hunt = new Hunt(layout); this.foot = footCells(layout);
    // cells sorted by bearing from the lighthouse, so a beam of the lighthouse finds its cells at once
    this.ring = Array.from({ length: 360 }, () => []);
    for (let c = 0; c < C; c++) if (layout.grid.walk[c]) { const dx = layout.cellX(c) - layout.TOWER.x, dz = layout.cellZ(c) - layout.TOWER.z; if (Math.hypot(dx, dz) < HORDE.beamRange) this.ring[Math.floor((Math.atan2(dx, dz) + Math.PI) / (Math.PI * 2) * 360) % 360].push(c); }
  }
  reroute(dark, broken = null, heaps = null) {
    this.route = buildFlow(this.L, dark, this.route, broken, heaps); this.flow = this.route.flow; this.version++;
    for (let i = 0; i < dark.length; i++) this.zoneMul[i] = dark[i] ? HORDE.dark : 1;
  }
  /** Whoever stands in a beam that has come to rest is slow until that step. */
  light(beams, until) {
    const deg = a => Math.floor((a + Math.PI) / (Math.PI * 2) * 360), w = Math.round(HORDE.beamHalf / Math.PI * 180);
    for (const b of beams) if (b.on) for (let k = deg(b.a) - w; k <= deg(b.a) + w; k++) for (const c of this.ring[(k % 360 + 360) % 360]) this.slowT[c] = until;
  }
  around(x, z, r, fn) {
    const { N } = this, H = N * 2, mid = H - 2, i0 = Math.max(0, Math.floor((x - r + H) / 4)), i1 = Math.min(N - 1, Math.floor((x + r + H) / 4)), j0 = Math.max(0, Math.floor((z - r + H) / 4)), j1 = Math.min(N - 1, Math.floor((z + r + H) / 4));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(i * 4 - mid - x, j * 4 - mid - z); if (d < r + 2) fn(j * N + i, d); }
  }
  at(x, z) { const c = this.L.cellOf(x, z); return c < 0 ? 0 : this.walkers[c] + this.runners[c]; }
  /** ok(cell): leave out those one cannot see. */
  count(x, z, r, ok = null) { let s = 0; this.around(x, z, r, (c, d) => { if (!ok || ok(c)) s += (this.walkers[c] + this.runners[c]) * Math.min(1, (r + 2 - d) / 4); }); return s; }

  step(tick) {
    const { walkers: W, runners: R, shut, slowT, zoneMul, N } = this, { order, nb, wt, side } = this.route, zone = this.L.grid.zone, out = this.L.grid.outside, slow = this.L.ground?.heaps.length ? this.L.slow : null, cap = HORDE.cap, { cells, next, walkers: hw, runners: hr } = this.hunt, pace = c => { let m = out[c] ? HORDE.dark * this.ebb : zoneMul[zone[c]]; if (slowT[c] >= tick) m *= HORDE.beam; return slow ? m * slow[c] : m; };
    const fw = HORDE.walker * this.haste * DT / 4, fr = HORDE.runner * this.haste * DT / 4;
    for (let o = 0; o < order.length; o++) {                           // front first, so a moving column does not jam on itself
      const c = order[o], w = W[c] * (1 - hw[c]), r = R[c] * (1 - hr[c]); if (w + r < 1e-4) continue; const m = pace(c);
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
    const q = HORDE.hunt.pace; for (const c of cells) {                // and those who are after somebody, the nearest first
      const t = next[c]; if (t < 0 || shut[t]) continue; const room = cap - W[t] - R[t], m = pace(c) * q * 4 / Math.hypot((c % N - t % N) * 4, (((c / N) | 0) - ((t / N) | 0)) * 4), mw = W[c] * hw[c] * fw * m, mr = R[c] * hr[c] * fr * m; if (room <= 0 || mw + mr <= 0) continue;
      const k = Math.min(1, room / (mw + mr)); W[c] -= mw * k; R[c] -= mr * k; W[t] += mw * k; R[t] += mr * k;
    }
  }
  /** Take up to n bodies out of a circle, spread by density. Returns the number killed. ok(cell): leave out what the weapon cannot get to. */
  cull(x, z, r, n, ok = null) {
    const { walkers: W, runners: R } = this; CELLS.length = 0; let avail = 0;
    this.around(x, z, r, (c, d) => { const s = W[c] + R[c]; if (s <= 0 || (ok && !ok(c))) return; const a = s * Math.min(1, (r + 2 - d) / 4); avail += a; CELLS.push(c, a); });
    return this.take(avail, n, HORDE.share);
  }
  /**
   * Everybody inside is dead: explosions, the path of a shell, the rows a canister reaches. No number, no share, no toll. shapes: { x, z, r } circles, { x, z, dx, dz, len, half } strips,
   * { c } whole cells. The ground is taken in patches of one square metre, 16 to a cell, and a patch belongs to a shape when its middle does. So a cell that lies inside is empty
   * afterwards, and at the rim a cell keeps exactly the share of its people that stands outside. Shapes may overlap: the first one that covers a patch has its dead. Returns the dead of each shape.
   */
  wipe(shapes) {
    const { walkers: W, runners: R, cover, N } = this, H = N * 2, mid = H - 0.5, dead = [], seen = SEEN; seen.length = 0; gen++;
    for (const o of shapes) {
      let n = 0; const i = o.c % N * 4, j = Math.floor(o.c / N) * 4, reach = o.r ?? o.len / 2 + o.half, mx = o.r === undefined ? o.x + o.dx * o.len / 2 : o.x, mz = o.r === undefined ? o.z + o.dz * o.len / 2 : o.z, cell = o.c !== undefined;
      const u0 = cell ? i : Math.max(0, Math.floor(mx - reach + H)), u1 = cell ? i + 3 : Math.min(4 * N - 1, Math.floor(mx + reach + H)), v0 = cell ? j : Math.max(0, Math.floor(mz - reach + H)), v1 = cell ? j + 3 : Math.min(4 * N - 1, Math.floor(mz + reach + H));
      for (let v = v0; v <= v1; v++) for (let u = u0; u <= u1; u++) {
        if (!cell) { const x = u - mid - o.x, z = v - mid - o.z; if (o.r !== undefined ? x * x + z * z > o.r * o.r : x * o.dx + z * o.dz < 0 || x * o.dx + z * o.dz > o.len || Math.abs(x * o.dz - z * o.dx) > o.half) continue; }
        const k = v * 4 * N + u; if (PATCH[k] === gen) continue; PATCH[k] = gen; const c = (v >> 2) * N + (u >> 2), s = W[c] + R[c]; if (s <= 0) continue; if (!cover[c]) seen.push(c); cover[c] += 1 / 16; n += s / 16;
      } dead.push(n);
    }
    for (const c of seen) { const s = W[c] + R[c], left = s * (1 - cover[c]), f = left < 0.05 ? 0 : 1 - cover[c]; cover[c] = 0; if (!f) dead[dead.length - 1] += left; W[c] *= f; R[c] *= f; } return dead;
  }
  /** The front row: a band across the way of a bullet that came to x, z along dx, dz and was stopped by cell c. That cell counts in full, so it can always be cleared. */
  row(c, x, z, dx, dz, depth, half, n) {
    let avail = this.mass(x + dx * depth / 2 - dz * half, z + dz * depth / 2 + dx * half, dz, -dx, half * 2, depth / 2); const all = this.walkers[c] + this.runners[c];
    let k = 0; while (k < CELLS.length && CELLS[k] !== c) k += 2; if (k < CELLS.length) { avail += all - CELLS[k + 1]; CELLS[k + 1] = all; } else { CELLS.push(c, all); avail += all; }
    return this.take(avail, n, HORDE.share);
  }
  /** Bodies in a strip from x, z along the unit vector dx, dz for len metres, half metres to each side; leaves them in the list that take() works on. Walks it in patches of one square metre. ok(cell): leave out those one cannot see. */
  mass(x, z, dx, dz, len, half, ok = null) {
    const { walkers: W, runners: R, cover } = this, w = Math.max(1, Math.round(half * 2)), seen = SEEN; seen.length = 0; CELLS.length = 0;
    for (let d = 0.5; d < len; d++) for (let k = 0; k < w; k++) { const s = k - (w - 1) / 2, c = this.L.cellOf(x + dx * d - dz * s, z + dz * d + dx * s); if (c < 0) continue; if (!cover[c]) seen.push(c); cover[c] += 1 / 16; }
    let avail = 0; for (const c of seen) { const a = (W[c] + R[c]) * Math.min(1, cover[c]); cover[c] = 0; if (a > 0 && (!ok || ok(c))) { avail += a; CELLS.push(c, a); } } return avail;
  }
  take(avail, n, share) {
    const { walkers: W, runners: R, toll } = this, cells = CELLS; if (avail <= 0 || n <= 0) return 0; const q = Math.min(1, n / avail, Math.max(share, 1.2 / avail)); let dead = 0;
    for (let k = 0; k < cells.length; k += 2) {
      const c = cells[k], s = W[c] + R[c]; let a = Math.min(s, cells[k + 1] * q * toll); if (s - a < 0.05) a = s;       // no crumbs of a body left behind
      const f = 1 - a / s; W[c] *= f; R[c] *= f; dead += s - (W[c] + R[c]);
    }
    return dead;
  }
  total() { let s = 0; for (let c = 0; c < this.C; c++) s += this.walkers[c] + this.runners[c]; return s; }
}
const CELLS = [], SEEN = []; let PATCH = new Uint32Array(0), gen = 0;
