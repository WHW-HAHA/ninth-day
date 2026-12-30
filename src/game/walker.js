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
  loft(kind, side, part, col, sides, rings, { cap = false, turn = 0, skip = [], peak = null, warp = null } = {}) {      // peak [y, z]: the top is closed by faces that rise to one point; warp(p): moves vertices before the normals are made
    const p = [], idx = [], base = this.p.length / 3;
    for (const [y, rx, rz, z = 0, x = 0] of rings) for (let j = 0; j < sides; j++) { const a = (j + turn) / sides * Math.PI * 2; p.push(x + Math.sin(a) * rx, y, z + Math.cos(a) * rz); }
    for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < sides; j++) { if (skip.includes(j)) continue; const a = i * sides + j, b = i * sides + (j + 1) % sides; idx.push(a, b, a + sides, b, b + sides, a + sides); }
    const t = (rings.length - 1) * sides; if (cap) for (let j = 1; j + 1 < sides; j++) idx.push(t, t + j, t + j + 1);
    if (peak) { const r = rings[rings.length - 1]; p.push(r[4] ?? 0, peak[0], (r[3] ?? 0) + peak[1]); for (let j = 0; j < sides; j++) idx.push(t + j, t + (j + 1) % sides, t + sides); } warp?.(p);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); const c = new THREE.Color(col);
    rings.forEach(r => { for (let j = 0; j < sides; j++) { this.c.push(c.r, c.g, c.b); this.l.push(KIND[kind], side, r[5] ?? 0, PART[r[6] ?? part]); } }); if (peak) { const r = rings[rings.length - 1]; this.c.push(c.r, c.g, c.b); this.l.push(KIND[kind], side, r[5] ?? 0, PART[r[6] ?? part]); }
    this.p.push(...p); this.n.push(...g.attributes.normal.array); this.i.push(...idx.map(k => k + base));
  }
  // three faces from a ring of three to one point below it. root [x, y, z, radius]; tip [x, y, z, part], which belongs to the lower bone
  spike(kind, side, part, col, [x, y, z, r], [tx, ty, tz, tpart], turn = 0) {
    const p = [], base = this.p.length / 3, c = new THREE.Color(col); for (let j = 0; j < 3; j++) { const a = (j + turn) / 3 * Math.PI * 2; p.push(x + Math.sin(a) * r, y, z + Math.cos(a) * r); } p.push(tx, ty, tz); const idx = [3, 1, 0, 3, 2, 1, 3, 0, 2];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals();
    for (let j = 0; j < 4; j++) { this.c.push(c.r, c.g, c.b); this.l.push(KIND[kind], side, j < 3 ? 0 : 1, PART[j < 3 ? part : tpart]); } this.p.push(...p); this.n.push(...g.attributes.normal.array); this.i.push(...idx.map(k => k + base));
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
const W = '#ffffff';
// The four figures are one body at four prices (C-200). They are drawn standing straight with the arms down: lean, bent back, width, height, what is missing and how the arms hang all come from build() in the shader, the same for every level.
// The middle one is the one the player sees; the near one is the same shape with joints. A trunk has four flat sides and is wide at the shoulders (half width .26 m) and narrow at the waist (.17 m). Legs keep their length: the stride is counted from it.
function near() {                                                      // 92 triangles, 64 vertices (was 107, 85): hips, waist, chest and shoulders; no shoes, the lowest ring of a shin is pushed forward and is the foot; a hand is the flat wide end of the arm
  const f = new Figure();
  f.loft('torso', 0, 'top', W, 4, [[0.71, 0.25, 0.19], [0.98, 0.24, 0.18], [1.24, 0.33, 0.24], [1.47, 0.37, 0.21, -0.01]], { cap: true, turn: 0.5 });
  f.loft('head', 0, 'skin', W, 4, [[1.45, 0.1, 0.11, 0.03], [1.7, 0.18, 0.2, 0.045], [1.93, 0.11, 0.13, 0.0, 0, 0, 'hair']], { cap: true, turn: 0.5 });
  for (const s of [-1, 1]) {
    f.loft('arm', s, 'sleeve', W, 3, [[0.6, 0.04, 0.09, 0, s * 0.33, 1, 'skin'], [1.05, 0.066, 0.07, 0, s * 0.33, 0.5, 'skin'], [1.45, 0.1, 0.095, 0, s * 0.31, 0]]);
    f.loft('leg', s, 'legs', W, 3, [[0.03, 0.08, 0.13, 0.06, s * 0.13, 1], [0.44, 0.1, 0.105, 0, s * 0.13, 0.5], [0.86, 0.095, 0.11, 0, s * 0.095, 0]]);
  }
  return f;
}
// The head, the legs and the top of the trunk are the same in the three figures below (ART-740): a head 1.15 times what it was and carried .05 m higher, a leg thick at the hip (.14 m) and thin at the ankle (.08 m), shoulders that hang .06 m lower than the back between them.
const HEAD = [[1.54, 0.16, 0.175, -0.05], [2.03, 0.195, 0.22, -0.07]], LEGS = (f, s) => f.loft('leg', s, 'legs', W, 3, [[0, 0.08, 0.12, 0.03, s * 0.13, 0], [0.86, 0.14, 0.16, 0, s * 0.12, 0]], { skip: [s < 0 ? 0 : 2] });
function mid() {                                                       // 33 triangles, 35 vertices: what a match is seen in. Trunk 12 (four sides and a top of four faces that rise to the bent back), head 7, arms 3 each, legs 4 each
  const f = new Figure();
  f.loft('torso', 0, 'top', W, 4, [[0.7, 0.32, 0.28], [1.4, 0.41, 0.29]], { turn: 0.5, peak: [1.52, -0.05] });
  f.loft('head', 0, 'skin', W, 3, [HEAD[0], [...HEAD[1], 0, 0, 'hair']], { cap: true });
  for (const s of [-1, 1]) {
    f.spike('arm', s, 'sleeve', '#d8d8d8', [s * 0.3, 1.4, 0, 0.075], [s * 0.3, 0.62, 0, 'skin'], s > 0 ? 0.75 : 2.25);      // an arm is a point that hangs from the corner of the shoulder: three faces, no end face; its tip is the hand and bends at the elbow
    LEGS(f, s);
  }
  return f;
}
// When the street is packed (ART-742). Two figures: from 10 pixels a metre on one with legs and no arms, the corners of the shoulders pulled .08 m out and down instead; below that a column that stands on the ground, which sways with its step (side = 1 says so to the shader).
const sag = p => { p[9] += 0.057; p[10] -= 0.117; p[15] -= 0.057; p[16] -= 0.117; p[13] += 0.06; p[14] += 0.03; };      // the two corners in front out and down, the one behind up: the back is the highest
function packed() {                                                    // 22 triangles, 24 vertices
  const f = new Figure();
  f.loft('torso', 0, 'top', W, 3, [[0.7, 0.33, 0.29], [1.48, 0.38, 0.33]], { cap: true, turn: 0.5, warp: sag });
  f.loft('head', 0, 'skin', W, 3, [HEAD[0], [...HEAD[1], 0, 0, 'hair']], { cap: true });
  for (const s of [-1, 1]) LEGS(f, s);
  return f;
}
function column() {                                                    // 14 triangles, 12 vertices: trunk, arms and legs are one column (its foot ring does not lean: lower = 1), and a head
  const f = new Figure();
  f.loft('torso', 1, 'top', W, 3, [[0, 0.24, 0.2, 0, 0, 1, 'legs'], [1.48, 0.5, 0.27]], { cap: true, turn: 0.5, warp: p => { p[10] -= 0.06; p[16] -= 0.06; p[13] += 0.06; } });
  f.loft('head', 1, 'skin', W, 3, [HEAD[0], [...HEAD[1], 0, 0, 'hair']], { cap: true });
  return f;
}
function far() { const f = new Figure(); f.card([[0, 0.15, 'legs'], [0.8, 0.24, 'top'], [1.45, 0.3, 'top'], [1.92, 0.1, 'skin']]); return f; }
/** Only for the shadow of a packed street (C-228): the same outline with three triangles instead of six. The row at the hips lay within a centimetre of the line from foot to shoulder; the head ends in a point, a little higher, so that it covers what the flat one did. Never drawn into the picture. */
function shade() { const f = far(), row = i => f.p.slice(i * 6, i * 6 + 6); f.p = [...row(0), ...row(2), 0, 2.02, 0]; f.i = [0, 1, 2, 1, 3, 2, 2, 3, 4]; f.n.length = f.c.length = 15; f.l.length = 20; return f; }
const BUILD = [near, mid, packed, far, column, shade];
/** The level of walkerGeometry() that is only a shadow. */
export const SHADE = 5;

export function walkerGeometry(level) {
  const f = BUILD[level](), g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(f.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(f.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(f.c, 3)); g.setAttribute('aL', new THREE.Float32BufferAttribute(f.l, 4));
  g.setIndex(f.i); g.userData.tris = f.i.length / 3; return g;
}

// Everything that makes one body differ from the next, from its seed alone (C-200). All four figures and the shadow ask here and nowhere else: no texture, no attribute, no state bit.
// sc: whole size. sh: shoulder width. tl: length of the trunk (legs never change, the stride is counted from them). dp: depth of the chest. bl: belly. hd: head. al: arm length.
// The camera of a match looks north and down at 55 degrees: a trunk that leans 35 degrees towards it points straight at it and only its shoulders are left to see. So lean and hunch stay small and the head is pushed forward instead.
// lean: forward from the hips, the way it walks. hunch: bend of the back above the chest. neck: metres the head is pushed forward. tilt: one shoulder higher. fore: the arm that hangs in front (-1 left, 1 right).
// gone: left and right arm, 0 whole, 1 no forearm, 2 no arm (one body in ten). h1..h5: the plain numbers of this seed, for everything that is not shape.
// Five builds: one in five tall and thin, one in five broad with a thick bent back, 15 in a hundred fat and sitting back on their heels, one in ten short (the head shrinks with it, to .93 at most), the rest plain. One in ten is bent double.
/* One draw holds the living, the freshly dead (instances below uLive, read from the simulation) and the heaps left lying (the rest, read from tHeap). uFrom: the number of its first body, where a second draw takes over the rest of them in a simpler figure (C-230). */
const VERT_PARS = `
attribute vec4 aL;uniform highp usampler2D s0,s1;uniform highp sampler2D tHeap;uniform sampler2D f0,f2;uniform int uLive,uFrom;uniform float uT,uGrow;uniform vec3 uSkin[4],uTop[8],uLeg[4];vec3 hP,hN,hC;float hDead;
#define BLOODY ${DAY ? 'vec3(.044,.026,.021)' : 'vec3(.034,.021,.017)'}
${STATE_GLSL}${GAIT_GLSL}
void rX(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void rZ(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
void rY(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
// x: foot position -1..1, linear while planted so the sole does not slide; y: lift while swinging forward
vec2 step1(float u,float d){if(u<d)return vec2(1.-2.*u/d,0.);float w=(u-d)/(1.-d);return vec2(-1.+2.*w*w*(3.-2.*w),sin(w*PI));}
struct Build{float sc,sh,tl,dp,bl,hd,al,lean,hunch,neck,tilt,fore;vec2 gone;float h1,h2,h3,h4,h5;};
Build build(float sd){
  float h1=hh(sd),h2=hh(sd+1.),h3=hh(sd+2.),h4=hh(sd+3.),h5=hh(sd+4.),t=hh(sd+6.),m=hh(sd+7.),q=hh(sd+8.);
  Build b=Build(.94+.26*h2,1.,1.,1.,1.,1.,1.,.16+.16*h1,.12+.2*q,.1+.08*h5,(h5-.5)*.3,h3<.5?-1.:1.,vec2(0.),h1,h2,h3,h4,h5);
  if(t<.2){b.sh=.85;b.tl=1.12;b.al=1.15;}
  else if(t<.4){b.sh=1.25;b.dp=1.2;b.hd=.9;b.hunch=.3+.2*q;}
  else if(t<.55){b.bl=1.45;b.sh=1.1;b.al=.9;b.lean*=.5;b.hunch*=.6;}
  else if(t<.65){b.sc*=.9;b.hd=1.03;}
  if(m<.1)b.lean=.5+.25*q;
  if(m>.9)b.gone=m<.93?vec2(2.,0.):m<.96?vec2(0.,2.):m<.98?vec2(1.,0.):vec2(0.,1.);
  return b;
}
void horde(){
  vec4 at;float ph=0.,A=.1,cl=0.,run=0.,sd,dead=0.,fall=0.,off=0.,up1=0.,buck=0.,flat_=0.;hDead=0.;                              // at: x, y, z, heading
  int id=gl_InstanceID+uFrom;if(id<uLive){
    Body b=body(s0,s1,id);if(b.mode==FREE){hP=vec3(0.,-9e3,0.);hN=vec3(0.,1.,0.);hC=vec3(0.);return;}
    at=vec4(b.p.x,b.y,b.p.y,b.head);sd=b.seed;run=b.run;
    if(b.mode>=DEAD){dead=max(b.t,0.);fall=b.ph*PI2;off=max(b.air,0.);buck=b.mode==DROP?1.:0.;if(b.mode==FLAT){flat_=min(dead*8.,1.);dead*=3.;}if(b.t<=0.)A=.12;}
    else{ph=b.ph;A=gait(sd,run,length(b.v));vec2 q=(b.p+${L.size / 2}.)/${L.size}.;float J=textureLod(f0,q,0.).b,E=textureLod(f2,q,0.).a;up1=clamp((b.y-.5)*1.6,0.,1.)*E;cl=max(smoothstep(.45,.8,E),smoothstep(.4,.8,J)*(fract(sd*7.)<.3?.7:.12));if(b.mode==OVER){up1=clamp(b.y*1.1-.2,0.,1.);cl=.8*(1.-up1);A=.5;}}      // on all fours over the barricade
  }else{
    int k=(id-uLive)*2;vec4 a=texelFetch(tHeap,ivec2(k&127,k>>7),0),c=texelFetch(tHeap,ivec2((k&127)+1,k>>7),0);
    at=a;sd=c.x;fall=c.y;dead=9.;at.y-=.55*(1.-smoothstep(0.,2.5,uT-c.z))+.7*smoothstep(0.,2.5,uT-c.w);
  }
  Build B=build(sd);float h1=B.h1,h2=B.h2,h3=B.h3,h4=B.h4,h5=B.h5,sc=B.sc*uGrow;
  float pt=aL.w;vec3 skin=uSkin[int(h1*3.99)],top=uTop[int(h2*7.99)]*(1.+.15*run);
  hC=pt<.5?skin:pt<1.5?top:pt<2.5?uLeg[int(h3*3.99)]:pt<4.5?vec3(1.):pt<5.5?skin*(.25+.5*h4):h5<.5?top:skin;
  hDead=smoothstep(0.,.5,dead);if(dead>0.)hC=mix(hC,BLOODY,hDead*(pt>.5&&pt<1.5?.75:hh(sd+pt)*.65));                      // the dead are bloody, above all the chest
  float limp=smoothstep(0.,.35,dead),k=min(dead/.42,1.);k*=k;k-=step(.42,dead)*.07*abs(sin((dead-.42)*11.))*exp(-(dead-.42)*7.);
  vec3 p=position,n=normal;
  if(aL.x>3.5){                                                                                          // a flat outline, turned to the camera
    vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec2 F=vec2(sin(fall),cos(fall));float w=sin(ph*PI2)*.08*p.y;
    float ln=mix(B.lean,.5,run)+B.hunch*.4,top=max(p.y-.81,0.)*B.tl,fw=(top*sin(ln)+step(1.7,p.y)*B.neck)*sc*(1.-k);if(p.y>1.&&p.y<1.7)p.x*=B.sh;p.y=min(p.y,.81)+top*mix(cos(ln),1.,k);      // the outline carries height, shoulders and the lean: its upper rows are pushed the way it walks
    p.x+=w;p*=sc;hP=at.xyz+r*p.x*mix(1.,1.35,k)+mix(vec3(0.,p.y,0.),vec3(F.x*p.y,.2+off*.4,F.y*p.y),k)+vec3(sin(at.w),0.,cos(at.w))*fw;hN=normalize(vec3(r.z*-.4+sin(at.w)*.3,1.,.5+cos(at.w)*.3));return;}
  float sA=sin(A),d=mix(STANCE_W,STANCE_R,run),side=aL.y,w=aL.z;
  vec2 L=step1(ph,d),Rr=step1(fract(ph+.5),d);float sl=L.x*sA,sr=Rr.x*sA,cA=cos(A);
  float drop=LEG*(1.-max(L.y>0.?cA:sqrt(1.-sl*sl),Rr.y>0.?cA:sqrt(1.-sr*sr)))*(1.-limp);
  float wob=sin(uT*(1.1+h1)+sd*40.),beat=sin(ph*PI2),tq=uT*(4.2+2.6*h2)+sd*50.;
  float lean=mix(mix(B.lean,.5+.12*h1,run),.3+.12*sin(tq*.5),cl)+wob*.04+up1*.75;lean*=1.-limp;      // up1: on top of the others, crawling forward
  float hn=B.hunch*(1.-limp),CH=.81+.34*B.tl;                                                             // the back bends above the chest; shoulders, arms and head ride on it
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
      // Walking, the arms hang: away from the trunk, elbows a little bent, one in front and one behind, and they do not follow the trunk as it leans (keep: a trunk bent forward would swing a stiff arm back). Held out level they are only on top of the others and at a barricade (cl). Away from the trunk by 6 to 14 degrees, no more: wider and they are the legs of a crab (ART-740).
      float s=side<0.?-beat:beat,fr=step(0.,side*B.fore),keep=(lean-up1*.75+hn)*.8,miss=side<0.?B.gone.x:B.gone.y;
      float a=mix(.16+.3*h5,-(.3+.25*h4),fr)+.2*s*A-keep;a=mix(a,-(1.12+.45*h3+.12*side*(h4-.5))+.13*s,up1);a=mix(a,-1.15+.75*s,run);
      float el=-mix(.15+.2*h3,.25+.25*h5,fr);el=mix(el,-(.3+.3*h5),up1);el=mix(el,-1.+.3*s,run);
      float ck=sin(tq+side*(1.2+h4));a=mix(a,-(1.75+.35*h3)-.55*ck,cl);el=mix(el,-(.55-.5*ck),cl);
      float dk=side<0.?h3:h4;a=mix(a,dk<.55?-.7*dk:-3.5+.9*dk,limp);el=mix(el,-.5*h2,limp);
      vec3 j=vec3(side*.33,1.41,0.);p-=j;p.y*=B.al;float eb=.36*B.al;
      if(miss>1.5)p=vec3(0.);else if(miss>.5&&w>.01)p=vec3(0.,-eb,0.);                                   // a missing arm ends at the shoulder, a missing forearm at the elbow: no area, no triangle more
      if(w>.01){p.y+=eb;rX(p,n,el*min(w,1.));p.y-=eb;}
      rX(p,n,a);rZ(p,n,side*(mix(.105+.14*h5,-.12,step(a+keep,-.6))+limp*(.25+1.1*dk)));p+=j;p.x+=side*.26*(B.sh-1.);p.y+=.6*(B.tl-1.);
    }else if(aL.x>1.5){
      vec3 j=vec3(0.,1.47,.02);p-=j;p*=B.hd;rZ(p,n,(h4-.5)*.75+beat*.05);rX(p,n,-(lean+hn)*.3+(h5-.5)*.3+cl*.12*sin(tq*.7)-limp*.3);rY(p,n,(h3-.5)*.7+wob*.12);p+=j;p.z+=B.neck;p.y+=.66*(B.tl-1.)+side*.03*beat*beat;p.x-=side*.05*beat;      // the head is carried in front of the shoulders, and lower the more the back is bent
    }else{float t=smoothstep(.8,1.4,p.y);p.x*=mix(.5+.5*B.bl,B.sh,t);p.z=p.z*mix(B.bl,B.dp,t)+(B.bl-1.)*.12*(1.-t);p.y+=max(p.y-.81,0.)*(B.tl-1.)+step(1.5,position.y)*.04*smoothstep(.15,.4,B.hunch);p.x-=side*(1.-w)*.05*beat;}      // the point of the back stands .12 to .16 m over the shoulders; side: only the column without legs has it, and sways .05 m with its step, its head .03 m up and down
    {float hw=aL.x>1.5?.5:smoothstep(1.,1.4,position.y);p.y-=CH;rX(p,n,hn*hw);p.y+=CH;}
    float st=aL.x<1.5?1.-w:1.;p.y-=.81;rX(p,n,lean*st);rZ(p,n,(beat*.09*(.4+A)+B.tilt+wob*.02)*st);rY(p,n,((sl-sr)*.22+cl*.18*sin(tq*.5))*st);p.y+=.81;      // st: the foot of a figure without legs stays on the ground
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
