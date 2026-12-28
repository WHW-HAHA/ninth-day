// node tools/shanghai-shots.mjs [VER=v1] [only=名字,名字]：上海素材的验收图和数字。真实显卡（tools/weapon-lib.mjs 的 launch）。图在 docs/play/draft/shanghai/<VER>_*.png。
import { launch } from './weapon-lib.mjs'; import { pathToFileURL } from 'node:url'; import { writeFileSync } from 'node:fs';
const VER = process.env.VER ?? 'v1', only = (process.env.ONLY ?? '').split(',').filter(Boolean), dir = 'E:/last-street/docs/play/draft/shanghai', url = pathToFileURL(dir + '/index.html').href, { browser, open } = await launch(), nums = {};
const want = n => !only.length || only.some(o => n.includes(o));
const shot = async (page, name) => { await page.waitForTimeout(250); await page.screenshot({ path: `${dir}/${VER}_${name}.png` }); console.log(name); };
const D = Math.PI / 180, pol = (r, a) => [2 + r * Math.cos(a * D), r * Math.sin(a * D)];
for (const time of ['night', 'day']) {
  if (!want(time) && only.length && !only.some(o => ['map', 'game', 'near', 'pad'].some(k => o.includes(k)))) continue;
  const page = await open(url, `time=${time}&tier=high`, { w: 1920, h: 1080 });
  if (want('map')) { await page.evaluate(() => __view({ map: 1 })); await shot(page, `map_${time}`); }
  for (const [n, x, z] of [['plaza', 2, 10], ['bridge', 34, -112], ['bund', 108, 6], ['lilong', -120, -52], ['oldtown', -98, 128]]) if (want('game')) { await page.evaluate(([x, z]) => __view({ x, z }), [x, z]); await shot(page, `game_${n}_${time}`); }
  if (want('near')) { const g = await page.evaluate(() => { const l = __plan.items.filter(q => q.kind === 'gate'); l.sort((p, q) => Math.cos(q.a) - Math.cos(p.a)); return l[0] && { x: l[0].x, z: l[0].z, a: l[0].a }; }); if (g) { const nx = Math.sin(g.a), nz = Math.cos(g.a); await page.evaluate(o => __cam(o), { pos: [g.x + nx * 15 + nz * 3, 7.5, g.z + nz * 15 - nx * 3], look: [g.x, 3.6, g.z], fov: 50, near: 0.5, fog: 0.5 }); await shot(page, `near_gate_${time}`); } }
  if (want('near')) for (const [n, o] of Object.entries({
    bridge: { pos: [-14, 20, -84], look: [38, 3, -137], fov: 36, fog: 0.5 },
    bund: { pos: [176, 20, 138], look: [128, 34, -10], fov: 50, fog: 0.3 },
    lilong: { pos: [-112, 20, -8], look: [-140, 3, -60], fov: 36, fog: 0.5 },
    tower: { pos: [2, 62, 150], look: [2, 30, 0], fov: 30, fog: 0.5 },
  })) { await page.evaluate(o => __cam(o), o); await shot(page, `near_${n}_${time}`); }
  await page.close();
}
if (want('ground')) { const page = await open(url, 'time=day&tier=high&only=ground', { w: 1920, h: 1080 }); await page.evaluate(() => __view({ map: 1 })); await shot(page, 'ground_day'); await page.close(); }
if (want('sheet')) for (const s of ['lilong', 'deco', 'bund', 'godown', 'street', 'tower']) for (const time of ['day', 'night']) { if (only.length && !only.some(o => o === 'sheet' || o.includes(s))) continue; const page = await open(url, `time=${time}&tier=high&sheet=${s}`, { w: 1920, h: s === 'tower' ? 1500 : 820 }); const w = await page.evaluate(() => window.__sheetW);
  await page.evaluate(([w, s]) => __cam(s === 'tower' ? { pos: [0, 78, 150], look: [0, 34, 0], fov: 32, fog: 0.4 } : { pos: [0, w * 0.34 + 16, w * 0.62 + 20], look: [0, s === 'street' ? 3 : 9, -6], fov: 30, fog: 0.4 }), [w, s]); await shot(page, `sheet_${s}_${time}`); await page.close(); }
if (want('pad')) for (const time of ['night', 'day']) { const page = await open(url, `time=${time}&tier=pad`, { w: 1133, h: 744, dpr: 2 }); const r = {}; for (const [n, o] of Object.entries({ plaza: { x: 2, z: 10 }, bridge: { x: 34, z: -112 }, bund: { x: 108, z: 6 }, lilong: { x: -120, z: -52 }, map: { map: 1 } })) { await page.evaluate(o => __view(o), o); r[n] = (await page.evaluate(() => __stats())); if (n === 'bund') await shot(page, `pad_bund_${time}`); } nums[time] = { all: r.plaza.cityTrisAll, meshes: r.plaza.meshes, signs: r.plaza.signs, lamps: r.plaza.lamps, byClass: r.plaza.byClass, textures: r.plaza.textures, views: Object.fromEntries(Object.entries(r).map(([k, v]) => [k, { city: v.inView, frame: v.frame }])) }; if (time === 'night') nums.infos = await page.evaluate(() => { const l = __infos(), ok = l.filter(q => q.pad && Math.max(...q.pad) >= 12 && Math.min(...q.pad) >= 8).length; return { buildings: l.length, padOk: ok, walls: l.reduce((a, q) => a + (q.walls ?? 0), 0), anchors: l.reduce((a, q) => a + (q.anchors ?? 0), 0) }; }); await page.close(); }
if (Object.keys(nums).length) { writeFileSync(`${dir}/${VER}_numbers.json`, JSON.stringify(nums, null, 1)); console.log(JSON.stringify(nums, null, 1)); }
await browser.close();
