// node tools/style-shots.mjs [组] : 第八街区新外观的验收图（C-084），真实显卡。VER=v1 换文件名前缀；组：all（默认）| quick | stats | bench。图在 docs/play/draft/style/。
// 先 node tools/style-build.mjs。
import { mkdirSync, writeFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url'; import { launch } from './weapon-lib.mjs';
const OUT = 'E:/last-street/docs/play/draft/style', VER = process.env.VER ?? 'v1', what = process.argv[2] ?? 'all', URL0 = pathToFileURL('E:/last-street/docs/play/style-test.html').href; mkdirSync(OUT, { recursive: true });
const { browser, open } = await launch(), shot = async (page, name, o = {}) => { await page.evaluate(() => { __step(1 / 30, 3); }); await page.waitForTimeout(250); await page.screenshot({ path: `${OUT}/${VER}_${name}.${o.png ? 'png' : 'jpg'}`, ...(o.png ? {} : { quality: 92, type: 'jpeg' }) }); console.log('shot', name); };
try {
  if (what === 'stats' || what === 'all') { const out = {}; for (const [k, q, o] of [['pad_night', 'ui=0&tier=pad&time=night', { w: 1024, h: 768, dpr: 2 }], ['pad_day', 'ui=0&tier=pad&time=day', { w: 1024, h: 768, dpr: 2 }], ['high_night', 'ui=0&tier=high&time=night', {}]]) { const p = await open(URL0, q, o), s = {}; for (const [n, f] of [['game', () => __at(0, 40, 1)], ['gate', () => __at(0, -150, 1)], ['map', () => __map(true)]]) { await p.evaluate(f); await p.evaluate(() => __step(1 / 30, 3)); s[n] = await p.evaluate(() => { const a = []; for (let i = 0; i < 30; i++) { const t = performance.now(); __step(1 / 60, 1); __sync(); a.push(performance.now() - t); } a.sort((x, y) => x - y); const r = __stats(); return { calls: r.calls, tris: r.tris, ms: +a[15].toFixed(2) }; }); } out[k] = { ...s, world: await p.evaluate(() => __stats()) }; await p.context().close(); } writeFileSync(`${OUT}/${VER}_stats.json`, JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1)); }
  if (what === 'quick' || what === 'all') for (const time of ['night', 'day']) {
    const p = await open(URL0, `ui=0&time=${time}&rain=0`);
    await p.evaluate(() => __map(true)); await shot(p, `map_${time}`);
    await p.evaluate(() => __at(0, -148, 1)); await shot(p, `gate_n2_${time}`);
    await p.evaluate(() => __at(2, 14, 1)); await shot(p, `tower_${time}`);
    await p.evaluate(() => __at(60, -40, 1.25)); await shot(p, `cables_${time}`);
    await p.evaluate(() => { __lost('half'); __at(30, -100, 1.1); }); await shot(p, `roofs_half_${time}`);
    await p.evaluate(() => { __map(true); }); await shot(p, `map_half_${time}`);
    await p.evaluate(() => { __lost('none'); __cam([-128, 46, 44], [-78, 8, -48]); }); await shot(p, `oblique_${time}`);
    await p.evaluate(() => { __cam([70, 30, 104], [20, 22, 0]); }); await shot(p, `oblique_tower_${time}`);
    await p.evaluate(() => { __cam([-46, 44, -52], [-6, 6, -142]); }); await shot(p, `oblique_gate_${time}`);
    if (time === 'night') { await p.evaluate(() => { __cam(null); __shape(true); }); await shot(p, 'tower_shape', { png: true }); }
    await p.context().close();
  }
  if (what === 'all' || what === 'pad') for (const time of ['night', 'day']) { const p = await open(URL0, `ui=0&time=${time}&tier=pad&rain=0`, { w: 1024, h: 768, dpr: 2, touch: true }); await p.evaluate(() => __at(0, -148, 1)); await shot(p, `pad_gate_${time}`); await p.evaluate(() => __at(2, 14, 1)); await shot(p, `pad_tower_${time}`); await p.context().close(); }
  if (what === 'all' || what === 'pad') { const p = await open(URL0, 'time=night&rain=0&lost=half'); await p.evaluate(() => __at(0, -148, 1)); await shot(p, 'ui_gate_night'); await p.context().close(); }   // 盖着界面的一张
  if (what === 'all' || what === 'compare') { const nums = {}; for (const time of ['night', 'day']) for (const old of [1, 0]) { const p = await open(URL0, `ui=0&time=${time}&rain=0&tier=pad${old ? '&old=1' : ''}`), tag = old ? 'old' : 'new';
    for (const [n, f] of [['gate', () => __at(0, -148, 1)], ['tower', () => __at(2, 14, 1)], ['east', () => __at(150, 0, 1)], ['map', () => __map(true)]]) { await p.evaluate(f); await shot(p, `cmp_${n}_${time}_${tag}`); nums[`${time}_${tag}_${n}`] = await p.evaluate(() => { const r = __stats(); return { calls: r.calls, tris: r.tris }; }); }
    nums[`${time}_${tag}`] = await p.evaluate(() => { const r = __stats(); return { static: r.static, cars: r.cars, total: r.total }; }); await p.context().close(); }
    writeFileSync(`${OUT}/${VER}_compare.json`, JSON.stringify(nums, null, 1)); console.log(JSON.stringify(nums)); }
} finally { await browser.close(); }
