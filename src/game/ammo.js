// Ammunition and where to get more: the block in the unit panel, the charges on the ability button, a sign over every depot, and the pointer to the nearest one that works.
// Fed only by the match state (ammo, spare, charges, reload, belt, supply, depots[]), so it is the same online. Ten times a second for words, every frame for positions.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { UNITS } from '../shared/constants.js';
import { loadOf } from '../sim/supply.js';
import { T } from './text.js';

const LOW = 0.25, WANT = 0.5, CELLS = { anvil: UNITS.anvil.load.ammo, rain: UNITS.rain.load.ammo, wick: 10, owl: 10 };       // cells in the row; anvil and rain: one per round, the others: a tenth of the load each
const CRATE = '<svg viewBox="0 0 24 24"><path d="M3 9h18v11H3zM3 9l3-4h12l3 4M8 9v11M16 9v11"/></svg>', ARROW = '<svg class="ar" viewBox="0 0 24 24"><path d="M21 12l-10-8v5H3v6h8v5z"/></svg>';
// The look of the ammunition block, the charges and the depot signs is in docs/play/index.html (#ammo, #ab .ch, #depots).

export function createAmmo(stage) {
  const hud = document.getElementById('hud'), $ = q => document.querySelector(q);
  const el = document.createElement('div'); el.id = 'ammo'; $('#unit .bars').insertBefore(el, $('#unit .lbl')); el.innerHTML = '<div class="top"><b></b><em></em><em class="un"></em><em class="sp"></em><span class="st"></span></div><div class="row"></div>'; const [num, of, unit, spare, st] = el.firstChild.children, row = el.lastChild;
  const ch = document.createElement('span'); ch.className = 'ch'; $('#ab').append(ch);
  const box = document.createElement('div'); box.id = 'depots'; document.body.insertBefore(box, hud.nextSibling); const plate = (cls, svg) => { const e = document.createElement('div'); e.className = cls; e.innerHTML = svg + '<span></span>'; e.style.display = 'none'; box.append(e); return e; };
  const signs = L.depots.map(d => { const e = plate('sign', CRATE); e.dataset.go = 'depot:' + d.id; return { d, e }; }), ptr = plate('ptr', ARROW + CRATE), arrow = ptr.firstChild;
  const was = new WeakMap(), put = (e, k, v) => { let m = was.get(e); if (!m) was.set(e, m = {}); if (m[k] === v) return; m[k] = v; if (k === 'text') e.textContent = v; else if (k === 'class') e.className = v; else if (k === 'show') e.style.display = v ? '' : 'none'; else if (k[0] === '-') e.style.setProperty(k, v); else e.style[k] = v; };
  const v = new THREE.Vector3(), at = (x, y, z) => { v.set(x, y, z).project(stage.camera); return [(v.x + 1) / 2 * stage.W, (1 - v.y) / 2 * stage.H, v.z > 1]; };
  let kind = '', cells = [], pods = [], longest = 1, clock = -9, last = null;

  function build(p) {
    kind = p.kind; row.textContent = ''; cells = Array.from({ length: CELLS[kind] }, () => row.appendChild(document.createElement('i'))); pods = kind === 'rain' ? Array.from({ length: UNITS.rain.load.spare }, () => row.appendChild(document.createElement('u'))) : []; longest = 1;
  }
  /** A heavy unit has one load and no more: at the end the crew gets out (GDD C.22), and a depot only mends the hull. */
  const heavyWord = (p, dry, low, busy) => { const W = T.ammo.heavy; if (p.call) return W.out; if (p.supply === 1) return W.filling(Math.round(p.hp / p.maxHp * 100)); if (p.supply === 2) return W.queue; if (dry) return p.charges > 0 ? W.rest(T.ability[p.kind]) : W.gone; if (low) return W.last; return p.kind === 'rain' && busy ? T.ammo.pod(Math.ceil(p.reload)) : p.kind === 'anvil' && p.reload > 0.05 ? T.ammo.loading : ''; };
  /** What the player has to know in one glance: how much, is it reloading, is it time to go. */
  function read(p) {
    const most = UNITS[p.kind].load.ammo, load = loadOf(p), busy = p.reload > 0, dry = p.ammo < 1 && !(p.kind === 'rain' && p.spare > 0), foot = p.kind === 'wick', low = foot ? load < LOW : load <= LOW, fill = p.supply === 1;
    if (!busy) longest = 0.1; else longest = Math.max(longest, p.reload); const done = busy ? 1 - p.reload / longest : 0;
    let word = ''; if (!foot) word = heavyWord(p, dry, low, busy); else if (fill) word = T.ammo.filling(Math.round(load * 100)); else if (p.supply === 2) word = T.ammo.queue; else if (dry) word = T.ammo.dry; else if (low) word = T.ammo.low; else if (p.changing) word = T.ammo.mag;
    put(num, 'text', String(Math.floor(p.ammo))); put(of, 'text', `/ ${most}`); put(unit, 'text', T.ammo.of[p.kind]); put(spare, 'text', foot ? '' : p.spare > 0 && p.kind === 'rain' ? `· ${T.ammo.spare(p.spare)}` : '· ' + T.ammo.heavy.once); put(st, 'text', word); put(el, 'class', (dry ? 'low dry' : low ? 'low' : '') + (foot ? '' : ' one') + (fill && foot ? ' fill' : ''));
    const n = cells.length, full = p.ammo / most * n, swap = p.kind === 'rain' && busy; cells.forEach((c, i) => put(c, '--f', (swap ? Math.min(1, Math.max(0, done * n - i)) : Math.min(1, Math.max(0, full - i))).toFixed(2))); pods.forEach((c, i) => put(c, 'class', i < p.spare ? 'on' : ''));
    const left = p.kind === 'rain' ? (busy ? 0 : Math.floor(p.ammo)) : p.charges; put(ch, 'text', String(left)); put(ch, 'class', 'ch' + (left < 1 ? ' no' : ''));
    return { load: foot ? load : p.hp / p.maxHp, dry: foot && dry, low: foot && low, want: foot && (load < WANT || left < 1) || p.hp < p.maxHp * 0.4 };      // load: of what a depot gives this unit. A heavy one only gets its hull mended there (GDD C.22)
  }
  return {
    /** state, own slot, own unit as drawn */
    update(t, s, me, u) {
      const p = s.players[me], map = stage.rig.map > 0.5, air = p.kind === 'owl', foot = p.kind === 'wick', words = foot ? T.ammo : T.ammo.heavy, live = !p.down && s.phase !== 'dawn' && s.phase !== 'lost'; if (kind !== p.kind) { build(p); last = null; } if (!last || t - clock > 0.1 || t < clock) { clock = t; last = read(p); }
      const { load, dry, low, want } = last; let best = null, bd = 1e9;
      for (const o of signs) {
        const { d, e } = o; if (d.air !== air || !live) { put(e, 'show', false); continue; } const on = s.depots[d.id]?.on ?? true, far = Math.hypot(d.x - u.x, d.z - u.z); if (on && far < bd) { bd = far; best = o; }
        const [x, y, back] = at(d.x, map ? 0 : 10, d.z), seen = !back && x > 20 && y > 20 && x < stage.W - 20 && y < stage.H - 20; o.seen = seen; put(e, 'show', seen); if (!seen) continue;
        const here = far < d.r; put(e.lastChild, 'text', !on ? T.ammo.off : here && p.supply === 1 ? words.filling(Math.round(load * 100)) : here && p.supply === 2 ? words.queue : here && want ? words.halt : words.depot);
        put(e, 'class', 'sign' + (on ? '' : ' off') + (map ? ' map' : on && want && !here ? ' want' : '')); put(e, 'transform', `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${map ? '-50%' : '-100%'})`);
      }
      const show = live && !map && best && want && !best.seen && p.supply === 0; put(ptr, 'show', !!show); if (!show) return;
      const [px, py, back] = at(best.d.x, 0, best.d.z), W = stage.W, H = stage.H, cx = W / 2, cy = H / 2, small = H < 520, dx = back ? (best.d.x - stage.rig.focus.x) * 9 : px - cx, dy = back ? (best.d.z - stage.rig.focus.z) * 7 : py - cy;       // an inner ring: the gate arrows keep the rim; above the unit while the upgrade cards are up below it
      const k = Math.min(1, (cx - (small ? 210 : 270)) / Math.abs(dx || 1), (cy - (small ? 105 : 250)) / Math.abs(dy || 1)); put(ptr.lastChild, 'text', words.to(Math.round(bd))); if (ptr.dataset.go !== 'depot:' + best.d.id) ptr.dataset.go = 'depot:' + best.d.id; put(ptr, 'class', 'ptr' + (dry || low ? ' dry' : '')); put(arrow, 'transform', `rotate(${Math.atan2(dy, dx).toFixed(1)}rad)`);
      put(ptr, 'transform', `translate(${(cx + dx * k).toFixed(0)}px,${(cy + (p.offer >= 0 && dy > 0 ? -1 : 1) * dy * k).toFixed(0)}px) translate(-50%,-50%)`);
    },
  };
}
