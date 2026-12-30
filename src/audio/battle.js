// Ten seconds at a hot gate, the same every time: 6 tanks, 4 rocket trucks, 14 squads, 6 gunships, firing with the periods of src/shared/constants.js.
// I sit in a tank, or walk with a squad. Used by the listening page and by the check tool.
import { rng } from './synth.js';

export function battle(seconds = 10, seed = 7, kind = 'anvil') {
  const R = rng(seed), E = [], put = (t, name, ...a) => { if (t >= 0 && t < seconds) E.push([t, name, a]); }, side = () => R() * 1.6 - 0.8, post = i => (i < 3 ? 8 + 14 * R() : i < 9 ? 45 + 70 * R() : 120 + 200 * R()); // three at my gate, a few next door, the rest across the district
  for (let t = 0; t < seconds; t += 0.1) put(t, 'hordeBed', 0.35 + 0.6 * Math.min(1, t / 6));
  const me = { d: 0, p: 0 }, tank = kind === 'anvil', squad = kind === 'wick';
  for (let i = 0; i < 6; i++) { const mine = tank && !i, u = !mine ? { d: post(i), p: side() } : me; for (let t = !mine ? R() * 4 : 0.6; t < seconds; t += 4) { put(t, 'shot', 'cannon', u.d, mine, u.p); put(t + 0.12, 'blast', 'm', !mine ? u.d * (0.7 + 0.7 * R()) + 20 : 90, u.p); if (mine) put(t + 3.1, 'reload', 'anvil'); } for (let t = R() * 0.5; t < seconds; t += 0.5) if (R() < 0.7) put(t, 'shot', 'mg', u.d, mine, u.p); }
  for (let i = 0; i < 4; i++) { const d = post(i + 1), p = side(), to = 25 + 120 * R(); for (let t = R() * 5; t < seconds; t += 9) for (let k = 0; k < 4; k++) { put(t + 0.2 * k, 'shot', 'rocket', d, false, p); const land = t + 0.2 * k + 1.6 + d / 200; if (to < 70) put(land - 0.65, 'incoming', to, p); put(land, 'blast', 'l', to + 10 * R(), p); } }
  for (let i = 0; i < 14; i++) { const mine = squad && !i, d = mine ? 0 : post(i), p = mine ? 0 : side(); for (let t = R() * 0.5; t < seconds; t += 0.5) put(t, 'shot', 'rifle', d, mine, p); if (i % 5 === 1) { const t = 1 + 3 * R(); put(t, 'gatling', true, d, false, p, 'g' + i); put(t + 6, 'gatling', false, d, false, p, 'g' + i); } }
  for (let i = 0; i < 6; i++) { const d = post(i), p = side(); for (let t = R() * 0.3; t < seconds; t += 0.3) put(t, 'shot', 'gun', d, false, p); if (i < 3) { const t = 2 + 6 * R(); put(t, 'shot', 'strike', d, false, p); for (let k = 0; k < 8; k++) put(t + 0.35 + 0.1 * k, 'blast', 'm', d + 8 * k, p); } }
  if (tank) put(3.4, 'shot', 'canister', 0, true, 0); put(6.2, 'crash', 14, 0.3); put(6.3, 'alarm'); for (let k = 0; k < 5; k++) { const d = 10 + 40 * R(), p = side(); put(1.5 + k * 1.7, 'shot', 'acid', d, false, p); put(2.5 + k * 1.7, 'blast', 'acid', d * 0.5, p); }
  put(7, 'roar'); for (let k = 0; k < 3; k++) put(7.6 + k * 0.8, 'bossStep', 60 - 8 * k, 0.4);
  return E.sort((a, b) => a[0] - b[0]);
}
/** The same ten seconds with everything C-107 and C-313 added: two jeeps and two carriers in the thick of it and two of each further off, my own engine and other people's, the city under it all. The most that can go on at once. */
export function crowd(seconds = 10, city = 'shanghai', day = false) {
  const R = rng(19), E = battle(seconds), put = (t, name, ...a) => { if (t >= 0 && t < seconds) E.push([t, name, a]); };
  for (let i = 0; i < 8; i++) { const w = i % 2 ? 'chain' : 'hmg', gap = i % 2 ? 0.4 : 0.3, d = i < 4 ? 12 + 20 * R() : 60 + 120 * R(), p = R() * 1.6 - 0.8; for (let t = R() * gap; t < seconds; t += gap) put(t, 'shot', w, d, false, p); }
  put(0, 'place', city, day); for (let t = 0; t < seconds; t += 0.1) { put(t, 'engine', 'anvil', Math.max(0, Math.sin(t * 0.9))); put(t, 'fleet', [{ id: 1, kind: 'herd', v: 1, d: 14, pan: -0.5 }, { id: 2, kind: 'owl', v: 0.6, d: 40, pan: 0.6 }, { id: 3, kind: 'mule', v: 1, d: 60, pan: 0 }]); } return E.sort((a, b) => a[0] - b[0]);
}
