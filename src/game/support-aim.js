// Asking for jets or naval guns (GDD C.30): two more cards beside the heavy units, the place picked on the street, and the one line that tells everybody. What is seen afterwards is support-view.js.
// The rules decide: supportReady() says why not, supportPlace() where not; the page asks the same functions as the server and sends one command. Mouse: click a card or 4 / 5, then press where it starts and pull the way it should
// fly (jets), or click the middle (guns); right button, Esc or the card again: no. Fingers: tap the card, then the same with a finger on the street.
import { SUPPORT, DT } from '../shared/constants.js';
import { callOf } from '../shared/federations.js';
import { layout as L } from '../shared/layout.js';
import { CALLS, supportReady, supportPlace, supportGap } from '../sim/index.js';
import { BAND, ZONE } from './guides.js';
import { CROWD_X } from './horde.js';
import { groundY } from './world.js';
import { DAY } from './day.js';
import { T, zoneName } from './text.js';
import { inside, wire } from './cards.js';
import { GUNS } from './call-icons.js';
import { ORANGE } from './support-view.js';

const { hypot, atan2, ceil, max, min } = Math, K = SUPPORT.kinds, fmt = n => Math.round(n).toLocaleString('en-US'), price = k => K[k].price * CROWD_X, PULL = 7;      // PULL: metres before a drag says a direction
const NOT = DAY ? [0.22, 0.24, 0.26] : [0.42, 0.45, 0.48];
/** 48 x 48. Jets: two darts over a row of falling dots. Guns: three lines coming down into a circle. */
const PICTURE = {
  jets: '<path d="M15 6l2.4 9 6.6 5v2.4l-6.6-1.6-.6 5.2 2.2 1.8v1.4L15 28l-4 1.2v-1.4l2.2-1.8-.6-5.2L6 22.4V20l6.6-5z"/><path d="M33 14l2.4 9 6.6 5v2.4l-6.6-1.6-.6 5.2 2.2 1.8v1.4L33 36l-4 1.2v-1.4l2.2-1.8-.6-5.2-6.6 1.6V28l6.6-5z"/><path d="M15 33v3M15 39v3M33 41v3" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  guns: GUNS,
};

export function createSupportAim({ stage, input, say, click }) {
  const box = document.getElementById('calls'), was = new WeakMap(), put = (e, k, v) => { let m = was.get(e); if (!m) was.set(e, m = {}); if (m[k] === v) return; m[k] = v; if (k === 'text') e.textContent = v; else if (k === 'class') e.className = v; else e.style[k] = v; };
  const cards = CALLS.map((k, i) => {
    const e = document.createElement('div'); e.className = 'c f'; e.dataset.k = k; e.setAttribute('aria-label', `${T.strike.name[k]} · ${T.strike.role[k]}`);
    e.innerHTML = inside(`<svg class="pic" viewBox="0 0 48 48" fill="currentColor">${PICTURE[k]}</svg><svg class="rg" viewBox="0 0 24 24"><path class="r" d="M12 2H22V22H2V2H12" fill="none" stroke="#8f9296" stroke-width="2" pathLength="63" stroke-dasharray="0 63"/></svg>`, i + 4, T.strike.name[k], T.strike.role[k], fmt(price(k))); box.append(e); e.querySelector('.s').textContent = T.strike.team;
    wire(e, () => press(k), i + 4); return { k, e, ring: e.querySelector('.r'), note: e.querySelector('.y'), why: 'merit', fresh: -9 };
  });
  const hint = document.createElement('div'); hint.id = 'aimat'; document.body.append(hint);
  let s = null, p = null, u = null, slot = 0, t = 0, clock = -9, aim = '', held = false, from = { x: 0, z: 0 }, to = { x: 0, z: 0 }, px = 0, py = 0, touched = false, told = false, sent = -9, plan = null;
  const live = () => s && p && !p.bot && !p.down && document.body.classList.contains('play'), why = k => supportReady(s, p, k), left = k => max(1, ceil((s.support[k].ready - s.tick) * DT)), short = k => fmt(price(k) - Math.floor(p.merit * CROWD_X));
  const refuse = (k, w) => { const f = T.strike.no[w]; if (f) say(f(T.strike.name[k], w === 'merit' ? short(k) : w === 'wait' ? left(k) : '')); };
  function stop() { if (!aim) return; aim = ''; document.body.classList.remove('picking'); held = false; plan = null; input.grab = null; stage.renderer.domElement.style.cursor = ''; put(hint, 'display', 'none'); clock = -9; }
  function press(k) { if (!live() || s.teach) return; click(); if (aim === k) { stop(); return; } stop(); const w = why(k); if (w) { refuse(k, w); return; } aim = k; document.body.classList.add('picking'); /* no notice takes the tap that picks the ground (goto.js) */ touched = false; input.grab = grab; stage.renderer.domElement.style.cursor = 'crosshair'; clock = -9; say(T.strike.how[k](input.touch)); }
  /** Takes the pointer from input.js while a place is being picked. */
  const grab = {
    down(x, y) { held = touched = true; px = x; py = y; stage.ground(x, y, from); stage.ground(x, y, to); }, move(x, y) { px = x; py = y; stage.ground(x, y, to); if (held && aim === 'guns') Object.assign(from, to); }, stop,
    up() { if (!held) return; const k = aim, o = where(); held = false; if (!o) return; if (o.why) { refuse(k, o.why); return; } input.tap.support = { kind: k, x: o.x, z: o.z, dir: o.dir }; sent = t; stop(); },
  };
  /** The place as it is now: pulled when the finger or the button is down, else under the cursor and away from the unit. On a tablet, before the first touch: in front of the unit. */
  function where() {
    if (!aim || !u) return null; if (!held) { if (input.touch && !touched) { const a = u.aim ?? 0, d = aim === 'guns' ? 70 : 24; from.x = u.x + Math.sin(a) * d; from.z = u.z + Math.cos(a) * d; } else if (!input.touch) { stage.ground(input.mouse.x, input.mouse.y, from); px = input.mouse.x; py = input.mouse.y; } Object.assign(to, from); }
    const { x, z } = from, dx = to.x - x, dz = to.z - z, dir = hypot(dx, dz) > PULL ? atan2(dx, dz) : atan2(x - u.x, z - u.z); return { x, z, dir, arsenal: p?.arsenal, why: supportPlace(L, aim, x, z, dir, p?.arsenal) };
  }
  /** "outside gate 3", or the neighbourhood. */
  function place(k, o) { const m = k === 'jets' ? K.jets.len * 0.4 : 0, x = o.x + Math.sin(o.dir) * m, z = o.z + Math.cos(o.dir) * m, c = L.cellOf(x, z); let b = -1, d = 95; L.GATES.forEach((g, i) => { const q = hypot(g.x - x, g.z - z); if (q < d) { d = q; b = i; } }); const out = c < 0 || L.grid.outside[c]; if (b >= 0 && (out || d < 45)) return T.strike.at(T.gate(b + 1), !!out); const i = c < 0 ? 255 : L.grid.zone[c]; return i === 255 ? (b >= 0 ? T.strike.at(T.gate(b + 1), true) : T.strike.outside) : zoneName(i); }

  function read() {
    if (s.teach) { for (const c of cards) put(c.e, 'display', 'none'); return; }      // none in a lesson (GDD C.39)
    const end = s.phase === 'dawn' || s.phase === 'lost'; for (const c of cards) {
      const w = why(c.k), o = s.support[c.k], mine = aim === c.k; if (!w && c.why === 'merit') { c.fresh = t; if (!told) { told = true; if (!s.trial) say(T.strike.can(T.strike.name[c.k], CALLS.indexOf(c.k) + 4, input.touch), 'ok', '', (q, me) => q.players[me].merit < K[c.k].price); } } if (w !== 'down') c.why = w === 'merit' ? 'merit' : 'paid';
      const poor = p.merit < K[c.k].price; put(c.e, 'display', end ? 'none' : ''); put(c.e, 'class', 'c f' + (!w || mine ? ' can' : '') + (mine ? ' go' : '') + (w === 'busy' ? ' busy' : w === 'wait' ? ' wait' : '') + (t - c.fresh < 1.2 ? ' new' : '')); put(c.ring, 'strokeDasharray', w === 'wait' ? `${(63 * min(1, max(0, 1 - (o.ready - s.tick) * DT / K[c.k].cd))).toFixed(0)} 63` : '0 63');
      put(c.note, 'text', mine ? T.strike.pick : w === 'busy' ? T.strike.busy : w === 'wait' ? T.callin.sec(left(c.k)) : poor ? T.callin.short(short(c.k)) : w === 'phase' ? T.strike.later : T.callin.note['']);
    }
  }
  return {
    press, stop, get aiming() { return aim; }, reset() { stop(); s = p = u = null; told = false; clock = sent = -9; for (const c of cards) { c.why = 'merit'; c.fresh = -9; } },
    /** Events of the match: who called what, and where. */
    take(list, me) {
      for (const e of list) if (e.t === 'support') { const o = { x: e.x, z: e.z, dir: e.dir, arsenal: e.arsenal }, C = callOf(e.kind, e.arsenal), own = u && u.kind !== 'owl' && supportGap(e.kind, o, u.x, u.z) <= 2, who = e.slot === me ? '' : s?.players[e.slot]?.name ?? '', till = (s?.time ?? 0) + C.delay + 4, over = q => q.time > till || q.time < till - 60; say(T.strike.call[e.kind](place(e.kind, o), C.delay, who, T.strike.sea[L.city] ?? T.strike.sea.block8), own ? 'hot' : 'ok', '', over); if (own) say(T.strike.out, 'hot', '', q => over(q) || supportGap(e.kind, o, q.players[me].x, q.players[me].z) > 4); if (aim === e.kind) stop(); }
        else if (e.t === 'refused' && e.slot === me && K[e.kind] && p) refuse(e.kind, e.why); else if (e.t === 'playerDown' && e.slot === me) stop();
    },
    /** Once a frame, before the devices are read. */
    update(now, state, me, unit) { t = now; s = state; slot = me; p = s.players[me]; u = unit; if (aim && (!live() || why(aim))) { const k = aim, w = live() ? why(k) : ''; stop(); if (w && w !== 'down') refuse(k, w); } if (t - clock > 0.1 || t < clock) { clock = t; read(); } },
    /** The strip or the circle under the cursor, orange where it may be, grey with the reason where not. It says nothing about who stands there: the same over a street full of them, over an empty one and in the dark. */
    frame(guides) {
      if (!aim) return; const o = plan = where(); if (!o) return; const col = o.why ? NOT : ORANGE, y = groundY(o.x, o.z) + 0.3, jet = aim === 'jets', C = callOf(aim, o.arsenal), size = jet ? C.len : C.spread + C.r, w = jet ? C.half : 1; guides.show(jet ? BAND : ZONE, o.x, o.z, size, w, col, { k: 0.9, dir: o.dir, y }); guides.show(jet ? BAND : ZONE, o.x, o.z, size, w, col, { k: 0.34, dir: o.dir, y, over: true });
      const text = o.why ? T.strike.not[o.why] ?? '' : u.kind !== 'owl' && supportGap(aim, o, u.x, u.z) <= 0 ? T.strike.inside : ''; put(hint, 'display', text && (!input.touch || touched) ? 'block' : 'none'); if (text) { put(hint, 'text', text); put(hint, 'transform', `translate(${min(innerWidth - 150, px + 18).toFixed(0)}px,${max(8, py - 40).toFixed(0)}px)`); }
    },
  };
}
