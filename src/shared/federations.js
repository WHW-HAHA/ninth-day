// What the equipment of the three federations does differently (C-316, docs/design/ninth-day/specs/human-units/federations-v1.md). The only place where a difference is written down: rules, pictures and the showroom all ask here.
// Asia (cn) is for crowds: most ammunition, widest blast, widest spread. The Americas (us) are for the hard ones: longest reach, heaviest hit. Europe (ru) is for wherever it burns: fastest on the move, at the trigger and with its ability.
// The owner fixed who comes first in what. The factors may be tuned (tools/balance.mjs), the order may not: tools/federation-check.mjs. Hull, armour and prices are the same for all.
import { UNITS, SUPPORT, SIGHT, CRATE, AUTO } from './constants.js';

/** live: does a match know of all this. While false everybody gets the plain numbers of constants.js, on both ends of the wire, and the showroom says so. Turn it only when everything that reads UNITS for a unit in play asks unitOf(). */
export const FED = { live: false };

/** Times the number in constants.js. area: radius of a blast, width of a strip or a volley, bodies a hit. spread: how far rockets stray, how wide a fan is. pace: seconds between shots and to change a magazine; cd: seconds until the ability is back, and to cool down: less is faster. work: barricades and lamps. lamp: reach of what a unit carries itself */
export const FACTOR = {
  cn: { ammo: 1.35, area: 1.2, spread: 1.35, range: 0.92, hit: 0.85, speed: 0.95, pace: 1.05, cd: 1, work: 1, lamp: 1 },
  us: { ammo: 0.85, area: 0.9, spread: 0.75, range: 1.2, hit: 1.35, speed: 0.95, pace: 1.1, cd: 1.1, work: 1, lamp: 1.2 },
  ru: { ammo: 1, area: 0.95, spread: 1, range: 0.95, hit: 0.85, speed: 1.2, pace: 0.82, cd: 0.72, work: 1.25, lamp: 1 },
};
/** What is called in from outside goes by whoever calls. The clock is everybody's and the same for all. */
const CALLED = { cn: { area: 1.2 }, us: { hit: 1.35 }, ru: { delay: 0.72 } };

const round = (v, n) => Math.round(v * n + 1e-6) / n, whole = v => round(v, 1), tenth = v => round(v, 10), fine = v => round(v, 1000);
const WEAPON = { r: ['area', tenth], n: ['area', fine], range: ['range', whole], foe: ['hit', tenth], period: ['pace', fine], change: ['pace', fine], swap: ['pace', fine], every: ['pace', fine], spread: ['spread', fine], scatter: ['spread', fine], cd: ['cd', fine] };
/** One weapon, with everything inside it (a squad's rocket and drone). fan: `half` is an angle here, not a width. */
function arm(w, F, fan = false) {
  const o = { ...w }; for (const k in o) { if (WEAPON[k]) { const [f, r] = WEAPON[k]; o[k] = r(o[k] * F[f]); } else if (k === 'half') o[k] = fine(o[k] * F[fan ? 'spread' : 'area']); else if (o[k] && typeof o[k] === 'object') o[k] = arm(o[k], F, fan); } return o;
}
function build(kind, F, who) {
  const B = UNITS[kind], U = { ...B, load: { ...B.load }, speed: fine(B.speed * F.speed), repair: fine(B.repair * F.work), relay: fine(B.relay * F.work), main: arm(B.main, F), ability: arm(B.ability, F, true) }, M = U.main;
  if (B.side) { U.side = arm(B.side, F); U.load.belt = whole(B.load.belt * F.ammo / B.side.use) * B.side.use; } if (B.sidearm) U.sidearm = { ...B.sidearm, range: whole(B.sidearm.range * F.range) }; if (B.cool) U.cool = fine(B.cool / F.cd);
  // As many magazines as before, each a whole number of bursts: the row of cells on the page stays the same length
  if (M.mag) { M.mag = whole(M.mag * F.ammo / M.use) * M.use; U.load.ammo = B.load.ammo / B.main.mag * M.mag; } else U.load.ammo = whole(B.load.ammo * F.ammo);
  if (B.ability.rays) U.ability.rays = Math.round((B.ability.rays - 1) * F.spread) + 1;       // pellets as close together as before: a wider fan has no gaps in it
  // Special cases, one line each with its reason.
  if (kind === 'wick') { if (who === 'us') M.change = 2.35; M.stagger = fine((M.mag / M.use * M.period + M.change) / M.men); }       // the four take turns, never two at once: that needs a change no longer than a quarter of the round, and the Americas' short magazine at 2.75 s would break it
  if (kind === 'rain') { M.range = { cn: 315, us: 360, ru: 315 }[who]; M.auto = whole(AUTO.reach * F.range); }       // nobody can aim further than 360 m (moveUnit), so the others come down instead. auto: how far it fires by itself, in place of AUTO.reach
  return U;
}
const lamps = F => { const k = F.lamp, S = SIGHT, by = (o, ...keys) => { const c = { ...o }; for (const x of keys) c[x] = whole(c[x] * k); return c; }; return k === 1 ? S : { ...S, torch: by(S.torch, 'reach', 'run'), head: by(S.head, 'reach'), mule: by(S.mule, 'reach'), search: by(S.search, 'max') }; };
function call(kind, C) {
  const K = SUPPORT.kinds[kind], o = { ...K, foe: { ...K.foe } }, a = C.area ?? 1, h = C.hit ?? 1; for (const k of ['r', 'half', 'spread']) if (o[k]) o[k] = tenth(o[k] * a); for (const k in o.foe) o.foe[k] = whole(o.foe[k] * h); o.boss = fine(o.boss * h); o.delay = tenth(o.delay * (C.delay ?? 1)); return o;
}

let table = null;
const all = () => table ??= Object.fromEntries(Object.keys(FACTOR).map(s => [s, { units: Object.fromEntries(Object.keys(UNITS).map(k => [k, build(k, FACTOR[s], s)])), sight: lamps(FACTOR[s]), calls: Object.fromEntries(Object.keys(SUPPORT.kinds).map(k => [k, call(k, CALLED[s])])), crate: { ...CRATE, portions: whole(CRATE.portions * FACTOR[s].ammo) } }]));
/** After somebody has changed constants.js or FACTOR from outside (tools/balance.mjs --set). */
export const rebuild = () => { table = null; };

/** The numbers of a kind of unit in the hands of a federation; the plain ones for whoever says none. Made once and handed out again and again: read only. */
export const unitOf = (kind, arsenal) => (FED.live && all()[arsenal]?.units[kind]) || UNITS[kind];
/** SIGHT with the lamps a unit of that federation carries itself. */
export const sightOf = arsenal => (FED.live && all()[arsenal]?.sight) || SIGHT;
/** Jets and guns as that federation sends them. */
export const callOf = (kind, arsenal) => (FED.live && all()[arsenal]?.calls[kind]) || SUPPORT.kinds[kind];
/** The crate a jeep of that federation sets down. */
export const crateOf = arsenal => (FED.live && all()[arsenal]?.crate) || CRATE;
/** For the showroom: the same, whether a match knows of it yet or not. */
export const sheetOf = (kind, arsenal) => ({ unit: all()[arsenal].units[kind], crate: all()[arsenal].crate });
/** What everything depends on that both ends of the wire have to agree about. */
export const fedKey = () => (FED.live ? all() : 0);
