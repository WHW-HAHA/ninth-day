// node tools/district.mjs <outDir> pano,gate,tower,top   (views shot side by side) — also writes plan.json from the top view
import { mkdirSync, writeFileSync } from 'node:fs'; import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const [out = 'docs/district/draft', views = 'pano,gate,tower,top'] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
await Promise.all(views.split(',').map(async v => {
  let failed; const fail = new Promise((_, rej) => { failed = rej; }); fail.catch(() => {});
  const page = await browser.newPage({ viewport: v === 'top' ? { width: 1300, height: 1300 } : { width: 1600, height: 900 }, deviceScaleFactor: 2 });
  page.on('pageerror', e => { console.error(v, 'pageerror:', e.message); failed(e); }); page.on('console', m => m.type() === 'error' && console.error(v, m.text().slice(0, 900)));
  await page.goto(`${pathToFileURL(resolve('docs/district/district.html'))}?view=${v}&ui=0`);
  try { await Promise.race([page.waitForFunction(() => window.__ready, null, { timeout: 45000 }), fail]); const r = await page.evaluate(() => window.__ready); if (v === 'top') writeFileSync(`${out}/plan.json`, JSON.stringify(r.plan)); delete r.plan; console.log(v, JSON.stringify(r)); } catch { console.error(v, 'not ready'); }
  await page.screenshot({ path: `${out}/${v}.jpg`, quality: 90, type: 'jpeg' }); await page.close();
}));
await browser.close();
