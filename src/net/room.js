// One room: one match after another, 30 slots, bots in every slot no human holds.
// Knows nothing about sockets. A connection is { send(Uint8Array), close(reason), onmessage(Uint8Array), onclose() }.
import { createSim } from '../sim/index.js';
import { layoutOf } from '../shared/layout.js';
import { PLAYERS, MUSTER } from '../shared/constants.js';
import { ruinSum, NOTHING } from '../sim/ruin.js';
import { Model, Reader, Writer, writeEvents, isEffect, readHello, readInput, CLIENT, SERVER, BYE, versionOf, TOKEN, STEP_MS } from './protocol.js';

const SEC = Math.round(1000 / STEP_MS);                                // steps per second; every duration here is in steps
export const GRACE = 120 * SEC, RESTART = 20 * SEC, SILENT = 10 * SEC, HELLO_WAIT = 5 * SEC, CHECK = 5 * SEC, IDLE = 45 * SEC, EARLY = MUSTER.idle * SEC, CALM = 60 * SEC, HOLD = 90 * SEC, YIELD = 120 * SEC, EVICT = 600 * SEC, MAX_FAULTS = 3;       // a room that breaks down again and again, never a minute apart, is closed the time after MAX_FAULTS
const BUDGET = 1750;                                                   // bytes per frame to one client, overhead left out: 17.5 KB/s
const MAX_LAG = 2.5 * SEC, MAX_FLIGHT = 40e3;                          // a client this far behind gets nothing until it has caught up
const RATE = 3, BURST = 60, MAX_STRIKES = 400, MAX_MESSAGE = 160;      // inputs per step, saved-up inputs, tolerated excess, bytes
const SLOW = 200;                                                      // ms: a step that takes longer than two should is written down, for on one machine all rooms wait for it
const hex = a => Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
const random = n => crypto.getRandomValues(new Uint8Array(n)), newSeed = () => new DataView(random(4).buffer).getUint32(0);

/** Calls fn at a steady rate without drift; after a long stall it carries on instead of rushing to catch up. */
export function every(ms, fn) {
  let due = performance.now() + ms, timer = 0, live = true;
  const go = () => { if (!live) return; const now = performance.now(); if (now - due > ms * 5) due = now; due += ms; fn(); if (live) timer = setTimeout(go, Math.max(0, due - performance.now())); };
  timer = setTimeout(go, ms); return () => { live = false; clearTimeout(timer); };
}

/**
 * Which of these rooms somebody who wants to play in `city` (a full map id) goes to: the one he was in, even when it is full, for the seat may be his own;
 * else (once people can come as a group: the one his friends are in) one with a free seat, those with people in it first and of them the fullest; else a full one where somebody has been away long enough to give up his (#yield);
 * else undefined: open a new one. rooms: anything with { id, city, taken, humans, spare }.
 */
export function pickRoom(rooms, city, asked) {
  const free = r => r.taken < PLAYERS; let best; for (const r of rooms) { if (r.city !== city) continue; if (r.id === asked) return r; if (r.taken - (r.spare ?? 0) < PLAYERS && (!best || free(r) - free(best) || (r.humans > 0) - (best.humans > 0) || r.taken - best.taken) > 0) best = r; } return best;
}

export class Room {
  /**
   * city: which map, for as long as the room lives (shared/layout.js); a page that shows another one is turned away. auto: run on own timer while somebody is here (tests step by hand). onchange(room): a seat was taken or freed.
   * idle: steps without a sign of life after which the computer plays a seat (during the muster EARLY is enough); spare: after which it can be given to somebody else if there is no other; evict: after which he is sent away. day: is this match played by day (GDD, GD-012); the same for everybody, and for the next match too unless nextDay is set.
   * onfail(room): it broke down once too often and is closed, everybody was sent away; the owner must forget it. log(text): where a breakdown is written down.
   * onidle(room): the last seat went free and the clock stopped; the match is kept in memory until the owner drops the room.
   */
  constructor({ id = hex(random(4)), seed, difficulty = 1, botSkill, auto = true, restart = RESTART, grace = GRACE, idle = IDLE, spare = YIELD, evict = EVICT, day = false, onchange, onidle, onfail, log = console.error, city } = {}) {
    this.layout = layoutOf(city); Object.assign(this, { city: this.layout.id, id, difficulty, botSkill, auto, restartAfter: restart, grace, idleAfter: idle, spareAfter: spare, evictAfter: evict, nextDay: !!day, onchange, onidle, onfail, log, faults: 0, broken: 0, faultAt: 0, noted: -CALM, slowAt: -CALM });
    this.now = 0; this.frame = 0; this.matches = 0; this.seats = new Array(PLAYERS).fill(null); this.greeting = new Set(); this.clients = new Set(); this.kept = new Map(); this.stop = null;
    this.body = new Writer(16384); this.msg = new Writer(16384); this.ev = new Writer(4096); this.times = { step: new Float32Array(600), encode: new Float32Array(600), n: 0 };
    this.begin(seed);
  }
  begin(seed = newSeed()) {
    this.seed = seed >>> 0; this.day = !!this.nextDay; this.sim = createSim({ seed: this.seed, players: PLAYERS, city: this.city, day: this.day, difficulty: this.difficulty, ...(this.botSkill === undefined ? {} : { botSkill: this.botSkill }) });
    this.model = new Model(this.sim.state, this.layout); this.model.capture(this.sim.state, true); this.ended = 0; this.began = this.now; this.matches++; this.kept.clear();
    this.seats.forEach((s, slot) => { if (!s) return; s.purse = 0; if (s.away) this.#mark(s, slot); else this.sim.join(slot, { name: s.name, arsenal: s.arsenal }); });       // a new match: everybody on foot again, nobody keeps a unit or merit
    for (const c of this.clients) { c.full = true; c.vital = []; this.#tell(c.conn, new Writer(16).u8(SERVER.match).u32(this.seed).f32(this.difficulty).u8(this.day ? 1 : 0).done()); }
  }

  /* ---- when something goes wrong in here ---- */
  #note(what, e) { try { this.log(`${new Date().toISOString()} ${what} ${JSON.stringify({ room: this.id, city: this.city, seed: this.seed, match: this.matches, step: this.sim.state.tick, people: this.humans, faults: this.faults })} ${e?.stack ?? e}`); } catch { /* writing it down must not make it worse */ } }
  /** An error in the rules or in here costs this room its match and nobody else anything: write it down, start a new match with other lots, same people in the same seats. Pages take it for the next match. */
  #broke(e) {
    this.faults = this.broken && this.now - this.faultAt <= CALM ? this.faults + 1 : 1; this.faultAt = this.now; this.broken++; this.#note('room broke down', e);
    if (this.faults <= MAX_FAULTS) try { this.begin(); return; } catch (e) { this.#note('no new match either', e); }
    this.close(); this.onfail?.(this);
  }
  #safe(fn) { try { fn(); } catch (e) { this.#broke(e); } }
  #tell(conn, b) { try { conn.send(b); } catch { /* its close event follows */ } }

  /* ---- who is here ---- */
  get humans() { return this.clients.size; }
  /** Seats spoken for: playing, about to say hello, or kept for somebody who dropped out. */
  get taken() { let n = this.greeting.size; for (const s of this.seats) if (s) n++; return n; }
  get free() { return PLAYERS - this.taken; }
  /** Seats whose owner is connected and has given no sign of life for so long that the computer plays them. */
  get away() { let n = 0; for (const s of this.seats) if (s?.client && s.away) n++; return n; }

  /** Of the seats taken, those that would be given to somebody else if there were no other. */
  get spare() { let n = 0; for (const s of this.seats) if (this.#idle(s)) n++; return n; }

  attach(conn) {
    const wait = { conn, until: this.now + HELLO_WAIT }; this.greeting.add(wait);
    conn.onclose = () => { this.greeting.delete(wait); this.#changed(); };       // whatever arrives from outside must not throw at whoever holds the socket: there it would end the process, and every room
    conn.onmessage = b => {
      let h; try { const i = new Reader(b); if (b.length > MAX_MESSAGE || i.u8() !== CLIENT.hello) throw 0; h = readHello(i); } catch { this.greeting.delete(wait); this.#bye(conn, BYE.abuse); this.#changed(); return; }
      this.greeting.delete(wait); if (h.version !== versionOf(this.city)) this.#bye(conn, BYE.version); else try { this.#seat(conn, h); } catch (e) { this.#bye(conn, BYE.busy); this.#broke(e); } this.#changed();
    };
    this.#wake();
  }
  /* The computer plays a seat that is still somebody's: he dropped out for a moment, or he is there and does nothing. Name, equipment, unit and merit stay his. */
  #mark(seat, slot) { this.sim.leave(slot, seat); if (seat.name) this.sim.state.players[slot].name = seat.name; }       // never p.arsenal by hand: what is on board has to be converted with it (coat in sim.js, C-326)
  #lend(seat, slot) { if (seat.away) return; const p = this.sim.state.players[slot]; seat.away = true; this.#mark(seat, slot); seat.purse = p.merit; p.merit = 0; }       // his merit is put aside: the computer spends only what it earns meanwhile
  #back(seat, slot) { if (!seat.away) return; seat.away = false; this.sim.join(slot, seat); this.#pay(seat, slot); }
  #pay(seat, slot) { this.sim.state.players[slot].merit += seat.purse; seat.purse = 0; }
  #free(slot) { const s = this.seats[slot]; this.seats[slot] = null; this.#pay(s, slot); this.sim.leave(slot); }
  /**
   * Is this command a sign of life. The page says so itself when anybody does anything there (CLIENT.touch); an order is one too. The page repeats its last command four times a second whether or not anybody is
   * there, so a difference counts: a tap, a key, a stick. Not what a mouse points at, which moves because the camera does. Walking counts while it goes on, for ninety seconds after the last other sign: a key can
   * be weighed down. A page that goes out of sight lets go of everything (client.js, #rest). In a seat the computer plays it takes something new.
   */
  #heed(c, cmd) {
    const { seat } = c;
    const keys = [cmd.mx, cmd.mz, cmd.ability, cmd.run, cmd.manual, cmd.wide, cmd.hold].join(), tap = cmd.ping || cmd.pick || cmd.kind || cmd.support || cmd.fort, stick = cmd.wide && (cmd.ax !== seat.ax || cmd.az !== seat.az);
    if (tap || stick || keys !== seat.keys) this.#here(c); else if (!seat.away && (cmd.mx || cmd.mz) && this.now - seat.fresh <= HOLD) seat.touched = this.now; Object.assign(seat, { keys, ax: cmd.ax, az: cmd.az });
  }
  /** Somebody is there. */
  #here(c) { const { seat } = c; seat.touched = seat.fresh = this.now; if (seat.away) { this.#back(seat, c.slot); this.#changed(); } }
  #bye(conn, why) { conn.onmessage = conn.onclose = () => {}; this.#tell(conn, new Uint8Array([SERVER.bye, why])); conn.close(why); }
  #seat(conn, { name, token, arsenal }) {
    const key = token && hex(token); let slot = key ? this.seats.findIndex(s => s?.key === key) : -1, resumed = slot >= 0, seat = this.seats[slot];
    if (resumed) { if (seat.client) { this.#bye(seat.client.conn, BYE.replaced); this.clients.delete(seat.client); } if (name) seat.name = name; seat.arsenal = arsenal; }
    else { slot = this.#pickSlot(); if (slot < 0) slot = this.#yield(); if (slot < 0) { this.#bye(conn, BYE.full); return; } seat = this.seats[slot] = { key: hex(random(TOKEN)), name, arsenal, client: null, until: 0, away: false, purse: 0, touched: this.now, fresh: this.now, keys: '', ax: 0, az: 0 }; this.sim.join(slot, seat); this.#repay(key, slot); }
    const c = { conn, slot, seat, full: true, ack: 0, seq: 0, heard: this.now, allow: BURST, strikes: 0, flight: [], bytes: 0, vital: [], skipped: 0 };
    seat.client = c; seat.until = 0; this.clients.add(c); if (!this.#quiet(seat)) this.#back(seat, slot); else this.#mark(seat, slot);       // the unit and the merit are the seat's, whoever sits in it; a page that comes back by itself is no sign of life
    conn.onmessage = b => this.#message(c, b); conn.onclose = () => this.#safe(() => this.#drop(c, this.grace));
    this.#tell(conn, new Writer(96).u8(SERVER.welcome).u8(slot).u8(resumed ? 1 : 0).u32(this.seed).f32(this.difficulty).raw(Uint8Array.from(seat.key.match(/../g), x => parseInt(x, 16))).str(this.id).u8(this.day ? 1 : 0).done());
  }
  /** A bot's seat at the gate with the fewest humans; there, one that is on its feet, and on foot rather than in a heavy unit. What the page asks for in its hello does not count: heavy units are earned. */
  #pickSlot() {
    const P = this.sim.state.players, crowd = new Array(this.layout.GATES.length).fill(0); this.seats.forEach((s, i) => { if (s) crowd[P[i].gate]++; });
    let best = -1, at = Infinity; for (let i = 0; i < P.length; i++) { if (this.seats[i]) continue; const v = crowd[P[i].gate] * 10 + (P[i].kind !== 'wick' || P[i].call ? 20 : 0) + (P[i].down ? 3 : 0) + Math.random(); if (v < at) { at = v; best = i; } } return best;
  }
  #drop(c, grace) {
    if (!this.clients.delete(c)) return; c.conn.onmessage = c.conn.onclose = () => {}; c.seat.client = null;
    if (grace > 0) { this.#lend(c.seat, c.slot); c.seat.until = this.now + grace; } else this.#free(c.slot); this.#changed();
  }
  #changed() { this.onchange?.(this); }

  /* ---- a seat nobody plays is not kept for ever (TECH-017; the rule: GD-029) ---- */
  /** Away for ten minutes: sent away, and the page does not come back by itself. When the last one goes, the clock stops. */
  #evict(c) { if (this.now - c.seat.touched <= this.evictAfter) return false; this.#vacate(c.slot); this.#changed(); return true; }
  /** Time for the computer to play this seat. In the muster it is sooner: everybody starts in the middle, and the computer has to walk to the gate from there before the first wave does. Those seconds count from the start of the match at the earliest: nobody loses his seat for having read the results. */
  #quiet(s) { return this.now - s.touched > this.idleAfter || (this.sim.state.phase === 'muster' && this.now - Math.max(s.touched, this.began) > EARLY); }
  /** Two minutes without a sign of life, connected or not. */
  #idle(s) { return !!s?.away && this.now - s.touched > this.spareAfter; }
  /** All thirty seats are somebody's: the one who has been away longest, and long enough, makes way. Gives the seat, or -1. */
  #yield() {
    let slot = -1; this.seats.forEach((s, i) => { if (this.#idle(s) && (slot < 0 || s.touched < this.seats[slot].touched)) slot = i; });
    if (slot >= 0) this.#vacate(slot); return slot;
  }
  /** His merit does not stay with the seat: it is kept under his token until the match ends, and is his again on whatever seat he gets in this room (#repay). The unit, and what the computer has earned, go to whoever is next. */
  #vacate(slot) {
    const s = this.seats[slot], c = s.client; if (s.purse > 0) this.kept.set(s.key, s.purse); s.purse = 0; if (c) { this.#bye(c.conn, BYE.idle); this.clients.delete(c); s.client = null; } this.#free(slot);
  }
  #repay(key, slot) { const n = this.kept.get(key); if (!n) return; this.kept.delete(key); this.sim.state.players[slot].merit += n; }

  /* ---- what clients say ---- */
  #strike(c, n) { c.strikes += n; if (c.strikes > MAX_STRIKES) { this.#bye(c.conn, BYE.abuse); this.#drop(c, 0); } }
  #message(c, b) {
    if (c.allow < 1 || b.length > MAX_MESSAGE) { this.#safe(() => this.#strike(c, b.length > MAX_MESSAGE ? 50 : 1)); return; }
    c.allow--; c.heard = this.now;
    let what, said; try { const i = new Reader(b); what = i.u8(); if (what === CLIENT.input) said = readInput(i); } catch { what = -1; }
    switch (what) {
      case CLIENT.input: this.#command(c, said); break;
      case CLIENT.touch: this.#order(() => this.#here(c)); break;
      case CLIENT.resync: if (this.now > (c.resync ?? 0)) { c.resync = this.now + SEC; c.full = true; } break;
      case CLIENT.leave: this.#safe(() => this.#drop(c, 0)); c.conn.close(0); break;
      default: this.#safe(() => this.#strike(c, 10));
    }
  }
  /** A command the rules choke on is written down and left out: it must not cost the others their match, nor him his seat. */
  #command(c, { seq, ack, cmd }) {
    c.seq = seq; this.#acked(c, ack); this.#order(() => { this.#heed(c, cmd); this.sim.input(c.slot, cmd); });
  }
  #order(fn) {
    try { fn(); } catch (e) { if (this.now - this.noted >= CALM) { this.noted = this.now; this.#note('command refused', e); } }
  }
  #acked(c, ack) { const k = c.flight.findIndex(f => (f.frame & 65535) === ack); if (k >= 0) for (const f of c.flight.splice(0, k + 1)) c.bytes -= f.bytes; }

  /* ---- the clock ---- */
  #wake() { if (this.auto && !this.stop) this.stop = every(STEP_MS, () => this.step()); }
  close() { this.stop?.(); this.stop = null; for (const w of this.greeting) this.#bye(w.conn, BYE.busy); this.greeting.clear(); for (const c of [...this.clients]) { this.#bye(c.conn, BYE.busy); try { this.#drop(c, 0); } catch { /* it is being closed because something is broken */ } } this.seats.fill(null); }
  /** Runs the match ahead without telling anyone; for tests and benchmarks. */
  skip(steps) { for (let k = 0; k < steps && !this.ended; k++) { this.sim.step(); this.sim.drainEvents(); this.#watchEnd(); } this.model.capture(this.sim.state, true); this.model.settle(); for (const c of this.clients) c.full = true; }
  #watchEnd() { const { phase } = this.sim.state; if (!this.ended && (phase === 'dawn' || phase === 'lost')) this.ended = this.now + 1; }

  step() { this.#safe(() => this.#step()); }
  #step() {
    const t0 = performance.now(); this.now++; this.frame++;
    if (this.ended && this.now >= this.ended + this.restartAfter) this.begin();
    for (const w of this.greeting) if (this.now > w.until) { this.greeting.delete(w); this.#bye(w.conn, BYE.silent); this.#changed(); }
    for (const c of [...this.clients]) { c.allow = Math.min(BURST, c.allow + RATE); if (c.strikes > 0) c.strikes--; if (this.#evict(c)) continue;
      if (!c.seat.away && this.#quiet(c.seat)) { this.#lend(c.seat, c.slot); this.#changed(); }
      if (this.now - c.heard === SEC) this.sim.input(c.slot, {}); if (this.now - c.heard > SILENT) { this.#bye(c.conn, BYE.silent); this.#drop(c, this.grace); }      // no word for a second: stop driving into walls
    }
    this.seats.forEach((s, i) => { if (s && !s.client && this.now > s.until) { this.#free(i); this.#changed(); } });
    if (!this.taken) { this.stop?.(); this.stop = null; this.onidle?.(this); return; }
    this.sim.step(); this.#watchEnd(); const t1 = performance.now(); this.#broadcast(this.sim.drainEvents()); const t2 = performance.now();
    const T = this.times, k = T.n++ % T.step.length; T.step[k] = t1 - t0; T.encode[k] = t2 - t1;
    if (t2 - t0 > SLOW && this.now - this.slowAt >= CALM) { this.slowAt = this.now; this.#note('slow step', `${Math.round(t2 - t0)} ms (rules ${Math.round(t1 - t0)}, sending ${Math.round(t2 - t1)})`); }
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
      const b = msg.done(); c.flight.push({ frame: this.frame, bytes: b.length }); c.bytes += b.length; this.#tell(c.conn, b);
    }
  }

  report() {
    const n = Math.min(this.times.n, this.times.step.length), a = Array.from({ length: n }, (_, k) => this.times.step[k] + this.times.encode[k]).sort((x, y) => x - y), s = this.sim.state, r = v => Math.round((v ?? 0) * 100) / 100;
    return { id: this.id, city: this.city, humans: this.humans, taken: this.taken, away: this.away, spare: this.spare, day: this.day, broken: this.broken, running: !!this.stop, match: this.matches, phase: s.phase, wave: s.wave, time: Math.round(s.time), tickMs: { mean: r(a.reduce((x, y) => x + y, 0) / (n || 1)), p95: r(a[Math.floor(n * 0.95)]), max: r(a[n - 1]) } };
  }
}
