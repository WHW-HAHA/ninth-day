// Block 8 once the lesson is done (GDD C.40): everything can be called, at once, again and again, and nobody loses while he tries the vehicles. createSim({ trial: true }) opens it from the first second; together with teach: true it is
// the lesson first and this when its fifth step is done, in the same match. Only in a match of one's own: nothing of it goes over the wire, and without the option not a single number or draw of a match changes (tools/trial-test.mjs).
// It takes the place of the lesson in S.teach, so director and computer players ask the same few things of it (waves, lull, len, plan, spare): that is why computer players never call a vehicle here and every place is free.
import { ARSENALS, DT, KINDS, LINES, SUPPORT, WAVES } from '../shared/constants.js';
import { blockWhy } from './lines.js';

/** purse: merit a person has again after every step. board, bail, back: seconds until a vehicle is there, until the crew is out, until a fallen squad stands again. cd: seconds from a strike to the next of its kind, at most (one still on its way has to land first).
 * start: from so many metres behind his barricade on the first place is his where a heap can go up in front of him. top: waves grow up to this one of WAVES and then stay like it; hard: the difficulty; lull as in the lesson, the director reads it only once. */
export const TRIAL = { purse: 2000, board: 1, bail: 0.6, back: 3, cd: 5, start: 34, lull: 30, wave: 64, top: 3, hard: 0.5 };

/** Why this unit cannot have that vehicle just now, or '': 'down', 'busy' (one is on its way). Anywhere, from another vehicle as well; asked for the very one it sits in (sameCar), the crew gets out. The page asks the same function. */
export const freeWhy = p => (p.down ? 'down' : p.call && p.call !== 'wick' ? 'busy' : '');
/** Is that the very vehicle he sits in: of the federation chosen as well. The other two of its kind he can have straight away. */
export const sameCar = (p, view, kind) => p.kind === kind && p.arsenal === view.arsenal;
const own = (state, p) => { const l = state.posts.filter(q => q.slot === p.slot); return l.length >= LINES.post.each ? l[0] : null; };
/** The state as it is for a new heap: the oldest of his own gives way to it. */
export const roomFor = (state, p) => { const o = own(state, p); return o ? { ...state, posts: state.posts.filter(q => q !== o) } : state; };

/** What comes in wave w: the usual waves, his own gate always among those attacked. */
export function trialWave(S, gate, w) {
  const k = Math.min(w, TRIAL.top) - 1, hot = [gate], foes = []; while (hot.length < WAVES.hot[k]) { const g = Math.floor(S.rand() * S.L.outer); if (!hot.includes(g)) hot.push(g); }
  for (const [type, list] of [['brute', WAVES.brutes], ['spitter', WAVES.spitters]]) for (let q = 0; q < list[k]; q++) foes.push({ type, gate: hot[q % hot.length], at: 4 + (WAVES.surge - 8) * (q + S.rand()) / list[k] });
  return { wave: w, hot, rate: WAVES.rate[k], trickle: WAVES.trickle[k], runners: WAVES.runners[k], foes: foes.sort((a, b) => a.at - b.at), later: null, t: 0, len: WAVES.surge };
}

/** spots: where every squad comes back (sim.js). */
export function createTrial(S, spots) {
  const { L, state } = S, turn = S.kinds.turn, people = () => state.players.filter(p => !p.bot); let gate = state.teach?.gate ?? 1;
  delete state.teach; state.difficulty = TRIAL.hard; S.ruin.on = true;      // in the lesson no house takes any harm; here a rocket does what it does
  /** For the page. arsenal: whose vehicle the next call brings; board, bail: how long he waits. */
  const view = state.trial = { arsenal: '', board: TRIAL.board, bail: TRIAL.bail }, coat = p => { if (view.arsenal) p.arsenal = view.arsenal; };

  /** His seat: enough merit, and a place of his own behind his barricade. */
  const sit = p => { gate = p.gate; view.arsenal ||= p.arsenal; p.merit = Math.max(p.merit, TRIAL.purse); const G = L.GATES[p.gate]; spots[p.slot] = spot(G, p); };
  function spot(G, p) {
    const aim = Math.atan2(G.d[0], G.d[1]), at = (d, q) => [G.x - G.d[0] * d + G.d[1] * q, G.z - G.d[1] * d + G.d[0] * q], ok = ([x, z]) => !['place', 'near'].includes(blockWhy(state, L, { slot: -1, kind: 'wick', merit: TRIAL.purse, x, z, aim }));
    for (let d = TRIAL.start; d < TRIAL.start + 50; d += 2) for (const q of [0, -2, 2, -4, 4, -6, 6]) if ([-1, 1].every(i => ok(at(d + i, q + i)) && ok(at(d + i, q - i)))) return at(d, q); return at(TRIAL.start, 0);
  }
  function ask(p, kind) {
    const why = freeWhy(p); if (why) { S.ev({ t: 'refused', slot: p.slot, kind, why }); return; }
    if (kind === 'wick' || sameCar(p, view, kind)) { S.kinds.bail(p, 'left'); return; } p.call = kind; p.callT = TRIAL.board; S.ev({ t: 'call', slot: p.slot, kind });
  }
  /** What is under way for one unit: the same as ever for the computer; for a person no walk to a depot, no place to be free. */
  S.kinds.turn = p => {
    if (p.bot || !p.call || p.call === 'wick') { turn(p); if (!p.bot && p.call === 'wick') p.callT = Math.min(p.callT, TRIAL.bail); return; }
    p.callT -= DT; if (p.callT > 1e-6) return; const was = p.kind, kind = p.call; coat(p); S.refit(p, kind); S.ev({ t: 'kind', slot: p.slot, kind, was, by: p.slot });
  };
  people().forEach(sit);

  return S.teach = {
    waves: Infinity, lull: TRIAL.lull, won: false, spare: -1, help: false, sit,
    len: () => TRIAL.wave, plan: w => trialWave(S, gate, w),
    /** What a person asks for. Vehicles are dealt with here, the rest goes on to the usual rules. arsenal: from the next call on. */
    sift(slot, cmd) {
      const p = state.players[slot], { kind, arsenal, fort } = cmd; if (ARSENALS.includes(arsenal)) view.arsenal = arsenal; if (KINDS.includes(kind)) ask(p, kind);
      if (fort === 'block') { const o = own(state, p); if (o && !blockWhy(roomFor(state, p), L, p)) S.fort.hit(o, o.hp); } return kind ? { ...cmd, kind: '' } : cmd;
    },
    /** Last thing in a step: the purse is full again, the clocks of the strikes are short, the hub is whole. */
    step() {
      state.tower.hp = state.tower.maxHp;
      for (const p of state.players) if (p.bot) p.merit = 0; else { p.merit = Math.max(p.merit, TRIAL.purse); if (p.down) p.respawnT = Math.min(p.respawnT, TRIAL.back); }
      for (const k in SUPPORT.kinds) state.support[k].ready = Math.min(state.support[k].ready, S.tick + Math.round(TRIAL.cd / DT));
      for (const e of S.events) if (e.t === 'support' && !e.coat && !state.players[e.slot].bot) { e.coat = true; e.arsenal = state.support[e.kind].arsenal = view.arsenal; }
    },
  };
}
