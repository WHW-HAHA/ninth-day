// node tools/beam-shots.mjs <版本> [night,day] [页面] — 灯塔两道光（GDD C.24）：关口、广场、光照着的关口、全图，各一张。存 docs/play/draft/beams/。也报每档帧时间（page 里 __cost）。
import { mkdirSync } from 'node:fs'; import { launch } from './weapon-lib.mjs';
const [ver = 'v0', times = 'night,day', page_ = 'docs/play/index.html'] = process.argv.slice(2), OUT = 'E:/last-street/docs/play/draft/beams'; mkdirSync(OUT, { recursive: true }); const { browser, open } = await launch();
for (const time of times.split(',')) for (const [name, at] of Object.entries({ gate: null, plaza: [24, 24], lit: 'lit', turning: 'turn', map: 'map' })) {
  const p = await open('file:///E:/last-street/' + page_, `go=1&seed=12&slot=6&tier=${process.env.TIER ?? 'high'}&time=${time}&t=262`, { w: 1920, h: 1080 });
  await p.mouse.move(960, 300); if (at === 'map') await p.keyboard.down('KeyM');
  await p.evaluate(({ at }) => { __hold(true); const S = __sim().debug, me = __info().me, P = S.state.players[me], B = S.state.tower.beams, g = S.L.GATES[1]; const put = () => {
    P.hp = 200; if (Array.isArray(at)) { P.x = at[0]; P.z = at[1]; } if (at === 'lit' || at === 'turn' || at === 'map') { if (at !== 'map') { P.x = g.x - g.d[0] * 26; P.z = g.z - g.d[1] * 26; } if (B) { const a = Math.atan2(g.x - S.L.TOWER.x, g.z - S.L.TOWER.z); B[0].a = a; B[0].k = at === 'turn' ? 0.4 : 1; } } }; for (let i = 0; i < 90; i++) { put(); __step(1 / 30, 1, i > 86); } }, { at });
  await p.screenshot({ path: `${OUT}/${ver}_${name}_${time}.jpg`, type: 'jpeg', quality: 90 }); console.log(name, time, '报错', p.errors.length); await p.context().close();
} await browser.close();
