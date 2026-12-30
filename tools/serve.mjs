// node tools/serve.mjs [port] — shows docs/play to a tablet on the same Wi-Fi, for trying the game on a real iPad. Ctrl+C stops it. Local network only, nothing is uploaded.
import { createServer } from 'node:http'; import { readFile, stat } from 'node:fs/promises'; import { networkInterfaces } from 'node:os'; import { extname, join, normalize, resolve, sep } from 'node:path'; import { fileURLToPath } from 'node:url'; import { gzipSync } from 'node:zlib';
const ROOT = resolve(fileURLToPath(new URL('../docs/play', import.meta.url))), PRIVATE = /[\\/](draft|review)([\\/]|$)|[\\/]\./, zipped = new Map();
const GAME = '<script src="game.js"></script>', ALONE = '<script>window.LastStreetNet = null</script>';      // no game server here: said before game.js runs, the page plays on its own at once instead of waiting three seconds for one (C-168)
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.wasm': 'application/wasm', '.bin': 'application/octet-stream', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.wav': 'audio/wav' };

/** Serves docs/play only. Resolves to { port, addresses, close }. */
export function serve(port = 8080, host = '0.0.0.0') {
  const server = createServer(async (q, r) => {
    const end = (code, text = '') => { r.writeHead(code, { 'content-type': 'text/plain; charset=utf-8' }); r.end(text); };
    try {
      if (q.method !== 'GET' && q.method !== 'HEAD') return end(405);
      let path = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (path.endsWith('/')) path += 'index.html'; const file = normalize(join(ROOT, path));
      if (!file.startsWith(ROOT + sep) || PRIVATE.test(file.slice(ROOT.length))) return end(404, 'not here');
      const info = await stat(file); if (!info.isFile()) return end(404, 'not here');
      const kind = TYPE[extname(file)] ?? 'application/octet-stream', html = extname(file) === '.html', tag = `"${info.size}-${info.mtimeMs}${html ? '-alone' : ''}"`, head = { 'content-type': kind, 'cache-control': 'no-cache', etag: tag };
      if (q.headers['if-none-match'] === tag) { r.writeHead(304, head); return r.end(); }
      let body = await readFile(file); if (html) body = Buffer.from(body.toString('utf8').replace(GAME, ALONE + GAME)); if (/text|json|svg/.test(kind) && /gzip/.test(q.headers['accept-encoding'] ?? '')) { if (zipped.get(file)?.tag !== tag) zipped.set(file, { tag, body: gzipSync(body) }); body = zipped.get(file).body; head['content-encoding'] = 'gzip'; }
      r.writeHead(200, { ...head, 'content-length': body.length }); r.end(q.method === 'HEAD' ? undefined : body);
    } catch { if (!r.headersSent) end(404, 'not here'); else r.destroy(); }
  });
  return new Promise((ok, no) => { server.once('error', no); server.listen(port, host, () => { const at = server.address().port; ok({ port: at, addresses: lan().map(a => `http://${a}:${at}`), close: () => new Promise(d => { server.close(d); server.closeAllConnections(); }) }); }); });
}
/** Addresses other machines at home can reach; virtual adapters (WSL, VPN) last. */
const lan = () => Object.entries(networkInterfaces()).flatMap(([n, l]) => l.filter(a => a.family === 'IPv4' && !a.internal && !a.address.startsWith('169.254.')).map(a => ({ a: a.address, v: /vEthernet|WSL|Hyper-V|VirtualBox|VMware|Tailscale|ZeroTier|VPN|Docker/i.test(n) }))).sort((x, y) => x.v - y.v).map(o => o.a);

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const s = await serve(+(process.argv[2] ?? 8080)).catch(e => { console.error(e.code === 'EADDRINUSE' ? '这个端口被占用了，换一个：node tools/serve.mjs 8090' : e.message); process.exit(1); });
  console.log(`\niPad 连同一个 Wi-Fi，用 Safari 打开（带性能读数）：\n${s.addresses.map(a => `  ${a}/?perf=1`).join('\n') || '  没有找到局域网地址，先连上 Wi-Fi 或网线'}\n\n打不开时：换下一个地址；Windows 防火墙弹窗要选「允许」（专用网络）。\n按 Ctrl+C 停止。\n`);
}
