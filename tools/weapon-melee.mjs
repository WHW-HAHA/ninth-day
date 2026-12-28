// node tools/weapon-melee.mjs <版本> [night,day] [次数] — 30 人混战同一时刻，改前改后交替测特效的绘制调用、粒子峰值、脚本时间；最后各拍一张，另拍 iPad 尺寸低档一张。
// 「改前」用 git 提交 5ee00a3 的整棵树（见 packTree）；以前的做法是把 fx、actors、unit-anim、unit-fx、main、look、day 换成 .tmp/weapons/oldall/ 里动手之前的版本，其余文件相同。
import { mkdirSync, cpSync } from 'node:fs'; import { build } from 'esbuild'; import { pack, launch, rig } from './weapon-lib.mjs';
const [ver = 'v0', times = 'night,day', runs = '3'] = process.argv.slice(2), OUT = 'E:/last-street/docs/play/draft/weapons'; mkdirSync(OUT, { recursive: true });
/** 「改前」整棵树：git 提交 5ee00a3（武器接线之前）解到 .tmp/oldtree，规则层也是当时的。 */
async function packTree() { const T = 'E:/last-street/.tmp/oldtree', o = 'E:/last-street/.tmp/weapons/melee-old'; mkdirSync(o, { recursive: true }); cpSync(`${T}/docs/play/index.html`, `${o}/index.html`); cpSync(`${T}/docs/play/assets`, `${o}/assets`, { recursive: true }); await build({ entryPoints: [`${T}/src/game/main.js`], bundle: true, format: 'iife', outfile: `${o}/game.js`, logLevel: 'error', nodePaths: ['E:/last-street/node_modules'] }); return `file:///${o}/index.html`; }
const urls = { '新': await pack('melee') }; if (!process.env.NEW) urls['旧'] = await packTree(); const { browser, open } = await launch(), med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const PAD = { w: 1133, h: 744, dpr: 2, touch: true }, Q = 'seed=12&bots=1&slot=6&t=245', FR = 600;
/** 600 帧固定步长：每部分脚本的平均毫秒、特效更新单独计时、特效网格的绘制调用、粒子峰值。 */
const mix = async p => { await rig(p); await p.evaluate(() => { __mix(6); window.__fx?.resetStats?.(); __step(1 / 60, 120); }); };
const probe = page => page.evaluate(n => {
  __hold(true); const fx = window.__fx; let ms = 0, up = fx.update.bind(fx); fx.update = (...a) => { const t = performance.now(), r = up(...a); ms += performance.now() - t; return r; }; __step(1 / 60, 30); ms = 0; fx.resetStats?.();
  const sum = { actors: 0, hud: 0, horde: 0, all: 0 }; let calls = 0, fxc = 0, fxMax = 0, whole = []; for (let i = 0; i < n; i++) { __step(1 / 60, 1); const c = __cost(); for (const k in sum) sum[k] += c[k]; calls += c.calls; whole.push(c.all); if (fx.stats) { const q = fx.stats().calls; fxc += q; fxMax = Math.max(fxMax, q); } }
  for (const k in sum) sum[k] = +(sum[k] / n).toFixed(3); whole.sort((a, b) => a - b); fx.update = up; return { fx: +(ms / n).toFixed(3), ...sum, p95: +whole[Math.floor(n * 0.95)].toFixed(1), calls: Math.round(calls / n), fxCalls: fxMax, stats: fx.stats?.() };
}, FR);
for (const time of times.split(',')) for (const [tier, size] of [['high', {}], ['low', PAD]]) {
  const got = { 旧: [], 新: [] };
  for (let k = 0; k < +runs; k++) for (const v of ['旧', '新']) if (urls[v]) { const p = await open(urls[v], `${Q}&tier=${tier}&time=${time}`, size); await mix(p); got[v].push(await probe(p)); if (p.errors.length) console.log('报错', p.errors.slice(0, 3)); await p.context().close(); }
  for (const v of ['旧', '新']) if (got[v].length) { const g = got[v], f = k => `${k} ${med(g.map(o => o[k]))} (${g.map(o => o[k]).join('/')})`; console.log(`${time} ${tier} ${v}: ${['fx', 'actors', 'hud', 'horde', 'all', 'p95', 'calls', 'fxCalls'].map(f).join(' | ')}`); if (g[0].stats) console.log('   ', JSON.stringify(g.at(-1).stats)); }
}
for (const time of times.split(',')) for (const [tier, size, tag] of [['high', {}, 'melee'], ['low', PAD, 'ipad']]) {
  const p = await open(urls['新'], `${Q}&tier=${tier}&time=${time}`, size); await mix(p); await p.evaluate(() => __step(1 / 60, 240)); let best = 0, at = 0;
  for (let i = 0; i < 24; i++) { const n = await p.evaluate(() => { __step(1 / 60, 15); return __fx.stats().particles; }); if (n > best) { best = n; at = i; await p.screenshot({ path: `${OUT}/${ver}_${tag}_${time}.jpg`, type: 'jpeg', quality: 90 }); } } console.log(tag, time, '粒子', best, '第', at, '格', '报错', p.errors.length); await p.context().close();
}
await browser.close();
