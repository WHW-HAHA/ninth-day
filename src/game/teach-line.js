// The one line that says what to do next (C-189, GDD C.39), lower middle: #learn, which until now only taught a finger to walk. The rules say which step is due (state.teach, src/sim/teach.js); here are only the words, where a press
// on the line leads, the tick when a step is done, and the way back to the gate. Nothing in it knows Block 8: another map with a state.teach of the same shape gets the same line.
import { layout as L } from '../shared/layout.js';
import { T, gateName } from './text.js';
import { KEY } from './callin.js';
import { fan } from './cards.js';

const LATE = 8, TICK = 1.2, FAR = 40, KEEP = 'ls.taught';              // seconds a line waits for somebody who has played the lesson before; how long the tick stands; metres from his gate from which he is told the way back
/* Over "F back to unit" with a mouse, between the sticks with fingers, and one row up there while the work line has that place. A press leads somewhere: the small triangle of the bulletins. */
const CSS = `#hud.teach #pings{display:none}#hud #learn.step{display:flex;align-items:center;gap:.5em;font-size:1.1em;bottom:3.1em;padding:.5em 1.1em .55em}#learn[data-call]{pointer-events:auto;cursor:pointer;touch-action:none}#learn[data-call]:hover{filter:brightness(1.25)}
#learn.step:is([data-go],[data-call])::before{content:"";border:.34em solid #0000;border-left:.5em solid var(--amber);margin-right:-.2em}#learn.ok{color:var(--dim)}#learn.ok::before{content:"";width:.36em;height:.72em;border:solid var(--amber);border-width:0 .17em .17em 0;transform:rotate(42deg);margin:-.15em .2em 0 .1em}
#learn.nudge{animation:nudge 1.8s ease-out 1}@keyframes nudge{0%,55%{background:var(--amber);color:var(--bg)}}
#hud.touch #learn.step{bottom:var(--b);min-height:46px;width:max-content;max-width:calc(100vw - 2*(var(--stick) + var(--x) + 22px));white-space:normal}#hud.touch #work:not([style*="none"])~#learn.step{bottom:calc(var(--b) + 3.6em)}
#end .did{display:block;color:var(--ink);font-size:1.15em;font-weight:600;margin-top:.35em}`;

/** He has played it to the end once: from now on every line gives him time to do it unasked. */
export const taught = () => { try { localStorage.setItem(KEEP, '1'); } catch { /* private window */ } };
const knows = () => { try { return localStorage.getItem(KEEP) === '1'; } catch { return false; } };

export function createTeachLine() {
  { const e = document.createElement('style'); e.textContent = CSS; document.head.append(e); }
  let step = 0, shown = false, ticked = 0, until = -9, words = '', old = false, back = {};
  /** The nearest crates that are open. */
  const depot = (s, u) => { let best = 0, near = 1e9; for (const d of L.depots) { const q = Math.hypot(d.x - u.x, d.z - u.z); if (!d.air && (s.depots[d.id]?.on ?? true) && q < near) { near = q; best = d.id; } } return 'depot:' + best; };
  function due(V, s, p, u, touch) {
    const say = T.teach.step[V.step - 1](touch, gateName(V.gate), KEY.anvil); switch (V.step) {
      case 1: return { text: say, go: 'gate:' + V.gate, cls: V.nudge ? 'nudge' : '' }; case 3: return { text: say, go: depot(s, u) }; case 4: return { text: say, go: 'zone:' + V.zone };
      case 5: return p.call ? { text: T.callin.wait(T.kind[p.call]) } : { text: touch && !fan.open ? T.callkey.first : say, call: V.call }; default: return { text: say };
    }
  }
  return {
    reset() { step = ticked = 0; shown = false; until = -9; back = {}; old = knows(); },
    /** Ten times a second: { text, go: a key of goto.js, call: a unit to call, cls }, or null while there is nothing to say. */
    read(t, s, p, u, touch) {
      const V = s.teach; if (shown && ticked !== step && V.did[step - 1] && (step !== V.step || V.done)) { ticked = step; until = t + TICK; } if (step !== V.step) { step = V.step; shown = false; }
      if (p.down || p.bot || s.phase === 'dawn' || s.phase === 'lost') return null; const g = L.GATES[V.gate], away = Math.hypot(g.x - u.x, g.z - u.z) > FAR;
      if ((step === 3 || step === 5) && V.did[step - 1]) back[step] = away && (back[step] ?? true);      // once a step: a tank that later drives off on its own is not called back
      if (t < until) return { text: words, cls: 'ok' }; if (V.show && (!old || V.t >= LATE)) { const q = due(V, s, p, u, touch); shown = true; words = q.text; return q; }
      return back[step] ? { text: T.teach.back(gateName(V.gate)), go: 'gate:' + V.gate } : null;
    },
  };
}
