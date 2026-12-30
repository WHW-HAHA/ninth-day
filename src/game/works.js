// Fortifying with one's own hands (C-097): one more card beside the calls. Standing at a fallen barricade it seals that one; anywhere else it heaps up the street in front of the squad. Also what the work line says, the heaps on the
// street, the sparks where somebody is at it, and the messages. The rules decide: sealWhy() and blockWhy() say why not, the page asks the same functions as the server and sends one word, cmd.fort.
import { LINES } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';
import { across, blockWhy, sealAt, sealWhy, strip, toGo } from '../sim/index.js';
import { BAND } from './guides.js';
import { createHeaps, plates } from './heaps.js';
import { CROWD_X } from './horde.js';
import { groundY } from './world.js';
import { DAY } from './day.js';
import { DUST, FLASH, MOTE, SMOKE } from './fx.js';
import { T } from './text.js';
import { roomFor } from '../sim/trial.js';
import { inside, wire } from './cards.js';

const KEY = 6, SOON = 24, { ceil, floor, hypot, max, random } = Math, fmt = n => Math.round(n).toLocaleString('en-US'), OURS = DAY ? [0.95, 0.42, 0.05] : [1.1, 0.55, 0.14], price = { seal: LINES.reseal, block: LINES.post.price }, CLOSE = 45;      // SOON: from so many metres the card is about the fallen barricade; CLOSE: from so far the marks of a heap or of somebody at work are shown
/** 48 x 48. seal: a barricade with its lamp lit again. block: plates across a street, propped up. */
const PICTURE = {
  seal: '<path d="M5 24h38v7H5zM5 34h38v5H5z"/><path d="M12 24v18M36 24v18" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M24 5l5 5-5 5-5-5zM24 15v9M11 10h5M32 10h5M15 18l3-3M33 18l-3-3" fill="none" stroke="currentColor" stroke-width="2.2"/>',
  block: '<path d="M4 16l11-3v17L4 33zM18 13h12v17H18zM33 13l11 3v17l-11-3z"/><path d="M4 41h40M12 32l-3 9M24 31v10M36 32l3 9" fill="none" stroke="currentColor" stroke-width="2.4"/>',
};

/** What the work line says about sealing: { text, prog }, or null. For whoever is at it, and for whoever stands next to somebody who is. */
export function sealing(s, me, u) {
  for (let i = 0; i < s.gates.length; i++) { const g = s.gates[i]; if (g.seal && (g.seal === me + 1 || hypot(L.GATES[i].x - u.x, L.GATES[i].z - u.z) < 20)) return { text: g.seal === me + 1 ? T.works.at(T.gate(i + 1)) : T.works.mate(s.players[g.seal - 1].name, T.gate(i + 1)), prog: 1 - g.sealT / LINES.seal.time }; } return null;
}

export function createWorks({ stage, input, fx, say, click, chime, moved, near }) {
  const box = document.getElementById('calls'), was = {}, put = (e, k, v) => { const id = (e.id || names.get(e) || e.className.baseVal || e.className) + k; if (was[id] === v) return; was[id] = v; if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v; else if (k === 'display') e.style.display = v; else e.setAttribute(k, v); };
  const e = document.createElement('div'); e.id = 'fort'; e.innerHTML = inside('<svg class="pic" viewBox="0 0 48 48" fill="currentColor"></svg>', KEY, '', '', ''); box.append(e); const [pic, name, role, cost, note] = ['.pic', '.tip b', '.tip i', '.p', '.y'].map(q => e.querySelector(q)), names = new Map([[name, 'name'], [role, 'role']]);
  const heaps = createHeaps(stage.scene); let s = null, p = null, u = null, me = 0, t = 0, clock = -9, what = 'block', why = 'merit', at = -1, over = false, told = new Map(), spark = 0, plan = null;
  const live = () => s && p && !p.bot && !p.down && document.body.classList.contains('play'), short = () => fmt(ceil(price[what] * CROWD_X) - floor(p.merit * CROWD_X)), once = (k, sec) => { if (t - (told.get(k) ?? -99) < sec) return false; told.set(k, t); return true; };
  const refuse = (w, y) => { const f = T.works.no[w][y] ?? T.works.no[y]; if (f) say(f(at >= 0 ? T.gate(at + 1) : '', short())); };
  function press() { if (!live() || s.teach) return; click(); read(); if (what === 'seal' && s.gates[at]?.seal === me + 1) { input.tap.fort = 'seal'; return; } if (why) { refuse(what, why); return; } input.tap.fort = what; }
  wire(e, press, KEY); e.addEventListener('pointerenter', v => { over = v.pointerType === 'mouse'; }); e.addEventListener('pointerleave', () => { over = false; });

  /** Ten times a second: what the card is about, and may he. */
  function read() {
    if (s.teach) { put(e, 'display', 'none'); plan = null; return; }      // not in a lesson (GDD C.39)
    const end = s.phase === 'dawn' || s.phase === 'lost', here = { ...p, x: u.x, z: u.z }; at = p.kind === 'owl' ? -1 : sealAt(s, L, here, SOON); what = at >= 0 ? 'seal' : 'block'; plan = what === 'block' && p.kind === 'wick' && !p.down ? strip(s, L, here) : null; why = what === 'seal' ? sealWhy(s, L, here, at) : blockWhy(s.trial ? roomFor(s, p) : s, L, here, plan); const mine = at >= 0 && s.gates[at].seal === me + 1;
    const label = T.works.name[what]; put(e, 'display', end ? 'none' : ''); put(e, 'class', 'c f' + (!why || mine ? ' can' : '') + (mine ? ' go' : '') + (what === 'seal' && !mine ? ' near' : '')); put(e, 'data-k', what); put(role, 'text', T.works.role[what]); put(e, 'aria-label', `${label} · ${T.works.role[what]}`); put(pic, 'html', PICTURE[what]); put(name, 'text', label); put(cost, 'text', fmt(price[what] * CROWD_X));
    put(note, 'text', mine ? T.works.going : why === 'merit' ? T.callin.short(short()) : T.works.note[why] ?? T.works.note['']);
    if (what === 'seal' && !why && !mine && once('can' + at, 25)) { const n = at; say(T.works.can(T.gate(n + 1), KEY, input.touch), 'ok', '', q => !q.gates[n].broken); }
  }
  return {
    press, get state() { return { what, why, at }; }, heaps,
    reset() { s = p = u = null; at = -1; clock = -9; told.clear(); heaps.sync([]); },
    /** Events of the match. */
    take(list, slot) {
      for (const o of list) {
        if (o.t === 'gateRepaired' && o.slot !== undefined && s) { const g = L.GATES[o.gate], left = toGo(s, g.line), near = u && hypot(g.x - u.x, g.z - u.z) < 220; if (near || o.slot === slot) say(T.works.done(T.gate(o.gate + 1), left ? T.line[g.line] : '', left), 'ok', 'gate:' + o.gate); if (o.slot === slot) chime(); lit(g); }
        else if (o.t === 'sealStop' && o.slot === slot && T.works.stop[o.why]) say(T.works.stop[o.why](T.gate(o.gate + 1)), o.why === 'left' ? '' : 'hot');
        else if (o.t === 'denied' && o.slot === slot && p) { if (o.what === 'seal') at = max(at, sealAt(s, L, p, 60)); refuse(o.what, o.why); }
        else if (o.t === 'post') { if (o.slot === slot) say(T.works.up, 'ok'); dust(o, 0.9); } else if (o.t === 'postBreak') { if (o.slot === slot || u && hypot(o.x - u.x, o.z - u.z) < 90) say(T.works.gone, 'hot'); dust(o, 1.6); }
      }
    },
    /** After a step of the match: the heaps on the street. */
    sync(state) { if (heaps.sync(state.posts)) moved?.(); },
    /** Once a frame, before the devices are read. */
    update(now, state, slot, unit) { t = now; s = state; me = slot; p = s.players[me]; u = unit; if (t - clock > 0.1 || t < clock) { clock = t; if (live()) read(); else if (p.down) put(e, 'class', 'c f'); } },
    /** Every frame: where the heap would stand while the cursor is on the card, and sparks where somebody is putting a barricade up. */
    frame(guides, dt) {
      if (over && plan && live()) { const c = Math.cos(plan.dir), q = -Math.sin(plan.dir), row = plates({ ...plan }), a = row[0], b = row.at(-1), w = hypot(a.x - b.x, a.z - b.z) + 2.4, col = why ? [0.42, 0.45, 0.48] : OURS; guides.show(BAND, (a.x + b.x) / 2 - c * w / 2, (a.z + b.z) / 2 - q * w / 2, w, 1, col, { k: 0.9, dir: Math.atan2(c, q), y: groundY(plan.x, plan.z) + 0.3 }); }
      if (!s || (spark -= dt) > 0) return; spark = 0.09; for (let i = 0; i < s.gates.length; i++) { if (!s.gates[i].seal) continue; const g = L.GATES[i], q = (random() - 0.5) * 2 * g.half, x = g.x + g.d[1] * q, z = g.z + g.d[0] * q; if (!near(x, z)) continue; const y = groundY(x, z); for (let k = 0; k < 5; k++) fx.put(3, x, y + 0.9 + random() * 0.8, z, (random() - 0.5) * 6, 1.5 + random() * 4, (random() - 0.5) * 6, 0.45, 0.05, 0.05, DAY ? 1.4 : 2.2, DAY ? 0.8 : 1.2, 0.4, -18); if (!DAY) fx.light(x, y + 1.6, z, 14, 160, 1, 0.66, 0.3, 0.14); }
    },
  };
  /** The lamps of a barricade come on again: a ring of warm light over the street, and embers going up. */
  function lit(g) {
    if (!near(g.x, g.z)) return; const y = groundY(g.x, g.z), w = g.half + 2; if (DAY) fx.wave(g.x, g.z, 34, 1.4, 0.9, 0.6, 0.2); else { fx.wave(g.x, g.z, 24, 1.4, 0.26, 0.13, 0.04); fx.light(g.x, y + 7, g.z, 44, 1100, 1, 0.68, 0.3, 1.3); }
    for (const k of [-1, 1]) fx.put(FLASH, g.x + g.d[1] * k * w, y + 5.6, g.z + g.d[0] * k * w, 0, 0, 0, 0.6, 2.4, 5, ...(DAY ? [1.1, 0.75, 0.3] : [1.3, 0.85, 0.35])); for (let i = 0; i < 44; i++) { const q = (random() - 0.5) * 2 * w; fx.put(MOTE, g.x + g.d[1] * q + random() - 0.5, y + 0.4, g.z + g.d[0] * q + random() - 0.5, 0, 2.5 + random() * 5, 0, 1.4 + random() * 1.4, 0.2, 0.3, 2.2, 1.2, 0.4, 0, 0.6, random() * 0.35); }
  }
  /** Plates slam down, or give way: dust along the whole of it. */
  function dust(o, k) { if (!near(o.x, o.z)) return; const row = plates({ ...o, cells: o.cells ?? across(L, L.cellOf(o.x, o.z), o.dir ?? 0) ?? [] }); for (const q of row) for (let i = 0; i < 5; i++) fx.put(k > 1 ? SMOKE : DUST, q.x + random() * 2 - 1, groundY(q.x, q.z) + 0.4, q.z + random() * 2 - 1, (random() - 0.5) * 5 * k, 0.8 + random() * 1.6 * k, (random() - 0.5) * 5 * k, 1.1 + random() * 0.9 * k, 0.8, 2.6 + k, ...(DAY ? [0.5, 0.45, 0.38] : [0.13, 0.115, 0.1]), 0, 1); }
}
