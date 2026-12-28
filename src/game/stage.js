// Renderer, post, camera and the quality governor.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

// px: most pixels drawn (a 4K or phone screen is scaled up from this), aa: samples, bloom, dust: share of rain and smoke
export const TIERS = { high: { px: 3.7e6, aa: 4, bloom: true, dust: 1, shadow: 4096 }, mid: { px: 2.1e6, aa: 2, bloom: true, dust: 0.6, shadow: 4096 }, low: { px: 1.0e6, aa: 0, bloom: false, dust: 0.35, shadow: 2048 } };
const FOV = 30, TAN = Math.tan(FOV * Math.PI / 360), PITCH = 55 * Math.PI / 180, MAP_PITCH = 64 * Math.PI / 180;

export function createStage(tierName) {
  let T = TIERS[tierName], scale = 1, W = 1, H = 1;
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.domElement.id = 'view'; document.body.prepend(renderer.domElement); renderer.info.autoReset = false;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 20, 900); camera.layers.enable(1);
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: T.aa })); composer.addPass(new RenderPass(scene, camera));
  const bl = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.2, 0.6, 1.15), full = bl.setSize.bind(bl); bl.setSize = (w, h) => full(w / 2, h / 2); bl.enabled = T.bloom; composer.addPass(bl);
  const look = { ex: { value: 1.5 }, vg: { value: 0.85 }, hurt: { value: 0 }, day: { value: 0 }, sat: { value: 0.92 }, tDiffuse: { value: null } };
  const last = new ShaderPass(new THREE.ShaderMaterial({ uniforms: look, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform sampler2D tDiffuse;uniform float ex,vg,hurt,day,sat;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c+=vec3(-.004,.002,.012)*(1.-l)*(1.-day);c*=1.-dot(q,q)*vg;c=mix(c,vec3(.42,.02,.01)*(l+.12),hurt*smoothstep(.12,.55,dot(q,q)*1.6));c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}` })); last.uniforms = last.material.uniforms = look; composer.addPass(last);

  function resize() { W = innerWidth; H = innerHeight; const dpr = Math.min(devicePixelRatio, Math.sqrt(T.px / (W * H))) * scale; renderer.setPixelRatio(dpr); renderer.setSize(W, H); composer.setPixelRatio(dpr); composer.setSize(W, H); camera.aspect = W / H; camera.updateProjectionMatrix(); rig.fit(); }

  /* ---------- camera ---------- */
  const rig = {
    x: 0, z: 0, d: 200, zoom: 1, map: 0, wantMap: false, base: 190, shake: 0, pitch: PITCH, focus: new THREE.Vector3(), radius: 60,
    /** Unit size on screen: about 10 px a metre at 1080 lines, relatively larger on small screens. */
    fit() { const pxm = 10.4 * Math.pow(H / 1080, 0.4) * (T.dprHint ?? 1); this.base = H / (2 * TAN * pxm); this.whole = Math.max(430 / (2 * TAN), 470 / (2 * TAN * (W / H))) * 0.99; },
    update(dt, tx, tz, snap) {
      const k = snap ? 1 : 1 - Math.exp(-dt * 5.5); this.x += (tx - this.x) * k; this.z += (tz - this.z) * k; const m = snap ? 1 : 1 - Math.exp(-dt * 5); this.map += ((this.wantMap ? 1 : 0) - this.map) * m; if (this.map < 0.002) this.map = 0;
      const e = this.map * this.map * (3 - 2 * this.map), d0 = this.base * this.zoom, d = d0 * Math.pow(this.whole / d0, e), p = PITCH + (MAP_PITCH - PITCH) * e, fx = this.x * (1 - e), fz = this.z * (1 - e) + -24 * e; this.d += (d - this.d) * (snap ? 1 : 1 - Math.exp(-dt * 10)); if (this.map > 0) this.d = d;
      this.shake = Math.max(0, this.shake - dt * 2.2); const s = this.shake * this.shake * 0.9, a = performance.now() * 0.05;
      this.focus.set(fx, 0, fz); camera.position.set(fx + Math.sin(a * 1.3) * s, Math.sin(p) * this.d + Math.cos(a) * s, fz + Math.cos(p) * this.d); camera.lookAt(fx, 0, fz); camera.near = Math.max(8, this.d - 170 - 200 * e); camera.far = this.d + 420 + 500 * e; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      camera.userData.px = 2 * TAN / renderer.domElement.height; this.radius = this.d * TAN * 1.3;
    },
  };
  const ray = new THREE.Vector3();
  return {
    renderer, scene, camera, composer, look, rig, resize, tiers: TIERS, get W() { return W; }, get H() { return H; }, get tier() { return T; }, bloom: bl,
    setScale(s) { scale = s; resize(); }, get scale() { return scale; },
    setTier(n) { T = TIERS[n]; bl.enabled = T.bloom; for (const t of [composer.renderTarget1, composer.renderTarget2]) { t.samples = T.aa; t.dispose(); } resize(); },
    /** Street point under a screen pixel. */
    ground(px, py, out) { ray.set(px / W * 2 - 1, 1 - py / H * 2, 0.5).unproject(camera).sub(camera.position); const k = (0.3 - camera.position.y) / Math.min(-0.05, ray.y); out.x = camera.position.x + ray.x * k; out.z = camera.position.z + ray.z * k; return out; },
    render() { renderer.info.reset(); composer.render(); },
  };
}

/** Steps quality down when frames stay slow. Never steps up again during a match, so it cannot oscillate. */
export function createGovernor(apply, goal) {
  const steps = []; let avg = goal * 0.6, bad = 0, rest = 3;
  return { steps, avg: () => avg, frame(ms) { if (ms > 250) return; avg += (Math.min(ms, 100) - avg) * 0.04; if (rest > 0) { rest -= ms / 1000; bad = 0; return; } bad = avg > goal ? bad + ms / 1000 : 0; if (bad > 2.5) { bad = 0; rest = 3; const s = apply(); if (s) steps.push(s); avg = goal * 0.8; } } };
}
