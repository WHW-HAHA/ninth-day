// node tools/sim-test.mjs   plain asserts, no framework
import assert from 'node:assert/strict';
import { layout as L } from '../src/shared/layout.js';
import { UNITS, KINDS, UPGRADES, FOES, HORDE, GATE, ZONE, MATCH, RUN, CAPS, SUPPLY, KIT } from '../src/shared/constants.js';
import { createSim, moveUnit, buildFlow, loadOf, isFull } from '../src/sim/index.js';

const N = 160, { grid, GATES, TOWER, BRIDGES, CANAL, BLOCKED, cellOf, cellX, cellZ } = L;
let passed = 0; const test = (name, fn) => { const t = performance.now(), note = fn(); passed++; console.log(`ok  ${name}${note ? '  - ' + note : ''}  (${(performance.now() - t).toFixed(0)} ms)`); };
/** Cells reachable from the foot of the lighthouse, 4-connected, over walkable cells that pass `ok`. */
function flood(ok = () => true) {
  const seen = new Uint8Array(N * N), q = []; for (let c = 0; c < N * N; c++) if (grid.walk[c] && Math.hypot(cellX(c) - TOWER.x, cellZ(c) - TOWER.z) < TOWER.r + 4) { seen[c] = 1; q.push(c); }
  while (q.length) { const c = q.pop(), i = c % N; for (const t of [i > 0 ? c - 1 : -1, i < N - 1 ? c + 1 : -1, c - N, c + N]) if (t >= 0 && t < N * N && grid.walk[t] && !seen[t] && ok(t)) { seen[t] = 1; q.push(t); } } return seen;
}

test('map: counts, 3 m building grid, no building on a road, gates clockwise from the north-west', () => {
  assert.equal(L.buildings.length, 86); assert.equal(L.zones.length, 27); assert.equal(GATES.length, 10); assert.equal(L.MID.length, 8);
  assert.deepEqual([0, 1, 2].map(r => L.zones.filter(z => z.ring === r).length), [18, 8, 1]);
  for (const b of L.buildings) { for (const v of [b.x0, b.x1, b.z0, b.z1]) assert(v % 3 == 0); for (const [c, w] of L.RV) assert(b.x1 <= c - w || b.x0 >= c + w); for (const [c, w] of L.RH) assert(b.z1 <= c - w || b.z0 >= c + w); assert(b.zone < 27); }
  assert.deepEqual(GATES.map(g => g.id), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); assert.deepEqual([GATES[8], GATES[9]].map(g => [g.x, g.z]), [[-184, 72], [-184, -70]]);
  let last = -1e9; for (const g of GATES) { let a = Math.atan2(g.x, -g.z) - Math.atan2(-184, 184); if (a < -1e-9) a += Math.PI * 2; assert(a > last); last = a; }
});
test('every gate reaches the lighthouse; with barricades shut nothing does', () => {
  const open = flood(), shut = flood(c => grid.gate[c] === 255);
  L.gateCells.forEach((g, i) => { assert(g.wall.length >= 5 && g.spawn.length > 30, `gate ${i + 1}`); for (const c of [...g.approach]) assert(open[c], `gate ${i + 1} approach`); for (const c of [...g.front, ...g.spawn]) assert(!shut[c], `gate ${i + 1} leaks`); });
});
test('blocked roads block', () => {
  const open = flood(); for (const [x, z, ew] of BLOCKED) { assert(!L.walkable(x, z)); for (let s = -8; s <= 8; s += 2) for (let f = -3; f <= 60; f += 2) { const X = ew ? x + Math.sign(x) * f : x + s, Z = ew ? z + s : z + Math.sign(z) * f; assert(!L.walkable(X, Z), `${X},${Z}`); const c = cellOf(X, Z); if (c >= 0) assert(!open[c]); } }
});
test('the canal is crossed only on the two bridges', () => {
  const wet = c => cellZ(c) > CANAL[0] && cellZ(c) < CANAL[1]; for (let c = 0; c < N * N; c++) if (grid.walk[c] && wet(c)) assert(BRIDGES.some(b => Math.abs(cellX(c) - b.x) <= b.half + 0.5));
  for (const b of BRIDGES) { const cut = flood(c => !(wet(c) && Math.abs(cellX(c) - b.x) < 10)), g = GATES.findIndex(o => o.side === 'S' && o.x === b.x), other = GATES.findIndex(o => o.side === 'S' && o.x !== b.x); assert(!cut[L.gateCells[g].front[0]]); assert(cut[L.gateCells[other].front[0]]); }
});
test('zones, relay boxes, spawn ring and crossings are usable', () => {
  for (const z of L.zones) { assert(L.unitFree(z.relay[0], z.relay[1], UNITS.wick.r), `relay ${z.id}`); assert.equal(L.zoneAt(...z.relay), z.id); let near = false; for (let c = 0; c < N * N; c++) if (grid.nav[c] && Math.hypot(cellX(c) - z.relay[0], cellZ(c) - z.relay[1]) < 6) near = true; assert(near, `no vehicle room at relay ${z.id}`); }
  for (const [x, z] of L.MID) assert(L.unitFree(x, z, 2.5)); for (let k = 0; k < 30; k++) { const a = k / 30 * Math.PI * 2; assert(L.unitFree(TOWER.x + Math.sin(a) * 20, TOWER.z + Math.cos(a) * 20, 2.4)); }
});
test('moveUnit: pure, deterministic, never leaves free ground, survives junk input', () => {
  let r = 1; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (const kind of KINDS) {
    let u = { kind, x: 2, z: 20, y: UNITS[kind].y, ry: 0, aim: 0, aimR: 30 }, far = 0, cmd = {};
    for (let k = 0; k < 6000; k++) { if (k % 40 === 0) { const a = rnd() * 6.283; cmd = { mx: Math.sin(a) * 3, mz: Math.cos(a) * 3, ax: rnd() * 80 - 40, az: rnd() * 80 - 40 }; } Object.freeze(u); const v = moveUnit(u, cmd, 0.1, L); assert.deepEqual(v, moveUnit(u, cmd, 0.1, L)); assert(Math.hypot(v.x - u.x, v.z - u.z) <= UNITS[kind].speed * 0.1 + 1e-9); if (kind !== 'owl') assert(L.unitFree(v.x, v.z, UNITS[kind].r)); u = { ...u, ...v }; far = Math.max(far, Math.hypot(u.x, u.z)); }
    assert(far > 40, `${kind} got stuck`); const j = moveUnit(u, { mx: NaN, mz: Infinity, ax: 'x', az: undefined }, 0.1, L); assert([j.x, j.z, j.ry, j.aim, j.aimR].every(Number.isFinite));
  }
});

/** Plays a match to the end; checks the books every second. */
function play(opts, each) {
  const sim = createSim(opts), s = sim.state, seen = {}; let off = 0, leak = 0, broke = false, dead = 0, min = 0;
  while (s.phase !== 'dawn' && s.phase !== 'lost') {
    assert(s.tick < 13000, 'match never ended'); each?.(sim); const before = s.stats.killed; sim.step(); for (const e of sim.drainEvents()) { seen[e.t] = (seen[e.t] ?? 0) + 1; if (e.t === 'kills') dead += e.n; if (e.t === 'gateBreak') broke = true; } assert(s.stats.killed >= before);
    if (s.tick % 10 === 0) { const total = sim.fieldTotal(); off = Math.max(off, Math.abs(total - (s.stats.spawned - s.stats.killed))); for (const c of L.gateCells.flatMap(g => g.wall)) min = Math.min(min, s.field.walkers[c]); if (!broke) for (let c = 0; c < N * N; c++) if (grid.walk[c] && !grid.outside[c]) leak += s.field.walkers[c] + s.field.runners[c]; }
  }
  for (const f of [s.field.walkers, s.field.runners]) for (let c = 0; c < N * N; c++) { assert(f[c] >= 0 && Number.isFinite(f[c])); if (!grid.walk[c]) assert.equal(f[c], 0); }
  return { sim, s, seen, off, leak, dead };
}
const digest = s => JSON.stringify([s.phase, s.tick, s.stats, s.tower, s.gates, s.zones, s.players, s.foes]);
let first;
test('conservation: bodies come only from spawns and go only by kills; none pass a standing barricade', () => { first = play({ seed: 11 }); assert(first.off < 1, `books off by ${first.off}`); assert(Math.abs(first.dead - first.s.stats.killed) < 1 + first.s.stats.killed * 0.01); assert.equal(first.leak, 0); return `${first.s.stats.spawned.toFixed(0)} spawned, ${first.s.stats.killed.toFixed(0)} killed, books off by at most ${first.off.toFixed(3)}, ended ${first.s.phase} at ${first.s.time.toFixed(0)} s`; });
test('determinism: same seed, same match; another seed, another match', () => { assert.equal(digest(play({ seed: 11 }).s), digest(first.s)); assert.notEqual(digest(play({ seed: 12 }).s), digest(first.s)); });
const [cacheA, cacheB] = await Promise.all(['a', 'b'].map(k => import('../src/sim/field.js?' + k)));       // two copies of the module, each with an empty cache
test('determinism: the path cache does not depend on who asked first, so earlier matches in the process change nothing', () => { let n = 0; for (let c = 0; c < N * N; c += 7) if (grid.walk[c] && !grid.outside[c] && !grid.nav[c]) { assert.deepEqual(cacheA.navField(L, cellX(c) - 1.9, cellZ(c) - 1.9), cacheB.navField(L, cellX(c) + 1.9, cellZ(c) + 1.9)); n++; } assert(n > 20); return `${n} cells`; });
test('termination: hopeless, trivial and immortal-boss matches all end', () => {
  const a = play({ seed: 3, difficulty: 3 }), b = play({ seed: 3, difficulty: 0.3 }), c = play({ seed: 4 }, sim => { const f = sim.state.foes.find(o => o.type === 'boss'); if (f) f.hp = f.maxHp; sim.state.tower.hp = Math.max(sim.state.tower.hp, sim.state.phaseT > 299 && sim.state.phase === 'boss' ? 0 : 3000); });
  assert.equal(a.s.phase, 'lost'); assert.equal(b.s.phase, 'dawn'); assert.equal(c.s.phase, 'lost'); return `x3 ${a.s.phase} ${a.s.time.toFixed(0)} s, x0.3 ${b.s.phase} ${b.s.time.toFixed(0)} s, immortal boss ${c.s.phase} ${c.s.time.toFixed(0)} s`;
});
test('every event type of the spec turns up, every gate is attacked in earnest, the epilogue is quiet', () => {
  const seen = { ...first.seen }; for (let k = 0; k < 4; k++) for (const [t, n] of Object.entries(play({ seed: 20 + k, difficulty: k % 2 ? 1 : 0.85 }).seen)) seen[t] = (seen[t] ?? 0) + n;
  for (const t of ['shot', 'blast', 'kills', 'gateHit', 'gateBreak', 'gateRepaired', 'zoneDark', 'zoneLit', 'waveStart', 'waveEnd', 'callout', 'foeSpawn', 'foeDie', 'playerDown', 'playerUp', 'offer', 'dawn']) assert(seen[t] > 0, `no ${t}`);
  const hot = new Array(10).fill(0), sim = createSim({ seed: 5 }); while (sim.state.phase !== 'boss' && sim.state.phase !== 'lost') { sim.step(); for (const e of sim.drainEvents()) if (e.t === 'waveStart' && !e.boss) for (const g of e.hot) hot[g]++; } assert(Math.min(...hot) >= 2, hot.join());
  const n = first.s.stats.killed; for (let k = 0; k < 50; k++) first.sim.step(); assert.equal(first.s.stats.killed, n); assert.equal(first.sim.drainEvents().filter(e => e.t !== 'dawn' && e.t !== 'lost').length, 0); return `main assaults per gate ${hot.join(' ')}`;
});
test('a human slot: join, drive, ability tap, ping, pick, swap, leave', () => {
  const sim = createSim({ seed: 8 }), p = sim.state.players[4], run = (n, cmd) => { const e = []; for (let k = 0; k < n; k++) { if (cmd) sim.input(4, cmd); sim.step(); e.push(...sim.drainEvents()); } return e; };
  sim.input(4, { mx: 1 }); assert(p.bot); assert(sim.join(4, { name: 'Test', kind: 'owl' })); assert.equal(p.kind, 'owl'); assert(!p.bot && p.name === 'Test'); const x = p.x; run(20, { mx: 1, mz: 0, ax: 30, az: 0 }); assert(Math.abs(p.x - x - 34) < 0.5);
  sim.input(4, { ability: true, ping: 1 }); sim.input(4, { mx: 0 }); let e = run(2); assert(e.some(o => o.t === 'shot' && o.slot === 4 && o.w === 'strike')); assert(e.some(o => o.t === 'ping' && o.slot === 4 && o.kind === 1)); assert(p.cd > 15);
  p.x = 2; p.z = 24; sim.input(4, { kind: 'wick' }); run(1); assert.equal(p.kind, 'wick'); p.x = 150; p.z = 0; sim.input(4, { kind: 'rain' }); e = run(1); assert.equal(p.kind, 'wick', 'swapping only at a depot'); assert(e.some(o => o.t === 'refused' && o.slot === 4 && o.why === 'place'));
  sim.input(4, { mx: NaN, mz: 'a', ax: {}, az: null, ping: 99, pick: -3, kind: 'x' }); run(3); assert(Number.isFinite(p.x + p.z + p.aim));
  while (p.offer < 0) run(1, {}); assert.equal(p.upgrades[0], -1); sim.input(4, { pick: 2 }); run(1); assert.equal(p.upgrades[0], 1); assert.equal(p.offer, -1); for (const k of KINDS) assert.deepEqual(UPGRADES[k].map(o => o.length), [2, 2]);
  assert(sim.leave(4)); assert(p.bot); const z = p.z, x1 = p.x; run(100); assert(Math.hypot(p.x - x1, p.z - z) > 5, 'the bot takes over'); assert(!sim.join(30, {}));
});
test('a block that changes hands keeps its state for at least 10 s, in whole matches and with the boss standing on it', () => {
  let flips = 0, min = 1e9; const watch = (sim, until) => { const s = sim.state, at = {}; while (!until(s)) { sim.step(); for (const e of sim.drainEvents()) if (e.t === 'zoneDark' || e.t === 'zoneLit') { if (at[e.zone]) { assert.notEqual(at[e.zone].t, e.t); min = Math.min(min, (s.tick - at[e.zone].k) / 10); } at[e.zone] = { t: e.t, k: s.tick }; flips++; } } };
  for (const seed of [11, 21, 22]) watch(createSim({ seed }), s => s.phase === 'dawn' || s.phase === 'lost');
  const sim = createSim({ seed: 1 }), s = sim.state, [x, z] = L.zones[8].relay; Object.assign(s, { phase: 'lull', wave: 1, phaseLen: 1e3 }); s.foes.push({ id: 99, type: 'boss', x, z, ry: 0, hp: 1e9, maxHp: 1e9, state: 'walk', hitT: 0, gate: 1, t: 0 }); const before = flips; sim.join(4, { kind: 'wick' });
  watch(sim, s => { const b = s.foes[0], p = s.players[4]; b.x = p.x = x; b.z = p.z = z; b.t = 0; p.hp = p.maxHp; p.down = false; return s.tick > 900; }); assert(flips - before >= 6, 'the boss and the squad fight over the lamp'); assert(min >= ZONE.hold, `${min} s`); return `${flips} changes, shortest ${min.toFixed(1)} s`;
});
test('gateRepaired only for a barricade that had fallen', () => {
  const down = new Set(); let n = 0; const s1 = createSim({ seed: 13 }); while (s1.state.phase !== 'dawn' && s1.state.phase !== 'lost') { s1.step(); for (const e of s1.drainEvents()) { if (e.t === 'gateBreak') down.add(e.gate); if (e.t === 'gateRepaired') { assert(down.delete(e.gate), 'gate ' + e.gate); n++; } } } assert(n > 0); assert.equal(n, s1.state.stats.gatesRebuilt);
  const sim = createSim({ seed: 1 }); sim.debug.hitGate(4, 300); let e = []; while (sim.state.gates[4].hp < GATE.hp) { sim.step(); e.push(...sim.drainEvents()); assert(sim.state.tick < 400); } sim.step(); e.push(...sim.drainEvents()); assert(!e.some(o => o.t === 'gateRepaired')); return `${n} rebuilt, ${n} events`;
});
test('every unit starts behind its own gate; every kind is at the barricade well before wave 1', () => {
  const took = [];
  for (const kind of KINDS) { const sim = createSim({ seed: 6 }); for (const p of sim.state.players) { const g = GATES[p.gate]; assert(Math.hypot(p.x - g.x, p.z - g.z) < 45, `slot ${p.slot}`); if (p.kind !== 'owl') assert(L.unitFree(p.x, p.z, UNITS[p.kind].r)); sim.join(p.slot, { kind }); }
    assert.equal(sim.state.players.filter(p => p.kind === kind).length, CAPS[kind]);
    let last = 0; while (sim.state.players.filter(p => { if (p.kind !== kind) return false; const g = GATES[p.gate], d = (g.x - p.x) * g.d[0] + (g.z - p.z) * g.d[1]; sim.input(p.slot, { mx: d > 8 ? g.d[0] : 0, mz: d > 8 ? g.d[1] : 0 }); return d > 9; }).length) { sim.step(); assert(++last < MATCH.muster * 10 / 2, kind); } took.push(`${kind} ${(last / 10).toFixed(1)} s`); }
  return took.join(', ');
});
test('lamp posts and trees: listed, on open ground, and in nobody\'s way', () => {
  assert(L.props.length > 100); for (const o of L.props) { assert.equal(o.solid, false); assert(L.walkable(o.x, o.z), `${o.type} ${o.id}`); }
  const o = L.props.find(o => o.type === 'lamp' && L.unitFree(o.x, o.z - 6, UNITS.anvil.r) && L.unitFree(o.x, o.z, UNITS.anvil.r) && L.unitFree(o.x, o.z + 6, UNITS.anvil.r)); let u = { kind: 'anvil', x: o.x, z: o.z - 6, y: 0, ry: 0, aim: 0, aimR: 30 }; for (let k = 0; k < 30; k++) u = { ...u, ...moveUnit(u, { mx: 0, mz: 1, ax: 0, az: 9 }, 0.1, L) }; assert(u.z > o.z + 5); return `${L.props.filter(o => o.type === 'lamp').length} lamps, ${L.props.filter(o => o.type === 'tree').length} trees`;
});
test('bots reach their gates in the muster and nobody stands stuck', () => { const sim = createSim({ seed: 9 }); for (let k = 0; k < 400; k++) sim.step(); for (const p of sim.state.players) { const g = GATES[p.gate]; assert(Math.hypot(p.x - g.x, p.z - g.z) < (p.kind === 'rain' ? 66 : 45), `slot ${p.slot} ${p.kind} at ${p.x.toFixed(0)},${p.z.toFixed(0)}`); } });
test('a client can rebuild the flow field from the dark flags', () => { const s = first.s; assert.deepEqual(buildFlow(L, s.zones.map(z => z.dark)).flow, s.field.flow); });
test('between waves lamps and barricades come back faster, and the horde outside slackens', () => {
  /** One wick squad alone at slot 4, everybody else down. Seconds until `done`, in a given phase. */
  const time = (phase, x, z, setup, done) => { const sim = createSim({ seed: 1 }), s = sim.state, p = s.players[4]; sim.join(4, { kind: 'wick' }); Object.assign(s, { phase, wave: 1, phaseT: 0, phaseLen: 60 }); for (const q of s.players) if (q !== p) { q.down = true; q.respawnT = 99; } p.x = x; p.z = z; setup(s, sim); let n = 0; while (!done(s)) { sim.step(); assert(++n < 600); } return n / 10; };
  const [rx, rz] = L.zones[0].relay, lamp = ph => time(ph, rx, rz, s => { s.zones[0].dark = true; s.zones[0].light = 0; }, s => !s.zones[0].dark), g = GATES[4], wall = ph => time(ph, g.x - 9, g.z, (s, sim) => sim.debug.hitGate(4, 1e9), s => !s.gates[4].broken);
  const a = [lamp('wave'), lamp('lull')], b = [wall('wave'), wall('lull')]; assert(Math.abs(a[0] - ZONE.relight / UNITS.wick.relay) < 1.1 && a[1] < a[0] / 2, a.join()); assert(Math.abs(b[0] / b[1] - GATE.lull) < 0.4, b.join());
  const sim = createSim({ seed: 1 }); sim.state.phaseLen = 1; for (let k = 0; k < 20; k++) sim.step(); assert.equal(sim.debug.field.ebb, 1); sim.state.phase = 'lull'; sim.state.phaseLen = 1e3; sim.step(); assert.equal(sim.debug.field.ebb, HORDE.ebb); assert(sim.debug.field.toll > 1.5); return `one squad: lamp ${a.join(' -> ')} s, barricade ${b.join(' -> ')} s`;
});
test('dark blocks strengthen the boss and the lighthouse; at the lighthouse the boss closes its shell', () => {
  const sim = createSim({ seed: 1 }), S = sim.debug, s = sim.state, hit = () => { const f = { type: 'boss', hp: 1e6 }; S.hitFoe(f, 1000, 0); return 1e6 - f.hp; }; assert.equal(hit(), 1000); sim.step(); assert.equal(S.field.toll, 1);
  for (const z of s.zones) z.dark = true; assert(Math.abs(hit() - 1000 * (1 - FOES.boss.gloom)) < 1e-6); sim.step(); assert(Math.abs(S.field.toll - 1 - HORDE.glare) < 1e-6); for (const z of s.zones) z.dark = false; s.stats.bossInPlaza = true; assert(Math.abs(hit() - 1000 * FOES.boss.shell) < 1e-6);
});
test('spitters reach flyers and prefer them; the boss throws at them', () => {
  for (const type of ['spitter', 'boss']) {
    const sim = createSim({ seed: 1 }), S = sim.debug, s = sim.state, [w, o] = [s.players[4], s.players[5]]; sim.join(4, { kind: 'wick' }); sim.join(5, { kind: 'owl' }); for (const q of s.players) if (q !== w && q !== o) { q.down = true; q.respawnT = 99; }
    Object.assign(w, { x: 0, z: -100 }); Object.assign(o, { x: 5, z: -90 }); s.foes.push({ id: 99, type, x: 0, z: -125, ry: 0, hp: 1e6, maxHp: 1e6, state: 'walk', hitT: 0, gate: 1, t: 0 }); let shot = null; for (let k = 0; k < 40; k++) { sim.step(); shot ??= sim.drainEvents().find(e => e.w === 'acid'); }
    assert(shot && Math.hypot(shot.tx - o.x, shot.tz - o.z) < 1, type); assert(o.hp < o.maxHp, type + ' did not hurt the owl');
  }
});

/* ---------------- weapons, ammunition, depots, caps, sprint ---------------- */
/** One human unit of a kind on an empty street; everybody else stays down and nothing spawns. */
function range(kind, x, z, others = []) {
  const sim = createSim({ seed: 1 }), S = sim.debug, s = sim.state, slot = s.players.find(p => p.kind === kind).slot, p = s.players[slot], keep = new Set([slot, ...others]); s.phaseLen = 1e6; sim.join(slot, {});
  for (const q of s.players) if (!keep.has(q.slot)) { q.down = true; q.respawnT = 1e6; } Object.assign(p, { x, z });
  const put = (x, z, n) => { s.field.walkers[cellOf(x, z)] = n; s.stats.spawned += n; }, clear = () => s.field.walkers.fill(0);
  const run = (n, cmd, each) => { const e = []; for (let k = 0; k < n; k++) { each?.(k); if (cmd) sim.input(slot, cmd); sim.step(); e.push(...sim.drainEvents()); } return e; };
  return { sim, S, s, p, slot, put, clear, run };
}
const shots = (e, w) => e.filter(o => o.t === 'shot' && o.w === w), face = (r, a) => { r.p.aim = r.p.ry = a; };
test('depots: on open ground, off the carriageway, with room around; plaza and helipad for owls', () => {
  assert.deepEqual(L.depots.map(d => d.id), [0, 1, 2, 3, 4, 5, 6]); assert.equal(L.depots.filter(d => d.air).length, 2);
  for (const d of L.depots) { assert.equal(L.zoneAt(d.x, d.z), d.zone); if (d.air) continue; assert(L.unitFree(d.x, d.z, 1.6), `depot ${d.id}`); for (const [c, w] of L.RV) assert(Math.abs(d.x - c) > w || d.always); for (const o of L.props) assert(Math.hypot(o.x - d.x, o.z - d.z) > 4); for (const o of L.zones) assert(Math.hypot(o.relay[0] - d.x, o.relay[1] - d.z) > 8); }
  return ['N', 'E', 'S', 'W'].map((k, i) => k + ' ' + GATES.filter(g => g.side === k).map(g => Math.hypot(g.x - L.depots[i + 1].x, g.z - L.depots[i + 1].z).toFixed(0)).join('/') + ' m').join(', ');
});
test('sprint: 5 s of it, 12 s to refill, 30 % needed after running dry, slower turning', () => {
  for (const kind of KINDS) {
    let u = { kind, x: 0, z: -40, y: 0, ry: Math.PI, aim: 0, aimR: 30 }, n = 0; const cmd = { mx: 0, mz: kind === 'owl' ? 1 : -1, run: true }, U = UNITS[kind]; if (kind === 'owl') u.z = -200;
    const v = moveUnit(u, cmd, 0.1, L); assert(Math.abs(Math.hypot(v.x - u.x, v.z - u.z) - U.speed * U.run * 0.1) < 1e-6, kind); do { u = { ...u, ...moveUnit(u, cmd, 0.1, L) }; n++; } while (u.run); assert(Math.abs(n / 10 - RUN.last) < 0.25, kind + ' ' + n); assert(u.winded);
    let again = 0; while (u.winded) { u = { ...u, ...moveUnit(u, cmd, 0.1, L) }; assert(!u.run); again++; } assert(Math.abs(again / 10 - RUN.again * RUN.refill) < 0.25); while (u.stamina < 1) { u = { ...u, ...moveUnit(u, {}, 0.1, L) }; again++; } assert(Math.abs(again / 10 - RUN.refill) < 0.25);
  }
  const a = { kind: 'anvil', x: 0, z: 40, ry: 0, aim: 0, aimR: 1 }; assert(moveUnit(a, { mx: 1, mz: 0, run: true }, 0.1, L).ry < moveUnit(a, { mx: 1, mz: 0 }, 0.1, L).ry);
  for (const u of [{ kind: 'wick', gat: 3 }, { kind: 'rain', reload: 9 }]) { const v = moveUnit({ x: 0, z: 40, ry: Math.PI, aim: 0, aimR: 1, stamina: 1, ...u }, { mx: 0, mz: -1, run: true }, 0.1, L); assert(!v.run); assert(Math.abs(40 - v.z - UNITS[u.kind].speed * 0.1 * (u.gat ? 0.3 : 1)) < 1e-6); }
});
test('sprint: no shot and no ability while running and for 0.4 s after', () => {
  const r = range('wick', 0, -60), feed = () => { r.put(0, -100, 10); r.put(0, -30, 10); }; face(r, Math.PI); assert(shots(r.run(10, { az: -40 }, feed), 'rifle').length); r.run(1, { mz: -1, az: -40, run: true }, feed); const e = r.run(8, { mz: -1, az: -40, run: true, ability: true }, feed); assert.equal(e.filter(o => o.t === 'shot' || o.t === 'gatling').length, 0); assert(r.p.run && r.p.stamina < 0.9);
  let n = 0; while (!shots(r.run(1, { az: -40 }, feed), 'rifle').length) n++; assert(n >= 3 && n <= 6, String(n)); assert(!r.p.run); return `first shot ${(n + 1) / 10} s after letting go`;
});
test('cannon: 220 m down an open street, not through a building', () => {
  const far = range('anvil', 0, -30); face(far, Math.PI); assert.equal(shots(far.run(10, { az: -200 }, () => far.put(0, -238, 12)), 'cannon').length, 1, '208 m'); assert.equal(shots(far.run(60, { az: -200 }, () => { far.clear(); far.put(0, -266, 12); }), 'cannon').length, 0, 'beyond 220 m');
  const b = L.buildings.find(b => b.zone !== L.CORE_ZONE && Math.abs((b.x0 + b.x1) / 2) > 80 && b.z1 < -80 && b.z1 > -140), x = (b.x0 + b.x1) / 2, r = range('anvil', x, -70), z = -145; r.p.x = x; face(r, Math.PI); assert.equal(shots(r.run(60, { az: -70 }, () => { r.put(x, z, 15); r.put(x, z - 4, 15); }), 'cannon').length, 0, 'the house is in the way');
  const s = range('anvil', x, z); s.p.z = z; s.p.x = x + 40; face(s, -Math.PI / 2); assert(shots(s.run(20, { ax: -40 }, () => { s.put(x, z, 15); s.put(x - 4, z, 15); }), 'cannon').length, 'but not from the side');
});
test('cannon: pierces 60 m by 3 m, bursts at the end, leaves the rest alone; hurts every elite on the line', () => {
  const r = range('anvil', 0, -20), Z = d => -20 - d; face(r, Math.PI); for (let d = 40; d < 150; d += 4) for (const x of [2, -2, 10, -10]) r.put(x, Z(d), 12); r.s.foes.push(...[60, 90, 130].map((d, i) => ({ id: 90 + i, type: 'brute', x: 0, z: Z(d), ry: 0, hp: 900, maxHp: 900, state: 'walk', hitT: 9, gate: 1, t: 0 })));
  const at = (x, d) => r.s.field.walkers[cellOf(x, Z(d))], before = r.sim.fieldTotal(), e = r.run(1, { az: -60 }), c = shots(e, 'cannon')[0]; assert(c); assert(Math.abs(c.from - 39) < 4, 'first contact ' + c.from); assert(Math.abs(-c.tz - 20 - c.from - 60) < 0.5); assert.equal(c.ft, 0);
  assert(at(2, 60) < 12 && at(-2, 92) < 12); assert(at(10, 60) > 11.5 && at(2, 124) > 11.5, 'only the line'); assert(r.s.foes[0].hp < 700 && r.s.foes[1].hp < 700 && r.s.foes[2].hp === 900); const dead = before - r.sim.fieldTotal(); assert(e.some(o => o.t === 'blast' && o.w === 'cannon' && o.r === UNITS.anvil.main.r)); assert.equal(e.filter(o => o.t === 'kills' && o.w === 'cannon').length, 5); return `${dead.toFixed(1)} bodies and two brutes with one shell`;
});
test('rockets: nothing under 60 m, over the roofs, 350 m to a spot on the map, longer flight and wider scatter further out', () => {
  const near = range('rain', 0, 60); face(near, Math.PI); assert.equal(shots(near.run(80, { az: -45 }, () => near.put(0, 12 - 32, 15)), 'rocket').length > 0, true, '80 m is fine'); const no = range('rain', 0, 60); face(no, Math.PI); assert.equal(shots(no.run(80, { az: -40 }, () => { for (const z of [30, 26, 22, 18, 14]) no.put(2, z, 15); }), 'rocket').length, 0, 'targets at 30-46 m');
  const out = []; for (const d of [100, 340]) {
    const r = range('rain', -140, 100), a = Math.atan2(1, -1), tx = -140 + Math.sin(a) * d, tz = 100 + Math.cos(a) * d; const e = r.run(260, { ax: tx - r.p.x, az: tz - r.p.z }, () => { for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) r.put(tx + i * 4, tz + j * 4, 12); }), l = shots(e, 'rocket'); assert.equal(l.length, UNITS.rain.load.ammo); let far = 0;
    for (const o of l) { far = Math.max(far, Math.hypot(o.tx - tx, o.tz - tz)); assert(Math.abs(o.ft - UNITS.rain.main.flight - d / UNITS.rain.main.velocity) < 0.2); const hit = e.findIndex(b => b.t === 'blast' && b.x === o.tx && b.z === o.tz); if (hit >= 0) assert.equal(e[hit].r, 12); } assert(r.s.stats.killed > 50); out.push([l[0].ft, far]);
  } assert(out[1][0] > out[0][0] + 1.5); assert(out[1][1] < 30); return out.map(([t, f]) => `${t.toFixed(1)} s in the air, within ${f.toFixed(0)} m`).join('; ');
});
test('tank ammunition: 4 s a shell, 24 of them, belts of 100 with 4 s between, then only the tracks', () => {
  const r = range('anvil', 0, -60); face(r, Math.PI); const feed = () => { r.p.hp = r.p.maxHp; for (const [x, z] of [[2, -74], [-2, -74], [2, -90], [2, -100]]) r.put(x, z, 15); }, times = [], mg = []; let k = 0; r.run(1300, { az: -60 }, () => { feed(); k++; if (r.p.reload > 3.95) times.push(k); if (r.p.beltT > 3.95) mg.push(k); });
  assert.equal(times.length, 24); assert.equal(times[1] - times[0], 40); assert.equal(r.p.ammo, 0); assert.equal(r.p.spare, 0); assert.equal(r.p.belt, 0); assert.equal(mg.length, 5); assert.equal(r.run(50, { az: -60 }, feed).filter(o => o.t === 'shot').length, 0); r.run(8, { mz: -1, az: -60 }, feed); assert(r.run(12, { mz: -1, az: -60 }, feed).some(o => o.t === 'kills' && o.w === 'crush')); return `a load lasts ${((times.at(-1) - times[0]) / 10 + 4).toFixed(0)} s`;
});
test('rocket pods: 12 rockets, 20 s standing still, two spares; the ability empties the pod', () => {
  const r = range('rain', 0, 60), feed = () => { for (let i = -2; i < 3; i++) for (let j = 0; j < 5; j++) r.put(i * 4, -60 - j * 4, 14); }; face(r, Math.PI); let k = 0, first = 0, empty = [], racked = []; r.run(1400, { az: -125 }, () => { feed(); k++; if (r.p.ammo < 12 && !first) first = k; if (r.p.reload > 19.95 && r.p.spare !== empty.at(-1)?.[1]) empty.push([k, r.p.spare]); if (r.p.ammo === 12 && racked.length < empty.length) racked.push(k); });
  assert.equal(empty.length, 2); assert.equal(racked[0] - empty[0][0], 200); assert.equal(r.p.ammo + r.p.spare, 0);
  const m = range('rain', 0, 60); face(m, Math.PI); Object.assign(m.p, { ammo: 0 }); m.run(1, {}); const t = m.p.reload; assert(t > 19); m.run(20, { mz: -1 }); assert(m.p.reload > t - 0.6, 'no progress on the move'); assert(!m.p.run); m.run(20, {}); assert(m.p.reload < t - 1.5);
  const q = range('rain', 0, 60); face(q, Math.PI); const e = q.run(20, { az: -125, ability: true }); assert.equal(shots(e, 'rocket').length, 12); assert.equal(q.p.ammo, 0); assert.equal(e.filter(o => o.t === 'salvo').length, 1); return `a load lasts ${((k - first) / 10 > 0 ? (racked[1] - first) / 10 + 17 : 0).toFixed(0)} s`;
});
test('rifles: ten magazines a man, changed in turn: fire dips and never stops; then sidearms at a fifth', () => {
  const r = range('wick', 0, -60), feed = () => { r.p.hp = r.p.maxHp; for (const x of [-2, 2]) for (const z of [-100, -104]) r.put(x, z, 15); }; face(r, Math.PI); let k = 0, dry = 0, most = 0, gap = 0, last = 0, steps = 0; const e = []; while (r.p.ammo > 0 && k < 2000) { e.push(...r.run(1, { az: -40 }, feed).map(o => ({ ...o, k }))); k++; let n = 0; for (let b = r.p.changing; b; b &= b - 1) n++; most = Math.max(most, n); steps += n > 0; }
  const f = shots(e, 'rifle'); for (const o of f) { gap = Math.max(gap, o.k - last); last = o.k; } assert(gap <= 6, 'a pause of ' + gap); assert(most === 3); const rate = l => l.reduce((n, o) => n + o.n, 0) / l.length; const full = e.filter(o => o.t === 'kills'), lo = Math.min(...full.map(o => o.n)), hi = Math.max(...full.map(o => o.n)); assert(lo / hi > 0.3 && lo / hi < 0.6, `${lo} ${hi}`); dry = r.run(100, { az: -40 }, () => { feed(); }); assert(shots(dry, 'pistol').length >= 19 && !shots(dry, 'rifle').length); const p = rate(dry.filter(o => o.t === 'kills')) / rate(full); assert(p > 0.15 && p < 0.35); return `a load lasts ${(k / 10).toFixed(0)} s, some man is changing ${(steps / k * 100).toFixed(0)} % of the time, sidearms give ${(p * 100).toFixed(0)} %`;
});
test('gunship: 300 rounds, heat as before, two strikes a load, 120 m', () => {
  const r = range('owl', 0, -40), feed = () => { r.put(0, -150, 15); r.put(0, -154, 15); }; face(r, Math.PI); let k = 0, hot = 0; const e = []; while (r.p.ammo >= 1 && k < 3000) { e.push(...r.run(1, { az: -110 }, feed)); k++; hot += r.p.hot; } assert(shots(e, 'gun').length === 240, String(shots(e, 'gun').length)); assert(hot > 100); assert.equal(shots(r.run(100, { az: -110 }, feed), 'gun').length, 0);
  let n = 0; for (let q = 0; q < 4; q++) { r.p.cd = 0; n += shots(r.run(1, { az: -110, ability: true }), 'strike').length; } assert.equal(n, 2); return `a load lasts ${(k / 10).toFixed(0)} s`;
});
test('gatling: six seconds, a steerable fan of 12 degrees, 70 m, squad at a third of its pace, 4-5 rifles\' worth, three drums', () => {
  const crowd = r => () => { r.p.hp = r.p.maxHp; for (const x of [-10, -6, -2, 2, 6, 10]) for (const z of [-104, -108, -112]) r.put(x, z, 14); }, a = range('wick', 0, -60), b = range('wick', 0, -60); face(a, Math.PI); face(b, Math.PI); const all = a.run(210, { az: -48 }, crowd(a)).filter(o => o.t === 'kills').reduce((n, o) => n + o.n, 0) / 21;
  const go = b.run(1, { az: -48, ability: true }, crowd(b)); assert(go.some(o => o.t === 'gatling' && o.on)); assert.equal(b.p.charges, 2); const z = b.p.z, e = b.run(20, { az: -48, mz: -1 }, crowd(b)); assert(Math.abs(z - b.p.z - 6.5 * 0.3 * 2) < 0.1); assert.equal(shots(e, 'rifle').length, 0); assert(b.p.gat > 3.8 && b.p.gat < 4); e.push(...go, ...b.run(45, { az: -48 }, crowd(b))); const off = e.findIndex(o => o.t === 'gatling' && !o.on); assert(off > 0); const kills = e.filter(o => o.t === 'kills' && o.w === 'gatling'), rate = kills.reduce((n, o) => n + o.n, 0) / 6; for (const o of kills) assert(Math.abs(Math.atan2(o.x, -(o.z + 63))) < 0.33);
  assert(rate / all > 3.6 && rate / all < 5.4, `x${(rate / all).toFixed(1)}`); assert(Math.abs(b.p.cd - 22 + 6.6) < 0.2); for (let k = 0; k < 4; k++) { b.p.cd = 0; b.run(70, { az: -48, ability: true }); } assert.equal(b.p.charges, 0); b.p.cd = 0; assert.equal(b.run(5, { ability: true }).filter(o => o.t === 'gatling').length, 0);
  const c = range('wick', 0, -60); c.run(3, { ability: true }); assert(c.p.gat > 0); c.S.hurt(c.p, 1e6); assert.equal(c.p.gat, 0); assert(c.sim.drainEvents().some(o => o.t === 'gatling' && !o.on)); return `x${(rate / all).toFixed(1)} the rifles`;
});
test('depot: six seconds standing still, proportional, mends 3 % a second; not on the move, not in the dark, not twice in a row', () => {
  const D = L.depots[1], out = []; for (const kind of ['anvil', 'rain', 'wick']) { const r = range(kind, D.x + 3, D.z); for (const k of ['ammo', 'spare', 'belt', 'charges']) r.p[k] = 0; let k = 0; while (!isFull(r.p)) { r.run(1, {}); assert.equal(r.p.supply, 1); k++; if (k === 30 && kind !== 'rain') assert(Math.abs(loadOf(r.p) - 0.5) < 0.06, kind + loadOf(r.p)); assert(k < 100); } r.run(2, {}); assert.equal(r.p.supply, 0); out.push(`${kind} ${k / 10} s`); if (kind !== 'rain') assert(Math.abs(k - 60) <= 2, kind + k); }
  const w = range('wick', D.x + 3, D.z), p = w.p; p.ammo = 0; p.hp = 100; w.run(20, {}, () => { w.S.priv[w.slot].hurtT = w.S.tick; }); assert(Math.abs(p.hp - 100 - 200 * 0.03 * 2) < 0.7); const had = p.ammo; assert(had > 600 && had < 700); w.run(5, { mz: 1 }); assert.equal(p.ammo, had); assert.equal(p.supply, 0);
  p.x = D.x + 3; p.z = D.z; w.S.dim(D.zone, 99); assert(w.s.zones[D.zone].dark); w.run(10, {}); assert(!w.s.depots[1].on); assert.equal(p.ammo, had); assert.equal(p.supply, 0); w.s.zones[D.zone].dark = false; w.run(60, {}); assert(isFull(p)); assert(w.s.depots[1].on);
  p.ammo -= 300; w.run(10, {}); assert.equal(p.ammo, 1620, 'filled up already'); p.x += 13; w.run(1, {}); p.x -= 13; w.run(12, {}); assert(p.ammo > 1620); const o = range('owl', D.x, D.z); o.p.ammo = 0; o.run(10, {}); assert.equal(o.p.ammo, 0); o.p.x = L.helipad.x; o.p.z = L.helipad.z; o.run(62, {}); assert.equal(o.p.ammo, 300); o.p.ammo = 0; o.S.dim(L.depots[6].zone, 99); o.run(10, {}); assert.equal(o.p.ammo, 0); o.p.x = L.depots[5].x; o.p.z = L.depots[5].z; for (const z of o.s.zones) z.dark = true; o.run(62, {}); assert.equal(o.p.ammo, 300, 'the plaza works while the lighthouse stands'); return out.join(', ');
});
test('depot: three bays, the fourth waits its turn', () => {
  const D = L.depots[0], sim = createSim({ seed: 1 }), s = sim.state; s.phaseLen = 1e6; const l = s.players.filter(p => p.kind === 'wick').slice(0, 5); for (const p of s.players) if (!l.includes(p)) { p.down = true; p.respawnT = 1e6; } l.forEach((p, i) => { sim.join(p.slot, {}); Object.assign(p, { x: D.x + i, z: D.z, ammo: 0 }); }); const step = n => { for (let k = 0; k < n; k++) sim.step(); };
  step(1); assert.deepEqual(l.map(p => p.supply), [1, 1, 1, 2, 2]); assert.deepEqual([s.depots[0].serving, s.depots[0].waiting], [3, 2]); step(30); assert.equal(l[3].ammo, 0); l[1].x += 30; step(1); assert.deepEqual(l.map(p => p.supply), [1, 0, 1, 1, 2]); step(35); assert.deepEqual(l.map(p => p.supply), [0, 0, 0, 1, 1]); assert(isFull(l[0]) && !isFull(l[1])); step(62); assert(isFull(l[3]) && isFull(l[4]));
});
test('kinds: default mix, caps, humans before bots, first come first served, refusals', () => {
  const sim = createSim({ seed: 1 }), s = sim.state, P = s.players, n = k => P.filter(p => p.kind === k).length, all = () => KINDS.map(n).join(), ev = () => sim.drainEvents(); s.phaseLen = 1e6;
  assert.equal(all(), '6,4,14,6'); GATES.forEach((g, i) => assert.equal(P.filter(p => p.gate === i).map(p => p.kind).sort().join(), 'NE'.includes(g.side) ? 'anvil,owl,wick' : 'rain,wick,wick')); assert.deepEqual(s.slots, CAPS); assert.equal(KIT.length, 10);
  const a = P.find(p => p.gate === 0 && p.kind === 'wick'), tank = P.find(p => p.gate === 0 && p.kind === 'anvil'); assert(sim.join(a.slot, { kind: 'anvil' })); assert.equal(a.kind, 'anvil'); assert.equal(tank.kind, 'wick', 'the bot next to it gives way'); assert.equal(n('anvil'), 6); assert.equal(s.slots.anvil, 5); assert(ev().some(e => e.t === 'kind' && e.slot === tank.slot && e.kind === 'wick' && e.was === 'anvil' && e.by === a.slot));
  const more = P.filter(p => p.bot && p.kind === 'wick').slice(0, 5); for (const p of more.slice(0, 4)) sim.join(p.slot, { kind: 'anvil' }); assert.equal(s.slots.anvil, 1); assert.equal(n('anvil'), 6);
  // two people at depots ask for the last one in the same step: the one whose message came first gets it, whatever his seat
  const [x, y] = [more[4], P.filter(p => p.bot && p.kind === 'wick' && !more.includes(p)).at(-1)].sort((p, q) => p.slot - q.slot); for (const p of [x, y]) { sim.join(p.slot, { kind: 'wick' }); p.x = L.depots[2].x; p.z = L.depots[2].z; } ev(); sim.input(y.slot, { kind: 'anvil' }); sim.input(x.slot, { kind: 'anvil' }); sim.step(); assert.equal(y.kind, 'anvil'); assert.equal(x.kind, 'wick'); assert.equal(s.slots.anvil, 0); assert.equal(n('anvil'), 6); assert.deepEqual(ev().filter(e => e.t === 'refused').map(e => [e.slot, e.kind, e.why]), [[x.slot, 'anvil', 'full']]);
  assert(sim.join(P.find(p => p.bot).slot, { kind: 'anvil' })); assert(ev().some(e => e.t === 'refused' && e.why === 'full')); s.zones[L.depots[2].zone].dark = true; x.x = L.depots[2].x; sim.input(x.slot, { kind: 'owl' }); sim.step(); assert.equal(x.kind, 'wick', 'a dark depot changes nothing'); assert(ev().some(e => e.t === 'refused' && e.why === 'place')); s.zones[L.depots[2].zone].dark = false;
  x.ammo = 960; x.hp = 100; sim.input(x.slot, { kind: 'rain' }); sim.step(); assert.equal(x.kind, 'rain'); assert.equal(n('rain'), 4); assert(loadOf(x) > 0.4 && loadOf(x) < 0.6 && x.hp < 100 && x.cd > 10, 'no free armour, ammunition or ability'); x.down = true; x.respawnT = 5; x.hp = 0; sim.input(x.slot, { kind: 'owl' }); sim.step(); assert.equal(x.kind, 'owl'); assert(x.down);
  const m = createSim({ seed: 2 }), h = m.state.players[0]; assert.equal(h.kind, 'anvil'); m.join(0, { kind: 'wick' }); assert.equal(m.state.players.filter(p => p.kind === 'anvil').length, 6, 'before the first wave a bot takes over what a human gives up'); for (let k = 0; k < 6000; k++) { m.step(); for (const q of KINDS) if (k % 50 === 0) assert(m.state.players.filter(p => p.kind === q).length <= CAPS[q]); }
});
test('bots: resupply in turn, one of a gate at a time, never at a dark depot; nobody runs dry for long', () => {
  let trips = 0, dry = 0, up = 0, worst = 0, dark = 0; for (const seed of [31, 32]) {
    const sim = createSim({ seed }), s = sim.state, B = sim.debug.bots, home = s.players.map(p => p.gate), was = new Array(30).fill(''), stuck = new Array(30).fill(0);
    while (s.phase !== 'boss' && s.phase !== 'lost') { sim.step(); sim.drainEvents(); const away = new Array(10).fill(0); s.players.forEach((p, i) => { const j = B.job(p); if (j.type === 'gate') home[i] = j.i; if (p.down) { was[i] = ''; return; } up++; if (loadOf(p) <= 0) dry++; if (j.type !== 'supply') { was[i] = j.type; return; } if (was[i] !== 'supply') { trips++; if (!s.gates[home[i]].broken) away[home[i]] = s.players.filter((q, k) => k !== i && !q.down && was[k] === 'supply' && B.job(q).type === 'supply' && home[k] === home[i]).length; } was[i] = 'supply'; if (!s.depots[j.i].on) { stuck[i]++; dark = Math.max(dark, stuck[i]); } else stuck[i] = 0; }); worst = Math.max(worst, ...away); }
  } assert.equal(worst, 0, 'a second one left while one was away'); assert(dark <= 2, `${dark} steps at a dark depot`); assert(trips / 60 > 3); assert(dry / up < 0.08); return `${(trips / 60).toFixed(1)} trips a unit before the boss, out of ammunition ${(dry / up * 100).toFixed(1)} % of the time`;
});
test('step() averages under 1 ms', () => { const sim = createSim({ seed: 2 }), t = performance.now(); let n = 0, worst = 0; while (sim.state.phase !== 'dawn' && sim.state.phase !== 'lost') { const a = performance.now(); sim.step(); sim.drainEvents(); worst = Math.max(worst, performance.now() - a); n++; } const ms = (performance.now() - t) / n; assert(ms < 1); return `${ms.toFixed(3)} ms mean, ${worst.toFixed(1)} ms worst, one thread`; });
console.log(`\n${passed} tests passed`);
