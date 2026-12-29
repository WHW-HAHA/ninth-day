// The portal page: opening, sign-on, globe, city card, archive; the two showrooms (军械, 档案收录) are in dossier/ and load when they are first opened. Words in text.js, numbers from war.js, the picture in globe.js, the look in portal.css.
import { TEXT, INTRO_EN, clock, num } from './text.js'; import { state as warAt, CITIES, STOCK } from './war.js'; import { createGlobe } from './globe.js'; import FONT from './fonts.json'; import { WebGLRenderer } from 'three';

const keep = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };       // a private window: nothing is remembered, everything still works
const h = (tag, a = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(a)) if (v === undefined || v === false || v === null) continue; else if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); e.append(...kids.flat(9).filter(k => k !== null && k !== undefined && k !== false && k !== '')); return e; };
const button = (cls, click, ...kids) => h('button', { type: 'button', class: cls, onclick: click }, ...kids);
const put = (e, s) => { if (e.firstChild?.nodeType === 3 && e.childNodes.length === 1 ? e.firstChild.data !== s : e.textContent !== s) e.textContent = s; };            // only touch the page when the words changed
const rich = (e, parts) => { const sign = JSON.stringify(parts); if (e.dataset.is === sign) return; e.dataset.is = sign; const bits = [h('span')]; for (const p of parts) if (p.b) bits.at(-1).append(h('b', {}, p.b)); else p.split(' · ').forEach((t, i) => { if (i) { bits.at(-1).append(' ·'); bits.push(' ', h('span')); } bits.at(-1).append(t); }); e.replaceChildren(...bits); };   // lines break only at the dots
const page = document.getElementById('page'), canvas = document.getElementById('globe'), Q = new URLSearchParams(location.search), KINDS = [...STOCK, 'wick'], ARMS = ['cn', 'us', 'ru'], LINE_MS = 2400;

let lang = [Q.get('lang'), keep('ls.lang'), navigator.language].find(Boolean).toLowerCase().startsWith('zh') ? 'zh' : 'en', T = TEXT[lang];
let screen = '', city = null, brief = null, war = null, opening = 0, openTimer = 0, me = { name: keep('ls.name') ?? '', arsenal: ARMS.includes(keep('ls.arsenal')) ? keep('ls.arsenal') : null }, draft = { ...me }, unfolded = false;
/** The address of a street in the game. city: one of the six, or 'block8' for training. The game reads these (docs/design/TECH.md, "门户"). */
const play = city => 'index.html?' + new URLSearchParams({ from: 'portal', city, arsenal: me.arsenal ?? 'cn', lang, ...(me.name ? { name: me.name } : {}) }), trained = () => keep('ls.trained') === '1';
const time = { held: false, at: 0, shift: 0, now: () => (time.held ? time.at : Date.now() + time.shift) };
const $ = {};                                                                              // the parts that change by themselves, by name

// ---------------------------------------------------------------- pieces
const en = (s, cls = '') => (s ? h('span', { class: 'en ' + cls }, s) : null), pair = p => [h('span', { class: 'zh' }, p[0]), en(p[1])];
const seal = (kind, cls = '') => h('div', { class: `seal ${cls} ${kind === 'held' ? 'ok' : kind === 'fallen' ? 'off' : ''} ${kind === 'building' ? 'tall' : ''}`, role: 'img', 'aria-label': T.seal[kind][1] }, T.seal[kind][0]);
const name = id => T.city[id][0], no = id => CITIES.find(c => c.id === id).no;
const lampRow = (act, cls = '') => h('div', { class: 'lamps ' + cls, role: 'group' }, CITIES.map(c => h(act ? 'button' : 'span', act ? { type: 'button', 'data-lamp': c.id, 'aria-label': `${c.no} ${name(c.id)}`, onclick: () => choose(c.id) } : { 'data-lamp': c.id }, h('i'), h('b', {}, c.no))));
const plate = (cls = '') => h('span', { class: 'plate ' + cls, 'aria-hidden': 'true' }, '8');            // a house number: Block 8 belongs to no city, so it has no lamp and no roman numeral
const toBlock = (cls, ...kids) => h('a', { class: cls, 'data-way': 'train', href: play('block8'), onclick: () => keep('ls.trained', '1') }, ...kids);
const topBar = (...right) => h('header', { class: 'top' }, h('div', { class: 'brand' }, h('span', { class: 'zh' }, T.title), en(T.latin)), ...right);
const languages = () => h('div', { class: 'langs' }, ['zh', 'en'].map((l, i) => [i ? h('i', {}, '/') : null, button(l === lang ? 'on' : '', () => setLang(l), l === 'zh' ? '中' : 'EN')]));

// ---------------------------------------------------------------- the globe screen
function home() {
  const stat = k => { const [a, b] = T.stats[k]; return h('div', { class: 'stat ' + k }, h('div', { class: 'lab' }, h('i'), h('span', { class: 'zh' }, a), en(b)), h('div', { class: 'val' }, $['n_' + k] = h('span', { class: 'num' }), $['u_' + k] = h('span', { class: 'unit' })), $['s_' + k] = h('div', { class: 'sub' }), k === 'alive' ? h('div', { class: 'relit' }, $.relit = h('span', { class: 'num' }), h('span', { class: 'zh' }, T.relit[0]), en(T.relit[1]), $.today = h('span', { class: 'up' })) : null); };
  const day = T.day(812), root = h('section', { id: 'home', class: 'screen' },
    topBar(h('i', { class: 'rule' }), h('div', { class: 'day' }, h('span', { class: 'd0' }, day[0]), $.day = h('span', { class: 'num' }), h('span', { class: 'd1' }, day[2]), $.stamp = h('span', { class: 'en stamp' })), lampRow(true, 'nav'), h('i', { class: 'rule' }),
      h('nav', { class: 'tools' }, button('', () => go('archive'), T.nav.archive), button('', () => go('arsenal'), T.nav.arsenal), button('', () => go('foes'), T.nav.foes), languages())),
    h('div', { class: 'stage' }),
    h('div', { class: 'panel' },
      toBlock('drill' + (trained() ? '' : ' first'), plate(), h('span', { class: 'what' }, h('span', { class: 'n' }, h('span', { class: 'zh' }, `${T.train.head} · ${T.train.block}`), en(T.train.en)), h('span', { class: 'tell' }, T.train.line.split(/(?<=，)/).map(s => h('span', {}, s))), h('b', {}, trained() ? T.train.again : T.train.first))),
      h('div', { class: 'stats' }, ['fallen', 'alive', 'fighting', 'forging'].map(stat)),
      h('div', { class: 'feed' }, $.fold = h('button', { type: 'button', class: 'head', 'aria-expanded': String(unfolded), onclick: () => { unfolded = !unfolded; root.classList.toggle('unfolded', unfolded); $.fold.setAttribute('aria-expanded', String(unfolded)); put($.more, unfolded ? T.feed.less : T.feed.more); if (unfolded && phone.matches) $.fold.scrollIntoView({ block: 'start' }); } }, h('span', { class: 'zh' }, T.feed.head), en(T.feed.en), $.issue = h('span', { class: 'no' }), $.more = h('span', { class: 'more' }, unfolded ? T.feed.less : T.feed.more)), $.feed = h('div', { class: 'list' })),
      h('div', { class: 'oath' }, h('p', {}, T.oath[0]), h('p', {}, T.oath[1]), h('p', { class: 'lamp' }, T.oath[2]), h('span', { class: 'en' }, T.oath[3])),
      button('me', () => { draft = { ...me }; go('login'); }, h('span', { class: 'mark' }, me.arsenal ? T.arsenal[me.arsenal].mark : ''), h('span', { class: 'who' }, h('span', { class: 'n' }, me.name || T.unnamed), h('span', { class: 'r' }, me.arsenal ? T.me(me.name, `${T.arsenal[me.arsenal].name} · ${T.arsenal[me.arsenal].trait}`) : ''))),
      $.card = h('article', { class: 'card', hidden: true }), $.entry = h('div', { class: 'entry', hidden: true })),
    $.nogl = h('div', { class: 'nogl', role: 'status', hidden: !globe.lost }, h('span', { class: 'zh' }, T.nogl[0]), h('p', {}, T.nogl[1])), $.hint = h('div', { class: 'hint' }, T.hint), $.coord = h('div', { class: 'coord en' }), h('div', { class: 'demo' }, T.demo),
    h('footer', { class: 'alert' }, h('div', { class: 'stripe' }), h('span', { class: 'zh' }, T.offensive.head), en(T.offensive.en), $.target = h('span', { class: 'city' }), $.count = h('span', { class: 'num' }), h('span', { class: 'left' }, T.offensive.left), button('go', () => choose(war.offensive.city), T.offensive.go)));
  root.classList.toggle('unfolded', unfolded); root.classList.toggle('close', near); return root;
}
function bulletin(r) {                                                                     // a report from war.js in words
  const unit = r.unit && T.unit[r.unit], text = T.report[r.kind]({ ...r, unit, front: r.front === undefined ? '' : T.fronts[r.city][r.front], model: r.arsenal ? T.arsenal[r.arsenal].short[r.unit] : '' });
  return h('div', { class: 'it' + (r.bad ? ' bad' : r.kind === 'relit' ? ' lit' : '') }, h('span', { class: 't num' }, clock(r.at % 864e5).slice(0, 5)), button('c', () => choose(r.city), name(r.city)), h('p', {}, text));
}
function cardOf(id) {
  shownCard = cardSign(); const held = document.activeElement?.dataset?.way;
  const c = war.cities.find(q => q.id === id), i = CITIES.findIndex(q => q.id === id), t = T.city[id], hot = war.offensive.city === id;
  const block = (cls, head, ...rest) => h('div', { class: 'part ' + cls }, h('div', { class: 'k' }, ...head), ...rest), bar = v => h('div', { class: 'bar' + (v < 45 ? ' low' : '') }, h('i', { style: `width:${v}%` }));
  $.card.replaceChildren(...[h('div', { class: 'part who' }, h('div', { class: 'side' }, T.card.side(i + 1, c.no)), seal(c.state), h('h2', { class: 'zh' + (t[0].length > 10 ? ' long' : '') }, t[0]), h('div', { class: 'sub' }, [t[1], t[2]].filter(Boolean).join(' · '), hot ? [' · ', $.left = h('span', { class: 'num' })] : ($.left = null)), button('shut', () => choose(null), T.nav.close)),
    T.level[id] ? block('level', [h('span', { class: 'zh' }, T.level[id][0]), en(T.level[id][1]), h('small', { class: 'end' }, T.card.level)], h('p', {}, T.level[id][2])) : null,
    block('silence', [h('span', { class: 'zh' }, T.card.silence[0]), en(T.card.silence[1]), h('span', { class: 'num' + (c.silence < 45 ? ' alarm' : '') }, String(c.silence)), h('small', {}, '/ 100')], bar(c.silence)),
    block('stock', [h('span', { class: 'zh' }, T.card.stock[0]), en(T.card.stock[1]), h('small', { class: 'end' }, T.card.people(c.people))], STOCK.map(s => h('div', { class: 'st' }, h('b', {}, T.unit[s][0], h('small', {}, T.unit[s][1])), h('div', { class: 'bar' + (c.stock[s] < 30 ? ' low' : '') }, h('i', { style: `width:${c.stock[s]}%` })), h('span', { class: 'num' + (c.stock[s] < 30 ? ' alarm' : '') }, String(c.stock[s]))))),
    block('fronts', pair(T.card.fronts), h('div', { class: 'fr' }, c.fronts.map((f, n) => h('div', { class: f.state }, h('b', {}, T.fronts[id][n]), h('span', { class: 'num' }, String(f.hold)), ' ', T.card.state[f.state]))))].filter(Boolean));
  const worst = c.fronts.reduce((a, f, n) => (f.hold < c.fronts[a].hold ? n : a), 0), f = c.fronts[worst], short = STOCK.reduce((a, b) => (c.stock[b] < c.stock[a] ? b : a));
  const way = (kind, note, need, href) => { const kids = [h('span', { class: 'zh' }, T.entry[kind][0]), h('span', { class: 'say' }, en(T.entry[kind][1]), h('b', {}, note)), need ? seal('urgent', 'tag') : null]; return kind !== 'defend' ? h('button', { type: 'button', class: 'btn', 'data-way': kind, onclick: () => explain(kind) }, ...kids) : href ? h('a', { class: 'btn on', 'data-way': kind, href }, ...kids) : h('button', { type: 'button', class: 'btn closed', 'data-way': kind, disabled: true }, ...kids); };
  const link = c.open ? play(id) : null;
  $.entry.replaceChildren(h('div', { class: 'for' }, T.entry.chosen, h('b', {}, `${c.no} ${t[0]}`), T.entry.note(c.silence, hot)),
    h('div', { class: 'btns' }, way('defend', link ? T.level[id][0] : T.entry.closed, link && hot, link), way('front', f.state === 'lost' ? T.entry.losing(T.fronts[id][worst]) : f.state === 'fought' ? T.entry.fought(T.fronts[id][worst]) : T.entry.holding, f.state === 'lost'), way('forge', c.stock[short] < 45 ? T.entry.short(T.unit[short][1]) : T.entry.stocked, c.stock[short] < 30)));
  if (held) $.entry.querySelector(`[data-way=${held}]`)?.focus({ preventScroll: true });
}
function explain(kind) {
  brief?.remove(); brief = null; if (!kind) return; const back = document.activeElement, [a, b, lines] = T.brief[kind] ?? [], shut = () => { explain(null); back?.isConnected && back.focus?.(); };
  const say = s => h('p', {}, lang === 'zh' ? s.split(/(?<=[，。：])/).map(b => h('span', {}, b)) : s);                                   // Chinese breaks at the stops, never inside a word
  const drill = kind === 'train', body = drill ? [plate('large'), h('h2', { class: 'zh' }, T.train.ask), en(T.train.askEn), say(T.train.line), say(T.train.after), h('div', { class: 'two' }, toBlock('pick big', T.train.go), button('pick', shut, T.train.later))] : [seal('building'), h('h2', { class: 'zh' }, a), en(b), ...lines.map(say), button('pick', shut, T.nav.close)];
  brief = h('div', { class: 'veil', onclick: e => { if (e.target === brief) shut(); } }, h('div', { class: 'brief' + (drill ? ' order' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': drill ? T.train.ask : a }, body)); page.append(brief); brief.querySelector('.pick').focus({ preventScroll: true });
}

// ---------------------------------------------------------------- opening, sign-on, arsenal, archive
function intro() {
  const last = opening >= T.intro.lines.length, next = () => showLine(opening + 1), end = () => { keep('ls.intro', '1'); go(me.arsenal && me.name ? 'globe' : 'login'); };
  return h('section', { id: 'intro', class: 'screen' + (last ? ' last' : ''), onclick: last ? undefined : next }, last ? h('div', { class: 'name' }, h('h1', { class: 'zh' }, T.title), h('p', { class: 'zh' }, T.sub), button('pick big', end, T.intro.enter))
    : [h('div', { class: 'code en' }, T.intro.code), h('div', { class: 'say' }, h('div', { class: 'line' }, T.intro.lines[opening]), lang === 'zh' ? h('div', { class: 'gloss en' }, INTRO_EN[opening].replace(/\n/g, ' ')) : null), h('button', { type: 'button', class: 'skip en', onclick: e => { e.stopPropagation(); showLine(99); } }, T.intro.skip), h('div', { class: 'prog', 'aria-hidden': 'true' }, T.intro.lines.map((_, i) => h('i', { class: i <= opening ? 'on' : '' })))]);
}
function showLine(n) { opening = Math.min(n, T.intro.lines.length); clearTimeout(openTimer); if (opening < T.intro.lines.length && !time.held) openTimer = setTimeout(() => screen === 'intro' && showLine(opening + 1), LINE_MS); show(); }

const columns = (picked, pick) => h('div', { class: 'arsenal' }, ARMS.map(k => { const a = T.arsenal[k], on = picked === k; return h('div', { class: 'ar' + (on ? ' sel' : ''), 'data-arsenal': k }, h('div', { class: 'big' }, a.mark), h('div', { class: 'about' }, h('h3', {}, a.name, ' · ', h('span', {}, a.trait)), en(a.en), h('p', {}, a.line)), h('ul', {}, KINDS.map(u => h('li', {}, h('b', {}, T.unit[u][0]), a.kit[u]))), h('button', { type: 'button', class: 'pick', 'aria-pressed': String(on), onclick: () => pick(k) }, on ? T.arsenal.picked : T.arsenal.pick)); }));
const sheet = (id, title, latin, body, back = () => go('globe')) => h('section', { id, class: 'screen sheet' }, h('header', { class: 'top' }, back ? button('back', back, T.nav.back) : null, h('div', { class: 'brand' }, h('span', { class: 'zh' }, title), en(latin)), h('span', { class: 'grow' }), languages()), h('div', { class: 'scroll', tabindex: '-1' }, body), id === 'archive' ? h('div', { class: 'demo' }, T.demo) : null);
function login() {
  const again = !!(me.arsenal && me.name), field = h('input', { id: 'nick', maxlength: '12', autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: T.login.name, 'aria-label': T.login.name, oninput: e => { draft.name = e.target.value; say.classList.remove('bad'); }, onkeydown: e => { if (e.key === 'Enter' && !e.isComposing) { if (draft.arsenal) enter(); else e.target.blur(); } } }), say = h('p', { class: 'note' }, T.login.note); field.value = draft.name;
  const enter = () => { const n = draft.name.trim(); if (!n || !draft.arsenal) { put(say, T.login.need); say.classList.add('bad'); if (!n) field.focus(); return; } me = { name: n, arsenal: draft.arsenal }; keep('ls.name', n); keep('ls.arsenal', me.arsenal); go('globe'); if (!again && !trained()) explain('train'); };
  return sheet('login', T.title, T.latin, [h('div', { class: 'sign' }, h('label', {}, h('span', { class: 'zh' }, T.login.head), field), h('span', { class: 'zh ask' }, T.login.pick), h('span', { class: 'ask2' }, T.arsenal.note)), columns(draft.arsenal, k => { draft.arsenal = k; show(true); }), h('div', { class: 'foot' }, say, button('pick big', enter, again ? T.login.save : T.login.enter))], again ? undefined : null);
}
/** The showrooms: script and models come when somebody opens one (a script tag, so it works from a double click too), not with the first page. */
let late = 0; const LATE = { page: () => page, show: () => show(true), h, button, en, sheet, go, words: () => [lang, T], arsenal: k => { if (k) { me.arsenal = draft.arsenal = k; keep('ls.arsenal', k); } return me.arsenal; }, seen: k => keep('ls.seen.' + k), ask: k => Q.get(k), held: () => time.held };
const room = id => () => { if (globalThis.LSDOSSIER) return LSDOSSIER.room(id, LATE); if (!late) { late = 1; const back = () => LATE.show(); document.body.append(h('script', { src: 'portal-dossier.js', onload: back, onerror: () => { late = -1; back(); } })); }
  return sheet(id, T.nav[id], '', h('div', { class: 'late', role: 'status' }, h('p', {}, T.late[late < 0 ? 1 : 0]), late < 0 ? button('pick', () => { late = 0; show(true); }, T.late[2]) : null)); };
function archive() {
  const A = T.archive, jump = id => () => page.querySelector('#' + id).scrollIntoView({ block: 'start' }), lit = l => h('div', { class: 'lit' }, l.map(s => h('p', {}, s)));
  const chapters = A.chapters.map((c, i) => h('article', { class: 'chap', id: 'ch' + (i + 1) }, h('div', { class: 'no', 'aria-hidden': 'true' }, A.numeral(i + 1)), h('div', { class: 'yr en' }, c.y), h('h2', { class: 'zh' }, c.t), c.p.map(p => h('p', {}, p)), c.lamps ? lampRow(false, 'wide') : null, c.tally ? h('div', { class: 'lit cold' }, h('p', {}, c.tally(war.alive))) : null, c.lit ? lit(c.lit) : null));
  const table = (cols, rows, cls) => h('div', { class: 'table ' + cls, role: 'table' }, cols ? h('div', { class: 'tr th', role: 'row' }, h('span', { role: 'columnheader' }), cols.map(c => h('span', { role: 'columnheader' }, c))) : null, rows.map(r => h('div', { class: 'tr', role: 'row' }, h('b', { role: 'rowheader' }, r[0]), r.slice(1).map((c, i) => h('span', { role: 'cell', 'data-col': cols?.[i] }, c)))));
  const book = h('div', { class: 'book' }, chapters, h('div', { class: 'elsewhere' }, h('p', {}, A.foes.line), button('pick', () => go('foes'), A.foes.go)),
    h('article', { class: 'chap list', id: 'six' }, h('div', { class: 'yr en' }, A.cities.en), h('h2', { class: 'zh' }, A.cities.head), table(A.cities.cols, CITIES.map(c => [h('span', {}, h('i', {}, c.no), name(c.id), h('small', {}, T.city[c.id][2])), ...A.cities.rows[c.id]]), 'c4')),
    h('article', { class: 'chap list says', id: 'words' }, h('div', { class: 'yr en' }, A.sayings.en), h('h2', { class: 'zh' }, A.sayings.head), A.sayings.rows.map(s => h('p', { class: 'zh' }, s)), button('pick', () => { opening = 0; go('intro'); }, A.replay)));
  const link = (id, a, b) => button('', jump(id), h('i', {}, a), b), index = h('nav', { class: 'index' }, A.chapters.map((c, i) => link('ch' + (i + 1), A.numeral(i + 1), c.t)), h('hr'), link('six', '', A.cities.head), link('words', '', A.sayings.head), h('hr'), button('', () => { opening = 0; go('intro'); }, h('i'), A.replay));
  return sheet('archive', A.head, A.en, [index, book]);
}

// ---------------------------------------------------------------- moving between them
const SCREENS = { intro, login, globe: home, arsenal: room('arsenal'), foes: room('foes'), archive };
/** Builds the current screen again. still: keep the scroll position and skip the fade (the same screen, something on it changed). */
function show(still = false) {
  const top = still ? page.querySelector('.scroll')?.scrollTop ?? 0 : 0; explain(null); for (const k in $) delete $[k]; const next = SCREENS[screen](); if (!still && screen !== 'intro') next.classList.add('fresh');
  if (screen !== 'arsenal' && screen !== 'foes') globalThis.LSDOSSIER?.leave(); labels.hidden = screen !== 'globe'; document.body.dataset.screen = screen; page.replaceChildren(next); if (screen === 'globe') { page.append(labels); shownWar = ''; refresh(); pickView(); } else if (top) next.querySelector('.scroll').scrollTop = top; lampsNow(); if (screen === 'globe') { measure(); if (time.held) paint(true); } wake();
}
function go(to) { if (!SCREENS[to]) return; screen = to; clearTimeout(openTimer); if (to !== 'globe') { city = null; globe.choose(null); } if (to === 'intro') showLine(opening); else show(); }
function choose(id) { if (screen !== 'globe') return; city = id && CITIES.some(c => c.id === id) ? id : null; explain(null); globe.choose(city); globe.war(war); pickView(); measure(); if (time.held) paint(true); }
function pickView() { $.card.hidden = $.entry.hidden = !city; page.querySelector('#home').classList.toggle('chosen', !!city); labels.classList.toggle('chosen', !!city); if (city) cardOf(city); page.querySelector('.panel').scrollTop = 0; tick(); }
function setLang(l) { lang = l; keep('ls.lang', l); T = TEXT[l]; document.documentElement.lang = T.html; document.title = T.page; const typed = draft.name; buildLabels(); show(true); draft.name = typed; }

// ---------------------------------------------------------------- numbers
let shownWar = '', shownCard = ''; const cardSign = () => JSON.stringify([city, war.offensive.city === city, me.arsenal, lang, war.cities.find(c => c.id === city)]);
const lampsNow = () => { for (const e of page.querySelectorAll('[data-lamp]')) { const c = war.cities.find(q => q.id === e.dataset.lamp); e.classList.toggle('hot', war.offensive.city === c.id && c.state !== 'fallen'); e.classList.toggle('out', c.state === 'fallen'); } };
/** Once a second: the war, then only the words that changed. */
function refresh() {
  war = warAt(time.now()); globe.war(war); if (screen !== 'globe') return; const s = war;
  put($.day, String(s.day)); put($.stamp, `${lang === 'zh' ? T.dayShort(s.day) + ' · ' : ''}${new Date(s.date).toISOString().slice(0, 10)} · ${clock(s.now % 864e5)} ${T.utc}`); put($.issue, T.feed.no(s.day));
  for (const k of ['fallen', 'alive', 'fighting', 'forging']) { put($['n_' + k], num(s[k])); put($['u_' + k], T.stats[k][2](s)); rich($['s_' + k], T.stats[k][3](s)); }
  put($.relit, num(s.relit.n)); put($.today, T.relit[2](s.relit.today));
  const sign = [s.reports[0].id, s.tally.n, s.relit.n].join('|'); if (sign !== $.feed.dataset.is) { $.feed.dataset.is = sign; const ends = [bulletin({ kind: 'relit', ...s.relit }), h('div', { class: 'it it0' }, h('span', { class: 't num' }, '00:00'), h('span', { class: 'c' }, T.report.providence), h('p', {}, T.report.tally(s.tally.n)))]; if (s.relit.at < s.tally.at) ends.reverse(); $.feed.replaceChildren(...s.reports.map(bulletin), ...ends); }          // the last two lines stay: the block that came back and the day's count, the later one first
  put($.target, `${no(s.offensive.city)} ${name(s.offensive.city)}`); const now = JSON.stringify([s.offensive.city, s.cities]); if (now !== shownWar) { shownWar = now; lampsNow(); labelsNow(); } if (city && cardSign() !== shownCard) cardOf(city); tick();
}
function tick() { const left = clock(war.offensive.end - war.now); if ($.count) put($.count, left); if ($.left) put($.left, T.card.left(left)); }

// ---------------------------------------------------------------- names on the globe
const labels = h('div', { id: 'labels' }), SIDE = { shanghai: [36, 34, 1], tokyo: [38, -18, 1], newyork: [-38, -22, -1], paris: [-22, 50, -1], london: [-52, 4, -1], petersburg: [40, 44, 1] }; let tags = [];
function buildLabels() {
  tags = CITIES.map(c => { const [x, y, s] = SIDE[c.id], n = Math.hypot(x, y), svg = `<svg viewBox="-80 -80 160 160"><polyline points="${x / n * 12},${y / n * 12} ${x},${y} ${x + s * 14},${y}"/></svg>`, e = h('div', { class: 'tag ' + (s > 0 ? 'right' : 'left'), 'data-tag': c.id, style: `--x:${x + s * 14};--y:${y}` }), t = T.city[c.id], silence = h('small', { class: 'en' });
    e.innerHTML = svg; e.append(button('', () => choose(c.id), h('span', { class: 'row' }, h('span', { class: 'zh' }, t[0]), h('i', {}, c.no)), silence)); labels.append(e); return { e, silence, latin: t[1], shown: true, reach: 0, out: Math.abs(x) + 14 }; });
  labels.replaceChildren(...tags.map(t => t.e)); if (war) labelsNow();
}
const labelsNow = () => tags.forEach((t, i) => { const c = war.cities[i]; put(t.silence, [t.latin, lang === 'zh' ? c.silence : `${T.card.silence[0]} ${c.silence}`].filter(Boolean).join(' · ')); t.e.classList.toggle('hot', war.offensive.city === c.id); });
let where = '', near = false;
function moved(spots, centre) {
  if (screen !== 'globe') return; spots.forEach((p, i) => { const t = tags[i], left = t.e.classList.contains('left'), on = p.z > 0.05 && p.x > view.left + (left ? t.reach : 0) && p.x < view.right - (left ? 0 : t.reach) && p.y > view.top && p.y < view.bottom; if (on !== t.shown) { t.shown = on; t.e.classList.toggle('off', !on); } if (on) t.e.style.transform = `translate(${p.x.toFixed(2)}px,${(p.y + view.y).toFixed(2)}px)`; });
  const close = centre.zoom > 1.12; if (close !== near) { near = close; page.querySelector('#home')?.classList.toggle('close', near); } const lat = Math.round(Math.abs(centre.lat)), lon = Math.round(Math.abs(centre.lon)), say = `${centre.lat < 0 ? 'S' : 'N'} ${String(lat).padStart(2, '0')}°  ${centre.lon < 0 ? 'W' : 'E'} ${String(lon).padStart(3, '0')}°`; if (say !== where || $.coord.textContent === '') { where = say; put($.coord, say); }
}

// ---------------------------------------------------------------- layout and frames
const globe = createGlobe(canvas, { pick: choose, moved, lost: gone => { if ($.nogl) $.nogl.hidden = !gone; } }), view = { w: 0, h: 0, y: 0, left: 0, right: 0, top: 0, bottom: 0 }, phone = matchMedia('(max-width: 700px)');
let sized = '';
/** Where the globe stands. Reads the page once, only when something about its size changed. */
function measure() {
  const W = innerWidth, H = innerHeight, small = phone.matches, u = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16, stage = page.querySelector('.stage'), sign = [W, H, u, small, !!city, lang, devicePixelRatio, screen === 'globe'].join(); if (sign === sized) return; sized = sign; let box;
  if (small) { const b = stage ? stage.getBoundingClientRect() : { top: 96, height: Math.min(W, H * 0.44) }, r = Math.min(W * 0.355, b.height * 0.41); canvas.style.top = b.top + 'px'; box = { w: W, h: Math.round(b.height), cx: W / 2 - 9, cy: b.height * 0.5, r }; box.near = { cx: W / 2, cy: b.height * 0.62 }; view.left = 0; view.right = W; view.y = b.top; view.top = 6; view.bottom = b.height - 6; }
  else { const tall = (s, d) => page.querySelector(s)?.getBoundingClientRect().height || d, bar = tall('.top', Math.max(44, 64 * u)), foot = tall('.alert', Math.max(44, 56 * u)), room = H - bar - foot, r = Math.min(326 * u, room / 2 - 52 * u); canvas.style.top = '0px'; box = { w: W, h: H, cx: W / 2, cy: bar + room / 2 - 8 * u, r }; box.near = { cx: W / 2 - 55 * u, cy: bar + room * 0.44 }; const l = page.querySelector('.stats')?.getBoundingClientRect(), r2 = page.querySelector(city ? '.card' : '.feed')?.getBoundingClientRect(); view.left = l?.right ?? 0; view.right = r2?.left ?? W; view.y = 0; view.top = bar + 10; view.bottom = H - foot - 20; }
  for (const t of tags) t.reach = t.out * u * (small ? 0.5 : 1) + (t.e.lastChild.offsetWidth || 0); canvas.style.height = box.h + 'px'; view.w = W; view.h = H; for (const [k, v] of [['x', box.cx], ['y', view.y + box.cy], ['r', box.r]]) document.documentElement.style.setProperty('--globe-' + k, v.toFixed(0) + 'px'); globe.layout(box, Math.min(2, devicePixelRatio || 1)); if (time.held) paint(true);
}
let raf = 0, last = 0, frames = 0;
const awake = () => screen === 'globe' && !document.hidden && !time.held;
function paint(jump) { if (jump) globe.settle(); globe.frame(time.now(), 0); frames++; }
function loop(t) { raf = 0; if (!awake()) { last = 0; return; } raf = requestAnimationFrame(loop); globe.frame(time.now(), last ? Math.min(0.1, (t - last) / 1000) : 0.016); last = t; frames++; }
function wake() { if (awake() && !raf) { last = 0; raf = requestAnimationFrame(loop); } }
addEventListener('pageshow', e => { if (e.persisted && screen === 'globe') show(true); });          // back from the game: the training plate has changed
document.addEventListener('visibilitychange', () => { if (!document.hidden) { refresh(); wake(); } });
let beat = 0; const beatOn = () => { clearTimeout(beat); if (time.held) return; beat = setTimeout(() => { if (!document.hidden) refresh(); beatOn(); }, 1000 - (time.now() % 1000) + 4); };   // on the second
addEventListener('resize', () => { measure(); if (!awake()) paint(true); }); phone.addEventListener('change', () => { sized = ''; measure(); });

addEventListener('keydown', e => {
  if (screen === 'intro') { if ([' ', 'Enter', 'ArrowRight'].includes(e.key) && opening < T.intro.lines.length && !e.target.closest?.('.skip')) { e.preventDefault(); if (!e.repeat) showLine(opening + 1); } else if (e.key === 'Escape') showLine(99); return; }
  if (e.key !== 'Escape') return; if (brief) explain(null); else if (screen === 'globe') choose(null); else if (me.arsenal && me.name) go('globe');
});
for (const k of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(k, e => { if (k !== 'dblclick' || !e.target.closest?.('input, .book')) e.preventDefault(); }, { passive: false });     // no page zoom on Safari

// ---------------------------------------------------------------- start: words first, then the globe
document.documentElement.lang = T.html; document.title = T.page; war = warAt(time.now()); buildLabels(); screen = !keep('ls.intro') ? 'intro' : me.arsenal && me.name ? 'globe' : 'login'; if (screen === 'intro') showLine(0); else show();
measure(); globe.war(war); refresh(); beatOn(); requestAnimationFrame(() => { paint(true); wake(); window.__ready = true; });

globalThis.LS3 = { WebGLRenderer };                                                         // the showrooms (src/portal/dossier) draw with the same renderer instead of bringing a second one
window.__portal = {
  hold(on = true) { time.at = time.now(); time.held = !!on; document.body.classList.toggle('held', time.held); clearTimeout(openTimer); if (time.held) { refresh(); paint(true); } else { time.shift = time.at - Date.now(); beatOn(); wake(); if (screen === 'intro') showLine(opening); } },
  setTime(ms) { if (time.held) time.at = ms; else time.shift = ms - Date.now(); refresh(); paint(true); }, select(id) { if (screen !== 'globe') go('globe'); choose(id ?? null); }, order() { go('globe'); explain('train'); }, go, lang: setLang,
  info: () => ({ screen, lang, city, held: time.held, now: time.now(), frames, arsenal: me.arsenal, ...globe.info(), day: war.day, offensive: war.offensive.city, serif: FONT.serif, lost: globe.lost }),
};
