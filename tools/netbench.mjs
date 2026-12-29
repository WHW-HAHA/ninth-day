// 30 clients on bad links play the busy part of a match against the real server.
// node tools/netbench.mjs [seconds=40] [startTick=6000] [seed=1]
// The server runs in this thread, clients and the simulated links in a worker, so the server's timings are its own.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { createServer, connect as dial } from 'node:net';
const wall = () => performance.timeOrigin + performance.now(), sleep = ms => new Promise(r => setTimeout(r, ms));
const summary = (a, d = 1) => { a = [...a].sort((x, y) => x - y); const f = v => (v ?? 0).toFixed(d); return `mean ${f(a.reduce((x, y) => x + y, 0) / (a.length || 1))}   p95 ${f(a[Math.floor(a.length * 0.95)])}   max ${f(a.at(-1))}`; };
const CLIENTS = 30, CHECK_EVERY = 20;

if (isMainThread) {
  const [seconds = 40, start = 6000, seed = 1] = process.argv.slice(2).map(Number);
  const { serve } = await import('../server/node.mjs'), { compare } = await import('./net-compare.mjs');
  const srv = await serve({ port: 0, host: '127.0.0.1', ipCap: 100, maxRooms: 1, room: { seed } }), room = srv.openRoom(); room.skip(start);
  const at = {}, truth = {}, step = room.step.bind(room); const bodies = [];
  room.step = () => { step(); const s = room.sim.state; at[s.tick] = wall(); if (s.tick % CHECK_EVERY === 0) truth[s.tick] = structuredClone({ ...s, field: { walkers: s.field.walkers, runners: s.field.runners, haste: s.field.haste, flow: null } }); bodies.push(s.stats.alive); };
  console.log(`seed ${seed}, from tick ${start}: wave ${room.sim.state.wave}, ${room.sim.state.stats.alive.toFixed(0)} bodies in the field`);
  const w = new Worker(new URL(import.meta.url), { workerData: { port: srv.port, seconds } }), out = await new Promise((ok, bad) => { w.once('message', ok); w.once('error', bad); });
  const n = room.times.n, k = Math.min(n, 600), both = Array.from({ length: k }, (_, i) => room.times.step[i] + room.times.encode[i]); await w.terminate(); await srv.close();
  const c = out.clients, ages = (f) => c.filter(f).flatMap(q => q.ages.filter(([t]) => at[t]).map(([t, x]) => x - at[t]));
  console.log(`${seconds} s, ${n} frames, ${c.length} clients in the match at the end, phase ${room.sim.state.phase}, bodies ${summary(bodies, 0)}, ${(out.events / seconds).toFixed(0)} events/s\n`);
  console.log('links: 24 clients 100 ms each way; 6 clients 150 ms each way, up to 80 ms jitter, 2 % of packets held 300 ms (what loss looks like through TCP)\n');
  const kb = f => c.map(f);
  console.log(`down, KB/s per client over the run        ${summary(kb(q => q.down / seconds / 1000), 2)}`);
  console.log(`down, KB/s, each client's busiest second  ${summary(kb(q => Math.max(...q.perSecond) / 1000), 2)}`);
  console.log(`  same with 40 bytes TCP/IP per packet    ${summary(kb(q => Math.max(...q.perSecond) / 1000 + 0.4 + 0.04 * 10), 2)}   (estimate, two packets a frame)`);
  console.log(`first full picture, KB                    ${summary(kb(q => q.first / 1000), 2)}`); console.log(`up, KB/s per client                       ${summary(kb(q => q.up / seconds / 1000), 2)}`);
  console.log(`server ms per frame: simulation           ${summary(room.times.step.slice(0, k), 2)}`); console.log(`                     encode + send to 30  ${summary(room.times.encode.slice(0, k), 2)}`); console.log(`                     both                 ${summary(both, 2)}`);
  console.log(`state age on arrival in the game, ms      ${summary(ages(q => !q.bad), 0)}   (24 good links)`); console.log(`                                          ${summary(ages(q => q.bad), 0)}   (6 bad links)`);
  console.log(`input to its effect in the state, ms      ${summary(c.filter(q => !q.bad).map(q => q.lag), 0)}   (24 good links)`); console.log(`full pictures per client ${summary(kb(q => q.fulls), 0)}, reconnects ${c.reduce((m, q) => m + q.drops, 0)}, decode errors ${c.filter(q => q.error).map(q => q.error).join('; ') || 0}`);
  let checked = 0, bad = [], cell = 0, mean = 0, total = 0; for (const { slot, tick, state } of out.samples) { const s = truth[tick]; if (!s) continue; checked++; const r = compare(s, state); bad.push(...r.wrong.map(m => `slot ${slot} tick ${tick}: ${m}`)); cell = Math.max(cell, r.cell); mean += r.mean; total = Math.max(total, r.total / (r.sum + 1)); const a = s.players[slot], b = state.players[slot]; if (Math.hypot(a.x - b.x, a.z - b.z) > 1e-3) bad.push(`own unit of ${slot} off by ${Math.hypot(a.x - b.x, a.z - b.z)}`); }
  console.log(`\ncorrectness: ${checked} client states compared with the server's at the same tick: ${bad.length} mismatches beyond quantization`); for (const b of bad.slice(0, 10)) console.log('  ' + b);
  console.log(`  field total off by at most ${(total * 100).toFixed(2)} %, worst cell ${cell.toFixed(2)} bodies, average occupied cell ${(mean / checked).toFixed(3)} bodies`);
  const worst = Math.max(...kb(q => q.down / seconds / 1000)), up = Math.max(...kb(q => q.up / seconds / 1000)), ms = both.reduce((a, b) => a + b, 0) / k, pass = worst <= 20 && up <= 2 && ms <= 5 && !bad.length && checked > 20; console.log(pass ? '\nPASS' : '\nFAIL'); process.exitCode = pass ? 0 : 1;
} else {
  const { connect } = await import('../src/net/client.js'), { layout: L } = await import('../src/shared/layout.js'), { KINDS } = await import('../src/shared/constants.js');
  const { port, seconds } = workerData, links = [];
  /** A TCP relay with delay; order is kept, so one held packet holds everything behind it, as TCP does. */
  function pipe(a, b, link, count) {
    let due = 0; const q = [], pump = () => { while (q.length && q[0].due <= performance.now() + 0.5) { const { d } = q.shift(); if (b.writable) b.write(d); } if (q.length) setTimeout(pump, q[0].due - performance.now()); };
    a.on('data', d => { count(d.length); const hold = link.bad && Math.random() < 0.02 ? 300 : 0; due = Math.max(due, performance.now() + link.delay + (link.bad ? Math.random() * 80 : 0) + hold); q.push({ d, due }); if (q.length === 1) setTimeout(pump, due - performance.now()); });
    a.on('close', () => setTimeout(() => b.destroy(), link.delay)); a.on('error', () => {});
  }
  const relay = createServer(s => { const link = links.find(l => !l.used); link.used = true; const up = dial(port, '127.0.0.1'); s.setNoDelay(true); up.setNoDelay(true); pipe(s, up, link, n => { link.up += n; }); pipe(up, s, link, n => { link.down += n; link.now += n; }); });
  await new Promise(r => relay.listen(0, '127.0.0.1', r)); const url = `ws://127.0.0.1:${relay.address().port}/ws`, sessions = [];
  for (let k = 0; k < CLIENTS; k++) { const link = { used: false, bad: k % 5 === 4, delay: k % 5 === 4 ? 150 : 100, up: 0, down: 0, now: 0, perSecond: [], ages: [], fulls: 0 }; links.push(link); const s = await connect({ url, name: 'Player ' + k, kind: KINDS[k % 4], timeout: 8000 }); if (!s) throw new Error('client ' + k + ' got no seat'); link.first = link.down; sessions.push(s); }
  await sleep(1500); for (const l of links) { l.up = l.down = l.now = 0; } const samples = []; let events = 0, frame = 0;
  for (const [k, s] of sessions.entries()) { const m = s.model, read = m.read.bind(m); m.read = (i, full) => { links[k].fulls += full ? 1 : 0; read(i, full); }; }
  // Hands on the controls: go where the nearest crowd is, strafe and back off near it, sweep the mouse all the time, use the skill when it is up.
  const brains = sessions.map((_, k) => ({ gate: k % 10, until: 0, mx: 0, mz: 0, seed: k * 1.7, last: -1 }));
  function hands(s, b, t) {
    const p = s.state.players[s.me], G = L.GATES[b.gate]; if (t > b.until) { b.until = t + 300 + Math.random() * 1200; if (Math.random() < 0.04) b.gate = Math.floor(Math.random() * 10); const dx = G.x - G.d[0] * 14 - p.x, dz = G.z - G.d[1] * 14 - p.z, d = Math.hypot(dx, dz), far = d > 18, a = far ? Math.atan2(dx, dz) + (Math.random() - 0.5) * 1.4 : Math.random() * 6.283, go = far || Math.random() < 0.7 ? 1 : 0; b.mx = Math.sin(a) * go; b.mz = Math.cos(a) * go; }
    const tx = G.x + G.d[0] * 10 - p.x, tz = G.z + G.d[1] * 10 - p.z, w = Math.sin(t / 700 + b.seed) * 9 + Math.sin(t / 170 + b.seed) * 3;
    s.input({ mx: b.mx, mz: b.mz, ax: tx + G.d[1] * w + G.d[0] * w * 0.4, az: tz + G.d[0] * w, ability: p.cd <= 0 && Math.random() < 0.02, ping: Math.random() < 0.0005 ? 1 : 0, pick: p.offer >= 0 && Math.random() < 0.01 ? 1 : 0, kind: null });
  }
  const t0 = performance.now(), secs = setInterval(() => { for (const l of links) { l.perSecond.push(l.now); l.now = 0; } }, 1000);
  while (performance.now() - t0 < seconds * 1000) {
    const t = performance.now(); frame++; sessions.forEach((s, k) => {
      hands(s, brains[k], t); const { tick } = s.state, e = s.events(); if (k === 0) events += e.length; for (const x of e) if (x.t === 'net' && x.status === 'reconnecting') links[k].drops = (links[k].drops ?? 0) + 1;
      if (tick !== brains[k].last) { brains[k].last = tick; links[k].ages.push([tick, performance.timeOrigin + s.stateTime]); if (tick % CHECK_EVERY === 0 && (tick / CHECK_EVERY + k) % 6 === 0) samples.push({ slot: s.me, tick, state: structuredClone({ ...s.state, field: { walkers: s.state.field.walkers, runners: s.state.field.runners, haste: s.state.field.haste } }) }); }
    }); await sleep(Math.max(1, 16 - (performance.now() - t)));
  }
  clearInterval(secs); parentPort.postMessage({ samples, events, clients: sessions.filter(s => s.status === 'live').map((s) => { const l = links[sessions.indexOf(s)]; return { bad: l.bad, up: l.up, down: l.down, perSecond: l.perSecond, first: l.first, ages: l.ages, fulls: l.fulls, drops: l.drops ?? 0, lag: s.lag, error: s.error?.message }; }) }); for (const s of sessions) s.close(); relay.close();
}
