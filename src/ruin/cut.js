// Leaves out the parts of the city mesh that have come down. The mesh is not touched: every material a house is made of asks three small textures which bay a fragment belongs to and how many floors of it stand.
// While nothing is damaged the question is one comparison with a uniform, and the picture is the one without this file. Houses may stand askew: everything is worked out in the directions of the house (toHouse in rules.js).
import * as THREE from 'three';
import { M } from '../game/look.js';
import { layout } from '../shared/layout.js';
import { FLOOR, toHouse } from './rules.js';

const HALF = layout.grid.n * 2 - 112, S = HALF * 4, OUT = 2.2, W = 64;                           // who: half metres; a balcony or a sign up to so far from the wall belongs to the house; bays in a row of the state texture
const none = (type, format) => { const t = new THREE.DataTexture(type === THREE.FloatType ? new Float32Array(4) : type === THREE.UnsignedShortType ? new Uint16Array(1) : new Uint8Array(4), 1, 1, format, type); t.needsUpdate = true; return t; };
/** tWho: number of the house + 1 at a place, 0 none. tHouse, four texels each: middle and x direction; corner, bays each way; cuts along x and the first bay; cuts along z. tBay: r sixteenths of a floor still standing, 255 whole; g floor + 1 of a hole, side in the upper half; b cracks; a which window the hole is, +16 its house is damaged, +32 its lights are out. */
export const U = { tWho: { value: none(THREE.UnsignedShortType, THREE.RedIntegerFormat) }, tHouse: { value: none(THREE.FloatType, THREE.RGBAFormat) }, tBay: { value: none(THREE.UnsignedByteType, THREE.RGBAFormat) }, uRuin: { value: 0 } };
let data = null, houseAt = null;
/** Number of the house at a place on the map (its balconies included) or -1. */
export const whoAt = (x, z) => { const i = (x + HALF) * 2 | 0, j = (z + HALF) * 2 | 0; return i < 0 || j < 0 || i >= S || j >= S ? -1 : houseAt[j * S + i] - 1; };
/** P: planOf(layout). Once per page. */
export function setupCut(P) {
  const who = houseAt = new Uint16Array(S * S), near = new Float32Array(S * S).fill(OUT * OUT), H = P.houses.length, f = new Float32Array(Math.max(1, H) * 16);
  for (const h of P.houses) {
    f.set([h.cx, h.cz, h.ax, h.az, h.x0, h.z0, h.nx, h.nz, h.kx[1], h.kx[2], h.kx[3], h.first, h.kz[1], h.kz[2], h.kz[3], h.b.floors], h.id * 16); const lo = v => Math.max(0, Math.floor((v - OUT + HALF) * 2)), hi = v => Math.min(S - 1, Math.floor((v + OUT + HALF) * 2));
    for (let j = lo(h.b.z0); j <= hi(h.b.z1); j++) for (let i = lo(h.b.x0); i <= hi(h.b.x1); i++) { const [x, z] = toHouse(h, i / 2 - HALF + 0.25, j / 2 - HALF + 0.25), dx = Math.max(h.x0 - x, 0, x - h.x1), dz = Math.max(h.z0 - z, 0, z - h.z1), d = dx * dx + dz * dz, k = j * S + i; if (d < near[k] || (d === 0 && !who[k])) { near[k] = d; who[k] = h.id + 1; } }
  }
  const tex = (a, w, h, format, type) => { const t = new THREE.DataTexture(a, w, h, format, type); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; }, rows = Math.max(1, Math.ceil(P.BAYS / W)); data = new Uint8Array(W * rows * 4).fill(0); for (let i = 0; i < P.BAYS; i++) data[i * 4] = 255;
  U.tWho.value = tex(who, S, S, THREE.RedIntegerFormat, THREE.UnsignedShortType); U.tWho.value.internalFormat = 'R16UI'; U.tWho.value.unpackAlignment = 2; U.tHouse.value = tex(f, 4, Math.max(1, H), THREE.RGBAFormat, THREE.FloatType); U.tBay.value = tex(data, W, rows, THREE.RGBAFormat, THREE.UnsignedByteType);
}
/** Tells the shaders about one bay b. hole, spot: as in rules.js. crack: 0..1. harmed: something of its house is broken. */
export function setBay(b, left, hole, spot, crack, harmed, dark) { const o = b.id * 4; data[o] = left >= b.floors ? 255 : left * 16 | 0; data[o + 1] = hole; data[o + 2] = Math.min(255, crack * 255 | 0); data[o + 3] = spot & 15 | (harmed ? 16 : 0) | (dark ? 32 : 0); U.tBay.value.needsUpdate = true; }

/** Shared by the city, the rooms behind it and the rims of broken walls, so that they fit together: how high a wall is left standing at a place along it. w: number of the house * 4 + side. low: the ground floor, where whole piers between the windows stay up. */
export const RAG = `
float rh(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float r1(float i,float w){float h=rh(vec2(i+311.,w*7.+97.));return h*h*2.3+.12;}
float rg(float i,float w){float s=rh(vec2(floor(i*.25)+57.,w*3.+11.)),h=rh(vec2(i+311.,w*7.+97.));return s<.42?.2+.8*h:2.1+2.3*fract(s*9.7)+(h-.5)*1.5;}
float rag(float u,float w,bool low){float a=u/.75,i=floor(a+.001);return low?mix(rg(i,w),rg(i+1.,w),a-i):mix(r1(i,w),r1(i+1.,w),a-i);}
float rl(float u,float w){float i=floor(u);return mix(rh(vec2(i+17.,w)),rh(vec2(i+18.,w)),smoothstep(0.,1.,u-i));}`;
const LOOK = `uniform highp usampler2D tWho;uniform highp sampler2D tHouse;uniform sampler2D tBay;uniform float uRuin;
int rWho(vec2 p){return int(texelFetch(tWho,ivec2(clamp((p+${HALF}.)*2.,0.,${S - 1}.)),0).r)-1;}
int rPart(float p,vec3 k,float n){float q=p<k.x*k.y?p/k.x:p<k.x*k.y+k.x+k.z?k.y:(p-k.z)/k.x;return int(clamp(floor(q),0.,n-1.));}
vec4 rBay(vec2 p,vec4 c,vec4 kx,vec4 kz){int i=rPart(p.x-c.x,kx.xyz,c.z),j=rPart(p.y-c.y,kz.xyz,c.w),b=int(kx.w+.5)+j*int(c.z+.5)+i;return texelFetch(tBay,ivec2(b%${W},b/${W}),0)*255.;}
vec2 rIn(vec4 h,vec2 p){vec2 d=p-h.xy;return h.xy+vec2(dot(d,h.zw),dot(d,vec2(-h.w,h.z)));}`;
const PARS = `float rCrk=0.,rOff=0.,rEdge=9.,rSoot=0.;${RAG}${LOOK}
bool ruinCut(vec3 w,vec3 n0){
  bool up=abs(n0.y)>.5;int id=rWho(w.xz-(up?vec2(0.):n0.xz*.3));if(id<0)return false;vec4 h=texelFetch(tHouse,ivec2(0,id),0),c=texelFetch(tHouse,ivec2(1,id),0),kx=texelFetch(tHouse,ivec2(2,id),0),kz=texelFetch(tHouse,ivec2(3,id),0);
  vec2 p=rIn(h,w.xz),n=vec2(dot(n0.xz,h.zw),dot(n0.xz,vec2(-h.w,h.z)));bool xw=abs(n.x)>abs(n.y);if(w.y<2.6){vec2 e=c.xy+vec2(kx.x*c.z+kx.z,kz.x*c.w+kz.z);float o=w.y>1.85?1.7:.45;if(any(lessThan(p,c.xy-o))||any(greaterThan(p,e+o)))return false;}vec4 t=rBay(p,c,kx,kz);int a=int(t.a+.5);if((a&16)==0)return false;if((a&32)!=0)rOff=1.;
  int sd=xw?(n.x>0.?0:1):(n.y>0.?2:3);rCrk=t.b/255.;int g=int(t.g+.5);
  if(g>0&&!up&&(g>>4)==sd){vec3 k=xw?kz.xyz:kx.xyz;float al=xw?p.y-c.y:p.x-c.x,i=float(rPart(al,k,xw?c.w:c.z)),lo=i*k.x+(i>k.y?k.z:0.),len=k.x+(i==k.y?k.z:0.),m=max(1.,floor(len/3.+.5)),du=al-lo-(float(a&15)+.5)*len/m,dv=w.y-(float((g&15)-1)*${FLOOR.toFixed(1)}+1.55),an=atan(dv,du);float r=length(vec2(du/1.32,dv/1.45))+(rl(an*3.2+9.,al-du)-.5)*.42;if(r<.9)return true;rSoot=1.-smoothstep(.9,1.75,r);rEdge=(r-.9)*1.6;}
  float s=(rl(w.y*1.4,floor((xw?p.x:p.y)/3.+.5))-.45)*1.7;vec2 q=p;if(up)q+=vec2(rl(p.y*1.3,3.)-.5,rl(p.x*1.3,5.)-.5)*.9;else if(xw)q.y+=s;else q.x+=s;
  vec4 k=rBay(q,c,kx,kz);if(k.r>250.)return false;float f=k.r*${(FLOOR / 16).toFixed(3)},top=up?f-.02:f+rag(xw?p.y:p.x,float(id*4+sd),f<.01);if(w.y>top)return true;if(!up)rEdge=min(rEdge,top-w.y);return false;}`;
const SHADE = lum => `if(uRuin>.5&&rCrk+rSoot>0.){float rk=fbm(vWP*vec3(.62,.38,.62)+21.),rj=fbm(vWP*1.9+5.),rw=.0035+.014*rCrk;float line=max(1.-smoothstep(rw*.45,rw,abs(rk-.5)),(1.-smoothstep(rw*.5,rw*1.1,abs(rj-.5)))*.4)*smoothstep(.12,.55,rCrk);
  line*=smoothstep(.40,.56,fbm(vWP*.33+3.)+.16*rCrk);diffuseColor.rgb*=1.-.78*line;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(${lum}),diffuseColor.rgb*.75,.4)*(.45+.8*rj),max(smoothstep(.42,.06,rEdge+(rj-.5)*.5)*.85,${lum[1] === '3' ? '.12' : '.04'}*rCrk));diffuseColor.rgb*=1.-.72*rSoot*(.6+.6*rj);}`;

/** Never part of a house. Every other material of look.js can be on one, also those a city brings along. */
export const WHOLE = new Set(['ground', 'water', 'leaf', 'tower', 'hi', 'uMetal', 'horde', 'eyes']);
let done = false;
/** Has to run before the first picture is drawn. day: which look is on. */
export function patchCity(day) {
  if (done) return; done = true; const lum = day ? '.36,.30,.225' : '.150,.140,.128';
  for (const k in M) { if (WHOLE.has(k)) continue; const m = M[k], old = m.onBeforeCompile, key = m.customProgramCacheKey, basic = m.isMeshBasicMaterial;
    m.onBeforeCompile = (sh, r) => { old.call(m, sh, r); if (!/varying vec3 vWP/.test(sh.fragmentShader)) return; Object.assign(sh.uniforms, U); const F = '#include <clipping_planes_fragment>\n', cut = `if(uRuin>.5&&ruinCut(vWP,${basic || !m.isMeshStandardMaterial ? 'vec3(0.,1.,0.)' : 'normalize(vWN)'}))discard;\n`;
      let f = sh.fragmentShader.replace('void main() {', PARS + '\nvoid main() {').replace(F, F + cut); const lit = '((1.-rOff)*(1.-smoothstep(.1,.42,rCrk)))';
      f = f.replace('#include <alphamap_fragment>', (basic ? `if(uRuin>.5)diffuseColor.rgb*=${lit};` : SHADE(lum)) + '\n#include <alphamap_fragment>'); if (!basic) f = f.replace('#include <lights_physical_fragment>', `if(uRuin>.5)totalEmissiveRadiance*=${lit};\n#include <lights_physical_fragment>`); sh.fragmentShader = f; };
    m.customProgramCacheKey = () => key.call(m) + 'ruin'; }
}
/** The same cut for what the sun and the moon see. */
export function shadowMaterial() {
  const m = new THREE.MeshDepthMaterial({ side: THREE.BackSide }); m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'varying vec3 vWP;' + PARS + '\nvoid main() {').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(uRuin>.5&&ruinCut(vWP,normalize(cross(dFdx(vWP),dFdy(vWP)))))discard;'); }; m.customProgramCacheKey = () => 'ruin-depth'; return m;
}
/** The dark see-through volume of houses that were cut open for the player (look.js, ghosts): only as high as the house still is. */
export function patchGhosts(mesh) { const m = mesh.material; Object.assign(m.uniforms, U); m.fragmentShader = m.fragmentShader.replace('void main(){', LOOK + `void main(){if(uRuin>.5){int id=rWho(vWP.xz);if(id>=0){vec4 h=texelFetch(tHouse,ivec2(0,id),0),k=rBay(rIn(h,vWP.xz),texelFetch(tHouse,ivec2(1,id),0),texelFetch(tHouse,ivec2(2,id),0),texelFetch(tHouse,ivec2(3,id),0));if(k.r<250.&&vWP.y>k.r*${(FLOOR / 16).toFixed(3)}+.6)discard;}}`); m.needsUpdate = true; }
