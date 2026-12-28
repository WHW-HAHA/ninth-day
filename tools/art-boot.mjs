// 启动计时：node tools/art-boot.mjs [--page docs/play/index.html] [--n 3] [--profile] [--cases night,day,x2,x4]
// 每次都开全新的浏览器上下文，从 file:// 打开。输出到开始界面、到能玩的时间和 window.__load 里的各阶段。
import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url'; import { writeFileSync, mkdirSync } from 'node:fs';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const A = process.argv.slice(2), opt = (k, d) => { const i = A.indexOf('--' + k); return i < 0 ? d : A[i + 1]; };
const page0 = resolve(opt('page', 'E:/last-street/docs/play/index.html')), N = +opt('n', 3), extra = opt('q', '');
const CASES = { night: { q: 'time=night' }, day: { q: 'time=day' }, x2: { q: 'time=night', cpu: 2, w: 1133, h: 744, dpr: 2, touch: true }, x2day: { q: 'time=day', cpu: 2, w: 1133, h: 744, dpr: 2, touch: true }, x4: { q: 'time=night', cpu: 4, w: 1133, h: 744, dpr: 2, touch: true }, x4day: { q: 'time=day', cpu: 4, w: 1133, h: 744, dpr: 2, touch: true } };
const list = opt('cases', 'night,day,x2,x4').split(','), rows = [];
for (const c of list) for (let i = 0; i < N; i++) {
  const o = CASES[c], b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: o.w ?? 1920, height: o.h ?? 1080 }, deviceScaleFactor: o.dpr ?? 1, hasTouch: !!o.touch, isMobile: !!o.touch, locale: 'zh-CN' }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 300)));
  const cdp = await ctx.newCDPSession(p); if (o.cpu) await cdp.send('Emulation.setCPUThrottlingRate', { rate: o.cpu });
  if (A.includes('--profile')) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start'); }
  await p.goto(`${pathToFileURL(page0)}?${o.q}${extra ? '&' + extra : ''}`, { waitUntil: 'commit' });
  // 开始界面可操作：单位可选、名字可填；entry：「进入」变成就绪（body.ready）
  // --eager：开始界面一出来就点「进入」，测从点下到能玩
  const r = await p.evaluate(eager => new Promise(done => { const t = {}; let hit = 0; (function look() { const now = performance.now(); if (!t.menu && document.querySelector('#kinds input') && document.querySelector('#nick')?.placeholder) t.menu = now; if (!t.enter && document.body.classList.contains('ready')) t.enter = now; if (eager && t.menu && !hit) { hit = now; document.getElementById('enter').click(); } if (hit && !t.play && document.body.classList.contains('play') && document.querySelector('#hud canvas') && window.__ready) { t.play = now - hit; t.enter ??= now; } if (window.__ready && !t.ready) t.ready = now; t.menu && t.enter && t.ready && (!eager || t.play) ? done({ ...t, load: window.__load }) : setTimeout(look, 10); })(); }), A.includes('--eager'));
  const press = () => p.evaluate(() => new Promise(done => { const t = performance.now(); document.getElementById('enter').click(); (function look() { if (document.body.classList.contains('play') && document.querySelector('#hud canvas')) requestAnimationFrame(() => requestAnimationFrame(() => done(performance.now() - t))); else setTimeout(look, 10); })(); }));
  let prof = null; if (A.includes('--profile')) { prof = (await cdp.send('Profiler.stop')).profile; mkdirSync('E:/last-street/.tmp/art', { recursive: true }); writeFileSync(`E:/last-street/.tmp/art/${opt('tag', 'boot')}-${c}.cpuprofile`, JSON.stringify(prof)); }
  // 点「进入」到能玩：进入后画出第一帧战斗画面
  const play = r.play ?? await press();
  await p.waitForTimeout(700); rows.push({ case: c, menu: Math.round(r.menu), enter: Math.round(r.enter), play: Math.round(play), load: r.load, errs }); console.log(JSON.stringify(rows.at(-1))); await b.close();
}
const med = a => a.sort((x, y) => x - y)[a.length >> 1]; console.log('\n中位数（毫秒）'); for (const c of list) { const q = rows.filter(r => r.case === c); console.log(c.padEnd(6), '开始界面', med(q.map(r => r.menu)), '｜全部就绪', med(q.map(r => r.enter)), '｜点进入到能玩', med(q.map(r => r.play)), '｜报错', q.reduce((n, r) => n + r.errs.length, 0)); }
if (opt('out')) writeFileSync(opt('out'), JSON.stringify(rows, null, 1));
