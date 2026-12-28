// node tools/ruin-game.mjs <name> <out prefix> [night|day] [scene,...] — houses coming down in the real game, played by a real player tank (mouse and Ctrl), on the real graphics card. PAGE=dir takes a packed build instead of docs/play.
// Scenes: fresh (just come down), after (the street afterwards), map (the small map), horde (the horde goes round it).
import { launch, rig } from './weapon-lib.mjs'; import { pathToFileURL } from 'node:url'; import { writeFileSync } from 'node:fs';
const [, , out = '.tmp/ruin/g', time = 'night', want = 'fresh,after,map,horde'] = process.argv, dir = process.env.PAGE ?? 'E:/last-street/docs/play', tier = process.env.TIER ?? 'high';
const { browser, open } = await launch(), url = pathToFileURL(`${dir}/index.html`).href;
const size = process.env.PAD ? { w: 1133, h: 744, dpr: 2, touch: false } : { w: 1920, h: 1080 };
const p = await open(url, `seed=12&t=100&tier=${tier}&kind=anvil&slot=3&time=${time}&name=me&bots=0&go=1`, size); await rig(p);
/* the house: at least five floors, along the north road; the tank stands across the street */
const got = await p.evaluate(() => {
  const S = __S, R = S.ruin, P = R.ground.plan, L = S.L; for (const q of S.state.players) if (q.slot !== 3) { q.down = true; q.respawnT = 1e9; q.x = q.z = 2000; }
  const best = P.houses.filter(h => !h.turned && h.b.floors >= 5 && h.b.floors <= 8 && h.cz < -60 && h.cz > -190 && (Math.abs(h.b.x0) < 16 || Math.abs(h.b.x1) < 16)).sort((a, b) => b.count - a.count)[0], b = best.b, left = b.x1 < 0;
  const x = left ? 7 : -7, z = Math.min(b.z1 - 4, (b.z0 + b.z1) / 2 + 6); window.__h = best; __at(3, { x, z, ry: left ? -Math.PI / 2 : Math.PI / 2 }); window.__wx = left ? b.x1 : b.x0; __step(1 / 60, 2, false); return { id: best.id, b, x, z, left };
});
console.log(JSON.stringify(got)); const shot = n => p.screenshot({ path: `${out}_${n}.png` });
const aim = () => p.evaluate(() => { const v = __S.state.players[3]; return [__wx - v.x, 0]; });
await p.evaluate(() => { window.__run = (sec, src) => { const f = src ? new Function('return ' + src) : null; for (let i = 0; i < sec * 60; i++) { const v = __S.state.players[3]; v.hp = v.maxHp; v.ammo = Math.max(v.ammo, 20); __step(1 / 60, 1, false); if (f?.()) { __step(1e-4, 1); return i / 60; } } __step(1e-4, 1); return -1; }; });
await p.mouse.move(got.left ? 700 : 1220, 480); await p.keyboard.down('ControlLeft');
const t = await p.evaluate(() => { const before = __S.ruin.ruin.left.slice(); window.__b = before; return [__run(40, '__S.ruin.ruin.left.some((v,i)=>v<__b[i])'), __S.state.players[3].aim, __S.log]; }); console.log('first floor fell after', t);
if (want.includes('fresh')) { await p.evaluate(() => __run(0.55)); await shot('fresh1'); await p.evaluate(() => __run(0.5)); await shot('fresh2'); }
console.log('house down after', await p.evaluate(() => __run(60, '(()=>{let n=0;for(let i=__h.first;i<__h.first+__h.count;i++)n+=__S.ruin.ruin.left[i]>0;return n<=__h.count*0.35})()')), await p.evaluate(() => [...__S.ruin.ruin.left.slice(__h.first, __h.first + __h.count)].join()));
await p.evaluate(() => __run(1.2)); await shot('down1'); await p.keyboard.up('ControlLeft'); await p.evaluate(() => __run(7)); if (want.includes('after')) await shot('after');
console.log(JSON.stringify(await p.evaluate(() => ({ cost: __cost(), ruins: __ruins().stats, heaps: __ruins().ground.heaps.length, top: Math.max(...__ruins().ground.high) }))));
if (want.includes('map')) await p.screenshot({ path: `${out}_map.png`, clip: process.env.CLIP ? JSON.parse(process.env.CLIP) : undefined });
if (want.includes('horde')) { await p.evaluate(() => { __at(3, { z: __h.b.z1 + 26, x: 0 }); __fill(1, 14, 2, 90); __run(6); }); await shot('horde1'); await p.evaluate(() => { __run(5); }); await shot('horde2'); }
if (p.errors.length) { console.log('ERRORS', p.errors.slice(0, 5)); process.exitCode = 1; } await browser.close();
