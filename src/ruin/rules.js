// Buildings that break: the rules, and nothing but the rules (GDD C.27). No three.js, no DOM, no Math.random, and only arithmetic that every browser rounds alike
// (+ - * / and Math.sqrt; no sin or cos), so a server and thirty pages that are told the same collapses end up with the same rubble to the decimetre.
//
// A house is cut into bays of about 6 x 6 m on the 3 m window grid. A bay is a stack: `left` floors still stand, and everything above a floor that gives way comes down with it, so nothing can hang in the air.
// Rubble is a whole number of decimetres in each 4 m cell of layout.grid. One unit is one decimetre in one cell, 1.6 cubic metres; units are never made or lost except by a collapse and by feet and tracks (`books`).
import { layout } from '../shared/layout.js';

const { floor, min, max, round, sqrt, abs, ceil } = Math;       // n: cells from one end of a map to the other (layout.grid.n)
export const FLOOR = layout.FLOOR_H, UNIT = 1.6, DT = 0.1;                 // metres a floor, cubic metres a unit, seconds a tick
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

/* ---------------- the plan of one map: the same for every match on it ---------------- */
/** Cuts a length into 6 m pieces; what is left over goes to the middle one. A house whose sides are no multiple of 3 m gets equal pieces of 4.5 to 9 m. [number of pieces, length of one, which one is wider, by how much]; the shaders work with the same four numbers (cut.js). */
function cuts(len) { if (len % 3) { const n = max(1, round(len / 6)); return [n, len / n, 0, 0]; } const n = max(1, floor(len / 6)); return [n, 6, n >> 1, len - n * 6]; }
const edge = (o, i) => i * o[1] + (i > o[2] ? o[3] : 0);
/** Which buildings can come down. Never the hospital, the station and the shrine: people find their way by them. A map can spare any other one with `breaks: false`. Nor anything of more than eight floors (CITIES.md 0.6, rule 6): a tower that falls would bury a whole avenue. The picture is cut up to `reach` metres from the middle; whatever lies further out stands for good as well. */
export const MOST = 8; const LASTS = ['hospital', 'station', 'shrine'];
export const breaks = (b, reach = 206) => b.breaks !== false && !LASTS.includes(b.kind) && b.floors >= 1 && b.floors <= MOST && [b.x0, b.x1, b.z0, b.z1].every(v => abs(v) <= reach);
/* A house may stand askew (free.js of the cities: x, z middle, w along the front, d deep, f out of the door). Its bays are cut in its own directions: the ground turned about the middle of the house until the house lies along
 * the axes. For a house that does so anyway that is the map itself. h: { cx, cz, ax, az, turned }; [ax, az] is where its x runs to on the map. */
export const toHouse = (h, x, z) => { if (!h.turned) return [x, z]; const u = x - h.cx, v = z - h.cz; return [h.cx + u * h.ax + v * h.az, h.cz - u * h.az + v * h.ax]; };
export const toMap = (h, x, z) => { if (!h.turned) return [x, z]; const u = x - h.cx, v = z - h.cz; return [h.cx + u * h.ax - v * h.az, h.cz + u * h.az + v * h.ax]; };
/** The same for a direction. */
const inHouse = (h, x, z) => (h.turned ? [x * h.ax + z * h.az, z * h.ax - x * h.az] : [x, z]), onMap = (h, x, z) => (h.turned ? [x * h.ax - z * h.az, x * h.az + z * h.ax] : [x, z]);
/** Is a place within m metres of a solid of the layout. */
export const touches = (b, x, z, m) => { if (!b.f) return x > b.x0 - m && x < b.x1 + m && z > b.z0 - m && z < b.z1 + m; const u = x - b.x, v = z - b.z, [p, q] = b.f; return abs(u * q - v * p) < b.w / 2 + m && abs(u * p + v * q) < b.d / 2 + m; };
const plans = new WeakMap();
/**
 * houses: { id, b: building, nx, nz, first, count, x0, x1, z0, z1, cx, cz, ax, az, turned, kx, kz: cuts }; bays: { id, house, i, j, x0, x1, z0, z1, floors, area, nb: [bay or -1 on each side], mx, mz }; houseOf: building id -> house or -1.
 * x0 to z1 of houses and bays are in the directions of the house (toHouse); mx, mz: the middle of the bay on the map.
 * cellBay: the bay under the middle of a cell or -1. open: rubble may lie here. L: a layout, or anything made from one (src/sim/ruin.js): `root` leads back to the map itself.
 */
export function planOf(L) {
  L = L.root ?? L; let P = plans.get(L); if (P) return P; const N = L.grid.n, C = N * N, mid = N * 2 - 2, houses = [], bays = [], houseOf = new Int16Array(L.buildings.length).fill(-1), cellBay = new Int16Array(C).fill(-1), open = new Uint8Array(C), at = v => (v + N * 2) / 4 - 0.5;
  L.buildings.forEach((b, n) => {
    if (!breaks(b, N * 2 - 114)) return; const turned = !!b.f && (b.f[0] !== 0 || b.f[1] !== 1), cx = b.f ? b.x : (b.x0 + b.x1) / 2, cz = b.f ? b.z : (b.z0 + b.z1) / 2, W = b.f ? b.w : b.x1 - b.x0, D = b.f ? b.d : b.z1 - b.z0, x0 = b.f ? cx - W / 2 : b.x0, z0 = b.f ? cz - D / 2 : b.z0, kx = cuts(W), kz = cuts(D), nx = kx[0], nz = kz[0];
    const h = { id: houses.length, b, nx, nz, first: bays.length, count: nx * nz, x0, x1: x0 + W, z0, z1: z0 + D, cx, cz, ax: turned ? b.f[1] : 1, az: turned ? -b.f[0] : 0, turned, kx, kz }; houseOf[n] = h.id; houses.push(h);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const at = (p, q) => (p < 0 || q < 0 || p >= nx || q >= nz ? -1 : h.first + q * nx + p), X0 = x0 + edge(kx, i), X1 = x0 + edge(kx, i + 1), Z0 = z0 + edge(kz, j), Z1 = z0 + edge(kz, j + 1), [mx, mz] = toMap(h, (X0 + X1) / 2, (Z0 + Z1) / 2); bays.push({ id: bays.length, house: h.id, i, j, x0: X0, x1: X1, z0: Z0, z1: Z1, floors: b.floors, area: (X1 - X0) * (Z1 - Z0), nb: [at(i + 1, j), at(i - 1, j), at(i, j + 1), at(i, j - 1)], mx, mz }); }
    for (let j = max(0, ceil(at(b.z0))); j <= min(N - 1, at(b.z1)); j++) for (let i = max(0, ceil(at(b.x0))); i <= min(N - 1, at(b.x1)); i++) { const [x, z] = toHouse(h, i * 4 - mid, j * 4 - mid); for (let k = h.first; k < h.first + h.count; k++) { const q = bays[k]; if (x >= q.x0 && x < q.x1 && z >= q.z0 && z < q.z1) { cellBay[j * N + i] = k; break; } } }
  });
  // Rubble lies where people can walk, where a house has gone, and in the yards behind the barricade line or shut in between houses; not on the approach roads, not on a barricade, not at the foot of the lighthouse, not in water.
  const solid = [...L.buildings.filter((b, n) => houseOf[n] < 0), ...(L.walls ?? [])], { grid } = L;
  for (let c = 0; c < C; c++) { const x = c % N * 4 - mid, z = floor(c / N) * 4 - mid, dx = x - L.TOWER.x, dz = z - L.TOWER.z, yard = !grid.walk[c] && !grid.solid[c] && (L.free ? !!L.closed?.[c] : (abs(x) > L.LINE || abs(z) > L.LINE) && abs(x) < L.EDGE + 4 && abs(z) < L.EDGE + 4);
    open[c] = (cellBay[c] >= 0 || (grid.walk[c] && !grid.outside[c] && grid.gate[c] === 255) || yard) && sqrt(dx * dx + dz * dz) > L.TOWER.r + 3 && !solid.some(b => x > b.x0 - 2 && x < b.x1 + 2 && z > b.z0 - 2 && z < b.z1 + 2 && touches(b, x, z, 1)) ? 1 : 0; }
  const cells = bays.map(() => []); cellBay.forEach((b, c) => { if (b >= 0) cells[b].push(c); }); let volume = 0; for (const b of bays) volume += b.area * b.floors * FLOOR * RUIN.share / UNIT;
  const home = []; for (let c = 0; c < C; c++) if (grid.walk[c]) { const x = c % N * 4 - mid - L.TOWER.x, z = floor(c / N) * 4 - mid - L.TOWER.z; if (sqrt(x * x + z * z) < L.TOWER.r + 4) home.push(c); }
  /* cells: under each bay. volume: units of rubble if everything came down. home: the cells at the foot of the lighthouse. */
  P = { L, N, C, around: aroundOf(N), houses, bays, houseOf, cellBay, open, cells, BAYS: bays.length, volume, home }; plans.set(L, P); return P;
}
/** Cells by distance, for finding the nearest free place. */
const RINGS = []; for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) RINGS.push([i, j, i * i + j * j]); RINGS.sort((a, b) => a[2] - b[2] || a[1] - b[1] || a[0] - b[0]);
const aroundOf = N => [1, -1, N, -N, N + 1, N - 1, -N + 1, -N - 1];
/** Windows side by side in a wall of this length: a hole is as wide as one of them. */
export const panes = len => max(1, round(len / 3));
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
 * may(bay, by): asked before a hit brings a floor down; false: it only cracks (src/sim/ruin.js keeps the books of a match).
 */
export class Ruin {
  constructor(on = null, plan = planOf(layout)) { this.on = on; this.plan = plan; const { BAYS, houses, C, N } = plan; if (inQ.length < C + 2 * N) inQ = new Uint8Array(C + 2 * N); this.left = new Uint8Array(BAYS); this.wear = new Uint8Array(BAYS); this.hole = new Uint8Array(BAYS); this.spot = new Uint8Array(BAYS); this.held = new Uint16Array(BAYS); this.doom = new Uint8Array(BAYS); this.gone = new Uint8Array(houses.length); this.high = new Uint8Array(C); this.dead = new Uint32Array(C); this.reset(); }
  // left: floors standing. wear: damage to the floor hit last, in halves. hole: floor + 1 of a hole in the wall, with its side in the upper half (0: none). spot: which 3 m piece of that side. held: units lying on a stump.
  // doom: floors it is about to drop to, 255 if none. gone: the house is falling as a whole. high: rubble, decimetres.
  reset() { this.tick = 0; this.plan.bays.forEach((b, i) => { this.left[i] = b.floors; }); this.wear.fill(0); this.hole.fill(0); this.spot.fill(0); this.held.fill(0); this.doom.fill(255); this.gone.fill(0); this.high.fill(0); this.falls = []; this.drops = []; this.books = { made: 0, worn: 0 }; this.news = []; this.levels = new Set(); this.changed = 0; }
  say(e) { if (this.on) this.on(e); }
  /** Solid for feet and tracks: a wall still stands on it. */
  solid(c) { const b = this.plan.cellBay[c]; return b >= 0 && this.left[b] > 0; }
  free(c) { return this.plan.open[c] === 1 && !this.solid(c); }
  /** Rubble in metres. */
  height(c) { return this.high[c] / 10; }

  /* ---------- damage ---------- */
  /** Something of kind w goes off at x, y, z. dx, dz: the way it was flying, if that matters. by: whose it was. Returns how many bays felt it.
   * blast: metres its blast carries over open ground, for one that goes off in the street: a house within that distance feels it at its nearest wall, less the further off, and not through another house (C-100). Left out: only what stands within the reach of the weapon itself. */
  hit(w, x, y, z, by = 255, dx = 0, dz = 0, blast = 0) {
    if (blast > (WEAPON[w]?.r ?? 1e9)) return this.burst(w, x, y, z, by, dx, dz, blast);
    const W = WEAPON[w], { houses, bays } = this.plan; let n = 0; if (!W) return 0;
    const X = x, Z = z, DX = dx, DZ = dz; for (const h of houses) { const b = h.b; if (X < b.x0 - W.r || X > b.x1 + W.r || Z < b.z0 - W.r || Z > b.z1 + W.r) continue; [x, z] = toHouse(h, X, Z); [dx, dz] = inHouse(h, DX, DZ);
      let best = -1, near = 1e9; for (let i = h.first; i < h.first + h.count; i++) { const q = bays[i], ex = max(q.x0 - x, 0, x - q.x1), ez = max(q.z0 - z, 0, z - q.z1), d = sqrt(ex * ex + ez * ez); if (this.left[i] > 0 && d < near) { near = d; best = i; } }
      for (let i = h.first; i < h.first + h.count; i++) {
        if (!this.left[i]) continue; const q = bays[i], ex = max(q.x0 - x, 0, x - q.x1), ez = max(q.z0 - z, 0, z - q.z1), ey = max(0, y - this.left[i] * FLOOR), d = sqrt(ex * ex + ez * ez + ey * ey); if (d >= W.r) continue;
        const k = min(this.left[i] - 1, max(0, floor(y / FLOOR))), full = i === best ? 1 : 0.55, dmg = round(W.dmg * full * (d < 0.8 ? 1 : 1 - (d - 0.8) / W.r)); if (dmg > 0) { n++; this.hurt(q, k, dmg, by, x, z, dx, dz, W.hole && i === best); }
      } }
    return n;
  }
  burst(w, X, y, Z, by, DX, DZ, blast) {
    const W = WEAPON[w], { houses, bays } = this.plan, near = []; let n = 0;
    for (const h of houses) { const b = h.b; if (X < b.x0 - blast || X > b.x1 + blast || Z < b.z0 - blast || Z > b.z1 + blast) continue; const [x, z] = toHouse(h, X, Z); let best = -1, gap = blast, px = 0, pz = 0; for (let i = h.first; i < h.first + h.count; i++) { if (!this.left[i]) continue; const q = bays[i], u = max(q.x0, min(q.x1, x)), v = max(q.z0, min(q.z1, z)), d = sqrt((u - x) * (u - x) + (v - z) * (v - z)); if (d < gap) { gap = d; best = i; px = u; pz = v; } } if (best >= 0) near.push({ h, best, gap, px, pz }); }
    for (const o of near) {
      const { h, best, gap, px, pz } = o, [ax, az] = toMap(h, px, pz), steps = ceil(gap / 1.5); let hid = false;
      for (let k = 1; k < steps && !hid; k++) { const mx = X + (ax - X) * k / steps, mz = Z + (az - Z) * k / steps; hid = near.some(q => { if (q === o) return false; const [u, v] = toHouse(q.h, mx, mz); if (u <= q.h.x0 || u >= q.h.x1 || v <= q.h.z0 || v >= q.h.z1) return false; for (let i = q.h.first; i < q.h.first + q.h.count; i++) if (this.left[i] && u >= bays[i].x0 && u <= bays[i].x1 && v >= bays[i].z0 && v <= bays[i].z1) return true; return false; }); } if (hid) continue;
      const far = gap < 0.8 ? 1 : 1 - (gap - 0.8) / blast, [dx, dz] = inHouse(h, DX, DZ), ex0 = px, ez0 = pz;                              // so much of it is left at the wall; from there on it works its way into the house like any other
      for (let i = h.first; i < h.first + h.count; i++) { if (!this.left[i]) continue; const q = bays[i], ex = max(q.x0 - ex0, 0, ex0 - q.x1), ez = max(q.z0 - ez0, 0, ez0 - q.z1), ey = max(0, y - this.left[i] * FLOOR), d = sqrt(ex * ex + ez * ez + ey * ey); if (d >= W.r) continue;
        const dmg = round(W.dmg * far * (i === best ? 1 : 0.55) * (d < 0.8 ? 1 : 1 - (d - 0.8) / W.r)); if (dmg > 0) { n++; this.hurt(q, min(this.left[i] - 1, max(0, floor(y / FLOOR))), dmg, by, px, pz, dx, dz, W.hole && i === best && far > 0.4); } }
    }
    return n;
  }
  /** x, z, dx, dz in the directions of the house. */
  hurt(b, k, dmg, by, x, z, dx, dz, hole) {
    const i = b.id, h = this.plan.houses[b.house]; if (this.doom[i] !== 255 && this.doom[i] <= k) return; const w = this.wear[i] * 2 + dmg;
    // it comes down towards the side that was hit
    const ox = x - (b.x0 + b.x1) / 2, oz = z - (b.z0 + b.z1) / 2;
    if (w >= tough(b, k) && (!this.may || this.may(b, by))) { this.drop(b, k, this.tick + RUIN.warn, dirOf(...onMap(h, ox - dx * 2, oz - dz * 2)), by); return; }
    this.wear[i] = min(255, round(min(w, tough(b, k) - 1) / 2));
    if (hole) { let s = -1, m = 1e9; for (let q = 0; q < 4; q++) { if (b.nb[q] >= 0) continue; const e = [abs(x - b.x1), abs(x - b.x0), abs(z - b.z1), abs(z - b.z0)][q]; if (e < m) { m = e; s = q; } }
      if (s >= 0 && m < 3) { const lo = s < 2 ? b.z0 : b.x0, len = (s < 2 ? b.z1 : b.x1) - lo, v = s < 2 ? z : x, m = panes(len); this.hole[i] = (k + 1) | s << 4; this.spot[i] = min(m - 1, max(0, floor((v - lo) / len * m))); } }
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
    const { bays, houses } = this.plan, b = bays[f.bay], i = b.id, from = this.left[i], to = f.to; if (this.doom[i] === to) this.doom[i] = 255; if (from <= to) return;
    this.left[i] = to; this.wear[i] = 0; if ((this.hole[i] & 15) > to) this.hole[i] = this.spot[i] = 0; this.changed++; this.say({ t: 'fall', bay: i, from, to, tick: this.tick, dir: f.dir, by: f.by });
    /* what comes down, in whole units */
    const made = round(b.area * FLOOR * RUIN.share * (from - to) / UNIT); this.books.made += made; let units = made + this.held[i]; this.held[i] = 0;
    // which sides are lower than what falls
    const h = houses[b.house], [ux, uz] = inHouse(h, ...DIR[f.dir]), out = [], pull = []; let sum = 0; for (let s = 0; s < 4; s++) { const n = b.nb[s]; if (n >= 0 && this.left[n] > to) continue; const w = max(0.25, 1 + 1.6 * (SIDE[s][0] * ux + SIDE[s][1] * uz)) * (n >= 0 ? 0.6 : 1); out.push(s); pull.push(w); sum += w; }
    if (!out.length) { this.held[i] = units; if (!follow) this.support(houses[b.house], f.by); return; }          // walled in on all sides: it lies on the floor below
    if (to > 0) { const k = min(round(units * RUIN.top), round(b.area / UNIT)); this.held[i] = k; units -= k; }
    seed(i, to * 16 + from, f.dir); const floors = from - to, lots = max(1, min(units, floors * max(4, round(b.area / 9)))); let done = 0;
    for (let q = 0; q < lots; q++) {
      const u = floor(units * (q + 1) / lots) - done; done += u; if (!u) continue; const y = (to + floors * (q + 0.5) / lots) * FLOOR; let x, z;
      if (to === 0 && rnd() < RUIN.stay) { x = b.x0 + rnd() * (b.x1 - b.x0); z = b.z0 + rnd() * (b.z1 - b.z0); rnd(); }
      else { let r = rnd() * sum, s = 0; while (s < out.length - 1 && (r -= pull[s]) > 0) s++; s = out[s]; const far = RUIN.out[0] + (RUIN.out[1] - RUIN.out[0]) * rnd() * min(1, 0.45 + y / 22), a = rnd() * 1.3 - 0.15; x = s === 0 ? b.x1 + far : s === 1 ? b.x0 - far : b.x0 + a * (b.x1 - b.x0); z = s === 2 ? b.z1 + far : s === 3 ? b.z0 - far : b.z0 + a * (b.z1 - b.z0); }
      const c = this.nearest(...toMap(h, x, z)); if (c < 0) { this.held[i] += u; continue; }
      const dy = max(0.6, y + FLOOR / 2 - this.high[c] / 10); this.drops.push({ tick: this.tick + max(1, round(sqrt(2 * dy / 9.81) / DT)), cell: c, units: u, by: f.by, bay: i });
    }
    if (to === 0) for (const c of this.plan.cells[i]) this.settle(c);                                                       // the ground it stood on is open now: heaps beside it may slide in
    if (!follow) this.support(houses[b.house], f.by);
  }
  nearest(x, z) { const { N } = this.plan, i = floor((x + N * 2) / 4), j = floor((z + N * 2) / 4); for (const [a, b] of RINGS) { const p = i + a, q = j + b; if (p < 0 || q < 0 || p >= N || q >= N) continue; const t = q * N + p; if (this.free(t)) return t; } return -1; }
  land(d) { const { N } = this.plan, c = this.free(d.cell) ? d.cell : this.nearest(d.cell % N * 4 - N * 2 + 2, floor(d.cell / N) * 4 - N * 2 + 2); this.put(c, d.units); this.changed++; this.say({ t: 'land', cell: c, units: d.units, tick: this.tick, by: d.by, bay: d.bay }); this.settle(c); }
  put(c, u) { while (u > 0) { const k = min(u, 255 - this.high[c]); this.high[c] += k; u -= k; if (u) { this.settle(c); if (this.high[c] === 255) throw new Error('rubble over 25 m'); } } }
  /** Lets a heap slide until no two neighbouring cells differ by more than the slope allows. Whole units, fixed order. */
  settle(c) {
    if (!this.free(c)) return; const H = this.high, Q = queue, NB8 = this.plan.around; let a = 0, z = 0; Q[z++] = c; inQ[c] = 1; for (const d of NB8) if (!inQ[c + d]) { Q[z++ & QM] = c + d; inQ[c + d] = 1; }
    while (a < z) { const p = Q[a++ & QM]; inQ[p] = 0; if (!H[p] || !this.free(p)) continue;
      for (;;) { let to = -1, most = 0; for (let k = 0; k < 8; k++) { const t = p + NB8[k], lim = k < 4 ? RUIN.slope : 40, e = H[p] - H[t] - lim; if (e > most && this.free(t) && (k < 4 || this.free(p + NB8[k === 4 || k === 6 ? 0 : 1]) && this.free(p + NB8[k < 6 ? 2 : 3]))) { most = e; to = t; } }
        if (to < 0) break; const m = (most + 1) >> 1; H[p] -= m; H[to] += m; if (this.treading) { this.levels.add(p); this.levels.add(to); } if (!inQ[to]) { inQ[to] = 1; Q[z++ & QM] = to; } for (const d of NB8) if (H[p + d] > H[p] && !inQ[p + d]) { inQ[p + d] = 1; Q[z++ & QM] = p + d; } } }
  }

  /* ---------- what still holds ---------- */
  eff(i) { return i < 0 ? 0 : min(this.left[i], this.doom[i]); }
  support(h, by) { const { bays } = this.plan;
    let again = true; while (again) { again = false;
      for (let i = h.first; i < h.first + h.count; i++) { const b = bays[i], e = this.eff(i); if (e <= 2) continue; let had = 0, has = 0, first = 0, second = 0; for (const n of b.nb) { if (n < 0) continue; had++; const v = this.eff(n); if (v >= e - 2) has++; if (v > first) { second = first; first = v; } else if (v > second) second = v; }
        if (had - has < 2 && (has > 0 || had === 0)) continue; const to = max(1, had > 1 ? second + 1 : first + 1); if (to >= e) continue;      // it has lost two of the bays it leaned on: down to one floor above what is left beside it
        let gx = 0, gz = 0; b.nb.forEach((n, s) => { if (n >= 0 && this.eff(n) < e - 2) { gx += SIDE[s][0]; gz += SIDE[s][1]; } }); this.drop(b, to, this.tick + 4, dirOf(...onMap(h, gx + 0.01, gz)), by); again = true; } }
    if (this.gone[h.id] || h.count < 2) return; const low = max(1, floor(h.b.floors * 0.34)); let area = 0, lost = 0, sx = 0, sz = 0, gx = 0, gz = 0, tall = 0;
    for (let i = h.first; i < h.first + h.count; i++) { const b = bays[i], cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2; area += b.area; if (this.eff(i) <= low - (h.b.floors > 3 ? 0 : 1)) { lost += b.area; gx += cx * b.area; gz += cz * b.area; } else { sx += cx * b.area; sz += cz * b.area; tall = max(tall, this.eff(i)); } }
    if (!lost || tall < 3 || lost >= area) return; const kx = sx / (area - lost), kz = sz / (area - lost), ex = (kx - h.cx) / (h.x1 - h.x0) * 2, ez = (kz - h.cz) / (h.z1 - h.z0) * 2, s = lost / area; if (s < 0.5 && !(s >= RUIN.lean - 0.01 && sqrt(ex * ex + ez * ez) >= RUIN.off)) return;
    this.gone[h.id] = 1; const dx = gx / lost - kx, dz = gz / lost - kz, l = sqrt(dx * dx + dz * dz) || 1, dir = dirOf(...onMap(h, dx, dz)), order = []; let near = -1e9;      // the whole house comes down towards the side that was taken out, that side first
    for (let i = h.first; i < h.first + h.count; i++) if (this.eff(i) > 0) { const b = bays[i], p = (((b.x0 + b.x1) / 2 - h.cx) * dx + ((b.z0 + b.z1) / 2 - h.cz) * dz) / l; near = max(near, p); order.push([p, b]); }
    order.sort((a, b) => b[0] - a[0] || a[1].id - b[1].id); for (const [p, b] of order) this.drop(b, 0, this.tick + RUIN.warn + round((near - p) / 5), dir, by);
  }

  /* ---------- feet, tracks, shovels ---------- */
  /** Wears a heap down by so many decimetres. The server keeps doing this under a crowd or a tank and tells the pages the new height. */
  tread(c, dm = 1) { const k = min(dm, this.high[c]); if (!k) return 0; this.high[c] -= k; this.books.worn += k; this.changed++; this.levels.add(c); for (const d of this.plan.around) if (this.high[c + d] - this.high[c] > RUIN.slope) { this.treading = true; this.settle(c + d); this.treading = false; } return k; }
  total() { let n = 0; for (let c = 0; c < this.high.length; c++) n += this.high[c]; for (let i = 0; i < this.held.length; i++) n += this.held[i]; for (const d of this.drops) n += d.units; return n; }

  /* ---------- on the wire ---------- */
  /** Everything that has happened since the last call, or null. Encode it once for everybody. */
  takeNews() { const f = [], w = new Map(); for (const e of this.news) if (e.t === 'warn') f.push(e); else w.set(e.bay, e); if (!f.length && !w.size && !this.levels.size) return null;
    const o = new Out(); o.vu(f.length); for (const e of f) o.u16(e.bay).u8(e.to | e.dir << 4).u8(e.tick - this.tick).u8(e.by); o.vu(w.size); for (const e of w.values()) o.u16(e.bay).u8(e.wear).u8(e.hole).u8(e.spot); o.vu(this.levels.size); const wide = this.plan.C > 65536; for (const c of this.levels) (wide ? o.vu(c) : o.u16(c)).u8(this.high[c]); this.news.length = 0; this.levels.clear(); return o.done(); }
  /** On a page: take over what takeNews() sent. Call it after step(tick) of the same tick. */
  apply(bytes) { const r = new In(bytes); for (let n = r.vu(); n > 0; n--) { const bay = r.u16(), q = r.u8(), t = this.tick + r.u8(), by = r.u8(), e = { t: 'warn', bay, to: q & 15, dir: q >> 4, tick: t, by }; this.doom[bay] = e.to; this.falls.push(e); this.say(e); } for (let n = r.vu(); n > 0; n--) { const i = r.u16(); this.wear[i] = r.u8(); this.hole[i] = r.u8(); this.spot[i] = r.u8(); this.say({ t: 'hurt', bay: i }); } const wide = this.plan.C > 65536; for (let n = r.vu(); n > 0; n--) { const c = wide ? r.vu() : r.u16(); this.high[c] = r.u8(); this.changed++; } }
  /** The state in full, for somebody who joins late: bays that are not whole, what is on its way down, and the rubble. */
  snapshot() {
    const o = new Out(), { bays, BAYS } = this.plan; o.vu(this.tick).vu(this.books.made).vu(this.books.worn); let last = -1, n = 0; const touched = i => this.left[i] !== bays[i].floors || this.wear[i] || this.hole[i] || this.held[i] || this.doom[i] !== 255; for (let i = 0; i < BAYS; i++) if (touched(i)) n++; o.vu(n);
    for (let i = 0; i < BAYS; i++) if (touched(i)) { o.vu(i - last - 1); last = i; const more = this.wear[i] || this.hole[i] || this.held[i] || this.doom[i] !== 255; o.u8(this.left[i] | (more ? 16 : 0)); if (more) o.u8(this.wear[i]).u8(this.hole[i]).u8(this.spot[i]).u8(this.doom[i]).vu(this.held[i]); }
    const g = []; this.gone.forEach((v, i) => { if (v) g.push(i); }); o.vu(g.length); for (const i of g) o.vu(i);
    o.vu(this.falls.length); for (const f of this.falls) o.u16(f.bay).u8(f.to | f.dir << 4).vu(f.tick - this.tick).u8(f.by); o.vu(this.drops.length); for (const d of this.drops) (this.plan.C > 65536 ? o.vu(d.tick - this.tick).vu(d.cell) : o.vu(d.tick - this.tick).u16(d.cell)).vu(d.units).u8(d.by).u16(d.bay);
    const { C } = this.plan; for (let c = 0; c < C;) { let s = c; while (s < C && !this.high[s]) s++; if (s === C) break; let e = s; while (e < C && this.high[e]) e++; o.vu(s - c + 1).vu(e - s); for (let k = s; k < e; k++) o.u8(this.high[k]); c = e; } o.vu(0); return o.done();
  }
  restore(bytes) {
    const r = new In(bytes), on = this.on; this.on = null; this.reset(); this.tick = r.vu(); this.books.made = r.vu(); this.books.worn = r.vu(); let at = -1; for (let n = r.vu(); n > 0; n--) { at += r.vu() + 1; const q = r.u8(); this.left[at] = q & 15; if (q & 16) { this.wear[at] = r.u8(); this.hole[at] = r.u8(); this.spot[at] = r.u8(); this.doom[at] = r.u8(); this.held[at] = r.vu(); } }
    for (let n = r.vu(); n > 0; n--) this.gone[r.vu()] = 1; for (let n = r.vu(); n > 0; n--) { const bay = r.u16(), q = r.u8(); this.falls.push({ t: 'warn', bay, to: q & 15, dir: q >> 4, tick: this.tick + r.vu(), by: r.u8() }); } for (let n = r.vu(); n > 0; n--) this.drops.push({ tick: this.tick + r.vu(), cell: this.plan.C > 65536 ? r.vu() : r.u16(), units: r.vu(), by: r.u8(), bay: r.u16() });
    for (let c = 0;;) { const s = r.vu(); if (!s) break; c += s - 1; for (let n = r.vu(); n > 0; n--) this.high[c++] = r.u8(); } this.on = on; this.changed++; return this;
  }
}
const QM = 65535, queue = new Uint32Array(QM + 1); let inQ = new Uint8Array(0);
class Out { constructor() { this.a = []; } u8(v) { this.a.push(v & 255); return this; } u16(v) { this.a.push(v & 255, v >> 8 & 255); return this; } vu(v) { while (v > 127) { this.a.push(v & 127 | 128); v >>>= 7; } this.a.push(v); return this; } done() { return Uint8Array.from(this.a); } }
class In { constructor(b) { this.b = b; this.n = 0; } u8() { return this.b[this.n++]; } u16() { return this.b[this.n++] | this.b[this.n++] << 8; } vu() { let x = 0; for (let s = 0; s < 35; s += 7) { const c = this.u8(); x |= (c & 127) << s; if (c < 128) break; } return x >>> 0; } }

/* ---------------- getting past it ---------------- */
/** How many times longer a cell takes than open street, by height in decimetres; Infinity: cannot. The table of GDD C.27. Below 0.8 m it only slows down, up to 2.5 m it is climbed, above that a detour is worth a lot but the horde and people on foot always can. */
export function pace(kind, dm) {
  if (!dm) return 1; switch (kind) {
    case 'horde': return dm < 8 ? 1 + dm * 0.04 : dm < 25 ? 3.3 : min(9, 6 + (dm - 25) * 0.1);
    case 'wick': return dm < 8 ? 1 + dm * 0.03 : dm < 25 ? 2.5 : min(8, 5 + (dm - 25) * 0.1);
    case 'herd': case 'anvil': return dm < 8 ? 1 + dm * 0.01 : dm < 25 ? 5 : Infinity;
    case 'mule': case 'rain': return dm < 8 ? 1 + dm * 0.04 : Infinity;
    default: return 1; }                                               // whoever flies
}
const VEHICLE = { anvil: true, rain: true, mule: true, herd: true };
/** Cost of a cell for a kind of mover. A cell where a house has come down altogether can be crossed like any heap. */
export function cost(ruin, kind, c) { const { cellBay, L } = ruin.plan, b = cellBay[c]; if (b >= 0) { if (ruin.left[b] > 0) return Infinity; } else if (!L.grid.walk[c]) return Infinity; else if (VEHICLE[kind] && !L.grid.nav[c] && !beside(ruin, c)) return Infinity; return pace(kind, ruin.high[c]); }
/** A cell next to a wall is too tight for a vehicle unless that wall is gone. */
function beside(ruin, c) { const { cellBay, L, around } = ruin.plan; for (const d of around) { const b = cellBay[c + d]; if (b >= 0) { if (ruin.left[b] > 0) return false; } else if (!L.grid.walk[c + d]) return false; } return true; }

/**
 * The quickest way to a set of cells, weighed with cost(). Works in slices, so a page can spread one search over several frames: start(), then work(cells) until it returns true. No garbage.
 * dist[c]: tenths of a cell of open street to the nearest seed; next[c]: where to go from c, -1 if there is no way or it is there.
 */
const SX = [1, -1, 0, 0, 1, 1, -1, -1], SZ = [0, 0, 1, -1, 1, -1, 1, -1], B = 512;
export class Way {
  constructor(kind, C = layout.grid.walk.length) { this.kind = kind; this.C = C; this.n = Math.sqrt(C); this.dist = new Int32Array(C).fill(0x7fffffff); this.next = new Int32Array(C).fill(-1); this.D = new Int32Array(C); this.T = new Int32Array(C); this.w = new Float32Array(C); this.head = new Int32Array(B); this.fwd = new Int32Array(C); this.back = new Int32Array(C); this.busy = false; }
  start(ruin, seeds) { this.D.fill(0x7fffffff); this.T.fill(-1); this.head.fill(-1); for (let c = 0; c < this.C; c++) this.w[c] = cost(ruin, this.kind, c); this.at = 0; this.held = 0; this.busy = true; for (const c of seeds) { this.D[c] = 0; this.link(c, 0); } }
  link(c, d) { const q = d % B, h = this.head[q]; this.fwd[c] = h; this.back[c] = -1 - q; if (h >= 0) this.back[h] = c; this.head[q] = c; this.held++; }
  drop(c) { const f = this.fwd[c], b = this.back[c]; if (b < 0) this.head[-1 - b] = f; else this.fwd[b] = f; if (f >= 0) this.back[f] = b; this.held--; }
  work(budget = 1e9) {
    if (!this.busy) return true; const { D, T, w, n: N } = this;
    while (this.held && budget > 0) { const c = this.head[this.at % B]; if (c < 0) { this.at++; continue; } this.drop(c); budget--; const i = c % N, j = (c / N) | 0, d = D[c];
      for (let k = 0; k < 8; k++) { const x = i + SX[k], z = j + SZ[k]; if (x < 0 || z < 0 || x >= N || z >= N) continue; const t = z * N + x, m = w[t]; if (m === Infinity || k > 3 && (w[c + SX[k]] === Infinity || w[c + SZ[k] * N] === Infinity)) continue; const e = d + round((k < 4 ? 10 : 14) * (m + (w[c] === Infinity ? m : w[c])) / 2); if (e >= D[t]) continue; if (D[t] !== 0x7fffffff) this.drop(t); D[t] = e; T[t] = c; this.link(t, e); } }
    if (this.held) return false; this.busy = false; const a = this.dist, b = this.next; this.dist = this.D; this.next = this.T; this.D = a; this.T = b; return true;
  }
}
