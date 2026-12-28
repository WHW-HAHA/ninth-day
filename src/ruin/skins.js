// Surfaces of what is broken. All of them go through surface() of look.js, so street lamps, fires, the lighthouse and the dust of the day light them exactly as they light the houses.
import * as THREE from 'three';
import { M, surface, look } from '../game/look.js';
import { FLOOR } from './rules.js';
import { RAG } from './cut.js';
import { tShape, tNoise, rubbleTexture } from './shapes.js';

const DAY = look.time === 'day', v3 = (n, d) => `vec3(${DAY ? d : n})`;
const CONC = v3('.200,.190,.178', '.335,.295,.235'), BRICK = v3('.175,.078,.052', '.335,.165,.10'), PLASTER = v3('.225,.205,.175', '.43,.365,.28'), IRON = v3('.060,.034,.024', '.16,.085,.05'), WOOD = v3('.120,.078,.046', '.31,.20,.12'), DARK = v3('.020,.020,.022', '.10,.078,.058');
export const HU = { tHeap: { value: null }, tRub: { value: null }, tShape: { value: tShape }, tNz: { value: tNoise } };
const HEAPV = `
uniform sampler2D tHeap;vec2 heapAt(vec2 p){return texture(tHeap,(p+320.)/640.).rg;}
uniform sampler2D tNz;float hn(vec2 i){return texelFetch(tNz,ivec2(mod(i,64.)),0).r;}
float hv(vec2 i){vec2 h=heapAt(i);return h.r-(1.-smoothstep(.2,1.5,h.g))*hn(i)*.95+(hn(i+17.)-.5)*.5*smoothstep(.3,1.2,h.g);}`;

/** surface() for geometry that works out its own place: decl and pos (a GLSL function vec3 place()) go into the vertex shader; own: also computes nrm, otherwise every triangle is flat. */
function own(opts, key, decl, frag, color, { xray = false, smooth = false, rough = '', shade = null } = {}) {
  const m = shade ? new THREE.MeshStandardMaterial({ ...opts, flatShading: !smooth }) : surface(new THREE.MeshStandardMaterial({ ...opts, flatShading: !smooth }), { color, rough }, { xray }), first = shade ?? m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { first(sh, r); Object.assign(sh.uniforms, HU); edit(sh, decl, smooth); let f = sh.fragmentShader; f = f.replace('#include <common>', '#include <common>\n' + frag);
    if (smooth) f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize((viewMatrix*vec4(vWN,0.)).xyz);').replace('varying vec3 vWN;', 'varying vec3 vWS;vec3 vWN;').replace('#include <clipping_planes_fragment>', 'vWN=normalize(vWS);\n#include <clipping_planes_fragment>');
    else f = f.replace('varying vec3 vWN;', 'vec3 vWN;').replace('#include <clipping_planes_fragment>', 'vWN=normalize(cross(dFdx(vWP),dFdy(vWP)));\n#include <clipping_planes_fragment>');
    sh.fragmentShader = shade ? color(f) : f; };
  m.customProgramCacheKey = () => 'ruin-' + key + DAY; m.name = 'ruin-' + key; return m;
}
function edit(sh, decl, smooth) {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + decl + (smooth ? '\nvarying vec3 vWS;' : '')).replace('#include <begin_vertex>', 'vec3 transformed=place();').replace('vec4 wq=vec4(position,1.);', 'vec4 wq=vec4(transformed,1.);');
  if (smooth) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=nrm();').replace('vWN=wn;', 'vWN=wn;vWS=nrm();');
}

/* ---------------- pieces, in the air and at rest ---------------- */
// a0: place, shape. a1: how it is turned. a2: width, height, thickness, kind (0 outer wall, 1 floor slab, 2 block, 3 window frame). a3: where it was in the house, which way it faced there (+8: lies on rubble, its height is counted from the top of that). a4: colour, a number of its own
export const PIECE = `attribute vec3 f;attribute vec4 a0,a1,a2,a3,a4;uniform sampler2D tShape;${HEAPV}
varying vec3 vRP,vRN,vLP;flat varying vec4 vCol;flat varying vec2 vKd;
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
vec4 rq(float o){return o<.5?vec4(0.,.70711,0.,.70711):o<1.5?vec4(0.,-.70711,0.,.70711):o<2.5?vec4(0.,0.,0.,1.):o<3.5?vec4(0.,1.,0.,0.):vec4(-.70711,0.,0.,.70711);}
float hs(float x){return fract(sin(x*91.7+a4.w*63.1)*4375.85);}
vec3 place(){int sh=int(a0.w+.5),i=int(min(position.x,9.)+.5);float kind=a2.w;vec3 l=vec3(0.);
  if(position.z<.5){if(kind<2.5){vec4 s=texelFetch(tShape,ivec2(i*2+int(position.y+.5),sh),0);l=position.x>9.5?vec3(0.,0.,(.5-position.y)*a2.z*.92):vec3(s.xy*a2.xy,(.5-position.y)*a2.z*s.z);}}
  else if(kind>2.5){float b=position.x,t=f.y-.5;vec2 A=b<.5?vec2(t,-.5):b<1.5?vec2(.5,t):b<2.5?vec2(t,.5):vec2(-.5,t);l=vec3(A*a2.xy+(mod(b,2.)<.5?vec2(0.,1.):vec2(1.,0.))*f.z*.065,(hs(b)-.5)*.05);}
  else if(kind>.5&&kind<1.5&&a2.x*a2.y>1.){vec2 s=texelFetch(tShape,ivec2(i*4+2,sh),0).xy*a2.xy,d=normalize(s);float n=.25+.75*hs(position.x);l=vec3(s*.94+d*n*f.y+vec2(-d.y,d.x)*f.z*.042,(hs(position.x+4.)-.5)*a2.z*.7+(hs(position.x+9.)-.6)*n*f.y*f.y);}
  float o=mod(a3.w,8.);vLP=l;vCol=a4;vKd=vec2(kind,f.x);vRP=a3.xyz+qr(rq(o),l);vRN=qr(rq(o),vec3(0.,0.,1.));vec3 w=a0.xyz+qr(a1,l);if(a3.w>7.5)w.y+=hv(floor(a0.xz+.5));return w;}`;
const CORE = `vec3 cq=vLP+vCol.w*vec3(17.,31.,23.);float cn=fbm(cq*1.6),cf=vn(cq*7.);
  bool brk=fract(vCol.w*7.)<.36;vec3 core=brk?${BRICK}*(.65+.7*cn)*(fract(cq.y*5.6+step(.5,fract(cq.x*1.3))*.5)<.16?1.45:1.):${CONC}*(.62+.75*cn)*(.80+.4*cf);`;
const pieceFrag = 'varying vec3 vRP,vRN,vLP;flat varying vec4 vCol;flat varying vec2 vKd;';
/** The houses' own facade shader, painted where the piece used to be: a wall that breaks keeps its windows, and nothing changes in the picture at the moment it lets go. */
function facadeSkin() {
  const base = M.facade, first = base.onBeforeCompile;
  return own({ roughness: 0.92, side: THREE.DoubleSide }, 'piece', PIECE, pieceFrag, f => {
    const a = '#include <color_fragment>\n', z = '#include <alphamap_fragment>', i = f.indexOf(a) + a.length, j = f.indexOf(z), paint = f.slice(i, j).replace(/\bvWP\b/g, 'vRP').replace(/\bvWN\b/g, 'vRN');
    f = f.slice(0, i) + `diffuseColor.rgb=vCol.rgb;if(vKd.y<.5&&vKd.x<.5){${paint}\n${CORE}diffuseColor.rgb=mix(diffuseColor.rgb*.92,core,smoothstep(.49,.55,cn+.05*cf)*.78*step(15.5,vCol.w));}else{${CORE}
      if(vKd.y>2.5)core=vKd.x>2.5?${WOOD}*(1.2+cn):${IRON}*(.7+.8*cf);else if(vKd.x<.5)core=vKd.y<1.5?mix(vCol.rgb*.66*(.55+.7*cn)*(.85+.3*cf),core,.6*smoothstep(.40,.56,cn+.06*cf)):core;else if(vKd.x<1.5){if(mod(vCol.w,16.)>7.5&&vKd.y<.5)core=vCol.rgb*(.62+.6*cn);else if(vKd.y<.5)core=mix(core,(fract(vCol.w*13.)<.5?${WOOD}*(.8+.7*cn)*(fract(vRP.x*3.1)<.1?.6:1.):${PLASTER}*(.6+.6*cn)),.8*smoothstep(.30,.42,cn));else if(!brk)core*=.92;else core=${CONC}*(.6+.8*cn);}
      else if(vKd.y<1.5&&fract(vCol.w*5.)<.5)core=vCol.rgb*(.6+.8*cn);diffuseColor.rgb=core;}\n` + f.slice(j);
    return f.replace('if(uRuin>.5&&ruinCut(vWP,normalize(vWN)))discard;', 'rCrk=.8;').replace('totalEmissiveRadiance+=fEm*vPow;', '').replace('if(uXr.w>0.&&', 'if(false&&');
  }, { shade: (sh, r) => first.call(base, sh, r) });
}

/* ---------------- rubble ---------------- */
const HEAP = `attribute vec2 c;${HEAPV}varying vec2 vH;
vec3 place(){vec2 p=c+position.xz;vH=vec2(heapAt(p).g,0.);return vec3(p.x,hv(p),p.y);}
vec3 nrm(){vec2 p=c+position.xz;return normalize(vec3(hv(p-vec2(1.,0.))-hv(p+vec2(1.,0.)),2.,hv(p-vec2(0.,1.))-hv(p+vec2(0.,1.))));}`;
const HEAPC = `vec2 hu=vWP.xz*.15,hw=mat2(.8,.6,-.6,.8)*vWP.xz*.47;vec4 h1=texture2D(tRub,hu),h2=texture2D(tRub,hw);vWN=normalize(vWN+vec3((h1.r-.5)*1.7+(h2.r-.5)*1.3,0.,(h1.g-.5)*1.7+(h2.g-.5)*1.3));
  float big=texture2D(tRub,vWP.xz*.013).a,gap=smoothstep(.0,.42,h1.b)*mix(.62,1.,smoothstep(.0,.3,h2.b));vec3 st=mix(${CONC},${PLASTER},step(.62,h1.a));st=mix(st,${BRICK},step(h1.a+(.5-big)*1.6,.30));st*=.55+.75*h2.a;diffuseColor.rgb=mix(${DARK},st,gap)*(.75+.5*big);`;
const LITTER = `attribute vec4 e,c;${HEAPV}varying vec3 vLP;flat varying vec2 vS;
void put(inout vec3 o_){float r=floor(c.z*4.)*1.5708,s=sin(r),k=cos(r);mat2 m=mat2(k,s,-s,k);vec2 g=e.xy;if(c.w<.5)g.x=-g.x;vec2 at=floor(c.xy+m*g*.96+.5);vec2 h=heapAt(at);float on=smoothstep(e.z,e.z+.45,h.g),g0=hv(at),z=.72+.5*fract(c.w*17.+e.x*3.);vS=vec2(e.w,fract(c.z*9.+e.x*1.7+e.y));vLP=position;if(on<=0.||g0<.02)return;
  vec2 q=m*position.xz*z;o_=vec3(at.x+q.x,g0+position.y*z-(1.-on)*1.1,at.y+q.y);}
vec3 place(){vec3 r=vec3(0.,-40.,0.);put(r);return r;}`;
const LITTERC = `vec3 lq=vLP*1.7+vS.y*37.;float ln=fbm(lq),lf=vn(lq*5.);vec3 lc=vS.x<.5?${CONC}*(.6+.8*ln):vS.x<1.5?${BRICK}*(.6+.9*ln)*(fract(vLP.y*6.)<.14?1.35:1.):vS.x<2.5?${PLASTER}*(.6+.7*ln):vS.x<3.5?${IRON}:${WOOD}*(.7+ln);diffuseColor.rgb=lc*(.72+.5*vS.y)*(.8+.4*lf);`;

/* ---------------- rooms behind a broken wall ---------------- */
// i0: middle of the bay and height of its floor; i0.w: a number of its own. i1: width, depth, flags. Flags: 1, 2, 4, 8 open side (+x, -x, +z, -z); 16.. a wall on that side; 256.. that wall is an outer one; 4096 nothing above it; 8192 floor slab only
const ROOM = `attribute vec4 q,i0;attribute vec3 i1;${RAG}varying vec3 vL;flat varying vec4 vI;flat varying vec4 vP;varying float vE;
void put(inout vec3 o_){int part=int(q.x+.5),sd=int(q.y+.5),e=int(q.w+.5),m=int(i1.z+.5);vec2 S=i1.xy*.5;bool top=(m&4096)!=0,bare=(m&8192)!=0;vI=vec4(i1,i0.w);vP=vec4(q.x,q.y,0.,0.);vE=0.;
  vec2 d=sd==0?vec2(1.,0.):sd==1?vec2(-1.,0.):sd==2?vec2(0.,1.):vec2(0.,-1.),t=sd<2?vec2(0.,1.):vec2(1.,0.);float dep=sd<2?S.x:S.y,len=sd<2?i1.y:i1.x,u=min(q.z*.75,len)-len*.5,line=dot(i0.xz+d*dep,abs(d)),along=dot(i0.xz,t)+u;vec3 l=vec3(0.);
  if(part==0){if(e==2){l=vec3(0.,.02,0.);}else{vec2 g=d*dep+t*u;if((m>>sd&1)!=0){float j=rl(along*1.15,line+i0.y)*1.25-.45+(e==1?-.12:0.);g+=d*j;vE=1.;}else g-=d*((m>>(sd+8)&1)!=0?.24:.04);l=vec3(g.x,e==1?-.34:.02,g.y);}}
  else if(bare)return;
  else if(part==1){if((m>>(sd+4)&1)==0)return;bool o=(m>>(sd+8)&1)!=0;if(top&&!o)return;float h=top?rag(along,line):2.9;float in0=o?.30:.09;if(e==2&&!top)e=1;l=vec3(0.,e==0?0.:h,0.);l.xz=d*(dep-(e==2?.0:in0))+t*u;vP.z=float(e);}
  else if(part==2){float r=rh(vec2(i0.w*77.,q.y*3.+i0.y));if(r<.22)return;float L=sd==0?i1.x:i1.y,W=sd==0?i1.y:i1.x,uu=min(q.z*.75,L)-L*.5,off=(floor(r*7.)/7.-.5)*(W-3.);float h=top?rag(uu+i0.x+i0.z,off+L+i0.y)*.8:2.9;if(!top&&fract(r*9.)<.7&&int(q.z+.5)>2&&int(q.z+.5)<5)h=.02;
    int M0=sd==0?0:2;if(!top){if((m>>M0&1)!=0)uu=min(uu,L*.5-.3-1.6*r1(floor(i0.y),off));if((m>>(M0+1)&1)!=0)uu=max(uu,-L*.5+.3+1.6*r1(floor(i0.y)+3.,off));}
    uu=clamp(uu,.26-L*.5,L*.5-.26);float w=e==0||e==1?.08:-.08;l=sd==0?vec3(uu,(e==0||e==3)?0.:h,off+w):vec3(off+w,(e==0||e==3)?0.:h,uu);vP.z=e==2?2.:1.;if(q.z>11.5&&q.z*.75>L+.8)l.y=0.;}
  else if(part==3){if((m>>sd&1)==0)return;float n=rh(vec2(q.z*5.+i0.x,i0.z+q.y*9.+i0.y));if(n<.18)return;float U=(q.z+.5)/7.*len-len*.5+(n-.5)*.5,al=dot(i0.xz,t)+U,j=rl(al*1.15,line+i0.y)*1.25-.5,k=float(e/2)*.5,o=(.35+1.05*n)*k;vec2 g=d*(dep+j+o)+t*(U+(float(e%2)-.5)*.085+(fract(n*7.)-.5)*k*.5);l=vec3(g.x,-.16-(fract(n*13.)-.42)*1.3*k*k,g.y);}
  else if(part==4){vec2 g=vec2((sd&1)==0?1.:-1.,(sd&2)==0?1.:-1.);float n=rh(vec2(i0.x+g.x*3.,i0.z+g.y*5.));float h=top?.25+1.9*n*n:2.9;l=vec3(g.x*(S.x-.32),0.,g.y*(S.y-.32))+position*vec3(.42,h,.42);}
  else{float n=rh(vec2(i0.x+q.y*13.,i0.z+i0.y*3.)),o=rh(vec2(i0.z+q.y*7.,i0.x+i0.y));if(n<.3)return;vec3 z=o<.35?vec3(1.9,.5,1.1):o<.6?vec3(1.1,1.75,.5):o<.8?vec3(1.3,.75,.8):vec3(.6,.8,.6);if(n>.65)z=z.zyx;l=position*z+vec3((fract(n*17.)-.5)*(i1.x-2.6),.02,(fract(o*23.)-.5)*(i1.y-2.6));vP.z=o;}
  vL=l;o_=i0.xyz+l;}
vec3 place(){vec3 r=i0.xyz-vec3(0.,40.,0.);put(r);return r;}`;
const ROOMC = `int rm=int(vI.z+.5);vec2 rs=vI.xy*.5;bool rt=(rm&4096)!=0;float rd=rt?0.:9.;if((rm&1)!=0)rd=min(rd,rs.x-vL.x);if((rm&2)!=0)rd=min(rd,rs.x+vL.x);if((rm&4)!=0)rd=min(rd,rs.y-vL.z);if((rm&8)!=0)rd=min(rd,rs.y+vL.z);rd=max(rd,0.);
  float rn=fbm(vWP*1.1),rf=vn(vWP*6.);float hue=h31(vec3(floor(vI.w*991.),vP.y+step(0.,vL.x)*3.,step(0.,vL.z)));vec3 paint=${DAY ? 'hue<.3?vec3(.47,.50,.41):hue<.55?vec3(.55,.43,.30):hue<.8?vec3(.40,.47,.49):vec3(.56,.38,.32)' : 'hue<.3?vec3(.20,.225,.175):hue<.55?vec3(.27,.215,.135):hue<.8?vec3(.15,.20,.225):vec3(.27,.155,.125)'};
  vec3 cc=${CONC}*(.62+.7*rn)*(.8+.4*rf),rc=cc;int pt=int(vP.x+.5);bool flatUp=vWN.y>.6;
  if(pt==0){if(flatUp){vec3 fl=vI.w<.5?${WOOD}*(.8+.7*rn)*(fract(vWP.x*2.6)<.08?.55:1.):${PLASTER}*(.62+.5*rn)*((fract(vWP.x*1.7)<.05||fract(vWP.z*1.7)<.05)?.7:1.);rc=mix(cc,fl,smoothstep(.35,.95,rd+(rn-.5)*1.2+(rt?.75:0.)));if(rt)rc=mix(rc,cc*.9,smoothstep(.44,.62,rn+.1*rf));}else rc=cc*1.18;}
  else if(pt==1||pt==2){if(vP.z>1.5||flatUp)rc=(vI.w<.4?${BRICK}*1.25:${CONC}*1.25)*(.7+.6*rn);else{rc=paint*(.62+.6*rn);rc*=vL.y<.95?.72:1.;rc=mix(rc,vI.w<.4?${BRICK}*(.7+.6*rf):cc,smoothstep(.60,.68,fbm(vWP*.8+7.)));
    if(pt==1&&(rm>>(int(vP.y+.5)+8)&1)!=0){float U=vP.y<1.5?vWP.z:vWP.x,fx=abs(fract(U/3.)*3.-1.5),fy=abs(vL.y-1.84);if(fx<.66&&fy<.86)rc=fx>.58||fy>.78||fx<.03?${WOOD}*1.3:${DARK}*1.6;}}}
  else if(pt==3)rc=${IRON}*(.8+.8*rf);else if(pt==4)rc=cc*1.1;else rc=(vP.z<.35?paint.brg:${WOOD})*(.7+.7*rn);
  diffuseColor.rgb=rc*(rt?1.:mix(.10,1.,exp(-rd*.55)))*(vL.y>0.||rt?mix(.72,1.,smoothstep(0.,.5,vL.y+step(.6,vWN.y)*.5)):1.);`;

export function createSkins() {
  HU.tRub.value = rubbleTexture(); const two = { side: THREE.DoubleSide };
  return {
    piece: facadeSkin(),
    heap: own({ roughness: 0.95 }, 'heap', HEAP, 'uniform sampler2D tRub;varying vec2 vH;', HEAPC, { smooth: true, rough: DAY ? '' : 'roughnessFactor*=.62+.5*texture2D(tRub,vWP.xz*.11).a;' }),
    litter: own({ roughness: 0.92, ...two }, 'litter', LITTER, 'varying vec3 vLP;flat varying vec2 vS;', LITTERC, { rough: DAY ? '' : 'roughnessFactor*=.62+.5*fbm(vWP*1.3);' }),
    room: own({ roughness: 0.94, ...two }, 'room', ROOM, 'varying vec3 vL;flat varying vec4 vI;flat varying vec4 vP;varying float vE;', ROOMC, { xray: true }),
  };
}
/** What the pieces look like to the sun: place only. */
export const pieceShadow = () => new THREE.ShaderMaterial({ uniforms: HU, side: THREE.DoubleSide, colorWrite: false, vertexShader: PIECE + 'void main(){gl_Position=projectionMatrix*viewMatrix*vec4(place(),1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(1.);}' });
