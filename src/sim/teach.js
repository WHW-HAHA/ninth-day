// Block 8 is where a new squad leader spends his first night (docs/design/ninth-day/specs/remake/block8-v1.md, 7): three waves, one thing after another, and nothing he does not need yet. The numbers are TEACH in constants.js.
// createSim({ teach: true }) turns it on, only for a match of one's own: state.teach is not part of what goes over the wire. Without it S.teach is null, state has no `teach`, and a match runs bit for bit as it did before (tools/teach-test.mjs).
// The waves never wait for a step: they come by the clock, so nobody can get stuck.
import { TEACH, WAVES, ZONE, DT } from '../shared/constants.js';
import { trialWave } from './trial.js';
import { loadOf } from './supply.js';

const PAUSE = 1.5;                                              // seconds in his tank before everything opens: first the tick behind the fifth line, then the news
/** Is this match a lesson: asked for, and on the map the lesson is made for. */
export const isLesson = (L, teach) => !!teach && L.id === TEACH.city;

/** open: what follows once he sits in his tank, or when the third wave is over, in the same match (trial.js); without it the match ends there. */
export function createTeach(S, open = null) {
  const { L, state } = S, K = TEACH.steps, box = L.zones[TEACH.cut.zone].relay, did = [false, false, false, false, false]; let taught = false, aimed = 0, cut = false, lit = false, paid = false, over = false, used = false, rode = 0; if (open) S.ruin.on = false;
  /**
   * For the page; written in every step. slot: whose lesson it is, gate: the barricade he guards, zone: the block whose fuse blows, waves: how many there are (not MATCH.waves).
   * step: 1 walk, 2 point, 3 ammunition, 4 lamp, 5 tank: the last one that was due. show: its line belongs on the screen now. done: he has done it (show ends with it). t: seconds it has been due, standing still while he is down and once it is over.
   * still: seconds without a move during step 1; nudge: that was too long, brighten the line once. did: which of the five he has done so far, whether its line was up or not, for the results. call: the one heavy unit that can be called just now, or ''.
   */
  const view = state.teach = { slot: TEACH.seat, gate: state.players[TEACH.seat].gate, zone: TEACH.cut.zone, waves: TEACH.waves, step: 1, show: true, done: false, t: 0, still: 0, nudge: false, did, call: '' };

  /** The first person to sit down is the one who learns. */
  function sit() { if (taught) return; const p = state.players.find(p => !p.bot); if (p) { taught = true; view.slot = p.slot; view.gate = p.gate; } }
  /** The fuse of the block behind his gate. It is no defeat: no alarm, not counted as lost, and no pause before it can be lit. The event zoneDark carries `trip`. */
  function trip() {
    const z = view.zone, n = S.events.length; cut = true; S.hold[z] = 0;
    if (S.dim(z, 99)) { state.stats.zonesLost--; S.events = S.events.filter((e, i) => i < n || e.t !== 'callout'); for (const e of S.events.slice(n)) e.trip = true; } S.hold[z] = 0;
  }
  /** Which step is due, by what has happened: a later one takes the place of an earlier one, done or not. */
  function due(p) {
    const { phase, wave, phaseT } = state; if (paid) return 5; if (cut && (view.step > 3 || (view.step === 3 && over) || phaseT >= K.latest)) return 4;
    if (wave > 1 || (wave === 1 && (phase === 'lull' || (!p.down && loadOf(p) <= K.low)))) return 3; return wave === 1 && did[0] ? 2 : 1;
  }
  function watch(p) {
    if (cut && !lit && !state.zones[view.zone].dark) { lit = true; did[3] = !p.down && Math.hypot(p.x - box[0], p.z - box[1]) < ZONE.relightR; } if (p.down || p.kind !== 'wick') used = false; if (p.down) return;
    const q = S.priv[p.slot], G = L.GATES[view.gate]; did[0] ||= Math.hypot(p.x - G.x, p.z - G.z) < K.gate;
    if (state.wave > 0 && !did[1] && p.aimed && Math.hypot(q.cmd.ax, q.cmd.az) > 0.1 && (!q.cmd.manual || S.bots.close(p, K.near))) { aimed += DT; did[1] = aimed >= K.aim - 1e-6; }       // aimed: somebody in reach stands where he points; firing by hand at a spot there may be nobody
    if (p.kind === 'wick') { if (loadOf(p) < K.full) used = true; else if (used && view.step > 2) did[2] = true; }       // a new magazine for having fallen, or for having fired nothing, is no trip to the crates
    if (view.step === 5) did[4] ||= p.kind === TEACH.call;
    if (view.step === 1) { view.still = q.speed < 0.5 ? view.still + DT : 0; view.nudge = !did[0] && (view.nudge || view.still >= K.still); }
  }
  /** Its time is up although he has not done it. */
  const late = () => { const { phase, wave, phaseT } = state, k = view.step; return k === 2 ? view.t >= K.tired : k === 3 ? loadOf(state.players[view.slot]) >= K.full || (wave === 2 && phase === 'wave' && phaseT >= K.latest) : k === 4 ? lit : k === 5 && wave === 3 && phase === 'wave' && phaseT >= K.ride; };

  return S.teach = {
    waves: open ? Infinity : TEACH.waves, lull: TEACH.lull, won: false,
    /** The block that computer players leave dark for him, or -1. help: he has had his time and it is still dark: now one of them goes, however busy it is. */
    spare: -1, help: false,
    len: w => TEACH.wave[w - 1] ?? WAVES.surge,
    /** Always his gate and no other. */
    plan: w => (sit(), w > TEACH.waves) ? trialWave(S, view.gate, w) : ({ wave: w, hot: [view.gate], rate: WAVES.rate[w - 1], trickle: WAVES.trickle[w - 1], runners: TEACH.runners[w - 1], foes: [], later: null, t: 0, len: WAVES.surge }),
    /** What a person asks for, without what this lesson does not have. Refusals are told like all others, why: 'teach'. */
    sift(slot, cmd) {
      const { kind, support, fort } = cmd, no = kind && kind !== 'wick' && kind !== view.call; if (no) S.ev({ t: 'refused', slot, kind, why: 'teach' }); if (support) S.ev({ t: 'refused', slot, kind: support.kind, why: 'teach' }); if (fort) S.ev({ t: 'denied', slot, what: fort, why: 'teach' });
      return { ...cmd, ping: 0, support: null, fort: '', kind: no ? '' : kind };
    },
    /** Last thing in a step, when everything else is settled. */
    step() {
      sit(); const p = state.players[view.slot], { phase, wave } = state; if (S.done) { view.show = view.nudge = false; view.call = ''; this.spare = -1; this.help = false; return; }
      if (phase === 'wave' && wave === 2 && !cut) trip(); if (phase === 'lull' && wave === 2 && !paid) { paid = true; p.merit = Math.max(p.merit, TEACH.purse); view.call = TEACH.call; }
      watch(p); const k = due(p); if (k > view.step) { view.step = k; view.t = view.still = 0; view.nudge = view.done = over = false; watch(p); }
      if (!over) { if (!p.down) view.t += DT; view.done = did[view.step - 1] && (view.step !== 2 || view.t >= K.least - 1e-6); over = view.done || late(); }
      view.show = !over && !p.down && !p.bot; this.spare = cut && !lit && (view.step < 4 || (view.step === 4 && view.t < TEACH.cut.alone)) ? view.zone : -1; this.help = cut && !lit && this.spare < 0;
      if (open) { if (did[4]) rode += DT; if (rode >= PAUSE || (phase === 'lull' && wave >= TEACH.waves)) { open(); S.ev({ t: 'unlock', slot: view.slot, done: did[4] }); } }
    },
  };
}
