// Surfaces of what is broken. All of them go through surface() of look.js, so street lamps, fires, the lighthouse and the dust of the day light them exactly as they light the houses.
import * as THREE from 'three';
import { M, PANES, surface, look } from '../game/look.js';
import { layout } from '../shared/layout.js';
import { FLOOR } from './rules.js';
import { RAG, U } from './cut.js';
import { tShape, tNoise, rubbleTexture } from './shapes.js';
import { BURN, EMBER } from './ash.js';

const HF = layout.grid.n * 2, DAY = look.time === 'day', v3 = (n, d) => `vec3(${DAY ? d : n})`;
// What has come down is ash (STYLE.md 0.5): charcoal grey and burnt black, in clean blocks, each one plain colour, big ones with a breath of the colour of their house. The house that still stands beside it stays clean. A piece turns to ash while it falls, so nothing jumps when it lets go.
const CONC = v3('.090,.096,.102', '.098,.105,.116'), BRICK = v3('.115,.044,.030', '.125,.046,.030'), PLASTER = v3('.112,.117,.122', '.135,.140,.149'), IRON = v3('.050,.028,.020', '.13,.068,.04'), WOOD = v3('.100,.064,.038', '.25,.16,.095'), DARK = v3('.004,.006,.010', '.014,.018,.028');
export const HU = { tHeap: { value: null }, tRub: { value: null }, tShape: { value: tShape }, tNz: { value: tNoise }, tMat: { value: null }, tHouse: U.tHouse, uBurn: BURN };       // tMat: per cell the colour of the walls that lie there (square root), and the share of brick
const HN = 'uniform sampler2D tNz;float hn(vec2 i){return texelFetch(tNz,ivec2(mod(i,64.)),0).r;}', GLOW = HN + EMBER;
const HEAPV = `
uniform sampler2D tHeap;vec2 heapAt(vec2 p){return texture(tHeap,(p+${HF}.)/${HF * 2}.).rg;}
uniform sampler2D tMat;${HN}
float hv(vec2 i){vec2 h=heapAt(i);return h.r-(1.-smoothstep(.2,1.5,h.g))*hn(i)*.95+(hn(i+17.)-.5)*.5*smoothstep(.3,1.2,h.g);}`;

/** surface() for geometry that works out its own place: decl and pos (a GLSL function vec3 place()) go into the vertex shader; own: also computes nrm, otherwise every triangle is flat. */
function own(opts, key, decl, frag, color, { xray = false, smooth = false, rough = '', shade = null } = {}) {
  const m = shade ? new THREE.MeshStandardMaterial({ ...opts, flatShading: !smooth }) : surface(new THREE.MeshStandardMaterial({ ...opts, flatShading: !smooth }), { color, rough }, { xray }), first = shade ?? m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { first(sh, r); Object.assign(sh.uniforms, HU); edit(sh, decl, smooth); if (xray) sh.vertexShader = gone(sh.vertexShader); let f = sh.fragmentShader; f = f.replace('#include <common>', '#include <common>\n' + frag);
    if (smooth) f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize((viewMatrix*vec4(vWN,0.)).xyz);').replace('varying vec3 vWN;', 'varying vec3 vWS;vec3 vWN;').replace('#include <clipping_planes_fragment>', 'vWN=normalize(vWS);\n#include <clipping_planes_fragment>');
    else f = f.replace('varying vec3 vWN;', 'vec3 vWN;').replace('#include <clipping_planes_fragment>', 'vWN=normalize(cross(dFdx(vWP),dFdy(vWP)));\n#include <clipping_planes_fragment>');
    sh.fragmentShader = shade ? color(f) : f; };
  m.customProgramCacheKey = () => 'ruin-' + key + DAY; m.name = 'ruin-' + key; return m;
}
/** The rooms behind the broken walls of a house that is glass now (game/glass-pass.js): out of the picture with the house. */
const gone = v => v.replace('#include <common>', '#include <common>\nuniform vec4 uPaneA[' + PANES + '],uPaneB[' + PANES + '];').replace('#include <project_vertex>', '#include <project_vertex>\nfor(int i=0;i<' + PANES + ';i++)if(uPaneB[i].z>0.){vec2 pd=vWP.xz-uPaneA[i].xy;vec4 pf=uPaneA[i];if(abs(pd.x*pf.w-pd.y*pf.z)<uPaneB[i].x+1.6&&abs(pd.x*pf.z+pd.y*pf.w)<uPaneB[i].y+1.6)gl_Position=vec4(2.,2.,2.,1.);}');
function edit(sh, decl, smooth) {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + decl + (smooth ? '\nvarying vec3 vWS;' : '')).replace('#include <begin_vertex>', 'vec3 transformed=place();').replace('vec4 wq=vec4(position,1.);', 'vec4 wq=vec4(transformed,1.);');
  if (smooth) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=nrm();').replace('vWN=wn;', 'vWN=wn;vWS=nrm();');
}

/* ---------------- pieces, in the air and at rest ---------------- */
// a0: place, shape. a1: how it is turned. a2: width, height, thickness, kind (0 outer wall, 1 floor slab, 2 block, 3 window frame). a3: where it was in the house, which way it faced there (+8: lies on rubble, its height is counted from the top of that). a4: colour, a number of its own
export const PIECE = `attribute vec3 f;attribute vec4 a0,a1,a2,a3,a4;uniform sampler2D tShape;${HEAPV}
varying vec3 vRP,vRN,vLP;varying float vEd,vUp,vAsh;flat varying vec4 vCol;flat varying vec3 vKd;
vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
vec4 rq(float o){return o<.5?vec4(0.,.70711,0.,.70711):o<1.5?vec4(0.,-.70711,0.,.70711):o<2.5?vec4(0.,0.,0.,1.):o<3.5?vec4(0.,1.,0.,0.):vec4(-.70711,0.,0.,.70711);}
float hs(float x){return fract(sin(x*91.7+a4.w*63.1)*4375.85);}
vec3 place(){int sh=int(a0.w+.5),i=int(min(position.x,9.)+.5);float kind=mod(a2.w,4.),fc=position.y<1.5?position.y:dot(qr(a1,vec3(0.,0.,1.)),cameraPosition-a0.xyz)>0.?0.:1.;vec3 l=vec3(0.);vEd=position.z<.5&&position.x<9.5?1.:0.;
  if(position.z<.5){if(kind<2.5){vec4 s=texelFetch(tShape,ivec2(i*2+int(fc+.5),sh),0);l=position.x>9.5?vec3(0.,0.,(.5-fc)*a2.z*.92):vec3(s.xy*a2.xy,(.5-fc)*a2.z*s.z);}}
  else if(kind>2.5){float b=position.x,t=f.y-.5;vec2 A=b<.5?vec2(t,-.5):b<1.5?vec2(.5,t):b<2.5?vec2(t,.5):vec2(-.5,t);l=vec3(A*a2.xy+(mod(b,2.)<.5?vec2(0.,1.):vec2(1.,0.))*f.z*.065,(hs(b)-.5)*.05);}
  else if(kind>.5&&kind<1.5&&a2.x*a2.y>4.){vec2 s=texelFetch(tShape,ivec2(i*4+2,sh),0).xy*a2.xy,d=normalize(s);float n=.25+.75*hs(position.x);l=vec3(s*.94+d*n*f.y+vec2(-d.y,d.x)*f.z*.042,(hs(position.x+4.)-.5)*a2.z*.7+(hs(position.x+9.)-.6)*n*f.y*f.y);}
  float o=mod(a3.w,8.);vLP=l;vCol=a4;vKd=vec3(kind,position.y<1.5?f.x:fc,floor(a2.w*.25)/8.);vRP=a3.xyz+qr(rq(o),l);vRN=qr(rq(o),vec3(0.,0.,1.));vec3 w=a0.xyz+qr(a1,l);vAsh=a3.w>7.5||a4.w>15.5?1.:.98*smoothstep(1.,9.,a3.y-a0.y);vUp=a3.w>7.5?smoothstep(-.5,1.1,w.y):1.;if(a3.w>7.5)w.y+=hv(floor(a0.xz+.5));return w;}`;
const CORE = `vec3 cq=vLP+vCol.w*vec3(17.,31.,23.);float cn=fbm(cq*1.6),cf=vn(cq*7.);
  bool brk=fract(vCol.w*7.)<vKd.z;vec3 core=brk?${BRICK}*(.86+.28*cn)*(fract(cq.y*5.6+step(.5,fract(cq.x*1.3))*.5)<.16?1.3:1.):mix(${CONC},vCol.rgb*.62,.18)*(.88+.24*cn)*(.94+.12*cf);
  float ao=vKd.y>1.5&&vKd.y<2.5?.50+.34*smoothstep(-.5,.5,vLP.z*3.):1.;core*=ao;`;
// The broken rim of a slab is paler than its face: that line is what tells one piece from the next where only the moon gets to
const CHIP = `if(vKd.x<2.5&&vKd.y<2.5&&vCol.w>15.5){float cp=vn(vLP*6.+vCol.w*31.),rim=(vKd.y<1.5?smoothstep(.90,.975,vEd+.06*(cp-.5)):${DAY ? '.3' : '.55'})*(.5+cp);diffuseColor.rgb*=1.+${DAY ? '.22' : '1.0'}*rim;${DAY ? '' : 'totalEmissiveRadiance+=vec3(.0058,.0126,.0190)*rim;'}}`;      // by night about as much as the ledges of the roofs show
const pieceFrag = GLOW + 'varying vec3 vRP,vRN,vLP;varying float vEd,vUp,vAsh;flat varying vec4 vCol;flat varying vec3 vKd;';
/** The houses' own facade shader, painted where the piece used to be: a wall that breaks keeps its windows, and nothing changes in the picture at the moment it lets go. */
function facadeSkin() {
  const base = layout.free ? M.wall : M.facade, first = base.onBeforeCompile;
  return own({ roughness: 0.92, side: THREE.DoubleSide }, 'piece', PIECE, pieceFrag, f => {
    const a = '#include <color_fragment>\n', z = '#include <alphamap_fragment>', i = f.indexOf(a) + a.length, j = f.indexOf(z), paint = f.slice(i, j).replace(/\bvWP\b/g, 'vRP').replace(/\bvWN\b/g, 'vRN');
    f = f.slice(0, i) + `diffuseColor.rgb=vCol.rgb;if(vKd.y<.5&&vKd.x<.5){${paint}\n${CORE}diffuseColor.rgb*=.92;}else{${CORE}
      if(vKd.y>2.5)core=vKd.x>2.5?${WOOD}*(1.2+cn):${IRON}*(.7+.8*cf);else if(vKd.x<.5)core=vKd.y<1.5?vCol.rgb*.70*(.88+.24*cn):core;else if(vKd.x<1.5){if(mod(vCol.w,16.)>7.5&&vKd.y<.5)core=vCol.rgb*(.80+.24*cn);else if(vKd.y<.5)core=mix(${PLASTER},vCol.rgb*.5,.35)*(.90+.2*cn);else core=${CONC}*(.88+.24*cn);}
      else if(vKd.y<1.5&&fract(vCol.w*5.)<.5)core=vCol.rgb*(.82+.3*cn);diffuseColor.rgb=core;}diffuseColor.rgb*=(.72+.40*fract(vCol.w*11.3))*mix(vec3(.30,.34,.44),vec3(1.),vUp);{float ag=dot(diffuseColor.rgb,vec3(.3,.59,.11)),big=smoothstep(.4,1.7,length(vLP.xy)/max(vEd,.05)),up=smoothstep(.55,.9,vWN.y);vec3 as=mix(diffuseColor.rgb,ag*vec3(${DAY ? '.84,.87,.92' : '.80,.83,.88'}),mix(.75,.35,big)*mix(.5,1.,up))*${DAY ? '.8' : '.7'}/(1.+1.2*ag);as*=fract(vCol.w*23.7)<.30?.6:mix(1.,.75,smoothstep(.52,.66,fbm(vLP*.35+vCol.w*vec3(17.,31.,23.))));diffuseColor.rgb=mix(diffuseColor.rgb,as,vAsh);totalEmissiveRadiance+=ember(vWP.xz)*step(.99,vAsh)*max(.35*smoothstep(.75,.2,vUp),max(.6*step(vKd.x,2.5)*smoothstep(.93,.985,vEd),1.-smoothstep(.012,.045,abs(fbm(vWP*.85)-.5))))*vec3(${DAY ? '1.15,.17,.02' : '1.6,.20,.015'});}${CHIP}\n` + f.slice(j);
    return f.replace('if(uRuin>.5&&ruinCut(vWP,normalize(vWN)))discard;', 'rCrk=.8;').replace('totalEmissiveRadiance+=fEm*vPow;', '').replace('if(uRuin>.5)totalEmissiveRadiance*=', 'if(false)totalEmissiveRadiance*=').replace('if(uXr.w>0.&&', 'if(false&&');
  }, { shade: (sh, r) => first.call(base, sh, r) });
}

/* ---------------- rubble ---------------- */
const HEAP = `attribute vec2 c;${HEAPV}varying float vH;varying vec4 vMt;
vec3 place(){vec2 p=c+position.xz;vH=heapAt(p).g;vMt=texture(tMat,(p+${HF}.)/${HF * 2}.);return vec3(p.x,hv(p),p.y);}
vec3 nrm(){vec2 p=c+position.xz;return normalize(vec3(hv(p-vec2(1.,0.))-hv(p+vec2(1.,0.)),2.,hv(p-vec2(0.,1.))-hv(p+vec2(0.,1.))));}`;
const HEAPC = `vec2 hu=vWP.xz*.082,hw=mat2(.8,.6,-.6,.8)*vWP.xz*.21;vec4 h1=texture2D(tRub,hu),h2=texture2D(tRub,hw);vWN=normalize(vWN+vec3((h1.r-.5)*1.7+(h2.r-.5)*1.3,0.,(h1.g-.5)*1.7+(h2.g-.5)*1.3));
  float big=texture2D(tRub,vWP.xz*.013).a,lit=mix(.58,1.,h1.b);vec3 wl=vMt.rgb*vMt.rgb;wl/=1.+2.*wl.g;
  vec3 st=mix(mix(${CONC},wl*.7,.5),wl*.92,step(.64,h1.a));st=mix(st,mix(${BRICK},wl*.7,.35),step(h1.a+(.5-big)*.7,vMt.a*.86));st*=(.92+.08*floor(h1.a*2.999))*(.93+.14*h2.a)*.806*lit;
  float foot=1.-smoothstep(.05,.55,vH);diffuseColor.rgb=st*(.72+.55*big);diffuseColor.rgb=mix(diffuseColor.rgb,${PLASTER}*(.5+.5*h2.a),foot*.55*lit);float bn=smoothstep(.55,.75,texture2D(tRub,vWP.xz*.021+.37).a);diffuseColor.rgb*=mix(1.,.45,bn);diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(.3,.59,.11))*vec3(.80,.88,1.),.35)*${DAY ? '.72' : '.85'};totalEmissiveRadiance+=ember(vWP.xz)*smoothstep(.50,.66,vn(vec3(vWP.xz*1.4,5.)))*mix(1.,.45,h1.b)*step(.3,vH)*vec3(${DAY ? '1.15,.17,.02' : '1.6,.20,.015'});`;
const LITTER = `attribute vec4 e,c;${HEAPV}varying vec3 vLP;flat varying vec2 vS;flat varying vec4 vMt;
void put(inout vec3 o_){vMt=vec4(.4,.4,.4,.3);float r=floor(c.z*4.)*1.5708,s=sin(r),k=cos(r);mat2 m=mat2(k,s,-s,k);vec2 g=e.xy;if(c.w<.5)g.x=-g.x;vec2 at=floor(c.xy+m*g*.96+.5);vec2 h=heapAt(at);vMt=texture(tMat,(at+${HF}.)/${HF * 2}.);float on=smoothstep(e.z,e.z+.45,h.g),g0=hv(at),z=.72+.5*fract(c.w*17.+e.x*3.);vS=vec2(e.w,fract(c.z*9.+e.x*1.7+e.y));vLP=position;if(on<=0.||g0<.02)return;
  vec2 q=m*position.xz*z;o_=vec3(at.x+q.x,g0+position.y*z-(1.-on)*1.1,at.y+q.y);}
vec3 place(){vec3 r=vec3(0.,-40.,0.);put(r);return r;}`;
const LITTERC = `vec3 lq=vLP*1.7+vS.y*37.;float ln=fbm(lq),lf=vn(lq*5.);vec3 wl=vMt.rgb*vMt.rgb/(1.+2.*vMt.g*vMt.g),cc=mix(${CONC},wl*.7,.18),br=${BRICK}*(.85+.3*ln)*(fract(vLP.y*6.)<.14?1.3:1.);bool ba=vS.y<vMt.a;vec3 lc=vS.x<.5?(ba&&vS.y<vMt.a*.5?br:cc*(.88+.24*ln)):vS.x<1.5?(ba?br:cc*(.84+.24*ln)):vS.x<2.5?wl*(.62+.24*ln):vS.x<3.5?${IRON}:cc*.8;lc=mix(lc,dot(lc,vec3(.3,.59,.11))*vec3(.80,.88,1.),.72)*${DAY ? '.6' : '.9'};diffuseColor.rgb=lc*(.78+.36*vS.y);`;

/* ---------------- rooms behind a broken wall ---------------- */
// i0: middle of the bay and height of its floor; i0.w: a number of its own. i1: width, depth, flags. Flags: 1, 2, 4, 8 open side (+x, -x, +z, -z); 16.. a wall on that side; 256.. that wall is an outer one; 4096 nothing above it; 8192 floor slab only; 16384 of brick; 32768 the ground floor of a bay that is gone. i1.w: number of the house. Everything is worked out in the directions of the house and turned with it at the end
const ROOM = `attribute vec4 q,i0,i1;uniform highp sampler2D tHouse;${RAG}varying vec3 vL;flat varying vec4 vI;flat varying vec4 vP;varying float vE;varying vec3 vRW;
void put(inout vec3 o_){int part=int(q.x+.5),sd=int(q.y+.5),e=int(q.w+.5),m=int(i1.z+.5);vec2 S=i1.xy*.5;bool top=(m&4096)!=0,bare=(m&8192)!=0;if(part==9){sd=m>>16&3;part=m>>18&1;if(part==0)e=e==0?2:e-1;}else if(part>9){part-=10;if(part==0?(m>>sd&1)!=0:top)return;}vI=vec4(i1.xyz,i0.w);bool low=(m&32768)!=0;float hs4=i1.w*4.+float(sd);vP=vec4(float(part),float(sd),0.,0.);vE=0.;
  vec2 d=sd==0?vec2(1.,0.):sd==1?vec2(-1.,0.):sd==2?vec2(0.,1.):vec2(0.,-1.),t=sd<2?vec2(0.,1.):vec2(1.,0.);float dep=sd<2?S.x:S.y,len=sd<2?i1.y:i1.x,mid=dot(i0.xz,t),a0=mid-len*.5,u=(q.z<.5?a0:min((floor(a0/.75+.001)+q.z)*.75,a0+len))-mid,line=dot(i0.xz+d*dep,abs(d)),along=mid+u;vec3 l=vec3(0.);
  if(part==0){if(e==2){l=vec3(0.,.02,0.);}else{vec2 g=d*dep+t*u;if((m>>sd&1)!=0){float j=rl(along*1.15,line+i0.y)*1.25-.45+(e==1?-.12:0.);g+=d*j;vE=1.;}else g-=d*((m>>(sd+8)&1)!=0?.24:.04);l=vec3(g.x,e==1?-.34:.02,g.y);}}
  else if(bare)return;
  else if(part==1){if((m>>(sd+4)&1)==0)return;bool o=(m>>(sd+8)&1)!=0;if(top&&!o)return;float h=top?rag(along,hs4,low):2.9;float in0=o?.30:.09;if(e==2&&!top)e=1;l=vec3(0.,e==0?0.:h,0.);l.xz=d*(dep-(e==2?.0:in0))+t*u;vP.z=float(e);}
  else if(part==2){float r=rh(vec2(i0.w*77.,q.y*3.+i0.y));if(r<.22)return;float L=sd==0?i1.x:i1.y,W=sd==0?i1.y:i1.x,uu=min(q.z*.75,L)-L*.5,off=(floor(r*7.)/7.-.5)*(W-3.);float h=top?rag(uu+i0.x+i0.z,floor(off+L+i0.y),false)*(low?.4:.8):2.9;if(!top&&fract(r*9.)<.7&&int(q.z+.5)>2&&int(q.z+.5)<5)h=.02;
    int M0=sd==0?0:2;if(!top){if((m>>M0&1)!=0)uu=min(uu,L*.5-.3-1.6*r1(floor(i0.y),off));if((m>>(M0+1)&1)!=0)uu=max(uu,-L*.5+.3+1.6*r1(floor(i0.y)+3.,off));}
    uu=clamp(uu,.26-L*.5,L*.5-.26);float w=e==0||e==1?.08:-.08;l=sd==0?vec3(uu,(e==0||e==3)?0.:h,off+w):vec3(off+w,(e==0||e==3)?0.:h,uu);vP.z=e==2?2.:1.;if(q.z>11.5&&q.z*.75>L+.8)l.y=0.;}
  else if(part==3){if((m>>sd&1)==0)return;float n=rh(vec2(q.z*5.+i0.x,i0.z+q.y*9.+i0.y));if(n<.18)return;float U=(q.z+.5)/7.*len-len*.5+(n-.5)*.5,al=dot(i0.xz,t)+U,j=rl(al*1.15,line+i0.y)*1.25-.5,k=float(e/2)*.5,o=(.35+1.05*n)*k;vec2 g=d*(dep+j+o)+t*(U+(float(e%2)-.5)*.085+(fract(n*7.)-.5)*k*.5);l=vec3(g.x,-.16-(fract(n*13.)-.42)*1.3*k*k,g.y);}
  else if(part==4){vec2 g=vec2((sd&1)==0?1.:-1.,(sd&2)==0?1.:-1.);float n=rh(vec2(i0.x+g.x*3.,i0.z+g.y*5.));float h=top?.25+(low?2.6:1.9)*n*n:2.9;l=vec3(g.x*(S.x-.32),0.,g.y*(S.y-.32))+position*vec3(.42,h,.42);}
  else{float n=rh(vec2(i0.x+q.y*13.,i0.z+i0.y*3.)),o=rh(vec2(i0.z+q.y*7.,i0.x+i0.y));if(n<.3)return;vec3 z=o<.35?vec3(1.9,.5,1.1):o<.6?vec3(1.1,1.75,.5):o<.8?vec3(1.3,.75,.8):vec3(.6,.8,.6);if(n>.65)z=z.zyx;l=position*z+vec3((fract(n*17.)-.5)*(i1.x-2.6),.02,(fract(o*23.)-.5)*(i1.y-2.6));vP.z=o;}
  vL=l;vec4 hh=texelFetch(tHouse,ivec2(0,int(i1.w+.5)),0);vec2 r=i0.xz+l.xz-hh.xy;o_=vec3(hh.x+r.x*hh.z-r.y*hh.w,i0.y+l.y,hh.y+r.x*hh.w+r.y*hh.z);vRW=i0.xyz+l;}
vec3 place(){vec3 r=i0.xyz-vec3(0.,40.,0.);put(r);return r;}`;
const ROOMC = `int rm=int(vI.z+.5);vec2 rs=vI.xy*.5;bool rt=(rm&4096)!=0;float rd=rt?0.:9.;if((rm&1)!=0)rd=min(rd,rs.x-vL.x);if((rm&2)!=0)rd=min(rd,rs.x+vL.x);if((rm&4)!=0)rd=min(rd,rs.y-vL.z);if((rm&8)!=0)rd=min(rd,rs.y+vL.z);rd=max(rd,0.);
  float rn=fbm(vRW*1.1),rf=vn(vRW*6.);float hue=h31(vec3(floor(vI.w*991.),vP.y+step(0.,vL.x)*3.,step(0.,vL.z)));vec3 paint=${DAY ? 'hue<.3?vec3(.47,.50,.41):hue<.55?vec3(.55,.43,.30):hue<.8?vec3(.40,.47,.49):vec3(.56,.38,.32)' : 'hue<.3?vec3(.20,.225,.175):hue<.55?vec3(.27,.215,.135):hue<.8?vec3(.15,.20,.225):vec3(.27,.155,.125)'};
  vec3 cc=${CONC}*(.62+.7*rn)*(.8+.4*rf),rc=cc;int pt=int(vP.x+.5);bool flatUp=vWN.y>.6;
  if(pt==0){if(flatUp){vec3 fl=vI.w<.5?${WOOD}*(.8+.7*rn)*(fract(vRW.x*2.6)<.08?.55:1.):${PLASTER}*(.62+.5*rn)*((fract(vRW.x*1.7)<.05||fract(vRW.z*1.7)<.05)?.7:1.);rc=mix(cc,fl,smoothstep(.35,.95,rd+(rn-.5)*1.2+(rt?.75:0.)));if(rt)rc=mix(rc,cc*.9,smoothstep(.44,.62,rn+.1*rf));}else rc=cc*1.18;}
  else if(pt==1||pt==2){if(vP.z>1.5||flatUp)rc=((rm&16384)!=0?${BRICK}*1.25:${CONC}*1.25)*(.7+.6*rn);else{rc=paint*(.62+.6*rn);rc*=vL.y<.95?.72:1.;rc=mix(rc,(rm&16384)!=0?${BRICK}*(.7+.6*rf):cc,smoothstep(.60,.68,fbm(vRW*.8+7.)));
    if(pt==1&&(rm>>(int(vP.y+.5)+8)&1)!=0){float U=vP.y<1.5?vRW.z:vRW.x,fx=abs(fract(U/3.)*3.-1.5),fy=abs(vL.y-1.84);if(fx<.66&&fy<.86)rc=fx>.58||fy>.78||fx<.03?${WOOD}*1.3:${DARK}*1.6;}}}
  else if(pt==3)rc=${IRON}*(.8+.8*rf);else if(pt==4)rc=cc*1.1;else rc=(vP.z<.35?dot(paint,vec3(.33))*vec3(.62,.66,.72):${WOOD}*.7)*(.8+.4*rn);
  diffuseColor.rgb=rc*(rt?1.:mix(.10,1.,exp(-rd*.55)))*(vL.y>0.||rt?mix(.72,1.,smoothstep(0.,.5,vL.y+step(.6,vWN.y)*.5)):1.);`;

export function createSkins() {
  HU.tRub.value = rubbleTexture(); const two = { side: THREE.DoubleSide };
  return {
    piece: facadeSkin(),
    heap: own({ roughness: 0.95 }, 'heap', HEAP, GLOW + 'uniform sampler2D tRub;varying float vH;varying vec4 vMt;', HEAPC, { smooth: true, rough: DAY ? '' : 'roughnessFactor*=.62+.5*texture2D(tRub,vWP.xz*.11).a;' }),
    litter: own({ roughness: 0.92, ...two }, 'litter', LITTER, 'varying vec3 vLP;flat varying vec2 vS;flat varying vec4 vMt;', LITTERC, { rough: DAY ? '' : 'roughnessFactor*=.62+.5*fbm(vWP*1.3);' }),
    room: own({ roughness: 0.94, ...two }, 'room', ROOM, 'varying vec3 vL;flat varying vec4 vI;flat varying vec4 vP;varying float vE;varying vec3 vRW;', ROOMC, { xray: true }),
  };
}
/** What the pieces look like to the sun: place only. */
export const pieceShadow = () => new THREE.ShaderMaterial({ uniforms: HU, side: THREE.DoubleSide, colorWrite: false, vertexShader: PIECE + 'void main(){gl_Position=projectionMatrix*viewMatrix*vec4(place(),1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(1.);}' });
