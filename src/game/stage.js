// Renderer, post, camera and the quality governor.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { layout as L } from '../shared/layout.js'; import { createFixedShadows } from './fixed-shadows.js';

// px: most pixels drawn (a 4K or phone screen is scaled up from this), aa: samples, bloom, dust: share of rain and smoke, shadow: size of the map that is drawn once,
// cast: shadows that move, moon: shadows by night, sunGap: seconds between two redraws of the fixed shadows, pass: post passes at most besides the picture itself.
// pad is the lowest machine the game must run well on (iPad mini 6), low is where a slow one ends up.
export const TIERS = {
  high: { px: 3.7e6, aa: 4, bloom: true, dust: 1, shadow: 4096, cast: true, moon: true, sunGap: 0.3 },
  mid: { px: 2.1e6, aa: 2, bloom: true, dust: 0.6, shadow: 4096, cast: true, moon: true, sunGap: 0.3 },
  pad: { px: 1.5e6, aa: 2, bloom: false, dust: 0.3, shadow: 1024, cast: false, moon: false, sunGap: 2 },
  low: { px: 1.0e6, aa: 0, bloom: false, dust: 0.3, shadow: 1024, cast: false, moon: false, sunGap: 2 },
};
const FOV = 30, TAN = Math.tan(FOV * Math.PI / 360), PITCH = 55 * Math.PI / 180, MAP_PITCH = 64 * Math.PI / 180;
/** What the map view has to show: metres down and across, and the place in the middle of it. */
const WHOLE = L.free ? { h: (L.bounds.z1 - L.bounds.z0) * 1.1, w: (L.bounds.x1 - L.bounds.x0) + 60, x: (L.bounds.x0 + L.bounds.x1) / 2, z: (L.bounds.z0 + L.bounds.z1) / 2 - 14 } : { h: 430, w: 470, x: 0, z: -24 };

export function createStage(tierName) {
  let T = TIERS[tierName], scale = 1, W = 1, H = 1;
  let renderer; try { renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); } catch (e) { dispatchEvent(new Event('nocard')); throw e; }      // gl-lost.js has the page for it
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.domElement.id = 'view'; document.body.prepend(renderer.domElement); renderer.info.autoReset = false;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 20, 900); camera.layers.enable(1);
  // the stencil is for the glass houses (glass-pass.js). Depth and stencil are only read while the city itself is drawn, so they are not copied out of the samples: slow with D3D, wasted bandwidth on a tablet (TECH-122)
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: T.aa, stencilBuffer: true, resolveDepthBuffer: false })); composer.addPass(new RenderPass(scene, camera));
  const bl = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.2, 0.6, 1.15), full = bl.setSize.bind(bl); bl.setSize = (w, h) => full(w / 2, h / 2); bl.enabled = T.bloom; composer.addPass(bl);
  const look = { ex: { value: 1.5 }, vg: { value: 0.85 }, hurt: { value: 0 }, day: { value: 0 }, sat: { value: 0.92 }, tDiffuse: { value: null } };
  // hurt is a band along the left and the right edge and nothing else: it fades out within 4 to 9 % of the short side, wider the stronger it is; what lies inside keeps its colours, and the top, where the horde comes from, stays free (C-231)
  const last = new ShaderPass(new THREE.ShaderMaterial({ uniforms: look, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform sampler2D tDiffuse;uniform float ex,vg,hurt,day,sat;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=vec3(-.0015,.0006,.0045)*(1.-l)*(1.-day);c*=1.-dot(q,q)*vg;if(hurt>0.){vec2 r=vec2(textureSize(tDiffuse,0));float k=max(0.,1.-(.5-abs(q.x))*r.x/min(r.x,r.y)/(.03+.045*hurt));c=mix(c,vec3(.5,.02,.012),k*k*min(.95,1.1*hurt));}c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}` })); last.uniforms = last.material.uniforms = look; composer.addPass(last);

  function resize() { W = innerWidth; H = innerHeight; const dpr = Math.min(devicePixelRatio, Math.sqrt(T.px / (W * H))) * scale; renderer.setPixelRatio(dpr); renderer.setSize(W, H); composer.setPixelRatio(dpr); composer.setSize(W, H); camera.aspect = W / H; camera.updateProjectionMatrix(); rig.fit(); }

  /* ---------- camera ---------- */
  const rig = {
    x: 0, z: 0, d: 200, zoom: 1, map: 0, wantMap: false, base: 190, shake: 0, pitch: PITCH, focus: new THREE.Vector3(), radius: 60,
    /** Unit size on screen: about 10 px a metre at 1080 lines, relatively larger on small screens. */
    fit() { const pxm = 10.4 * Math.pow(H / 1080, 0.4) * (T.dprHint ?? 1); this.base = H / (2 * TAN * pxm); this.whole = Math.max(WHOLE.h / (2 * TAN), WHOLE.w / (2 * TAN * (W / H))) * 0.99; this.zmin = 42 / this.base; this.zmax = Math.max(1.5, this.whole / this.base); this.zoom = Math.min(this.zmax, Math.max(this.zmin, this.zoom)); },      // the wheel goes from a squad filling the screen to the whole city (user 12-29)
    update(dt, tx, tz, snap) {
      const k = snap ? 1 : 1 - Math.exp(-dt * 5.5); this.x += (tx - this.x) * k; this.z += (tz - this.z) * k; const m = snap ? 1 : 1 - Math.exp(-dt * 5); this.map += ((this.wantMap ? 1 : 0) - this.map) * m; if (this.map < 0.002) this.map = 0;
      const zf = Math.min(1, Math.max(0, (this.zoom - 0.5 * this.zmax) / (0.5 * this.zmax))), e = Math.max(this.map * this.map * (3 - 2 * this.map), this.zmax > 1.6 ? zf * zf * (3 - 2 * zf) : 0), d0 = this.base * this.zoom,      /* the far half of the wheel turns into the view of the whole city, as M does */ d = d0 * Math.pow(this.whole / d0, e), p = PITCH + (MAP_PITCH - PITCH) * e, fx = this.x * (1 - e) + WHOLE.x * e, fz = this.z * (1 - e) + WHOLE.z * e; this.d += (d - this.d) * (snap ? 1 : 1 - Math.exp(-dt * 10)); if (this.map > 0) this.d = d;
      this.shake = Math.max(0, this.shake - dt * 2.2); const s = this.shake * this.shake * 0.9, a = performance.now() * 0.05;
      this.focus.set(fx, 0, fz); camera.position.set(fx + Math.sin(a * 1.3) * s, Math.sin(p) * this.d + Math.cos(a) * s, fz + Math.cos(p) * this.d); camera.lookAt(fx, 0, fz); camera.near = Math.max(8, this.d - 170 - 200 * e); camera.far = this.d + 420 + 500 * e; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      camera.userData.px = 2 * TAN / renderer.domElement.height; this.radius = this.d * TAN * 1.3;
    },
  };
  /* ---------- things that never move ----------
     Left alone, the renderer walks every node of the city twice a frame (matrices, then frustum). These hang under one holder whose child list
     holds only what the camera sees. While the fixed shadows are redrawn at one go everything is back in the list; when they are redrawn in slices (fixed-shadows.js) they look for themselves. */
  const still = [], holder = new THREE.Object3D(), seen = [], fr = new THREE.Frustum(), pm = new THREE.Matrix4(), ball = new THREE.Sphere(); holder.matrixAutoUpdate = false; holder.name = 'still'; scene.add(holder);
  holder.updateMatrixWorld = () => { for (const o of holder.children) if (o.isGroup && live.has(o)) o.updateMatrixWorld(); }; const live = new Set();
  /** o: a mesh in place, or a group with its radius r in metres. moving: parts of it are animated, so its matrices are kept up while it is in view. */
  function keep(o, r = 0, moving = false) {
    o.settle?.();                                                          // strips.js: from here on only what can be seen of it
    o.updateWorldMatrix(true, false); o.updateMatrixWorld(true);           // not updateWorldMatrix for the children: a skinned mesh only learns where it stands in updateMatrixWorld, and its skeleton is frozen below
    if (!r && !o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); const c = r ? new THREE.Vector3().setFromMatrixPosition(o.matrixWorld) : o.geometry.boundingSphere.center.clone().applyMatrix4(o.matrixWorld);
    still.push({ o, x: c.x, y: c.y, z: c.z, r: r || o.geometry.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis() }); scene.remove(o); o.parent = holder; if (moving) live.add(o); else o.traverse(q => { if (q.isSkinnedMesh && !q.skeleton.fixed) { q.skeleton.update(); q.skeleton.fixed = true; q.skeleton.update = () => {}; } });
  }
  function cull() {
    const all = renderer.shadowMap.needsUpdate, cam = composer.passes[0].camera; fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let n = 0;
    for (const e of still) { ball.center.set(e.x, e.y, e.z); ball.radius = e.r; if (all || fr.intersectsSphere(ball)) seen[n++] = e.o; } seen.length = n; holder.children = seen;
  }

  const fixed = createFixedShadows({ renderer, scene, things: () => [...scene.children.filter(o => o !== holder), ...still.map(e => e.o)], fresh: () => { for (const o of live) o.updateMatrixWorld(); } });

  const ray = new THREE.Vector3();
  return {
    renderer, scene, camera, composer, look, rig, resize, tiers: TIERS, get W() { return W; }, get H() { return H; }, get tier() { return T; }, bloom: bl,
    setScale(s) { scale = s; resize(); }, get scale() { return scale; },
    setTier(n) { T = TIERS[n]; bl.enabled = T.bloom; this.setSamples(T.aa); resize(); },
    setSamples(n) { for (const t of [composer.renderTarget1, composer.renderTarget2]) if (t.samples !== n) { t.samples = n; t.dispose(); } }, get samples() { return composer.renderTarget1.samples; },
    /** Street point under a screen pixel. */
    ground(px, py, out) { ray.set(px / W * 2 - 1, 1 - py / H * 2, 0.5).unproject(camera).sub(camera.position); const k = (0.3 - camera.position.y) / Math.min(-0.05, ray.y); out.x = camera.position.x + ray.x * k; out.z = camera.position.z + ray.z * k; return out; },
    keep, fixed,
    render() { renderer.info.reset(); cull(); composer.render(); renderer.shadowMap.needsUpdate = false; },   // three leaves the flag up when no light casts
    /** For tools: one frame taken apart. Which kind of thing was submitted how often, and how much of the scene graph the renderer has to walk to find it. */
    census() {
      const by = {}, graph = {}, near = o => { for (let q = o; q; q = q.parent) if (q.name) return q.name; return ''; }, draw = renderer.renderBufferDirect;
      renderer.renderBufferDirect = function (cam, sc, g, m, o, grp) { const r = renderer.info.render, c = r.calls, t = r.triangles; draw.call(renderer, cam, sc, g, m, o, grp); const key = [cam === camera ? 'scene' : cam.isOrthographicCamera ? 'pass' : 'other', near(o), o.isInstancedMesh ? 'Instanced' + o.count : o.type, m.name || m.type + m.id, g.type === 'InstancedBufferGeometry' ? 'inst' : ''].join(' '), e = by[key] ??= { calls: 0, tris: 0, objs: new Set() }; e.calls += r.calls - c; e.tris += r.triangles - t; e.objs.add(o.id); };
      this.render(); renderer.renderBufferDirect = draw;
      let all = 0, seen = 0; for (const o of scene.children) { let n = 0, v = 0; o.traverse(() => n++); o.traverseVisible(() => v++); all += n; seen += v; const k = `${o.name || o.type}${o.children.length ? '+' + o.children.length : ''}`; const e = graph[k] ??= { of: 0, nodes: 0, visited: 0 }; e.of++; e.nodes += n; e.visited += v; }
      return { calls: Object.entries(by).map(([k, e]) => ({ k, calls: e.calls, tris: e.tris, objs: e.objs.size })).sort((a, b) => b.calls - a.calls), nodes: all, visited: seen, graph: Object.entries(graph).sort((a, b) => b[1].nodes - a[1].nodes).slice(0, 14), particles: (() => { let n = 0; scene.traverse(o => { const g = o.geometry?.attributes, a = g?.a0?.data; if (!g?.a3 || a?.stride !== 16) return; const t = o.material.uniforms.uT.value, v = a.array; for (let i = 0; i < v.length; i += 16) if (v[i + 3] >= 0 && t >= v[i + 3] && t < v[i + 3] + v[i + 7]) n++; }); return n; })(), programs: renderer.info.programs.length, textures: renderer.info.memory.textures, geometries: renderer.info.memory.geometries };
    },
  };
}

/**
 * Steps quality down when frames stay slow. Never steps up again during a match, so it cannot oscillate. apply() takes one step and names it, or returns null.
 * undo, if given, is for a screen that only shows 30 pictures a second whatever we do (an iPad in low power mode): when every step is used up and none of them changed anything, they are all taken back, for good.
 */
export function createGovernor(apply, goal, undo = null) {
  const steps = [], last = new Float32Array(90); let avg = goal * 0.6, bad = 0, rest = 3, script = 0, k = 0, first = 0, done = false;
  const locked = () => { let n = 0; for (const v of last) if (v > 30.5 && v < 36) n++; return n > 78; };
  return { steps, avg: () => avg, script: () => script, frame(ms, cpu = 0) {
    if (ms > 250) return; avg += (Math.min(ms, 100) - avg) * 0.04; script += (cpu - script) * 0.04; last[k = (k + 1) % 90] = ms; if (done) return; if (rest > 0) { rest -= ms / 1000; bad = 0; return; } bad = avg > goal ? bad + ms / 1000 : 0;
    if (bad > 2.5) { bad = 0; rest = 3; const slow = avg; first ||= avg; const s = apply(); if (s) steps.push(s); else if (undo && locked() && slow > first * 0.93) { undo(); steps.push('30 Hz screen, taken back'); done = true; return; } avg = goal * 0.8; }
  } };
}
