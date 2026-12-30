// The match the page is showing. Local play wraps the simulation; an online session (src/net/client.js) has the same shape.
import '../net/client.js';                                             // sets window.LastStreetNet, unless the page has said null: then it is always a match of my own
import { createSim } from '../sim/index.js';
import { isLesson } from '../sim/teach.js';
import { PLAYERS, DT } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';

const SEAT = 4;                                                       // gate 2, straight ahead of the fixed camera, so a newcomer can read the fight; everybody starts on foot, so one seat is as good as another

export class LocalSession {
  constructor({ name, arsenal, seed = (Math.random() * 1e9) | 0, watch = false, skip = 0, slot = null, teach = false, trial = false }) {
    this.sim = createSim({ seed, players: PLAYERS, teach, trial }); this.state = this.sim.state; this.me = slot ?? SEAT; this.stepMs = DT * 1000; this.stateTime = 0; this.cost = 0; this.acc = 0; this.queue = []; this.local = true;
    for (let k = Math.round(skip / DT); k > 0; k--) { this.sim.step(); if (k % 50 === 0) this.sim.drainEvents(); } if (skip) this.sim.drainEvents();
    if (!watch) this.sim.join(this.me, { name, arsenal });
  }
  /** Called once a frame by the page; a hidden tab simply pauses the match. */
  tick(dt) {
    this.acc += Math.min(dt, 0.25); this.cost = 0;
    while (this.acc >= DT) { this.acc -= DT; const a = performance.now(); this.sim.step(); this.cost += performance.now() - a; this.stateTime = performance.now(); for (const e of this.sim.drainEvents()) this.queue.push(e); }
  }
  events() { const q = this.queue; this.queue = []; return q; }
  input(cmd) { this.sim.input(this.me, cmd); }
  close() { this.queue = []; }
}

/** Block 8 is a lesson (GDD C.39) and always a match of one's own; ?teach=0 plays it by the full rules, on a server too. Not for who only watches, not for ?t=, not on the test ground (it sets LastStreetLesson to false). */
const Q = new URLSearchParams(location.search), DONE = 'ls.learned'; let replay = false;
/** Whoever has sat in his tank at the end of the lesson has done it, on this device; from then on Block 8 is open from the first second (GDD C.40). ls.trained of the portal only says that he once went there. */
const learned = () => { try { return localStorage.getItem(DONE) === '1'; } catch { return false; } };
export const lessonDone = () => { replay = false; try { localStorage.setItem(DONE, '1'); } catch { /* private window: the lesson comes again */ } };
/** The lesson once more, asked for on the start page. */
export const lessonAgain = () => { replay = true; };
/** Block 8 by its own rules: the lesson and, when it is done, everything (trial.js). ?trial=1: everything at once, for tests; ?teach=1: the lesson, whatever this device remembers. */
const own = opt => Q.get('trial') === '1' || !opt.skip && window.LastStreetLesson !== false && Q.get('teach') !== '0';
export const lessonFor = opt => isLesson(L, own(opt) && !opt.watch && Q.get('trial') !== '1' && (replay || Q.get('teach') === '1' || !learned()));
/** Everything can be called: now, or after the lesson. Also for who watches first and sits down later; not for ?bots=1. */
export const trialFor = opt => isLesson(L, own(opt) && Q.get('bots') !== '1' && (Q.get('trial') === '1' || lessonFor(opt) || learned()));

export async function openSession(opt) {
  const teach = lessonFor(opt), trial = trialFor(opt);
  if (!teach && !trial && location.protocol !== 'file:' && !opt.watch && !opt.skip && window.LastStreetNet?.connect) {
    try { const s = await window.LastStreetNet.connect({ name: opt.name, arsenal: opt.arsenal, city: L.id }); if (s) return s; } catch (e) { console.warn('online play not available, playing locally:', e?.message ?? e); }
  }
  return new LocalSession({ ...opt, teach, trial });
}
export { L };
