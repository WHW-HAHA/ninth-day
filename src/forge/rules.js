// The rules of the works (工厂): one line per person, it makes things by itself, also while the page is closed.
// Pure functions. Nothing here reads a clock, a random number or a store: `now` always comes in as milliseconds, and the same input always gives the same output. The page runs them today; a server can run this same file later (src/forge/desk.js).
// All amounts are whole numbers. Work is counted in "milliseconds × percent": a line at 100% does 100 of it in a millisecond. So settling once or in a thousand steps gives exactly the same.
// What the works may never do (owner's rule): no daily sign-in, no streaks, no countdown that hurries, no loss for staying away, no draws, nothing that gives merit or strength in a battle (GD-019).

export const VERSION = 2, HOUR = 3600e3, DAY = 24 * HOUR, CAP = 7 * DAY;                     // a store holds seven days of work, then the line stops and waits. The store is counted in time, not in pieces: this is the only limit there is, for every item
export const CITIES = ['shanghai', 'tokyo', 'newyork', 'paris', 'london', 'moscow'];
/** Cities that had another name in an older save or address. */
export const RENAMED = { petersburg: 'moscow' };
/** Two lines, and what each makes. */
export const LINES = { assembly: ['anvil', 'owl', 'rain', 'herd', 'mule'], crates: ['ammo', 'lamps', 'barrier', 'medic'] };
/** Minutes for one, at 100%. Heavy equipment: 500 merit of its price in a battle is one hour (EXPANSION §5.1), rounded so that a full store is a whole number. */
export const MINUTES = { anvil: 180, owl: 120, rain: 240, herd: 90, mule: 36, ammo: 12, lamps: 30, barrier: 24, medic: 18 };
export const ITEMS = Object.keys(MINUTES);
/** Five stations. Each takes this many hours of the line, one after the other, and adds ten percent for good. A station stands from the very millisecond its hours are full, whether anybody is there or not (GD-070): whoever looks in once a week has exactly what whoever looks in every day has. */
export const STATIONS = [12, 24, 36, 48, 60], GAIN = 10;
/** The most entries a store can hold: the quickest item, all stations built, another job after every single piece (and one half-done piece of each kind from the shelf). A save with more is not ours. */
export const RUNS = Math.ceil(CAP * (100 + GAIN * STATIONS.length) / (Math.min(...Object.values(MINUTES)) * 60e3 * 100)) + ITEMS.length + STATIONS.length + 1;
export const LOG = 20;                                                                     // deliveries kept by date; the totals are kept for ever

export const pace = up => 100 + GAIN * up;
export const need = item => MINUTES[item] * 60e3 * 100;
export const lineOf = item => (LINES.assembly.includes(item) ? 'assembly' : 'crates');
/** When each station stands, in milliseconds the line has run since its first day, delivered or not: 12, 36, 72, 120 and 180 hours. */
export const DUE = STATIONS.map((_, i) => STATIONS.slice(0, i + 1).reduce((a, b) => a + b, 0) * HOUR);
/** How many a full store holds when it is begun after `worked` milliseconds: the stations that come up on the way count from their moment on. */
export const perStore = (item, worked = 0) => Math.floor(DUE.reduce((sum, d) => sum + GAIN * Math.max(0, CAP - Math.max(0, d - worked)), CAP * 100) / need(item));
export const hours = s => ({ all: s.worked + s.filled, next: DUE[s.up] ?? null });

/** A works nobody has started. */
export const fresh = () => ({ v: VERSION, at: 0, filled: 0, runs: [], shelf: {}, worked: 0, up: 0, seen: 0, sent: {}, log: [] });
// at      when it was last settled                       filled  how much of the store's seven days is used, 0..CAP
// runs    [{ item, city, from, ms, pct, had }]            what was made since the last delivery, in order; the last one is running. from: where it begins in the store's seven days, ms: how long it ran, had: work already in the first piece
// shelf   { item: work }                                  pieces left half done when the line changed; they are finished when it changes back
// worked  milliseconds worked and delivered               up      stations standing; seen: how many of them the person has been told about. Only words hang on it, never output
// sent    { city: { item: n } }                           log     [{ at, goods: [{ item, city, n }] }], newest first

const work = r => r.had + r.ms * r.pct, made = r => Math.floor(work(r) / need(r.item)), rest = r => work(r) % need(r.item);
const whole = n => (typeof n === 'number' && Number.isFinite(n) ? Math.floor(n) : null);

/** Every station whose hours are full stands. What is made already keeps the pace it was made at; the piece in hand is carried on. */
function raise(s) { const up = DUE.filter(d => d <= s.worked + s.filled).length, last = s.runs.at(-1); return up <= s.up ? s : last ? turn(s, last.item, last.city, up) : { ...s, up }; }
/** Brings the works up to `now`, from one station to the next: the time before a station at the old pace, the time after it at the new. A clock that was put back makes nothing and takes nothing: the works goes on from the new time. */
export function settle(s, now) {
  const t = whole(now); if (t === null) return s; s = raise(s); if (!s.runs.length || t === s.at) return s; if (t < s.at) return { ...s, at: t };
  for (let left = Math.min(t - s.at, CAP - s.filled); left > 0;) { const ms = Math.min(left, (DUE[s.up] ?? Infinity) - s.worked - s.filled), last = s.runs.at(-1); s = raise({ ...s, filled: s.filled + ms, runs: [...s.runs.slice(0, -1), { ...last, ms: last.ms + ms }] }); left -= ms; }
  return { ...s, at: t };
}
/** Puts the line on another job, or on the same one at a new pace. What is done stays in the store for the city it was made for; the piece in hand goes on the shelf, and off it again if it is the same job. */
function turn(s, item, city, up = s.up) {
  const last = s.runs.at(-1), shelf = { ...s.shelf }, runs = s.runs.slice();
  if (last) { if (rest(last)) shelf[last.item] = rest(last); if (!made(last) && (up === s.up || !last.ms)) runs.pop(); }     // time without a whole piece is dropped from the list, but not at a station: there the ruler needs to know where the piece in hand was begun
  const had = shelf[item] ?? 0; delete shelf[item];
  return { ...s, up, shelf, runs: [...runs, { item, city, from: s.filled, ms: 0, pct: pace(up), had }] };
}
/** The piece in hand while the line runs: { item, done }, done from 0 to 1. Null when nothing is being made: not started, or the store is full and the line stands. */
export function inHand(state, now) { const s = settle(state, now), r = s.runs.at(-1); return !r || s.filled >= CAP ? null : { item: r.item, done: rest(r) / need(r.item) }; }
/** What lies in the store: [{ item, city, n }], in the order it was made. */
export function goods(s) { const out = []; for (const r of s.runs) { const n = made(r); if (!n) continue; const g = out.find(q => q.item === r.item && q.city === r.city); if (g) g.n += n; else out.push({ item: r.item, city: r.city, n }); } return out; }

/**
 * One order. Returns { state, did, why }: did is null when nothing was done, and then why says so ('unknown' | 'same' | 'empty').
 *   { do: 'assign', item, city }   start, or change what is made and where it goes; any time, free, nothing is lost
 *   { do: 'deliver' }              send everything in the store; did = { goods, ms, built }. built: how many stations came up that the person had not been told about; the page says it now, so they count as seen
 *   { do: 'build' }                the person has seen what was built; did = { up, built }. It changes no output: the stations stood already
 */
export function apply(state, order, now) {
  const t = whole(now); if (t === null) return { state, did: null, why: 'unknown' };
  const s = settle(state, t), no = why => ({ state: s, did: null, why }), last = s.runs.at(-1);
  if (order?.do === 'assign') {
    const { item, city } = order; if (!ITEMS.includes(item) || !CITIES.includes(city)) return no('unknown');
    if (last?.item === item && last.city === city) return no('same');
    return { state: turn(last ? s : { ...s, at: t }, item, city), did: { item, city } };
  }
  if (order?.do === 'deliver') {
    const g = goods(s); if (!last || (!g.length && s.filled < CAP)) return no('empty');
    const sent = { ...s.sent }; for (const { item, city, n } of g) sent[city] = { ...sent[city], [item]: (sent[city]?.[item] ?? 0) + n };
    return { state: { ...s, seen: s.up, filled: 0, worked: s.worked + s.filled, runs: [{ ...last, from: 0, ms: 0, had: rest(last), pct: pace(s.up) }], sent, log: g.length ? [{ at: t, goods: g }, ...s.log].slice(0, LOG) : s.log }, did: { goods: g, ms: s.filled, built: s.up - s.seen } };
  }
  if (order?.do === 'build') return s.up === s.seen ? no('same') : { state: { ...s, seen: s.up }, did: { up: s.up, built: s.up - s.seen } };
  return no('unknown');
}

/** Everything the page shows, at `now`. Times are moments, never "time left". */
export function view(state, now) {
  const s = settle(state, now), last = s.runs.at(-1); if (!last) return { on: false, full: false, filled: 0, goods: [], pieces: [], ready: 0, plan: 0, up: s.up, news: s.up - s.seen, pct: pace(s.up), hours: hours(s) };
  const full = s.filled >= CAP, pieces = [], runs = settle(s, s.at + CAP - s.filled).runs; let was = null, a = 0;       // the store as it will be when it is full, with the stations that come up on the way
  for (const r of runs) {                                                                  // when each piece was or will be finished, on the store's own time 0..CAP
    const run = r === runs.at(-1), end = r.from + r.ms, size = need(r.item); if (!(was?.item === r.item && was.city === r.city && was.from + was.ms === r.from)) a = r.from; was = r;   // the same job at a new pace: the piece in hand goes on
    for (let k = 1; a < end; k++) { const b = r.from + Math.ceil((k * size - r.had) / r.pct), cut = b > end; if (cut && !run) break; pieces.push({ item: r.item, city: r.city, a, b: Math.min(b, end), done: b <= s.filled, cut }); a = b; }
  }
  const mine = p => p.item === last.item && p.city === last.city, next = pieces.find(p => !p.done && !p.cut);
  return { on: true, item: last.item, city: last.city, pct: last.pct, filled: s.filled, full, start: s.at - s.filled, fullAt: s.at - s.filled + CAP, nextAt: next ? s.at - s.filled + next.b : null,
    goods: goods(s), ready: pieces.filter(p => mine(p) && p.done).length, plan: pieces.filter(p => mine(p) && !p.cut).length, pieces, up: s.up, news: s.up - s.seen, hours: hours(s) };
}

// ---------------------------------------------------------------- saves
const int = (n, lo, hi) => (Number.isInteger(n) && n >= lo && n <= hi ? n : null), BIG = 1e12, obj = o => (o && typeof o === 'object' && !Array.isArray(o) ? o : {}), arr = a => (Array.isArray(a) ? a : []), own = (o, k) => (Object.hasOwn(o, k) ? o[k] : undefined);
const items = (o, ok) => Object.fromEntries(ITEMS.flatMap(k => (ok(own(obj(o), k), k) ? [[k, o[k]]] : [])));
/** Builds a sound works from anything at all. Each part is checked by itself: a bad part is dropped, the good ones stay. */
export function mend(raw) {
  const q = obj(raw), s = fresh(); s.at = int(q.at, 0, 864e13) ?? 0; s.up = int(q.up, 0, STATIONS.length) ?? 0; s.seen = int(q.seen, 0, s.up) ?? s.up; s.worked = int(q.worked, 0, BIG * 1e3) ?? 0;
  const room = int(q.filled, 0, CAP) ?? 0; let end = 0;
  for (const r of arr(q.runs).slice(0, RUNS)) { const ok = r && ITEMS.includes(r.item) && CITIES.includes(r.city) && int(r.from, end, room) !== null && int(r.ms, 0, room - r.from) !== null && int(r.pct, pace(0), pace(STATIONS.length)) !== null && int(r.had, 0, need(r.item) - 1) !== null; if (ok) { s.runs.push({ item: r.item, city: r.city, from: r.from, ms: r.ms, pct: r.pct, had: r.had }); end = r.from + r.ms; } }
  s.filled = end; s.worked = Math.max(s.worked + room - end, (DUE[s.up - 1] ?? 0) - end);   // hours whose goods cannot be read still count as worked; stations that stand have had their hours
  s.shelf = items(q.shelf, (n, k) => int(n, 1, need(k) - 1) !== null); const last = s.runs.at(-1); if (last) delete s.shelf[last.item];
  for (const c of CITIES) { const got = items(own(obj(q.sent), c), n => int(n, 1, BIG) !== null); if (Object.keys(got).length) s.sent[c] = got; }
  s.log = arr(q.log).slice(0, LOG).flatMap(l => { const g = arr(l?.goods).filter(x => x && ITEMS.includes(x.item) && CITIES.includes(x.city) && int(x.n, 1, BIG) !== null).slice(0, 60).map(({ item, city, n }) => ({ item, city, n })); return int(l?.at, 0, 864e13) !== null && g.length ? [{ at: l.at, goods: g }] : []; });
  return s;
}
/** Steps from an older save to the next version: STEPS[1] turns version 1 into version 2.
 *  1 → 2 (C-148): in version 1 a station waited for somebody to press a button. Its hours are all in the save, so settle() puts up what is due, once, and from there on; the goods in the store stay as they are. All the step does is remember which stations the person already knew. */
export const STEPS = { 1: q => ({ ...q, v: 2, seen: q.up }) };
const same = (a, b) => { if (a === b) return true; if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false; const k = Object.keys(a), l = Object.keys(b); return k.length === l.length && k.every(x => Object.hasOwn(b, x) && same(a[x], b[x])); };
/**
 * Reads a save. Always returns a works that runs. found: 'none' nothing there, 'ok', 'older' brought up to date, 'newer' made by a later page (only the parts known here are read), 'mended' some parts could not be read, 'broken' nothing could be read.
 * The caller keeps a copy of the old text for 'newer', 'mended' and 'broken' before it writes.
 */
export function read(text, steps = STEPS, to = VERSION) {
  if (text === null || text === undefined || text === '') return { state: fresh(), found: 'none' };
  let q; try { q = JSON.parse(Object.entries(RENAMED).reduce((t, [was, is]) => t.replaceAll(`"${was}"`, `"${is}"`), `${text}`)); } catch { return { state: fresh(), found: 'broken' }; }
  if (!q || typeof q !== 'object' || Array.isArray(q) || int(q.v, 0, 1e6) === null) return { state: fresh(), found: 'broken' };
  const from = q.v; try { for (let v = from; v < to; v++) if (steps[v]) q = steps[v](q); } catch { return { state: fresh(), found: 'broken' }; }
  const state = mend(q); if (from > to) return { state, found: 'newer' };
  return { state, found: !same({ ...q, v: VERSION }, state) ? 'mended' : from < to ? 'older' : 'ok' };
}
