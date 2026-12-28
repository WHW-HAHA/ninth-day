// Is every soldier's muzzle above the ground, whatever he does, and does every round start above it? node tools/muzzle-check.mjs [label] [page] [cases]
import { launch } from './weapon-lib.mjs'; import { mkdirSync } from 'node:fs';
const label = process.argv[2] ?? 'now', PAGE = process.argv[3] || 'file:///E:/last-street/docs/play/lab.html', OUT = 'E:/last-street/.tmp/muzzle', LOW = 0.35; mkdirSync(OUT, { recursive: true });
const { browser, open } = await launch(); let bad = 0;
// n: zombies; keys: held; ability: the gatling; hurt: share of health; from: first second that counts
const only = process.argv[4]?.split(','), cases = { idle: {}, walk: { keys: ['w'] }, sprint: { keys: ['Shift', 'w'] }, fight: { n: 900 }, back: { n: 900, keys: ['s'] }, side: { n: 900, keys: ['a'] }, gatling: { n: 900, ability: true }, draw: { n: 900, ability: true, len: 14 }, stow: { n: 900, ability: true, len: 412 }, gatlingBack: { n: 900, ability: true, keys: ['s'] }, reload: { n: 900, dry: true }, hurt: { n: 900, hurt: 0.25 }, down: { n: 900, down: true } };
try { await Promise.all([0, 1, 2].map(async w => { for (const [n, c] of Object.entries(cases).filter(([n]) => !only || only.includes(n)).filter((_, i) => i % 3 === w)) {
  const page = await open(PAGE, `go=1&kind=wick&slot=3&seed=3&time=${process.env.TIME ?? 'day'}`, { w: 1000, h: 640 });
  try {
    await page.waitForFunction(() => window.__lab?.ready); await page.evaluate(() => { __hold(true); window.G = __lab; for (let i = 0; i < 10; i++) __step(0.1, 1, false); });
    await page.evaluate(c => { G.set.n = c.n ?? 0; G.set.god = !c.down; G.keep(); G.clear(); if (c.n) G.fill(); if (c.hurt) { G.set.god = false; G.p.hp = G.p.maxHp * c.hurt; } window.Y = []; const f = __fx.tracer; __fx.tracer = function (x, y, z, ...r) { Y.push(y); return f.call(this, x, y, z, ...r); }; __step(1 / 60, 1); }, c);
    await page.mouse.move(500, 120); for (let i = 0; i < 12; i++) await page.mouse.wheel(0, -240); for (const k of c.keys ?? []) await page.keyboard.down(k);
    const run = k => page.evaluate(([k, c]) => { const lo = [9, 9, 9, 9]; for (let i = 0; i < k; i++) { if (c.hurt) G.p.hp = G.p.maxHp * c.hurt; if (c.dry && i === 60) G.p.ammo = Math.min(G.p.ammo, 3); if (c.down && !G.p.down) { G.p.hp = Math.min(G.p.hp, 5); const f = G.S.field; f.walkers[G.S.L.cellOf(G.p.x, G.p.z)] = 6; } if (c.ability && i === 20) { G.p.cd = 0; } __step(1 / 60, 1, i % 3 === 0); __muzzles().forEach((y, j) => { lo[j] = Math.min(lo[j], y); }); } return lo; }, [k, c]);
    let lo = await run(40); if (c.ability) { await page.keyboard.press('Space'); } const b = await run(c.len ?? 200); lo = lo.map((v, i) => Math.min(v, b[i])); await page.evaluate(() => __step(1 / 60, 1)); await page.screenshot({ path: `${OUT}/${label}-${n}.jpg`, type: 'jpeg', quality: 92 });
    const s = await page.evaluate(() => ({ n: Y.length, lo: Y.length ? Math.min(...Y) : null, under: Y.filter(y => y < 0.3).length, gat: G.p.gat, down: G.p.down })), want = c.down ? 0 : c.hurt ? 0.3 : LOW /* the badly hurt lie on their elbows */, good = lo.every(v => v >= want) && !s.under && (!c.down || s.down) && (!c.ability || n === 'stow' || s.gat > 0); if (!good) bad++;
    console.log(good ? 'ok  ' : 'FAIL', n.padEnd(12), 'lowest muzzle: gunner', lo.map(v => v.toFixed(2)).join(' / '), ' rounds', s.n, 'lowest start', s.lo?.toFixed(2), 'too low', s.under, s.gat > 0 ? 'gatling on' : '', s.down ? 'down' : '', page.errors.slice(0, 1).join().slice(0, 200));
  } catch (e) { bad++; console.log('FAIL', n, String(e).slice(0, 300)); } await page.close();
} })); } finally { await browser.close(); }
console.log(bad ? `${bad} failed` : 'all passed'); process.exitCode = bad ? 1 : 0;
