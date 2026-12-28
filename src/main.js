// Style study: one frozen battle moment rendered live in three art directions.
// ?style=A|B|C  ?view=wide|front|phone|boss  ?ui=0 hides the buttons
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { Builder, rng } from './builder.js';
import { STYLES } from './styles.js';
import { buildCity, BOUND } from './city.js';
import { noiseTexture, NOISE_LITE, lightVolume, VOL_PARS, VOL_LIGHT, streaks } from './lite.js';
import { crawler, rocketTruck, duster, soldiers, buildHorde, boss } from './units.js';

const Q = new URLSearchParams(location.search), KEY = STYLES[Q.get('style')] ? Q.get('style') : 'A', S = STYLES[KEY], P = S.pal;
const VIEWS = {
  wide: { pos: [-40, 47, 50], look: [13, 0, -1], fov: 32 },
  front: { pos: [-25, 9.5, 15.5], look: [4, 1.8, -2.2], fov: 36 },
  phone: { pos: [-42, 46, 36], look: [4.5, 0, 1], fov: 52 },
  far: { pos: [-105, 118, 128], look: [16, 0, 4], fov: 34 },
  boss: { pos: [27, 7, 9.5], look: [63, 5.5, -1.5], fov: 34 },
};
// ?off=refl,lights,ao,bloom,msaa,smoke,shadow,horde drops single features, only for measuring what each one costs
const OFF = new Set((Q.get('off') ?? '').split(',')), LITE = Q.get('lite') === '1' && KEY === 'A', DENSE = +(Q.get('dense') ?? 1);
const view = VIEWS[Q.get('view')] ?? VIEWS.wide, BLAST = [23.5, 1.5];

const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
const DPR = Math.min(devicePixelRatio, 2);
renderer.setPixelRatio(DPR); renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(view.fov, innerWidth / innerHeight, 1, 700);
camera.position.set(...view.pos); camera.layers.enable(1);                       // layer 1 = effects, kept out of the normal / depth pass
const controls = new OrbitControls(camera, renderer.domElement); controls.target.set(...view.look); controls.maxPolarAngle = 1.5; controls.update();

/* ---------------- materials ---------------- */
const NOISE = `
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.5+vn(p*2.1+7.)*.27+vn(p*4.3+3.)*.15+vn(p*9.1)*.08;}`;
const N3 = LITE ? noiseTexture() : null, vol = {};                                 // vol is filled in once the lamps are known
function weather(mat, body) {                                                      // world-space surface variation, no textures to download
  mat.onBeforeCompile = sh => {
    if (LITE) { sh.uniforms.tN3 = { value: N3 }; Object.assign(sh.uniforms, vol); sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + VOL_LIGHT(mat.isMeshStandardMaterial)).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (body.emit ?? '')); }
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;' + (LITE ? VOL_PARS + NOISE_LITE : NOISE))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + (body.rough ?? ''))
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + (body.color ?? ''));
  };
  mat.customProgramCacheKey = () => (body.color ?? '') + (body.rough ?? '') + (body.emit ?? '') + LITE;
  return mat;
}
const std = (o, body) => weather(new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), body);
const inst = (o, body) => weather(new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), body);
let M;
if (KEY === 'A') {
  const wet = 'roughnessFactor*=.55+.6*fbm(vWP*1.3);';
  M = {
    wall: std({ roughness: 0.92 }, { color: `float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
      diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
      float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
      float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);` }),
    ground: std({ roughness: 0.62 }, { color: 'float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.45,1.,smoothstep(.0,.012,ck));', rough: 'roughnessFactor=mix(' + (LITE ? '.34' : '.16') + ',.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));' }),
    metal: std({ roughness: 0.42, metalness: 0.35 }, { color: 'float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);', rough: wet }),
    soft: std({ roughness: 0.75 }, { color: 'diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));', rough: wet }),
    leaf: std({ roughness: 0.6, flatShading: true }, { color: 'diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));' }),
    cloth: std({ roughness: 0.7, side: THREE.DoubleSide }, { color: 'diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));' }),
    glass: std({ roughness: 0.12, metalness: 0.3 }, {}),
    flesh: std({ roughness: 0.38 }, { color: 'float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);' }),
    horde: LITE ? weather(new THREE.MeshLambertMaterial({ vertexColors: true }), { color: 'diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));' }) : inst({ roughness: 0.7 }, { color: 'diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.));' }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(1.7, 1.7, 1.7) }), eyes: new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3) }),
  };
} else if (KEY === 'B') {
  const brush = 'float n=vn(vWP*vec3(1.6,9.,1.6))*.5+vn(vWP*4.)*.5;diffuseColor.rgb*=mix(.86,1.08,n);';      // faint brush marks
  M = {
    wall: std({ roughness: 0.78 }, { color: brush + 'diffuseColor.rgb*=mix(.82,1.,smoothstep(0.,1.6,vWP.y));' }),
    ground: std({ roughness: 0.95 }, { color: 'diffuseColor.rgb*=mix(.84,1.1,fbm(vWP*vec3(.8,1.,.8)))*(.92+.16*h31(floor(vWP*14.)));' }),
    metal: std({ roughness: 0.45 }, { color: brush }), soft: std({ roughness: 0.8 }, { color: brush }), leaf: std({ roughness: 1 }, { color: 'diffuseColor.rgb*=mix(.6,1.35,h31(floor(vWP*9.)));' }),
    cloth: std({ roughness: 0.85, side: THREE.DoubleSide }, { color: brush }), glass: std({ roughness: 0.16 }, {}), flesh: std({ roughness: 0.4 }, { color: 'diffuseColor.rgb*=mix(.7,1.25,fbm(vWP*2.));' }),
    horde: inst({ roughness: 0.62 }, { color: 'diffuseColor.rgb*=mix(.85,1.1,vn(vWP*8.));' }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(1.05, 1.05, 1.05) }), eyes: new THREE.MeshBasicMaterial(),
  };
} else {
  const ramp = new THREE.DataTexture(new Uint8Array([0, 0, 255, 255]), 4, 1, THREE.RedFormat); ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
  const toon = (o = {}) => new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, ...o }), t = toon();
  M = { wall: t, ground: t, metal: t, soft: t, leaf: t, cloth: toon({ side: THREE.DoubleSide }), glass: t, flesh: t, horde: t, glow: new THREE.MeshBasicMaterial({ vertexColors: true }), eyes: new THREE.MeshBasicMaterial() };
}
if (LITE) {                                                                        // player units: paint stays readable in the dark, cool rim on the outline
  const emit = k => `totalEmissiveRadiance+=diffuseColor.rgb*${k}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${k};`;
  M.uMetal = std({ roughness: 0.42, metalness: 0.2 }, { color: 'diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));', emit: emit('.26') }); M.uSoft = std({ roughness: 0.75 }, { color: 'diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));', emit: emit('.13') });
}
const matFor = cls => M[cls] ?? (cls === 'glowp' ? (M.ring ??= new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0.85, 0.85, 0.85) })) : M.soft);

/* ---------------- world ---------------- */
const b = new Builder(), info = buildCity(b, P, S), T = S.team, U = LITE ? new Builder({ ball: 'ball1' }) : b;
crawler(U, P, T.orange, -12.5, -0.4, Math.PI / 2 + 0.06, -0.1);
rocketTruck(U, P, T.lime, -27, 2.6, Math.PI / 2 - 0.05);
const HELI = [-1, 13.5, 17]; duster(U, P, T.cyan, ...HELI, Math.PI / 2 + 0.32, 0.16);
const squad = [[-12.7, 4.4, 1], [-12.6, 6.4, 0], [-11, 9.4, 1], [-9.8, 11.4, 0], [-11.9, -4.6, 0], [-11.8, -6.4, 1], [-16.5, 5.6, 0], [-14.8, 10.6, 0]]
  .map(([x, z, k], i) => ({ x, z, kneel: k, ry: Math.PI / 2 + (i % 3 - 1) * 0.12, team: T.pink }));
soldiers(U, P, squad);
for (const s of squad) KEY === 'B' ? b.add('soft', 'cyl', T.pink, s.x, 0, s.z, 1.25, 0.09, 1.25) : b.add('glowp', 'ring', T.pink, s.x, 0.05, s.z, 1.5, 0.35, 1.5);
if (KEY !== 'B') { b.add('glowp', 'ringthin', T.orange, -12.5, 0.06, -0.4, 10, 1, 10); b.add('glowp', 'ringthin', T.lime, -27, 0.06, 2.6, 10, 1, 10); }
boss(b, P, 63.5, 0, -Math.PI / 2 - 0.12, KEY === 'B' ? 1.15 : 1.15);

if (KEY === 'B') {                                                                 // the slab, the workbench, and tools that give away the scale
  const W = BOUND.x1 - BOUND.x0, D = BOUND.z1 - BOUND.z0, cx = (BOUND.x0 + BOUND.x1) / 2;
  b.box('soft', '#d9b07a', cx, -1.6, 0, W, 1.1, D); b.box('soft', '#b98a55', cx, -2.7, 0, W, 1.1, D); b.box('soft', '#d9b07a', cx, -3.8, 0, W, 1.1, D);
  b.box('ground', '#3f6f64', cx, -4.6, 0, 210, 0.8, 150); for (let x = -80; x <= 120; x += 10) b.box('ground', '#6fa294', x, -3.79, 0, 0.18, 0.02, 146); for (let z = -70; z <= 70; z += 10) b.box('ground', '#6fa294', cx, -3.79, z, 206, 0.02, 0.18);
  b.box('soft', '#4a3226', cx, -8.6, 0, 900, 4, 900);
  for (const [x, z, c] of [[-60, -22, '#e8503a'], [-64, -4, '#2f9fb8'], [-58, 60, '#f2b632'], [98, -30, '#7f8f5c']]) { b.add('glass', 'cyl', c, x, -3.8, z, 13, 13, 13); b.add('metal', 'cyl', '#fbf6ea', x, 9.2, z, 13.6, 4, 13.6); }
  b.bar('soft', '#c0392b', [-50, -2.6, 58], [40, -2.6, 66], 1.3, 'cyl'); b.bar('metal', '#d8d2c0', [40, -2.6, 66], [52, -2.6, 67], 1.5, 'cyl'); b.bar('soft', '#5a4632', [52, -2.6, 67], [62, -2.9, 68], 1.2, 'taper');
}
if (KEY === 'A' || KEY === 'C') b.add('ground', 'cyl', P.patch, BLAST[0], 0.0, BLAST[1], 7, 0.03, 7);
for (const cls of Object.keys(b.parts)) { const m = new THREE.Mesh(b.geometry(cls), matFor(cls)); m.castShadow = !cls.startsWith('glow'); m.receiveShadow = true; scene.add(m); }
if (LITE) for (const cls of Object.keys(U.parts)) { const m = new THREE.Mesh(U.geometry(cls), cls.startsWith('gl') ? matFor(cls) : cls === 'metal' ? M.uMetal : M.uSoft); m.castShadow = !cls.startsWith('glow'); m.receiveShadow = true; scene.add(m); }
const horde = buildHorde(P, M, info, { blast: BLAST, dense: DENSE, lite: LITE, eye: view.pos }); scene.add(horde);

/* ---------------- effects ---------------- */
const R = rng(42), fx = new THREE.Group(); scene.add(fx);
const basic = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
function puffTexture(seed, hard) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = rng(seed);
  for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = Math.pow(r(), 0.7) * 34, x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d, s = r.range(9, 27), q = g.createRadialGradient(x, y, 0, x, y, s); q.addColorStop(0, `rgba(255,255,255,${hard})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }
  return new THREE.CanvasTexture(c);
}
function sprites(list, tex, additive) {
  for (const o of list) { const m = new THREE.SpriteMaterial({ map: tex[Math.floor(R() * tex.length)], color: o.c, opacity: o.a, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, rotation: R() * 6.28, fog: !additive }); const s = new THREE.Sprite(m); s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.s); s.layers.set(1); fx.add(s); }
}
const solidPuffs = (list, cls) => { const q = new Builder(); for (const o of list) q.add(cls, 'puff', o.c, o.x, o.y, o.z, o.s, o.s * 0.92, o.s, R() * 6, R() * 6); for (const k of Object.keys(q.parts)) { const m = new THREE.Mesh(q.geometry(k), matFor(k)); m.castShadow = k !== 'glow'; fx.add(m); } };
const cluster = (x, y, z, n, rad, up, s0, s1, pick) => Array.from({ length: n }, () => { const t = R(), a = R() * 6.28, r = rad * Math.sqrt(R()) * (0.6 + t * 0.6); return { x: x + Math.cos(a) * r + t * up * 0.12, y: y + t * up, z: z + Math.sin(a) * r, s: R.range(s0, s1) * (0.75 + t * 0.6), t, c: pick(t, r / rad) }; });
// rocket salvo: arcs from the truck to the far end of the street
const arcs = [[50, -3, 0.62], [44, 4, 0.74], [56, 3, 0.5], [40, -13, 0.86]].map(([tx, tz, head]) => { const a = [-25, 4.6, 2.5], pts = []; const n = KEY === 'A' ? 60 : 170; for (let i = 0; i <= n; i++) { const t = i / n; if (t > head) break; pts.push([a[0] + (tx - a[0]) * t, a[1] + (0 - a[1]) * t + 4 * 21 * t * (1 - t), a[2] + (tz - a[2]) * t, t / head]); } return pts; });
const tracers = [];
for (const s of squad) for (let i = 0; i < 2; i++) { const t0 = R.range(0.1, 0.5), tx = R.range(6, 20), tz = R.range(-6, 9), a = [s.x + 1.2, s.kneel ? 1.1 : 1.55, s.z]; const at = t => [a[0] + (tx - a[0]) * t, a[1] + (1 - a[1]) * t, a[2] + (tz - a[2]) * t]; tracers.push([at(t0), at(t0 + 0.22)]); }
for (let i = 0; i < 9; i++) { const t = i / 9 + R() * 0.04, a = [HELI[0] + 3, HELI[1] - 1.6, HELI[2] - 1], e = [31, 0.5, 6]; const at = u => a.map((v, k) => v + (e[k] - v) * u); tracers.push([at(t), at(t + 0.045)]); }
{
  const q = new Builder(); for (const [a, e] of tracers) q.bar('t', '#ffffff', a, e, KEY === 'A' ? 0.022 : 0.055);
  for (const pts of arcs) { const [x, y, z] = pts.at(-1), p = pts.at(-3).slice(0, 3); q.bar('r', '#ffffff', p, [x, y, z], 0.22, 'cyl'); }
  const col = { A: ['#ff9a3a', 2.6], B: ['#ff8a1f', 1], C: ['#ff3b2f', 1] }[KEY];
  for (const k of ['t', 'r']) { const m = new THREE.Mesh(q.geometry(k), k === 't' ? basic(...col) : basic(KEY === 'A' ? '#ffd9a0' : '#e8503a', KEY === 'A' ? 5 : 1)); if (KEY !== 'C') m.layers.set(KEY === 'A' ? 1 : 0); fx.add(m); }
}
const muzzle = [[-6.9, 2.9, -0.95], [-6.9, 2.9, 0.1]];
if (KEY === 'A') {
  const tex = [1, 2, 3, 4].map(i => puffTexture(i, 0.16)), hot = ['#fff0c0', '#ffc05a', '#ff7a22', '#c23a10'].map(c => new THREE.Color(c).multiplyScalar(1.6));
  sprites(cluster(BLAST[0], 4, BLAST[1], 26, 5, 12, 6, 9, t => new THREE.Color('#171412').lerp(new THREE.Color('#7a3d1c'), Math.max(0, 0.75 - t * 1.3))).map(o => ({ ...o, a: 0.95 })), tex);
  sprites(cluster(BLAST[0], 0.9, BLAST[1], 30, 3.6, 5.5, 3, 5.5, t => hot[Math.min(3, Math.floor(t * 3 + R() * 1.4))]).map(o => ({ ...o, a: 0.55 })), tex, true);
  for (const m of muzzle) { sprites([{ x: m[0] + 0.8, y: m[1], z: m[2], s: 3.4, c: hot[0], a: 1 }, { x: m[0] + 2, y: m[1], z: m[2], s: 2.6, c: hot[1], a: 0.9 }], tex, true); sprites(cluster(m[0] + 3, m[1], m[2], 5, 1.4, 1.5, 2.2, 3.6, () => '#54443a').map(o => ({ ...o, a: 0.35 })), tex); }
  for (const pts of arcs) { sprites(pts.map(p => ({ x: p[0], y: p[1], z: p[2], s: 1 + (1 - p[3]) * 1.9, c: new THREE.Color('#6a625c').lerp(new THREE.Color('#ffb066'), Math.pow(p[3], 5)), a: 0.16 + 0.3 * p[3] })), tex); const e = pts.at(-1); sprites([{ x: e[0], y: e[1], z: e[2], s: 3, c: hot[1], a: 1 }], tex, true); }
  for (const [x, z] of [[1.5, -8.6], [19.5, -4.8], [47, -3.2]]) { sprites(cluster(x, 0.9, z, 9, 0.9, 2.3, 1.2, 2.2, t => hot[Math.min(3, Math.floor(1 + t * 3))]).map(o => ({ ...o, a: 0.6 })), tex, true); sprites(cluster(x, 3.4, z, 11, 0.8, 9, 2.2, 4.6, t => '#1a1817').map(o => ({ ...o, a: 0.42 })), tex); }
} else {
  const hot = KEY === 'B' ? ['#fff0b8', '#ffc233', '#f5852a', '#dd4a24'] : ['#fff6df', '#ffd34d', '#ff8a00', '#ff3b2f'], smoke = KEY === 'B' ? ['#f4efe6', '#ddd5ca', '#b8aea6'] : ['#b9a7b8', '#8f7f9c', '#6f6288'];
  solidPuffs(cluster(BLAST[0], 0.6, BLAST[1], 85, 3.5, 5, 1, 2.1, (t, e) => hot[Math.min(3, Math.floor(t * 2 + e * 1.4 + R() * 0.9))]), KEY === 'B' ? 'soft' : 'glow');
  solidPuffs(cluster(BLAST[0], 5.4, BLAST[1], 75, 3, 7.5, 1.3, 2.6, t => smoke[Math.max(0, Math.min(2, Math.floor(2.6 - t * 2.4 + R() * 0.6)))]), 'soft');
  for (const m of muzzle) { solidPuffs(cluster(m[0] + 0.9, m[1], m[2], 5, 0.4, 0.3, 0.7, 1.2, t => hot[Math.floor(R() * 3)]), KEY === 'B' ? 'soft' : 'glow'); solidPuffs(cluster(m[0] + 2.3, m[1], m[2], 7, 0.8, 0.9, 0.8, 1.5, () => smoke[KEY === 'B' ? 0 : 1]), 'soft'); }
  for (const pts of arcs) solidPuffs(pts.filter((_, i) => i % 1 === 0).map(p => ({ x: p[0] + R.range(-.1, .1), y: p[1] + R.range(-.1, .1), z: p[2] + R.range(-.1, .1), s: 0.34 + (1 - p[3]) * 0.55, c: p[3] > 0.93 ? hot[1] : KEY === 'B' ? smoke[0] : '#fff6df' })), 'soft');
  for (const [x, z] of [[1.5, -8.6], [19.5, -4.8], [47, -3.2]]) { solidPuffs(cluster(x, 1, z, 9, 0.7, 1.6, 0.7, 1.3, t => hot[Math.floor(1 + R() * 3)]), KEY === 'B' ? 'soft' : 'glow'); solidPuffs(cluster(x, 3, z, 11, 0.6, 7, 0.9, 2, () => smoke[KEY === 'B' ? 2 : 1]), 'soft'); }
}

/* ---------------- light ---------------- */
function sun(col, k, pos, size = 88) {
  const l = new THREE.DirectionalLight(col, k); l.position.set(...pos); l.target.position.set(18, 0, 0); l.castShadow = true;
  const c = l.shadow.camera; c.left = c.bottom = -size; c.right = c.top = size; c.near = 1; c.far = 320; l.shadow.mapSize.set(4096, 4096); l.shadow.bias = -0.0004; l.shadow.normalBias = 0.05; scene.add(l, l.target); return l;
}
const F = { mode: 'ABC'.indexOf(KEY), fog: new THREE.Color('#000') };
if (KEY === 'A') {
  scene.background = new THREE.Color('#0a1018'); scene.fog = new THREE.FogExp2('#101a26', 0.0062);
  scene.add(new THREE.HemisphereLight('#6f8fb5', '#1b1a1c', 0.62)); sun('#8fb2e0', 0.85, [70, 90, -50]);
  const spot = (p, t, c, k, ang, pen, sh) => { const l = new THREE.SpotLight(c, k, 120, ang, pen, 2); l.position.set(...p); l.target.position.set(...t); scene.add(l, l.target); if (sh) { l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -0.0006; l.shadow.camera.near = 2; } return l; };
  const baked = [], point = (p, c, k, d = 60) => baked.push({ p, c, k, r: d });
  const pt = (p, c, k, d = 60) => { const l = new THREE.PointLight(c, k, d, 2); l.position.set(...p); scene.add(l); };
  const cone = (p, t, c, r, k) => { const A = new THREE.Vector3(...p), d = new THREE.Vector3(...t).sub(A), len = d.length(), g = new THREE.CylinderGeometry(0.12, r, len, 48, 1, true).translate(0, -len / 2, 0); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(c).multiplyScalar(k) }, L: { value: len } }, vertexShader: 'varying float t;varying vec3 n,v;uniform float L;void main(){t=-position.y/L;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}', fragmentShader: 'varying float t;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}' })); m.position.copy(A); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize()); m.layers.set(1); fx.add(m); };
  pt([HELI[0] - 2, HELI[1] + 4, HELI[2] + 3], '#a8c8ff', 45, 14); if (!OFF.has('lights')) info.lamps.forEach(p => { if (LITE) baked.push({ p, to: [p[0], 0, p[2] * 0.72], c: '#ff9d45', k: 250, r: 120, ang: 1.12, pen: 0.7 }); else spot(p, [p[0], 0, p[2] * 0.72], '#ff9d45', 250, 1.12, 0.7); cone(p, [p[0], 0, p[2] * 0.8], '#ff9d45', 4.6, 0.16); });
  { const h = [HELI[0] + 3, HELI[1] - 1.6, HELI[2] - 1], t = [31, 0, 6]; spot(h, t, '#e6f1ff', 9500, 0.21, 0.25, !LITE); cone(h, t, '#cfe2ff', 7.4, 0.3); }
  pt([BLAST[0], 4.5, BLAST[1]], '#ff8a3a', 1100); pt([-4.6, 3.2, -0.4], '#ffb566', 120); (LITE ? point : pt)([1.5, 2.6, -7.6], '#ff7a2a', 130); (LITE ? point : pt)([47, 2.5, -2.4], '#ff7a2a', 130); (LITE ? point : pt)([61, 9, 0], '#ffa030', 160);
  spot([-9, 2, -0.4], [12, 0, -0.4], '#fff0d0', 420, 0.5, 0.8); spot([-23, 1.4, 2.4], [-8, 0, 1.5], '#fff0d0', 220, 0.5, 0.8);
  if (LITE) {
    Object.assign(vol, lightVolume(baked));
    const S = (p, c, k, w, l) => ({ p, c, k, w, l });
    scene.add(streaks([...info.lamps.map(p => S(p, '#ff9d45', 0.55, 0.8, 3.4)), S([BLAST[0], 2.5, BLAST[1]], '#ff9a40', 0.9, 4, 6), S([-6, 2.9, -0.4], '#ffc070', 0.9, 1.1, 3.2), S([1.5, 1.4, -8.6], '#ff8a3a', 0.7, 1, 3), S([19.5, 1.4, -4.8], '#ff8a3a', 0.7, 1, 3), S([47, 1.4, -3.2], '#ff8a3a', 0.7, 1, 3), S([5.6, 11, -10.2], '#ff6a4a', 0.5, 0.8, 5), S([63, 7, 0], '#ffb03a', 0.5, 2, 5), S([-20, 2, -10.8], '#ffd092', 0.4, 2, 3)], N3));
  } else {
  // wet asphalt: planar reflection masked by the same noise that drives road roughness
  const refl = new Reflector(new THREE.PlaneGeometry(260, 14).rotateX(-Math.PI / 2).rotateX(Math.PI / 2), { textureWidth: innerWidth * DPR / 2, textureHeight: innerHeight * DPR / 2, multisample: 0, shader: {
    name: 'wet', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
    vertexShader: 'uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader: `uniform sampler2D tDiffuse;varying vec4 u;varying vec3 w;${NOISE}
      void main(){float pud=1.-smoothstep(.36,.56,fbm(w*vec3(.33,1.,.33)+20.));vec2 q=u.xy/u.w;q+=(vec2(vn(w*5.),vn(w*5.+9.))-.5)*.004;vec3 s=vec3(0.);float W=0.;
      for(int i=-5;i<=5;i++){float k=1.-abs(float(i))/6.;s+=min(texture2D(tDiffuse,q+vec2(0.,float(i)*mix(.006,.0015,pud))).rgb,vec3(1.8))*k;W+=k;}s/=W;
      vec3 V=normalize(cameraPosition-w);float f=.05+.95*pow(clamp(1.-V.y,0.,1.),4.);gl_FragColor=vec4(s*(.07+f)*mix(.25,1.25,pud),1.);}` } });
  refl.rotation.x = -Math.PI / 2; refl.position.set(19, 0.03, 0); refl.material.transparent = true; refl.material.blending = THREE.AdditiveBlending; refl.material.depthWrite = false; refl.layers.set(1); scene.add(refl);
  const mirror = refl.onBeforeRender; refl.onBeforeRender = () => {}; F.mirror = () => { scene.updateMatrixWorld(); camera.updateMatrixWorld(); mirror.call(refl, renderer, scene, camera); };   // rendered before the main pass, not nested in it
  }
  // rain
  const n = 9000, a = new Float32Array(n * 6), r = rng(3); for (let i = 0; i < n; i++) { const x = r.range(-50, 80), y = r.range(0, 45), z = r.range(-40, 50), l = r.range(0.5, 1.3); a.set([x, y, z, x + l * 0.16, y + l, z], i * 6); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#8fa9c4', transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false })); rain.layers.set(1); scene.add(rain);
} else if (KEY === 'B') {
  scene.background = new THREE.Color('#3a2a22');
  scene.add(new THREE.HemisphereLight('#e4eeff', '#a8988c', 1.5)); sun('#fff0dc', 3.1, [-34, 92, 58]);
} else {
  scene.background = new THREE.Color('#ef5a34'); F.fog.set('#ef5a34');
  scene.add(new THREE.HemisphereLight('#7d74d8', '#5a4fb0', 0.44 * Math.PI)); sun('#fff2dc', 0.94 * Math.PI, [52, 92, 66]);
}

/* ---------------- post ---------------- */
const size = () => [Math.round(innerWidth * DPR), Math.round(innerHeight * DPR)], [W0, H0] = size();
const gbuf = new THREE.WebGLRenderTarget(W0, H0, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(W0, H0, THREE.UnsignedIntType) });
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W0, H0, { type: THREE.HalfFloatType, samples: OFF.has('msaa') ? 0 : LITE ? 2 : 4 }));
composer.setPixelRatio(DPR); composer.setSize(innerWidth, innerHeight);
composer.addPass(new RenderPass(scene, camera));
if (KEY !== 'C' && !LITE && !OFF.has('ao')) { const ao = new GTAOPass(scene, camera, W0, H0, { depthTexture: gbuf.depthTexture, normalTexture: gbuf.texture }, { radius: KEY === 'B' ? 2.2 : 1.6, distanceExponent: 1.4, thickness: 1.5, scale: KEY === 'B' ? 1.35 : 1.2, samples: 16 }); ao.blendIntensity = KEY === 'B' ? 1 : 0.85; composer.addPass(ao); }
if (KEY !== 'C' && !OFF.has('bloom')) { const bl = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), KEY === 'A' ? 0.2 : 0.08, 0.6, KEY === 'A' ? 1.15 : 1.3); if (LITE) { const full = bl.setSize.bind(bl); bl.setSize = (w, h) => full(w / 2, h / 2); } composer.addPass(bl); }
const final = new ShaderPass(new THREE.ShaderMaterial({
  uniforms: { tDiffuse: { value: null }, tN: { value: gbuf.texture }, tD: { value: gbuf.depthTexture }, px: { value: new THREE.Vector2(1 / W0, 1 / H0) }, nf: { value: new THREE.Vector2(camera.near, camera.far) }, focus: { value: 60 }, fogc: { value: F.fog }, dpr: { value: DPR }, inkw: { value: DPR } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse,tN,tD;uniform vec2 px,nf;uniform float focus,dpr,inkw;uniform vec3 fogc;varying vec2 vUv;
  #define MODE ${F.mode}
  float Z(vec2 u){float d=texture2D(tD,u).x;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}
  vec3 N(vec2 u){return texture2D(tN,u).xyz*2.-1.;}
  float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  vec3 srgb(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
  float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 u=vUv;vec3 c;float z=${LITE ? '1.' : 'Z(u)'};vec2 q=u-.5;float vig=dot(q,q);
  #if MODE==0
    c=texture2D(tDiffuse,u).rgb*1.25;c=aces(c);float l=lum(c);c=mix(vec3(l),c,.92);c+=vec3(-.004,.002,.012)*(1.-l);c*=1.-vig*.85;c=srgb(c);c+=(hash(u*991.)-.5)*.022;
  #elif MODE==1
    float coc=clamp((abs(z-focus)-focus*.2)/(focus*.62),0.,1.)*9.*dpr;c=vec3(0.);float w=0.;
    for(int i=0;i<48;i++){float f=float(i)+.5,r=sqrt(f/48.),a=f*2.39996;vec2 o=vec2(cos(a),sin(a))*r*coc*px;vec3 s=texture2D(tDiffuse,u+o).rgb;float k=1.+lum(s)*.6;c+=s*k;w+=k;}c/=w;
    vec3 n=N(u);vec2 e=px*1.2*dpr;float cv=(N(u+vec2(e.x,0.)).x-N(u-vec2(e.x,0.)).x)+(N(u+vec2(0.,e.y)).y-N(u-vec2(0.,e.y)).y);
    float zd=abs(Z(u+vec2(e.x,0.))-z)+abs(Z(u+vec2(0.,e.y))-z);float eg=smoothstep(.25,1.2,cv)*(1.-smoothstep(.02,.08,zd/z*4.))*(1.-smoothstep(1.,5.,coc));
    c=mix(c,c*1.35+.06,eg*.55);c*=.82;c=aces(c*.95);float l=lum(c);c=mix(vec3(l),c,1.02);c*=1.-vig*.7;c=srgb(c);
  #else
    c=texture2D(tDiffuse,u).rgb;
    float sky=step(nf.y*.95,z);
    // fog in flat steps, like separated print layers
    float fz=clamp((z-focus*1.12)/(focus*2.1),0.,1.);fz=floor(fz*4.+.35)/4.;c=mix(c,fogc,fz*.72*(1.-sky));
    // shadows get a printed dot screen
    float l=lum(c);vec2 g=mat2(.707,-.707,.707,.707)*(gl_FragCoord.xy/dpr)/4.2;float dots=length(fract(g)-.5);
    if(sky<.5&&fz<.3){float dk=1.-smoothstep(.03,.16,l);c=mix(c,vec3(.018,.014,.05),dk*(.15+.6*step(dots,.36)));}
    // ink
    vec2 e=px*inkw*(z<focus*1.15?1.25:.8);float zl=Z(u-vec2(e.x,0.)),zr=Z(u+vec2(e.x,0.)),zu=Z(u+vec2(0.,e.y)),zb=Z(u-vec2(0.,e.y));
    float ed=max(abs(zl+zr-2.*z),abs(zu+zb-2.*z))/z;vec3 n=N(u);float en=max(1.-dot(N(u+vec2(e.x,0.)),N(u-vec2(e.x,0.))),1.-dot(N(u+vec2(0.,e.y)),N(u-vec2(0.,e.y))));
    float far=smoothstep(focus*.45,focus*.95,z);float ink=max(smoothstep(mix(.004,.012,far),mix(.01,.03,far),ed),smoothstep(.35,.7,en)*mix(.85,.4,far));ink*=1.-sky*step(ed,.01);ink*=1.-smoothstep(focus*1.1,focus*2.6,z)*.75;
    c=mix(c,vec3(.018,.014,.05),clamp(ink,0.,1.));
    c=srgb(c);c*=.965+.05*hash(floor(gl_FragCoord.xy/dpr));c*=1.-vig*.22;
  #endif
  gl_FragColor=vec4(c,1.);}`,
}));
composer.addPass(final);

const normalMat = new THREE.MeshNormalMaterial();
function draw() {
  controls.update();
  const bg = scene.background; scene.background = null; scene.overrideMaterial = normalMat; camera.layers.set(0);
  const auto = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
  if (!LITE) {  renderer.setRenderTarget(gbuf); renderer.setClearColor('#8080ff', 1); renderer.clear(); renderer.render(scene, camera); renderer.setRenderTarget(null); }
  renderer.shadowMap.autoUpdate = auto; scene.background = bg; scene.overrideMaterial = null; camera.layers.enable(1);
  final.uniforms.focus.value = camera.position.distanceTo(controls.target);
  if (!OFF.has('refl')) F.mirror?.();
  composer.render();
}
renderer.shadowMap.needsUpdate = true;
let frames = 0, dirty = 6; controls.addEventListener('change', () => { dirty = 3; });
function loop() { requestAnimationFrame(loop); if (dirty > 0) { draw(); dirty--; frames++; if (frames === 2) renderer.shadowMap.autoUpdate = false; if (frames >= 6) window.__ready = { horde: horde.userData.count, tris: horde.userData.tris, calls: renderer.info.render.calls }; } }
loop();
addEventListener('resize', () => location.reload());
window.__bench = n => { const g = renderer.getContext(), px = new Uint8Array(4), t = () => { g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); return performance.now(); }; renderer.shadowMap.autoUpdate = !OFF.has('shadow') && !LITE;   // lite: only things that stand still cast real shadows, so the map is drawn once
  if (OFF.has('smoke')) fx.visible = false; if (OFF.has('horde')) horde.visible = false; if (OFF.has('refl')) scene.traverse(o => { if (o.isReflector) o.visible = false; }); for (let i = 0; i < 5; i++) draw(); const a = t(); for (let i = 0; i < n; i++) draw(); return (t() - a) / n; };
window.__cam = (pos, look, fov) => { camera.position.set(...pos); controls.target.set(...look); if (fov) { camera.fov = fov; camera.updateProjectionMatrix(); } dirty = 3; };
const bar = document.getElementById('bar');
if (bar && Q.get('ui') !== '0') bar.innerHTML = Object.entries(STYLES).map(([k, s]) => `<a class="${k === KEY ? 'on' : ''}" href="?style=${k}&view=${Q.get('view') ?? 'wide'}">${k} ${s.name}</a>`).join('') + '<a style="pointer-events:none">拖动旋转 · 滚轮缩放</a>';
