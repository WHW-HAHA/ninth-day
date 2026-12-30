// The fine model of an exhibit (C-253): made in Blender (src/portal/make/<name>.py), packed by src/portal/make/export_fine.py into docs/play/assets/fine/<id>.js, fetched only when that exhibit is on show.
// Until it is there, and whenever it does not come, the game's own model stands there (main.js, stand). One mesh, one draw, no pictures: worn edges and dust are worked out from the shape; how much sky each corner sees was measured beforehand.
import * as THREE from 'three';
import { inflateSync } from 'three/examples/jsm/libs/fflate.module.js';
import { NOISE_LITE } from '../../lite.js';
import { N3 } from './stand-ins.js'; import { toward } from './night.js';

/** The exhibits that have one. To add a car: export it, add its id here. The value goes over what models.js says of the same exhibit (r, h, y, marks), where the fine one differs from the game's. A mark with no part ('') is measured from the middle of the machine on the ground, as it stands there: a part that rests at an angle (the raised box of 连枷) does not turn its marks along. fill: how much stronger the weak blue light from the front is (night.js). at: where it stands among its mates (x, z). lit: lamps that shine on this one alone [colour, strength, degrees to the left of the eye, degrees up], those of its approved picture (runner_v3.py, key and edge): a body this black shows no shape by the light of the street. was: where the same words belong on the game's own model, which stands there until this one has come, when they are not the places models.js gives. */
export const FINE = {
  'anvil.cn': { marks: [['turret', -0.1, 0.92, -1.2, 1, 0.06, 1], ['turret', 1.2, 0.5, 1.5, -1, 0.2], ['hull', 1.0, 0.45, 4.05, -1, 0.84]] },
  'rain.cn': { marks: [['', 1.1, 4.32, -.55, 1, .02, 1], ['', .5, 2.36, 2.8, -1, .3], ['', 1.33, .75, .45, 1, .78]] },
  'herd.cn': { marks: [['turret', -1.3, .7, .4, -1, .06, 1], ['gun', 0, .02, 2.2, -1, .3], ['', 2.02, 1.0, .5, 1, .84]] },
  'mule.cn': { marks: [['gun', 0, 0, 1.2, -1, .12, 1], ['crate1', .2, .55, 0, 1, .06, 1], ['', 1.3, .95, .3, 1, .8]] },
  'owl.cn': { fly: 0, r: 6, h: 4.6, y: 1.9, fill: 2.4, marks: [['', 2.4, 1.64, 0, 1, .7], ['', .9, 1.75, -6.1, 1, .04, 1], ['', 0, .62, 5.4, -1, .8]] },      // it stands on its wheels, as in its picture: on the ground the blades and their shadow are whole
  'owl.ru': { fly: 0, r: 6.6, h: 5.4, y: 2.2, fill: 2.4, marks: [['rotorR', .2, .2, .2, -1, .04, 1], ['', 3.48, 1.42, -.6, 1, .66], ['', 1.1, 1, 3.6, -1, .8]] },
  'herd.ru': { marks: [['turret', -1.5, .82, -.9, -1, .06, 1], ['gun', 0, .02, 3.4, -1, .3], ['', 2.05, 1, .4, 1, .84]] },
  'anvil.ru': { was: [['turret', 2.1, 1, -.3, 1, .06, 1], ['barrelL', .21, .17, 3.35, -1, .24], ['hull', 1, .1, 3.9, -1, .84]], marks: [['', 2.5, 2.26, -.2, 1, .06, 1], ['', 0, 2.2, 5, -1, .22], ['', 1, .75, 4.44, -1, .84]] },
  'rain.ru': { marks: [['', 1.1, 4.52, -0.53, 1, .02, 1], ['', .7, 2.2, 5.2, -1, .3], ['', 1.93, 1, .24, 1, .78]] },
  'mule.ru': { was: [['gun', 0, .06, 1.2, -1, .12, 1], ['crate1', .2, .5, 0, 1, .06, 1], ['hull', 1.2, 0, .4, 1, .8]], marks: [['gun', 0, 0, 1, -1, .12, 1], ['', .7, 2.06, -1.8, 1, .06, 1], ['', 1.45, 1.2, .5, 1, .8]] },
  'herd.us': { marks: [['', -1.75, 2.4, .42, -1, .06, 1], ['gun', 0, .06, 2.4, -1, .3], ['', 2.05, 1.45, .6, 1, .84]] },
  'rain.us': { marks: [['', 1.3, 3.73, -0.32, 1, .2, 1], ['', 0.53, 4.96, 0.37, -1, 0, 1], ['', .9, 2.38, 5.12, -1, .3]] },
  'mule.us': { was: [['gun', 0, .06, 1.2, -1, .12, 1], ['crate1', .2, .5, 0, 1, .06, 1], ['hull', 1.2, 0, .4, 1, .8]], marks: [['gun', 0, 0, 1.1, -1, .12, 1], ['', .7, 1.92, -2.2, 1, .06, 1], ['', 1.35, 1.2, .3, 1, .8]] },
  'owl.us': { fly: 0, r: 6.6, h: 5, y: 2, fill: 2.4, was: [['body', .5, .4, -6.6, 1, .04, 1], ['body', 2.6, -.78, 2.2, 1, .72], ['gun', .09, -.35, 1.7, -1, .8]], marks: [['', -.55, 2.58, -7.49, 1, .04, 1], ['', 1.45, .75, .98, 1, .72], ['', 0, .66, 4.4, -1, .8]] },
  'wick.cn': { r: 2.5, h: 3, y: 1.2, yaw: -44, marks: [['', -3.25, .84, 4.85, -1, .72], ['drone', 0, .06, 0, 1, 0, 1], ['', -4.07, 1.76, 3.32, -1, .08, 1]] },      // the four stand off the middle of their file: these places are measured from its own zero
  'wick.ru': { r: 2.5, h: 3, y: 1.2, yaw: -44, marks: [['', -3.25, .84, 4.85, -1, .72], ['drone', 0, .06, 0, 1, 0, 1], ['', -4.07, 1.76, 3.32, -1, .08, 1]] },
  'wick.us': { r: 2.5, h: 3, y: 1.2, yaw: -44, marks: [['', -3.25, .84, 4.85, -1, .72], ['drone', 0, .06, 0, 1, 0, 1], ['', -4.07, 1.76, 3.32, -1, .08, 1]] },
  'anvil.us': { marks: [['', 1.2, 2.36, -2.6, 1, .06, 1], ['', 2.17, 1.9, -.9, 1, .56], ['hull', .02, .19, 3.52, -1, .84]] },
  'walker': { at: [.4, 4.2], lit: [['#aec8ed', 6, 35, 25], ['#bcd7ff', 20, 150, 35], ['#bcd7ff', 16, -135, 30]], marks: [['', .4, 1.3, 4.7, -1, .3, 1], ['', 1.7, 1.55, .5, 1, .02, 1]] },      // only the one that runs: the others of the crowd are the game's own (models.js, mates)
};
const FORMAT = 1, asked = new Map(), kept = new Map(), vec = a => new THREE.Vector3(...a);
/** One script tag per model; resolves true when it can be shown. A failure is asked for again the next time, and never stands in the way of anything. */
export const fetchFine = id => asked.get(id) ?? (asked.set(id, new Promise(done => { const s = document.createElement('script'), end = ok => { s.remove(); if (!ok) asked.delete(id); done(ok); }; s.src = `assets/fine/${id}.js`; s.onload = () => { let ok = false; try { ok = open(id); } catch (e) { console.info(e); } end(ok); }; s.onerror = () => end(false); document.body.append(s); })), asked.get(id));

/** Reads the file: the end of export_fine.py writes it in this order. */
function open(id) {
  const m = globalThis.LSFINE?.[id]; if (!m || m.v !== FORMAT) return false; delete globalThis.LSFINE[id];
  const s = atob(m.data), z = new Uint8Array(s.length); for (let i = 0; i < z.length; i++) z[i] = s.charCodeAt(i); const raw = inflateSync(z), size = new DataView(raw.buffer, raw.byteOffset).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + size)));
  const n = head.verts, k = head.tris * 3, P = new Int16Array(n * 4), N = new Int8Array(n * 4), S = new Uint8Array(n * 4), I = n > 65535 ? new Uint32Array(k) : new Uint16Array(k); let at = 4 + size;
  for (let a = 0; a < 3; a++, at += 2 * n) for (let i = 0, v = 0; i < n; i++) { const q = raw[at + i] | raw[at + n + i] << 8; v += q & 1 ? -(q + 1) / 2 : q / 2; P[i * 4 + a] = v; }
  for (let i = 0, a = 0, b = 0; i < n; i++) { a = (a + raw[at + i]) << 24 >> 24; b = (b + raw[at + n + i]) << 24 >> 24; let x = a / 127, y = b / 127; const w = 1 - Math.abs(x) - Math.abs(y); if (w < 0) { const t = x; x = (1 - Math.abs(y)) * (x < 0 ? -1 : 1); y = (1 - Math.abs(t)) * (y < 0 ? -1 : 1); } const l = 127 / Math.hypot(x, y, w); N[i * 4] = Math.round(x * l); N[i * 4 + 1] = Math.round(y * l); N[i * 4 + 2] = Math.round(w * l); } at += 2 * n;
  for (let i = 0, v = 0; i < n; i++) { const q = raw[at + i]; v = (v + raw[at + n + i]) & 255; S[i * 4] = q >> 1; S[i * 4 + 1] = (q & 1) * 255; S[i * 4 + 2] = Math.round(v * 255 / 63); } at += 2 * n;
  for (let i = 0, top = 0; i < k; i++) { const v = top - (raw[at + i] | raw[at + k + i] << 8); I[i] = v; if (v === top) top++; }
  kept.set(id, { head, P, N, S, I }); return true;
}

/** The paint: colour, roughness and metal by the number of the material, a lighter line along bevelled edges, dust near the ground, less light where the sky is hidden. The same numbers as the Blender materials (kit.py). */
function paint(head, lit = []) {
  const M = head.mats, u = { uC: { value: M.map(m => vec(m.c)) }, uQ: { value: M.map(m => new THREE.Vector4(m.r, m.m, m.dust, m.glow)) }, uE: { value: M.map(m => m.edge) }, uDust: { value: vec(head.dust.c) }, uAt: { value: new THREE.Vector2(...head.dust.at) }, tN3: { value: N3 }, uLit: { value: lit.map(([c, k]) => new THREE.Color(c).multiplyScalar(k)) }, uTo: { value: lit.map(([, , a, e]) => toward(a, e)) } };
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 1 }); m.shadowSide = THREE.FrontSide;      // the back faces are not in the file: the front ones cast the shadow
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 aS;uniform vec3 uC[${M.length}];uniform vec4 uQ[${M.length}];uniform float uE[${M.length}];varying vec3 vC,vP;varying vec4 vQ;varying float vS;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nint k=int(aS.x+.5);vC=mix(uC[k],min(uC[k]*1.9+.025,1.),aS.y/255.*uE[k]*.6);vQ=uQ[k];vS=aS.z/255.;vP=position*${head.grid.toFixed(6)};`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uDust;uniform vec2 uAt;varying vec3 vC,vP;varying vec4 vQ;varying float vS;' + (lit.length ? `uniform vec3 uLit[${lit.length}],uTo[${lit.length}];` : '') + NOISE_LITE)
      .replace('#include <color_fragment>', 'float dust=clamp((uAt.y-vP.y-(fbm(vP*5.)-.5)*.3)/(uAt.y-uAt.x),0.,1.)*mix(.72,1.,vn(vP*11.))*vQ.z;diffuseColor.rgb=mix(vC*(.97+.06*vn(vP*1.7)),uDust,dust);')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(vQ.x,.95,dust);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vQ.y*(1.-dust);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vQ.w>10.?vC*4.:vQ.w>0.?vec3(.62,.15,.05):vec3(0.);')
      .replace('#include <aomap_fragment>', (lit.length ? `for(int i=0;i<${lit.length};i++)reflectedLight.directDiffuse+=uLit[i]*max(dot(normal,(viewMatrix*vec4(uTo[i],0.)).xyz),0.)*BRDF_Lambert(material.diffuseColor);` : '') + 'float sky=vS*vS;reflectedLight.indirectDiffuse*=sky;reflectedLight.indirectSpecular*=sky;reflectedLight.directDiffuse*=mix(.22,1.,vS);reflectedLight.directSpecular*=vS;');
  };
  m.customProgramCacheKey = () => 'fine' + M.length + head.grid + (lit.length || ''); return m;
}
/** Soot and the bare edge of the blade: a few flat pieces just above the plates that fade out, torn at the rim. */
function stain(q) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(q.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(q.uv, 2));
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(...q.c), roughness: q.r, metalness: q.m, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  m.onBeforeCompile = sh => { sh.uniforms.tN3 = { value: N3 }; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying vec2 vF;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vF=uv;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying vec2 vF;' + NOISE_LITE).replace('#include <color_fragment>', `diffuseColor.a*=1.-smoothstep(${(1 + q.rag / 2 - q.soft).toFixed(3)},${(1 + q.rag / 2).toFixed(3)},length(vF)+fbm(vP*9.)*${q.rag.toFixed(3)});`); };
  m.customProgramCacheKey = () => `stain${q.rag},${q.soft}`; const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.renderOrder = 1; return o;
}

/** The model in the shape the stage expects. parts: the places the leader lines hang on. mid, hull, foot: how far it reaches (measured by the exporter; here it would take a tenth of a second on an iPad). lamps, heads: for the halos and the beams of night.js. */
export function fine(id) {
  const K = kept.get(id), { head, P, N, S, I } = K, G = new THREE.Group(), g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 4)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('aS', new THREE.BufferAttribute(S, 4)); g.setIndex(new THREE.BufferAttribute(I, 1));
  const body = new THREE.Mesh(g, K.paint ??= paint(head, FINE[id].lit)), extra = head.marks.map((q, i) => { const o = stain(q); (K.stains ??= [])[i] ? o.material = K.stains[i] : K.stains[i] = o.material; return o; });      // the paints are kept: a shader is made once, not every time somebody comes back to this exhibit
  body.scale.setScalar(head.grid); body.frustumCulled = false; body.castShadow = body.receiveShadow = true;
  const parts = Object.fromEntries(Object.entries(head.parts).map(([k, at]) => { const o = new THREE.Object3D(); o.position.set(...at); G.add(o); return [k, o]; }));
  G.add(body, ...extra); G.userData = { body, extra, parts, mats: head.mats.map(m => m.name), tris: head.tris, tall: head.tall, mid: head.mid, hull: head.hull, foot: head.foot, heads: head.heads, lamps: head.glow.map(q => ({ ...q, c: head.mats.find(m => m.name === q.mat).c })), drop: () => { for (const o of [body, ...extra]) o.geometry.dispose(); } }; return G;
}
