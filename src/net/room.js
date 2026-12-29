// One room: one match after another, 30 slots, bots in every slot no human holds.
// Knows nothing about sockets. A connection is { send(Uint8Array), close(reason), onmessage(Uint8Array), onclose() }.
import { createSim } from '../sim/index.js';
import { layoutOf } from '../shared/layout.js';
import { PLAYERS } from '../shared/constants.js';
import { ruinSum, NOTHING } from '../sim/ruin.js';
import { Model, Reader, Writer, writeEvents, isEffect, readHello, readInput, CLIENT, SERVER, BYE, versionOf, TOKEN, STEP_MS } from './protocol.js';

const SEC = Math.round(1000 / STEP_MS);                                // steps per second; every duration here is in steps
export const GRACE = 10 * SEC, RESTART = 20 * SEC, SILENT = 10 * SEC, HELLO_WAIT = 5 * SEC, CHECK = 5 * SEC;
const BUDGET = 1750;                                                   // bytes per frame to one client, overhead left out: 17.5 KB/s
const MAX_LAG = 2.5 * SEC, MAX_FLIGHT = 40e3;                          // a client this far behind gets nothing until it has caught up
const RATE = 3, BURST = 60, MAX_STRIKES = 400, MAX_MESSAGE = 160;      // inputs per step, saved-up inputs, tolerated excess, bytes
const hex = a => Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
const random = n => crypto.getRandomValues(new Uint8Array(n)), newSeed = () => new DataView(random(4).buffer).getUint32(0);

/** Calls fn at a steady rate without drift; after a long stall it carries on instead of rushing to catch up. */
export function every(ms, fn) {
  let due = performance.now() + ms, timer = 0, live = true;
  const go = () => { if (!live) return; const now = performance.now(); if (now - due > ms * 5) due = now; due += ms; fn(); if (live) timer = setTimeout(go, Math.max(0, due - performance.now())); };
  timer = setTimeout(go, ms); return () => { live = false; clearTimeout(timer); };
}

export class Room {
  /**
   * city: which map, for as long as the room lives (shared/layout.js); a page that shows another one is turned away. auto: run on own timer while somebody is here (tests step by hand). onchange(room): a seat was taken or freed.
   * onidle(room): the last seat went free and the clock stopped; the match is kept in memory until the owner drops the room.
   */
  constructor({ id = hex(random(4)), seed, difficulty = 1, botSkill, auto = true, restart = RESTART, grace = GRACE, onchange, onidle, city } = {}) {
    this.layout = layoutOf(city); Object.assign(this, { city: this.layout.id, id, difficulty, botSkill, auto, restartAfter: restart, grace, onchange, onidle });
    this.now = 0; this.frame = 0; this.matches = 0; this.seats = new Array(PLAYERS).fill(null); this.greeting = new Set(); this.clients = new Set(); this.stop = null;
    this.body = new Writer(16384); this.msg = new Writer(16384); this.ev = new Writer(4096); this.times = { step: new Float32Array(600), encode: new Float32Array(600), n: 0 };
    this.begin(seed);
  }
  begin(seed = newSeed()) {
    this.seed = seed >>> 0; this.sim = createSim({ seed: this.seed, players: PLAYERS, city: this.city, difficulty: this.difficulty, ...(this.botSkill === undefined ? {} : { botSkill: this.botSkill }) });
    this.model = new Model(this.sim.state, this.layout); this.model.capture(this.sim.state, true); this.ended = 0; this.matches++;
    this.seats.forEach((s, slot) => { if (s?.client) this.sim.join(slot, { name: s.name, arsenal: s.arsenal }); });       // a new match: everybody on foot again, nobody keeps a unit or merit
    for (const c of this.clients) { c.full = true; c.vital = []; c.conn.send(new Writer(16).u8(SERVER.match).u32(this.seed).f32(this.difficulty).done()); }
  }

  /* ---- who is here ---- */
  get humans() { return this.clients.size; }
  /** Seats spoken for: playing, about to say hello, or kept for somebody who dropped out. */
  get taken() { let n = this.greeting.size; for (const s of this.seats) if (s) n++; return n; }
  get free() { return PLAYERS - this.taken; }

  attach(conn) {
    const wait = { conn, until: this.now + HELLO_WAIT }; this.greeting.add(wait);
    conn.onclose = () => { this.greeting.delete(wait); this.#changed(); };
    conn.onmessage = b => {
      let h; try { const i = new Reader(b); if (b.length > MAX_MESSAGE || i.u8() !== CLIENT.hello) throw 0; h = readHello(i); } catch { this.greeting.delete(wait); this.#bye(conn, BYE.abuse); this.#changed(); return; }
      this.greeting.delete(wait); if (h.version !== versionOf(this.city)) this.#bye(conn, BYE.version); else this.#seat(conn, h); this.#changed();
    };
    this.#wake();
  }
  #bye(conn, why) { conn.onmessage = conn.onclose = () => {}; try { conn.send(new Uint8Array([SERVER.bye, why])); } catch { /* gone already */ } conn.close(why); }
  #seat(conn, { name, token, arsenal }) {
    const key = token && hex(token); let slot = key ? this.seats.findIndex(s => s?.key === key) : -1, resumed = slot >= 0, seat = this.seats[slot];
    if (resumed) { if (seat.client) { this.#bye(seat.client.conn, BYE.replaced); this.clients.delete(seat.client); } if (name) seat.name = name; seat.arsenal = arsenal; }
    else { slot = this.#pickSlot(); if (slot < 0) { this.#bye(conn, BYE.full); return; } seat = this.seats[slot] = { key: hex(random(TOKEN)), name, arsenal, client: null, until: 0 }; }
    const c = { conn, slot, seat, full: true, ack: 0, seq: 0, heard: this.now, allow: BURST, strikes: 0, flight: [], bytes: 0, vital: [], skipped: 0 };
    seat.client = c; seat.until = 0; this.clients.add(c); if (this.sim.state.players[slot].bot) this.sim.join(slot, { name: seat.name, arsenal });       // the unit and the merit are the seat's, whoever sits in it
    conn.onmessage = b => this.#message(c, b); conn.onclose = () => this.#drop(c, this.grace);
    conn.send(new Writer(96).u8(SERVER.welcome).u8(slot).u8(resumed ? 1 : 0).u32(this.seed).f32(this.difficulty).raw(Uint8Array.from(seat.key.match(/../g), x => parseInt(x, 16))).str(this.id).done());
  }
  /** A bot's seat at the gate with the fewest humans; there, one that is on its feet, and on foot rather than in a heavy unit. What the page asks for in its hello does not count: heavy units are earned. */
  #pickSlot() {
    const P = this.sim.state.players, crowd = new Array(this.layout.GATES.length).fill(0); this.seats.forEach((s, i) => { if (s) crowd[P[i].gate]++; });
    let best = -1, at = Infinity; for (let i = 0; i < P.length; i++) { if (this.seats[i]) continue; const v = crowd[P[i].gate] * 10 + (P[i].kind !== 'wick' || P[i].call ? 20 : 0) + (P[i].down ? 3 : 0) + Math.random(); if (v < at) { at = v; best = i; } } return best;
  }
  #drop(c, grace) {
    if (!this.clients.delete(c)) return; c.conn.onmessage = c.conn.onclose = () => {}; c.seat.client = null; this.sim.leave(c.slot);
    if (grace > 0) c.seat.until = this.now + grace; else this.seats[c.slot] = null; this.#changed();
  }
  #changed() { this.onchange?.(this); }

  /* ---- what clients say ---- */
  #message(c, b) {
    if (c.allow < 1 || b.length > MAX_MESSAGE) { c.strikes += b.length > MAX_MESSAGE ? 50 : 1; if (c.strikes > MAX_STRIKES) { this.#bye(c.conn, BYE.abuse); this.#drop(c, 0); } return; }
    c.allow--; c.heard = this.now;
    try {
      const i = new Reader(b); switch (i.u8()) {
        case CLIENT.input: { const { seq, ack, cmd } = readInput(i); c.seq = seq; this.#acked(c, ack); this.sim.input(c.slot, cmd); break; }
        case CLIENT.resync: if (this.now > (c.resync ?? 0)) { c.resync = this.now + SEC; c.full = true; } break;
        case CLIENT.leave: this.#drop(c, 0); c.conn.close(0); break;
        default: c.strikes += 10;
      }
    } catch { c.strikes += 10; }
  }
  #acked(c, ack) { const k = c.flight.findIndex(f => (f.frame & 65535) === ack); if (k >= 0) for (const f of c.flight.splice(0, k + 1)) c.bytes -= f.bytes; }

  /* ---- the clock ---- */
  #wake() { if (this.auto && !this.stop) this.stop = every(STEP_MS, () => this.step()); }
  close() { this.stop?.(); this.stop = null; for (const w of this.greeting) this.#bye(w.conn, BYE.busy); this.greeting.clear(); for (const c of [...this.clients]) { this.#bye(c.conn, BYE.busy); this.#drop(c, 0); } }
  /** Runs the match ahead without telling anyone; for tests and benchmarks. */
  skip(steps) { for (let k = 0; k < steps && !this.ended; k++) { this.sim.step(); this.sim.drainEvents(); this.#watchEnd(); } this.model.capture(this.sim.state, true); this.model.settle(); for (const c of this.clients) c.full = true; }
  #watchEnd() { const { phase } = this.sim.state; if (!this.ended && (phase === 'dawn' || phase === 'lost')) this.ended = this.now + 1; }

  step() {
    const t0 = performance.now(); this.now++; this.frame++;
    if (this.ended && this.now >= this.ended + this.restartAfter) this.begin();
    for (const w of this.greeting) if (this.now > w.until) { this.greeting.delete(w); this.#bye(w.conn, BYE.silent); this.#changed(); }
    for (const c of [...this.clients]) { c.allow = Math.min(BURST, c.allow + RATE); if (c.strikes > 0) c.strikes--;
      if (this.now - c.heard === SEC) this.sim.input(c.slot, {}); if (this.now - c.heard > SILENT) { this.#bye(c.conn, BYE.silent); this.#drop(c, this.grace); }      // no word for a second: stop driving into walls
    }
    this.seats.forEach((s, i) => { if (s && !s.client && this.now > s.until) { this.seats[i] = null; this.#changed(); } });
    if (!this.taken) { this.stop?.(); this.stop = null; this.onidle?.(this); return; }
    this.sim.step(); this.#watchEnd(); const t1 = performance.now(); this.#broadcast(this.sim.drainEvents()); const t2 = performance.now();
    const T = this.times, k = T.n++ % T.step.length; T.step[k] = t1 - t0; T.encode[k] = t2 - t1;
  }

  #broadcast(events) {
    const m = this.model, s = this.sim.state, { body, ev } = this; m.capture(s);
    const fell = s.ruin.takeNews() ?? NOTHING; ev.reset(); writeEvents(ev, events, this.sim.debug.L.size); body.reset(); m.writeDelta(body, BUDGET - ev.n - fell.length);      // fell: what the houses do (C.27)
    const sum = this.frame % CHECK === 0 ? (m.checksum() ^ ruinSum(s.ruin)) >>> 0 : null, tail = this.tail ??= new Writer(16384); tail.reset(); if (sum !== null) tail.u32(sum); tail.vu(ev.n).raw(ev.b.subarray(0, ev.n)).vu(fell.length).raw(fell).raw(body.b.subarray(0, body.n));
    const vital = events.filter(e => !isEffect(e)); let whole = null;
    for (const c of this.clients) {
      const lag = c.flight.length ? this.frame - c.flight[0].frame : 0;
      // Behind: stop feeding a queue that only makes the picture older. Resume with a full picture once the link has drained.
      if (lag > MAX_LAG || c.bytes > MAX_FLIGHT || (c.skipped && c.flight.length > 2)) { c.skipped++; c.full = true; if (c.vital.length < 100) c.vital.push(...vital); continue; }
      const { msg } = this, p = s.players[c.slot]; msg.reset().u8(SERVER.snap).u8((c.full ? 1 : 0) | (!c.full && sum !== null ? 2 : 0)).u32(this.frame).u8(c.seq);
      msg.f32(p.x).f32(p.z).f32(p.ry).f32(p.aim).f32(p.kills).f32(p.stamina);        // own unit exactly: the client predicts from it, and rounding could put it inside a wall
      if (c.full) {
        if (!whole) { const all = s.ruin.snapshot(); body.reset().vu(all.length).raw(all); m.writeFull(body); whole = body.done(); }
        const e = new Writer(1024); writeEvents(e, c.vital.length ? [...c.vital, ...events] : events, this.sim.debug.L.size); msg.vu(e.n).raw(e.b.subarray(0, e.n)).raw(whole); c.full = false; c.skipped = 0; c.vital = [];
      } else msg.raw(tail.b.subarray(0, tail.n));
      const b = msg.done(); c.flight.push({ frame: this.frame, bytes: b.length }); c.bytes += b.length; try { c.conn.send(b); } catch { /* its close event follows */ }
    }
  }

  report() {
    const n = Math.min(this.times.n, this.times.step.length), a = Array.from({ length: n }, (_, k) => this.times.step[k] + this.times.encode[k]).sort((x, y) => x - y), s = this.sim.state, r = v => Math.round((v ?? 0) * 100) / 100;
    return { id: this.id, city: this.city, humans: this.humans, taken: this.taken, running: !!this.stop, match: this.matches, phase: s.phase, wave: s.wave, time: Math.round(s.time), tickMs: { mean: r(a.reduce((x, y) => x + y, 0) / (n || 1)), p95: r(a[Math.floor(n * 0.95)]), max: r(a[n - 1]) } };
  }
}
