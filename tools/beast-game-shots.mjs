// The three beasts in the running game, with a squad and a tank beside them (C-092). node tools/beast-game-shots.mjs [out folder] [dog,charger,siege] [night,day] [shanghai,tokyo] [tag]
// Every picture is a staged moment of the real match: the bodies are put on the road inside gate GATE and then run by the rules.
import { launch, pack, rig } from './weapon-lib.mjs'; import { mkdirSync, statSync } from 'node:fs';
const [out = 'E:/last-street/.tmp/c092/shots', what = 'dog,charger,siege', times = 'night,day', cities = 'shanghai', tag = 'v1'] = process.argv.slice(2), url = process.env.PAGE || await pack('c092'), { browser, open } = await launch(); mkdirSync(out, { recursive: true });
/** A picture taken after the page has thrown its frame away is black, and a small file: draw it again. */
async function shoot(page, path) { for (let k = 0; k < 6; k++) { await page.evaluate(() => __step(1e-4, 1)); await page.screenshot({ path, type: 'jpeg', quality: 92 }); if (statSync(path).size > 260e3) return; await page.evaluate(() => __step(1 / 60, 4)); } console.log('black', path); }
try {
  for (const city of cities.split(',')) for (const time of times.split(',')) {
    const page = await open(url, `go=1&city=${city}&seed=3&slot=0&bots=1&time=${time}&tier=high&t=${process.env.T ?? 70}&gate=${process.env.GATE ?? 0}&back=${process.env.BACK ?? -96}`); await rig(page);
    for (const kind of what.split(',')) {
      const info = await page.evaluate(kind => {
        const S = __S, s = S.state, L = S.L, g = +(new URLSearchParams(location.search).get('gate') ?? 0), G = L.GATES[g]; S.beasts.clear(); s.foes.length = 0; S.field.walkers.fill(0); S.field.runners.fill(0);
        s.phase = 'wave'; s.phaseT = 0; s.phaseLen = 64; const at = (f, k) => [G.x + G.d[0] * f - G.d[1] * k, G.z + G.d[1] * f + G.d[0] * k], out = Math.atan2(G.d[0], G.d[1]);
        const put = (slot, unit, f, k) => { __kind(slot, unit); const [x, z] = at(f, k); __at(slot, { x, z, ry: out, aim: out, down: false, hp: s.players[slot].maxHp }); }; for (let i = 3; i < s.players.length; i++) __at(i, { x: L.TOWER.x + 30, z: L.TOWER.z + (i % 9) * 4 });
        const back = kind === 'ram' ? -22 : +(new URLSearchParams(location.search).get('back') ?? -96); __step(0.1, 170, false); s.foes.length = 0; put(0, 'wick', back, 2); put(1, 'anvil', back + 1, -5); put(2, 'wick', back - 8, 3); s.gates.forEach((o, i) => { if (i === g) { o.hp = 0; o.broken = true; for (const c of L.gateCells[i].wall) S.field.shut[c] = 0; } });
        const base = { dog: back + 17, charger: back + 28, siege: back + 25, ends: back + 22, ram: 16 }[kind]; __step(1 / 60, 90);
        if (kind === 'dog' || kind === 'ends') { S.beasts.pack(g, 14); let i = 0; for (const f of s.foes) { const [x, z] = at(base + (i % 5) * 2.4, (i % 4 - 1.5) * 3 + (i % 3)); Object.assign(f, { x, z, block: -1 }); i++; } }
        if (kind === 'charger') { S.beasts.herd(g, 6); let i = 0; for (const f of s.foes) { const [x, z] = at(base + (i % 2) * 1.5, (i - 2.5) * 3.1); Object.assign(f, { x, z, ry: out + Math.PI, a: out + Math.PI, state: 'paw', hitT: 1.2, left: 40, struck: 0 }); i++; } S.beasts.herds.forEach(h => { h.phase = 'run'; h.gate = g; }); }
        if (kind === 'ends') { S.beasts.herd(g, 4); let i = 0; for (const f of s.foes) if (f.type === 'charger') { const [x, z] = at(base + 8, (i - 1.5) * 4); Object.assign(f, { x, z, ry: out + Math.PI, state: 'halt', hitT: 9 }); i++; } }
        if (kind === 'ram') { s.gates[g].hp = s.gates[g].maxHp; s.gates[g].broken = false; for (const c of L.gateCells[g].wall) S.field.shut[c] = 1; }
        if (kind === 'siege' || kind === 'ram') { const [x, z] = at(base, 0); s.foes.push({ id: S.nextId++, type: 'siege', gate: g, hp: 92000, maxHp: 92000, state: 'walk', hitT: 2, t: 0, x, z, ry: out + Math.PI }); }
        return { road: [G.x, G.z, G.d], foes: s.foes.length };
      }, kind);
      if (kind === 'ends') await page.evaluate(() => { __step(1 / 60, 12); const S = __S, s = S.state; s.foes.forEach((f, i) => { if (i % 2) S.hitFoe(f, 1e6, 0, 'rifle'); }); const b = s.foes.filter(f => f.hp > 0); if (b.length) { const x = b.reduce((a, f) => a + f.x, 0) / b.length, z = b.reduce((a, f) => a + f.z, 0) / b.length; S.ev({ t: 'blast', x, z, r: 12, w: 'cannon' }); b.forEach(f => S.hitFoe(f, 1e6, 0, 'cannon')); } });
      if (kind === 'ram') await page.evaluate(() => __until("S.state.foes.some(f => f.state === 'ram')", 900));
      const steps = { ends: [12, 30, 90], ram: [30, 52, 70], dog: [12, 40, 80], charger: [40, 95, 120], siege: [40, 130, 230] }[kind]; let was = 0;
      for (const [i, n] of steps.entries()) { await page.evaluate(n => __step(1 / 60, n), n - was); was = n; await shoot(page, `${out}/${kind}_${city}_${time}_${tag}${'abc'[i]}.jpg`); }
      console.log(city, time, kind, JSON.stringify(info), JSON.stringify(await page.evaluate(() => ({ foes: __S.state.foes.map(f => f.type + ':' + f.state).slice(0, 8), calls: __info().calls }))));
    }
    if (page.errors.length) console.log('errors', page.errors.slice(0, 4)); await page.close();
  }
} finally { await browser.close(); }
