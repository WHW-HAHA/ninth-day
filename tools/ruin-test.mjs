// node tools/ruin-test.mjs : the rules of breaking buildings (src/ruin/rules.js). About ten seconds.
import { Ruin, Way, planOf, cost, pace, tough, dirOf, RUIN, UNIT, FLOOR } from '../src/ruin/rules.js';
import { layout as L } from '../src/shared/layout.js';
const { BAYS, bays, houses, houseOf, cellBay, open, home: HOME } = planOf(L);
let bad = 0, n = 0; const ok = (t, name, more = '') => { n++; if (!t) bad++; console.log(`${t ? 'ok  ' : 'FAIL'} ${name}${more ? ' · ' + more : ''}`); };
const C = L.grid.n ** 2, rng = a => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const same = (a, b) => Buffer.compare(Buffer.from(a.buffer, a.byteOffset, a.byteLength), Buffer.from(b.buffer, b.byteOffset, b.byteLength)) === 0;
const alike = (a, b) => ['left', 'wear', 'hole', 'spot', 'held', 'doom', 'high'].every(k => same(a[k], b[k])) && a.tick === b.tick && a.drops.length === b.drops.length && a.falls.length === b.falls.length;
const books = r => r.total() + r.books.worn === r.books.made;
/** A long, wild bombardment. each(r, tick) after every tick. */
function storm(seed, ticks, rate, each, r = new Ruin()) { const R = rng(seed), W = ['shell', 'rocket', 'bomb', 'bazooka', 'boss']; for (let t = 0; t < ticks; t++) { if (R() < rate) { const b = bays[Math.floor(R() * BAYS)], s = R() * 4 | 0; r.hit(W[R() * 5 | 0], s === 0 ? b.x1 : s === 1 ? b.x0 : b.x0 + R() * 6, R() * r.left[b.id] * FLOOR, s === 2 ? b.z1 : s === 3 ? b.z0 : b.z0 + R() * 6, R() * 30 | 0, R() - 0.5, R() - 0.5); } r.step(); if (R() < 0.3) r.tread(R() * C | 0, 2); each?.(r, t); } return r; }
const quiet = r => { while (r.falls.length || r.drops.length) r.step(); return r; };

/* plan */
ok(houses.length === L.buildings.filter(b => b.kind === 'house' && b.floors <= 8).length, 'every house of up to eight floors has bays', `${houses.length} houses, ${BAYS} bays of ${Math.min(...bays.map(b => b.area))}-${Math.max(...bays.map(b => b.area))} m2`);
ok(houses.every(h => bays.slice(h.first, h.first + h.count).reduce((s, b) => s + b.area, 0) === (h.b.x1 - h.b.x0) * (h.b.z1 - h.b.z0)), 'bays cover their house exactly');
ok(bays.every(b => b.nb.every((q, s) => q < 0 || bays[q].nb[s ^ 1] === b.id)), 'neighbours agree about each other'); ok(bays.every(b => [b.x0, b.x1, b.z0, b.z1].every(v => v % 3 === 0)), 'cuts lie on the 3 m window grid');

/* determinism, support, books, over a wild match */
const t0 = performance.now(); let floats = 0, drift = 0, steep = 0, inWall = 0, peak = 0, sent = 0, biggest = 0, wired = 0; const page = new Ruin(), a = storm(5, 1500, 0.8, r => {
  if (!books(r)) drift++; const w = r.takeNews(); page.step(r.tick, true); if (w) { page.apply(w); sent += w.length; biggest = Math.max(biggest, w.length); wired++; } peak = Math.max(peak, r.drops.length);
  if (r.tick % 25) return; for (const h of houses) if (!r.falls.some(f => bays[f.bay].house === h.id)) for (let i = h.first; i < h.first + h.count; i++) { const e = r.eff(i); if (e <= 2) continue; const nb = bays[i].nb.filter(q => q >= 0), has = nb.filter(q => r.eff(q) >= e - 2).length; if (nb.length - has >= 2 || nb.length && !has) { const hi = nb.map(q => r.eff(q)).sort((x, y) => y - x); if (e > (hi[nb.length > 1 ? 1 : 0] ?? 0) + 1 && e > 1) floats++; } }
  for (let c = 0; c < C; c++) if (r.high[c]) { if (!open[c]) inWall++; if (r.free(c)) for (const d of [1, L.grid.n]) if (r.free(c + d) && Math.abs(r.high[c] - r.high[c + d]) > RUIN.slope) steep++; }
}), ms = performance.now() - t0, b = storm(5, 1500, 0.8);
quiet(a); page.step(a.tick, true); const down = houses.filter(h => { for (let i = h.first; i < h.first + h.count; i++) if (a.left[i]) return false; return true; }).length;
ok(alike(a, quiet(b)), 'the same hits give the same rubble, bit for bit', `${down} houses flat, ${a.left.reduce((s, v, i) => s + (v < bays[i].floors), 0)} bays broken`);
ok(alike(a, page), 'a page that only gets the messages has the same state', `${(sent / wired).toFixed(1)} bytes a message, largest ${biggest}`);
ok(floats === 0, 'no bay stands without support'); ok(drift === 0, 'every unit of rubble is accounted for in every tick', `${a.books.made} made, ${a.books.worn} worn down`); ok(steep === 0, 'no slope over 35 degrees'); ok(inWall === 0, 'no rubble where none may lie');
{ const r = new Ruin(); let u = 0, v = 0; for (const h of houses) for (let i = h.first; i < h.first + h.count; i++) { r.drop(bays[i], 0, 1, 0, 0); v += bays[i].area * bays[i].floors * FLOOR * RUIN.share; } quiet(r); for (let c = 0; c < C; c++) u += r.high[c]; ok(Math.abs(u * UNIT / v - 1) < 0.005, 'rubble is 30 per cent of the volume that fell', `${(u * UNIT / v * 30).toFixed(2)} %; whole city: highest heap ${Math.max(...r.high) / 10} m`); ok(r.held.every(q => !q), 'nothing left hanging on bays that are gone');
  const w = new Way('horde'); w.start(r, HOME); w.work(); ok(L.gateCells.every(g => g.wall.every(c => w.dist[c] < 0x7fffffff)), 'every gate still reaches the lighthouse when the whole city is down'); }

/* snapshots: taken in the middle of a collapse, both go on to the same end */
{ let all = true, k = 0, most = 0; storm(9, 700, 0.9, r => { if (r.tick % 35) return; const s = r.snapshot(), q = new Ruin().restore(s); most = Math.max(most, s.length); k++; if (!alike(r, q) || !same(q.snapshot(), s)) all = false; }); ok(all, 'restore(snapshot) is the same state', `${k} times, largest ${most} bytes`);
  const r = storm(21, 300, 0.9), q = new Ruin().restore(r.snapshot()), pend = r.falls.length + r.drops.length; quiet(r); quiet(q); ok(pend > 0 && alike(r, q), 'and it ends the same', `${pend} things were in the air`); }
{ const r = new Ruin(), empty = r.snapshot().length; let k = 0; for (const h of houses) if (k < 20) { k++; for (let i = h.first; i < h.first + h.count; i++) r.drop(bays[i], 0, 1, 0, 0); } quiet(r); console.log(`     snapshot: ${empty} bytes untouched, ${r.snapshot().length} with 20 houses flat, ${a.snapshot().length} after the wild match`); }

/* roads */
{ let shut = 0, tries = 0; storm(33, 1200, 1, r => { if (r.tick % 100) return; const w = new Way('horde'); w.start(r, HOME); w.work(); tries++; for (const g of L.gateCells) for (const c of g.wall) if (w.dist[c] === 0x7fffffff) shut++; }); ok(shut === 0, 'the horde has a way from every gate to the lighthouse at any time', `${tries} searches`);
  const r = new Ruin(); for (let c = 0; c < C; c++) if (L.grid.walk[c]) r.high[c] = 255; const w = new Way('horde'); w.start(r, HOME); w.work(); ok(L.gateCells.every(g => w.dist[g.wall[0]] < 0x7fffffff), 'even with 25 m of rubble in every street'); }
{ // a heap across a street: round it when the way round is short, over it when it is long; a truck never climbs
  const r = new Ruin(), z = -120, row = []; for (let c = 0; c < C; c++) if (Math.abs(L.cellZ(c) - z) < 2.1 && Math.abs(L.cellX(c)) < 66 && L.grid.walk[c]) { r.high[c] = 18; row.push(c); } const w = new Way('horde'), t = new Way('rain'); w.start(r, HOME); w.work(); t.start(r, HOME); t.work(); const go = (W, c) => { let over = 0; for (let k = 0; k < 400 && c >= 0; k++) { if (r.high[c]) over++; c = W.next[c]; } return over; }, from = L.cellOf(0, -150); ok(row.length > 4 && go(w, from) > 0, 'the horde climbs a 1.8 m heap rather than go round a block'); ok(go(t, from) === 0 && t.dist[from] < 0x7fffffff, 'the truck goes round it');
  const near = L.cellOf(0, -140); r.high.fill(0); r.high[L.cellOf(0, -132)] = 18; w.start(r, HOME); w.work(); ok(go(w, near) === 0, 'and round a heap that leaves room'); }
ok(pace('horde', 5) < 1.3 && pace('horde', 15) > 3 && pace('wick', 15) === 2.5 && pace('anvil', 15) === 5 && pace('anvil', 26) === Infinity && pace('rain', 9) === Infinity && pace('owl', 200) === 1, 'the table of C.27');

/* weapons, as the user described them */
{ const h = houses.find(q => q.b.floors === 5 && q.count >= 9), corner = bays[h.first + h.count - 1], shots = w => { const r = new Ruin(); let k = 0; while (r.left[corner.id] === corner.floors && k < 40) { r.hit(w, corner.x1, 1.5, corner.z1 - 3, 0, -1, 0); k++; for (let i = 0; i < 8; i++) r.step(); } return k; };
  const r = new Ruin(); r.hit('bazooka', corner.x1, 5, corner.z1 - 3); quiet(r); r.step(20); ok(r.left[corner.id] === 5 && r.hole[corner.id] === (2 | 0 << 4), 'one bazooka only opens the wall');
  const s = new Ruin(), R = rng(3); for (let i = 0; i < 8; i++) { s.hit('rocket', corner.x1 + (R() - 0.5) * 6, 0.5, corner.z1 + (R() - 0.5) * 6); s.step(); s.step(); } quiet(s); const lost = bays.slice(h.first, h.first + h.count).filter(q => s.left[q.id] < q.floors).length; ok(lost >= 1 && lost < h.count, 'a salvo brings down a corner', `${lost} of ${h.count} bays`);
  const count = floors => { const g = houses.find(q => q.b.floors === floors && q.count >= 4), c = bays[g.first]; return Math.ceil(tough(c, 0) / 75); }; ok(count(8) > count(3), 'tall houses take more', `shells at the foot: 3 floors ${count(3)}, 5 floors ${count(5)}, 8 floors ${count(8)}; bazookas at the foot of 5: ${shots('bazooka')}`); }
{ const h = houses.find(q => q.nx === 3 && q.nz === 3 && q.b.floors >= 4), r = new Ruin(), e = []; r.on = q => q.t === 'fall' && e.push(q); for (let j = 0; j < 3; j++) r.drop(bays[h.first + j * 3 + 2], 0, 1, dirOf(1, 0), 0); quiet(r); let east = 0, west = 0; for (let c = 0; c < C; c++) if (r.high[c]) { if (L.cellX(c) > h.b.x1) east += r.high[c]; if (L.cellX(c) < h.b.x0) west += r.high[c]; } ok(bays.slice(h.first, h.first + 9).every(b => r.left[b.id] === 0) && east > west * 1.5, 'a house without its east side falls east', `east ${east}, west ${west} units; ${((e.at(-1).tick - e[0].tick) / 10).toFixed(1)} s from the first bay to the last`); }
{ const w = new Way('horde'); const t = performance.now(); for (let i = 0; i < 20; i++) { w.start(a, HOME); w.work(); } console.log(`     one search ${((performance.now() - t) / 20).toFixed(2)} ms; 1500 ticks of bombardment with checks ${ms.toFixed(0)} ms, at most ${peak} lots in the air`); }
console.log(bad ? `${bad} of ${n} failed` : `all ${n} passed`); process.exitCode = bad ? 1 : 0;
