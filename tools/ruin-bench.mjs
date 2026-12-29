// node tools/ruin-bench.mjs — what falling houses cost on something shaped like an iPad mini (the same page, size and slowed-down processor as tools/pad-bench.mjs): before, while N houses near the player come down at once, and with their rubble in the street.
// PAGE=other/index.html  TIMES=night,day  RUNS=3 (medians)  HOUSES=4  RATE=2  SHOT=file prefix. The graphics card is not slowed down: script and counts only.
import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test'), E = process.env, RUNS = +(E.RUNS ?? 3), HOUSES = +(E.HOUSES ?? 4), RATE = +(E.RATE ?? 2);
const PAGE = pathToFileURL(resolve(E.PAGE ?? 'E:/last-street/docs/play/index.html')).href, UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1], r1 = v => Math.round(v * 10) / 10;
async function once(browser, time) {
  const ctx = await browser.newContext({ viewport: { width: 1133, height: 744 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, locale: 'zh-CN', userAgent: UA }), p = await ctx.newPage(), c = await ctx.newCDPSession(p); p.on('pageerror', e => console.log('PAGE ERROR', e.message)); await c.send('Emulation.setCPUThrottlingRate', { rate: RATE });
  await p.goto(`${PAGE}?seed=12&slot=6&bots=1&t=245&time=${time}&tier=pad`); await p.waitForFunction(() => window.__ready, null, { timeout: 180000 }); await p.waitForTimeout(5000);
  const look = ms => p.evaluate(ms => new Promise(ok => { const gaps = [], c = []; let last = 0, t1 = 0; requestAnimationFrame(function f(n) { if (last) { gaps.push(n - last); c.push(__cost()); } else t1 = n; last = n; if (n - t1 < ms) return requestAnimationFrame(f); const q = (a, k) => { a = a.slice().sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.floor(a.length * k))]; }, v = k => c.map(o => o[k] ?? 0); ok({ gap: q(gaps, 0.5), gap99: q(gaps, 0.99), long: gaps.filter(g => g > 34).length, all: q(v('all'), 0.5), all95: q(v('all'), 0.95), worst: Math.max(...v('all')), sim: Math.max(...v('sim')), calls: q(v('calls'), 0.5), callsMost: Math.max(...v('calls')), tris: q(v('tris'), 0.5), trisMost: Math.max(...v('tris')) }); }); }), ms), out = { before: await look(8000) };
  if (await p.evaluate(() => !!__sim().debug.ruin)) {
    out.units = await p.evaluate(n => { const S = __sim().debug, R = S.ruin.ruin, P = S.ruin.ground.plan, me = S.state.players[__info().me], H = P.houses.filter(h => h.b.floors >= 4).sort((a, b) => Math.hypot(a.cx - me.x, a.cz - me.z) - Math.hypot(b.cx - me.x, b.cz - me.z)).slice(0, n), step = S.ruin.step; S.ruin.step = () => { step(); S.ruin.step = step; for (const h of H) for (let k = 0; k < 4; k++) for (let i = h.first; i < h.first + h.count; i++) { const q = P.bays[i]; R.hit('bomb', q.mx, 2, q.mz, 255); } }; return H.length; }, HOUSES);
    out.falling = await look(4000); await p.waitForTimeout(2000); out.after = await look(8000); out.stats = await p.evaluate(() => ({ ...__ruins().stats, heaps: __sim().debug.ruin.ground.heaps.length }));
  }
  if (E.SHOT) await p.screenshot({ path: `${E.SHOT}_${time}.png` }); await ctx.close(); return out;
}
for (const time of (E.TIMES ?? 'night,day').split(',')) {
  const all = []; for (let k = 0; k < RUNS; k++) { const b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }); try { all.push(await once(b, time)); } finally { await b.close(); } }
  for (const part of ['before', 'falling', 'after']) if (all[0][part]) console.log(time, part.padEnd(8), Object.keys(all[0][part]).map(k => `${k} ${r1(med(all.map(o => o[part][k])))}`).join('  ')); console.log(time, 'houses', all[0].units, JSON.stringify(all.at(-1).stats ?? {}));
}
