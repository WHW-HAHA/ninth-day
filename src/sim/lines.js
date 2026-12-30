// Lines of defence (docs/design/CITIES.md 0.5). How many lines there are, how many barricades each has and what shape it is, is the map's affair: this file only knows that a barricade has a line number, or none where there is one line.
// Nothing here is final: a fallen barricade can be sealed again (C-097) and with enough of them the line is won back, a street can be shut with a heap of whatever is at hand, and a horde that gets nowhere at one barricade goes to another.
// Sealing and heaps are there on every map. As long as nobody asks for either, nothing here changes a match: no draw from S.rand, so Block 8 runs bit for bit as it did without them (tools/sim-test.mjs).
import { FOES, GATE, HORDE, LINES, MATCH, UNITS, DT } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';

const { abs, hypot, max, min, round, sign } = Math;
/** What keeps the horde from walking through barricade i, for buildFlow(): 1 it is down, 2 it holds and the horde has given up on it, 0 it stands. Only barricades further in than the first line; null on a map without any. */
export const innerDown = (layout, gates) => (layout.lines ? gates.slice(layout.outer).map(g => (g.broken ? 1 : g.firm ? 2 : 0)) : null);

/**
 * How every line stands, outermost first: [{ down, of, lost }], null on a map with one line. lost: so many of its barricades are down that it counts as lost, until most of them are up again; was: what this gave the last time.
 * Kept in state.lines by the match and by a page in a networked one, which works it out from the barricades it is sent: whoever draws the city asks here which part of it is burnt and dark (layout.zones[i].line, layout.depots[i].line).
 */
export const linesOf = (layout, gates, was = null) => layout.lines?.map((_, k) => { const own = gates.filter((g, i) => layout.GATES[i].line === k), down = own.filter(g => g.broken).length; return { down, of: own.length, lost: down >= own.length * (was?.[k].lost ? LINES.back : LINES.lost) }; }) ?? null;
/** How many barricades of line k still have to be put up again before it counts as won back; 0 when it is ours, or on a map with one line. */
export const toGo = (state, k) => { const l = state.lines?.[k]; return l?.lost ? max(0, l.down - Math.ceil(l.of * LINES.back) + 1) : 0; };

/* ---------- sealing a barricade and heaping up a street: may this unit, here and now. The page asks the same functions as the server; they read nothing but the state and the map ---------- */
/** Bodies within r metres, counted like Field.count(). */
function bodies(L, { walkers: W, runners: R }, x, z, r) { let s = 0; const N = L.grid.n, H = N * 2, a = v => max(0, Math.floor((v - r + H) / 4)), b = v => min(N - 1, Math.floor((v + r + H) / 4)); for (let j = a(z); j <= b(z); j++) for (let i = a(x); i <= b(x); i++) { const d = hypot(i * 4 + 2 - H - x, j * 4 + 2 - H - z); if (d < r + 2) s += (W[j * N + i] + R[j * N + i]) * min(1, (r + 2 - d) / 4); } return s; }
const calm = s => s.phase === 'lull' || (s.phase === 'boss' && s.phaseT < MATCH.hush), over = s => s.phase === 'dawn' || s.phase === 'lost';
/** Who is about at barricade i: { n: bodies, most: with more than that nobody can work there, foe: something big is close }. */
export function throng(state, L, i) { const g = L.GATES[i]; return { n: bodies(L, state.field, g.x - g.d[0] * 5, g.z - g.d[1] * 5, GATE.clearR), most: calm(state) ? GATE.lullClearN : GATE.clearN, foe: state.foes.some(f => f.hp > 0 && !FOES[f.type].soft && hypot(f.x - g.x, f.z - g.z) < 14) }; }
/** The fallen barricade this unit stands at, the nearest; -1 when there is none within reach of its hands. */
export function sealAt(state, L, p, reach = GATE.repairRange) { let b = -1, m = reach; L.GATES.forEach((g, i) => { if (!state.gates[i].broken) return; const d = hypot(p.x - g.x, p.z - g.z); if (d <= m) { m = d; b = i; } }); return b; }
/** Why this unit cannot begin to seal barricade i, or '': 'down', 'phase', 'hands' (a flyer), 'stands' (it has not fallen), 'far', 'busy' (somebody else is at it), 'merit', 'foe', 'crowd'. */
export function sealWhy(state, L, p, i) {
  const g = state.gates[i], G = L.GATES[i]; if (!g || p.down) return 'down'; if (over(state)) return 'phase'; if (!UNITS[p.kind].repair) return 'hands'; if (!g.broken) return 'stands'; if (hypot(p.x - G.x, p.z - G.z) > GATE.repairRange) return 'far'; if (g.seal && g.seal !== p.slot + 1) return 'busy';
  if (p.merit < LINES.reseal) return 'merit'; const t = throng(state, L, i); return t.foe ? 'foe' : t.n > t.most ? 'crowd' : '';
}
/** The cells of a heap from kerb to kerb: the middle one and which way it faces say it all, so that is what goes over the wire. As the map was built, whatever has fallen since. null: no street there, or too wide. No two cells touch only at a corner, the horde would slip through. */
export function across(L, at, dir) {
  L = L.root ?? L; const { cellOf, cellX, cellZ, grid: { walk, n: N } } = L; if (at < 0 || !walk[at]) return null; const u = -Math.sin(dir), v = -Math.cos(dir), cells = new Set([at]); let wide = 0;
  for (const k of [-1, 1]) { let was = at; for (let q = 1; ; q++) {
    const t = cellOf(cellX(at) - v * k * q, cellZ(at) + u * k * q); if (t < 0 || !walk[t]) break; if (++wide > LINES.post.wide) return null; if (t === was) continue;
    const i = sign(t % N - was % N), j = (t / N | 0) - (was / N | 0); if (i && j) cells.add(walk[was + i] ? was + i : was + j * N); cells.add(t); was = t;
  } }
  return [...cells].filter(c => walk[c]);
}
const TURN = 1024, TAU = Math.PI * 2, even = a => { const q = ((Math.round(a / TAU * TURN) % TURN) + TURN) % TURN; return (q >= TURN / 2 ? q - TURN : q) / TURN * TAU; };       // as finely as the wire tells it
/** Where this unit would heap one up: a few metres in front of it, square to the way the horde comes: { at, cells, x, z, dir }, or null. */
export function strip(state, L, p) {
  const s = Math.sin(p.aim), c = Math.cos(p.aim), { ahead } = LINES.post, at = L.cellOf(p.x + s * ahead, p.z + c * ahead); if (at < 0 || L.grid.outside[at]) return null;
  const { flow } = state.field, u = flow[at * 2], v = flow[at * 2 + 1], dir = even(u || v ? Math.atan2(-u, -v) : p.aim), cells = across(L, at, dir); return cells && { at, cells, x: L.cellX(at), z: L.cellZ(at), dir };
}
/** Why this unit cannot heap one up where it looks, or '': 'down', 'phase', 'foot' (squads only), 'merit', 'each' (it has as many as one may), 'full' (so many on the map), 'place' (no street there, or too wide), 'near' (a barricade, another heap or the lighthouse), 'crowd'. o: what strip() gave. */
export function blockWhy(state, L, p, o = strip(state, L, p)) {
  const P = LINES.post, posts = state.posts; if (p.down) return 'down'; if (over(state)) return 'phase'; if (p.kind !== 'wick') return 'foot'; if (p.merit < P.price) return 'merit'; if (posts.filter(q => q.slot === p.slot).length >= P.each) return 'each'; if (posts.length >= P.all || state.gates.length + posts.length >= LINES.most) return 'full'; if (!o) return 'place';
  if (hypot(o.x - L.TOWER.x, o.z - L.TOWER.z) < 45 || L.GATES.some(g => hypot(g.x - o.x, g.z - o.z) < P.gap) || posts.some(q => hypot(q.x - o.x, q.z - o.z) < P.gap)) return 'near'; return bodies(L, state.field, o.x, o.z, GATE.clearR) > GATE.clearN ? 'crowd' : '';
}

/** S: the match (sim.js). shut(i, on): plug or open the cells of a barricade. */
export function createLines(S, shut) {
  const { L, state, field } = S, G = L.GATES, n = state.gates.length, held = new Float32Array(n), rest = new Float32Array(n), posts = state.posts, wants = [], ripe = new Float32Array(n), began = new Float32Array(n); let id = 1;
  /* a line counts as lost when so many of its barricades are down, and as won back when they are up again: said once each time */
  function tell(k) {
    if (!L.lines) return; const was = state.lines[k].lost; state.lines = linesOf(L, state.gates, state.lines); const { lost, down, of } = state.lines[k]; if (lost === was) return;
    S.ev({ t: lost ? 'lineLost' : 'lineBack', line: k, down, of }); S.say(lost ? 'lineLost' : 'lineBack', { line: k });
  }
  const deny = (p, what, why) => { S.ev({ t: 'denied', slot: p.slot, what, why }); return false; }, reroute = () => { S.stale = true; };

  /* ---- sealing: a squad works at it for a few seconds, and pays when it is done ---- */
  function begin(p) {
    const i = sealAt(state, L, p), why = i < 0 ? 'far' : sealWhy(state, L, p, i); if (why) return deny(p, 'seal', why); const g = state.gates[i]; if (g.seal) return stop(i, 'left');      // asked again: leaves it
    if (state.gates.some(o => o.seal === p.slot + 1)) return false; g.seal = p.slot + 1; g.sealT = LINES.seal.time; began[i] = p.hp; return true;
  }
  function stop(i, why) { const g = state.gates[i], slot = g.seal - 1; g.seal = 0; g.sealT = 0; if (why) S.ev({ t: 'sealStop', gate: i, slot, why }); return false; }
  /** What breaks it off: the one who does it walks away, falls or is badly bitten, or they come back in numbers. */
  function broken(p, i) { const K = LINES.seal, g = G[i]; if (p.down) return 'down'; if (!UNITS[p.kind].repair || hypot(p.x - g.x, p.z - g.z) > GATE.repairRange) return 'far'; if (p.hp < began[i] - p.maxHp * K.hurt) return 'hurt'; if (p.merit < LINES.reseal) return 'merit'; const t = throng(state, L, i); return t.foe ? 'foe' : t.n > t.most * K.slack ? 'crowd' : ''; }
  function work() {
    for (let i = 0; i < n; i++) {
      const g = state.gates[i]; if (!g.seal) continue; const p = state.players[g.seal - 1]; if (!g.broken) { stop(i, ''); continue; } const why = broken(p, i); if (why) { stop(i, why); continue; } if ((g.sealT -= DT) > 1e-6) continue;
      stop(i, ''); if (L.lines) { g.firm = LINES.seal.firm > 0; rest[i] = LINES.seal.firm; held[i] = 0; } p.merit -= LINES.reseal; g.hp = max(g.hp, g.maxHp * LINES.seal.hp); g.broken = false; shut(i, true); if (i >= L.outer) reroute(); state.stats.gatesRebuilt++; S.ev({ t: 'gateRepaired', gate: i, slot: p.slot }); tell(G[i].line);
    }
  }
  /** Computer players, on maps with lines: whoever of them stands there with merit to spare seals it, a moment after it can be done; where a person stands, much later, for it is his to do. Draws no lots. */
  function think() {
    const B = LINES.seal.bots; if (!L.lines || !B.on || S.tick % 5 !== 3) return;
    for (let i = 0; i < n; i++) {
      const g = state.gates[i]; if (!g.broken || g.seal) { ripe[i] = 0; continue; } let best = null, person = false;
      for (const p of state.players) { if (p.down || hypot(p.x - G[i].x, p.z - G[i].z) > GATE.repairRange) continue; if (!p.bot) person = true; else if (!p.call && p.merit >= LINES.reseal && (!best || p.merit > best.merit) && !state.gates.some(o => o.seal === p.slot + 1)) best = p; }
      if (!best || sealWhy(state, L, best, i)) { ripe[i] = 0; continue; } ripe[i] += DT * 5; if (ripe[i] < (person ? B.yield : B.wait)) continue; ripe[i] = 0; g.seal = best.slot + 1; g.sealT = LINES.seal.time; began[i] = best.hp;
    }
  }

  /* ---- heaps ---- */
  function drop(o) { for (const c of o.cells) field.shut[c] &= ~4; posts.splice(posts.indexOf(o), 1); reroute(); }
  /** Pay for a heap across the street in front of the unit. It holds until it is eaten through; our side climbs over it. */
  function block(p) {
    const P = LINES.post, o = p.down ? null : strip(state, L, p), why = blockWhy(state, L, p, o); if (why) return deny(p, 'block', why);
    p.merit -= P.price; posts.push({ id: id++, slot: p.slot, x: o.x, z: o.z, dir: o.dir, hp: P.hp, maxHp: P.hp, cells: o.cells }); for (const c of o.cells) field.shut[c] |= 4; reroute(); S.ev({ t: 'post', id: id - 1, slot: p.slot, x: o.x, z: o.z, dir: Math.round(o.dir * 100) / 100 }); return true;
  }

  return {
    posts,
    broke(i) { held[i] = rest[i] = 0; if (L.lines) state.gates[i].firm = false; tell(G[i].line); }, sealed(i) { if (state.gates[i].seal) stop(i, ''); tell(G[i].line); },
    /** what: 'seal' the fallen barricade it stands at, or 'block' the street ahead of it. An event `denied` says why not. */
    ask(slot, what) { const k = wants.findIndex(w => w.slot === slot); if (k >= 0) wants.splice(k, 1); wants.push({ slot, what }); },
    /** Requests, in the order they came in. Before anybody moves. */
    turn() { for (const { slot, what } of wants.splice(0)) { const p = state.players[slot]; if (what === 'seal') begin(p); else if (what === 'block') block(p); } },
    /** Done with: the match is over. */
    clear() { wants.length = 0; for (let i = 0; i < n; i++) if (state.gates[i].seal) stop(i, ''); },
    hit(o, dmg) { o.hp -= dmg; if (o.hp <= 0 && posts.includes(o)) { drop(o); S.ev({ t: 'postBreak', id: o.id, slot: o.slot, x: o.x, z: o.z, dir: Math.round(o.dir * 100) / 100 }); } },
    /** The heap a beast at cell c would run into. */
    postAt: c => (field.shut[c] & 4 ? posts.find(o => o.cells.includes(c)) : null),
    step() {
      work(); think(); const K = HORDE.climb, { walkers: W, runners: R, route: { nb } } = field, H = LINES.hold;
      if (L.lines) for (let i = 0; i < n; i++) {                       // packed before a barricade that is not giving way: after a while they turn to another
        const g = state.gates[i]; if (g.broken) continue; const F = L.gateCells[i].front; let sum = 0; for (const c of F) sum += W[c] + R[c]; const packed = sum / F.length >= K.thin && g.hp > g.maxHp * H.hp;
        if (!g.firm) { held[i] = packed ? held[i] + DT : max(0, held[i] - DT); if (held[i] >= H.after) { g.firm = true; rest[i] = H.rest; S.ev({ t: 'gateHeld', gate: i }); if (i >= L.outer) reroute(); } }
        else if ((rest[i] -= DT) <= 0 || g.hp <= g.maxHp * H.hp) { g.firm = false; held[i] = 0; if (i >= L.outer) reroute(); }
      }
      if ((S.tick % 5) === 0) for (const o of [...posts]) {            // eaten by whoever has it in his way, down the street or after a squad behind it; mended by squads next to it
        let m = 0; const seen = new Set(), { next } = field.hunt; for (const c of o.cells) for (const d of [1, -1, L.grid.n, -L.grid.n]) { const f = c + d; if (seen.has(f) || o.cells.includes(f)) continue; seen.add(f); if (o.cells.includes(nb[f * 3]) || o.cells.includes(next[f])) m += W[f] + R[f]; }
        if (o.hp < o.maxHp) { let hands = 0; for (const p of state.players) if (!p.down && p.kind === 'wick' && hypot(p.x - o.x, p.z - o.z) < LINES.post.reach) hands += unitOf('wick', p.arsenal).repair * S.up(p, 'repair'); if (hands) o.hp = min(o.maxHp, o.hp + hands * GATE.repair * LINES.post.mend * DT * 5); }
        if (m > 0.5) this.hit(o, m * HORDE.gnaw * field.ebb * DT * 5);
      }
    },
    /** What the heaps add to buildFlow(): cells that cost a detour. */
    cells: () => posts.flatMap(o => o.cells),
  };
}
