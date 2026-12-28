// Average time per frame at 1080p, GPU flushed. One page at a time: nothing else on the GPU.
// node tools/bench.mjs "style=A" "style=A&off=refl" ...
import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const list = process.argv.slice(2).length ? process.argv.slice(2) : ['style=A', 'style=B', 'style=C'];
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const res = {};
for (let round = 0; round < 2; round++) for (const q of list) { const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 }); page.on('pageerror', e => console.error(q, e.message));
  await page.goto(`${pathToFileURL(resolve('docs/style/live.html'))}?${q}&ui=0`); await page.waitForFunction(() => window.__ready, null, { timeout: 30000 });
  (res[q] ??= [(await page.evaluate(() => window.__ready)).horde]).push(+(await page.evaluate(() => window.__bench(80))).toFixed(2)); await page.close(); }
for (const [q, [n, ...ms]] of Object.entries(res)) console.log(q.padEnd(34), 'zombies', n, ' ms', ms.join(' / '));
await browser.close();
