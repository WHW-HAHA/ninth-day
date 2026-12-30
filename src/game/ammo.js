// Ammunition and where to get more: the block in the unit panel, the charges on the ability button, a sign over every depot, and the pointer to the nearest one that works.
// Fed only by the match state (ammo, spare, charges, reload, belt, supply, depots[]), so it is the same online. Ten times a second for words, every frame for positions.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { CRATE as BOX } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';
import { loadOf } from '../sim/supply.js';
import { T } from './text.js';
import { panels, WHOLE } from './panels.js';
import { TOP, BACK } from './rack.js';

const LOW = 0.25, WANT = 0.5, cellsOf = (kind, U) => (kind === 'anvil' || kind === 'rain' ? U.load.ammo : kind === 'herd' ? U.load.ammo / U.main.mag : 10);       // cells in the row; anvil and rain: one per round, herd: one per magazine, the others: a tenth of the load each
const CRATE = '<svg viewBox="0 0 24 24"><path d="M3 9h18v11H3zM3 9l3-4h12l3 4M8 9v11M16 9v11"/><path class="no" d="M3 22L21 3"/></svg>', ARROW = '<svg class="ar" viewBox="0 0 24 24"><path d="M21 12l-10-8v5H3v6h8v5z"/></svg>';
// The look of the ammunition block, the charges and the depot signs is in docs/play/index.html (#ammo, #ab .ch, #depots).

export function createAmmo(stage) {
  const hud = document.getElementById('hud'), $ = q => document.querySelector(q);
  const el = document.createElement('div'); el.id = 'ammo'; $('#unit .bars').insertBefore(el, $('#unit .lbl')); el.innerHTML = '<div class="top"><b></b><em></em><em class="un"></em><em class="sp"></em><span class="st"></span></div><div class="row"></div>'; const [num, of, unit, spare, st] = el.firstChild.children, row = el.lastChild;
  const ch = document.createElement('span'); ch.className = 'ch'; $('#ab').append(ch);
  const box = document.createElement('div'); box.id = 'depots'; document.body.insertBefore(box, hud.nextSibling); const plate = (cls, svg) => { const e = document.createElement('div'); e.className = cls; e.innerHTML = svg + '<span></span>'; e.style.display = 'none'; box.append(e); return e; };
  const signs = L.depots.map(d => { const e = plate('sign', CRATE); e.dataset.go = 'depot:' + d.id; return { d, e }; }), ptr = plate('ptr', ARROW + CRATE), arrow = ptr.firstChild, box_ = { d: null, e: plate('sign box', CRATE), seen: false };       // box_: the nearest crate a jeep has set down (GDD C.36)
  const was = new WeakMap(), put = (e, k, v) => { let m = was.get(e); if (!m) was.set(e, m = {}); if (m[k] === v) return; m[k] = v; if (k === 'text') e.textContent = v; else if (k === 'class') e.className = v; else if (k === 'show') e.style.display = v ? '' : 'none'; else if (k[0] === '-') e.style.setProperty(k, v); else e.style[k] = v; };
  const v = new THREE.Vector3(), at = (x, y, z) => { v.set(x, y, z).project(stage.camera); return [(v.x + 1) / 2 * stage.W, (1 - v.y) / 2 * stage.H, v.z > 1]; };
  let kind = '', sys = '', cells = [], pods = [], longest = 1, clock = -9, last = null;

  function build(p) {
    kind = p.kind; sys = p.arsenal; const U = unitOf(kind, sys); row.textContent = ''; cells = Array.from({ length: cellsOf(kind, U) }, () => row.appendChild(document.createElement('i'))); pods = kind === 'rain' ? Array.from({ length: U.load.spare }, () => row.appendChild(document.createElement('u'))) : []; longest = 1;
  }
  /** A heavy unit has one load and no more: at the end the crew gets out (GDD C.22), and a depot only mends the hull. */
  const heavyWord = (p, dry, low, busy) => { const W = T.ammo.heavy; if (p.call) return W.out; if (p.supply === 1) return W.filling(Math.round(p.hp / p.maxHp * 100)); if (p.supply === 2) return W.queue; if (dry) return p.charges > 0 ? W.rest(T.ability[p.kind]) : W.gone; if (low) return W.last; return p.kind === 'rain' && busy ? T.ammo.pod(Math.ceil(p.reload)) : p.kind === 'anvil' && p.reload > 0.05 ? T.ammo.loading : busy ? T.ammo.belt : ''; };
  /** What the player has to know in one glance: how much, is it reloading, is it time to go. */
  function read(p, V) {
    const most = unitOf(p.kind, p.arsenal).load.ammo, load = loadOf(p), busy = p.reload > 0, dry = p.ammo < 1 && !(p.kind === 'rain' && p.spare > 0), foot = p.kind === 'wick', low = foot ? load < LOW : load <= LOW, fill = p.supply === 1;
    if (!busy) longest = 0.1; else longest = Math.max(longest, p.reload); const done = busy ? 1 - p.reload / longest : 0;
    let word = ''; if (!foot) word = heavyWord(p, dry, low, busy); else if (fill) word = T.ammo.filling(Math.round(load * 100)); else if (p.supply === 2) word = T.ammo.queue; else if (dry) word = T.ammo.dry; else if (low) word = T.ammo.low; else if (p.changing) word = T.ammo.mag;
    put(num, 'text', String(Math.floor(p.ammo))); put(of, 'text', `/ ${most}`); put(unit, 'text', foot ? T.ammo.of.wick : ''); put(spare, 'text', foot ? '' : p.spare > 0 && p.kind === 'rain' ? `· ${T.ammo.spare(p.spare)}` : word ? '' : '· ' + T.ammo.heavy.once); put(st, 'text', word); put(el, 'class', (dry ? 'low dry' : low ? 'low' : '') + (foot ? '' : ' one') + (fill && foot ? ' fill' : ''));
    const n = cells.length, full = p.ammo / most * n, swap = p.kind === 'rain' && busy; cells.forEach((c, i) => put(c, '--f', (swap ? Math.min(1, Math.max(0, done * n - i)) : Math.min(1, Math.max(0, full - i))).toFixed(2))); pods.forEach((c, i) => put(c, 'class', i < p.spare ? 'on' : ''));
    const left = p.kind === 'rain' ? (busy ? 0 : Math.floor(p.ammo)) : p.charges; put(ch, 'text', String(left)); put(ch, 'class', 'ch' + (left < 1 ? ' no' : ''));
    return { load: foot ? load : p.hp / p.maxHp, dry: foot && dry, low: foot && low, want: !(V?.step < 3) && (foot && (load < WANT || left < 1) || p.hp < p.maxHp * 0.4) };      // load: of what a depot gives this unit. A heavy one only gets its hull mended there (GDD C.22)
  }
  return {
    /** state, own slot, own unit as drawn */
    update(t, s, me, u) {
      const p = s.players[me], map = stage.rig.map > 0.5, air = p.kind === 'owl', foot = p.kind === 'wick', words = foot ? T.ammo : T.ammo.heavy, live = !p.down && s.phase !== 'dawn' && s.phase !== 'lost'; if (kind !== p.kind || sys !== p.arsenal) { build(p); last = null; } if (!last || t - clock > 0.1 || t < clock) { clock = t; last = read(p, s.teach); }
      const { load, dry, low } = last, whole = map || stage.rig.d > WHOLE, f = !whole && last.want ? 17.5 : 14; let best = null, bd = 1e9, want = last.want, o_ = null; panels.round(2);
      // Words only on the nearest one that works (over the whole city: only while it is needed); every other one is a mark of 16 pixels, struck out when it is closed, and says its name under the mouse (ART-071)
      let near = null, nd = 1e9; if (live) for (const o of signs) { const q = Math.hypot(o.d.x - u.x, o.d.z - u.z); if (o.d.air === air && (s.depots[o.d.id]?.on ?? true) && q < nd) { nd = q; near = o; } }
      for (const o of signs) {
        const { d, e } = o; if (d.air !== air || !live) { put(e, 'show', false); continue; } const D = s.depots[d.id], on = D?.on ?? true, far = Math.hypot(d.x - u.x, d.z - u.z); if (on && far < bd) { bd = far; best = o; }
        let [x, y, back] = at(d.x, map ? 0 : 10, d.z); if (!map && !whole && !d.air) { const [rx, rz] = L.racks[d.id]; [x, y, back] = at(d.x + rx, TOP, d.z + rz - BACK); y -= 12; }      // over the rack, 12 px above the north edge of its lid at full height; it does not come down with the rack (GD-214)
        const seen = !back && x > 20 && y > 20 && x < stage.W - 20 && y < stage.H - 20; o.seen = seen; put(e, 'show', seen); if (!seen) continue; const here = far < d.r, named = whole ? o === near && (want || load < 0.3) : o === near || !on && far < 60, say = !on ? T.ammo.off : here && p.supply === 1 ? words.filling(Math.round(load * 100)) : here && p.supply === 2 ? words.queue : here && want && (d.air || D?.up === 1) ? words.halt : words.depot;       // while the rack comes up (C-312) only its name: nothing is handed out yet, and whoever stands still already need not be told to
        { const w = named ? panels.wide(say, f, '700') + f * 2.9 : 18, h = named ? f * 1.8 : 18, X = x - w / 2; if (named && !whole) { const a = panels.other(1, X, y - h, X + w, y); if (a && a[3] + h + 8 < y + 70) y = a[3] + h + 8; } const B = whole ? y + h / 2 : y;      // the words stay, under the arrow that lies where they would be
          if (panels.wall(X, B - h, X + w, B + (whole ? 0 : 6)) || panels.other(1, X, B - h, X + w, B)) { o.seen = false; put(e, 'show', false); continue; } panels.claim(2, X, B - h, X + w, B); }
        put(e.lastChild, 'text', say);
        put(e, 'class', 'sign' + (on ? '' : ' off') + (named ? whole ? ' flat' : on && want && !here ? ' want' : '' : ' map')); put(e, 'transform', `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${whole ? '-50%' : '-100%'})`);
      }
      { let far = 1e9; if (!air && live) for (const c of s.crates ?? []) { const d = Math.hypot(c.x - u.x, c.z - u.z); if (c.left > 0.01 && !(p.kind === 'mule' && c.slot === me && p.hp >= p.maxHp) && d < far) { far = d; o_ = c; } } box_.d = o_; let seen = false;
        if (o_ && !whole) { const [x, y, back] = at(o_.x, 3, o_.z); seen = !back && x > 20 && y > 20 && x < stage.W - 20 && y < stage.H - 20; if (seen) { put(box_.e.lastChild, 'text', far < BOX.r && p.supply === 1 ? words.filling(Math.round((foot ? load : p.hp < p.maxHp ? p.hp / p.maxHp : loadOf(p)) * 100)) : T.ammo.crate(Math.max(1, Math.ceil(o_.left)))); put(box_.e, 'transform', `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`); } }
        if (seen) { const m = /translate\((-?[\d.]+)px, ?(-?[\d.]+)px/.exec(box_.e.style.transform), w = panels.wide(box_.e.lastChild.textContent, 14, '700') + 41; if (m) panels.claim(2, m[1] - w / 2, m[2] - 26, +m[1] + w / 2, +m[2]); } put(box_.e, 'show', seen); box_.seen = seen; if (o_ && !foot && loadOf(p) <= LOW && p.kind !== 'mule') want = true; if (o_ && far < bd) { bd = far; best = box_; } else if (!foot && !last.want) want = false; }
      const show = live && !map && best && want && !best.seen && p.supply === 0; put(ptr, 'show', !!show); if (!show) return;
      const [px, py, back] = at(best.d.x, 0, best.d.z), W = stage.W, H = stage.H, cx = W / 2, cy = H / 2, small = H < 520, dx = back ? (best.d.x - stage.rig.focus.x) * 9 : px - cx, dy = back ? (best.d.z - stage.rig.focus.z) * 7 : py - cy;       // an inner ring: the gate arrows keep the rim
      const k = Math.min(1, (cx - (small ? 210 : 270)) / Math.abs(dx || 1), (cy - (small ? 105 : 250)) / Math.abs(dy || 1)); const go = (best === box_ ? 'crate:' : 'depot:') + best.d.id; put(ptr.lastChild, 'text', best === box_ ? T.ammo.toCrate(Math.round(bd)) : words.to(Math.round(bd))); if (ptr.dataset.go !== go) ptr.dataset.go = go; put(ptr, 'class', 'ptr' + (dry || low ? ' dry' : '')); put(arrow, 'transform', `rotate(${Math.atan2(dy, dx).toFixed(1)}rad)`);
      const w = panels.wide(ptr.lastChild.textContent, 16.5, '700') + 74, X = cx + dx * k, Y0 = cy + dy * k; let Y = Y0; const open = y => y > 50 && y < H - 24 && !panels.wall(X - w / 2, y - 18, X + w / 2, y + 18, 6) && !panels.other(1, X - w / 2, y - 18, X + w / 2, y + 18, 4); for (let d = 0; d < H * 0.6; d += 10) { if (open(Y0 + d)) { Y = Y0 + d; break; } if (open(Y0 - d)) { Y = Y0 - d; break; } }
      panels.claim(2, X - w / 2, Y - 18, X + w / 2, Y + 18); put(ptr, 'transform', `translate(${X.toFixed(0)}px,${Y.toFixed(0)}px) translate(-50%,-50%)`);
    },
  };
}
