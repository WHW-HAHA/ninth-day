// The floor of the two showrooms: one canvas, one model at a time, no post-processing. It draws only while something moves: a new model turns once round and comes to rest; a finger wakes it.
import * as THREE from 'three';
import { FX } from '../../game/kit.js';
import { C } from '../../art/tokens.js';
import { unpack } from './stand-ins.js';
import { MODELS } from './models.js';

const BARE = { r: 5.2, h: 3.4, y: 1.3, yaw: 0, marks: [] }, TURN = 20, PIXELS = 1.6e6, FOV = 26, RAD = Math.PI / 180, ease = x => x * x * (3 - 2 * x), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const LOOK = {                                                       // two rooms, told apart at a glance: ours lit from the side by warm work lamps over a measured floor; theirs lit from straight above by something cold, with the war at its back
  arsenal: { hemi: ['#b9b2a4', '#2a241d', 1.1], key: ['#ffe6c6', 3.3, [-6, 9, 7]], rim: ['#ffb25a', 2.6, [7, 5, -8]], fill: ['#d9d2c4', .5, [6, 2, 9]], env: [[1, .94, .85], .6], floor: ['#5f584f', '#c8b49a'], line: C.lamp, ex: 1.05 },
  foes: { hemi: ['#b4c0cc', '#1a1d20', .8], key: ['#dbe9ff', 3.4, [-2.5, 12, 4]], rim: ['#b8341a', 1.6, [7, 3, -7]], fill: ['#c4d0dc', 1.4, [-5, 2.5, 9]], env: [[.85, .92, 1], .45], floor: ['#3b3f43', '#a9b6c2'], line: C.cold, ex: 1.08 },
};
/** A room of two long lamps for metal to reflect: 128 × 64, made here, blurred by the renderer once. */
function room([r, g, b]) {
  const W = 256, H = 128, d = new Uint16Array(W * H * 4), f = THREE.DataUtils.toHalfFloat, one = f(1);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = y / H, u = x / W, up = v > .72 && v < .8 && ((u > .08 && u < .3) || (u > .58 && u < .8)) ? 9 : v > .5 ? .22 + .5 * (v - .5) : .05 + .1 * v, i = (y * W + x) * 4; d[i] = f(up * r); d[i + 1] = f(up * g); d[i + 2] = f(up * b); d[i + 3] = one; }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
/** The floor fades out into the page, so the canvas has no edge. uFoe 0: a ring with ticks, like the plate of a gauge; 1: bare, with the cold light falling in one square. */
function floor() {
  const own = { uLine: { value: new THREE.Color() }, uR: { value: 5 }, uFoe: { value: 0 }, uTint: { value: new THREE.Color() }, uInk: { value: new THREE.Color(C.ink).convertLinearToSRGB() } }, m = new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false, dithering: true });
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, own); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=(modelMatrix*vec4(position,1.)).xz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;uniform vec3 uLine,uTint,uInk;uniform float uR,uFoe;float ln(float d,float w){float a=fwidth(d)+1e-5;return 1.-smoothstep(w,w+a*1.4,abs(d));}')
      .replace('#include <opaque_fragment>', `float r=length(vQ),W=uR*.004,mark;outgoingLight=uTint*dot(outgoingLight,vec3(.08,.3,.1));
        if(uFoe<.5){float a=atan(vQ.y,vQ.x)/6.2831853,n=72.,k=fract(a*n+.5)-.5,l=mod(floor(a*n+.5),6.)<.5?.07:.03,arc=abs(k)/n*6.2831853*r;
          mark=ln(r-uR,W)+(1.-smoothstep(W,W*2.,arc))*step(uR,r)*step(r,uR*(1.+l));
          mark=clamp(mark,0.,1.)*.5;}
        else{vec2 c=abs(vQ);float s=max(c.x,c.y);mark=ln(s-uR*.86,W)*.42;outgoingLight*=mix(.35,1.,1.-smoothstep(uR*.84,uR*.9,s));}
        float far=1.-smoothstep(uR*.9,uR*2.3,r);outgoingLight+=uLine*mark*(uFoe<.5?.5:.45);
        #include <opaque_fragment>`).replace('#include <premultiplied_alpha_fragment>', 'gl_FragColor=vec4(mix(uInk,gl_FragColor.rgb,far*far),1.);'); };
  const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), o = new THREE.Mesh(g, m); o.receiveShadow = true; o.renderOrder = -2; o.userData.own = own; return o;
}
/** Behind the enemy stands what sent it: a black slab with one cold edge, and the little that edge lights of the air. A black shape stands out against it. */
function slab() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uC: { value: new THREE.Color(C.cold) }, uK: { value: 1 } }, vertexShader: 'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 q;uniform vec3 uC;uniform float uK;void main(){vec2 h=vec2(.2,.62),w=fwidth(q),d=(abs(q)-h)/w;float in_=step(max(d.x,d.y),0.),foot=smoothstep(-1.,-.5,q.y);
      float edge=(1.-smoothstep(.6,1.6,abs(q.x-h.x)/w.x))*step(abs(q.y),h.y)*foot+(1.-smoothstep(.5,1.4,abs(q.y-h.y)/w.y))*step(abs(q.x),h.x)*.4;
      float g=length(vec2((q.x-h.x*.4)*1.15,(q.y-.05)*.9)),halo=pow(max(1.-g,0.),2.)*.12*uK*(1.-in_*.82)*foot;gl_FragColor=vec4(uC*(edge*.75+halo),0.);}` });
  m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); o.renderOrder = -1; return o;
}

/** hooks.marks(list of { x, y, front }) after every frame drawn; hooks.lost() when the picture cannot be made. */
export function createStage(canvas, hooks) {
  const Renderer = globalThis.LS3.WebGLRenderer, gl = new Renderer({ canvas, antialias: true, alpha: true, stencil: false, powerPreference: 'low-power' });                // the page's own renderer (src/portal/main.js): not loaded twice
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap; gl.shadowMap.autoUpdate = false; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.setClearColor(0, 0);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 1, .5, 200), hemi = new THREE.HemisphereLight(), key = new THREE.DirectionalLight(), rim = new THREE.DirectionalLight(), fill = new THREE.DirectionalLight(), ground = floor(), back = slab(), turn = new THREE.Group(), black = new THREE.MeshBasicMaterial({ color: '#010203', side: THREE.DoubleSide }), envs = {};
  cam.layers.enable(1); key.castShadow = true; key.shadow.mapSize.setScalar(1024); key.shadow.normalBias = .03; key.shadow.bias = -.0004; key.shadow.radius = 3; scene.add(hemi, key, key.target, rim, rim.target, fill, fill.target, ground, back, turn);
  let now = null, model = null, spec = null, spots = [], yaw = 0, pitch = 0, raf = 0, last = 0, t = 0, turning = false, dirty = false, drag = null, speed = 0, box = null, on = false, frames = 0, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const v = new THREE.Vector3(), w = new THREE.Vector3();

  function clear() { if (!model) return; turn.remove(model); const u = model.userData; if (u.drop) u.drop(); else model.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.skeleton?.dispose(); } }); model = null; spots = []; }
  /** id: a key of MODELS. side: 'arsenal' | 'foes'. dark: only its outline. Returns false when its file is not there yet. */
  function show(id, side, dark, few) {
    const sign = [id, side, dark].join(); if (sign === now) { dirty = true; wake(); return true; } const S = few && MODELS[id].few ? { ...MODELS[id], ...MODELS[id].few, marks: [] } : MODELS[id]; if (!S.files.every(unpack)) return false; clear(); now = sign; spec = S; model = S.make(); const u = model.userData;
    if (S.fly) { model.position.y = S.fly; u.setAltitude?.(S.fly - .05); } if (dark) { u.body.material = u.dark ?? black; if (u.fx) u.fx.visible = false; }
    spots = S.marks.map(([bone, x, y, z]) => { const o = new THREE.Object3D(); o.position.set(x, y, z); (u.parts?.[bone] ?? model).add(o); return o; }); turn.add(model); light(side, dark); yaw = S.yaw * RAD; pitch = (S.pitch ?? 15) * RAD; t = 0; speed = 0; turning = !still; dirty = true; place(); wake(); return true;
  }
  /** Nothing to show: the floor alone. */
  function hide(side) { clear(); now = [null, side].join(); spec = BARE; light(side, false); pitch = 15 * RAD; turning = false; speed = 0; dirty = true; place(); wake(); }
  function light(side, dark) {
    const L = LOOK[side], S = spec, dim = S.dim ?? []; hemi.color.set(L.hemi[0]); hemi.groundColor.set(L.hemi[1]); hemi.intensity = L.hemi[2] * (dim[3] ?? 1); const R = S.r; for (const [i, [l, q]] of [[key, L.key], [rim, L.rim], [fill, L.fill]].entries()) { l.color.set(q[0]); l.intensity = q[1] * (dim[i] ?? 1); l.position.set(...q[2]).multiplyScalar(R / 4); l.position.y += S.y; l.target.position.set(0, S.y, 0); }
    const c = key.shadow.camera, e = Math.max(R, S.h) * 1.15; Object.assign(c, { left: -e, right: e, top: e, bottom: -e, near: .1, far: R * 7 }); c.updateProjectionMatrix();
    scene.environment = envs[side] ??= room(L.env[0]); scene.environmentIntensity = L.env[1]; gl.toneMappingExposure = L.ex; const q = ground.userData.own; q.uLine.value.set(L.line); q.uR.value = R; q.uFoe.value = side === 'foes' ? 1 : 0; ground.material.color.set(L.floor[0]); q.uTint.value.set(L.floor[1]); ground.scale.set(R * 5.2, 1, R * 5.2);
    back.visible = side === 'foes'; back.material.uniforms.uK.value = dark ? 2.6 : dim[4] ?? 1;
  }
  /** Where the model may stand on the canvas, in css pixels: w, h of the canvas and the free part of it. */
  function layout(b) { box = b; const k = Math.min(2, devicePixelRatio || 1, Math.sqrt(PIXELS / (b.w * b.h))); gl.setPixelRatio(k); gl.setSize(b.w, b.h, false); place(); dirty = true; wake(); }
  function place() {
    if (!box || !spec) return; const px = Math.min(box.fw / (2 * spec.r), box.fh / spec.h), dist = box.h / 2 / Math.tan(FOV / 2 * RAD) / px; cam.aspect = box.w / box.h; cam.near = Math.max(.1, dist * .2); cam.far = dist * 4;
    cam.setViewOffset(box.w, box.h, box.w / 2 - box.fx, box.h / 2 - box.fy, box.w, box.h); cam.position.set(0, spec.y + Math.sin(pitch) * dist, Math.cos(pitch) * dist); cam.lookAt(0, spec.y, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const q = Math.max(spec.h, spec.r * .8); back.position.set(spec.r * .1, q * .85, -spec.r * 1.9); back.scale.set(q * 5, q * 2.6, 1);
  }
  function draw() {
    turn.rotation.y = yaw + (turning ? ease(clamp(t / TURN, 0, 1)) * Math.PI * 2 : 0); FX.uniforms.uT.value = 1; gl.shadowMap.needsUpdate = true; gl.render(scene, cam); frames++; dirty = false;
    hooks.marks(spots.map((o, i) => { o.getWorldPosition(v); w.set(v.x, 0, v.z); const front = spec.marks[i][6] || w.lengthSq() < .04 ? 1 : w.normalize().z; v.project(cam); return { x: (v.x * .5 + .5) * box.w, y: (.5 - v.y * .5) * box.h, front, side: spec.marks[i][4], v: spec.marks[i][5] }; }));
  }
  function frame(ms) {
    raf = 0; if (!on || document.hidden || !spec || !box) { last = 0; return; } const dt = last ? Math.min(.05, (ms - last) / 1000) : .016; last = ms;
    if (turning) { t += dt; if (t >= TURN) turning = false; dirty = true; } if (!drag && Math.abs(speed) > .02) { yaw += speed * dt; speed *= Math.exp(-dt * 4); dirty = true; }
    if (dirty) draw(); if (turning || drag || Math.abs(speed) > .02) raf = requestAnimationFrame(frame); else last = 0;
  }
  function wake() { if (on && !raf) raf = requestAnimationFrame(frame); }
  const stopTurn = () => { if (turning) { yaw += ease(clamp(t / TURN, 0, 1)) * Math.PI * 2; turning = false; } };
  canvas.addEventListener('pointerdown', e => { if (e.button) return; stopTurn(); drag = { x: e.clientX, y: e.clientY, at: e.timeStamp }; speed = 0; try { canvas.setPointerCapture(e.pointerId); } catch { /* already gone */ } wake(); });
  canvas.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y, dt = Math.max(1, e.timeStamp - drag.at) / 1000; yaw += dx * .009; speed = clamp(dx * .009 / dt, -5, 5); if (e.pointerType === 'mouse' || !box.scrolls) { pitch = clamp(pitch + dy * .005, 4 * RAD, 60 * RAD); place(); } drag = { x: e.clientX, y: e.clientY, at: e.timeStamp }; dirty = true; wake(); });
  const up = e => { if (!drag) return; if (e.timeStamp - drag.at > 90 || still) speed = 0; drag = null; wake(); }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d) return; e.preventDefault(); stopTurn(); yaw += d * .2; dirty = true; wake(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { dirty = true; wake(); } });
  canvas.addEventListener('webglcontextlost', () => hooks.lost(true)); canvas.addEventListener('webglcontextrestored', () => { hooks.lost(false); for (const k in envs) delete envs[k]; const s = now?.split(','); now = null; if (s) s[0] ? show(s[0], s[1], s[2] === 'true') : hide(s[1]); });
  return {
    show, hide, layout, start() { on = true; dirty = true; wake(); }, stop() { on = false; cancelAnimationFrame(raf); raf = 0; last = 0; },
    /** For pictures and tests: rest where the model comes to rest, or at a yaw and pitch in degrees. */
    rest(y, p) { stopTurn(); speed = 0; if (spec) { yaw = (y ?? spec.yaw) * RAD; pitch = (p ?? spec.pitch ?? 15) * RAD; place(); } dirty = true; if (on && spec && box) draw(); }, spin() { t = 0; turning = true; wake(); },
    /** The outline of a model as a small picture, for the row of buttons (shapes.mjs). */
    mask(id, side, w, h, y, p) { show(id, side, true, true); const S = spec, px = Math.min((w - 2) / (2 * S.r), (h - 2) / S.h); turning = false; box = { w, h, fx: w / 2, fy: h / 2, fw: w, fh: h }; gl.setPixelRatio(1); gl.setSize(w, h, false); ground.visible = back.visible = false; model.userData.drone?.scale.setScalar(.001); yaw = y * RAD; pitch = p * RAD; place(); draw(); ground.visible = true; return canvas; },
    info: () => ({ model: now, frames, moving: !!raf, calls: gl.info.render.calls, triangles: gl.info.render.triangles, geometries: gl.info.memory.geometries, textures: gl.info.memory.textures, w: canvas.width, h: canvas.height, yaw: turn.rotation.y / RAD }),
    /** For whoever places a leader line: the part of the model at a point of the canvas, and the place on it. */
    probe(x, y) { const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(x / box.w * 2 - 1, 1 - y / box.h * 2), cam); const m = model.userData.body, h = r.intersectObject(m, false)[0]; if (!h) return null; const g = m.geometry.attributes, p = h.point.clone(); if (!g.skinIndex) return { bone: '', at: model.worldToLocal(p).toArray().map(n => +n.toFixed(2)) }; const b = m.skeleton.bones[g.skinIndex.getX(h.face.a)]; return { bone: b.name, at: b.worldToLocal(p).toArray().map(n => +n.toFixed(2)) }; },
  };
}
