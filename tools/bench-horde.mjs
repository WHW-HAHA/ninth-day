// Horde renderer at 1920x1080, one page at a time so nothing shares the GPU.  node tools/bench-horde.mjs [view,view] [tier,tier]
import { mkdirSync } from 'node:fs'; import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
mkdirSync('E:/last-street/.tmp', { recursive: true }); process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const [views = 'game,gate,near', tiers = 'high,mid,pad,low'] = process.argv.slice(2), f = x => x.toFixed(2);
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
for (const v of views.split(',')) for (const tier of tiers.split(',')) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } }); page.on('pageerror', e => console.error(e.message));
  await page.goto(`${pathToFileURL(resolve('docs/play/horde-test.html'))}?view=${v}&tier=${tier}&t=3&ui=0${v === 'full' || v === 'crowd' ? '&field=full' : ''}`); await page.waitForFunction(() => window.__ready, null, { timeout: 30000 });
  const t = []; for (let i = 0; i < 3; i++) t.push(await page.evaluate(() => window.__bench(90))); const d = await page.evaluate(() => window.__benchDetail(120));
  console.log(`${v} ${tier}: frame ${t.map(f).join(' / ')} ms | update avg ${f(d.updateAvg)} p95 ${f(d.updateP95)} max ${f(d.updateMax)} ms | scene without horde ${f(d.sceneWithoutHorde)} ms | ${d.particles} particles (${d.corpses} corpses), drawn near/mid/small/far ${d.drawn.join('/')}, ${Math.round(d.tris / 1000)}k tris, plus ${d.passes ?? 2} simulation passes`); await page.close();
}
await browser.close();
