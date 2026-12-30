// node .tmp/c307/run.mjs <sizes> <variants> <states> [--en] [--kind=anvil] [--tag=t] [--dump] [--open]
import { launch, U, SIZES, scene, state, measure, TMP, OUT, css } from './c307_v1_measure_lib.mjs'; import { existsSync, writeFileSync } from 'node:fs';
const A = process.argv.slice(2), pos = A.filter(a => a[0] !== '-'), flag = k => A.find(a => a.startsWith('--' + k))?.split('=')[1] ?? (A.includes('--' + k) ? '1' : '');
const sizes = (pos[0] ?? 'phone,small,pad').split(','), vars = (pos[1] ?? 'base').split(','), states = (pos[2] ?? 'normal,merit,ammo,alert').split(','), EN = flag('en'), KIND = flag('kind') || 'wick', TAG = flag('tag') || 'r', VER = flag('ver') || 'v1';
const { browser, open } = await launch(), res = {};
const settle = p => p.evaluate(() => new Promise(r => { window.__c7sync?.(); requestAnimationFrame(() => requestAnimationFrame(() => { window.__c7sync?.(); __step(1e-4, 1); requestAnimationFrame(() => requestAnimationFrame(() => { __step(1e-4, 1); r(); })); })); }));
await Promise.all(sizes.map(async size => { const p = await open(U, `go=1&kind=${KIND}&seed=3&tier=pad${EN ? '&lang=en&name=Zhou' : ''}`, { ...SIZES[size], dpr: size === 'pad' ? 1 : 2 }); res[size] = {};
  if (vars.some(v => v !== 'base')) { for (const f of [`c307_${VER}_a.css`, `c307_${VER}_b.css`]) await p.addStyleTag({ content: css(OUT + f) }); await p.addScriptTag({ content: css(`${OUT}c307_${VER}_keys.js`) }); }
  console.log(size, 'scene', JSON.stringify(await p.evaluate(scene)));
  if (flag('dump')) console.log(await p.evaluate(() => ['unit', 'night', 'mh', 'eye', 'alert', 'feed'].map(i => i + ': ' + document.getElementById(i).outerHTML.replace(/<path[^>]*>/g, '').replace(/\s+/g, ' ').slice(0, 1500)).join('\n')));
  for (const st of states) { const info = await p.evaluate(state, st); res[size][st] = { info };
    for (const v of vars) { await p.evaluate(v => { document.documentElement.classList.remove('c307a', 'c307b', 'c7open', 'c7menu'); if (v !== 'base') document.documentElement.classList.add('c307' + v); window.__c7sync?.(); }, v); await settle(p);
      const m = await p.evaluate(measure, false); res[size][st][v] = m; await p.screenshot({ path: `${TMP}s_${TAG}_${size}_${st}_${v}.png` });
      if (flag('open') && v !== 'base' && st === flag('open')) { await p.tap('#c7call'); await settle(p); await p.screenshot({ path: `${TMP}s_${TAG}_${size}_open_${v}.png` }); res[size][st][v + '_open'] = await p.evaluate(measure, false);
        const card = await p.$('#calls .c[data-k=anvil]:visible') ?? await p.$('#calls .c[data-k=guns]:visible'); if (card) { await card.tap(); await settle(p); await p.screenshot({ path: `${TMP}s_${TAG}_${size}_open2_${v}.png` }); }
        await p.evaluate(() => document.documentElement.classList.remove('c7open')); await p.tap('#c7menu').catch(() => {}); await settle(p); await p.screenshot({ path: `${TMP}s_${TAG}_${size}_menu_${v}.png` }); await p.evaluate(() => document.documentElement.classList.remove('c7menu', 'c7open')); await settle(p); } } }
  if (p.errors.length) console.log('ERRORS', size, p.errors.slice(0, 3)); await p.context().close(); }));
writeFileSync(`${TMP}res_${TAG}${EN ? '_en' : ''}_${KIND}.json`, JSON.stringify(res));
for (const size of sizes) for (const st of states) for (const v of vars) { const m = res[size][st][v]; console.log(size.padEnd(6), st.padEnd(7), v.padEnd(5), `常驻 ${m.fixed}%  加临时 ${m.withTrans}%  摇杆圈 ${m.ring}%  空档(常驻) ${m.holeFixed.w}×${m.holeFixed.h}% [高≥65%时宽 ${m.holeFixed.w65}% / 宽≥55%时高 ${m.holeFixed.h55}%]  空档(含临时) ${m.holeAll.w}×${m.holeAll.h}% [${m.holeAll.w65}/${m.holeAll.h55}]`, JSON.stringify(m.parts)); }
await browser.close();
