// The crates a jeep sets down (GDD C.36, numbers: CRATE in constants.js): a small supply point for a while, wherever one is wanted. Squads get everything there, as at a depot; a vehicle has its hull mended and takes a
// share of a load for its main gun, once out of each crate. A crate is empty after so many portions or gone after so many seconds. state.crates: { id, slot, x, z, left, until }, left in portions, until as a tick.
import { UNITS, CRATE, SUPPLY, DT } from '../shared/constants.js'; import { unitOf, crateOf } from '../shared/federations.js';
import { STORES, loadOf, isFull } from './supply.js';

const { hypot, min, max, floor, sin, cos } = Math;

/** The crate this unit stands at, the nearest with something in it, or null. Reads nothing but the state, so the page asks the same function. */
export function crateAt(state, p, r = CRATE.r) { let best = null, m = r; for (const o of state.crates) { const d = hypot(o.x - p.x, o.z - p.z); if (o.left > 0 && d < m) { m = d; best = o; } } return best; }

export function createCrates(S) {
  const { L, state } = S, list = state.crates, fed = state.players.map(() => new Map());       // fed: how much of its load a vehicle has had out of which crate
  const gone = (o, why) => { list.splice(list.indexOf(o), 1); for (const m of fed) m.delete(o.id); S.ev({ t: 'crateGone', id: o.id, slot: o.slot, x: o.x, z: o.z, why }); };
  /** What this unit could use out of that crate: 'all' (a squad), 'hull' and 'gun' (a vehicle), or ''. */
  function wants(p, o, on) {
    if (p.kind === 'owl' || p.call === 'wick') return ''; if (p.kind === 'wick') return p.hp < p.maxHp || (on ? !isFull(p) : loadOf(p) < CRATE.again || p.charges < unitOf('wick', p.arsenal).load.charges) ? 'all' : '';
    const U = unitOf(p.kind, p.arsenal); if (!(p.kind === 'mule' && o.slot === p.slot) && p.ammo < U.load.ammo && (fed[p.slot].get(o.id) ?? 0) < CRATE.car - 1e-6) return 'gun'; return p.hp < p.maxHp ? 'hull' : '';
  }
  return S.crates = {
    /** Just behind the jeep, or where it stands. n: portions, hard: whoever has been at it hits elites harder (skills.js). */
    put(p, n = crateOf(p.arsenal).portions, hard = false) {
      let x = p.x - sin(p.ry) * 3.4, z = p.z - cos(p.ry) * 3.4; if (!L.unitFree(x, z, 0.7)) [x, z] = [p.x, p.z]; if (list.length >= CRATE.all) gone(list[0], 'full');
      const o = { id: S.nextId++, slot: p.slot, x, z, left: n * S.up(p, 'store'), until: S.tick + Math.round(CRATE.last / DT) }; if (hard) o.hard = true; list.push(o); S.ev({ t: 'crate', id: o.id, slot: o.slot, x, z }); return o;
    },
    clear() { for (const o of [...list]) gone(o, 'end'); },
    /** After the depots have had their turn: whoever is served there needs no crate. */
    step() {
      if (!list.length) { if (S.fed) { for (const p of state.players) { const q = S.priv[p.slot]; if (q.crate) { q.crate = 0; if (q.line < 0) p.supply = 0; } } S.fed = false; } return; } S.fed = true;
      for (const o of [...list]) if (o.left <= 1e-6 || S.tick >= o.until) gone(o, o.left <= 1e-6 ? 'empty' : 'time');
      for (const p of state.players) {
        const q = S.priv[p.slot], o = p.down || q.line >= 0 || q.speed >= SUPPLY.speed ? null : crateAt(state, p); if (o?.hard) S.skills.arm(p, o); const what = o ? wants(p, o, q.crate === o.id) : ''; if (!what) { if (q.crate) { q.crate = 0; if (q.line < 0) p.supply = 0; } continue; }
        if (q.crate !== o.id) { q.crate = o.id; q.part.fill(0); } p.supply = 1; o.left = max(0, o.left - DT / SUPPLY.time); p.hp = min(p.maxHp, p.hp + p.maxHp * SUPPLY.mend * DT); if (what === 'hull') continue;
        const { load } = unitOf(p.kind, p.arsenal); STORES.forEach((k, i) => {
          if (what === 'gun' && k !== 'ammo') return; const most = load[k] ?? 0; if (p[k] >= most) return; q.part[i] += most / SUPPLY.time * (what === 'gun' ? 0.5 : 1) * DT; const n = floor(q.part[i] + 1e-6); if (n < 1) return;
          q.part[i] -= n; p[k] = min(most, p[k] + n); if (what === 'gun') fed[p.slot].set(o.id, (fed[p.slot].get(o.id) ?? 0) + n / most);
        });
      }
    },
  };
}
