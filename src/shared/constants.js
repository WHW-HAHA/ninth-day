// Every tunable number of the match. Tuned with tools/balance.mjs against the targets in docs/design/GDD.md.
// Distances in metres, times in seconds, speeds in metres per second.

export const DT = 0.1;                       // one step
export const PLAYERS = 30;

export const MATCH = {
  muster: 40, wave: 64, lull: 22, waves: 8,
  hush: 26,                                  // when the boss is called the horde holds its breath: the first seconds count as a lull
  bossMax: 300,                              // after this long in the boss phase the lighthouse starts to burn, so a match always ends
  burn: 0.02,                                // share of lighthouse hp lost per second then
  offerAfter: [3, 6], offerTime: 20,         // upgrades after these waves; unanswered offers pick themselves
};

export const HORDE = {
  cap: 15.5,                                 // bodies per 4 m cell
  walker: 1.2, runner: 3,
  dark: 1.25, beam: 0.7,                     // speed factors: in the dark, in a beam of the lighthouse that has come to rest
  beamHalf: 0.175, beamRange: 270,           // half the width of a beam in radians, and how far it reaches
  beamPeriod: Infinity, beamLinger: 0.5,     // of the old turning beam: only here until the page has stopped reading them
  lure: 0.72,                                // a lit relay box pulls the horde if the detour is under (1 - lure) of its distance to the tower
  gnaw: 1,                                   // barricade damage per body in the front row, per second
  tower: 0.38,                               // lighthouse damage per body at its foot, per second
  bite: 22,                                  // damage per second to a unit, per body in its cell (neighbours count a quarter); a unit's `hide` is the share that gets through its plates
  biteMax: 100,
  // Over the barricade: where the row in front of a standing one has held `pack` bodies a cell for `after` seconds, `rate` a second climb over the heap, one spot at a time; it stops as soon as the row is under `thin`
  climb: { pack: 7, thin: 5, after: 6, rate: 6 },
  // Bodies that have a way to a ground unit of at most so many metres go for it (runners notice it from further off): all of them within `near`, falling to the share `far` at the edge, `pace` times their speed.
  // At most `bodies` for one unit, the nearest ones: a person draws a crowd, not the whole assault of a gate. Worked out anew every `every` steps
  hunt: { walker: 28, runner: 40, near: 12, far: 0.4, bodies: 100, pace: 1.3, every: 5 },
  ebb: 0.35,                                 // between waves the tide outside the line slackens: pace and gnawing drop to this
  lullToll: 2,                               // between waves the lighthouse burns at full power and dazzles them: hits take this much more
  glare: 1.5,                                // the power of dead blocks goes to the lighthouse: with all of them dark, hits would take this much more on top
  share: 0.4,                                // a hit takes at most this share of the bodies it covers, so thin crowds leak through and dense ones pay
};

/**
 * Where the two beams of the lighthouse point (src/sim/beams.js). Degrees and seconds. apart: least angle between them; hold: a beam stays at least so long once it is there; better, least: a new direction
 * must be this many times, and this many bodies, worse than the one it has; turn: a second, at most, with ease a second to get going and to stop; settled: closer than this counts as there; rest: so long after that it begins to slow people;
 * moving, lull: brightness on the way and in a pause; up, down: seconds from dark to bright and back; broken, gate, foe: what a fallen barricade, a worn one and an elite count, in bodies.
 */
export const BEAM = { apart: 25, hold: 10, better: 1.3, least: 15, turn: 20, ease: 15, settled: 4, rest: 1.5, moving: 0.4, lull: 0.5, up: 2.5, down: 0.8, broken: 120, gate: 80, foe: 25 };

export const GATE = { hp: 1200, repair: 6, rebuild: 11, repairRange: 17, sealAt: 0.3, clearR: 9, clearN: 16, low: 0.35,
  lull: 3, lullClearN: 60 };                 // between waves barricades go up this much faster and with more stragglers about
/**
 * Lines of defence, where a map has more than one (CITIES.md 0.5; src/sim/lines.js). How many there are is up to the map: line 0 is the outer one, the last one is round the lighthouse. hp: of the barricades of the first (they stand across avenues 27 metres wide, so more hands get at them), of those between and of the last
 * line, times GATE.hp. detour: tenths of open street a shut one costs the horde on its way, per cell, so that it turns to a breach nearby; firm: one it has given up on. hold: packed before a barricade that has more than `hp` left it gives up after `after`
 * seconds, for `rest` seconds; at the outer line `turn` of what comes there goes to the gate next door instead. silence: every line holds an equal share of the lighthouse's silence, it goes with the share of its barricades that are down; haste: so much
 * faster the horde is with all of it gone. lost, back: a line counts as lost when this share of its barricades is down, and as won back when fewer than that are. weigh: what all barricades of the lines further in together count for in the director's mood.
 * most: barricades and heaps on one map. reseal: merit for sealing a fallen one (C-097); seal: seconds it takes, share of its strength it has then, seconds the horde keeps away from it because its lamps came on in their faces, broken off when whoever does it loses this share of his health or when `slack` times as many are about as may be at the start; bots: do computer players do it, seconds after it can be done, and where a person stands; far, crowd: from how many metres they come for it and into how many bodies, between waves and during one; crew: so many at a time; go: only while the line still wants so many barricades, from to; boss: also while the boss is on its way; each: metres that every further barricade the line still wants counts for.
 * post: a heap across a street, set up by a squad: merit, strength, metres in front of it, widest street, room to other barricades, how many one player and how many all may have, from how near squads mend it, and how fast against a barricade.
 */
export const LINES = { hp: [1.6, 1, 1], detour: 120, firm: 250, hold: { after: 20, rest: 40, hp: 0.35, turn: 0.6 }, haste: 0.25, lost: 0.34, back: 0.34, weigh: 0.3, most: 40, reseal: 120, seal: { time: 4, hp: 0.8, firm: 60, hurt: 0.35, slack: 1.6, bots: { on: true, wait: 1.5, yield: 10, far: [170, 110], crowd: [150, 60], crew: 2, go: [1, 3], boss: true, each: 40 } }, post: { price: 150, hp: 900, ahead: 7, wide: 36, gap: 22, each: 2, all: 10, reach: 12, mend: 0.5 } };
export const ZONE = {
  crowd: 80, crowdCore: 165,                 // bodies in the zone that kill its light in `fall` seconds
  relayCrowd: 16, relayR: 9,                 // fewer do it if they stand at the relay box
  fall: 7, recover: 10, calm: 0.25,          // below `calm` of the crowd the light recovers
  relight: 6, relightR: 7, relightMax: 20,   // seconds next to the box, reach, bodies allowed in the zone
  hold: 10,                                  // a block that has just changed hands stays that way for so long, boss or not, so lamps never flicker
  lullFall: 0.25,                            // and the lamps hold out longer
  lull: 3, lullMax: 60,                      // between waves: relight this much faster, and with this many bodies still in the zone
};
export const TOWER_HP = 6000;
export const RESPAWN = { time: 8, swapR: 36 };       // swapR: metres from the lighthouse within which heavy units can be called; the outer ring of SPAWN lies inside, so whoever comes back can call at once
export const MUSTER = { near: 25, idle: 20 };  // everybody starts at the lighthouse (SPAWN). near: metres from its own gate at which a computer player has arrived; until then it does nothing else (GD-225). idle: online, seconds without a sign of life after which the computer plays a seat while the muster lasts: later than that it would not be at the gate in time
export const SPAWN = { rings: [24, 32], blind: 80, depot: 8, apart: 6, slack: 6 };  // where every squad starts and comes back, people and computer alike: by turns on two rings round the lighthouse, in the order of the gates (GD-223), open to the north for so many degrees, where the lighthouse would stand between the camera and the squad. depot: metres kept from a supply truck; apart: between two squads; slack: at most so far off the ring
export const REGEN = { after: 6, rate: 0.05 };  // crews patch up their own machine; a squad has a medic instead (UNITS.wick.medic)

/**
 * main: period seconds between shots, range, n most bodies one hit can take, foe damage to elites, r blast radius, least bodies worth a shot.
 * load: what a full unit carries. ammo rounds for the main gun (rain: rockets in the pod on the rails), spare pods or coax belts in reserve,
 * belt rounds in the coax belt, charges ability uses.
 * r: the circle a unit stands in. hull: vehicles are longer than that, so the same circle is asked for again so many metres ahead of the middle (behind: less than 0), nose first, tail last.
 * Nose and tail: from the middle to the end of the longest of the three models (BOX in tools/clip-check.mjs), less r, plus 0.4 for the corners of the hull; one more in between where they are so far apart that a corner of a house would fit in the gap.
 * sky: how far a flyer keeps from what stands higher than it flies, from its middle: the tail boom of the longest of the three is 8.3 m. Whoever is nearer already (it was called in there) keeps the next one.
 */
/** What direct fire is stopped by: a cell with more than `blocks` bodies in it (the page draws three people for each). depth: how far into the crowd it still kills. */
export const BULLET = { blocks: 0.06, depth: 3, light: ['rifle', 'pistol', 'gatling', 'mg', 'drone'] };       // light: what a brute's hide stops most of (FOES.brute.hide)
export const UNITS = {
  anvil: { hp: 420, hide: 0.4, speed: 7, run: 1.6, turn: 1.5, aimTurn: 2.4, r: 2.4, hull: [2.49, -2.17], y: 0, block: 3.3, repair: 1, relay: 1,
    load: { ammo: 16, belt: 100, spare: 5, charges: 3 },
    // direct fire: goes through everything for `pierce` metres after the first body, `half` to each side, then bursts
    main: { w: 'cannon', period: 5, range: 220, pierce: 60, half: 1.5, r: 6, foe: 480, least: 3 },
    side: { w: 'mg', period: 0.5, range: 24, r: 3, n: 0.55, foe: 7, use: 4, change: 4 },
    ability: { w: 'canister', cd: 18, range: 50, half: 0.36, rays: 13, rows: 2, foe: 170 },
    crush: { w: 'crush', speed: 2, period: 0.5, r: 2.5, n: 1.2, foe: 6 } },
  rain: { hp: 170, speed: 9, run: 1.6, turn: 2.6, aimTurn: 3, r: 2.2, hull: [3.87, 1.94, -2.12], y: 0, block: 0, repair: 1, relay: 1,
    load: { ammo: 8, spare: 0 },
    // indirect: over the roofs, one rocket at a time (the ability is the salvo); a rocket lands within spread + scatter * distance of the aim, flight + distance / velocity seconds later
    main: { w: 'rocket', period: 8, range: 350, min: 60, count: 1, every: 0.2, spread: 4, scatter: 0.035, r: 12, foe: 300, flight: 1.2, velocity: 110, swap: 20, least: 5 },
    ability: { w: 'rocket', cd: 40, every: 0.1, wide: 2 } },
  wick: { hp: 200, speed: 6.5, run: 1.6, turn: 9, aimTurn: 9, r: 1.4, y: 0, block: 0, repair: 2.6, relay: 2,
    load: { ammo: 1200, charges: 3 },
    // four rifles (0 gunner, 1 rocket man, 2 drone operator, 3 medic), ten magazines of `mag` each: 7.5 s of fire, then `change` seconds; the men take turns, `stagger` seconds apart, so there is always one at it and never two. n and foe are the whole squad
    main: { w: 'rifle', period: 0.5, range: 70, r: 3, n: 2.05, foe: 31, men: 4, mag: 30, use: 2, change: 2.5, stagger: 2.5 },
    sidearm: { w: 'pistol', range: 45, n: 0.2 },                       // n is a share of the rifles
    // Everybody at once (GDD C.26). The gunner's Gatling: the first line.
    ability: { w: 'gatling', cd: 22, time: 6, draw: 0.5, range: 70, half: 0.21, slow: 0.3, period: 0.2, lots: 3, r: 3, n: 0.85, foe: 4,
      // one rocket, `draw` seconds after the tap, over people's heads but not through houses; then `stow` seconds until he has his rifle up again. near: metres round the place pointed at in which it looks for the thick of them
      rocket: { w: 'bazooka', draw: 0.6, stow: 0.5, min: 10, range: 80, near: 2, r: 5, foe: 300, velocity: 130 },
      // the drone shoots as long as the Gatling does: the nearest it can see from `y` metres above the squad. n bodies a burst; rounds: what a burst looks and sounds like (event `n`)
      drone: { w: 'drone', range: 30, y: 9, period: 0.4, r: 2, n: 0.8, foe: 3, rounds: 4 } },
    // share of the full hp a second: calm, or hit within the last `after` seconds; help: for other squads within `range` metres, once however many medics are about
    medic: { calm: 0.06, hit: 0.02, after: 3, help: 0.02, range: 10 } },
  // flies above every roof (the tallest house is 28.8 m), and shoots only what the houses do not hide from up there
  owl: { hp: 150, speed: 17, run: 1.4, turn: 4, aimTurn: 5, r: 2, sky: [8, 6, 4, 2], y: 34, block: 0, repair: 0, relay: 0,
    load: { ammo: 300, charges: 3 },
    main: { w: 'gun', period: 0.3, range: 120, r: 4, n: 1.5, foe: 14, heat: 0.05, use: 1.25 }, cool: 0.09, reset: 0.25,
    ability: { w: 'strike', cd: 20, count: 8, draw: 0.1, every: 0.11, min: 22, range: 100, spread: 8, velocity: 95, r: 5.5, foe: 35 } },      // eight rockets from the two pods in turn, to the place aimed at (shared/strike.js)
  // C.36. Both are as wide as one of the older vehicles (r), so that the page's maps of ways (game/nav.js, one for every width) serve them too.
  // The jeep: the quickest on the ground, thin skinned; a machine gun on the roof in belts of `mag` rounds, `change` seconds between two of them; the ability sets down a crate of ammunition (CRATE)
  mule: { hp: 130, speed: 12.5, run: 1.5, turn: 3, aimTurn: 5, r: 2.2, hull: [1.15, -1.08], y: 0, block: 0, repair: 2, relay: 2,
    load: { ammo: 400, charges: 2 },
    main: { w: 'mg', period: 0.3, range: 80, r: 3, n: 2.4, foe: 6, use: 2, mag: 100, change: 3 },
    ability: { w: 'crate', cd: 10 },
    crush: { w: 'crush', speed: 4, period: 0.5, r: 1.8, n: 0.6, foe: 3 } },
  // The infantry carrier. Autocannon: from the first body on, everybody in a strip `pierce` metres long and `half` to each side, and any elite in it; at least `n` men a shell where they come one by one; magazines like the jeep's belts. guard: squads within `r` metres take that share of all damage.
  // missile: goes for the elite pointed at, else for the nearest one it can see, else for the place pointed at; it follows an elite until it lands
  herd: { hp: 300, hide: 0.5, speed: 9.5, run: 1.5, turn: 2, aimTurn: 3, r: 2.4, hull: [1.51, -1.72], y: 0, block: 0, repair: 1.6, relay: 1.5, guard: { r: 12, k: 0.65 },
    load: { ammo: 240, charges: 3 },
    main: { w: 'chain', period: 0.4, range: 95, pierce: 5, half: 1, n: 3, foe: 24, use: 1, mag: 30, change: 3 },
    ability: { w: 'missile', cd: 14, range: 130, min: 8, r: 3.5, foe: 1400, velocity: 90, cone: 0.35 },
    crush: { w: 'crush', speed: 2, period: 0.5, r: 2.3, n: 1, foe: 5 } },
};
export const KINDS = ['anvil', 'rain', 'wick', 'owl', 'mule', 'herd'];
export const CARS = ['anvil', 'rain', 'mule', 'herd'];                  // whatever drives: it only goes where it points
/** The crate a jeep sets down (C.36, src/sim/crates.js): metres it serves in, seconds it stays, `portions` one empty squad each. car: a vehicle gets its hull mended there like at a depot, and at most this share of its main gun's load out of one crate, once; never the jeep that brought it, nothing that flies. again: a squad that has less than this left starts taking. all: at most so many on one map. */
export const CRATE = { r: 7, last: 45, portions: 4, car: 0.25, again: 0.85, all: 12 };
/** Whose equipment a player fights with (STYLE.md 7): it changes how the units look and nothing in the rules. The first one is what somebody gets who says nothing. */
export const ARSENALS = ['cn', 'us', 'ru'], arsenalOf = s => (ARSENALS.includes(s) ? s : ARSENALS[0]);
export const CAPS = { anvil: 6, rain: 4, wick: PLAYERS, owl: 6, mule: 4, herd: 4 }, FLEET = 20;       // most units of a kind on the field at once, and most that are not squads: ten squads at least are left for the lamps and the barricades
/**
 * Everybody starts as wick. Heavy units are called in with merit, one load at a time, and an empty one turns back into wick (src/sim/supply.js).
 * price: in bodies, like merit itself; the page shows both times three, as it does with kills. board: seconds from the call to the unit; bail: from the last round to the squad on foot;
 * guard: seconds nothing hurts the squad then. Merit comes from SCORE: kills and damage to elites on foot only, work on barricades and lamps always.
 */
export const MERIT = { price: { owl: 350, anvil: 500, rain: 650, mule: 100, herd: 240 }, board: 3, bail: 2, guard: 1.5 };
/**
 * What can be called in from outside (GDD C.30, src/sim/support.js): two jets along a line, or the guns of the ships off the coast. price in bodies, like MERIT; cd: seconds until anybody can call it again, from the call;
 * delay: from the call to the first one that lands; tail: so long the ground stays marked after the last. jets: a strip len x 2 half metres, a bomb every `step` metres, laid at `speed` metres a second. guns: `salvos` of `each` shells, `every` seconds and
 * within a salvo `gap` seconds apart, somewhere within `spread` metres; flight: the page hears of a shell so long before. w, r: as in the events of a weapon. foe: damage to elites (whoever is not listed dies), boss: share of the full strength of a boss, a string
 * of bombs counts once, every shell by itself; own: to units of ours, less towards the rim of a shell. wreck: what it does to houses, in the words of src/sim/ruin.js.
 * keep: metres round the lighthouse where nothing may come down. sea: which way the ships lie, x and z. bots: how computer players use it: every so many steps they look, from this wave on, `rest` seconds after it is ready (`yield` when a person plays),
 * with purse times the price saved up on foot, at `least` so many bodies, none of ours within `clear` metres; margin: so far out of the marked ground they run.
 */
export const SUPPORT = {
  kinds: {
    jets: { price: 300, cd: 90, delay: 4, tail: 1, len: 120, half: 12, step: 10, speed: 130, w: 'bomb', r: 9, foe: { brute: 700, charger: 450 }, boss: 0.08, own: 220, wreck: { w: 'strike', n: 1 } },
    guns: { price: 400, cd: 120, delay: 6, tail: 1, spread: 40, salvos: 3, each: 3, every: 2.2, gap: 0.3, flight: 1.3, w: 'shell', r: 12, foe: { brute: 520, charger: 380 }, boss: 0.02, own: 240, wreck: { w: 'rocket', n: 2, y: 1 } },
  },
  keep: 30, sea: { block8: [0.94, 0.34], shanghai: [0.98, -0.2], tokyo: [0.77, 0.64] },
  bots: { on: true, every: 20, from: 5, rest: 90, yield: 120, purse: 1.6, least: { jets: 170, guns: 260 }, clear: 8, margin: 5 },
};
const A = ['anvil', 'wick', 'owl'], B = ['wick', 'wick', 'rain'];
export const KIT = [A, A, A, A, A, A, B, B, B, B];                      // by gate, the heavy unit a computer player in that seat saves up for; the wicks among them take what is free

export const RUN = { last: 5, refill: 12, again: 0.3, turn: 0.65, holster: 0.4 };        // sprint: seconds a full bar lasts, seconds to refill it, share needed after running dry, turning factor, seconds before the guns are up again
export const SUPPLY = { speed: 1, time: 6, bays: 3, mend: 0.03, leave: 12, again: 0.5, rack: { rise: 0.7, sink: 1.4, stay: 1.5, edge: 1, clear: 1.2 } };       // a depot serves whoever stands still: empty to full in `time`, three at once, hull share per second;
// rack: a depot on the ground is shut until one of ours comes into its circle, and serves from the moment its rack is up (C-312). Seconds to rise, to sink, and it stays so long after the last one has gone `edge` metres beyond the circle; clear: the longest it waits for somebody on its lid before it serves all the same
// a unit that has been filled up is served again only after leaving or after spending half: standing on the crates is not endless ammunition

/* upgrade picks: UPGRADES[kind][pick][choice]; the numbers multiply the stat of the same name */
export const UPGRADES = {
  anvil: [[{ id: 'plate', hp: 1.5, side: 1.6, foe: 1.1 }, { id: 'loader', period: 0.79 }], [{ id: 'canister', cd: 0.62 }, { id: 'autogun', side: 2.4 }]],
  rain: [[{ id: 'cluster', r: 1.2, foe: 1.2 }, { id: 'feed', period: 0.75 }], [{ id: 'twin', an: 1.6, ar: 1.2 }, { id: 'scout', foe: 1.3, scatter: 0.5 }]],
  wick: [[{ id: 'sapper', repair: 2, relay: 2, n: 1.08, foe: 1.35 }, { id: 'marksman', n: 1.4, foe: 1.5 }], [{ id: 'drum', time: 1.4, an: 1.25 }, { id: 'grenade', n: 1.28 }]],
  owl: [[{ id: 'coolant', heat: 0.7 }, { id: 'calibre', n: 1.3, foe: 1.3 }], [{ id: 'racks', cd: 0.62 }, { id: 'armor', hp: 1.45, n: 1.2 }]],
  mule: [[{ id: 'skirts', hp: 1.6 }, { id: 'heavy', n: 1.35, foe: 1.8 }], [{ id: 'pallet', store: 1.75 }, { id: 'belts', period: 0.8 }]],
  herd: [[{ id: 'slats', hp: 1.4, cover: 0.75 }, { id: 'sabot', foe: 1.6 }], [{ id: 'tandem', an: 1.6 }, { id: 'dual', period: 0.75 }]],
};

export const FOES = {
  // chest: metres above the street that a gun from the air aims at
  // unit: two hits of a spitter fell a squad, also with its medic at work in between
  // hide: the share of rifle and machine gun fire (BULLET.light) that gets through: brutes are for the cannon and the rockets
  brute: { hp: 950, hide: 0.3, chest: 2.5, speed: 1.7, r: 2, gate: 34, unit: 90, tower: 55, period: 1.6 },
  spitter: { hp: 380, chest: 1.5, speed: 1.6, r: 1.4, gate: 16, unit: 120, tower: 30, period: 3, range: 46, splash: 5, flight: 1, air: 1, airLure: 0.6 },       // air: damage factor against flyers. It prefers them: their distance counts for less
  boss: { hp: 92000, chest: 7, speed: 2.35, r: 6, gate: 1e9, unit: 110, tower: 480, period: 2.2, reach: 12, dimTime: 1.5, pack: 14, packN: 45,
    gloom: 0.6, shell: 0.43,                 // it feeds on the dark: with every lamp out it would take 60 % less damage; at the lighthouse it closes its shell and takes less than half
    hurl: { period: 3, range: 58, unit: 80, splash: 5, flight: 1.1 } },        // lumps of slag at whoever is near, flyers first
  // The beasts of the cities (GDD C.32, src/sim/beasts.js; which city has how many: CITY.beasts). None of them eats at a barricade like the horde: dogs wait for a breach, chargers ram it, the siege beast breaks it.
  // soft: any explosion, shell or pellet that reaches it kills it, like the crowd. lane: what a lane costs a pack on its way, a quiet street being about 1.3 and a square 2. shy: metres they keep from the guns of those they are not after, if there is a way round. most: alive at once. unit: one bite
  dog: { hp: 22, soft: true, beast: true, chest: 0.5, speed: 3.9, r: 0.6, reach: 1.6, unit: 13, tower: 4, period: 1.2, lane: 0.3, shy: 26, most: 42 },
  // gate: what one of them does to a barricade at the end of a charge; butt: pushing at it without one. weak: damage it takes while it gets its breath back. charge: line, inner: metres before an outer and an inner barricade it starts from, gap: between two of them, paw, halt: seconds, far: metres it runs at most, push: metres a squad is thrown, reach: how far off it goes for somebody inside
  charger: { hp: 620, hide: 0.4, beast: true, chest: 1.2, speed: 2.4, trot: 4, r: 1.5, gate: 200, butt: 30, unit: 95, gore: 45, tower: 60, weak: 1.6, charge: { line: 34, inner: 24, gap: 3.2, paw: 2, speed: 11, far: 48, halt: 3, push: 6, reach: 38 } },
  // rage: at every third of its strength it has lost it rears up, strikes within `reach` and runs for `run` seconds at `pace` times its speed. gate: one ram. pack, packN: every so many seconds so many runners come up behind it
  siege: { hp: 92000, beast: true, chest: 3, speed: 2.2, r: 4.5, gate: 700, unit: 110, tower: 480, period: 2.2, reach: 11, push: 5, dimTime: 1.5, pack: 14, packN: 45, gloom: 0.6, shell: 0.43, ram: { time: 1.8, at: 0.85 }, rage: { time: 2.6, reach: 15, run: 5, pace: 2.6 } },
};

export const WAVES = {
  flow: 1.5,                                    // every body count below is multiplied by this
  first: 40,                                 // but nobody sets out before the muster has only this long to go: a longer muster (CITY.muster) is a later first wave (GD-226)
  lead: 86, surge: 52,                       // the horde sets out this long before its wave (the walk to the gate takes that long) and keeps coming for so long; so a lull is a lull
  hot: [2, 3, 3, 4, 4, 5, 5, 5],             // main-assault gates per wave
  rate: [19, 17.5, 18, 26, 30, 25, 25, 24],    // bodies per second at a main-assault gate
  trickle: [3.9, 4.4, 4.9, 5.3, 5.8, 6.3, 6.7, 6.9], // and at every other gate
  runners: [0, 0.15, 0.2, 0.28, 0.3, 0.4, 0.45, 0.5],
  pace: [1, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3],       // everybody in the street walks and runs this much faster; the last one holds for the boss too
  brutes: [0, 0, 3, 4, 5, 7, 8, 10],          // per wave, spread over the main-assault gates
  spitters: [0, 1, 4, 6, 8, 9, 10, 12],
  boss: { rate: 8.5, trickle: 2.1, hot: 3, runners: 0.2, every: 45 },
  swell: [0.8, 0.85],                        // a wave starts and ends at the first figure and peaks at the sum
  spent: 0.6,                                // a gate that is already down draws less of the horde, so its side gets a chance to come back
  mood: [1.1, 0.36, 1.5],                    // flow factor when nothing is lost, its floor, and how fast lost gates and dark zones lower it
  most: 14000,                               // never more bodies than this in the street at once, whatever goes wrong: that is what the page is built to draw
  pendingMax: 400,                           // bodies that may wait behind a full road before the director stops sending more
};

/**
 * The sea outside the wall (GDD C.37, src/sim/sea.js). How many there are follows from WAVES: what is still to be sent to each gate stands outside it; on top of that comes a layer that stays. layer: bodies a 4 m cell of open land in wave 1, times the city's flow and the difficulty; rise: more with each wave;
 * ebb: share of the layer that is left when a wave is over; boss: times so many while the boss is about; main: and before a gate under attack. soon: seconds before a wave is sent in which its people gather. deep: metres of land round the wall that they stand on; rim: they come in over the outer so many of them, most at the very edge. gather: they turn for a gate between so many metres (all of them, nobody); quiet: a gate nobody attacks counts as so much further off;
 * slide: closer than this to the wall they go along it. pace: of a walker's speed, close to the wall, along it, close to a gate, far out; push: how much closer together they come on where many are missing. wall, camp, lip: how much thicker on the wall, before a gate under attack (falling off over `wide` metres), beside an approach road. slack: room to move; most: bodies a cell at most.
 * steps: a round of the whole land takes so many steps; fill: share of what is missing that comes in from the edge in a round; head: share of those who set out that leave from the far end of the road, twice a round, the rest from all over.
 */
export const SEA = { layer: 0.65, rise: 0.06, ebb: 0.45, boss: 1.8, main: 2.2, soon: 50, deep: 172, rim: 45, gather: [80, 125], quiet: 30, slide: 8, pace: [0.5, 0.2, 1.1, 1.6], push: 3, wall: 5, camp: 9, wide: 42, lip: 1.5, slack: 1.25, most: 11, steps: 20, fill: 0.2, head: 0.24, spare: 0.25 };       // spare: of those the director sends to a gate, no more than this share stays away because as many were shot outside the wall before (GD-085)

/**
 * What differs from map to map, and nothing else does: units, weapons and rules are the same everywhere. flow: on top of WAVES.flow. gates: how much of a wave each barricade gets, in the order of layout.GATES (1: as much as any).
 * by: the same per wave, for a map that wants to begin more gently or end harder. hot: main-assault gates per wave, where a map has not ten of them (WAVES.hot). muster, wave, lull: seconds, in place of MATCH; muster: long enough for the squad with the longest way from the middle to its gate (GD-227). boss: its strength, as difficulty would change it: where many streets lead to the lighthouse more guns reach it. way: metres it walks from where it appears to the lighthouse. beasts: packs and herds per wave, how many heads each has, siege: the siege beast comes in place of the lamp eater. A city that is not listed plays like Block 8.
 */
export const CITY = {
  block8: { muster: 50 },      // ten more than the slowest squad needs, so that the first two waves cost no more gates than before (GD-237); the lesson keeps MATCH.muster
  'shanghai.1': { flow: 0.97, by: [0.6, 0.6, 0.7, 0.8, 0.9, 0.95, 1, 1.05], way: 270, boss: 1.12, muster: 80, wave: 60, lull: 20, gates: [1, 1, 1, 1, 1, 1, 1, 1, 1], beasts: { packs: [0, 0, 1, 1, 2, 2, 2, 3], dogs: 14, herds: [0, 0, 0, 1, 0, 1, 0, 1], chargers: 8, siege: true } },
  'tokyo.1': { flow: 0.85, by: [0.6, 0.6, 0.7, 0.8, 0.9, 0.95, 1, 1.05], way: 270, boss: 0.8, muster: 80, wave: 60, lull: 20, gates: [1, 1, 1, 1, 0.85, 0.85, 1, 1, 1, 1], beasts: { packs: [0, 0, 1, 1, 2, 2, 2, 3], dogs: 14, herds: [0, 0, 0, 1, 0, 1, 0, 1], chargers: 6, siege: true } },
};

/**
 * The lesson in Block 8 (src/sim/teach.js; createSim({ teach: true }), off by default, only in a match of one's own). Everything in it that is not here is as in any other match.
 * city: the only map it is made for. waves: how many; the last one held is the end of it, no boss. wave: seconds each, lull: each pause. They all go for his gate and for no other. runners: share per wave; nobody else comes but walkers.
 * difficulty: always this one. seat: whose lesson it is until somebody sits down. call: the only thing that can be called in, once step 5 has come, and only by a person: computer players stay on foot, so that the one on the field is his; purse: his merit is made up to this at the end of wave 2.
 * cut: at the start of wave 2 the fuse of this block blows (3: behind gate 2, his way back from the crates); so many seconds from the moment step 4 is due computer players leave it to him.
 * steps: gate: metres from his gate that count as there; still: seconds without a move before the line of step 1 is brightened; aim: seconds of pointing at somebody in reach (near: metres, when he fires by hand), least, tired: seconds the line of step 2 stays at least and at most;
 * low, full: load that brings step 3 up before wave 1 is over (only for who shoots very much: sooner would call him away when they stand thickest, and leave him dry in wave 2) and that ends it; latest: second of wave 2 at which step 3 gives way to step 4; ride: second of wave 3 at which the line of step 5 goes, the call stays.
 */
export const TEACH = {
  city: 'block8', waves: 3, wave: [80, 64, 64], lull: 30, runners: [0, 0, 0.15], difficulty: 1, seat: 4, call: 'anvil', purse: 500, cut: { zone: 3, alone: 25 },
  steps: { gate: 20, still: 10, aim: 3, near: 70, least: 6, tired: 25, low: 0.1, full: 0.95, latest: 15, ride: 25 },
};

// row: bodies in the front row beyond which it is all the same to a rifle squad where it aims
// go: a bot leaves for ammunition below this load if nobody else of its gate is away; low: it must; top: in a quiet moment it goes below this; eve: and before the boss arrives below this
export const BOTS = { think: [14, 5], error: [7, 1], nerve: [1.6, 1], rally: [0.47, 0.85], go: 0.28, low: 0.15, top: 0.4, eve: [0.4, 0.8], row: 5,
  cars: true,                                // do computer players call jeeps and infantry carriers (C.36). false: a match without them goes bit for bit as before there were any
  worth: { anvil: 10, rain: 60 },             // bodies on the line or in the 16 m square below which a shell or a rocket is saved for later (a person's unit: AUTO.worth)
  watch: { swing: 0.7, period: 9, far: 40, past: 30 },       // nobody in sight: the light goes so many radians to either side of what the bot guards, once to and fro in `period` seconds, pointed `far` metres out; past: so far beyond the gate or the lamp lies the middle of the sweep
  hold: 7,                                   // from this wave on merit is kept for the boss
  save: 6,                                   // and from this one on nobody saves for a jeep or a carrier any more: against the boss it is the big ones that count (C-099)
  pause: [30, 8], away: 4,                   // seconds a bot takes to make up its mind once it can pay, at most; and how many may be on their way to a depot for a heavy unit at once
  skillNormal: 0.5, skillExpert: 1 };
/** Targets of human units. cone: an enemy this close (radians) to where the player points is taken before all others, the exact line first; wide: the same for a thumb on glass (cmd.wide); first: a squad's own choice within this many metres is the nearest it can hit, however few; guard: pointed elsewhere, one rifle still takes whoever comes this close; pace: rate of fire when nobody is there and the unit aims for itself. Then for that: think: steps between two looks; error: metres it may be off; near: closer than this counts nearer times as much; keep: so much for the target it has (within same metres); own: for the gate it stands at (rain); reach: rockets go no further by themselves, beyond that the player points on the map; gate: how far off it still belongs to one */
export const AUTO = { cone: 0.105, wide: 0.21, first: 15, guard: 8, pace: 1 / 1.5, think: 7, error: 1, near: 30, nearer: 1.6, same: 6, keep: 1.25, own: 2.5, reach: 180, gate: 100, worth: { anvil: 3, rain: 25 } };
/**
 * Light gives sight (GDD C.28, src/shared/sight.js): units pick their own targets only where one of these falls; where a player points they fire in the dark too. Metres, and radians to each side.
 * near: round every unit, lamp or no lamp. lamp: round the head of a street lamp, which hangs `arm` metres from its post over the road. gate: the searchlights of a standing barricade, so far out along its road (getting `wide` metres wider a metre)
 * and so far round it inside; lines: out, by line, where a map has several. plaza, depot: round the lighthouse and the crates. torch: on the rifles, along the aim; run: at a sprint. pool: the drone's lamp, its middle ahead of the squad; round: while it circles.
 * head: headlights of the vehicles; mule: the jeep's searchlight, along its gun. search: the falcon's lamp, round the place it aims at, held between min and max metres from it. glow: elites that are seen in any dark. torch and pool are drawn with the same numbers (src/game/squad-light.js)
 */
export const SIGHT = { near: 10, lamp: 16, arm: 2.3, gate: { out: 78, in: 20, wide: 0.3, lines: [78, 48, 40] }, plaza: 45, depot: 12, torch: { reach: 40, half: Math.PI / 9, run: 16 }, pool: { ahead: 13, r: 16, round: 30 }, head: { reach: 45, half: Math.PI * 25 / 180 }, mule: { reach: 62, half: Math.PI * 22 / 180 }, search: { r: 14, min: 20, max: 48 }, glow: ['boss', 'spitter', 'siege'] };
/* one score so that kinds with different jobs can be compared: bodies + the work that is not bodies */
export const SCORE = { foe: 0.09, repair: 0.04, relight: 15 };
