import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const b = await chromium.launch(); const url = pathToFileURL(resolve('docs/style/' + (process.argv[2] ?? '风格对比') + '.html')).href;
for (const [n, w] of [['pc', 1400], ['m', 390]]) { const p = await b.newPage({ viewport: { width: w, height: 900 } }); await p.goto(url); await p.waitForLoadState('load');
  console.log(n, await p.evaluate(() => ({ broken: [...document.images].filter(i => !i.naturalWidth).length, imgs: document.images.length, overflow: document.documentElement.scrollWidth - innerWidth }))); await p.screenshot({ path: `docs/style/draft/_page_${n}.jpg`, type: 'jpeg', quality: 70, fullPage: true }); }
await b.close();
