// Game server for one machine: page over http, matches over WebSocket on the same port.
// node server/node.mjs      PORT=8080 HOST=0.0.0.0 MAX_ROOMS=20 IP_CAP=8 TRUST_PROXY=1 (behind a reverse proxy)
import { createServer } from 'node:http';
import { readFile, readdir, realpath, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gzip } from 'node:zlib';
import { promisify } from 'node:util';
import { extname, join, relative, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { Room, pickRoom } from '../src/net/room.js';
import { BYE, SERVER, versionOf } from '../src/net/protocol.js';
import { MAP_IDS, mapId } from '../src/shared/layout.js';

const PLAY = fileURLToPath(new URL('../docs/play/', import.meta.url)), KEEP_IDLE = 60e3, HOME = 'block8';       // HOME: where a page goes that names no city
const PACK = new Set(['.html', '.js', '.css', '.json', '.svg']), pack = promisify(gzip), LOOSE = 'draft';       // what is worth packing; and the folder of review pictures, of which only the ones asked for are looked at
const TEXT = new Uint8Array(0);                                         // nobody who plays sends text; the room counts it as junk
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };

export async function serve({ port = 8080, host = '0.0.0.0', root = PLAY, maxRooms = 20, ipCap = 8, trustProxy = false, keepIdle = KEEP_IDLE, warm = false, room: roomOptions = {} } = {}) {
  const rooms = new Map(), perIp = new Map(), started = Date.now(); root = resolve(root);
  function openRoom(city = roomOptions.city) {
    const r = new Room({ ...roomOptions, city, onidle: () => { r.idle = setTimeout(() => rooms.delete(r.id), keepIdle); r.idle.unref(); }, onfail: () => rooms.delete(r.id) }); rooms.set(r.id, r); return r;
  }
  /** A room in that city (pickRoom in room.js), else a new one. With no more rooms allowed, one that everybody has left, in another city, makes way. */
  function findRoom(id, city) {
    const r = pickRoom(rooms.values(), city, id); if (r) return r;
    if (rooms.size >= maxRooms) { const old = [...rooms.values()].find(o => !o.taken); if (!old) return null; clearTimeout(old.idle); old.close(); rooms.delete(old.id); } return openRoom(city);
  }

  // Files: packed once and kept that way, and a page that has a file already is told so. Packing happens beside the clock of the matches, not in it. A file that has changed since is looked at again.
  const files = new Map();       // by the name on the disk (realpath): Windows opens Game.js and GAME.JS as well, and each would be packed and kept again
  function look(file, s) {
    const old = files.get(file); if (old && old.at === s.mtimeMs && old.size === s.size) return old.made;
    const made = (async () => { if (!PACK.has(extname(file).toLowerCase())) return { tag: `W/"${s.size.toString(36)}-${Math.round(s.mtimeMs).toString(36)}"` }; const raw = await readFile(file), z = await pack(raw, { level: 9 }); return { tag: `W/"${createHash('sha1').update(raw).digest('base64url')}"`, z: z.length < raw.length ? z : null }; })();
    files.set(file, { at: s.mtimeMs, size: s.size, made }); made.catch(() => files.delete(file)); return made;
  }
  async function give(req, res, file) {
    file = await realpath(file); const s = await stat(file); if (!s.isFile()) throw 0; const { tag, z } = await look(file, s), head = { 'content-type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff', etag: tag, ...(z ? { vary: 'accept-encoding' } : {}) };
    if ((req.headers['if-none-match'] ?? '').split(',').some(t => t.trim() === tag || t.trim() === '*')) { res.writeHead(304, head); res.end(); return; }
    const small = z && /\bgzip\b(?!\s*;\s*q=0(\.0*)?\s*(,|$))/.test(req.headers['accept-encoding'] ?? ''), body = small ? z : await readFile(file); res.writeHead(200, { ...head, 'content-length': body.length, ...(small ? { 'content-encoding': 'gzip' } : {}) }); res.end(req.method === 'HEAD' ? undefined : body);
  }
  if (warm) {
    for (const e of await readdir(root, { recursive: true, withFileTypes: true })) { const file = join(e.parentPath, e.name); if (e.isFile() && PACK.has(extname(file).toLowerCase()) && relative(root, file).split(sep)[0] !== LOOSE) { const real = await realpath(file); await look(real, await stat(real)); } }
    for (const city of MAP_IDS) { new Room({ city, auto: false }); versionOf(city); }      // the first match in a city takes a second or two to lay out (streets, houses, the land of the sea outside the wall), and everybody already playing would stand still for it
  }

  const http = createServer((req, res) => { answer(req, res).catch(e => { console.error('request failed', req.method, String(req.url).slice(0, 200), e); if (res.headersSent) res.destroy(); else { res.writeHead(500, { 'content-type': 'text/plain', 'cache-control': 'no-cache' }); res.end('something is wrong here'); } }); });       // whatever goes wrong in answering one must not end the process, and every match with it
  async function answer(req, res) {
    const send = (code, type, body) => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' }); res.end(req.method === 'HEAD' ? undefined : body); };
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(405, 'text/plain', 'no');
    let path; try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return send(400, 'text/plain', 'bad path'); }
    if (path === '/stats') { const list = [...rooms.values()].map(r => { try { return r.report(); } catch (e) { console.error('no report', r.id, e); return { id: r.id, error: true }; } }); return send(200, 'application/json', JSON.stringify({ uptime: Math.round((Date.now() - started) / 1000), rooms: list.length, humans: list.reduce((n, r) => n + (r.humans ?? 0), 0), list }, null, 1)); }
    const file = normalize(join(root, path.endsWith('/') ? path + 'index.html' : path)); if (!file.startsWith(root + sep) || path.includes('\0')) return send(403, 'text/plain', 'no');
    try { await give(req, res, file); } catch { if (!res.headersSent) send(404, 'text/plain', 'not here'); }
  }

  const wss = new WebSocketServer({ noServer: true, maxPayload: 1024, perMessageDeflate: false });       // messages are already packed
  http.on('upgrade', (req, socket, head) => {
    socket.on('error', () => {}); const no = line => { socket.end(`HTTP/1.1 ${line}\r\nconnection: close\r\n\r\n`); }; let url; try { url = new URL(req.url, 'http://x'); } catch { return no('400 Bad Request'); } const ip = (trustProxy && req.headers['x-forwarded-for']?.split(',').pop().trim()) || req.socket.remoteAddress;
    if (url.pathname !== '/ws') return no('404 Not Found'); if ((perIp.get(ip) ?? 0) >= ipCap) return no('429 Too Many Requests');
    perIp.set(ip, (perIp.get(ip) ?? 0) + 1); socket.once('close', () => { const n = perIp.get(ip) - 1; if (n > 0) perIp.set(ip, n); else perIp.delete(ip); }); socket.setNoDelay(true);
    wss.handleUpgrade(req, socket, head, ws => {
      const city = mapId(url.searchParams.get('city') ?? HOME), why = !city ? BYE.version : BYE.busy; let r = null; try { r = city && findRoom(url.searchParams.get('r'), city); } catch (e) { console.error('no room could be made', city, e); } ws.on('error', () => {});       // a city we have never heard of: that page was built from something else
      if (!r) { ws.send(new Uint8Array([SERVER.bye, why])); ws.close(4000 + why); setTimeout(() => ws.terminate(), 2000).unref(); return; }
      clearTimeout(r.idle); const conn = { send: b => { if (ws.readyState === 1) ws.send(b); }, close: why => { ws.close(why ? 4000 + why : 1000); setTimeout(() => ws.terminate(), 2000).unref(); }, onmessage() {}, onclose() {} };
      ws.on('message', (d, binary) => conn.onmessage(binary ? new Uint8Array(d.buffer, d.byteOffset, d.length) : TEXT)); ws.on('close', () => conn.onclose()); r.attach(conn);
    });
  });
  await new Promise((ok, bad) => { http.once('error', bad); http.listen(port, host, ok); });
  return { port: http.address().port, rooms, files, http, openRoom, async close() { for (const r of rooms.values()) { clearTimeout(r.idle); r.close(); } for (const ws of wss.clients) ws.terminate(); http.closeAllConnections(); await new Promise(ok => http.close(ok)); } };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const e = process.env, s = await serve({ port: +(e.PORT ?? 8080), host: e.HOST ?? '0.0.0.0', maxRooms: +(e.MAX_ROOMS ?? 20), ipCap: +(e.IP_CAP ?? 8), trustProxy: e.TRUST_PROXY === '1', warm: true });
  console.log(`THE NINTH DAY on http://localhost:${s.port}/   (stats at /stats)`); for (const sig of ['SIGINT', 'SIGTERM']) process.once(sig, () => s.close().then(() => process.exit(0)));
}
