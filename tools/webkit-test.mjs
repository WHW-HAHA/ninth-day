// PLAYWRIGHT_BROWSERS_PATH=E:/last-street/.tmp/pw node tools/webkit-test.mjs — opens the game in WebKit with an iPad's window and touch, plays into a fight at night and by day, and fails on any script or shader error.
// This is WebKit for Windows: it finds things Safari's language, page layout and shader checks would refuse. It is not an iPad: nothing here says anything about speed, sound, or how iOS treats touches.
process.env.PLAYWRIGHT_BROWSERS_PATH ??= 'E:\\last-street\\.tmp\\pw'; process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
import { mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { serve } from './serve.mjs';
const { webkit } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test'), OUT = 'E:/last-street/docs/play/draft/pad'; mkdirSync(OUT, { recursive: true });
const site = await serve(0, '127.0.0.1'), browser = await webkit.launch(); let bad = 0; console.log('WebKit', browser.version());
const check = (ok, what) => { console.log(ok ? '  ok  ' : '  FAIL', what); if (!ok) bad++; };
for (const time of (process.env.TIMES ?? 'night,day').split(',')) {
  const ctx = await browser.newContext({ viewport: { width: 1133, height: 744 }, deviceScaleFactor: +(process.env.DPR ?? 1), hasTouch: true, isMobile: true, locale: 'zh-CN', userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15' }), p = await ctx.newPage(), errors = [];
  p.on('pageerror', e => errors.push('script: ' + e.message)); p.on('console', m => { if (m.type() === 'error' || /THREE|WebGL|shader/i.test(m.text())) errors.push(`${m.type()}: ${m.text().slice(0, 400)}`); }); p.on('requestfailed', r => errors.push('request: ' + r.url()));
  p.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()}: ${new URL(r.url()).pathname}`); }); await p.addInitScript(() => { Object.defineProperty(navigator, 'platform', { get: () => 'MacIntel' }); Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 5 }); }); // what an iPad says about itself
  console.log(time); const t0 = Date.now(); await p.goto(`http://127.0.0.1:${site.port}/?seed=12&slot=6&t=245&touch=1&time=${time}`);
  const up = await p.waitForFunction(() => window.__ready, null, { timeout: 240000 }).then(() => true, () => false); check(up, `the match starts (${((Date.now() - t0) / 1000).toFixed(0)} s here)`);
  if (up) {
    const gl = await p.evaluate(() => { const g = document.querySelector('#view').getContext('webgl2'); const e = g?.getExtension('WEBGL_debug_renderer_info'); return { v: g?.getParameter(g.VERSION), gpu: g?.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER), lost: g?.isContextLost() }; }); console.log('      ', JSON.stringify(gl));
    // a thumb walks the unit about while the simulation runs on
    const stick = await p.locator('#sl').boundingBox(), from = await p.evaluate(() => window.__info()); const touch = (type, x, y) => p.evaluate(([type, x, y]) => { const e = document.querySelector('#sl'); e.dispatchEvent(new PointerEvent(type, { pointerId: 7, pointerType: 'touch', clientX: x, clientY: y, bubbles: true, cancelable: true, isPrimary: true })); }, [type, x, y]);
    const cx = stick.x + stick.width / 2, cy = stick.y + stick.height / 2; await touch('pointerdown', cx, cy); await touch('pointermove', cx + 60, cy - 30); for (let i = 0; i < 12; i++) { await p.evaluate(() => { window.__step(1 / 30, 10); }); await p.waitForTimeout(60); }
    await p.screenshot({ path: `${OUT}/webkit_${time}.png` }); await touch('pointerup', cx + 60, cy - 30); const to = await p.evaluate(() => window.__info());
    check(Math.hypot(to.x - from.x, to.z - from.z) > 3, `the stick moves the unit (${Math.hypot(to.x - from.x, to.z - from.z).toFixed(1)} m)`); check((to.horde.inView ?? 0) > 50, `the crowd is on the screen (${to.horde.inView}), tier ${to.tier}`); check(to.tier === 'pad', 'an iPad is recognised and gets the pad tier');
    const glError = await p.evaluate(() => { const g = document.querySelector('#view').getContext('webgl2'); return [g.getError(), g.isContextLost()]; }); check(glError[0] === 0 && !glError[1], `no graphics error (${glError})`);
    const shaders = await p.evaluate(() => window.__shaders?.() ?? null); check(shaders && !shaders.failed.length, `every shader compiled and linked (${shaders?.count})${shaders?.failed.length ? ' ' + shaders.failed.join(' | ') : ''}`);
    const lit = await p.evaluate(() => { window.__step(1 / 30, 1); const c = document.createElement('canvas'); c.width = 64; c.height = 42; const g = c.getContext('2d'); g.drawImage(document.querySelector('#view'), 0, 0, 64, 42); const d = g.getImageData(0, 0, 64, 42).data; let s = 0, n = new Set(); for (let i = 0; i < d.length; i += 4) { s += d[i] + d[i + 1] + d[i + 2]; n.add(d[i] >> 3 << 10 | d[i + 1] >> 3 << 5 | d[i + 2] >> 3); } return { mean: s / d.length, colours: n.size }; }); check(lit.mean > 3 && lit.colours > 40, `the picture is not blank (mean ${lit.mean.toFixed(0)}, ${lit.colours} colours)`);
  }
  check(!errors.length, 'no script, shader or loading errors' + (errors.length ? ':\n        ' + [...new Set(errors)].slice(0, 12).join('\n        ') : '')); await ctx.close();
}
await browser.close(); await site.close(); console.log(bad ? `${bad} failed` : 'all passed'); process.exitCode = bad ? 1 : 0;
