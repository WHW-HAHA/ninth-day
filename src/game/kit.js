// Modelling kit for src/game/models.js: every model becomes ONE skinned mesh (plus one mesh of ground light and shadow),
// so 30 players and 80 foes cost about two draw calls each, while their moving parts stay ordinary Object3Ds.
import * as THREE from 'three';
import { Builder } from '../builder.js';
import { M, N3 } from './look.js';                              // the switchable-light versions, so units go dark with the block they stand in
import { NOISE_LITE } from '../lite.js';

export const clock = { value: 0 };                             // seconds; drives fire, sacs and rotor shimmer in the shaders
// Wear and tear of one unit: [charred, embers, lamps, flash], written to userData.par. It rides in the unit's own bone texture, in the slot of a bone
// that nothing hangs on (skinIndex.w points there), so 30 units in 30 states still share one material.
const PAR = 'vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}';
const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;

/* ---------- materials ---------- */
// The approved materials assume world-space vertices and paint noise by world position. On something that moves that would make
// the rust swim and light the wrong side, so these variants run the approved patch first and then redo those two lines.
function derive(base, body, glowCol, key) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 }), g = { value: new THREE.Color(glowCol) };
  m.onBeforeCompile = (sh, r) => {
    base.onBeforeCompile(sh, r); sh.uniforms.uT = clock; sh.uniforms.uGlow = g;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;')
      .replace('vWP=(modelMatrix*wq).xyz;vWN=wn;', '')
      .replace('#include <skinning_vertex>', '#include <skinning_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{' + PAR + 'vPar=par;}');
    let f = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;');
    for (const [chunk, code] of Object.entries(body)) f = f.replace(new RegExp(`#include <${chunk}>[^#]*`), `#include <${chunk}>\n${code}\n`);
    sh.fragmentShader = f;
  };
  m.customProgramCacheKey = () => key; m.userData.glow = g.value; return m;
}
const RIM = 'float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);';
const HARD = {
  color_fragment: 'float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);',
  roughnessmap_fragment: 'roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);',
  metalnessmap_fragment: 'metalnessFactor=vS.y;',
  emissivemap_fragment: RIM + 'if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.1,.23,.03)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));',
};
// vS.w is "how deep into the glowing wound", so noise can cut a ragged edge far finer than the triangles.
const FLESH = {
  color_fragment: 'float nA=fbm(vOP*1.7),nB=fbm(vOP*5.);diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.17,.045,.04),smoothstep(.54,.68,fbm(vOP*1.5+9.))*BLO);float gA=smoothstep(.42,.58,vS.w+(nB-.5)*.55);float vein=(1.-smoothstep(.0,.035,abs(fbm(vOP*2.1+5.)-.5)))*smoothstep(.06,.4,vS.w);',
  // bumps: slope of the noise along the surface. Rotation of the limb is ignored, which nobody can see on lumps this small.
  normal_fragment_maps: `if(vS.y<.01){vec3 q=vOP*BF,e=vec3(.12,0.,0.);float h0=fbm(q);vec3 gB=vec3(fbm(q+e.xyy),fbm(q+e.yxy),fbm(q+e.yyx))-h0;gB=(viewMatrix*vec4(gB,0.)).xyz;normal=normalize(normal-(gB-normal*dot(gB,normal))*BA*smoothstep(1.,.4,vS.w));}`,
  roughnessmap_fragment: 'roughnessFactor=clamp(vS.x*(.55+.8*nB),.05,1.);',
  metalnessmap_fragment: 'metalnessFactor=vS.y;',
  emissivemap_fragment: RIM + 'float heat=fbm(vOP*HF+vec3(0.,-uT*.9,uT*.2));vec3 gl=mix(uGlow*.35,uGlow*1.15+vec3(.25)*uGlow.g,smoothstep(.3,.62,heat+(vS.w-.86)*COOL));float face=mix(1.,pow(clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.6)*1.1+.08,MEM);face*=mix(1.,.3+.7*smoothstep(.015,.09,abs(fbm(vOP*4.5+2.)-.5)),MEM);totalEmissiveRadiance+=gl*GAIN*face*max(gA,vein*.7)+(diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z)*(1.-gA);diffuseColor.rgb*=1.-.85*gA;',
};
const flesh = (gain, freq, amp, mem = '0.', heat = '1.3', blot = '0.', cool = '.45') => Object.fromEntries(Object.entries(FLESH).map(([k, v]) => [k, v.replaceAll('GAIN', gain).replaceAll('BF', freq).replaceAll('BA', amp).replaceAll('MEM', mem).replaceAll('HF', heat).replaceAll('BLO', blot).replaceAll('COOL', cool)]));
export const MAT = {
  hard: derive(M.uMetal, HARD, '#ffffff', 'kit-hard'),
  brute: derive(M.uMetal, flesh('0.', '3.', '3.', '0.', '1.3', '.55'), '#000000', 'kit-flesh0'),
  spitter: derive(M.uMetal, flesh('.8', '5.', '2.', '1.', '4.'), '#78ff12', 'kit-flesh1'),
  boss: derive(M.uMetal, flesh('1.75', '1.1', '4.', '0.', '.8', '0.', '1.5'), '#ff5a14', 'kit-flesh2'),
};
// Ground light, contact shadow and light shafts in one premultiplied pass: light adds, shadow covers.
export const FX = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { tN3: { value: N3 }, uT: clock },
  vertexShader: `attribute vec3 aF;varying vec3 vF,vC,vN,vV,vWP;
    #include <common>
    #include <skinning_pars_vertex>
    void main(){vec3 transformed=position,objectNormal=normal;
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    vWP=(modelMatrix*vec4(transformed,1.)).xyz;vec4 q=viewMatrix*vec4(vWP,1.);vF=aF;${PAR}if(aF.z<1.5||(aF.z>2.5&&aF.z<3.5)||aF.z>5.6)q.xyz*=1.-.4/max(length(q.xyz),1.);
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,
  vertexColors: true,
  fragmentShader: `varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${NOISE_LITE}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`,
});

/* ---------- the kit ---------- */
// class: roughness, metalness, self-light, glow
const CLS = { metal: [.42, .3, .15, 0], paint: [.5, .12, .17, 0], dark: [.5, .3, .10, 0], rubber: [.72, 0, .07, 0], cloth: [.8, 0, .15, 0], glass: [.1, .4, .05, 0], conc: [.85, 0, .05, 0], glow: [1, 0, 0, 1.9], glowS: [1, 0, 0, 1.0], eye: [1, 0, 2.6, 0], hide: [.5, 0, .05, 0], bone: [.6, 0, .08, 0] };

const area = p => p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0) / 2;
function inset(poly, d) {                                      // moves every edge of a polygon inwards by d
  if (!d) return poly; const n = poly.length, sg = Math.sign(area(poly));
  const L = poly.map(([x, y], i) => { const [a, b] = poly[(i + 1) % n], l = Math.hypot(a - x, b - y), nx = -(b - y) / l * sg, ny = (a - x) / l * sg; return [nx, ny, nx * x + ny * y + d]; });
  return poly.map((_, i) => { const [a, b, c] = L[(i + n - 1) % n], [e, f, g] = L[i], D = a * f - b * e; return Math.abs(D) < 1e-6 ? [poly[i][0] + e * d, poly[i][1] + f * d] : [(c * f - b * g) / D, (a * g - c * e) / D]; });
}
export const rect = (x0, x1, z0, z1, c = 0) => c ? [[x0 + c, z0], [x1 - c, z0], [x1, z0 + c], [x1, z1 - c], [x1 - c, z1], [x0 + c, z1], [x0, z1 - c], [x0, z0 + c]] : [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];

// edge collapse by quadric error: spends the triangle budget on curvature instead of spreading it evenly
function decimate(P, T, target) {
  const Q = P.map(() => new Float64Array(10)), inc = P.map(() => new Set()), a = V(), b = V(), n = V();
  T.forEach((t, i) => { a.subVectors(P[t[1]], P[t[0]]); b.subVectors(P[t[2]], P[t[0]]); n.crossVectors(a, b); const l = n.length() || 1e-9; n.divideScalar(l); const d = -n.dot(P[t[0]]), q = [n.x * n.x, n.x * n.y, n.x * n.z, n.x * d, n.y * n.y, n.y * n.z, n.y * d, n.z * n.z, n.z * d, d * d]; for (const v of t) { inc[v].add(i); for (let k = 0; k < 10; k++) Q[v][k] += q[k] * l; } });
  let live = T.length; const err = (q, p) => q[0] * p.x * p.x + 2 * q[1] * p.x * p.y + 2 * q[2] * p.x * p.z + 2 * q[3] * p.x + q[4] * p.y * p.y + 2 * q[5] * p.y * p.z + 2 * q[6] * p.y + q[7] * p.z * p.z + 2 * q[8] * p.z + q[9];
  const flips = (v, o, to) => { for (const i of inc[v]) { const t = T[i]; if (t.includes(o)) continue; const [x, y, z] = t.map(j => P[j]), [X, Y, Z] = t.map(j => j === v ? to : P[j]); n.crossVectors(a.subVectors(y, x), b.subVectors(z, x)); const m = V().crossVectors(a.subVectors(Y, X), b.subVectors(Z, X)); if (n.dot(m) < .25 * n.length() * m.length() || m.length() < 1e-7) return true; } return false; };
  const near = v => { const s = new Set(); for (const i of inc[v]) for (const j of T[i]) if (j !== v) s.add(j); return s; };
  for (let pass = 0; live > target && pass < 60; pass++) {
    const E = [], seen = new Set(), dirty = new Set(); let done = 0;
    T.forEach(t => { if (t) for (let k = 0; k < 3; k++) { const u = Math.min(t[k], t[(k + 1) % 3]), v = Math.max(t[k], t[(k + 1) % 3]), key = u * 1e6 + v; if (seen.has(key)) continue; seen.add(key); const q = Q[u].map((x, i) => x + Q[v][i]), len = P[u].distanceToSquared(P[v]); let best = null; for (const c of [P[u].clone().lerp(P[v], .5), P[u].clone(), P[v].clone()]) { const e = err(q, c) + len * len * 2e-3; if (!best || e < best[0]) best = [e, u, v, c]; } E.push(best); } });
    E.sort((x, y) => x[0] - y[0]); const cap = Math.max(20, E.length * .12);
    for (const [, u, v, c] of E) { if (live <= target || done > cap) break; if (dirty.has(u) || dirty.has(v)) continue; const nu = near(u), nv = near(v); let sh = 0; for (const x of nu) if (nv.has(x)) sh++; if (sh !== 2 || flips(u, v, c) || flips(v, u, c)) continue;
      P[u] = c; for (let k = 0; k < 10; k++) Q[u][k] += Q[v][k]; for (const i of inc[v]) { const t = T[i]; if (t.includes(u)) { for (const j of t) inc[j]?.delete(i); T[i] = null; live--; } else { t[t.indexOf(v)] = u; inc[u].add(i); } } inc[v] = new Set(); for (const x of nu) dirty.add(x); for (const x of nv) dirty.add(x); dirty.add(u); done++; }
    if (!done) break;
  }
  return T.filter(Boolean);
}

export class Kit extends Builder {
  constructor() { super(); this.bones = [{ name: 'root', parent: -1, at: V(0, 0, 0) }]; this.cur = 0; this.a = { p: [], n: [], c: [], s: [], i: [], w: [] }; this.f = { p: [], n: [], c: [], k: [], i: [], w: [] }; }
  // a moving part: pivot in model space (current push/pop applies); parts nest
  bone(name, parent, x, y, z) { this.bones.push({ name, parent: this.idx(parent), at: V(x, y, z).applyMatrix4(this.top) }); this.cur = this.bones.length - 1; return this; }
  idx(name) { const i = this.bones.findIndex(b => b.name === name); if (i < 0) throw new Error('no part ' + name); return i; }
  on(name) { this.cur = this.idx(name); return this; }
  vert(p, n, col, s, bi, bw) { const a = this.a; a.p.push(p.x, p.y, p.z); a.n.push(n.x, n.y, n.z); a.c.push(col.r, col.g, col.b); a.s.push(...s); a.i.push(...(bi ?? [this.cur, 0, 0, 0])); a.w.push(...(bw ?? [1, 0, 0, 0])); }
  // tris: [[a,b,c,col]] of local points, or with per-vertex normals [[a,b,c,col,[na,nb,nc]]]
  emit(cls, tris) {
    const m = this.top, nm = new THREE.Matrix3().getNormalMatrix(m), s = CLS[cls], c = new THREE.Color(), n = V();
    for (const [a, b, d, col, N] of tris) { const P = [a, b, d].map(v => v.clone().applyMatrix4(m)); n.subVectors(P[1], P[0]).cross(V().subVectors(P[2], P[0])); if (n.lengthSq() < 1e-12) continue; n.normalize(); c.set(col); P.forEach((p, i) => this.vert(p, N ? N[i].clone().applyMatrix3(nm).normalize() : n, c, s)); }
    return this;
  }
  // skin a stack of rings with the same number of points; o: cap/base colours (false = open), smooth
  loft(cls, col, rings, o = {}) {
    const R = rings.map(r => r.map(p => V(...p))), n = R[0].length, T = [], cen = R.map(r => r.reduce((s, p) => s.add(p), V()).divideScalar(n));
    const cols = i => Array.isArray(col) ? col[Math.min(i, col.length - 1)] : col;
    for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j < n; j++) {
      const k = (j + 1) % n, q = [R[i][j], R[i][k], R[i + 1][k], R[i + 1][j]], N = o.smooth ? [[i, j], [i, k], [i + 1, k], [i + 1, j]].map(([u, v]) => R[u][v].clone().sub(cen[u]).normalize()) : null, c = cols(i);
      T.push([q[0], q[1], q[2], c, N && [N[0], N[1], N[2]]], [q[0], q[2], q[3], c, N && [N[0], N[2], N[3]]]);
    }
    const cap = (r, c, rev) => { const P = R[r], u = V().subVectors(P[1], P[0]).normalize(); let w = V(); for (let i = 0; i < n; i++) w.add(V().crossVectors(V().subVectors(P[i], cen[r]), V().subVectors(P[(i + 1) % n], cen[r]))); w.normalize(); const v = V().crossVectors(w, u); const flat = P.map(p => new THREE.Vector2(p.clone().sub(cen[r]).dot(u), p.clone().sub(cen[r]).dot(v))); for (const [a, b, d] of THREE.ShapeUtils.triangulateShape(flat, [])) T.push(rev ? [P[a], P[d], P[b], c] : [P[a], P[b], P[d], c]); };
    const mark = T.length; cap(R.length - 1, o.cap || '#000', false); const m2 = T.length; cap(0, o.base || '#000', true);
    let vol = 0; for (const [a, b, c] of T) vol += a.dot(V().crossVectors(b, c)); if (vol < 0) for (const t of T) { [t[1], t[2]] = [t[2], t[1]]; if (t[4]) [t[4][1], t[4][2]] = [t[4][2], t[4][1]]; }
    const keep = T.filter((_, i) => i < mark || (i < m2 ? o.cap !== false : !!o.base)); for (let i = mark; i < T.length; i++) if (i < m2 && !o.cap) T[i][3] = cols(99);
    return this.emit(cls, keep);
  }
  // outline seen from above, stacked: levels [y, inset, dz]
  plan(cls, col, poly, levels, o) { return this.loft(cls, col, levels.map(([y, d, dz = 0]) => inset(poly, d).map(([x, z]) => [x, y, z + dz])), o); }
  // outline seen from the side ([z, y] points), extruded across the model with chamfered edges
  side(cls, col, poly, x0, x1, c = 0, o = {}) { const r = c ? [[x0, c], [x0 + c, 0], [x1 - c, 0], [x1, c]] : [[x0, 0], [x1, 0]]; return this.loft(cls, col, r.map(([x, d]) => inset(poly, d).map(([z, y]) => [x, y, z])), { base: Array.isArray(col) ? col[0] : col, ...o }); }
  // chamfered box; y is the bottom; no underside
  cbox(cls, col, x, y, z, sx, sy, sz, c = 0.05, o = {}) { return this.plan(cls, col, rect(x - sx / 2, x + sx / 2, z - sz / 2, z + sz / 2, o.cut), c ? [[y, 0], [y + sy - c, 0], [y + sy, c]] : [[y, 0], [y + sy, 0]], o); }
  // round thing around local y: profile [r, y]; col may be a list, one per band
  lathe(cls, col, prof, n, o = {}) {
    const P = (r, y, j) => { const a = (j + (o.off ?? 0)) / n * Math.PI * 2; return V(Math.cos(a) * r, y, Math.sin(a) * r); }, T = [];
    for (let i = 0; i + 1 < prof.length; i++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1], c = Array.isArray(col) ? col[Math.min(i, col.length - 1)] : col, ny = r0 - r1, nr = y1 - y0;
      for (let j = 0; j < n; j++) { const a = P(r0, y0, j), b = P(r0, y0, j + 1), d = P(r1, y1, j + 1), e = P(r1, y1, j), na = P(nr, ny, j), nb = P(nr, ny, j + 1), N = o.flat ? null : 1; if (r1 > 1e-4) T.push([a, d, b, c, N && [na, nb, nb]], [a, e, d, c, N && [na, na, nb]]); else T.push([a, e, b, c, N && [na, na, nb]]); if (r0 < 1e-4) T.splice(-2, 2, [a, e, d, c, N && [na, na, nb]]); } }
    return this.emit(cls, T);
  }
  tube(cls, col, a, b, r0, r1 = r0, n = 6, cap = false, capCol) {
    const A = V(...a), d = V(...b).sub(A), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize());
    this.stack.push(this.top.clone().multiply(new THREE.Matrix4().compose(A, q, V(1, 1, 1)))); this.lathe(cls, capCol ? [col, capCol] : col, cap ? [[r0, 0], [r1, len], [0, len]] : [[r0, 0], [r1, len]], n); return this.pop();
  }

  /* organic: smooth-union of capsules, meshed with surface nets; normals and occlusion come from the field itself */
  // prims: [bone, a, b, ra, rb, {k, sq:[x,y,z]}]; cut: capsules removed; paint(p, n, bone) -> [colour, [rough, metal, self-light, glow]]
  sculpt(prims, { cell, tris = 1e9, k = .15, cut = [], ck = .1, lump = 0, lumpF = 3, paint, soft = .12 }) {
    const pr = prims.map(([bone, a, b, ra, rb, o = {}]) => ({ bone: this.idx(bone), a: V(...a), d: V(...b).sub(V(...a)), ra, rb, k: o.k ?? k, sq: o.sq })), cu = cut.map(([a, b, ra, rb]) => ({ a: V(...a), d: V(...b).sub(V(...a)), ra, rb })), w = V();
    const cap = (q, p) => { w.copy(p).sub(q.a); if (q.sq) { w.x /= q.sq[0]; w.y /= q.sq[1]; w.z /= q.sq[2]; } const l = q.d.lengthSq(), t = l ? clamp(w.dot(q.d) / l) : 0, X = w.x - q.d.x * t, Y = w.y - q.d.y * t, Z = w.z - q.d.z * t; return (Math.sqrt(X * X + Y * Y + Z * Z) - mix(q.ra, q.rb, t)) * (q.sq ? Math.min(...q.sq) : 1); };
    const smin = (a, b, s) => { const h = Math.max(s - Math.abs(a - b), 0) / s; return Math.min(a, b) - h * h * s * .25; };
    const cutD = p => { let e = 1e9; for (const q of cu) e = smin(e, cap(q, p), ck); return e; };
    const f = p => { let d = 1e9; for (const q of pr) d = smin(d, cap(q, p), q.k); if (lump) d += lump * Math.sin(p.x * lumpF + 1) * Math.sin(p.y * lumpF * 1.1 + 2) * Math.sin(p.z * lumpF * .9); if (cu.length) d = -smin(-d, cutD(p), ck); return d; };
    const lo = V(1e9, 1e9, 1e9), hi = V(-1e9, -1e9, -1e9); for (const q of pr) for (const [c, r] of [[q.a, q.ra], [q.a.clone().add(q.sq ? q.d.clone().multiply(V(...q.sq)) : q.d), q.rb]]) { const m = r * Math.max(1, ...(q.sq ?? [1])) + cell * 1.5; lo.min(c.clone().addScalar(-m)); hi.max(c.clone().addScalar(m)); }
    const n = V().subVectors(hi, lo).divideScalar(cell).ceil(), [nx, ny, nz] = [n.x + 1, n.y + 1, n.z + 1], F = new Float32Array(nx * ny * nz), at = (x, y, z) => (z * ny + y) * nx + x, p = V();
    for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) F[at(x, y, z)] = f(p.set(lo.x + x * cell, lo.y + y * cell, lo.z + z * cell));
    const grad = q => { const e = cell * .3, g = V(); for (const c of ['x', 'y', 'z']) { const s = q[c]; q[c] = s + e; const a = f(q); q[c] = s - e; g[c] = a - f(q); q[c] = s; } return g.normalize(); };
    const id = new Map(), vs = [], CO = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    const vertex = (x, y, z) => {
      const key = at(x, y, z); if (id.has(key)) return id.get(key); const c = V(); let m = 0;
      for (const [a, b] of ED) { const A = CO[a], B = CO[b], fa = F[at(x + A[0], y + A[1], z + A[2])], fb = F[at(x + B[0], y + B[1], z + B[2])]; if (fa < 0 === fb < 0) continue; const t = fa / (fa - fb); c.x += mix(A[0], B[0], t); c.y += mix(A[1], B[1], t); c.z += mix(A[2], B[2], t); m++; }
      c.divideScalar(m); vs.push(V(lo.x + (x + c.x) * cell, lo.y + (y + c.y) * cell, lo.z + (z + c.z) * cell)); id.set(key, vs.length - 1); return vs.length - 1;
    };
    const finish = P => { let N = grad(P); P.addScaledVector(N, -clamp(f(P), -cell * .5, cell * .5)); N = grad(P);
      let occ = 0; for (const h of [1, 2.2, 4]) occ += clamp(1 - f(p.copy(P).addScaledVector(N, h * cell)) / (h * cell)) / h; const ao = clamp(1 - occ * .62, .12) * mix(.45, 1, clamp(N.y * .5 + .62));
      const by = new Map(); let best = 1e9; const ds = pr.map(q => [q.bone, cap(q, P)]); for (const [, d] of ds) best = Math.min(best, d); for (const [b, d] of ds) by.set(b, Math.max(by.get(b) ?? 0, Math.exp(-(d - best) / soft)));
      const top = [...by].sort((a, b) => b[1] - a[1]).slice(0, 4), sum = top.reduce((s, t) => s + t[1], 0); while (top.length < 4) top.push([0, 0]);
      const [col, s] = paint(P, N, this.bones[top[0][0]].name, cu.length ? cutD(P) : 1e9), C = new THREE.Color(col).multiplyScalar(s[3] > .5 ? 1 : ao); return { P, N, C, s, bi: top.map(t => t[0]), bw: top.map(t => t[1] / sum) };
    };
    const m4 = this.top, nm = new THREE.Matrix3().getNormalMatrix(m4), out = v => { this.vert(v.P.clone().applyMatrix4(m4), v.N.clone().applyMatrix3(nm).normalize(), v.C, v.s, v.bi, v.bw); };
    let T = []; const tri = (a, b, c) => T.push([a, b, c]);
    const quad = (flip, a, b, c, d) => { if (flip) [b, d] = [d, b]; const l = (i, j) => vs[i].distanceToSquared(vs[j]); if (l(a, c) < l(b, d)) { tri(a, b, c); tri(a, c, d); } else { tri(a, b, d); tri(b, c, d); } };
    for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const s = F[at(x, y, z)] < 0;
      if (F[at(x + 1, y, z)] < 0 !== s) quad(!s, vertex(x, y - 1, z - 1), vertex(x, y, z - 1), vertex(x, y, z), vertex(x, y - 1, z));
      if (F[at(x, y + 1, z)] < 0 !== s) quad(s, vertex(x - 1, y, z - 1), vertex(x, y, z - 1), vertex(x, y, z), vertex(x - 1, y, z));
      if (F[at(x, y, z + 1)] < 0 !== s) quad(!s, vertex(x - 1, y - 1, z), vertex(x, y - 1, z), vertex(x, y, z), vertex(x - 1, y, z)); }
    T = decimate(vs, T, tris); const fin = new Map(), get = i => { if (!fin.has(i)) fin.set(i, finish(vs[i].clone())); return fin.get(i); }; for (const t of T) for (const i of t) out(get(i));
    this.sculpted = this.a.p.length / 3; return this;
  }

  /* light on the ground, contact shadow, shafts */
  fxTri(pts, uv, kind, col, N) { const m = this.top, c = Array.isArray(col) ? { r: col[0], g: col[0], b: col[0] } : col; pts.forEach((p, i) => { const q = V(...p).applyMatrix4(m), f = this.f; f.p.push(q.x, q.y, q.z); const n = N ? N[i] : [0, 1, 0]; f.n.push(...n); f.c.push(c.r, c.g, c.b); f.k.push(...uv[i], kind); f.i.push(this.cur, 0, 0, 0); f.w.push(1, 0, 0, 0); }); }
  decal(kind, col, k, x, y, z, sx, sz) { const c = kind === 0 ? [k] : new THREE.Color(col).multiplyScalar(k), P = [[-1, -1], [-1, 1], [1, 1], [1, -1]], at = i => [x + P[i][0] * sx, y, z + P[i][1] * sz]; for (const t of [[0, 1, 2], [0, 2, 3]]) this.fxTri(t.map(at), t.map(i => P[i]), kind, c); return this; }
  // camera-facing halo; min: smallest radius as a share of the screen height, so it still reads from far away
  halo(col, k, x, y, z, size, min = 0) { const c = new THREE.Color(col).multiplyScalar(k), P = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (const t of [[0, 1, 2], [0, 2, 3]]) this.fxTri(t.map(() => [x, y, z]), t.map(i => P[i]), 5 + min * 20, c, t.map(() => [size, 0, 0])); return this; }
  shadow(x, z, sx, sz, k = .62, y = .045) { return this.decal(0, null, k, x, y, z, sx, sz); }
  pool(col, k, x, z, sx, sz, y = .06) { return this.decal(1, col, k, x, y, z, sx, sz); }
  throwLight(col, k, x, z, w, l, y = .065) { const c = new THREE.Color(col).multiplyScalar(k), P = [[-1, 0], [-1, 1], [1, 1], [1, 0]]; for (const t of [[0, 1, 2], [0, 2, 3]]) this.fxTri(t.map(i => [x + P[i][0] * w, y, z + P[i][1] * l]), t.map(i => P[i]), 3, c); return this; }
  shaft(col, k, a, b, r0, r1, n = 14) {
    const A = V(...a), d = V(...b).sub(A), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d.normalize()), c = new THREE.Color(col).multiplyScalar(k), pt = (j, e) => { const t = j / n * Math.PI * 2, r = e ? r1 : r0; return V(Math.cos(t) * r, Math.sin(t) * r, e * len).applyQuaternion(q).add(A).toArray(); }, no = j => { const t = j / n * Math.PI * 2; return V(Math.cos(t), Math.sin(t), 0).applyQuaternion(q).toArray(); };
    for (let j = 0; j < n; j++) { this.fxTri([pt(j, 0), pt(j + 1, 0), pt(j + 1, 1)], [[0, 0], [0, 0], [0, 1]], 2, c, [no(j), no(j + 1), no(j + 1)]); this.fxTri([pt(j, 0), pt(j + 1, 1), pt(j, 1)], [[0, 0], [0, 1], [0, 1]], 2, c, [no(j), no(j + 1), no(j)]); } return this;
  }

  scaled(x, y, z, sx, sy, sz, fn, ry = 0, rx = 0, rz = 0) { this.stack.push(this.top.clone().multiply(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V(sx, sy, sz)))); fn(this); return this.pop(); }
  // darkens corners and undersides: the finished triangles are dropped into a coarse voxel grid and each vertex looks around in it
  occlude(cell = .2, k = .75) {
    const p = this.a.p, n = this.a.n, c = this.a.c, S = new Set(), key = (x, y, z) => Math.floor(x / cell) * 73856093 ^ Math.floor(y / cell) * 19349663 ^ Math.floor(z / cell) * 83492791, A = V(), B = V(), C = V();
    for (let i = 0; i < p.length; i += 9) { A.fromArray(p, i); B.fromArray(p, i + 3).sub(A); C.fromArray(p, i + 6).sub(A); const m = Math.min(60, Math.ceil(Math.max(B.length(), C.length(), B.distanceTo(C)) / cell * 1.3) + 1); for (let u = 0; u <= m; u++) for (let v = 0; v <= m - u; v++) { const s = u / m, t = v / m; S.add(key(A.x + B.x * s + C.x * t, A.y + B.y * s + C.y * t, A.z + B.z * s + C.z * t)); } }
    const D = Array.from({ length: 22 }, (_, i) => { const y = 1 - (i + .5) / 11, r = Math.sqrt(1 - y * y), a = i * 2.39996; return V(Math.cos(a) * r, y, Math.sin(a) * r); }), memo = new Map(), N = V();
    for (let i = this.sculpted ? this.sculpted * 3 : 0; i < p.length; i += 3) {
      const kk = [p[i], p[i + 1], p[i + 2], n[i], n[i + 1], n[i + 2]].map(x => Math.round(x * 50)).join(); let ao = memo.get(kk);
      if (ao === undefined) { N.fromArray(n, i); A.fromArray(p, i).addScaledVector(N, cell * 1.45); let o = 0, w = 0; for (const d of D) { const q = d.dot(N); if (q < .1) continue; w += q; for (let s = 0; s < 5; s++) { const t = cell * 1.2 * s, y = A.y + d.y * t; if (y < 0) { o += q * .5; break; } if (S.has(key(A.x + d.x * t, y, A.z + d.z * t))) { o += q * (1 - s * .16); break; } } } ao = 1 - k * o / w; memo.set(kk, ao); }
      if (this.a.s[i / 3 * 4 + 3] < .01) { c[i] *= ao; c[i + 1] *= ao; c[i + 2] *= ao; }
    }
    return this;
  }

  // freeze into something that can be stamped out many times
  done(mat = MAT.hard, rest = {}) {
    const g = new THREE.BufferGeometry(), F = (n, a, s) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)), a = this.a;
    F('position', a.p, 3); F('normal', a.n, 3); F('color', a.c, 3); F('aS', a.s, 4); g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(a.i, 4)); F('skinWeight', a.w, 4); g.computeBoundingSphere();
    const par = mat === MAT.hard ? this.bones.length : 0; if (par) { const w = g.attributes.skinIndex.array; for (let i = 3; i < w.length; i += 4) w[i] = par; for (let i = 3; i < this.f.i.length; i += 4) this.f.i[i] = par; }
    let fg = null; if (this.f.p.length) { fg = new THREE.BufferGeometry(); const q = this.f; for (const [n, d, s] of [['position', q.p, 3], ['normal', q.n, 3], ['color', q.c, 3], ['aF', q.k, 3], ['skinWeight', q.w, 4]]) fg.setAttribute(n, new THREE.Float32BufferAttribute(d, s)); fg.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(q.i, 4)); fg.computeBoundingSphere(); }
    return { g, fg, mat, rest, par, bones: this.bones, inv: this.bones.map(b => new THREE.Matrix4().makeTranslation(-b.at.x, -b.at.y, -b.at.z)), tris: a.p.length / 9, fxTris: this.f.p.length / 9 };
  }
}

export function stamp(t) {                                     // proto -> Group with live parts
  const G = new THREE.Group(), parts = {}, bones = t.bones.map(b => { const o = new THREE.Bone(); o.name = b.name; o.position.copy(b.at); if (b.parent >= 0) o.position.sub(t.bones[b.parent].at); parts[b.name] = o; return o; });
  t.bones.forEach((b, i) => (b.parent >= 0 ? bones[b.parent] : G).add(bones[i]));
  for (const [n, r] of Object.entries(t.rest)) parts[n].rotation.set(...r, 'YXZ');
  const sk = new THREE.Skeleton(t.par ? [...bones, null] : bones, t.par ? [...t.inv, new THREE.Matrix4()] : t.inv), I = new THREE.Matrix4(), mk = (g, m) => { const s = new THREE.SkinnedMesh(g, m); s.bind(sk, I); s.boundingSphere = g.boundingSphere.clone(); s.boundingSphere.radius *= 1.35; G.add(s); return s; };
  if (t.par) { const par = G.userData.par = new Float32Array([0, 0, 1, 0]); sk.update = function () { THREE.Skeleton.prototype.update.call(this); this.boneMatrices.set(par, t.par * 16); }; }
  const body = mk(t.g, t.mat); body.castShadow = body.receiveShadow = true;
  if (t.fg) { const f = mk(t.fg, FX); f.layers.set(1); f.renderOrder = 2; G.userData.fx = f; }
  bones.forEach(b => { b.userData.p0 = b.position.clone(); b.userData.r0 = b.rotation.clone(); });
  Object.assign(G.userData, { parts, body, tris: t.tris, fxTris: t.fxTris }); return G;
}
