// Light gives sight (GDD C.28), the picture's half: the rules' own map of what somebody can see (src/shared/sight.js), made into a small soft picture that the crowd is dimmed by.
// One texel per 4 m cell, 1 where it is seen. Drawn with the units where the page shows them, so a torch and the bodies in it move together.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { Sight } from '../shared/sight.js';
import { G } from './look.js';
import { DAY } from './day.js';

const N = L.grid.n, S = L.size, C = N * N, FADE = 0.3, BEAT = 0.05, { min, max, floor, ceil } = Math;       // FADE: seconds from dark to clear. BEAT: how often the light is worked out anew
const map = () => { const t = new THREE.DataTexture(new Uint8Array(C), N, N, THREE.RedFormat); t.unpackAlignment = 1; return t; };

export function createSightView(scene) {
  const sight = new Sight(L), { seen, sky } = sight, { solid } = L.grid, now = new Float32Array(C), goal = new Float32Array(C), tex = map(), out = tex.image.data, units = []; tex.magFilter = tex.minFilter = THREE.LinearFilter; G.tSeen.value = tex;
  let due = 0, busy = false, i0 = 0, i1 = -1, j0 = 0, j1 = -1, cut = true, band = null, ms = 0, worked = 0;
  const at = c => (solid[c] === 1 ? 0 : seen[c] | (DAY ? sky[c] : 0)), round = (f, c) => 2 * (f(c - 1) + f(c + 1) + f(c - N) + f(c + N)) + f(c - N - 1) + f(c - N + 1) + f(c + N - 1) + f(c + N + 1), open = c => (solid[c] === 1 ? 0 : 1);         // 2: rubble (ruin.js); whoever stands on it is seen like anybody else
  /** What the picture is heading for: 1 in every cell that is seen, falling to nothing within the next one and a half. */
  function aimFor(a0, a1, b0, b1) {
    const { i0: p0, i1: p1, j0: q0, j1: q1 } = { i0, i1, j0, j1 };
    for (let j = b0; j <= b1; j++) for (let i = a0; i <= a1; i++) {
      const c = j * N + i; let v = 1;
      if (!at(c)) { v = round(at, c); if (v) v = min(1, v * 1.25 / (round(open, c) + 4 * open(c))); }       // walls hold no body and take the value of the open ground beside them, or whoever leans on one would stand half in the dark
      goal[c] = v; if (cut || i < p0 || i > p1 || j < q0 || j > q1) { now[c] = v; out[c] = v * 255; tex.needsUpdate = true; } else if (v !== now[c]) busy = true;
    }
    i0 = a0; i1 = a1; j0 = b0; j1 = b1; cut = false;
  }
  return {
    sight, units, get cost() { return worked ? ms / worked : 0; }, clearCost() { ms = worked = 0; },
    /** The next picture shows another match or another place: no fading over from this one. */
    cut() { cut = true; due = 0; },
    /** state: the match. drawn: the units as shown. rig: the camera, only cells it may see are kept up to date. */
    update(dt, state, drawn, own, me, rig) {
      if (rig.map > 0.7) { cut = true; return; } const t0 = performance.now(); due -= dt;
      if (due <= 0 || cut) {
        due = BEAT; for (let i = 0; i < state.players.length; i++) { const p = state.players[i], u = drawn[i], q = units[i] ??= {}; q.kind = p.kind; q.arsenal = p.arsenal; q.gat = p.gat; q.run = p.run; q.down = p.down; q.x = u.x; q.z = u.z; q.aim = u.aim; q.aimR = p === own && me.live ? me.aimR : p.aimR; } units.length = state.players.length; sight.update(state, units);
        const X = (rig.focus.x + S / 2) / 4, Z = (rig.focus.z + S / 2) / 4, w = rig.radius * 2.6 / 4, h = rig.radius * 2.2 / 4; aimFor(max(1, floor(X - w)), min(N - 2, ceil(X + w)), max(1, floor(Z - h)), min(N - 2, ceil(Z + h))); band?.paint(sight);
      }
      if (busy) { const step = dt / FADE; busy = false; for (let j = j0; j <= j1; j++) for (let c = j * N + i0, e = j * N + i1; c <= e; c++) { const d = goal[c] - now[c]; if (d === 0) continue; const v = now[c] += max(-step, min(step, d)); if (v !== goal[c]) busy = true; out[c] = v * 255; } tex.needsUpdate = true; }
      ms += performance.now() - t0; worked++;
    },
    /** For testing (?seen=1, or the switch in the test ground): the cells that count as seen, faintly over the ground. By day the ones that only daylight shows are fainter still. */
    show(on = true) { if (on && !band) scene.add((band = overlay()).mesh); if (band) { band.mesh.visible = on; band.paint(sight); } },
  };
}

function overlay() {
  const t = map(), a = t.image.data, { solid } = L.grid; t.magFilter = t.minFilter = THREE.NearestFilter;
  const g = new THREE.PlaneGeometry(S, S).rotateX(-Math.PI / 2), mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: t } }, vertexShader: 'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position.x,.32,position.z,1.);}',
    fragmentShader: `varying vec2 p;uniform sampler2D t;void main(){vec2 u=(p+${S / 2}.)/${S}.;float v=texture2D(t,u).r;if(v<.1)discard;vec2 f=abs(fract(p*.25)-.5),e=fract(p*.25)-.5,s=sign(e)/${N}.;float n=min(texture2D(t,u+vec2(s.x,0.)).r,1.),m=min(texture2D(t,u+vec2(0.,s.y)).r,1.);
      float rim=max(step(.46,f.x)*step(n,.1),step(.46,f.y)*step(m,.1)),grid=step(.485,max(f.x,f.y));gl_FragColor=vec4(${DAY ? '.0,.32,.42' : '.05,.42,.5'},(rim*.7+grid*.05+.035)*v);}` }));
  mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 1; mesh.name = 'sight-cells';
  return { mesh, paint({ seen, sky }) { for (let c = 0; c < C; c++) a[c] = solid[c] === 1 ? 0 : seen[c] ? 255 : DAY && sky[c] ? 60 : 0; t.needsUpdate = true; } };
}
