// Computer players. They see what a player sees on the minimap (crowds, barricades, lamps) and send the same commands a player sends.
// skill 0.5 is an ordinary player, 1 an expert: it changes reaction time, aim, when abilities are used and how well help is spread.
import { UNITS, BOTS, DT, ZONE, MATCH } from '../shared/constants.js';
import { navField, UNIT } from './field.js';
import { clear, sight } from './weapons.js';
import { loadOf, isFull, depotWorks } from './supply.js';

const N = 160, POST = { anvil: [6, 0], wick: [9, 5], rain: [58, 2], owl: [22, 5] };   // metres behind the barricade, sideways
const STEPS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

export function createBots(S, skill) {
  const { L, state, field, rand } = S, G = L.GATES, mix = ([a, b]) => a + (b - a) * Math.max(0, Math.min(1, (skill - 0.5) * 2));
  const intel = { out: new Float32Array(10), inn: new Float32Array(10), need: new Float32Array(10), hands: new Float32Array(10), away: new Float32Array(10), zhands: new Float32Array(L.zones.length), core: 0 }, coarse = new Float32Array(1600), claim = new Int32Array(L.zones.length).fill(-1), sos = [];
  const midOf = G.map(g => L.MID.reduce((a, m) => (Math.hypot(m[0] - g.x, m[1] - g.z) < Math.hypot(a[0] - g.x, a[1] - g.z) ? m : a)));
  const disc = []; for (let j = -30; j <= 30; j++) for (let i = -30; i <= 30; i++) { const d = Math.hypot(i, j) * 4; if (d <= 120) disc.push([i, j, d]); } disc.sort((a, b) => a[2] - b[2] || a[1] - b[1] || a[0] - b[0]);
  const fresh = () => ({ task: { type: 'gate', i: 0 }, nextT: 0, cmd: { mx: 0, mz: 0, ax: 0, az: 0, ability: false, run: false, ping: 0, pick: 0 }, tx: 0, tz: 0, tn: 0, back: false, post: 0 });
  const brain = state.players.map(p => { const b = fresh(); b.task.i = b.post = p.gate; b.nextT = Math.floor(rand() * 20); return b; });
  const sector = Int8Array.from({ length: 1600 }, (_, q) => { let g = -1, m = 75; G.forEach((o, i) => { const d = Math.hypot(o.x - (q % 40 * 16 - 312), o.z - ((q / 40 | 0) * 16 - 312)); if (d < m) { m = d; g = i; } }); return g; });       // the gate a patch of ground belongs to
  const gauss = () => (rand() + rand() + rand() - 1.5) * 1.15;

  function look() {
    coarse.fill(0); const { walkers: W, runners: R } = field;
    for (const c of field.route.order) { const n = W[c] + R[c]; if (n > 0.2) coarse[(((c / N) | 0) >> 2) * 40 + ((c % N) >> 2)] += n; }
    intel.zhands.fill(0); for (const p of state.players) if (!p.down && p.bot && brain[p.slot].task.type === 'hold') intel.zhands[brain[p.slot].task.i]++;
    intel.away.fill(0); for (const p of state.players) if (!p.down && p.bot && brain[p.slot].task.type === 'supply') intel.away[brain[p.slot].post]++;
    intel.hands.fill(0); for (const p of state.players) if (!p.down) { const t = brain[p.slot].task; const i = p.bot ? (t.type === 'gate' ? t.i : -1) : G.findIndex(g => Math.hypot(g.x - p.x, g.z - p.z) < 60); if (i >= 0) intel.hands[i]++; }
    G.forEach((g, i) => {
      const at = f => field.count(g.x + g.d[0] * f, g.z + g.d[1] * f, 14); intel.out[i] = at(14) + at(40) * 0.6; intel.inn[i] = at(-16) + at(-46) + (state.gates[i].broken ? field.count(midOf[i][0], midOf[i][1], 26) * 0.7 : 0);
      let foes = 0; for (const f of state.foes) if (Math.hypot(f.x - g.x, f.z - g.z) < 70) foes += f.type === 'boss' ? 150 : 25;
      const h = state.gates[i]; intel.need[i] = intel.out[i] * 0.4 + intel.inn[i] * 1.1 + foes + (h.broken ? (S.calm ? 80 : 45) : (1 - h.hp / h.maxHp) * 90) + (h.hot ? 25 : 0);
    });
    intel.core = state.zones[L.CORE_ZONE].crowd; while (sos.length && sos[0].t < S.tick) sos.shift();
  }

  /** Seconds until this unit would be served at depot i. */
  function errand(p, i) {
    const d = L.depots[i]; let way = Math.hypot(d.x - p.x, d.z - p.z); if (p.kind !== 'owl') { const c = L.cellOf(p.x, p.z), D = navField(L, d.x, d.z)[c]; if (D < 0xffff) way = Math.max(way, D * UNIT); }
    let ahead = 0; for (const q of state.players) if (q !== p && q.bot && !q.down && brain[q.slot].task.type === 'supply' && brain[q.slot].task.i === i) ahead++; const o = state.depots[i];
    return way / UNITS[p.kind].speed + Math.max(0, Math.max(ahead, o.serving + o.waiting) - 2) * 4 + Math.min(40, field.count(d.x, d.z, 14) * 0.6);
  }
  function depotFor(p) { let best = -1, bt = 1e9; L.depots.forEach((d, i) => { if (d.air !== (p.kind === 'owl') || !depotWorks(state, d)) return; const t = errand(p, i); if (t < bt) { bt = t; best = i; } }); return best; }
  /** Time to fetch ammunition: one unit of a gate at a time, the emptiest first, early enough that nobody runs dry waiting for his turn. */
  function thirsty(p, b) {
    if (isFull(p)) return false; const l = loadOf(p), g = b.post, go = BOTS.go * (p.kind === 'rain' ? 0.55 : 1), rally = b.task.type === 'boss', quiet = S.calm || state.phase === 'muster' || (!state.gates[g].hot && intel.out[g] < 25 && intel.inn[g] < 10);
    if (p.kind === 'rain' && p.reload > 0 && l > BOTS.low) return false; if (l >= BOTS.low && rally) return false;
    const top = S.boss ? mix(BOTS.eve) : BOTS.top; if (l >= go && !(quiet && (l < top || !p.charges && UNITS[p.kind].load.charges))) return false;
    if (rally || state.gates[g].broken) return true; if (intel.away[g] > 0) return false;
    for (const q of state.players) if (q !== p && q.bot && !q.down && brain[q.slot].post === g && brain[q.slot].task.type !== 'boss' && loadOf(q) < Math.min(l - 0.05, BOTS.go)) return false; return true;
  }

  /** Every second or so: which job is worth doing now. */
  function decide(p, b) {
    if (b.task.type === 'gate') b.post = b.task.i; if (b.task.type === 'supply' ? !isFull(p) : thirsty(p, b)) { const i = depotFor(p); if (i >= 0) { if (b.task.type === 'relight') claim[b.task.i] = -1; if (b.task.type !== 'supply') intel.away[b.post]++; b.task = { type: 'supply', i }; return; } }
    const U = UNITS[p.kind], boss = S.boss, towerD = Math.hypot(p.x - L.TOWER.x, p.z - L.TOWER.z);
    if (b.task.type === 'relight') claim[b.task.i] = -1;
    if (state.phase === 'boss' && boss && (state.phaseT > MATCH.hush * 0.6 || p.kind === 'rain')) {
      const bd = Math.hypot(p.x - boss.x, p.z - boss.z), join = (p.slot * 7 % 30) / 30 < mix(BOTS.rally); if (join || bd < 60) { b.task = { type: 'boss', i: 0 }; return; }
    }
    let nearer = 0; for (const q of state.players) if (!q.down && q !== p && Math.hypot(q.x - L.TOWER.x, q.z - L.TOWER.z) < towerD) nearer++;
    if (p.kind !== 'rain' && intel.core > 25 && nearer < 3 + intel.core / 14) {                // only as many as the crowd at the lighthouse calls for
      b.task = { type: 'tower', i: 0 }; return; }
    let best = -1e9, pick = p.gate; const speed = U.speed / 8;
    for (let i = 0; i < G.length; i++) {
      const g = G[i], d = Math.hypot(p.x - g.x, p.z - g.z), here = b.task.type === 'gate' && b.task.i === i, hands = intel.hands[i] - (here ? 1 : 0);
      let v = intel.need[i] / (1 + hands * 0.8) - d * 0.2 / speed + (here ? 24 : 0) + (i === p.gate ? 42 - (skill - 0.5) * 56 : 0) + gauss() * 12; for (const s of sos) if (s.gate === i) v += 40;
      if (hands < 1 && i === p.gate) v += 25;
      if (v > best) { best = v; pick = i; }
    }
    // Inside the line the fight is over the lamps: a lit block with a crowd in it needs guns, and between waves so does a dark one that can be won back.
    const lull = S.calm; let hold = -1;
    for (let k = 0; k < L.zones.length; k++) {
      const z = state.zones[k], o = L.zones[k]; if (o.ring === 2 || z.crowd < 20 || (z.dark && !lull && z.crowd > 120) || (z.dark && z.crowd > 260)) continue; const here = b.task.type === 'hold' && b.task.i === k, hands = intel.zhands[k] - (here ? 1 : 0);
      const v = (z.dark ? (lull ? 140 : 45) : 75) * Math.min(1.6, 0.5 + z.crowd / ZONE.crowd) / (1 + hands * 0.7) - Math.hypot(p.x - o.relay[0], p.z - o.relay[1]) * 0.25 / speed + (here ? 20 : 0) + gauss() * 10; if (v > best) { best = v; hold = k; }
    }
    // A dark block nearby that has gone quiet: go and put the lights back on.
    const most = lull ? ZONE.lullMax * 1.5 : ZONE.relightMax;
    if (U.relay && (lull || intel.need[pick] < 70)) for (let k = 0, near = lull ? (p.kind === 'wick' ? 190 : 110) : 130 * U.relay * skill; k < L.zones.length; k++) { const z = state.zones[k]; if (!z.dark || z.crowd > most || claim[k] >= 0) continue; const o = L.zones[k].relay; if (boss && Math.hypot(boss.x - o[0], boss.z - o[1]) < 60) continue;      // it would only put the lamp out again
      const d = Math.hypot(p.x - o[0], p.z - o[1]); if (d < near) { near = d; b.task = { type: 'relight', i: k }; claim[k] = p.slot; } if (b.task.type === 'relight' && b.task.i !== k && claim[k] === p.slot) claim[k] = -1; }
    if (b.task.type === 'relight' && claim[b.task.i] === p.slot) return;
    b.task = hold >= 0 ? { type: 'hold', i: hold } : { type: 'gate', i: pick };
  }

  /** Where the job wants the unit to stand. */
  function station(p, b) {
    const t = b.task, side = p.slot % 2 ? 1 : -1, [f, s] = POST[p.kind];
    if (t.type === 'supply') { const d = L.depots[t.i]; return [d.x, d.z]; }
    if (t.type === 'relight') { const o = L.zones[t.i].relay; return [o[0], o[1]]; }
    if (t.type === 'hold') { const o = L.zones[t.i].relay, d = Math.hypot(o[0], o[1]) || 1, k = { anvil: 3, wick: 5, rain: 70, owl: 15 }[p.kind], w = (p.slot % 5 - 2) * 2.5; return [o[0] - o[0] / d * k + o[1] / d * w, o[1] - o[1] / d * k - o[0] / d * w]; }
    if (t.type === 'boss') { const B = S.boss, a = Math.atan2(L.TOWER.x - B.x, L.TOWER.z - B.z) + ((p.slot % 7) - 3) * 0.3, r = { anvil: 60, wick: 46, rain: 105, owl: 72 }[p.kind]; return [B.x + Math.sin(a) * r, B.z + Math.cos(a) * r]; }
    if (t.type === 'tower') { const a = p.slot * 2.4; return [L.TOWER.x + Math.sin(a) * 27, L.TOWER.z + Math.cos(a) * 27]; }
    const g = G[t.i], lost = state.gates[t.i].broken && intel.inn[t.i] > (S.calm ? 120 : 35) + 22 * intel.hands[t.i];
    if (lost && p.kind !== 'owl') { const m = midOf[t.i]; return [m[0] - g.d[0] * (4 + f * 0.5) - g.d[1] * s * side * 0.8, m[1] - g.d[1] * (4 + f * 0.5) - g.d[0] * s * side * 0.8]; }      // fall back to the crossing
    if (p.kind === 'rain' && p.reload <= 0 && state.gates[t.i].hp < state.gates[t.i].maxHp && intel.out[t.i] < 60) return [g.x - g.d[0] * 13 + g.d[1] * s * side, g.z - g.d[1] * 13 + g.d[0] * s * side];     // quiet: lend a hand at the barricade
    const k = p.kind === 'anvil' ? (p.slot % 3 ? 5 : 0) * side : s * side; return [g.x - g.d[0] * f + g.d[1] * k, g.z - g.d[1] * f + g.d[0] * k];
  }

  function steer(p, b, cmd) {
    cmd.mx = cmd.mz = 0; cmd.run = false; const supply = b.task.type === 'supply'; let [x, z] = station(p, b), gap = supply ? 5.5 : 2;
    /** Sprint on errands, on the way to another gate and for dear life, but not away from something worth shooting. */
    const hurry = d => b.back ? d > 15 : supply ? d > 14 : d > (b.tn > 0 ? 75 : 35);
    if (p.kind !== 'owl') {
      const crowd = field.count(p.x, p.z, 7), hurt = p.hp / p.maxHp, fear = { anvil: 110, wick: 34, rain: 12 }[p.kind] * (0.4 + hurt) * mix(BOTS.nerve);
      if (hurt < (skill > 0.7 ? 0.35 : 0.2)) b.back = true; else if (hurt > 0.75) b.back = false;
      if (b.back || crowd > fear) { x = L.TOWER.x; z = L.TOWER.z + 18; if (!b.back) gap = 0; }            // step back along the way home, firing
    } else {
      const s = state.foes.find(f => f.type === 'spitter' && Math.hypot(f.x - p.x, f.z - p.z) < 26); if (p.hp / p.maxHp < 0.35) b.back = true; else if (p.hp / p.maxHp > 0.8) b.back = false;
      if (b.back) { x = L.depots[5].x; z = L.depots[5].z; } else if (s && skill > 0.7) { x = p.x * 2 - s.x; z = p.z * 2 - s.z; }
      const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); cmd.run = hurry(d); if (d > (supply ? 5 : 3)) { const q = Math.min(1, d / 10) / d; cmd.mx = dx * q; cmd.mz = dz * q; } return;
    }
    let dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d < gap || (p.kind === 'rain' && p.reload > 0 && !b.back && gap && !supply)) return; cmd.run = hurry(d);       // the pod is changed standing still
    if (d > 14 || !clear(L, p.x, p.z, x, z)) {                         // follow the streets
      const D = navField(L, x, z), c = L.cellOf(p.x, p.z), i = c % N, j = (c / N) | 0; let best = D[c], t = -1;
      for (const [u, v] of STEPS) { const k = (j + v) * N + i + u; if (D[k] < best && (!u || !v || (L.grid.nav[c + u] && L.grid.nav[c + v * N]))) { best = D[k]; t = k; } }
      if (t >= 0) { dx = L.cellX(t) - p.x; dz = L.cellZ(t) - p.z; } else if (!L.grid.nav[c]) { let m = 1e9; field.around(p.x, p.z, 9, (k, e) => { if (L.grid.nav[k] && e < m) { m = e; dx = L.cellX(k) - p.x; dz = L.cellZ(k) - p.z; } }); }
      d = Math.hypot(dx, dz) || 1; cmd.mx = dx / d; cmd.mz = dz / d; return;
    }
    const q = Math.min(1, d / 5) / d; cmd.mx = dx * q; cmd.mz = dz * q;
  }

  function target(p, b) {
    const U = UNITS[p.kind], M = U.main, { walkers: W, runners: R } = field, reach = M.range, fly = p.kind === 'owl'; let best = 0, x = 0, z = 0, n = 0;
    for (const f of state.foes) {                                      // elites first, for the kinds that are good at them
      const d = Math.hypot(f.x - p.x, f.z - p.z), want = { anvil: f.type === 'spitter' ? 6 : 16, wick: 26, rain: f.type === 'brute' ? 12 : 26, owl: f.type === 'spitter' ? 26 : 12 }[p.kind] + (f.type === 'boss' ? 30 : 0);
      if (d > M.range || (M.min && d < M.min)) continue; const v = want * (1.2 - 0.5 * d / M.range); if (v > best && (p.kind === 'rain' || fly || clear(L, p.x, p.z, f.x, f.z))) { best = v; x = f.x; z = f.z; n = 12; }
    }
    if (p.kind === 'anvil') {                                          // look down the streets for the line with the most on it
      const g = G[b.post], ahead = Math.atan2(g.d[0], g.d[1]), near = b.task.type === 'gate', turn = rand();
      for (let k = 0; k < 28; k++) {
        const a = near ? ahead + (k + turn - 14) * 0.085 : (k + turn) / 28 * Math.PI * 2, o = sight(S, p, a, M.range); if (o.at < 0) continue; const dx = Math.sin(a), dz = Math.cos(a), m = field.mass(p.x + dx * o.at, p.z + dz * o.at, dx, dz, Math.min(M.pierce, o.wall - o.at), M.half);
        const v = Math.min(m, 60) * 0.5 * (1.3 - 0.5 * o.at / M.range); if (v > best) { best = v; x = p.x + dx * (o.at + 4); z = p.z + dz * (o.at + 4); n = Math.max(1, m); }
      }
    } else if (p.kind === 'rain') {
      let q = -1, mass = 0; const own = b.task.type === 'gate' ? b.task.i : -1;
      for (let k = 0; k < 1600; k++) { const m = coarse[k]; if (m < 6) continue; const X = k % 40 * 16 - 312, Z = (k / 40 | 0) * 16 - 312, d = Math.hypot(X - p.x, Z - p.z); if (d < M.min + 6 || d > M.range) continue; const g = sector[k], v = Math.min(m, 110) * 0.4 * (1.15 - d / 600) * (Math.max(Math.abs(X), Math.abs(Z)) < 184 ? 1.5 : 1) * (g < 0 ? 1 : (g === own ? 1.35 : 1) + Math.min(1, intel.need[g] / 200)) * (0.8 + 0.4 * rand()); if (v > best) { best = v; q = k; mass = m; } }       // any gate it can reach, the hard-pressed ones first
      if (q >= 0) { let m = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const c = ((q / 40 | 0) * 4 + j) * N + (q % 40) * 4 + i, s = W[c] + R[c]; if (s > m) { m = s; x = L.cellX(c); z = L.cellZ(c); } } n = mass; }
    } else {
      const range = p.kind === 'wick' && p.ammo < 1 ? U.sidearm.range : reach, c0 = L.cellOf(p.x, p.z), i0 = c0 % N, j0 = (c0 / N) | 0;
      for (const [i, j, d] of disc) { if (d > range) break; const u = i0 + i, v = j0 + j; if (u < 0 || v < 0 || u >= N || v >= N) continue; const c = v * N + u, s = W[c] + R[c]; if (s < 0.8) continue; const k = s * (1.5 - d / range) * (0.75 + 0.5 * rand());      // spread the fire: ten guns on one cell waste most of it
        if (k > best && (fly || clear(L, p.x, p.z, L.cellX(c), L.cellZ(c)))) { best = k; x = L.cellX(c); z = L.cellZ(c); n = s; } }
    }
    b.tn = n; if (n > 0) { const e = mix(BOTS.error) * (p.kind === 'rain' ? 1.4 : 0.6); b.tx = x + gauss() * e; b.tz = z + gauss() * e; }
  }

  function wantAbility(p, b) {
    if (p.cd > 0 || p.gat > 0 || (p.kind === 'rain' ? p.ammo < 6 || p.reload > 0 : p.charges < 1) || !b.tn || rand() > 0.12 + (skill - 0.5) * 0.6) return false; const near = field.count(b.tx, b.tz, 12), d = Math.hypot(b.tx - p.x, b.tz - p.z), eager = 0.9, off = Math.abs(Math.atan2(Math.sin(Math.atan2(b.tx - p.x, b.tz - p.z) - p.aim), Math.cos(Math.atan2(b.tx - p.x, b.tz - p.z) - p.aim)));
    if (off > 0.35) return false; const big = state.foes.some(f => f.hp > 300 && Math.hypot(f.x - b.tx, f.z - b.tz) < 10);
    if (p.kind === 'anvil') return (d < 40 && field.count(p.x + Math.sin(p.aim) * 24, p.z + Math.cos(p.aim) * 24, 14) > 70 * eager) || (big && d < 45);
    if (p.kind === 'rain') return near > 95 * eager || big;
    if (p.kind === 'wick') return d < 60 && field.count(b.tx, b.tz, 14) > 55 * eager;
    return field.count(p.x + Math.sin(p.aim) * 34, p.z + Math.cos(p.aim) * 34, 18) > 52 * eager || (big && d < 55);
  }

  return {
    intel,
    step() { if (S.tick % 5 === 1) look(); },
    reset(p) { const b = Object.assign(brain[p.slot], fresh()); b.task.i = b.post = p.gate; },
    /** For tests: what this bot is up to. */
    job: p => brain[p.slot].task,
    /** A human called for help: idle bots weigh that gate higher for a while. */
    heard(p, kind) { if (kind !== 1) return; let g = 0, m = 1e9; G.forEach((o, i) => { const d = Math.hypot(o.x - p.x, o.z - p.z); if (d < m) { m = d; g = i; } }); sos.push({ gate: g, t: S.tick + 200 }); },
    cmd(p) {
      const b = brain[p.slot], c = b.cmd; c.ability = false; c.pick = 0; if (p.down) { b.back = false; if (b.task.type === 'supply') b.task = { type: 'gate', i: b.post }; return c; }
      if (p.offer >= 0 && S.priv[p.slot].offerT < 0.5) c.pick = rand() < 0.5 ? 1 : 2;
      if (b.task.type === 'supply' && (isFull(p) || !depotWorks(state, L.depots[b.task.i]))) b.nextT = S.tick;       // served, or the lamp there went out
      if (S.tick >= b.nextT) { decide(p, b); b.nextT = S.tick + Math.round((1 + (1.2 - skill) * 3) * (0.8 + rand() * 0.4) / DT); }
      if ((S.tick + p.slot) % 3 === 0) steer(p, b, c);
      if ((S.tick + p.slot * 3) % Math.round(mix(BOTS.think)) === 0) target(p, b);
      if (b.tn > 0) { c.ax = b.tx - p.x; c.az = b.tz - p.z; if ((S.tick + p.slot) % 5 === 0 && !c.run) c.ability = wantAbility(p, b); } else { const g = G[b.task.type === 'gate' ? b.task.i : p.gate]; c.ax = g.d[0] * 30; c.az = g.d[1] * 30; }
      return c;
    },
  };
}
