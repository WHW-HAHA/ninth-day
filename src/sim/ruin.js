// Buildings that come down in a match (GDD C.27). src/ruin/rules.js knows how a house breaks and where the rubble goes; this file puts it to use: who breaks what and how much of it a match can stand,
// whom it buries, and what it does to the ground: where people can walk, how fast, how far they see and shoot.
//
// The map itself is shared by every match in the process, so a match never writes on it. `new Ground(layout)` makes a map of its own (`ground.V`): the same object to everybody who asks it, with its own
// walk, solid and nav grids, its own unitFree(), and a few things only a map with rubble has (see Ground). A page shows one match at a time, so there the shared map is the one that changes: new Ground(layout, true).
import { planOf, Ruin, pace, FLOOR, toHouse, toMap, touches } from '../ruin/rules.js';
import { UNITS, HORDE, FOES, DT, MATCH } from '../shared/constants.js';
import { spread, Ways } from './field.js';

/** What a cell costs the horde on its way, in tenths of open street. In steps, so that a heap that is slowly trodden down does not send everybody looking for another way all the time; and only by its height now, so that whoever joins late finds the same way. */
const dear = dm => (dm < 8 ? 10 : dm < 25 ? 33 : min(90, 60 + floor((dm - 25) / 5) * 5));
const { abs, min, max, round, floor, hypot, ceil } = Math;
export const RULES = {
  most: 0.15, units: 14000, bots: 0.35, open: 0.25, big: 1300, corner: 0.2, bossShare: 0.3, houses: { bots: 6, boss: 4 },                                 // share of the city's houses, by volume, that can come down in one match, and never more rubble than this (1.6 cubic metres each: what Block 8 comes to); how much of that computer players may use up, and which share of theirs they have from the first wave on (the rest comes wave by wave, so that houses fall all through the night and not all in its first minutes); a house of more units than `big` loses no more than a corner (this share of its bays) to them, or two houses would use up all they have; the share of the boss or the siege beast; and how many houses each of them may begin on in a match: a handful to look at, not a city laid flat. What a person brings down is only held to `most` and `units`
  cover: 16, stump: 11,                                                // decimetres of rubble that stop a bullet and a hand lamp; less along the outer wall of a fallen house, where the ground floor is still standing in pieces
  steep: { anvil: 25, rain: 8, herd: 25, mule: 8 },                                       // decimetres a vehicle does not climb
  hurt: { unit: 28, most: 0.5, floor: 0.12, again: 30 },               // what lands on one of ours: damage a unit of rubble (1.6 cubic metres), at most this share of its full strength in `again` steps, and never below this share. It hurts, it does not kill
  foe: 90,                                                             // damage a unit of rubble does to an elite
  feet: 1 / 40, tracks: 3, boss: 20, wear: 12,                         // decimetres a second: a body's feet, a tank, the boss; at most so many cells told at once
  ram: 8,                                                              // seconds between two houses the boss leans on as it goes by
  lull: 6, hands: 10,                                                  // between waves at most so many cells a step get one decimetre lower, each cell at most once in two seconds; and a squad clears the nearest heap within so many metres
  route: 20,                                                           // the horde looks for its way again at most every so many steps
  ways: 96,                                                            // and so many ways round the rubble are kept for the computer players, by goal and kind; the one nobody has asked for the longest goes first
};

/** The map as it was before anything fell, for good: `base` of every map made from it. */
/** Between places and cells of one map. */
const grain = ({ n: N }) => { const H = N * 2, mid = H - 2; return { N, C: N * N, X: c => c % N * 4 - mid, Z: c => floor(c / N) * 4 - mid, at: (x, z) => { const i = floor((x + H) / 4), j = floor((z + H) / 4); return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i; } }; };
const maps = new WeakMap(), whole = L => { let B = maps.get(L); if (!B) { B = Object.create(L); B.grid = { ...L.grid, walk: L.grid.walk.slice(), solid: L.grid.solid.slice(), nav: L.grid.nav.slice() }; B.unitFree = L.unitFree; B.root = L; maps.set(L, B); } return B; };
/**
 * A map on which houses can fall. V, the map to hand to everybody, has besides what a layout has:
 *   base, ground      the map before anything fell (whatever is worked out once per map is worked out from that one); this object
 *   grid.solid        1 a wall, 2 rubble higher than a man's chest: it stops bullets and lamps, but whoever stands on it can be seen and hit
 *   heavy, slow       per cell: cost for the horde in tenths (10: open street), as of the last route(), and what is left of its speed
 *   stand             what stands: { x0, x1, z0, z1, h }, whole houses and single bays; a new list whenever something has changed
 *   drag(kind, x, z)  what is left of a unit's speed there;  steep(kind, x, z, a, b): is the step from x, z to a, b too much for it
 *   rubble(x, z)      metres of rubble, smooth between the cells
 *   way(x, z, kind)   like navField() in field.js but round the rubble; null while there is none
 */
export class Ground {
  constructor(L, inPlace = false) {
    this.L = L = L.root ?? L; const { C } = this.F = grain(L.grid); this.plan = planOf(L); this.ruin = null; const B = whole(L), P = this.P = { walk: B.grid.walk, solid: B.grid.solid, nav: B.grid.nav, unitFree: B.unitFree }, V = this.V = inPlace ? L : Object.create(B);
    if (!inPlace) V.grid = { ...B.grid, walk: P.walk.slice(), solid: P.solid.slice(), nav: P.nav.slice() }; V.base = B;
    V.ground = this; V.heavy = new Uint8Array(C).fill(10); V.slow = new Float32Array(C).fill(1); V.stand = L.solids; this.left = Uint8Array.from(this.plan.bays, b => b.floors); this.high = new Uint8Array(C); this.used = P.walk.slice(); this.heaps = []; this.fallen = false; this.changed = -1; this.ways = new Ways(RULES.ways); this.age = 0; this.paid = -1;
    this.whole = new Uint8Array(this.plan.houses.length).fill(1); V.unitFree = (x, z, r) => P.unitFree(x, z, r) || (this.fallen && this.#open(x, z, r)); V.rubble = (x, z) => this.#deep(x, z) / 10;
    V.drag = (kind, x, z) => { if (!this.heaps.length || kind === 'owl') return 1; const d = this.#deep(x, z); return d ? max(0.12, 1 / pace(kind, d)) : 1; };
    V.steep = (kind, x, z, a, b) => { const s = RULES.steep[kind]; if (!s || !this.heaps.length) return false; const h = this.#deep(a, b); return h > s && h > this.#deep(x, z) + 1e-6; };
    V.way = (x, z, kind) => (this.age ? this.#way(x, z, kind) : null);
  }
  /** Decimetres of rubble at a point. */
  #deep(x, z) { const { N } = this.F, mid = N * 2 - 2, u = max(0, min(N - 1.001, (x + mid) / 4)), v = max(0, min(N - 1.001, (z + mid) / 4)), i = floor(u), j = floor(v), c = j * N + i, f = u - i, k = v - j, H = this.high; return (H[c] * (1 - f) + H[c + 1] * f) * (1 - k) + (H[c + N] * (1 - f) + H[c + N + 1] * f) * k; }
  /** Metres from a place to a bay, 0 inside. */
  far(q, x, z) { const [u, v] = toHouse(this.plan.houses[q.house], x, z); return hypot(max(q.x0 - u, 0, u - q.x1), max(q.z0 - v, 0, v - q.z1)); }
  /** A round unit where the map says there is a house: is what it touches gone. */
  #open(x, z, r) {
    const { L, plan, left } = this, T = L.TOWER; if ((L.ours ? !L.ours(x, z, r) : abs(x) > L.LINE - r || abs(z) > L.LINE - r) || hypot(x - T.x, z - T.z) < T.r + r) return false; let gone = false;
    for (let n = 0; n < L.solids.length; n++) { const b = L.solids[n]; if (x <= b.x0 - r || x >= b.x1 + r || z <= b.z0 - r || z >= b.z1 + r || !touches(b, x, z, r)) continue; const h = plan.houseOf[n] ?? -1; if (h < 0 || this.whole[h]) return false;
      const H = plan.houses[h]; gone = true; for (let i = H.first; i < H.first + H.count; i++) if (left[i] && this.far(plan.bays[i], x, z) < r) return false; }
    return gone;
  }
  /** Another match, or the same one after a jump: everything anew. */
  bind(ruin) { this.ruin = ruin; this.changed = -1; this.age = 0; this.ways.clear(); this.used.set(this.P.walk); this.V.heavy.fill(10); const all = this.update(true); this.route(); return all; }
  /** Takes over what the ruin has done since the last call. Returns null when there is nothing, else { cells: whose height or walls changed, houses: that lost or got back a bay }. */
  update(all = false) {
    const { ruin, plan, P, V, L, left, high } = this, { bays } = plan, { N, C, X, Z } = this.F, H8 = N * 2 - 8; if (!all && ruin.changed === this.changed) return null; this.changed = ruin.changed; const cells = [], houses = new Set(), touch = new Set();
    for (let i = 0; i < left.length; i++) if (all || left[i] !== ruin.left[i]) { if (left[i] !== ruin.left[i]) { houses.add(bays[i].house); if (!left[i] !== !ruin.left[i]) for (const c of plan.cells[i]) touch.add(c); } left[i] = ruin.left[i]; }
    if (houses.size) { this.fallen = false; for (const H of plan.houses) { let w = 1; for (let i = H.first; i < H.first + H.count; i++) if (left[i] < bays[i].floors) { w = 0; if (!left[i]) this.fallen = true; } this.whole[H.id] = w; }
      const s = []; L.solids.forEach((b, n) => { const h = plan.houseOf[n] ?? -1; if (h < 0 || this.whole[h]) { s.push(b); return; } const H = plan.houses[h]; for (let i = H.first; i < H.first + H.count; i++) if (left[i]) s.push(this.box(H, bays[i], left[i] * FLOOR)); }); V.stand = s; }
    for (let c = 0; c < C; c++) if (all || high[c] !== ruin.high[c]) { if (high[c] !== ruin.high[c] || (all && (V.grid.solid[c] !== P.solid[c] || V.grid.walk[c] !== P.walk[c]))) touch.add(c); high[c] = ruin.high[c]; }
    const inside = c => abs(X(c)) < L.LINE && abs(Z(c)) < L.LINE; if (touch.size) this.heaps = []; for (let c = 0; c < C && touch.size; c++) if (high[c]) this.heaps.push(c);
    for (const c of touch) {
      cells.push(c); const b = plan.cellBay[c], gone = b >= 0 && !left[b], d = high[c]; V.grid.walk[c] = P.walk[c] || (gone && plan.open[c] && inside(c)) ? 1 : 0; V.grid.solid[c] = P.solid[c] && !gone ? 1 : d >= (gone && this.#rim(c, b) ? RULES.stump : RULES.cover) ? 2 : 0;
      V.slow[c] = 1 / pace('horde', d);
    }
    if (houses.size) for (const h of houses) { const b = plan.houses[h].b; for (let j = floor((b.z0 + H8) / 4); j <= (b.z1 + H8 + 16) / 4; j++) for (let i = floor((b.x0 + H8) / 4); i <= (b.x1 + H8 + 16) / 4; i++) { const c = j * N + i; if (i >= 0 && j >= 0 && i < N && j < N) V.grid.nav[c] = V.unitFree(X(c), Z(c), 2.5) ? 1 : 0; } }
    return { cells, houses };
  }
  #rim(c, b) { const { X, Z } = this.F, q = this.plan.bays[b], [x, z] = toHouse(this.plan.houses[q.house], X(c), Z(c)); return (q.nb[0] < 0 && x + 4 >= q.x1) || (q.nb[1] < 0 && x - 4 < q.x0) || (q.nb[2] < 0 && z + 4 >= q.z1) || (q.nb[3] < 0 && z - 4 < q.z0); }
  /** Tells a Sight (shared/sight.js) which houses have changed. */
  relight(sight, houses) { const H = [...houses].map(h => this.plan.houses[h]), tops = []; for (const h of H) for (let i = h.first; i < h.first + h.count; i++) for (const c of this.plan.cells[i]) tops.push([c, this.left[i] * FLOOR]); sight.reshape(H.map(h => h.b), tops); }
  /** What is left of a bay, in the form the solids of a layout have. */
  box(H, q, h) { if (!H.turned) return { x0: q.x0, x1: q.x1, z0: q.z0, z1: q.z1, h }; const w = q.x1 - q.x0, d = q.z1 - q.z0, f = H.b.f, a = (abs(f[1]) * w + abs(f[0]) * d) / 2, b = (abs(f[0]) * w + abs(f[1]) * d) / 2; return { x: q.mx, z: q.mz, w, d, f, ry: H.b.ry, h, x0: q.mx - a, x1: q.mx + a, z0: q.mz - b, z1: q.mz + b }; }
  /** Has the ground changed so much that the horde should look for its way again. True once; from then on the bots look for theirs as well. */
  route() { const { used, high } = this, { heavy, grid: { walk } } = this.V; let yes = false; for (let c = 0; c < high.length; c++) { const v = dear(high[c]); if (v !== heavy[c] || walk[c] !== used[c]) { heavy[c] = v; used[c] = walk[c]; yes = true; } } if (yes) this.age++; return yes; }
  /** Distance fields for the computer players' feet and wheels. One is worked out anew in a step, no more; the others go by the old one meanwhile, or by the map without rubble. */
  #way(x, z, kind) {
    const { C, X, Z, at } = this.F, c0 = at(x, z), key = kind + c0, tick = this.ruin.tick; let o = this.ways.get(key); if (o?.age === this.age || this.paid === tick) return o?.d ?? null; this.paid = tick; const { nav } = this.V.grid, { high } = this, limit = RULES.steep[kind] ?? 255; let c = c0;
    if (!nav[c]) for (let k = 0, best = Infinity; k < C; k++) if (nav[k]) { const e = hypot(X(k) - X(c0), Z(k) - Z(c0)); if (e < best) { best = e; c = k; } }
    const cost = this.cost ??= new Uint8Array(C); cost.fill(10); for (const k of this.heaps) cost[k] = high[k] > limit ? 200 : min(200, round(pace(kind, high[k]) * 10)); o ??= this.ways.add(key, C); spread(nav, [[c, 0]], o.d, cost); o.age = this.age; return o.d;
  }
}

/* ---------------- the side that decides ---------------- */
/** S.ruin of a match. S.L is the map of a Ground. The pages follow with the bytes of takeNews() and snapshot() (docs/design/TECH.md, 楼塌怎么同步). */
export function createRuin(S, on = true) {
  const { L, state, field } = S, ground = L.ground, { plan } = ground, { C, X, Z, at } = ground.F, landed = [], ruin = new Ruin(e => { if (e.t === 'land') landed.push(e); ruin.log?.push(e); }, plan), books = { spent: 0, bots: 0, boss: 0, nBots: 0, nBoss: 0, houses: new Set(), corners: new Map() }, limit = min(plan.volume * RULES.most, RULES.units), bruise = [], worn = new Float32Array(C); let turn = 0; ground.bind(ruin);
  const units = i => plan.bays[i].area * plan.bays[i].floors * FLOOR * 0.3 / 1.6, size = h => { let v = 0; for (let i = h.first; i < h.first + h.count; i++) v += units(i); return v; };
  /** The books of a match. A corner of a house, up to RULES.corner of its bays, is paid for bay by bay; whoever goes on pays for the house as a whole, because from there on it can come down at a stroke. Computer players may bring down their part and
   * no more, so that they do not take the city apart before a person has had a shot, and the boss its own; nobody's part is anybody else's loss. */
  ruin.may = (b, by) => {
    if (books.houses.has(b.house)) return true; const h = plan.houses[b.house], whole = size(h), bot = state.players[by]?.bot, boss = by === 255, paid = books.corners.get(h.id) ?? 0; let down = 0, n = 0; for (let i = h.first; i < h.first + h.count; i++) if (i === b.id || ruin.eff(i) < plan.bays[i].floors) { down += units(i); n++; }
    const all = n > max(1, h.count * RULES.corner), v = (all ? whole : down) - paid; if (v <= 0) return true;
    const fresh = paid || n > 1 ? 0 : 1, part = min(1, RULES.open + (1 - RULES.open) * state.wave / MATCH.waves);                    // fresh: nobody has begun on this one yet
    if (books.spent + v > limit || (bot && ((all && whole > RULES.big) || books.bots + v > limit * RULES.bots || books.nBots + fresh > ceil(RULES.houses.bots * part))) || (boss && (books.boss + v > limit * RULES.bossShare || books.nBoss + fresh > RULES.houses.boss))) return false;
    books.spent += v; if (bot) { books.bots += v; books.nBots += fresh; } if (boss) { books.boss += v; books.nBoss += fresh; } if (all) books.houses.add(h.id); else books.corners.set(h.id, down); return true;
  };
  const bayAt = (x, z) => { for (const h of plan.houses) { const b = h.b; if (x < b.x0 || x > b.x1 || z < b.z0 || z > b.z1) continue; for (let i = h.first; i < h.first + h.count; i++) if (ruin.left[i] && !ground.far(plan.bays[i], x, z)) return plan.bays[i]; } return null; };
  const near = (x, z, r) => plan.houses.some(h => { const b = h.b; if (hypot(max(b.x0 - x, 0, x - b.x1), max(b.z0 - z, 0, z - b.z1)) > r) return false; for (let i = h.first; i < h.first + h.count; i++) if (ruin.left[i] && ground.far(plan.bays[i], x, z) <= r) return true; return false; });
  const chip = (x, z, dm) => { const c = at(x, z); if (c >= 0 && ruin.high[c]) ruin.tread(c, dm); }, AS = { rocket: 'rocket', bazooka: 'bazooka', missile: 'bazooka', strike: 'bomb' };

  /** What came down in this step: everybody in the street under it is dead, elites are hurt, and so are ours, but never to death. Not the boss by the houses it strikes itself: it did itself so much harm that 67 % of the matches were won instead of 57 % (200 each). */
  function bury() {
    const by = new Map(); for (const e of landed) { const k = e.by; let m = by.get(k); if (!m) by.set(k, m = new Map()); m.set(e.cell, (m.get(e.cell) ?? 0) + e.units); } landed.length = 0;
    for (const [slot, m] of by) { const hits = []; for (const [c, u] of m) { if (field.walkers[c] + field.runners[c] > 0) hits.push({ c, x: X(c), z: Z(c) }); for (const f of state.foes) if (slot !== 255 && abs(f.x - X(c)) < 2 + FOES[f.type].r && abs(f.z - Z(c)) < 2 + FOES[f.type].r) S.hitFoe(f, u * RULES.foe, slot, 'rubble');
        for (const p of state.players) if (!p.down && p.kind !== 'owl' && abs(p.x - X(c)) < 2.6 && abs(p.z - Z(c)) < 2.6) { const H = RULES.hurt, o = bruise[p.slot] ??= { t: -1e9, sum: 0 }; if (S.tick - o.t > H.again) { o.t = S.tick; o.sum = 0; } const d = min(u * H.unit, p.maxHp * H.most - o.sum, p.hp - p.maxHp * H.floor); if (d > 0) { o.sum += d; S.hurt(p, d); } } }
      if (hits.length) S.wipe(hits, slot, 'rubble'); }
  }
  /** Feet, tracks and shovels make heaps lower. */
  function trample() {
    const { heaps } = ground; if (!heaps.length) return; let told = 0; const down = (c, dm) => { worn[c] += dm; if (worn[c] < 1 || told >= RULES.wear) return; const k = floor(worn[c]); worn[c] -= k; ruin.tread(c, k); told++; };
    if (S.tick % 5 === 0) for (const c of heaps) { const n = field.walkers[c] + field.runners[c]; if (n > 0.3) down(c, n * RULES.feet * DT * 5); }
    for (const p of state.players) if (p.kind === 'anvil' && !p.down) { const c = at(p.x, p.z); if (c >= 0 && ruin.high[c] && S.priv[p.slot].speed > 0.3) down(c, RULES.tracks * DT); }
    for (const f of state.foes) if (f.type === 'boss') for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const c = at(f.x + i * 4, f.z + j * 4); if (c >= 0 && ruin.high[c]) down(c, RULES.boss * DT); }
    if (!S.calm) return; for (let k = 0, n = min(RULES.lull, ceil((heaps.length - S.tick % 20) / 20)); k < n; k++) { const c = heaps[turn++ % heaps.length]; if (ruin.high[c]) ruin.tread(c, 1); }
    if (S.tick % 10 === 0) for (const p of state.players) if (p.kind === 'wick' && !p.down) { let b = -1, m = RULES.hands; for (const c of heaps) { const d = hypot(X(c) - p.x, Z(c) - p.z); if (d < m && ruin.high[c]) { m = d; b = c; } } if (b >= 0) ruin.tread(b, 1); }
  }

  const settle = () => { const o = ground.update(); if (o?.houses.size) ground.relight(S.sight, o.houses); };

  return S.ruin = {
    ruin, ground, books, limit, on, near(x, z, r) { return this.on && near(x, z, r); },          // on: false, and no house takes any harm: the match goes bit for bit as it did before houses could fall (tools/ruin-match.mjs)
    /** Every house stands again and the books are empty: the test ground sets its scene anew. */
    reset() { ruin.reset(); ruin.tick = S.tick; books.spent = books.bots = books.boss = books.nBots = books.nBoss = 0; books.houses.clear(); books.corners.clear(); landed.length = bruise.length = 0; worn.fill(0); const o = ground.bind(ruin); ground.relight(S.sight, o.houses.size ? o.houses : new Set(plan.houses.map(h => h.id))); ruin.log?.push({ t: 'all' }); S.stale = true; },
    /** A place to try it: the middle of a street, a tall house of several bays squarely in front. Read off the map, so every city has one. near: [x, z] to look around. [x, z, angle], or null. */
    stand([x0, z0]) {
      let best = null; for (const h of plan.houses) { if (h.b.floors < 4 || h.count < 4) continue; const mz = (h.z0 + h.z1) / 2, mx = (h.x0 + h.x1) / 2; for (const [u, v, a, b] of [[h.x0, mz, -1, 0], [h.x1, mz, 1, 0], [mx, h.z0, 0, -1], [mx, h.z1, 0, 1]]) { const [wx, wz] = toMap(h, u, v), [px, pz] = toMap(h, u + a * 21, v + b * 21); let free = true; for (let d = 3; d <= 21 && free; d += 3) { const [qx, qz] = toMap(h, u + a * d, v + b * d); free = L.unitFree(qx, qz, 1.5); } if (!free || !L.unitFree(px, pz, UNITS.anvil.r)) continue;
        const score = hypot(px - x0, pz - z0) - h.b.floors * 4 - min(h.count, 12) * 2; if (!best || score < best.score) best = { score, x: px, z: pz, a: Math.atan2(wx - px, wz - pz), house: h.id }; } } return best; },
    /** First thing in every step. */
    step() {
      if (S.tick % RULES.route === 0) { settle(); if (ground.route()) S.stale = true; }  // as the last step left it: that is what the pages have before them at this moment too
      ruin.news.length = 0; ruin.levels.clear(); ruin.step(S.tick);                      // what the last step had to say has been sent, or nobody was listening
      if (landed.length) { if (S.done) landed.length = 0; else bury(); } if (!S.done) trample(); settle();
    },
    /** A tank round at the end of its way: into the wall ahead, or into a heap; and a burst in the street, r metres wide, into the houses beside it. */
    shell(x, z, dx, dz, slot, r = 0) { if (!this.on) return; for (let d = 0; d <= 3; d += 0.5) if (bayAt(x + dx * d, z + dz * d)) { ruin.hit('shell', x + dx * d, 2, z + dz * d, slot, dx, dz); return; } for (let d = 0; d <= 3; d += 1) { const c = at(x + dx * d, z + dz * d); if (c >= 0 && ruin.high[c]) { ruin.tread(c, 6); break; } } if (r) ruin.hit('shell', x, 2, z, slot, dx, dz, r); },
    /** Anything else that goes off. y: how high, when it is known; else on the roof it came down on, or in the street. r: as far as it kills it also shakes the houses (C-100): nobody has to aim at one. */
    blast(b) { const w = AS[b.w]; if (!w || !this.on) return; const q = bayAt(b.x, b.z); ruin.hit(w, b.x, b.y ?? (w === 'bazooka' ? 1.5 : q ? ruin.left[q.id] * FLOOR - 0.2 : 0.5), b.z, b.slot, 0, 0, q || b.house ? 0 : b.r ?? 0); if (!q) chip(b.x, b.z, 3); },
    /** Something huge strikes at x, z: every wall within `reach` metres shakes. slot 255: nobody of ours. */
    stomp(x, z, reach) { if (this.on) for (const h of plan.houses) { const [u, v] = toHouse(h, x, z), a = max(h.x0, min(h.x1, u)), b = max(h.z0, min(h.z1, v)); if (hypot(a - u, b - v) >= reach) continue; const [X1, Z1] = toMap(h, a, b); ruin.hit('boss', X1, 1, Z1, 255, X1 - x, Z1 - z); } },
    /** The boss or the siege beast on its way down a street puts its shoulder into the houses it passes, every RULES.ram seconds and only where one is within reach. Nobody is hurt but the wall; whoever stands under what falls is another matter. */
    shoulder(f, r) { if (!this.on || S.tick < (f.ram ?? 0)) return; f.ram = S.tick + 10; if (!near(f.x, f.z, r + 3)) return; f.ram = S.tick + RULES.ram / DT; this.stomp(f.x, f.z, r + 3); S.ev({ t: 'blast', x: f.x + Math.sin(f.ry) * 3, z: f.z + Math.cos(f.ry) * 3, r, w: 'stomp' }); },
    /** For somebody who points at a house or a heap and not at people: what his gun would hit there, { at, wall, a, house }, or null. */
    wall(p, range) { if (!this.on) return null; const dx = Math.sin(p.aim), dz = Math.cos(p.aim); for (let d = 3; d < range; d++) { const x = p.x + dx * d, z = p.z + dz * d, c = at(x, z); if (c < 0) return null; const heap = L.grid.solid[c] === 2; if (heap || bayAt(x, z)) return p.aimR < d - 6 ? null : { at: max(2, d - 1.5), wall: d - 0.5, a: p.aim, house: true }; if (L.grid.solid[c] && !(plan.cellBay[c] >= 0 && !ground.whole[plan.bays[plan.cellBay[c]].house])) return null; } return null; },   // a cell can lie half in a bay that is gone
    /** How fast an elite gets on where it stands: it climbs what the horde climbs. The boss walks on through what it has brought down itself. */
    pace(f) { const d = L.rubble(f.x, f.z) * 10; return !d || f.type === 'boss' ? 1 : 1 / pace('horde', d); },
  };
}

/* ---------------- a page that follows ---------------- */
/** The ruins of a match that is run somewhere else, for state.ruin. Whoever draws it sets ruin.log = [] and empties it once a frame. */
export function follower(ground) { const ruin = new Ruin(e => ruin.log?.push(e), ground.plan); ground.bind(ruin); return ruin; }
/** One frame of that match: bytes of takeNews(), or of snapshot() when full. Returns true when the horde goes another way now, at the same step as on the server. */
export function follow(ground, tick, bytes, full) {
  const { ruin } = ground; if (full) { ruin.restore(bytes); ruin.log?.push({ t: 'all' }); ground.bind(ruin); return true; }
  let turned = false; if (tick % RULES.route === 0) turned = ground.route(); ruin.step(tick, true); if (bytes.length) ruin.apply(bytes); ground.update(); return turned;
}
/** One number for all that stands and all that lies: the server sends it along every few seconds and a page that comes to another one asks for everything again. */
export function ruinSum(ruin) { let h = 2166136261; for (const a of [ruin.left, ruin.high]) for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return h >>> 0; }
export const NOTHING = new Uint8Array(0);
