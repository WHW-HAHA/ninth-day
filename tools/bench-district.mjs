// average frame time of the district at 1920x1080, one page at a time so nothing shares the GPU
import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const v of ['pano', 'gate', 'tower']) { const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } }); await page.goto(`${pathToFileURL(resolve('docs/district/district.html'))}?view=${v}&ui=0`); await page.waitForFunction(() => window.__ready, null, { timeout: 30000 });
  const t = []; for (let i = 0; i < 3; i++) t.push(await page.evaluate(() => window.__bench(60))); console.log(v, t.map(x => x.toFixed(2)).join(' / '), 'ms', await page.evaluate(() => window.__ready.horde), 'zombies'); await page.close(); }
await browser.close();
