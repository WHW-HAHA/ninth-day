// node tools/forge-shots.mjs [name …] — pictures of the works page in docs/play/draft/c148/, at fixed times of a pretend clock: desktop, iPad, phone upright and on its side, Chinese and English. VER=v2 names the round; OUT=folder; PAGE=another build of the page (V1=1 if it reads only saves of version 1). A picture is never written over (every round is kept for the making-of film): if the name is taken the run stops.
import { existsSync, mkdirSync } from 'node:fs'; import { pathToFileURL } from 'node:url'; import { launch } from './weapon-lib.mjs';
import { apply, fresh, HOUR } from '../src/forge/rules.js';
const OUT = process.env.OUT ?? 'E:/last-street/docs/play/draft/c148', VER = process.env.VER ?? 'v1', PAGE = pathToFileURL(process.env.PAGE ?? 'E:/last-street/docs/play/forge.html').href, only = process.argv.slice(2); mkdirSync(OUT, { recursive: true });
const NOW = new Date(2026, 11, 29, 17, 12, 0).getTime(), run = (...steps) => steps.reduce((s, [ago, order]) => apply(s, order, NOW - ago * HOUR).state, fresh()), make = (item, city) => ({ do: 'assign', item, city }), send = { do: 'deliver' }, long = { ...fresh(), up: 5, seen: 5, worked: 180 * HOUR };
const past = [[120, make('anvil', 'shanghai')], [96, send], [70, send], [44, make('ammo', 'tokyo')], [40, make('rain', 'paris')], [10.4, send]];
export const SCENES = {
  // raised: away for 130 hours, four stations came up; raised2: the same with three jobs in the store. five_*: all stations long built, so the old page and the new one hold the same goods and only the look differs
  raised: run([130, make('anvil', 'shanghai')]), raised2: run([130, make('anvil', 'shanghai')], [60, make('mule', 'paris')], [20, make('lamps', 'tokyo')]),
  ...Object.fromEntries([['five_tank', 'anvil', 200], ['five_owl', 'owl', 200], ['five_ammo', 'ammo', 200], ['five_run', 'anvil', 32], ['five_run2', 'ammo', 20]].map(([k, item, ago]) => { return [k, apply(long, make(item, 'shanghai'), NOW - ago * HOUR).state]; })),
  idle: fresh(), working: run([10.4, make('anvil', 'shanghai')]), later: run(...past), mixed: run(...past, [9, make('ammo', 'tokyo')], [6.5, make('owl', 'newyork')]), full: run([200, make('anvil', 'shanghai')]), crates: run([9.3, make('ammo', 'petersburg')]), stuffed: run([240, make('ammo', 'petersburg')]),
};
const free = f => { if (existsSync(f)) throw new Error(`${f} exists: choose another VER`); return f; };
const { browser, open } = await launch();
for (const [size, o] of [['pc', { w: 1920, h: 1080 }], ['phone', { w: 390, h: 844, dpr: 3, touch: true }], ['pad', { w: 1133, h: 744, dpr: 2, touch: true }], ['small', { w: 320, h: 568, dpr: 2, touch: true }], ['side', { w: 844, h: 390, dpr: 3, touch: true }]]) for (const lang of ['zh', 'en']) for (const [scene, state] of Object.entries(SCENES)) {
  const name = `${size}_${scene}_${lang}`; if (only.length && !only.some(s => name.startsWith(s) || name.includes(s))) continue;
  const p = await open(PAGE, 'lang=' + lang, o); await p.clock.install({ time: NOW }); await p.evaluate(s => { localStorage.setItem('ls.name', s.name); if (s.state.runs.length) localStorage.setItem('ls.forge', JSON.stringify(s.state)); }, { name: lang === 'en' ? 'Zhou' : '老周', state: process.env.V1 ? { ...state, v: 1, seen: undefined } : state });
  await p.goto('about:blank'); await p.goto(`${PAGE}?lang=${lang}`); await p.waitForFunction(() => window.__ready); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: free(`${OUT}/${VER}_${name}.png`) });
  if (size !== 'pc' && /later|idle|mixed|raised/.test(scene)) { const tall = await p.evaluate(() => document.querySelector('main').scrollHeight + document.querySelector('.top').offsetHeight); await p.setViewportSize({ width: o.w, height: tall }); await p.screenshot({ path: free(`${OUT}/${VER}_${name}_long.png`) }); }
  console.log(name, p.errors.length ? p.errors : ''); await p.context().close();
}
await browser.close();
