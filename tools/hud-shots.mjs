// 界面截图：三种尺寸 × 夜/昼 × 几个状态。VER=v1 node tools/hud-shots.mjs [pc,pad,phone] [night,day] [menu,play,alert,down,end,map] [--en]
// BG=1：不带界面的底图（jpg，设计图用）。
// 图在 docs/play/draft/hud/<VER>_<尺寸>_<夜昼>_<状态>.png。PAGE=别的页面地址（默认 docs/play/index.html）。
import { launch } from './weapon-lib.mjs'; import { mkdirSync } from 'node:fs';
const args = process.argv.slice(2).filter(a => a[0] !== '-'), EN = process.argv.includes('--en'), VER = process.env.VER ?? 'v1', OUT = process.env.OUT ?? 'E:/last-street/docs/play/draft/hud'; mkdirSync(OUT, { recursive: true });
const SIZES = { pc: { w: 1600, h: 900, dpr: 1 }, pad: { w: 1024, h: 768, dpr: 2, touch: true, q: '&tier=pad' }, phone: { w: 844, h: 390, dpr: 3, touch: true, q: '&tier=pad' } };
const sizes = (args[0] ?? 'pc,pad,phone').split(','), times = (args[1] ?? 'night,day').split(','), states = (args[2] ?? 'menu,play,alert,down,end').split(','), PAGE = process.env.PAGE ?? 'file:///E:/last-street/docs/play/index.html', EXTRA = process.env.Q ?? '';
const { browser, open } = await launch(); const jobs = [];
for (const size of sizes) for (const time of times) { if (states.includes('menu')) jobs.push([size, time, true]); if (states.some(s => s !== 'menu')) jobs.push([size, time, false]); }
async function run([size, time, menu]) {
  const { q = '', ...view } = SIZES[size], tag = `${VER}_${size}_${time}${EN ? '_en' : ''}`, page = await open(PAGE, (menu ? 'seed=3' : 'go=1&seed=3&name=' + encodeURIComponent(EN ? 'Zhou' : '小周')) + q + (time === 'day' ? '&time=day' : '') + (EN ? '&lang=en' : '') + EXTRA, view);
  const BG = process.env.BG; if (BG) await page.addStyleTag({ content: '#hud,#depots,#pops,#hold,#start,#end{display:none!important}' });
  const shot = async k => { await page.waitForTimeout(350); await page.screenshot(BG ? { path: `${OUT}/${tag}_${k}.jpg`, type: 'jpeg', quality: 82, scale: 'css' } : { path: `${OUT}/${tag}_${k}.png` }); console.log('shot', `${tag}_${k}`); };
  try {
    if (menu) { await page.waitForTimeout(1200); await shot('menu'); return; }
    await page.evaluate(() => { __hold(true); window.S = __sim().debug; window.L = S.L; window.me = () => S.state.players[__info().me]; window.run = s => { for (let i = 0; i < Math.round(s * 30); i++) __step(1 / 30, 1, i % 10 === 0); __step(1e-4, 1); }; run(1.5); });
    const ev = f => page.evaluate(f);
    if (states.includes('play')) { await ev(() => { run(46); me().merit = 380; me().kills = 380; const g = L.GATES[me().gate]; for (const c of L.gateCells[me().gate].approach) S.field.walkers[c] = Math.max(S.field.walkers[c], 5); run(6); }); await shot('play'); }
    if (states.includes('map')) { await ev(() => document.getElementById('map').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))); await ev(() => run(1.2)); await shot('map'); await ev(() => document.getElementById('map').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))); await ev(() => run(1.2)); }
    if (states.includes('alert')) { await ev(() => { const p = me(), g = S.state.gates[p.gate]; S.hitGate?.(p.gate, g.hp - g.maxHp * 0.12); const o = S.state.gates[(p.gate + 3) % 10]; S.hitGate?.((p.gate + 3) % 10, o.hp + 1); p.ammo = Math.floor(p.ammo * 0.12); S.hurt(p, p.hp * 0.7); S.hitTower?.(S.state.tower.hp * 0.55); p.merit = 760; run(1.6); }); await shot('alert'); }
    if (states.includes('down')) { await ev(() => { S.hurt(me(), 1e6); run(1.2); }); await shot('down'); }
    if (states.includes('end')) { await ev(() => { S.hitTower(1e9); run(1); __hold(false); }); await page.waitForFunction(() => document.body.classList.contains('over'), null, { timeout: 30000 }); await page.waitForTimeout(1900); await shot('end'); }
    if (page.errors.length) console.log('ERRORS', tag, page.errors.slice(0, 3).join(' | '));
  } catch (e) { console.error('FAIL', tag, e.message); process.exitCode = 1; } finally { await page.context().close(); }
}
const AT = +(process.env.AT ?? 3); for (let i = 0; i < jobs.length; i += AT) await Promise.all(jobs.slice(i, i + AT).map(run));
await browser.close();
