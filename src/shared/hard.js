// The high difficulty (C-320, docs/design/ninth-day/specs/human-units/skill-design-v1.md 7): more bodies, the big ones in squads, more places at once. Nothing in the rules reads this yet; tools/balance.mjs --hard puts it on from outside. These are starting points, not tuned.
// Our own side is never made weaker by it (GDD C.34). Pure: no function here changes what it is given.

export const HARD = {
  flow: 1.6,                                 // so many times the bodies of the ordinary table, a whole wave over all gates; the sea outside the wall grows with it
  hot: 2,                                    // so many more gates under main assault at once. They share the bodies of `flow`, they do not come on top
  squad: [0, 0, 3, 3, 4, 4, 5, 5],           // per wave: how many big ones come together, one squad for every gate under main assault, in place of WAVES.brutes and spitters. 0: as in the ordinary table
  first: 6, close: 3,                        // seconds from the setting out of a wave to its first squad (the others follow evenly until its surge ends), and within which one squad is on the road
  lamp: { crowd: 0.8, crowdCore: 0.8, relayCrowd: 0.8, fall: 0.7 },       // times the numbers of ZONE: fewer bodies put a block's lamps out, and sooner
};

/** Is it on in this match. The lesson and the test level never are, whatever is asked for. */
export const hardOf = (asked, { teach = false, trial = false } = {}) => !!asked && !teach && !trial;

/** WAVES for a map with so many outer gates. hot: the map's own list of gates under main assault, where it has one (CITY.hot). */
export function hardWaves(W, gates, hot = W.hot) {
  const more = n => Math.max(n, Math.min(gates - 2, n + HARD.hot)), all = (n, rate, trickle) => n * rate + (gates - n) * trickle, k = (n, rate, trickle) => all(n, rate, trickle) / all(more(n), rate, trickle), B = W.boss, b = k(B.hot, B.rate, B.trickle), own = (list, i) => (HARD.squad[i] ? 0 : list[i]);
  return { ...W, flow: W.flow * HARD.flow, hot: hot.map(more), rate: W.rate.map((r, i) => r * k(hot[i], r, W.trickle[i])), trickle: W.trickle.map((t, i) => t * k(hot[i], W.rate[i], t)), brutes: W.brutes.map((_, i) => own(W.brutes, i)), spitters: W.spitters.map((_, i) => own(W.spitters, i)), boss: { ...B, hot: more(B.hot), rate: B.rate * b, trickle: B.trickle * b } };
}
/** ZONE with lamps that go out sooner. */
export const hardZone = Z => ({ ...Z, ...Object.fromEntries(Object.entries(HARD.lamp).map(([k, v]) => [k, Z[k] * v])) });
/** The squads of a wave: [{ type, gate, at }], at: seconds after it has set out. W: the ordinary table, for the mix of brutes and spitters. hot: the gates it goes for. */
export function hardSquads(W, wave, hot, rand) {
  const i = Math.min(wave, HARD.squad.length) - 1, n = HARD.squad[i] ?? 0; if (!n || !hot.length) return []; const b = W.brutes[i], brutes = Math.ceil(n * b / (b + W.spitters[i] || 1)), step = (W.surge - HARD.first - HARD.close) / hot.length;
  return hot.flatMap((gate, q) => { const at = HARD.first + step * (q + 0.5 * rand()); return Array.from({ length: n }, (_, m) => ({ type: m < brutes ? 'brute' : 'spitter', gate, at: at + HARD.close * m / n })); }).sort((x, y) => x.at - y.at);
}
