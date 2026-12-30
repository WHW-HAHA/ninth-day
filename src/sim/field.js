// The horde: a density field pushed down a distance field. Cost depends on occupied cells, never on head count.
import { HORDE, LINES, DT, UNITS } from '../shared/constants.js';

const STEP = [[1, 0, 10], [-1, 0, 10], [0, 1, 10], [0, -1, 10], [1, 1, 14], [1, -1, 14], [-1, 1, 14], [-1, -1, 14]];
export const UNIT = 0.4;                                               // metres per distance unit
const FAR = 0xffff;

/** Integer Dijkstra with buckets, a piece at a time if need be: start(), then run() until it says it is done. Fills dist; order[0..n) are the cells in settling order. One Flood does one search at a time. */
class Flood {
  constructor() { this.head = new Int32Array(FAR + 1); this.tail = new Int32Array(FAR + 1); this.entry = new Int32Array(1 << 15); this.after = new Int32Array(1 << 15); this.order = new Int32Array(0); this.n = 0; }
  /** seeds: [[cell, startDistance]]. cost: tenths of the usual price of a cell (10: open street), for rubble (src/sim/ruin.js). mask and cost must stay as they are until it is done. */
  start(mask, seeds, dist, cost = null) {
    this.mask = mask; this.dist = dist; this.cost = cost; dist.fill(FAR); this.head.fill(-1); this.free = this.top = this.d = this.n = 0; this.at = -2; if (this.order.length < mask.length) this.order = new Int32Array(mask.length);
    for (const [c, d] of seeds) if (d < dist[c]) { dist[c] = d; this.put(d, c); }
  }
  put(d, c) { const { head, tail } = this; if (this.free === this.entry.length) this.grow(); const f = this.free++; this.entry[f] = c; this.after[f] = -1; if (head[d] < 0) head[d] = f; else this.after[tail[d]] = f; tail[d] = f; if (d > this.top) this.top = d; }
  grow() { const n = this.entry.length * 2, e = new Int32Array(n), f = new Int32Array(n); e.set(this.entry); f.set(this.after); this.entry = e; this.after = f; }
  /** Settles so many cells more. Returns true when there are none left. */
  run(most = 1e9) {
    const { mask, dist, cost, head, tail, order } = this, N = Math.sqrt(mask.length), end = this.n + most; let { n, d, at: o, entry, after, free, top } = this;       // at: where in the bucket it stopped; -2 at the start of one
    for (; d <= top; d++, o = -2) for (o = o === -2 ? head[d] : o; o >= 0; o = after[o]) {        // a bucket for each distance, first come first served
      if (n >= end) { this.n = n; this.d = d; this.at = o; this.free = free; this.top = top; return false; }
      const c = entry[o]; if (dist[c] !== d) continue; order[n++] = c; const i = c % N, j = (c / N) | 0, rim = i === 0 || j === 0 || i === N - 1 || j === N - 1, mine = cost ? cost[c] : 0;
      let open = 0;                                                    // which of the four straight neighbours can be walked on: no squeezing past corners
      for (let k = 0; k < 8; k++) {
        if (k > 3 && (open & PAST[k]) !== PAST[k]) continue; if (rim && (i + DX[k] < 0 || j + DZ[k] < 0 || i + DX[k] >= N || j + DZ[k] >= N)) continue;
        const t = c + DZ[k] * N + DX[k]; if (!mask[t]) continue; if (k < 4) open |= 1 << k;
        const w = k < 4 ? 10 : 14, e = cost ? d + ((w * (mine + cost[t]) / 20 + 0.5) | 0) : d + w; if (e >= dist[t]) continue;
        dist[t] = e; if (free === entry.length) { this.grow(); entry = this.entry; after = this.after; }
        entry[free] = t; after[free] = -1; if (head[e] < 0) head[e] = free; else after[tail[e]] = free; tail[e] = free++; if (e > top) top = e;
      }
    }
    this.n = n; this.d = d; this.at = -2; this.free = free; this.top = top; return true;
  }
}
/** The whole of it at once. */
export function spread(mask, seeds, dist, cost = null) { ONCE.start(mask, seeds, dist, cost); ONCE.run(); return ONCE; }
const CUBE = [10, 14].map(w => Float64Array.from({ length: 1024 }, (_, v) => (v / w) ** 3)), BEST = new Float64Array(3), TO = new Int32Array(3), WAY = new Uint8Array(3);
const PAST = [0, 0, 0, 0, 5, 9, 6, 10];                               // the two straight neighbours a diagonal step goes between
const DX = Int8Array.from(STEP, o => o[0]), DZ = Int8Array.from(STEP, o => o[1]), ONCE = new Flood();
/** Distance fields by goal, `most` of them and no more: the one nobody has asked for the longest gives its array to the next. So whoever gets one uses it at once and does not keep it. */
export class Ways {
  constructor(most) { this.most = most; this.map = new Map(); this.free = []; }
  /** The one kept for this key, { d, age }, or undefined. */
  get(key) { const { map } = this, o = map.get(key); if (o) { map.delete(key); map.set(key, o); } return o; }
  /** One to fill for a key that has none yet; what is in it is of no use. C: cells of the map. */
  add(key, C) { const { map } = this; let o = this.free.pop(); if (!o) if (map.size < this.most) o = { d: new Uint16Array(C), age: 0 }; else { const k = map.keys().next().value; o = map.get(k); map.delete(k); } map.set(key, o); return o; }
  clear() { this.free.push(...this.map.values()); this.map.clear(); }
}
/** What a map gives once and for all, worked out when first asked for and kept as long as the map: a process may run matches in several cities. */
const KEEP = new WeakMap(), keep = layout => { let k = KEEP.get(layout); if (!k) KEEP.set(layout, k = { seeds: null, tower: null, roads: null, nav: new Ways(64), air: new Ways(48), relays: null }); return k; };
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
/** Distance to a point for vehicles, to the 4 m cell; the 64 asked for last are kept. (Not rounded to 16 m like the flyers': on the ground the way would then end behind a corner, where one goal in twelve cannot be reached any more.) */
export function navField(layout, x, z, kind = 'anvil') {
  const way = layout.way?.(x, z, kind); if (way) return way; layout = layout.base ?? layout;      // round the rubble, once there is some
  const { nav } = keep(layout), C = layout.grid.walk.length, key = layout.cellOf(x, z); let o = nav.get(key);
  if (!o) {
    let c = key, best = Infinity;
    if (!layout.grid.nav[c]) for (let k = 0; k < C; k++) if (layout.grid.nav[k]) { const e = Math.hypot(layout.cellX(k) - layout.cellX(key), layout.cellZ(k) - layout.cellZ(key)); if (e < best) { best = e; c = k; } }      // from the cell, not the exact point: the cache outlives the match
    o = nav.add(key, C); spread(layout.grid.nav, [[c, 0]], o.d);
  }
  return o.d;
}
/** The same for flyers, on maps where some houses stand higher than they fly: distance to the nearest open sky to x, z. The latest 48 are kept, for flyers go everywhere. */
export function airField(layout, x, z) {
  layout = layout.base ?? layout; const k = keep(layout), C = layout.grid.walk.length, { cellX, cellZ } = layout; if (!k.sky) { k.sky = new Uint8Array(C); for (let c = 0; c < C; c++) k.sky[c] = layout.airFree(cellX(c), cellZ(c), UNITS.owl.sky[0] + 1) ? 1 : 0; }
  let key = layout.cellOf(x, z); if (key < 0) return null; if (!k.sky[key]) { let best = Infinity, at = -1; for (let c = 0; c < C; c++) if (k.sky[c]) { const e = Math.hypot(cellX(c) - x, cellZ(c) - z); if (e < best) { best = e; at = c; } } key = at; }
  let o = k.air.get(key); if (!o) { o = k.air.add(key, C); spread(k.sky, [[key, 0]], o.d); } return o.d;
}
export function relayCells(layout) {                                   // the walkable cell nearest to each relay box
  return layout.zones.map(o => { let best = 1e9, at = 0; for (let c = 0; c < layout.grid.walk.length; c++) if (layout.grid.walk[c]) { const e = Math.hypot(layout.cellX(c) - o.relay[0], layout.cellZ(c) - o.relay[1]); if (e < best) { best = e; at = c; } } return at; });
}

/**
 * Where the horde goes, given which zones are dark. Pure function of `dark` (array of booleans, one per zone),
 * so a client can rebuild it instead of downloading it. Returns { dist, order, nb, wt, side, flow }; order: the cells, nearest first.
 * The barricades of the outer line are not in here: the way is the same, it is just shut. broken: how those further in stand (innerDown in lines.js), on maps that have some: a breach close by is worth a detour. heaps: cells of streets a squad has blocked.
 */
export function buildFlow(layout, dark, out = null, broken = null, heaps = null) {
  const C = layout.grid.walk.length; out ??= table(C); const ask = asked(layout, dark, broken, heaps, out.ask ??= { cost: new Uint8Array(C) }), { order, n } = spread(layout.grid.walk, ask.seeds, out.dist, ask.priced ? ask.cost : null);
  blank(out); out.order = order.slice(0, n); slopes(layout.grid.walk, out, 0, n); return out;
}
const table = C => ({ dist: new Uint16Array(C), order: [], nb: new Int32Array(C * 3), wt: new Float32Array(C * 3), side: new Int32Array(C * 2), flow: new Int8Array(C * 2) });
const blank = o => { o.nb.fill(-1); o.wt.fill(0); o.side.fill(-1); o.flow.fill(0); };
/** All that a search starts from, besides the ground itself: where the horde wants to get to, and what the cells cost. Into `to`: { seeds, cost, priced (are there any prices) }. */
function asked(layout, dark, broken, heaps, to) {
  const kept = foot(layout), T = kept.tower, relays = kept.relays ??= relayCells(layout.base ?? layout), seeds = to.seeds = [...kept.seeds], { cost } = to; layout.zones.forEach((o, i) => { if (!dark[i] && o.ring < 2) seeds.push([relays[i], Math.round(T[relays[i]] * HORDE.lure)]); });
  const base = layout.ground?.age ? layout.heavy : null; to.priced = !!(base || layout.lines || heaps); if (!to.priced) return to; if (base) cost.set(base); else cost.fill(10);
  if (layout.lines) for (let i = layout.outer; i < layout.GATES.length; i++) { const v = broken?.[i - layout.outer] ?? 0; if (v !== 1) for (const c of layout.gateCells[i].wall) cost[c] = v ? LINES.firm : LINES.detour; if (v === 2) for (const c of layout.gateCells[i].front) cost[c] = LINES.firm; }
  if (heaps) for (const c of heaps) cost[c] = LINES.detour; return to;
}
/** The second half: which way is down, for the cells order[from..to). Any order, any pieces: each cell looks at nothing but dist. */
function slopes(walk, out, from, to) {
  const { dist, nb, wt, side, flow, order } = out, N = Math.sqrt(walk.length);
  for (let o = from; o < to; o++) {
    const c = order[o], i = c % N, j = (c / N) | 0, d = dist[c]; let ns = 0, m = 0;                            // the three steepest ways down, the steepest first
    for (let k = 0; k < 8; k++) {
      const dx = DX[k], dz = DZ[k], x = i + dx, z = j + dz; if (x < 0 || z < 0 || x >= N || z >= N) continue; const t = z * N + x, w = k < 4 ? 10 : 14;
      if (!walk[t] || (k > 3 && (!walk[c + dx] || !walk[c + dz * N]))) continue;
      if (dist[t] < d) { const s = (d - dist[t]) / w; let q = m; while (q > 0 && (s > BEST[q - 1] || (s === BEST[q - 1] && t < TO[q - 1]))) q--; if (q > 2) continue; if (m < 3) m++; for (let r = m - 1; r > q; r--) { BEST[r] = BEST[r - 1]; TO[r] = TO[r - 1]; WAY[r] = WAY[r - 1]; } BEST[q] = s; TO[q] = t; WAY[q] = k; }
      else if (k < 4 && dist[t] <= d + 10 && ns < 2) side[c * 2 + ns++] = t;
    }
    let sum = 0, fx = 0, fz = 0; for (let k = 0; k < m; k++) { const v = d - dist[TO[k]], u = WAY[k] < 4 ? 0 : 1; BEST[k] = v < 1024 ? CUBE[u][v] : BEST[k] ** 3; sum += BEST[k]; }               // cubed: mostly downhill, a little to the sides
    for (let k = 0; k < m; k++) { const h = WAY[k], w = h < 4 ? 10 : 14, q = BEST[k] / sum; nb[c * 3 + k] = TO[k]; wt[c * 3 + k] = q * 10 / w; fx += DX[h] * q * 10 / w; fz += DZ[h] * q * 10 / w; }
    const l = Math.sqrt(fx * fx + fz * fz); if (l > 0) { flow[c * 2] = Math.round(fx / l * 127); flow[c * 2 + 1] = Math.round(fz / l * 127); }
  }
}
/** Cells a step that a search for a new way goes through, counted twice: once to find how far they are, once for the slope. By number and never by the clock, so that every machine has the new way at the same step. */
const PIECE = 5000;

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
    this.toll = this.lull = 1; this.spent = 0; this.home = Uint8Array.from({ length: C }, (_, c) => (layout.ours(layout.cellX(c), layout.cellZ(c), 0) && !layout.grid.outside[c] ? 1 : 0));       // hits take `toll` times as many, and inside the wall `lull` times as many again (GD-047); spent: of what was fired, how much the last take() has used up
    this.ebb = 1; this.haste = 1; this.zoneMul = new Float32Array(258).fill(HORDE.dark); this.route = this.spare = this.job = this.later = null; this.asks = []; this.flood = new Flood(); this.laid = false; this.version = 0; this.hunt = new Hunt(layout); this.foot = footCells(layout);
    // the approach roads are more than half of all the ground with people on it and nobody looks at them closely, so there every gate has its turn in every second step only, and they go twice as far in it: 256 and 257 in the table of step()
    this.turn = new Uint8Array(C); layout.gateCells.slice(0, layout.outer ?? layout.GATES.length).forEach((g, i) => { for (const c of g.approach) this.turn[c] = i & 1; });
    // cells sorted by bearing from the lighthouse, so a beam of the lighthouse finds its cells at once
    this.ring = Array.from({ length: 360 }, () => []);
    for (let c = 0; c < C; c++) if (layout.grid.walk[c]) { const dx = layout.cellX(c) - layout.TOWER.x, dz = layout.cellZ(c) - layout.TOWER.z; if (Math.hypot(dx, dz) < HORDE.beamRange) this.ring[Math.floor((Math.atan2(dx, dz) + Math.PI) / (Math.PI * 2) * 360) % 360].push(c); }
  }
  /**
   * The horde looks for its way anew. The first time at once; later on a piece in every step() (PIECE cells), and until it is there everybody goes on by the old one: `route`, `flow` and `version` change together, a few steps later, and `laid` says so once
   * (whoever keeps more in the same table writes it in then: sea.js). Asked again meanwhile it finishes first what it is at and then does the latest that was asked. finish(): all of it now, for tests and tools.
   */
  reroute(dark, broken = null, heaps = null) {
    for (let i = 0; i < dark.length; i++) this.zoneMul[i] = dark[i] ? HORDE.dark : 1; const { C } = this, ask = asked(this.L, dark, broken, heaps, this.asks.pop() ?? { cost: new Uint8Array(C), walk: new Uint8Array(C) }); ask.walk.set(this.L.grid.walk);       // houses go on falling while it looks
    if (this.later) this.asks.push(this.later); this.later = ask; if (!this.route) this.finish();
  }
  finish() { while (this.job || this.later) this.#seek(1e9); }
  /** `cells` more of the search under way. */
  #seek(cells) {
    if (!this.job) { const o = this.spare ??= { ...table(this.C), go: new Int32Array(0), share: new Float32Array(0) }; this.job = this.later; this.later = null; blank(o); this.flood.start(this.job.walk, this.job.seeds, o.dist, this.job.priced ? this.job.cost : null); this.done = -1; }
    const o = this.spare, { flood, job } = this; if (this.done < 0) { const n = flood.n; if (!flood.run(cells)) return; cells -= flood.n - n; this.done = 0; o.order = flood.order.slice(0, flood.n); }
    const n = o.order.length, to = Math.min(n, this.done + Math.max(0, cells)); slopes(job.walk, o, this.done, to); this.#line(o, this.done, to); this.done = to; if (to < n) return;
    this.spare = this.route; this.route = o; this.flow = o.flow; this.go = o.go; this.share = o.share; this.version++; this.laid = true; this.asks.push(job); this.job = null;
  }
  /** The same table once more in the order step() goes through it: cell, zone (256 and 257: outside), where to; and the shares. */
  #line(o, from, to) {
    const { order, nb, wt } = o, { turn } = this, { zone, outside } = this.L.grid, n = order.length; if (o.go.length < n * 5) { o.go = new Int32Array(n * 5 + 5000); o.share = new Float32Array(n * 3 + 3000); } const { go, share } = o;
    for (let k = from, q = from * 5, p = from * 3; k < to; k++, q += 5, p += 3) { const c = order[k]; go[q] = c; go[q + 1] = outside[c] ? 256 + turn[c] : zone[c]; for (let i = 0; i < 3; i++) { go[q + 2 + i] = nb[c * 3 + i]; share[p + i] = wt[c * 3 + i]; } }
  }
  /** Whoever stands in a beam that has come to rest is slow until that step. */
  light(beams, until) {
    const deg = a => Math.floor((a + Math.PI) / (Math.PI * 2) * 360), w = Math.round(HORDE.beamHalf / Math.PI * 180);
    for (const b of beams) if (b.on) for (let k = deg(b.a) - w; k <= deg(b.a) + w; k++) for (const c of this.ring[(k % 360 + 360) % 360]) if (this.slowT[c] < until) this.slowT[c] = until;
  }
  around(x, z, r, fn) {
    const { N } = this, H = N * 2, mid = H - 2, i0 = Math.max(0, Math.floor((x - r + H) / 4)), i1 = Math.min(N - 1, Math.floor((x + r + H) / 4)), j0 = Math.max(0, Math.floor((z - r + H) / 4)), j1 = Math.min(N - 1, Math.floor((z + r + H) / 4));
    const far = (r + 2) * (r + 2); for (let j = j0; j <= j1; j++) { const v = j * 4 - mid - z, vv = v * v; for (let i = i0; i <= i1; i++) { const u = i * 4 - mid - x, dd = u * u + vv; if (dd < far) fn(j * N + i, Math.sqrt(dd)); } }
  }
  at(x, z) { const c = this.L.cellOf(x, z); return c < 0 ? 0 : this.walkers[c] + this.runners[c]; }
  /** ok(cell): leave out those one cannot see. */
  count(x, z, r, ok = null) { let s = 0; this.around(x, z, r, (c, d) => { if (!ok || ok(c)) s += (this.walkers[c] + this.runners[c]) * Math.min(1, (r + 2 - d) / 4); }); return s; }

  step(tick) {
    if (this.job || this.later) this.#seek(PIECE); const { walkers: W, runners: R, shut, slowT, zoneMul, N } = this, { order, side } = this.route, zone = this.L.grid.zone, out = this.L.grid.outside, slow = this.L.ground?.heaps.length ? this.L.slow : null, cap = HORDE.cap, { cells, next, walkers: hw, runners: hr } = this.hunt, dark = HORDE.dark * this.ebb, beam = HORDE.beam, pace = c => { let m = out[c] ? dark : zoneMul[zone[c]]; if (slowT[c] >= tick) m *= beam; return slow ? m * slow[c] : m; };
    const fw = HORDE.walker * this.haste * DT / 4, fr = HORDE.runner * this.haste * DT / 4;
    const { go, share } = this, f32 = Math.fround; zoneMul[256 + (tick & 1)] = dark * 2; zoneMul[257 - (tick & 1)] = 0; for (let g = 0, u = 0, l = order.length * 5; g < l; g += 5, u += 3) {        // front first, so a moving column does not jam on itself
      const c = go[g], at = go[g + 1]; let m = zoneMul[at]; if (m === 0) continue; let a = W[c], b = R[c]; if (a + b < 1e-4) continue; const w = a * (1 - hw[c]), r = b * (1 - hr[c]); if (w + r < 1e-4) continue; if (slowT[c] >= tick) m *= beam; if (slow) m *= slow[c];
      const mw0 = w * fw * m, mr0 = r * fr * m; let cw = 0, cr = 0;    // what could not move yet
      for (let k = 0; k < 3; k++) {
        const t = go[g + 2 + k]; if (t < 0) break; const v = share[u + k]; cw += mw0 * v; cr += mr0 * v;
        if (shut[t]) continue; const x = W[t], y = R[t], want = cw + cr, room = cap - x - y; if (room <= 0 || want <= 0) continue;
        const q = room >= want ? 1 : room / want, p = cw * q, s = cr * q, mw = p < a ? p : a, mr = s < b ? s : b;
        a = f32(a - mw); b = f32(b - mr); W[t] = x + mw; R[t] = y + mr; cw -= mw; cr -= mr;       // rounded as if it had been put down and taken up again in between
      }
      W[c] = a; R[c] = b; const left = cw + cr; if (left < 0.01) continue; const n = a + b, ease = at > 255 ? 0.24 : 0.12;
      for (let k = c * 2, e = k + 2; k < e; k++) {                     // jammed: spill sideways into emptier ground
        const t = side[k]; if (t < 0) break; if (shut[t]) continue; const nt = W[t] + R[t], a = Math.min(left * 2, (n - nt) * ease, cap - nt); if (a <= 0) continue;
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
    const { walkers: W, runners: R, toll, lull, home } = this, cells = CELLS; this.spent = 0; if (avail <= 0 || n <= 0) return 0; const q = Math.min(1, n / avail, Math.max(share, 1.2 / avail)); let dead = 0;
    for (let k = 0; k < cells.length; k += 2) {
      const c = cells[k], s = W[c] + R[c], t = home[c] ? toll * lull : toll; let a = Math.min(s, cells[k + 1] * q * t); if (s - a < 0.05) a = s;       // no crumbs of a body left behind
      const f = 1 - a / s; W[c] *= f; R[c] *= f; const d = s - (W[c] + R[c]); dead += d; this.spent += d / t;
    }
    return dead;
  }
  total() { let s = 0; for (let c = 0; c < this.C; c++) s += this.walkers[c] + this.runners[c]; return s; }
}
const CELLS = [], SEEN = []; let PATCH = new Uint32Array(0), gen = 0;
