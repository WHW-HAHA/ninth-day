// What a unit carries, where it gets more, and who may drive what. The server is the only judge of all three.
import { UNITS, KINDS, CAPS, SUPPLY, RESPAWN, DT } from '../shared/constants.js';

export const STORES = ['ammo', 'spare', 'belt', 'charges'];
const max = (p, k) => UNITS[p.kind].load[k] ?? 0;
/** Everything on board and nothing in hand: a unit fresh from the depot. `share` for one that is not. */
export function stock(p, share = 1) { for (const k of STORES) p[k] = Math.floor(max(p, k) * share + 1e-6); p.reload = p.beltT = p.gat = 0; p.changing = 0; }
/** How much of the main gun's ammunition is left, 0..1. */
export const loadOf = p => (p.kind === 'rain' ? (p.ammo + p.spare * max(p, 'ammo')) / (max(p, 'ammo') * (1 + max(p, 'spare'))) : p.ammo / max(p, 'ammo'));
export const isFull = p => STORES.every(k => p[k] >= max(p, k)) && !(p.kind === 'rain' && p.reload > 0);

/** Index of the depot this unit is standing at, working or not; -1 for none. */
export const depotAt = (L, p) => L.depots.findIndex(d => d.air === (p.kind === 'owl') && Math.hypot(d.x - p.x, d.z - p.z) < d.r);
export const depotWorks = (state, d) => (d.always ? state.tower.hp > 0 : !state.zones[d.zone].dark);

/** The parts of the state that follow from the rest, so nobody has to send them: depots[] and slots{}. */
export function derive(state, L) {
  L.depots.forEach((d, i) => { const o = state.depots[i] ??= { on: true, serving: 0, waiting: 0 }; o.on = depotWorks(state, d); o.serving = o.waiting = 0; });
  for (const k of KINDS) state.slots[k] = CAPS[k];
  for (const p of state.players) { if (!p.bot) state.slots[p.kind]--; if (p.supply) { const i = depotAt(L, p); if (i >= 0) state.depots[i][p.supply === 1 ? 'serving' : 'waiting']++; } }
}

/** One step of every depot: first come, first served, `bays` at a time. */
export function stepDepots(S) {
  const { L, state, lines } = S;
  for (const p of state.players) {
    const q = S.priv[p.slot], at = p.down ? -1 : depotAt(L, p), d = L.depots[at];
    if (q.sated >= 0 && (loadOf(p) < SUPPLY.again || Math.hypot(L.depots[q.sated].x - p.x, L.depots[q.sated].z - p.z) > SUPPLY.leave)) q.sated = -1;
    const wants = at >= 0 && depotWorks(state, d) && q.speed < SUPPLY.speed && ((q.sated < 0 && !isFull(p)) || p.hp < p.maxHp);
    if (q.line >= 0 && (q.line !== at || !wants)) { lines[q.line].splice(lines[q.line].indexOf(p.slot), 1); q.line = -1; p.supply = 0; }
    if (wants && q.line < 0) { lines[at].push(p.slot); q.line = at; q.part.fill(0); }
  }
  lines.forEach((line, i) => line.forEach((slot, n) => { const p = state.players[slot]; p.supply = n < SUPPLY.bays ? 1 : 2; if (p.supply === 1) serve(S, p, S.priv[slot], i); }));
}
function serve(S, p, q, at) {
  p.hp = Math.min(p.maxHp, p.hp + p.maxHp * SUPPLY.mend * DT); if (q.sated >= 0) return;
  const swapping = p.kind === 'rain' && p.reload > 0;
  STORES.forEach((k, i) => {
    const most = max(p, k); if (p[k] >= most || (swapping && k === 'ammo')) return;       // a pod that is being changed cannot be topped up
    q.part[i] += most / SUPPLY.time * DT; const n = Math.floor(q.part[i] + 1e-6); if (n > 0) { q.part[i] -= n; p[k] = Math.min(most, p[k] + n); }
  });
  if (swapping) p.reload = Math.max(DT / 2, p.reload - SUPPLY.rack * DT);
  if (p.belt > 0) p.beltT = 0;
  if (isFull(p)) { q.sated = at; if (p.bot) S.kinds.reclaim(p); }
}

/** Hands out kinds. S.refit does the actual change. */
export function createKinds(S) {
  const { state, L } = S, count = k => state.players.reduce((n, p) => n + (p.kind === k), 0), wants = [];
  const change = (p, kind, by) => { const was = p.kind; S.refit(p, kind); S.ev({ t: 'kind', slot: p.slot, kind, was, by }); };
  /** False when the cap is reached and only humans hold the kind. A bot that holds it gives way, one from the same gate first. */
  function take(p, kind) {
    if (kind === p.kind) return true; const was = p.kind;
    if (count(kind) >= CAPS[kind]) {
      const by = state.players.filter(o => o.bot && o !== p && o.kind === kind).map(o => ({ o, v: (o.gate === p.gate ? 4 : 0) + (o.down ? 2 : 0) + 1 - loadOf(o) })).sort((a, b) => b.v - a.v || a.o.slot - b.o.slot)[0]; if (!by) return false;
      change(by.o, 'wick', p.slot);
    }
    change(p, kind, p.slot);
    if (state.phase === 'muster' && CAPS[was] < state.players.length) { const heir = state.players.find(o => o.bot && o !== p && o.gate === p.gate && o.kind === 'wick'); if (heir) change(heir, was, p.slot); }       // before the fighting starts the squad keeps its mix
    return true;
  }
  const allowed = p => p.down || Math.hypot(p.x - L.TOWER.x, p.z - L.TOWER.z) < RESPAWN.swapR || L.depots.some(d => depotWorks(state, d) && Math.hypot(d.x - p.x, d.z - p.z) < d.r);
  const refuse = (p, kind, why) => S.ev({ t: 'refused', slot: p.slot, kind, why });
  return {
    take, refuse,
    ask(slot, kind) { const k = wants.findIndex(w => w.slot === slot); if (k >= 0) wants.splice(k, 1); wants.push({ slot, kind }); },
    /** In the order they came in, so of two people after the last tank the first gets it. */
    step() { for (const { slot, kind } of wants.splice(0)) { const p = state.players[slot]; if (p.bot || kind === p.kind) continue; if (!allowed(p)) refuse(p, kind, 'place'); else if (!take(p, kind)) refuse(p, kind, 'full'); } },
    /** A bot squad picks up a kind that people have left lying. */
    reclaim(p) { if (p.kind !== 'wick') return; for (const k of KINDS) if (count(k) < CAPS[k]) { change(p, k, p.slot); return; } },
  };
}
