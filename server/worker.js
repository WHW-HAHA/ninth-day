// The same rooms on Cloudflare: one Durable Object per room, one lobby object that knows which rooms have a seat.
// Which room is decided like in node.mjs: by city (?city=, the id of a map), see pickRoom in room.js.
// The page is served from static assets (see wrangler.toml); only /ws and /stats reach this code.
import { DurableObject } from 'cloudflare:workers';
import { Room, pickRoom } from '../src/net/room.js';
import { BYE, SERVER } from '../src/net/protocol.js';
import { mapId } from '../src/shared/layout.js';

const STALE = 40e3, REPORT = 15e3, MAX_ROOMS = 40, IP_CAP = 8, TRIES = 20, WINDOW = 60e3, HOME = 'block8', TEXT = new Uint8Array(0), json = o => new Response(JSON.stringify(o, null, 1), { headers: { 'content-type': 'application/json' } });
const lobby = env => env.LOBBY.get(env.LOBBY.idFromName('lobby'));
function refuse(why) { const [client, server] = Object.values(new WebSocketPair()); server.accept(); server.send(new Uint8Array([SERVER.bye, why])); server.close(4000 + why); return new Response(null, { status: 101, webSocket: client }); }

export default {
  async fetch(req, env) {
    const url = new URL(req.url); if (url.pathname === '/stats') return json(await lobby(env).stats());
    if (url.pathname !== '/ws') return env.ASSETS.fetch(req);
    if (req.headers.get('upgrade')?.toLowerCase() !== 'websocket') return new Response('websocket only', { status: 426 });
    const city = mapId(url.searchParams.get('city') ?? HOME); if (!city) return refuse(BYE.version);       // a city we have never heard of: that page was built from something else
    const id = await lobby(env).assign(city, url.searchParams.get('r'), req.headers.get('cf-connecting-ip') ?? '?'); if (!id) return refuse(BYE.busy);
    return env.ROOM.get(env.ROOM.idFromName(id)).fetch(new Request(`https://room/?id=${id}&city=${city}`, req));
  },
};

/** Written down as well as kept in memory: an object nobody asks for ten seconds is put to sleep and forgets, and the next to come would get a room of his own beside the one with people in it. */
export class Lobby extends DurableObject {
  rooms = new Map();
  constructor(ctx, env) { super(ctx, env); ctx.blockConcurrencyWhile(async () => { this.rooms = new Map(await ctx.storage.get('rooms')); }); }
  saved = 0; tries = new Map();                                          // address -> when it was given a room. Not written down: after a nap everybody starts afresh, which lets through a few more and costs nothing
  #save() { this.saved = Date.now(); this.ctx.storage.put('rooms', [...this.rooms]); }
  #sweep() { const now = Date.now(); for (const [id, r] of this.rooms) if (now - r.at > STALE) this.rooms.delete(id); }
  /** TRIES a minute from one address, all rooms together. Room by room there is a limit too (IP_CAP), but whoever is refused there has been counted here as a taken seat, and enough of those open room after room. */
  #often(ip) { const now = Date.now(); for (const [k, l] of this.tries) if (now - l.at(-1) >= WINDOW) this.tries.delete(k); const l = (this.tries.get(ip) ?? []).filter(t => now - t < WINDOW); if (l.length >= TRIES) return true; l.push(now); this.tries.set(ip, l); return false; }
  /** city: the full id of a map. asked: the room somebody was in before, if any. ip: where he calls from. Null: not now. */
  assign(city, asked, ip) {
    if (this.#often(ip)) return null; this.#sweep(); let best = pickRoom(this.rooms.values(), city, asked); if (best && best.id === asked) return asked;
    if (!best) { if (this.rooms.size >= MAX_ROOMS) return null; const id = Array.from(crypto.getRandomValues(new Uint8Array(4)), b => b.toString(16).padStart(2, '0')).join(''); this.rooms.set(id, best = { id, city, humans: 0, taken: 0, at: Date.now() }); }
    best.taken++; best.humans++; this.#save(); return best.id;                                      // counted at once, so a rush does not overfill one room; the room's report corrects it
  }
  /** One write, all rooms in it: when somebody came or went, and else four times a minute at most, however many rooms report. */
  report(r) {
    const old = this.rooms.get(r.id), same = !!r.taken === !!old && r.taken === (old?.taken ?? 0) && r.humans === (old?.humans ?? 0); if (r.taken) this.rooms.set(r.id, { ...r, at: Date.now() }); else this.rooms.delete(r.id);
    if (!same || r.taken && Date.now() - this.saved >= REPORT - 1000) this.#save();
  }
  stats() { this.#sweep(); const list = [...this.rooms.values()]; return { rooms: list.length, humans: list.reduce((n, r) => n + (r.humans ?? 0), 0), list }; }
}

/** Ticks on a timer while somebody is in the room. Timers and open sockets keep the object alive; with neither it is evicted, and the match with it. */
export class RoomObject extends DurableObject {
  room = null; perIp = new Map(); told = 0;
  #tell(now = false) { if (!this.room || (!now && Date.now() - this.told < REPORT)) return; this.told = Date.now(); let r; try { r = this.room.report(); } catch (e) { console.error('no report', this.room.id, e); return; } this.ctx.waitUntil(lobby(this.env).report(r).catch(() => {})); }
  async fetch(req) {
    const { id, city } = Object.fromEntries(new URL(req.url).searchParams), ip = req.headers.get('cf-connecting-ip') ?? '?'; if ((this.perIp.get(ip) ?? 0) >= IP_CAP) return refuse(BYE.busy);
    // Nothing is laid out beforehand here as in node.mjs: every room is an object of its own and knows its city only now, what runs when this file is loaded has a short limit of its own, and the lobby would pay for all three cities as well. The first to come waits, nobody else
    this.room ??= new Room({ id, city, onchange: () => this.#tell(true), onidle: () => { this.#tell(true); clearInterval(this.beat); this.beat = null; this.room = null; }, onfail: () => { this.#tell(true); clearInterval(this.beat); this.beat = null; this.room = null; } });
    this.beat ??= setInterval(() => this.#tell(), REPORT);
    const [client, ws] = Object.values(new WebSocketPair()); try { ws.binaryType = 'arraybuffer'; } catch { /* older runtimes know nothing else */ } ws.accept();
    let open = true; this.perIp.set(ip, (this.perIp.get(ip) ?? 0) + 1); const gone = () => { if (!open) return; open = false; const n = this.perIp.get(ip) - 1; if (n > 0) this.perIp.set(ip, n); else this.perIp.delete(ip); conn.onclose(); };
    const conn = { send: b => { if (open) ws.send(b); }, close: why => { try { ws.close(why ? 4000 + why : 1000); } catch { /* closed already */ } gone(); }, onmessage() {}, onclose() {} };
    ws.addEventListener('message', e => conn.onmessage(typeof e.data === 'string' ? TEXT : new Uint8Array(e.data))); ws.addEventListener('close', () => { try { ws.close(); } catch { /* fine */ } gone(); }); ws.addEventListener('error', gone);
    this.room.attach(conn); return new Response(null, { status: 101, webSocket: client });
  }
}
