// The signs of the machine in a match (C-093, STYLE.md 0.4): never there, exact, indifferent, from above. Cold white belongs to it alone. No figure, no voice, no emblem.
//   the Gaze   before every wave a bar of light crosses the whole city at one speed; lamps under it sink; then two seconds without a sound or a step.
//   the Fall   the moment a line is lost, one column of light stands on a neighbourhood of it, and the lamps there go out from that place on.
//   the Tally  a number that only goes down. Every one of ours who falls in this match is taken off it.
//   Relight    a line taken back: its lamps come up again, from the barricade outwards. That one is ours, so it is amber.
// The light itself is omen-light.js. Draws: one for the Gaze, one for the Fall, and only while they show.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { state as war } from '../portal/war.js';
import { DAY } from './day.js';
import { omenU, BAND } from './omen-light.js';
import { T } from './text.js';

const { sin, cos, hypot, min, max, floor } = Math, clamp = (v, a, b) => min(b, max(a, v)), hash = n => { const s = sin(n * 78.233) * 43758.5453; return s - floor(s); };
/** Seconds: the crossing, the silence after it, the column. */
export const GAZE = 11, HUSH = 2, FALL = 3.2;
const SQUAD = 4, DIM = 0.55;                                               // SQUAD: people in a unit. DIM: what is left of a lamp under the Gaze

const CSS = `#tally{grid-column:1;display:grid;grid-template-columns:auto 1fr;gap:.1em 1em;align-items:baseline;margin-top:1.3em;border-top:1px solid var(--rule);padding-top:.7em}#tally span{color:var(--dim);font-size:.85em}#tally i{font-style:normal;color:var(--dim);font-size:.85em;grid-column:2}#tally b{font:700 2.9em/1 var(--cond);font-variant-numeric:tabular-nums;color:#d9e8f6;letter-spacing:.01em}
#feed .count{border-color:#a9c4dc;font-variant-numeric:tabular-nums}
@media (min-height:521px){body.city #end h2{font-size:clamp(26px,5.5vmin,60px)}}
@media (min-width:1000px) and (min-height:521px){body.city #end{background:linear-gradient(90deg,rgb(4 6 8/.62),rgb(4 6 8/.10) 70%);place-items:center start;padding-left:min(5vw,5em)}body.city #end .doc{width:min(45em,60vw)}}`;
export function createOmen({ scene, fx, ash, audio }) {
  if (!L.free) return null; const { uGaze, uFall } = omenU, mids = L.zones.map(z => [(z.rect[0] + z.rect[2]) / 2, (z.rect[1] + z.rect[3]) / 2]), off = L.zones.map(() => 0), out = [null, null, null], back = [null, null, null], thin = L.zones.map(() => ({ dark: false, light: 1 })), start = war(Date.now()).alive;
  const mat = (vs, fs, o) => new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: vs, fragmentShader: fs, ...o }));
  // the Gaze seen from the side: the thin curtain the bar on the ground hangs from. Two upright sheets, at the front and at the back edge
  const sheet = mat('uniform vec4 uGaze;varying vec2 q;varying vec3 w;void main(){vec2 d=uGaze.xy,s=vec2(-d.y,d.x),p=d*(uGaze.z-position.z)+s*position.x*560.;w=vec3(p.x,position.y*150.,p.y);q=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    `varying vec2 q;varying vec3 w;uniform vec4 uGaze;uniform float uT;void main(){float l=.75+.25*sin(w.x*.9+w.z*.9)*sin(w.x*.21-w.z*.17+1.);gl_FragColor=vec4(vec3(.62,.80,1.)*uGaze.w*l*${DAY ? '.030' : '.018'}*pow(1.-q.y,1.8),1.);}`, { uniforms: { uGaze, uT: { value: 0 } } });
  { const p = []; for (const z of [0, BAND]) p.push(-1, 0, z, 1, 0, z, 1, 1, z, -1, 0, z, 1, 1, z, -1, 1, z); sheet.geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); }
  // the Fall: one upright cylinder with an edge like a ruled line, the same all the way up, as high as anybody can see
  const col = mat('uniform vec4 uFall;varying vec3 n,v;varying float y;void main(){vec3 w=vec3(uFall.x+position.x*uFall.z,position.y*320.,uFall.y+position.z*uFall.z);y=w.y;n=mat3(viewMatrix)*vec3(position.x,0.,position.z);vec4 m=viewMatrix*vec4(w,1.);v=-m.xyz;gl_Position=projectionMatrix*m;}',
    `varying vec3 n,v;varying float y;uniform vec4 uFall;void main(){vec3 u=normalize(v),k=normalize(n);float c=abs(dot(normalize(vec3(k.xy,k.z)),u)),e=smoothstep(.0,.10,c);gl_FragColor=vec4(vec3(.66,.83,1.)*uFall.w*e*(.50+.50*c+.9*(1.-smoothstep(.10,.34,c)))*${DAY ? '.24' : '.15'}*(.55+.45*smoothstep(0.,16.,y)),1.);}`, { uniforms: { uFall }, side: THREE.FrontSide });
  { const g = new THREE.CylinderGeometry(1, 1, 1, 48, 1, true).translate(0, 0.5, 0); col.geometry = g; }
  for (const m of [sheet, col]) { m.frustumCulled = false; m.visible = false; m.layers.set(1); m.renderOrder = 7; m.name = 'omen'; scene.add(m); }

  let reach = 400, way = [1, 0], wave = -1, still = false, fallT = -99, now = 0, hushed = -1;
  /** Which way it comes changes from wave to wave; it is never square to the picture. */
  function course(n) { const a = (n * 2.399 + 0.5) % 6.2832; way = [cos(a), sin(a)]; reach = 0; for (const [x, z] of L.outline) reach = max(reach, Math.abs(x * way[0] + z * way[1])); reach += 30; }
  const far = (i, o) => hypot(mids[i][0] - o.x, mids[i][1] - o.z);
  const api = {
    get still() { return still; }, get gazing() { return uGaze.value.w > 0; }, start,
    /** The number, with the fallen of this match off it. */
    tally: s => ({ n: start - (s.stats.deaths ?? 0) * SQUAD, less: (s.stats.deaths ?? 0) * SQUAD }),
    /** The Tally on the last page of a city: under the three numbers of the match the one that only goes down. The page stands aside for the view from the roof (vista.js). */
    page(s) {
      const e = document.querySelector('#end .sum'); if (!e) return; document.body.classList.add('city'); let o = document.getElementById('tally');
      if (!o) { const q = document.createElement('style'); q.textContent = CSS; document.head.append(q); o = document.createElement('div'); o.id = 'tally'; e.after(o); }
      const { n, less } = api.tally(s), f = v => v.toLocaleString('en-US'); o.innerHTML = `<span>${T.tally.name}</span><b>${f(n)}</b><i>${T.tally.less(less ? f(less) : 0)}</i>`;
    },
    /** What is left of the lamps of neighbourhood i, 0..1 (above 1 for a moment when they come back). */
    lamp(i) {
      let v = 1; const k = L.zones[i].line, o = out[k], b = back[k];
      if (o) { const u = now - o.t - far(i, o) / 150; if (u > 0) v = u < 0.12 ? 0.5 : 0; } else if (b) { const u = now - b.t - far(i, b) / 90; v = u < 0 ? 0 : u < 0.5 ? (hash(floor(now * 17) + i * 3.1) > 0.55 ? 0.8 : 0.05) : 1 + 0.9 * Math.exp(-(u - 0.5) * 2.6); }
      return v;       // 12-29: the Gaze no longer dims the lamps (the user: it goes dark after the bar has passed)
    },
    /** For the day, which has no lamps: the air over a lost line is a third as thick as over a neighbourhood that has gone dark. */
    air(zones) { if (!out[0] && !out[1] && !out[2]) return zones; zones.forEach((z, i) => { const o = out[L.zones[i].line], q = thin[i]; q.dark = z.dark; q.light = o && now - o.t - far(i, o) / 60 > 0 ? min(z.light, 0.12) : z.light; }); return thin; },
    /** Line k is gone or back. e: the event; s: the state. seen: where the player looks. */
    lost(k, s, seen) {
      let b = -1, d = 1e9; L.zones.forEach((z, i) => { if (z.line !== k) return; let g = 1e9; L.GATES.forEach((q, j) => { if (q.line === k && s.gates[j].broken) g = min(g, hypot(q.x - mids[i][0], q.z - mids[i][1])); }); const v = hypot(seen.x - mids[i][0], seen.z - mids[i][1]) + g * 0.6; if (v < d) { d = v; b = i; } });       // of the neighbourhoods behind a fallen barricade, the one nearest to whoever is watching
      const z = L.zones[b], [x, y] = z ? z.relay : [0, 0]; back[k] = null; out[k] = { t: now, x, z: y }; uFall.value.set(x, y, 7.5, 0); fallT = now; ash?.lose(k, x, y); audio.lightOff(); return { x, z: y };
    },
    regained(k, s, seen) { let g = L.GATES.find((q, j) => q.line === k && !s.gates[j].broken) ?? L.TOWER, d = 1e9; L.GATES.forEach((q, j) => { const v = hypot(q.x - seen.x, q.z - seen.z); if (q.line === k && !s.gates[j].broken && v < d) { d = v; g = q; } }); out[k] = null; back[k] = { t: now, x: g.x, z: g.z }; ash?.relight(k); audio.lightOn(); fx.wave(g.x, g.z, 60, 2.4, ...(DAY ? [0.9, 0.6, 0.2] : [1.5, 0.75, 0.2])); return g; },
    /** The state as it is, without a show. */
    jump(lines) { for (let k = 0; k < 3; k++) { back[k] = null; out[k] = lines?.[k]?.lost ? { t: -1e4, x: 0, z: 0 } : null; } fallT = -99; still = false; uGaze.value.w = uFall.value.w = 0; off.fill(0); sheet.visible = col.visible = false; ash?.jump(lines); },
    frame(dt, t, s, quiet) {
      now = t; const left = s.phaseLen - s.phaseT, before = (s.phase === 'muster' || s.phase === 'lull') && s.phaseLen > 0, u = before ? GAZE + HUSH - left : -1;       // seconds since the bar set out
      for (let i = 0; i < off.length; i++) if (off[i] > 0) off[i] -= dt;
      if (u >= 0 && u < GAZE) { if (wave !== s.wave || !uGaze.value.w) { wave = s.wave; course(s.wave + 1); } const at = -reach + 2 * reach * u / GAZE; uGaze.value.set(way[0], way[1], at, min(1, u * 3, (GAZE - u) * 3)); for (let i = 0; i < off.length; i++) { const d = at - mids[i][0] * way[0] - mids[i][1] * way[1]; if (d > 0 && d < BAND) off[i] = 0.75; } } else uGaze.value.w = 0;
      sheet.visible = false; still = u >= GAZE; if (still && hushed !== s.wave && !quiet) { hushed = s.wave; audio.still(max(0.2, left)); } if (!before) hushed = -1;
      const f = now - fallT; uFall.value.w = f >= 0 && f < FALL ? (f < 0.05 ? 0.6 : 1) : 0; col.visible = uFall.value.w > 0;         // there, and then not there
    },
  };
  return api;
}
