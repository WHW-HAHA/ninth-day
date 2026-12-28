// node tools/weapon-crowd.mjs <版本> [night,day] — 混战图：自己是灯芯，关口前另外八支队伍（两辆铁砧、两架游隼、一辆连枷、三支灯芯）一起开火；桌面高档和 iPad 尺寸低档各一张，取粒子最多的一刻。
import { launch, rig } from './weapon-lib.mjs';
const [ver = 'v0', times = 'night,day'] = process.argv.slice(2), { browser, open } = await launch(), url = 'file:///E:/last-street/docs/play/index.html';
for (const time of times.split(',')) for (const [tier, size, tag] of [['high', {}, 'crowd'], ['low', { w: 1133, h: 744, dpr: 2, touch: true }, 'crowd-ipad']]) {
  const p = await open(url, `seed=12&bots=1&slot=4&kind=wick&t=200&tier=${tier}&time=${time}`, size); await rig(p); if (!size.touch) await p.mouse.move(960, 200);
  await p.evaluate(() => { const K = ['wick', 'wick', 'anvil', 'owl', 'wick', 'anvil', 'owl', 'rain'], P = [[-10, -182], [9, -180], [-7, -170], [-16, -160], [7, -168], [10, -156], [14, -166], [0, -110]]; let i = 0; window.__spots = []; for (const q of __S.state.players) if (q.slot !== 4 && i < 8) { __kind(q.slot, K[i]); __spots.push([q.slot, ...P[i++]]); }
    window.__hold2 = () => { __at(4, { x: 0, z: -177, hp: 200, down: false }); for (const [s, x, z] of __spots) { const q = __S.state.players[s]; q.hp = q.maxHp; q.down = false; if (Math.hypot(q.x - x, q.z - z) > 3) { q.x = x; q.z = z; } } }; for (let k = 0; k < 120; k++) { if (k % 20 === 0) __fill(1, 6, 2, 80); __hold2(); __step(1 / 60, 1, false); } });
  let best = 0; for (let i = 0; i < 30; i++) { const n = await p.evaluate(() => { __fill(1, 4, 6, 80); for (let k = 0; k < 14; k++) { __hold2(); __step(1 / 60, 1, k === 13); } return __fx.stats().particles; }); if (n > best) { best = n; await p.screenshot({ path: `E:/last-street/docs/play/draft/weapons/${ver}_${tag}_${time}.jpg`, type: 'jpeg', quality: 90 }); } }
  console.log(tag, time, '粒子', best, '绘制调用', await p.evaluate(() => __fx.stats().calls), '报错', p.errors.length); await p.context().close(); }
await browser.close();
