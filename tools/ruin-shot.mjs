// Pictures of the ruin test page. import { open } : one browser with the real graphics card, a page whose time only moves when told.
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import { mkdirSync } from 'node:fs';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp'; mkdirSync('.tmp', { recursive: true });
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
export const browser = () => chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-precise-memory-info', '--js-flags=--expose-gc'] });
export async function open(b, query = '', size = { width: 1600, height: 900 }) {
  const page = await b.newPage({ viewport: size }), bad = []; page.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall|ReadPixels/.test(m.text()))) bad.push(m.text().slice(0, 1500)); }); page.on('pageerror', e => bad.push(String(e.stack ?? e).slice(0, 1500)));
  await page.goto(pathToFileURL('docs/play/ruin-test.html').href + '?manual=1&ui=0&' + query); try { await page.waitForFunction(() => window.__ready, null, { timeout: 60000 }); } catch (e) { bad.push('never ready: ' + await page.evaluate(() => document.getElementById('hud').textContent)); }
  return { page, bad, shot: f => page.screenshot({ path: f }) };
}
