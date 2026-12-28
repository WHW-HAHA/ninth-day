// node tools/shot-page.mjs <html path> <out prefix> [WxH ...]   plain page screenshots (no GPU needed)
import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const [html, out, ...sizes] = process.argv.slice(2), b = await chromium.launch();
for (const s of sizes.length ? sizes : ['1600x900']) { const [w, h, touch] = s.split('x'); const p = await b.newPage({ viewport: { width: +w, height: +h }, hasTouch: !!touch, isMobile: !!touch, deviceScaleFactor: touch ? 2 : 1 }); p.on('pageerror', e => console.error(e.message)); await p.goto(pathToFileURL(resolve(html)).href); await p.waitForTimeout(300); await p.screenshot({ path: `${out}_${w}.jpg`, type: 'jpeg', quality: 85 }); await p.close(); }
await b.close();
