// node tools/ruin-game.mjs <name> <out prefix> [night|day] [scene,...] — houses coming down in the real game, played by a real player tank (mouse and Ctrl), on the real graphics card. PAGE=dir takes a packed build instead of docs/play.
// Scenes: fresh (just come down), after (the street afterwards), map (the small map), horde (the horde goes round it).
import { launch, rig } from './weapon-lib.mjs'; import { pathToFileURL } from 'node:url'; import { writeFileSync } from 'node:fs';
const [, , out = '.tmp/ruin/g', time = 'night', want = 'fresh,after,map,horde'] = process.argv, dir = process.env.PAGE ?? 'E:/last-street/docs/play', tier = process.env.TIER ?? 'high';
const { browser, open } = await launch(), url = pathToFileURL(`${dir}/index.html`).href;
const size = process.env.PAD ? { w: 1133, h: 744, dpr: 2, touch: false } : { w: 1920, h: 1080, dpr: +(process.env.DPR ?? 1) };
const p = await open(url, `seed=12&t=100&tier=${tier}&kind=anvil&slot=3&time=${time}&name=me&bots=0&go=1`, size); await rig(p);
/* the house: at least five floors, along the north road; the tank stands across the street */
const got = await p.evaluate(() => {
  const S = __S, R = S.ruin, P = R.ground.plan, L = S.L; for (const q of S.state.players) if (q.slot !== 3) { q.down = true; q.respawnT = 1e9; q.x = q.z = 2000; }
  const best = P.houses.filter(h => !h.turned && h.b.floors >= 5 && h.b.floors <= 8 && h.cz < -60 && h.cz > -190 && (Math.abs(h.b.x0) < 16 || Math.abs(h.b.x1) < 16)).sort((a, b) => b.count - a.count)[0], b = best.b, left = b.x1 < 0;
  const x = left ? 7 : -7, z = Math.min(b.z1 - 4, (b.z0 + b.z1) / 2 + 6); window.__h = best; __at(3, { x, z, ry: left ? -Math.PI / 2 : Math.PI / 2 }); window.__wx = left ? b.x1 : b.x0; __step(1 / 60, 2, false); return { id: best.id, b, x, z, left };
});
console.log(JSON.stringify(got)); 
/* the picture as the player has it, and one from nearer by (NEAR=metres), looking at the front of the house */
const near = +(process.env.NEAR ?? 0), shot = async n => {
  await p.screenshot({ path: `${out}_${n}.png` }); if (!near) return;
  await p.evaluate(d => { const r = __view({}), up = r.update, b = __h.b, o = { base: r.base, d: r.d, x: r.x, z: r.z }; r.base = r.d = d; r.update = t => up.call(r, t, __wx + (b.x0 > 0 ? 3 : -3), (b.z0 + b.z1) / 2 + 3, true); document.body.classList.add('bare'); __step(1e-4, 1); window.__back = () => { r.update = up; Object.assign(r, o); __step(1e-4, 1); }; }, near);
  await p.screenshot({ path: `${out}_${n}_near.png` }); await p.evaluate(() => __back());
};
await p.evaluate(() => { window.__run = (sec, src) => { const f = src ? new Function('return ' + src) : null; for (let i = 0; i < sec * 60; i++) { const v = __S.state.players[3]; v.hp = v.maxHp; v.ammo = Math.max(v.ammo, 20); if (!window.__war) { for (const z of __S.state.zones) { z.light = 1; z.dark = false; } for (const g of __S.state.gates) { g.hp = g.maxHp; g.broken = false; }; } __step(1 / 60, 1, false); if (f?.()) { __step(1e-4, 1); return i / 60; } } __step(1e-4, 1); return -1; }; });
await p.mouse.move(got.left ? 700 : 1220, 480); await p.keyboard.down('ControlLeft');
const t = await p.evaluate(() => { const before = __S.ruin.ruin.left.slice(); window.__b = before; return [__run(40, '__S.ruin.ruin.left.some((v,i)=>v<__b[i])'), __S.state.players[3].aim, __S.log]; }); console.log('first floor fell after', t);
if (want.includes('fresh')) { await p.evaluate(() => __run(0.55)); await shot('fresh1'); await p.evaluate(() => __run(0.5)); await shot('fresh2'); }
const down = '(()=>{let n=0;for(let i=__h.first;i<__h.first+__h.count;i++)n+=__S.ruin.ruin.left[i]>0;return n<=__h.count*0.35})()'; let T = 0; for (const dy of [0, -90, 90, -170, 40, -40, 150, -90, 90, 0, -170, 60, -60, 0, 100, -100]) { await p.mouse.move(got.left ? 700 : 1220, 480 + dy); const t = await p.evaluate(d => __run(8, d), down); T += t < 0 ? 8 : t; if (t >= 0) break; }
console.log('house down after', T, await p.evaluate(() => [...__S.ruin.ruin.left.slice(__h.first, __h.first + __h.count)].join()));
await p.evaluate(() => __run(1.2)); await shot('down1'); await p.keyboard.up('ControlLeft'); await p.evaluate(() => __run(14)); if (want.includes("after")) await shot("after");
console.log(JSON.stringify(await p.evaluate(() => ({ cost: __cost(), ruins: __ruins().stats, heaps: __ruins().ground.heaps.length, top: Math.max(...__ruins().ground.high) }))));
if (want.includes('map')) await p.screenshot({ path: `${out}_map.png`, clip: process.env.CLIP ? JSON.parse(process.env.CLIP) : undefined });
if (want.includes('horde')) {
  /* a narrow street between two houses that lie on it from both sides: what comes down the street has to go round by the next one, or climb */
  const spot = await p.evaluate(() => {
    const S = __S, R = S.ruin, H = R.ground.plan.houses.filter(h => !h.turned && h.b.floors >= 5), L = S.L; let best = null;
    for (const a of H) for (const b of H) { const gap = b.b.x0 - a.b.x1, z0 = Math.max(a.b.z0, b.b.z0), z1 = Math.min(a.b.z1, b.b.z1); if (gap < 7 || gap > 22 || z1 - z0 < 14 || Math.abs(a.cz) > 170 || Math.abs(a.cx) > 170) continue; const z = (z0 + z1) / 2, x = a.b.x1 + gap / 2; if (Math.hypot(x, z) < 70) continue; const v = gap - (z1 - z0) * 0.2 - Math.min(a.b.floors, b.b.floors) + (z > 0 ? 30 : 0); if (!best || v < best.v) best = { v, a: a.id, b: b.id, x, z, gap, z0, z1 }; }
    window.__war = 0; const books = R.limit, P = R.ground.plan; for (const id of [best.a, best.b]) { const h = P.houses[id]; for (let k = 0; k < 3; k++) for (let i = h.first; i < h.first + h.count; i++) { const q = P.bays[i]; R.ruin.hit('bomb', q.mx, 2, q.mz, 3); } }
    S.state.players[3].x = best.x; S.state.players[3].z = best.z + 60; __run(9); return best;
  }); console.log(JSON.stringify(spot));
  await p.evaluate(o => { const S = __S, N = 160; window.__war = 1; const u = S.state.players[3]; window.__feed = () => { u.x = o.x + 12; u.z = o.z + 58; u.hp = u.maxHp; u.ammo = u.reload = 0; for (let c = 0; c < N * N; c++) { const x = S.L.cellX(c), z = S.L.cellZ(c); if (Math.abs(x - o.x) < o.gap / 2 && z < o.z0 - 14 && z > o.z0 - 46 && S.L.grid.walk[c]) S.field.walkers[c] = Math.max(S.field.walkers[c], 7); } };
    const r = __view({}), up = r.update; r.update = t => up.call(r, t, o.x, o.z - 8, true); r.base = r.d = 150; }, spot);
  for (let k = 1; k <= 3; k++) { await p.evaluate(() => { for (let k = 0; k < 6; k++) { __feed(); for (let i = 0; i < 60; i++) { for (const z of __S.state.zones) { z.light = 1; z.dark = false; } __step(1 / 60, 1, false); } } __step(1e-4, 1); }); await p.screenshot({ path: `${out}_horde${k}.png` }); }
}
if (p.errors.length) { console.log('ERRORS', p.errors.slice(0, 5)); process.exitCode = 1; } await browser.close();
