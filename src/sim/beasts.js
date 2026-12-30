// The three beasts of the cities (docs/design/CITIES.md 5, GDD C.32): packs of dogs, herds that charge, and the one that comes for the walls. Block 8 has none, and nothing here runs there.
// Dogs belong to a pack, chargers to a herd; both are only numbers on the body (f.pack, f.herd), what they are up to together is kept here.
import { FOES, UNITS, HORDE, DT } from '../shared/constants.js';
import { spread, beastField, roadField } from './field.js';
import { clear } from './weapons.js';
import { rooted } from './brace.js'; import { wrap } from './units.js';

const { hypot, sin, cos, atan2, min, max, abs, sign, PI } = Math, ROOM = 92;                 // the wire has 96 places for elites (net/protocol.js)
/** The one a match ends with: the lamp eater, or in the cities the siege beast. */
export const chief = type => type === 'boss' || type === 'siege';

export function createBeasts(S) {
  const { L, state, rand, field } = S, N = L.grid.n, G = L.GATES, packs = new Map(), herds = new Map(), { walk, narrow, gate: at } = L.grid;
  let dogs = 0, plan = null; const alive = (map, id, key) => state.foes.filter(f => f[key] === id && f.hp > 0);
  const body = (type, gate, x, z, more) => { const F = FOES[type], f = { id: S.nextId++, type, x, z, ry: atan2(-G[gate].d[0], -G[gate].d[1]), hp: F.hp, maxHp: F.hp, state: 'walk', hitT: 0, gate, t: 0, ...more }; state.foes.push(f); return f; };
  const free = (x, z) => { const c = L.cellOf(x, z); return c >= 0 && walk[c] === 1; };
  const turn = (f, a, rate) => { const e = wrap(a - f.ry); f.ry = wrap(f.ry + sign(e) * min(abs(e), rate * DT)); };
  /** Towards x, z, as far as the street goes: along a wall rather than into it. shut: a barricade counts as a wall. */
  function go(f, x, z, v, rate = 7) {
    const dx = x - f.x, dz = z - f.z, d = hypot(dx, dz); if (d < 1e-3) return 0; const q = min(1, v / d), X = f.x + dx * q, Z = f.z + dz * q; turn(f, atan2(dx, dz), rate);
    if (open(X, Z)) { f.x = X; f.z = Z; } else if (open(X, f.z)) f.x = X; else if (open(f.x, Z)) f.z = Z; else return 0; return d * q;
  }
  const open = (x, z) => { const c = L.cellOf(x, z); return c >= 0 && walk[c] === 1 && (!(field.shut[c] & 5) || S.piled(at[c])); };
  /** The lowest neighbour of c on a distance field, -1 at the end of the way. */
  function down(T, c) {
    const i = c % N, j = (c / N) | 0; let best = T[c], t = -1; for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) { if (!u && !v) continue; const x = i + u, z = j + v; if (x < 0 || z < 0 || x >= N || z >= N) continue; const k = z * N + x; if (T[k] === 0xffff || (u && v && (!walk[c + u] || !walk[c + v * N]))) continue; const e = T[k] + (u && v ? 4 : 0); if (e < best) { best = e; t = k; } } return t;
  }
  /** The first barricade that stands in the way from cell c on, -1 when the way is open. */
  const wallOn = (T, c, far = 260) => { for (let k = 0; c >= 0 && k < far; k++) { if (at[c] < 255 && !state.gates[at[c]].broken) return at[c]; c = down(T, c); } return -1; };
  const near = (f, r, air = false) => { let b = null, bd = r; for (const p of state.players) { if (p.down || (!air && p.y > 5)) continue; const d = hypot(p.x - f.x, p.z - f.z); if (d < bd) { bd = d; b = p; } } return b; };
  const hide = p => UNITS[p.kind].hide ?? 1, pace = f => field.haste * (field.slowT[max(0, L.cellOf(f.x, f.z))] >= S.tick ? HORDE.beam + 0.2 : 1);
  /** Thrown back: as far along dx, dz as there is street. What weighs more flies less far. */
  function shove(p, dx, dz, far) { const U = UNITS[p.kind]; if (p.y > 5 || rooted(p)) return; far *= { wick: 1, rain: 0.5, anvil: 0.25 }[p.kind] ?? 1; for (let k = 0; k < far; k += 0.5) { if (!L.unitFree(p.x + dx * 0.5, p.z + dz * 0.5, U.r)) return; p.x += dx * 0.5; p.z += dz * 0.5; } }

  /* ---- dogs ---- */
  /** How open the ground is around a cell: walkable cells of the 49 about it. Dogs keep off it (docs/design/CITIES.md 5: not by the main road, round by the side streets). */
  function openness() { const o = new Uint8Array(N * N); for (let c = 0; c < o.length; c++) if (walk[c]) { const i = c % N, j = (c / N) | 0; let n = 0; for (let v = max(0, j - 3); v <= min(N - 1, j + 3); v++) for (let u = max(0, i - 3); u <= min(N - 1, i + 3); u++) n += walk[v * N + u]; o[c] = n; } return o; }
  const bare = openness();
  /** The price of a cell for a pack: the wider the ground the dearer, lanes next to nothing, a barricade that stands is a long way round, and so is the ground round the guns of everybody but the one they are after. */
  function price(prey) { const heavy = L.ground?.age ? L.heavy : null; plan ??= new Uint8Array(N * N); for (let c = 0; c < plan.length; c++) plan[c] = min(250, max(1, (heavy ? heavy[c] / 10 : 1) * (narrow?.[c] ? FOES.dog.lane * 10 : 7 + bare[c] * 0.3))); state.gates.forEach((g, i) => { if (!g.broken) for (const c of L.gateCells[i].wall) plan[c] = 250; }); for (const p of state.players) if (p !== prey && !p.down) field.around(p.x, p.z, FOES.dog.shy, c => { if (!narrow?.[c]) plan[c] = min(250, plan[c] * 1.7); }); return plan; }
  /** Whom a pack goes for: on foot before on wheels, alone before in company, wounded before whole; and it does not change its mind for little. */
  function choose(pk, f) {
    const ground = state.players.filter(p => !p.down && p.y < 5); let best = -1, bv = 1e9;
    for (const p of ground) { const mates = ground.reduce((n, q) => n + (q !== p && hypot(q.x - p.x, q.z - p.z) < 22), 0), v = hypot(p.x - f.x, p.z - f.z) * 0.5 + min(4, mates) * 28 - (1 - p.hp / p.maxHp) * 90 + (p.kind === 'wick' ? 0 : 130) - (p.slot === pk.prey ? 50 : 0); if (v < bv) { bv = v; best = p.slot; } }
    pk.prey = best;
  }
  function scent(pk, list) {
    choose(pk, list[0]); const p = state.players[pk.prey]; let c = p ? L.cellOf(p.x, p.z) : -1; if (c >= 0 && !walk[c]) { let m = 1e9; field.around(p.x, p.z, 8, (k, d) => { if (walk[k] && d < m) { m = d; c = k; } }); }
    spread(walk, c >= 0 && walk[c] ? [[c, 0]] : field.foot.map(k => [k, 0]), pk.way ??= new Uint16Array(N * N), price(p)); pk.at = S.tick; for (const f of list) f.block = wallOn(pk.way, L.cellOf(f.x, f.z));
  }
  function dog(f, F) {
    const pk = packs.get(f.pack), v = F.speed * DT * pace(f) * S.ruin.pace(f), p = near(f, F.reach + UNITS.wick.r); if (!pk?.way) return;
    if (p) { turn(f, atan2(p.x - f.x, p.z - f.z), 12); if (f.hitT <= 0) { f.state = 'pounce'; f.hitT = F.period; S.hurt(p, F.unit * hide(p)); } else if (f.hitT < F.period - 0.9) f.state = 'walk'; return; }
    const g = f.block; if (g >= 0 && !state.gates[g].broken && !S.piled(g)) {                                                  // shut out: they wait in the dark, beyond the searchlight, and go to and fro
      const o = G[g], far = (o.line ? 20 : (o.out ?? 78) + 10) + 8 * sin(S.tick * 0.013 + f.id * 2.1), side = (o.half - 2) * sin(S.tick * 0.021 + f.id * 1.3); f.state = go(f, o.x + o.d[0] * far - o.d[1] * side, o.z + o.d[1] * far + o.d[0] * side, v * 0.42, 5) > 0.02 ? 'walk' : 'stand'; return;
    }
    const c = L.cellOf(f.x, f.z), q = state.players[pk.prey], H = field.hunt, close = q && !q.down && hypot(q.x - f.x, q.z - f.z) < 9 && clear(L, f.x, f.z, q.x, q.z); f.state = 'run'; let t = -1;
    if (close) { if (go(f, q.x, q.z, v)) return; } if (H.next[c] >= 0 && H.far[c] < 12) t = H.next[c]; if (t < 0) t = down(pk.way, c);       // whoever stands in the way is as good as the one they are after
    if (t < 0) { const T = L.TOWER; if (hypot(f.x - T.x, f.z - T.z) < T.r + 6 && f.hitT <= 0) { f.state = 'pounce'; f.hitT = F.period; S.hitTower(F.tower); } return; }
    if (at[t] < 255 && !state.gates[at[t]].broken && !S.piled(at[t])) { f.block = at[t]; return; }
    go(f, L.cellX(t) + sin(f.id * 2.4) * 1.3, L.cellZ(t) + cos(f.id * 1.7) * 1.3, v * (at[t] < 255 && !state.gates[at[t]].broken ? 0.5 : 1));      // not nose to tail through the middles of the cells; over the heap at half the pace
  }
  /** Nobody stands in anybody. */
  function apart() { const l = state.foes.filter(f => f.type === 'dog'), r = FOES.dog.r * 2.2; for (let i = 0; i < l.length; i++) for (let k = i + 1; k < l.length; k++) { const a = l[i], b = l[k], dx = b.x - a.x, dz = b.z - a.z; if (abs(dx) > r || abs(dz) > r) continue; const d = hypot(dx, dz); if (d >= r) continue; const u = d > 0.01 ? dx / d : sin(a.id), w = d > 0.01 ? dz / d : cos(a.id), m = min(0.16, (r - d) / 2); if (open(a.x - u * m, a.z - w * m)) { a.x -= u * m; a.z -= w * m; } if (open(b.x + u * m, b.z + w * m)) { b.x += u * m; b.z += w * m; } } }

  /* ---- chargers ---- */
  /** A herd forms a line across the road before the barricade in its way, scrapes the ground together and goes together. */
  function lead(h, list) {
    const F = FOES.charger, K = F.charge; h.t += DT;
    if (h.phase === 'go') {
      if (S.tick % 5) return; const a = list.find(f => f.state === 'walk'); if (!a) return; const g = wallOn(beastField(L), L.cellOf(a.x, a.z), 30); if (g < 0) return; const o = G[g], out = o.line ? K.inner : K.line; if (hypot(a.x - o.x, a.z - o.z) > out + 45) return;
      h.phase = 'line'; h.gate = g; h.t = 0; const gap = min(K.gap, (o.half * 2 - 2) / max(1, list.length - 1)); list.sort((p, q) => (q.x - p.x) * o.d[1] - (q.z - p.z) * o.d[0]).forEach((f, k) => { const s = (k - (list.length - 1) / 2) * gap; f.post = [o.x + o.d[0] * out - o.d[1] * s, o.z + o.d[1] * out + o.d[0] * s]; if (!free(...f.post)) f.post = [o.x + o.d[0] * out, o.z + o.d[1] * out]; });
    } else if (h.phase === 'line') {
      const o = G[h.gate]; if (state.gates[h.gate].broken) { h.phase = 'go'; for (const f of list) f.post = null; return; } const there = list.filter(f => f.post && hypot(f.x - f.post[0], f.z - f.post[1]) < 1.5).length; if (there < list.length && !(h.t > 16 && there)) return;
      h.phase = 'run'; h.t = 0; const a = atan2(-o.d[0], -o.d[1]), out = o.line ? K.inner : K.line; for (const f of list) if (f.state === 'walk') { f.state = 'paw'; f.hitT = K.paw; f.a = a; f.left = K.far; f.struck = 0; f.post = null; }
      S.ev({ t: 'charge', x: o.x + o.d[0] * out, z: o.z + o.d[1] * out, a, r: out, w: min(o.half, (list.length - 1) * K.gap / 2 + 1.5), ft: K.paw });
    } else if (list.every(f => f.state === 'walk')) h.phase = 'go';
  }
  function charger(f, F) {
    const K = F.charge, h = herds.get(f.herd);
    if (f.state === 'halt') { if (f.hitT <= 0) f.state = 'walk'; return; }                                                  // out of breath: FOES.charger.weak in S.hitFoe
    if (f.state === 'paw') { turn(f, f.a, 4); if (f.hitT <= 0) f.state = 'charge'; return; }
    if (f.state === 'charge') {
      const dx = sin(f.a), dz = cos(f.a), v = K.speed * DT, x = f.x + dx * v, z = f.z + dz * v, c = L.cellOf(x, z), stopHere = () => { f.state = 'halt'; f.hitT = K.halt; }; f.ry = f.a; if (c < 0 || !walk[c]) return stopHere();
      for (const p of state.players) if (!p.down && p.y < 5 && !(f.struck & 1 << p.slot) && hypot(p.x - x, p.z - z) < F.r + UNITS[p.kind].r) { f.struck |= 1 << p.slot; S.hurt(p, F.unit * hide(p)); shove(p, dx, dz, K.push); if (p.kind === 'anvil') return stopHere(); }      // forty tons do stop it
      if (field.shut[c] & 1) { S.hitGate(at[c], F.gate); return stopHere(); } if (field.shut[c] & 4) { const o = S.fort?.postAt(c); if (o) S.fort.hit(o, F.gate); return stopHere(); }
      f.x = x; f.z = z; if ((f.left -= v) <= 0) stopHere(); return;
    }
    if (f.post) { go(f, f.post[0], f.post[1], F.trot * DT * pace(f), 4); return; }
    const p = near(f, 3.4); if (p) { f.state = 'walk'; turn(f, atan2(p.x - f.x, p.z - f.z), 5); if (f.hitT <= 0) { S.hurt(p, F.gore * hide(p)); shove(p, sin(f.ry), cos(f.ry), 2); f.hitT = 1.4; } return; }
    if (h?.phase === 'go' && f.hitT <= 0 && !L.grid.outside[L.cellOf(f.x, f.z)]) {                                          // inside, everyone for himself: whoever stands down the street
      const q = near(f, K.reach); if (q) { const d = hypot(q.x - f.x, q.z - f.z); if (d > 9 && lane(f, q, d)) { f.state = 'paw'; f.hitT = K.paw; f.a = atan2(q.x - f.x, q.z - f.z); f.left = d + 9; f.struck = 0; S.ev({ t: 'charge', x: f.x, z: f.z, a: f.a, r: d + 9, w: F.r, ft: K.paw }); return; } }
    }
    const T = L.TOWER; if (hypot(f.x - T.x, f.z - T.z) - T.r < 4) { turn(f, atan2(T.x - f.x, T.z - f.z), 4); if (f.hitT <= 0) { S.hitTower(F.tower); f.hitT = 1.6; } return; }
    const t = down(beastField(L), L.cellOf(f.x, f.z)); if (t < 0) return; if (field.shut[t] & 5) { if (f.hitT <= 0) { const o = field.shut[t] & 4 ? S.fort?.postAt(t) : null; if (o) S.fort.hit(o, F.butt); else if (at[t] < 255) S.hitGate(at[t], F.butt); f.hitT = 1.6; } return; }
    go(f, L.cellX(t) + sin(f.id * 2.4) * 1.2, L.cellZ(t) + cos(f.id * 1.9) * 1.2, F.speed * DT * pace(f) * S.ruin.pace(f), 4);
  }
  /** Is there open street all the way, and no barricade. */
  const lane = (f, q, d) => { for (let k = 2; k < d; k += 2) { const c = L.cellOf(f.x + (q.x - f.x) * k / d, f.z + (q.z - f.z) * k / d); if (c < 0 || !walk[c] || field.shut[c] & 5) return false; } return true; };

  /* ---- the siege beast ---- */
  /** Its weight comes down: whoever is near is hurt and thrown back, and the houses feel it. */
  function slam(f, F, r) { for (const p of state.players) if (!p.down && p.y < 5) { const dx = p.x - f.x, dz = p.z - f.z, d = hypot(dx, dz); if (d < r) { S.hurt(p, F.unit); shove(p, dx / (d || 1), dz / (d || 1), F.push); } } S.ev({ t: 'blast', x: f.x + sin(f.ry) * 3, z: f.z + cos(f.ry) * 3, r, w: 'stomp' }); S.ruin.stomp(f.x, f.z, r + 3); }
  function siege(f, F, darken) {
    const T = L.TOWER, td = hypot(f.x - T.x, f.z - T.z) - T.r, was = f.t; f.t += DT; const past = s => was < s && f.t >= s, act = s => { f.state = s; f.t = 0; }; darken(S, f, F); f.shed = (f.shed ?? F.pack * 0.5) - DT; if (f.shed <= 0) { f.shed = F.pack; S.shed(f.x - sin(f.ry) * 14, f.z - cos(f.ry) * 14, F.packN); }       // what follows in its track
    if (f.state === 'rage') { if (past(1.1)) slam(f, F, F.rage.reach); if (f.t >= F.rage.time) act('charge'); return; }
    if (f.state === 'ram') { if (f.wall >= 0) turn(f, atan2(-G[f.wall].d[0], -G[f.wall].d[1]), 1.6); if (past(F.ram.at)) { const g = f.wall; if (g >= 0) { S.hitGate(g, F.gate); slam(f, F, F.reach); } else if (g === -2) { S.hitTower(F.tower); slam(f, F, F.reach); } } if (f.t >= F.ram.time) act('walk'); return; }
    if (f.state === 'hit') { if (past(0.7)) slam(f, F, F.reach); if (f.t >= F.period - 0.2) { act('walk'); f.hitT = 1; } return; }
    if (f.hp / f.maxHp < 1 - ((f.rages ?? 0) + 1) / 3) { f.rages = (f.rages ?? 0) + 1; act('rage'); S.say('siegeRage'); return; }
    if (f.state === 'charge' && f.t >= F.rage.run) act('walk');
    if (td < 7) { turn(f, atan2(T.x - f.x, T.z - f.z), 1.5); f.wall = -2; act('ram'); return; }
    if (f.state === 'charge') { for (const p of state.players) if (!p.down && p.y < 5 && hypot(p.x - f.x, p.z - f.z) < F.r + 2) { S.hurt(p, F.unit * DT * 4); shove(p, sin(f.ry), cos(f.ry), 1.5); } } else if (f.hitT <= 0 && near(f, F.reach - 1)) { act('hit'); return; }
    const t = roadField(L).next[L.cellOf(f.x, f.z)]; if (t < 0) return; const g = at[t]; if (g < 255 && !state.gates[g].broken) { f.wall = g; act('ram'); return; }
    if (field.shut[t] & 4) { const o = S.fort?.postAt(t); if (o) S.fort.hit(o, 1e9); }
    const dx = L.cellX(t) - f.x, dz = L.cellZ(t) - f.z, d = hypot(dx, dz) || 1, v = min(d, F.speed * DT * (f.state === 'charge' ? F.rage.pace : 1)); f.x += dx / d * v; f.z += dz / d * v; turn(f, atan2(dx, dz), 0.9); S.ruin.shoulder(f, F.reach);
  }

  return S.beasts = {
    packs, herds, act: { dog, charger, siege },
    clear() { packs.clear(); herds.clear(); },
    /** A pack sets out at gate i. Returns how many there was room for. */
    pack(i, n) {
      n = min(n, FOES.dog.most - dogs, ROOM - state.foes.length); if (n < 3) return 0; const cells = L.gateCells[i].spawn, c = cells[Math.floor(rand() * cells.length)], id = S.nextId++; packs.set(id, { id, gate: i, prey: -1, way: null, at: -1e9 });
      for (let k = 0; k < n; k++) { const a = rand() * PI * 2, r = Math.sqrt(rand()) * 6, x = L.cellX(c) + sin(a) * r, z = L.cellZ(c) + cos(a) * r, ok = free(x, z); body('dog', i, ok ? x : L.cellX(c), ok ? z : L.cellZ(c), { pack: id, block: i }); } dogs += n;
      S.ev({ t: 'foeSpawn', id, type: 'dog', gate: i, x: L.cellX(c), z: L.cellZ(c), n }); return n;
    },
    herd(i, n) {
      n = min(n, ROOM - state.foes.length); if (n < 1) return 0; const id = S.nextId++, o = G[i], cells = L.gateCells[i].spawn; herds.set(id, { id, gate: i, phase: 'go', t: 0 }); let x0 = 0, z0 = 0;
      for (let k = 0; k < n; k++) { const c = cells[Math.floor(rand() * cells.length)]; x0 = L.cellX(c); z0 = L.cellZ(c); body('charger', i, x0, z0, { herd: id, post: null, struck: 0 }); } S.ev({ t: 'foeSpawn', id, type: 'charger', gate: i, x: x0, z: z0, n }); return n;
    },
    /** What they decide together, before each of them moves. */
    step() {
      dogs = 0; for (const f of state.foes) if (f.type === 'dog' && f.hp > 0) dogs++; S.soft = dogs;
      let due = null, list = null; for (const pk of packs.values()) { const l = alive(packs, pk.id, 'pack'); if (!l.length) { packs.delete(pk.id); continue; } if (S.tick - pk.at >= 25 && (!due || pk.at < due.at)) { due = pk; list = l; } } if (due && S.tick % 5 === 0) scent(due, list);       // one search of the city at a time
      for (const h of herds.values()) { const l = alive(herds, h.id, 'herd'); if (l.length) lead(h, l); else herds.delete(h.id); } if (dogs > 1) apart();
    },
  };
}
