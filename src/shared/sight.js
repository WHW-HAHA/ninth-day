// Light gives sight (GDD C.28): for every 4 m cell whether somebody can see it, from the lamps, the searchlights and what the units carry. Pure: reads the state and nothing else, so the
// rules decide with it who may be shot at and the page draws with the same answer. All light is shared by all players. The numbers are SIGHT in constants.js.
import { SIGHT, UNITS, HORDE } from './constants.js';

const N = 160, C = N * N, { sin, cos, sqrt, abs, min, max, floor, hypot } = Math, lo = v => max(0, floor((v + 318) / 4)), hi = v => min(N - 1, floor((v + 322) / 4)), at = i => i * 4 - 318;       // cells whose middle may lie within v

/** What never changes, worked out once per map: which cells each block, each gate and the plaza light up, the bearing of every cell from the lighthouse, how high the houses stand. */
let baked = null;
function bake(L) {
  if (baked?.L === L) return baked; const { grid } = L, zones = L.zones.map(() => new Set()), plaza = new Set(), tall = new Float32Array(C), T = L.TOWER;
  const round = (set, x, z, r) => { for (let j = lo(z - r); j <= hi(z + r); j++) for (let i = lo(x - r); i <= hi(x + r); i++) { const c = j * N + i; if (!grid.solid[c] && hypot(at(i) - x, at(j) - z) <= r && open(L, x, z, i, j)) set.add(c); } };
  for (const o of L.props) if (o.type === 'lamp') { const z = L.zoneAt(o.x, o.z); if (z < 255) round(zones[z], o.x + sin(o.ry) * SIGHT.arm, o.z + cos(o.ry) * SIGHT.arm, SIGHT.lamp); }
  for (const d of L.depots) round(d.always ? plaza : zones[d.zone], d.x, d.z, SIGHT.depot);
  const gates = L.GATES.map(g => { const out = []; for (let c = 0; c < C; c++) { if (grid.solid[c]) continue; const x = at(c % N) - g.x, z = at((c / N) | 0) - g.z, f = x * g.d[0] + z * g.d[1], s = abs(x * g.d[1]) + abs(z * g.d[0]); if (f > 0 ? f <= SIGHT.gate.out && s <= g.half + 4 + f * SIGHT.gate.wide : hypot(x, z) <= SIGHT.gate.in && open(L, g.x - g.d[0], g.z - g.d[1], c % N, (c / N) | 0)) out.push(c); } return out; });
  const ring = Array.from({ length: RING }, () => []); for (let c = 0; c < C; c++) { if (grid.solid[c]) continue; const x = at(c % N) - T.x, z = at((c / N) | 0) - T.z, d = hypot(x, z); if (d <= SIGHT.plaza) plaza.add(c); if (d < HORDE.beamRange) ring[turnOf(Math.atan2(x, z))].push(c); }
  for (const b of L.buildings) for (let j = lo(b.z0); j <= hi(b.z1); j++) for (let i = lo(b.x0); i <= hi(b.x1); i++) if (at(i) > b.x0 && at(i) < b.x1 && at(j) > b.z0 && at(j) < b.z1) tall[j * N + i] = b.h;
  for (let j = lo(T.z - 6); j <= hi(T.z + 6); j++) for (let i = lo(T.x - 6); i <= hi(T.x + 6); i++) tall[j * N + i] = hypot(at(i) - T.x, at(j) - T.z) < 4 ? 33 : 9.6;
  return baked = { L, zones: zones.map(s => [...s]), plaza: [...plaza], gates, ring, tall };
}
const RING = 720, turnOf = a => ((Math.round(a / (Math.PI * 2) * RING) % RING) + RING) % RING;      // half degrees

/** Is there no house on the straight line from x, z to the middle of cell i, j. With tall and y: from that height down to the street, over the roofs that are low enough. */
function open(L, x, z, i1, j1, tall = null, y = 0) {
  const dx = at(i1) - x, dz = at(j1) - z, u = (x + 320) / 4, v = (z + 320) / 4, si = dx < 0 ? -1 : 1, sj = dz < 0 ? -1 : 1, ti = abs(4 / (dx || 1e-9)), tj = abs(4 / (dz || 1e-9)), { solid } = L.grid; let i = floor(u), j = floor(v), ni = (dx < 0 ? u - i : i + 1 - u) * ti, nj = (dz < 0 ? v - j : j + 1 - v) * tj;       // ni, nj: share of the way at which the next column, the next row begins
  for (let k = 0; k < 200; k++) {
    if (i === i1 && j === j1) return true; if (k && i >= 0 && j >= 0 && i < N && j < N) { const c = j * N + i; if (tall ? y * (1 - min(1, ni, nj)) < tall[c] : solid[c]) return false; }
    if (ni < nj) { ni += ti; i += si; } else { nj += tj; j += sj; }
  } return true;
}

export class Sight {
  /** seen[c]: 1 where some light falls or a unit stands near. sky[c]: 1 where daylight comes through, which is everywhere but in the dust of fallen blocks; it only counts for whoever plays by day. */
  constructor(L) { this.L = L; this.seen = new Uint8Array(C); this.sky = new Uint8Array(C).fill(1); this.version = 0; this.fixed = new Uint8Array(C); this.key = new Int16Array(L.zones.length + L.GATES.length + 3).fill(-1); this.map = bake(L); }
  /** state: as in the simulation or as decoded from the wire. players: somewhere else to take the units from, such as the positions a page draws them at; the same fields: kind, x, z, aim, aimR, gat, run, down. */
  update(state, players = state.players) {
    this.#still(state); const { seen } = this; seen.set(this.fixed); for (const p of players) if (!p.down) this.#carried(p); return this;
  }
  /** Can somebody who plays by day or by night see cell c. */
  cell(c, day = false) { return c >= 0 && (this.seen[c] > 0 || (day && this.sky[c] > 0)); }
  /** The same for an elite: some glow by themselves. */
  foe(f, day = false) { return SIGHT.glow.includes(f.type) || this.cell(this.L.cellOf(f.x, f.z), day); }

  /** The part that stands still: worked out anew only when a block, a barricade or a beam of the lighthouse has changed. */
  #still(s) {
    const { key, fixed, sky, map, L } = this; let k = 0, same = true; const put = v => { if (key[k] !== v) { key[k] = v; same = false; } k++; };
    for (const z of s.zones) put(z.dark ? 1 : 0); for (const g of s.gates) put(g.broken ? 1 : 0); const on = s.tower.hp > 0; put(on ? 1 : 0); for (let i = 0; i < 2; i++) put(s.tower.beams[i] ? turnOf(s.tower.beams[i].a) : -2); if (same) return; this.version++;
    fixed.fill(0); const mark = list => { for (let i = 0; i < list.length; i++) fixed[list[i]] = 1; };
    s.zones.forEach((z, i) => { if (!z.dark) mark(map.zones[i]); }); s.gates.forEach((g, i) => { if (!g.broken) mark(map.gates[i]); });
    if (on) { mark(map.plaza); const w = Math.round(HORDE.beamHalf / (Math.PI * 2) * RING); for (const b of s.tower.beams) for (let q = turnOf(b.a) - w; q <= turnOf(b.a) + w; q++) mark(map.ring[(q + RING) % RING]); }
    const { zone } = L.grid; for (let c = 0; c < C; c++) sky[c] = zone[c] < 255 && s.zones[zone[c]].dark ? 0 : 1;
  }
  /** What one unit lights up, and the ground right round it. */
  #carried(p) {
    const { x, z } = p, sx = sin(p.aim), sz = cos(p.aim); this.#round(x, z, SIGHT.near, null, 0);
    if (p.kind === 'owl') {
      const { tall } = this.map, S = SIGHT.search, y = UNITS.owl.y, far = max(S.min, min(S.max, p.aimR)); let k = 1; for (let i = 4; i < 16; i++) { const q = i / 16, c = this.L.cellOf(x + sx * far * q, z + sz * far * q); if (c >= 0 && y * (1 - q) < tall[c]) { k = q; break; } }       // it ends on the first roof in its way
      this.#round(x + sx * far * k, z + sz * far * k, S.r, p, y); return;
    }
    if (p.kind !== 'wick') { this.#cone(p, sx, sz, SIGHT.head.reach, SIGHT.head.half); return; }
    const P = SIGHT.pool; this.#cone(p, sx, sz, p.run ? SIGHT.torch.run : SIGHT.torch.reach, SIGHT.torch.half); if (p.gat > 0) { this.#round(x, z, P.round, p, 0); return; }
    const { solid } = this.L.grid; let far = P.ahead; for (let d = 4; d < P.ahead + 5; d += 2) { const c = this.L.cellOf(x + sx * d, z + sz * d); if (c < 0 || solid[c]) { far = max(2.5, d - 6.5); break; } } this.#round(x + sx * far, z + sz * far, P.r, p, 0);       // drawn in where a house stands close
  }
  /** All cells with their middle within r of x, z; from: the unit whose lamp it is, so houses stand in its way, seen from the height y (0: from the street). */
  #round(x, z, r, from, y) {
    const { seen, L } = this, rr = r * r, i0 = lo(x - r), i1 = hi(x + r), tall = y ? this.map.tall : null;
    for (let j = lo(z - r), j1 = hi(z + r); j <= j1; j++) for (let i = i0, dz = (at(j) - z) ** 2; i <= i1; i++) { const c = j * N + i; if (seen[c] || (at(i) - x) ** 2 + dz > rr) continue; if (!from || (!L.grid.solid[c] && open(L, from.x, from.z, i, j, tall, y))) seen[c] = 1; }
  }
  /** A lamp that shines along sx, sz. */
  #cone(p, sx, sz, far, half) {
    const { seen, L } = this, { x, z } = p, w = far * Math.tan(half), ex = x + sx * far, ez = z + sz * far, a = x + sx * far + sz * w, b = z + sz * far - sx * w, c1 = x + sx * far - sz * w, d1 = z + sz * far + sx * w, q = cos(half) ** 2, i0 = lo(min(x, ex, a, c1)), i1 = hi(max(x, ex, a, c1)), j1 = hi(max(z, ez, b, d1));
    for (let j = lo(min(z, ez, b, d1)); j <= j1; j++) for (let i = i0; i <= i1; i++) { const c = j * N + i; if (seen[c]) continue; const u = at(i) - x, v = at(j) - z, f = u * sx + v * sz, dd = u * u + v * v; if (f <= 0 || dd > far * far || f * f < q * dd) continue; if (!L.grid.solid[c] && open(L, x, z, i, j)) seen[c] = 1; }
  }
}
