// The ground under the crowd: where single bodies are close, the darkness between their feet; where they are too small to tell apart, the crowd itself,
// drawn straight from the density field and drifting the way it walks. One quad per occupied 4 m cell, lit like everything else on the street.
// Outside the wall it is the sea (GDD C.37): how thick it stands is read from the smoothed 16 m table of sea-map.js, and that alone decides the red, from the first of the four levels to the second (STYLE.md 0.3). It has no edge, only depth.
import * as THREE from 'three';
import { DAY, CAST, OUTSIDE } from './day.js';
import { SEEN } from './look.js';
import { GRID, layout as L } from '../shared/layout.js';
const HALF = GRID.n * 2;
/** Night, close by, where no lamp reaches: the sea outside the wall stays a flat dark red, never brighter than the thinnest sea seen from high up. It says that they are there, not where one stands, and there is none of it inside the wall (GD-053). 0 switches it off: black, as before C-134. */
export const FLOOR = 1;
/** The front of the wall. The outline of Block 8 in day.js runs behind the houses beside its gates; in the south the change comes on the water (z 137 of 117 to 141), where nobody stands. */
const BEYOND = L.free ? 'outside(vAt)' : 'max(max(abs(vAt.x)-186.,-186.-vAt.y),vAt.y-137.)';
/** Light it gives of itself at night (STYLE.md 0.3: tide, surge), and its colour by day. */
const RED = DAY ? ['vec3(.060,.0105,.0085)', 'vec3(.150,.0155,.0115)'] : ['vec3(.0280,.0046,.0016)', 'vec3(.0576,.0083,.0050)'], THIN = DAY ? '.55' : '.88';             // THIN: what is left of the tide where hardly anybody stands

/** How far towards the surge the ground under the lamps goes while its bodies are too small to be seen as bodies (ART-168): brighter than the sea round it, below a gate under attack. */
const LIT = '.35';
const put = (src, tag, code) => { if (!src.includes(tag)) throw new Error('crowd carpet: missing ' + tag); return src.replace(tag, code); };
/** At night a body no lamp reaches outside the wall takes the red of the ground it stands on. Black figures on dark red could be counted one by one, and the floor may only say how many there are (GD-053). In the light they are what they are, until the camera is so high that a body is a speck (uLow): then they too go over into the red, by day as by night (ART-169). The dead lie as they lay. */
export function soak(mat, uniforms) {
  const was = mat.onBeforeCompile, key = mat.customProgramCacheKey;
  mat.onBeforeCompile = (sh, r) => {
    was.call(mat, sh, r); Object.assign(sh.uniforms, uniforms); const here = q => BEYOND.replaceAll('vAt.x', q + '.x').replaceAll('vAt.y', q + '.z').replaceAll('vAt', q + '.xz'), seen = 'vSeen=mix(SEEN_AT(hP.xz),1.,hDead);';
    if (DAY) {      // no texture of its own: the day has none to spare. The colour is between the two reds, the sun on it does the rest
      sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\nvarying float vSoak;uniform float uLow;'), seen, seen + 'vSoak=uLow*(1.-hDead);');
      sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\nvarying float vSoak;'), '#include <color_fragment>', `#include <color_fragment>\nif(vSoak>.01)diffuseColor.rgb=mix(diffuseColor.rgb,mix(${RED[0]},${RED[1]},.22),vSoak*.92*smoothstep(0.,3.,${here('vWP')}));`); return;
    }
    sh.vertexShader = put(put(sh.vertexShader, '#include <common>', `#include <common>\nvarying vec4 vSoak;uniform float uLow;uniform sampler2D tSea;uniform vec4 uSea;${L.free ? OUTSIDE : ''}`), seen, `${seen}{vec3 w=textureLod(tSea,(hP.xz+${HALF}.)/${HALF * 2}.,0.).rgb;float lev=w.x*w.x*16.;
      float lit=uLow*vSeen*(1.-hDead);vSoak=vec4(mix(${RED[0]}*mix(${THIN},1.,smoothstep(.2,1.9,lev)),${RED[1]},max(w.b*uSea.z,${LIT}*lit*smoothstep(.3,2.,lev)))*(1.+.5*lit),smoothstep(0.,3.,${here('hP')})*max(w.y*smoothstep(.02,.34,lev),uLow)*max(max(uSea.z,uSea.w)*(1.-vSeen)*.94,lit*.88));}`);
    sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\nvarying vec4 vSoak;'), '#include <aomap_fragment>', '#include <aomap_fragment>\nreflectedLight.directDiffuse*=1.-vSoak.a;reflectedLight.indirectDiffuse*=1.-vSoak.a;totalEmissiveRadiance=mix(totalEmissiveRadiance,vSoak.rgb,vSoak.a);');      // before the air, which dims ground and bodies alike
  };
  mat.customProgramCacheKey = () => 'soak' + key.call(mat); return mat;
}
// glow: at night the district view shows the crowd as a dull red pressure on the dark streets, the way a map would. Street view never glows.
const LOOK = DAY ? { near: 'vec3(.055,.034,.022)', body: 'vec3(.085,.045,.03)', far: 'vec3(.105,.018,.012)', head: 'vec3(.34,.085,.05)', top: '.93', glow: 'vec3(0.)' } : { near: 'vec3(.0008,.0008,.001)', body: 'vec3(.05,.045,.042)', far: 'vec3(.012,.012,.014)', head: 'vec3(.075,.068,.062)', top: '.95', glow: 'vec3(.27,.050,.030)' };

/** uniforms: those of the simulation plus f1, f2, uMap (0 street view .. 1 whole district), uT, uFill (how much the ground makes up for bodies not drawn), uLack (bodies a square metre, where the crowd is at its densest, that are there and found no place on the list: they are painted on the ground), uDens (bodies a square metre where it is densest), uHint (night: 0 close by .. 1 from high up, how far the dark crowd shows by itself), tSea (r: root of the bodies a cell / 16, smoothed; g: how far the sea counts there; b: from tide to surge), uSea (x: 0 one even red .. 1 heads; y: metres between heads; z: 0 close by .. 1 from high up; w: FLOOR), uLow (1 while a body is less than four pixels tall .. 0 from ten on: so long the ground keeps its red under the lamps too). max: cells that can be drawn. */
export function createCarpet(base, uniforms, { max = 7000, cast = false } = {}) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1], 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); g.setIndex([0, 2, 1, 0, 3, 2]);
  const cells = new THREE.InstancedBufferAttribute(new Uint8Array(max * 4), 4); cells.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aCell', cells); g.instanceCount = 0;
  const mat = new THREE.MeshLambertMaterial({ transparent: true, depthWrite: false });
  mat.onBeforeCompile = (sh, r) => {
    base.onBeforeCompile(sh, r); Object.assign(sh.uniforms, uniforms);
    let v = put(sh.vertexShader, '#include <common>', '#include <common>\nattribute vec4 aCell;varying vec2 vAt;');
    // lit as if at chest height, because that is where a crowd catches the light
    sh.vertexShader = put(v, '#include <project_vertex>', `transformed=vec3((aCell.x+position.x*aCell.z)*4.-${HALF}.,.235,(aCell.y+position.z*aCell.z)*4.-${HALF}.);vAt=transformed.xz;vWP=vec3(vAt.x,1.3,vAt.y);vWN=vec3(0.,1.,0.);\n#include <project_vertex>`);
    const f = put(sh.fragmentShader, '#include <common>', `#include <common>
      ${SEEN}#define SEEN SEEN_AT(vWP.xz)
      varying vec2 vAt;uniform sampler2D tDen,f1,f2,tSea;uniform vec4 uSea;uniform float uLow;uniform vec4 uWin;uniform float uMap,uT,uFill,uLack,uDens,uHint;float gM;vec3 gS;
      float h21(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float heads(vec2 p,float s,float d){vec2 g=p/s,c=floor(g),o=vec2(h21(c),h21(c+7.3))*.6+.2;return step(h21(c+3.1),d*1.25)*(1.-smoothstep(.18,.46,distance(g-c,o)));}
      // four soft reads instead of one: squares of 16 m must not show as squares
      vec3 sea(vec2 u){const float Q=${GRID.n / 4}.;vec2 p=u*Q-.5,i=floor(p),f=p-i,g=1.-f,a=g*g*g/6.,b=(4.-6.*f*f+3.*f*f*f)/6.,d=f*f*f/6.,c=1.-a-b-d,s=a+b,t=c+d,m=(i-.5+b/s)/Q,n=(i+1.5+d/t)/Q;
        return (textureLod(tSea,m,0.).rgb*s.x+textureLod(tSea,vec2(n.x,m.y),0.).rgb*t.x)*s.y+(textureLod(tSea,vec2(m.x,n.y),0.).rgb*s.x+textureLod(tSea,n,0.).rgb*t.x)*t.y;}`);
    sh.fragmentShader = put(put(f, '#include <color_fragment>', `
      vec2 cu=(vAt+${HALF}.)/${HALF * 2}.,cw=(vAt-uWin.xy)/uWin.z;float root=textureLod(f2,cu,0.).g,mass=root*root,crowd=textureLod(tDen,cw,0.).g;
      ${cast ? `crowd=max(crowd,textureLod(tDen,cw-vec2(${CAST[0].toFixed(3)},${CAST[1].toFixed(3)})*1.0/uWin.z,0.).g*.8);` : ''}
      float foot=1.-exp(-crowd*${DAY ? 1.3 : "2.4"}*uFill),body=max(smoothstep(.015,.42,mass),min(.85,root*1.65)),gone=mass*uLack,al=mix(foot*${DAY ? .78 : .96},body*${LOOK.top},uMap);
      // Those there is no place for on the list, and at night, seen from high up, everybody no lamp reaches: heads on the ground that go the same way. Close by they are single bodies, so this comes with the distance.
      float far=smoothstep(0.,3.,${BEYOND}),hint=0.;if(uMap<.99&&mass>.0005&&(gone>.01||uHint>.01)){vec2 fl=textureLod(f1,cu,0.).rg*2.-1.;fl/=max(length(fl),.05);float t=uT*.3,a=fract(t),b=fract(t+.5),s=1.15,q=mass*uDens*s*s;
        float m=mix(heads(vAt-fl*a*3.,s,q),heads(vAt-fl*b*3.+17.,s,q),abs(a*2.-1.));hint=m*(1.-uMap)*${DAY ? 'min(1.,gone*3.)*(1.-far*uLow)' : 'max(uHint*(1.-.75*SEEN)*(1.-far),min(1.,gone*3.)*(1.-far*uLow))'};al=max(al,hint*.85);}
      ${DAY ? 'al*=mix(.3,1.,SEEN);' : ''}al*=1.-far*uMap;
      vec3 tone=mix(${LOOK.near},${LOOK.body},hint);gM=0.;gS=vec3(0.);
      if(uMap>.01&&far<1.){vec2 fl=textureLod(f1,cu,0.).rg*2.-1.;fl/=max(length(fl),.05);float s=max(1.5,fwidth(vAt.x)*3.2),t=uT*.32,a=fract(t),b=fract(t+.5);                      // two layers take turns, so the drift never tears
        float m=mix(heads(vAt-fl*a*4.2,s,mass),heads(vAt-fl*b*4.2+17.,s,mass),abs(a*2.-1.));gM=(.45+m*1.1)*(.4+.9*mass);tone=mix(tone,mix(${LOOK.far},${LOOK.head},m),uMap);}
      if(far>0.){
        // The sea. From high up an even red with a slow grain in it; once a head is two pixels wide the red gathers into heads, and what the heads gain the ground between them loses, so the whole stays as bright as it was. Close by single bodies take over wherever there is light.
        vec3 w=sea(cu);float lev=w.x*w.x*16.,open=mix(mix(max(uSea.z,uSea.w),max(uLow,.25*uSea.z),SEEN),1.,uMap),k=far*w.y*smoothstep(.02,.34,lev)*open*${DAY ? '.80' : '.97'};
        if(k>.004){
          float up=max(w.b*max(uSea.z,uMap),${LIT}*SEEN*uLow*(1.-uMap)*smoothstep(.3,2.,lev)),s=uSea.y,q=mass*uDens*s*s,t=uT*.3,a=fract(t),b=fract(t+.5);vec2 fl=textureLod(f1,cu,0.).rg*2.-1.;fl/=max(length(fl),.05);
          float m=mix(heads(vAt-fl*a*s*2.6,s,q),heads(vAt-fl*b*s*2.6+17.,s,q),abs(a*2.-1.)),c=.33*min(1.,q*1.25)+.001,A=mix(${DAY ? '.30' : '.20'},.92,uSea.x)*max(uSea.z,uMap),top=min(1.-A+A/c,mix(1.42,1.6,uSea.x)),P=mix((1.-c*top)/(1.-c),top,m);
          vec3 red=mix(${RED[0]}*mix(${THIN},1.,smoothstep(.2,1.9,lev)),${RED[1]},up)*P;float full=1.-(1.-al)*(1.-k);
          tone=mix(tone*al/max(full,.001),${DAY ? 'red' : 'vec3(.004)'},k/max(full,.001));gS=red*k/max(full,.001);al=full;}}
      if(al<.02)discard;
      diffuseColor=vec4(tone,al);`), '#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + (DAY ? '' : `reflectedLight.directDiffuse*=.8;totalEmissiveRadiance+=${LOOK.glow}*(gM*uMap+hint*.46*(1.-SEEN))+gS;`));
  };
  mat.customProgramCacheKey = () => 'carpet' + cast + base.customProgramCacheKey();
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = -1; mesh.receiveShadow = false; mesh.name = 'crowd-ground';
  return { mesh, max, cells: cells.array, set(n) { g.instanceCount = n; mesh.visible = n > 0; if (n) { cells.clearUpdateRanges(); cells.addUpdateRange(0, n * 4); cells.needsUpdate = true; } }, dispose() { g.dispose(); mat.dispose(); } };
}
