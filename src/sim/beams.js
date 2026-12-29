// The lighthouse. Two beams, each on its own: they hold the two directions that are worst off and slow the horde there. Rules in docs/design/GDD.md C.24.
import { BEAM, HORDE, GATE, FOES, DT } from '../shared/constants.js';
import { wrap } from './units.js';

const BINS = 72, WIDE = Math.PI * 2 / BINS, RAD = Math.PI / 180;
const bin = a => ((Math.round(a / WIDE) % BINS) + BINS) % BINS;
/** Does the lighthouse slow somebody at x, z just now. The page asks the same function. */
export const beamAt = (L, beams, x, z) => { const dx = x - L.TOWER.x, dz = z - L.TOWER.z; return Math.hypot(dx, dz) < HORDE.beamRange && beams.some(b => b.on && Math.abs(wrap(Math.atan2(dx, dz) - b.a)) <= HORDE.beamHalf); };

export function createBeams(S) {
  const { L, state } = S, T = L.TOWER, Q = L.grid.n / 4, half = L.grid.n * 2 - 8, raw = new Float32Array(BINS), danger = new Float32Array(BINS), aims = [0, 1].map(() => ({ goal: 0, v: 0, since: -1e9, boss: false })), bearing = (x, z) => Math.atan2(x - T.x, z - T.z);
  const gates = L.GATES.map(g => bearing(g.x, g.z)), far = (a, b) => Math.abs(wrap(a - b)) >= BEAM.apart * RAD - 1e-6;
  aims[0].goal = gates[1]; aims[1].goal = gates[Math.min(6, gates.length - 1)]; state.tower.beams = aims.map(o => ({ a: o.goal, k: BEAM.lull, on: false })); state.tower.beam = aims[0].goal;

  /** How bad it is in every direction: people, the closer the worse; what the barricade there still holds; elites. */
  function weigh() {
    raw.fill(0); const { coarse } = S.bots;
    for (let k = 0; k < coarse.length; k++) if (coarse[k] > 1) { const x = k % Q * 16 - half - T.x, z = (k / Q | 0) * 16 - half - T.z, d = Math.hypot(x, z); if (d < HORDE.beamRange) raw[bin(Math.atan2(x, z))] += coarse[k] * (1.5 - d / HORDE.beamRange); }
    state.gates.forEach((g, i) => { raw[bin(gates[i])] += g.broken ? BEAM.broken : (1 - g.hp / g.maxHp) * BEAM.gate; }); for (const f of state.foes) raw[bin(bearing(f.x, f.z))] += FOES[f.type].soft ? 3 : BEAM.foe;
    for (let k = 0; k < BINS; k++) { let s = 0; for (let j = -2; j <= 2; j++) s += raw[(k + j + BINS) % BINS] * (j === 0 ? 1 : 0.7); danger[k] = s; }      // one beam covers 20 degrees
  }
  /** The directions wanted now: in a pause the gates the next wave is going for, else the worst. */
  function choose() {
    const hint = (state.phase === 'lull' || state.phase === 'muster') && S.coming(), boss = S.boss?.hp > 0 ? bearing(S.boss.x, S.boss.z) : null; weigh();
    if (boss === null) aims[0].boss = aims[1].boss = false; else if (!aims[0].boss && !aims[1].boss) aims[Math.abs(wrap(aims[0].goal - boss)) <= Math.abs(wrap(aims[1].goal - boss)) ? 0 : 1].boss = true;
    aims.forEach((o, i) => {
      if (o.boss) { o.goal = boss; return; } const other = aims[1 - i], rest = S.tick - o.since >= BEAM.hold / DT && o.since > -1; if (!rest && o.since !== -1e9 && far(o.goal, other.goal)) return;
      if (hint) { const want = hint.map(g => gates[g]).filter(a => !near(a, other)); if (!want.some(a => Math.abs(wrap(a - o.goal)) < 0.1) && want.length) turn(o, want[0]); return; }
      const now = danger[bin(o.goal)]; let best = -1, v = 0; for (let k = 0; k < BINS; k++) if (danger[k] > v && far(k * WIDE, other.goal)) { v = danger[k]; best = k; }
      if (best >= 0 && (v > now * BEAM.better + BEAM.least || !far(o.goal, other.goal))) turn(o, middle(best, other));
    });
  }
  /** Of the 20 degrees around a bin, where the weight lies: between two bins if need be. */
  const middle = (k, other) => { let s = 0, m = 0; for (let j = -2; j <= 2; j++) { const q = raw[(k + j + BINS) % BINS]; s += q; m += q * j; } const a = wrap((k + (s > 0 ? m / s : 0)) * WIDE); return far(a, other.goal) ? a : wrap(k * WIDE); };
  const near = (a, other) => !far(a, other.goal), turn = (o, a) => { if (Math.abs(wrap(a - o.goal)) < 0.05) return; o.goal = a; o.since = -1; };

  return {
    danger, aims,
    step() {
      if (S.tick % 10 === 2) choose();
      const calm = state.phase === 'lull' || state.phase === 'muster', top = calm ? BEAM.lull : 1;
      state.tower.beams.forEach((b, i) => {
        const o = aims[i], left = wrap(o.goal - b.a), need = Math.abs(left), most = Math.min(BEAM.turn * RAD, Math.sqrt(2 * BEAM.ease * RAD * need)), v = Math.min(most, o.v + BEAM.ease * RAD * DT); o.v = need < 1e-4 ? 0 : v; b.a = wrap(need <= v * DT ? o.goal : b.a + Math.sign(left) * v * DT); if (need <= v * DT) o.v = 0;
        const there = need < BEAM.settled * RAD; if (there && o.since < 0) o.since = S.tick; const goal = there ? top : BEAM.moving * top; b.k = goal > b.k ? Math.min(goal, b.k + DT / BEAM.up) : Math.max(goal, b.k - DT / BEAM.down); b.on = there && S.tick - o.since >= BEAM.rest / DT;
      }); state.tower.beam = state.tower.beams[0].a;
      if (S.tick % 5 === 0) S.field.light(state.tower.beams, S.tick + 5);
    },
  };
}
