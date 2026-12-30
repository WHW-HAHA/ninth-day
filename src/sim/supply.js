// What a unit carries, where a squad gets more, and how heavy units come and go. The server is the only judge of all three.
import { UNITS, KINDS, CAPS, FLEET, SUPPLY, RESPAWN, MERIT, DT } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';
import { landing } from './units.js';
import { drop } from './weapons.js';

export const STORES = ['ammo', 'spare', 'belt', 'charges'];
const max = (p, k) => unitOf(p.kind, p.arsenal).load[k] ?? 0;
/** Everything on board and nothing in hand: a unit fresh from the depot. `share` for one that is not. */
export function stock(p, share = 1) { for (const k of STORES) p[k] = Math.floor(max(p, k) * share + 1e-6); p.reload = p.beltT = p.gat = 0; p.changing = 0; }
/** How much of the main gun's ammunition is left, 0..1. */
export const loadOf = p => (p.kind === 'rain' ? (p.ammo + p.spare * max(p, 'ammo')) / (max(p, 'ammo') * (1 + max(p, 'spare'))) : p.ammo / max(p, 'ammo'));
export const isFull = p => STORES.every(k => p[k] >= max(p, k)) && !(p.kind === 'rain' && p.reload > 0);

/** Index of the depot this unit is standing at, working or not; -1 for none. */
export const depotAt = (L, p) => L.depots.findIndex(d => d.air === (p.kind === 'owl') && Math.hypot(d.x - p.x, d.z - p.z) < d.r);
/** guard: the outer barricade a depot lies behind, on maps with several lines; once that is down there is nothing to be had there. */
export const depotWorks = (state, d) => (d.always ? state.tower.hp > 0 : !state.zones[d.zone].dark && !(d.guard >= 0 && state.gates[d.guard].broken));
/** What is left of the lighthouse's silence, 1 to 0: every line holds an equal share of it (LINES in constants.js). 1 on a map with one line. Reads nothing but the state, for rules and page. */
export function silence(state, L) { if (!L.lines) return 1; const n = L.lines.length, all = new Array(n).fill(0); L.GATES.forEach(g => { all[g.line]++; }); let s = 1; L.GATES.forEach((g, i) => { if (state.gates[i].broken) s -= 1 / n / all[g.line]; }); return Math.max(0, s); }

/** Half the opening of the hatch a rack comes out of, metres east and south. Where it stands: layout.racks. */
export const HATCH = [1.95, 1.4];
/** Does the stretch from x, z on by dx, dz come within the box of half size w, d round the origin. */
function meets(x, z, dx, dz, w, d) {
  let a = 0, b = 1; for (const [p, v, h] of [[x, dx, w], [z, dz, d]]) { if (Math.abs(v) < 1e-6) { if (Math.abs(p) >= h) return false; continue; } const s = (-h - p) / v, t = (h - p) / v; a = Math.max(a, Math.min(s, t)); b = Math.min(b, Math.max(s, t)); } return a < b;
}
/** Is a ground unit on the hatch at hx, hz, or will it be within `ahead` seconds (GD-211). The rules ask it of the units as they stand, the page (src/game/rack.js) of the units as they are drawn: the rules move ten times a second and most pictures show no step at all, so vx, vz have to be those of whoever asks (ART-480).
 *  A vehicle is as long as in the rules (UNITS.hull): its nose reaches the hatch well before its middle. */
export function blocks(kind, x, z, ry, vx, vz, hx, hz, ahead = 0.9, arsenal) {
  x -= hx; z -= hz; if (Math.abs(x) + Math.abs(z) > 45) return false;
  const U = unitOf(kind, arsenal), w = HATCH[0] + U.r, d = HATCH[1] + U.r, nose = U.hull?.[0] ?? 0, tail = U.hull?.at(-1) ?? 0, s = Math.sin(ry), c = Math.cos(ry);
  const v = Math.hypot(vx, vz), top = U.speed * (U.run ?? 1), k = v > top ? top / v : 1, ax = vx * k * ahead, az = vz * k * ahead;       // a unit put right by the server jumps: no jump is faster than it can run
  return meets(x + s * tail, z + c * tail, s * (nose - tail), c * (nose - tail), w, d) || v > 0.3 && (meets(x + s * nose, z + c * nose, ax, az, w, d) || meets(x + s * tail, z + c * tail, ax, az, w, d));
}
/** How far the rack of a depot is up, 0 to 1. o: depots[i]; o.at: the tick it is up at when o.open, shut at when not. That tick stands still, so it is all that has to be sent. */
export const rackUp = (o, tick) => { const left = Math.max(0, o.at - tick) * DT; return o.open ? Math.max(0, 1 - left / SUPPLY.rack.rise) : Math.min(1, left / SUPPLY.rack.sink); };
/** Does it hand anything out yet: only with the rack right up. A landing pad always does. */
export const rackReady = (d, o, tick) => d.air || o.open && tick >= o.at;
/** One step of every rack (C-312): shut until one of ours is in the circle, on foot or driving; shut again a moment after the last has left, or when the power goes. Somebody on the lid when it wants to come up, or about to run over it: it waits for him, `clear` seconds at most, and from then on the depot serves all the same; the page keeps the lid down as long as he stands there. */
export function stepRacks(S) {
  const { L, state } = S, K = SUPPLY.rack, now = state.tick, T = s => Math.round(s / DT), P = state.players, R = S.racks ??= { seen: L.depots.map(() => -1e9), held: L.depots.map(() => false), x: [], z: [] };
  const lid = (d, i) => P.some((p, k) => { if (p.down || p.kind === 'owl') return false; let vx = (p.x - (R.x[k] ?? p.x)) / DT, vz = (p.z - (R.z[k] ?? p.z)) / DT; if (Math.hypot(vx, vz) > 30) vx = vz = 0; return blocks(p.kind, p.x, p.z, p.ry, vx, vz, d.x + L.racks[i][0], d.z + L.racks[i][1], undefined, p.arsenal); });       // faster than anything drives: it has been set down there
  L.depots.forEach((d, i) => {
    if (d.air) return; const o = state.depots[i], r = d.r + (o.open ? K.edge : 0); if (P.some(p => !p.down && p.kind !== 'owl' && Math.hypot(d.x - p.x, d.z - p.z) < r)) R.seen[i] = now;
    const open = depotWorks(state, d) && now - R.seen[i] <= (o.open ? T(K.stay) : 0);
    if (open !== o.open) { const up = rackUp(o, now); R.held[i] = open && up === 0 && lid(d, i); o.open = open; o.at = now + T(open ? (1 - up) * K.rise + (R.held[i] ? K.clear : 0) : up * K.sink); }
    else if (R.held[i] && (o.at - now <= T(K.rise) || !lid(d, i))) { R.held[i] = false; o.at = Math.min(o.at, now + T(K.rise)); }
  });
  P.forEach((p, k) => { R.x[k] = p.x; R.z[k] = p.z; });
}

/** The parts of the state that follow from the rest, so nobody has to send them: depots[] (all but open and at) and slots{}. */
export function derive(state, L) {
  L.depots.forEach((d, i) => { const o = state.depots[i] ??= { on: true, serving: 0, waiting: 0, open: false, at: 0, up: 0 }; o.on = depotWorks(state, d); o.serving = o.waiting = 0; o.up = d.air ? 1 : rackUp(o, state.tick); });
  for (const k of KINDS) state.slots[k] = CAPS[k];
  let heavy = 0; for (const p of state.players) { if (!p.bot) for (const k of KINDS) if (holds(p, k)) { state.slots[k]--; heavy += k !== 'wick'; } if (p.supply) { const i = depotAt(L, p); if (i >= 0) state.depots[i][p.supply === 1 ? 'serving' : 'waiting']++; } }
  for (const k of KINDS) if (k !== 'wick') state.slots[k] = Math.min(state.slots[k], Math.max(0, FLEET - heavy));
}

/** One step of every depot: first come, first served, `bays` at a time. Squads get everything, a heavy unit only its hull mended: one call is one load. */
export function stepDepots(S) {
  const { L, state, lines } = S; stepRacks(S);
  for (const p of state.players) {
    const q = S.priv[p.slot], at = p.down ? -1 : depotAt(L, p), d = L.depots[at];
    if (q.sated >= 0 && (loadOf(p) < SUPPLY.again || Math.hypot(L.depots[q.sated].x - p.x, L.depots[q.sated].z - p.z) > SUPPLY.leave)) q.sated = -1;
    const wants = at >= 0 && depotWorks(state, d) && q.speed < SUPPLY.speed && ((p.kind === 'wick' && q.sated < 0 && !isFull(p)) || p.hp < p.maxHp);
    if (q.line >= 0 && (q.line !== at || !wants)) { lines[q.line].splice(lines[q.line].indexOf(p.slot), 1); q.line = -1; p.supply = 0; }
    if (wants && q.line < 0) { lines[at].push(p.slot); q.line = at; q.part.fill(0); }
  }
  lines.forEach((line, i) => line.forEach((slot, n) => { const p = state.players[slot]; if (!rackReady(L.depots[i], state.depots[i], state.tick)) { p.supply = 0; return; } p.supply = n < SUPPLY.bays ? 1 : 2; if (p.supply === 1) serve(S, p, S.priv[slot], i); }));
}
function serve(S, p, q, at) {
  p.hp = Math.min(p.maxHp, p.hp + p.maxHp * SUPPLY.mend * DT); if (p.kind !== 'wick' || q.sated >= 0) return;
  STORES.forEach((k, i) => {
    const most = max(p, k); if (p[k] >= most) return;
    q.part[i] += most / SUPPLY.time * DT; const n = Math.floor(q.part[i] + 1e-6); if (n > 0) { q.part[i] -= n; p[k] = Math.min(most, p[k] + n); }
  });
  if (isFull(p)) q.sated = at;
}

/** Is this place one where a unit can be called in: the plaza round the lighthouse, or any depot whose lamps are lit. */
export const callPlace = (state, L, p) => Math.hypot(p.x - L.TOWER.x, p.z - L.TOWER.z) < RESPAWN.swapR || L.depots.some(d => depotWorks(state, d) && Math.hypot(d.x - p.x, d.z - p.z) < d.r);
const holds = (p, k) => !p.down && p.call !== 'wick' && (p.kind === k || p.call === k), rides = p => !p.down && p.call !== 'wick' && (p.kind !== 'wick' || !!p.call);      // rides: in something heavy, or it is on its way
/**
 * Why this unit cannot call in that kind just now, or '' if it can. 'down', 'busy' (one is on its way, or the crew is getting out), 'heavy' (only a squad on foot calls), 'merit', 'full' (every place taken; for people
 * only other people count, a computer player gives way), 'place'. Reads nothing but the state, so the page asks the same function as the server.
 */
export function callable(state, L, p, kind) {
  if (p.down) return 'down'; if (p.call) return 'busy'; if (p.kind !== 'wick' || !MERIT.price[kind]) return 'heavy'; if (p.merit < MERIT.price[kind]) return 'merit';
  if (state.players.reduce((n, o) => n + (o !== p && holds(o, kind) && (p.bot || !o.bot)), 0) >= CAPS[kind] || state.players.reduce((n, o) => n + (o !== p && rides(o) && (p.bot || !o.bot)), 0) >= FLEET) return 'full'; return callPlace(state, L, p) ? '' : 'place';
}
/** Nothing left to fight with: main gun with its reserve, and the ability. A hull gun does not count. */
export const isEmpty = p => p.kind !== 'wick' && p.ammo < 1 && p.charges < 1 && !(p.kind === 'rain' && p.spare > 0);

/** Heavy units come for merit and go when they are empty. S.refit does the actual change. */
export function createKinds(S) {
  const { state, L } = S, wants = [], change = (p, kind) => { const was = p.kind; S.refit(p, kind); S.ev({ t: 'kind', slot: p.slot, kind, was, by: p.slot }); };
  const off = (p, why) => { const kind = p.call; p.call = ''; p.callT = 0; if (kind && kind !== 'wick') { p.merit += MERIT.price[kind]; S.ev({ t: 'callOff', slot: p.slot, kind, why }); } };
  /** The crew gets out. why: 'dry', 'seat' (a person wants the place) or 'left' (by choice). */
  const bail = (p, why) => { if (p.kind === 'wick' || p.call || p.down) return; drop(S, p); p.call = 'wick'; p.callT = MERIT.bail; S.ev({ t: 'bail', slot: p.slot, was: p.kind, why }); };
  function call(p, kind) {
    const why = callable(state, L, p, kind); if (why) { S.ev({ t: 'refused', slot: p.slot, kind, why }); return; }
    const same = state.players.reduce((n, o) => n + holds(o, kind), 0) >= CAPS[kind]; if (same || state.players.reduce((n, o) => n + rides(o), 0) >= FLEET) { const o = state.players.filter(o => o.bot && (same ? holds(o, kind) : rides(o))).sort((a, b) => (a.call ? -1 : loadOf(a)) - (b.call ? -1 : loadOf(b)) || a.slot - b.slot)[0]; if (!o) { S.ev({ t: 'refused', slot: p.slot, kind, why: 'full' }); return; } if (o.call) off(o, 'seat'); else bail(o, 'seat'); }
    p.merit -= MERIT.price[kind]; p.call = kind; p.callT = MERIT.board; S.ev({ t: 'call', slot: p.slot, kind });
  }
  return {
    off, bail,
    ask(slot, kind) { const k = wants.findIndex(w => w.slot === slot); if (k >= 0) wants.splice(k, 1); wants.push({ slot, kind }); },
    /** Requests in the order they came in, so of two people after the last tank the first gets it. */
    step() { for (const { slot, kind } of wants.splice(0)) { const p = state.players[slot]; if (kind === 'wick') bail(p, 'left'); else call(p, kind); } },
    /** What is under way for one unit. */
    turn(p) {
      if (!p.call) { if (isEmpty(p) && !S.priv[p.slot].ripple && !S.priv[p.slot].act && !S.blasts.some(b => b.slot === p.slot && b.w !== 'acid')) bail(p, 'dry'); return; }
      if (p.call !== 'wick') { if (!callPlace(state, L, p)) { off(p, 'place'); return; } p.callT -= DT; if (p.callT > 1e-6 || state.players.filter(o => o !== p && !o.down && o.kind === p.call).length >= CAPS[p.call]) { p.callT = Math.max(p.callT, DT / 2); return; } change(p, p.call); return; }
      p.callT = Math.max(DT / 2, p.callT - DT); if (p.callT > DT / 2) return; const [x, z] = landing(L, p.x, p.z); if (Math.hypot(x - p.x, z - p.z) > 0.6 && p.kind === 'owl') return;       // still on its way down
      p.x = x; p.z = z; change(p, 'wick'); S.priv[p.slot].guard = S.tick + Math.round(MERIT.guard / DT);
    },
  };
}
