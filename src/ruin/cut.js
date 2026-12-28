// Leaves out the parts of the city mesh that have come down. The mesh is not touched: a 136 x 136 texture (one texel for 3 x 3 m) says how many floors stand, and every material a house is made of asks it.
// While nothing is damaged the question is one comparison with a uniform, and the picture is the one without this file.
import * as THREE from 'three';
import { M } from '../game/look.js';
import { bays, houses, FLOOR } from './rules.js';

const S = 136, HALF = 204, STEP = 3;
const data = new Uint8Array(S * S * 4), tex = new THREE.DataTexture(data, S, S); tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;
/** r: sixteenths of a floor still standing, 255 whole. g: floor + 1 of a hole, side in the upper half. b: cracks. a: 1..: where the house is from here (4 = this texel is in it), +16 its house is damaged, +32 belongs to a house. */
export const U = { tRuin: { value: tex }, uRuin: { value: 0 } };
const texels = bays.map(() => []), at = (x, z) => ((z + HALF) / STEP | 0) * S + ((x + HALF) / STEP | 0);
for (const b of bays) for (let z = b.z0 - STEP; z < b.z1 + STEP; z += STEP) for (let x = b.x0 - STEP; x < b.x1 + STEP; x += STEP) {
  const dx = x < b.x0 ? 1 : x >= b.x1 ? -1 : 0, dz = z < b.z0 ? 1 : z >= b.z1 ? -1 : 0, h = houses[b.house].b, out = x < h.x0 || x >= h.x1 || z < h.z0 || z >= h.z1; if ((dx || dz) && !out) continue;
  const t = at(x + 1.5, z + 1.5); if ((dx || dz) && data[t * 4 + 3] && dx && dz) continue; data[t * 4] = 255; data[t * 4 + 3] = (dx + 1) + (dz + 1) * 3 | 32; texels[b.id].push(t, dx || dz ? -1 : (x - b.x0) / STEP, (z - b.z0) / STEP);
}
/** Tells the shaders about one bay. hole, spot: as in rules.js. crack: 0..1. harmed: something of its house is broken. */
export function setBay(i, left, hole, spot, crack, harmed) {
  const b = bays[i], v = left >= b.floors ? 255 : left * 16 | 0, side = hole >> 4, c = Math.min(255, crack * 255 | 0);
  const T = texels[i], nx = (b.x1 - b.x0) / STEP, nz = (b.z1 - b.z0) / STEP; for (let k = 0; k < T.length; k += 3) { const o = T[k] * 4, u = T[k + 1], w = T[k + 2]; data[o] = v; data[o + 1] = hole && u >= 0 && (side < 2 ? w === spot && u === (side ? 0 : nx - 1) : u === spot && w === (side === 3 ? 0 : nz - 1)) ? hole : 0; data[o + 2] = c; data[o + 3] = data[o + 3] & 47 | (harmed ? 16 : 0); }
  tex.needsUpdate = true;
}

/** Shared by the city, the rooms behind it and the rims of broken walls, so that they fit together: how high a wall is left standing at a place along it. */
export const RAG = `
float rh(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float r1(float i,float w){float h=rh(vec2(i+311.,w*7.+97.));return h*h*h*2.1+.12;}
float rag(float u,float line){float a=u/.75,i=floor(a+.001),w=floor(line/3.+.5);return mix(r1(i,w),r1(i+1.,w),a-i);}
float rl(float u,float w){float i=floor(u);return mix(rh(vec2(i+17.,w)),rh(vec2(i+18.,w)),smoothstep(0.,1.,u-i));}`;
const PARS = `
uniform sampler2D tRuin;uniform float uRuin;float rCrk=0.,rEdge=9.,rSoot=0.;${RAG}
vec4 rT(vec2 p){return texelFetch(tRuin,ivec2(clamp((p+204.)/3.,0.,135.)),0)*255.;}
bool ruinCut(vec3 w,vec3 n){
  bool up=abs(n.y)>.5,xw=abs(n.x)>abs(n.z);vec2 p=w.xz-(up?vec2(0.):n.xz*.3);vec4 t=rT(p);int a=int(t.a+.5);if((a&16)==0)return false;int d=a&15;
  if(d!=4){vec2 f=fract((p+204.)/3.)*3.;int ex=d%3-1,ez=d/3-1;float gx=ex>0?3.-f.x:ex<0?f.x:0.,gz=ez>0?3.-f.y:ez<0?f.y:0.;if(max(gx,gz)>2.)return false;}
  rCrk=t.b/255.;int g=int(t.g+.5);
  if(g>0&&!up){int s=g>>4;if(s==(xw?(n.x>0.?0:1):(n.z>0.?2:3))){float al=xw?w.z:w.x,du=al-(floor(al/3.)*3.+1.5),dv=w.y-(float((g&15)-1)*${FLOOR.toFixed(1)}+1.55),an=atan(dv,du);float r=length(vec2(du/1.32,dv/1.45))+(rl(an*3.2+9.,al-du)-.5)*.42;if(r<.9)return true;rSoot=1.-smoothstep(.9,1.75,r);rEdge=(r-.9)*1.6;}}
  float s=(rl(w.y*1.4,floor((xw?w.x:w.z)/3.+.5))-.45)*1.7;vec2 q=p;if(up)q+=vec2(rl(w.z*1.3,3.)-.5,rl(w.x*1.3,5.)-.5)*.9;else if(xw)q.y+=s;else q.x+=s;
  vec4 k=rT(q);if((int(k.a+.5)&32)==0)k=t;if(k.r>250.)return false;float f=k.r*${(FLOOR / 16).toFixed(3)},top=up?f-.02:f+rag(xw?w.z:w.x,xw?w.x:w.z);if(w.y>top)return true;if(!up)rEdge=min(rEdge,top-w.y);return false;}`;
const SHADE = lum => `if(uRuin>.5&&rCrk+rSoot>0.){float rk=fbm(vWP*vec3(.62,.38,.62)+21.),rj=fbm(vWP*1.9+5.),rw=.0035+.014*rCrk;float line=max(1.-smoothstep(rw*.45,rw,abs(rk-.5)),(1.-smoothstep(rw*.5,rw*1.1,abs(rj-.5)))*.4)*smoothstep(.12,.55,rCrk);
  line*=smoothstep(.40,.56,fbm(vWP*.33+3.)+.16*rCrk);diffuseColor.rgb*=1.-.78*line;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${lum})*(.55+.9*rj),max(smoothstep(.42,.06,rEdge+(rj-.5)*.5)*.85,${lum[1] === '4' ? '.16' : '.04'}*rCrk));diffuseColor.rgb*=1.-.72*rSoot*(.6+.6*rj);}`;

let done = false;
/** Has to run before the first picture is drawn. day: which look is on. */
export function patchCity(day) {
  if (done) return; done = true; const lum = day ? '.47,.40,.31' : '.21,.195,.18';
  for (const k of ['wall', 'facade', 'metal', 'soft', 'cloth', 'glass', 'glow']) { const m = M[k], old = m.onBeforeCompile, key = m.customProgramCacheKey, basic = m.isMeshBasicMaterial;
    m.onBeforeCompile = (sh, r) => { old.call(m, sh, r); Object.assign(sh.uniforms, U); const F = '#include <clipping_planes_fragment>\n', cut = `if(uRuin>.5&&ruinCut(vWP,${basic ? 'vec3(0.,1.,0.)' : 'normalize(vWN)'}))discard;\n`;
      let f = sh.fragmentShader.replace('void main() {', PARS + '\nvoid main() {').replace(F, F + cut); const lit = '(1.-smoothstep(.1,.42,rCrk))';
      f = f.replace('#include <alphamap_fragment>', (basic ? `if(uRuin>.5)diffuseColor.rgb*=${lit};` : SHADE(lum)) + '\n#include <alphamap_fragment>'); if (!basic) f = f.replace('#include <lights_physical_fragment>', `if(uRuin>.5)totalEmissiveRadiance*=${lit};\n#include <lights_physical_fragment>`); sh.fragmentShader = f; };
    m.customProgramCacheKey = () => key.call(m) + 'ruin'; }
}
/** The same cut for what the sun and the moon see. */
export function shadowMaterial() {
  const m = new THREE.MeshDepthMaterial({ side: THREE.BackSide }); m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=(modelMatrix*vec4(position,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'varying vec3 vWP;' + PARS + '\nvoid main() {').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(uRuin>.5&&ruinCut(vWP,normalize(cross(dFdx(vWP),dFdy(vWP)))))discard;'); }; m.customProgramCacheKey = () => 'ruin-depth'; return m;
}
/** The dark see-through volume of houses that were cut open for the player (look.js, ghosts): only as high as the house still is. */
export function patchGhosts(mesh) { const m = mesh.material; Object.assign(m.uniforms, U); m.fragmentShader = m.fragmentShader.replace('void main(){', `uniform sampler2D tRuin;uniform float uRuin;void main(){if(uRuin>.5){vec4 k=texelFetch(tRuin,ivec2(clamp((vWP.xz+204.)/3.,0.,135.)),0)*255.;if(k.r<250.&&vWP.y>k.r*${(FLOOR / 16).toFixed(3)}+.6)discard;}`); m.needsUpdate = true; }
