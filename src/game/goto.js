// Click a notice, go there: whatever on the screen carries data-go="..." sends the player's own unit to that event by the same route as a right click.
// Keys: gate:<index>, depot:<index>, crate:<id>, call:<kind> (the nearest depot, to call in a heavy unit there: callin.js), zone:<index> (its relay box), tower:0, chief:0 (within reach of the beast or boss the match ends with, and after it as it walks), at:<x>,<z> (a teammate's call), self (only brings the picture back).
// The stick, WASD or a right click take over at any time; clicking the same notice again stops.
import { UNITS } from '../shared/constants.js';
import { unitOf } from '../shared/federations.js';
import { layout as L } from '../shared/layout.js';

const BACK = { anvil: 14, wick: 12, rain: UNITS.rain.main.min + 15, owl: 8, mule: 16, herd: 11 }, LOST = 30;      // metres behind the barricade; that much further in when it is down
const CSS = '[data-go]{pointer-events:auto!important;cursor:pointer;touch-action:none}[data-go]:hover{filter:brightness(1.25)}.edge[data-go]::after,.tag[data-go]::after,#depots .ptr[data-go]::after{content:"";position:absolute;inset:-12px}#feed [data-go]{padding:.25em 0;margin:-.25em 0;text-decoration:underline;text-decoration-color:#fff4;text-underline-offset:.3em}#hud.whole #feed [data-go],body.menu [data-go],body.done [data-go],body.picking [data-go]{pointer-events:none!important}';

export function createGoto({ nav, cam, say, shut }) {
  const add = t => { const e = document.createElement('style'); e.textContent = t; document.head.append(e); return e; }; add(CSS); const mark = add('');
  let key = '', at = [0, 0], next = 0, s = null, me = 0, u = null, shop = -1, arrived = false;
  const setKey = k => { if (k === key) return; key = k; mark.textContent = k ? `[data-go="${k}"]{outline:2px solid #ffb25a;outline-offset:4px;border-radius:3px}` : ''; };
  /** Where to stand for an event, for this kind of unit, as things are now. */
  function spot(k) {
    const [t, v] = k.split(':'), p = s.players[me], i = +v;
    if (t === 'gate') { const g = L.GATES[i]; if (!g) return null; const b = BACK[p.kind] + (s.gates[i].broken && p.kind !== 'owl' ? LOST : 0); return [g.x - g.d[0] * b, g.z - g.d[1] * b]; }
    if (t === 'depot') {
      const air = p.kind === 'owl', far = d => Math.hypot(d.x - u.x, d.z - u.z), open = d => d.air === air && (s.depots[d.id]?.on ?? true), d = L.depots[i] && open(L.depots[i]) ? L.depots[i] : L.depots.filter(open).sort((a, b) => far(a) - far(b))[0]; if (!d) return null;
      const l = far(d) || 1, r = Math.min(l, d.r * 0.4); return [d.x + (u.x - d.x) / l * r, d.z + (u.z - d.z) / l * r];
    }
    if (t === 'crate') { const o = s.crates?.find(o => o.id === i); return o ? [o.x, o.z] : null; }
    if (t === 'call') {      // on foot, so any ground depot; it stays with the one it has picked as long as that is lit
      const far = d => Math.hypot(d.x - u.x, d.z - u.z), open = d => !d.air && (s.depots[d.id]?.on ?? true); if (shop < 0 || !open(L.depots[shop])) shop = L.depots.filter(open).sort((a, b) => far(a) - far(b))[0]?.id ?? -1; if (shop < 0) return null;
      const d = L.depots[shop], l = far(d) || 1, r = Math.min(l, d.r * 0.4); return [d.x + (u.x - d.x) / l * r, d.z + (u.z - d.z) / l * r];
    }
    if (t === 'zone') return L.zones[i]?.relay ?? null;
    if (t === 'tower') { const l = Math.hypot(u.x - L.TOWER.x, u.z - L.TOWER.z) || 1, r = L.TOWER.r + 9; return [L.TOWER.x + (u.x - L.TOWER.x) / l * r, L.TOWER.z + (u.z - L.TOWER.z) / l * r]; }
    if (t === 'chief') { const f = s.foes.find(f => f.type === 'boss' || f.type === 'siege'); if (!f) return null; const m = unitOf(p.kind, p.arsenal).main, l = Math.hypot(u.x - f.x, u.z - f.z) || 1, r = Math.min(l, Math.max((m.min ?? 0) + 20, Math.min(60, m.range * 0.6))); return [f.x + (u.x - f.x) / l * r, f.z + (u.z - f.z) / l * r]; }
    if (t === 'at') { const q = v.split(',').map(Number); return q.every(Number.isFinite) ? q : null; }
    return null;
  }
  const send = q => { at = q; nav.go(s.players[me].kind, u.x, u.z, q[0], q[1]); };
  function press(k) {
    if (k === 'self') { cam.home(); return; } if (!s || !u || s.players[me].down || s.phase === 'dawn' || s.phase === 'lost') return; arrived = false; if (k === key) { if (s.teach) return; /* a newcomer taps twice: that is not "stay here" */ nav.stop(); setKey(''); return; }
    shop = -1; const q = spot(k); if (!q) return; send(q); setKey(k); cam.home(); shut(); say(k);
  }
  document.addEventListener('pointerdown', e => { const o = e.target.closest?.('[data-go]'); if (!o || !document.body.classList.contains('play')) return; e.preventDefault(); e.stopPropagation(); press(o.dataset.go); }, true);
  return {
    press, get key() { return key; }, /** The last walk ended where it was meant to, not by an order of the player's own. */ get arrived() { return arrived; }, reset() { setKey(''); s = u = null; },
    /** Every frame, before the devices are read. A gate that falls or a depot that goes dark on the way moves the destination. */
    update(now, state, slot, unit) {
      s = state; me = slot; u = unit; if (!key) return; if (!nav.pts || nav.want[0] !== at[0] || nav.want[1] !== at[1]) { arrived = !nav.pts && Math.hypot(u.x - at[0], u.z - at[1]) < 2; setKey(''); return; }
      if (now < next) return; next = now + 0.5; const q = spot(key); if (!q) { nav.stop(); setKey(''); } else if (Math.hypot(q[0] - at[0], q[1] - at[1]) > 8) send(q);
    },
  };
}
