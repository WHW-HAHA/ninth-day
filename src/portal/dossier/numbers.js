// Every number the two showrooms print, worked out from the rules (src/shared/constants.js) and nothing else. What is only a story (calibres, tonnes) is words and stands in text.js.
// People on screen are counted three to one of the rules (CROWD_X, src/game/horde.js); merit is shown in the same count. tools/portal-build.mjs reads the 3 from that file.
import { UNITS, FOES, MERIT, CAPS, CRATE, CITY, HORDE, WAVES, MATCH, GATE } from '../../shared/constants.js'; import { MODELS } from './files.js';

export const OURS = ['anvil', 'owl', 'rain', 'wick', 'herd', 'mule'], TWO = ['shanghai', 'tokyo'];
/** The enemy in six classes (docs/design/ninth-day/STORY.md 4: the Transcribed, those copied badly, the sketches it made before the Drafts, the Drafts, its machines, and what nobody can place), in the order of the row. A class with nobody in it has not been seen yet: the page shows it broken and grey. */
export const CLASSES = [['infected', ['walker']], ['weapon', ['brute', 'spitter']], ['fused', ['dog', 'charger', 'siege']], ['mutant', []], ['machine', []], ['chief', ['boss']]], THEIRS = CLASSES.flatMap(([, l]) => l), classOf = kind => CLASSES.find(([, l]) => l.includes(kind));
export const listed = kind => kind in UNITS && `${kind}.cn` in MODELS, paired = foe => foe in KIN;      // listed: the rules know it and it has a model of its own (rules alone are not enough: a class may be in the rules weeks before it can be seen); paired: two cities have each their own kind
const KIN = { dog: 'packs', charger: 'herds', siege: 'siege' }, X = __CROWD_X__, kmh = v => Math.round(v * 3.6), share = (v, best) => Math.max(.02, Math.min(1, v / best));

/* ---------- ours ---------- */
const power = U => U.main.foe / U.main.period * (U.main.r ?? U.main.half), tough = U => U.hp / (U.hide ?? 1), quick = U => U.speed * U.run, best = f => Math.max(...OURS.filter(listed).map(k => f(UNITS[k])));
export function unit(kind) {
  const U = UNITS[kind], M = U.main; return {
    bars: {
      fire: { k: share(power(U), best(power)), a: Math.round(M.foe / M.period), b: M.r, line: M.r ? 0 : M.pierce },                  // damage to one big foe per second × radius of a hit, against the strongest of those listed
      guard: { k: share(tough(U), best(tough)), a: Math.round(tough(U)) },                                // hp ÷ how much of a bite gets through (hide)
      move: { k: share(quick(U), best(quick)), a: kmh(quick(U)) },                                         // speed × run, in km/h
    },
    range: M.range, ammo: U.load.ammo, crew: UNITS.wick.main.men,                                          // the squad that calls a vehicle gets in and is its crew; the four of them are counted where they shoot
    price: (MERIT.price[kind] ?? 0) * X, most: CAPS[kind], least: M.min ?? 0, period: M.period, pierce: M.pierce, ability: U.ability, charges: U.load.charges, mag: M.mag, change: M.change, guard: U.guard, crate: kind === 'mule' ? CRATE : null,
  };
}

/* ---------- theirs ---------- */
const SQUAD = UNITS.wick, SHELL = UNITS.anvil.main, FAST = FOES.charger.charge.speed, towns = Object.entries(CITY).map(([id, c]) => [id.split('.')[0], c]);
const top = { walker: HORDE.runner, dog: FOES.dog.speed, charger: FAST, siege: FOES.siege.speed * FOES.siege.rage.pace };        // the fastest it ever goes; everybody else only walks
/** where: 'shanghai' | 'tokyo' for those that differ, otherwise ignored. */
export function foe(kind, where) {
  const F = FOES[kind], B = where && towns.find(([id]) => id === where)[1], K = KIN[kind], firstOf = list => list.findIndex(n => n > 0) + 1, speed = top[kind] ?? F.speed;
  const hp = kind === 'walker' ? 0 : F.hp * (kind === 'siege' ? B.boss ?? 1 : 1), shells = Math.max(1, Math.ceil(hp / SHELL.foe));      // the cannon's shell; a charger's or a brute's hide stops bullets, not that
  const man = (kind === 'walker' ? HORDE.biteMax : F.unit * (kind === 'dog' ? B.beasts.dogs : 1)) / SQUAD.hp, wall = kind === 'walker' ? 0 : Math.min(1, (F.gate ?? 0) / GATE.hp);      // one blow (walkers: a second of being surrounded; dogs: one bite from each of the pack) against a squad, and against a barricade
  return {
    bars: { harm: { k: share(Math.max(man, wall), 1), wall: wall > man, a: Math.round(Math.min(1, Math.max(man, wall)) * 100) }, tough: { k: share(1 + Math.log2(shells), 1 + Math.log2(FOES.boss.hp / SHELL.foe)), a: shells }, speed: { k: share(speed, FAST), a: kmh(speed) } },      // tough is on a doubling scale: a beast of 200 shells next to one of 2 would leave no bar at all
    n: { walker: WAVES.most * X, brute: Math.max(...WAVES.brutes), spitter: Math.max(...WAVES.spitters), boss: 1, dog: B?.beasts?.dogs, charger: B?.beasts?.chargers, siege: 1 }[kind],
    speed: kmh(speed), wave: kind === 'boss' || kind === 'siege' ? MATCH.waves : kind === 'walker' ? 1 : firstOf(kind === 'brute' ? WAVES.brutes : kind === 'spitter' ? WAVES.spitters : B.beasts[K]), after: kind === 'boss' || kind === 'siege',
    where: K ? [where] : kind === 'boss' ? towns.filter(([, c]) => !c.beasts?.siege).map(([id]) => id) : null,                                                // null: wherever we hold a street. A town with a siege beast of its own does not see the Lamp Eater (src/sim/director.js)
    hp: F?.hp, hide: F?.hide, reach: F?.range, halt: F?.charge?.halt, weak: F?.weak, shell: F?.shell, runners: firstOf(WAVES.runners), packs: K === 'packs' ? Math.max(...B.beasts.packs) : 0,
  };
}
