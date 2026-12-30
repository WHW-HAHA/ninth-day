// Online, a player who gives no sign of life for 45 seconds (20 while the squads still muster, C-162) has his seat played by the computer (src/net/room.js). This is the way back: when he presses, taps or pushes anything (input.hand) the page tells the
// server that somebody is there (session.touch), and one line at his squad says so meanwhile. No commands go out while the computer drives: a route that ends or a key that stays down must not look like somebody who has come back.
// What brings him back does only that: no shot, no ability, no call, no switch to holding fire. An order to walk is kept (input.js) and carried out as soon as the seat is his again.
// While the seat is his, anything that moves on the page (input.here) tells the server that somebody is there, also on the bulletin after a match, on the map and while he drags the picture.
import * as THREE from 'three';
import { UNITS } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';
import { T } from './text.js';

const WAIT = 2000;                                                     // milliseconds one press goes on asking; how often that reaches the server is the session's affair
const FOOT = 3.2, HEAD = 5, GAP = 12;                                  // metres from the middle of the unit to the line, beyond its own radius: on the side of the camera, on the far side (they are tall, and the drone flies there); pixels more
const CSS = `#away{position:fixed;left:0;top:0;z-index:2;pointer-events:none;white-space:nowrap;font:600 max(14px,calc(var(--u)*1.05))/1.3 var(--sans);color:var(--ink);background:var(--plate);box-shadow:inset 3px 0 0 var(--amber);padding:.38em .85em .42em 1em;opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s;will-change:transform}
#away b{font-weight:600;color:var(--amber)}#away.on{opacity:1;visibility:visible}`;

export function createTakeover() {
  const style = document.createElement('style'); style.textContent = CSS; document.head.append(style); const o = document.createElement('div'); o.id = 'away'; o.setAttribute('role', 'status'); o.innerHTML = '<span></span> · <b></b>'; document.body.append(o); o.firstChild.textContent = T.away.who;
  const v = new THREE.Vector3(); let since = 0, was = '', at = '', told = 0, w = 0, h = 0, seat = null;
  /** At the squad and never on it: behind it as seen from its gate, so that the street it shoots down stays free. Out of the picture (dragged away, the whole map): under the clock. */
  function place(stage, u, p) {
    const { W, H } = stage, r = UNITS[p.kind].r, up = (L.GATES[p.gate]?.d[1] ?? 0) > 0.5; v.set(u.x, 0, u.z + (up ? -r - HEAD : r + FOOT)).project(stage.camera); let x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H + (up ? -GAP - h : GAP);
    if (stage.rig.map > 0.3 || v.z > 1 || x < 0 || x > W || y < 60 || y > H - h - 8) { x = W / 2; y = H * 0.2; } x = Math.min(W - w / 2 - 8, Math.max(w / 2 + 8, x)); const q = `translate(${Math.round(x - w / 2)}px,${Math.round(y)}px)`; if (q !== at) o.style.transform = at = q;
  }
  return {
    /** Once a frame, when the picture has its place. lent: the computer has my seat and I may have it back; quiet: it is not the moment for a line about it. */
    frame(input, session, stage, u, lent, quiet) {
      const now = performance.now(), p = session.state.players[session.me]; if (!lent) since = now; const asks = lent && input.hand > since && now - input.hand < WAIT;
      if (asks || !p.bot && input.here > told || session !== seat) { told = now; seat = session; session.touch?.(); }       // the last: he has just come in, perhaps to a seat he left to the computer
      const key = lent && !quiet && !asks && session.status === 'live' ? (input.touch ? 'touch' : 'mouse') : '';
      if (key !== was) { was = key; o.classList.toggle('on', !!key); if (key) { o.lastChild.textContent = T.away[key]; w = o.offsetWidth; h = o.offsetHeight; } } if (key) place(stage, u, p);
    },
  };
}
