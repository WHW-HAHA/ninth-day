// One zombie: four levels of a jointed low-poly figure plus the vertex shader that walks, claws, climbs and topples it.
// Where each body stands comes from the state textures of crowd-sim.js; nothing is sent per body from the CPU.
import * as THREE from 'three';
import { DAY, DAYDEAD } from './day.js';
import { SEEN } from './look.js';
import { layout as L } from '../shared/layout.js';
import { STATE_GLSL, GAIT_GLSL } from './crowd-sim.js';

const KIND = { leg: 0, torso: 1, head: 2, arm: 3, card: 4 }, PART = { skin: 0, top: 1, legs: 2, raw: 4, hair: 5, sleeve: 6 };

class Figure {
  constructor() { this.p = []; this.n = []; this.c = []; this.l = []; this.i = []; }
  // stacked ellipses joined into a tube; ring = [y, rx, rz, z, x, lower, part?]. lower: 0 upper bone, 1 lower bone, between = bent skin. skip: sides nobody can see
  loft(kind, side, part, col, sides, rings, { cap = false, turn = 0, skip = [] } = {}) {
    const p = [], idx = [], base = this.p.length / 3;
    for (const [y, rx, rz, z = 0, x = 0] of rings) for (let j = 0; j < sides; j++) { const a = (j + turn) / sides * Math.PI * 2; p.push(x + Math.sin(a) * rx, y, z + Math.cos(a) * rz); }
    for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < sides; j++) { if (skip.includes(j)) continue; const a = i * sides + j, b = i * sides + (j + 1) % sides; idx.push(a, b, a + sides, b, b + sides, a + sides); }
    const t = (rings.length - 1) * sides; if (cap) for (let j = 1; j + 1 < sides; j++) idx.push(t, t + j, t + j + 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); const c = new THREE.Color(col);
    rings.forEach(r => { for (let j = 0; j < sides; j++) { this.c.push(c.r, c.g, c.b); this.l.push(KIND[kind], side, r[5] ?? 0, PART[r[6] ?? part]); } });
    this.p.push(...p); this.n.push(...g.attributes.normal.array); this.i.push(...idx.map(k => k + base));
  }
  // faces: any of x X y Y z Z (upper case = positive side); leave out the ones nobody can see
  box(kind, side, part, col, [x, y, z], [w, h, d], lower, faces) {
    const c = new THREE.Color(col), F = { X: [1, 0, 0], x: [-1, 0, 0], Y: [0, 1, 0], y: [0, -1, 0], Z: [0, 0, 1], z: [0, 0, -1] };
    for (const f of faces) {
      const N = new THREE.Vector3(...F[f]), U = new THREE.Vector3(...(Math.abs(N.y) ? [1, 0, 0] : [0, 1, 0])), V = N.clone().cross(U), b = this.p.length / 3;
      for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { this.p.push(x + (N.x + U.x * u + V.x * v) * w / 2, y + (N.y + U.y * u + V.y * v) * h / 2, z + (N.z + U.z * u + V.z * v) * d / 2); this.n.push(N.x, N.y, N.z); this.c.push(c.r, c.g, c.b); this.l.push(KIND[kind], side, lower, PART[part]); }
      this.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
  }
  // flat outline that always faces the camera, for bodies a few pixels tall
  card(rows) { const b = this.p.length / 3; rows.forEach(([y, w, part]) => { for (const s of [-1, 1]) { this.p.push(s * w, y, 0); this.n.push(0, 1, 0); this.c.push(1, 1, 1); this.l.push(KIND.card, 0, 0, PART[part]); } }); for (let i = 0; i + 1 < rows.length; i++) { const a = b + i * 2; this.i.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
}

// Nearly black, three steps that differ in lightness only: legs, tops, heads and hands (ART-241). The horde is always darker than the ground it stands on: it is seen because something lights that ground, or because it hides what is lit.
const DEAD = DAY ? DAYDEAD : { skin: ['#322d2f', '#373234', '#342f31', '#393436'], tops: ['#242022', '#211d1f', '#282426', '#1e1b1d', '#262224', '#201c1e', '#2a2628', '#221e20'], legs: ['#1a1719', '#1d191b', '#1b181a', '#1f1b1d'] };
/** Night: how much of the light that falls on it a living body gives back, and how much of the colour of that light. A floodlight stands low and hits a chest squarely and the road at a slant, so without the first a near-black body is as bright as the road behind it; without the second the last pass turns amber on something this dark into brown. The fallen lie flat and keep all of it. */
const GIVES = '.75', HUE = '.25';
const W = '#ffffff', SHOE = '#1d1a1a';
function near() {                                                      // 107 triangles
  const f = new Figure();
  f.loft('torso', 0, 'top', W, 6, [[0.71, 0.225, 0.175], [1.2, 0.235, 0.165], [1.47, 0.2, 0.12, -0.02]], { cap: true });
  f.loft('head', 0, 'skin', W, 5, [[1.45, 0.075, 0.085, 0.03], [1.7, 0.145, 0.165, 0.045], [1.93, 0.085, 0.105, 0.0, 0, 0, 'hair']], { cap: true, turn: 0.5 });
  for (const s of [-1, 1]) {
    f.loft('arm', s, 'sleeve', W, 3, [[0.62, 0.05, 0.06, 0, s * 0.33, 1, 'skin'], [1.05, 0.066, 0.07, 0, s * 0.33, 0.5, 'skin'], [1.45, 0.1, 0.095, 0, s * 0.31, 0]]);
    f.loft('leg', s, 'legs', W, 3, [[0.05, 0.085, 0.09, 0, s * 0.13, 1], [0.44, 0.1, 0.105, 0, s * 0.13, 0.5], [0.86, 0.095, 0.11, 0, s * 0.095, 0]]);
    f.box('leg', s, 'raw', SHOE, [s * 0.13, 0.05, 0.06], [0.13, 0.1, 0.29], 2, 'YZ');
  }
  return f;
}
function mid() {                                                       // 33 triangles
  const f = new Figure();
  f.loft('torso', 0, 'top', W, 4, [[0.74, 0.25, 0.2], [1.46, 0.32, 0.2]], { cap: true, turn: 0.5 });
  f.loft('head', 0, 'skin', W, 3, [[1.47, 0.14, 0.15, 0.04], [1.9, 0.17, 0.19, 0.02, 0, 0, 'hair']], { cap: true });
  for (const s of [-1, 1]) {
    f.loft('arm', s, 'sleeve', '#d8d8d8', 3, [[0.66, 0.06, 0.065, 0, s * 0.33, 0, 'skin'], [1.44, 0.09, 0.085, 0, s * 0.32, 0]], { skip: [1] });
    f.loft('leg', s, 'legs', W, 3, [[0, 0.1, 0.11, 0, s * 0.13, 0], [0.86, 0.12, 0.13, 0, s * 0.12, 0]], { skip: [s < 0 ? 0 : 2] });
  }
  return f;
}
function small() {                                                     // 26 triangles, when the street is packed: the same shape, an arm is its upper face only and darker for it
  const f = new Figure();
  f.loft('torso', 0, 'top', W, 3, [[0.72, 0.29, 0.22], [1.48, 0.36, 0.23]], { cap: true, turn: 0.5 });
  f.loft('head', 0, 'skin', W, 3, [[1.47, 0.15, 0.16, 0.04], [1.93, 0.15, 0.17, 0.02, 0, 0, 'hair']], { cap: true });
  for (const s of [-1, 1]) {
    f.loft('arm', s, 'sleeve', '#b8b8b8', 3, [[0.66, 0.075, 0.07, 0, s * 0.33, 0, 'skin'], [1.44, 0.1, 0.09, 0, s * 0.32, 0]], { turn: 0.5, skip: [0, 1] });
    f.loft('leg', s, 'legs', W, 3, [[0, 0.1, 0.11, 0, s * 0.13, 0], [0.86, 0.12, 0.13, 0, s * 0.12, 0]], { skip: [s < 0 ? 0 : 2] });
  }
  return f;
}
function far() { const f = new Figure(); f.card([[0, 0.15, 'legs'], [0.8, 0.24, 'top'], [1.45, 0.3, 'top'], [1.92, 0.1, 'skin']]); return f; }
const BUILD = [near, mid, small, far];

export function walkerGeometry(level) {
  const f = BUILD[level](), g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(f.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(f.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(f.c, 3)); g.setAttribute('aL', new THREE.Float32BufferAttribute(f.l, 4));
  g.setIndex(f.i); g.userData.tris = f.i.length / 3; return g;
}

/* One draw holds the living, the freshly dead (instances below uLive, read from the simulation) and the heaps left lying (the rest, read from tHeap). */
const VERT_PARS = `
attribute vec4 aL;uniform highp usampler2D s0,s1;uniform highp sampler2D tHeap;uniform sampler2D f0,f2;uniform int uLive;uniform float uT,uGrow;uniform vec3 uSkin[4],uTop[8],uLeg[4];vec3 hP,hN,hC;float hDead;
#define BLOODY ${DAY ? 'vec3(.044,.026,.021)' : 'vec3(.034,.021,.017)'}
${STATE_GLSL}${GAIT_GLSL}
void rX(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void rZ(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
void rY(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
// x: foot position -1..1, linear while planted so the sole does not slide; y: lift while swinging forward
vec2 step1(float u,float d){if(u<d)return vec2(1.-2.*u/d,0.);float w=(u-d)/(1.-d);return vec2(-1.+2.*w*w*(3.-2.*w),sin(w*PI));}
void horde(){
  vec4 at;float ph=0.,A=.1,cl=0.,run=0.,sd,dead=0.,fall=0.,off=0.,up1=0.,buck=0.,flat_=0.;hDead=0.;                              // at: x, y, z, heading
  if(gl_InstanceID<uLive){
    Body b=body(s0,s1,gl_InstanceID);if(b.mode==FREE){hP=vec3(0.,-9e3,0.);hN=vec3(0.,1.,0.);hC=vec3(0.);return;}
    at=vec4(b.p.x,b.y,b.p.y,b.head);sd=b.seed;run=b.run;
    if(b.mode>=DEAD){dead=max(b.t,0.);fall=b.ph*PI2;off=max(b.air,0.);buck=b.mode==DROP?1.:0.;if(b.mode==FLAT){flat_=min(dead*8.,1.);dead*=3.;}if(b.t<=0.)A=.12;}
    else{ph=b.ph;A=gait(sd,run,length(b.v));vec2 q=(b.p+${L.size / 2}.)/${L.size}.;float J=textureLod(f0,q,0.).b,E=textureLod(f2,q,0.).a;up1=clamp((b.y-.5)*1.6,0.,1.)*E;cl=max(smoothstep(.45,.8,E),smoothstep(.4,.8,J)*(fract(sd*7.)<.3?.7:.12));if(b.mode==OVER){up1=clamp(b.y*1.1-.2,0.,1.);cl=.8*(1.-up1);A=.5;}}      // on all fours over the barricade
  }else{
    int k=(gl_InstanceID-uLive)*2;vec4 a=texelFetch(tHeap,ivec2(k&127,k>>7),0),c=texelFetch(tHeap,ivec2((k&127)+1,k>>7),0);
    at=a;sd=c.x;fall=c.y;dead=9.;at.y-=.55*(1.-smoothstep(0.,2.5,uT-c.z))+.7*smoothstep(0.,2.5,uT-c.w);
  }
  float h1=hh(sd),h2=hh(sd+1.),h3=hh(sd+2.),h4=hh(sd+3.),h5=hh(sd+4.),sc=(.96+.22*h2)*uGrow;
  float pt=aL.w;vec3 skin=uSkin[int(h1*3.99)],top=uTop[int(h2*7.99)]*(1.+.15*run);
  hC=pt<.5?skin:pt<1.5?top:pt<2.5?uLeg[int(h3*3.99)]:pt<4.5?vec3(1.):pt<5.5?skin*(.25+.5*h4):h5<.5?top:skin;
  hDead=smoothstep(0.,.5,dead);if(dead>0.)hC=mix(hC,BLOODY,hDead*(pt>.5&&pt<1.5?.75:hh(sd+pt)*.65));                      // the dead are bloody, above all the chest
  float limp=smoothstep(0.,.35,dead),k=min(dead/.42,1.);k*=k;k-=step(.42,dead)*.07*abs(sin((dead-.42)*11.))*exp(-(dead-.42)*7.);
  vec3 p=position,n=normal;
  if(aL.x>3.5){                                                                                          // a flat outline, turned to the camera
    vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec2 F=vec2(sin(fall),cos(fall));float w=sin(ph*PI2)*.08*p.y;
    p.x+=w;p*=sc;hP=at.xyz+r*p.x*mix(1.,1.35,k)+mix(vec3(0.,p.y,0.),vec3(F.x*p.y,.2+off*.4,F.y*p.y),k);hN=normalize(vec3(r.z*-.4+sin(at.w)*.3,1.,.5+cos(at.w)*.3));return;}
  float sA=sin(A),d=mix(STANCE_W,STANCE_R,run),side=aL.y,w=aL.z;
  vec2 L=step1(ph,d),Rr=step1(fract(ph+.5),d);float sl=L.x*sA,sr=Rr.x*sA,cA=cos(A);
  float drop=LEG*(1.-max(L.y>0.?cA:sqrt(1.-sl*sl),Rr.y>0.?cA:sqrt(1.-sr*sr)))*(1.-limp);
  float wob=sin(uT*(1.1+h1)+sd*40.),beat=sin(ph*PI2),tq=uT*(4.2+2.6*h2)+sd*50.;
  float lean=mix(mix(.12+.26*h1,.5+.12*h1,run),.3+.12*sin(tq*.5),cl)+wob*.04+up1*.75;lean*=1.-limp;      // up1: on top of the others, crawling forward
  if(aL.x<.5){
    vec2 g=side<0.?L:Rr;float lame=abs(side-(h3<.5?-1.:1.))<.5&&h4<.6?mix(.3,1.,run):1.;                 // most drag one foot
    float th=asin(g.x*sA),kn=g.y*(.2+1.25*A+.75*run)*lame+.03+up1*.9;float up=-(th+kn*.5)-up1*(.2+.5*h2)*side;
    float dk=side<0.?h2:h5;up=mix(up,-dk*.55+.1,limp);kn=mix(kn,dk*1.1,limp);
    p-=vec3(0.,.86,0.);
    if(w>1.5){p.y+=.8;rX(p,n,-(up+kn)*.85*(1.-limp)+limp*.6);p.y-=.8;}
    if(w>.01){p.y+=.42;rX(p,n,kn*min(w,1.));p.y-=.42;}
    rX(p,n,up);rZ(p,n,side*(.03+limp*.28*dk));p.y+=.86;
  }else{
    if(aL.x>2.5){
      float s=side<0.?-beat:beat,hang=(h2<.3&&side<0.)||(h2>.7&&side>0.)?1.:0.;
      float a=mix(-(1.12+.45*h3+.12*side*(h4-.5))+.13*s,.12-.45*s*A,hang);a=mix(a,-1.15+.75*s,run);
      float el=-mix(.3+.3*h5,.12+.2*h3,hang);el=mix(el,-1.+.3*s,run);
      float ck=sin(tq+side*(1.2+h4));a=mix(a,-(1.75+.35*h3)-.55*ck,cl);el=mix(el,-(.55-.5*ck),cl);
      float dk=side<0.?h3:h4;a=mix(a,dk<.55?-.7*dk:-3.5+.9*dk,limp);el=mix(el,-.5*h2,limp);
      vec3 j=vec3(side*.33,1.41,0.);p-=j;
      if(w>.01){p.y+=.36;rX(p,n,el*min(w,1.));p.y-=.36;}
      rX(p,n,a);rZ(p,n,side*(mix(.1,-.12,step(a,-.6))+.1*h5*(1.-hang)+limp*(.25+1.1*dk)));p+=j;
    }else if(aL.x>1.5){
      vec3 j=vec3(0.,1.47,.02);p-=j;rZ(p,n,(h4-.5)*.75+beat*.05);rX(p,n,-lean*.55+(h5-.5)*.3+cl*.12*sin(tq*.7)-limp*.3);rY(p,n,(h3-.5)*.7+wob*.12);p+=j;
    }
    p.y-=.81;rX(p,n,lean);rZ(p,n,beat*.09*(.4+A)+(h5-.5)*.16+wob*.02);rY(p,n,(sl-sr)*.22+cl*.18*sin(tq*.5));p.y+=.81;
  }
  p.y-=drop;p.xz+=vec2(wob,sin(uT*1.3+sd*70.))*.02*p.y*(1.-limp);p*=sc;
  if(dead>0.){
    // topple towards fall; while still in the air the body keeps turning, by its height, so that it always lands flat
    float q=fall-at.w,an=k*1.5+off*(1.1+h3)*(h4<.5?-1.:1.);vec2 F=vec2(sin(q),cos(q));p.y-=.8*min(off,1.)+buck*1.5*k*max(1.-k,0.);float c=cos(an),s=sin(an),a=dot(p.xz,F),na=dot(n.xz,F);
    p.xz+=F*(a*c+p.y*s-a);p.y=p.y*c-a*s+.17*k+.8*min(off,1.);n.xz+=F*(na*c+n.y*s-na);n.y=n.y*c-na*s;p.y*=1.-.6*flat_;p.xz*=1.+.12*flat_;
  }
  rY(p,n,at.w);hP=p+at.xyz;hN=n;
}`;

const fill = (a, n) => Array.from({ length: n }, (_, i) => new THREE.Color(a[i % a.length])), put = (src, tag, code) => { if (!src.includes(tag)) throw new Error('walker shader: missing ' + tag); return src.replace(tag, code); };
const paint = () => ({ uSkin: { value: fill(DEAD.skin, 4) }, uTop: { value: fill(DEAD.tops, 8) }, uLeg: { value: fill(DEAD.legs, 4) } });

/** Starts from the shared horde material, so street light, fires, the beam, dust and dawn reach bodies exactly as they reach everything else. */
export function walkerMaterial(base, uniforms) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), own = { ...uniforms, ...paint() };
  mat.onBeforeCompile = (sh, r) => {
    base.onBeforeCompile(sh, r); Object.assign(sh.uniforms, own);
    let v = put(sh.vertexShader, '#include <common>', '#include <common>\nvarying float vSeen,vLive;' + SEEN + VERT_PARS); v = put(v, '#include <color_vertex>', '#include <color_vertex>\nhorde();vColor.rgb*=hC;vSeen=mix(SEEN_AT(hP.xz),1.,hDead);vLive=1.-hDead;'); v = put(v, '#include <beginnormal_vertex>', 'vec3 objectNormal=hN;');
    sh.vertexShader = put(v, '#include <project_vertex>', 'transformed=hP;vWP=hP;vWN=hN;\n#include <project_vertex>');
    sh.fragmentShader = put(sh.fragmentShader, '#include <common>', '#include <common>\nvarying float vSeen,vLive;\n#define SEEN vSeen\n');       // the living sink into the dark where no light gives sight; the dead lie as they lay
    // at night the sky gives a body almost nothing, a trace more on heads and shoulders; it never shines by itself, not even a little (ART-241): where no light falls it may be lost in the dark
    if (!DAY) sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\nuniform float uSky;'), '#include <lights_fragment_end>', `#include <lights_fragment_end>\nfloat up=max(normalize(vWN).y,0.);up*=up*up;reflectedLight.directDiffuse*=uSky*(.9+.15*up);reflectedLight.indirectDiffuse*=uSky*(.45+1.4*up);`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>\n{vec3 got=reflectedLight.directDiffuse;reflectedLight.directDiffuse=mix(got,mix(vec3(dot(got,vec3(.25,.6,.15))),got,${HUE})*${GIVES},vLive*(1.-uDay));}`);       // after the lamps, which look.js adds behind the lights of three
  };
  mat.customProgramCacheKey = () => 'walker' + base.customProgramCacheKey(); return mat;
}
/** Draws the same figures into the moving-shadow map of the daylight look. */
export function walkerShadowMaterial(uniforms) {
  const m = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, uniforms, paint()); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS).replace('#include <project_vertex>', 'horde();transformed=hP;\n#include <project_vertex>'); };
  m.customProgramCacheKey = () => 'walkershadow'; return m;
}
