// Everybody starts on foot; heavy units are called in with merit (GDD C.22). The merit line in the unit panel, the three call buttons, the walk to a depot, the ring while one waits, and the messages.
// The rules decide: callable() says why not, cmd.kind asks. Nothing here is worked out twice. Words ten times a second, the two arcs on the street every frame.
import { MERIT, CAPS } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';
import { callable, loadOf } from '../sim/index.js';
import { ARC } from './guides.js';
import { CROWD_X } from './horde.js';
import { DAY } from './day.js';
import { T } from './text.js';

export const HEAVY = Object.keys(MERIT.price), price = k => MERIT.price[k] * CROWD_X, fmt = n => Math.round(n).toLocaleString('en-US');      // cheapest first: keys 1, 2, 3
const PI = Math.PI, HOLD = 0.4, AMBER = [1, 0.55, 0.16], PALE = [0.3, 0.4, 0.45], DIM = DAY ? 0.55 : 0.3;      // HOLD: seconds inside a depot before calling, so that the squad does not stop on its very edge
// The arcs are open at one side and faint, and nothing here blinks: the user has complained about glare twice and about jumping marks once.
const CSS = `#merit{margin:.5em 0 .35em}#merit .t{display:flex;align-items:baseline;gap:.4em;font-size:.88em;color:var(--dim);white-space:nowrap}#merit b{color:var(--ink);font:600 1.1em/1 var(--num);font-variant-numeric:tabular-nums}#merit em{font-style:normal}#merit .g{margin-left:auto}
#merit .ln{height:2px;background:#fff2;margin-top:.3em;position:relative}#merit .ln i{position:absolute;inset:0;transform-origin:0 50%;transform:scaleX(0);background:var(--amber)}body.daylight #merit .ln{background:#0007}
#calls{position:absolute;left:calc(100% + 1.6em);bottom:0;display:flex;gap:.5em}
#calls .c{position:relative;box-sizing:border-box;width:5.7em;height:5.2em;border-radius:4px;border:1px solid #fff2;background:#05080cb0;pointer-events:auto;cursor:pointer;overflow:hidden;touch-action:none;transition:border-color .25s}
#calls img{position:absolute;left:0;top:0;width:100%;height:3.2em;object-fit:cover;mix-blend-mode:screen;opacity:.42;filter:saturate(.4);transition:opacity .25s;pointer-events:none}body.daylight #calls img{mix-blend-mode:normal}
#calls span,#calls kbd{position:absolute;white-space:nowrap}#calls .k{left:.45em;top:.25em;font:500 .8em var(--num);color:var(--dim)}#calls .s{right:.45em;top:.25em;font:500 .75em var(--num);color:var(--dim)}
#calls .p{left:.5em;bottom:1.45em;font:600 .92em/1.2 var(--num);color:var(--dim);font-variant-numeric:tabular-nums}#calls .y{left:.6em;bottom:.3em;font-size:.76em;line-height:1.3;color:var(--dim)}
#calls .can{border-color:#ffb25acc}#calls .can img{opacity:1;filter:none}#calls .can .p,#calls .can .y,#calls .can .k{color:var(--amber)}#calls .c:hover{border-color:#fff6}#calls .can:hover{border-color:var(--amber)}
#calls .go,#calls .on{border-color:var(--amber)}#calls .on img{opacity:.6}#calls svg{position:absolute;left:50%;top:1.6em;width:2.5em;height:2.5em;margin:-1.25em 0 0 -1.25em;opacity:0;filter:none}#calls .on svg{opacity:1}
#calls .c::after{content:'';position:absolute;inset:0;background:var(--amber);opacity:0;pointer-events:none}#calls .new::after{animation:callin 1.1s ease-out 1}@keyframes callin{0%{opacity:0}25%{opacity:.26}100%{opacity:0}}
#hud.whole #calls .c,body.done #calls .c,body.over #calls .c{pointer-events:none}
#hud.touch #calls{left:calc(100% + 14px);top:0;bottom:auto;flex-direction:column;gap:6px}#hud.touch #calls .c{width:104px;height:50px}#hud.touch #calls img{width:62px;height:100%}#hud.touch #calls .k{display:none}#hud.touch.foot #feed{top:calc(var(--st) + 13.7em)}
#hud.touch #calls .s{left:5px;right:auto;top:auto;bottom:2px;font-size:12px;color:var(--ink)}#hud.touch #calls .p{left:auto;right:7px;bottom:24px;font-size:14px}#hud.touch #calls .y{left:auto;right:7px;bottom:6px;font-size:12px}#hud.touch #calls svg{left:31px;top:25px;width:38px;height:38px;margin:-19px 0 0 -19px}
@media (max-height:520px){#hud.touch #calls{left:calc(100% + 10px);gap:4px}#hud.touch #calls .c{width:82px;height:44px}#hud.touch #calls img{width:48px}#hud.touch #calls .p{right:5px;bottom:21px;font-size:13px}#hud.touch #calls .s{bottom:auto;top:5px}#hud.touch.foot #feed{top:calc(var(--st) + 12.9em)}#hud.touch.foot #feed div:nth-child(n+3){display:none}#hud.touch #calls .y{right:5px;bottom:4px}#hud.touch #calls svg{left:24px;top:22px;width:32px;height:32px;margin:-16px 0 0 -16px}#hud.touch #merit{margin:.3em 0 .2em}#hud.touch #merit .g{display:none}}`;

export function createCallIn({ faces, input, going, say, click, chime }) {
  const css = document.createElement('style'); css.textContent = CSS; document.head.append(css); const $ = q => document.querySelector(q), make = (html, at, before = null) => { const d = document.createElement('div'); d.innerHTML = html; at.insertBefore(d, before); return d; };
  const line = make(`<div class="t"><span>${T.callin.merit}</span><b></b><em class="n"></em><em class="g"></em></div><div class="ln"><i></i></div>`, $('#unit .bars'), $('#unit .lbl')); line.id = 'merit'; const [, have, of, whom] = line.firstChild.children, fill = line.lastChild.firstChild;
  const box = make('', $('#unit')); box.id = 'calls'; const cards = HEAVY.map((k, i) => {
    const e = make(`<img alt="" src="${faces[k]}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="#0009" stroke-width="3.4"/><circle class="r" cx="12" cy="12" r="10" fill="none" stroke="#ffb25a" stroke-width="2" stroke-dasharray="0 63" transform="rotate(-90 12 12)"/></svg><kbd class="k">${i + 1}</kbd><span class="s"></span><span class="p">${fmt(price(k))}</span><span class="y"></span>`, box);
    e.className = 'c'; e.dataset.k = k; e.setAttribute('role', 'button'); e.setAttribute('aria-label', `${T.kind[k]} · ${T.role[k]}`); e.title = `${T.kind[k]} · ${T.role[k]}`; e.addEventListener('pointerdown', v => { v.preventDefault(); v.stopPropagation(); if (!v.button) press(k); }); return { k, e, ring: e.querySelector('.r'), slots: e.querySelector('.s'), note: e.querySelector('.y'), why: 'merit', fresh: -9 };
  });
  const was = new WeakMap(), put = (e, k, v) => { let m = was.get(e); if (!m) was.set(e, m = {}); if (m[k] === v) return; m[k] = v; if (k === 'text') e.textContent = v; else if (k === 'class') e.className = v; else e.style[k] = v; };
  let s = null, p = null, t = 0, clock = -9, want = '', since = -1, asked = -9, askedFor = '', told = false, warned = 0, out = false, guard = -9, leftAt = 0, leftWas = -1, shown = 0;
  const live = () => s && p && !p.bot && !p.down && s.phase !== 'dawn' && s.phase !== 'lost', name = k => T.kind[k], short = k => fmt(price(k) - Math.floor(p.merit * CROWD_X));
  const refuse = (k, why) => { const f = T.callin.no[why]; if (f) say(f(name(k), why === 'merit' ? short(k) : '')); };
  const ask = k => { input.tap.kind = k; asked = t; askedFor = k; want = ''; input.nav.stop(); };

  function press(k) {
    if (!live() || p.kind !== 'wick' || !document.body.classList.contains('play')) return; click(); const key = 'call:' + k; if (going.key === key) { going.press(key); want = ''; say(T.callin.stopped); return; }      // again: stay here
    if (p.call) { refuse(k, 'busy'); return; } if (askedFor && t - asked < 1) return; const why = callable(s, L, p, k); if (!why) ask(k); else if (why === 'place') { going.press(key); if (going.key === key) { want = k; since = -1; } } else refuse(k, why);
  }
  /** On the way to a depot: calls as soon as the squad is well inside; any order of the player's own has taken the key away by then. */
  function walk() {
    if (!want) return; const on = going.key === 'call:' + want, why = callable(s, L, p, want); if (!on) { if (going.arrived && !why) ask(want); want = ''; return; }
    if (why === 'place') since = -1; else if (why) { const k = want; want = ''; going.press('call:' + k); refuse(k, why); } else if (since < 0) since = t; else if (t - since >= HOLD) ask(want);
  }
  function read() {
    const foot = p.kind === 'wick' && s.phase !== 'dawn' && s.phase !== 'lost'; put(line, 'display', foot ? '' : 'none'); put(box, 'display', foot ? '' : 'none');
    if (!foot) {
      const load = loadOf(p), dry = p.ammo < 1 && !(p.kind === 'rain' && p.spare > 0); if (p.kind !== 'wick' && !p.call && !p.down) { if (dry && p.charges > 0 && warned < 2) { warned = 2; say(T.callin.rest(T.ability[p.kind]), 'hot'); } else if (load <= 0.25 && warned < 1) { warned = 1; say(T.callin.last, 'hot'); } } return;
    }
    const now = Math.floor(p.merit * CROWD_X + 1e-6), next = HEAVY.find(k => MERIT.price[k] > p.merit); put(have, 'text', fmt(now)); put(of, 'text', next ? `/ ${fmt(price(next))}` : ''); put(whom, 'text', next ? name(next) : ''); put(fill, 'transform', `scaleX(${next ? Math.min(1, p.merit / MERIT.price[next]).toFixed(3) : 1})`);
    for (const c of cards) {
      const why = callable(s, L, p, c.k), mine = p.call === c.k || askedFor === c.k, going_ = want === c.k, can = !why || why === 'place'; if (can && c.why === 'merit') { c.fresh = t; if (!told) { told = true; say(T.callin.can(name(c.k), HEAVY.indexOf(c.k) + 1, input.touch), 'ok'); } } if (why !== 'busy' && why !== 'down') c.why = why;
      put(c.e, 'class', 'c' + (can || mine ? ' can' : '') + (mine ? ' on' : going_ ? ' go' : '') + (t - c.fresh < 1.2 ? ' new' : '')); put(c.slots, 'text', `${s.slots[c.k] ?? CAPS[c.k]}/${CAPS[c.k]}`);
      put(c.note, 'text', mine ? T.callin.sec(Math.max(1, Math.ceil(p.callT || MERIT.board))) : going_ ? T.callin.going : why === 'merit' ? T.callin.short(short(c.k)) : T.callin.note[why] ?? '');
    }
  }
  return {
    press, get want() { return want; }, reset() { s = p = null; want = askedFor = ''; since = -1; asked = guard = clock = -9; told = out = false; warned = shown = 0; leftWas = -1; for (const c of cards) { c.why = 'merit'; c.fresh = -9; } },
    /** Events of the match, before anything else looks at them. */
    take(list, me) {
      for (const e of list) if (e.slot === me) switch (e.t) {
        case 'call': askedFor = e.kind; asked = 1e9; input.nav.stop(); say(T.callin.wait(name(e.kind)), 'ok'); break;
        case 'callOff': askedFor = ''; say(T.callin.off[e.why] ?? T.callin.off.place); break;
        case 'refused': askedFor = ''; if (p) refuse(e.kind, e.why); break;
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
