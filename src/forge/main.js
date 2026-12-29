// The works page (工厂): what is being made, when the store is full, where it goes. Rules in rules.js, the save in desk.js, words in text.js, the look in forge.css. Bundle: node tools/forge-build.mjs
// The page never counts anything itself: it shows rules.view() of the last state the desk gave, and sends orders. It writes nothing while it is open, only when an order is given or the page is left.
import { TEXT } from './text.js'; import { CITIES, HOUR, CAP, LINES, STATIONS, apply, lineOf, perStore, view } from './rules.js'; import { localDesk } from './desk.js'; import { scarce, stock } from './war-demo.js';

const keep = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
const h = (tag, a = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(a)) if (v === undefined || v === false || v === null) continue; else if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); e.append(...kids.flat(9).filter(k => k !== null && k !== undefined && k !== false && k !== '')); return e; };
const Q = new URLSearchParams(location.search), page = document.getElementById('page'), desk = localDesk(), ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'], phone = matchMedia('(max-width: 700px)');
let lang = [Q.get('lang'), keep('ls.lang'), navigator.language].find(Boolean).toLowerCase().startsWith('zh') ? 'zh' : 'en', T = TEXT[lang];
let state = null, ahead = 0, draft = null, sent = null, note = '', kept = true, shown = '';                                 // ahead: the desk's clock minus this device's
const time = () => Date.now() + ahead;

// ---------------------------------------------------------------- pieces
const en = s => (s ? h('span', { class: 'en' }, s) : null), head = ([a, b], ...more) => h('div', { class: 'k' }, h('h2', { class: 'zh' }, a), en(b), ...more), num = (s, cls = '') => h('span', { class: 'num ' + cls }, s), many = n => n.toLocaleString('en-US');
const p2 = n => String(n).padStart(2, '0'), hm = ms => { const d = new Date(ms); return `${p2(d.getHours())}:${p2(d.getMinutes())}`; };
const dayOf = ms => { const d = new Date(ms); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const dayWord = (ms, now) => { const n = dayOf(ms) - dayOf(now); return Math.abs(n) > 1 ? T.date(new Date(ms)) : T.day[n + 1]; };
/** A moment in words: 14:20, 明天 14:20, 1月3日 14:20. */
const when = (ms, now) => [dayWord(ms, now) ? h('small', {}, dayWord(ms, now)) : null, num(hm(ms))];
const amount = g => [h('b', {}, T.item[g.item][0]), ' ', T.each(many(g.n), T.item[g.item][2])], destination = c => [h('i', { class: 'rn' }, ROMAN[CITIES.indexOf(c)]), T.city[c][0]];
const crew = () => T.crew(keep('ls.name')?.trim().slice(0, 12) || T.nobody);

/** The day of the store as a ruler: one box for each piece, as wide as the hours it takes. Bright is done. */
function ruler(v, now) {
  const at = ms => (ms / CAP * 100).toFixed(3) + '%', most = v.pieces.length, narrow = phone.matches, started = v.start !== undefined && !v.idle, runs = [];
  for (const p of v.pieces) if (runs.at(-1)?.item !== p.item || runs.at(-1).city !== p.city) runs.push({ item: p.item, city: p.city, a: p.a });
  const labels = [0, 6, 12, 18, 24].map(t => { const ms = v.start + t * HOUR; return h('span', { style: `left:${t / 24 * 100}%`, class: t === 24 ? 'end' : t ? '' : 'first' }, started && !v.full ? [t === 24 && !narrow && dayWord(ms, now) ? h('small', {}, dayWord(ms, now)) : null, hm(ms)] : lang === 'zh' ? `${t} 小时` : `${t} h`); });
  return h('div', { class: 'ruler' + (most > 60 ? ' fine' : ''), 'aria-hidden': 'true' },
    h('div', { class: 'names' }, runs.length > 1 ? runs.map((r, i) => (Math.min(runs[i + 1]?.a ?? CAP, v.filled) - r.a > CAP * (narrow ? 0.32 : 0.1) ? h('span', { style: `left:${at(r.a)}` }, T.item[r.item][0], ' · ', T.city[r.city][0]) : null)) : null),
    h('div', { class: 'band' }, v.pieces.map(p => h('i', { class: (p.done ? 'done' : '') + (p.cut ? ' cut' : ''), style: `left:${at(p.a)};width:${at(p.b - p.a)}` }, !p.done && v.filled > p.a ? h('u', { style: `width:${((v.filled - p.a) / (p.b - p.a) * 100).toFixed(1)}%` }) : null, !p.cut && p.b - p.a > CAP * (narrow ? 0.045 : 0.02) && !(started && !v.full && v.filled >= p.a && v.filled < p.a + CAP * (narrow ? 0.06 : 0.02)) ? h('b', {}, String(p.k)) : null)),
      started && !v.full ? h('div', { class: 'here' + (v.filled > CAP * 0.86 ? ' left' : ''), style: `left:${at(v.filled)}` }, h('span', {}, T.now2, ' ', hm(now))) : null),
    h('div', { class: 'ticks' }), h('div', { class: 'hours' }, labels));
}

// ---------------------------------------------------------------- the page
function build(now) {
  const real = view(state, now), idle = !real.on, job = idle ? draft : { item: real.item, city: real.city }, v = idle ? { ...view(apply(state, { do: 'assign', ...job }, now).state, now), idle } : real, it = T.item[job.item], total = v.goods.reduce((n, g) => n + g.n, 0), others = v.goods.filter(g => g.item !== job.item || g.city !== job.city), held = stock(now, job.item), crates = lineOf(job.item) === 'crates';
  const mood = idle ? 'idle' : v.full ? 'full' : 'on';
  const top = h('header', { class: 'top' }, h('a', { class: 'back', href: 'portal.html', 'data-key': 'back' }, T.back), h('div', { class: 'brand' }, h('h1', { class: 'zh' }, T.head), en(T.latin)), h('span', { class: 'demo' }, T.demo[phone.matches ? 1 : 0]), h('div', { class: 'langs' }, ['zh', 'en'].map((l, i) => [i ? h('i', {}, '/') : null, h('button', { type: 'button', class: l === lang ? 'on' : '', 'data-key': l, onclick: () => speak(l) }, l === 'zh' ? '中' : 'EN')])));
  const main = h('section', { class: 'now ' + mood },
    h('div', { class: 'what' }, h('div', { class: 'state' }, h('i'), h('span', { class: 'zh' }, T.now[mood][0]), en(T.now[mood][1])),
      h('div', { class: 'name' + (it[0].length > 8 ? ' long' : '') }, h('span', { class: 'zh' }, it[0]), h('span', { class: 'sort' }, h('b', {}, it[1]), T.line[lineOf(job.item)][0])),
      h('div', { class: 'dest' }, h('span', {}, T.now.to), h('i', { class: 'lamp' }), h('b', { class: 'zh' }, T.city[job.city][0]), h('i', { class: 'rn' }, ROMAN[CITIES.indexOf(job.city)]))),
    h('div', { class: 'count' + (v.plan > 99 ? ' many' : it[0].length > 8 ? ' wide' : '') }, h('div', { class: 'n' }, num(String(v.ready), 'got'), num('/' + v.plan, 'of')), h('div', { class: 'of2' }, T.store(it[2])), v.full ? h('div', { class: 'seal', role: 'img', 'aria-label': T.now.full[0] }, T.full) : null),
    h('div', { class: 'act' },
      idle ? h('p', { class: 'say' }, T.now.none) : v.full ? h('p', { class: 'say' }, T.any) : h('dl', {}, h('div', { class: 'big' }, h('dt', {}, T.times.full), h('dd', {}, when(v.fullAt, now))), v.nextAt !== null ? h('div', {}, h('dt', {}, T.times.next), h('dd', {}, when(v.nextAt, now))) : null),
      idle ? h('button', { type: 'button', class: 'main', 'data-key': 'main', onclick: () => order({ do: 'assign', ...job }) }, T.go) : h('button', { type: 'button', class: 'main', 'data-key': 'main', disabled: !total, onclick: () => order({ do: 'deliver' }) }, total ? [T.deliver, ' ', num(many(total))] : T.nothing),
      h('p', { class: 'after', role: 'status' }, note || (sent ? [T.gave, ' ', hm(sent.at), ' · ', crew()] : others.length ? [T.also, ' ', others.map((g, i) => [i ? ' · ' : '', amount(g), ' → ', T.city[g.city][0]])] : ''))));
  const makes = line => h('div', { class: 'col ' + line }, head(T.line[line], h('small', {}, T.per)), h('div', { class: 'rows' }, LINES[line].map(k => { const on = k === job.item, n = perStore(k, state.up); return h('button', { type: 'button', class: 'row' + (on ? ' on' : ''), 'aria-pressed': String(on), 'data-key': k, onclick: () => pick({ item: k }) }, h('b', { class: 'zh' }, T.item[k][0]), h('span', { class: 'sub' }, T.item[k][1], state.shelf[k] ? h('em', {}, ' · ', T.shelf) : null), num(String(Math.floor(n)))); })));
  const cities = h('div', { class: 'col cities' }, head(T.dest, h('small', {}, crates ? T.supply : T.stock)), h('div', { class: 'rows' }, CITIES.map((c, i) => h('button', { type: 'button', class: 'row' + (c === job.city ? ' on' : ''), 'aria-pressed': String(c === job.city), 'data-key': c, onclick: () => pick({ city: c }) }, h('i', { class: 'rn' }, ROMAN[i]), h('b', { class: 'zh' }, T.city[c][0]), h('span', { class: 'sub' }, T.city[c][1]), h('span', { class: 'bar' }, h('i', { style: `width:${held[c]}%` })), num(String(held[c]))))));
  const free = Math.floor(v.hours.free / HOUR), can = v.hours.next !== null && v.hours.free >= v.hours.next;
  const stations = h('div', { class: 'stations' }, head(T.build, h('small', {}, T.pace(v.pct))), h('div', { class: 'chain' }, T.station.map((s, i) => h('div', { class: i < state.up ? 'up' : '' }, h('i', {}, String(i + 1)), h('span', { class: 'zh' }, s)))),
    v.hours.next === null ? h('p', {}, T.all) : [h('p', {}, T.gain, lang === 'zh' ? '' : ' ', T.hour), h('button', { type: 'button', class: 'pick', 'data-key': 'build', disabled: !can, onclick: () => order({ do: 'build' }) }, h('b', { class: 'zh' }, T.erect(T.station[state.up])), h('small', {}, T.cost(STATIONS[state.up], many(free))))]);
  const sum = Object.values(state.sent).flatMap(o => Object.values(o)).reduce((a, b) => a + b, 0);
  const record = h('div', { class: 'record' }, head(T.log, h('small', {}, crew())), state.log.length ? [h('ul', {}, state.log.slice(0, 3).map(l => h('li', {}, h('span', { class: 't' }, dayOf(l.at) === dayOf(now) ? hm(l.at) : [T.day[dayOf(l.at) - dayOf(now) + 1] || T.date(new Date(l.at))]), h('span', {}, l.goods.slice(0, 3).map((g, i) => [i ? ' · ' : '', amount(g), ' → ', T.city[g.city][0]]), l.goods.length > 3 ? ' …' : '')))), h('p', {}, T.sum(many(sum)))] : h('p', {}, T.empty));
  return [top, h('main', { tabindex: '-1' }, main, ruler(v, now), h('div', { class: 'rule' }, h('p', {}, T.rule), h('p', { class: 'honest' }, T.honest)), h('div', { class: 'choose' }, makes('assembly'), makes('crates'), cities, h('div', { class: 'col own' }, stations, record), h('p', { class: 'oath zh' }, T.oath)))];
}
/** Draws the page again when a minute, a piece or a choice has changed; keeps the place it was scrolled to and the button that had the focus. */
function show(force) {
  if (!state) return; const now = time(); if (now < state.at) return open(); const v = view(state, now), sign = JSON.stringify([lang, state.runs.length, Math.floor(now / 6e4), v.goods, v.item, v.city, v.full, state.up, draft, sent, note, state.log[0]?.at]); if (!force && sign === shown) return; shown = sign;
  const old = page.querySelector('main'), y = old?.scrollTop ?? 0, key = page.contains(document.activeElement) ? document.activeElement.dataset.key : null;
  page.replaceChildren(...build(now)); page.querySelector('main').scrollTop = y; if (key) page.querySelector(`[data-key="${key}"]`)?.focus({ preventScroll: true });
}
const heard = r => { state = r.state; ahead = r.now - Date.now(); if (Math.abs(ahead) < 1500) ahead = 0; kept = r.kept; note = kept ? note : T.unkept; };
async function order(o) { const r = await desk.send(o); note = ''; heard(r); if (o.do === 'deliver' && r.did) sent = { at: r.now }; else sent = null; show(true); }
function pick(change) { sent = null; if (state.runs.length) { const { item, city } = state.runs.at(-1); order({ do: 'assign', item, city, ...change }); } else { draft = { ...draft, ...change }; show(true); } }
async function open() { const r = await desk.open(); note = T.found[r.found] ?? ''; heard(r); shown = ''; show(true); }
function speak(l) { const was = note; lang = l; keep('ls.lang', l); const old = T; T = TEXT[l]; const k = Object.keys(old.found).find(k => old.found[k] === was); note = k ? T.found[k] : was ? T.unkept : ''; document.documentElement.lang = T.html; document.title = T.page; show(true); }

// ---------------------------------------------------------------- start
document.documentElement.lang = T.html; document.title = T.page;
const city = CITIES.includes(Q.get('city')) ? Q.get('city') : CITIES[0]; draft = { city, item: LINES.assembly.concat(LINES.crates).includes(Q.get('item')) ? Q.get('item') : scarce(time(), city) };
desk.watch(open); phone.addEventListener('change', () => show(true)); addEventListener('pageshow', e => { if (e.persisted) open(); }); addEventListener('pagehide', () => { desk.open(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) desk.open(); else open(); }); setInterval(() => { if (!document.hidden) show(); }, 1000);
addEventListener('keydown', e => { if (e.key === 'Escape') location.href = 'portal.html'; });
open().then(() => { window.__ready = true; });
window.__forge = { info: () => ({ lang, now: time(), state, kept, note, ...view(state, time()) }), show: () => show(true) };
