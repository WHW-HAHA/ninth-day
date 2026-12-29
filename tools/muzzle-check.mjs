// Do the guns of all twelve models (four units, three arsenals) fire from where their barrels end, and is no muzzle ever in the ground? node tools/muzzle-check.mjs [label] [page] [cases]
// Three parts. model: the point a model calls its muzzle is the end of the barrel that is drawn, near and far version alike. fire: every tracer, flash and rocket starts at such a point while the unit really shoots.
// ground: whatever the squad does, every rifle stays above the street, and so does every round. cases: names of units (anvil, rain, wick, owl), arsenals (cn, us, ru) or of things the squad does (idle, walk, …); comma between them.
import { launch } from './weapon-lib.mjs'; import { mkdirSync } from 'node:fs';
const label = process.argv[2] ?? 'now', PAGE = process.argv[3] || 'file:///E:/last-street/docs/play/lab.html', OUT = 'E:/last-street/.tmp/muzzle', LOW = 0.35, SYS = ['cn', 'us', 'ru'], KINDS = ['anvil', 'rain', 'wick', 'owl']; mkdirSync(OUT, { recursive: true });
const { browser, open } = await launch(); let bad = 0;
const ask = process.argv[4]?.split(','), pick = (list, all) => { const l = ask ? all.filter(x => ask.includes(x)) : all; return l.length ? l : list; };
const say = (good, name, text, page) => { if (!good) bad++; console.log(good ? 'ok  ' : 'FAIL', name.padEnd(16), text, page.errors.slice(0, 1).join().slice(0, 200)); };
const enter = async (kind, sys) => { const page = await open(PAGE, `go=1&kind=${kind}&slot=3&seed=3&time=${process.env.TIME ?? 'day'}`, { w: 1000, h: 640 }); await page.waitForFunction(() => window.__lab?.ready);
  await page.evaluate(([kind, sys]) => { __hold(true); window.G = __lab; G.set.arsenal = sys; G.set.mates = []; G.kind(kind); for (let i = 0; i < 10; i++) __step(0.1, 1, false); }, [kind, sys]); return page; };

/** Where the barrels of one unit end: every point its model names, and for the rocket truck every tube. */
const POINTS = () => { window.points = () => { const u = __units()[__info().me], d = u.model.userData, P = d.parts, l = [], add = (n, o) => o && l.push([n, o, __at3(o)]);
  if (u.kind === 'anvil') { d.muzzles.forEach(o => add('gun', o)); add('mg', d.mg); } else if (u.kind === 'owl') { add('gun', d.muzzle); add('pod', d.podL); add('pod', d.podR); } else if (u.kind === 'wick') { d.soldiers.forEach((m, i) => add('rifle' + i, m.muzzle)); add('gatling', d.gatling.muzzle); add('tube', d.launcher.muzzle); }
  else { const o = d.muzzle, keep = o.position.clone(); for (const t of d.at.tubes) { o.position.set(...t); l.push(['tube', o, __at3(o), t]); } o.position.copy(keep); } return l; }; };

async function model(page, name) {
  const r = await page.evaluate(() => { const u = __units()[__info().me], d = u.model.userData, sk = d.body.skeleton, out = [];
    const rest = b => { const i = sk.bones.indexOf(b), e = sk.boneInverses[i].elements; return [-e[12], -e[13], -e[14]]; };
    for (const thin of d.lite ? [false, true] : [false]) { d.lite?.(thin); const p = d.body.geometry.attributes.position, n = p.count;
      for (const [k, o, , t] of points()) { if (k === 'pod' || k === 'mg') continue;                                                         // a pod is a box and the hull gun sits in the mantlet: they have no pipe of their own to measure
        const own = new Set(({ gun: ['barrelL', 'barrelR', 'gun'], tube: ['box', 'tube', 'round'], gatling: ['gat', 'barrels'], rifle0: ['rifle'], rifle1: ['rifle1'], rifle2: ['m2arms'], rifle3: ['rifle3'] })[k].map(b => sk.bones.findIndex(q => q?.name === b))), si = d.body.geometry.attributes.skinIndex;      // only what hangs on the weapon itself counts
        const b = rest(o.parent), q = t ?? o.position.toArray(), m = b.map((v, i) => v + q[i]); let end = -1e9, past = 0; const wide = k !== 'tube' ? 0.3 : thin ? 3 : 0.45;      // the far version of a rack has no mouths drawn: its front face counts; the beams that stand out beside it are measured in the near version
        for (let i = 0; i < n; i++) { if (!own.has(si.getX(i)) || Math.hypot(p.getX(i) - m[0], p.getY(i) - m[1]) > wide) continue; const z = p.getZ(i) - m[2]; const box = thin && k === 'tube'; if (Math.abs(z) < (box ? 0.4 : 0.75)) end = Math.max(end, z); if (!box && z > 0.75 && z < 6) past++; }
        out.push([k + (thin ? ' far' : ''), end, past]); } } d.lite?.(false); return out; });
  const off = r.filter(([, e, past]) => e < -0.75 || e > 0.12 || past), worst = Math.min(...r.map(o => o[1])); say(!off.length, name + ' model', `${r.length} barrels, the point lies ${(-Math.max(...r.map(o => o[1]))).toFixed(2)} to ${(-worst).toFixed(2)} m in front of the end that is drawn${off.length ? ' WRONG ' + JSON.stringify(off.slice(0, 4)) : ''}`, page);
}
async function fire(page, kind, name) {
  await page.evaluate(() => { G.set.n = 1500; G.set.far = 40; G.set.god = G.set.ammo = G.set.cd = true; G.keep(); G.clear(); G.fill(); window.Y = []; const near = (x, y, z) => { let b = 1e9, w = ''; for (const [k, , q] of points()) { const d = Math.hypot(q[0] - x, q[1] - y, q[2] - z); if (d < b) { b = d; w = k; } } return [b, w]; };
    const me = __units()[__info().me], own = (x, z) => Math.hypot(x - me.x, z - me.z) < 8, f = __fx.tracer, h = __fx.trail; __fx.tracer = function (x, y, z, ex, ey, ez, v, ...r) { if (own(x, z) && v < 300 && !(me.kind === 'wick' && y > 3.2)) Y.push(near(x, y, z)); return f.call(this, x, y, z, ex, ey, ez, v, ...r); };
    __fx.trail = function (x, y, z, ...r) { if (own(x, z)) { const q = near(x, y, z); if (me.kind === 'rain') q[1] += [x, z].map(v => (v * 10 | 0)).join(); Y.push(q); } return h.call(this, x, y, z, ...r); }; });
  await page.mouse.move(500, 120); await page.evaluate(() => { for (let i = 0; i < 150; i++) __step(1 / 60, 1, i % 6 === 0); }); await page.keyboard.press('Space'); await page.evaluate(() => { for (let i = 0; i < 330; i++) __step(1 / 60, 1, i % 6 === 0); });
  const r = await page.evaluate(() => { const by = {}; for (const [d, k] of Y) { const o = by[k.replace(/tube-?\d.*/, 'tube')] ??= [0, 0]; o[0]++; o[1] = Math.max(o[1], d); } return by; }), want = { anvil: ['gun', 'mg'], rain: ['tube'], owl: ['gun', 'pod'], wick: ['rifle0', 'rifle1', 'rifle2', 'rifle3', 'gatling', 'tube'] }[kind], miss = want.filter(k => !r[k]), far = Math.max(...Object.values(r).map(o => o[1]));
  await page.screenshot({ path: `${OUT}/${label}-${name}.jpg`, type: 'jpeg', quality: 92 }); say(!miss.length && far < 0.12, name + ' fire', Object.entries(r).map(([k, [n]]) => `${k} ${n}`).join(', ') + `; furthest from a muzzle ${far.toFixed(2)} m${miss.length ? ' NOTHING FROM ' + miss : ''}`, page);
}

// n: zombies; keys: held; ability: the gatling; hurt: share of health; from: first second that counts
const cases = { idle: {}, walk: { keys: ['w'] }, sprint: { keys: ['Shift', 'w'] }, fight: { n: 900 }, back: { n: 900, keys: ['s'] }, side: { n: 900, keys: ['a'] }, gatling: { n: 900, ability: true }, draw: { n: 900, ability: true, len: 14 }, stow: { n: 900, ability: true, len: 412 }, gatlingBack: { n: 900, ability: true, keys: ['s'] }, reload: { n: 900, dry: true }, hurt: { n: 900, hurt: 0.25 }, down: { n: 900, down: true } };
async function ground(page, n, sys) { const c = cases[n];
  await page.evaluate(c => { G.set.n = c.n ?? 0; G.set.god = !c.down; G.keep(); G.clear(); if (c.n) G.fill(); if (c.hurt) { G.set.god = false; G.p.hp = G.p.maxHp * c.hurt; } window.Y = []; const f = __fx.tracer; __fx.tracer = function (x, y, z, ...r) { Y.push(y); return f.call(this, x, y, z, ...r); }; __step(1 / 60, 1); }, c);
  await page.mouse.move(500, 120); for (let i = 0; i < 12; i++) await page.mouse.wheel(0, -240); for (const k of c.keys ?? []) await page.keyboard.down(k);
  const run = k => page.evaluate(([k, c]) => { const lo = [9, 9, 9, 9]; for (let i = 0; i < k; i++) { if (c.hurt) G.p.hp = G.p.maxHp * c.hurt; if (c.dry && i === 60) G.p.ammo = Math.min(G.p.ammo, 3); if (c.down && !G.p.down) { G.p.hp = Math.min(G.p.hp, 5); const f = G.S.field; f.walkers[G.S.L.cellOf(G.p.x, G.p.z)] = 6; } if (c.ability && i === 20) { G.p.cd = 0; } __step(1 / 60, 1, i % 3 === 0); __muzzles().forEach((y, j) => { lo[j] = Math.min(lo[j], y); }); } return lo; }, [k, c]);
  let lo = await run(40); if (c.ability) { await page.keyboard.press('Space'); } const b = await run(c.len ?? 200); lo = lo.map((v, i) => Math.min(v, b[i])); await page.evaluate(() => __step(1 / 60, 1)); await page.screenshot({ path: `${OUT}/${label}-wick.${sys}-${n}.jpg`, type: 'jpeg', quality: 92 });
  const s = await page.evaluate(() => ({ n: Y.length, lo: Y.length ? Math.min(...Y) : null, under: Y.filter(y => y < 0.3).length, gat: G.p.gat, down: G.p.down })), want = c.down ? 0 : c.hurt ? 0.3 : LOW /* the badly hurt lie on their elbows */, good = lo.every(v => v >= want) && !s.under && (!c.down || s.down) && (!c.ability || n === 'stow' || s.gat > 0);
  say(good, `wick.${sys} ${n}`, `lowest muzzle ${lo.map(v => v.toFixed(2)).join(' / ')}  rounds ${s.n} lowest start ${s.lo?.toFixed(2)} too low ${s.under} ${s.gat > 0 ? 'gatling on' : ''} ${s.down ? 'down' : ''}`, page);
}
const jobs = [], acts = ask?.some(a => KINDS.includes(a)) && !ask.some(a => a in cases) ? [] : pick(Object.keys(cases), Object.keys(cases)), kinds = ask?.some(a => a in cases) && !ask.some(a => KINDS.includes(a)) ? [] : pick(KINDS, KINDS);
for (const sys of pick(SYS, SYS)) { for (const kind of kinds) jobs.push(async () => { const page = await enter(kind, sys), name = `${kind}.${sys}`; try { await page.evaluate(POINTS); await model(page, name); await fire(page, kind, name); } finally { await page.close(); } }); for (const n of acts) jobs.push(async () => { const page = await enter('wick', sys); try { await ground(page, n, sys); } finally { await page.close(); } }); }
try { await Promise.all([0, 1, 2, 3].map(async () => { for (let j; (j = jobs.shift());) try { await j(); } catch (e) { bad++; console.log('FAIL', String(e).slice(0, 400)); } })); } finally { await browser.close(); }
console.log(bad ? `${bad} failed` : 'all passed'); process.exitCode = bad ? 1 : 0;
