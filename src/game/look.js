// Surfaces and light of the match. Same recipes as src/night.js, plus what a live game needs:
// street light that can be switched off per neighbourhood, moving lights, the lighthouse beam, dawn, and buildings that never hide the street you fight in.
import * as THREE from 'three';
import { N3, vol } from '../night.js';
import { VOL, VOL_PARS, NOISE_LITE } from '../lite.js';
import { layout as L } from '../shared/layout.js';
import { FORT } from '../art/make/style-fort.js';
import { SURVEY, ashU, ASH_LEAF, ASH_PARS, ASH_GROUND, ASH_WALL, ASH_EMIT } from './ash-map.js';
import { omenU, OMEN_PARS, OMEN_LIGHT } from './omen-light.js';
import { ND1, ND1_OUT } from './b8-dusk.js';
import { DAY, DU, DAY_PARS, DAY_FIRST, DAY_LOST, DAY_OURS, DAY_FADE, DAY_LIGHT, DAY_AIR, DAY_BODY, DAY_FUNCS, BEAM, OUTSIDE, CITY_STAIN, BLOOD_FAR, BLOOD_ROOM } from './day.js';

export { N3, vol, VOL };
/** Which look is on, and colours that effects should take from it (linear-ish 0..1, the scale fx.put uses). */
export const look = DAY ? { time: 'day', sprayColor: [0.46, 0.44, 0.42], dustColor: [0.41, 0.39, 0.37], smokeColor: [0.082, 0.077, 0.076] } : { time: 'night', sprayColor: [0.30, 0.36, 0.44], dustColor: [0.10, 0.085, 0.07], smokeColor: [0.03, 0.034, 0.042] };

/* ---------- shared uniforms; the defaults keep the model and horde test pages working ---------- */
const tiny = (r, g, b) => { const t = new THREE.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1); t.needsUpdate = true; return t; };
export const ZONE0 = 0, GATE0 = L.zones.length, C_TOWER = GATE0 + L.GATES.length, C_ON = C_TOWER + 1, C_OFF = C_TOWER + 2, CIRCUITS = C_OFF < 64 ? 64 : 128;       // who feeds a lamp: the neighbourhoods (27 in Block 8), the gates (10), the lighthouse
const SIZE = L.size;
const circData = new Uint8Array(CIRCUITS * 4).fill(127), tCirc = new THREE.DataTexture(circData, CIRCUITS, 1); tCirc.needsUpdate = true;
/** How many houses can be glass at once (glass-pass.js): with three nearly nothing over the streets of a city has to wait (C-308). The stencil has room for four, two bits each. */
export const PANES = 3;
export const G = {
  uClk: { value: 0 }, tCirc: { value: tCirc }, tLamp: { value: tiny(127, 127, 0) }, uLB: { value: new THREE.Vector4(0, 0, 1, 1) }, uDay: { value: 0 },
  uBeam: { value: new THREE.Vector4(0, 1, 0, -1) }, uBeamK: { value: new THREE.Vector2(0, 0) }, uTw: { value: new THREE.Vector2(2, 0) }, tDyn: { value: tiny(0, 0, 0) }, tDynD: { value: tiny(0, 0, 0) }, uDB: { value: new THREE.Vector4(0, 0, 1, 1) },
  uPane: { value: new THREE.Vector4(-1, -1, -1, -1) }, uPaneK: { value: new THREE.Vector4() }, uPaneA: { value: Array.from({ length: PANES }, () => new THREE.Vector4(0, 0, 0, 1)) }, uPaneB: { value: Array.from({ length: PANES }, () => new THREE.Vector4()) }, uPaneL: { value: new THREE.Vector4(0, 0, 1, 1) },      // glass-pass.js: the houses that are glass now
  uXr: { value: new THREE.Vector4(0, 0, 50, 0) }, tWalk: { value: tiny(0, 0, 0) }, tBlood: { value: tiny(0, 0, 0) }, tSeen: { value: tiny(255, 255, 255) }, tOut: { value: tiny(0, 0, 0) },            // tBlood: gore.js. tSeen: sight-view.js
};
if (L.free) Object.assign(G, ashU, omenU);                                      // a city burns (ash-map.js); Block 8 does not know these
const CITY_PARS = L.free ? ASH_PARS + OMEN_PARS : '', CITY_LIGHT = L.free ? '{' + OMEN_LIGHT(DAY) + '}' : '';
/** How well somebody sees this spot, 0..1 (GDD C.28). Bodies set it before the shared patch runs; everything else is drawn as it is. SEEN_AT: read from the map at a place on the ground. */
export const SEEN = 'uniform sampler2D tSeen;\n#define SEEN_AT(p) textureLod(tSeen,((p)+' + SIZE / 2 + '.)/' + SIZE + '.,0.).r\n';
const SEEN_ANY = '\n#ifndef SEEN\n#define SEEN 1.\n#endif\n#define DIM .4\n';        // DIM: what is left in the dark of the little that the night sky gives
// DUSK: what lies far beyond the line at night. The last pass puts a little blue into every black (stage.js), so a colour that is to come out as charcoal starts warm, as the fog of Block 8 does (main.js: NIGHT).
// ND1 (the dusk of Block 8, b8-dusk.js): blue-black, and sky and sun are taken away from the foot of the wall on, the lamps are not: the pool of light in front of a gate stays.
// What faces up takes next to none of the low sun (half of it turned the whole street purple, ART-320), and the lamps, baked and moving, are turned down to where their pools sit one step above the street, below the lit armour.
const DUSK = L.free ? 'vec3(.0035,.0062,.011)' : ND1 ? ND1_OUT.ink : 'vec3(.0084,.0058,.0012)';
const AMB = crowd => (ND1 ? crowd ? '.085,.25' : ND1_OUT.off + ',1.55' : crowd ? '.34,1.' : '.62,1.55'), AMB_OUT = ND1 ? `amb*=1.-(1.-${ND1_OUT.keep})*smoothstep(${ND1_OUT.from},${ND1_OUT.to},outside(vWP.xz))*(1.-uDay);reflectedLight.directDiffuse*=1.-${ND1_OUT.flat}*smoothstep(.5,.92,wn.y);` : 'amb*=1.-.68*smoothstep(0.,45.,outside(vWP.xz))*(1.-uDay);';
const PARS = `${BEAM}
uniform sampler2D tLamp,tDyn,tDynD,tBlood;uniform vec4 uLB,uDB;uniform float uDay,uClk;${SEEN_ANY}${OUTSIDE}${CITY_PARS}`;
// tDyn.a: how much of the moving light is a lamp carried ahead of the squad. The wet street does not mirror that one: with the lamp pointing at the camera the road in front of the squad would be a white sheet.
// Runs after three's own lights. The baked volume is scaled by how much of the light at this spot comes from circuits that are still on.
// AMBER keeps the faint end of a lamp's pool in Block 8 in the hue of its middle: its rim used to come out blood red, which is the colour of what is lost (ART-058, C-105).
const AMBER = L.free ? '' : 'vc*=mix(vec3(1.),vec3(.92,1.27,1.),1.-smoothstep(.3,9.,vc.r));';
const LIGHT = (spec, crowd) => `{
  float sn=max(SEEN,uDay);
  vec3 wn=normalize(vWN);vec2 pw=texture(tLamp,(vWP.xz-uLB.xy)*uLB.zw).rg*2.;float amb=mix(mix(${AMB(crowd)},min(pw.g,1.)),1.,uDay);
  ${AMB_OUT}
  amb=mix(min(amb,${crowd ? '.34' : '.62'})*DIM,amb,sn);reflectedLight.directDiffuse*=amb;reflectedLight.indirectDiffuse*=amb;reflectedLight.directSpecular*=amb;
  vec3 eye=normalize(cameraPosition-vWP);
  vec3 vq=(vWP+wn*.4-vec3(${VOL.min.map(v => v.toFixed(1)).join()}))/vec3(${VOL.size.map(v => v.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y))*pw.r*mix(.06,1.,sn)${ND1 ? '*' + ND1_OUT.lamp : ''},vd=texture(tVD,vq).xyz*2.-1.;${AMBER}
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${spec ? 'vec3 hv=normalize(eye+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;' : ''}
  }
  vec2 dq=(vWP.xz-uDB.xy)*uDB.zw;vec4 dy=texture(tDyn,dq);vec3 dc=dy.rgb${ND1 ? '*' + ND1_OUT.dyn : ''};
  if(dc.r+dc.g>.004){
    vec4 dd=texture(tDynD,dq);dc*=exp(-max(vWP.y-5.,0.)*.09);vec3 ld=normalize(dd.xyz+vec3(0.,.0005-dd.w*max(vWP.y-2.,0.)*.06,0.));
    reflectedLight.directDiffuse+=diffuseColor.rgb*dc*RECIPROCAL_PI*max(dot(wn,ld)*.85+.15,0.);
    ${spec ? 'float gm=1.-roughnessFactor;reflectedLight.directSpecular+=dc*(1.-.9*min(dy.a/max(dot(dy.rgb,vec3(.4,.5,.1)),.001),1.))*pow(max(dot(wn,normalize(eye+ld)),0.),mix(6.,70.,gm))*gm*gm*.2;' : ''}
  }
  if(uBeamK.x+uBeamK.y>.001){
    vec2 bq=vWP.xz-uTw;float bk=beamAt(vWP.xz);if(bk>.001)reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.5,.45,.35)*bk*max(dot(wn,normalize(vec3(-bq.x,38.-vWP.y,-bq.y)))*.8+.2,0.);
  }}`;

// A house that hides the squad turns to glass as a whole (C-212, glass-pass.js); no other house changes and nothing is cut out of any. What hangs over the street, cables and crowns of trees, still gives way pixel by pixel right over the player.
const XR_PARS = '\nuniform vec4 uXr;uniform sampler2D tWalk;';
// How far from the player, metres. Square, so that the far edge of the cut runs along the houses and not in a bow across them (TECH-069).
const FAR = (p, round) => (round ? `length(${p})` : `max(abs(${p}.x),abs(${p}.y))`);
/** xk: how much of the street behind this spot has to be seen, 1 on a street near the player, 0 from `reach` on. The cut is where it passes .47. xw: how much it changes in a pixel. */
const XK = (reach, round) => `vec3 xr=vWP-cameraPosition;vec2 xg=vWP.xz+xr.xz*((.8-vWP.y)/xr.y),xd=xg-uXr.xy;float xm=${reach},xk=textureLod(tWalk,xg/${SIZE}.+.5,0.).r*(1.-smoothstep(xm*.72,xm,${FAR('xd', round)}))*uXr.w,xw=fwidth(xk)+1e-4;`;
/** when: which pixels may give way at all. xCov: how much of the pixel is left standing, handed to the samples of the picture (alphaToCoverage), so that the edge is smooth without grains. */
const XR = (when, reach, round) => `float xCov=1.;if(uXr.w>0.&&${when}){${XK(reach, round)}xCov=clamp((.47-xk)/xw+.5,0.,1.);if(xCov<=.02)discard;}`;
/** high: what stands in the street or on a house stays, what hangs over it gives way: from 9 m up, a cable (its corners carry alpha 0) from 3 m, because it sags to there and would lie across the squad as a black line. near: the crown of a tree, only right over the player. */
const XCUT = { high: '#ifdef USE_COLOR_ALPHA\n#define XWIRE vColor.a\n#else\n#define XWIRE 1.\n#endif\n' + XR('vHs<.5&&vWP.y>(XWIRE<.5?3.:9.)', 'uXr.z'), near: XR('vWP.y>1.6', '12.', true) };
// Opaque: alpha is coverage and nothing else (in a city a corner with alpha 0 shines). Letters keep the alpha of their shape.
const XR_END = 'diffuseColor.a=xCov;\n';
/* Houses in one batch (C-212). aH: number of the house a corner belongs to, 0 none (glass-pass.js fills it in, everything else reads 0). The corners of a house that is glass now go off the picture, the others are drawn as always: one comparison a corner, nothing a pixel. Letters on it fade. Shadows are drawn from the untouched mesh. */
const HOUSE_V = '\nattribute float aH;uniform vec4 uPane,uPaneK;varying float vHs;', HOUSE_VM = '#include <project_vertex>\nvHs=min(aH,1.);if(aH>.5&&any(equal(vec4(aH),uPane)))gl_Position=vec4(2.,2.,2.,1.);', MARK_VM = '#include <project_vertex>\nvHs=aH<.5?1.:1.-clamp(3.*dot(vec4(equal(vec4(aH),uPane)),uPaneK),0.,1.);';
const houseV = (sh, mat) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>' + HOUSE_V).replace('#include <project_vertex>', mat.transparent ? MARK_VM : HOUSE_VM); };
/** roofA, wallA: how much of the colour is left; by night a city has black ground behind, on which a quarter of a roof still reads as a roof, so there less. The houses that are glass (PANES of them at most), drawn from corners of their own (glass-pass.js). aK: kind (PANE), side of a line, which of the two. Lines are widened on the screen. The front layer is all one sees: the stencil lets every pixel through once. Two orders of the same house can be blended (glass-pass.js: MIX): the old one has opacity 1 + t, the new one t, and together they let through what one would. */
export const PANE = { wall: 0, front: 1, plain: 2, shine: 3, tower: 4, line: 7, ...(L.free && !DAY ? { roofA: 0.12, wallA: 0.22 } : { roofA: 0.25, wallA: 0.35 }), foot: 1.6, line2: DAY ? 0.5 : 0.65 };
const PANE_V = '\nattribute vec4 aK;uniform vec4 uPaneK,uPaneL;flat varying float vKd;varying float vGk;', PANE_VM = `#include <project_vertex>
  vKd=aK.x;vGk=uPaneK[int(aK.z+.5)];if(aK.x>6.5){vec4 le=projectionMatrix*viewMatrix*vec4(position+normal,1.);vec2 ld=normalize((le.xy/le.w-gl_Position.xy/gl_Position.w)*uPaneL.xy+1e-6);gl_Position.xy+=vec2(-ld.y,ld.x)*(aK.y*2.-1.)*uPaneL.z/uPaneL.xy*gl_Position.w;if(vGk<.25)gl_Position=vec4(2.,2.,2.,1.);}`;
const PANE_END = `if(vKd>6.5){float lk=smoothstep(.25,.85,vGk);outgoingLight=mix(outgoingLight,vec3(.80,.74,.60)*${DAY ? '1.15' : '.62'},lk);diffuseColor.a=mix(mix(1.,${PANE.wallA.toFixed(2)},vGk),${PANE.line2.toFixed(2)},lk);}else diffuseColor.a=vWP.y<${PANE.foot.toFixed(1)}?1.:mix(1.,mix(${PANE.wallA.toFixed(2)},${PANE.roofA.toFixed(2)},smoothstep(.4,.7,abs(vWN.y))),vGk);\ndiffuseColor.a=opacity>1.?1.-(1.-diffuseColor.a)/(1.-(opacity-1.)*diffuseColor.a):diffuseColor.a*opacity;\n`;
const POW_V = '\nattribute float aZ;uniform sampler2D tCirc;varying float vPow;', POW_VM = '\nvPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;';

// A tablet reads 16 textures in one material and not one more. three looks up a small table (dfgLUT) for the gloss of every surface; the fit by Karis, which three itself used before, says nearly the same without a texture, so every material here has one to spare.
const DFG = /texture2D\( dfgLUT, vec2\( (.+?), (dotNV\w*) \) \)\.rg/, noTable = s => { if (!DFG.test(s)) console.warn('look.js: three no longer reads dfgLUT the way it did'); return s.replace(DFG, 'dfgFit( $1, $2 )'); };
const DFG_PARS = noTable(THREE.ShaderChunk.lights_physical_pars_fragment).replace('uniform sampler2D dfgLUT;', 'vec2 dfgFit(float r,float v){vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);return vec2(-1.04,1.04)*(min(q.x*q.x,exp2(-9.28*v))*q.x+q.y)+q.zw;}'), DFG_BEGIN = noTable(THREE.ShaderChunk.lights_fragment_begin);
const lean = s => s.replace('#include <lights_physical_pars_fragment>', () => DFG_PARS).replace('#include <lights_fragment_begin>', () => (/lights_physical_pars|dfgFit/.test(s) ? DFG_BEGIN : '#include <lights_fragment_begin>'));

const PANE_F = 'flat varying float vKd;varying float vGk;', paneV = sh => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>' + PANE_V).replace('#include <project_vertex>', PANE_VM); }, ending = (mat, cut, house, pane) => (cut ? XR_END : house && mat.transparent ? 'diffuseColor.a*=vHs;\n' : pane ? PANE_END : '');
export function surface(mat, { color = '', rough = '', emit = '' }, { xray = false, power = false, dusk = true, thin = false, survey = false, pane = false } = {}) {      // xray: true a house, turns to glass as a whole; 'high', 'near': gives way to the street behind it, see XCUT. pane: the glass itself
  const cut = XCUT[xray] ?? '', house = xray && xray !== 'near'; if (cut && !mat.transparent) mat.alphaToCoverage = true;
  if (DAY) return daySurface(mat, { color, rough, emit }, { xray, cut, house, thin, survey, pane });
  mat.onBeforeCompile = sh => {
    sh.uniforms.tN3 = { value: N3 }; Object.assign(sh.uniforms, vol, G);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;' + (power ? POW_V : '')).replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;` + (power ? POW_VM : '')); if (house) houseV(sh, mat); if (pane) paneV(sh);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;' + (power ? 'varying float vPow;' : '') + (house ? 'varying float vHs;' : pane ? PANE_F : '') + VOL_PARS + PARS + NOISE_LITE + (cut ? XR_PARS : ''))
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + cut)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + rough)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + emit)
      .replace('#include <opaque_fragment>', (dusk ? `outgoingLight=mix(outgoingLight,${DUSK},smoothstep(35.,165.,outside(vWP.xz))*.96*(1.-uDay));\n` : '') + ending(mat, cut, house, pane) + '#include <opaque_fragment>')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + LIGHT(mat.isMeshStandardMaterial, !dusk) + CITY_LIGHT); sh.fragmentShader = lean(sh.fragmentShader);
  };
  mat.customProgramCacheKey = () => 'game' + color + rough + emit + xray + power + dusk + mat.transparent + pane;
  return mat;
}
// The same patch for daylight: no baked street light, instead dust per neighbourhood, moving shadows and haze (src/game/day.js).
const DAY_GROUND = /tl\(/;
/** Names, numbers, frames and stripes on the roofs are for the view of the city: over the street they step back, all to the same small distance from the roof they stand on, and come up as the camera rises (ART-052, ART-123). Names on the ground step back a little too while one looks at a street. Letters step back, fields do not: the black field under a number is part of the house, without it a white city has only one colour left. mL 1: roofs. */
export const QUIET = `{float ink=max(vColor.r,max(vColor.g,vColor.b));bool field=vMk.x>.985&&vMk.y>.985&&ink<.06;float up=smoothstep(175.,360.,cameraPosition.y);if(mL>.5&&mL<1.5&&!field)diffuseColor.a*=mix(ink>.3?.20:.58,1.,up);if(mL<.5&&vMk.x<.985)diffuseColor.a*=mix(mix(.35,.5,smoothstep(40.,105.,cameraPosition.y)),1.,smoothstep(135.,175.,cameraPosition.y));}`;
/** thin 2 is every model of kit.js, the brute, the spitter and the boss too. Which of them are the squads, the vehicles and our supplies, kit.js says itself (derive: ours). Whoever does not say it stops here, instead of staying dark without a word (TECH-152). */
function daySurface(mat, { color, rough, emit }, { xray, cut, house, thin, survey, pane }) {
  mat.onBeforeCompile = sh => {
    if (thin === 2 && typeof sh.ours !== 'boolean') throw new Error('look.js: a material of kit.js has to say whether it is ours'); const ours = thin === 2 && sh.ours, sees = !thin || ours; sh.uniforms.tN3 = { value: N3 }; Object.assign(sh.uniforms, G, DU);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 wq=vec4(position,1.);vec3 wn=normal;
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
      #endif
      vWP=(modelMatrix*wq).xyz;vWN=wn;`); if (house) houseV(sh, mat); if (pane) paneV(sh);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;' + SEEN_ANY + DAY_PARS + CITY_PARS + NOISE_LITE + (DAY_GROUND.test(color) ? DAY_FUNCS : '') + (house ? 'varying float vHs;' : pane ? PANE_F : '') + (cut ? XR_PARS : sees ? '\nuniform vec4 uXr;' : '') + (sees ? SEEN : ''))
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + cut + DAY_FIRST + (ours ? DAY_OURS : thin ? '' : DAY_LOST(survey)))
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + rough)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + DAY_FADE + emit)
      .replace('#include <opaque_fragment>', DAY_AIR(thin, survey) + '\n' + ending(mat, cut, house, pane) + '#include <opaque_fragment>')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + DAY_LIGHT(ours ? '(1.45+lift)' : thin === 2 ? '1.45' : '1.') + CITY_LIGHT); sh.fragmentShader = lean(sh.fragmentShader);
  };
  mat.customProgramCacheKey = () => 'day' + color + rough + emit + xray + thin + survey + mat.transparent + pane; return mat;
}
const X = { xray: true }, HIGH = { xray: 'high' }, std = (o, body, opt) => surface(new THREE.MeshStandardMaterial({ vertexColors: true, ...o }), body, opt);

/* ---------- the approved surfaces (src/night.js), wired to the switchable light ---------- */
const GRIME = `float side=1.-abs(normalize(vWN).y);float n=fbm(vWP*.9);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));
  diffuseColor.rgb*=mix(.55,1.18,n);diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.65+.42,side);diffuseColor.rgb*=mix(.6,1.,smoothstep(0.,2.2,vWP.y));
  float pl=smoothstep(.6,.66,fbm(vWP*.45+11.));vec2 bu=vec2((abs(vWN.x)>.5?vWP.z:vWP.x)*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);
  float br=step(bf.x,.45)*step(bf.y,.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.10,.07)*(.55+.6*h31(vec3(floor(bu),1.)))*(.45+.55*br),pl*side*.85);`;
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
      vec3 g=vec3(.012,.018,.026)+vec3(.05,.07,.09)*uDay;diffuseColor.rgb=mix(diffuseColor.rgb,g,gl*(1.-mu));
      float on=step(1.-${rate.toFixed(3)},s1);float cur=step(.5,s2)*step(0.,f.x);fEm=warm*on*gl*(1.-mu)*(1.-sh*.6)*(1.-cur*.55)*.86;
      diffuseColor.rgb*=1.-.55*RECT(0.,.60,.95,.10);
    }else{
      float wi=RECT(0.,1.35,1.22,1.2),bar=.6+.4*step(.18,abs(fract(vWP.y*3.2)-.5));
      float open=step(1.-${(rate * 2.2).toFixed(3)},s1);vec3 shut=vec3(.10,.115,.12)*bar;
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(shut,vec3(.02),open),wi);fEm=warm*open*wi*.84*(1.-.85*RECT(.35,1.35,.03,1.2));
      float sg=RECT(0.,2.86,1.35,.2);vec3 neon=s2<.33?vec3(1.,.22,.12):s2<.6?vec3(.12,.62,.9):vec3(1.,.6,.18);diffuseColor.rgb=mix(diffuseColor.rgb,neon*.12,sg);fEm+=neon*sg*open*.75;
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.31,.26)*(.5+.6*n),RECT(0.,.05,3.,.12)*.8);
  }`;
const unit = k => `totalEmissiveRadiance+=diffuseColor.rgb*${k}+vec3(.35,.5,.7)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*${k};`;
const wet = 'roughnessFactor*=.55+.6*fbm(vWP*1.3);';
// Lamps, signs, lit glass: bright while their circuit is on, dead glass when it is off.
const glow = (k, opt) => { const m = new THREE.MeshBasicMaterial({ vertexColors: true, alphaToCoverage: true }); m.onBeforeCompile = sh => { Object.assign(sh.uniforms, G);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;' + POW_V).replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xyz;' + POW_VM); houseV(sh, m);
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying float vPow,vHs;uniform vec2 uTw;' + XR_PARS).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + XCUT.high).replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb*=max(vPow*${k.toFixed(2)},.03);`).replace('#include <opaque_fragment>', XR_END + '#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'gameglow' + k; return m; };
// Blood on the wet street (the map is made in gore.js): r what has gathered, g how wet, a single stains. Noise breaks the edges and leaves bare patches, so a street that has seen eight waves is still a street.
// Only albedo and gloss: a darker, glossier street where a lamp, a fire or the beam falls on it, and black where nothing does. It is a near-black brown and never red (C-171): red that shines belongs to LOGOS and to the alarms of the interface.
// BLOOD_ROOM (day.js) is the most of a street it may cover, however many have died there.
const BLOOD_READ = 'vec4 bl=texture(tBlood,(vWP.xz-uLB.xy)*uLB.zw);float bk=0.;';
const BLOOD = `if(bl.r+bl.a>.012){vec2 bp=vWP.xz;float q=fbm(vec3(bp.x*1.9,dot(bp,vec2(.70,.44))+3.,bp.y*1.9))*.62+fbm(vec3(bp.x*6.1,dot(bp,vec2(2.26,1.42)),bp.y*6.1))*.38,e=fbm(vec3(bp.x*.52,dot(bp,vec2(.19,.12))+9.,bp.y*.52));
  float s=bl.a+(q-.5)*1.05,pool=smoothstep(.30,.62,s),deep=smoothstep(.52,1.02,s),old=smoothstep(.04,.62,bl.r+(e-.5)*.55)*(.30+.70*smoothstep(.36,.62,q))*smoothstep(.02,.10,bl.r);
  vec3 film=diffuseColor.rgb*vec3(.28,.185,.145)+vec3(.002,.001,.0008);bk=max(pool,old*.82)*${BLOOD_ROOM};diffuseColor.rgb=mix(diffuseColor.rgb,mix(mix(film,vec3(.014,.0085,.0068),max(deep*.92,old*.45)),vec3(.008,.0055,.005),${BLOOD_FAR}*(1.-smoothstep(.72,.95,bl.g))),bk);}`;
const NIGHT_M = () => ({
  wall: std({ roughness: 0.92 }, { color: GRIME }, X),
  facade: std({ roughness: 0.9 }, { color: FACADE(0.15), emit: 'totalEmissiveRadiance+=fEm*vPow;' }, { xray: true, power: true }),
  ground: std({ roughness: 0.62 }, { color: BLOOD_READ + 'float n=fbm(vWP*vec3(.5,1.,.5));diffuseColor.rgb*=mix(.4,1.35,n)*(.82+.36*vn(vWP*7.))*mix(.7,1.2,vn(vWP*.11+3.));float ck=abs(fbm(vWP*.33+5.)-.5);diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.012,ck));' + BLOOD, rough: 'roughnessFactor=mix(.34,.85,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));roughnessFactor=mix(roughnessFactor,mix(.42,.20,bl.g),bk);' }),
  metal: std({ roughness: 0.42, metalness: 0.35 }, { color: 'float n=fbm(vWP*2.2);diffuseColor.rgb*=mix(.5,1.2,n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.075,.035),smoothstep(.62,.74,fbm(vWP*3.1+4.))*.6);', rough: wet }, HIGH),
  soft: std({ roughness: 0.75 }, { color: 'diffuseColor.rgb*=mix(.55,1.2,fbm(vWP*3.));', rough: wet }),
  leaf: std({ roughness: 0.6, flatShading: true }, { color: 'diffuseColor.rgb*=mix(.35,1.5,fbm(vWP*4.));' }, { xray: 'near' }),
  tower: std({ roughness: 0.8 }, { color: 'diffuseColor.rgb*=mix(.7,1.1,fbm(vec3(vWP.x*1.6,vWP.y*.3,vWP.z*1.6)));', emit: 'totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.82,.58)*mix(.62,.30,smoothstep(10.,38.,vWP.y))*(.55+.45*abs(normal.z));' }, { xray: true, power: true }),
  cloth: std({ roughness: 0.7, side: THREE.DoubleSide }, { color: 'diffuseColor.rgb*=mix(.5,1.1,fbm(vWP*2.));' }, X),
  glass: std({ roughness: 0.12, metalness: 0.3 }, {}),
  water: std({ roughness: 0.16, metalness: 0.2 }, { color: 'diffuseColor.rgb*=.6+.7*fbm(vWP*vec3(.5,1.,1.4)+vec3(uClk*.12,0.,uClk*.05));', rough: 'roughnessFactor=mix(.12,.4,fbm(vWP*vec3(.8,1.,2.)+vec3(0.,uClk*.5,uClk*.16)));' }),
  uMetal: std({ roughness: 0.42, metalness: 0.2 }, { color: 'diffuseColor.rgb*=mix(.65,1.15,fbm(vWP*2.2));', emit: unit('.26') }),
  horde: surface(new THREE.MeshLambertMaterial({ vertexColors: true }), { color: 'diffuseColor.rgb*=mix(.5,1.15,fbm(vWP*5.))*mix(.3,1.,smoothstep(0.,1.5,vWP.y));' }, { dusk: false }),
  glow: glow(1.7),
  eyes: new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3) }),
});
const two = { side: THREE.DoubleSide }, B = DAY_BODY;
const DAY_M = () => ({
  cloth: std({ roughness: 0.85, ...two }, B.cloth, HIGH), glass: std({ roughness: 0.18, metalness: 0.3 }, B.glass),
  uMetal: std({ roughness: 0.55, metalness: 0.1 }, B.uMetal, { thin: 2 }), horde: surface(new THREE.MeshLambertMaterial({ vertexColors: true }), B.horde, { thin: 1 }), glow: std({ roughness: 0.6 }, B.glow, HIGH), eyes: new THREE.MeshBasicMaterial({ color: '#000000' }),
});
/* ---------- cities (C-090): clean, flat, in blocks. The surfaces of src/art/make/city-shade.js for houses that stand at any angle ---------- */
// One material for everything a house or a wall is made of. A corner with alpha 0 shines: lit windows, lamp boxes, the thin lights along an edge; aZ says whose circuit it hangs on.
const SHINES = 'float cE=0.;\n#ifdef USE_COLOR_ALPHA\ncE=1.-vColor.a;\n#endif\n', HASH = 'fract(sin(dot(floor(pj),vec2(12.9898,78.233)))*43758.5453)';
const CLEAN_OF = ash => SHINES + `if(cE>.5)diffuseColor.rgb*=${DAY ? '.75' : '.12'};else{vec3 cn=normalize(vWN);if(abs(cn.y)<.5){vec2 pj=vec2(dot(vWP.xz,normalize(vec2(cn.z,-cn.x)))/4.8,vWP.y/3.2),pq=abs(fract(pj)-.5),pf=fwidth(pj);
    diffuseColor.rgb*=(1.-.30*max(smoothstep(.488-pf.x,.494,pq.x),smoothstep(.484-pf.y,.492,pq.y))*(1.-smoothstep(.1,.4,max(pf.x,pf.y))))*(.93+.14*${HASH})*mix(.96,1.04,vn(vWP*.83));
    diffuseColor.rgb*=1.-.34*(1.-smoothstep(0.,2.6,vWP.y));
  }else{vec2 pj=vWP.xz/4.8,pq=abs(fract(pj)-.5),pf=fwidth(pj);diffuseColor.rgb*=(1.-.15*max(smoothstep(.488-pf.x,.494,pq.x),smoothstep(.488-pf.y,.494,pq.y))*(1.-smoothstep(.1,.4,max(pf.x,pf.y))))*(.95+.08*${HASH})*mix(.95,1.05,vn(vWP*.36));}}` + ash, CLEAN = CLEAN_OF(ASH_WALL(DAY));
const LITUP = DAY ? 'totalEmissiveRadiance+=diffuseColor.rgb*cE*.10;' : 'totalEmissiveRadiance+=vColor.rgb*cE*1.15*vPow;', LIT = `\n#ifdef USE_COLOR_ALPHA\n${LITUP}\n#endif\n`;
const SLABS = `{float oz=outside(vWP.xz);vec2 pj=vWP.xz/6.,pq=abs(fract(pj)-.5),pf=fwidth(pj);float jt=max(smoothstep(.494-pf.x*1.5,.5,pq.x),smoothstep(.494-pf.y*1.5,.5,pq.y))*(1.-smoothstep(.05,.25,max(pf.x,pf.y)));
  diffuseColor.rgb*=(1.-.30*jt)*(.94+.10*${HASH})*mix(.90,1.08,fbm(vWP*vec3(.5,1.,.5)));diffuseColor.rgb*=1.-.20*smoothstep(.58,.74,fbm(vWP*.21+31.));
  diffuseColor.rgb=mix(diffuseColor.rgb,${DAY ? 'vec3(.037,.033,.037)' : 'vec3(.020,.023,.029)'}*(.7+.6*fbm(vWP*.31+3.)),smoothstep(1.,16.,oz)*.86);}`;
const WETNESS = 'roughnessFactor=mix(.42,.88,smoothstep(.3,.72,fbm(vWP*vec3(.33,1.,.33)+20.)));roughnessFactor=mix(roughnessFactor,mix(.42,.20,bl.g),bk);';
/** Water, metal and loose things: the same everywhere. */
const PLAIN = () => ({ ...(DAY ? { water: std({ roughness: 0.35, metalness: 0.1 }, { color: 'diffuseColor.rgb*=.80+.40*fbm(vec3(vWP.x*.10,uClk*.05,vWP.z*.16));' }) } : {}), metal: std({ roughness: 0.55, metalness: 0.2 }, { color: 'diffuseColor.rgb*=mix(.84,1.10,vn(vWP*2.2));' }, HIGH), soft: std({ roughness: 0.85 }, { color: 'diffuseColor.rgb*=mix(.80,1.12,fbm(vWP*3.));' }) });
const CITY_M = o => { const body = { color: CLEAN, emit: LIT }, opt = { xray: true, power: true }, wash = 'totalEmissiveRadiance+=vPow*diffuseColor.rgb*(1.-cE)*vec3(1.,.80,.55)*mix(.50,.10,smoothstep(8.,70.,vWP.y))*(.55+.45*abs(normal.z));';
  return Object.assign(o, { wall: std({ roughness: 0.9 }, body, opt), hi: std({ roughness: 0.9 }, body, opt), tower: std({ roughness: 0.8 }, DAY ? body : { color: CLEAN, emit: LIT + wash }, opt), ...(DAY ? { facade: std({ roughness: 0.9 }, body, opt) } : {}),
    ground: std({ roughness: 0.8 }, DAY ? { color: 'vec2 P=vWP.xz;' + SLABS + ASH_GROUND(DAY) + CITY_STAIN, emit: ASH_EMIT(DAY) } : { color: BLOOD_READ + SLABS + ASH_GROUND(DAY) + BLOOD, emit: ASH_EMIT(DAY) + SURVEY + 'totalEmissiveRadiance+=vec3(.74,.90,1.)*.017*dGrid*(1.-smoothstep(0.,.2,uDay));', rough: WETNESS }, { survey: true }), ...PLAIN(),
    leaf: std({ roughness: 0.75, flatShading: true }, { color: 'diffuseColor.rgb*=mix(.6,1.3,fbm(vWP*2.4));' + ASH_LEAF }, { xray: 'near' }) }); };
/** Block 8 (C-105): the same clean surfaces without the ash and the omens of a city. Houses keep a material of their own, windows and shutters drawn on the walls (style-fort.js), because src/ruin cuts them bay by bay. */
const BLOCK_M = o => { const wall = CLEAN_OF(''), wash = 'totalEmissiveRadiance+=vPow*diffuseColor.rgb*vec3(1.,.80,.55)*mix(.62,.26,smoothstep(8.,40.,vWP.y))*(.55+.45*abs(normal.z));';
  return Object.assign(o, { wall: std({ roughness: 0.9 }, { color: wall }, X), facade: std({ roughness: 0.9 }, DAY ? FORT.clean.day : FORT.clean.night, { xray: true, power: true }), tower: std({ roughness: 0.8 }, DAY ? { color: wall } : { color: wall, emit: wash }, { xray: true, power: true }), ...PLAIN(),
    ground: std({ roughness: 0.8 }, DAY ? { color: 'vec2 P=vWP.xz;' + SLABS + CITY_STAIN } : { color: BLOOD_READ + SLABS + BLOOD, rough: WETNESS }, { survey: true }), leaf: std({ roughness: 0.75, flatShading: true }, { color: 'diffuseColor.rgb*=mix(.6,1.3,fbm(vWP*2.4));' }, { xray: 'near' }) }); };
export const M = (L.free ? CITY_M : BLOCK_M)(DAY ? DAY_M() : NIGHT_M());
/** The glass (glass-pass.js): the surfaces of a house in one material, so that a whole house is one draw. Not see-through for three (it has to be drawn between the city and the squads), mixed all the same. */
{ const wall = L.free ? CLEAN : CLEAN_OF(''), front = L.free ? '' : (DAY ? FORT.clean.day : FORT.clean.night).color, cut = 'if(vKd>.5&&vKd<1.5){' + front + '\n' + (front && !DAY ? 'pEm=fEm;' : '') + '}else if(vKd<4.5&&(vKd<1.5||vKd>3.5)){';
  const shine = L.free ? '' : `if(vKd>2.5&&vKd<3.5){pEm=diffuseColor.rgb*${DAY ? '.10' : '1.7'};diffuseColor.rgb*=${DAY ? '.75' : '0.'};}`, wash = `if(vKd>3.5&&vKd<4.5)pEm+=diffuseColor.rgb*vec3(1.,.80,.55)*mix(${L.free ? '.50,.10,smoothstep(8.,70.' : '.62,.26,smoothstep(8.,40.'},vWP.y));`;
  const m = std({ roughness: 0.9, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, depthWrite: false, stencilWrite: true, stencilRef: 0, stencilFunc: THREE.EqualStencilFunc, stencilWriteMask: 1, stencilZPass: THREE.InvertStencilOp },
    { color: 'vec3 pEm=vec3(0.);' + (L.free ? wall : cut + wall + '\n}' + shine) + (DAY ? '' : wash), emit: L.free ? LIT + (DAY ? '' : 'totalEmissiveRadiance+=pEm*vPow;') : 'totalEmissiveRadiance+=pEm' + (DAY ? ';' : '*vPow;') }, { power: true, pane: true }); m.name = 'pane'; M.pane = m; }
if (L.free) for (const k of ['wall', 'hi', 'tower']) M[k].shadowSide = THREE.DoubleSide;      // the backs of the houses are left out of a city (bank.js: turned), and three draws shadows from the backs

/* ---------- the view of the whole city ----------
   From high up a metre is two pixels, and everything is in the picture at once. What the street view draws tile by tile and gate by gate is then drawn in one go, from the same data, without the triangles nobody can see (city-world.js, block-world.js; C-114).
   Told from the frustum itself, so it holds for whatever camera draws. The map of the sun is not touched: it always draws the single things. */
const FAR_Y = 420, sunny = f => f.planes[0].normal.dot(f.planes[1].normal) < -0.9999, C1 = new THREE.Vector3(), C2 = new THREE.Vector3(), C3 = new THREE.Vector3();
export const fromAfar = f => { if (sunny(f)) return false; const [a, b, c] = f.planes; C1.crossVectors(b.normal, c.normal); C2.crossVectors(c.normal, a.normal); C3.crossVectors(a.normal, b.normal); return -(a.constant * C1.y + b.constant * C2.y + c.constant * C3.y) / a.normal.dot(C1) > FAR_Y; };
/** Leaves a mesh out of the far view (near) or keeps it for the far view alone (far). */
export const onlyNear = o => { const was = o.intersectsFrustum; o.intersectsFrustum = f => !fromAfar(f) && was.call(o, f); return o; };
export const onlyFar = o => { o.intersectsFrustum = f => fromAfar(f); return o; };

/* ---------- street light: baked once, switched per circuit ---------- */
// lights: { p, c, k, r, to?, ang?, pen?, circ }. Fills the volume textures and remembers, for every 2 m of ground, which circuits its light comes from.
export function bakeLights(lights, zoneOf) {
  const C = VOL.cell, [W, H, D] = VOL.size.map(v => Math.round(v / C)), [mx, my, mz] = VOL.min, col = new Uint16Array(W * H * D * 4), dir = new Uint8Array(W * H * D * 4), acc = new Float32Array(W * H * D * 7), half = THREE.DataUtils.toHalfFloat;
  const sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, lo = (v, m) => Math.max(0, Math.floor((v - m) / C)), hi = (v, m, n) => Math.min(n - 1, Math.floor((v - m) / C));
  const S = 4, id = new Uint8Array(W * D * S).fill(255), wt = new Float32Array(W * D * S), c3 = new THREE.Color(), d = new THREE.Vector3();
  for (const l of lights) {
    c3.set(l.c); const R = c3.r * l.k, Gc = c3.g * l.k, B = c3.b * l.k, aim = !!l.to, c0 = Math.cos(l.ang ?? 0), c1 = Math.cos((l.ang ?? 0) * (1 - (l.pen ?? 0))); if (aim) d.set(...l.to).sub(new THREE.Vector3(...l.p)).normalize();
    const rr = Math.min(l.r, Math.sqrt(l.k / 0.02));
    for (let z = lo(l.p[2] - rr, mz); z <= hi(l.p[2] + rr, mz, D); z++) for (let x = lo(l.p[0] - rr, mx); x <= hi(l.p[0] + rr, mx, W); x++) {
      let low = 0;
      for (let y = lo(l.p[1] - rr, my); y <= hi(l.p[1] + rr, my, H); y++) {
        const ax = l.p[0] - (mx + (x + 0.5) * C), ay = l.p[1] - (my + (y + 0.5) * C), az = l.p[2] - (mz + (z + 0.5) * C), q = ax * ax + ay * ay + az * az; if (q > rr * rr) continue;
        const s = Math.sqrt(q) || 1, to = aim ? -(ax * d.x + ay * d.y + az * d.z) / s : 1; if (to <= c0 && aim) continue; const e = q / (l.r * l.r), f = 1 - e * e; let k = f * f / Math.max(q, 2) - 0.02 / l.k; if (aim) k *= sst(c0, c1, to); if (k <= 0) continue;
        const i = (z * H * W + y * W + x) * 7, m = k * l.k; acc[i] += R * k; acc[i + 1] += Gc * k; acc[i + 2] += B * k; acc[i + 3] += ax / s * m; acc[i + 4] += ay / s * m; acc[i + 5] += az / s * m; acc[i + 6] += m; if (y < 3) low += m;
      }
      if (low > 0) { const o = (z * W + x) * S; let at = -1, least = 0; for (let s = 0; s < S; s++) { if (id[o + s] === l.circ || id[o + s] === 255) { at = s; break; } if (wt[o + s] < wt[o + least]) least = s; } if (at < 0) { if (wt[o + least] > low) continue; at = least; wt[o + at] = 0; } id[o + at] = l.circ; wt[o + at] += low; }
    }
  }
  for (let i = 0, a = 0; i < col.length; i += 4, a += 7) { const w = acc[a + 6] || 1; for (let k = 0; k < 3; k++) { col[i + k] = half(acc[a + k]); dir[i + k] = 127.5 + 127.5 * acc[a + 3 + k] / w; } col[i + 3] = half(1); }
  const mk = (a, type) => { const t = new THREE.Data3DTexture(a, W, H, D); t.type = type; t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
  Object.assign(vol, { tVC: { value: mk(col, THREE.HalfFloatType) }, tVD: { value: mk(dir, THREE.UnsignedByteType) } });

  // which neighbourhood's mood a spot shares; five samples soften the border along the middle of a road
  const near = new Uint8Array(W * D * 5), OFF = [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3]];
  for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) OFF.forEach(([a, b], k) => { near[(z * W + x) * 5 + k] = zoneOf(mx + (x + 0.5) * C + a, mz + (z + 0.5) * C + b); });
  const map = new Uint8Array(W * D * 4), tex = new THREE.DataTexture(map, W, D); tex.minFilter = tex.magFilter = THREE.LinearFilter; G.tLamp.value = tex; G.uLB.value.set(mx, mz, 1 / VOL.size[0], 1 / VOL.size[2]);
  const power = new Float32Array(CIRCUITS).fill(1); power[C_OFF] = 0; let dirty = true;
  return {
    power,
    set(i, v) { if (Math.abs(power[i] - v) > 0.004) { power[i] = v; dirty = true; } },
    flush() {
      if (!dirty) return; dirty = false;
      for (let i = 0; i < CIRCUITS; i++) circData[i * 4] = Math.min(255, power[i] * 127.5); tCirc.needsUpdate = true;
      for (let i = 0, n = W * D; i < n; i++) {
        let a = 0, b = 0; for (let s = i * S, e = s + S; s < e; s++) { if (id[s] === 255) break; a += wt[s]; b += wt[s] * power[id[s]]; }
        let g = 0; for (let s = i * 5, e = s + 5; s < e; s++) { const z = near[s]; g += z === 255 ? 0.7 : power[z] < 1 ? power[z] : 1; }
        map[i * 4] = a > 0 ? Math.min(255, b / a * 127.5) : 127; map[i * 4 + 1] = g * 25.5;
      }
      tex.needsUpdate = true;
    },
  };
}

/* ---------- light cones and wet reflections, both fed by circuits ---------- */
const inst = (g, name, list, n) => g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(list), n));
export function lampCones(lamps) {                               // lamps: [{ p:[x,y,z], circ }]
  const c = new THREE.CylinderGeometry(0.12, 5, 7.3, 24, 1, true).translate(0, -3.65, 0), g = new THREE.InstancedBufferGeometry(); g.index = c.index; g.setAttribute('position', c.attributes.position); g.setAttribute('normal', c.attributes.normal);
  inst(g, 'ip', lamps.flatMap(l => l.p), 3); inst(g, 'aZ', lamps.map(l => l.circ), 1); g.instanceCount = lamps.length;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { tCirc: G.tCirc, c: { value: new THREE.Color('#ff9d45').multiplyScalar(0.13) } },
    vertexShader: 'attribute vec3 ip;varying float t;varying vec3 n,v;' + POW_V + 'void main(){' + POW_VM + 't=-position.y/7.3;vec4 q=viewMatrix*vec4(position+ip,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*q;}',
    fragmentShader: 'varying float t,vPow;varying vec3 n,v;uniform vec3 c;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*vPow*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.3)*smoothstep(0.,.03,t),1.);}' }));
  m.frustumCulled = false; m.layers.set(1); return m;
}
export function streaks(list) {                                  // list: [{ p, c, k, w, l, circ }]
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 2, 1, 0, 3, 2]);
  inst(g, 'ip', list.flatMap(o => o.p), 3); inst(g, 'ic', list.flatMap(o => new THREE.Color(o.c).multiplyScalar(o.k).toArray()), 3); inst(g, 'is', list.flatMap(o => [o.w, o.l]), 2); inst(g, 'aZ', list.map(o => o.circ), 1); g.instanceCount = list.length;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { tN3: { value: N3 }, tCirc: G.tCirc, uT: G.uClk },
    vertexShader: 'attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;' + POW_V + 'void main(){' + POW_VM + 'vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic*vPow;w=vec3(P.x,.035,P.y);gl_Position=vPow<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader: `varying vec2 q;varying vec3 c,w;uniform float uT;${NOISE_LITE}
      void main(){float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.+vec3(0.,uT*1.4,0.))-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}` }));
  m.frustumCulled = false; m.layers.set(1); return m;
}
