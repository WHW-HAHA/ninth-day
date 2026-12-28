// node tools/horde-shot.mjs <outDir> "name:query" ...   name:query:seq shoots 6 frames 100 ms apart, advanced by hand so timing is exact
import { mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
mkdirSync('E:/last-street/.tmp', { recursive: true }); process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const [out = 'docs/play/draft', ...jobs] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const job of jobs) {
  const [name, query, seq] = job.split(':'), page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  page.on('pageerror', e => console.error(name, 'pageerror:', e.message)); page.on('console', m => m.type() === 'error' && console.error(name, m.text().slice(0, 1500)));
  await page.goto(`${pathToFileURL(resolve('docs/play/horde-test.html'))}?ui=0&manual=1&${query}`);
  try { await page.waitForFunction(() => window.__ready, null, { timeout: 30000 }); console.log(name, JSON.stringify(await page.evaluate(() => window.__ready))); } catch { console.error(name, 'not ready'); }
  for (let k = 0; k < (seq ? 6 : 1); k++) { if (k) await page.evaluate(() => window.__step(1 / 60, 6)); await page.screenshot({ path: `${out}/${name}${seq ? k + 1 : ''}.jpg`, quality: 88, type: 'jpeg' }); }
  await page.close();
}
await browser.close();
