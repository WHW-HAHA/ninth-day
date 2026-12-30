// Computer players. They see what a player sees on the minimap (crowds, barricades, lamps) and send the same commands a player sends.
// The same eyes pick the targets of a human unit that is not aimed by hand (auto).
// Neither picks anybody the lamps do not show (S.sees, GDD C.28); a computer player that sees nobody turns its light to where it stands guard and sweeps it slowly.
// skill 0.5 is an ordinary player, 1 an expert: it changes reaction time, aim, when abilities are used and how well help is spread.
import { UNITS, FOES, BOTS, LINES, GATE, AUTO, SIGHT, BULLET, DT, ZONE, MATCH, MERIT, KIT, CRATE, CARS, MUSTER } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';
import { navField, airField, UNIT } from './field.js';
import { clear, sight, stop, reaches, open, below, spot, spies, marks } from './weapons.js';
import { wrap, behind, landing, nosed } from './units.js';
import { chief } from './beasts.js';
import { loadOf, isFull, depotWorks, callable, blocks } from './supply.js';
import { toGo } from './lines.js';
import { crateAt } from './crates.js';

const DOG = { anvil: 0, wick: 14, rain: 0, owl: 10, mule: 14, herd: 8 };                  // what a dog is worth as a target: no shell and no rocket
const POST = { anvil: [6, 0], wick: [9, 6], rain: [58, 2], owl: [22, 5], mule: [16, 7], herd: [11, 3] };   // metres behind the barricade, sideways
const BULLETS = { wick: true, mule: true, herd: true };                 // stopped by the first body: they look for whom they can really hit
const OLD = ['owl', 'anvil', 'rain'], SAVE = { 1: 'rain', 4: 'mule', 7: 'herd' };       // what the squads whose seat has no heavy unit of its own (KIT) save up for; SAVE: by slot of nine, those of them who go for a jeep or a carrier. More than these and the cheap calls crowd out the rocket trucks, and spend what is wanted for the boss (BOTS.save; measured, C-099)
const STEPS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

/** skill: one figure for everybody, or a list by slot (tools/balance.mjs --seat). */
export function createBots(S, skills) {
  let skill = Array.isArray(skills) ? skills[0] : skills; const seat = Array.isArray(skills) ? p => { skill = skills[p.slot]; } : () => {};       // seat: from here on it is this one who thinks; whoever is asked about a unit from outside says so first
  const { L, state, field, rand } = S, { n: N } = L.grid, Q = N / 4, half = N * 2 - 8, G = L.GATES, mix = ([a, b]) => a + (b - a) * Math.max(0, Math.min(1, (skill - 0.5) * 2));
  const each = () => new Float32Array(G.length), intel = { out: each(), inn: each(), need: each(), hands: each(), away: each(), zhands: new Float32Array(L.zones.length), core: 0 }, coarse = new Float32Array(Q * Q), claim = new Int32Array(L.zones.length).fill(-1), sos = [];
  const midOf = G.map((g, i) => L.lanes ? L.lanes[i][10] : L.MID.reduce((a, m) => (Math.hypot(m[0] - g.x, m[1] - g.z) < Math.hypot(a[0] - g.x, a[1] - g.z) ? m : a)));
  const disc = []; for (let j = -30; j <= 30; j++) for (let i = -30; i <= 30; i++) { const d = Math.hypot(i, j) * 4; if (d <= 120) disc.push([i, j, d]); } disc.sort((a, b) => a[2] - b[2] || a[1] - b[1] || a[0] - b[0]); const DI = Int8Array.from(disc, o => o[0]), DJ = Int8Array.from(disc, o => o[1]), DD = Float64Array.from(disc, o => o[2]);       // the same as three plain lists: every unit goes through them several times a second
  const fresh = () => ({ task: { type: 'gate', i: 0 }, nextT: 0, cmd: { mx: 0, mz: 0, ax: 0, az: 0, ability: false, run: false, ping: 0, pick: 0 }, tx: 0, tz: 0, rx: 0, rz: 0, tn: 0, hand: null, look: true, back: false, there: false, post: 0, want: '', wantT: 0, dryT: 0 });
  const brain = state.players.map(p => { const b = fresh(); b.task.i = b.post = p.gate; b.nextT = Math.floor(rand() * 20); b.gate = b.zone = -1; return b; });       // gate, zone: where it is counted in intel.hands and intel.zhands
  const sector = Int8Array.from({ length: Q * Q }, (_, q) => { let g = -1, m = 75; G.forEach((o, i) => { const d = Math.hypot(o.x - (q % Q * 16 - half), o.z - ((q / Q | 0) * 16 - half)); if (d < m) { m = d; g = i; } }); return g; });       // the gate a patch of ground belongs to
  const { walkers: W, runners: R } = field, gauss = () => (rand() + rand() + rand() - 1.5) * 1.15;

  /** Count this one where its orders send it now, and no longer where they sent it before: at once, for whoever decides next has to know. Two at one gate would otherwise both leave it to the other, meet at the next one and never settle (C-329). */
  function enlist(b, off = false) { if (b.gate >= 0) intel.hands[b.gate]--; if (b.zone >= 0) intel.zhands[b.zone]--; const { type, i } = b.task; b.gate = type === 'gate' && !off ? i : -1; b.zone = type === 'hold' && !off ? i : -1; if (b.gate >= 0) intel.hands[i]++; if (b.zone >= 0) intel.zhands[i]++; }

  function look() {
    coarse.fill(0); const { walkers: W, runners: R } = field;
    for (const c of field.route.order) { const n = W[c] + R[c]; if (n > 0.2) coarse[(((c / N) | 0) >> 2) * Q + ((c % N) >> 2)] += n; } const sea = S.sea.on ? S.sea.coarse : null; if (sea) for (let k = 0; k < Q * Q; k++) coarse[k] += sea[k];       // the sea outside the wall as well
    intel.away.fill(0); for (const p of state.players) if (!p.down && p.bot && ['supply', 'call'].includes(brain[p.slot].task.type)) intel.away[brain[p.slot].post]++;
    intel.hands.fill(0); intel.zhands.fill(0); for (const p of state.players) { const b = brain[p.slot]; b.gate = b.zone = -1; if (p.bot) enlist(b, p.down); else if (!p.down) { const i = G.findIndex(g => Math.hypot(g.x - p.x, g.z - p.z) < 60); if (i >= 0) intel.hands[i]++; } }
    G.forEach((g, i) => {
      const at = f => field.count(...behind(L, i, -f), 14); intel.out[i] = at(14) + at(40) * 0.6; intel.inn[i] = at(-16) + at(-46) + (state.gates[i].broken ? field.count(midOf[i][0], midOf[i][1], 26) * 0.7 : 0);
      let foes = 0; for (const f of state.foes) if (Math.hypot(f.x - g.x, f.z - g.z) < 70) foes += chief(f.type) ? 150 : FOES[f.type].soft ? 3 : 25;
      const h = state.gates[i]; intel.need[i] = intel.out[i] * 0.4 + intel.inn[i] * 1.1 + foes + (h.broken ? (S.calm ? 80 : 45) : (1 - h.hp / h.maxHp) * 90) + (h.hot ? 25 : 0);
    });
    intel.core = state.zones[L.CORE_ZONE].crowd; while (sos.length && sos[0].t < S.tick) sos.shift();
  }

  /** Does it stand where the rack of depot i comes up. */
  const onLid = (p, i) => { const d = L.depots[i]; return !d.air && blocks(p.kind, p.x, p.z, p.ry, 0, 0, d.x + L.racks[i][0], d.z + L.racks[i][1]); };
  /** Seconds until this unit would be served at depot i. */
  function errand(p, i) {
    const d = L.depots[i]; let way = Math.hypot(d.x - p.x, d.z - p.z); if (p.kind !== 'owl') { const c = L.cellOf(p.x, p.z), D = navField(L, d.x, d.z, p.kind)[c]; if (D < 0xffff) way = Math.max(way, D * UNIT); }
    let ahead = 0; for (const q of state.players) if (q !== p && q.bot && !q.down && brain[q.slot].task.type === 'supply' && brain[q.slot].task.i === i) ahead++; const o = state.depots[i];
    return way / unitOf(p.kind, p.arsenal).speed + Math.max(0, Math.max(ahead, o.serving + o.waiting) - 2) * 4 + Math.min(40, field.count(d.x, d.z, 14) * 0.6);
  }
  /** The heavy unit this bot saves for: the one of its seat (KIT), else any that is free. Once it can pay it waits a little, so that they do not all go at once. */
  function shop(p, b) {
    if (S.teach) return ''; if (p.kind !== 'wick' || p.call) return ''; if (state.wave >= BOTS.hold && state.phase !== 'boss') return ''; const own = KIT[p.gate % KIT.length][p.slot % 3], kinds = BOTS.cars ? Object.keys(MERIT.price) : OLD, first = own !== 'wick' ? own : BOTS.cars && state.wave < BOTS.save && SAVE[p.slot % 9] || OLD[p.slot * 7 % 3];
    const free = k => { const why = callable(state, L, p, k); return !why || why === 'place'; }, pick = free(first) ? first : kinds.find(k => free(k) && MERIT.price[k] >= MERIT.price[first] * 0.7) ?? '';
    if (!pick) { b.want = ''; return ''; } if (!b.want) b.wantT = S.tick + rand() * mix(BOTS.pause) / DT; b.want = pick; if (S.tick < b.wantT && state.phase !== 'boss') return '';
    if (b.task.type !== 'call') { let n = 0, near = 0; for (const q of state.players) if (q !== p && q.bot && !q.down && brain[q.slot].task.type === 'call') { n++; near += brain[q.slot].post === b.post; } if (n >= BOTS.away || near) return ''; } return pick;
  }
  function depotFor(p) { let best = -1, bt = 1e9; L.depots.forEach((d, i) => { if (d.air !== (p.kind === 'owl') || !depotWorks(state, d)) return; const t = errand(p, i); if (t < bt) { bt = t; best = i; } }); return best; }
  /** Time to fetch ammunition: one unit of a gate at a time, the emptiest first, early enough that nobody runs dry waiting for his turn. */
  function thirsty(p, b) {
    if (p.kind !== 'wick' || isFull(p)) return false; const l = loadOf(p), g = b.post, go = BOTS.go, rally = b.task.type === 'boss', quiet = S.calm || state.phase === 'muster' || (!state.gates[g].hot && intel.out[g] < 25 && intel.inn[g] < 10);
    if (l >= BOTS.low && rally) return false;
    const top = S.boss ? mix(BOTS.eve) : BOTS.top; if (l >= go && !(quiet && (l < top || !p.charges && UNITS[p.kind].load.charges))) return false;
    if (rally || state.gates[g].broken) return true; if (intel.away[g] > 0) return false;
    for (const q of state.players) if (q !== p && q.bot && !q.down && brain[q.slot].post === g && brain[q.slot].task.type !== 'boss' && loadOf(q) < Math.min(l - 0.05, BOTS.go)) return false; return true;
  }

  /**
   * Maps with several lines: the fallen barricade this squad had better go and put up again, or -1 (C-097). Squads that can pay go, and one or two with them to keep it clear. The line that wants fewest to be ours again comes first,
   * then the way there; between waves they go further and into thicker company than while the horde is coming. Draws no lots.
   */
  function reclaim(p, b) {
    const B = LINES.seal.bots; if (!L.lines || !B.on || p.kind !== 'wick' || p.call || b.back || p.hp < p.maxHp * 0.5 || state.phase === 'muster' || S.boss && !S.calm && !B.boss) return -1; let best = -1, bv = 1e9; const far = S.calm ? B.far[0] : B.far[1];
    for (let i = 0; i < G.length; i++) {
      const g = state.gates[i], left = toGo(state, G[i].line); if (!g.broken || g.hot && !S.calm || left < B.go[0] || left > B.go[1]) continue; const d = Math.hypot(p.x - G[i].x, p.z - G[i].z); if (d > far || field.count(G[i].x, G[i].z, 24) > (S.calm ? B.crowd[0] : B.crowd[1]) || intel.out[i] > (S.calm ? 1e9 : B.crowd[1])) continue;
      let hands = 0, rich = p.merit >= LINES.reseal; for (const q of state.players) if (q !== p && !q.down && q.kind === 'wick' && (q.bot ? brain[q.slot].task.type === 'seal' && brain[q.slot].task.i === i : Math.hypot(q.x - G[i].x, q.z - G[i].z) < GATE.repairRange)) { hands++; rich ||= q.merit >= LINES.reseal; } if (!rich || hands >= B.crew) continue;
      const v = d + Math.max(0, left - 1) * B.each - (b.task.type === 'seal' && b.task.i === i ? 40 : 0); if (v < bv) { bv = v; best = i; }
    } return best;
  }

  /** A jeep's crate not far off with something in it, for a squad that has begun to run low (C.36). */
  function handy(p, b) { if (!state.crates.length || p.kind !== 'wick' || p.call || loadOf(p) > 0.7 && p.charges > 0) return null; const o = crateAt(state, p, b.task.type === 'crate' ? 60 : 45); return o && o.left > 0.5 ? o : null; }
  /** Every second or so: which job is worth doing now. */
  function decide(p, b) {
    if (b.task.type === 'gate') b.post = b.task.i; if (p.call && p.call !== 'wick' && b.task.type === 'call') return;       // it stands at the depot and waits for its machine
    if (!b.there) { const g = G[p.gate]; if (p.kind === 'wick' && !p.deaths && state.wave < 2 && Math.hypot(p.x - g.x, p.z - g.z) >= MUSTER.near) { b.task = { type: 'gate', i: b.post = p.gate }; return; } b.there = true; }       // from the middle to its own gate first, whatever there is to do on the way (GD-225)
    if (shop(p, b)) { const i = depotFor(p); if (i >= 0) { if (b.task.type === 'relight') claim[b.task.i] = -1; b.task = { type: 'call', i }; return; } }
    { const o = b.task.type === 'supply' ? null : handy(p, b); if (o) { if (b.task.type === 'relight') claim[b.task.i] = -1; b.task = { type: 'crate', i: o.id, x: o.x, z: o.z }; return; } }
    if (b.task.type === 'supply' ? !isFull(p) : thirsty(p, b)) { const i = depotFor(p); if (i >= 0) { if (b.task.type === 'relight') claim[b.task.i] = -1; if (b.task.type !== 'supply') intel.away[b.post]++; b.task = { type: 'supply', i }; return; } }
    const U = unitOf(p.kind, p.arsenal), boss = S.boss, towerD = Math.hypot(p.x - L.TOWER.x, p.z - L.TOWER.z);
    if (b.task.type === 'relight') claim[b.task.i] = -1;
    if (state.phase === 'boss' && boss && (state.phaseT > MATCH.hush * 0.6 || p.kind === 'rain')) {
      const bd = Math.hypot(p.x - boss.x, p.z - boss.z), join = (p.slot * 7 % 30) / 30 < mix(BOTS.rally); if (join || bd < 60) { b.task = { type: 'boss', i: 0 }; return; }
    }
    let nearer = 0; for (const q of state.players) if (!q.down && q !== p && Math.hypot(q.x - L.TOWER.x, q.z - L.TOWER.z) < towerD) nearer++;
    if (p.kind !== 'rain' && intel.core > 25 && nearer < 3 + intel.core / 14) {                // only as many as the crowd at the lighthouse calls for
      b.task = { type: 'tower', i: 0 }; return; }
    { const i = reclaim(p, b); if (i >= 0) { b.task = { type: 'seal', i }; return; } }
    let best = -1e9, pick = p.gate; const speed = U.speed / 8;
    for (let i = 0; i < G.length; i++) {
      const g = G[i], d = Math.hypot(p.x - g.x, p.z - g.z), here = b.task.type === 'gate' && b.task.i === i, hands = intel.hands[i] - (b.gate === i ? 1 : 0);
      let v = intel.need[i] / (1 + hands * 0.8) - d * 0.2 / speed + (here ? 24 : 0) + (i === p.gate ? 42 - (skill - 0.5) * 56 : 0) + gauss() * 12; for (const s of sos) if (s.gate === i) v += 40;
      if (hands < 1 && i === p.gate) v += 25;
      if (v > best) { best = v; pick = i; }
    }
    // Inside the line the fight is over the lamps: a lit block with a crowd in it needs guns, and between waves so does a dark one that can be won back.
    const lull = S.calm; let hold = -1;
    for (let k = 0; k < L.zones.length; k++) {
      const z = state.zones[k], o = L.zones[k]; if (o.ring === 2 || z.crowd < 20 || (z.dark && !lull && z.crowd > 120) || (z.dark && z.crowd > 260)) continue; const here = b.task.type === 'hold' && b.task.i === k, hands = intel.zhands[k] - (b.zone === k ? 1 : 0);
      const v = (z.dark ? (lull ? 140 : 45) : 75) * Math.min(1.6, 0.5 + z.crowd / ZONE.crowd) / (1 + hands * 0.7) - Math.hypot(p.x - o.relay[0], p.z - o.relay[1]) * 0.25 / speed + (here ? 20 : 0) + gauss() * 10; if (v > best) { best = v; hold = k; }
    }
    // A dark block nearby that has gone quiet: go and put the lights back on.
    const most = lull ? ZONE.lullMax * 1.5 : ZONE.relightMax;
    if (U.relay && (lull || intel.need[pick] < 70 || S.teach?.help)) for (let k = 0, near = S.teach?.help && !lull ? 60 : lull ? (p.kind === 'wick' ? 190 : 110) : 130 * U.relay * skill; k < L.zones.length; k++) { const z = state.zones[k]; if (!z.dark || z.crowd > most || claim[k] >= 0 || S.teach?.spare === k) continue; const o = L.zones[k].relay; if (boss && Math.hypot(boss.x - o[0], boss.z - o[1]) < 60) continue;      // it would only put the lamp out again
      const d = Math.hypot(p.x - o[0], p.z - o[1]); if (d < near) { near = d; b.task = { type: 'relight', i: k }; claim[k] = p.slot; } if (b.task.type === 'relight' && b.task.i !== k && claim[k] === p.slot) claim[k] = -1; }
    if (b.task.type === 'relight' && claim[b.task.i] === p.slot) return;
    b.task = hold >= 0 ? { type: 'hold', i: hold } : { type: 'gate', i: pick };
  }

  /** Where the job wants the unit to stand. */
  function station(p, b) {
    const t = b.task, side = p.slot % 2 ? 1 : -1, [f, s] = POST[p.kind], to = p.kind === 'mule' ? S.skills.errand(p) : null; if (to) return to;       // handing out as it drives: to whoever needs it most
    if (t.type === 'supply' || t.type === 'call') { const d = L.depots[t.i]; return [d.x, d.z]; }
    if (t.type === 'relight') { const o = L.zones[t.i].relay; return [o[0], o[1]]; }
    if (t.type === 'crate') return [t.x + side * 2.5, t.z + (p.slot % 3 - 1) * 2.5];
    if (t.type === 'seal') return behind(L, t.i, 7, (p.slot % 3 - 1) * 5);
    if (t.type === 'hold') { const o = L.zones[t.i].relay, d = Math.hypot(o[0], o[1]) || 1, k = { anvil: 3, wick: 5, rain: 70, owl: 15, mule: 12, herd: 6 }[p.kind], w = (p.slot % 5 - 2) * 2.5; return [o[0] - o[0] / d * k + o[1] / d * w, o[1] - o[1] / d * k - o[0] / d * w]; }
    if (t.type === 'boss') { const B = S.boss, a = Math.atan2(L.TOWER.x - B.x, L.TOWER.z - B.z) + ((p.slot % 7) - 3) * 0.3, r = { anvil: 60, wick: 46, rain: 105, owl: 72, mule: 62, herd: 52 }[p.kind]; return [B.x + Math.sin(a) * r, B.z + Math.cos(a) * r]; }
    if (t.type === 'tower') { const a = p.slot * 2.4; return [L.TOWER.x + Math.sin(a) * 27, L.TOWER.z + Math.cos(a) * 27]; }
    const g = G[t.i], lost = state.gates[t.i].broken && intel.inn[t.i] > (S.calm ? 120 : 35) + 22 * intel.hands[t.i];
    if (lost && p.kind !== 'owl') { if (g.back >= 0) return behind(L, g.back, f, s * side * 0.6); if (L.lanes) return behind(L, t.i, 104 + f * 0.5, s * side * 0.8); const m = midOf[t.i]; return [m[0] - g.d[0] * (4 + f * 0.5) - g.d[1] * s * side * 0.8, m[1] - g.d[1] * (4 + f * 0.5) - g.d[0] * s * side * 0.8]; }      // fall back to the crossing
    if (p.kind === 'rain' && p.reload <= 0 && state.gates[t.i].hp < state.gates[t.i].maxHp && intel.out[t.i] < 60) return behind(L, t.i, 13, s * side);     // quiet: lend a hand at the barricade
    const k = p.kind === 'anvil' ? (p.slot % 3 ? 5 : 0) * side : p.kind === 'wick' ? s * (p.slot % 3 - 1) : s * side; return behind(L, t.i, f, k);
  }

  /** Does the whole unit get from where it is to x, z in a straight line. */
  function fits(p, x, z) { const r = UNITS[p.kind].r, dx = x - p.x, dz = z - p.z, n = Math.ceil(Math.hypot(dx, dz)); for (let k = 1; k <= n; k++) if (!L.unitFree(p.x + dx * k / n, p.z + dz * k / n, r)) return false; return true; }
  /** Streets that bend have corners the plan of the way knows nothing of: whoever gets nowhere for two seconds backs off to one side for a moment. */
  function loosen(p, b, cmd) {
    if ((b.turn = ((b.turn ?? 0) + 1) % 7) === 0) { if (Math.hypot(cmd.mx, cmd.mz) > 0.3 && b.asks && Math.hypot(p.x - b.atX, p.z - b.atZ) < 0.8) { b.side = (rand() < 0.5 ? 1 : -1) * (1.2 + rand()); b.sideT = S.tick + 14; } b.asks = Math.hypot(cmd.mx, cmd.mz) > 0.3; b.atX = p.x; b.atZ = p.z; }
    if (S.tick < b.sideT) { const c = Math.cos(b.side), s = Math.sin(b.side), { mx, mz } = cmd; cmd.mx = mx * c - mz * s; cmd.mz = mx * s + mz * c; }
  }
  /** Flyers in a city with towers: is the straight line open sky; and if it is not, the way round: { dx, dz }. */
  const overhead = (p, x, z) => { const d = Math.hypot(x - p.x, z - p.z), n = Math.ceil(d / 4); for (let k = 1; k <= n; k++) if (!L.airFree(p.x + (x - p.x) * k / n, p.z + (z - p.z) * k / n, UNITS.owl.sky[0] + 0.2)) return false; return true; };
  function round(p, x, z) {
    const X = Math.round(x / 16) * 16, Z = Math.round(z / 16) * 16, D = airField(L, X, Z), c = L.cellOf(p.x, p.z); if (!D || c < 0) return [x - p.x, z - p.z]; if (!D[c]) return [0, 0]; let at = c; for (let k = 0; k < 6; k++) { let best = D[at], t = -1; for (const [u, v] of STEPS) { const q = at + v * N + u; if (D[q] < best) { best = D[q]; t = q; } } if (t < 0) break; at = t; if (k > 1 && !overhead(p, L.cellX(at), L.cellZ(at))) break; }
    const dx = L.cellX(at) - p.x, dz = L.cellZ(at) - p.z, l = Math.hypot(dx, dz) || 1; return [dx / l * 20, dz / l * 20];
  }
  function steer(p, b, cmd) {
    cmd.mx = cmd.mz = 0; cmd.run = false; const supply = b.task.type === 'supply' || b.task.type === 'call' || b.task.type === 'crate'; let [x, z] = station(p, b), gap = b.task.type === 'crate' ? 3 : supply ? onLid(p, b.task.i) ? 0.5 : 5.5 : 2;       // on the lid of the rack nobody stops: a few steps more
    /** Sprint on errands, on the way to another gate and for dear life, but not away from something worth shooting. */
    const hurry = d => b.back ? d > 15 : supply || b.task.type === 'seal' ? d > 14 : d > (b.tn > 0 ? 75 : 35);
    if (p.kind !== 'owl') {
      const crowd = field.count(p.x, p.z, 7), hurt = p.hp / p.maxHp, fear = { anvil: 110, wick: 34, rain: 12, mule: 16, herd: 70 }[p.kind] * (0.4 + hurt) * mix(BOTS.nerve);
      if (hurt < (skill > 0.7 ? 0.35 : 0.2)) b.back = true; else if (hurt > 0.75) b.back = false;
      if (b.back || crowd > fear) { x = L.TOWER.x; z = L.TOWER.z + 18; if (!b.back) gap = 0; }            // step back along the way home, firing
    } else {
      const s = state.foes.find(f => f.type === 'spitter' && Math.hypot(f.x - p.x, f.z - p.z) < 26); if (p.hp / p.maxHp < 0.35) b.back = true; else if (p.hp / p.maxHp > 0.8) b.back = false;
      if (b.back) { x = L.depots[L.airbase].x; z = L.depots[L.airbase].z; } else if (s && skill > 0.7) { x = p.x * 2 - s.x; z = p.z * 2 - s.z; }
      let dx = x - p.x, dz = z - p.z; const d = Math.hypot(dx, dz); if (L.airFree && d > 3 && !overhead(p, x, z)) [dx, dz] = round(p, x, z); cmd.run = hurry(d); if (d > (supply ? 5 : 3) && (dx || dz)) { const q = Math.min(1, d / 10) / Math.hypot(dx, dz); cmd.mx = dx * q; cmd.mz = dz * q; } return;
    }
    if ((L.free || CARS.includes(p.kind)) && !L.unitFree(x, z, UNITS[p.kind].r)) { if (b.offX !== x || b.offZ !== z) { b.offX = x; b.offZ = z; b.near = landing(L, x, z, UNITS[p.kind].r); } [x, z] = b.near; }       // a post among crooked houses may lie in one of them, and one beside the middle of a narrow road in the houses along it
    const { hull } = UNITS[p.kind], wall = (X, Z) => nosed(L, p.kind, p.x, p.z, X, Z);
    let dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d < gap || (hull && d < gap + hull[0] && wall(x, z)) || (p.kind === 'rain' && p.reload > 0 && !b.back && gap && !supply)) return; cmd.run = hurry(d);       // the pod is changed standing still
    if (d > 14 || !clear(L, p.x, p.z, x, z) || (L.free && !fits(p, x, z))) {                         // follow the streets
      const D = navField(L, x, z, p.kind), c = L.cellOf(p.x, p.z), next = c => { const i = c % N, j = (c / N) | 0; let best = D[c], t = -1; for (const [u, v] of STEPS) { const k = (j + v) * N + i + u; if (D[k] < best && (!u || !v || (L.grid.nav[c + u] && L.grid.nav[c + v * N]))) { best = D[k]; t = k; } } return t; }; let t = next(c);
      for (let k = 0, o = t; k < 3 && o >= 0 && wall(L.cellX(o), L.cellZ(o)); k++) if ((o = next(o)) >= 0) t = o;       // the way turns off before a wall and the nose is there already: look round the corner
      if (t >= 0 && L.free && L.grid.nav[c] && Math.hypot(L.cellX(c) - p.x, L.cellZ(c) - p.z) > 0.8 && !fits(p, L.cellX(t), L.cellZ(t))) t = c;       // caught on a corner: back to the middle of the road first
      if (t >= 0) { dx = L.cellX(t) - p.x; dz = L.cellZ(t) - p.z; } else if (!L.grid.nav[c]) { let m = 1e9; field.around(p.x, p.z, 9, (k, e) => { if (L.grid.nav[k] && e < m) { m = e; dx = L.cellX(k) - p.x; dz = L.cellZ(k) - p.z; } }); }
      d = Math.hypot(dx, dz) || 1; cmd.mx = dx / d; cmd.mz = dz / d; return;
    }
    const q = Math.min(1, d / 5) / d; cmd.mx = dx * q; cmd.mz = dz * q;
  }

  /**
   * What to shoot at. auto: for a human unit. The same choice with three differences: no post to look out from, so it looks all round;
   * whatever is close counts for more; and it stays on a target that is still good instead of rolling dice, so the turret does not twitch.
   */
  function target(p, b, auto = false) {
    const U = unitOf(p.kind, p.arsenal), M = U.main, { walkers: W, runners: R } = field, reach = auto && p.kind === 'rain' ? M.auto ?? AUTO.reach : M.range, fly = p.kind === 'owl', had = auto && b.tn > 0; let best = 0, x = 0, z = 0, n = 0;
    const luck = (a, w) => (auto ? a + w / 2 : a + w * rand()), like = (X, Z, d) => (auto ? (d < AUTO.near ? AUTO.nearer : 1) * (had && Math.hypot(X - b.rx, Z - b.rz) < AUTO.same ? AUTO.keep : 1) : 1);
    // Whoever is near enough to bite comes first, the nearest of them, however few they are.
    if (p.kind === 'wick') { const o = close(p, AUTO.first); if (o) { const e = auto ? 0 : mix(BOTS.error) * Math.min(1, o[2] / 30); b.tn = Math.max(1, field.at(o[0], o[1])); b.rx = o[0]; b.rz = o[1]; b.tx = o[0] + gauss() * e; b.tz = o[1] + gauss() * e; return; } }
    const home = auto ? nearest(p) : b.task.type === 'gate' ? b.task.i : -1;
    for (const f of state.foes) {                                      // elites first, for the kinds that are good at them
      const d = Math.hypot(f.x - p.x, f.z - p.z), want = (FOES[f.type].soft ? DOG : { anvil: f.type === 'spitter' ? 6 : 16, wick: 26, rain: f.type === 'brute' ? 12 : 26, owl: f.type === 'spitter' ? 26 : 12, mule: 12, herd: 26 })[p.kind] + (chief(f.type) ? 30 : 0); if (!want) continue;
      if (d > reach || (M.min && d < M.min) || !S.spots(p, f)) continue; const v = want * (1.2 - 0.5 * d / M.range) * like(f.x, f.z, d); if (v > best && (p.kind === 'rain' || (fly ? marks(S, p, f) : BULLETS[p.kind] ? open(S, p, f) : clear(L, p.x, p.z, f.x, f.z)))) { best = v; x = f.x; z = f.z; n = 12; }
    }
    if (p.kind === 'anvil') {                                          // look down the streets for the line with the most on it
      const g = G[auto ? Math.max(0, home) : b.post], ahead = Math.atan2(g.d[0], g.d[1]), near = home >= 0, turn = rand(), see = c => S.sees(p, c);
      for (let k = had ? -1 : 0; k < (auto && near ? 48 : 28); k++) {        // a human's tank: out of its gate and all round, and first of all where it points already
        const a = k < 0 ? Math.atan2(b.rx - p.x, b.rz - p.z) : near && k < 28 ? ahead + (k + turn - 14) * 0.085 : (k + turn) / (auto ? 20 : 28) * Math.PI * 2, o = sight(S, p, a, M.range); if (o.at < 0) continue; const dx = Math.sin(a), dz = Math.cos(a), m = field.mass(p.x + dx * o.at, p.z + dz * o.at, dx, dz, Math.min(M.pierce, o.wall - o.at), M.half, see);
        const v = Math.min(m, 120) * 0.3 * (1.3 - 0.5 * o.at / M.range) * like(p.x + dx * (o.at + 4), p.z + dz * (o.at + 4), o.at); if (m < (auto ? AUTO : BOTS).worth.anvil) continue; if (v > best) { best = v; x = p.x + dx * (o.at + 4); z = p.z + dz * (o.at + 4); n = Math.max(1, m); }
      }
    } else if (p.kind === 'rain') {
      let q = -1, mass = 0; const own = home, least = (auto ? AUTO : BOTS).worth.rain, due = S.blasts.filter(b => b.w === 'rocket');       // where rockets are about to come down nobody will be left
      for (let k = 0; k < Q * Q; k++) { if (coarse[k] < least) continue; const m = lit(p, k); if (m < least) continue; const X = k % Q * 16 - half, Z = (k / Q | 0) * 16 - half, d = Math.hypot(X - p.x, Z - p.z); if (d < M.min + 6 || d > reach) continue; const g = sector[k], v = m * 0.2 * (due.some(b => Math.hypot(b.x - X, b.z - Z) < 14) ? 0.2 : 1) * (1.15 - d / 600) * (Math.max(Math.abs(X), Math.abs(Z)) < 184 ? 1.5 : 1) * (g < 0 ? 1 : (g === own ? (auto ? AUTO.own : 1.35) : 1) + Math.min(1, intel.need[g] / 200)) * luck(0.8, 0.4) * (auto && had && Math.hypot(X - b.rx, Z - b.rz) < 14 ? AUTO.keep : 1); if (v > best) { best = v; q = k; mass = m; } }       // any gate it can reach, the hard-pressed ones first
      if (q >= 0) { let m = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const c = ((q / Q | 0) * 4 + j) * N + (q % Q) * 4 + i, s = S.sees(p, c) ? W[c] + R[c] : 0; if (s > m) { m = s; x = L.cellX(c); z = L.cellZ(c); } } n = mass; }
    } else {
      const range = p.kind === 'wick' && p.ammo < 1 ? U.sidearm.range : reach, c0 = L.cellOf(p.x, p.z), i0 = c0 % N, j0 = (c0 / N) | 0, least = fly ? 0.8 : BULLET.blocks, { seen, sky } = S.sight, day = S.priv[p.slot].cmd.day;
      for (let q = 0; q < DD.length; q++) { const d = DD[q]; if (d > range) break; const i = DI[q], j = DJ[q], u = i0 + i, v = j0 + j; if (u < 0 || v < 0 || u >= N || v >= N) continue; const c = v * N + u; let s = W[c] + R[c]; if (s <= least || !(seen[c] > 0 || (day && sky[c] > 0))) continue;       // S.sees(), written out
        if (!fly) { const t = Math.abs(i) > Math.abs(j) ? c + Math.sign(i) : c + Math.sign(j) * N; s = Math.min(BOTS.row, s + (W[t] ?? 0) + (R[t] ?? 0)); }       // a volley brings down so many and no more, and the first ones to fall uncover the next
        const k = s * (1.5 - d / range) * luck(0.75, 0.5) * like(L.cellX(c), L.cellZ(c), d);      // spread the fire: ten guns on one cell waste most of it. On the ground only what a bullet can get to counts, not the thick of it behind the first row
        if (k > best && (fly ? spies(S, p, L.cellX(c), L.cellZ(c)) : reaches(S, p, c))) { best = k; x = L.cellX(c); z = L.cellZ(c); n = s; } }
    }
    b.tn = n; if (n > 0) { const e = (auto ? AUTO.error : mix(BOTS.error)) * (p.kind === 'rain' ? 1.4 : 0.6); b.rx = x; b.rz = z; b.tx = x + gauss() * e; b.tz = z + gauss() * e; }
  }
  /** The people in a patch of 16 m that this unit can see. */
  function lit(p, k) { let n = 0; const c0 = (k / Q | 0) * 4 * N + k % Q * 4; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const c = c0 + j * N + i; if (W[c] + R[c] > 0 && S.sees(p, c)) n += W[c] + R[c]; } return n; }
  /** The nearest body or elite this unit's rifles can get at within r metres and see, or null. Whoever is within SIGHT.near is noticed in any dark. [x, z, metres] */
  function close(p, r) {
    let best = null, bd = r; const c0 = L.cellOf(p.x, p.z), i0 = c0 % N, j0 = (c0 / N) | 0;
    for (let q = 0; q < DD.length; q++) { if (DD[q] > r + 3) break; const u = i0 + DI[q], v = j0 + DJ[q]; if (u < 0 || v < 0 || u >= N || v >= N) continue; const c = v * N + u; if (W[c] + R[c] <= BULLET.blocks) continue; const x = L.cellX(c), z = L.cellZ(c); if (Math.hypot(x - p.x, z - p.z) > SIGHT.near && !S.sees(p, c)) continue; const e = Math.max(0, Math.hypot(x - p.x, z - p.z) - 1.5); if (e < bd && reaches(S, p, c)) { bd = e; best = [x, z, e]; } }
    for (const f of state.foes) { const e = Math.hypot(f.x - p.x, f.z - p.z) - FOES[f.type].r; if (e < bd && S.spots(p, f) && open(S, p, f)) { bd = e; best = [f.x, f.z, e]; } } return best;
  }
  /** What stands within AUTO.cone of the bearing a, the closest to it first; for rain within 15 m of the place itself. */
  function pointed(p, a, far, cone) {
    const U = unitOf(p.kind, p.arsenal), M = U.main; if (p.kind === 'rain') { const r = Math.min(far, M.range), o = spot(S, p, p.x + Math.sin(a) * r, p.z + Math.cos(a) * r); return o && { tx: o[0], tz: o[1] }; }
    const range = p.kind === 'wick' && p.ammo < 1 ? U.sidearm.range : M.range; let best = 1, t = null;
    for (const f of state.foes) { const dx = f.x - p.x, dz = f.z - p.z, d = Math.hypot(dx, dz), off = Math.max(0, Math.abs(wrap(Math.atan2(dx, dz) - a)) - 1.5 / Math.max(3, d)); if (d <= range && off <= cone && off < best && (p.kind === 'owl' ? marks(S, p, f) : (BULLETS[p.kind] ? open(S, p, f) : clear(L, p.x, p.z, f.x, f.z)))) { best = off; t = { tx: f.x, tz: f.z }; } }
    if (p.kind === 'owl') { const o = t ? null : below(S, p, range, a, far); return o ? { tx: o[0], tz: o[1] } : t; }
    let top = 0; for (let k = 0; k < 13; k++) {
      const off = (k + 1 >> 1) * cone / 6, b = a + (k % 2 ? off : -off); if (off >= best) break;
      if (BULLETS[p.kind]) { const h = stop(S, p.x, p.z, b, range); if (h.at >= 0) return { tx: h.x + h.dx, tz: h.z + h.dz }; continue; }
      const o = sight(S, p, b, range); if (o.at < 0) continue; const dx = Math.sin(b), dz = Math.cos(b), x = p.x + dx * o.at, z = p.z + dz * o.at, m = field.mass(x, z, dx, dz, Math.min(M.pierce, o.wall - o.at), M.half), v = Math.min(m, 30) * (1 - off * 3); if (m >= M.least && v > top) { top = v; t = { tx: x + dx * 4, tz: z + dz * 4 }; }       // fewer are not worth a shell: the unit looks elsewhere
    } return t;
  }
  /** The gate a human unit stands at, -1 when it is nowhere near one. */
  function nearest(p) { let g = -1, m = AUTO.gate; G.forEach((o, i) => { const d = Math.hypot(o.x - p.x, o.z - p.z); if (d < m) { m = d; g = i; } }); return g; }

  /** Nobody in sight: which way to hold the light. Out of the gate it guards, past the lamp it holds, away from the lighthouse; slowly to and fro, every unit in its own time. */
  function watch(p, b, c) {
    const t = b.task, K = BOTS.watch, o = t.type === 'hold' || t.type === 'relight' ? L.zones[t.i].relay : null, g = G[t.type === 'gate' || t.type === 'seal' ? t.i : b.post]; let x, z;
    if (t.type === 'boss' && S.boss) { x = S.boss.x - p.x; z = S.boss.z - p.z; } else if (t.type === 'tower') { x = p.x - L.TOWER.x; z = p.z - L.TOWER.z; } else if (o) { const d = Math.hypot(o[0], o[1]) || 1; x = o[0] * (1 + K.past / d) - p.x; z = o[1] * (1 + K.past / d) - p.z; } else { x = g.x + g.d[0] * K.past - p.x; z = g.z + g.d[1] * K.past - p.z; }
    const a = Math.atan2(x, z) + Math.sin((S.tick * DT / K.period + p.slot * 0.38) * Math.PI * 2) * K.swing; c.ax = Math.sin(a) * K.far; c.az = Math.cos(a) * K.far;
  }

  /** Is this a place for a crate: two squads about that could use it, no other crate near; or the jeep is about to be left. */
  function unload(p) { if (crateAt(state, p, 40)) return false; let n = 0; for (const q of state.players) if (q !== p && !q.down && q.kind === 'wick' && Math.hypot(q.x - p.x, q.z - p.z) < 40 && (loadOf(q) < 0.75 || q.charges < 2)) n++; return n >= 2 || n && loadOf(p) < 0.3 || p.ammo < 1; }
  function wantAbility(p, b) {
    if (p.cd > 0 || p.gat > 0 || (p.kind === 'rain' ? p.ammo < 1 || p.reload > 0 : p.charges < 1) || !b.tn || rand() > 0.12 + (skill - 0.5) * 0.6) return false; const near = field.count(b.tx, b.tz, 12), d = Math.hypot(b.tx - p.x, b.tz - p.z), eager = p.ammo < 1 ? 0.35 : 0.9, off = Math.abs(Math.atan2(Math.sin(Math.atan2(b.tx - p.x, b.tz - p.z) - p.aim), Math.cos(Math.atan2(b.tx - p.x, b.tz - p.z) - p.aim)));
    if (off > 0.35) return false; const big = state.foes.some(f => f.hp > 300 && Math.hypot(f.x - b.tx, f.z - b.tz) < 10);
    if (p.kind === 'anvil') return (d < 40 && field.count(p.x + Math.sin(p.aim) * 24, p.z + Math.cos(p.aim) * 24, 14) > 70 * eager) || (big && d < 45);
    if (p.kind === 'rain') return S.boss && Math.hypot(S.boss.x - b.tx, S.boss.z - b.tz) < 10 ? p.ammo > 2 : p.ammo <= 4 && near > 120;       // the salvo is for the boss and for the last few: one at a time a pod does far more
    if (p.kind === 'wick') return d < 60 && field.count(b.tx, b.tz, 14) > 55 * eager || (big && d > UNITS.wick.ability.rocket.min && d < unitOf('wick', p.arsenal).ability.rocket.range);       // a crowd for everybody, or an elite for the rocket
    if (p.kind === 'herd') return state.foes.some(f => (chief(f.type) || f.hp > 500) && Math.hypot(f.x - b.tx, f.z - b.tz) < 10) && d > 12 || p.ammo < 1 && near > 12;       // for the big ones; what is left at the end goes into the crowd
    return (d > 18 && field.count(b.tx, b.tz, 12) > 40 * eager) || (big && d < 95);
  }

  return {
    intel, close, coarse,
    step() { if (S.tick % 5 === 1) look(); },
    reset(p) { claim.forEach((slot, k) => { if (slot === p.slot) claim[k] = -1; }); const b = Object.assign(brain[p.slot], fresh()); b.task.i = b.post = p.gate; b.there = state.phase !== 'muster'; },
    /** For tests: what this bot is up to. */
    job: p => brain[p.slot].task,
    /** A human called for help: idle bots weigh that gate higher for a while. */
    heard(p, kind) { if (kind !== 1) return; let g = 0, m = 1e9; G.forEach((o, i) => { const d = Math.hypot(o.x - p.x, o.z - p.z); if (d < m) { m = d; g = i; } }); sos.push({ gate: g, t: S.tick + 200 }); },
    /** Target of a human unit that is not aimed by hand: an object with tx, tz (on the map), or null when nothing is in reach. */
    auto(p) { seat(p); const b = brain[p.slot]; if (b.look || (S.tick + p.slot * 3) % (p.kind === 'wick' && b.tn > 0 && Math.hypot(b.rx - p.x, b.rz - p.z) < AUTO.first + 5 ? 3 : AUTO.think) === 0) { b.look = false; target(p, b, true); } return b.tn > 0 ? b : null; },
    /** The enemy a player points at with ax, az (metres from the unit), the same kind of object, or null when there is none and the unit may look for itself. */
    pointed(p, ax, az, wide = false) { const b = brain[p.slot]; if ((S.tick + p.slot) % 2 === 0) b.hand = pointed(p, Math.atan2(ax, az), Math.hypot(ax, az), wide ? AUTO.wide : AUTO.cone); if (b.hand) { b.tn = 0; b.look = true; } return b.hand; },
    /** Nothing in mind any more: another weapon in hand, or the player fires at a spot. */
    forget(p) { const b = brain[p.slot]; b.tn = 0; b.hand = null; b.look = true; },
    cmd(p) {
      seat(p); const b = brain[p.slot], c = b.cmd; c.ability = false; c.pick = 0; if (p.down) { b.back = false; if (b.task.type === 'supply') b.task = { type: 'gate', i: b.post }; return c; }
      if (p.offer >= 0 && S.priv[p.slot].offerT < 0.5) c.pick = rand() < 0.5 ? 1 : 2;
      if (L.lines) { const i = state.gates.findIndex(g => g.seal === p.slot + 1); if (i >= 0) { b.task = { type: 'seal', i }; b.nextT = Math.max(b.nextT, S.tick + 2); } }       // hands on it: stays until it is done
      if (b.task.type === 'seal' && !state.gates[b.task.i].broken) { b.task = { type: 'gate', i: b.task.i }; b.nextT = Math.min(b.nextT, S.tick + 5); }       // it stands again
      if (b.task.type === 'supply' && (isFull(p) || !depotWorks(state, L.depots[b.task.i]))) b.nextT = S.tick;       // served, or the lamp there went out
      if (b.task.type === 'call') { if (p.kind !== 'wick') { b.task = { type: 'gate', i: b.post }; b.want = ''; b.nextT = S.tick; } else if (!p.call && b.want && !callable(state, L, p, b.want)) S.kinds.ask(p.slot, b.want); else if (!p.call && !shop(p, b)) { b.task = { type: 'gate', i: b.post }; b.nextT = S.tick; } }
      b.dryT = p.kind !== 'wick' && p.ammo < 1 && !(p.reload > 0) ? b.dryT + 1 : 0; if (b.dryT > 150) { b.dryT = 0; S.kinds.ask(p.slot, 'wick'); }       // a last canister nobody comes near enough for
      if (b.task.type === 'crate' && (isFull(p) || !state.crates.some(o => o.id === b.task.i))) { b.task = { type: 'gate', i: b.post }; b.nextT = S.tick; }       // served, or nothing left of it
      if (S.tick >= b.nextT) { decide(p, b); enlist(b); b.nextT = S.tick + Math.round((1 + (1.2 - skill) * 3) * (0.8 + rand() * 0.4) / DT); }
      if ((S.tick + p.slot) % 3 === 0) { steer(p, b, c); if (L.free) loosen(p, b, c); }
      { const f = S.support.flee(p); if (f) { c.mx = f[0]; c.mz = f[1]; c.run = true; } }       // bombs or shells are about to come down here
      if ((S.tick + p.slot * 3) % Math.round(mix(BOTS.think)) === 0) target(p, b);
      if (p.kind === 'mule' && p.charges > 0 && p.cd <= 0 && (S.tick + p.slot) % 10 === 0 && b.task.type !== 'supply' && S.priv[p.slot].speed < 3 && unload(p)) c.ability = true;       // needs nobody to shoot at
      if (b.tn > 0) { c.ax = b.tx - p.x; c.az = b.tz - p.z; if ((S.tick + p.slot) % 5 === 0 && !c.run && p.kind !== 'mule') c.ability = wantAbility(p, b); } else watch(p, b, c);
      if ((S.tick + p.slot) % 5 === 0 && !c.run) c.ability = S.skills.want(p, b, skill, unload) ?? c.ability;       // the federations' own (skills.js)
      return c;
    },
  };
}
