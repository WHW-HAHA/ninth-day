// The marks of the whole-city view (ART-071, C-121): outside every barricade a thin stroke as long as the crowd before it, a bone dot for every squad, an orange one in a ring for the player. No numbers.
// The stroke is bone while all is quiet, amber while the gate holds a crowd off, and vermilion only while the barricade is losing, is nearly down with a crowd at it, or has fallen (STYLE 0.3, ART-125): with nothing wrong there is no alarm red on the map.
// Sizes are pixels, so nothing shrinks away; they come in while the camera draws back (from 380 to 460 metres). One draw call, and only then.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { GATE } from '../shared/constants.js';
import { C } from '../art/tokens.js';
import { DAY } from './day.js';
import { PREMUL } from './pool.js';

const { min, max, sqrt, sin } = Math, BAR = 0, HOLLOW = 1, DOT = 2, RING = 3, MAX = 80, N = 12, NEAR = 380, FAR = 460;
const LEAST = 25, FULL = 700, SHORT = 9, LONG = 46, THICK = 2.5, HURT = 0.01, HEALED = 0.003;        // bodies before a barricade: below LEAST the shortest, in bone, from FULL on the longest; pixels; share of its strength a barricade has just lost (fades within five seconds): from HURT on red, below HEALED no longer
/** The open ground before each barricade, two to seventy metres out. */
const before = L.GATES.map((g, i) => L.gateCells[i].approach.filter(c => { const f = (L.cellX(c) - g.x) * g.d[0] + (L.cellZ(c) - g.z) * g.d[1]; return f > 2 && f < 70; }));

export function createOverview(scene) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const a = new Float32Array(MAX * N), b = new THREE.InstancedInterleavedBuffer(a, N); b.setUsage(THREE.DynamicDrawUsage); ['a0', 'a1', 'a2'].forEach((n, i) => g.setAttribute(n, new THREE.InterleavedBufferAttribute(b, 4, i * 4)));
  // a0: x, z, direction out of the city. a1: half length, half width, kind, pixels outwards. a2: colour, strength
  const uV = { value: new THREE.Vector2(1, 1) }, mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...PREMUL, depthTest: false, uniforms: { uV }, vertexShader: `attribute vec4 a0,a1,a2;uniform vec2 uV;varying vec4 c;varying vec2 q;varying vec3 k;
      void main(){vec4 o=projectionMatrix*viewMatrix*vec4(a0.x,1.,a0.y,1.),p=projectionMatrix*viewMatrix*vec4(a0.x+a0.z*8.,1.,a0.y+a0.w*8.,1.);vec2 d=(p.xy/p.w-o.xy/o.w)*uV;d=dot(d,d)>1e-6?normalize(d):vec2(0.,1.);vec2 e=vec2(-d.y,d.x);
      q=position.xy*(a1.xy+1.5);k=a1.xyz;c=a2;vec2 s=o.xy/o.w+d*a1.w*2./uV,m=1.-20./uV,h=clamp(s,-m,m);if(all(lessThan(abs(h-s)*uV,vec2(90.))))s=h;o.xy=(s+(e*q.x+d*q.y)*2./uV)*o.w;gl_Position=o;}`,      // one that would lie just past the rim is kept inside it
    fragmentShader: `varying vec4 c;varying vec2 q;varying vec3 k;void main(){float d;if(k.z<1.5){vec2 v=abs(q)-k.xy;d=max(v.x,v.y);}else d=length(q)-k.x;
      float f=1.-smoothstep(-.5,.5,d),rim=1.-smoothstep(1.,1.5,d);if(k.z>.5&&k.z<1.5||k.z>2.5)f*=smoothstep(-2.3,-1.5,d);if(k.z>2.5)rim=f;gl_FragColor=vec4(c.rgb*f,max(f,rim*.85))*c.a;}` }));
  mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 9; mesh.name = 'overview'; mesh.visible = false; scene.add(mesh);
  const col = (h, k = 1) => { const c = new THREE.Color(h); return [c.r, c.g * k, c.b * k]; }, RED = col(C.uiRed, 0.4), BONE = col(C.uiInk), ME = col(C.uiMe, DAY ? 0.85 : 0.5), AMBER = col(C.uiAmber, 0.8),      // the grade of the picture washes red towards orange and orange towards yellow: a little less green and blue brings them back to the colours of the page
     crowd = L.GATES.map(() => 0), was = L.GATES.map(() => 0), loss = L.GATES.map(() => 0), red = L.GATES.map(() => false); let n = 0, next = -1;
  const put = (x, z, dx, dz, l, w, kind, off, c, k) => { if (n >= MAX || k <= 0.01) return; a.set([x, z, dx, dz, l, w, kind, off, c[0], c[1], c[2], k], n++ * N); };
  return {
    /** How many stand before each barricade, eased: for the tests. */
    crowd,
    frame(t, state, units, me, d) {
      const over = state.phase === 'dawn' || state.phase === 'lost', k = over ? 0 : min(1, max(0, (d - NEAR) / (FAR - NEAR))); mesh.visible = k > 0; if (!k) { next = -1; return; } uV.value.set(innerWidth, innerHeight); n = 0;
      if (t >= next || t < next - 1) { const first = next < 0; next = t + 0.25; const { walkers: W, runners: R } = state.field; before.forEach((list, i) => { let m = 0; for (const c of list) m += W[c] + R[c]; crowd[i] = first ? m : crowd[i] + (m - crowd[i]) * 0.5; });
        state.gates.forEach((e, i) => { const h = e.hp / e.maxHp; loss[i] = first ? 0 : min(0.06, loss[i] * 0.85 + max(0, was[i] - h)); was[i] = h; red[i] = e.broken || h < GATE.low && crowd[i] >= LEAST || loss[i] > (red[i] ? HEALED : HURT); }); }
      L.GATES.forEach((q, i) => { const e = state.gates[i], m = crowd[i]; if (m < LEAST && q.line > 0 && !red[i]) return; const l = SHORT + (LONG - SHORT) * sqrt(min(1, m / FULL)), low = !e.broken && e.hp < e.maxHp * GATE.sealAt; put(q.x + q.d[0] * 6, q.z + q.d[1] * 6, q.d[0], q.d[1], l / 2, THICK / 2 + (e.broken ? 1.75 : 0), e.broken ? HOLLOW : BAR, 9, red[i] ? RED : m < LEAST ? BONE : AMBER, k * (low && red[i] ? 0.62 + 0.38 * sin(t * 6.28) : 1)); });
      units.forEach((u, i) => { if (i !== me && !state.players[i].down) put(u.x, u.z, 0, -1, 2.4, 2.4, DOT, 0, BONE, k * 0.9); }); const u = units[me]; if (u && !state.players[me].down) { put(u.x, u.z, 0, -1, 5, 5, DOT, 0, ME, k); put(u.x, u.z, 0, -1, 11, 11, RING, 0, ME, k); }
      g.instanceCount = n; b.needsUpdate = true;
    },
  };
}
