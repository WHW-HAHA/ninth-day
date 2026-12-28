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
  dark: 1.25, beam: 0.4,                     // speed factors
  beamPeriod: 20, beamLinger: 2.5, beamRange: 270,
  lure: 0.72,                                // a lit relay box pulls the horde if the detour is under (1 - lure) of its distance to the tower
  gnaw: 1,                                   // barricade damage per body in the front row, per second
  tower: 0.38,                               // lighthouse damage per body at its foot, per second
  bite: 2,                                   // damage per second to a unit, per body in its cell (neighbours count a quarter)
  biteMax: 70,
  scent: 3, turn: 1.6,                       // bodies within this many cells of a ground unit turn on it, at this multiple of their speed
  ebb: 0.35,                                 // between waves the tide outside the line slackens: pace and gnawing drop to this
  lullToll: 2,                               // between waves the lighthouse burns at full power and dazzles them: hits take this much more
  glare: 1.5,                                // the power of dead blocks goes to the lighthouse: with all of them dark, hits would take this much more on top
  share: 0.4,                                // a hit takes at most this share of the bodies it covers, so thin crowds leak through and dense ones pay
};

export const GATE = { hp: 1200, repair: 6, rebuild: 11, repairRange: 17, sealAt: 0.3, clearR: 9, clearN: 16, low: 0.35,
  lull: 3, lullClearN: 60 };                 // between waves barricades go up this much faster and with more stragglers about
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
export const RESPAWN = { time: 8, ring: 20, swapR: 32 };
export const MUSTER = { behind: 22, gap: 8 };  // the match opens with every unit on the road behind its own gate, in file: the slowest could not make it from the lighthouse in time
export const REGEN = { after: 6, rate: 0.05 };

/**
 * main: period seconds between shots, range, n most bodies one hit can take, foe damage to elites, r blast radius, least bodies worth a shot.
 * load: what a full unit carries. ammo rounds for the main gun (rain: rockets in the pod on the rails), spare pods or coax belts in reserve,
 * belt rounds in the coax belt, charges ability uses.
 */
export const UNITS = {
  anvil: { hp: 420, speed: 7, run: 1.6, turn: 1.5, aimTurn: 2.4, r: 2.4, y: 0, block: 3.3, repair: 1, relay: 1,
    load: { ammo: 24, belt: 100, spare: 5, charges: 4 },
    // direct fire: goes through everything for `pierce` metres after the first body, `half` to each side, then bursts
    main: { w: 'cannon', period: 4, range: 220, pierce: 60, half: 1.5, n: 6.4, r: 6, burst: 4, foe: 380, least: 3 },
    side: { w: 'mg', period: 0.5, range: 24, r: 3, n: 0.55, foe: 7, use: 4, change: 4 },
    ability: { w: 'canister', cd: 18, range: 50, half: 0.36, n: 34, foe: 170 },
    crush: { w: 'crush', speed: 2, period: 0.5, r: 2.5, n: 1.2, foe: 6 } },
  rain: { hp: 170, speed: 9, run: 1.6, turn: 2.6, aimTurn: 3, r: 2.2, y: 0, block: 0, repair: 1, relay: 1,
    load: { ammo: 12, spare: 2 },
    // indirect: over the roofs; a rocket lands within spread + scatter * distance of the aim, flight + distance / velocity seconds later
    main: { w: 'rocket', period: 9, range: 350, min: 60, count: 4, every: 0.2, spread: 4, scatter: 0.035, r: 12, n: 5.6, foe: 82, flight: 1.2, velocity: 110, swap: 20, least: 5 },
    ability: { w: 'rocket', cd: 40, every: 0.1, wide: 1.15 } },
  wick: { hp: 200, speed: 6.5, run: 1.6, turn: 9, aimTurn: 9, r: 1.4, y: 0, block: 0, repair: 2.6, relay: 2,
    load: { ammo: 1920, charges: 3 },
    // six rifles, magazines of `mag`: 8 s of fire, then `change` seconds; each man starts `stagger` seconds after the one before him
    main: { w: 'rifle', period: 0.5, range: 70, r: 3, n: 1.35, foe: 31, men: 6, mag: 32, use: 2, change: 2.5, stagger: 1 },
    sidearm: { w: 'pistol', range: 45, n: 0.14 },                       // n is a share of the rifles
    ability: { w: 'gatling', cd: 22, time: 6, range: 70, half: 0.21, slow: 0.3, period: 0.2, r: 4, n: 1.9, foe: 14 } },
  owl: { hp: 150, speed: 17, run: 1.4, turn: 4, aimTurn: 5, r: 2, y: 15, block: 0, repair: 0, relay: 0,
    load: { ammo: 300, charges: 2 },
    main: { w: 'gun', period: 0.3, range: 120, r: 4, n: 0.95, foe: 12, heat: 0.05, use: 1.25 }, cool: 0.09, reset: 0.25,
    ability: { w: 'strike', cd: 20, len: 60, count: 8, r: 5.5, n: 30, foe: 60 } },
};
export const KINDS = ['anvil', 'rain', 'wick', 'owl'];
export const CAPS = { anvil: 6, rain: 4, wick: PLAYERS, owl: 6 };       // most units of a kind in one match
const A = ['anvil', 'wick', 'owl'], B = ['wick', 'wick', 'rain'];
export const KIT = [A, A, A, A, A, A, B, B, B, B];                      // by gate: the wide north and east get the guns, the rockets reach everywhere anyway

export const RUN = { last: 5, refill: 12, again: 0.3, turn: 0.65, holster: 0.4 };        // sprint: seconds a full bar lasts, seconds to refill it, share needed after running dry, turning factor, seconds before the guns are up again
export const SUPPLY = { speed: 1, time: 6, bays: 3, mend: 0.03, rack: 3, leave: 12, again: 0.5 };       // a depot serves whoever stands still: empty to full in `time`, three at once, hull share per second, pod swap this much faster on top;
// a unit that has been filled up is served again only after leaving or after spending half: standing on the crates is not endless ammunition

/* upgrade picks: UPGRADES[kind][pick][choice]; the numbers multiply the stat of the same name */
export const UPGRADES = {
  anvil: [[{ id: 'plate', hp: 1.5, side: 1.6, foe: 1.1 }, { id: 'loader', period: 0.79 }], [{ id: 'canister', cd: 0.62 }, { id: 'autogun', side: 2.4 }]],
  rain: [[{ id: 'cluster', r: 1.25, n: 1.22, foe: 1.22 }, { id: 'feed', period: 0.75 }], [{ id: 'twin', an: 1.6, ar: 1.2 }, { id: 'scout', cd: 0.62, scatter: 0.5 }]],
  wick: [[{ id: 'sapper', repair: 2, relay: 2, n: 1.08, foe: 1.35 }, { id: 'marksman', n: 1.4, foe: 1.5 }], [{ id: 'drum', time: 1.4, an: 1.25 }, { id: 'grenade', n: 1.28 }]],
  owl: [[{ id: 'coolant', heat: 0.7 }, { id: 'calibre', n: 1.3, foe: 1.3 }], [{ id: 'racks', cd: 0.62 }, { id: 'armor', hp: 1.45, n: 1.2 }]],
};

export const FOES = {
  brute: { hp: 950, speed: 1.7, r: 2, gate: 34, unit: 60, tower: 55, period: 1.6 },
  spitter: { hp: 380, speed: 1.6, r: 1.4, gate: 16, unit: 60, tower: 30, period: 3.4, range: 46, splash: 4, flight: 1, air: 1, airLure: 0.6 },       // air: damage factor against flyers. It prefers them: their distance counts for less
  boss: { hp: 66000, speed: 2.35, r: 6, gate: 1e9, unit: 110, tower: 760, period: 2.2, reach: 12, dimTime: 1.5, pack: 14, packN: 45,
    gloom: 0.6, shell: 0.43,                 // it feeds on the dark: with every lamp out it would take 60 % less damage; at the lighthouse it closes its shell and takes less than half
    hurl: { period: 3, range: 58, unit: 75, splash: 5, flight: 1.1 } },        // lumps of slag at whoever is near, flyers first
};

export const WAVES = {
  flow: 1.08,                                   // every body count below is multiplied by this
  lead: 86, surge: 52,                       // the horde sets out this long before its wave (the walk to the gate takes that long) and keeps coming for so long; so a lull is a lull
  hot: [2, 3, 3, 3, 3, 3, 4, 4],             // main-assault gates per wave
  rate: [19, 17.5, 19, 24, 28.5, 27, 21.5, 24],    // bodies per second at a main-assault gate
  trickle: [3.9, 4.4, 4.9, 5.3, 5.8, 6.3, 6.7, 6.9], // and at every other gate
  runners: [0, 0.25, 0.08, 0.35, 0.12, 0.45, 0.2, 0.4],
  brutes: [0, 0, 2, 3, 3, 5, 6, 7],          // per wave, spread over the main-assault gates
  spitters: [0, 0, 2, 3, 5, 5, 6, 7],
  boss: { rate: 8.5, trickle: 2.1, hot: 3, runners: 0.2, every: 45 },
  swell: [0.8, 0.85],                        // a wave starts and ends at the first figure and peaks at the sum
  spent: 0.6,                                // a gate that is already down draws less of the horde, so its side gets a chance to come back
  mood: [1.1, 0.36, 1.5],                    // flow factor when nothing is lost, its floor, and how fast lost gates and dark zones lower it
  pendingMax: 400,                           // bodies that may wait behind a full road before the director stops sending more
};

// go: a bot leaves for ammunition below this load if nobody else of its gate is away; low: it must; top: in a quiet moment it goes below this; eve: and before the boss arrives below this
export const BOTS = { think: [14, 5], error: [7, 1], nerve: [1.6, 1], rally: [0.47, 0.64], go: 0.28, low: 0.15, top: 0.4, eve: [0.4, 0.8], skillNormal: 0.5, skillExpert: 1 };
/* one score so that kinds with different jobs can be compared: bodies + the work that is not bodies */
export const SCORE = { foe: 0.09, repair: 0.04, relight: 15 };
