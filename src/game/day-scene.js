// Daylight look, part 3: everything that changes while a match runs. Sun and air, dust that takes and leaves neighbourhoods,
// moving shadows, smoke columns, and the ground and corpses that gather in front of a gate that holds.
import * as THREE from 'three';
import { Builder, rng } from '../builder.js';
import { layout as L } from '../shared/layout.js';
import { SKY, SUN, DU, DAYPAL, BOX, PALL, across } from './day.js';
import { shadowArea } from './shadow-area.js';
import { dark } from './strips.js';
import { PYRES } from './day-town.js';
import { M, G, SEEN, look, onlyNear } from './look.js';
import { FX } from './kit.js';
import { puffs, DUST } from './fx.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, soft = k => k * k * (3 - 2 * k), TAU = Math.PI * 2;

/* Lamp pools and light shafts under the models mean nothing in the sun; contact shadows and the plaza ring stay. Patched here so that kit.js needs no second version. */
/* What is not found there any more is reported: lab-check fails on it. */
if (look.time === 'day') {
  const put = (src, tag, code) => { if (!(tag instanceof RegExp ? tag.test(src) : src.includes(tag))) { console.error('daylight: not in the ground light shader of kit.js any more:', String(tag)); return src; } return src.replace(tag, () => code); }; let f = FX.fragmentShader;
  f = put(f, 'gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;', 'gl_FragColor=vec4(vC*r*r*r*step(.4,vC.r)*.5,0.);return;');
  f = put(f, 'gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;', 'discard;');
  f = put(f, /if\(k<3\.5\)\{[^\n]*\n/, 'if(k<3.5)discard;\n');
  f = put(f, 'gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;', 'gl_FragColor=vec4(vC*(.10*pow(1.-r,3.)+.8*exp(-r*r*70.)),0.);return;');
  FX.fragmentShader = put(f, 'gl_FragColor=vec4(vC*wetN,0.);}', 'gl_FragColor=vec4(vec3(.95,.62,.22)*.8,.75*clamp(vC.r*2.2,0.,1.));}');
}

/** Nothing to do any more: actors.js picks the daylight rings itself (TECH-036). Goes when main.js, which still calls it, is taken apart. */
export function repaintRings() {}

export function createDay({ scene, stage, fx, world, sun, hemi }) {
  const { renderer, rig } = stage, uT = fx.uT, R = rng(17);
  stage.bloom.strength = 0.10; stage.bloom.threshold = 1.7;

  /* ---------- sun and its fixed shadows: drawn once, and again only when something that casts one has been moved ---------- */
  const S = SUN.clone().multiplyScalar(420), at = new THREE.Vector3(0, 0, -30); let sunDirty = true, sunAge = 9;
  function placeSun() { if (area) return area.place(); sun.position.copy(at).add(S); sun.target.position.copy(at); sun.target.updateMatrixWorld(); } let area = null;
  scene.add(sun.target); placeSun(); const ALL = { left: -262, right: 262, top: 190, bottom: -170 }; Object.assign(sun.shadow.camera, { ...ALL, near: 60, far: 800 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.mapSize.set(stage.tier.shadow, stage.tier.shadow * 0.75); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.16; sun.shadow.radius = 1.4; if (L.free) area = shadowArea({ scene, stage, light: sun, dir: SUN }); else if (dark.lean = stage.tier.shadow <= 1024) area = shadowArea({ scene, stage, light: sun, dir: SUN, away: 420, far: 800, whole: { x: 0, z: -30, ...ALL } }); if (dark.lean) for (const o of world?.relays ?? []) o.traverse(q => { q.castShadow = false; });      // a small map covers what the camera sees (C-095); the big one of the better tiers has room for the whole district

  /* ---------- who holds what, as clear air and dust on a 4 m grid ---------- */
  const N = BOX / 4, OFF = [[0, 0], [5, 0], [-5, 0], [0, 5], [0, -5]], near = new Uint8Array(N * N * 5), reach = new Float32Array(N * N * 5), dustA = new Uint8Array(N * N), dustT = new THREE.DataTexture(dustA, N, N, THREE.RedFormat); dustT.unpackAlignment = 1; dustT.minFilter = dustT.magFilter = THREE.LinearFilter; dustT.needsUpdate = true; DU.tDust.value = dustT;
  const span = L.zones.map(z => Math.max(...[[0, 1], [2, 1], [0, 3], [2, 3]].map(([a, b]) => Math.hypot(z.rect[a] - z.relay[0], z.rect[b] - z.relay[1]))) + 8);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) OFF.forEach(([a, b], k) => { const x = -BOX / 2 + (i + 0.5) * 4 + a, z = -BOX / 2 + (j + 0.5) * 4 + b, q = L.zoneAt(x, z), o = (j * N + i) * 5 + k; near[o] = q; reach[o] = q === 255 ? 0 : Math.hypot(x - L.zones[q].relay[0], z - L.zones[q].relay[1]) / span[q]; });
  const Z = L.zones.length, K = L.GATES.length, lvl = new Float32Array(Z), goal = new Float32Array(Z), full = new Uint8Array(Z).fill(1); let dirty = true, turn = 0;
  function bakeDust() {
    dirty = false; for (let i = 0, o = 0; i < N * N; i++) { let v = 0; for (let k = 0; k < 5; k++, o++) { const z = near[o]; if (z === 255) continue; const l = lvl[z]; v += full[z] ? l : clamp((reach[o] - (1 - l) * 1.35) / 0.35 + 1, 0, 1); } dustA[i] = v * 51; } dustT.needsUpdate = true;
  }
  /* ---------- drifting dust over lost ground and smoke columns behind the line: one draw call. Where the ground a puff hides is seen, it keeps a quarter of itself (C-232); read once a corner, four spots, so that it does not blink when a torch turns. A puff that reaches over ground of ours keeps all of itself: nothing changes there ---------- */
  const list = [], dens = Math.round(5 + 9 * stage.tier.dust); // x, y, z, size, kind, phase, height, seed
  for (const z of L.zones) { const [x0, z0, x1, z1] = z.rect, n = Math.round(dens * (x1 - x0) * (z1 - z0) / 3400); for (let i = 0; i < n; i++) list.push([R.range(x0 - 3, x1 + 3), R.range(4, 12), R.range(z0 - 3, z1 + 3), R.range(13, 23), 0, R(), 0, R()]); }
  for (const [x, z, s] of L.free ? [] : PYRES) for (let i = 0, n = Math.round(12 + 16 * stage.tier.dust); i < n; i++) list.push([x + R.range(-1, 1), 1, z + R.range(-1, 1), s, 1, (i + R() * 0.5) / n, 46 * s, R()]);
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('a0', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(o => o.slice(0, 4))), 4)); g.setAttribute('a1', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(o => o.slice(4))), 4)); g.instanceCount = list.length;
  const airU = { uT, map: { value: puffs() }, tDust: DU.tDust, uDBox: DU.uDBox, tSeen: G.tSeen, uXr: G.uXr, uK: { value: 1 } }, air = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: airU,
    vertexShader: `attribute vec4 a0,a1;uniform float uT,uK;uniform sampler2D tDust;uniform vec4 uDBox;varying vec2 q,uv2;varying vec4 c;uniform vec4 uXr;${SEEN}#define LOST(p) texture2D(tDust,((p)-uDBox.xy)*uDBox.zw).r
      void main(){vec3 p=a0.xyz;float s,a;vec3 k;
      if(a1.x<.5){float d=texture2D(tDust,(p.xz-uDBox.xy)*uDBox.zw).r;if(d<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
        float t=fract(uT*(.030+.02*a1.w)+a1.y);p.xz+=vec2(.86,-.5)*(t-.5)*26.;s=a0.w*(.8+.4*t);a=d*sin(t*3.1416)*.30*uK;vec3 e=p-cameraPosition;vec2 g=p.xz-e.xz*(p.y/e.y);vec2 h=vec2(6.,0.),w=vec2(s*.9,0.);a*=1.-.75*uXr.w*smoothstep(0.,.75,.25*(SEEN_AT(g+h)+SEEN_AT(g-h)+SEEN_AT(g+h.yx)+SEEN_AT(g-h.yx)))*smoothstep(.5,.9,min(min(LOST(g+w),LOST(g-w)),min(LOST(g+w.yx),LOST(g-w.yx))));k=mix(vec3(.060,.057,.057),vec3(.125,.119,.117),a1.w);}
      else{float t=fract(uT*.034+a1.y);p.y+=a1.z*pow(t,.8);p.xz+=vec2(17.,-9.)*t*t*a0.w+vec2(sin(t*9.+a1.w*6.),cos(t*8.+a1.w*4.))*1.3*t;s=mix(1.6,10.5,pow(t,.75))*a0.w;a=smoothstep(0.,.05,t)*pow(1.-t,1.2)*.86;k=mix(vec3(.022,.018,.016),vec3(.100,.094,.092),smoothstep(.0,.8,t));}
      float r=a1.w*6.283+uT*(a1.w-.5)*.1,n=sin(r),o=cos(r);vec4 m=viewMatrix*vec4(p,1.);m.xy+=mat2(o,n,-n,o)*position.xy*s;q=mat2(o,n,-n,o)*position.xy;c=vec4(k,a);uv2=(position.xy*.5+.5)*.5+vec2(floor(a1.w*2.),floor(fract(a1.w*7.3)*2.))*.5;gl_Position=projectionMatrix*m;}`,
    fragmentShader: 'varying vec2 q,uv2;varying vec4 c;uniform sampler2D map;void main(){float a=texture2D(map,uv2).a*c.a;gl_FragColor=vec4(c.rgb*(.70+.62*smoothstep(-.8,.8,q.y*.6-q.x*.8))*a,a);}' }));
  air.frustumCulled = false; air.layers.set(1); air.renderOrder = 2; scene.add(air);

  /* ---------- shadows of what moves: one map that follows the camera, sampled by every surface ---------- */
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 420), casters = new THREE.Scene(), flat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), W = stage.tier.cast ? 2048 : 4, H = stage.tier.cast ? 1536 : 4; casters.matrixWorldAutoUpdate = true; cam.up.set(0, 1, 0);
  const rt = new THREE.WebGLRenderTarget(W, H, { depthBuffer: true, generateMipmaps: false }); rt.depthTexture = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); rt.depthTexture.compareFunction = THREE.LessEqualCompare; rt.depthTexture.minFilter = rt.depthTexture.magFilter = THREE.LinearFilter; renderer.setRenderTarget(rt); renderer.clear(); renderer.setRenderTarget(null); DU.tSh.value = rt.depthTexture;   // must exist on the GPU before any surface samples it
  const RX = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), SUN).normalize(), RY = new THREE.Vector3().crossVectors(SUN, RX), bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5 - 0.0004, 0, 0, 0, 1), f = new THREE.Vector3(), marked = new WeakSet(); let odd = false;
  function castShadows(groups, horde, more = null) {
    const on = stage.tier.cast && rig.map < 0.35; DU.uShK.value = on ? 1 - soft(rig.map / 0.35) : 0; if (!on || stage.tier === stage.tiers.mid && (odd = !odd)) return;   // mid: every other frame. Map and matrix stay a pair, so nothing slides
    const hx = rig.d * 0.268 * stage.W / stage.H * 1.16, hz = rig.d * 0.268 * 1.42, ex = Math.abs(RX.x) * hx + Math.abs(RX.z) * hz, ey = Math.abs(RY.x) * hx + Math.abs(RY.z) * hz + 2;
    f.copy(rig.focus); f.z -= rig.d * 0.05; const px = 2 * ex / W, py = 2 * ey / H, u = f.dot(RX), v = f.dot(RY); f.addScaledVector(RX, Math.round(u / px) * px - u).addScaledVector(RY, Math.round(v / py) * py - v);   // whole texels, or edges crawl as the camera moves
    cam.left = -ex; cam.right = ex; cam.top = ey; cam.bottom = -ey; cam.position.copy(f).addScaledVector(SUN, 230); cam.lookAt(f); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); DU.uShM.value.multiplyMatrices(bias, cam.projectionMatrix).multiply(cam.matrixWorldInverse);
    for (const g of groups) for (const o of g.children) if (!marked.has(o)) { marked.add(o); o.traverse(q => { if (q.isMesh && !q.material.transparent) q.layers.enable(3); }); }
    const old = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate, need = renderer.shadowMap.needsUpdate; renderer.shadowMap.needsUpdate = false; renderer.setRenderTarget(rt); renderer.clear();
    casters.children = groups; casters.overrideMaterial = flat; cam.layers.set(3); renderer.render(casters, cam);
    const clr = renderer.autoClear; renderer.autoClear = false; casters.children = more ? [horde.group, more] : [horde.group]; casters.overrideMaterial = null; cam.layers.set(4); renderer.render(casters, cam); renderer.autoClear = clr; casters.children = [];
    renderer.setRenderTarget(old); renderer.shadowMap.needsUpdate = need; renderer.shadowMap.autoUpdate = auto;
  }

  /* ---------- what the fight leaves behind: bodies heaped against the gates (blood in the sand: gore.js) ---------- */
  const HEAP = 84, heap = body(), heaps = L.GATES.map(() => onlyNear(new THREE.InstancedMesh(heap, M.soft, HEAP))), spots = [], o3 = new THREE.Object3D(), tint = new THREE.Color(), shown = new Uint16Array(K), dead = new Float32Array(K); for (const [k, h] of heaps.entries()) { h.receiveShadow = true; h.count = 0; h.visible = false; h.boundingSphere = new THREE.Sphere(new THREE.Vector3(L.GATES[k].x + L.GATES[k].d[0] * 9, 0, L.GATES[k].z + L.GATES[k].d[1] * 9), L.GATES[k].half + 14); scene.add(h); }   // one a gate: only those in sight are drawn, and only as many bodies as lie there; from high above a body is a pixel, and the stain under the heap shows the place
  L.GATES.forEach((q, k) => { const w = q.half + 2.5, l = []; for (let i = 0; i < HEAP; i++) { const u = R.range(-1, 1) * w, v = 2.6 + Math.pow(R(), 1.7) * 13; l.push([q.x + q.d[0] * v + across(q)[0] * u, clamp(0.42 - v * 0.05, 0, 0.4) * R(), q.z + q.d[1] * v + across(q)[1] * u, R() * TAU, R.range(-.25, .25), R.range(0.9, 1.12), v + R() * 5]); } l.sort((a, b) => a[6] - b[6]); spots.push(l); for (let i = 0; i < HEAP; i++) { heaps[k].setColorAt(i, tint.set(['#6d4a3c', '#4d4238', '#5b3228', '#6a5b48', '#43413c', '#74604c'][Math.floor(R() * 6)])); } });
  function pile() { for (let k = 0; k < K; k++) { const n = Math.floor(HEAP * (1 - Math.exp(-dead[k] / 650))); if (n === shown[k]) continue; heaps[k].count = shown[k] = n; heaps[k].visible = n > 0; } }
  for (let k = 0; k < K; k++) for (let i = 0; i < HEAP; i++) { const s = spots[k][i]; o3.position.set(s[0], s[1] + 0.02, s[2]); o3.rotation.set(s[4], s[3], s[4] * 0.6); o3.scale.setScalar(s[5]); o3.updateMatrix(); heaps[k].setMatrixAt(i, o3.matrix); }
  let slow = 0, puffT = 0;

  const D = {
    /** Sun, sky and air. won and lost run 0..1 after the end; storm is how much the last fight has stirred up. */
    sky(won, lost, storm) {
      const w = soft(won), l = soft(lost), c = (out, a, b, k, d) => { out.set(a).lerp(tint.set(b), k); if (d) out.lerp(tint.set(d), l); }, A = SKY.won, Z = SKY.lost, st = storm * (1 - w);
      c(scene.background, SKY.bg, A.haze, w, Z.haze); c(scene.fog.color, SKY.haze, A.haze, w, Z.haze); scene.fog.color.multiplyScalar(1 - 0.30 * st * (1 - l)); DU.uHaze.value.copy(scene.fog.color); DU.uPall.value.setRGB(...PALL).multiplyScalar(1 - 0.32 * rig.map); c(sun.color, SKY.sun, A.sun, w); hemi.color.set(SKY.sky); hemi.groundColor.set(SKY.soil);
      sun.intensity = mix(mix(SKY.sunK, A.sunK, w), Z.sunK, l) * (1 - 0.20 * st); hemi.intensity = mix(SKY.hemi, Z.hemi, l); const lk = stage.look; lk.ex.value = mix(mix(SKY.ex, A.ex, w), Z.ex, l); lk.day.value = 1; lk.sat.value = mix(SKY.sat, A.sat, w) * (1 - 0.25 * l) * (1 - 0.08 * st);
      scene.fog.density = mix(mix(SKY.fogK, A.fogK, w), Z.fogK, l) * (1 + 0.20 * st) * 190 / rig.d;
    },
    /** zones: the state's; end: seconds since the match ended or -1. */
    zones(zones, dt, result, end) {
      for (let i = 0; i < Z; i++) {
        const z = L.zones[i], [x0, z0, x1, z1] = z.rect, far = Math.hypot((x0 + x1) / 2 - L.TOWER.x, (z0 + z1) / 2 - L.TOWER.z); let q = zones[i].dark ? 1 : zones[i].light < 0.75 ? Math.round((0.75 - zones[i].light) * 0.55 * 12) / 12 : 0;
        if (result === 'dawn') q = end > 0.6 + far / 60 ? 0 : q; if (result === 'lost') q = end > 0.6 + far / 90 ? 1 : q; goal[i] = q;
        if (q === lvl[i]) continue; const up = q > lvl[i], wasClear = lvl[i] < 0.5; if (up) full[i] = 1; else if (lvl[i] > 0.95) full[i] = 0;            // falling: thickens everywhere. clearing: is pushed back from the relay box
        const v = dt / (up ? (q === 1 ? 2.6 : 5) : result === 'dawn' ? 3.4 : 2.1); lvl[i] = up ? Math.min(q, lvl[i] + v) : Math.max(q, lvl[i] - v); dirty = true;
      }
      if (dirty && (turn ^= 1)) bakeDust();
    },
    level: i => lvl[i],
    jump(zones) { zones.forEach((z, i) => { lvl[i] = z.dark ? 1 : 0; full[i] = 1; }); bakeDust(); },
    /** Dust thrown up by tracks, wheels, rotors and feet. */
    kick(dt, units, field, inView, time) {
      const [r, g, b] = look.dustColor; for (const u of units) if (u.shown && u.kind !== 'wick' && (u.kind === 'owl' ? u.y - (u.floor ?? 0) < 17 : u.speed > 2) && Math.random() < dt * (u.kind === 'owl' ? 7 : 5 + u.speed)) { if (u.kind === 'owl') { const a = Math.random() * TAU; fx.put(DUST, u.x + Math.cos(a) * 3.5, (u.floor ?? 0) + 0.4, u.z + Math.sin(a) * 3.5, Math.cos(a) * 6, 0.5, Math.sin(a) * 6, 1.1, 1, 3.2, r, g, b, 0, 2); } else { const s = Math.random() < 0.5 ? -1.4 : 1.4; fx.put(DUST, u.x - Math.sin(u.ry) * 3 + Math.cos(u.ry) * s, 0.5, u.z - Math.cos(u.ry) * 3 - Math.sin(u.ry) * s, Math.random() - 0.5, 0.9, Math.random() - 0.5, 1.5, 0.9, 3.1, r, g, b, 0, 1); } }
      if ((puffT += dt) < 0.05 || rig.map > 0.4) return; puffT = 0; for (let k = 0; k < 9; k++) { const x = rig.focus.x + (Math.random() * 2 - 1) * rig.radius * 1.7, z = rig.focus.z + (Math.random() * 2 - 1) * rig.radius * 1.3, c = L.cellOf(x, z); if (c < 0) continue; const n = field.walkers[c] + field.runners[c]; if (n > 4 && Math.random() < n / 13) fx.put(DUST, x, 0.6, z, 0.9, 0.7, -0.5, 2.2, 1.4, 4.4, r * 0.9, g * 0.88, b * 0.84, 0, 0.4); }
    },
    kill(e) { for (let k = 0; k < K; k++) { const q = L.GATES[k], v = (e.x - q.x) * q.d[0] + (e.z - q.z) * q.d[1]; if (v > 0 && v < 26 && Math.abs((e.x - q.x) * across(q)[0] + (e.z - q.z) * across(q)[1]) < q.half + 6) { dead[k] += e.n; break; } } },
    /** Someone who arrives in the middle of a match finds the ground as it must be by now. */
    past(killed) { L.GATES.forEach((q, k) => { dead[k] = q.line ? 0 : killed / 14; }); pile(); },
    /** A block taken back: the dust is thrown outwards from the relay box. */
    cleared(x, z) { const [r, g, b] = look.dustColor; for (let ring = 0; ring < 3; ring++) for (let i = 0, n = 26; i < n; i++) { const a = (i + Math.random()) / n * TAU, v = 16 + ring * 9 + Math.random() * 6; fx.put(DUST, x + Math.cos(a) * 3, 0.8 + Math.random() * 2, z + Math.sin(a) * 3, Math.cos(a) * v, 0.8 + Math.random() * 1.4, Math.sin(a) * v, 1.5 + Math.random() * 0.9, 1.6, 6.5, r, g, b, 0, 1.0, ring * 0.12); } },
    crushed(c) { const [r, g, b] = look.dustColor; for (let i = 0; i < 9; i++) { const a = Math.random() * TAU; fx.put(DUST, c.x + Math.cos(a), 0.6, c.z + Math.sin(a), Math.cos(a) * 4, 1.2, Math.sin(a) * 4, 1, 0.8, 2.4, r, g, b, 0, 2); } sunDirty = true; },
    /** torn: it lies in more than one draw (a house: walls, roof, rooms), so a map that is half drawn has to begin again. A car or a crate is one draw and waits for the next. */
    moved(torn = false) { if (!(torn && stage.fixed.again())) sunDirty = true; },
    frame(dt) { slow += dt; sunAge += dt; if (slow > 0.4) { slow = 0; pile(); } if (sunDirty && sunAge > stage.tier.sunGap - 0.1 && !stage.fixed.busy) { sunDirty = false; sunAge = 0; stage.fixed.ask(); }      /* 0.1: about what the slices take, so the new map is there when it used to be */ area?.follow(); airU.uK.value = mix(1, 0.8, rig.map); },
    castShadows, placeSun,
  };
  return D;
}

/** One body lying on its back, about 70 triangles; every heap is this one thrown about. */
function body() {
  const b = new Builder(), s = '#d6b89a', w = '#ffffff', k = '#8a8078'; b.box('soft', w, 0, 0, 0, 0.5, 0.26, 0.72); b.box('soft', s, 0.05, 0.02, 0.52, 0.24, 0.24, 0.28, 0.3); b.box('soft', k, -0.16, 0, -0.72, 0.19, 0.18, 0.86, 0.16); b.box('soft', k, 0.2, 0, -0.68, 0.19, 0.18, 0.84, -0.3); b.box('soft', s, -0.52, 0, 0.3, 0.66, 0.12, 0.14, 0.4); b.box('soft', w, 0.5, 0, 0.12, 0.62, 0.13, 0.15, -0.7); return b.geometry('soft');
}
