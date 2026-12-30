// The two showrooms: 军械 (our six classes in three arsenals) and 档案收录 (the enemy). One layout, two rooms. Loaded when one of them is first opened (src/portal/main.js, "late"), as one script; each model is a script of its own.
// The rest of the page hands over its tools (k: h, button, sheet, …). What stands where is in dossier.css, words in text.js, numbers in numbers.js, the floor in stage.js.
import CSS from 'dossier.css'; import SHAPES from './shapes.json'; import { WORDS } from './text.js'; import { OURS, THEIRS, CLASSES, classOf, TWO, listed, paired, unit, foe } from './numbers.js'; import { MODELS } from './files.js'; import { createStage } from './stage.js'; import { FINE, fetchFine } from './fine.js'; import { read, fromAddress, LIT, FULL } from './seen.js'; import { FAMILY } from './family.js'; import { ZOOM_CSS } from './zoom.js'; import { RULER_CSS } from './ruler.js';

document.head.append(Object.assign(document.createElement('style'), { textContent: CSS + ZOOM_CSS + RULER_CSS }));
const ARMS = ['cn', 'us', 'ru'], at = { arsenal: 'anvil', family: false, sys: null, foes: 'walker', town: 'shanghai' }, coming = new Map(), $ = {}; let k = null, side = '', stage = null, dead = false, canvas = null, watch = null, near = null, shown = '';
const two = n => String(n).padStart(2, '0'), put = (e, ...kids) => e.replaceChildren(...kids.flat(9).filter(x => x !== null && x !== undefined && x !== false && x !== ''));

/** How much of the enemy is on file: 0 not met, 1 lit once, 2 helped to bring down (seen.js). Read again at every step, so a battle in another tab shows. */
let file = read(null); const reread = () => { const q = k.ask('seen'); file = read(q === null ? k.seen() : fromAddress(q)); }, idOf = (kind, town = at.town) => (paired(kind) ? `${kind}.${town}` : kind), known = (kind, town) => file.level(idOf(kind, town));
/** Of a beast that two cities have, the city to show: the one that is chosen, unless only the other has it on file. */
const townOf = kind => (paired(kind) && !known(kind) ? TWO.find(t => known(kind, t)) : null) ?? at.town;
/** One script tag per model; resolves true when it is there. */
const fetchModel = id => coming.get(id) ?? (coming.set(id, new Promise(done => { const s = document.createElement('script'); s.src = `portal-models/${id}.js`; s.onload = () => done(true); s.onerror = () => { s.remove(); coming.delete(id); done(false); }; document.body.append(s); })), coming.get(id));

/** The family picture (C-298): its file, when this federation has one that came; and is it what we are looking at. Without one there is no button for it and the room is as it was. */
const absent = new Set(), portrait = () => (side === 'arsenal' && !absent.has(at.sys) && FAMILY[at.sys] ? `assets/${FAMILY[at.sys]}` : null), posed = () => at.family && !!portrait();

/** What is on show: its model, words and numbers, the same shape for both rooms. */
function subject() {
  const [lang, T] = k.words(), W = WORDS[lang], { h, en } = k, N = W.num, fmt = n => n.toLocaleString('en-US'), bar = (name, b) => ({ name: W.bars[name], k: b.k, say: W.said[name](b, at[side]) });
  if (posed()) return { small: [T.nav.arsenal], name: T.arsenal[at.sys].name, two: true, code: W.family, line: W.familyLine, id: null, bars: [], nums: [], trait: null };
  if (side === 'arsenal') {
    const kind = at.arsenal, id = `${kind}.${at.sys}`, head = { small: [T.nav.arsenal, lang === 'zh' ? en(ENGLISH[kind]) : null, W.class[kind]], name: T.unit[kind][0], code: `${T.unit[kind][0]} · ${W.pattern[at.sys]}`, line: W.line[kind] };          // the name we call it by is the title, always one size; the story of this one is only told under 设定
    if (!listed(kind)) return { ...head, id: null, empty: W.emptyLine, bars: ['fire', 'guard', 'move'].map(b => ({ name: W.bars[b], k: 0, say: '—' })), nums: ['range', 'ammo', 'crew', 'price'].map(n => [N[n][0], '—']), trait: [W.trait, W.empty, W.emptyNote] };
    const U = unit(kind), [does, how] = W.does[kind](U);
    return { ...head, id, marks: W.marks[id], bars: ['fire', 'guard', 'move'].map(b => bar(b, U.bars[b])), nums: [
      [N.range[0], fmt(U.range), N.range[1], U.least ? W.sub.least(U.least) : U.pierce ? W.sub.clear(U.pierce) : ''], [N.ammo[0], fmt(U.ammo), N.ammo[1], kind === 'wick' ? W.sub.rifle : W.sub.shot(U.period)],
      kind === 'wick' ? [N.men[0], U.crew, N.men[1], W.sub.most(U.most, T.unit[kind][2])] : [N.crew[0], U.crew, N.crew[1], W.sub.board], [N.price[0], fmt(U.price), N.price[1], U.price ? W.sub.most(U.most, T.unit[kind][2]) : W.sub.free]],
      trait: [W.trait, does, how, W.weak[kind](U)], tale: W.tales[id] };
  }
  const kind = at.foes, F = W.foe[kind], pair = paired(kind), n = foe(kind, pair ? at.town : undefined), id = idOf(kind), level = known(kind), [group, mates] = classOf(kind), small = [W.kinds[group], W.no(two(mates.indexOf(kind) + 1), two(mates.length))];
  const names = n.where?.map(w => W.towns[w]).join(lang === 'zh' ? '、' : ', ') ?? null, where = [N.where[0], h('span', { class: 'zh' }, names ?? W.every), '', ''], also = typeof F.also === 'object' ? F.also[at.town] : F.also ?? '';
  if (!level) return { small, name: W.blank, id: null, line: W.blankLine, bars: [], nums: [], trait: null, rumour: [W.rumour(names), W.toLit] };                  // not met: an empty floor and a rumour, nothing that gives it away
  if (level === LIT) return { small: [...small, W.half], name: F.name, code: also, line: F.line, id, dark: true, bars: ['harm', 'tough', 'speed'].map(b => ({ name: W.bars[b], k: 0, say: W.unknown })), nums: [...['n', 'speed', 'wave'].map(x => [N[x][0], '—']), where], trait: [W.next, null, W.toFull] };
  return { small, name: F.name, code: also, line: F.line, id, marks: W.marks[id], bars: ['harm', 'tough', 'speed'].map(b => bar(b, n.bars[b])), nums: [
    [N.n[0], fmt(n.n), '', typeof F.unit === 'function' ? F.unit(n) : F.unit], [N.speed[0], n.speed, N.speed[1], ''], [N.wave[0], lang === 'zh' ? [h('small', {}, '第'), n.wave] : [h('small', {}, 'Wave'), n.wave], lang === 'zh' ? (n.after ? W.after : N.wave[1]) : (n.after ? W.after : ''), ''],
    where], trait: [W.counter, null, F.do(n)] };
}

/* ---------- the page ---------- */
function room(id, hands) {
  k = hands; side = id; at.sys ??= k.arsenal(); absent.clear(); reread(); at.town = townOf(at.foes); const { h, button, sheet, go } = k, [, T] = k.words(), other = id === 'arsenal' ? 'foes' : 'arsenal';
  if (!canvas) { canvas = h('canvas', { tabindex: '0', role: 'img' }); try { stage = createStage(canvas, { marks: lines, words: standing, lost: gone => { dead = gone; if ($.lost) sorry(gone); } }); } catch (e) { console.info(e); dead = true; } }
  const W = WORDS[k.words()[0]], root = sheet(id, T.nav[id], '', [
    $.view = h('div', { class: 'view' }, canvas, $.big = h('img', { class: 'fam', hidden: true, decoding: 'async' }), $.lines = h('div', { class: 'marks', 'aria-hidden': 'true' }), stage?.ruler.el, stage?.lens.el, $.lost = h('div', { class: 'gonepic', hidden: true })), $.free = h('div', { class: 'free' }, $.none = h('div', { class: 'none' })),
    h('div', { class: 'lside' }, $.id = h('div', { class: 'id' }), $.bars = h('div', { class: 'bars' }), $.trait = h('div', { class: 'trait' })), h('div', { class: 'rside' }, $.nums = h('dl', { class: 'nums' }), $.set = h('div', { class: 'set' })), $.sys = h('div', { class: 'sys', role: 'group' }), $.card = h('button', { type: 'button', class: 'famcard', 'data-key': 'family', hidden: true, onclick: () => pick('family', true) }, $.thumb = h('img', { alt: '', decoding: 'async', onerror: () => { absent.add(at.sys); fill(); } }), $.said = h('span', { class: 'zh' })), $.kinds = h('div', { class: 'kinds', role: 'group' }), $.strip = h('div', { class: 'strip', role: 'group' })]);
  if (stage) { stage.lens.el.append(stage.ruler.btn); stage.lens.words(); stage.ruler.words(); } root.classList.add('room'); root.querySelector('.grow').after(h('nav', { class: 'tools' }, button('', () => go(other), T.nav[other]))); sorry(dead); fill();
  requestAnimationFrame(() => { if (!canvas.isConnected) return; watch?.disconnect(); (watch = new ResizeObserver(measure)).observe($.view); watch.observe($.free); near?.disconnect(); (near = new IntersectionObserver(l => { if (!stage) return; l.at(-1).isIntersecting && !posed() ? stage.start() : stage.stop(); })).observe(canvas); }); return root;
}
const ENGLISH = { anvil: 'Anvil', owl: 'Falcon', rain: 'Flail', wick: 'Wick', herd: 'Shepherd', mule: 'Mule' };
function pick(what, v) { at[what] = v; if (what === 'arsenal') at.family = false; reread(); if (what === 'foes') at.town = townOf(v); const key = document.activeElement?.dataset?.key; fill(); if (key) $.strip.parentNode.querySelector(`[data-key="${key}"]`)?.focus({ preventScroll: true }); }
function fill() {
  const [lang, T] = k.words(), W = WORDS[lang], { h, button, en } = k, S = subject(), ours = side === 'arsenal', all = ours ? OURS : THEIRS, sel = at[side], photo = portrait(), pose = posed();
  $.card.hidden = !photo; $.big.hidden = !pose; $.view.classList.toggle('posed', pose); $.view.parentNode.classList.toggle('hasfam', !!photo); if (photo) { if ($.thumb.getAttribute('src') !== photo) $.thumb.src = photo; $.said.textContent = W.family; $.card.classList.toggle('on', pose); $.card.setAttribute('aria-pressed', String(pose)); } else $.thumb.removeAttribute('src'); if (pose) { $.big.src = photo; $.big.alt = W.familyOf(T.arsenal[at.sys].name); } else $.big.removeAttribute('src');
  put($.id, h('div', { class: 'small' }, S.small.filter(Boolean).map(s => h('span', {}, s))), h('h2', { class: 'zh' + (S.name.length > (lang === 'zh' ? 5 : 9) ? ' long' : '') + (S.two ? ' two' : '') }, S.name), S.code ? h('div', { class: 'code2' }, h('span', { class: 'zh' }, S.code)) : null, h('p', {}, S.line));
  put($.bars, S.bars.map(b => h('div', { class: 'b' }, h('div', {}, h('span', { class: 'zh' }, b.name), h('small', {}, b.say)), h('div', { class: 'bar', role: 'img', 'aria-label': `${b.name} ${Math.round(b.k * 100)}%` }, h('i', { style: `width:${b.k * 100}%` })))));
  put($.trait, S.trait ? [h('div', { class: 'k' }, h('span', { class: 'zh' }, S.trait[0])), S.trait[1] ? h('h3', { class: 'zh' }, S.trait[1]) : null, S.trait.slice(2).filter(Boolean).map(s => h('p', {}, s))] : null, S.tale ? h('div', { class: 'tale' }, h('b', {}, W.tale), h('p', {}, S.tale, ' ', h('small', {}, W.taleNote))) : null);
  put($.nums, S.nums.map(([name, v, u, sub]) => h('div', {}, h('dt', {}, name), h('dd', {}, h('span', { class: 'num' }, v), u ? h('small', {}, u) : null), sub ? h('dd', { class: 'sub' }, sub) : null)));
  // which arsenal, or which city's: three or two tabs over the strip
  $.sys.setAttribute('aria-label', ours ? W.sys : W.pickTown); const tab = (key, on, click, ...kids) => h('button', { type: 'button', class: on ? 'on' : '', 'data-key': key, 'aria-pressed': String(on), onclick: click }, ...kids);
  put($.sys, ours ? ARMS.map(a => tab(a, at.sys === a, () => pick('sys', a), k.fed(a))) : paired(sel) ? TWO.map(t => tab(t, at.town === t, () => pick('town', t), h('span', {}, W.towns[t]), h('small', {}, known(sel, t) ? W.foe[sel].also[t] : W.rumoured))) : null);
  const mine = k.arsenal() === at.sys, A = T.arsenal[at.sys]; put($.set, ours ? [h('button', { type: 'button', class: 'pick' + (mine ? ' mine' : ' go2'), 'data-key': 'set', 'aria-pressed': String(mine), onclick: () => { k.arsenal(at.sys); pick('sys', at.sys); } }, mine ? T.arsenal.picked : T.arsenal.pick), h('div', { class: 'edge' }, h('b', { class: 'zh' }, A.line), h('small', { class: 'trial' }, T.arsenal.trial), h('p', {}, A.rule))] : tally(W, h));
  // theirs: the six classes over the strip, each as wide as what stands under it; a class nobody has seen is one broken grey cell and cannot be pressed
  const wide = l => `grid-column:span ${Math.max(1, l.length)}`; $.kinds.setAttribute('aria-label', W.pickKind); put($.kinds, ours ? null : CLASSES.map(([c, l]) => (l.length ? tab(c, l.includes(sel), () => pick('foes', l[0]), h('span', { class: 'zh' }, W.kinds[c])) : h('span', { class: 'gone' }, h('span', { class: 'zh' }, W.kinds[c]), h('small', {}, W.unseen))))); if (!ours) [...$.kinds.children].forEach((e, i) => { e.style.cssText = wide(CLASSES[i][1]); });
  $.strip.setAttribute('aria-label', ours ? W.pickClass : W.pickFoe); $.strip.parentNode.style.setProperty('--n', ours ? all.length : CLASSES.reduce((n, [, l]) => n + Math.max(1, l.length), 0));
  const item = kind => { const on = kind === sel && !pose, town = ours || on ? at.town : townOf(kind), level = ours ? FULL : known(kind, town), off = ours ? !listed(kind) : !level, id = ours ? `${kind}.${at.sys}` : idOf(kind, town), art = (ours ? !off : level) ? SHAPES[id] ?? k.shapes[id] : null; return h('button', { type: 'button', class: (on ? 'on' : '') + (off ? ' off' : '') + (level === LIT ? ' half' : ''), 'data-key': kind, 'aria-pressed': String(on), onclick: () => pick(side, kind) },
    h('i', { style: art ? `-webkit-mask-image:url(${art});mask-image:url(${art})` : '', class: art ? '' : 'nil' }), h('span', { class: 'zh' }, ours ? T.unit[kind][0] : off ? W.blank : W.foe[kind].name), h('small', {}, ours ? (off ? W.empty : T.unit[kind][1]) : two(classOf(kind)[1].indexOf(kind) + 1))); };
  put($.strip, ours ? all.map(item) : CLASSES.map(([, l]) => (l.length ? l.map(item) : h('i', { class: 'gap', 'aria-hidden': 'true' }))));
  $.strip.querySelector('.on')?.scrollIntoView?.({ block: 'nearest', inline: 'center' });
  canvas.setAttribute('aria-label', W.model(S.name)); put($.none, S.empty ? [h('div', { class: 'seal tall' }, W.empty), h('p', {}, S.empty)] : S.rumour ? [h('div', { class: 'zh rumour' }, S.rumour[0]), h('p', {}, S.rumour[1])] : null); $.none.hidden = !S.empty && !S.rumour; $.none.classList.toggle('heard', !!S.rumour); stand(S);
}
/** How much is on file, in one line: first how many of the six classes have been confirmed at all, so that a full record never reads as if this were everything (ART-086); then the kinds this player has. A beast of two cities is two kinds. */
const tally = (W, h) => { const all = THEIRS.flatMap(kind => (paired(kind) ? TWO : [undefined]).map(t => known(kind, t))), n = all.filter(Boolean).length, ok = file.found === 'ok', [a, b] = W.found(CLASSES.filter(([, l]) => l.length).length, CLASSES.length, n, ok ? all.filter(l => l === FULL).length : undefined); return [h('p', { class: 'found' }, h('span', {}, a, ' ·'), ' ', h('span', {}, b)), ok ? null : h('p', {}, file.found === 'none' ? W.open : W.broken)]; };
/** No picture: this device cannot draw it, or (again) the file of this model did not come. The words and numbers stay either way. */
function sorry(on, again) { const [lang, T] = k.words(), W = WORDS[lang], { h, button } = k; $.lost.hidden = !on; if (on) put($.lost, again ? [h('p', {}, T.late[1]), button('pick', again, T.late[2])] : [h('span', { class: 'zh' }, W.lost), h('p', {}, W.lostLine)]); }
/** Puts the model on the floor, once its file is here. */
async function stand(S) {
  const pose = posed(), sign = shown = [S.id, side, !!S.dark, at.sys, at[side], pose].join(), { h } = k; if (!stage) return; pose ? (stage.rest(), stage.stop()) : canvas.isConnected && stage.start(); /* behind the picture nothing is drawn */ $.words = S.marks ?? [];
  put($.lines, $.words.length ? svg() : null, $.words.map((w, i) => h('div', { class: 'm', 'data-m': i }, h('span', {}, w)))); $.lines.classList.remove('on'); if (pose) return; if (!S.id) { stage.hide(side); return; }
  const better = !S.dark && S.id in FINE, up = () => { stage.show(S.id, side, !!S.dark); if (k.held()) stage.rest(); }; if (better && stage.primed(S.id)) { sorry(dead); up(); return; }
  if (better) fetchFine(S.id).then(ok => ok && shown === sign && !dead && stage.warm(S.id, side).then(() => { if (shown === sign && canvas.isConnected) { sorry(dead); up(); } })).catch(e => console.info(e));                                    // the game's own model stands there until the fine one has come (fine.js), and stays when it does not
  const got = await Promise.all(MODELS[S.id].files.map(fetchModel)); if (shown !== sign || !canvas.isConnected || better && stage.primed(S.id)) return; if (!got.every(Boolean)) { stage.hide(side); $.words = []; put($.lines); sorry(true, () => { sorry(dead); stand(S); }); return; }
  sorry(dead); up();
}
const svg = () => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.append(...$.words.flatMap(() => ['polyline', 'rect'].map(t => document.createElementNS('http://www.w3.org/2000/svg', t)))); return s; };
/** Every frame drawn: where the ends of the lines are. The words stay where they are; only the line follows. */
let box = null;
function lines(spots, plain) {
  $.lines?.classList.toggle('away', !plain);
  if (!$.lines?.isConnected || !box || spots.length !== $.words.length) return; const s = $.lines.firstChild; if (!s) return; s.setAttribute('viewBox', `0 0 ${box.w} ${box.h}`); $.lines.classList.add('on');
  spots.forEach((p, i) => { const e = $.lines.children[i + 1], L = p.side < 0, w = e.offsetWidth, x = L ? box.fx - box.fw / 2 : box.fx + box.fw / 2 - w, y = box.fy - box.fh / 2 + p.v * box.fh, ex = L ? x : x + w, ix = L ? x + w : x; e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; const b = y + e.offsetHeight + 3, line = s.children[i * 2], dot = s.children[i * 2 + 1], dim = p.front < -.25;
    line.setAttribute('points', `${ex.toFixed(1)},${b.toFixed(1)} ${ix.toFixed(1)},${b.toFixed(1)} ${p.x.toFixed(1)},${p.y.toFixed(1)}`); dot.setAttribute('x', (p.x - 3).toFixed(1)); dot.setAttribute('y', (p.y - 3).toFixed(1)); dot.setAttribute('width', 6); dot.setAttribute('height', 6); for (const o of [line, dot, e]) o.classList.toggle('far', dim); });
}
/** Where the words of the leader lines stand, while they are to be seen: the sizes of ruler.js keep clear of them. */
const standing = () => { if (!$.lines?.classList.contains('on') || $.lines.classList.contains('away')) return []; const v = $.view.getBoundingClientRect(); return [...$.lines.querySelectorAll('.m')].map(e => { const b = e.getBoundingClientRect(); return [b.left - v.left, b.top - v.top, b.right - v.left, b.bottom - v.top]; }); };
/** half: how far to either side of the middle the stage goes; reach: how far the model may, where the picture is much wider than high (an iPad upright) and it would be cut above and below; the words begin beyond it, and no model reaches them however it is turned (stage.js, place). */
function measure() {
  if (!canvas.isConnected || !stage) return; const v = $.view.getBoundingClientRect(), f = $.free.getBoundingClientRect(), apart = getComputedStyle($.view).position === 'absolute', pad = apart ? 0 : 10; if (!v.width || !v.height) return; const x = f.left - v.left + f.width / 2, [a, b] = [$.id.parentNode, $.nums.parentNode].map(e => e.getBoundingClientRect());
  box = apart ? { w: v.width, h: v.height, fx: x, fy: f.top - v.top + f.height / 2, fw: f.width, fh: f.height, half: Math.min(x - a.right + v.left, b.left - v.left - x) - 20 } : { w: v.width, h: v.height, fx: v.width / 2, fy: v.height / 2 + 14, fw: v.width - 2 * pad, fh: v.height - 40, half: v.width / 2, reach: Math.min(v.width / 2, v.height * 0.65), scrolls: true };
  stage.layout(box); if (k.held()) stage.rest();
}
/** The page has gone somewhere else. */
function leave() { stage?.stop(); watch?.disconnect(); near?.disconnect(); watch = near = null; }
globalThis.LSDOSSIER = { room, leave, pick, createStage, MODELS, FINE, FAMILY, get stage() { return stage; }, at, OURS, THEIRS, info: () => ({ side, ...at, dead, ...stage?.info() }) };
