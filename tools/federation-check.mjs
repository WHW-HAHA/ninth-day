// node tools/federation-check.mjs [--table] — the three federations (C-316, src/shared/federations.js): who comes first in what, as the owner fixed it (federations-v1.md 1), for every kind of unit; that the guns really fire at the rate
// written down; that a unit's magazines still work out; and that with FED.live off nothing at all differs. --table prints the numbers. Win rates are tools/balance.mjs, not this.
import assert from 'node:assert/strict';
import { UNITS, KINDS, SIGHT, SUPPORT, CRATE, DT } from '../src/shared/constants.js'; import { FED, FACTOR, unitOf, sightOf, callOf, crateOf, sheetOf } from '../src/shared/federations.js';
import { SKILLS } from '../src/shared/skill-data.js'; import { createSim, moveUnit } from '../src/sim/index.js'; import { fire } from '../src/sim/weapons.js';

const SYS = Object.keys(FACTOR), was = FED.live; let bad = 0; const check = (ok, say) => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'BAD ', say); };
FED.live = false; check(SYS.every(s => KINDS.every(k => unitOf(k, s) === UNITS[k]) && sightOf(s) === SIGHT && crateOf(s) === CRATE && Object.keys(SUPPORT.kinds).every(k => callOf(k, s) === SUPPORT.kinds[k])), 'off: everybody has the plain numbers, the very same objects');
FED.live = true; check(KINDS.every(k => unitOf(k, 'cn') === unitOf(k, 'cn') && unitOf(k, undefined) === UNITS[k]), 'on: one object each, made once; who says no federation gets the plain numbers');

/** What each has to be first in, and for each kind of unit where that is looked for. less: the smaller figure wins. */
const spread = { anvil: U => U.ability.half, rain: U => U.main.scatter, wick: U => U.ability.half, owl: U => U.ability.spread, mule: U => U.main.r, herd: U => U.main.half };      // the jeep and the carrier have nothing that scatters: how wide they sweep
const FIRST = { cn: { ammunition: U => U.load.ammo, area: U => U.main.r ?? U.main.half, 'ability area': (U, k) => (k === 'mule' ? 1 : U.ability.r ?? U.ability.rocket?.r ?? U.ability.half ?? U.main.r), 'scatter or sweep': (U, k) => spread[k](U) }, us: { range: U => U.main.range, 'damage a hit': U => U.main.foe }, ru: { movement: U => U.speed, 'rate of fire': U => 1 / U.main.period, 'ability back': U => 1 / U.ability.cd } };
for (const [s, list] of Object.entries(FIRST)) for (const [name, f] of Object.entries(list)) {
  const lead = KINDS.map(k => { const v = SYS.map(q => f(unitOf(k, q), k)); return [k, v[SYS.indexOf(s)] / Math.max(...v.filter((_, i) => SYS[i] !== s))]; }).filter(([k]) => !(k === 'mule' && name === 'ability area')), least = lead.reduce((a, b) => (b[1] < a[1] ? b : a));
  check(least[1] >= 1.1, `${s} is first in ${name} for ${lead.length} kinds, by ${Math.round(least[1] * 100 - 100)} % at least (${least[0]})`);
}
{ const late = KINDS.filter(k => !(SKILLS[k].ru.cd < Math.min(SKILLS[k].cn.cd, SKILLS[k].us.cd))); check(!late.length, `ru has its own ability back first with every kind (skill-data.js)${late.length ? ': not ' + late : ''}`); }
check(KINDS.every(k => SYS.every(s => { const U = unitOf(k, s); return U.hp === UNITS[k].hp && U.hide === UNITS[k].hide && U.r === UNITS[k].r && U.y === UNITS[k].y; })), 'hull, armour and size are the same for all');
check(crateOf('cn').portions > crateOf('ru').portions && callOf('guns', 'cn').spread > SUPPORT.kinds.guns.spread && callOf('jets', 'us').boss > SUPPORT.kinds.jets.boss && callOf('jets', 'ru').delay < SUPPORT.kinds.jets.delay && Object.keys(SUPPORT.kinds).every(k => SYS.every(s => callOf(k, s).cd === SUPPORT.kinds[k].cd && callOf(k, s).price === SUPPORT.kinds[k].price)), 'crates, jets and guns go by whoever calls; clock and price do not');

// Magazines: whole bursts, as many of them as before, and of the four rifles never two empty at once
for (const s of SYS) for (const k of KINDS) { const U = unitOf(k, s), M = U.main, B = UNITS[k]; if (M.mag) assert(Number.isInteger(M.mag / M.use) && U.load.ammo / M.mag === B.load.ammo / B.main.mag, `${k}.${s}: magazines`); if (U.side) assert(Number.isInteger(U.load.belt / U.side.use)); if (k === 'wick') assert(M.change <= M.stagger + 1e-9 && Math.abs(M.stagger * M.men - (M.mag / M.use * M.period + M.change)) < 0.01, `${s}: the men take turns`); }
check(true, 'magazines hold whole bursts, as many as before; of four rifles never two are being changed');

// Driven and fired by the rules themselves, in the open
const L = createSim({ seed: 1 }).layout, fast = (kind, arsenal) => { const u = moveUnit({ kind, arsenal, x: 0, z: 60, ry: 0, aim: 0, aimR: 9 }, { mx: 0, mz: 1 }, DT, L); return Math.hypot(u.x, u.z - 60) / DT; };
check(SYS.every(s => ['wick', 'mule', 'anvil'].every(k => { const v = fast(k, s), want = unitOf(k, s).speed; return Math.abs(v - want) < 1e-6 || (console.log(k, s, v, want), false); })), 'moveUnit drives each at its own speed');
/** Shots a second of a unit that always has somebody in front of it: the weapon's clock in weapons.js, 30 s long, with the numbers of whoever it is. */
const rate = (kind, arsenal, ability) => {
  const sim = createSim({ seed: 3, sea: false, ruins: false }), S = sim.debug, s = sim.state, p = s.players[0]; p.arsenal = arsenal; S.refit(p, kind); p.bot = false; p.aimed = true; Object.assign(p, { x: 0, z: 60, aim: 0, ry: 0, ammo: 1e6, belt: 1e6, charges: 9, hp: 1e9 }); p.y = UNITS[kind].y; const q = S.priv[0]; q.pace = 1; q.speed = 0; S.sees = () => true; let n = 0; S.events.length = 0;
  if (ability === 'gatling') p.gat = 1e3; for (let i = 0; i < 300; i++) { S.field.walkers.fill(0); for (let z = 66; z < 90; z += 4) S.field.walkers[L.cellOf(p.x, p.z + z - 60)] = 3; q.safe = 0; p.reload = Math.min(p.reload, kind === 'anvil' ? 99 : 0); p.hot = false; p.heat = 0; fire(S, p, q); n += S.events.filter(e => e.t === 'shot' && e.w === ability).length; if (!ability) n += S.events.some(e => e.t === 'shot' && e.w === unitOf(kind, arsenal).main.w) ? 1 : 0; S.events.length = 0; } return n / 30;
};
for (const [k, w, f] of [['owl', '', U => U.main.period], ['mule', '', U => U.main.period], ['herd', '', U => U.main.period], ['anvil', 'mg', U => U.side.period], ['wick', 'gatling', U => U.ability.period]]) { const r = SYS.map(s => rate(k, s, w) * f(unitOf(k, s))); check(r.every(v => Math.abs(v - 1) < 0.06), `${k}${w && ' ' + w}: fires as often as written, ${r.map(v => v.toFixed(2)).join(' ')} of it`); }

// How far a unit sees by its own lamp, against how far it shoots
console.log('\nown lamp / main gun, metres (automatic fire stops at the first where no other light falls)'); const lamp = (k, s) => { const O = sightOf(s); return k === 'wick' ? O.torch.reach : k === 'owl' ? O.search.max + O.search.r : (O[k] ?? O.head).reach; };
for (const k of KINDS) console.log(' ', k.padEnd(6), 'now', `${lamp(k)}/${UNITS[k].main.range}`.padEnd(8), SYS.map(s => `${s} ${lamp(k, s)}/${unitOf(k, s).main.range}`).join('   '));
if (process.argv.includes('--table')) { const g = (o, k) => k.split('.').reduce((v, x) => v?.[x], o); console.log(); for (const k of KINDS) for (const f of ['load.ammo', 'load.belt', 'main.mag', 'main.range', 'main.foe', 'main.period', 'main.change', 'main.r', 'main.half', 'main.n', 'main.spread', 'main.scatter', 'speed', 'repair', 'cool', 'ability.cd', 'ability.range', 'ability.half', 'ability.r', 'ability.foe', 'ability.spread']) { const b = g(UNITS[k], f); if (b !== undefined && b !== 0) console.log(`${k}.${f}`.padEnd(22), String(b).padEnd(8), SYS.map(s => `${s} ${g(sheetOf(k, s).unit, f)}`.padEnd(12)).join('')); } }
FED.live = was; console.log(bad ? `\n${bad} BAD` : '\nall good'); process.exitCode = bad ? 1 : 0;
