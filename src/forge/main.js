// The works page (工厂): what is being made, when the store is full, where it goes. Rules in rules.js, the save in desk.js, words in text.js, the look in forge.css. Bundle: node tools/forge-build.mjs
// The page never counts anything itself: it shows rules.view() of the last state the desk gave, and sends orders. It writes nothing while it is open, only when an order is given or the page is left.
import { TEXT } from './text.js'; import { CITIES, HOUR, DAY, CAP, LINES, RENAMED, apply, inHand, lineOf, need, perStore, view } from './rules.js'; import { localDesk } from './desk.js'; import { stock } from './war-demo.js'; import { PICTURED, stage } from './stage.js';

const keep = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
const h = (tag, a = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(a)) if (v === undefined || v === false || v === null) continue; else if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); e.append(...kids.flat(9).filter(k => k !== null && k !== undefined && k !== false && k !== '')); return e; };
const Q = new URLSearchParams(location.search), page = document.getElementById('page'), desk = localDesk(), ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'], phone = matchMedia('(max-width: 700px)'), broad = matchMedia('(min-width: 1241px)'), LOTS = [1, 2, 5, 10, 20, 50, 100, 1000], MOST = 84;
let lang = [Q.get('lang'), keep('ls.lang'), navigator.language].find(Boolean).toLowerCase().startsWith('zh') ? 'zh' : 'en', T = TEXT[lang];
let state = null, ahead = 0, draft = null, sent = null, note = '', kept = true, shown = '';                                 // ahead: the desk's clock minus this device's
const time = () => Date.now() + ahead, floor = stage(h);

// ---------------------------------------------------------------- pieces
const en = s => (s ? h('span', { class: 'en' }, s) : null), head = ([a, b], ...more) => h('div', { class: 'k' }, h('h2', { class: 'zh' }, a), en(b), ...more), num = (s, cls = '') => h('span', { class: 'num ' + cls }, s), many = n => n.toLocaleString('en-US');
const p2 = n => String(n).padStart(2, '0'), hm = ms => { const d = new Date(ms); return `${p2(d.getHours())}:${p2(d.getMinutes())}`; };
const dayOf = ms => { const d = new Date(ms); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const dayWord = (ms, now) => { const n = dayOf(ms) - dayOf(now); return Math.abs(n) > 1 ? T.date(new Date(ms)) : T.day[n + 1]; };
/** A moment in words: 14:20, 明天 14:20. Further off the date is the thing to read and the hour is small: 1月3日 14:20. */
const when = (ms, now) => Math.abs(dayOf(ms) - dayOf(now)) > 1 ? [num(T.date(new Date(ms)), 'date'), h('small', { class: 'hour' }, hm(ms))] : [dayWord(ms, now) ? h('small', {}, dayWord(ms, now)) : null, num(hm(ms))];
const amount = g => [h('b', {}, T.item[g.item][0]), ' ', T.each(many(g.n), T.item[g.item][2])], destination = c => [h('i', { class: 'rn' }, ROMAN[CITIES.indexOf(c)]), T.city[c][0]];
const lots = l => l.map((g, i) => [i ? ' · ' : '', amount(g), ' → ', T.city[g.city][0]]);
const crew = () => T.crew(keep('ls.name')?.trim().slice(0, 12) || T.nobody);

/** The seven days of the store as a ruler: a box is as wide as the hours it took. Where one piece would be too thin to see, a box holds a round number of them (the page says how many). Bright is done. The figure at the end of a day is how many there are by then. */
function blocks(v) {
  const wide = pct => item => Math.max(0, LOTS.findIndex(n => n * need(item) / pct / CAP * innerWidth * 0.92 >= (phone.matches ? 5 : 7))), least = wide(v.pct);
  for (let up = 0; ; up++) {                                                               // never more than 84 boxes, however wide the page: then a box holds the next round number
    const size = item => LOTS[Math.min(least(item) + up, LOTS.length - 1)], boxes = [];
    for (const p of v.pieces) { const key = p.item + p.city, box = boxes.at(-1), n = size(p.item); if (box?.key === key && n > 1 && (p.cut || box.n < n)) { box.b = p.b; box.n++; box.done &&= p.done || p.cut; } else boxes.push({ key, a: p.a, b: p.b, n: 1, done: p.done, cut: p.cut }); }
    if (boxes.length <= MOST || up >= LOTS.length) return { size, boxes };
  }
}
function ruler(v, now, boxes) {
  const at = ms => (ms / CAP * 100).toFixed(3) + '%', narrow = phone.matches, running = !v.idle && !v.full, runs = [], sum = {};
  for (const p of v.pieces) { const key = p.item + p.city; if (runs.at(-1)?.key !== key) runs.push({ key, item: p.item, city: p.city, a: p.a, days: {} }); const run = runs.at(-1); run.b = p.b; if (!p.cut) run.days[Math.floor((p.b - 1) / DAY)] = { b: p.b, n: sum[key] = (sum[key] ?? 0) + 1 }; }
  const tags = runs.flatMap(r => Object.entries(r.days).map(([d, { b, n }]) => ({ n, a: Math.max(r.a, d * DAY), e: r.b >= (+d + 1) * DAY ? (+d + 1) * DAY : b })));
  const dates = Array.from({ length: 8 }, (_, t) => { const ms = v.start + t * DAY, d = new Date(ms), end = !t || t === 7; return h('span', { style: `left:${at(t * DAY)}`, class: t === 7 ? 'end' : t ? '' : 'first' }, narrow && (d.getDate() > 1 || !t || t > 5) ? T.dayNo(d) : T.date(d), end && broad.matches ? h('small', {}, hm(ms)) : null); });
  return h('div', { class: 'ruler' + (boxes.length > (narrow ? 30 : 60) ? ' fine' : '') + (running || runs.length > 1 ? '' : ' bare'), 'aria-hidden': 'true' },
    h('div', { class: 'names' }, runs.length > 1 ? runs.map(r => h('span', { style: `left:${at(r.a)}` }, T.item[r.item][0], ' · ', T.city[r.city][0])) : null),
    h('div', { class: 'band' }, boxes.map(q => h('i', { class: (q.done ? 'done' : '') + (q.cut ? ' cut' : ''), style: `left:${at(q.a)};width:${at(q.b - q.a)}` }, !q.done && v.filled > q.a ? h('u', { style: `width:${((v.filled - q.a) / (q.b - q.a) * 100).toFixed(1)}%` }) : null)), tags.map(({ a, e, n }) => h('b', { class: e <= v.filled ? 'lit' : '', style: `right:${at(CAP - e)}`, 'data-from': a / CAP }, String(n))),
      running ? h('div', { class: 'here' + (v.filled > CAP * 0.86 ? ' left' : ''), style: `left:${at(v.filled)}` }, h('span', {}, T.now2, ' ', hm(now))) : null),
    h('div', { class: 'ticks' }), h('div', { class: 'hours' }, running ? dates : Array.from({ length: 7 }, (_, t) => h('span', { style: `left:${at((t + 0.5) * DAY)}` }, T.nth(t)))));
}

/** A figure on the ruler goes only where it truly covers something: the line of now, the figure before it, or work of another kind. A name over the ruler goes where it would run into the next one, the edge or the flag of now. Measured on the drawn page, so it holds for every width and typeface. */
function trim() { const band = page.querySelector('.band'), w = band.getBoundingClientRect(), line = page.querySelector('.here')?.getBoundingClientRect(); let last = w.left; for (const [e, b] of [...band.querySelectorAll('b')].map(e => [e, e.getBoundingClientRect()])) { if (b.left < last - 0.5 || b.left < w.left + e.dataset.from * w.width - 0.5 || (line && line.right > b.left && line.left < b.right)) e.remove(); else last = b.right; }
  const flag = page.querySelector('.here span')?.getBoundingClientRect(), names = [...page.querySelectorAll('.names span')].map(e => [e, e.getBoundingClientRect()]); names.forEach(([e, b], i) => { if (b.right > (names[i + 1]?.[1].left ?? w.right) || (flag && flag.right > b.left - 4 && flag.left < b.right + 4)) e.remove(); }); }

// ---------------------------------------------------------------- the page
function build(now) {
  const real = view(state, now), idle = !real.on, job = idle ? draft : { item: real.item, city: real.city }, v = idle ? { ...view(apply(state, { do: 'assign', ...job }, now).state, now), idle } : real, it = T.item[job.item], total = v.goods.reduce((n, g) => n + g.n, 0), mine = g => g.item === job.item && g.city === job.city, others = v.goods.filter(g => !mine(g)), kinds = new Set(v.goods.map(g => g.item)).size, held = stock(now, job.item), crates = lineOf(job.item) === 'crates';
  // What was built since the person last looked, all of it in one line. A delivery counts as having seen it, so the line stays under 已送出 for the rest of the visit and is gone the next time.
  const fresh = v.news + (sent?.built ?? 0), raised = fresh ? T.raised(T.station.slice(v.up - fresh, v.up), T.count2[fresh], v.pct) : null;
  // Pieces of different kinds are never added up (GD-097): with more than one kind in the store the button says 交付全部, and the line under it names every kind, the one being made first.
  const { size, boxes } = blocks(v), mood = idle ? 'idle' : v.full ? 'full' : 'on';
  const top = h('header', { class: 'top' }, h('a', { class: 'back', href: 'portal.html', 'data-key': 'back' }, T.back), h('div', { class: 'brand' }, h('h1', { class: 'zh' }, T.head), en(T.latin)), h('span', { class: 'demo' }, T.demo[phone.matches ? 1 : 0]), h('div', { class: 'langs' }, ['zh', 'en'].map((l, i) => [i ? h('i', {}, '/') : null, h('button', { type: 'button', class: l === lang ? 'on' : '', 'data-key': l, onclick: () => speak(l) }, l === 'zh' ? '中' : 'EN')])));
  const main = h('section', { class: 'now ' + mood },
    h('div', { class: 'what' }, h('div', { class: 'state' }, h('i'), h('span', { class: 'zh' }, T.now[mood][0]), en(T.now[mood][1])),
      h('div', { class: 'name' + (it[0].length > 8 ? ' long' : '') }, h('span', { class: 'zh' }, it[0]), h('span', { class: 'sort' }, h('b', {}, it[1]), T.line[lineOf(job.item)][0])),
      h('div', { class: 'dest' }, h('span', {}, T.now.to), h('i', { class: 'lamp' }), h('b', { class: 'zh' }, T.city[job.city][0]), h('i', { class: 'rn' }, ROMAN[CITIES.indexOf(job.city)]))),
    h('div', { class: 'count' + (v.plan > 999 ? ' many most' : v.plan > 99 ? ' many' : it[0].length > 8 ? ' wide' : '') }, h('div', { class: 'n' }, num(String(v.ready), 'got'), num('/' + v.plan, 'of')), h('div', { class: 'of2' }, T.store(it[2])), v.full ? h('div', { class: 'seal', role: 'img', 'aria-label': T.now.full[0] }, T.full) : null),
    h('div', { class: 'act' },
      idle ? h('p', { class: 'say' }, T.now.none) : v.full ? h('p', { class: 'say' }, T.any) : h('dl', {}, h('div', { class: 'big' }, h('dt', {}, T.times.full), h('dd', {}, when(v.fullAt, now))), v.nextAt !== null ? h('div', {}, h('dt', {}, T.times.next), h('dd', {}, when(v.nextAt, now))) : null),
      idle ? h('button', { type: 'button', class: 'main', 'data-key': 'main', onclick: () => order({ do: 'assign', ...job }) }, T.go) : h('button', { type: 'button', class: 'main', 'data-key': 'main', disabled: !total, onclick: () => order({ do: 'deliver' }) }, !total ? T.nothing : kinds > 1 ? T.whole : [T.deliver, ' ', num(many(total))]),
      h('p', { class: 'after', role: 'status' }, [note || (sent ? [T.gave, ' ', hm(sent.at), ' · ', crew()] : kinds < 2 && others.length ? [T.also, ' ', lots(others)] : null), kinds > 1 && lots([...v.goods.filter(mine), ...others]), raised && [raised[0], h('i', {}, raised[1])]].filter(Boolean).map((s, i) => h('span', { class: s[0] === raised?.[0] ? 'raised' : '' }, s)))));
  // Room kept for the pictures of the items (C-125): return an element here and give .row one more column in forge.css.
  const picture = () => null;
  const makes = line => h('div', { class: 'col ' + line }, head(T.line[line], h('small', {}, T.per)), h('div', { class: 'rows' }, LINES[line].map(k => { const on = k === job.item, n = perStore(k, state.worked); return h('button', { type: 'button', class: 'row' + (on ? ' on' : ''), 'aria-pressed': String(on), 'data-key': k, onclick: () => pick({ item: k }) }, picture(k), h('b', { class: 'zh' }, T.item[k][0]), h('span', { class: 'sub' }, state.shelf[k] ? [lang === 'zh' ? [T.item[k][1], ' · '] : null, h('em', {}, T.shelf)] : T.item[k][1]), num(String(n))); })), line === 'crates' && !PICTURED.includes(job.item) ? h('p', { class: 'unseen' }, T.unseen(it[0])) : null);
  const cities = h('div', { class: 'col cities' }, head(T.dest, h('small', {}, crates ? T.supply : T.stock)), h('div', { class: 'rows' }, CITIES.map((c, i) => h('button', { type: 'button', class: 'row' + (c === job.city ? ' on' : ''), 'aria-pressed': String(c === job.city), 'data-key': c, onclick: () => pick({ city: c }) }, h('i', { class: 'rn' }, ROMAN[i]), h('b', { class: 'zh' }, T.city[c][0]), h('span', { class: 'sub' }, T.city[c][1]), h('span', { class: 'bar' }, h('i', { style: `width:${held[c]}%` })), num(String(held[c]))))));
  // The stations come up by themselves (rules.js, settle). The button is there only when there is something new to see, and pressing it changes no output; otherwise the place says which hours the next one stands at: a total, never "still to go".
  const stations = h('div', { class: 'stations' }, head(T.build, h('small', {}, T.pace(v.pct))), h('div', { class: 'chain' }, T.station.map((s, i) => h('div', { class: i < v.up ? 'up' : '' }, h('i', {}, String(i + 1)), h('span', { class: 'zh' }, s)))),
    h('p', {}, v.hours.next === null ? T.all : [T.gain, lang === 'zh' ? '' : ' ', T.hour]),
    v.news ? h('button', { type: 'button', class: 'pick', 'data-key': 'build', onclick: () => order({ do: 'build' }) }, h('b', { class: 'zh' }, T.built(T.count2[v.news])), h('small', {}, T.seen)) : v.hours.next !== null ? h('div', { class: 'pick next' }, h('b', { class: 'zh' }, T.bay(T.station[v.up])), h('small', {}, T.stands(v.hours.next / HOUR, Math.floor(v.hours.all / HOUR)))) : null);
  const sum = Object.values(state.sent).flatMap(o => Object.values(o)).reduce((a, b) => a + b, 0);
  const record = h('div', { class: 'record' }, head(T.log, h('small', {}, crew())), state.log.length ? [h('ul', {}, state.log.slice(0, 3).map(l => h('li', {}, h('span', { class: 't' }, dayOf(l.at) === dayOf(now) ? hm(l.at) : [T.day[dayOf(l.at) - dayOf(now) + 1] || T.date(new Date(l.at))]), h('span', {}, l.goods.slice(0, 3).map((g, i) => [i ? ' · ' : '', amount(g), ' → ', T.city[g.city][0]]), l.goods.length > 3 ? ' …' : '')))), h('p', {}, T.sum(many(sum)))] : h('p', {}, T.empty));
  return [top, h('main', { tabindex: '-1' }, main, ruler(v, now, boxes), h('div', { class: 'rule' }, h('p', {}, T.rule, size(job.item) > 1 ? [' ', h('span', {}, T.block(it[0], size(job.item), it[2]))] : null), h('p', { class: 'honest' }, T.honest)), h('div', { class: 'choose' }, makes('assembly'), makes('crates'), cities, PICTURED.includes(job.item) ? h('i', { class: 'floor-here', 'data-mood': mood }) : null, h('div', { class: 'col own' }, stations, record), h('p', { class: 'oath zh' }, T.oath)))];
}
/** How far the tank in hand is, for the number lit on the floor of the line. Null for anything without a picture. */
const reached = now => { const w = inHand(state, now); return w && PICTURED.includes(w.item) ? w.done : null; };
/** Puts the new page in place of the old one. The line stays where it is and is never taken out while it is shown: a drag across it goes on, and it does not start again. */
function lay([top, main]) {
  const here = main.querySelector('.floor-here'), old = page.querySelector('main'), box = floor.host.parentElement; if (here) floor.say(T.floor, here.dataset.mood);
  if (!here || !box?.isConnected) { here?.replaceWith(floor.host); page.replaceChildren(top, main); return; }
  const near = (root, keep) => { const all = [...root.childNodes], i = all.indexOf(keep); return [all.slice(0, i), all.slice(i + 1)]; }, swap = (was, is, a, b) => { const [before, after] = near(is, b); for (const e of [...was.childNodes]) if (e !== a) e.remove(); a.before(...before); a.after(...after); };
  page.firstChild.replaceWith(top); const row = here.parentElement; swap(box, row, floor.host, here); swap(old, main, box, row);
}
/** Draws the page again when a minute, a piece or a choice has changed; keeps the place it was scrolled to and the button that had the focus. */
function show(force) {
  if (!state) return; const now = time(); if (now < state.at) return open(); floor.follow(reached(now)); const v = view(state, now), sign = JSON.stringify([lang, innerWidth, state.runs.length, Math.floor(now / 6e4), v.goods, v.item, v.city, v.full, v.up, v.news, draft, sent, note, state.log[0]?.at]); if (!force && sign === shown) return; shown = sign;
  const old = page.querySelector('main'), y = old?.scrollTop ?? 0, key = page.contains(document.activeElement) ? document.activeElement.dataset.key : null;
  lay(build(now)); trim(); page.querySelector('main').scrollTop = y; if (key) page.querySelector(`[data-key="${key}"]`)?.focus({ preventScroll: true });
}
const heard = r => { state = r.state; ahead = r.now - Date.now(); if (Math.abs(ahead) < 1500) ahead = 0; kept = r.kept; note = kept ? note : T.unkept; };
async function order(o) { const r = await desk.send(o); note = ''; heard(r); if (o.do === 'deliver' && r.did) sent = { at: r.now, built: r.did.built }; else sent = null; show(true); }
function pick(change) { sent = null; if (state.runs.length) { const { item, city } = state.runs.at(-1); order({ do: 'assign', item, city, ...change }); } else { draft = { ...draft, ...change }; show(true); } }
async function open() { const r = await desk.open(); note = T.found[r.found] ?? ''; heard(r); shown = ''; show(true); }
function speak(l) { const was = note; lang = l; keep('ls.lang', l); const old = T; T = TEXT[l]; const k = Object.keys(old.found).find(k => old.found[k] === was); note = k ? T.found[k] : was ? T.unkept : ''; document.documentElement.lang = T.html; document.title = T.page; show(true); }

// ---------------------------------------------------------------- start
document.documentElement.lang = T.html; document.title = T.page;
const asked = RENAMED[Q.get('city')] ?? Q.get('city'), city = CITIES.includes(asked) ? asked : CITIES[0]; draft = { city, item: LINES.assembly.concat(LINES.crates).includes(Q.get('item')) ? Q.get('item') : LINES.assembly[0] };                 // the tank first: the only one whose line can be seen so far (C-321)
desk.watch(open); for (const q of [phone, broad]) q.addEventListener('change', () => show(true)); addEventListener('pageshow', e => { if (e.persisted) open(); }); addEventListener('pagehide', () => { desk.open(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) desk.open(); else open(); }); setInterval(() => { if (!document.hidden) show(); }, 1000);
addEventListener('keydown', e => { if (e.key === 'Escape') location.href = 'portal.html'; });
open().then(() => { window.__ready = true; }); document.fonts?.ready.then(() => show(true));
window.__forge = { info: () => ({ lang, now: time(), state, kept, note, ...view(state, time()), floor: floor.info() }), show: () => show(true), get line() { return floor.line; } };
