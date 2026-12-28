import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const b = await chromium.launch(), url = pathToFileURL(resolve('docs/district/大街区.html')).href;
for (const w of [1400, 390]) { const p = await b.newPage({ viewport: { width: w, height: 900 } }); p.on('pageerror', e => console.error(e.message)); await p.goto(url, { waitUntil: 'load' });
  console.log(w, await p.evaluate(() => ({ broken: [...document.images].filter(i => !i.naturalWidth).length, overflow: document.documentElement.scrollWidth - innerWidth, dots: document.querySelectorAll('#map circle[r="0.98"]').length })));
  await p.screenshot({ path: `docs/district/draft/_page_${w}.jpg`, type: 'jpeg', quality: 80, fullPage: true });
  if (w > 1000) for (const i of [1, 2]) { await p.locator('#steps button').nth(i).click(); console.log('stage', i, await p.evaluate(() => document.querySelectorAll('#map circle[r="0.98"]').length)); await p.locator('#map').screenshot({ path: `docs/district/draft/_map${i}.jpg`, type: 'jpeg', quality: 80 }); } await p.close(); }
await b.close();
