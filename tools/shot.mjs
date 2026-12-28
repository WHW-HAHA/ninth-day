// Screenshots of the style study on the real GPU.  node tools/shot.mjs <outDir> [styles=ABC] [views=wide,front,phone]
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const [out = 'docs/style/draft', styles = 'ABC', views = 'wide,front,phone', extra = ''] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const shoot = async (s, v) => {
  let failed; const fail = new Promise((_, rej) => { failed = rej; }); fail.catch(() => {});
  const phone = v === 'phone';
  const page = await browser.newPage({ viewport: phone ? { width: 430, height: 860 } : { width: 1600, height: 900 }, deviceScaleFactor: 2 });
  page.on('pageerror', e => { console.error(s, v, 'pageerror:', e.message); failed(e); });
  page.on('console', m => m.type() === 'error' && console.error(s, v, m.text().slice(0, 900)));
  await page.goto(`${pathToFileURL(resolve('docs/style/live.html'))}?${s === 'L' ? 'style=A&lite=1' : 'style=' + s}&view=${v}&ui=0${extra}`);
  try { await Promise.race([page.waitForFunction(() => window.__ready, null, { timeout: 40000 }), fail]); console.log(s, v, JSON.stringify(await page.evaluate(() => window.__ready))); } catch { console.error(s, v, 'not ready'); }
  await page.screenshot({ path: `${out}/${s}_${v}.jpg`, quality: 90, type: 'jpeg' });
  await page.close();
};
// one view at a time, its styles side by side: keeps the GPU load sane
for (const v of views.split(',')) await Promise.all([...styles].map(s => shoot(s, v)));
await browser.close();
