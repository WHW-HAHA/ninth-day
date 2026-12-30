// Light gives sight (GDD C.28): for every 4 m cell whether somebody can see it, from the lamps, the searchlights and what the units carry. Pure: reads the state and nothing else, so the
// rules decide with it who may be shot at and the page draws with the same answer. All light is shared by all players. The numbers are SIGHT in constants.js.
import { SIGHT, UNITS, HORDE } from './constants.js'; import { sightOf } from './federations.js';

const { sin, cos, sqrt, abs, min, max, floor, hypot } = Math, frames = {};
/** For a map of n x n cells: lo, hi: the cells whose middle may lie within v; at: the middle of a column or a row. */
const frame = n => { const m = n * 2 - 2; return frames[n] ??= { N: n, C: n * n, lo: v => max(0, floor((v + m) / 4)), hi: v => min(n - 1, floor((v + m + 4) / 4)), at: i => i * 4 - m }; };

/** What never changes, worked out once per map: which cells each block, each gate and the plaza light up, the bearing of every cell from the lighthouse, how high the houses stand. */
const BAKED = new WeakMap();
function bake(L) {
  L = L.base ?? L; if (BAKED.has(L)) return BAKED.get(L); const { grid } = L, { N, C, lo, hi, at } = frame(grid.n), zones = L.zones.map(() => new Set()), plaza = new Set(), tall = new Float32Array(C), T = L.TOWER;
  const round = (set, x, z, r) => { for (let j = lo(z - r); j <= hi(z + r); j++) for (let i = lo(x - r); i <= hi(x + r); i++) { const c = j * N + i; if (!grid.solid[c] && hypot(at(i) - x, at(j) - z) <= r && open(L, x, z, i, j)) set.add(c); } };
  for (const o of L.props) if (o.type === 'lamp') { const z = L.zoneAt(o.x, o.z); if (z < 255) round(zones[z], o.x + sin(o.ry) * SIGHT.arm, o.z + cos(o.ry) * SIGHT.arm, SIGHT.lamp); }
  for (const d of L.depots) round(d.always ? plaza : zones[d.zone], d.x, d.z, SIGHT.depot);
  const gates = L.GATES.map(g => { const out = [], G = SIGHT.gate, far = g.out ?? G.out, w = g.half + 4 + far * G.wide, side = (p, d, e) => [min(p - G.in, p + min(0, d) * far - abs(e) * w), max(p + G.in, p + max(0, d) * far + abs(e) * w)], [x0, x1] = side(g.x, g.d[0], g.d[1]), [z0, z1] = side(g.z, g.d[1], g.d[0]); for (let j = lo(z0); j <= hi(z1); j++) for (let i = lo(x0); i <= hi(x1); i++) { const c = j * N + i; if (grid.solid[c]) continue; const x = at(i) - g.x, z = at(j) - g.z, f = x * g.d[0] + z * g.d[1], s = abs(x * g.d[1] - z * g.d[0]); if (f > 0 ? f <= far && s <= g.half + 4 + f * G.wide && (!g.line || open(L, g.x + g.d[0], g.z + g.d[1], i, j)) : hypot(x, z) <= SIGHT.gate.in && open(L, g.x - g.d[0], g.z - g.d[1], i, j)) out.push(c); } return out; });
  const ring = Array.from({ length: RING }, () => []); for (let c = 0; c < C; c++) { if (grid.solid[c]) continue; const x = at(c % N) - T.x, z = at((c / N) | 0) - T.z, d = hypot(x, z); if (d <= SIGHT.plaza) plaza.add(c); if (d < HORDE.beamRange) ring[turnOf(Math.atan2(x, z))].push(c); }
  for (const b of L.solids) for (let j = lo(b.z0); j <= hi(b.z1); j++) for (let i = lo(b.x0); i <= hi(b.x1); i++) if (b.f ? inBox(b, at(i), at(j)) : at(i) > b.x0 && at(i) < b.x1 && at(j) > b.z0 && at(j) < b.z1) tall[j * N + i] = max(b.f ? tall[j * N + i] : 0, b.h);
  for (let j = lo(T.z - 6); j <= hi(T.z + 6); j++) for (let i = lo(T.x - 6); i <= hi(T.x + 6); i++) tall[j * N + i] = hypot(at(i) - T.x, at(j) - T.z) < 4 ? 33 : 9.6;
  const map = { zones: zones.map(s => [...s]), plaza: [...plaza], gates, ring, tall }; BAKED.set(L, map); return map;
}
const inBox = (b, x, z) => { const u = x - b.x, v = z - b.z, [fx, fz] = b.f; return abs(u * fz - v * fx) < b.w / 2 && abs(u * fx + v * fz) < b.d / 2; };       // a house that stands askew (city/free.js)
const RING = 720, turnOf = a => ((Math.round(a / (Math.PI * 2) * RING) % RING) + RING) % RING;      // half degrees

/** Is there no house on the straight line from x, z to the middle of cell i, j. With tall and y: from that height down to the street, over the roofs that are low enough. */
function open(L, x, z, i1, j1, tall = null, y = 0) {
  const N = L.grid.n, H = N * 2, dx = i1 * 4 - H + 2 - x, dz = j1 * 4 - H + 2 - z, u = (x + H) / 4, v = (z + H) / 4, si = dx < 0 ? -1 : 1, sj = dz < 0 ? -1 : 1, ti = abs(4 / (dx || 1e-9)), tj = abs(4 / (dz || 1e-9)), { solid } = L.grid; let i = floor(u), j = floor(v), ni = (dx < 0 ? u - i : i + 1 - u) * ti, nj = (dz < 0 ? v - j : j + 1 - v) * tj;       // ni, nj: share of the way at which the next column, the next row begins
  for (let k = 0; k < 400; k++) {
    if (i === i1 && j === j1) return true; if (k && i >= 0 && j >= 0 && i < N && j < N) { const c = j * N + i; if (tall ? y * (1 - min(1, ni, nj)) < tall[c] : solid[c]) return false; }
    if (ni < nj) { ni += ti; i += si; } else { nj += tj; j += sj; }
  } return true;
}

export class Sight {
  /** seen[c]: 1 where some light falls or a unit stands near. sky[c]: 1 where daylight comes through, which is everywhere but in the dust of fallen blocks; it only counts for whoever plays by day. */
  constructor(L) { this.L = L; this.F = frame(L.grid.n); const { C } = this.F; this.seen = new Uint8Array(C); this.sky = new Uint8Array(C).fill(1); this.version = 0; this.fixed = new Uint8Array(C); this.key = new Int16Array(L.zones.length + L.GATES.length + 3).fill(-1); this.map = bake(L); this.units = []; this.age = 0; this.log = null; this.blank = new Uint8Array(C); this.lone = new Map(); }
  /** state: as in the simulation or as decoded from the wire. players: somewhere else to take the units from, such as the positions a page draws them at; the same fields: kind, arsenal, x, z, aim, aimR, gat, run, down. */
  update(state, players = state.players) {
    this.#still(state); const { seen } = this; seen.set(this.fixed); const age = this.L.ground?.changed ?? 0; if (age !== this.age) { this.age = age; this.units.length = 0; } for (let i = 0; i < players.length; i++) if (!players[i].down) this.#unit(players[i], i); const { lone } = this; if (lone.size) lone.clear();
    for (const f of state.flares ?? []) if (f.until > state.tick) { const l = this.log = []; this.#round(f.x, f.z, f.r, null, 0); this.log = null; for (const c of l) lone.set(c, f); } return this;       // last, so that lone holds what nobody would see without them (C-322)
  }
  /** Half the units stand still and hold their lamp still from one step to the next. Whoever does so for the second time has the cells he lights written down, all of them, also those somebody else lights; from then on they are only copied, until the rubble (src/sim/ruin.js) changes anywhere: it stops light from a man's height on. */
  #unit(p, i) {
    const o = this.units[i] ??= { kind: '', arsenal: '', x: 0, z: 0, aim: 0, aimR: 0, gat: false, run: false, cells: null }, gat = p.gat > 0, { seen } = this;
    if (o.x !== p.x || o.z !== p.z || o.aim !== p.aim || o.aimR !== p.aimR || o.kind !== p.kind || o.arsenal !== p.arsenal || o.gat !== gat || o.run !== p.run) { o.kind = p.kind; o.arsenal = p.arsenal; o.x = p.x; o.z = p.z; o.aim = p.aim; o.aimR = p.aimR; o.gat = gat; o.run = p.run; o.cells = null; this.#carried(p); return; }
    if (!o.cells) { const l = this.log = [], b = this.blank; this.seen = b; this.#carried(p); this.seen = seen; this.log = null; for (let k = 0; k < l.length; k++) b[l[k]] = 0; o.cells = Uint16Array.from(l); }
    const l = o.cells; for (let k = 0; k < l.length; k++) seen[l[k]] = 1;
  }
  /** Can somebody who plays by day or by night see cell c. */
  cell(c, day = false) { return c >= 0 && (this.seen[c] > 0 || (day && this.sky[c] > 0)); }
  /** The same for an elite: some glow by themselves. */
  foe(f, day = false) { return SIGHT.glow.includes(f.type) || this.cell(this.L.cellOf(f.x, f.z), day); }

  /** The part that stands still: worked out anew only when a block, a barricade or a beam of the lighthouse has changed. */
  #still(s) {
    const { key, fixed, sky, map, L } = this, { C } = this.F; let k = 0, same = true; const put = v => { if (key[k] !== v) { key[k] = v; same = false; } k++; };
    for (const z of s.zones) put(z.dark ? 1 : 0); for (const g of s.gates) put(g.broken ? 1 : 0); const on = s.tower.hp > 0; put(on ? 1 : 0); for (let i = 0; i < 2; i++) put(s.tower.beams[i] ? turnOf(s.tower.beams[i].a) : -2); if (same) return; this.version++;
    fixed.fill(0); const mark = list => { for (let i = 0; i < list.length; i++) fixed[list[i]] = 1; };
    s.zones.forEach((z, i) => { if (!z.dark) mark(map.zones[i]); }); s.gates.forEach((g, i) => { if (!g.broken) mark(map.gates[i]); });
    if (on) { mark(map.plaza); const w = Math.round(HORDE.beamHalf / (Math.PI * 2) * RING); for (const b of s.tower.beams) for (let q = turnOf(b.a) - w; q <= turnOf(b.a) + w; q++) mark(map.ring[(q + RING) % RING]); }
    const { zone } = L.grid; for (let c = 0; c < C; c++) sky[c] = zone[c] < 255 && s.zones[zone[c]].dark ? 0 : 1;
  }
  /** Houses have come down (src/sim/ruin.js): boxes, the ground they stood on; tops, [cell, metres that still stand there]. The street lamps near them reach further now, over the heaps, for they hang high; the searchlight and the falcon look over what is lower. */
  reshape(boxes, tops) {
    const { L } = this, { N, lo, hi, at } = this.F, { solid } = L.grid, W = { grid: { n: N, solid: solid.map(v => +(v === 1)) } }, M = this.own ? this.map : this.map = { ...this.map, zones: [...this.map.zones], ring: [...this.map.ring], tall: this.map.tall.slice() }, again = new Set(), T = L.TOWER; this.own = true; this.key.fill(-1); this.units.length = 0;
    const lights = []; for (const o of L.props) if (o.type === 'lamp') { const z = L.zoneAt(o.x, o.z); if (z < 255) lights.push([z, o.x + sin(o.ry) * SIGHT.arm, o.z + cos(o.ry) * SIGHT.arm, SIGHT.lamp]); } for (const d of L.depots) if (!d.always) lights.push([d.zone, d.x, d.z, SIGHT.depot]);
    for (const b of boxes) for (const [q, x, z, r] of lights) if (hypot(max(b.x0 - x, 0, x - b.x1), max(b.z0 - z, 0, z - b.z1)) < r) again.add(q);
    for (const [c, h] of tops) { M.tall[c] = h; const x = at(c % N) - T.x, z = at((c / N) | 0) - T.z, k = turnOf(Math.atan2(x, z)); if (solid[c] !== 1 && hypot(x, z) < HORDE.beamRange && !M.ring[k].includes(c)) M.ring[k] = [...M.ring[k], c]; }
    for (const q of again) { const set = new Set(); for (const [k, x, z, r] of lights) if (k === q) for (let j = lo(z - r); j <= hi(z + r); j++) for (let i = lo(x - r); i <= hi(x + r); i++) { const c = j * N + i; if (!W.grid.solid[c] && hypot(at(i) - x, at(j) - z) <= r && open(W, x, z, i, j)) set.add(c); } M.zones[q] = [...set]; }
  }
  /** What one unit lights up, and the ground right round it. */
  #carried(p) {
    const { x, z } = p, sx = sin(p.aim), sz = cos(p.aim), OWN = sightOf(p.arsenal); this.#round(x, z, SIGHT.near, null, 0);
    if (p.kind === 'owl') {
      const { tall } = this.map, S = OWN.search, y = UNITS.owl.y, far = max(S.min, min(S.max, p.aimR)); let k = 1; for (let i = 4; i < 16; i++) { const q = i / 16, c = this.L.cellOf(x + sx * far * q, z + sz * far * q); if (c >= 0 && y * (1 - q) < tall[c]) { k = q; break; } }       // it ends on the first roof in its way
      this.#round(x + sx * far * k, z + sz * far * k, S.r, p, y); return;
    }
    if (p.kind !== 'wick') { const H = OWN[p.kind] ?? OWN.head; this.#cone(p, sx, sz, H.reach, H.half); return; }
    const P = SIGHT.pool; this.#cone(p, sx, sz, p.run ? OWN.torch.run : OWN.torch.reach, OWN.torch.half); if (p.gat > 0) { this.#round(x, z, P.round, p, 0); return; }
    const { solid } = this.L.grid; let far = P.ahead; for (let d = 4; d < P.ahead + 5; d += 2) { const c = this.L.cellOf(x + sx * d, z + sz * d); if (c < 0 || solid[c]) { far = max(2.5, d - 6.5); break; } } this.#round(x + sx * far, z + sz * far, P.r, p, 0);       // drawn in where a house stands close
  }
  /** All cells with their middle within r of x, z; from: the unit whose lamp it is, so houses stand in its way, seen from the height y (0: from the street). */
  #round(x, z, r, from, y) {
    const { seen, L, log } = this, { N, lo, hi, at } = this.F, rr = r * r, i0 = lo(x - r), i1 = hi(x + r), tall = y ? this.map.tall : null;
    for (let j = lo(z - r), j1 = hi(z + r); j <= j1; j++) for (let i = i0, dz = (at(j) - z) ** 2; i <= i1; i++) { const c = j * N + i; if (seen[c] || (at(i) - x) ** 2 + dz > rr) continue; if (!from || (L.grid.solid[c] !== 1 && open(L, from.x, from.z, i, j, tall, y))) { seen[c] = 1; if (log) log.push(c); } }
  }
  /** A lamp that shines along sx, sz. */
  #cone(p, sx, sz, far, half) {
    const { seen, L, log } = this, { N, lo, hi, at } = this.F, { x, z } = p, w = far * Math.tan(half), ex = x + sx * far, ez = z + sz * far, a = x + sx * far + sz * w, b = z + sz * far - sx * w, c1 = x + sx * far - sz * w, d1 = z + sz * far + sx * w, q = cos(half) ** 2, i0 = lo(min(x, ex, a, c1)), i1 = hi(max(x, ex, a, c1)), j1 = hi(max(z, ez, b, d1));
    for (let j = lo(min(z, ez, b, d1)); j <= j1; j++) for (let i = i0; i <= i1; i++) { const c = j * N + i; if (seen[c]) continue; const u = at(i) - x, v = at(j) - z, f = u * sx + v * sz, dd = u * u + v * v; if (f <= 0 || dd > far * far || f * f < q * dd) continue; if (L.grid.solid[c] !== 1 && open(L, x, z, i, j)) { seen[c] = 1; if (log) log.push(c); } }
  }
}
