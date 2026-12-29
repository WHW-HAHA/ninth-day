// The state of the war as the portal shows it. DEMO: every number is computed from the clock, so everyone who opens the page at the same moment sees the same war and a reload never jumps.
// The page knows only war.state(nowMs). When the real server exists, replace this file and keep the shape (docs/design/TECH.md, "门户"). No words here: reports carry a kind and numbers, text.js says them. There is no count of people online: that number is only ever real, so a demo does not have one.
import { SERVED } from './service.js'; export { SERVED };
const HOUR = 3600e3, DAY = 24 * HOUR, SPELL = 8 * HOUR, LASTS = 6;                       // an offensive lasts six hours, then two hours without one
const DAY812 = Date.UTC(2026, 11, 28), ZERO = Date.UTC(2048, 2, 17);                     // 28 December 2026 here is day 812 there, 7 June 2050
const TALLY812 = 187402116, LOSS812 = 31208, RELIT812 = 3076, SLOT = 2 * HOUR;              // blocks taken back before day 812; since then at most one every two hours

/** The six, in the order the user gave. people: share of the tally. calm: usual strength of the Silence. fronts: around the city, clockwise from `from` degrees, a third of the circle each. fed: which of the three federations it belongs to, by the short name the game and the browser's memory use (cn: Asian, us: American, ru: European). works: it builds heavy equipment. open: its street can be played. beast: what its bulletins report, only kinds the archive marks as sighted. */
export const CITIES = [
  { id: 'shanghai', no: 'I', lat: 31.23, lon: 121.47, people: 0.1562, calm: 74, from: 0, fed: 'cn', works: true, open: true, beast: 'dogs' },
  { id: 'tokyo', no: 'II', lat: 35.68, lon: 139.69, people: 0.1688, calm: 81, from: 0, fed: 'cn', open: true, beast: 'herd' },
  { id: 'newyork', no: 'III', lat: 40.71, lon: -74.0, people: 0.1014, calm: 66, from: 0, fed: 'us', works: true, beast: 'dogs' },
  { id: 'paris', no: 'IV', lat: 48.86, lon: 2.35, people: 0.0743, calm: 61, from: -20, fed: 'ru', beast: 'herd' },
  { id: 'london', no: 'V', lat: 51.51, lon: -0.13, people: 0.1327, calm: 68, from: -30, fed: 'ru', beast: 'dogs' },
  { id: 'petersburg', no: 'VI', lat: 59.94, lon: 30.31, people: 0.0467, calm: 77, from: 0, fed: 'ru', works: true, beast: 'herd' },
];
export const STOCK = ['anvil', 'owl', 'rain', 'herd', 'mule'];                              // the five kinds of heavy equipment. Only those in service (SERVED, the switch is in service.js) are counted, asked for and delivered
const NEED = { anvil: 0.52, owl: 0.66, rain: 0.41, herd: 0.6, mule: 0.8 };                                       // machines missing for each point of stock below 50. All six cities together finish about 250 a day, so one city is short of tens, never of hundreds

const hash = (...k) => { let h = 0x811c9dc5; for (const v of k) { h = Math.imul(h ^ (v | 0), 0x01000193); h = Math.imul(h ^ h >>> 15, 0x85ebca6b); h ^= h >>> 13; } return (h >>> 0) / 4294967296; };
const ease = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
/** Slow noise, −1..1: one random value every `period`, eased between. */
const drift = (now, period, ...key) => { const t = now / period, i = Math.floor(t); return 2 * (hash(i, ...key) + (hash(i + 1, ...key) - hash(i, ...key)) * ease(t - i)) - 1; };
/** 0..n−1 in an order that changes every round. The first of a round is never the last of the round before. */
const order = (round, n, key) => { const a = [...Array(n).keys()], mix = r => { const b = a.slice(); for (let i = n - 1; i > 0; i--) { const j = Math.floor(hash(r, i, key) * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }, b = mix(round); if (mix(round - 1)[n - 1] === b[0]) [b[0], b[1]] = [b[1], b[0]]; return b; };   // swapping the first two never moves the last (n > 2)
const mod = (a, n) => ((a % n) + n) % n, rounds = new Map(), pick = (k, n, key) => { const r = Math.floor(k / n), had = rounds.get(key); if (had?.r === r) return had.a[mod(k, n)]; const a = order(r, n, key); rounds.set(key, { r, a }); return a[mod(k, n)]; };      // the round last asked for is kept: a day of bulletins is counted in one go

const OPEN = CITIES.flatMap((c, i) => (c.open ? i : []));
/** Which city an offensive goes for: the cities whose streets can be played, in turn. The portal never calls people to a street they cannot enter. */
const target = spell => OPEN[mod(spell, OPEN.length)];
const loss = day => (day === 812 ? LOSS812 : 21000 + Math.floor(hash(day, 5) * 27000));
const tallies = new Map([[812, TALLY812]]);
function tally(day) { if (tallies.has(day)) return tallies.get(day); let d = 812, v = TALLY812; while (d < day) v -= loss(++d); while (d > day) v += loss(d--); tallies.set(day, v); return v; }

/** How hard city i is being pressed at that moment, 0..1, and by which offensive. It gives way in the first half hour and is mostly back two hours after the end. */
function pressed(i, now) { let k = 0, by = 0; const s = Math.floor(now / SPELL); for (let n = s - 1; n <= s + 1; n++) if (target(n) === i) { const t = (now - n * SPELL) / HOUR, v = t < LASTS ? ease((t + 1) / 1.5) : Math.max(0, 1 - (t - LASTS) / 2.5) ** 2; if (v > k) { k = v; by = n; } } return { k, by }; }

/** How firmly each of a city's three fronts is held, 0..100. */
function lines(i, now, { k, by }) { const weak = Math.floor(hash(by, i, 9) * 3); return [0, 1, 2].map(f => { const calm = 66 + 17 * drift(now, 11 * HOUR, i, f, 3) + 9 * drift(now, 5 * HOUR, i, f, 4), to = f === weak ? 13 + 4 * drift(now, 2 * HOUR, i, 5) : f === (weak + 1) % 3 ? 40 + 7 * drift(now, 2 * HOUR, i, 6) : calm - 8; return Math.max(4, Math.min(96, Math.round(calm + (to - calm) * k))); }); }

// Blocks taken back: the one number here that only goes up. The cities take turns; when a turn comes, the city's firmest front relights one block, if it is held at 72 or better. So the count follows the war above, and a city under attack adds little.
const turns = new Map(), before = new Map([[812, RELIT812]]);
function relight(n) { if (!turns.has(n)) { const i = pick(n, 6, 53), at = n * SLOT + Math.floor(hash(n, 51) * 115) * 60e3, holds = lines(i, at, pressed(i, at)), front = holds.indexOf(Math.max(...holds)); turns.set(n, holds[front] >= 72 ? { n, at, city: CITIES[i].id, front } : null); } return turns.get(n); }
const lit = (from, to) => { let n = 0; for (let s = Math.floor(from / SLOT); s * SLOT < to; s++) if ((relight(s)?.at ?? Infinity) <= to) n++; return n; };      // from: a midnight
function relit(day) { if (before.has(day)) return before.get(day); const start = DAY812 + (day - 812) * DAY, v = RELIT812 + (day > 812 ? lit(DAY812, start - 1) : -lit(start, DAY812 - 1)); before.set(day, v); return v; }

function city(i, now, alive) {
  const c = CITIES[i], press = pressed(i, now), { k, by } = press, short = SERVED[Math.floor(hash(by, i, 11) * SERVED.length)], mix = (a, b) => Math.round(a + (b - a) * k);
  const silence = mix(c.calm + 6 * drift(now, 7 * HOUR, i, 1), 36 + 4 * drift(now, 3 * HOUR, i, 2));
  const fronts = lines(i, now, press).map(hold => ({ hold, state: hold < 20 ? 'lost' : hold < 50 ? 'fought' : 'held' }));
  const stock = Object.fromEntries(STOCK.map((s, n) => { const calm = 58 + 17 * drift(now, 19 * HOUR, i, n, 7) + 7 * drift(now, 6 * HOUR, i, n, 8); return [s, Math.max(3, Math.min(98, Math.round(calm + ((s === short ? 19 : calm - 6) - calm) * k)))]; }));
  const least = SERVED.reduce((a, b) => (stock[b] < stock[a] ? b : a)), gap = stock[least] < 50 ? Math.max(2, Math.round((50 - stock[least]) * NEED[least])) : 0;
  return { id: c.id, no: c.no, silence, stock, supply: Math.round(62 + 20 * drift(now, 17 * HOUR, i, 12)), people: Math.round(alive * c.people / 1e4) * 1e4, state: silence < 1 ? 'fallen' : silence < 45 ? 'pressed' : 'held', fronts, open: !!c.open, low: gap ? { kind: least, gap } : null };
}

// Bulletins: one about every half minute, 20 to 40 seconds apart. Each round of six names every city once; what it says follows from that city's state at that moment.
const BEAT = 30e3, when = k => k * BEAT + Math.floor(hash(k, 21) * 10) * 1e3;
const HOT = ['lost', 'rush', 'held', 'near', 'lit', 'beast'], CALM = ['made', 'held', 'stele', 'lit', 'convoy', 'beast', 'trucks'];
const some = k => (n, a, b) => a + Math.floor(hash(k, n) * (b - a + 1)), unitOf = k => SERVED[some(k)(1, 0, SERVED.length - 1)];
/** What bulletin k is about, before the state of the city has its say. */
const topic = k => { const at = when(k), i = pick(k, 6, 31), hot = mod(at, SPELL) < LASTS * HOUR && target(Math.floor(at / SPELL)) === i, list = hot ? HOT : CALM; return { at, i, kind: list[mod(Math.floor(k / 6) + i, list.length)] }; };
/** Machines handed over in bulletin k. "Delivered today" is the sum of these since midnight, so the figure and the bulletins can never disagree. */
const batch = k => { const { i, kind } = topic(k); return kind === 'made' && CITIES[i].works ? (unitOf(k) === 'owl' ? 1 : some(k)(3, 1, 2)) : 0; };
const sums = { day: null, k: 0, n: 0 };
function delivered(day, midnight, now) { let k = Math.floor(midnight / BEAT); if (sums.day !== day || when(sums.k) > now) Object.assign(sums, { day, k: k - 1, n: 0 }); while (when(sums.k + 1) <= now) { sums.k++; sums.n += batch(sums.k); } return sums.n; }
function report(k) {
  const { at, i, kind: about } = topic(k), c = city(i, at, tally(dayOf(at))), r = some(k); let kind = about;
  const worst = c.fronts.reduce((a, f, n) => (f.hold < c.fronts[a].hold ? n : a), 0), best = c.fronts.reduce((a, f, n) => (f.hold > c.fronts[a].hold ? n : a), 0);
  if (kind === 'lost' && c.fronts[worst].state !== 'lost') kind = 'near'; if (kind === 'rush' && !c.low) kind = 'held'; if (kind === 'made' && !CITIES[i].works) kind = 'convoy';
  const unit = unitOf(k), base = { id: k, at, city: c.id, kind, bad: kind === 'lost' || kind === 'rush' || kind === 'near' };
  if (kind === 'made') return { ...base, works: r(2, 1, 3), unit, n: batch(k) };
  if (kind === 'convoy') return { ...base, unit, n: unit === 'owl' ? r(3, 1, 2) : r(3, 1, 4) };
  if (kind === 'rush') return { ...base, unit: c.low.kind, n: c.low.gap };
  if (kind === 'lost' || kind === 'near') return { ...base, front: worst, n: r(5, 6, 14) };
  if (kind === 'stele' || kind === 'trucks') return { ...base, front: best, n: r(6, 4, 6) };
  return { ...base, block: r(7, 2, 40), n: r(8, 3, 12), beast: CITIES[i].beast };
}

const dayOf = now => 812 + Math.floor((now - DAY812) / DAY);
export function state(now) {
  const day = dayOf(now), midnight = DAY812 + (day - 812) * DAY, alive = tally(day), spell = Math.floor(now / SPELL), on = now - spell * SPELL < LASTS * HOUR, cities = CITIES.map((_, i) => city(i, now, alive));
  let turn = Math.floor(now / SLOT); while (!(relight(turn)?.at <= now)) turn--; const last = relight(turn), today = lit(midnight, now);
  let k = Math.floor(now / BEAT); while (when(k) > now) k--; const reports = []; for (let n = 0; n < 6; n++) reports.push(report(k - n));
  return {
    demo: true, now, day, date: ZERO + day * DAY + (now - midnight),                       // the moment in the world of the story, in milliseconds
    fallen: 1928, total: 1934, lit: cities.filter(c => c.state !== 'fallen').length, contested: cities.reduce((n, c) => n + c.fronts.filter(f => f.state !== 'held').length, 0),
    alive, change: -loss(day), fighting: 214060 + Math.round(180 * drift(now, 5 * HOUR, 41) + 25 * drift(now, 0.4 * HOUR, 42)) * 10, forging: 631500 + Math.round(420 * drift(now, 6 * HOUR, 43) + 40 * drift(now, 0.5 * HOUR, 44)) * 10,      // six cities under siege, not whole nations: about one in 900 of the living fights, one in 300 builds (ART-009)
    battles: Math.round(47 + 9 * drift(now, 45 * 60e3, 45)), delivered: delivered(day, midnight, now),
    cities, offensive: { city: on ? CITIES[target(spell)].id : null, start: spell * SPELL, end: spell * SPELL + LASTS * HOUR, last: CITIES[target(on ? spell - 1 : spell)].id },      // city: null while there is none; last: where the one before was
    foundry: { city: CITIES[target(Math.floor(now / DAY / 9) + 400)].id, km: Math.round(1800 * (1 - mod(now / DAY / 9, 1))) },
    reports, tally: { at: midnight, n: alive }, relit: { n: relit(day) + today, today, at: last.at, city: last.city, front: last.front },   // blocks taken back: how many, how many since midnight, when and where the last one was
  };
}
