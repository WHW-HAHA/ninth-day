// node tools/play.mjs <script.mjs> — opens docs/play/index.html on the real GPU and hands { page, open, shot, step, info } to the script's default export.
import { mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const OUT = 'E:/last-street/docs/play/draft/game'; mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
export async function open(query = '', { w = 1920, h = 1080, dpr = 1, touch = false, lang = 'zh-CN' } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, hasTouch: touch, isMobile: touch, locale: lang }), page = await ctx.newPage(); page.errors = [];
  page.on('pageerror', e => { page.errors.push(e.message); console.error('pageerror:', e.message, (e.stack ?? '').slice(0, 600)); }); page.on('console', m => ['error', 'warning'].includes(m.type()) && console.error(m.type(), m.text().slice(0, 1500)));
  const t = Date.now(); await page.goto(`${pathToFileURL(resolve('E:/last-street/docs/play/index.html'))}?${query}${/teach=/.test(query) ? '' : '&teach=0'}`);      /* the full rules; the lesson of Block 8 with teach=1 */ await page.waitForFunction(() => window.__ready, null, { timeout: 60000 }); page.loadMs = Date.now() - t;
  /** Drives the player's unit through way-points with real key presses. */
  page.drive = async (pts, max = 40) => {
    const held = new Set(), key = async (k, on) => { if (on !== held.has(k)) { on ? held.add(k) : held.delete(k); await page.keyboard[on ? 'down' : 'up'](k); } }, t0 = Date.now();
    for (const [x, z] of pts) while (Date.now() - t0 < max * 1000) { const s = await page.info(), dx = x - s.x, dz = z - s.z; if (Math.hypot(dx, dz) < 5) break; await key('d', dx > 2); await key('a', dx < -2); await key('s', dz > 2); await key('w', dz < -2); await page.waitForTimeout(60); }
    for (const k of [...held]) await key(k, false); return page.info();
  };
  page.shot = async name => { await page.screenshot({ path: `${OUT}/${name}.jpg`, quality: 90, type: 'jpeg' }); console.log('shot', name); }; page.info = () => page.evaluate(() => window.__info()); return page;
}
try { await (await import(pathToFileURL(resolve(process.argv[2])))).default({ open, browser }); } catch (e) { console.error(e); process.exitCode = 1; } finally { await browser.close(); }
