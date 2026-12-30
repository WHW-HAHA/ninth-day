// 弹道和爆炸的截图、计数工具共用的部分。页面打包到 .tmp/weapons/<名字>/，不碰 docs/play，别人同时打包也不会串。
// base: true 时把特效相关的几个文件换成动手之前的版本（.tmp/weapons/base/），用来做前后对比。
import { build } from 'esbuild'; import { cpSync, mkdirSync, readFileSync, existsSync } from 'node:fs'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import { basename } from 'node:path';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const ROOT = 'E:/last-street', OLD = ['fx.js', 'actors.js', 'unit-anim.js', 'unit-fx.js', 'main.js'];
export async function pack(name, { base = false, from = 'base' } = {}) { base ||= from !== 'base';
  const out = `${ROOT}/.tmp/weapons/${name}`; mkdirSync(out, { recursive: true }); cpSync(`${ROOT}/docs/play/index.html`, `${out}/index.html`); cpSync(`${ROOT}/docs/play/assets`, `${out}/assets`, { recursive: true });
  const swap = { name: 'swap', setup(b) { b.onLoad({ filter: /src[\\/]game[\\/][\w-]+\.js$/ }, a => { const f = `${ROOT}/.tmp/weapons/${from}/${basename(a.path)}`; return (from !== 'base' || OLD.includes(basename(a.path))) && existsSync(f) ? { contents: readFileSync(f, 'utf8'), loader: 'js' } : null; }); } };
  if (process.env.OWLY) swap.setup = b => b.onLoad({ filter: /shared[\\/]constants\.js$/ }, a => ({ contents: readFileSync(a.path, 'utf8').replace(/(owl: \{[^}]*?\by: )\d+/, `$1${process.env.OWLY}`), loader: 'js' }));
  await build({ entryPoints: [`${ROOT}/src/game/main.js`], bundle: true, minify: false, format: 'iife', outfile: `${out}/game.js`, logLevel: 'error', plugins: base || process.env.OWLY ? [swap] : [] }); return pathToFileURL(`${out}/index.html`).href;
}
export async function launch() {
  let chromium; try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { ({ chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test')); }
  const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  return { browser, async open(url, query, { w = 1920, h = 1080, dpr = 1, touch = false } = {}) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, hasTouch: touch, isMobile: touch, locale: 'zh-CN' }), page = await ctx.newPage(); page.errors = [];
    page.on('pageerror', e => { page.errors.push(e.message); console.error('pageerror:', e.message, (e.stack ?? '').slice(0, 700)); }); page.on('console', m => { const at = /Failed to load/.test(m.text()) ? ' ' + m.location().url : ''; if (['error', 'warning'].includes(m.type()) && !/ERR_FILE_NOT_FOUND/.test(m.text()) && !/favicon|\/portal\.html$/.test(at)) { page.errors.push(m.text().slice(0, 300) + at); console.error(m.type(), m.text().slice(0, 1500) + at); } });      // which file is missing; the browser asks for favicon.ico by itself, and the start page asks whether there is a main page to go back to
    await page.goto(`${url}?${query}${/teach=|portal|forge/.test(url + query) ? '' : '&teach=0'}`, { timeout: 180000 });      // Block 8 by its full rules: the lesson (GDD C.39) only for who asks with teach=1
    await page.waitForFunction(() => window.__ready, null, { timeout: 300000 }); return page;
  } };
}
/** 停住时钟、记下所有事件、备好摆场景用的小函数：__fill(关口, 每格几只)、__at(slot, {x,z,...})、__until(条件, 最多几步)。 */
export const rig = page => page.evaluate(() => {
  __hold(true); const S = __sim().debug, ev = S.ev, log = window.__log = []; S.ev = e => { log.push({ at: S.state.time, ...e }); ev(e); };
  window.__fill = (g, n, from = 0, to = 200) => { const G = S.L.GATES[g]; for (const c of S.L.gateCells[g].approach) { const f = (S.L.cellX(c) - G.x) * G.d[0] + (S.L.cellZ(c) - G.z) * G.d[1]; if (f >= from && f < to && !S.L.gateCells[g].wall.includes(c)) S.field.walkers[c] = Math.max(S.field.walkers[c], n); } };
  // 开局全是灯芯（GDD C.22）：按网址里的 kind 直接换好装备；__mix() 摆出满编的混合阵容
  const Q = new URLSearchParams(location.search), swap = window.__kind = (slot, kind) => { const p = S.state.players[slot], { x, z } = p; if (S.refit && p.kind !== kind) { S.refit(p, kind); p.x = x; p.z = z; } };
  if (Q.get('kind') && Q.get('slot')) swap(+Q.get('slot'), Q.get('kind'));
  window.__mix = keep => { for (let g = 0; g < 10; g++) (g % 5 < 3 ? ['anvil', 'wick', 'owl'] : ['rain', 'wick', 'wick']).forEach((k, i) => { if (g * 3 + i !== keep) swap(g * 3 + i, k); }); };
  window.__clear = (slot, r) => { const p = S.state.players[slot]; for (let c = 0; c < S.field.walkers.length; c++) if (Math.hypot(S.L.cellX(c) - p.x, S.L.cellZ(c) - p.z) < r) S.field.walkers[c] = S.field.runners[c] = 0; };
  window.__near = (slot, dx, dz, n = 6) => { const p = S.state.players[slot], c = S.L.cellOf(p.x + dx, p.z + dz); S.field.walkers[c] = Math.max(S.field.walkers[c], n); };
  window.__at = (slot, o) => Object.assign(S.state.players[slot], o); window.__S = S;
  window.__until = (src, max = 600, dt = 1 / 60) => { const f = new Function('S', 'log', 'return ' + src); for (let i = 0; i < max; i++) { __step(dt, 1, false); if (f(S, log)) { __step(1e-4, 1); return i; } } return -1; };
});
