// 素材台的本机小服务器：node tools/art-server.mjs [--port 5177]。只监听 127.0.0.1；只会改 assets/params/ 里已经登记的参数文件。
import { createServer } from 'node:http'; import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'; import { extname, resolve, sep } from 'node:path';
import { ROOT, at, readJson } from './art-lib.mjs'; import { bake } from './bake.mjs';
process.chdir(ROOT); const i = process.argv.indexOf('--port'), PORT = i > 0 ? +process.argv[i + 1] : 5177, DOCS = at('docs'), HOST = `127.0.0.1:${PORT}`, TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.css': 'text/css' };
let { A } = await bake({ quiet: true }), busy = Promise.resolve(); const colours = new Set(Object.values(A.GROUPS).flatMap(g => Object.keys(g.of)));
const json = (r, o, code = 200) => { r.writeHead(code, { 'content-type': 'application/json; charset=utf-8' }); r.end(JSON.stringify(o)); };
/** 只改数值，不改名字和范围；每个参数一行，git 里看得清。 */
async function save({ id, values }) {
  const a = A.byId(id); if (!a?.params) throw new Error('这个编号没有参数文件'); const path = at(`assets/params/${a.id}.json`), file = JSON.parse(readFileSync(path, 'utf8')), changed = [];
  for (const [k, v] of Object.entries(values ?? {})) { const p = file.params[k]; if (!p) throw new Error(`没有参数 ${k}`); if (p.color !== undefined) { if (!colours.has(v)) throw new Error(`颜色表里没有 ${v}`); if (p.color !== v) changed.push(`${p.name} ${p.color} → ${v}`); p.color = v; } else { const n = +v; if (!(n >= p.min && n <= p.max)) throw new Error(`${p.name} 要在 ${p.min} 到 ${p.max} 之间`); if (p.v !== n) changed.push(`${p.name} ${p.v} → ${n}`); p.v = n; } }
  if (changed.length) { writeFileSync(path, `{\n  "id": ${JSON.stringify(file.id)},\n  "note": ${JSON.stringify(file.note)},\n  "params": {\n${Object.entries(file.params).map(([k, p]) => `    ${JSON.stringify(k)}: {${Object.entries(p).map(([q, v]) => `${JSON.stringify(q)}: ${JSON.stringify(v)}`).join(', ')}}`).join(',\n')}\n  }\n}\n`); await bake({ quiet: true }); console.log(id, changed.join('；')); } return { ok: true, changed };
}
createServer(async (q, r) => {
  if (q.headers.host !== HOST && q.headers.host !== `localhost:${PORT}`) { r.writeHead(403); return r.end(); } const url = new URL(q.url, 'http://' + HOST);
  if (url.pathname === '/api/ping') return json(r, { art: true });
  if (url.pathname === '/api/params' && q.method === 'POST') { if (!/^application\/json/.test(q.headers['content-type'] ?? '') || (q.headers.origin && ![`http://${HOST}`, `http://localhost:${PORT}`].includes(q.headers.origin))) return json(r, { error: '来源不对' }, 403); let s = ''; for await (const c of q) { s += c; if (s.length > 1e5) return json(r, { error: '太大' }, 413); } const job = busy.then(() => save(JSON.parse(s))); busy = job.catch(() => {}); return job.then(o => json(r, o), e => json(r, { error: e.message }, 400)); }
  let p = resolve(DOCS, '.' + decodeURIComponent(url.pathname)); if (p !== DOCS && !p.startsWith(DOCS + sep)) { r.writeHead(403); return r.end(); } if (existsSync(p) && statSync(p).isDirectory()) { if (!url.pathname.endsWith('/')) { r.writeHead(302, { location: url.pathname + '/' }); return r.end(); } p = resolve(p, 'index.html'); }
  if (url.pathname === '/' ) { r.writeHead(302, { location: '/art/' }); return r.end(); } if (!existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPE[extname(p)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); r.end(readFileSync(p));
}).listen(PORT, '127.0.0.1', () => console.log(`素材台：http://${HOST}/art/  （按 Ctrl+C 停）`));
