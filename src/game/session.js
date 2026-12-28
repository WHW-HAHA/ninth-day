// The match the page is showing. Local play wraps the simulation; an online session (docs/play/net.js, if present) has the same shape.
import { createSim } from '../sim/index.js';
import { KIT, PLAYERS, DT } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';

const PREFER = [1, 2, 0, 9, 3, 4, 8, 5, 6, 7];                       // gates by how well a newcomer can read the fight from the fixed camera
/** A seat whose computer already drives this kind, so the squad keeps its mix. */
function seat(kind) { for (const g of PREFER) for (let k = 0; k < 3; k++) if (KIT[g % KIT.length][k] === kind) return g * 3 + k; return 3; }

export class LocalSession {
  constructor({ name, kind = 'anvil', seed = (Math.random() * 1e9) | 0, watch = false, skip = 0, slot = null }) {
    this.sim = createSim({ seed, players: PLAYERS }); this.state = this.sim.state; this.me = slot ?? seat(kind); this.stepMs = DT * 1000; this.stateTime = 0; this.cost = 0; this.acc = 0; this.queue = []; this.local = true;
    for (let k = Math.round(skip / DT); k > 0; k--) { this.sim.step(); if (k % 50 === 0) this.sim.drainEvents(); } if (skip) this.sim.drainEvents();
    if (!watch) this.sim.join(this.me, { name, kind });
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

export async function openSession(opt) {
  if (location.protocol !== 'file:' && !opt.watch && !opt.skip && window.LastStreetNet?.connect) {
    try { const s = await window.LastStreetNet.connect({ name: opt.name, kind: opt.kind }); if (s) return s; } catch (e) { console.warn('online play not available, playing locally:', e?.message ?? e); }
  }
  return new LocalSession(opt);
}
export { L };
