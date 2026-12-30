// What a squad can call in from outside (GDD C.30): two jets along a street, or nine shells from the ships off the coast. Paid for with merit like the heavy units (supply.js), but shared: each has one clock for
// everybody, and there is never more than one of each on the ground. The numbers are SUPPORT in constants.js. Who can be hurt: everybody below, ours as well; that is why the ground is marked for seconds before.
//
// Nothing here touches the match before somebody calls: no draw from S.rand, no change to anything the other rules read, so a match in which nobody calls runs bit for bit as it did before (tools/sim-test.mjs).
import { SUPPORT, FOES, UNITS, DT } from '../shared/constants.js'; import { callOf } from '../shared/federations.js';

const { sin, cos, hypot, max, min, round, floor, PI } = Math;
export const CALLS = Object.keys(SUPPORT.kinds);
/** For the state: ready: the tick from which it can be called again; at: when the first one lands, 0 when nothing is on its way; end: when the last one has; then where, which way, and who asked for it. */
export const supportState = () => Object.fromEntries(CALLS.map(k => [k, { ready: 0, at: 0, end: 0, x: 0, z: 0, dir: 0, slot: 0, arsenal: 'cn' }]));
/** Metres from a place to the marked ground, 0 inside. o: { x, z, dir, arsenal } of a call. */
export function supportGap(kind, o, x, z) {
  const K = callOf(kind, o.arsenal), u = x - o.x, v = z - o.z; if (kind === 'guns') return max(0, hypot(u, v) - K.spread - K.r);
  const dx = sin(o.dir), dz = cos(o.dir), t = u * dx + v * dz, s = u * dz - v * dx; return hypot(max(0, -t, t - K.len), max(0, Math.abs(s) - K.half));
}
/** Why this unit cannot call it at all just now, or '': 'down', 'phase' (not before the first wave, not after the last), 'busy' (one is on its way), 'wait' (the clock is running), 'merit'. */
export function supportReady(state, p, kind) {
  const K = SUPPORT.kinds[kind], o = state.support[kind]; if (!K || p.down) return 'down'; if (!['wave', 'lull', 'boss'].includes(state.phase)) return 'phase'; if (o.at > 0) return 'busy'; if (o.ready > state.tick) return 'wait'; return p.merit < K.price ? 'merit' : '';
}
/** Why it cannot come down there, or '': 'edge' (off the map), 'tower', 'depot' (too close to the lighthouse, to the crates). Light does not matter: people may send them into the dark (owner, 12-29; C-176). The page asks the same function as the server. arsenal: whoever calls. */
export function supportPlace(L, kind, x, z, dir = 0, arsenal) {
  const K = callOf(kind, arsenal), c = L.cellOf(x, z), T = L.TOWER, gun = kind === 'guns', m = L.size / 2 - 4; if (c < 0 || !(Math.abs(x) < m && Math.abs(z) < m)) return 'edge';       // where the smoke lies; a run may go on over the end of the map
  const far = (px, pz) => { if (gun) return hypot(px - x, pz - z); const t = max(0, min(K.len, (px - x) * sin(dir) + (pz - z) * cos(dir))); return hypot(px - x - sin(dir) * t, pz - z - cos(dir) * t); }, wide = gun ? K.r : K.half;
  if (far(T.x, T.z) < SUPPORT.keep + wide) return 'tower'; if (L.depots.some(d => far(d.x, d.z) < d.r + wide)) return 'depot'; return '';
}

export function createSupport(S) {
  const { L, state } = S, wants = [], live = {}, on = state.support = supportState(), clamp = v => { const m = L.size / 2 - 1; return max(-m, min(m, v)); }, sea = SUPPORT.sea[L.id.split('.')[0]] ?? SUPPORT.sea.block8;
  /** Two rows of bombs, left and right in turn, as fast as the pair flies. */
  function jets(o, K) { const dx = sin(o.dir), dz = cos(o.dir), n = round(K.len / K.step); return Array.from({ length: n }, (_, i) => { const d = (i + 0.5) * K.step, s = (i % 2 ? 1 : -1) * K.half * 0.45; return { t: o.at + round(d / K.speed / DT), x: o.x + dx * d + dz * s, z: o.z + dz * d - dx * s, d: i * K.step }; }); }
  /** Salvos of three, each spread round the circle, so that nine shells cover it and still nobody can say where the next one comes down; in a street or on a house rather than in the fields beside the road. */
  const worth = (x, z) => { const c = L.cellOf(x, z); return c >= 0 && (L.grid.walk[c] === 1 || S.ruin.ground.plan.cellBay[c] >= 0); };
  function guns(o, K) {
    const list = [], T = L.TOWER, bad = (x, z) => hypot(x - T.x, z - T.z) < SUPPORT.keep + K.r || L.depots.some(d => hypot(x - d.x, z - d.z) < d.r + K.r), a0 = S.rand() * PI * 2;
    for (let k = 0; k < K.salvos; k++) for (let i = 0; i < K.each; i++) { let x = o.x, z = o.z; for (let n = 0; n < 8; n++) { const a = a0 + k * 0.7 + (i + S.rand()) / K.each * PI * 2, r = Math.sqrt(S.rand()) * K.spread, X = clamp(o.x + sin(a) * r), Z = clamp(o.z + cos(a) * r); if (bad(X, Z) || (n < 6 && !worth(X, Z))) continue; x = X; z = Z; break; } list.push({ t: o.at + round((k * K.every + i * K.gap + S.rand() * 0.15) / DT), x, z }); }
    return list.sort((a, b) => a.t - b.t);
  }
  /** free: for the test ground, no merit and no clock. Returns why not, or ''. */
  function call(p, kind, x, z, dir, free = false) {
    const K = callOf(kind, p.arsenal), why = (free ? (on[kind].at > 0 ? 'busy' : '') : supportReady(state, p, kind)) || supportPlace(L, kind, x, z, dir, p.arsenal); if (why) { S.ev({ t: 'refused', slot: p.slot, kind, why }); return why; }
    const o = on[kind]; if (!free) p.merit -= K.price; Object.assign(o, { x, z, dir: kind === 'guns' ? Math.atan2(-sea[0], -sea[1]) : dir, slot: p.slot, arsenal: p.arsenal, at: S.tick + round(K.delay / DT) }); const list = (kind === 'guns' ? guns : jets)(o, K); o.end = list.at(-1).t + round(K.tail / DT); o.ready = free ? 0 : S.tick + round(K.cd / DT);
    live[kind] = { list, next: 0, told: 0, hit: new Set() }; S.ev({ t: 'support', kind, slot: p.slot, arsenal: o.arsenal, x, z, dir: o.dir }); return '';
  }

  /** What one of them does where it comes down. shape: circles and strips for S.wipe; near(u, r): how much of it a unit or an elite at u gets, 0 to 1. */
  function strike(kind, o, m, K) {
    if (max(Math.abs(m.x), Math.abs(m.z)) > L.size / 2 - 1) return;     // off the map: nobody there and nothing to see
    const L_ = live[kind], once = key => (kind === 'jets' ? !L_.hit.has(key) && !!L_.hit.add(key) : true), dx = sin(o.dir), dz = cos(o.dir); S.ev({ t: 'blast', x: clamp(m.x), z: clamp(m.z), r: K.r, w: K.w });
    for (let i = 0; i < K.wreck.n; i++) S.ruin.blast({ x: m.x, z: m.z, y: K.wreck.y, r: K.r, slot: o.slot, w: K.wreck.w });
    let near; if (kind === 'jets') { const x = o.x + dx * m.d, z = o.z + dz * m.d, h = K.half / 2; S.wipe([-1, 1].map(s => ({ x: x + dz * h * s, z: z - dx * h * s, dx, dz, len: K.step, half: h })), o.slot, K.w); near = (u, r) => { const t = (u.x - x) * dx + (u.z - z) * dz, s = Math.abs((u.x - x) * dz - (u.z - z) * dx); return t > -r && t < K.step + r && s < K.half + r ? 1 : 0; }; }
    else { S.wipe([{ x: m.x, z: m.z, r: K.r }], o.slot, K.w); near = (u, r) => max(0, 1 - 0.6 * max(0, hypot(u.x - m.x, u.z - m.z) - r) / K.r) * (hypot(u.x - m.x, u.z - m.z) < K.r + r ? 1 : 0); }
    for (const f of [...state.foes]) { const F = FOES[f.type]; if (F.soft || f.hp <= 0) continue; const k = near(f, F.r); if (k > 0 && once('f' + f.id)) S.hitFoe(f, (f.type === 'boss' || f.type === 'siege' ? f.maxHp * K.boss : K.foe[f.type] ?? 1e4) * k, o.slot, K.w); }
    for (const p of state.players) if (!p.down && p.kind !== 'owl') { const k = near(p, UNITS[p.kind].r * 0.5); if (k > 0 && once('p' + p.slot)) S.hurt(p, K.own * k); }       // a flyer is above it all
  }

  /* ---- computer players ---- */
  const spare = kind => { let best = null; for (const p of state.players) if (p.bot && !p.down && !p.call && p.merit >= SUPPORT.kinds[kind].price * (p.kind === 'wick' ? SUPPORT.bots.purse : 1) && (!best || p.merit > best.merit)) best = p; return best; };
  const alone = (kind, o, m) => state.players.every(p => p.down || p.kind === 'owl' || supportGap(kind, o, p.x, p.z) > m);
  /** Where it would do most in front of the barricades that are hard pressed, nobody of ours near: { x, z, dir }, or null. Looks at what is there and draws no lots. Only where there is light, unlike people: whether the computer may use the dark as well is C-140. */
  function mark(kind, arsenal) {
    const B = SUPPORT.bots, K = callOf(kind, arsenal), F = S.field; let best = null, most = B.least[kind];
    L.GATES.forEach((g, i) => { if (!state.gates[i].hot && !state.gates[i].broken) return; const a = Math.atan2(g.d[0], g.d[1]);
      for (const [off, turn] of kind === 'jets' ? [[16, 0], [16, 0.2], [16, -0.2], [30, 0], [30, 0.35], [30, -0.35]] : [[58, 0], [74, 0.25], [74, -0.25]]) { const o = { x: g.x + sin(a + turn) * off, z: g.z + cos(a + turn) * off, dir: a + turn, arsenal }, n = kind === 'jets' ? F.mass(o.x, o.z, sin(o.dir), cos(o.dir), K.len, K.half) : F.count(o.x, o.z, K.spread); if (n > most && alone(kind, o, B.clear) && !supportPlace(L, kind, o.x, o.z, o.dir, arsenal) && S.sight.cell(L.cellOf(o.x, o.z))) { most = n; best = o; } } }); return best;
  }
  /** With moderation: not before the wave SUPPORT.bots.from, never two kinds at once, and a person who saves up for it finds the clock free: they leave it alone for `rest` seconds after it is ready, `yield` when somebody plays. */
  function think() {
    const B = SUPPORT.bots; if (!B.on || S.tick % B.every !== 7 || S.calm || state.wave < B.from || CALLS.some(k => on[k].at > 0)) return; const wait = (state.players.some(p => !p.bot) ? B.yield : B.rest) / DT;
    for (const kind of CALLS) { if (supportReady(state, { merit: Infinity }, kind) || S.tick < on[kind].ready + wait) continue; const p = spare(kind), o = p && mark(kind, p.arsenal); if (o && !call(p, kind, o.x, o.z, o.dir)) return; }
  }

  return S.support = {
    call, live, ask(slot, c) { if (!c || !SUPPORT.kinds[c.kind] || ![c.x, c.z, c.dir].every(Number.isFinite)) return; const k = wants.findIndex(w => w.slot === slot); if (k >= 0) wants.splice(k, 1); wants.push({ slot, ...c }); },
    /** Requests first, in the order they came in; then what is on its way. After the sight of this step is known. */
    step() {
      for (const w of wants.splice(0)) call(state.players[w.slot], w.kind, w.x, w.z, w.dir); think();
    },
    land() {
      for (const kind of CALLS) { const o = on[kind], q = live[kind]; if (!o.at || !q) continue; const K = callOf(kind, o.arsenal);
        if (K.flight) for (const lead = round(K.flight / DT); q.told < q.list.length && q.list[q.told].t - lead <= S.tick; q.told++) { const m = q.list[q.told], p = state.players[o.slot]; S.ev({ t: 'shot', slot: o.slot, w: K.w, x: p.x, z: p.z, y: p.y, tx: m.x, tz: m.z, ft: max(DT, (m.t - S.tick) * DT) }); }       // on its way: for the eyes and ears of the page
        while (q.next < q.list.length && q.list[q.next].t <= S.tick) strike(kind, o, q.list[q.next++], K); if (S.tick >= o.end) { o.at = o.end = 0; delete live[kind]; } }
    },
    /** For computer players: the way out of the marked ground, [x, z] of length 1, or null when this unit is not in it. */
    flee(p) {
      if (p.kind === 'owl') return null; for (const kind of CALLS) { const o = on[kind]; if (!o.at) continue; const M = SUPPORT.bots.margin; if (supportGap(kind, o, p.x, p.z) > M) continue; const r = UNITS[p.kind].r; let best = null, bd = 1e9;
        for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, dx = sin(a), dz = cos(a); let d = 3; for (; d < 66; d += 3) { if (!L.unitFree(p.x + dx * d, p.z + dz * d, r)) { d += 1e3 - 2 * d; break; } if (supportGap(kind, o, p.x + dx * d, p.z + dz * d) > M) break; } if (d < bd) { bd = d; best = [dx, dz]; } } return best; }
      return null;
    },
    /** The match is over, or the test ground starts anew. */
    clear() { wants.length = 0; for (const k of CALLS) { delete live[k]; Object.assign(on[k], supportState()[k]); } },
  };
}
