// The floor of the two showrooms: one canvas, one model at a time, no post-processing. It draws only while something moves: a new model turns once round and comes to rest; a finger wakes it.
import * as THREE from 'three';
import { FX } from '../../game/kit.js';
import { C } from '../../art/tokens.js';
import { unpack } from './stand-ins.js';
import { MODELS } from './models.js'; import { FINE, fine, company } from './fine.js'; import { createNight, EXPOSURE } from './night.js'; import { createLens } from './zoom.js'; import { createRuler } from './ruler.js';

const BARE = { r: 5.2, h: 3.4, y: 1.3, yaw: 0, marks: [] }, TURN = 20, PIXELS = 1.6e6, FOV = 26, RAD = Math.PI / 180, ease = x => x * x * (3 - 2 * x), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const LOOK = {                                                       // two rooms, told apart at a glance: ours is the night street of night.js, the wall behind it and one amber lamp (C-253); theirs lit from straight above by something cold, with the war at its back
  arsenal: { night: true, env: [[.42, .6, .8], .22], floor: ['#5f584f', '#c8b49a'], line: C.lamp, ex: EXPOSURE },
  foes: { hemi: ['#b4c0cc', '#1a1d20', .8], key: ['#dbe9ff', 3.4, [-2.5, 12, 4]], rim: ['#b8341a', 1.6, [7, 3, -7]], fill: ['#c4d0dc', 1.4, [-5, 2.5, 9]], env: [[.85, .92, 1], .45], floor: ['#3b3f43', '#a9b6c2'], line: C.cold, ex: 1.08 },
};
/** What the game's own horde gives back of the street's light: it stays darker than the ground it stands on (nd-creatures, 8). */
const HORDE = .5;
/** A colour as the picture shows it, for the shaders that write straight to the canvas. */
const raw = hex => new THREE.Color(hex).convertLinearToSRGB();
/** A room of two long lamps for metal to reflect: 128 × 64, made here, blurred by the renderer once. */
function room([r, g, b]) {
  const W = 256, H = 128, d = new Uint16Array(W * H * 4), f = THREE.DataUtils.toHalfFloat, one = f(1);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = y / H, u = x / W, up = v > .72 && v < .8 && ((u > .08 && u < .3) || (u > .58 && u < .8)) ? 9 : v > .5 ? .22 + .5 * (v - .5) : .05 + .1 * v, i = (y * W + x) * 4; d[i] = f(up * r); d[i + 1] = f(up * g); d[i + 2] = f(up * b); d[i + 3] = one; }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.HalfFloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
/** Behind an outline there are two flat planes with hard edges and no light on them (STYLE.md 0.7, ART-126): the back wall, and the ground inside the frame. A black shape is read against either; brightness as the picture shows it, 0.22 and 0.16. */
const WALL = '#31383f', GROUND = '#24292e', SHADE = '#14181c';
/** The floor fades out into the page, so the canvas has no edge. uFoe 0: a ring with ticks, like the plate of a gauge; 1: bare, with the cold light falling in one square. uFlat 1, under an outline: one plain tone from the near line of the frame to the far one and right across the stage (stopped at the side lines it left a black corner on either side, C-156), without the grain of the other floors, a shadow of one tone with a hard edge. */
function floor() {
  const own = { uLine: { value: new THREE.Color() }, uR: { value: 5 }, uFoe: { value: 0 }, uFlat: { value: 0 }, uClip: { value: new THREE.Vector2(0, 1e5) }, uGround: { value: raw(GROUND) }, uShade: { value: raw(SHADE) }, uTint: { value: new THREE.Color() }, uInk: { value: new THREE.Color(C.ink).convertLinearToSRGB() } }, m = new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false, dithering: true });
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, own); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=(modelMatrix*vec4(position,1.)).xz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vQ;uniform vec3 uLine,uTint,uInk,uGround,uShade;uniform vec2 uClip;uniform float uR,uFoe,uFlat;float ln(float d,float w){float a=fwidth(d)+1e-5;return 1.-smoothstep(w,w+a*1.4,abs(d));}')
      .replace('#include <shadowmap_pars_fragment>', '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>').replace('#include <opaque_fragment>', `float r=length(vQ),W=uR*.004,mark;outgoingLight=uTint*dot(outgoingLight,vec3(.08,.3,.1));
        if(uFoe<.5){float a=atan(vQ.y,vQ.x)/6.2831853,n=72.,k=fract(a*n+.5)-.5,l=mod(floor(a*n+.5),6.)<.5?.07:.03,arc=abs(k)/n*6.2831853*r;
          mark=ln(r-uR,W)+(1.-smoothstep(W,W*2.,arc))*step(uR,r)*step(r,uR*(1.+l));
          mark=clamp(mark,0.,1.)*.5;}
        else{vec2 c=abs(vQ);float s=max(c.x,c.y);mark=ln(s-uR*.86,W)*.42;outgoingLight*=mix(.35,1.,1.-smoothstep(uR*.84,uR*.9,s));}
        float far=1.-smoothstep(uR*.9,uR*2.3,r);outgoingLight+=uLine*mark*(uFoe<.5?.5:.45);
        #include <opaque_fragment>`).replace('#include <premultiplied_alpha_fragment>', `gl_FragColor=vec4(mix(uInk,gl_FragColor.rgb,far*far),1.);`)
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
        if(uFlat>.5){vec2 c=abs(vQ);float s=max(c.x,c.y),on=step(uClip.x,gl_FragCoord.x)*step(gl_FragCoord.x,uClip.y);gl_FragColor=vec4(mix(mix(uShade,uGround,step(.5,getShadowMask())),uLine,ln(s-uR*.86,uR*.004)*.42),on*(1.-smoothstep(0.,fwidth(vQ.y),c.y-uR*.864)));}`); };
  const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), o = new THREE.Mesh(g, m); o.receiveShadow = true; o.renderOrder = -2; o.userData.own = own; return o;
}
/** Behind the enemy stands what sent it: a black slab with one cold edge, and the little that edge lights of the air. Not behind an outline: there it is the wall. */
function slab() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uC: { value: new THREE.Color(C.cold) }, uK: { value: 1 } }, vertexShader: 'varying vec2 q;void main(){q=position.xy*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 q;uniform vec3 uC;uniform float uK;void main(){vec2 h=vec2(.2,.62),w=fwidth(q),d=(abs(q)-h)/w;float in_=step(max(d.x,d.y),0.),foot=smoothstep(-1.,-.5,q.y);
      float edge=(1.-smoothstep(.6,1.6,abs(q.x-h.x)/w.x))*step(abs(q.y),h.y)*foot+(1.-smoothstep(.5,1.4,abs(q.y-h.y)/w.y))*step(abs(q.x),h.x)*.4;
      float g=length(vec2((q.x-h.x*.4)*1.15,(q.y-.05)*.9)),halo=pow(max(1.-g,0.),2.)*.12*uK*(1.-in_*.82)*foot;gl_FragColor=vec4(uC*(edge*.75+halo),0.);}` });
  m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneMinusSrcAlphaFactor; const o = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2).translate(0, -.5, 0), m); o.renderOrder = -1; return o;
}
/** The back wall of an outline, drawn on the canvas itself: from the far edge of the frame on the ground to the top, as wide as the stage, one tone, and in it one seam, a thin cold line. uBox: left, right, the frame's far edge, the seam, in pixels of the picture from its lower left corner; uThin: how wide the seam is. */
function wall() {
  const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { uBox: { value: new THREE.Vector4() }, uThin: { value: 1 }, uWall: { value: raw(WALL) }, uLine: { value: raw(C.cold) } }, vertexShader: 'void main(){gl_Position=vec4(position.xy*2.,0.,1.);}',
    fragmentShader: 'uniform vec4 uBox;uniform float uThin;uniform vec3 uWall,uLine;void main(){vec2 p=gl_FragCoord.xy;if(p.x<uBox.x||p.x>uBox.y||p.y<uBox.z)discard;gl_FragColor=vec4(mix(uWall,uLine,step(abs(p.x-uBox.w),uThin*.5)*.62),1.);}' });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); o.frustumCulled = false; o.renderOrder = -3; return o;
}

/** Known only by its outline: black, and on a beast that carries a slab the one red line down the slab's face (C-175): the only thing on the body with light of its own. hush: the number of a bone whose lit faces stay black (ART-129). */
function outline(G, hush = -1) {
  const m = new THREE.MeshBasicMaterial({ color: '#ffffff', vertexColors: true, side: THREE.DoubleSide, toneMapped: false }), self = G.attributes.aS ? 'aS.z' : 'aE';
  m.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nattribute ${G.attributes.aS ? 'vec4 aS' : 'float aE'};varying float vLit;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvLit=step(1.,${self})*step(color.g*2.,color.r)${hush < 0 ? '' : `*step(.5,abs(skinIndex.x-${hush}.))`};`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLit;').replace('#include <color_fragment>', 'diffuseColor.rgb=mix(vec3(.0006,.0009,.0012),vec3(.782,.051,.030),step(.5,vLit));'); };
  m.customProgramCacheKey = () => 'outline' + self + hush; return m;
}

/** hooks.marks(list of { x, y, front }) after every frame drawn; hooks.lost() when the picture cannot be made. */
export function createStage(canvas, hooks) {
  const Renderer = globalThis.LS3.WebGLRenderer, gl = new Renderer({ canvas, antialias: true, alpha: true, stencil: false, powerPreference: 'low-power' });                // the page's own renderer (src/portal/main.js): not loaded twice
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap; gl.shadowMap.autoUpdate = false; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.setClearColor(0, 0);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 1, .5, 200), hemi = new THREE.HemisphereLight(), key = new THREE.DirectionalLight(), rim = new THREE.DirectionalLight(), fill = new THREE.DirectionalLight(), ground = floor(), back = slab(), rear = wall(), turn = new THREE.Group(), black = new THREE.MeshBasicMaterial({ color: '#010203', side: THREE.DoubleSide }), envs = {}, night = createNight(scene, turn), warmed = new Map(), primed = new Set();
  cam.layers.enable(1); key.castShadow = true; key.shadow.mapSize.setScalar(1024); key.shadow.normalBias = .03; key.shadow.bias = -.0004; key.shadow.radius = 3; scene.add(hemi, key, key.target, rim, rim.target, fill, fill.target, ground, back, rear, turn); night.show(false);
  let now = null, model = null, spec = null, spots = [], yaw = 0, pitch = 0, raf = 0, last = 0, t = 0, turning = false, dirty = false, drag = null, speed = 0, box = null, on = false, frames = 0, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const v = new THREE.Vector3(), w = new THREE.Vector3(), turned = new THREE.Matrix4(), white = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide, toneMapped: false }); let hull = [], wide = 0, flat = false, off = [0, 0];
  /** Closer and farther (zoom.js), and how big it is (ruler.js). Made before the listeners below: the second finger is kept from them. */
  const lens = createLens(canvas, { wake: () => wake(), moved() { place(); dirty = true; wake(); }, hold() { stopTurn(); drag = null; speed = 0; }, settle: () => stopTurn(), turning: () => turning, live: () => on, rest: () => [spec.yaw * RAD, eye(spec)], pose(y, p) { if (y === undefined) return [yaw, pitch]; yaw = y; pitch = p; } }, () => still), ruler = createRuler(turn, { wake() { dirty = true; wake(); } });

  function clear() { if (!model) return; turn.remove(model); const u = model.userData; u.dark?.forEach(m => m.dispose()); hull = []; wide = 0; if (u.drop) u.drop(); else model.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.skeleton?.dispose(); } }); model = null; spots = []; }
  /** The fine model; with it those who stand with it (models.js, mates): then centre() measures the whole company. */
  function made(id) {
    const G = fine(id), S = MODELS[id], u = G.userData; if (!S.mates) return G; const [x, z] = FINE[id].at, more = company(id, S.mates), drop = u.drop, a = u.body.geometry.attributes.position, P = more.userData.points(); for (const o of G.children) { o.position.x += x; o.position.z += z; } G.add(more);
    for (let i = 0; i < a.count; i += 5) P.push(new THREE.Vector3().fromBufferAttribute(a, i).multiplyScalar(u.body.scale.x).add(u.body.position)); Object.assign(u, { more, hull: null, points: P, drop() { drop(); more.userData.drop(); } }); return G;
  }
  /** id: a key of MODELS. side: 'arsenal' | 'foes'. dark: only its outline. Returns false when its file is not there yet. */
  function show(id, side, dark, few) {
    const sign = [id, side, dark].join(), best = !dark && !few && primed.has(id); if (sign === now && best === !!model?.userData.fine) { dirty = true; wake(); return true; } const S = few && MODELS[id].few ? { ...MODELS[id], ...MODELS[id].few, marks: [] } : best ? { ...MODELS[id], ...FINE[id] } : FINE[id]?.was ? { ...MODELS[id], marks: FINE[id].was } : MODELS[id]; if (!best && !S.files.every(unpack)) return false;
    const same = sign === now && { yaw, pitch, t, speed, turning }; clear(); now = sign; spec = S; model = best ? warmed.get(id) ?? made(id) : S.make(); warmed.delete(id); const u = model.userData; u.fine = best;      // same: the fine one takes the place of the game's own, in the middle of whatever it was doing
    if (S.fly) { model.position.y = S.fly; u.setAltitude?.(S.fly - .05); } if (dark) { u.body.material = black; if (S.slab && !few) { const hush = S.hush ? u.body.skeleton.bones.findIndex(b => b.name === S.hush) : -1; u.dark = [outline(u.body.geometry, hush)]; u.body.material = u.dark[0]; } if (u.fx) u.fx.visible = false; } if (S.night && !dark && !best) u.body.material.color.setScalar(HORDE); if (!few) centre();
    spots = S.marks.map(([bone, x, y, z]) => { const o = new THREE.Object3D(); o.position.set(x, y, z); (u.parts?.[bone] ?? model).add(o); return o; }); turn.add(model); light(side, dark); yaw = S.yaw * RAD; pitch = eye(S); t = 0; speed = 0; turning = !still; if (same) ({ yaw, pitch, t, speed, turning } = same); else lens.home(true); dark || few ? ruler.strip() : ruler.dress(model, id, off, S); dirty = true; place(); wake(); return true;
  }
  /** The height of the eye at rest: low in our street, so that the wall stands behind the machine. */
  const eye = S => (S.pitch ?? (now?.split(',')[1] === 'arsenal' ? 7 : 15)) * RAD;
  /** Stands the model on the middle of its own reach, so that it needs the least room to turn, and notes how far out it goes at each height: hull, [height, distance from the axis]. place() keeps all of that clear of the words, whatever side it is seen from. */
  function centre() {
    const u = model.userData; if (u.hull) { off = [-u.mid[0], -u.mid[1]]; model.position.x = off[0]; model.position.z = off[1]; hull = u.hull; wide = Math.max(...hull.map(p => p[1])); return; }
    const P = u.points ?? [], light = model.userData.fx; model.updateMatrixWorld(true); if (!u.points) model.traverse(o => { if (!o.isMesh || o === light) return; o.skeleton?.update(); const n = o.geometry.attributes.position.count; for (let i = 0; i < n; i++) P.push(o.getVertexPosition(i, new THREE.Vector3()).applyMatrix4(o.matrixWorld).applyMatrix4(turned)); });
    let x = 0, z = 0; const far = () => P.reduce((a, p) => (Math.hypot(p.x - x, p.z - z) > Math.hypot(a.x - x, a.z - z) ? p : a), P[0]); for (let i = 1; i < 60; i++) { const p = far(); x += (p.x - x) / (i + 1); z += (p.z - z) / (i + 1); }
    model.position.x -= x; model.position.z -= z; off = [-x, -z]; { const low = P.filter(p => p.y < 1), span = k => { const a = low.reduce((m, p) => Math.min(m, p[k]), 1e9), b = low.reduce((m, p) => Math.max(m, p[k]), -1e9); return [(a + b) / 2, (b - a) / 2]; }; if (low.length) { const [a, b] = span('x'), [c, d] = span('z'); u.foot = [a, c, b, d]; } } const STEP = Math.max(spec.h, .1) / 24, at = new Map(); for (const p of P) { const k = Math.floor(p.y / STEP), d = Math.hypot(p.x - x, p.z - z); if (d > (at.get(k) ?? 0)) at.set(k, d); } hull = [...at].flatMap(([k, d]) => [[k * STEP, d], [(k + 1) * STEP, d]]); wide = Math.max(...hull.map(p => p[1]));
  }
  /** Nothing to show: the floor alone. */
  function hide(side) { clear(); lens.home(true); ruler.strip(); now = [null, side].join(); spec = BARE; light(side, false); pitch = eye(BARE); turning = false; speed = 0; dirty = true; place(); wake(); }
  function light(side, dark) {
    const S = spec, set = S.night && !dark ? 'arsenal' : side, L = LOOK[set], dim = S.dim ?? [], street = !!L.night && !dark; flat = !!dark; for (const o of [hemi, key, rim, fill, ground]) o.visible = !street; night.show(street); gl.toneMapping = street ? THREE.LinearToneMapping : THREE.ACESFilmicToneMapping; back.visible = side === 'foes' && !dark && !street; rear.visible = flat;
    if (street) { night.size(S.r, S.y, S.fill); night.dress(S.mates ? { foot: [0, 0, -1, -1] } : model?.userData ?? { foot: [0, 0, 0, 0] }, off, S.r); scene.environment = envs[set] ??= room(L.env[0]); scene.environmentIntensity = L.env[1]; gl.toneMappingExposure = L.ex; return; }
    if (L.night) return;                                                     // an outline of ours (shapes.mjs): black needs no light
    hemi.color.set(L.hemi[0]); hemi.groundColor.set(L.hemi[1]); hemi.intensity = L.hemi[2] * (dim[3] ?? 1); const R = S.r; for (const [i, [l, q]] of [[key, L.key], [rim, L.rim], [fill, L.fill]].entries()) { l.color.set(q[0]); l.intensity = q[1] * (dim[i] ?? 1); l.position.set(...q[2]).multiplyScalar(R / 4); l.position.y += S.y; l.target.position.set(0, S.y, 0); }
    const c = key.shadow.camera, e = Math.max(R, S.h, wide) * 1.15; Object.assign(c, { left: -e, right: e, top: e, bottom: -e, near: .1, far: R * 7 }); c.updateProjectionMatrix();
    scene.environment = envs[side] ??= room(L.env[0]); scene.environmentIntensity = L.env[1]; gl.toneMappingExposure = L.ex; const q = ground.userData.own; q.uLine.value.set(L.line); q.uR.value = plot(S); q.uFoe.value = side === 'foes' ? 1 : 0; q.uFlat.value = dark ? 1 : 0; ground.material.color.set(L.floor[0]); q.uTint.value.set(L.floor[1]); ground.scale.set(plot(S) * 5.2, 1, plot(S) * 5.2);
    back.material.uniforms.uK.value = dim[4] ?? 1;
  }
  /** Where the model may stand on the canvas, in css pixels: w, h of the canvas and the free part of it. */
  // A new size empties the canvas, so it is drawn again at once and not at the next frame: turning the device never shows an empty floor (QA-008).
  function layout(b) { box = b; const k = Math.min(2, devicePixelRatio || 1, Math.sqrt(PIXELS / (b.w * b.h))); gl.setPixelRatio(k); gl.setSize(b.w, b.h, false); place(); if (on && spec) draw(); dirty = true; wake(); }
  /** Half the side of the ground that belongs to the model: the frame round it stays under its feet and behind its sides at every turn. */
  const plot = S => Math.max(S.r, flat ? wide / .72 : 0);
  function place() {
    if (!box || !spec) return; const px = Math.min(box.fw / (2 * spec.r), box.fh / spec.h), f = box.h / 2 / Math.tan(FOV / 2 * RAD), s = Math.sin(pitch), k = Math.cos(pitch), dist = hull.reduce((d, [y, o]) => Math.max(d, s * (y - spec.y) + Math.hypot(o * f / ((box.reach ?? box.half) - 6), o * k)), f / px); cam.aspect = box.w / box.h; cam.near = Math.max(.1, dist * .2); cam.far = Math.max(dist * 4, dist + 120);
    lens.fit(box, px); lens.view(cam); const aim = spec.y + (night.on && !box.scrolls ? spec.h * .14 : 0); cam.position.set(0, aim + Math.sin(pitch) * dist, Math.cos(pitch) * dist); cam.lookAt(0, aim, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const q = Math.max(spec.h, spec.r * .8); back.position.set(spec.r * .1, q * .85, -spec.r * 1.9); back.scale.set(q * 5, q * 2.6, 1);
    if (flat) { const R = plot(spec) * .86, k = gl.getPixelRatio(), to = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x * .5 + .5) * box.w * k, (v.y * .5 + .5) * box.h * k]; }, l = (box.fx - box.half) * k, r = (box.fx + box.half) * k, seam = Math.round(k); rear.material.uniforms.uBox.value.set(l, r, to(0, 0, -R)[1], Math.round(to(R * .5, 0, -R)[0]) + (seam % 2) / 2, 0); rear.material.uniforms.uThin.value = seam; ground.userData.own.uClip.value.set(l, r); }
  }
  function draw() {
    turn.rotation.y = yaw + (turning ? ease(clamp(t / TURN, 0, 1)) * Math.PI * 2 : 0); FX.uniforms.uT.value = 1; night.frame(turn.rotation.y, canvas.height / 2 / Math.tan(FOV / 2 * RAD) * lens.z); ruler.aim(turn.rotation.y, box, lens.ppm); model?.userData.more?.userData.near(cam); gl.shadowMap.needsUpdate = true; gl.render(scene, cam); frames++; dirty = false;
    hooks.marks(spots.map((o, i) => { o.getWorldPosition(v); w.set(v.x, 0, v.z); const front = spec.marks[i][6] || w.lengthSq() < .04 ? 1 : w.normalize().z; v.project(cam); return { x: (v.x * .5 + .5) * box.w, y: (.5 - v.y * .5) * box.h, front, side: spec.marks[i][4], v: spec.marks[i][5] }; }), lens.plain); ruler.frame(cam, turn.rotation.y, box, hooks.words?.() ?? []);
  }
  function frame(ms) {
    raf = 0; if (!on || document.hidden || !spec || !box) { last = 0; return; } const dt = last ? Math.min(.05, (ms - last) / 1000) : .016; last = ms;
    if (turning) { t += dt; if (t >= TURN) turning = false; dirty = true; } if (!drag && Math.abs(speed) > .02) { yaw += speed * dt; speed *= Math.exp(-dt * 4); dirty = true; }
    if (lens.step(dt)) { place(); dirty = true; } if (dirty) draw(); if (turning || drag || lens.moving || Math.abs(speed) > .02) raf = requestAnimationFrame(frame); else last = 0;
  }
  function wake() { if (on && !raf) raf = requestAnimationFrame(frame); }
  const stopTurn = () => { if (turning) { yaw += ease(clamp(t / TURN, 0, 1)) * Math.PI * 2; turning = false; } };
  canvas.addEventListener('pointerdown', e => { if (e.button) return; stopTurn(); drag = { x: e.clientX, y: e.clientY, at: e.timeStamp }; speed = 0; try { canvas.setPointerCapture(e.pointerId); } catch { /* already gone */ } wake(); });
  canvas.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y, dt = Math.max(1, e.timeStamp - drag.at) / 1000; yaw += dx * .009 / lens.slow; speed = clamp(dx * .009 / dt, -5, 5) / lens.slow; if (e.pointerType === 'mouse' || !box.scrolls) { pitch = clamp(pitch + dy * .005 / lens.slow, 4 * RAD, 60 * RAD); place(); } drag = { x: e.clientX, y: e.clientY, at: e.timeStamp }; dirty = true; wake(); });
  const up = e => { if (!drag) return; if (e.timeStamp - drag.at > 90 || still) speed = 0; drag = null; wake(); }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d) return; e.preventDefault(); stopTurn(); yaw += d * .2; dirty = true; wake(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { dirty = true; wake(); } });
  canvas.addEventListener('webglcontextlost', () => hooks.lost(true)); canvas.addEventListener('webglcontextrestored', () => { hooks.lost(false); for (const k in envs) delete envs[k]; const s = now?.split(','); now = null; if (s) s[0] ? show(s[0], s[1], s[2] === 'true') : hide(s[1]); });
  return {
    show, hide, layout, lens, ruler,
    /** Gets the fine model ready while the picture stays as it is: the street first, if nothing of this room is there yet, then its shaders, which the browser may build beside the page. */
    async warm(id, side) { if (now?.split(',')[1] !== side) hide(side); if (primed.has(id)) return; const G = warmed.get(id) ?? made(id); warmed.set(id, G); await gl.compileAsync(G, cam, scene); primed.add(id); }, primed: id => primed.has(id), start() { on = true; dirty = true; wake(); }, stop() { on = false; cancelAnimationFrame(raf); raf = 0; last = 0; },
    /** For pictures and tests: rest where the model comes to rest, or at a yaw and pitch in degrees. */
    rest(y, p) { stopTurn(); speed = 0; lens.home(true); if (spec) { yaw = (y ?? spec.yaw) * RAD; pitch = p === undefined ? eye(spec) : p * RAD; place(); } dirty = true; if (on && spec && box) draw(); }, spin() { t = 0; turning = true; wake(); },
    /** The outline of a model as a small picture, for the row of buttons (shapes.mjs). */
    mask(id, side, w, h, y, p) { show(id, side, true, true); const S = spec, px = Math.min((w - 2) / (2 * S.r), (h - 2) / S.h); turning = false; box = { w, h, fx: w / 2, fy: h / 2, fw: w, fh: h, half: w / 2 }; gl.setPixelRatio(1); gl.setSize(w, h, false); night.show(false); ground.visible = back.visible = rear.visible = false; model.userData.drone?.scale.setScalar(.001); yaw = y * RAD; pitch = p * RAD; place(); draw(); ground.visible = true; return canvas; },
    /** For tests: the outline painted white, to find its edge in a picture; or gone (null), to see what is behind it. */
    paint(on) { const u = model.userData; turn.visible = on !== null; night.glow.visible = ruler.mesh.visible = false; night.beams(on === false);      // a white line on the road in the beam of a headlamp is as white as the painted body
      for (const o of u.extra ?? []) o.visible = !on; u.body.material = on ? white : u.dark?.[0] ?? black; u.more?.userData.show(on); draw(); },
    info: () => ({ model: now, fine: !!model?.userData.fine, frames, moving: !!raf, calls: gl.info.render.calls, triangles: gl.info.render.triangles, geometries: gl.info.memory.geometries, textures: gl.info.memory.textures, w: canvas.width, h: canvas.height, yaw: turn.rotation.y / RAD, pitch: pitch / RAD, zoom: lens.z, sizes: ruler.sizes }),
    /** For whoever places a leader line: the part of the model at a point of the canvas, and the place on it. */
    probe(x, y) { const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(x / box.w * 2 - 1, 1 - y / box.h * 2), cam); const m = model.userData.body, h = r.intersectObject(m, false)[0]; if (!h) return null; const g = m.geometry.attributes, p = h.point.clone(); if (!g.skinIndex) return { bone: '', at: model.worldToLocal(p).toArray().map(n => +n.toFixed(2)) }; const b = m.skeleton.bones[g.skinIndex.getX(h.face.a)]; return { bone: b.name, at: b.worldToLocal(p).toArray().map(n => +n.toFixed(2)) }; },
  };
}
