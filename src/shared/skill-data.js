// The eighteen abilities, one for each kind of unit and federation: numbers only (docs/design/ninth-day/specs/human-units/skills-v1.md, agreed by the owner 12-30). What they do is in src/sim/skills.js; the showroom prints these same figures.
// They are what each federation has in the end: the factors of federations.js do not come on top. Metres, seconds; foe: damage to elites. charges and the like stay with UNITS[kind].load.
/** trial: being tried out, not settled (owner, 12-30: Europe's are to be tested first); the showroom says so. Another ability in its place: change the row here and its words in skill-words.js, the page follows. */
/** live: do the rules use them yet. The showroom says so while they do not. trial: federations whose abilities are on trial (the owner, 12-30: Europe's are to be measured first, nothing is settled); false: that one has the abilities of constants.js instead, as before. Set both before a match begins. */
export const SKILL = { live: false, trial: { ru: true } };
/**
 * id: for names and icons, and it is there only once the rules know the ability (src/sim/skills.js): without it the vehicle still has the one of constants.js. w: what its events are called (WEAPONS in net/protocol.js). r: metres round a hit in which the crowd dies, min: nearest it can be sent, velocity, flight: how long it is on its way,
 * every: seconds between two of them, wreck: what a hit does to a house, in the words of src/sim/ruin.js. All cost a charge, the rocket truck's rockets out of the pod: pod is the share of a full one it takes, and with less than that on board it does not go off at all (the owner, 12-30: half, so that a full truck has two of them, each as strong as ever).
 * howitzer: one fat shell. sabot: straight through all on the line, half metres to each side, cone: radians in which it finds an elite by itself. rapid: shells of the main gun, not taken from its ammunition, big: share of the main gun's damage they do to elites.
 * cluster: count rockets, whatever they cost; each bursts into `split` bomblets on a ring, spread metres round the aim, most: bomblets in the air at once, of all trucks together. breaker: all of it as one; seek: metres round the place pointed at in which it finds its elite.
 * barrage: one on the place aimed at and the rest on a ring apart metres round it, a rocket of the pod each; slow: seconds, wide: metres. swarm: each drone to a crowd of its own, y: metres up, seek: the last metres they still correct. lances: draw: seconds to the first. aid: work: times as fast at barricades and lamps, heal: share of full strength a second for whoever of ours is within r.
 * carpet: a line of them away from the falcon, step metres apart and side to the left and right of it in turn. hunters: like lances, from the air. flare: everybody sees what is within r of it for time seconds.
 * freefire: a crate, and for so long guns within r of it use up nothing. hardrounds: a crate; whoever has been at it hits elites so much harder; bite: portions that costs. rolling: whoever is within r of the jeep gets a full load in fill seconds, portions full ones in all, and mend of the hull a second; an order for another while it runs adds its time.
 * airburst: two rows of four over people's heads, apart metres. plunge: over the houses; climb: seconds on top of the way; stun: seconds an elite stands still, chief: share of that for a boss, again: seconds until it can happen to the same one. rescue: whoever lies within r gets up where he is with hp of his strength; for time seconds all of ours there take share of the damage.
 */
export const SKILLS = {
  anvil: { 
    cn: { id: 'howitzer', w: 'howitzer', cd: 20, min: 12, range: 90, r: 14, foe: 400, velocity: 90, wreck: 'rocket' },
    us: { id: 'sabot', w: 'sabot', cd: 20, range: 260, foe: 1500, half: 0.75, cone: 0.1 },
    ru: { id: 'rapid', w: 'cannon', cd: 13, count: 3, time: 4, every: 1.5, big: 0.5, trial: true },
  },
  rain: { 
    cn: { id: 'cluster', w: 'bomblet', cd: 40, pod: 0.5, count: 8, split: 6, time: 4, spread: 19, ring: 6.5, r: 3.2, foe: 20, most: 96, wreck: 'bazooka' },
    us: { id: 'breaker', w: 'breaker', cd: 44, pod: 0.5, min: 60, range: 360, r: 6, foe: 2400, flight: 1.2, velocity: 120, seek: 15, wreck: 'rocket' },
    ru: { id: 'barrage', w: 'barrage', cd: 28, count: 4, slow: 6, wide: 13, every: 0.2, apart: 13, r: 5, foe: 120, flight: 0.9, velocity: 160, wreck: 'bazooka', trial: true },
  },
  wick: { 
    cn: { id: 'swarm', w: 'hornet', cd: 22, count: 8, range: 60, every: 0.12, y: 9, r: 4.5, foe: 60, velocity: 30, seek: 4, wreck: 'bazooka' },
    us: { id: 'lances', w: 'lance', cd: 24, count: 2, foe: 550, min: 8, range: 110, cone: 0.35, draw: 0.5, every: 0.6, r: 3, velocity: 110, wreck: 'bazooka' },
    ru: { id: 'aid', cd: 16, time: 8, r: 15, work: 2, heal: 0.04, trial: true },
  },
  owl: {
    cn: { id: 'carpet', w: 'carpet', cd: 20, count: 14, min: 40, range: 110, step: 4.5, side: 3, r: 4.5, foe: 35, draw: 0.1, every: 0.1, velocity: 95, wreck: 'strike' },
    us: { id: 'hunters', w: 'hunter', cd: 22, count: 2, foe: 700, min: 12, range: 160, cone: 0.35, every: 0.4, r: 3.5, velocity: 100, wreck: 'bazooka' },
    ru: { id: 'flare', cd: 14, time: 15, min: 20, range: 130, r: 30, trial: true },
  },
  mule: {
    cn: { id: 'freefire', cd: 12, portions: 4, time: 15, r: 12 },
    us: { id: 'hardrounds', cd: 12, portions: 4, time: 20, hit: 1.3, bite: 0.25 },
    ru: { id: 'rolling', cd: 9, time: 12, r: 10, portions: 3, fill: 5, mend: 0.04, trial: true },
  },
  herd: {
    cn: { id: 'airburst', w: 'airburst', cd: 14, count: 8, min: 14, range: 60, every: 0.15, apart: 7, r: 4.5, foe: 40, velocity: 80, wreck: 'bazooka' },
    us: { id: 'plunge', w: 'plunge', cd: 16, min: 12, range: 170, cone: 0.35, foe: 1700, stun: 2, chief: 0.5, again: 6, r: 3.5, climb: 1, velocity: 75, wreck: 'bazooka' },
    ru: { id: 'rescue', cd: 12, r: 20, time: 6, share: 0.5, hp: 0.5, trial: true },
  },
};
/** Merit for help that kills nobody: a body slowed, a point of strength given back to somebody else or kept from being lost; light: share of what others kill or hurt where only our flare lets them see; feed: a full load handed out, up: a squad on its feet again. A body killed is worth 1. */
export const HELP = { slow: 0.15, heal: 0.1, light: 0.2, feed: 8, up: 10 };
/** steady: what is left of the main gun's spread while they are down. Seconds until spades or legs are down, and to take them up again (skill-design-v1.md 4). Europe fires on the move. */
export const BRACE = { anvil: { cn: 0.6, us: 0.8 }, rain: { cn: 1, us: 1.2 }, up: 0.5, steady: 0.7 };
