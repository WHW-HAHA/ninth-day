// Game server for one machine: page over http, matches over WebSocket on the same port.
// node server/node.mjs      PORT=8080 HOST=0.0.0.0 MAX_ROOMS=20 IP_CAP=8 TRUST_PROXY=1 (behind a reverse proxy)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { Room } from '../src/net/room.js';
import { BYE, SERVER } from '../src/net/protocol.js';
import { mapId } from '../src/shared/layout.js';

const PLAY = fileURLToPath(new URL('../docs/play/', import.meta.url)), KEEP_IDLE = 60e3;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg' };

export async function serve({ port = 8080, host = '0.0.0.0', root = PLAY, maxRooms = 20, ipCap = 8, trustProxy = false, room: roomOptions = {} } = {}) {
  const rooms = new Map(), perIp = new Map(), started = Date.now(); root = resolve(root);
  function openRoom(city = roomOptions.city) {
    const r = new Room({ ...roomOptions, city, onidle: () => { r.idle = setTimeout(() => rooms.delete(r.id), KEEP_IDLE); r.idle.unref(); } }); rooms.set(r.id, r); return r;
  }
  /** The room asked for (coming back after a drop), else the fullest one with a seat in that city, else a new one. */
  function findRoom(id, city) {
    const asked = rooms.get(id); if (asked && asked.city === city) return asked;            // even when full: the seat may be the caller's own
    let best = null; for (const r of rooms.values()) if (r.city === city && r.free > 0 && (!best || r.taken > best.taken)) best = r; return best ?? (rooms.size < maxRooms ? openRoom(city) : null);
  }

  const http = createServer(async (req, res) => {
    const send = (code, type, body) => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' }); res.end(req.method === 'HEAD' ? undefined : body); };
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(405, 'text/plain', 'no');
    let path; try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { return send(400, 'text/plain', 'bad path'); }
    if (path === '/stats') { const list = [...rooms.values()].map(r => r.report()); return send(200, 'application/json', JSON.stringify({ uptime: Math.round((Date.now() - started) / 1000), rooms: list.length, humans: list.reduce((n, r) => n + r.humans, 0), list }, null, 1)); }
    const file = normalize(join(root, path.endsWith('/') ? path + 'index.html' : path)); if (!file.startsWith(root + sep) || path.includes('\0')) return send(403, 'text/plain', 'no');
    try { send(200, MIME[extname(file).toLowerCase()] ?? 'application/octet-stream', await readFile(file)); } catch { send(404, 'text/plain', 'not here'); }
  });

  const wss = new WebSocketServer({ noServer: true, maxPayload: 1024, perMessageDeflate: false });       // messages are already packed
  http.on('upgrade', (req, socket, head) => {
    socket.on('error', () => {}); const url = new URL(req.url, 'http://x'), ip = (trustProxy && req.headers['x-forwarded-for']?.split(',').pop().trim()) || req.socket.remoteAddress;
    const no = line => { socket.end(`HTTP/1.1 ${line}\r\nconnection: close\r\n\r\n`); }; if (url.pathname !== '/ws') return no('404 Not Found'); if ((perIp.get(ip) ?? 0) >= ipCap) return no('429 Too Many Requests');
    perIp.set(ip, (perIp.get(ip) ?? 0) + 1); socket.once('close', () => { const n = perIp.get(ip) - 1; if (n > 0) perIp.set(ip, n); else perIp.delete(ip); }); socket.setNoDelay(true);
    wss.handleUpgrade(req, socket, head, ws => {
      const want = url.searchParams.get('city'), r = findRoom(url.searchParams.get('r'), mapId(want) ?? 'block8'); if (!r) { ws.send(new Uint8Array([SERVER.bye, BYE.busy])); ws.close(4000 + BYE.busy); return; }
      clearTimeout(r.idle); const conn = { send: b => { if (ws.readyState === 1) ws.send(b); }, close: why => { ws.close(why ? 4000 + why : 1000); setTimeout(() => ws.terminate(), 2000).unref(); }, onmessage() {}, onclose() {} };
      ws.on('message', (d, binary) => { if (binary) conn.onmessage(new Uint8Array(d.buffer, d.byteOffset, d.length)); }); ws.on('close', () => conn.onclose()); ws.on('error', () => {}); r.attach(conn);
    });
  });
  await new Promise((ok, bad) => { http.once('error', bad); http.listen(port, host, ok); });
  return { port: http.address().port, rooms, http, openRoom, async close() { for (const r of rooms.values()) { clearTimeout(r.idle); r.close(); } for (const ws of wss.clients) ws.terminate(); http.closeAllConnections(); await new Promise(ok => http.close(ok)); } };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const e = process.env, s = await serve({ port: +(e.PORT ?? 8080), host: e.HOST ?? '0.0.0.0', maxRooms: +(e.MAX_ROOMS ?? 20), ipCap: +(e.IP_CAP ?? 8), trustProxy: e.TRUST_PROXY === '1' });
  console.log(`Last Street on http://localhost:${s.port}/   (stats at /stats)`); for (const sig of ['SIGINT', 'SIGTERM']) process.once(sig, () => s.close().then(() => process.exit(0)));
}
