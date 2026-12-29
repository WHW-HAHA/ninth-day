// node tools/net-test.mjs     wire format, rooms, and the real client against the real server on a local port
// NET_BUNDLE=file             the bundled client to try instead of docs/play/net.js (which node build.mjs makes)
import { Ground, follower, follow, ruinSum } from '../src/sim/ruin.js';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { createSim, buildFlow, Hunt, blockWhy, innerDown, landing } from '../src/sim/index.js';
import { layout as L, layoutOf } from '../src/shared/layout.js';
import { HORDE, KINDS, PLAYERS, CAPS, MERIT, FOES, LINES } from '../src/shared/constants.js';
import * as P from '../src/net/protocol.js';
import { PRIORS } from '../src/net/priors.js';
import { Sight } from '../src/shared/sight.js';
import { Room, GRACE } from '../src/net/room.js';
import { connect } from '../src/net/client.js';
import { serve } from '../server/node.mjs';
import { compare } from './net-compare.mjs';

let passed = 0; const test = async (name, fn) => { const t = performance.now(), note = await fn(); passed++; console.log(`ok  ${name}${note ? '  - ' + note : ''}  (${(performance.now() - t).toFixed(0)} ms)`); };
const sleep = ms => new Promise(r => setTimeout(r, ms)), until = async (f, ms = 5000, what = f) => { const t = performance.now(); while (!f()) { if (performance.now() - t > ms) throw new Error('timed out: ' + what); await sleep(20); } };
const copy = s => structuredClone(s), over = s => s.phase === 'dawn' || s.phase === 'lost';

const agree = (s, f) => { const { wrong } = compare(s, f); assert(!wrong.length, wrong.slice(0, 5).join('; ')); };

/** The least a client can be: decodes synchronously, so a room can be stepped by hand. */
function fake(room, { name = 'T', kind, arsenal, token = null, ack = true, city } = {}) {
  const me = { slot: -1, token: null, state: createSim({ seed: 1, city }).state, events: [], fulls: 0, snaps: 0, bye: 0, open: true, matches: 0, bytes: 0 }, ground = me.ground = new Ground(city ? layoutOf(city) : L); follower(ground); let model = new P.Model(me.state, city ? layoutOf(city) : L), seq = 0;
  const conn = me.conn = { close() { me.open = false; }, send(b) {
    const i = new P.Reader(b), t = i.u8(); me.bytes += b.length;
    if (t === P.SERVER.bye) me.bye = i.u8(); else if (t === P.SERVER.match) { model = new P.Model(me.state, city ? layoutOf(city) : L); me.matches++; }
    else if (t === P.SERVER.welcome) { me.slot = i.u8(); me.resumed = !!i.u8(); me.seed = i.u32(); i.f32(); me.token = i.raw(16).slice(); me.room = i.str(); }
    else { const f = i.u8(), frame = i.u32(); me.ackSeq = i.u8(); me.own = [i.f32(), i.f32()]; for (let k = 0; k < 4; k++) i.f32(); const sum = f & 2 ? i.u32() : null, ev = i.raw(i.vu()), fell = i.raw(i.vu()); model.read(i, !!(f & 1)); me.snaps++; me.fulls += f & 1; model.apply(me.state); follow(ground, me.state.tick, fell, !!(f & 1)); if (sum !== null) { assert.equal(sum, (model.checksum() ^ ruinSum(ground.ruin)) >>> 0); me.checked = true; } P.readEvents(new P.Reader(ev), me.state.players, me.events); if (ack) me.say({}, frame); }
  } };
  me.say = (cmd, frame = 0) => conn.onmessage(P.input(new P.Writer(32), ++seq & 255, frame, { mx: 0, mz: 0, ax: 0, az: 0, ...cmd })); me.drop = () => conn.onclose();
  room.attach(conn); conn.onmessage(P.hello({ name, kind, arsenal, token, city })); return me;
}
const run = (room, n, each) => { for (let k = 0; k < n; k++) { each?.(k); room.step(); } };

await test('priors fit the coder; bytes round-trip', () => {
  assert.equal(PRIORS.length, P.CONTEXTS); const w = new P.Writer(4), list = [0, 1, -1, 63, -64, 64, 8191, -8192, 139000, 1e9, -1e9]; for (const v of list) w.vs(v); w.str('雨夜 🌧').f32(1.5).i16(-300).u32(4e9); const r = new P.Reader(w.done()); for (const v of list) assert.equal(r.vs(), v); assert.equal(r.str(), '雨夜 🌧'); assert.equal(r.f32(), 1.5); assert.equal(r.i16(), -300); assert.equal(r.u32(), 4e9); assert.throws(() => r.u8());
});
await test('the wire knows every field the simulation has', () => {
  const sim = createSim({ seed: 3 }), s = sim.state; while (!s.foes.length) sim.step();
  assert.deepEqual(Object.keys(s).sort(), ['depots', 'difficulty', 'field', 'flares', 'foes', 'gates', 'phase', 'phaseLen', 'phaseT', 'players', 'posts', 'seed', 'slots', 'stats', 'support', 'tick', 'time', 'tower', 'wave', 'zones']);
  assert.deepEqual(Object.keys(s.players[0]).sort(), [...P.PLAYER_KEYS].sort()); assert.deepEqual(Object.keys(s.foes[0]).sort(), [...P.FOE_KEYS].sort()); assert.equal(s.flares.length, 0); assert.deepEqual(Object.keys(s.depots[0]).sort(), ['on', 'serving', 'waiting']); assert.deepEqual(Object.keys(s.slots).sort(), [...KINDS].sort());
  assert.deepEqual(Object.keys(s.zones[0]).sort(), ['crowd', 'dark', 'light', 'relayProgress']); assert.deepEqual(Object.keys(s.gates[0]).sort(), ['broken', 'hot', 'hp', 'maxHp', 'seal', 'sealT']); assert.deepEqual(Object.keys(s.tower).sort(), ['beam', 'beams', 'hp', 'maxHp']); assert.deepEqual(Object.keys(s.tower.beams[0]).sort(), ['a', 'k', 'on']); assert.deepEqual(Object.keys(s.field).sort(), ['drift', 'driftVersion', 'flow', 'flowVersion', 'haste', 'hunted', 'runners', 'walkers']);
});
await test('a whole match through the wire: every frame equals the original within quantization, every event arrives', () => {
  const sim = createSim({ seed: 11 }), s = sim.state, m = new P.Model(s), far = createSim({ seed: 1 }).state, r = new P.Model(far), o = new P.Writer(), e = new P.Writer(); let n = 0, frames = 0, max = 0, sent = 0, alike = 0, drawn = 0; const told = [], seen = new Set(), here = new Hunt(L), there = new Hunt(L), eyes = new Sight(L); let lit = 0, off = 0;
  while (!over(s)) {
    sim.step(); const ev = sim.drainEvents(); m.capture(s); s.players.forEach((p, i) => { if ((s.tick + i) % 10 === 0 || over(s) || !told[i]) told[i] = [p.kills, p.score, p.foeDmg]; }); o.reset(); m.writeDelta(o); const b = o.done(); r.read(new P.Reader(b), false); r.apply(far); e.reset(); P.writeEvents(e, ev); const got = []; P.readEvents(new P.Reader(e.done()), far.players, got); sent += b.length + e.n; frames++;
    assert.equal(got.length, ev.length); got.forEach((g, k) => { const v = ev[k]; seen.add(v.t); assert.deepEqual(Object.keys(g).sort(), Object.keys(v).sort()); for (const q in v) if (typeof v[q] === 'number') assert(Math.abs(g[q] - v[q]) <= (q === 'n' ? 0.07 : q === 'hp' || q === 'from' ? 0.51 : 0.13), `${v.t}.${q} ${v[q]} ${g[q]}`); else assert.deepEqual(g[q], v[q]); }); n += ev.length;
    if (frames > 10) far.players.forEach((q, i) => [q.kills, q.score, q.foeDmg].forEach((v, k) => assert(Math.abs(v - told[i][k]) <= 1, `tick ${s.tick}: player ${i} counter ${k} is ${v}, last sent ${told[i][k]}`)));      // sent once a second: exactly what the server had then
    if (frames % 7 === 0) { const c = compare(s, far); assert(!c.wrong.length, `tick ${s.tick}: ${c.wrong.slice(0, 5).join('; ')}`); max = Math.max(max, c.total); assert.equal(m.checksum(), r.checksum()); }
    if (frames % 25 === 0) { eyes.update(far); const A = sim.debug.sight.update(s).seen, B = eyes.seen; for (let c = 0; c < A.length; c++) { lit += A[c]; off += A[c] !== B[c]; } }       // what the lamps show is worked out on the page too: nothing is sent for it
    if (frames % 50 === 0) {                                          // who goes for whom is worked out on the page, from rounded positions: it must come to the same
      far.field.flow = s.field.flow; far.field.flowVersion = s.field.flowVersion; here.update(s.players, s.gates, s.field); there.update(far.players, far.gates, far.field); const A = here.drift, B = there.drift;
      for (const c of here.cells) { const q = s.field.walkers[c] + s.field.runners[c]; if (q < 0.5 || (!A[c * 2] && !A[c * 2 + 1])) continue; drawn += q; if (A[c * 2] * B[c * 2] + A[c * 2 + 1] * B[c * 2 + 1] > 0.7 * 127 * 127) alike += q; }
    }
  } assert(drawn > 300 && alike / drawn > 0.9, `drift ${alike / drawn}`); assert(lit > 1e5 && off / lit < 0.01, `sight ${off / lit}`);
  for (const t of ['shot', 'gatling', 'salvo', 'zoneDark', 'call', 'kind', 'climb']) assert(seen.has(t), t);
  o.reset(); m.writeFull(o); const third = createSim({ seed: 1 }).state, q = new P.Model(third); q.read(new P.Reader(o.done()), true); q.apply(third); assert.equal(q.checksum(), m.checksum()); assert.deepEqual(third.players, far.players);
  return `${frames} frames, ${n} events of ${seen.size} kinds, ${(sent / frames).toFixed(0)} bytes a frame, bodies in the field off by at most ${max.toFixed(1)}, ${(alike / drawn * 100).toFixed(1)} % of those after somebody walk the same way on the page, ${(off / lit * 100).toFixed(2)} % of the lit cells differ there`;
});
await test('the three beasts of the cities through the wire: where they are, what they are doing, how they end', () => {
  const notes = []; for (const city of ['shanghai', 'tokyo']) {
    const sim = createSim({ seed: 4, city }), s = sim.state, far = createSim({ seed: 1, city }).state, m = new P.Model(s), r = new P.Model(far), o = new P.Writer(), e = new P.Writer(), seen = new Set(), size = layoutOf(city).size; let sent = 0, n = 0, worst = 0, late = 0, ends = 0; const states = new Set();
    while (!over(s) && s.tick < 12000) {
      sim.step(); const ev = sim.drainEvents(); m.capture(s); o.reset(); m.writeDelta(o); const b = o.done(); r.read(new P.Reader(b), false); r.apply(far); e.reset(); P.writeEvents(e, ev, size); const got = []; P.readEvents(new P.Reader(e.done()), far.players, got, size); sent += b.length + e.n; worst = Math.max(worst, b.length + e.n); n++; assert.equal(got.length, ev.length);
      got.forEach((g, k) => { const v = ev[k]; if (v.t !== 'charge' && !(v.t === 'foeDie' && FOES[v.type].beast)) return; assert.deepEqual(Object.keys(g).sort(), Object.keys(v).sort()); seen.add(v.t + (v.type ?? '')); if (v.type) { ends++; assert.equal(g.type, v.type); assert.equal(g.id, v.id); assert.equal(g.w, v.w); } for (const q of ['x', 'z', 'a', 'r']) if (q in v) assert(Math.abs(g[q] - v[q]) < 0.3, `${v.t}.${q} ${v[q]} ${g[q]}`); });
      const by = new Map(far.foes.map(f => [f.id, f])); assert.equal(far.foes.length, s.foes.length); for (const f of s.foes) { const q = by.get(f.id); assert(q && q.type === f.type); const d = Math.hypot(q.x - f.x, q.z - f.z); if (FOES[f.type].beast) states.add(f.type + ':' + q.state); if (f.type === 'dog') { late = Math.max(late, d); continue; } assert(d < 0.1, `${f.type} off by ${d}`); assert.equal(q.state, f.state); }
    } assert(late < 1.6, `a dog is off by ${late}`); for (const t of ['charge', 'foeDiedog', 'foeDiecharger']) assert(seen.has(t), t); for (const t of ['dog:run', 'dog:pounce', 'charger:paw', 'charger:charge', 'charger:halt', 'siege:walk', 'siege:ram']) assert(states.has(t), t); notes.push(`${city} ${(sent / n).toFixed(0)} bytes a step, at most ${worst}, a dog at most ${late.toFixed(1)} m behind, ${ends} ends told`);
  } return notes.join('; ');
});
await test('the command carries sprint, taps and an aim point 350 m away', () => {
  const back = cmd => { const i = new P.Reader(P.input(new P.Writer(), 7, 9, { mx: 0, mz: 0, ax: 0, az: 0, ...cmd })); i.u8(); return P.readInput(i).cmd; };
  assert.equal(back({ run: true }).run, true); assert.equal(back({}).run, false); assert.equal(back({ manual: true }).manual, true); assert.equal(back({ manual: true }).wide, false); assert.equal(back({ wide: true }).wide, true); assert.equal(back({ wide: true }).manual, false); assert.equal(back({}).day, false); assert.equal(back({ day: true }).day, true); assert.deepEqual([back({ day: true }).hold, back({ day: true }).ability, back({ hold: true }).day], [false, false, false]); assert.equal(back({ run: true, ability: true }).manual, false); const c = back({ ax: -350, az: 12.5, run: true, ability: true, ping: 3, pick: 2, kind: 'owl' }); assert(Math.abs(c.ax + 350) < 0.01 && Math.abs(c.az - 12.5) < 0.01); assert.deepEqual([c.run, c.ability, c.ping, c.pick, c.kind], [true, true, 3, 2, 'owl']); assert.equal(back({ kind: 'anvil', ability: false }).run, false);
});
await test('sealing and heaps through the wire: asked for with a tap, seen by everybody, also by whoever joins later, who finds the horde the same way', () => {
  const back = cmd => { const b = P.input(new P.Writer(), 1, 2, { mx: 0, mz: 0, ax: 0, az: 0, ...cmd }), i = new P.Reader(b); i.u8(); return { n: b.length, ...P.readInput(i).cmd }; };
  for (const fort of ['seal', 'block']) { const c = back({ fort, ping: 2, pick: 1 }); assert.deepEqual([c.n, c.fort, c.kind, c.ping, c.pick], [12, fort, null, 2, 1]); } assert.equal(back({}).fort, null); assert.equal(back({ kind: 'owl' }).fort, null); assert.deepEqual([back({ kind: 'owl', fort: 'seal' }).kind, back({ fort: 'nonsense' }).fort], ['owl', null]);
  for (const city of ['block8', 'shanghai', 'tokyo']) P.versionOf(city);   // a sum over the constants, worked out once: before one of them is changed here
  const notes = [], bots = LINES.seal.bots.on; LINES.seal.bots.on = false; try { for (const city of ['block8', 'shanghai', 'tokyo']) {
    const room = new Room({ seed: 5, auto: false, city }), me = fake(room, { name: 'A', city }), you = fake(room, { name: 'B', city }), S = room.sim.debug, s = room.sim.state, L = S.L, p = s.players[me.slot], g = L.GATES[1]; run(room, 5); s.phase = 'wave'; s.wave = 1; s.phaseLen = 1e6; const calm = () => { S.field.walkers.fill(0); S.field.runners.fill(0); s.foes.length = 0; p.hp = p.maxHp; for (const q of s.players) if (q !== p) q.x = q.z = 2000; if (s.gates[1].broken) s.gates[1].hp = 0; };
    S.hitGate(1, 1e9); const stand = () => { calm(); [p.x, p.z] = landing(L, g.x - g.d[0] * 8, g.z - g.d[1] * 8, 1.4); }; stand(); p.merit = 1000; me.say({ fort: 'seal' }); run(room, 1); for (let k = 0; k < 12; k++) { stand(); run(room, 1); } assert.equal(s.gates[1].seal, me.slot + 1); let late = fake(room, { name: 'C', city }); stand(); run(room, 1);
    for (const o of [me, you, late]) { assert.equal(o.state.gates[1].seal, me.slot + 1); assert(Math.abs(o.state.gates[1].sealT - s.gates[1].sealT) < 0.11); } for (let k = 0; k < LINES.seal.time * 10; k++) { stand(); run(room, 1); } for (const o of [me, you, late]) assert(!o.state.gates[1].broken && !o.state.gates[1].seal, city); assert(you.events.some(e => e.t === 'gateRepaired' && e.slot === me.slot && e.gate === 1));
    for (let c = 0; c < L.grid.walk.length && !s.posts.length; c += 3) { const x = L.cellX(c), z = L.cellZ(c); if (!L.grid.walk[c] || L.grid.outside[c] || !L.unitFree(x, z, 1.4)) continue; const f = S.field.flow; Object.assign(p, { x, z, aim: Math.atan2(-f[c * 2], -f[c * 2 + 1]), merit: 1000 }); calm(); if (blockWhy(s, L, p)) continue; const aim = p.aim; me.say({ fort: 'block', ax: Math.sin(aim) * 50, az: Math.cos(aim) * 50 }); run(room, 1); }
    assert.equal(s.posts.length, 1, city); late = fake(room, { name: 'D', city }); calm(); run(room, 2); const o = s.posts[0], flow = buildFlow(L, s.zones.map(z => z.dark), null, innerDown(L, s.gates), o.cells).flow; for (const q of [me, you, late]) { const { wrong } = compare(s, q.state); assert.deepEqual(wrong.filter(w => /post|gate/.test(w)), [], city); assert.deepEqual(q.state.posts[0].cells, o.cells); } assert.deepEqual(S.field.flow, flow, 'the way of the horde');
    S.fort.hit(o, 1e9); run(room, 1); for (const q of [me, you, late]) assert.equal(q.state.posts.length, 0); notes.push(`${city} ${o.cells.length} cells`);
  } } finally { LINES.seal.bots.on = bots; } return notes.join(', ');
});
await test('jets and shells through the wire: the call, the marks and the clock, also for whoever joins while they are on their way', () => {
  for (const c of [{ kind: 'jets', x: -181.5, z: 203.25, dir: 2.5 }, { kind: 'guns', x: 470, z: -470, dir: -3 }]) { const b = P.input(new P.Writer(32), 1, 2, { mx: 0.5, mz: 0, ax: 0, az: 0, day: true, ping: 2, kind: 'rain', support: c }), i = new P.Reader(b); assert.equal(b.length, 19); assert.equal(i.u8(), P.CLIENT.input); const { cmd } = P.readInput(i); assert.equal(cmd.support.kind, c.kind); assert(Math.hypot(cmd.support.x - c.x, cmd.support.z - c.z) < 0.05); assert(Math.abs(cmd.support.dir - c.dir) < 0.01); assert.equal(cmd.ping, 2); assert.equal(cmd.kind, 'rain'); assert(cmd.day); }
  { const b = P.input(new P.Writer(32), 1, 2, { mx: 0, mz: 0, ax: 1, az: 1 }), i = new P.Reader(b); assert.equal(b.length, 11); i.u8(); assert.equal(P.readInput(i).cmd.support, null); }
  const room = new Room({ seed: 5, auto: false }), me = fake(room, { name: 'A', arsenal: 'us' }), you = fake(room, { name: 'B' }), S = room.sim.debug, s = room.sim.state; run(room, 5); s.phase = 'wave'; s.wave = 1; s.phaseLen = 1e6; const p = s.players[me.slot], g = L.GATES[1], see = S.sight.cell; S.sight.cell = () => true; p.merit = 1000;
  me.say({ support: { kind: 'guns', x: g.x, z: g.z - 55, dir: 0 } }); me.say({ support: { kind: 'jets', x: g.x, z: g.z - 14, dir: Math.PI } }); run(room, 1); me.say({ support: { kind: 'jets', x: g.x, z: g.z - 14, dir: Math.PI } }); run(room, 1); S.sight.cell = see;       // the last word of a step counts, as for the heavy units
  const e = you.events.find(e => e.t === 'support' && e.kind === 'jets'); assert(e, 'the call reaches the others'); assert.equal(e.slot, me.slot); assert.equal(e.arsenal, 'us'); assert(me.events.some(e => e.t === 'refused' && e.why === 'busy')); assert(!s.support.guns.at); const late = fake(room, { name: 'C' }); run(room, 1);
  for (const o of [me, you, late]) { const a = o.state.support.jets, b = s.support.jets; assert.equal(a.at, b.at); assert.equal(a.ready, b.ready); assert.equal(a.arsenal, 'us'); assert.equal(a.slot, me.slot); assert(Math.hypot(a.x - b.x, a.z - b.z) < 0.05 && Math.abs(Math.abs(a.dir) - Math.PI) < 0.01); assert.equal(o.state.support.guns.at, 0); }
  run(room, 60); assert.equal(late.events.filter(e => e.t === 'blast' && e.w === 'bomb').length, 12); assert.equal(late.state.support.jets.at, 0); assert.equal(late.state.support.jets.ready, s.support.jets.ready); assert(late.checked);
});
await test('a starved byte budget delays the field but never breaks it', () => {
  const sim = createSim({ seed: 12 }), s = sim.state, m = new P.Model(s), far = createSim({ seed: 1 }).state, r = new P.Model(far), o = new P.Writer(); let late = 0, big = 0; for (let k = 0; k < 7000 && !over(s); k++) { sim.step(); sim.drainEvents(); m.capture(s); o.reset(); m.writeDelta(o, 1); if (s.tick > 600) big = Math.max(big, o.n); late += m.deferred > 0; r.read(new P.Reader(o.done()), false); } r.apply(far); assert.equal(r.checksum(), m.checksum()); assert(late > 1000);
  let a = 0, b = 0; for (let c = 0; c < 25600; c++) { a += s.field.walkers[c] + s.field.runners[c]; b += far.field.walkers[c] + far.field.runners[c]; } assert(Math.abs(a - b) < a * 0.06); return `${late} frames deferred tiles, total off by ${(Math.abs(a - b) / a * 100).toFixed(1)} %`;
});
await test('join takes a bot seat at the emptiest gate, leaving hands it back', () => {
  const room = new Room({ seed: 5, auto: false }), P30 = room.sim.state.players; const list = []; for (let k = 0; k < 10; k++) list.push(fake(room, { name: 'H' + k, kind: 'wick' })); assert.equal(new Set(list.map(c => P30[c.slot].gate)).size, 10, 'one per gate'); for (const c of list) assert.equal(P30[c.slot].kind, 'wick');
  for (let k = 10; k < 30; k++) list.push(fake(room, { name: 'H' + k })); assert.equal(new Set(list.map(c => c.slot)).size, 30); assert(P30.every(p => !p.bot)); assert.equal(room.free, 0); const no = fake(room); assert.equal(no.bye, P.BYE.full); assert(!no.open);
  run(room, 5); const c = list[3]; assert.equal(c.state.players[c.slot].name, 'H3'); assert(!c.state.players[c.slot].bot); c.conn.onmessage(new Uint8Array([P.CLIENT.leave])); assert(P30[c.slot].bot); assert.equal(room.free, 1); run(room, 2); assert(list[0].state.players[c.slot].bot); const d = fake(room, { name: 'New' }); assert.equal(d.slot, c.slot);
});
await test('nobody brings a heavy unit along: it is called with merit, at a depot, and the seventh tank is refused and told so', () => {
  const room = new Room({ seed: 15, auto: false }), s = room.sim.state, l = Array.from({ length: 7 }, (_, k) => fake(room, { name: 'T' + k, kind: 'anvil' })), call = c => { const p = s.players[c.slot]; p.x = 28; p.z = 24; c.say({ kind: 'anvil' }); }; assert(s.players.every(p => p.kind === 'wick')); run(room, 2);
  call(l[0]); run(room, 2); assert(l[0].events.some(e => e.t === 'refused' && e.slot === l[0].slot && e.kind === 'anvil' && e.why === 'merit')); assert.equal(s.players[l[0].slot].call, '');
  for (const c of l) s.players[c.slot].merit = MERIT.price.anvil + 7; for (const c of l.slice(0, 6)) call(c); run(room, 1); assert(l.slice(0, 6).every(c => s.players[c.slot].call === 'anvil')); assert(l[6].events.some(e => e.t === 'call' && e.slot === l[0].slot && e.kind === 'anvil')); assert.equal(l[6].state.players[l[0].slot].call, 'anvil');
  run(room, 10 * MERIT.board + 2, () => { for (const c of l) c.say({}); }); assert.equal(s.players.filter(p => p.kind === 'anvil').length, CAPS.anvil); assert(l.slice(0, 6).every(c => s.players[c.slot].kind === 'anvil')); assert(l[6].events.some(e => e.t === 'kind' && e.slot === l[0].slot && e.kind === 'anvil' && e.was === 'wick'));
  const last = l[6]; call(last); run(room, 2); const no = last.events.find(e => e.t === 'refused' && e.slot === last.slot); assert(no && no.kind === 'anvil' && no.why === 'full'); assert.equal(last.state.slots.anvil, 0); assert.deepEqual(last.state.slots, s.slots); assert.deepEqual(last.state.depots, s.depots); run(room, 10); assert.equal(last.state.players[l[1].slot].merit, Math.floor(s.players[l[1].slot].merit)); agree(s, last.state);
  for (let k = 7; k < 24; k++) { const c = fake(room, { name: 'N' + k, kind: 'rain' }); assert.equal(s.players[c.slot].kind, 'wick', 'a seat on foot comes first'); }
});
await test("whose equipment somebody fights with reaches everybody, stays through a new unit, and goes back to the bot's when he leaves", () => {
  const room = new Room({ seed: 5, auto: false }), P30 = room.sim.state.players, all = ['cn', 'us', 'ru', undefined, 'xx'].map((arsenal, k) => fake(room, { name: 'A' + k, arsenal })), seen = c => all[0].state.players[c.slot].arsenal; run(room, 3);
  assert.deepEqual(all.map(seen), ['cn', 'us', 'ru', 'cn', 'cn']); for (const p of P30) assert.equal(all[1].state.players[p.slot].arsenal, p.arsenal); assert.equal(new Set(P30.filter(p => p.bot).map(p => p.arsenal)).size, 3, 'bots are mixed');
  const c = all[2]; room.sim.debug.refit(P30[c.slot], 'anvil'); run(room, 3); assert.equal(all[0].state.players[c.slot].kind, 'anvil'); assert.equal(seen(c), 'ru'); c.conn.onmessage(new Uint8Array([P.CLIENT.leave])); run(room, 3); assert.equal(seen(c), ['cn', 'us', 'ru'][c.slot % 3]);
});
await test('a dropped player gets the same seat back within the grace time and not after it', () => {
  const room = new Room({ seed: 6, auto: false }), a = fake(room, { name: 'Ann', kind: 'owl' }), b = fake(room, { name: 'Bo' }), p = room.sim.state.players[a.slot]; room.sim.debug.refit(p, 'owl'); p.merit = 123; run(room, 20, () => a.say({ mx: 1, ax: 30 })); a.drop(); assert(p.bot); run(room, GRACE - 5); assert.equal(room.taken, 2);
  const back = fake(room, { name: 'Ann', token: a.token }); assert(back.resumed); assert.equal(back.slot, a.slot); assert(!p.bot); assert.equal(p.name, 'Ann'); assert.equal(p.kind, 'owl'); assert(p.merit >= 123); run(room, 5); assert.equal(back.fulls, 1);
  const twin = fake(room, { token: a.token }); assert.equal(back.bye, P.BYE.replaced); assert.equal(twin.slot, a.slot); twin.drop(); run(room, GRACE + 5); assert.equal(room.taken, 1); const late = fake(room, { token: a.token }); assert(!late.resumed); run(room, 3); assert.equal(b.fulls, 1, 'nobody else needed a full picture');
});
await test('a late joiner sees exactly the match, and stays in step', () => {
  const room = new Room({ seed: 7, auto: false }), a = fake(room); run(room, 100); room.skip(5200); run(room, 60); const late = fake(room, { name: 'Late' }); room.step(); assert.equal(late.fulls, 1); assert.equal(late.snaps, 1);
  for (let k = 0; k < 120; k++) { agree(room.sim.state, late.state); room.step(); } assert.equal(late.fulls, 1); assert(late.checked); assert.deepEqual(late.state.players, a.state.players); assert.deepEqual(late.state.foes, a.state.foes); assert.deepEqual(late.state.zones, a.state.zones); assert.deepEqual(late.state.field.walkers, a.state.field.walkers);
  const s = room.sim.state, own = s.players[late.slot]; assert(Math.abs(late.own[0] - own.x) < 1e-4); return `wave ${s.wave}, ${s.stats.alive.toFixed(0)} bodies`;
});
await test('a client that stops acknowledging is not fed, and recovers with one full picture', () => {
  const room = new Room({ seed: 8, auto: false }), a = fake(room, { ack: false }), b = fake(room); let hold = false; const send = a.conn.send, kept = []; let last = 0; a.conn.send = x => { if (x[0] === P.SERVER.snap) last = new DataView(x.buffer, x.byteOffset).getUint32(2, true); if (hold) kept.push(x); else send(x); };
  run(room, 10, () => a.say({}, last)); hold = true; const from = a.snaps; run(room, 60, k => { if (k % 9 === 0) a.say({}, 40000); }); assert(kept.length <= 27, `${kept.length} queued`); hold = false; for (const x of kept) send(x); assert.equal(a.snaps, from + kept.length); a.say({}, last); run(room, 5, () => a.say({}, last)); assert.equal(a.fulls, 2); assert.equal(b.fulls, 1); agree(room.sim.state, a.state); return `${kept.length} frames in flight before the pause`;
});
await test('a new match starts after the old one, same people, same seats', () => {
  for (const [phase, hurt] of [['lost', s => { s.tower.hp = 0; }], ['dawn', s => { const b = s.foes.find(f => f.type === 'boss'); if (b) b.hp = Math.min(b.hp, 5); }]]) {
    const room = new Room({ seed: 9, auto: false, restart: 30 }), a = fake(room, { name: 'Ann', kind: 'owl' }); room.sim.debug.refit(room.sim.state.players[a.slot], 'owl'); room.skip(phase === 'lost' ? 6000 : 7100); let n = 0; while (!room.ended && n++ < 3000) { hurt(room.sim.state); room.step(); } const s = room.sim.state; assert.equal(s.phase, phase); assert.equal(a.state.phase, phase); assert(a.events.some(e => e.t === phase)); agree(s, a.state); run(room, 29); assert.equal(room.matches, 1); run(room, 3); assert.equal(room.matches, 2); assert.equal(a.matches, 1); assert.equal(a.state.phase, 'muster'); assert(a.state.tick < 5); assert.equal(a.state.foes.length, 0); assert.equal(a.state.stats.killed, 0);
    const p = room.sim.state.players[a.slot]; assert(!p.bot); assert.equal(p.name, 'Ann'); assert.equal(p.kind, 'wick', 'on foot again'); assert(p.merit < 5); assert(room.sim.state.players.every(q => q.kind === 'wick')); agree(room.sim.state, a.state);
  }
});
await test('junk, floods and wild numbers do no harm', () => {
  const room = new Room({ seed: 10, auto: false }), a = fake(room), b = fake(room); let r = 7; const rnd = n => (r = (r * 48271) % 2147483647) % n;
  for (let k = 0; k < 3; k++) { const j = { open: true, close() { this.open = false; }, send() {} }; room.attach(j); j.onmessage(Uint8Array.from({ length: 5 + k * 40 }, () => rnd(256))); assert(!j.open); }
  const old = { bye: 0, close() {}, send(x) { this.bye = x[1]; } }; room.attach(old); const h = P.hello({ name: 'x' }); h[1] ^= 1; old.onmessage(h); assert.equal(old.bye, P.BYE.version); const mute = { bye: 0, close() {}, send(x) { this.bye = x[1]; } }; room.attach(mute); run(room, 60); assert.equal(mute.bye, P.BYE.silent);
  const wild = P.readInput((() => { const i = new P.Reader(P.input(new P.Writer(), 1, 2, { mx: 1e9, mz: NaN, ax: -Infinity, az: 'q', ping: 77, pick: 9, kind: 'x' })); i.u8(); return i; })()).cmd; assert(Math.hypot(wild.mx, wild.mz) <= 1 && Math.abs(wild.ax) <= 364 && wild.az === 0 && wild.kind === null);
  const p = room.sim.state.players[a.slot]; let x = p.x, z = p.z, far = 0; for (let k = 0; k < 300; k++) { for (let q = 0; q < 2; q++) a.conn.onmessage(Uint8Array.from({ length: 12 }, (_, i) => (i ? rnd(256) : 2))); room.step(); if (!p.down) far = Math.max(far, Math.hypot(p.x - x, p.z - z)); x = p.x; z = p.z; assert(Number.isFinite(x + z + p.aim)); }
  for (let k = 0; k < 2000 && a.open; k++) a.say({}); assert(!a.open); assert.equal(a.bye, P.BYE.abuse); run(room, 3); assert(b.open); assert.equal(P.cleanName(' a\u202eb\u0000c '.padEnd(40, 'x')).length, 16);
});

const bounce = s => s.ws.close();                                      // the network going away under the client
await test('real server, real client: join, drive, lose the connection, come back; page and stats over http', async () => {
  const srv = await serve({ port: 0, host: '127.0.0.1', ipCap: 3, room: { seed: 21, restart: 20 } }), url = `ws://127.0.0.1:${srv.port}/ws`; try {
    const a = await connect({ url, name: '阿明', kind: 'owl' }); assert(a); assert.equal(a.stepMs, P.STEP_MS); assert(a.state.field.walkers instanceof Float32Array && a.state.field.walkers.length === 25600 && a.state.field.flow instanceof Int8Array); const room = [...srv.rooms.values()][0], p = room.sim.state.players[a.me], me = a.state.players[a.me]; assert.equal(p.name, '阿明'); assert.equal(me.name, '阿明'); assert.equal(me.kind, 'wick'); assert(!me.bot);
    const x = me.x, kept = a.state.players; const drive = setInterval(() => a.input({ mx: 1, mz: 0, ax: 30, az: 0 }), 16); await until(() => a.state.players[a.me].x > x + 8, 4000, 'moved' /* seats 0 and 6 have a wall 9 m to the east */); clearInterval(drive); a.input({ ping: 2 }); a.input({ mx: 0 }); let got = []; await until(() => (got.push(...a.events()), got.some(e => e.t === 'ping' && e.slot === a.me && e.kind === 2)), 2000, 'ping'); assert(Math.abs(performance.now() - a.stateTime) < 400); assert.equal(a.state.players, kept);
    a.input({ mx: 1, run: true }); await until(() => p.run && a.state.players[a.me].run && a.state.players[a.me].stamina < 0.95, 2000, 'sprints'); a.input({ mx: 1, run: false }); await until(() => !p.run, 1000, 'stops sprinting'); const cmd = room.sim.debug.priv[a.me].cmd; a.input({ mx: 0, manual: true }); await until(() => cmd.manual, 1000, 'aims by hand'); a.input({ mx: 0 }); await until(() => !cmd.manual, 1000, 'and lets go');
    const slot = a.me; bounce(a); await until(() => a.status === 'reconnecting', 1000, 'noticed'); await until(() => a.status === 'live' && a.state.tick >= room.sim.state.tick - 3, 4000, 'came back'); assert.equal(a.me, slot); assert(!p.bot); assert(a.events().some(e => e.t === 'net' && e.status === 'live'));
    room.sim.debug.dim(0, 99); await until(() => a.state.zones[0].dark, 2000, 'dark'); const v = a.state.field.flowVersion; assert(v >= 2); assert.deepEqual(a.state.field.flow, buildFlow(L, a.state.zones.map(z => z.dark)).flow); assert.deepEqual(a.state.field.flow, room.sim.state.field.flow); assert(a.state.field.drift instanceof Int8Array && a.state.field.driftVersion > 3 && Array.isArray(a.state.field.hunted)); assert.equal(a.state.tower.beams.length, 2); a.input({ mx: 0, wide: true }); await until(() => room.sim.debug.priv[a.me].cmd.wide, 1000, 'thumb on glass'); assert(!cmd.day); a.input({ mx: 0, day: true }); await until(() => room.sim.debug.priv[a.me].cmd.day, 1000, 'plays by day'); a.input({ mx: 0 }); await until(() => !room.sim.debug.priv[a.me].cmd.day, 1000, 'and by night');
    room.sim.state.tower.hp = 0.01; room.sim.debug.hitTower(1); await until(() => room.matches === 2 && a.state.phase === 'muster', 6000, 'next match'); await sleep(300); assert(!a.state.zones[0].dark); assert(a.state.field.flowVersion > v); got = a.events(); assert(got.some(e => e.t === 'lost') && got.some(e => e.t === 'match'));
    const b = await connect({ url }), c = await connect({ url }), d = await connect({ url, timeout: 800 }); assert(b && c); assert.equal(d, null, 'fourth from one address'); const stats = await (await fetch(`http://127.0.0.1:${srv.port}/stats`)).json(); assert.equal(stats.humans, 3); assert.equal(stats.rooms, 1); assert((await fetch(`http://127.0.0.1:${srv.port}/net.js`)).ok); for (const bad of ['/../../package.json', '/%2e%2e/%2e%2e/package.json', '/..%5c..%5cpackage.json', '/nope']) assert(!(await fetch(`http://127.0.0.1:${srv.port}${bad}`)).ok, bad);
    for (const q of [a, b, c]) q.close(); await until(() => !room.stop, 2000, 'the clock stops when all have left'); assert(p.bot || room.matches > 1); return `rtt ${a.rtt.toFixed(0)} ms, input to effect ${a.lag.toFixed(0)} ms`;
  } finally { await srv.close(); }
});
await test('full rooms open new ones; without a server connect() gives null', async () => {
  const srv = await serve({ port: 0, host: '127.0.0.1', ipCap: 100, maxRooms: 2 }), url = `ws://127.0.0.1:${srv.port}/ws`; const all = await Promise.all(Array.from({ length: 33 }, () => connect({ url }))); assert(all.every(Boolean)); assert.deepEqual([...srv.rooms.values()].map(r => r.humans).sort((a, b) => a - b), [3, 30]); for (const s of all) s.close(); await srv.close();
  const t = performance.now(); assert.equal(await connect({ url }), null); assert(performance.now() - t < 3500); assert.equal(await connect({}), null);
});
await test('the bundle speaks the same version', async () => {
  const srv = await serve({ port: 0, host: '127.0.0.1' }), box = { WebSocket, performance, setTimeout, clearTimeout, setInterval, clearInterval, TextEncoder, TextDecoder, console, addEventListener() {}, removeEventListener() {}, location: { protocol: 'http:', host: `127.0.0.1:${srv.port}` } }; box.window = box; vm.runInNewContext(readFileSync(process.env.NET_BUNDLE ?? new URL('../docs/play/net.js', import.meta.url), 'utf8'), box);
  const s = await box.LastStreetNet.connect({ name: 'B', kind: KINDS[0] }); assert(s, 'run node build.mjs'); assert.equal(s.state.players.length, PLAYERS); s.close(); await srv.close();
});
console.log(`\n${passed} tests passed`);
