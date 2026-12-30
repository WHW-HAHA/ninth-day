// node tools/worker-test.mjs [node|worker]     one checklist for both servers: server/node.mjs, and server/worker.js in Cloudflare's own runtime (workerd). On this machine only: no account, no login, nothing is uploaded
// The second needs miniflare, which is not one of our packages. Once:  cd .tmp && mkdir worker && cd worker && npm init -y && npm i miniflare@4       or MINIFLARE=folder with node_modules in it
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { WebSocket as Raw } from 'ws';
import { connect } from '../src/net/client.js';
import { BYE, CLIENT, SERVER, hello } from '../src/net/protocol.js';
import { MUSTER, PLAYERS } from '../src/shared/constants.js';

const at = p => fileURLToPath(new URL('../' + p, import.meta.url)), sleep = ms => new Promise(r => setTimeout(r, ms)), LONG = 30000;
const until = async (f, ms, what) => { const t = performance.now(); while (!await f()) { if (performance.now() - t > ms) throw new Error('timed out: ' + what); await sleep(50); } };

/** The one liberty taken with the code: a player called BOOM is an error in the rules, in the first match of a room. */
const BOOM = `if (this.matches <= 1 && this.sim.state.tick > 5 && this.sim.state.players.some(p => p.name === 'BOOM')) throw new Error('boom');\n    `;
async function node() {
  const { serve } = await import('../server/node.mjs'), { Room } = await import('../src/net/room.js'), step = new WeakSet(), begin = Room.prototype.begin;
  Room.prototype.begin = function (seed) { begin.call(this, seed); if (step.has(this)) return; step.add(this); const { sim } = this, s = sim.step; sim.step = () => { if (sim.state.tick > 5 && sim.state.players.some(p => p.name === 'BOOM')) throw new Error('boom'); s(); }; };
  const srv = await serve({ port: 0, host: '127.0.0.1', trustProxy: true, keepIdle: 500, room: { log() {} } }); return { base: `127.0.0.1:${srv.port}`, close: () => srv.close() };
}
async function worker() {
  const home = [process.env.MINIFLARE, at('.tmp/worker')].find(d => d && existsSync(d + '/node_modules/miniflare')); if (!home) { console.log('miniflare is not installed; see the top of this file'); process.exit(2); }
  const { Miniflare } = createRequire(home + '/x.js')('miniflare'), spoil = { name: 'boom', setup(b) { b.onLoad({ filter: /net[\\/]room\.js$/ }, ({ path }) => { const text = readFileSync(path, 'utf8'), key = 'this.sim.step(); this.#watchEnd(); const t1'; assert(text.includes(key)); return { contents: text.replace(key, BOOM + key), loader: 'js' }; }); } };
  const { outputFiles: [{ text }] } = await build({ entryPoints: [at('server/worker.js')], bundle: true, write: false, format: 'esm', external: ['cloudflare:workers'], plugins: [spoil] });
  const mf = new Miniflare({ modules: true, script: text, compatibilityDate: '2026-07-30', cf: false, host: '127.0.0.1', port: 0, durableObjects: { ROOM: { className: 'RoomObject', useSQLite: true }, LOBBY: { className: 'Lobby', useSQLite: true } }, serviceBindings: { ASSETS: () => new Response('page') } });
  return { base: (await mf.ready).host, close: () => mf.dispose() };
}

async function list(name, { base, close }) {
  let passed = 0; const open = [], ok = (what, note) => { passed++; console.log(`ok  ${name}: ${what}${note ? '  - ' + note : ''}`); }, url = `ws://${base}/ws`, stats = async () => (await fetch(`http://${base}/stats`)).json();
  const join = async (city, who, more) => { const s = await connect({ url, city, name: who, timeout: LONG, ...more }); assert(s, `no seat in ${city} for ${who}`); open.push(s); return s; };
  const raw = q => new Promise(done => { const ws = new WebSocket(url + q), got = []; ws.binaryType = 'arraybuffer'; ws.onmessage = e => got.push([...new Uint8Array(e.data)]); ws.onclose = e => done([got[0], e.code]); });
  /** Somebody from another address: a seat and nothing else. */
  const guest = (k, q) => new Promise(done => { const ip = `10.0.${k >> 3}.1`, ws = new Raw(url + q, { headers: { 'x-forwarded-for': ip, 'cf-connecting-ip': ip } }), me = { ws, slot: -1, bye: 0, room: '' }; ws.on('open', () => ws.send(hello({ name: 'G' + k, city: new URLSearchParams(q).get('city') }))); ws.on('message', d => { if (d[0] === SERVER.welcome) { me.slot = d[1]; me.room = d.subarray(28, 36).toString(); done(me); } if (d[0] === SERVER.bye) { me.bye = d[1]; done(me); } }); ws.on('error', () => done(me)); ws.on('close', () => done(me)); });
  try {
    const a = await join('shanghai', 'A'); await sleep(13500); const a2 = await join('shanghai', 'A2'); assert.equal(a.room, a2.room); ok('the second player goes to the first one, also when the lobby has been asleep in between');
    const b = await join('tokyo', 'B'), c = await join('block8', 'C'); assert.equal(new Set([a.room, b.room, c.room]).size, 3); await until(async () => (await stats()).humans === 4, 8000, 'four people'); assert.deepEqual((await stats()).list.map(r => [r.city, r.humans, r.away, r.day, r.broken]).sort(), [['block8', 1, 0, false, 0], ['shanghai.1', 2, 0, false, 0], ['tokyo.1', 1, 0, false, 0]]); ok('everybody to the city he asked for');
    for (const bad of ['atlantis', '', '__proto__', 'shanghai.9']) assert.deepEqual(await raw('?city=' + bad), [[SERVER.bye, BYE.version], 4000 + BYE.version], bad); assert.equal((await stats()).rooms, 3); ok('unknown cities are turned away');
    for (const r of [a.room, 'deadbeef', '__proto__', 'x']) { const s = await join('tokyo', 'B2', { room: r }); assert.equal(s.room, b.room); s.close(); } assert.equal((await stats()).rooms, 3); ok('a room number of another city, or one made up, leads to a room of this one and opens none');
    const slot = b.me; b.ws.close(); await until(() => b.status === 'reconnecting', 3000, 'noticed'); await until(() => b.status === 'live' && !b.state.players[slot].bot, 8000, 'back'); assert.equal(b.me, slot); ok('back to the same seat after a drop');
    { const before = (await stats()).list.find(r => r.city === 'block8'), g = []; for (let k = 0; k < PLAYERS - 1; k++) g.push(await guest(k, '?city=block8')); assert(g.every(x => x.slot >= 0), 'thirty in one room'); assert.equal(new Set([c.me, ...g.map(x => x.slot)]).size, PLAYERS); assert(g.every(x => x.room === before.id), 'all in the same');
      assert.equal((await guest(90, `?city=block8&r=${before.id}`)).bye, BYE.full, 'asking for it by number does not help'); const next = await guest(91, '?city=block8'); assert(next.slot >= 0 && next.room !== before.id); for (const x of [...g, next]) if (x.ws.readyState === 1) x.ws.send(new Uint8Array([CLIENT.leave])); await until(async () => { const l = (await stats()).list.filter(r => r.city === 'block8'); return l.find(r => r.id === before.id)?.humans === 1 && l.every(r => r.id === before.id); }, 60000, 'they are gone again, and so is the second room'); ok('thirty to a room, the next one gets a new one'); }
    const move = setInterval(() => { for (const s of open) if (s === b) b.input({ mz: 1, ax: 20 }); else if (s !== a2) s.input({ mx: performance.now() % 1000 < 500 ? 1 : 0, ax: 20 }); }, 50); let still = setInterval(() => a2.input({ mx: 0, ax: 20, az: 3 }), 50); try {
      a.events(); b.events(); let got = []; const x = await join('shanghai', 'BOOM', { room: a.room }); await until(() => (got.push(...a.events()), got.some(e => e.t === 'match')), 5000, 'a new match'); await until(() => a.state.tick > 8 && a.state.tick < 400 && x.state.tick > 8, 5000, 'which goes on'); assert.equal(a.status, 'live'); assert.equal(a.state.players[a.me].name, 'A'); assert(!b.events().some(e => e.t === 'match')); assert.equal(b.status, 'live'); ok('an error in one room: a new match there, the others notice nothing');
      const gone = async () => { const t = performance.now(); await until(() => a2.state.players[a2.me].bot, 90000, 'the computer takes over'); return (performance.now() - t) / 1000; }, fine = () => assert(!a.state.players[a.me].bot && !b.state.players[b.me].bot, 'a key held down all the while is playing');
      assert.equal(a2.state.phase, 'muster'); const early = await gone(); assert.equal(a2.state.phase, 'muster'); assert(early > MUSTER.idle - 5 && early < MUSTER.idle + 3, `in the muster after ${early.toFixed(1)} s`); fine(); assert.equal(a.state.players[a2.me].name, 'A2'); clearInterval(still); let k = 0; still = setInterval(() => a2.input({ mx: ++k % 20 < 10 ? 1 : 0, ax: 20, az: 3 }), 50); await until(() => !a2.state.players[a2.me].bot, 3000, 'given back'); assert.equal(a2.status, 'live');
      await until(() => a2.state.phase === 'wave', 90000, 'the first wave'); assert(!a2.state.players[a2.me].bot, 'at the controls all the while'); clearInterval(still); still = setInterval(() => a2.input({ mx: 0, ax: 20, az: 3 }), 50); const late = await gone(); assert(late > 40 && late < 50, `in a wave after ${late.toFixed(1)} s`); fine(); clearInterval(still); a2.input({ mx: 1, ax: 20, az: 3 }); await until(() => !a2.state.players[a2.me].bot, 3000, 'given back'); assert.equal(a2.status, 'live'); ok('a hand off the controls and back on', `the computer took over after ${early.toFixed(0)} s in the muster, ${late.toFixed(0)} s in a wave`);
    } finally { clearInterval(move); clearInterval(still); }
    { const all = await Promise.all(Array.from({ length: 200 }, () => new Promise(done => { const ip = '10.9.9.9', ws = new Raw(url + '?city=tokyo', { headers: { 'x-forwarded-for': ip, 'cf-connecting-ip': ip } }); ws.on('open', () => done(ws)); ws.on('error', () => done(ws)); }))); const n = (await stats()).list.filter(r => r.city === 'tokyo.1').length; for (const ws of all) ws.terminate(); assert(n <= 2, `${n} rooms`); const g = await guest(300, '?city=tokyo'); assert(g.slot >= 0, 'others still get in'); g.ws.send(new Uint8Array([CLIENT.leave])); ok('two hundred calls from one address open no room after room', `${n} there`); }
    for (const s of open) s.close(); await until(async () => (await stats()).rooms === 0, 30000, 'all rooms gone'); ok('all have left: no rooms');
  } finally { for (const s of open) s.close(); await close(); } return passed;
}
const which = process.argv[2]; let sum = 0; for (const [name, make] of Object.entries({ node, worker })) if (!which || which === name) sum += await list(name, await make());
console.log(`\n${sum} tests passed`); process.exit(0);
