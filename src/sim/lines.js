// Lines of defence on maps that have more than one (docs/design/CITIES.md 0.5). How many lines there are, how many barricades each has and what shape it is, is the map's affair: this file only knows that a barricade has a line number.
// Nothing here is final: a line can be won back, a street can be shut with a heap of whatever is at hand, and a horde that gets nowhere at one barricade goes to another.
import { FOES, GATE, HORDE, LINES, UNITS, DT } from '../shared/constants.js';

const { abs, hypot, max, min, round, sign } = Math;
/** What keeps the horde from walking through barricade i, for buildFlow(): 1 it is down, 2 it holds and the horde has given up on it, 0 it stands. Only barricades further in than the first line; null on a map without any. */
export const innerDown = (layout, gates) => (layout.lines ? gates.slice(layout.outer).map(g => (g.broken ? 1 : g.firm ? 2 : 0)) : null);

/**
 * How every line stands, outermost first: [{ down, of, lost }], null on a map with one line. lost: so many of its barricades are down that it counts as lost, until most of them are up again; was: what this gave the last time.
 * Kept in state.lines by the match and by a page in a networked one, which works it out from the barricades it is sent: whoever draws the city asks here which part of it is burnt and dark (layout.zones[i].line, layout.depots[i].line).
 */
export const linesOf = (layout, gates, was = null) => layout.lines?.map((_, k) => { const own = gates.filter((g, i) => layout.GATES[i].line === k), down = own.filter(g => g.broken).length; return { down, of: own.length, lost: down >= own.length * (was?.[k].lost ? LINES.back : LINES.lost) }; }) ?? null;
/** S: the match (sim.js). shut(i, on): plug or open the cells of a barricade. */
export function createLines(S, shut) {
  const { L, state, field } = S, G = L.GATES, n = state.gates.length, held = new Float32Array(n), rest = new Float32Array(n), posts = []; let id = 1;
  /* a line counts as lost when so many of its barricades are down, and as won back when they are up again: said once each time */
  function tell(k) {
    const was = state.lines[k].lost; state.lines = linesOf(L, state.gates, state.lines); const { lost, down, of } = state.lines[k]; if (lost === was) return;
    S.ev({ t: lost ? 'lineLost' : 'lineBack', line: k, down, of }); S.say(lost ? 'lineLost' : 'lineBack', { line: k });
  }
  const clear = i => field.count(G[i].x - G[i].d[0] * 5, G[i].z - G[i].d[1] * 5, GATE.clearR) <= (S.calm ? GATE.lullClearN : GATE.clearN) && !state.foes.some(f => !FOES[f.type].soft && hypot(f.x - G[i].x, f.z - G[i].z) < 14);
  const deny = (p, why) => { S.ev({ t: 'denied', slot: p.slot, why }); return false; };

  /** A heap across the street from kerb to kerb, a few metres in front of the unit, square to the way the horde comes. */
  function strip(p) {
    const { cellOf, cellX, cellZ, grid } = L, s = Math.sin(p.aim), c = Math.cos(p.aim), at = cellOf(p.x + s * LINES.post.ahead, p.z + c * LINES.post.ahead); if (at < 0 || !grid.walk[at] || grid.outside[at]) return null;
    const flow = field.route.flow; let u = flow[at * 2], v = flow[at * 2 + 1], l = hypot(u, v); if (!l) { u = s; v = c; l = 1; } u /= l; v /= l; const cells = new Set([at]); let wide = 0;
    for (const k of [-1, 1]) { let was = at; for (let q = 1; ; q++) { const x = cellX(at) - v * k * q, z = cellZ(at) + u * k * q, t = cellOf(x, z); if (t < 0 || !grid.walk[t]) break; if (++wide > LINES.post.wide) return null; if (t !== was) { if (abs(t % grid.n - was % grid.n) + abs((t / grid.n | 0) - (was / grid.n | 0)) > 1) { const a = was + sign(t % grid.n - was % grid.n); cells.add(grid.walk[a] ? a : t - sign(t % grid.n - was % grid.n)); } cells.add(t); was = t; } } }      // no two cells corner to corner: the horde would slip through
    return { at, cells: [...cells].filter(c => grid.walk[c]), x: cellX(at), z: cellZ(at) };
  }
  const reroute = () => { S.stale = true; };
  function drop(o) { for (const c of o.cells) field.shut[c] &= ~4; posts.splice(posts.indexOf(o), 1); reroute(); }

  return {
    posts,
    broke(i) { held[i] = rest[i] = 0; state.gates[i].firm = false; tell(G[i].line); }, sealed(i) { tell(G[i].line); },
    /** Pay to have a fallen barricade up again at once, instead of standing there and building it. Asks for the same clear street. */
    reseal(slot, i) {
      const p = state.players[slot], g = state.gates[i]; if (!p || !g || p.down) return false; if (!g.broken) return deny(p, 'stands'); if (hypot(p.x - G[i].x, p.z - G[i].z) > GATE.repairRange) return deny(p, 'far'); if (!clear(i)) return deny(p, 'crowd'); if (p.merit < LINES.reseal) return deny(p, 'merit');
      p.merit -= LINES.reseal; g.hp = max(g.hp, g.maxHp * GATE.sealAt); g.broken = false; shut(i, true); if (i >= L.outer) reroute(); state.stats.gatesRebuilt++; S.ev({ t: 'gateRepaired', gate: i, slot }); tell(G[i].line); return true;
    },
    /** Pay for a heap across the street in front of the unit. It holds until it is eaten through; our side climbs over it. */
    block(slot) {
      const p = state.players[slot], P = LINES.post; if (!p || p.down) return false; if (p.kind !== 'wick') return deny(p, 'foot'); if (n + posts.length >= LINES.most) return deny(p, 'full'); const o = strip(p); if (!o) return deny(p, 'place');
      if (hypot(o.x - L.TOWER.x, o.z - L.TOWER.z) < 45 || G.some(g => hypot(g.x - o.x, g.z - o.z) < P.gap) || posts.some(q => hypot(q.x - o.x, q.z - o.z) < P.gap)) return deny(p, 'near'); if (field.count(o.x, o.z, GATE.clearR) > GATE.clearN) return deny(p, 'crowd'); if (p.merit < P.price) return deny(p, 'merit');
      p.merit -= P.price; Object.assign(o, { id: id++, slot, hp: P.hp, maxHp: P.hp }); for (const c of o.cells) field.shut[c] |= 4; posts.push(o); reroute(); S.ev({ t: 'post', id: o.id, slot, x: o.x, z: o.z }); return true;
    },
    hit(o, dmg) { o.hp -= dmg; if (o.hp <= 0 && posts.includes(o)) { drop(o); S.ev({ t: 'postBreak', id: o.id, x: o.x, z: o.z }); } },
    /** The heap a beast at cell c would run into. */
    postAt: c => (field.shut[c] & 4 ? posts.find(o => o.cells.includes(c)) : null),
    step() {
      const K = HORDE.climb, { walkers: W, runners: R, route: { nb } } = field, H = LINES.hold;
      for (let i = 0; i < n; i++) {                                    // packed before a barricade that is not giving way: after a while they turn to another
        const g = state.gates[i]; if (g.broken) continue; const F = L.gateCells[i].front; let sum = 0; for (const c of F) sum += W[c] + R[c]; const packed = sum / F.length >= K.thin && g.hp > g.maxHp * H.hp;
        if (!g.firm) { held[i] = packed ? held[i] + DT : max(0, held[i] - DT); if (held[i] >= H.after) { g.firm = true; rest[i] = H.rest; S.ev({ t: 'gateHeld', gate: i }); if (i >= L.outer) reroute(); } }
        else if ((rest[i] -= DT) <= 0 || g.hp <= g.maxHp * H.hp) { g.firm = false; held[i] = 0; if (i >= L.outer) reroute(); }
      }
      if ((S.tick % 5) === 0) for (const o of [...posts]) { let m = 0; const seen = new Set(); for (const c of o.cells) for (const d of [1, -1, L.grid.n, -L.grid.n]) { const f = c + d; if (seen.has(f) || o.cells.includes(f)) continue; seen.add(f); if (o.cells.includes(nb[f * 3])) m += W[f] + R[f]; } if (m > 0.5) this.hit(o, m * HORDE.gnaw * field.ebb * DT * 5); }
    },
    /** What the heaps add to buildFlow(): cells that cost a detour. */
    cells: () => posts.flatMap(o => o.cells),
  };
}
