// node tools/teach-test.mjs   the lesson in Block 8 (src/sim/teach.js): one test for each rule, then whole matches: somebody who never touches anything, somebody who does what the line says. SEEDS=10 for more of them, ONLY=word for some tests
import assert from 'node:assert/strict';
import { layoutOf } from '../src/shared/layout.js';
import { TEACH, MERIT, KINDS } from '../src/shared/constants.js';
import { createSim, loadOf, depotWorks } from '../src/sim/index.js';
import { navField } from '../src/sim/field.js';
import { Model, Writer } from '../src/net/protocol.js';

const ONLY = process.env.ONLY ?? '', ALL = [101, 108, 115, 122, 129, 136, 143, 150, 157, 164], MANY = Number(process.env.SEEDS ?? 3), SEEDS = ALL.slice(0, MANY), SIX = ALL.slice(0, Math.max(6, MANY)), ME = TEACH.seat, Z = TEACH.cut.zone, K = TEACH.steps, OVER = ['dawn', 'lost'];
let passed = 0, failed = 0; const test = (name, fn) => { if (!name.includes(ONLY)) return; const t = performance.now(), took = () => `(${(performance.now() - t).toFixed(0)} ms)`; try { const note = fn(); passed++; console.log(`ok  ${name}${note ? '  - ' + note : ''}  ${took()}`); } catch (e) { failed++; process.exitCode = 1; console.log(`FAIL  ${name}  ${took()}\n${String(e.stack ?? e).slice(0, 1200)}`); } };
const digest = s => JSON.stringify([s.phase, s.tick, s.stats, s.tower, s.gates, s.zones, s.players, s.foes, s.depots, s.slots]);
const lesson = (seed = 101, o = {}) => { const sim = createSim({ seed, teach: true, ...o }); sim.join(ME, { name: 'x' }); return sim; };
/** Jump to the end of a phase: the clock is set, the rules do the rest. */
const skip = sim => { const s = sim.state, was = s.phase + s.wave, out = []; s.phaseT = s.phaseLen; for (let k = 0; k < 3 && s.phase + s.wave === was; k++) { sim.step(); out.push(...sim.drainEvents()); } assert.notEqual(s.phase + s.wave, was); return out; };
/** Up to that phase of that wave, by jumping. */
const upto = (sim, phase, wave) => { const out = []; for (let k = 0; k < 9 && !(sim.state.phase === phase && sim.state.wave === wave); k++) out.push(...skip(sim)); assert.equal(sim.state.phase + sim.state.wave, phase + wave); return out; };
const quiet = sim => { const F = sim.state.field; F.walkers.fill(0); F.runners.fill(0); };
const run = (sim, sec, each = () => {}) => { const out = []; for (let k = Math.round(sec * 10); k-- > 0;) { each(); sim.step(); out.push(...sim.drainEvents()); } return out; };
const put = (p, x, z) => { p.x = x; p.z = z; };

/** Somebody at the page. who 'idle': touches nothing; 'plain': walks to his gate, does no more, the squad shoots by itself; 'guided': knows only what state.teach says and does it at once, and points at somebody all the time; 'novice': the same 6 s late, pointing half of the time; 'nocall': a novice who never calls. Returns what happened when. */
function play(seed, who, o = {}) {
  const sim = lesson(seed, o), S = sim.debug, L = S.L, s = sim.state, V = s.teach, p = s.players[ME], G = L.GATES[V?.gate ?? 1], out = { seed, came: {}, did: {}, shown: {}, cars: 0, mates: 0, dry: 0, litBy: '', broke: 0, dead: 0, kinds: new Set(), end: '', time: 0 }; let aim = null, step = 0, was = false;
  const walk = (cmd, x, z, near) => { const d = Math.hypot(x - p.x, z - p.z); if (d <= near) return true; let tx = x, tz = z; if (d > 9) { const D = navField(L, x, z, p.kind), c = L.cellOf(p.x, p.z), n = L.grid.n; let t = c; for (const q of [c - 1, c + 1, c - n, c + n, c - n - 1, c - n + 1, c + n - 1, c + n + 1]) if (L.grid.walk[q] && D[q] < D[t]) t = q; if (t !== c) { tx = L.cellX(t); tz = L.cellZ(t); } } const l = Math.hypot(tx - p.x, tz - p.z) || 1; cmd.mx = (tx - p.x) / l; cmd.mz = (tz - p.z) / l; return false; };
  while (!OVER.includes(s.phase) && s.time < 420) {
    if (who === 'plain') { const cmd = { mx: 0, mz: 0, ax: 0, az: 0 }; walk(cmd, G.x - G.d[0] * 12, G.z - G.d[1] * 12, 3); sim.input(ME, cmd); }
    if (['guided', 'novice', 'nocall'].includes(who)) {
      const cmd = { mx: 0, mz: 0, ax: 0, az: 0 }, stand = [G.x - G.d[0] * 12, G.z - G.d[1] * 12]; if (s.tick % 3 === 0) { let bd = 60; aim = null; S.field.around(p.x, p.z, 60, (c, d) => { if (d < bd && s.field.walkers[c] + s.field.runners[c] > 0.3 && L.grid.walk[c]) { bd = d; aim = [L.cellX(c) - p.x, L.cellZ(c) - p.z]; } }); } if (aim && (who === 'guided' || (V.step > 1 && s.time % 10 < 5))) [cmd.ax, cmd.az] = aim; const now = V.show && V.t >= (who === 'guided' ? 0 : 6) ? V.step : 0;
      const D = L.depots.filter((d, i) => !d.air && depotWorks(s, d)).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0], box = L.zones[V.zone].relay;
      if (now === 3) walk(cmd, D.x + 2, D.z, 3); else if (now === 4) walk(cmd, box[0], box[1] - 3, 2.5); else if (now === 5 && p.kind === 'wick' && who !== 'nocall') { if (walk(cmd, D.x + 2, D.z, 3) && !p.call) cmd.kind = V.call; } else if (who === 'guided' || now === 1 || V.did[0]) walk(cmd, ...stand, 3);
      sim.input(ME, cmd);
    }
    sim.step(); if (s.phase === 'wave' && p.kind === 'wick' && !p.down && p.ammo < 1) out.dry += 0.1;
    for (const e of sim.drainEvents()) {
      if (e.t === 'gateBreak' && e.gate === V.gate) out.broke ||= Math.round(s.time); if (e.t === 'gateBreak') out.fell = (out.fell ?? 0) + 1; if (e.t === 'playerDown' && e.slot === ME) out.dead++; if (e.t === 'kind' && e.kind !== 'wick') { out.kinds.add(e.kind); if (e.slot === ME) out.cars++; else out.mates++; }
      if (e.t === 'zoneDark' && e.trip) out.cut = s.time; if (e.t === 'zoneLit' && e.zone === V.zone && out.cut && !out.litBy) out.litBy = `${e.slot === ME ? 'him' : 'a mate'} +${(s.time - out.cut).toFixed(0)}`; if (['support', 'post', 'crate', 'offer', 'ping'].includes(e.t)) out.kinds.add(e.t); out.alarm ||= e.t === 'callout' && e.code === 'zoneLost' && e.zone === V.zone && Math.abs(s.time - out.cut) < 1;
    }
    for (const f of s.foes) out.kinds.add(f.type); if (V.step !== step) { assert.equal(V.step > step, true, 'steps only go on'); step = V.step; out.came[step] = Math.round(s.time); } if (V.show !== was) { was = V.show; if (!was) out.shown[step] = Math.round(s.time); } V.did.forEach((d, i) => { if (d) out.did[i + 1] ??= Math.round(s.time); });
  }
  out.end = s.phase; out.time = +s.time.toFixed(1); out.kills = Math.round(p.kills); out.merit = Math.round(p.merit); out.tower = Math.round(s.tower.hp / s.tower.maxHp * 100); out.state = s; return out;
}
const line = o => `\n      seed ${o.seed}: ${o.end} after ${o.time} s; due ${JSON.stringify(o.came)}, done ${JSON.stringify(o.did)}; lamp by ${o.litBy || 'nobody'}; his gate ${o.broke ? 'broke at ' + o.broke : 'held'}, ${o.fell ?? 0} gates fell; kills ${o.kills}, down ${o.dead}x, his tanks ${o.cars}, mates' ${o.mates}; out of ammunition ${o.dry.toFixed(0)} s; tower ${o.tower} %`.replace(/"/g, '');

test('off: nothing in the state, and on another map the switch does nothing', () => {
  const a = createSim({ seed: 5 }); assert.equal(a.debug.teach, null); assert(!('teach' in a.state)); const go = o => { const sim = createSim({ seed: 5, ...o }); for (let k = 0; k < 600; k++) sim.step(); return digest(sim.state); };
  assert.equal(go({ city: 'shanghai', teach: true }), go({ city: 'shanghai' })); assert.equal(go({ teach: false }), go({})); assert.notEqual(go({ teach: true }), go({}));
});
test('not in what goes over the wire: the same bytes with state.teach as without', () => {
  const sim = lesson(), s = sim.state, bytes = view => { const had = s.teach; if (!view) delete s.teach; const m = new Model(s, sim.layout), o = new Writer(65536); m.capture(s, true); m.writeDelta(o); if (!view) s.teach = had; return Buffer.from(o.done()).toString('hex'); }; run(sim, 60); assert.equal(bytes(true), bytes(false)); return `${bytes(true).length / 2} bytes`;
});
test('always the same difficulty, no house falls', () => { const sim = lesson(1, { difficulty: 2 }), other = createSim({ seed: 1, difficulty: 2 }); assert.deepEqual([sim.state.difficulty, sim.debug.ruin.on], [TEACH.difficulty, false]); assert.deepEqual([other.state.difficulty, other.debug.ruin.on], [2, true]); });
test('three waves: 40, 80, 30, 64, 30, 64 s; the last one held is the end, no boss', () => {
  const sim = lesson(), s = sim.state, len = []; assert.equal(s.teach.waves, 3); for (let k = 0; k < 6; k++) { len.push([s.phase, s.phaseLen]); if (k < 5) skip(sim); } assert.deepEqual(len, [['muster', 40], ['wave', 80], ['lull', 30], ['wave', 64], ['lull', 30], ['wave', 64]]); s.phaseT = s.phaseLen; sim.step(); const e = sim.drainEvents().map(e => e.t); assert.equal(s.phase, 'dawn'); assert(e.includes('dawn') && e.includes('waveEnd')); assert.equal(sim.debug.boss, undefined); assert.equal(s.teach.show, false); return `${len.reduce((n, l) => n + l[1], 0)} s in all`;
});
test('the lighthouse gone is still a defeat', () => { const sim = lesson(); upto(sim, 'wave', 1); sim.debug.hitTower(1e9); sim.step(); assert.equal(sim.state.phase, 'lost'); assert.equal(sim.state.teach.show, false); });
test('every wave goes for his gate and no other, whoever sits where', () => {
  for (const slot of [ME, 13, 28]) { const sim = createSim({ seed: 9, teach: true }), s = sim.state; sim.join(slot, {}); const own = s.players[slot].gate, hot = []; for (let k = 0; k < 6; k++) { if (s.phase === 'wave') hot.push(s.gates.flatMap((g, i) => (g.hot ? [i] : []))); if (k < 5) skip(sim); } assert.deepEqual(hot, [[own], [own], [own]]); assert.equal(s.teach.slot, slot); assert.equal(s.teach.gate, own); }
});
test('the outside does not gather for a boss in the last wave', () => { const sim = lesson(), s = sim.state; upto(sim, 'wave', 3); const land = () => sim.debug.sea.total, a = land(); run(sim, 60); assert(land() < a * 1.05, `${a} to ${land()}`); return `outside the wall ${a.toFixed(0)} at the start of wave 3, ${land().toFixed(0)} a minute later`; });
test('nothing can be called before step 5, then only a tank; no strike, no sealing, no heap, no signal; getting out is allowed', () => {
  const sim = lesson(), s = sim.state, p = s.players[ME], T = sim.layout.TOWER, at = () => { if (p.down) { p.down = false; p.respawnT = 0; p.hp = p.maxHp; } put(p, T.x + 20, T.z + 20); };
  const ask = cmd => { at(); quiet(sim); p.merit = 9999; sim.input(ME, cmd); sim.step(); return sim.drainEvents().filter(e => e.slot === ME && ['refused', 'denied', 'call', 'support', 'post', 'ping'].includes(e.t)).map(e => e.t + ':' + (e.why ?? '')); }, heavy = KINDS.filter(k => k !== 'wick'), never = () => {
    for (const kind of ['jets', 'guns']) assert.deepEqual(ask({ support: { kind, x: 0, z: -150, dir: Math.PI } }), ['refused:teach']); for (const fort of ['seal', 'block']) assert.deepEqual(ask({ fort }), ['denied:teach']); assert.equal(s.posts.length, 0); for (const ping of [1, 2, 3, 4]) { assert.deepEqual(ask({ ping }), []); run(sim, 2); } };
  for (let k = 0; k < 5; k++) { assert.equal(s.teach.call, k === 4 ? 'anvil' : ''); for (const kind of heavy) if (k < 4 || kind !== 'anvil') assert.deepEqual(ask({ kind }), ['refused:teach'], `${s.phase} ${s.wave} ${kind}`); never(); assert.equal(p.kind + p.call, 'wick'); if (k < 4) skip(sim); }
  assert.deepEqual(ask({ kind: 'anvil' }), ['call:']); run(sim, 4, at); assert.equal(p.kind, 'anvil'); assert.equal(s.teach.did[4], true); ask({ kind: 'wick' }); run(sim, 3); assert.equal(p.kind, 'wick');
});
test('his merit is made up to 500 at the end of wave 2 and not cut down if it is more', () => { for (const [had, has] of [[0, TEACH.purse], [900, 900]]) { const sim = lesson(), p = sim.state.players[ME]; upto(sim, 'wave', 2); p.merit = had; skip(sim); assert(Math.abs(p.merit - has) < 5, `${had}: ${p.merit}`); assert.equal(sim.state.teach.step, 5); } assert(TEACH.purse >= MERIT.price[TEACH.call]); });
test('the fuse: once, at the start of wave 2, no alarm, not counted, no wait', () => {
  const sim = lesson(), s = sim.state; upto(sim, 'lull', 1); assert.equal(s.zones[Z].dark, false); const lost = s.stats.zonesLost, e = skip(sim); assert.equal(s.zones[Z].dark, true); assert.equal(s.stats.zonesLost, lost); assert.equal(sim.debug.hold[Z], 0); assert(!e.some(e => e.t === 'callout' && e.code === 'zoneLost')); const d = e.filter(e => e.t === 'zoneDark'); assert.equal(d.length, 1); assert.deepEqual([d[0].zone, d[0].trip], [Z, true]);
  const p = s.players[ME], [x, z] = sim.layout.zones[Z].relay; let n = 0; while (s.zones[Z].dark) { put(p, x, z - 3); quiet(sim); sim.step(); assert(++n < 60, 'he stands there and nothing happens'); } assert.equal(s.teach.did[3], true); const ev = sim.drainEvents().filter(e => e.t === 'zoneLit'); assert.equal(ev[0].slot, ME); run(sim, 20, () => quiet(sim)); assert.equal(s.zones[Z].dark, false, 'only once'); return `lit after ${n / 10} s at the box`;
});
test('for 25 s the lamp is his: a mate at the box does nothing, afterwards they light it', () => {
  const sim = lesson(), s = sim.state, V = s.teach, [x, z] = sim.layout.zones[Z].relay, mate = s.players[3]; upto(sim, 'wave', 2); V.did[2] = true; let t0 = s.time; const still = () => { quiet(sim); mate.down = false; mate.kind = 'wick'; put(mate, x, z - 3); }; while (V.step < 4) { still(); sim.step(); } t0 = s.time; while (V.t < TEACH.cut.alone - 0.2) { still(); sim.step(); assert.equal(s.zones[Z].dark, true, `lit after ${V.t}`); assert.equal(s.zones[Z].relayProgress, 0); for (const p of s.players) if (p.bot) assert(!(sim.debug.bots.job(p).type === 'relight' && sim.debug.bots.job(p).i === Z), `slot ${p.slot} is on his way`); }
  while (s.zones[Z].dark) { still(); sim.step(); assert(V.t < 45); } assert.equal(V.did[3], false, 'not his doing'); assert.equal(V.show, false); return `a mate lights it ${(s.time - t0).toFixed(0)} s after the line came up`;
});
test('step 1: there within 20 m; brightened once after 10 s without a move', () => {
  const sim = lesson(), s = sim.state, V = s.teach, p = s.players[ME], G = sim.layout.GATES[V.gate]; put(p, 0, -100); run(sim, 9.8); assert.deepEqual([V.step, V.show, V.done, V.nudge], [1, true, false, false]); run(sim, 0.4); assert.equal(V.nudge, true); run(sim, 5, () => sim.input(ME, { mz: -1 })); assert.equal(V.nudge, true); assert(V.still < 0.2); put(p, G.x, G.z + 21); sim.step(); assert.equal(V.done, false); put(p, G.x, G.z + 19); sim.step(); assert.deepEqual([V.done, V.show, V.nudge, V.did[0]], [true, false, false, true]);
});
test('step 2: when wave 1 is on and he is there; 3 s of pointing at somebody, 6 s on the screen at least, 25 at most', () => {
  const at = (seed = 101) => { const sim = lesson(seed), p = sim.state.players[ME], G = sim.layout.GATES[1]; put(p, 0, G.z + 12); return [sim, sim.state.teach, p, G]; }; let [sim, V, p, G] = at();
  const crowd = () => { quiet(sim); p.hp = p.maxHp; p.ammo = 1200; sim.state.field.walkers[sim.layout.cellOf(2, G.z - 30)] = 8; }; run(sim, 1); assert.deepEqual([V.step, V.done], [1, true]); skip(sim); sim.step(); assert.deepEqual([V.step, V.show, V.done], [2, true, false]);
  run(sim, 4, () => { quiet(sim); sim.input(ME, { ax: 0, az: -30 }); }); assert.equal(V.did[1], false, 'nobody there'); run(sim, 1.5, () => { crowd(); sim.input(ME, { ax: 0, az: 30 }); }); assert.equal(V.did[1], false, 'pointed the other way'); [sim, V, p, G] = at(); run(sim, 1); skip(sim); run(sim, 3.6, () => { crowd(); sim.input(ME, { ax: 2, az: -42 }); }); assert.equal(V.did[1], true); assert.equal(V.show, true); run(sim, 3, crowd); assert.deepEqual([V.done, V.show], [true, false]);
  [sim, V, p, G] = at(); run(sim, 1); skip(sim); run(sim, 24, crowd); assert.equal(V.show, true); run(sim, 1.5, crowd); assert.deepEqual([V.step, V.show, V.done, V.did[1]], [2, false, false, false]);
});
test('step 3: at 10 % or when wave 1 is over; done at 95 %; gone 15 s into wave 2', () => {
  let sim = lesson(), V = sim.state.teach, p = sim.state.players[ME]; const calm = () => { quiet(sim); p.hp = p.maxHp; }; upto(sim, 'wave', 1); p.ammo = 130; run(sim, 0.3, calm); assert.notEqual(V.step, 3); p.ammo = 110; run(sim, 0.3, calm); assert.deepEqual([V.step, V.show], [3, true]); p.ammo = 1150; run(sim, 0.2, calm); assert.deepEqual([V.done, V.show], [true, false]); skip(sim); assert.deepEqual([V.step, V.show], [3, false], 'not twice');
  sim = lesson(); V = sim.state.teach; p = sim.state.players[ME]; upto(sim, 'wave', 1); p.ammo = 700; skip(sim); assert.deepEqual([V.step, V.show], [3, true]); skip(sim); run(sim, 14, calm); assert.deepEqual([V.step, V.show], [3, true]); run(sim, 1.5, calm); assert.deepEqual([V.step, V.show, V.did[2]], [4, true, false]);
});
test('step 5: gone 25 s into wave 3, the call stays; what is asked for is still done', () => { const sim = lesson(), V = sim.state.teach, p = sim.state.players[ME], calm = () => { quiet(sim); p.hp = p.maxHp; }; upto(sim, 'wave', 3); run(sim, 24.5, calm); assert.deepEqual([V.step, V.show], [5, true]); run(sim, 1, calm); assert.deepEqual([V.show, V.done, V.call], [false, false, 'anvil']); });
test('the line goes while he is down and comes back with him; its time stands still', () => { const sim = lesson(), V = sim.state.teach, p = sim.state.players[ME]; put(p, 0, -100); run(sim, 1); sim.debug.hurt(p, 1e6); sim.step(); const t = V.t; assert.equal(V.show, false); run(sim, 5); assert.equal(V.t, t); run(sim, 5); assert.deepEqual([V.step, V.show], [1, true]); assert(V.t > t); });
test('left to the computer: a match without anybody ends as well', () => { const sim = createSim({ seed: 3, teach: true }), s = sim.state; let n = 0; while (!OVER.includes(s.phase) && ++n < 4000) { sim.step(); sim.drainEvents(); assert.equal(s.teach.show, false); } assert.equal(s.phase, 'dawn'); });

const COMMON = o => { assert(Math.abs(o.time - 308) < 0.3, `${o.end} after ${o.time} s`); assert.equal(o.end, 'dawn'); assert.equal(o.broke, 0, 'his gate fell'); assert.equal(o.mates, 0, 'a mate called a tank'); assert.equal(o.alarm ?? false, false); assert.deepEqual([...o.kinds].filter(k => k !== 'anvil'), [], 'something that is not in the lesson'); };
test('whole matches: touches nothing', () => SIX.map(seed => { const o = play(seed, 'idle'); COMMON(o); assert.equal(o.state.teach.nudge || o.state.teach.did[0], false); assert.equal(o.cars, 0); assert.deepEqual(o.did, {}); assert(/mate/.test(o.litBy) && +o.litBy.split('+')[1] <= 45, o.litBy); return line(o); }).join(''));
test('whole matches: a novice, 6 s late, points half of the time', () => SIX.map(seed => { const o = play(seed, 'novice'), l = line(o); COMMON(o); assert(o.cars > 0 && /him/.test(o.litBy), l); return l; }).join(''));
test('whole matches: a novice who never calls', () => SIX.map(seed => { const o = play(seed, 'nocall'), l = line(o); COMMON(o); assert.equal(o.cars, 0); assert.equal(o.state.teach.did[4], false, l); assert(o.merit >= TEACH.purse, l); return l; }).join(''));
test('whole matches: stands at his gate and does no more', () => SEEDS.map(seed => { const o = play(seed, 'plain'); COMMON(o); assert.equal(o.cars, 0); return line(o); }).join(''));
test('whole matches: does what the line says', () => SEEDS.map(seed => { const o = play(seed, 'guided'), l = line(o); COMMON(o); assert.deepEqual(Object.keys(o.did), ['1', '2', '3', '4', '5'], l); assert(/him/.test(o.litBy), l); assert.equal(o.cars > 0, true, l); assert(o.did[5] < 308 - 64 + K.ride, l); assert(o.came[3] > 105 && o.dry < 0.05, l); return l; }).join(''));
test('whole matches: the same seed gives the same lesson', () => assert.equal(digest(play(SEEDS[0], 'guided').state), digest(play(SEEDS[0], 'guided').state)));
console.log(`${passed} passed, ${failed} failed`);
