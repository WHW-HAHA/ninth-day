// What still burns in a heap (STYLE.md 0.5): a few places where the gaps glow red, and one thin thread of smoke over each fallen house. The glow is a line in the shaders of the stones and slabs, the smoke is the particles
// of fx.js: no draw calls of their own. Both take the places from the same numbers (NOISE), so the smoke rises where it glows, and every page shows the same.
import * as THREE from 'three';
import { SMOKE } from '../game/fx.js';
import { look } from '../game/look.js';
import { NOISE } from './shapes.js';

const G = 10, SHARE = 0.2, { floor, hypot } = Math;                     // one square of 10 m in so many has a place that glows
/** Under every thread of smoke it glows for certain, and that glow breathes: place, strength. */
export const BURN = { value: Array.from({ length: 5 }, () => new THREE.Vector3()) };
/** float ember(vec2 place): 0 cold, 1 glowing. Needs hn(), tNz, and vn() of look.js. */
export const EMBER = `float vn(vec3 p);uniform vec3 uBurn[5];float ember(vec2 p){float w=0.,n=vn(vec3(p*1.1,3.)),o=(n-.5)*2.2,k=.25+.75*vn(vec3(p*2.6,9.));for(int i=0;i<5;i++)w=max(w,smoothstep(2.1,.1,length(p-uBurn[i].xy)+o)*uBurn[i].z);w*=k;vec2 g=floor(p/${G}.);if(hn(g+5.)>${SHARE})return w;vec2 c=(g+.25+.5*vec2(hn(g+vec2(7.,31.)),hn(g+vec2(19.,3.))))*${G}.;return max(w,smoothstep(1.8,.1,length(p-c)+o)*k);}`;
const hn = (i, j) => NOISE[(j & 63) * 64 + (i & 63)] / 255;
const spot = (i, j) => (hn(i + 5, j + 5) > SHARE ? null : [(i + 0.25 + 0.5 * hn(i + 7, j + 31)) * G, (j + 0.25 + 0.5 * hn(i + 19, j + 3)) * G]);
const GLOW = look.time === 'day' ? 0.004 : 0.03, BURNS = 150;                                                       // seconds a heap smokes. How many at once: `threads` in view.js; a tablet may have 24 columns in the whole picture

/** houses: planOf(L).houses. height(x, z): rubble there, metres. */
export function createSmoulder({ fx, houses, height, floorAt }) {
  const on = [], near = []; let t = 0;
  return {
    get count() { return near.length; },
    clear() { on.length = near.length = 0; for (const b of BURN.value) b.set(0, 0, 0); },
    /** House h has just lost its ground floor somewhere. */
    light(h) { if (!on.some(o => o.h === h)) on.push({ h, x: 0, z: 0, age: 0, next: 1.5, found: 0 }); },
    frame(dt, rig, seen, most) {
      t += dt; for (let k = on.length - 1; k >= 0; k--) { const o = on[k]; o.age += dt; if (o.age > BURNS) { on.splice(k, 1); continue; }
        if (o.age > o.found) { o.found = o.age + 6; const H = houses[o.h]; let m = 0.6; o.x = NaN; for (let j = floor((H.b.z0 - 3) / G); j <= floor((H.b.z1 + 3) / G); j++) for (let i = floor((H.b.x0 - 3) / G); i <= floor((H.b.x1 + 3) / G); i++) { const s = spot(i, j); if (!s) continue; const h = height(s[0], s[1]); if (h > m) { m = h; [o.x, o.z] = s; } } if (o.x !== o.x && height(H.cx, H.cz) > 0.6) { o.x = H.cx; o.z = H.cz; } } }
      near.length = 0; for (const o of on) if (o.x === o.x && seen(o.x, o.z)) near.push(o); near.sort((a, b) => hypot(a.x - rig.focus.x, a.z - rig.focus.z) - hypot(b.x - rig.focus.x, b.z - rig.focus.z)); if (near.length > most) near.length = most;
      for (let i = 0; i < 5; i++) { const o = near[i], k = o ? Math.min(1, o.age / 3, (BURNS - o.age) / 40) : 0; BURN.value[i].set(o?.x ?? 0, o?.z ?? 0, k * (0.85 + 0.2 * Math.sin(t * 3.1 + i * 2) + 0.12 * Math.sin(t * 7.7 + i))); }
      for (const o of near) if ((o.next -= dt) <= 0) { o.next = 0.3; const k = Math.min(1, (BURNS - o.age) / 40), s = Math.sin(t * 2.1 + o.h); fx.put(SMOKE, o.x + s * 0.3, floorAt(o.x, o.z) + 0.5, o.z, 0.4, 4.2, -0.25, 6.5, 1.1, 3.4 * k + 0.8, GLOW, GLOW * 0.3, 0, -0.2, 0.06); }
    },
  };
}
