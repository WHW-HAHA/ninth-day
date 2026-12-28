// node tools/models.mjs <outDir> name=query name=query ...   (query: m=anvil&view=close ...; add crop=W,H to keep only the middle of a 1080p frame)
import { mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const [out, ...jobs] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const run = async job => {
  const i = job.indexOf('='), name = job.slice(0, i), q = new URLSearchParams(job.slice(i + 1)), crop = q.get('crop')?.split(',').map(Number), game = q.get('view') === 'game';
  const vp = game ? { width: 1920, height: 1080 } : { width: +(q.get('vw') ?? 1200), height: +(q.get('vh') ?? 800) }, page = await browser.newPage({ viewport: vp, deviceScaleFactor: game ? 1 : 1 });
  page.on('pageerror', e => console.error(name, 'pageerror:', e.message)); page.on('console', m => m.type() === 'error' && console.error(name, m.text().slice(0, 1500)));
  await page.goto(`${pathToFileURL(resolve('docs/play/models.html'))}?ui=0&${q}`);
  try { await page.waitForFunction(() => window.__ready, null, { timeout: 40000 }); console.log(name, JSON.stringify(await page.evaluate(() => window.__ready))); } catch { console.error(name, 'not ready'); }
  await page.screenshot({ path: `${out}/${name}.png`, ...(crop ? { clip: { x: (vp.width - crop[0]) / 2, y: (vp.height - crop[1]) / 2, width: crop[0], height: crop[1] } } : {}) }); await page.close();
};
const q = [...jobs]; await Promise.all([0, 1, 2].map(async () => { while (q.length) await run(q.shift()); }));
await browser.close();
