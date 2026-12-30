// Everybody starts on foot; heavy units are called in with merit (GDD C.22). The merit line in the unit panel, the call buttons (cards.js), the walk to a depot, the ring while one waits, and the messages.
// The rules decide: callable() says why not, cmd.kind asks. Nothing here is worked out twice. Words ten times a second, the two arcs on the street every frame.
import { MERIT, CAPS, SUPPORT, LINES } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';
import { callable, loadOf, CALLS } from '../sim/index.js';
import { ARC } from './guides.js';
import { CROWD_X } from './horde.js';
import { DAY } from './day.js';
import { T } from './text.js';
import { inside, wire, chosen, seat } from './cards.js';
import { VEHICLE } from './call-icons.js';

/** Which number calls what. The three old ones keep theirs (user: the number keys stay as they are), the jeep and the carrier come after the street works. */
export const KEY = { owl: 1, anvil: 2, rain: 3, mule: 7, herd: 8 };
export const HEAVY = Object.keys(MERIT.price).sort((a, b) => MERIT.price[a] - MERIT.price[b]), price = k => MERIT.price[k] * CROWD_X, fmt = n => Math.round(n).toLocaleString('en-US');      // cheapest first
const COST = { ...MERIT.price, jets: SUPPORT.kinds.jets.price, guns: SUPPORT.kinds.guns.price, seal: LINES.reseal, block: LINES.post.price };      // of all eight squares, for the line at the lower edge of each
const PI = Math.PI, HOLD = 0.4, AMBER = [1, 0.55, 0.16], PALE = [0.3, 0.4, 0.45], DIM = DAY ? 0.55 : 0.3;      // HOLD: seconds inside a depot before calling, so that the squad does not stop on its very edge
// The arcs are open at one side and faint, and nothing here blinks: the user has complained about glare twice and about jumping marks once.
// The look of the merit line and the cards is in docs/play/index.html (#merit, #calls), with the rest of the interface.

export function createCallIn({ input, going, say, click, chime }) {
  const $ = q => document.querySelector(q), make = (html, at, before = null) => { const d = document.createElement('div'); d.innerHTML = html; at.insertBefore(d, before); return d; };
  const line = make(`<div class="t"><span>${T.callin.merit}</span><b></b><em class="n"></em><em class="g"></em></div><div class="ln"><i></i></div>`, $('#unit .bars'), $('#unit .lbl')); line.id = 'merit'; const [, have, of, whom] = line.firstChild.children, fill = line.lastChild.firstChild;
  const box = make('', $('#unit')); box.id = 'calls'; const cards = HEAVY.map(k => {
    const e = make(inside(`<svg class="pic v" viewBox="0 0 48 48" fill="currentColor">${VEHICLE[k]}</svg><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" fill="none" stroke="rgb(233 226 208 / .3)"/><path class="r" d="M12 2H22V22H2V2H12" fill="none" stroke="#ffb25a" stroke-width="2.4" pathLength="63" stroke-dasharray="0 63"/></svg>`, KEY[k], T.kind[k], T.role[k], fmt(price(k))), box);
    e.className = 'c'; e.dataset.k = k; e.setAttribute('aria-label', `${T.kind[k]} · ${T.role[k]}`); wire(e, () => press(k), KEY[k], () => going.key !== 'call:' + k); return { k, e, ring: e.querySelector('.r'), slots: e.querySelector('.s'), note: e.querySelector('.y'), why: 'merit', fresh: -9 };
  });
  const was = new WeakMap(), put = (e, k, v) => { let m = was.get(e); if (!m) was.set(e, m = {}); if (m[k] === v) return; m[k] = v; if (k === 'text') e.textContent = v; else if (k === 'class') e.className = v; else e.style[k] = v; };
  let s = null, p = null, t = 0, clock = -9, want = '', since = -1, asked = -9, askedFor = '', told = false, warned = 0, out = false, orders = 0, guard = -9, leftAt = 0, leftWas = -1, shown = 0;
  const has = k => !s?.teach || k === s.teach.call;      // a lesson has one of them, and none before its fifth step (GDD C.39)
  const live = () => s && p && !p.bot && !p.down && s.phase !== 'dawn' && s.phase !== 'lost', name = k => T.kind[k], short = k => fmt(price(k) - Math.floor(p.merit * CROWD_X));
  const refuse = (k, why) => { const f = T.callin.no[why]; if (f) say(f(name(k), why === 'merit' ? short(k) : '')); };
  const ask = k => { input.tap.kind = k; asked = t; askedFor = k; want = ''; input.nav.stop(); orders = input.nav.serial; };      // orders: how many walks have been ordered so far; one more by the time the answer comes is the player's own

  /** To the nearest lit depot, and calls there. False if there is no way to one, or while the player steers by hand: the stick would end that walk with the next picture (TECH-082). */
  const setOut = k => { if (!input.nav.pts && Math.hypot(input.cmd.mx, input.cmd.mz) > 0.05) return false; const key = 'call:' + k; if (going.key !== key) going.press(key); if (going.key !== key) return false; want = k; since = -1; return true; };
  function press(k) {
    if (!live() || !has(k) || p.kind !== 'wick' || !document.body.classList.contains('play')) return; click(); const key = 'call:' + k; if (going.key === key) { if (s.teach) return; going.press(key); want = ''; say(T.callin.stopped); return; }      // again: stay here
    if (p.call) { refuse(k, 'busy'); return; } if (askedFor && t - asked < 1) return; const why = callable(s, L, p, k); if (!why) ask(k); else if (why !== 'place' || !setOut(k)) refuse(k, why);
  }
  /** On the way to a depot: calls as soon as the squad is well inside; any order of the player's own has taken the key away by then. */
  function walk() {
    if (!want) return; const on = going.key === 'call:' + want, why = callable(s, L, p, want); if (!on) { if (going.arrived && !why) ask(want); want = ''; return; }
    if (why === 'place') since = -1; else if (why) { const k = want; want = ''; s.teach ? input.nav.stop() : going.press('call:' + k); refuse(k, why); } else if (since < 0) since = t; else if (t - since >= HOLD) ask(want);
  }
  function read() {
    const foot = p.kind === 'wick' && s.phase !== 'dawn' && s.phase !== 'lost'; put(line, 'display', foot && !(s.teach?.step < 5) ? '' : 'none'); for (const c of cards) put(c.e, 'display', foot && has(c.k) ? '' : 'none'); for (const e of box.children) put(e.querySelector('.m'), 'transform', `scaleX(${Math.min(1, p.merit / COST[e.dataset.k] || 0).toFixed(2)})`);       // the two beside them, jets and guns, are there for everybody (support-aim.js)
    seat(box);
    if (!foot) {
      const load = loadOf(p), dry = p.ammo < 1 && !(p.kind === 'rain' && p.spare > 0); if (p.kind !== 'wick' && !p.call && !p.down) { if (dry && p.charges > 0 && warned < 2) { warned = 2; say(T.callin.rest(T.ability[p.kind]), 'hot'); } else if (load <= 0.25 && warned < 1) { warned = 1; say(T.callin.last, 'hot'); } } return;
    }
    const now = Math.floor(p.merit * CROWD_X + 1e-6), next = HEAVY.find(k => has(k) && MERIT.price[k] > p.merit); put(have, 'text', fmt(now)); put(of, 'text', next ? `/ ${fmt(price(next))}` : ''); put(whom, 'text', next ? name(next) : ''); put(fill, 'transform', `scaleX(${next ? Math.min(1, p.merit / MERIT.price[next]).toFixed(3) : 1})`);
    for (const c of cards) {
      if (!has(c.k)) continue; const why = callable(s, L, p, c.k), mine = p.call === c.k || askedFor === c.k, going_ = want === c.k, can = !why || why === 'place'; if (can && c.why === 'merit') { c.fresh = t; if (!told) { told = true; if (!s.teach) say(T.callin.can(name(c.k), KEY[c.k], input.touch), 'ok'); } } if (why !== 'busy' && why !== 'down') c.why = why;
      put(c.e, 'class', 'c' + (can || mine ? ' can' : '') + (mine ? ' on' : going_ ? ' go' : '') + (t - c.fresh < 1.2 ? ' new' : '')); put(c.slots, 'text', T.callin.slots(s.slots[c.k] ?? CAPS[c.k], CAPS[c.k]));
      put(c.note, 'text', mine ? T.callin.sec(Math.max(1, Math.ceil(p.callT || MERIT.board))) : going_ ? T.callin.going : why === 'merit' ? T.callin.short(short(c.k)) : can && chosen(c.e) ? T.callin.twice : T.callin.note[why] ?? '');
    }
  }
  return {
    press, get want() { return want; }, reset() { s = p = null; want = askedFor = ''; since = -1; asked = guard = clock = -9; told = out = false; warned = shown = 0; leftWas = -1; for (const c of cards) { c.why = 'merit'; c.fresh = -9; } },
    /** Events of the match, before anything else looks at them. */
    take(list, me) {
      for (const e of list) if (e.slot === me) switch (e.t) {
        case 'call': askedFor = e.kind; asked = 1e9; input.nav.stop(); say(T.callin.wait(name(e.kind)), 'ok'); break;
        case 'callOff': askedFor = ''; say(T.callin.off[e.why] ?? T.callin.off.place); break;
        case 'refused': { if (CALLS.includes(e.kind)) break; const mine = askedFor === e.kind; askedFor = ''; if (p && !(mine && e.why === 'place' && live() && input.nav.serial === orders && setOut(e.kind))) refuse(e.kind, e.why); break; }      // on the move it was out of the depot by the time the rules looked (0.65 m a step, more online): the same as a press just outside, it goes back in and calls (C-158); unless the player has sent it somewhere else since (TECH-083)
        case 'bail': out = true; say(e.why === 'dry' ? T.callin.dry : T.callin.leave, 'ok'); break;
        case 'kind': askedFor = ''; want = ''; warned = 0; if (e.kind === 'wick') { if (out) guard = t; } else { say(T.callin.here(name(e.kind)), 'ok'); chime(); } out = false; break;
        case 'playerDown': askedFor = want = ''; out = false; break;
      }
    },
    /** Once a frame, after goto.js and before the devices are read. */
    update(now, state, slot) { t = now; s = state; p = s.players[slot]; if (askedFor && t - asked > 1.5 && asked < 1e8) askedFor = ''; if (live()) walk(); else want = ''; if (t - clock > 0.1 || t < clock) { clock = t; read(); } },
    /** The arcs on the street: the wait closes in to almost a circle, getting out opens it again; then two short ones while nothing can hurt the squad. */
    frame(guides, u) {
      if (!p || !s) return; if (p.call && !p.down) {
        if (p.callT !== leftWas) { if (leftWas < 0) shown = 0; leftWas = p.callT; leftAt = t; } const off = p.call === 'wick', all = off ? MERIT.bail : MERIT.board, k = 1 - Math.max(0, p.callT - (t - leftAt)) / all; shown = Math.max(shown, Math.min(1, k));
        guides.show(ARC, u.x, u.z, p.kind === 'wick' ? 4.2 : 5, 0.1, AMBER, { k: DIM, dir: PI, half: Math.max(0.05, (off ? 1 - shown : shown) * PI * 0.92), y: (u.kind === 'owl' ? u.floor ?? 0 : u.y) + 0.25 });
        const c = cards.find(c => c.k === p.call); if (c) put(c.ring, 'strokeDasharray', `${(shown * 63).toFixed(0)} 63`);
      } else if (leftWas >= 0) { leftWas = -1; shown = 0; for (const c of cards) put(c.ring, 'strokeDasharray', '0 63'); }
      const q = t - guard; if (q >= 0 && q < MERIT.guard && !p.down) { const k = DIM * 0.5 * Math.min(1, q * 5, (MERIT.guard - q) * 3); for (const d of [-1, 1]) guides.show(ARC, u.x, u.z, 3.4, 0.1, PALE, { k, dir: d * PI / 2, half: 0.95, y: u.y + 0.25 }); }
    },
  };
}
