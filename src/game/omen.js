// What the lamps of a city do when a line is lost and when it is taken back (C-093).
//   lost       the lamps of the neighbourhood go out one after the other, from the fallen barricade on.
//   regained   they come up again, from the barricade outwards. Amber: they are ours.
// Taken out: the Gaze (12-29), and with C-161 the cold column of light and the Tally, both of the old story. Nothing of LOGOS is put in their place before there is a picture of it.
import { layout as L } from '../shared/layout.js';
import { DAY } from './day.js';

const { sin, hypot, min, floor } = Math, hash = n => { const s = sin(n * 78.233) * 43758.5453; return s - floor(s); };

// .count: main.js still hands the Tally to the list of notices at every wave; the line is not shown
const CSS = `#feed .count{display:none}
@media (min-height:521px){body.city #end h2{font-size:clamp(26px,5.5vmin,60px)}}
@media (min-width:1000px) and (min-height:521px){body.city #end{background:linear-gradient(90deg,rgb(4 6 8/.62),rgb(4 6 8/.10) 70%);place-items:center start;padding-left:min(5vw,5em)}body.city #end .doc{width:min(45em,60vw)}}`;
export function createOmen({ fx, ash, audio }) {
  if (!L.free) return null; const mids = L.zones.map(z => [(z.rect[0] + z.rect[2]) / 2, (z.rect[1] + z.rect[3]) / 2]), out = [null, null, null], back = [null, null, null], thin = L.zones.map(() => ({ dark: false, light: 1 })), css = document.createElement('style'); css.textContent = CSS; document.head.append(css);
  let now = 0;
  const far = (i, o) => hypot(mids[i][0] - o.x, mids[i][1] - o.z);
  return {
    /** Asked for by main.js at every wave. */
    tally: () => ({ n: 0, less: 0 }),
    /** The last page of a city stands aside for the view from the roof (vista.js). */
    page() { document.body.classList.add('city'); },
    /** What is left of the lamps of neighbourhood i, 0..1 (above 1 for a moment when they come back). */
    lamp(i) {
      let v = 1; const k = L.zones[i].line, o = out[k], b = back[k];
      if (o) { const u = now - o.t - far(i, o) / 150; if (u > 0) v = u < 0.12 ? 0.5 : 0; } else if (b) { const u = now - b.t - far(i, b) / 90; v = u < 0 ? 0 : u < 0.5 ? (hash(floor(now * 17) + i * 3.1) > 0.55 ? 0.8 : 0.05) : 1 + 0.9 * Math.exp(-(u - 0.5) * 2.6); }
      return v;
    },
    /** For the day, which has no lamps: the air over a lost line is a third as thick as over a neighbourhood that has gone dark. */
    air(zones) { if (!out[0] && !out[1] && !out[2]) return zones; zones.forEach((z, i) => { const o = out[L.zones[i].line], q = thin[i]; q.dark = z.dark; q.light = o && now - o.t - far(i, o) / 60 > 0 ? min(z.light, 0.12) : z.light; }); return thin; },
    /** Line k is gone or back. e: the event; s: the state. seen: where the player looks. */
    lost(k, s, seen) {
      let b = -1, d = 1e9; L.zones.forEach((z, i) => { if (z.line !== k) return; let g = 1e9; L.GATES.forEach((q, j) => { if (q.line === k && s.gates[j].broken) g = min(g, hypot(q.x - mids[i][0], q.z - mids[i][1])); }); const v = hypot(seen.x - mids[i][0], seen.z - mids[i][1]) + g * 0.6; if (v < d) { d = v; b = i; } });       // of the neighbourhoods behind a fallen barricade, the one nearest to whoever is watching
      const z = L.zones[b], [x, y] = z ? z.relay : [0, 0]; back[k] = null; out[k] = { t: now, x, z: y }; ash?.lose(k, x, y); audio.lightOff(); return { x, z: y };
    },
    regained(k, s, seen) { let g = L.GATES.find((q, j) => q.line === k && !s.gates[j].broken) ?? L.TOWER, d = 1e9; L.GATES.forEach((q, j) => { const v = hypot(q.x - seen.x, q.z - seen.z); if (q.line === k && !s.gates[j].broken && v < d) { d = v; g = q; } }); out[k] = null; back[k] = { t: now, x: g.x, z: g.z }; ash?.relight(k); audio.lightOn(); fx.wave(g.x, g.z, 60, 2.4, ...(DAY ? [0.9, 0.6, 0.2] : [1.5, 0.75, 0.2])); return g; },
    /** The state as it is, without a show. */
    jump(lines) { for (let k = 0; k < 3; k++) { back[k] = null; out[k] = lines?.[k]?.lost ? { t: -1e4, x: 0, z: 0 } : null; } ash?.jump(lines); },
    frame(dt, t) { now = t; },
  };
}
