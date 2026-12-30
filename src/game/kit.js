// Modelling kit for src/game/models.js: every model becomes ONE skinned mesh (plus one mesh of ground light and shadow),
// so 30 players and 80 foes cost about two draw calls each, while their moving parts stay ordinary Object3Ds.
import * as THREE from 'three';
import { M, N3, SEEN, look } from './look.js';                              // the switchable-light versions, so units go dark with the block they stand in
import { NOISE_LITE } from '../lite.js';
import { C } from '../art/tokens.js';

export { Kit, rect } from '../art/kit.js';                     // the modelling half lives there; this file is materials and stamping
export const clock = { value: 0 };                             // seconds; drives fire, sacs and rotor shimmer in the shaders
// Wear and tear of one unit: [charred, embers, lamps, flash], written to userData.par. It rides in the unit's own bone texture, in the slot of a bone
// that nothing hangs on (skinIndex.w points there), so 30 units in 30 states still share one material. Embers -1: not a unit but a thing (thing() below).
const PAR = 'vec4 par=vec4(0.,0.,1.,0.);if(skinIndex.w>.5){int pj=int(skinIndex.w+.5)*4,pw=textureSize(boneTexture,0).x;par=texelFetch(boneTexture,ivec2(pj%pw,pj/pw),0);}';

/* ---------- materials ---------- */
// The approved materials assume world-space vertices and paint noise by world position. On something that moves that would make
// the rust swim and light the wrong side, so these variants run the approved patch first and then redo those two lines.
function derive(base, body, glowCol, key, pars = '', bend, ours) {      // ours, always said (look.js throws without it): squads, vehicles, supplies; look.js gives them more light in the dust of a lost zone by day (C-232)
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 }), g = { value: new THREE.Color(glowCol) };
  m.onBeforeCompile = (sh, r) => {
    sh.ours = ours; base.onBeforeCompile(sh, r); sh.uniforms.uT = clock; sh.uniforms.uGlow = g;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aS;varying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;' + (bend && SEEN))
      .replace('vWP=(modelMatrix*wq).xyz;vWN=wn;', '')
      .replace('#include <skinning_vertex>', bend + '#include <skinning_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*objectNormal;vOP=position;vS=aS;{' + PAR + 'vPar=par;}');
    let f = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vS;varying vec3 vOP;flat varying vec4 vPar;uniform float uT;uniform vec3 uGlow;\n' + pars);
    for (const [chunk, code] of Object.entries(body)) f = f.replace(new RegExp(`#include <${chunk}>[^#]*`), `#include <${chunk}>\n${code}\n`);
    sh.fragmentShader = f;
  };
  m.customProgramCacheKey = () => key; m.userData.glow = g.value; return m;
}
const RIM = 'float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);';
/** The dead (lamps below 0, down to -1): the paint goes to 58 %, every colour stays what it was. */
const DEAD = 'diffuseColor.rgb*=1.+.42*clamp(vPar.z,-1.,0.);if(vPar.y<-.5&&vPar.z<.5)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.25,.6,.15))),diffuseColor.rgb,.5)*.6;';      // the second: a thing() without power, in the sun as in the shade (ART-869)
/** A burnt-out vehicle (dead and charred; soldiers do not char): charcoal, whatever shines on it, so its own fire lights the road and not the wreck (ART-285). Its plates and its paint stay readable under the soot. On its way into the road (lamps below -1) it takes the colour of the scorched ground there. */
const WRECK = 'if(vPar.z<0.&&chA>0.){vec3 wN=normalize(vWN);float wT=clamp(1.1*sqrt(dot(vColor.rgb,vec3(.25,.6,.15)))+.4*wN.y+.12*wN.x-.25,0.,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(mix(vec3(.0095,.0085,.0085),vec3(.027,.0225,.0205),wT)*' + (look.time === 'day' ? '2.1' : '1.5') + ',gl_FragColor.rgb*2.2,smoothstep(1.25,1.9,-vPar.z)),chA*min(-vPar.z,1.));}';
const HARD = {
  color_fragment: 'float gA=vS.w*vPar.z;float nA=fbm(vOP*2.2+3.),nB=fbm(vOP*.7+7.);diffuseColor.rgb*=mix(1.,mix(.62,1.22,nA)*mix(.8,1.15,nB),step(gA,.01));float rainS=smoothstep(.45,.62,fbm(vec3(vOP.x*3.4,vOP.y*.35,vOP.z*3.4)))*(1.-abs(normalize(vWN).y));diffuseColor.rgb*=1.-.35*rainS;float chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);' + DEAD,
  roughnessmap_fragment: 'roughnessFactor=clamp(vS.x*(.6+.75*fbm(vOP*1.3)),.05,1.);',
  metalnessmap_fragment: 'metalnessFactor=vS.y;', opaque_fragment: WRECK,
  emissivemap_fragment: RIM + 'if(gA>.01){totalEmissiveRadiance+=diffuseColor.rgb*gA;diffuseColor.rgb*=.1;}else totalEmissiveRadiance+=diffuseColor.rgb*vS.z+vec3(.35,.5,.7)*rimF*vS.z*.8*(1.-.7*chA);if(vPar.y>.01)totalEmissiveRadiance+=vec3(1.,.42,.08)*vPar.y*vPar.y*chA*(1.-smoothstep(0.,.013,abs(fbm(vOP*1.9+5.)-.5)))*smoothstep(.42,.62,fbm(vOP*1.1+vec3(0.,uT*.3,uT*.2)));if(vPar.w>.01)totalEmissiveRadiance+=vPar.w*(diffuseColor.rgb*2.2+vec3(1.,.82,.55)*(.12+.8*rimF));',
};
/** The arsenals (STYLE.md 7): clean paint. No blotches, no streaks of rain; the soot along the bottom is in the vertex colours (art/make/arsenal-kit.js). Only damage chars it. */
const CLEAN = { ...HARD,
  color_fragment: 'float gA=vS.w*vPar.z,nA=.5,chA=0.;if(vPar.x>.001){nA=fbm(vOP*2.2+3.);chA=smoothstep(.1,.5,vPar.x*1.3-nA*.9+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.013,.012,.011)*(.4+1.4*nA),chA);}' + DEAD,
  roughnessmap_fragment: 'roughnessFactor=clamp(vS.x,.05,1.);' };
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
/** The brute sinks into the dark like the crowd where no light gives sight (GDD C.28), eyes and all: they give no light since C-175. The boss glows and is seen in any dark. The spitter does not glow either; only the shot leaving its mouth lights it (hurl in arms.js). The rules still count it as seen (SIGHT.glow), so squads fire at it by themselves. */
const UNSEEN = o => ({ ...o, color_fragment: o.color_fragment + 'if(vS.z<1.)diffuseColor.rgb*=mix(.45,1.,SEEN);', emissivemap_fragment: o.emissivemap_fragment + 'totalEmissiveRadiance*=vS.z>1.?mix(2.,1.,SEEN):mix(.12,1.,SEEN);' });
// only for eyes that give light (self-light above 1), which his no longer do, so nothing in the model asks for this now: the pair is drawn large enough to be read as a pair from the playing distance (as modelled in art/make/brute.js: 4 cm wide, 8.5 cm from the middle)
const EYES = 'if(aS.z>1.){float e=(1.-SEEN_AT(modelMatrix[3].xz))*smoothstep(14.,60.,distance(cameraPosition,modelMatrix[3].xyz)),sx=position.x<0.?-1.:1.;vec3 c=vec3(sx*.085,1.93,1.1);transformed=c+vec3(sx*.13,.04,.06)*e+(transformed-c)*(1.+3.2*e);}\n';
export const MAT = {
  hard: derive(M.uMetal, HARD, '#ffffff', 'kit-hard', '', '', true), clean: derive(M.uMetal, CLEAN, '#ffffff', 'kit-clean', '', '', true),
  brute: derive(M.uMetal, UNSEEN(flesh('0.', '3.', '3.', '0.', '1.3', '0.')), '#000000', 'kit-flesh0', SEEN + '#define SEEN SEEN_AT(vWP.xz)\n', EYES, false),
  spitter: derive(M.uMetal, flesh('.8', '5.', '2.', '1.', '4.'), C.acidCore, 'kit-flesh1', '', '', false),
  boss: derive(M.uMetal, flesh('1.75', '1.1', '4.', '0.', '.8', '0.', '1.5'), C.furnace, 'kit-flesh2', '', '', false),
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
    if(aF.z>4.99&&aF.z<5.5){float sz=length(objectNormal);if(sz>.001)sz=max(sz,-q.z*(aF.z-5.)*.1/projectionMatrix[1][1]);q.xyz*=1.-.6/max(length(q.xyz),1.);q.xy+=aF.xy*sz;}vC=color;if(aF.z>.5)vC*=par.z;else vC*=(aF.z>.2?mix(.55,1.,clamp(par.z,0.,1.)):1.)*clamp(2.+par.z,0.,1.);vN=normalMatrix*objectNormal;vV=-q.xyz;gl_Position=par.z<.04&&aF.z>.5?vec4(2.,2.,2.,1.):projectionMatrix*q;}`,
  vertexColors: true,
  fragmentShader: `varying vec3 vF,vC,vN,vV,vWP;uniform float uT;${NOISE_LITE}
    void main(){vec2 q=vF.xy;float k=vF.z;
      if(k>6.5){float a=q.x*(k>7.5?smoothstep(22.,45.,distance(cameraPosition,vWP)):1.);gl_FragColor=vec4(vC*a,a);return;}                     // paint: covers instead of adding light (q.x = opacity), so it keeps its colour in daylight; 8 = only from playing distance, not in portraits
      if(k>.2&&k<.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(0.,0.,0.,min(r*1.6,1.)*vC.r);return;}                     // under a man (actors.js: make): round, never over .4 while his lamps are out, gone at -2
      if(k<.5){vec2 a=max(abs(q)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vC.r);return;}
      float wetN=mix(.55,1.25,1.-smoothstep(.36,.6,fbm(vWP*vec3(.33,1.,.33)+20.)))*(.75+.5*vn(vWP*5.));
      if(k<1.5){float r=max(1.-dot(q,q),0.);gl_FragColor=vec4(vC*r*r*r*wetN,0.);return;}
      if(k<2.5){float e=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(vC*e*e*pow(max(1.-q.y,0.),1.6)*smoothstep(0.,.05,q.y),0.);return;}
      if(k<3.5){float w=mix(.16,1.,q.y),r=q.x/w;float f=max(1.-r*r,0.);gl_FragColor=vec4(vC*f*f*smoothstep(0.,.14,q.y)*pow(max(1.-q.y,0.),1.5)*wetN,0.);return;}
      if(k<4.5){float r=length(q);if(r>1.)discard;float a=atan(q.y,q.x);float s=.5+.5*sin(a*5.+uT*21.);gl_FragColor=vec4(vC*(.5+.5*s)*smoothstep(.12,.7,r),(.10+.16*s)*smoothstep(.1,.3,r));return;}
      if(k<5.5){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(vC*(pow(1.-r,3.)+.9*exp(-r*r*60.)),0.);return;}
      gl_FragColor=vec4(vC*wetN,0.);}`,
});
export function stamp(t) {                                     // proto -> Group with live parts
  const G = new THREE.Group(), parts = {}, bones = t.bones.map(b => { const o = new THREE.Bone(); o.name = b.name; o.position.copy(b.at); if (b.parent >= 0) o.position.sub(t.bones[b.parent].at); parts[b.name] = o; return o; });
  t.bones.forEach((b, i) => (b.parent >= 0 ? bones[b.parent] : G).add(bones[i]));
  for (const [n, r] of Object.entries(t.rest)) parts[n].rotation.set(...r, 'YXZ');
  const sk = new THREE.Skeleton(t.par ? [...bones, null] : bones, t.par ? [...t.inv, new THREE.Matrix4()] : t.inv), I = new THREE.Matrix4(), mk = (g, m) => { const s = new THREE.SkinnedMesh(g, m); s.bind(sk, I); s.boundingSphere = g.boundingSphere.clone(); s.boundingSphere.radius *= 1.35; G.add(s); return s; };
  if (t.par) { const par = G.userData.par = new Float32Array([0, 0, 1, 0]); sk.update = function () { THREE.Skeleton.prototype.update.call(this); this.boneMatrices.set(par, t.par * 16); }; }
  const body = mk(t.g, MAT[t.mat]); body.castShadow = body.receiveShadow = true;
  if (t.fg) { const f = mk(t.fg, FX); f.layers.set(1); f.renderOrder = 2; G.userData.fx = f; }
  bones.forEach(b => { b.userData.p0 = b.position.clone(); b.userData.r0 = b.rotation.clone(); });
  Object.assign(G.userData, { parts, body, at: t.at, tris: t.tris, fxTris: t.fxTris }); return G;
}
/** The rack of a supply point: in a lost zone by day it gets half of the light the squads get, or it looks as if it still worked (ART-854, GD-271). Not relay boxes and barricades, which players have to find there (GD-278), nor the crates of a jeep, which do work there. */
export function thing(t) { const G = stamp(t), p = G.userData.par; if (p) p[1] = -1; return G; }
