// node tools/style-webkit.mjs : 预览页 docs/play/style-test.html 在 WebKit（Safari 的内核）里开，夜和昼各一次，有脚本或着色器报错就失败（C-084）。先 node tools/style-build.mjs。
// 这是 Windows 上的 WebKit，不是 iPad：只说明着色器、单通道图集、内嵌字体能用，不说明速度。
process.env.PLAYWRIGHT_BROWSERS_PATH ??= 'E:\\last-street\\.tmp\\pw'; process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
import { mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const { webkit } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test'), OUT = 'E:/last-street/docs/play/draft/style', VER = process.env.VER ?? 'v2'; mkdirSync(OUT, { recursive: true });
const browser = await webkit.launch(), URL0 = pathToFileURL('E:/last-street/docs/play/style-test.html').href; let bad = 0; console.log('WebKit', browser.version());
try { for (const time of ['night', 'day']) {
  const ctx = await browser.newContext({ viewport: { width: 1024, height: 768 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, locale: 'zh-CN' }), p = await ctx.newPage(), errors = [];
  p.on('pageerror', e => errors.push('script: ' + e.message)); p.on('console', m => { if (m.type() === 'error' || /THREE|WebGL|shader/i.test(m.text())) errors.push(`${m.type()}: ${m.text().slice(0, 400)}`); });
  await p.goto(`${URL0}?ui=0&tier=pad&rain=0&time=${time}`); await p.waitForFunction(() => window.__ready, null, { timeout: 90000 });
  const r = await p.evaluate(() => { __at(0, -148, 1); __step(1 / 30, 3); const s = __stats(), m = __marks?.(); return { calls: s.calls, tris: s.tris, total: s.total, fonts: [...document.fonts].map(f => f.family + ':' + f.status).join(' ') }; });
  await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/${VER}_webkit_${time}.png` });
  console.log(time, JSON.stringify(r), errors.length ? 'FAIL\n  ' + errors.join('\n  ') : 'ok'); bad += errors.length; await ctx.close();
} } finally { await browser.close(); }
if (bad) { console.error('failed:', bad); process.exit(1); }
