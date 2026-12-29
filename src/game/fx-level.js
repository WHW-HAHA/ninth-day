// How large every weapon and event is allowed to look (ART.md 10): one line each, and nowhere else. A new weapon is one line here. The radius is not in here: it is the r of the rules.
//   1 small arms · 2 tanks, artillery, rockets · 3 a house coming down, an air raid, a barricade broken, a line lost · 4 strategic weapons and giants: empty · 5 what happens to a civilisation: empty until LOGOS has its picture. Block 8 teaches the game and never goes above 3.
// size   how much of an explosion is drawn (fx.js explode) and which sound it has: s, m, l. None: it does not explode
// kick   shake when it fires:  own = the player's own; near, fall = somebody else's, near minus metres / fall
// hit    shake where it lands: most = the ceiling; near, fall as above; without them it is felt the same everywhere
// feel   shake that tells the player something about himself, not how large a thing is: outside the levels and their ceilings
// ball   the fireball: life = seconds until the last of its smoke is gone; burn = how long of that it is fire, glow = how bright, both 1 = as the shader has it
// most   full fireballs at once in one place (within 4 r). One more only flares up and is smoke at once; ring, scorch mark and radius stay. When a shell lands is the business of the rules, never of this table
// column the pillar of smoke it leaves: its breadth as a share of r; at most COLUMNS of them at once
/** The most a level may shake. */
export const SHAKE = { 1: 0, 2: 0.5, 3: 1.2 };
/** Pillars of smoke at once, by quality; everything shares them. */
export const COLUMNS = { high: 6, mid: 4, low: 2 };

const small = { life: 0.6, burn: 1, glow: 1 }, medium = { life: 1.5, burn: 1, glow: 1 }, large = { life: 2.3, burn: 1, glow: 1 }, wreck = { life: 1.3, burn: 1, glow: 1 };
const M = { most: 0.45, near: 0.62, fall: 70 }, L = { most: 0.95, near: 1.2, fall: 70 };

export const FX = {
  /* weapons: the names of the rules (w in src/shared/constants.js) */
  rifle:     { level: 1 },
  pistol:    { level: 1 },
  gatling:   { level: 1 },
  mg:        { level: 1 },
  drone:     { level: 1 },
  chain:     { level: 1 },
  gun:       { level: 1, size: 's', ball: small },
  acid:      { level: 1, size: 'acid' },
  cannon:    { level: 2, size: 'm', kick: { own: 0.46, near: 0.3, fall: 130 }, hit: M, ball: medium },
  canister:  { level: 2, kick: { own: 0.5, near: 0.4, fall: 100 } },
  bazooka:   { level: 2, size: 'm', hit: M, ball: medium },
  missile:   { level: 2, size: 'm', kick: { own: 0.22 }, hit: M, ball: medium },
  strike:    { level: 2, size: 'm', hit: M, ball: medium },
  rocket:    { level: 2, size: 'l', kick: { own: 0.2 }, hit: L, ball: { life: 2.3, burn: 0.65, glow: 0.75 }, most: 2, column: 0.62 },      // a salvo lands one after the other, 0.1 s apart (every, in the rules). Burns as long as a medium one, then the same smoke as before. hit is above the ceiling of level 2: not decided yet
  bomb:      { level: 3, size: 'l', hit: { most: 0.75, near: 0.9, fall: 75 }, ball: large, column: 0.62 },       // the jets. The shake of these two is still written in support-view.js, with these same numbers
  shell:     { level: 3, size: 'l', hit: { most: 1.15, near: 1.45, fall: 75 }, ball: large, column: 0.62 },      // the naval guns
  /* events */
  stomp:     { level: 3, size: 'l', hit: L },                              // the boss, a siege beast
  bossStep:  { level: 2, hit: { most: 0.5, near: 0.5, fall: 110 } },
  bossDie:   { level: 3, feel: 1 },
  siege:     { level: 3, hit: { most: 0.8 } },                             // a siege beast is announced
  gateBreak: { level: 3, hit: { most: 1.2, near: 1.3, fall: 80 } },
  playerDown: { feel: 1.1 },                                               // the player's own unit is lost
  lineLost:  { level: 3, hit: { most: 0 } },                               // no shake, no flash: only the lamps going out one by one (omen.js)
  wreck:     { level: 2, ball: wreck },                                    // fx.boom: a vehicle, a barricade, an elite
  /* a blast nobody has given a line of its own */
  s: { level: 1, size: 's', ball: small }, m: { level: 2, size: 'm', hit: M, ball: medium }, l: { level: 2, size: 'l', hit: L, ball: large, column: 0.62 },
};
const { max, min } = Math;
/** The line of something that lands or happens. What has none, or only shoots, counts as a medium blast. */
export const lineOf = w => (FX[w]?.size || FX[w]?.hit ? FX[w] : FX.m);
/** Shake of the shot itself, d metres away. */
export const kick = (w, d, own) => { const k = FX[w]?.kick; return !k ? 0 : own ? k.own : k.fall ? max(0, k.near - d / k.fall) : 0; };
/** Shake of what lands or happens d metres away. */
export const jolt = (w, d = 0) => { const feel = FX[w]?.feel, h = feel ? null : lineOf(w).hit; return feel ? feel : !h ? 0 : h.fall ? max(0, min(h.most, h.near - d / h.fall)) : h.most; };
