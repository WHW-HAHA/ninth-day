// Browser session: looks like the local game to the renderer. Part of game.js (src/game/session.js, C-168); docs/play/net.js is the same thing on its own, for tools/net-test.mjs only.
import { createSim, buildFlow, innerDown, linesOf, Hunt, SeaFlow } from '../sim/index.js';
import { HORDE } from '../shared/constants.js';
import { layoutOf, mapId } from '../shared/layout.js';
import { Ground, follower, follow, ruinSum } from '../sim/ruin.js';
import { Model, Reader, Writer, readEvents, heed, hello, input, CLIENT, SERVER, BYE, TOKEN, STEP_MS } from './protocol.js';

const hidden = () => !!globalThis.document?.hidden;                       // nobody sees the page: another tab, another app, a locked screen
const SEND_MS = 50, IDLE_MS = 250, DEAD_MS = 5000, GIVE_UP_MS = 120e3, TOUCH_MS = 1000, SEAT_MS = 115e3, MATCH_MS = 20 * 60e3, MAX_WAIT = 150, KEEP = 'last-street-seat', now = () => performance.now();
const store = { get() { try { const s = JSON.parse(sessionStorage.getItem(KEEP)); sessionStorage.removeItem(KEEP); return s && Date.now() - s.at < (s.ms ?? SEAT_MS) ? s : null; } catch { return null; } }, set(v) { try { sessionStorage.setItem(KEEP, JSON.stringify({ ...v, at: Date.now() })); } catch { /* private window */ } } };
function defaultUrl() { const l = globalThis.location; return l && /^https?:$/.test(l.protocol) ? `${l.protocol === 'https:' ? 'wss' : 'ws'}://${l.host}/ws` : null; }

/**
 * What is left of the events that piled up while nobody looked. Shots and blasts are over, and so is most news: the state says how things stand. Kept is what the page has to be told to go on, the last
 * of each kind: a new match, the end of one, the connection, each barricade and line, who is still firing, what became of the player's own orders, one alarm. All else would go off at once.
 */
const OWN = new Set(['call', 'callOff', 'kind', 'bail', 'refused', 'denied', 'sealStop', 'offer', 'playerDown', 'playerUp']), ONCE = new Set(['match', 'net', 'dawn', 'lost', 'waveStart', 'waveEnd', 'callout']), GATE = new Set(['gateBreak', 'gateRepaired']), LINE = new Set(['lineLost', 'lineBack']);
export function lasting(list, me) {
  const key = e => ONCE.has(e.t) ? e.t : OWN.has(e.t) ? (e.slot === me ? e.t : '') : e.t === 'gatling' ? 'gatling' + e.slot : GATE.has(e.t) ? 'gate' + e.gate : LINE.has(e.t) ? 'line' + e.line : '', from = list.findLastIndex(e => e.t === 'match'), seen = new Set(), out = [];
  for (let k = list.length - 1; k >= 0; k--) { const e = list[k], q = k < from && e.t !== 'net' ? '' : key(e); if (q && !seen.has(q)) { seen.add(q); out.push(e); } } return out.reverse();
}

class Session {
  constructor({ url, name, kind, arsenal, room = null, token = null, city }) {
    const L = this.layout = layoutOf(city); Object.assign(this, { url, name, kind, arsenal, room, token, city: L.id }); this.me = -1; this.stepMs = STEP_MS; this.stateTime = 0; this.status = 'joining'; this.rtt = 0; this.lag = 0;
    this.state = createSim({ city: L.id }).state; this.ground = new Ground(L); Object.defineProperty(this.state, 'ruin', { value: follower(this.ground), configurable: true }); this.model = new Model(this.state, L); this.dark = this.state.zones.map(z => z.dark).join(); this.route = null;
    this.out = new Writer(64); this.list = []; this.queue = []; this.timer = 0; this.frame = 0; this.seq = 0; this.touched = -1e9; this.sentAt = new Float64Array(256); this.acked = -1;
    this.held = { mx: 0, mz: 0, ax: 0, az: 0, ability: false, run: false, manual: false, wide: false, hold: false, day: false }; this.taps = { ability: false, ping: 0, pick: 0, kind: null, support: null, fort: null }; this.last = ''; this.lastSend = 0; this.sendTimer = 0;
    this.early = [Infinity, Infinity]; this.earlyAt = 0; this.wait = 0; this.ready = null; this.tries = 0; this.lostAt = 0;
    this.watch = setInterval(() => { if (this.ws && now() - this.heard > DEAD_MS) this.#lost(this.ws); }, 1000);
    this.leaving = () => { if (this.token && this.status === 'live') store.set({ room: this.room, token: this.token, city: this.city }); }; globalThis.addEventListener?.('pagehide', this.leaving);
    this.look = () => { if (hidden()) this.#flush(true); else this.list = lasting(this.list, this.me); }; globalThis.document?.addEventListener('visibilitychange', this.look);
  }

  /* ---- what the renderer uses ---- */
  events() { const e = this.list; this.list = []; return e; }
  input(cmd) {
    if (!cmd || hidden()) return; const { held, taps } = this; held.mx = +cmd.mx || 0; held.mz = +cmd.mz || 0; held.ax = +cmd.ax || 0; held.az = +cmd.az || 0; held.ability = !!cmd.ability; held.run = !!cmd.run; held.manual = !!cmd.manual; held.wide = !!cmd.wide; held.hold = !!cmd.hold; held.day = !!cmd.day;
    if (cmd.ability) taps.ability = true; if (cmd.ping) taps.ping = cmd.ping; if (cmd.pick) taps.pick = cmd.pick; if (cmd.kind) taps.kind = cmd.kind; if (cmd.support) taps.support = cmd.support; if (cmd.fort) taps.fort = cmd.fort;      // a tap between two messages must not get lost
    if (this.sendTimer) return; const wait = this.lastSend + SEND_MS - now(); if (wait <= 0) this.#flush(); else this.sendTimer = setTimeout(() => { this.sendTimer = 0; this.#flush(); }, wait);
  }
  /**
   * Somebody is here: call it for whatever the player does on the page, also on the last page, the map or while he drags the picture. It is how the server knows, and it takes the seat back when the computer has it.
   * As often as you like: it speaks once a second at most, and not from a page out of sight. Leave out what the browser repeats by itself while a key stays down (event.repeat).
   */
  touch() { if (!hidden() && this.status === 'live' && now() - this.touched >= TOUCH_MS && this.#send(new Uint8Array([CLIENT.touch]))) this.touched = now(); }
  close() { if (this.status === 'closed') return; this.#send(new Uint8Array([CLIENT.leave])); this.#end(); }

  /* ---- sending ---- */
  #send(b) { const { ws } = this; if (ws?.readyState === 1) { ws.send(b); return true; } return false; }
  #flush(force = false) {
    if (this.status !== 'live') return; if (hidden()) this.#rest(); const { held, taps } = this, cmd = { ...held, ability: held.ability || taps.ability, ping: taps.ping, pick: taps.pick, kind: taps.kind, support: taps.support, fort: taps.kind ? null : taps.fort };       // the two share a place in the message: the second goes with the next one
    const same = [cmd.mx.toFixed(2), cmd.mz.toFixed(2), cmd.ax.toFixed(1), cmd.az.toFixed(1), cmd.ability, cmd.run, cmd.manual, cmd.wide, cmd.hold, cmd.day, cmd.ping, cmd.pick, cmd.kind, cmd.support && Object.values(cmd.support), cmd.fort].join(); if (same === this.last && !force) return;
    const seq = (this.seq + 1) & 255; if (!this.#send(input(this.out, seq, this.frame, cmd))) return;
    this.seq = seq; this.sentAt[seq] = this.lastSend = now(); this.last = same; taps.ability = false; taps.ping = taps.pick = 0; taps.kind = taps.support = null; if (cmd.fort) taps.fort = null;
  }

  /** Nobody at the controls: what was held down when the page went out of sight is let go of. Not while the computer drives, where any change would be taken for a sign of life. */
  #rest() { if (this.state.players[this.me]?.bot) return; const { held } = this; held.mx = held.mz = held.ax = held.az = 0; held.ability = held.run = held.manual = held.wide = held.hold = false; }

  /* ---- receiving ---- */
  open() {
    const q = (this.url.includes('?') ? '&' : '?') + 'city=' + this.city + (this.room ? '&r=' + encodeURIComponent(this.room) : ''); let ws; this.heard = now();
    try { ws = new WebSocket(this.url + q); } catch { this.#retry(); return; } this.ws = ws; ws.binaryType = 'arraybuffer';
    ws.onopen = () => ws.send(hello({ name: this.name, kind: this.kind, arsenal: this.arsenal, token: this.token && Uint8Array.from(this.token), city: this.city }));
    ws.onmessage = e => { if (this.ws === ws && typeof e.data !== 'string') this.#message(new Uint8Array(e.data)); };
    ws.onclose = ws.onerror = () => this.#lost(ws);
  }
  #message(b) {
    this.heard = now(); try {
      const i = new Reader(b), t = i.u8();
      if (t === SERVER.welcome) this.#welcome(i);
      else if (t === SERVER.bye) this.#bye(i.u8());
      else if (t === SERVER.match) this.#line(b, null);
      else if (t === SERVER.snap) {
        i.u8(); const frame = this.frame = i.u32(), seq = i.u8(); if (seq !== this.acked && this.sentAt[seq]) { this.acked = seq; const r = this.heard - this.sentAt[seq]; if (r < 1e4) this.rtt = this.rtt ? this.rtt * 0.8 + r * 0.2 : r; }
        this.#line(b, frame); if (this.heard - this.lastSend >= IDLE_MS) this.#flush(true);        // also the acknowledgement; not on a timer, because hidden tabs slow timers down
      }
    } catch (e) { this.#broken(e); }
  }
  #welcome(i) {
    this.me = i.u8(); i.u8(); this.state.seed = i.u32(); this.state.difficulty = i.f32(); this.token = Array.from(i.raw(TOKEN)); this.room = i.str(); this.queue.length = 0; this.early = [Infinity, Infinity]; this.wait = 0; this.last = ''; this.acked = -1; this.sentAt.fill(0); this.whole = false;
    const back = this.status === 'reconnecting'; this.status = 'live'; this.tries = 0; if (back) this.list.push({ t: 'net', status: 'live', slot: this.me });
  }
  /**
   * Snapshots leave the server evenly and arrive unevenly. Each is shown at its own due time: the quickest trip seen lately
   * plus as much waiting as the lateness of the last few seconds calls for (none on a clean link).
   */
  #line(b, frame) {
    let due = 0; if (frame !== null) {
      const trip = this.heard - frame * STEP_MS; if (this.heard - this.earlyAt > 8000) { this.earlyAt = this.heard; this.early = [this.early[1], Infinity]; } this.early[1] = Math.min(this.early[1], trip);
      const base = Math.min(this.early[0], this.early[1]); this.wait = Math.max(this.wait * 0.975, Math.min(MAX_WAIT, trip - base)); due = frame * STEP_MS + base + this.wait;
    }
    this.queue.push({ b, due }); this.#play();
  }
  #play() {
    const q = this.queue; if (this.timer) { clearTimeout(this.timer); this.timer = 0; }
    while (q.length && (q[0].due <= now() + 1 || q.length > 6)) { const { b, due } = q.shift(); try { this.#show(b, due); } catch (e) { this.#broken(e); } }
    if (q.length) this.timer = setTimeout(() => { this.timer = 0; this.#play(); }, q[0].due - now());
  }
  #show(b, due) {
    const i = new Reader(b), s = this.state;
    if (i.u8() === SERVER.match) { s.seed = i.u32(); s.difficulty = i.f32(); this.whole = false; this.list.push({ t: 'match', seed: s.seed }); return; }
    const f = i.u8(), full = !!(f & 1); i.u32(); const seq = i.u8(), own = { x: i.f32(), z: i.f32(), ry: i.f32(), aim: i.f32(), kills: i.f32(), stamina: i.f32() }; if (!full && !this.whole) return;
    const sum = f & 2 ? i.u32() : null, ev = i.raw(i.vu()), fell = i.raw(i.vu()), was = s.tick; this.model.read(i, full); this.whole = true; this.model.apply(s); const turned = follow(this.ground, s.tick, fell, full); if (sum !== null && sum !== (this.model.checksum() ^ ruinSum(s.ruin)) >>> 0) throw new Error('out of step with the server');
    Object.assign(s.players[this.me], own); readEvents(new Reader(ev), s.players, this.list, this.layout.size); heed(s, this.list); if (hidden() || this.list.length > 3000 || full && s.tick - was > 1000 / STEP_MS) this.list = lasting(this.list, this.me);       // unseen, or the picture after a gap: a phone that slept
    const dark = s.zones.map(z => z.dark), down = innerDown(this.layout, s.gates); if (s.lines) s.lines = linesOf(this.layout, s.gates, full ? null : s.lines); const heaps = s.posts.length ? s.posts.flatMap(o => o.cells) : null, key = dark.join() + (down ? '/' + down.join() : '') + (heaps ? '/' + s.posts.map(o => o.id).join() : ''); if (key !== this.dark || turned) { this.dark = key; this.route = buildFlow(this.ground.V, dark, this.route, down, heaps); s.field.flow = this.route.flow; s.field.flowVersion++; this.tide?.into(s.field.flow); }
    if ((this.tide ??= new SeaFlow(this.layout)).aim(s.gates) || full) { this.tide.into(s.field.flow); s.field.flowVersion++; }       // and the way of the people outside the wall
    { const h = this.hunt ??= new Hunt(this.ground.V); if (full || Math.abs(s.tick - (this.huntAt ?? -99)) >= HORDE.hunt.every) { this.huntAt = s.tick; h.update(s.players, s.gates, s.field); s.field.drift = h.drift; s.field.hunted = h.cells; s.field.driftVersion = h.version; } }       // who goes for whom: worked out here like on the server
    const t = now(); this.stateTime = t - due > STEP_MS ? t : due; if (this.sentAt[seq]) { const l = t - this.sentAt[seq]; if (seq !== this.shown && l < 1e4) this.lag = this.lag ? this.lag * 0.8 + l * 0.2 : l; this.shown = seq; }
    if (this.ready) { this.ready(this); this.ready = null; }
  }
  #broken(e) { this.error = e; this.whole = false; this.#send(new Uint8Array([CLIENT.resync])); }

  /* ---- losing and finding the server ---- */
  #bye(why) { if (why === BYE.full || (why === BYE.busy && this.room)) { this.room = this.token = null; return; } if (why === BYE.version) console.warn('Last Street: this page and the server were built from different versions; run node build.mjs and restart the server'); if (why === BYE.idle) store.set({ room: this.room, token: this.token, city: this.city, ms: MATCH_MS }); if (why !== BYE.silent && why !== BYE.busy) { this.why = why; this.#end(); } }
  #lost(ws) {
    if (this.ws !== ws) return; ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null; try { ws.close(); } catch { /* never opened */ } this.ws = null; if (this.status === 'closed') return;
    if (this.status === 'live') { this.status = 'reconnecting'; this.lostAt = now(); this.list.push({ t: 'net', status: 'reconnecting' }); } this.#retry();
  }
  #retry() {
    if (this.status === 'closed') return; if (this.status === 'reconnecting' && now() - this.lostAt > GIVE_UP_MS) { this.#end(); return; }
    this.again = setTimeout(() => this.open(), Math.min(5000, 250 * 2 ** this.tries++) * (0.8 + Math.random() * 0.4));
  }
  #end() {
    if (this.status === 'closed') return; const was = this.status; this.status = 'closed'; clearInterval(this.watch); clearTimeout(this.again); clearTimeout(this.timer); clearTimeout(this.sendTimer); globalThis.removeEventListener?.('pagehide', this.leaving); globalThis.document?.removeEventListener('visibilitychange', this.look);
    const { ws } = this; this.ws = null; if (ws) { ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null; ws.close(); } if (was !== 'joining') this.list.push({ t: 'net', status: 'closed', why: this.why }); this.ready?.(null); this.ready = null;
  }
}

/**
 * Resolves to a session shaped like the local one, or null when no server lets us in within `timeout` ms.
 * Beyond { state, me, events, input, stateTime, stepMs, close } it has: touch() (somebody is here), status 'live' | 'reconnecting' | 'closed', room,
 * rtt (ms) and lag (ms from input() to seeing its effect in `state`). Extra events: { t:'match', seed } when a new match starts
 * in the same room, { t:'net', status, why } when the connection drops, returns or is given up (why: one of BYE, if the server said so; 7: away too long, his seat is gone; connect() again leads to the same room, and what merit he had is given back while the match lasts). city: the map the page shows (without: the one useCity() chose, Block 8 in a bundle of its own).
 */
export function connect({ name = '', kind, arsenal, url = defaultUrl(), room = null, timeout = 3000, city } = {}) {
  if (!url || typeof WebSocket === 'undefined') return Promise.resolve(null);
  return new Promise(resolve => {
    const here = mapId(city) ?? layoutOf().id, old = room ? null : store.get(), seat = old && (old.city ?? 'block8') === here ? old : null, s = new Session({ url, name, kind, arsenal, city: here, room: room ?? seat?.room ?? null, token: seat?.token ?? null });
    const t = setTimeout(() => { if (s.ready) { s.ready = null; s.close(); resolve(null); } }, timeout); s.ready = v => { clearTimeout(t); resolve(v); }; s.open();
  });
}
// The switch: a page that has said `window.LastStreetNet = null` before game.js plays on its own (the test ground, tools/serve.mjs). Only an unset name is filled in: `??=` would undo their null.
if (typeof window !== 'undefined' && window.LastStreetNet === undefined) window.LastStreetNet = { connect };
