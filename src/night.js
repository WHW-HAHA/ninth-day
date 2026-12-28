// The chosen look: rainy night, low-cost version. Materials, smoke, light cones and post for any map size.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { noiseTexture, NOISE_LITE, VOL_PARS, VOL_LIGHT } from './lite.js';
import { rng } from './builder.js';

export const N3 = noiseTexture();
export const vol = {};                                         // filled by Object.assign(vol, lightVolume(...)) before the first frame

function surface(mat, { color = '', rough = '', emit = '' }) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.tN3 = { value: N3 }; Object.assign(sh.uniforms, vol);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;' + VOL_PARS + NOISE_LITE)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + rough)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + emit)
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + VOL_LIGHT(mat.isMeshStandardMaterial));
  };
  mat.customProgramCacheKey = () => color + rough + emit;
  return mat;
}
const std = (o, body) => surface(new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), body);

const GRIME = `float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`;
// Windows and shopfronts drawn in the wall shader on a 3 m x 3.2 m world grid: a whole building is five quads.
const FACADE = rate => GRIME + `
  vec3 fEm=vec3(0.);
  if(side>.5){
    bool xw=abs(vWN.x)>.5;float U=xw?vWP.z:vWP.x,pn=floor((xw?vWP.x:vWP.z)*.5+.3);vec2 cell=vec2(floor(U/3.),floor(vWP.y/3.2)),f=vec2(fract(U/3.)*3.-1.5,fract(vWP.y/3.2)*3.2),aa=max(vec2(fwidth(U),fwidth(vWP.y)),vec2(.004));
    float s1=h31(vec3(cell,pn+(xw?37.:0.))),s2=h31(vec3(cell.yx+5.,pn+3.));
    #define RECT(cx,cy,hx,hy) (clamp((hx-abs(f.x-(cx)))/aa.x+.5,0.,1.)*clamp((hy-abs(f.y-(cy)))/aa.y+.5,0.,1.))
    vec3 warm=mix(vec3(1.,.50,.16),vec3(1.,.72,.38),s2);
    if(cell.y>.5){
      float fr=RECT(0.,1.82,.80,1.02),gl=RECT(0.,1.84,.62,.84),mu=RECT(0.,1.98,.62,.04),sh=RECT(0.,2.60,.62,.12),si=RECT(0.,.78,.92,.09);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.32,.26)*(.6+.6*n),max(fr,si));
      vec3 g=vec3(.012,.018,.026);diffuseColor.rgb=mix(diffuseColor.rgb,g,gl*(1.-mu));
      float on=step(1.-${rate.toFixed(3)},s1);float cur=step(.5,s2)*step(0.,f.x);fEm=warm*on*gl*(1.-mu)*(1.-sh*.6)*(1.-cur*.55)*1.25;
      diffuseColor.rgb*=1.-.55*RECT(0.,.60,.95,.10);
    }else{
      float wi=RECT(0.,1.35,1.22,1.2),bar=.6+.4*step(.18,abs(fract(vWP.y*3.2)-.5));
      float open=step(1.-${(rate * 2.2).toFixed(3)},s1);vec3 shut=vec3(.10,.115,.12)*bar;
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(shut,vec3(.02),open),wi);fEm=warm*open*wi*1.15*(1.-.85*RECT(.35,1.35,.03,1.2));
      float sg=RECT(0.,2.86,1.35,.2);vec3 neon=s2<.33?vec3(1.,.22,.12):s2<.6?vec3(.12,.62,.9):vec3(1.,.6,.18);diffuseColor.rgb=mix(diffuseColor.rgb,neon*.12,sg);fEm+=neon*sg*open*.95;
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.31,.26)*(.5+.6*n),RECT(0.,.05,3.,.12)*.8);
  }`;
const unit = k => `totalEmissiveRadiance+=diffuseColor.rgb*${k}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${k};`;
const wet = 'roughnessFactor*=.55+.6*fbm(vWP*1.3);';
export const M = {
  wall: std({ roughness: 0.92 }, { color: GRIME }),
  facade: std({ roughness: 0.9 }, { color: FACADE(0.15), emit: 'totalEmissiveRadiance+=fEm;' }),
  facadeDark: std({ roughness: 0.9 }, { color: FACADE(0.0), emit: 'totalEmissiveRadiance+=fEm;' }),
  ground: std({ roughness: 0.62 }, { color: 'float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));', rough: 'roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));' }),
  metal: std({ roughness: 0.42, metalness: 0.35 }, { color: 'float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);', rough: wet }),
  soft: std({ roughness: 0.75 }, { color: 'diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));', rough: wet }),
  leaf: std({ roughness: 0.6, flatShading: true }, { color: 'diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));' }),
  tower: std({ roughness: 0.8 }, { color: 'diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));', emit: 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));' }),
  cloth: std({ roughness: 0.7, side: THREE.DoubleSide }, { color: 'diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));' }),
  glass: std({ roughness: 0.12, metalness: 0.3 }, {}),
  flesh: std({ roughness: 0.38 }, { color: 'float n=fbm(vWP*1.6);diffuseColor.rgb*=mix(.35,1.45,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.03,.03),smoothstep(.55,.7,fbm(vWP*2.7+9.))*.6);' }),
  water: std({ roughness: 0.16, metalness: 0.2 }, { color: 'diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4));', rough: 'roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)));' }),
  uMetal: std({ roughness: 0.42, metalness: 0.2 }, { color: 'diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));', emit: unit('.26') }),
  uSoft: std({ roughness: 0.75 }, { color: 'diffuseColor.rgb*=mix(.7,1.15,fbm(vWP*3.));', emit: unit('.13') }),
  horde: surface(new THREE.MeshLambertMaterial({ vertexColors: true }), { color: 'diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));' }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(1.7, 1.7, 1.7) }),
  ring: new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0.9, 0.9, 0.9) }),
  eyes: new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3) }),
};
export function addParts(scene, b, isUnit) {
  for (const cls of Object.keys(b.parts)) {
    const m = new THREE.Mesh(b.geometry(cls), cls === 'glowp' ? M.ring : cls === 'glow' ? M.glow : isUnit ? (cls === 'metal' ? M.uMetal : M.uSoft) : M[cls] ?? M.soft);
    m.castShadow = !cls.startsWith('glow') && cls !== 'ground' && cls !== 'water'; m.receiveShadow = true; scene.add(m);
  }
}

/* ---------- effects ---------- */
const R = rng(42);
const puff = seed => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = rng(seed);
  for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = Math.pow(r(), 0.7) * 34, x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d, s = r.range(9, 27), q = g.createRadialGradient(x, y, 0, x, y, s); q.addColorStop(0, 'rgba(255,255,255,.16)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }
  return new THREE.CanvasTexture(c); };
const TEX = [1, 2, 3, 4].map(puff), HOT = ['#fff0c0', '#ffc05a', '#ff7a22', '#c23a10'].map(c => new THREE.Color(c).multiplyScalar(1.6));
export function sprites(parent, list, additive) {
  for (const o of list) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: TEX[Math.floor(R() * 4)], color: o.c, opacity: o.a, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, rotation: R() * 6.28, fog: !additive })); s.position.set(o.x, o.y, o.z); s.scale.setScalar(o.s); s.layers.set(1); parent.add(s); }
}
const cluster = (x, y, z, n, rad, up, s0, s1, a, pick) => Array.from({ length: n }, () => { const t = R(), g = R() * 6.28, r = rad * Math.sqrt(R()) * (0.6 + t * 0.6); return { x: x + Math.cos(g) * r + t * up * 0.12, y: y + t * up, z: z + Math.sin(g) * r, s: R.range(s0, s1) * (0.75 + t * 0.6), a, c: pick(t) }; });
export function blast(parent, x, z, k = 1) {
  sprites(parent, cluster(x, 4 * k, z, 20, 5 * k, 14 * k, 6 * k, 9 * k, 0.9, t => new THREE.Color('#171412').lerp(new THREE.Color('#7a3d1c'), Math.max(0, 0.75 - t * 1.3))));
  sprites(parent, cluster(x, 0.9, z, 24, 3.6 * k, 5.5 * k, 3 * k, 5.5 * k, 0.55, t => HOT[Math.min(3, Math.floor(t * 3 + R() * 1.4))]), true);
}
export function fire(parent, x, z, k = 1) {
  sprites(parent, cluster(x, 0.9, z, 7, 0.9 * k, 2.3 * k, 1.2 * k, 2.2 * k, 0.6, t => HOT[Math.min(3, Math.floor(1 + t * 3))]), true);
  sprites(parent, cluster(x, 3.4, z, 10, 0.8 * k, 16 * k, 2.2 * k, 6 * k, 0.42, () => '#1a1817'));
}
export function muzzle(parent, x, y, z, s = 3) { sprites(parent, [{ x, y, z, s, c: HOT[0], a: 1 }, { x, y, z, s: s * 1.5, c: HOT[1], a: 0.6 }], true); }
export function trail(parent, pts) {                            // pts: [x,y,z,t]
  sprites(parent, pts.map(p => ({ x: p[0], y: p[1], z: p[2], s: 1.9 + (1 - p[3]) * 2.4, c: new THREE.Color('#6a625c').lerp(new THREE.Color('#ffb066'), Math.pow(p[3], 5)), a: 0.2 + 0.32 * p[3] })));
  const e = pts.at(-1); sprites(parent, [{ x: e[0], y: e[1], z: e[2], s: 3.2, c: HOT[0], a: 1 }], true);
}
export function cone(parent, p, t, color, r, k) {
  const A = new THREE.Vector3(...p), d = new THREE.Vector3(...t).sub(A), len = d.length(), g = new THREE.CylinderGeometry(0.12, r, len, 128, 1, true).translate(0, -len / 2, 0);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(color).multiplyScalar(k) }, L: { value: len } },
    vertexShader: 'varying float t;varying vec3 n,v;uniform float L;void main(){t=-position.y/L;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}',
    fragmentShader: 'varying float t;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}' }));
  m.position.copy(A); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize()); m.layers.set(1); m.frustumCulled = false; parent.add(m);
}
export function rain(parent, [x0, x1, y1, z0, z1], n, len, opacity) {
  const a = new Float32Array(n * 6), r = rng(3); for (let i = 0; i < n; i++) { const x = r.range(x0, x1), y = r.range(0, y1), z = r.range(z0, z1), l = len * r.range(0.5, 1.3); a.set([x, y, z, x + l * 0.16, y + l, z], i * 6); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#8fa9c4', transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false })); m.layers.set(1); parent.add(m);
}

/* ---------- renderer and post ---------- */
export function stage(view) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' }), dpr = Math.min(devicePixelRatio, 2), W = innerWidth, H = innerHeight;
  renderer.setPixelRatio(dpr); renderer.setSize(W, H); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; document.body.prepend(renderer.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(view.fov, W / H, view.near ?? 1, view.far ?? 1400); if (view.up) camera.up.set(...view.up); camera.position.set(...view.pos); camera.lookAt(...view.look); camera.layers.enable(1);
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * dpr, H * dpr, { type: THREE.HalfFloatType, samples: 2 }));
  composer.setPixelRatio(dpr); composer.setSize(W, H); composer.addPass(new RenderPass(scene, camera));
  const bl = new UnrealBloomPass(new THREE.Vector2(W, H), 0.2, 0.6, 1.15), full = bl.setSize.bind(bl); bl.setSize = (w, h) => full(w / 2, h / 2); composer.addPass(bl);
  composer.addPass(new ShaderPass(new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: null }, ex: { value: view.exposure ?? 1.25 }, vg: { value: view.vignette ?? 0.85 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform sampler2D tDiffuse;uniform float ex,vg;varying vec2 vUv;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 q=vUv-.5;vec3 c=texture2D(tDiffuse,vUv).rgb*ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.92);c+=vec3(-.004,.002,.012)*(1.-l);c*=1.-dot(q,q)*vg;c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(hash(vUv*991.)-.5)*.022;gl_FragColor=vec4(c,1.);}` })));
  return { renderer, scene, camera, composer };
}
