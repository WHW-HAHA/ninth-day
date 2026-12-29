// The horde outside the wall (GDD C.37): not a stream on ten roads but a sea on all the land round the city. It comes in from the edge of the map, leans on the wall, slides along it to the nearest gate under
// attack or down, and packs into a wedge before it. What the director sends down an approach road is taken out of this sea, body for body; whoever is killed out here is one fewer to come.
//
// The people are in the same two arrays as everybody else (field.walkers), in cells nobody inside can reach, so every weapon finds them without knowing about the sea. Only the way they move is different: a twentieth
// of the cells a step, by a slope that is worked out when a gate comes under attack or changes hands. No draw from S.rand.
import { SEA, HORDE, DT } from '../shared/constants.js';
import { spread, UNIT } from './field.js';

const { min, max, exp, abs, hypot, sqrt, sin } = Math, KEEP = new WeakMap(), smooth = (a, b, v) => { const t = max(0, min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const inPoly = (x, z, p) => { let y = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) y = !y; return y; };

/**
 * What a map gives once and for all: land[c]: 1 where the sea can stand; home[c]: 1 inside the wall and on it; cells: those cells; at[c]: the place of a cell in that list, -1 outside; near: the four neighbours in the list (west, east, north, south); wall[k]: metres to the wall; still: what of the rules below depends on nothing but the place, worked out here once (lean: towards the wall, x and z; hug, base, lip, pace);
 * far[i][k]: metres on foot to gate i; edge, gate: places at the rim, where they come in, and how many of them there; rest[k]: 1, thinning out to 0 over the last metres before the rim; mouth[i]: [places, weights] round the far end of approach road i; blocks: the 16 m squares with land in them, { q, cells }.
 */
export function seaMap(layout) {
  const L = layout.root ?? layout; if (KEEP.has(L)) return KEEP.get(L);
  const { grid, cellX, cellZ, GATES, gateCells } = L, N = grid.n, C = N * N, outer = L.outer ?? GATES.length, canal = L.CANAL, water = (L.water ?? []).map(w => { const x = w.pts.map(p => p[0]), z = w.pts.map(p => p[1]); return { p: w.pts, x0: min(...x), x1: max(...x), z0: min(...z), z1: max(...z) }; });
  const road = new Uint8Array(C), land = new Uint8Array(C), home = new Uint8Array(C); for (let i = 0; i < outer; i++) for (const c of gateCells[i].approach) road[c] = 1;
  for (let c = 0; c < C; c++) { const x = cellX(c), z = cellZ(c); if (L.ours(x, z, 0)) { home[c] = 1; continue; } if (grid.solid[c] || road[c] || (canal && z > canal[0] && z < canal[1]) || water.some(w => x > w.x0 - 2 && x < w.x1 + 2 && z > w.z0 - 2 && z < w.z1 + 2 && inPoly(x, z, w.p))) continue; land[c] = 1; }
  for (let r = 0; r < 8; r++) { const more = []; for (let c = N; c < C - N; c++) if (!home[c] && grid.solid[c] && [1, -1, N, -N].some(d => home[c + d])) more.push(c); for (const c of more) home[c] = 1; }       // the towers of a gate belong to the wall; a ruin out there does not
  // leave a cell free along the water, or half of them would stand in it
  if (water.length) for (let c = N; c < C - N; c++) if (land[c] && [1, -1, N, -N].some(d => !land[c + d] && !home[c + d] && !road[c + d])) land[c] = 2; for (let c = 0; c < C; c++) if (land[c] === 2) land[c] = 0;
  const seeds = [], dist = new Uint16Array(C); for (let c = N + 1; c < C - N - 1; c++) if (land[c] && [1, -1, N, -N].some(d => home[c + d])) seeds.push([c, 0]); for (let i = 0; i < outer; i++) for (const c of gateCells[i].front) seeds.push([c, 0]); const mask = land.map((v, c) => v || road[c]); const bank = seeds.map(o => o[0]).filter((c, i) => i % 3 === 0); if (canal) for (let c = N + 1; c < C - N - 1; c++) if (land[c]) { const z = cellZ(c); if (z > canal[0] - 5 && z < canal[1] + 5) bank.push(c); }
  // left: metres to the rim, where they thin out. As the crow flies from the wall, with a slow waver, so that the outline is neither a circle nor a box; the far bank of the canal on Block 8 is a front of its own
  const left = new Float32Array(C), bx = bank.map(cellX), bz = bank.map(cellZ); for (let c = 0; c < C; c++) if (land[c]) { const x = cellX(c), z = cellZ(c), i = c % N, j = (c / N) | 0; let d = 1e12; for (let q = 0; q < bx.length; q++) { const u = bx[q] - x, v = bz[q] - z, e = u * u + v * v; if (e < d) d = e; } left[c] = min(SEA.deep - sqrt(d), min(i, j, N - 1 - i, N - 1 - j) * 4) + 9 * sin(x / 31 + z / 53) + 7 * sin(z / 23 - x / 71); if (left[c] <= 0) land[c] = 0; }
  for (let c = 0; c < C; c++) mask[c] = land[c] || road[c]; spread(mask, seeds, dist);
  const cells = []; for (let c = 0; c < C; c++) if (land[c]) cells.push(c); const n = cells.length, at = new Int32Array(C).fill(-1); cells.forEach((c, k) => { at[c] = k; }); const near = new Int32Array(n * 4), wall = Float32Array.from(cells, c => dist[c] * UNIT);
  cells.forEach((c, k) => { const i = c % N, j = (c / N) | 0; near[k * 4] = i ? at[c - 1] : -1; near[k * 4 + 1] = i < N - 1 ? at[c + 1] : -1; near[k * 4 + 2] = j ? at[c - N] : -1; near[k * 4 + 3] = j < N - 1 ? at[c + N] : -1; });
  const far = [], mouth = [], rest = Float32Array.from(cells, c => smooth(0, 40, left[c]));
  for (let i = 0; i < outer; i++) {
    for (const c of cells) mask[c] = 1; spread(mask, gateCells[i].front.map(c => [c, 0]), dist); far.push(Float32Array.from(cells, c => (dist[c] === 0xffff ? 9e3 : dist[c] * UNIT)));
    const g = GATES[i], w = g.half + 4, k = [], v = []; cells.forEach((c, q) => { const x = cellX(c) - g.x, z = cellZ(c) - g.z, f = x * g.d[0] + z * g.d[1], s = abs(x * g.d[1] - z * g.d[0]) - w; if (f > 96 && f < 185 && s < 80 && far[i][q] < 260) { k.push(q); v.push(1 / (1 + max(0, s) / 25)); } }); mouth.push([Int32Array.from(k), Float32Array.from(v)]);
  }
  const by = []; cells.forEach(c => { if ([1, -1, N, -N].some(d => road[c + d])) by.push([c, 0]); }); spread(land, by, dist); const lip = Float32Array.from(cells, c => dist[c] * UNIT);       // metres beside the nearest approach road
  const edge = [], gate = []; cells.forEach((c, k) => { const o = left[c]; if (o < SEA.rim && wall[k] > 30) { edge.push(k); gate.push(0.08 + smooth(0, 18, o) * (1 - o / SEA.rim)); } });
  const still = { lean: new Float64Array(n * 2), hug: new Float64Array(n), base: new Float64Array(n), lip: new Float64Array(n), pace: new Float64Array(n) }, a = [0, 0]; for (let k = 0; k < n; k++) { slope(near, wall, k, a); still.lean[k * 2] = a[0]; still.lean[k * 2 + 1] = a[1]; still.hug[k] = 0.75 * smooth(60, 15, wall[k]); still.base[k] = 0.03 + 0.97 * rest[k] + SEA.wall * exp(-wall[k] / 6); still.lip[k] = SEA.lip * exp(-lip[k] / 14); still.pace[k] = SEA.pace[0] + (SEA.pace[3] - SEA.pace[0]) * smooth(40, 130, wall[k]); }
  const Q = N / 4, squares = new Map(); for (const c of cells) { const q = (((c / N) | 0) >> 2) * Q + ((c % N) >> 2); if (!squares.has(q)) squares.set(q, []); squares.get(q).push(c); }
  const map = { L, N, land, home, cells: Int32Array.from(cells), at, near, wall, far, rest, edge: Int32Array.from(edge), gate: Float32Array.from(gate), mouth, still, outer, Q, blocks: [...squares].map(([q, cells]) => ({ q, cells })) }; KEEP.set(L, map); return map;
}

/** Down the slope of f at place k, a unit vector. */
function slope(near, f, k, o) { const w = near[k * 4], e = near[k * 4 + 1], u = near[k * 4 + 2], d = near[k * 4 + 3], v = f[k], X = (w < 0 ? v : f[w]) - (e < 0 ? v : f[e]), Z = (u < 0 ? v : f[u]) - (d < 0 ? v : f[d]), l = hypot(X, Z) || 1; o[0] = X / l; o[1] = Z / l; }
const DOWN = [0, 0];
/** Which way it leans, given which gates pull: those under attack and those that are down. Pure, so that a page works it out by itself. goal[k]: the gate a place belongs to; reach[k]: metres to it, SEA.quiet more for one that nobody attacks; x, z: the way, a unit vector. */
export class SeaFlow {
  constructor(layout) { const M = this.M = seaMap(layout); Object.assign(this, SeaFlow.table(M.cells.length)); this.key = ''; this.pull = []; }
  static table(n) { return { goal: new Uint8Array(n), reach: new Float32Array(n), x: new Float32Array(n), z: new Float32Array(n) }; }
  /** Which gates pull now, if that is not what this has been worked out for; else null: those under attack, those that are down, and gates[].next, those the next wave goes for. All three go over the wire (GATE in src/net/protocol.js): whatever else is to count here has to go there too, or a page and the server lean different ways (TECH.md 10.4.1). gates: as in the state. */
  news(gates) { const { outer } = this.M, { pull } = this, on = i => +!!(gates[i].hot || gates[i].broken || gates[i].next); let same = pull.length === outer; for (let i = 0; i < outer && same; i++) same = pull[i] === on(i); return same ? null : Array.from({ length: outer }, (_, i) => on(i)); }
  /** All of it at once. Returns whether anything has changed. */
  aim(gates) { const pull = this.news(gates), n = this.goal.length; if (!pull) return false; this.goals(this, pull, 0, n); this.ways(this, 0, n); this.pull = pull; this.key = pull.join(''); return true; }
  /** First half, for the places a to b: whose they are. Into the table T. */
  goals(T, pull, a, b) { const { far, outer } = this.M, { goal, reach } = T; for (let k = a; k < b; k++) { let m = 1e9, g = 0; for (let i = 0; i < outer; i++) { const e = far[i][k] + (pull[i] ? 0 : SEA.quiet); if (e < m) { m = e; g = i; } } goal[k] = g; reach[k] = m; } }
  /** Second half, once every place has its goal: far out they make for the wall, close to a gate for the gate; and between two gates they press against the wall first. */
  ways(T, a, b) {
    const { near, wall, still: { lean, hug } } = this.M, { reach, x, z } = T, o = DOWN;
    for (let k = a; k < b; k++) { const t = wall[k] < SEA.slide ? 1 : smooth(SEA.gather[1], SEA.gather[0], reach[k]) * (1 - hug[k] * smooth(SEA.wide, SEA.wide + 30, reach[k])); slope(near, reach, k, o); const X = lean[k * 2] * (1 - t) + o[0] * t, Z = lean[k * 2 + 1] * (1 - t) + o[1] * t, l = hypot(X, Z) || 1; x[k] = X / l; z[k] = Z / l; }
  }
  /** Into a flow as buildFlow() makes it, two signed bytes a cell, for whoever draws the crowd. */
  into(flow) { const { cells } = this.M; for (let k = 0; k < cells.length; k++) { flow[cells[k] * 2] = Math.round(this.x[k] * 127); flow[cells[k] * 2 + 1] = Math.round(this.z[k] * 127); } }
}

/** How thick the sea lies where nobody gathers, in bodies a cell: the one place where city, wave and difficulty come in. The rest of it is what the director is about to send. tide: 1 when a wave is called, 0 when it is over; boss: 0 to 1. */
export const seaLevel = ({ flow = 1, wave = 1, difficulty = 1, tide = 1, boss = 0 }) => SEA.layer * flow * difficulty * (SEA.ebb + (1 - SEA.ebb) * Math.max(tide, boss)) * (1 + SEA.rise * (max(1, wave) - 1)) * (1 + (SEA.boss - 1) * boss);

const SEA_PIECE = 4000, SEA_PIECES = 4, SHIFT = 0.5, SLOW = 0, BACK = 0, EASE = 0.15, RISE = 0.06;                  // places in a piece, and pieces a step; and which share of what is still in the wrong place goes over in a round of two seconds; SLOW, BACK: the two limits of GD-087 for the night, both off (0) until the art review has seen a night on film (GD-100), the numbers are only what was tried: SLOW = 0.2, no place gains or loses more than a fifth of its people in a round, a tenth a second; BACK = 40, they go only from where the wall is 40 m off and come only to where the gate is. With both on the crowd is not there when the next wave is called: a place where nobody stands stays empty; EASE: and how much of the people of a wave that has just been planned; RISE: more than that share of all of them never come in from the edge in one round, or a page would be too far behind
/** S.sea of a match. load(i): bodies the director still has to send to gate i, now and soon. level(): see seaLevel. S.ahead(): which gates the next wave goes for and how far that shows, see director.js. */
export function createSea(S, { load, level }) {
  const { field, state } = S, W = field.walkers, flow = new SeaFlow(S.L), M = flow.M, { cells, near, edge, mouth, outer, Q, wall, still } = M, n = cells.length, each = () => new Float32Array(outer);
  const at = new Float32Array(n * 2), debt = each(), owe = each(), melt = each(), goalN = each(), give = each(), thick = each(), push = each(), out = each(), cap = each(), rear = each(), into = new Uint8Array(outer), dry = new Uint8Array(outer), held = each().fill(-1), STEPS = SEA.steps, stats = state.stats; let stock = each(), next = each(), coarse = new Float32Array(Q * Q), fresh = new Float32Array(Q * Q), phase = 0, round = 0, fresh1 = true, total = 0, short = false, purse = 0, more = 0, keep = 0, whole = true, mixed = false;       // short: somebody has to come in from the edge in this round; purse: bodies on their way from one gate to another, more: which share of the places they go to takes them in, see lean(); whole: a round has been gone through since the gates that pull last changed; mixed: this one was not begun anew at such a change, so its sums are counted at the end; cap: the most that may be owed at a gate; dry: that much is owed, nobody comes in there any more; held: how many of those still to be sent gather there by now
  // Everything that hangs on which gates pull, twice: `now` is in use, `then` is where the next one is worked out while everybody goes on by the old one. flow: the four tables of a SeaFlow.
  // at: two numbers a place, how many stood there when it was last looked at and how many there is room for in this round. job, how: everything else part() needs of a place, in the order it goes through them, so that it reads them in one go:
  // place, cell, gate + 16 for each neighbour whose turn comes later, square, the one or two places before it with their cells, the four beside it; and how fast, and which share goes to either
  const table = flow => ({ flow, shape: new Float32Array(n), size: each(), body: each(), rim: each(), job: new Int32Array(n * 12), how: new Float32Array(n * 3) }); let now = table(flow), then = null, work = null;
  const line = new Int32Array(n), rank = new Int32Array(n), D = [-1, 1, -M.N, M.N], step1 = SEA.gather[1], key = new Uint16Array(n), heads = new Int32Array(2048), square = Int32Array.from(cells, c => (((c / M.N) | 0) >> 2) * Q + ((c % M.N) >> 2));
  /** The shape it settles into: even over the land, a row on the wall, packed round the gates that pull, and along the approach roads. Times thick[gate], which comes from how many there are. */
  function form(T, a, b) { const { shape, size, body, flow: { goal, reach } } = T, { base, lip } = still; for (let k = a; k < b; k++) { const g = goal[k]; shape[k] = base[k] + SEA.camp * exp(-reach[k] / SEA.wide) + lip[k] * smooth(170, 90, reach[k]); size[g]++; body[g] += shape[k]; } }
  /** Those in front go first, so that nobody is moved twice in a round and a column does not jam on itself. line: the places in that order; rank: where each stands in it. */
  function sort(T) {
    const { reach, goal } = T.flow; edge.forEach((k, q) => { T.rim[goal[k]] += M.gate[q]; }); heads.fill(0); for (let k = 0; k < n; k++) { key[k] = min(2046, min(reach[k], step1 + wall[k]) * 2); heads[key[k] + 1]++; } for (let i = 1; i < 2048; i++) heads[i] += heads[i - 1]; for (let k = 0; k < n; k++) { const o = heads[key[k]]++; line[o] = k; rank[k] = o; }
  }
  function queue(T, from, to) {
    const { job, how, flow: { reach, goal, x, z } } = T, { pace } = still;
    for (let o = from, q = from * 12; o < to; o++, q += 12) {
      const k = line[o], X = x[k], Z = z[k], near1 = smooth(SEA.gather[1], SEA.gather[0], reach[k]), rate = wall[k] < SEA.slide && reach[k] > SEA.wide ? SEA.pace[1] : pace[k] * (1 - near1) + SEA.pace[2] * near1;
      const a = X < 0 ? 0 : 1, b = Z < 0 ? 2 : 3, c = cells[k], s = X * X < 0.02 ? -1 : near[k * 4 + a], t = Z * Z < 0.02 ? -1 : near[k * 4 + b]; let later = 0; for (let i = 0; i < 4; i++) { const v = job[q + 8 + i] = near[k * 4 + i]; if (v >= 0 && rank[v] > o) later |= 16 << i; }
      job[q] = k; job[q + 1] = c; job[q + 2] = goal[k] | later | (a | (b & 1) << 1) << 8 | (wall[k] >= BACK ? 1024 : 0) | (M.far[goal[k]][k] >= BACK ? 2048 : 0); job[q + 3] = square[k]; job[q + 4] = s; job[q + 5] = c + D[a]; job[q + 6] = t; job[q + 7] = c + D[b]; how[o * 3] = rate; how[o * 3 + 1] = X * X; how[o * 3 + 2] = Z * Z;
    }
  }
  /** All of that for the gates that pull now, in pieces of SEA_PIECE places: by number and never by the clock, so that every machine turns at the same step. */
  function* turn(T, pull) {
    const P = SEA_PIECE, F = T.flow; T.size.fill(0); T.body.fill(0); T.rim.fill(0); for (const f of [(a, b) => flow.goals(F, pull, a, b), (a, b) => flow.ways(F, a, b), (a, b) => form(T, a, b)]) for (let a = 0; a < n; a += P) { f(a, min(n, a + P)); yield; }
    sort(T); yield; for (let a = 0; a < n; a += P) { queue(T, a, min(n, a + P)); yield; }
  }
  /** The new tables take over; the old ones are for the next time. */
  function swap(pull) { const o = now, { goal, reach, x, z } = flow; now = then; then = o; Object.assign(flow, now.flow); o.flow = { goal, reach, x, z }; now.flow = flow; flow.pull = pull; flow.key = pull.join(''); }
  /** Once a round: how many belong before each gate, and how many of them have to come in from the edge. No more is owed than SEA.spare of those still to come; the rest was shot for nothing and is forgotten. Where that much is owed nobody comes in from the edge any more, until the next wave is planned: those who stand there are all there are (GD-048, GD-085). */
  function plan() {
    const { size, body, rim, shape } = now, base = level(), ahead = S.ahead?.(), wane = 1 - (ahead?.k ?? 0), front = i => { const { hot } = state.gates[i], to = ahead?.gates.includes(i); return 1 + (SEA.main - 1) * (hot && to ? 1 : hot ? wane : to ? ahead.k : 0); }; let all = 0, have = 0, lack = 0; for (let i = 0; i < outer; i++) { const l = load(i), c = l * SEA.spare; if (c > cap[i] + 1) dry[i] = 0; cap[i] = c; if (debt[i] > 0.5 && debt[i] >= c * 0.99) dry[i] = 1; else if (debt[i] < c * 0.9) dry[i] = 0; debt[i] = min(debt[i], c); const due1 = l - debt[i]; held[i] = held[i] < 0 || due1 < held[i] ? due1 : held[i] + (due1 - held[i]) * EASE; goalN[i] = base * size[i] * front(i) + held[i]; if (dry[i] && !ahead?.gates.includes(i)) goalN[i] = min(goalN[i], stock[i]); thick[i] = goalN[i] / max(1, body[i]); push[i] = SEA.push * min(1, max(0, 1.25 - 1.25 * stock[i] / max(1, goalN[i]))); give[i] = (dry[i] ? min(goalN[i], stock[i]) : goalN[i]) - stock[i]; all += give[i]; have += stock[i]; }
    for (let i = 0; i < outer; i++) { give[i] = max(0, give[i]); lack += give[i]; } short = false; const k = lack > 0 ? min(1, max(0, all) / lack, RISE * max(4000, have) / (SEA.fill * lack)) : 0; for (let i = 0; i < outer; i++) { give[i] *= rim[i] > 1 ? k * SEA.fill / rim[i] : 0; if (give[i] > 0) short = true; melt[i] = stock[i] > 1 ? min(0.4, owe[i] / stock[i]) : 0; } total = have;
    const { goal } = flow; for (let k = 0; k < n; k++) { const g = goal[k], v = (shape[k] + push[g] * (0.05 + 0.95 * M.rest[k])) * thick[g] * SEA.slack; at[k * 2 + 1] = v < SEA.most ? v : SEA.most; }       // push: where many are still missing they come on closer together, so that they are there in time
    lean(ahead?.gates ?? (state.phase === 'boss' ? state.gates.flatMap((g, i) => (g.hot && i < outer ? [i] : [])) : null), have);
  }
  /**
   * Nobody gets from one gate to the next on foot in the seconds between two waves. So while it shows where the next one goes, and in the last fight whenever other gates have their turn, the crowd shifts in the dark (GD-059): away from
   * those too many before the other gates, and just as many more stand before these. As many as ever, no one new and nothing off the debts; no one goes or comes where a lamp falls, and the even layer over all the land stays (keep). to: the gates they go to, or null.
   */
  const daylight = () => state.players.some(p => S.priv[p.slot].cmd.day);      // a match by day, whoever plays in it: one would see people vanish and others stand there from nowhere (GD-087): then nobody is moved
  const gain = (v, most) => { const m = max(0, most - v) * SHIFT; return SLOW ? min(m, v * SLOW) : m; };      // how many more a place takes in a round
  function lean(to, have) {
    out.fill(0); keep = level(); if (!to || daylight()) { if (purse < 0.5) into.fill(0); more = 1; return; } let all = 0, over = 0, less = 0, room = 0; rear.fill(0); for (let i = 0; i < outer; i++) { all += goalN[i]; into[i] = +to.includes(i); } const f = have / max(1, all), { goal } = flow, { seen } = S.sight;
    for (let i = 0; i < outer; i++) { const d = stock[i] - goalN[i] * f; if (into[i]) less += max(0, -d); else if (d > 0) { out[i] = d; over += d; } }
    for (let k = 0; k < n; k++) { const g = goal[k], c = cells[k]; if (seen[c]) continue; if (into[g]) { if (M.far[g][k] >= BACK) room += gain(W[c], at[k * 2 + 1]); } else if (wall[k] >= BACK) rear[g] += max(0, W[c] - keep); }
    const go = max(0, min(over * SHIFT, less * SHIFT, room) - purse); more = room > 0 ? min(1, (go + purse) / room) : 0; for (let i = 0; i < outer; i++) out[i] = out[i] > 0 && rear[i] > 1 ? min(SLOW * 0.95 || SHIFT, go * out[i] / over / rear[i]) : 0;
  }
  const put = (k, v) => { W[cells[k]] += v; at[k * 2] += v; };
  /** all: how many there are to be, if that is given: whoever is there already is only shared out anew. */
  function seed(all = 0) {
    settle(); plan(); const { shape } = now, want = k => min(SEA.most, shape[k] * thick[flow.goal[k]]); let f = 1; if (all) { let n1 = 0; for (let k = 0; k < n; k++) n1 += want(k); f = all / max(1, n1); }
    for (let k = 0; k < n; k++) { const v = want(k) * f; put(k, v); stats.spawned += v; stock[flow.goal[k]] += v; total += v; coarse[square[k]] += v; }
  }
  /** In the very first step the first wave is planned, and nobody has seen them yet: as many as there were, thick where it will come. */
  function begin() { const all = total; for (let k = 0; k < n; k++) { stats.spawned -= W[cells[k]]; W[cells[k]] = at[k * 2] = 0; } total = 0; stock.fill(0); coarse.fill(0); held.fill(-1); seed(all); }
  function part(p) {                                                   // one twentieth of the places: who has died here, who goes on, who has gone down the road
    const a = Math.floor(n * p / STEPS), b = Math.floor(n * (p + 1) / STEPS), pace = HORDE.walker * HORDE.dark * field.haste * DT * STEPS / 4, { job, how } = now, { seen } = S.sight;
    for (let o = a, q = a * 12; o < b; o++, q += 12) {
      const k = job[q], c = job[q + 1], bits = job[q + 2], g = bits & 15; let v = W[c]; const lost = at[k * 2] - v; if (lost > 0.01) debt[g] += lost; if (v > 0 && melt[g] > 0) { const m = v * melt[g]; v -= m; owe[g] -= m; stats.spawned -= m; } if (out[g] > 0) { if (bits & 1024 && !seen[c]) { const m = min(v * out[g], max(0, v - keep)); if (S.sea.moved && m > 0) S.sea.moved(k, -m, v); v -= m; purse += m; stats.spawned -= m; } } else if (purse > 0 && into[g] && bits & 2048 && !seen[c]) { const m = min(purse, more * gain(v, at[k * 2 + 1])); if (S.sea.moved && m > 0) S.sea.moved(k, m, v); v += m; purse -= m; stats.spawned += m; } let count = v;
      if (v > 0.002) {
        const v0 = v, s = min(0.9, pace * how[o * 3]); for (let e = 0; e < 2; e++) { const t = job[q + 4 + e * 2]; if (t < 0) continue; const T = job[q + 5 + e * 2], x = W[T], w = v0 * s * how[o * 3 + 1 + e], f = at[t * 2 + 1] - x, m = w < f ? w : f; if (m > 0) { W[T] = x + m; at[t * 2] += m; v -= m; if (bits & (e ? 16 << (2 + (bits >> 9 & 1)) : 16 << (bits >> 8 & 1))) count -= m; } }       // whoever goes to a place whose turn is still to come is counted there
        const h = (k + round) & 3, t = job[q + 8 + h]; if (t >= 0) {       // and they make room for each other, whichever way there is some: behind a gate that has gone quiet, in a corner nobody comes through
          const a = at[k * 2 + 1], b = at[t * 2 + 1], T = c + D[h], y = W[T], d = v / a - y / b; if (d > 0.12) { const m = min(v * 0.5, d * 0.4 * (a < b ? a : b)); W[T] = y + m; at[t * 2] += m; v -= m; if (bits & 16 << h) count -= m; } }
      }
      W[c] = at[k * 2] = v; next[g] += count; fresh[job[q + 3]] += count;
    }
  }
  function road(i) {                                                   // those who set out down an approach road leave the crowd at its far end
    const [list, weight] = mouth[i], all = owe[i]; if (owe[i] < 0.5 || !list.length) return; let have = 0; for (let q = 0; q < list.length; q++) have += W[cells[list[q]]] * weight[q]; if (have < 1) return;
    const f = min(0.5, all * SEA.head / have); let sum = 0; for (let q = 0; q < list.length; q++) { const k = list[q], m = W[cells[k]] * weight[q] * f; if (m > 0) { put(k, -m); sum += m; } } owe[i] -= sum; stats.spawned -= sum;
  }
  /** At once, before the match begins. A match without the sea never gets here, and its flow stays empty out there. */
  function settle() { const pull = flow.news(state.gates); if (!pull) return; for (const _ of turn(now, pull)); flow.pull = pull; flow.key = pull.join(''); }
  return S.sea = {
    map: M, flow, debt, stock: () => stock, on: true,
    get total() { return total; },
    /** Bodies in each 16 m square, as of the last round; for the wire and for whoever aims rockets. */
    get coarse() { return coarse; },
    /** Of n bodies that would set out for gate i, how many are left to come: those killed out here do not, up to SEA.spare of them. */
    settle(i, n) { const k = min(n * SEA.spare, debt[i]); debt[i] -= k; return n - k; },
    /** n bodies have appeared at the far end of approach road i: they came out of the sea. */
    left(i, n) { owe[i] += n; },
    /** Before the first step: they are there already. */
    seed,
    step() {
      const laid = field.laid; field.laid = false; if (!this.on) return laid; if (fresh1) { fresh1 = false; if (S.tick <= 1 && S.ahead?.()) { begin(); return true; } }
      if (!work) { const pull = flow.news(state.gates); if (pull) { then ??= table(SeaFlow.table(n)); work = { pull, it: turn(then, pull) }; } }
      let turned = false; for (let q = 0; work && q < SEA_PIECES; q++) if (work.it.next().done) { swap(work.pull); work = null; turned = true; }
      // the new order begins a new round: half a round by either would leave those nearest the gates out of the sums, and count others twice. But not twice in one round: if it is always other gates, everybody still has his turn (TECH-056)
      if (turned) { if (whole) { phase = 0; round++; next.fill(0); fresh.fill(0); whole = false; } else mixed = true; stock.fill(0); for (let k = 0; k < n; k++) stock[flow.goal[k]] += W[cells[k]]; plan(); out.fill(0); more = 0; } part(phase); road(S.tick % 10 < outer ? S.tick % 10 : 0);
      if (short) { const { goal } = flow, { gate } = M; for (let q = phase; q < edge.length; q += STEPS) { const k = edge[q], g = give[goal[k]]; if (!(g > 0)) continue; const m = min(g * gate[q], at[k * 2 + 1] * 1.6 + 0.1 - W[cells[k]]); if (m > 0) { put(k, m); stats.spawned += m; } } }
      if (++phase === STEPS) { phase = 0; round++; [stock, next] = [next, stock]; next.fill(0); [coarse, fresh] = [fresh, coarse]; fresh.fill(0); whole = true; if (mixed) { mixed = false; stock.fill(0); coarse.fill(0); for (let k = 0; k < n; k++) { const v = W[cells[k]]; stock[flow.goal[k]] += v; coarse[square[k]] += v; } } plan(); for (let i = 0; i < outer; i++) owe[i] *= 0.75; } return turned || laid;
    },
    /** The match is over and nobody steps any more: the way they lean, as the gates are now, for whoever still looks at it. */
    finish() { if (!this.on) return; if (work) { for (const _ of work.it); swap(work.pull); work = null; } const pull = flow.news(state.gates); if (pull) { then ??= table(SeaFlow.table(n)); for (const _ of turn(then, pull)); swap(pull); } },
    /** For tests and tools. want: how many belong before each gate, held: how many of those are still to be sent; cap, dry: see above. moved(place, number, how many stood there): called for everybody who is shifted to another gate. */
    books: { want: goalN, held, cap, dry }, moved: null,
    /** Empties the land: the test ground, and the end of it. */
    clear() { this.on = false; for (let k = 0; k < n; k++) { stats.spawned -= W[cells[k]]; W[cells[k]] = at[k * 2] = 0; } total = 0; stock.fill(0); coarse.fill(0); },
  };
}

/** The sea as it travels: one small number for each 16 m square with land in it, a twentieth of them a step. Which squares, both ends know. */
export class SeaWire {
  constructor(layout) {
    const M = this.M = seaMap(layout), B = M.blocks, at = new Int32Array(M.Q * M.Q).fill(-1); B.forEach((b, i) => { at[b.q] = i; }); this.levels = new Uint8Array(B.length); this.rows = Math.ceil(B.length / SeaWire.W); this.sum = new Float32Array(M.Q * M.Q); this.dirty = true;
    // every cell takes from the four squares whose middles lie round it, as far as there is land in them; and a grain of its own, for people do not stand evenly
    this.from = new Int32Array(M.cells.length * 4); this.part = new Float32Array(M.cells.length * 4); M.cells.forEach((c, k) => {
      const u = (c % M.N - 1.5) / 4, v = (((c / M.N) | 0) - 1.5) / 4, i = Math.floor(u), j = Math.floor(v), h = Math.sin(c * 127.1) * 43758.5453, grain = 0.7 + 0.6 * (h - Math.floor(h)); let s = 0; for (let q = 0; q < 4; q++) { const x = i + (q & 1), z = j + (q >> 1), b = x < 0 || z < 0 || x >= M.Q || z >= M.Q ? -1 : at[z * M.Q + x], w = b < 0 ? 0 : (q & 1 ? u - i : 1 - u + i) * (q >> 1 ? v - j : 1 - v + j); this.from[k * 4 + q] = max(0, b); this.part[k * 4 + q] = w; s += w; }
      for (let q = 0; q < 4; q++) this.part[k * 4 + q] *= s > 0 ? grain / s : 0;
    });
  }
  /** One row of the table: eight squares from the sums of S.sea.coarse. */
  take(r, coarse) { const B = this.M.blocks, o = ROW; for (let k = 0; k < SeaWire.W; k++) { const b = B[r * SeaWire.W + k], v = b && coarse ? coarse[b.q] / b.cells.length : 0; o[k] = v > 0.01 ? max(1, min(63, Math.round(sqrt(v / SEA.most) * 63))) : 0; } return o; }
  give(r, o) { for (let k = 0; k < SeaWire.W; k++) { const i = r * SeaWire.W + k; if (i < this.levels.length && this.levels[i] !== o[k]) { this.levels[i] = o[k]; this.dirty = true; } } }
  /** Into the field of a page: bodies in each cell of the land, and field.sea, the same sums as S.sea.coarse. */
  show(field) {
    field.sea = this.sum; if (!this.dirty) return; this.dirty = false; const { cells, blocks } = this.M, W = field.walkers, { from, part, levels } = this, v = VALUE; blocks.forEach((b, i) => { this.sum[b.q] = v[levels[i]] * b.cells.length; });
    for (let k = 0, q = 0; k < cells.length; k++, q += 4) W[cells[k]] = v[levels[from[q]]] * part[q] + v[levels[from[q + 1]]] * part[q + 1] + v[levels[from[q + 2]]] * part[q + 2] + v[levels[from[q + 3]]] * part[q + 3];
  }
}
SeaWire.W = 8; const ROW = new Array(8).fill(0), VALUE = Float32Array.from({ length: 64 }, (_, i) => (i / 63) ** 2 * SEA.most);
