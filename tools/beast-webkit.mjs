// PLAYWRIGHT_BROWSERS_PATH=E:/last-street/.tmp/pw node tools/beast-webkit.mjs — 变异兽在 Safari 内核（WebKit for Windows）里画不画得出来：犬群和冲阵兽合批的姿态表（浮点贴图、半浮点贴图各试一遍）。
// 先跑 node tools/beast-shots.mjs none 打好私用包（.tmp/beasts/）。这不是 iPad：只说明着色器编得过、贴图读得到，不说明速度。
process.env.PLAYWRIGHT_BROWSERS_PATH ??= 'E:\\last-street\\.tmp\\pw'; process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
import { createServer } from 'node:http'; import { readFile } from 'node:fs/promises'; import { createRequire } from 'node:module'; import { extname, join, normalize } from 'node:path';
const { webkit } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test'), DIR = 'E:\\last-street\\.tmp\\beasts', TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };
const server = createServer(async (q, r) => { try { let path = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (path.endsWith('/')) path += 'index.html'; const file = normalize(join(DIR, path)); if (!file.startsWith(DIR)) throw 0; const body = await readFile(file); r.writeHead(200, { 'content-type': TYPE[extname(file)] ?? 'application/octet-stream' }); r.end(body); } catch { r.writeHead(404); r.end(); } });
await new Promise(ok => server.listen(0, '127.0.0.1', ok)); const port = server.address().port, browser = await webkit.launch(); let bad = 0; console.log('WebKit', browser.version());
const check = (ok, what) => { console.log(ok ? '  ok  ' : '  FAIL', what); if (!ok) bad++; };
for (const half of [0, 1]) {
  const ctx = await browser.newContext({ viewport: { width: 1133, height: 744 }, hasTouch: true, isMobile: true, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15' }), p = await ctx.newPage(), errors = [];
  p.on('pageerror', e => errors.push('script: ' + e.message)); p.on('console', m => { if (/Failed to load resource/.test(m.text())) return; /* the private copy has no sound files or net.js: not what is tested here */ if (m.type() === 'error' || /THREE|WebGL|shader/i.test(m.text())) errors.push(`${m.type()}: ${m.text().slice(0, 400)}`); });
  await p.addInitScript(() => { Object.defineProperty(navigator, 'platform', { get: () => 'MacIntel' }); Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 5 }); });
  console.log(half ? '半浮点姿态表' : '浮点姿态表'); await p.goto(`http://127.0.0.1:${port}/?seed=12&slot=3&t=20&touch=1&time=night&half=${half}`);
  const up = await p.waitForFunction(() => window.__ready, null, { timeout: 240000 }).then(() => true, () => false); check(up, 'the match starts');
  if (up) {
    const info = await p.evaluate(() => { window.__hold?.(true); return window.__B.info(); }); console.log('      ', JSON.stringify({ tier: (await p.evaluate(() => window.__info().tier)), half: info.half, ms: info.ms }));
    // black silhouettes of a fox, a wild dog and a batched boar: the number of black pixels says the pose table was read (an unreadable table collapses every vertex to a point)
    const count = cell => p.evaluate(async cell => { const url = await window.__B.sheet({ cols: 1, cw: 240, ch: 180, black: true, cells: [cell] }), im = new Image(); im.src = url; await im.decode(); const c = document.createElement('canvas'); c.width = 240; c.height = 180; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, 240, 180).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] < 40) n++; return n; }, cell);
    const fox = await count({ kind: 'packtk1', state: 'trot', o: { phase: .1 }, yaw: 90, pitch: 0, size: 2.4, mid: .34 }), dog = await count({ kind: 'packsh0', state: 'run', o: { phase: .3 }, yaw: 90, pitch: 0, size: 2.3, mid: .5 }), boar = await count({ kind: 'boar', state: 'paw', t: 1.6, o: { herd: 1 }, yaw: 90, pitch: 0, size: 3.6, mid: .8 }), one = await count({ kind: 'boar', state: 'paw', t: 1.6, yaw: 90, pitch: 0, size: 3.6, mid: .8 });
    check(fox > 800, `the fox is drawn (${fox} px)`); check(dog > 1200, `the wild dog is drawn (${dog} px)`); check(boar > 3000 && Math.abs(boar - one) < one * .08, `the batched boar is drawn and matches the single one (${boar} px against ${one} px)`);
    const gl = await p.evaluate(() => { const g = document.querySelector('#view').getContext('webgl2'); return [g.getError(), g.isContextLost()]; }); check(gl[0] === 0 && !gl[1], `no graphics error (${gl})`);
    const shaders = await p.evaluate(() => window.__shaders?.() ?? null); check(shaders && !shaders.failed.length, `every shader compiled and linked (${shaders?.count})${shaders?.failed.length ? ' ' + shaders.failed.join(' | ') : ''}`);
  }
  check(!errors.length, 'no script or shader errors' + (errors.length ? ':\n        ' + [...new Set(errors)].slice(0, 8).join('\n        ') : '')); await ctx.close();
}
await browser.close(); server.close(); console.log(bad ? `${bad} failed` : 'all passed'); process.exitCode = bad ? 1 : 0;
