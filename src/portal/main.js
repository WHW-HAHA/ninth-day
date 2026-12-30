// The portal page: opening, sign-on, globe, city card, archive; the two showrooms (军械, 档案收录) are in dossier/ and load when they are first opened. Words in text.js, numbers from war.js, the picture in globe.js, the look in portal.css.
import { TEXT, INTRO_EN, clock, num } from './text.js'; import { state as warAt, CITIES, STOCK, SERVED } from './war.js'; import { YEAR } from '../shared/night.js'; import { flag } from '../shared/flag.js'; import { createGlobe } from './globe.js'; import FONT from './fonts.json'; import SHAPES from './silhouettes.json'; import { WebGLRenderer } from 'three';

// What this browser remembers. Where it may not store anything (a private window, some browsers with a file from the disk) the page keeps its own notes, and leaves them in this entry of the window's history: a reload or the way back from the game finds them, and they are gone with the window.
const notes = (() => { try { return { ...history.state?.ls }; } catch { return {}; } })(), keep = (k, v) => {
  if (v === undefined) { try { return localStorage.getItem(k) ?? notes[k] ?? null; } catch { return notes[k] ?? null; } }
  try { localStorage.setItem(k, v); delete notes[k]; } catch { notes[k] = String(v); } try { if (notes[k] !== history.state?.ls?.[k]) history.replaceState({ ...history.state, ls: notes }, ''); } catch { /* then for as long as the page is open */ }
}, stores = () => { try { localStorage.setItem('ls.try', '1'); localStorage.removeItem('ls.try'); return true; } catch { return false; } };
const h = (tag, a = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(a)) if (v === undefined || v === false || v === null) continue; else if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); e.append(...kids.flat(9).filter(k => k !== null && k !== undefined && k !== false && k !== '')); return e; };
const button = (cls, click, ...kids) => h('button', { type: 'button', class: cls, onclick: click }, ...kids);
const put = (e, s) => { if (e.firstChild?.nodeType === 3 && e.childNodes.length === 1 ? e.firstChild.data !== s : e.textContent !== s) e.textContent = s; };            // only touch the page when the words changed
const rich = (e, parts) => { const sign = JSON.stringify(parts); if (e.dataset.is === sign) return; e.dataset.is = sign; const bits = [h('span')]; for (const p of parts) if (p.b) bits.at(-1).append(h('b', {}, p.b)); else p.split(' · ').forEach((t, i) => { if (i) { bits.at(-1).append(' ·'); bits.push(' ', h('span')); } bits.at(-1).append(t); }); e.replaceChildren(...bits); };   // lines break only at the dots
const page = document.getElementById('page'), canvas = document.getElementById('globe'), Q = new URLSearchParams(location.search), ARMS = ['cn', 'us', 'ru'], LINE_MS = 2400;

let lang = [Q.get('lang'), keep('ls.lang'), navigator.language].find(Boolean).toLowerCase().startsWith('zh') ? 'zh' : 'en', T = TEXT[lang];
let screen = '', city = null, brief = null, war = null, opening = 0, openTimer = 0, me = { name: keep('ls.name') ?? '', arsenal: ARMS.includes(keep('ls.arsenal')) ? keep('ls.arsenal') : ARMS[0] }, draft = { ...me }, unfolded = false;
/** The address of a street in the game. city: one of the six, or 'block8' for training. The game reads these (docs/design/TECH.md, "门户"). */
const play = city => 'index.html?' + new URLSearchParams({ from: 'portal', city, arsenal: me.arsenal, lang, name: me.name || T.unnamed }), trained = () => keep('ls.trained') === '1';
/** The works of a city (src/forge): it reads the city from the address, the language and the name from this browser. */
const works = city => 'forge.html?' + new URLSearchParams({ city });
const time = { held: false, at: 0, shift: 0, now: () => (time.held ? time.at : Date.now() + time.shift) };
const $ = {};                                                                              // the parts that change by themselves, by name

// ---------------------------------------------------------------- pieces
const en = (s, cls = '') => (s ? h('span', { class: 'en ' + cls }, s) : null), pair = p => [h('span', { class: 'zh' }, p[0]), en(p[1])];
const seal = (kind, cls = '') => h('div', { class: `seal ${cls} ${kind === 'held' ? 'ok' : kind === 'fallen' ? 'off' : ''} ${kind === 'building' ? 'tall' : ''}`, role: 'img', 'aria-label': T.seal[kind][1] }, T.seal[kind][0]);
/** Cuts a sentence behind each of these stops. A lookbehind would be shorter, but Safari before 16.4 cannot read a script that has one. */
const after = (s, stops) => s.match(new RegExp(`[^${stops}]*[${stops}]|[^${stops}]+`, 'g')) ?? [s];
const name = id => T.city[id][0], no = id => CITIES.find(c => c.id === id).no;
/** The lamps of the six cities, or of one federation (fed). Under the six run three brackets, one for each federation: s begins one, e ends it. */
const lampRow = (act, cls = '', fed = null) => h('div', { class: 'lamps ' + cls, role: 'group' }, CITIES.filter(c => !fed || c.fed === fed).map((c, i, all) => h(act ? 'button' : 'span', { class: (all[i - 1]?.fed !== c.fed ? 's ' : '') + (all[i + 1]?.fed !== c.fed ? 'e' : ''), ...(act ? { type: 'button', 'data-lamp': c.id, 'aria-label': `${c.no} ${name(c.id)}`, onclick: () => choose(c.id) } : { 'data-lamp': c.id }) }, h('i'), h('b', {}, c.no))));
/** The flag of a federation (src/shared/flag.js), as the owner drew it: on the player's plate and beside the name on the sign-on, nowhere else. */
const banner = (k, cls) => { const e = h('template'); e.innerHTML = flag(k, T.arsenal[k].name, cls); return e.content.firstChild; };
/** What stands on the tab of a federation: its name alone, a flag would be too small to read there; a phone leaves out the word in <i>. */
const fed = k => [h('span', {}, T.arsenal[k].name.split(/(?= Federation)/).map((s, i) => (i ? h('i', {}, s) : s)))];
const plate = (cls = '') => h('span', { class: 'plate ' + cls, 'aria-hidden': 'true' }, '8');            // a house number: Block 8 belongs to no city, so it has no lamp and no roman numeral
const toBlock = (cls, ...kids) => h('a', { class: cls, 'data-way': 'train', href: play('block8'), onclick: () => { keep('ls.trained', '1'); keep('ls.intro', '1'); } }, ...kids);
const topBar = (...right) => h('header', { class: 'top' }, h('div', { class: 'brand' }, h('span', { class: 'zh' }, T.title), en(T.latin)), ...right);
const languages = () => h('div', { class: 'langs' }, ['zh', 'en'].map((l, i) => [i ? h('i', {}, '/') : null, button(l === lang ? 'on' : '', () => setLang(l), l === 'zh' ? '中' : 'EN')]));

// ---------------------------------------------------------------- the globe screen
function home() {
  const [d0, , d1] = T.day(0), [game, nth] = d0.split(' · '), root = h('section', { id: 'home', class: 'screen' },
    topBar(h('i', { class: 'rule' }), h('div', { class: 'day' }, h('span', { class: 'd0' }, h('i', {}, game + ' · '), nth), $.day = h('span', { class: 'num' }), h('span', { class: 'd1' }, d1), $.stamp = h('span', { class: 'en stamp' })), lampRow(true, 'nav'), h('i', { class: 'rule' }),
      h('nav', { class: 'tools' }, button('', () => go('archive'), T.nav.archive), button('', () => go('arsenal'), T.nav.arsenal), button('', () => go('foes'), T.nav.foes), languages())),
    h('div', { class: 'stage' }),
    h('div', { class: 'panel' }, h('div', { class: 'lead' },                                // the figure and, under it, the way into training: one column, except on a phone, where both stand by themselves (portal.css)
      toBlock('drill' + (trained() ? '' : ' first'), plate(), h('span', { class: 'what' }, h('span', { class: 'n' }, h('span', { class: 'zh' }, `${T.train.head} · ${T.train.block}`), en(T.train.en)), h('span', { class: 'tell' }, after(T.train.line, '，').map(s => h('span', {}, s))), h('b', {}, trained() ? T.train.again : T.train.first))),
      h('div', { class: 'stats' }, h('div', { class: 'stat' }, h('div', { class: 'lab' }, h('i'), h('span', { class: 'zh' }, T.relit[0]), en(T.relit[1]), h('small', { class: 'trial' }, T.sample)), h('div', { class: 'val' }, $.relit = h('span', { class: 'num' }), $.today = h('span', { class: 'up' })), $.lit = h('div', { class: 'sub' })))),      // one figure, the only one that never falls (GD-132)
      h('div', { class: 'feed' }, $.fold = h('button', { type: 'button', class: 'head', 'aria-expanded': String(unfolded), onclick: () => { unfolded = !unfolded; root.classList.toggle('unfolded', unfolded); $.fold.setAttribute('aria-expanded', String(unfolded)); put($.more, unfolded ? T.feed.less : T.feed.more); if (unfolded && phone.matches) $.fold.scrollIntoView({ block: 'start' }); } }, h('span', { class: 'zh' }, T.feed.head), en(T.feed.en), $.issue = h('span', { class: 'no' }), $.more = h('span', { class: 'more' }, unfolded ? T.feed.less : T.feed.more)), $.feed = h('div', { class: 'list' })),
      h('div', { class: 'oath' }, h('p', {}, T.oath[0]), h('p', {}, T.oath[1]), h('p', { class: 'lamp' }, T.oath[2]), h('span', { class: 'en' }, T.oath[3])),
      button('me', () => { draft = { ...me }; go('login'); }, banner(me.arsenal, 'own'), h('span', { class: 'who' }, h('span', { class: 'n' }, me.name || T.unnamed), h('span', { class: 'r' }, T.me(me.name, T.arsenal[me.arsenal].name)))),
      $.card = h('article', { class: 'card', hidden: true }), $.entry = h('div', { class: 'entry', hidden: true })),
    $.nogl = h('div', { class: 'nogl', role: 'status', hidden: !globe.lost }, h('span', { class: 'zh' }, T.nogl[0]), h('p', {}, T.nogl[1])), $.hint = h('div', { class: 'hint' }, T.hint), $.coord = h('div', { class: 'coord en' }), h('div', { class: 'demo' }, T.demo),
    h('footer', { class: 'alert' }, h('div', { class: 'now' }, h('div', { class: 'stripe' }), h('span', { class: 'zh' }, T.offensive.head), en(T.offensive.en), $.target = h('span', { class: 'city' }), $.count = h('span', { class: 'num' }), h('span', { class: 'left' }, T.offensive.left), $.go = button('go', () => choose(war.offensive.city), T.offensive.go), $.closed = h('span', { class: 'closed' }, T.offensive.closed)),
      h('div', { class: 'calm' }, h('span', { class: 'zh' }, T.offensive.quiet), $.past = h('span', { class: 'left' }))));
  root.classList.toggle('unfolded', unfolded); root.classList.toggle('close', near); return root;
}
function bulletin(r) {                                                                     // a report from war.js in words
  const unit = r.unit && T.unit[r.unit], text = T.report[r.kind]({ ...r, unit, front: r.front === undefined ? '' : T.fronts[r.city][r.front] });
  return h('div', { class: 'it' + (r.bad ? ' bad' : r.kind === 'relit' ? ' lit' : '') }, h('span', { class: 't num' }, clock(r.at % 864e5).slice(0, 5)), button('c', () => choose(r.city), name(r.city)), h('p', {}, text));
}
function cardOf(id) {
  shownCard = cardSign(); const held = document.activeElement?.dataset?.way;
  const c = war.cities.find(q => q.id === id), i = CITIES.findIndex(q => q.id === id), t = T.city[id], hot = war.offensive.city === id;
  const block = (cls, head, ...rest) => h('div', { class: 'part ' + cls }, h('div', { class: 'k' }, ...head), ...rest);
  $.card.replaceChildren(...[h('div', { class: 'part who' }, h('div', { class: 'side' }, T.card.side(i + 1, c.no)), seal(c.state), h('h2', { class: 'zh' + (t[0].length > 10 ? ' long' : '') }, t[0]), h('div', { class: 'sub' }, [t[1], t[2], T.arsenal[CITIES[i].fed].name].filter(Boolean).map((s, n) => h('span', {}, n ? '· ' : '', s, ' ')), hot ? h('span', {}, '· ', $.left = h('span', { class: 'num' })) : ($.left = null)), button('shut', () => choose(null), T.nav.close)),
    T.level[id] ? block('level', [h('span', { class: 'zh' }, T.level[id][0]), en(T.level[id][1]), h('small', { class: 'end' }, T.card.level)], h('p', {}, T.level[id][2])) : null,
    block('stock', [h('span', { class: 'zh' }, T.card.stock[0]), en(T.card.stock[1]), h('small', { class: 'end' }, T.card.people(c.people))], STOCK.map(s => !SERVED.includes(s) ? h('div', { class: 'st idle' }, h('b', {}, T.unit[s][0], h('small', {}, T.unit[s][1])), h('i'), h('span', {}, T.entry.idle)) : h('div', { class: 'st' }, h('b', {}, T.unit[s][0], h('small', {}, T.unit[s][1])), h('div', { class: 'bar' + (c.stock[s] < 30 ? ' low' : '') }, h('i', { style: `width:${c.stock[s]}%` })), h('span', { class: 'num' + (c.stock[s] < 30 ? ' alarm' : '') }, String(c.stock[s]))))),
    block('fronts', pair(T.card.fronts), h('div', { class: 'fr' }, c.fronts.map((f, n) => h('div', { class: f.state }, h('b', {}, T.fronts[id][n]), h('span', { class: 'num' }, String(f.hold)), ' ', T.card.state[f.state]))))].filter(Boolean));
  const link = c.open ? play(id) : null, calm = !war.offensive.city;                          // one solid block of lamp colour on the page: 守城 here if this is the city under attack or none is, otherwise 前往 in the bar below
  const way = (kind, note, href) => { const kids = [h('span', { class: 'zh' }, T.entry[kind][0]), h('span', { class: 'say' }, en(T.entry[kind][1]), h('b', {}, note))]; return kind === 'forge' ? h('a', { class: 'btn work', 'data-way': kind, href, onclick: () => keep('ls.lang', lang) }, ...kids) : kind === 'front' ? h('button', { type: 'button', class: 'btn later', 'data-way': kind, onclick: () => explain(kind) }, ...kids) : href ? h('a', { class: 'btn on' + (hot || calm ? ' solid' : ''), 'data-way': kind, href }, ...kids) : h('button', { type: 'button', class: 'btn closed', 'data-way': kind, disabled: true }, ...kids); };
  $.entry.replaceChildren(h('div', { class: 'for' }, T.entry.chosen, h('b', {}, `${c.no} ${t[0]}`), T.entry.note(hot)),
    h('div', { class: 'btns' }, way('defend', link ? T.level[id][0] : T.entry.closed, link), way('front', T.seal.building[1]), way('forge', T.entry.works, works(id))));
  if (held) $.entry.querySelector(`[data-way=${held}]`)?.focus({ preventScroll: true }); trim();
}
/** On a phone held on its side the card is cut under a whole line, never through one (ART-128); two short strokes at its foot say that there is more, until the end is reached. */
function trim() {
  const c = $.card, end = () => c.classList.toggle('end', c.scrollTop + c.clientHeight > c.scrollHeight - 3); c.style.maxHeight = ''; if (!low.matches || c.hidden) return; const FOOT = 20, room = c.clientHeight - FOOT, top = c.getBoundingClientRect().top - c.scrollTop;
  if (c.scrollHeight > c.clientHeight + 1) { const rows = [...c.querySelectorAll('.part > *')].map(e => e.getBoundingClientRect().bottom - top + 4).filter(b => b <= room); if (rows.length) c.style.maxHeight = Math.ceil(Math.max(...rows)) + FOOT + 'px'; } c.onscroll = end; end();
}
function explain(kind) {
  brief?.remove(); brief = null; if (!kind) return; const back = document.activeElement, [a, b, lines] = T.brief[kind], shut = () => { explain(null); back?.isConnected && back.focus?.(); };
  const say = s => h('p', {}, lang === 'zh' ? after(s, '，。：').map(b => h('span', {}, b)) : s);                                   // Chinese breaks at the stops, never inside a word
  brief = h('div', { class: 'veil', onclick: e => { if (e.target === brief) shut(); } }, h('div', { class: 'brief', role: 'dialog', 'aria-modal': 'true', 'aria-label': a }, seal('building'), h('h2', { class: 'zh' }, a), en(b), ...lines.map(say), button('pick', shut, T.nav.close))); page.append(brief); brief.querySelector('.pick').focus({ preventScroll: true });
}

// ---------------------------------------------------------------- opening, sign-on, arsenal, archive
/** The cover behind the last screen of the opening (portal-v1.md 2.1): one file for each device, chosen once. It is asked for after the page has loaded, while the four lines run; until it is there, or if it never comes, the same words stand on black. */
let cover = null; const upright = window.matchMedia('(orientation: portrait)');
function picture() {
  if (cover) return cover; const big = !window.matchMedia('(pointer: coarse)').matches && innerWidth * devicePixelRatio > 2000, img = h('img', { alt: '', fetchpriority: 'low' }), box = cover = h('div', { class: 'cover' + (upright.matches ? ' tall' : ''), 'aria-hidden': 'true' }, img);
  img.src = `assets/cover-v2-${upright.matches ? 'tall-1080x1620' : big ? 'wide-2560' : 'wide-1920'}.webp`; img.decode().then(() => { box.dataset.here = '1'; uncover(); }, () => { box.remove(); if (cover === box) cover = null; }); return box;
}
/** Fades it in once it is both decoded and on the page. Built again with the class already on (another language), it simply stands there. */
function uncover() { if (cover?.dataset.here && cover.isConnected) { void cover.offsetWidth; cover.classList.add('on'); } }
const later = f => (document.readyState === 'complete' ? f() : addEventListener('load', () => setTimeout(f), { once: true }));
function intro() {
  const last = opening >= T.intro.lines.length, next = () => showLine(opening + 1), way = keep('ls.intro') ? h('div', { class: 'ways' }, button('pick big', () => go('globe'), T.intro.enter)) : [h('div', { class: 'ways' }, toBlock('pick big', T.train.go), button('look', () => { keep('ls.intro', '1'); go('globe'); }, T.intro.look)), h('p', { class: 'after' }, T.train.line)]; if (!last) { cover?.classList.remove('on'); later(picture); }      // the first time (GD-026) the way on is into Block 8, with nothing to fill in; the portal is one quiet line beside it, and whoever takes either is not asked again
  return h('section', { id: 'intro', class: 'screen' + (last ? ' last' : ''), onclick: last ? undefined : next }, last ? [picture(), h('div', { class: 'code en' }, T.intro.code), languages(), h('div', { class: 'name' }, h('h1', { class: 'zh' }, T.title), en(T.latin, 'latin'), h('p', { class: 'zh' }, T.sub), h('div', { class: 'night en' }, T.day(war.day).join(' ').trim()), way)]
    : [h('div', { class: 'code en' }, T.intro.code), h('div', { class: 'say' }, h('div', { class: 'line' }, T.intro.lines[opening]), lang === 'zh' ? h('div', { class: 'gloss en' }, INTRO_EN[opening].replace(/\n/g, ' ')) : null), h('button', { type: 'button', class: 'skip en', onclick: e => { e.stopPropagation(); showLine(99); } }, T.intro.skip), h('div', { class: 'prog', 'aria-hidden': 'true' }, T.intro.lines.map((_, i) => h('i', { class: i <= opening ? 'on' : '' })))]);
}
function showLine(n) { opening = Math.min(n, T.intro.lines.length); clearTimeout(openTimer); if (opening < T.intro.lines.length && !time.held) openTimer = setTimeout(() => screen === 'intro' && showLine(opening + 1), LINE_MS); show(); }

/** The three federations side by side: flag, name, its cities' lamps, the outlines of the same three machines, and the one line in which its rules differ. On a phone held upright the three buttons are a row of tabs, and only the chosen one is open under them (portal.css). */
const columns = (picked, pick) => h('div', { class: 'arsenal' }, ARMS.map(k => { const a = T.arsenal[k], on = picked === k; return h('div', { class: 'ar' + (on ? ' sel' : ''), 'data-arsenal': k },
  h('div', { class: 'head' }, banner(k, 'big'), h('div', { class: 'about' }, h('h3', {}, a.name), en(a.en), lampRow(false, 'own', k))),
  h('div', { class: 'shapes', 'aria-hidden': 'true' }, ['anvil', 'owl', 'rain'].map(u => h('span', {}, h('i', { style: `-webkit-mask-image:url(${SHAPES[`${u}.${k}`]});mask-image:url(${SHAPES[`${u}.${k}`]})` }), h('small', {}, T.unit[u][0])))),
  h('div', { class: 'edge' }, h('b', { class: 'zh' }, a.line), h('small', { class: 'trial' }, T.arsenal.trial), h('p', {}, a.rule)),
  h('button', { type: 'button', class: 'pick', 'aria-pressed': String(on), onclick: () => pick(k) }, h('span', { class: 'tab' }, fed(k)), h('span', { class: 'word' }, on ? T.arsenal.picked : T.arsenal.pick))); }));
const sheet = (id, title, latin, body) => h('section', { id, class: 'screen sheet' }, h('header', { class: 'top' }, button('back', () => go('globe'), T.nav.back), h('div', { class: 'brand' }, h('span', { class: 'zh' }, title), en(latin)), h('span', { class: 'grow' }), languages()), h('div', { class: 'scroll', tabindex: '-1' }, body), id === 'archive' ? h('div', { class: 'demo' }, T.demo) : null);
function login() {
  const field = h('input', { id: 'nick', maxlength: '12', autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: T.unnamed, 'aria-label': T.login.name, oninput: e => { draft.name = e.target.value; }, onkeydown: e => { if (e.key === 'Enter' && !e.isComposing) save(); } }); field.value = draft.name;
  const save = () => { me = { name: draft.name.trim(), arsenal: draft.arsenal }; keep('ls.name', me.name); keep('ls.arsenal', me.arsenal); go('globe'); };
  return sheet('login', T.login.head, '', [h('div', { class: 'sign' }, h('label', {}, h('span', { class: 'zh' }, T.login.name), field), h('span', { class: 'zh ask' }, T.login.pick), h('span', { class: 'ask2' }, T.arsenal.note)), columns(draft.arsenal, k => { draft.arsenal = k; show(true); }), h('div', { class: 'foot' }, h('p', { class: 'note' }, stores() ? T.login.note : T.login.shut), button('pick big', save, T.login.save))]);
}
/** The showrooms: script and models come when somebody opens one (a script tag, so it works from a double click too), not with the first page. */
let late = 0; const LATE = { page: () => page, show: () => show(true), h, button, en, sheet, go, fed, shapes: SHAPES, words: () => [lang, T], arsenal: k => { if (k) { me.arsenal = draft.arsenal = k; keep('ls.arsenal', k); } return me.arsenal; }, seen: () => keep('ls.seen'), ask: k => Q.get(k), held: () => time.held };
const room = id => () => { if (globalThis.LSDOSSIER) return LSDOSSIER.room(id, LATE); if (!late) { late = 1; const back = () => LATE.show(); document.body.append(h('script', { src: 'portal-dossier.js', onload: back, onerror: () => { late = -1; back(); } })); }
  return sheet(id, T.nav[id], '', h('div', { class: 'late', role: 'status' }, h('p', {}, T.late[late < 0 ? 1 : 0]), late < 0 ? button('pick', () => { late = 0; show(true); }, T.late[2]) : null)); };
function archive() {
  const A = T.archive, jump = id => () => page.querySelector('#' + id).scrollIntoView({ block: 'start' }), lit = l => h('div', { class: 'lit' }, l.map(s => h('p', {}, s)));
  const chapters = A.chapters.map((c, i) => h('article', { class: 'chap', id: 'ch' + (i + 1) }, h('div', { class: 'no', 'aria-hidden': 'true' }, A.numeral(i + 1)), h('div', { class: 'yr en' }, c.y), h('h2', { class: 'zh' }, c.t), c.p.map(p => h('p', {}, p)), c.lamps ? lampRow(false, 'wide') : null, c.lit ? lit(c.lit) : null));
  const table = (cols, rows, cls) => h('div', { class: 'table ' + cls, role: 'table' }, cols ? h('div', { class: 'tr th', role: 'row' }, h('span', { role: 'columnheader' }), cols.map(c => h('span', { role: 'columnheader' }, c))) : null, rows.map(r => h('div', { class: 'tr', role: 'row' }, h('b', { role: 'rowheader' }, r[0]), r.slice(1).map((c, i) => h('span', { role: 'cell', 'data-col': cols?.[i] }, c)))));
  const book = h('div', { class: 'book' }, chapters, h('div', { class: 'elsewhere' }, h('p', {}, A.foes.line), button('pick', () => go('foes'), A.foes.go)),
    h('article', { class: 'chap list', id: 'six' }, h('div', { class: 'yr en' }, A.cities.en), h('h2', { class: 'zh' }, A.cities.head), table(A.cities.cols, CITIES.map(c => [h('span', {}, h('i', {}, c.no), name(c.id), h('small', {}, T.city[c.id][2])), ...A.cities.rows[c.id], T.arsenal[c.fed].name]), 'c4')),
    h('article', { class: 'chap list says', id: 'words' }, h('div', { class: 'yr en' }, A.sayings.en), h('h2', { class: 'zh' }, A.sayings.head), A.sayings.rows.map(s => h('p', { class: 'zh' }, s)), button('pick', () => { opening = 0; go('intro'); }, A.replay)));
  const link = (id, a, b) => button('', jump(id), h('i', {}, a), b), index = h('nav', { class: 'index' }, A.chapters.map((c, i) => link('ch' + (i + 1), A.numeral(i + 1), c.t)), h('hr'), link('six', '', A.cities.head), link('words', '', A.sayings.head), h('hr'), button('', () => { opening = 0; go('intro'); }, h('i'), A.replay));
  return sheet('archive', A.head, A.en, [index, book]);
}

// ---------------------------------------------------------------- moving between them
const SCREENS = { intro, login, globe: home, arsenal: room('arsenal'), foes: room('foes'), archive };
/** Builds the current screen again. still: keep the scroll position and skip the fade (the same screen, something on it changed). */
function show(still = false) {
  const top = still ? page.querySelector('.scroll')?.scrollTop ?? 0 : 0; explain(null); for (const k in $) delete $[k]; const next = SCREENS[screen](); if (!still && screen !== 'intro') next.classList.add('fresh');
  if (screen !== 'arsenal' && screen !== 'foes') globalThis.LSDOSSIER?.leave(); labels.hidden = screen !== 'globe'; document.body.dataset.screen = screen; page.replaceChildren(next); if (screen === 'globe') { page.append(labels); shownWar = ''; refresh(); pickView(); } else if (top) next.querySelector('.scroll').scrollTop = top; lampsNow(); uncover(); if (screen === 'globe') { measure(); if (time.held) paint(true); } wake();
}
function go(to) { if (!SCREENS[to]) return; screen = to; clearTimeout(openTimer); if (to !== 'globe') { city = null; globe.choose(null); } if (to === 'intro') showLine(opening); else show(); }
function choose(id) { if (screen !== 'globe') return; city = id && CITIES.some(c => c.id === id) ? id : null; explain(null); globe.choose(city); globe.war(war); pickView(); measure(); if (time.held) paint(true); }
function pickView() { $.card.hidden = $.entry.hidden = !city; page.querySelector('#home').classList.toggle('chosen', !!city); labels.classList.toggle('chosen', !!city); if (city) cardOf(city); page.querySelector('.panel').scrollTop = 0; tick(); }
function setLang(l) { lang = l; keep('ls.lang', l); T = TEXT[l]; document.documentElement.lang = T.html; document.title = T.page; const typed = draft.name; buildLabels(); show(true); draft.name = typed; }

// ---------------------------------------------------------------- numbers
let under = null, shownWar = '', shownCard = ''; const cardSign = () => JSON.stringify([city, war.offensive.city === city, me.arsenal, lang, war.cities.find(c => c.id === city)]);
const lampsNow = () => { for (const e of page.querySelectorAll('[data-lamp]')) { const c = war.cities.find(q => q.id === e.dataset.lamp); e.classList.toggle('hot', war.offensive.city === c.id && c.state !== 'fallen'); e.classList.toggle('out', c.state === 'fallen'); } };
/** Once a second: the war, then only the words that changed. */
function refresh() {
  war = warAt(time.now()); if (under) war = { ...war, offensive: { ...war.offensive, city: under } }; globe.war(war); if (screen !== 'globe') return; const s = war;
  put($.day, String(s.day)); put($.stamp, `${YEAR} · ${clock(s.now % 864e5)} ${T.utc}`); put($.issue, T.feed.no(s.day));
  put($.relit, num(s.relit.n)); put($.today, T.relit[2](s.relit.today)); rich($.lit, [T.relit[3](s.contested)]);
  const sign = [s.reports[0].id, s.day, s.relit.n].join('|'); if (sign !== $.feed.dataset.is) { $.feed.dataset.is = sign; const ends = [bulletin({ kind: 'relit', ...s.relit }), h('div', { class: 'it it0' }, h('span', { class: 't num' }, '00:00'), h('span', { class: 'c' }, T.report.covenant), h('p', {}, T.report.tally(s.day)))]; if (s.relit.at < s.midnight) ends.reverse(); $.feed.replaceChildren(...s.reports.map(bulletin), ...ends); }          // the last two lines stay: the block that came back and the number of the night, the later one first
  const on = !!s.offensive.city, root = page.querySelector('#home'); if (on) put($.target, `${no(s.offensive.city)} ${name(s.offensive.city)}`); else put($.past, T.offensive.last(name(s.offensive.last), `${clock(s.offensive.end % 864e5).slice(0, 5)} ${T.utc}`)); if (root.classList.contains('war') !== on) { root.classList.toggle('war', on); measure(); }
  const now = JSON.stringify([s.offensive.city, s.cities]); if (now !== shownWar) { shownWar = now; lampsNow(); labelsNow(); } if (city && cardSign() !== shownCard) cardOf(city); tick();
}
function tick() { const left = clock(war.offensive.end - war.now), at = war.offensive.city; if ($.count) put($.count, left); if ($.go) { const open = !!at && CITIES.find(c => c.id === at).open; $.go.hidden = !open || city === at; $.closed.hidden = open; } if ($.left) put($.left, T.card.left(left)); }

// ---------------------------------------------------------------- names on the globe
const labels = h('div', { id: 'labels' }), SIDE = { shanghai: [36, 34, 1], tokyo: [38, -18, 1], newyork: [-38, -22, -1], paris: [-22, 62, -1], london: [-52, -14, -1], moscow: [20, -50, 1] }; let tags = [];
function buildLabels() {
  tags = CITIES.map(c => { const [x, y, s] = SIDE[c.id], n = Math.hypot(x, y), svg = `<svg viewBox="-80 -80 160 160"><polyline points="${x / n * 12},${y / n * 12} ${x},${y} ${x + s * 14},${y}"/></svg>`, e = h('div', { class: 'tag ' + (s > 0 ? 'right' : 'left'), 'data-tag': c.id, style: `--x:${x + s * 14};--y:${y}` }), t = T.city[c.id], word = h('small', { class: 'en' });
    e.innerHTML = svg; e.append(button('', () => choose(c.id), h('span', { class: 'row' }, h('span', { class: 'zh' }, t[0]), h('i', {}, c.no)), word)); labels.append(e); return { e, word, latin: t[1], shown: true, reach: 0, up: 0, y, out: Math.max(0, x * s) + 14 }; });
  labels.replaceChildren(...tags.map(t => t.e)); if (war) labelsNow();
}
const labelsNow = () => tags.forEach((t, i) => { const c = war.cities[i]; put(t.word, [t.latin, T.seal[c.state][1]].filter(Boolean).join(' · ')); t.word.classList.toggle('alarm', c.state !== 'held'); t.e.classList.toggle('hot', war.offensive.city === c.id); });
let where = '', near = false;
function moved(spots, centre) {
  if (screen !== 'globe') return; spots.forEach((p, i) => { const t = tags[i], left = t.e.classList.contains('left'), on = p.z > 0.05 && p.x > view.left + (left ? t.reach : 0) && p.x < view.right - (left ? 0 : t.reach) && p.y - t.up > view.top && p.y < view.bottom; if (on !== t.shown) { t.shown = on; t.e.classList.toggle('off', !on); } if (on) t.e.style.transform = `translate(${p.x.toFixed(2)}px,${(p.y + view.y).toFixed(2)}px)`; });
  const close = centre.zoom > 1.12; if (close !== near) { near = close; page.querySelector('#home')?.classList.toggle('close', near); } const lat = Math.round(Math.abs(centre.lat)), lon = Math.round(Math.abs(centre.lon)), say = `${centre.lat < 0 ? 'S' : 'N'} ${String(lat).padStart(2, '0')}°  ${centre.lon < 0 ? 'W' : 'E'} ${String(lon).padStart(3, '0')}°`; if (say !== where || $.coord.textContent === '') { where = say; put($.coord, say); }
}

// ---------------------------------------------------------------- layout and frames
const globe = createGlobe(canvas, { pick: choose, moved, lost: gone => { if ($.nogl) $.nogl.hidden = !gone; } }), view = { w: 0, h: 0, y: 0, left: 0, right: 0, top: 0, bottom: 0 }, phone = matchMedia('(max-width: 700px), (max-width: 899px) and (orientation: portrait)'), low = matchMedia('(min-width: 701px) and (max-height: 560px)');
let sized = '';
/** Where the globe stands. Reads the page once, only when something about its size changed. */
function measure() {
  document.documentElement.style.setProperty('--cell', 14 / (devicePixelRatio || 1) + 'px');
  const W = innerWidth, H = innerHeight, small = phone.matches, u = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16, stage = page.querySelector('.stage'), sign = [W, H, u, small, !!city, lang, devicePixelRatio, screen === 'globe', !!war?.offensive.city].join(); if (sign === sized) return; sized = sign; let box;
  if (small) { const b = stage ? stage.getBoundingClientRect() : { top: 96, height: Math.min(W, H * 0.44) }, r = Math.min(W * 0.355, b.height * 0.41); canvas.style.top = b.top + 'px'; box = { w: W, h: Math.round(b.height), cx: W / 2 - 9, cy: b.height * 0.5, r }; box.near = { cx: W / 2, cy: b.height * 0.62 }; view.left = 0; view.right = W; view.y = b.top; view.top = 6; view.bottom = b.height - 6; }
  else { const tall = (s, d) => page.querySelector(s)?.getBoundingClientRect().height || d, bar = tall('.top', Math.max(44, 64 * u)), foot = tall('.alert', Math.max(44, 56 * u)), room = H - bar - foot, r = Math.min(326 * u, room / 2 - 52 * u); canvas.style.top = '0px'; box = { w: W, h: H, cx: W / 2, cy: bar + room / 2 - 8 * u, r }; box.near = { cx: W / 2 - 55 * u, cy: bar + room * 0.44 }; const l = page.querySelector('.stats')?.getBoundingClientRect(), r2 = page.querySelector(city ? '.card' : '.feed')?.getBoundingClientRect(); view.left = l?.right ?? 0; view.right = r2?.left ?? W; view.y = 0; view.top = bar + 10; view.bottom = H - foot - 20; }
  for (const t of tags) t.reach = t.out * u * (small ? 0.5 : 1) + (t.e.lastChild.offsetWidth || 0), t.up = small ? Math.max(0, 14 - t.y * u * 0.5) : 0; canvas.style.height = box.h + 'px'; view.w = W; view.h = H; for (const [k, v] of [['x', box.cx], ['y', view.y + box.cy], ['r', box.r]]) document.documentElement.style.setProperty('--globe-' + k, v.toFixed(0) + 'px'); globe.layout(box, Math.min(2, devicePixelRatio || 1)); if (time.held) paint(true);
}
let raf = 0, last = 0, frames = 0;
const awake = () => screen === 'globe' && !document.hidden && !time.held;
function paint(jump) { if (jump) globe.settle(); globe.frame(time.now(), 0); frames++; }
function loop(t) { raf = 0; if (!awake()) { last = 0; return; } raf = requestAnimationFrame(loop); globe.frame(time.now(), last ? Math.min(0.1, (t - last) / 1000) : 0.016); last = t; frames++; }
function wake() { if (awake() && !raf) { last = 0; raf = requestAnimationFrame(loop); } }
addEventListener('pageshow', e => { if (!e.persisted) return; const l = keep('ls.lang'); if (TEXT[l] && l !== lang) setLang(l); if (screen === 'globe') show(true); else if (screen === 'intro' && keep('ls.intro')) go('globe'); });          // back from the game or the works: the training plate or the language has changed, and the opening is over
document.addEventListener('visibilitychange', () => { if (!document.hidden) { refresh(); wake(); } });
let beat = 0; const beatOn = () => { clearTimeout(beat); if (time.held) return; beat = setTimeout(() => { if (!document.hidden) refresh(); beatOn(); }, 1000 - (time.now() % 1000) + 4); };   // on the second
addEventListener('resize', () => { measure(); if (city && $.card) trim(); if (!awake()) paint(true); }); phone.addEventListener('change', () => { sized = ''; measure(); });

addEventListener('keydown', e => {
  if (screen === 'intro') { if ([' ', 'Enter', 'ArrowRight'].includes(e.key) && opening < T.intro.lines.length && !e.target.closest?.('.skip')) { e.preventDefault(); if (!e.repeat) showLine(opening + 1); } else if (e.key === 'Escape') showLine(99); return; }
  if (e.key !== 'Escape') return; if (brief) explain(null); else if (screen === 'globe') choose(null); else go('globe');
});
for (const k of ['gesturestart', 'gesturechange', 'dblclick']) document.addEventListener(k, e => { if (k !== 'dblclick' || !e.target.closest?.('input, .book')) e.preventDefault(); }, { passive: false });     // no page zoom on Safari

// ---------------------------------------------------------------- start: words first, then the globe
document.documentElement.lang = T.html; document.title = T.page; war = warAt(time.now()); buildLabels(); screen = keep('ls.intro') ? 'globe' : 'intro'; if (screen === 'intro') showLine(0); else show();
measure(); globe.war(war); refresh(); beatOn(); requestAnimationFrame(() => { paint(true); wake(); window.__ready = true; });

globalThis.LS3 = { WebGLRenderer };                                                         // the showrooms (src/portal/dossier) draw with the same renderer instead of bringing a second one
window.__portal = {
  hold(on = true) { time.at = time.now(); time.held = !!on; document.body.classList.toggle('held', time.held); clearTimeout(openTimer); if (time.held) { refresh(); paint(true); } else { time.shift = time.at - Date.now(); beatOn(); wake(); if (screen === 'intro') showLine(opening); } },
  setTime(ms) { if (time.held) time.at = ms; else time.shift = ms - Date.now(); refresh(); paint(true); }, select(id) { if (screen !== 'globe') go('globe'); choose(id ?? null); }, go, lang: setLang,
  besiege(id) { under = id; refresh(); paint(true); },                                       // for pictures and tests: the offensive goes for this city (null: as the clock has it)
  info: () => ({ screen, lang, city, held: time.held, now: time.now(), frames, arsenal: me.arsenal, ...globe.info(), day: war.day, offensive: war.offensive.city, serif: FONT.serif, lost: globe.lost }),
};
