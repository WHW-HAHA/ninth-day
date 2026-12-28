// Buildings that break: the rules, and nothing but the rules (GDD C.27). No three.js, no DOM, no Math.random, and only arithmetic that every browser rounds alike
// (+ - * / and Math.sqrt; no sin or cos), so a server and thirty pages that are told the same collapses end up with the same rubble to the decimetre.
//
// A house is cut into bays of about 6 x 6 m on the 3 m window grid. A bay is a stack: `left` floors still stand, and everything above a floor that gives way comes down with it, so nothing can hang in the air.
// Rubble is a whole number of decimetres in each 4 m cell of layout.grid. One unit is one decimetre in one cell, 1.6 cubic metres; units are never made or lost except by a collapse and by feet and tracks (`books`).
import { layout as L } from '../shared/layout.js';

const N = L.grid.n, C = N * N, { floor, min, max, round, sqrt, abs, ceil } = Math;
export const FLOOR = L.FLOOR_H, UNIT = 1.6, DT = 0.1;                 // metres a floor, cubic metres a unit, seconds a tick
export const RUIN = {
  share: 0.3,                                                        // of the volume that comes down is solid
  warn: 6,                                                           // ticks of cracks and trickling dust before anything moves
  slope: 28,                                                         // decimetres of difference two neighbouring cells can hold: 35 degrees over 4 m
  tough: [55, 13],                                                   // a floor takes this much, plus so much for every floor resting on it
  stay: 0.42, top: 0.15,                                             // share of a bay that drops where it stood, and share that is left lying on a stump
  out: [2, 8],                                                       // how far from the wall the rest lands
  lean: 1 / 3, off: 0.2,                                             // a house gives up when this share of its feet is gone and its weight is so far off centre; or half its feet in any case
};
/** dmg: at the point; r: how far it still reaches into the structure, metres (not the radius in which it kills); hole: also knocks one piece out of the wall. */
export const WEAPON = {
  shell: { dmg: 75, r: 2.5, hole: true }, rocket: { dmg: 62, r: 4.5, hole: true }, bomb: { dmg: 58, r: 4, hole: true }, bazooka: { dmg: 40, r: 1.2, hole: true }, boss: { dmg: 120, r: 5, hole: true },
};
/** Sixteen compass directions, written out because sin and cos differ in the last digit between browsers. */
export const DIR = [[1, 0], [0.9239, 0.3827], [0.7071, 0.7071], [0.3827, 0.9239], [0, 1], [-0.3827, 0.9239], [-0.7071, 0.7071], [-0.9239, 0.3827], [-1, 0], [-0.9239, -0.3827], [-0.7071, -0.7071], [-0.3827, -0.9239], [0, -1], [0.3827, -0.9239], [0.7071, -0.7071], [0.9239, -0.3827]];
export function dirOf(x, z) { let b = 0, best = -1e9; for (let i = 0; i < 16; i++) { const d = x * DIR[i][0] + z * DIR[i][1]; if (d > best + 1e-6) { best = d; b = i; } } return b; }
const SIDE = [[1, 0], [-1, 0], [0, 1], [0, -1]];                      // +x, -x, +z, -z

/* ---------------- the plan: the same for every match ---------------- */
/** Cuts a length into 6 m pieces; an odd 3 m goes to the middle one. */
function cuts(a, b) { const n = max(1, floor((b - a) / 6)), wide = (b - a) % 6 ? n >> 1 : -1, o = [a]; for (let i = 0; i < n; i++) o.push(o[i] + (i === wide ? 9 : 6)); return o; }
export const houses = [], bays = [];                                  // houses: { b: building, nx, nz, first, count }; bays: { id, house, i, j, x0, x1, z0, z1, floors, area, nb: [bay or -1 on each side] }
export const houseOf = new Int16Array(L.buildings.length).fill(-1), cellBay = new Int16Array(C).fill(-1), open = new Uint8Array(C);   // cellBay: the bay under the middle of a cell. open: rubble may lie here
for (const b of L.buildings) {
  if (b.kind !== 'house') continue; const xs = cuts(b.x0, b.x1), zs = cuts(b.z0, b.z1), nx = xs.length - 1, nz = zs.length - 1, h = { id: houses.length, b, nx, nz, first: bays.length, count: nx * nz, cx: (b.x0 + b.x1) / 2, cz: (b.z0 + b.z1) / 2 }; houseOf[b.id] = h.id; houses.push(h);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const at = (p, q) => (p < 0 || q < 0 || p >= nx || q >= nz ? -1 : h.first + q * nx + p); bays.push({ id: bays.length, house: h.id, i, j, x0: xs[i], x1: xs[i + 1], z0: zs[j], z1: zs[j + 1], floors: b.floors, area: (xs[i + 1] - xs[i]) * (zs[j + 1] - zs[j]), nb: [at(i + 1, j), at(i - 1, j), at(i, j + 1), at(i, j - 1)] }); }
}
export const BAYS = bays.length;
{
  const solid = L.buildings.filter(b => b.kind !== 'house');
  for (let c = 0; c < C; c++) { const x = L.cellX(c), z = L.cellZ(c), [dx, dz] = [x - L.TOWER.x, z - L.TOWER.z];
    open[c] = abs(x) < 208 && z > -208 && z < 116 && sqrt(dx * dx + dz * dz) > L.TOWER.r + 3 && !solid.some(b => x > b.x0 - 1 && x < b.x1 + 1 && z > b.z0 - 1 && z < b.z1 + 1) ? 1 : 0; }
  for (const b of bays) for (let c = 0; c < C; c++) { const x = L.cellX(c), z = L.cellZ(c); if (x >= b.x0 && x < b.x1 && z >= b.z0 && z < b.z1) cellBay[c] = b.id; }
}
/** Cells by distance, for finding the nearest free place. */
const RINGS = []; for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) RINGS.push([i, j, i * i + j * j]); RINGS.sort((a, b) => a[2] - b[2] || a[1] - b[1] || a[0] - b[0]);
const NB8 = [1, -1, N, -N, N + 1, N - 1, -N + 1, -N - 1];
export const tough = (b, k) => RUIN.tough[0] + RUIN.tough[1] * (b.floors - k);

/* ---------------- a small stream of random numbers that belongs to one collapse ---------------- */
let rs = 0; const seed = (a, b, c) => { rs = Math.imul(a ^ 0x9E3779B9, 0x85EBCA6B) ^ Math.imul(b + 0x7F4A7C15, 0xC2B2AE35) ^ Math.imul(c + 1, 0x27D4EB2F); rnd(); };
function rnd() { rs = (rs + 0x6D2B79F5) | 0; let t = Math.imul(rs ^ (rs >>> 15), 1 | rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }

/**
 * One match's worth of damage.
 * Server: hit() and step() every tick; what has to be sent collects in `news`. Page: apply(news) and step() with the same tick. Both call `on(event)` as things happen:
 *   { t: 'warn', bay, to, tick, dir, by }   the bay will drop to `to` floors at `tick`
 *   { t: 'fall', bay, from, to, tick, dir, by }   now
 *   { t: 'land', cell, units, tick, by, bay }   so much hits the ground here: whoever stands in this cell is under it
 *   { t: 'hurt', bay }   wear or a hole changed
 */
export class Ruin {
  constructor(on = null) { this.on = on; this.left = new Uint8Array(BAYS); this.wear = new Uint8Array(BAYS); this.hole = new Uint8Array(BAYS); this.spot = new Uint8Array(BAYS); this.held = new Uint16Array(BAYS); this.doom = new Uint8Array(BAYS); this.gone = new Uint8Array(houses.length); this.high = new Uint8Array(C); this.dead = new Uint32Array(C); this.reset(); }
  // left: floors standing. wear: damage to the floor hit last, in halves. hole: floor + 1 of a hole in the wall, with its side in the upper half (0: none). spot: which 3 m piece of that side. held: units lying on a stump.
  // doom: floors it is about to drop to, 255 if none. gone: the house is falling as a whole. high: rubble, decimetres.
  reset() { this.tick = 0; bays.forEach((b, i) => { this.left[i] = b.floors; }); this.wear.fill(0); this.hole.fill(0); this.spot.fill(0); this.held.fill(0); this.doom.fill(255); this.gone.fill(0); this.high.fill(0); this.falls = []; this.drops = []; this.books = { made: 0, worn: 0 }; this.news = []; this.levels = new Set(); this.changed = 0; }
  say(e) { if (this.on) this.on(e); }
  /** Solid for feet and tracks: a wall still stands on it. */
  solid(c) { const b = cellBay[c]; return b >= 0 && this.left[b] > 0; }
  free(c) { return open[c] === 1 && !this.solid(c); }
  /** Rubble in metres. */
  height(c) { return this.high[c] / 10; }

  /* ---------- damage ---------- */
  /** Something of kind w goes off at x, y, z. dx, dz: the way it was flying, if that matters. by: whose it was. Returns how many bays felt it. */
  hit(w, x, y, z, by = 255, dx = 0, dz = 0) {
    const W = WEAPON[w]; let n = 0; if (!W) return 0;
    for (const h of houses) { const b = h.b; if (x < b.x0 - W.r || x > b.x1 + W.r || z < b.z0 - W.r || z > b.z1 + W.r) continue;
      let best = -1, near = 1e9; for (let i = h.first; i < h.first + h.count; i++) { const q = bays[i], ex = max(q.x0 - x, 0, x - q.x1), ez = max(q.z0 - z, 0, z - q.z1), d = sqrt(ex * ex + ez * ez); if (this.left[i] > 0 && d < near) { near = d; best = i; } }
      for (let i = h.first; i < h.first + h.count; i++) {
        if (!this.left[i]) continue; const q = bays[i], ex = max(q.x0 - x, 0, x - q.x1), ez = max(q.z0 - z, 0, z - q.z1), ey = max(0, y - this.left[i] * FLOOR), d = sqrt(ex * ex + ez * ez + ey * ey); if (d >= W.r) continue;
        const k = min(this.left[i] - 1, max(0, floor(y / FLOOR))), full = i === best ? 1 : 0.55, dmg = round(W.dmg * full * (d < 0.8 ? 1 : 1 - (d - 0.8) / W.r)); if (dmg > 0) { n++; this.hurt(q, k, dmg, by, x, z, dx, dz, W.hole && i === best); }
      } }
    return n;
  }
  hurt(b, k, dmg, by, x, z, dx, dz, hole) {
    const i = b.id; if (this.doom[i] !== 255 && this.doom[i] <= k) return; const w = this.wear[i] * 2 + dmg;
    // it comes down towards the side that was hit
    const ox = x - (b.x0 + b.x1) / 2, oz = z - (b.z0 + b.z1) / 2;
    if (w >= tough(b, k)) { this.drop(b, k, this.tick + RUIN.warn, dirOf(ox - dx * 2, oz - dz * 2), by); return; }
    this.wear[i] = min(255, round(w / 2));
    if (hole) { let s = -1, m = 1e9; for (let q = 0; q < 4; q++) { if (b.nb[q] >= 0) continue; const e = [abs(x - b.x1), abs(x - b.x0), abs(z - b.z1), abs(z - b.z0)][q]; if (e < m) { m = e; s = q; } }
      if (s >= 0 && m < 3) { const lo = s < 2 ? b.z0 : b.x0, len = (s < 2 ? b.z1 : b.x1) - lo, v = s < 2 ? z : x; this.hole[i] = (k + 1) | s << 4; this.spot[i] = min(floor(len / 3) - 1, max(0, floor((v - lo) / 3))); } }
    this.news.push({ t: 'hurt', bay: i, wear: this.wear[i], hole: this.hole[i], spot: this.spot[i] }); this.say({ t: 'hurt', bay: i });
  }
  /** Bay b comes down to k floors at the given tick. */
  drop(b, k, tick, dir, by) { if (this.doom[b.id] !== 255 && this.doom[b.id] <= k || this.left[b.id] <= k) return; this.doom[b.id] = k; const e = { t: 'warn', bay: b.id, to: k, tick, dir, by }; this.falls.push(e); this.news.push(e); this.say(e); }

  /* ---------- time ---------- */
  /** Runs up to and including this tick. follow: on a page, where the server decides what else falls. */
  step(tick = this.tick + 1, follow = false) {
    while (this.tick < tick) { this.tick++;
      if (this.falls.length) for (let i = 0; i < this.falls.length; i++) { const f = this.falls[i]; if (f.tick > this.tick) continue; this.falls.splice(i--, 1); this.fall(f, follow); }
      if (this.drops.length) { let k = 0; const D = this.drops, now = []; for (const d of D) if (d.tick <= this.tick) now.push(d); else D[k++] = d; D.length = k; for (const d of now) this.land(d); }
    }
  }
  fall(f, follow) {
    const b = bays[f.bay], i = b.id, from = this.left[i], to = f.to; if (this.doom[i] === to) this.doom[i] = 255; if (from <= to) return;
    this.left[i] = to; this.wear[i] = 0; if ((this.hole[i] & 15) > to) this.hole[i] = this.spot[i] = 0; this.changed++; this.say({ t: 'fall', bay: i, from, to, tick: this.tick, dir: f.dir, by: f.by });
    /* what comes down, in whole units */
    const made = round(b.area * FLOOR * RUIN.share * (from - to) / UNIT); this.books.made += made; let units = made + this.held[i]; this.held[i] = 0;
    // which sides are lower than what falls
    const [ux, uz] = DIR[f.dir], out = [], pull = []; let sum = 0; for (let s = 0; s < 4; s++) { const n = b.nb[s]; if (n >= 0 && this.left[n] > to) continue; const w = max(0.25, 1 + 1.6 * (SIDE[s][0] * ux + SIDE[s][1] * uz)) * (n >= 0 ? 0.6 : 1); out.push(s); pull.push(w); sum += w; }
    if (!out.length) { this.held[i] = units; if (!follow) this.support(houses[b.house], f.by); return; }          // walled in on all sides: it lies on the floor below
    if (to > 0) { const k = min(round(units * RUIN.top), round(b.area / UNIT)); this.held[i] = k; units -= k; }
    seed(i, to * 16 + from, f.dir); const floors = from - to, lots = max(1, min(units, floors * max(4, round(b.area / 9)))); let done = 0;
    for (let q = 0; q < lots; q++) {
      const u = floor(units * (q + 1) / lots) - done; done += u; if (!u) continue; const y = (to + floors * (q + 0.5) / lots) * FLOOR; let x, z;
      if (to === 0 && rnd() < RUIN.stay) { x = b.x0 + rnd() * (b.x1 - b.x0); z = b.z0 + rnd() * (b.z1 - b.z0); rnd(); }
      else { let r = rnd() * sum, s = 0; while (s < out.length - 1 && (r -= pull[s]) > 0) s++; s = out[s]; const far = RUIN.out[0] + (RUIN.out[1] - RUIN.out[0]) * rnd() * min(1, 0.45 + y / 22), a = rnd() * 1.3 - 0.15; x = s === 0 ? b.x1 + far : s === 1 ? b.x0 - far : b.x0 + a * (b.x1 - b.x0); z = s === 2 ? b.z1 + far : s === 3 ? b.z0 - far : b.z0 + a * (b.z1 - b.z0); }
      const c = this.nearest(x, z); if (c < 0) { this.held[i] += u; continue; }
      const dy = max(0.6, y + FLOOR / 2 - this.high[c] / 10); this.drops.push({ tick: this.tick + max(1, round(sqrt(2 * dy / 9.81) / DT)), cell: c, units: u, by: f.by, bay: i });
    }
    if (to === 0) for (const c of cellsOf(b)) this.settle(c);                                                       // the ground it stood on is open now: heaps beside it may slide in
    if (!follow) this.support(houses[b.house], f.by);
  }
  nearest(x, z) { const c = L.cellOf(x, z), i = c % N, j = floor(c / N); for (const [a, b] of RINGS) { const p = i + a, q = j + b; if (p < 0 || q < 0 || p >= N || q >= N) continue; const t = q * N + p; if (this.free(t)) return t; } return -1; }
  land(d) { const c = this.free(d.cell) ? d.cell : this.nearest(L.cellX(d.cell), L.cellZ(d.cell)); this.put(c, d.units); this.changed++; this.say({ t: 'land', cell: c, units: d.units, tick: this.tick, by: d.by, bay: d.bay }); this.settle(c); }
  put(c, u) { while (u > 0) { const k = min(u, 255 - this.high[c]); this.high[c] += k; u -= k; if (u) { this.settle(c); if (this.high[c] === 255) throw new Error('rubble over 25 m'); } } }
  /** Lets a heap slide until no two neighbouring cells differ by more than the slope allows. Whole units, fixed order. */
  settle(c) {
    if (!this.free(c)) return; const H = this.high, Q = queue; let a = 0, z = 0; Q[z++] = c; inQ[c] = 1; for (const d of NB8) if (!inQ[c + d]) { Q[z++ & QM] = c + d; inQ[c + d] = 1; }
    while (a < z) { const p = Q[a++ & QM]; inQ[p] = 0; if (!H[p] || !this.free(p)) continue;
      for (;;) { let to = -1, most = 0; for (let k = 0; k < 8; k++) { const t = p + NB8[k], lim = k < 4 ? RUIN.slope : 40, e = H[p] - H[t] - lim; if (e > most && this.free(t) && (k < 4 || this.free(p + NB8[k === 4 || k === 6 ? 0 : 1]) && this.free(p + NB8[k < 6 ? 2 : 3]))) { most = e; to = t; } }
        if (to < 0) break; const m = (most + 1) >> 1; H[p] -= m; H[to] += m; if (this.treading) { this.levels.add(p); this.levels.add(to); } if (!inQ[to]) { inQ[to] = 1; Q[z++ & QM] = to; } for (const d of NB8) if (H[p + d] > H[p] && !inQ[p + d]) { inQ[p + d] = 1; Q[z++ & QM] = p + d; } } }
  }

  /* ---------- what still holds ---------- */
  eff(i) { return i < 0 ? 0 : min(this.left[i], this.doom[i]); }
  support(h, by) {
    let again = true; while (again) { again = false;
      for (let i = h.first; i < h.first + h.count; i++) { const b = bays[i], e = this.eff(i); if (e <= 2) continue; let had = 0, has = 0, first = 0, second = 0; for (const n of b.nb) { if (n < 0) continue; had++; const v = this.eff(n); if (v >= e - 2) has++; if (v > first) { second = first; first = v; } else if (v > second) second = v; }
        if (had - has < 2 && (has > 0 || had === 0)) continue; const to = max(1, had > 1 ? second + 1 : first + 1); if (to >= e) continue;      // it has lost two of the bays it leaned on: down to one floor above what is left beside it
        let gx = 0, gz = 0; b.nb.forEach((n, s) => { if (n >= 0 && this.eff(n) < e - 2) { gx += SIDE[s][0]; gz += SIDE[s][1]; } }); this.drop(b, to, this.tick + 4, dirOf(gx + 0.01, gz), by); again = true; } }
    if (this.gone[h.id] || h.count < 2) return; const low = max(1, floor(h.b.floors * 0.34)); let area = 0, lost = 0, sx = 0, sz = 0, gx = 0, gz = 0, tall = 0;
    for (let i = h.first; i < h.first + h.count; i++) { const b = bays[i], cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2; area += b.area; if (this.eff(i) <= low - (h.b.floors > 3 ? 0 : 1)) { lost += b.area; gx += cx * b.area; gz += cz * b.area; } else { sx += cx * b.area; sz += cz * b.area; tall = max(tall, this.eff(i)); } }
    if (!lost || tall < 3 || lost >= area) return; const kx = sx / (area - lost), kz = sz / (area - lost), ex = (kx - h.cx) / (h.b.x1 - h.b.x0) * 2, ez = (kz - h.cz) / (h.b.z1 - h.b.z0) * 2, s = lost / area; if (s < 0.5 && !(s >= RUIN.lean - 0.01 && sqrt(ex * ex + ez * ez) >= RUIN.off)) return;
    this.gone[h.id] = 1; const dx = gx / lost - kx, dz = gz / lost - kz, l = sqrt(dx * dx + dz * dz) || 1, dir = dirOf(dx, dz), order = []; let near = -1e9;      // the whole house comes down towards the side that was taken out, that side first
    for (let i = h.first; i < h.first + h.count; i++) if (this.eff(i) > 0) { const b = bays[i], p = (((b.x0 + b.x1) / 2 - h.cx) * dx + ((b.z0 + b.z1) / 2 - h.cz) * dz) / l; near = max(near, p); order.push([p, b]); }
    order.sort((a, b) => b[0] - a[0] || a[1].id - b[1].id); for (const [p, b] of order) this.drop(b, 0, this.tick + RUIN.warn + round((near - p) / 5), dir, by);
  }

  /* ---------- feet, tracks, shovels ---------- */
  /** Wears a heap down by so many decimetres. The server keeps doing this under a crowd or a tank and tells the pages the new height. */
  tread(c, dm = 1) { const k = min(dm, this.high[c]); if (!k) return 0; this.high[c] -= k; this.books.worn += k; this.changed++; this.levels.add(c); for (const d of NB8) if (this.high[c + d] - this.high[c] > RUIN.slope) { this.treading = true; this.settle(c + d); this.treading = false; } return k; }
  total() { let n = 0; for (let c = 0; c < C; c++) n += this.high[c]; for (let i = 0; i < BAYS; i++) n += this.held[i]; for (const d of this.drops) n += d.units; return n; }

  /* ---------- on the wire ---------- */
  /** Everything that has happened since the last call, or null. Encode it once for everybody. */
  takeNews() { const f = [], w = new Map(); for (const e of this.news) if (e.t === 'warn') f.push(e); else w.set(e.bay, e); if (!f.length && !w.size && !this.levels.size) return null;
    const o = new Out(); o.vu(f.length); for (const e of f) o.u16(e.bay).u8(e.to | e.dir << 4).u8(e.tick - this.tick).u8(e.by); o.vu(w.size); for (const e of w.values()) o.u16(e.bay).u8(e.wear).u8(e.hole).u8(e.spot); o.vu(this.levels.size); for (const c of this.levels) o.u16(c).u8(this.high[c]); this.news.length = 0; this.levels.clear(); return o.done(); }
  /** On a page: take over what takeNews() sent. Call it after step(tick) of the same tick. */
  apply(bytes) { const r = new In(bytes); for (let n = r.vu(); n > 0; n--) { const bay = r.u16(), q = r.u8(), t = this.tick + r.u8(), by = r.u8(), e = { t: 'warn', bay, to: q & 15, dir: q >> 4, tick: t, by }; this.doom[bay] = e.to; this.falls.push(e); this.say(e); } for (let n = r.vu(); n > 0; n--) { const i = r.u16(); this.wear[i] = r.u8(); this.hole[i] = r.u8(); this.spot[i] = r.u8(); this.say({ t: 'hurt', bay: i }); } for (let n = r.vu(); n > 0; n--) { const c = r.u16(); this.high[c] = r.u8(); this.changed++; } }
  /** The state in full, for somebody who joins late: bays that are not whole, what is on its way down, and the rubble. */
  snapshot() {
    const o = new Out(); o.vu(this.tick).vu(this.books.made).vu(this.books.worn); let last = -1, n = 0; const touched = i => this.left[i] !== bays[i].floors || this.wear[i] || this.hole[i] || this.held[i] || this.doom[i] !== 255; for (let i = 0; i < BAYS; i++) if (touched(i)) n++; o.vu(n);
    for (let i = 0; i < BAYS; i++) if (touched(i)) { o.vu(i - last - 1); last = i; const more = this.wear[i] || this.hole[i] || this.held[i] || this.doom[i] !== 255; o.u8(this.left[i] | (more ? 16 : 0)); if (more) o.u8(this.wear[i]).u8(this.hole[i]).u8(this.spot[i]).u8(this.doom[i]).vu(this.held[i]); }
    const g = []; this.gone.forEach((v, i) => { if (v) g.push(i); }); o.vu(g.length); for (const i of g) o.u8(i);
    o.vu(this.falls.length); for (const f of this.falls) o.u16(f.bay).u8(f.to | f.dir << 4).vu(f.tick - this.tick).u8(f.by); o.vu(this.drops.length); for (const d of this.drops) o.vu(d.tick - this.tick).u16(d.cell).vu(d.units).u8(d.by).u16(d.bay);
    for (let c = 0; c < C;) { let s = c; while (s < C && !this.high[s]) s++; if (s === C) break; let e = s; while (e < C && this.high[e]) e++; o.vu(s - c + 1).vu(e - s); for (let k = s; k < e; k++) o.u8(this.high[k]); c = e; } o.vu(0); return o.done();
  }
  restore(bytes) {
    const r = new In(bytes), on = this.on; this.on = null; this.reset(); this.tick = r.vu(); this.books.made = r.vu(); this.books.worn = r.vu(); let at = -1; for (let n = r.vu(); n > 0; n--) { at += r.vu() + 1; const q = r.u8(); this.left[at] = q & 15; if (q & 16) { this.wear[at] = r.u8(); this.hole[at] = r.u8(); this.spot[at] = r.u8(); this.doom[at] = r.u8(); this.held[at] = r.vu(); } }
    for (let n = r.vu(); n > 0; n--) this.gone[r.u8()] = 1; for (let n = r.vu(); n > 0; n--) { const bay = r.u16(), q = r.u8(); this.falls.push({ t: 'warn', bay, to: q & 15, dir: q >> 4, tick: this.tick + r.vu(), by: r.u8() }); } for (let n = r.vu(); n > 0; n--) this.drops.push({ tick: this.tick + r.vu(), cell: r.u16(), units: r.vu(), by: r.u8(), bay: r.u16() });
    for (let c = 0;;) { const s = r.vu(); if (!s) break; c += s - 1; for (let n = r.vu(); n > 0; n--) this.high[c++] = r.u8(); } this.on = on; this.changed++; return this;
  }
}
const QM = 65535, queue = new Uint16Array(QM + 1), inQ = new Uint8Array(C + 2 * N), cellList = [];
export function cellsOf(b) { return cellList[b.id] ??= (() => { const o = []; for (let c = 0; c < C; c++) if (cellBay[c] === b.id) o.push(c); return o; })(); }
class Out { constructor() { this.a = []; } u8(v) { this.a.push(v & 255); return this; } u16(v) { this.a.push(v & 255, v >> 8 & 255); return this; } vu(v) { while (v > 127) { this.a.push(v & 127 | 128); v >>>= 7; } this.a.push(v); return this; } done() { return Uint8Array.from(this.a); } }
class In { constructor(b) { this.b = b; this.n = 0; } u8() { return this.b[this.n++]; } u16() { return this.b[this.n++] | this.b[this.n++] << 8; } vu() { let x = 0; for (let s = 0; s < 35; s += 7) { const c = this.u8(); x |= (c & 127) << s; if (c < 128) break; } return x >>> 0; } }

/* ---------------- getting past it ---------------- */
/** How many times longer a cell takes than open street, by height in decimetres; Infinity: cannot. The table of GDD C.27. Below 0.8 m it only slows down, up to 2.5 m it is climbed, above that a detour is worth a lot but the horde and people on foot always can. */
export function pace(kind, dm) {
  if (!dm) return 1; switch (kind) {
    case 'horde': return dm < 8 ? 1 + dm * 0.04 : dm < 25 ? 3.3 : min(9, 6 + (dm - 25) * 0.1);
    case 'wick': return dm < 8 ? 1 + dm * 0.03 : dm < 25 ? 2.5 : min(8, 5 + (dm - 25) * 0.1);
    case 'anvil': return dm < 8 ? 1 + dm * 0.01 : dm < 25 ? 5 : Infinity;
    case 'rain': return dm < 8 ? 1 + dm * 0.04 : Infinity;
    default: return 1; }                                               // whoever flies
}
const VEHICLE = { anvil: true, rain: true };
/** Cost of a cell for a kind of mover. A cell where a house has come down altogether can be crossed like any heap. */
export function cost(ruin, kind, c) { const b = cellBay[c]; if (b >= 0) { if (ruin.left[b] > 0) return Infinity; } else if (!L.grid.walk[c]) return Infinity; else if (VEHICLE[kind] && !L.grid.nav[c] && !beside(ruin, c)) return Infinity; return pace(kind, ruin.high[c]); }
/** A cell next to a wall is too tight for a vehicle unless that wall is gone. */
function beside(ruin, c) { for (const d of NB8) { const b = cellBay[c + d]; if (b >= 0) { if (ruin.left[b] > 0) return false; } else if (!L.grid.walk[c + d]) return false; } return true; }

/**
 * The quickest way to a set of cells, weighed with cost(). Works in slices, so a page can spread one search over several frames: start(), then work(cells) until it returns true. No garbage.
 * dist[c]: tenths of a cell of open street to the nearest seed; next[c]: where to go from c, -1 if there is no way or it is there.
 */
const SX = [1, -1, 0, 0, 1, 1, -1, -1], SZ = [0, 0, 1, -1, 1, -1, 1, -1], B = 512;
export class Way {
  constructor(kind) { this.kind = kind; this.dist = new Int32Array(C).fill(0x7fffffff); this.next = new Int32Array(C).fill(-1); this.D = new Int32Array(C); this.T = new Int32Array(C); this.w = new Float32Array(C); this.head = new Int32Array(B); this.fwd = new Int32Array(C); this.back = new Int32Array(C); this.busy = false; }
  start(ruin, seeds) { this.D.fill(0x7fffffff); this.T.fill(-1); this.head.fill(-1); for (let c = 0; c < C; c++) this.w[c] = cost(ruin, this.kind, c); this.at = 0; this.held = 0; this.busy = true; for (const c of seeds) { this.D[c] = 0; this.link(c, 0); } }
  link(c, d) { const q = d % B, h = this.head[q]; this.fwd[c] = h; this.back[c] = -1 - q; if (h >= 0) this.back[h] = c; this.head[q] = c; this.held++; }
  drop(c) { const f = this.fwd[c], b = this.back[c]; if (b < 0) this.head[-1 - b] = f; else this.fwd[b] = f; if (f >= 0) this.back[f] = b; this.held--; }
  work(budget = 1e9) {
    if (!this.busy) return true; const { D, T, w } = this;
    while (this.held && budget > 0) { const c = this.head[this.at % B]; if (c < 0) { this.at++; continue; } this.drop(c); budget--; const i = c % N, j = (c / N) | 0, d = D[c];
      for (let k = 0; k < 8; k++) { const x = i + SX[k], z = j + SZ[k]; if (x < 0 || z < 0 || x >= N || z >= N) continue; const t = z * N + x, m = w[t]; if (m === Infinity || k > 3 && (w[c + SX[k]] === Infinity || w[c + SZ[k] * N] === Infinity)) continue; const e = d + round((k < 4 ? 10 : 14) * (m + (w[c] === Infinity ? m : w[c])) / 2); if (e >= D[t]) continue; if (D[t] !== 0x7fffffff) this.drop(t); D[t] = e; T[t] = c; this.link(t, e); } }
    if (this.held) return false; this.busy = false; const a = this.dist, b = this.next; this.dist = this.D; this.next = this.T; this.D = a; this.T = b; return true;
  }
}
/** Cells at the foot of the lighthouse. */
export const HOME = (() => { const o = []; for (let c = 0; c < C; c++) if (L.grid.walk[c]) { const x = L.cellX(c) - L.TOWER.x, z = L.cellZ(c) - L.TOWER.z; if (sqrt(x * x + z * z) < L.TOWER.r + 4) o.push(c); } return o; })();
