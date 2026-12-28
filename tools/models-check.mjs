// node tools/models-check.mjs : 81 models at once (30 players, 50 elites, boss), frame cost with and without them; then every pose state for bad numbers
import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }), page = await browser.newPage({ viewport: { width: 1920, height: 1080 } }), errs = [];
page.on('pageerror', e => errs.push(e.message)); page.on('console', m => (m.type() === 'error' || m.type() === 'warning') && errs.push(m.text().slice(0, 300)));
const url = q => `${pathToFileURL(resolve('docs/play/models.html'))}?ui=0&${q}`, ready = () => page.waitForFunction(() => window.__ready, null, { timeout: 60000 });
await page.goto(url('m=crowd&view=game&d=150')); await ready(); console.log('build ms', await page.evaluate(() => window.__ready.buildMs)); await page.screenshot({ path: 'docs/play/draft/models/crowd.jpg', type: 'jpeg', quality: 90 }); console.log(JSON.stringify(await page.evaluate(() => window.__bench(60))));
for (const m of ['brute', 'spitter', 'boss', 'wick']) for (const s of m === 'wick' ? ['walk', 'aim', 'stand'] : ['walk', 'attack', 'die']) { await page.goto(url(`m=${m}&s=${s}&view=game&live=1`)); await ready(); await page.waitForTimeout(300); }
console.log('errors', JSON.stringify(errs)); await browser.close();
