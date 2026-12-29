// What the fighting leaves on the ground: burns, craters, bullet pits, empty cases. One picture sheet, one draw call; they stay for the whole match.
// There is a limit (skill ls-fx-audio): a new mark takes the place of the oldest, which has faded out by then.
import * as THREE from 'three';
import { DAY } from './day.js';
import { groundY } from './world.js';
import { rng } from '../builder.js';
import { AIR, airUniforms } from './airlight.js';
import { PREMUL } from './pool.js';
import { layout } from '../shared/layout.js';

const DARK = !DAY && layout.free ? 'c/=1.+c*(1.-k.z)*32.;' : '';             // the roads of the big cities are nearly black at night: burnt ground may not come out lighter than they are, however strong the lamp above it

const R = rng(311), TAU = Math.PI * 2, SOOT = 0, CRATER = 2, PITS = 5, CASES = 6;
const CAP = { high: 400, mid: 250, low: 120 }, SHELLS = 0.22, FADE = 2.5;   // SHELLS: the part of the limit kept for empty cases, so that a machine gun cannot wipe out the craters

/** 4 x 2 cells of 128 (about the size they have on the screen; drawn at every start, so it must stay cheap): two burns, two craters, one free, a string of pits along x, two scatters of cases. rgb = how light the ground is there, a = how much it covers. */
function sheet() {
  const N = 128, c = document.createElement('canvas'); c.width = N * 4; c.height = N * 2; const g = c.getContext('2d'), im = g.createImageData(N * 4, N * 2), D = im.data;
  const h = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }, vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };
  const f = (x, y) => vn(x, y) * 0.5 + vn(x * 2.1, y * 2.1) * 0.27 + vn(x * 4.3, y * 4.3) * 0.15 + vn(x * 9, y * 9) * 0.08, st = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const pits = Array.from({ length: 11 }, (_, i) => [-0.86 + i * 0.172 + (h(i, 3) - 0.5) * 0.08, (h(i, 9) - 0.5) * 0.7, 0.05 + h(i, 5) * 0.045]);
  for (let cy = 0; cy < 2; cy++) for (let cx = 0; cx < 4; cx++) { const k = cx + cy * 4, s = k * 13.7; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i + 0.5) / N * 2 - 1, y = (j + 0.5) / N * 2 - 1, r = Math.hypot(x, y), an = Math.atan2(y, x), n = f(x * 3 + s, y * 3 + s), fine = f(x * 13 + s, y * 13), ray = f(Math.cos(an) * 5 + s, Math.sin(an) * 5 + 3), edge = 1 - st(0.88, 1, Math.max(Math.abs(x), Math.abs(y))); let l = 0.03, a = 0;
    if (k < 2) { a = st(1.02, 0.18, r + (n - 0.5) * 0.7 + (ray - 0.5) * 0.7) * 0.93; l = 0.018 + 0.05 * st(0.3, 0.9, r) + 0.035 * fine; }                                                                 // soot, thrown out in rays
    else if (k < 4) { const q = r + (n - 0.5) * 0.24 + (ray - 0.5) * 0.12, bowl = st(0.5, 0.4, q), lip = st(0.36, 0.5, q) * st(0.74, 0.56, q), sh = (x * 0.55 - y * 0.83) / Math.max(r, 0.05), crumb = st(0.62, 0.7, fine) * st(1, 0.55, r); // broken edge lit from the upper left, dark floor
      l = 0.02 + bowl * (0.05 * Math.max(0, -sh) + 0.02 * n) + lip * (0.026 + 0.022 * sh + 0.05 * (fine - 0.5)) + crumb * 0.022; a = Math.max(bowl, lip * 0.95, crumb * 0.8, st(0.95, 0.4, q) * 0.5); }
    else if (k === PITS) { for (const p of pits) { const q = Math.hypot((x - p[0]), (y - p[1])) / p[2] + (fine - 0.5) * 0.7, b = st(1, 0.7, q), rim = st(0.8, 1.1, q) * st(1.9, 1.3, q); if (b > a) { a = b; l = 0.02; } if (rim * 0.75 > a) { a = rim * 0.75; l = 0.07; } } }
    const o = ((cy * N + j) * N * 4 + cx * N + i) * 4; D[o] = D[o + 1] = D[o + 2] = 255 * Math.sqrt(Math.min(1, Math.max(0, l))); D[o + 3] = 255 * Math.min(1, Math.max(0, a * edge)); } }
  g.putImageData(im, 0, 0);
  for (let k = CASES; k < 8; k++) for (let i = 0; i < 22; i++) { const x = (k - 4) * N + N / 2 + (h(i, k) + h(i, k + 9) - 1) * N * 0.42, y = N * 1.5 + (h(i, k + 4) + h(i, k + 5) - 1) * N * 0.42; g.save(); g.translate(x, y); g.rotate(h(i, 7 + k) * TAU); g.scale(N / 256, N / 256); g.fillStyle = '#b4b4b4'; g.fillRect(-9, -2.6, 18, 5.2); g.fillStyle = '#ffffff'; g.fillRect(-9, -2.6, 14, 1.8); g.fillStyle = '#4a4a4a'; g.fillRect(7, -2.6, 3, 5.2); g.restore(); }
  const t = new THREE.CanvasTexture(c); t.premultiplyAlpha = false; t.anisotropy = 4; return t;
}

export function createMarks(scene) {
  const MAX = CAP.high, a = new Float32Array(MAX * 12), b = new THREE.InstancedInterleavedBuffer(a, 12), g = new THREE.InstancedBufferGeometry(); b.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 2, 1, 0, 3, 2]); ['a0', 'a1', 'a2'].forEach((n, i) => g.setAttribute(n, new THREE.InterleavedBufferAttribute(b, 4, i * 4)));
  // a0: x, ground, z, turn. a1: half length, half width, cell, birth. a2: strength, end, glow at birth, brass
  const uT = { value: 0 }, mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT, map: { value: sheet() }, ...airUniforms() },
    vertexShader: `attribute vec4 a0,a1,a2;uniform float uT;varying vec2 q,uv2;varying vec3 L;varying vec4 k;${AIR}
      void main(){float age=uT-a1.w,out_=clamp((a2.y-uT)/${FADE.toFixed(1)},0.,1.);if(age<0.||out_<=0.||a1.x<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      float s=sin(a0.w),c=cos(a0.w);vec2 p=position.xz*a1.xy;vec3 w=vec3(a0.x+p.x*c+p.y*s,a0.y+.03,a0.z-p.x*s+p.y*c);L=air(w)*.3183;q=position.xz;uv2=(vec2(mod(a1.z,4.),floor(a1.z/4.))+vec2(q.x*.5+.5,q.y*.5+.5))*vec2(.25,.5);uv2.y=1.-uv2.y;
      k=vec4(a2.x*out_*smoothstep(0.,.08,age),a2.z*exp(-age*.75),a2.w,0.);vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.3;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec2 q,uv2;varying vec3 L;varying vec4 k;uniform sampler2D map;void main(){vec4 t=texture2D(map,uv2);float l=t.r*t.r,a=t.a*k.x;vec3 c=mix(vec3(1.,.97,.92),vec3(.95,.62,.22)*1.6,k.z)*l*L*${DAY ? '1.6' : '2.2'};${DARK}float e=k.y*t.a*smoothstep(.05,.012,l)*(1.-dot(q,q));gl_FragColor=vec4(c*a+vec3(1.5,.34,.05)*e*e,a);}` }));
  mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 1; mesh.name = 'fx'; mesh.visible = false; scene.add(mesh);
  let cap = MAX, now = 0, alive = 0, dirty = false; const at = [0, 0];     // two rings in one buffer: marks, then empty cases
  const room = s => { const n = Math.round(cap * SHELLS); return s ? [cap - n, n] : [0, cap - n]; };
  function add(s, x, z, turn, hx, hz, cell, k, glow = 0, brass = 0) {
    const [from, n] = room(s), i = from + at[s] % n, o = i * 12; at[s] = (at[s] + 1) % n; a[o] = x; a[o + 1] = groundY(x, z); a[o + 2] = z; a[o + 3] = turn; a[o + 4] = hx; a[o + 5] = hz; a[o + 6] = cell; a[o + 7] = now; a[o + 8] = k; a[o + 9] = 1e9; a[o + 10] = glow; a[o + 11] = brass;
    const ahead = from + (at[s] + 5) % n, e = ahead * 12; if (a[e + 4] > 0 && a[e + 9] > now + FADE) a[e + 9] = now + FADE; dirty = true;               // the oldest start to fade a few turns before their place is needed
  }
  return {
    mesh, scorch: (x, z, r) => add(0, x, z, R() * TAU, r, r * (0.85 + R() * 0.3), SOOT + (R() < 0.5 ? 0 : 1), 0.9, r > 3 ? 0.9 : 0.4),
    crater: (x, z, r) => add(0, x, z, (R() - 0.5) * 0.9, r, r, CRATER + (R() < 0.5 ? 0 : 1), 1, 1.1),
    pits: (x, z, dx, dz, len, w = 0.9) => add(0, x, z, Math.atan2(-dz, dx), len / 2, w, PITS, 0.95, 0.5),
    casings: (x, z, r = 1.3) => add(1, x, z, R() * TAU, r, r, CASES + (R() < 0.5 ? 0 : 1), 1, 0, 1),
    quality(n) { const c = CAP[n] ?? CAP.low; if (c === cap) return; cap = c; for (let i = c; i < MAX; i++) a[i * 12 + 4] = 0; at[0] = at[1] = 0; dirty = true; },
    update(t) { now = uT.value = t; if (!dirty) return; dirty = false; b.needsUpdate = true; alive = 0; let top = 0; for (let i = 0; i < cap; i++) if (a[i * 12 + 4] > 0) { top = i + 1; if (a[i * 12 + 9] > t) alive++; } g.instanceCount = top; mesh.visible = top > 0; },
    count: () => alive, clear() { a.fill(0); at[0] = at[1] = 0; dirty = true; },
  };
}
