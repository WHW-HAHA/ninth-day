// Animated zombie: jointed low-poly geometry plus the vertex shader that walks, claws and topples it.
// Every number the CPU needs to keep feet from sliding (leg length, stance share) lives here next to the shader that uses it.
import * as THREE from 'three';
import { DAY, DAYDEAD, CAST } from './day.js';

const LEG = 0.8, STANCE = [0.56, 0.42];                              // hip to ankle; share of a cycle a foot is planted (walker, runner)
// metres travelled per walk cycle: a planted foot must move back exactly as fast as the body moves forward
export const strideLength = (amp, run) => 2 * LEG * Math.sin(amp) / (STANCE[0] + (STANCE[1] - STANCE[0]) * run);

const KIND = { leg: 0, torso: 1, head: 2, arm: 3 }, PART = { skin: 0, top: 1, legs: 2, eye: 3, raw: 4, hair: 5, sleeve: 6 };

class Figure {
  constructor() { this.p = []; this.n = []; this.c = []; this.l = []; this.i = []; }
  // stacked ellipses joined into a tube; ring = [y, rx, rz, z, x, lower, part?]. lower: 0 upper bone, 1 lower bone, between = bent skin
  loft(kind, side, part, col, sides, rings, { cap = false, bottom = false, turn = 0 } = {}) {
    const p = [], idx = [], base = this.p.length / 3;
    for (const [y, rx, rz, z = 0, x = 0] of rings) for (let j = 0; j < sides; j++) { const a = (j + turn) / sides * Math.PI * 2; p.push(x + Math.sin(a) * rx, y, z + Math.cos(a) * rz); }
    for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < sides; j++) { const a = i * sides + j, b = i * sides + (j + 1) % sides; idx.push(a, b, a + sides, b, b + sides, a + sides); }
    const t = (rings.length - 1) * sides;
    if (cap) for (let j = 1; j + 1 < sides; j++) idx.push(t, t + j, t + j + 1);
    if (bottom) for (let j = 1; j + 1 < sides; j++) idx.push(0, j + 1, j);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals();
    const c = new THREE.Color(col);
    rings.forEach(r => { for (let j = 0; j < sides; j++) { this.c.push(c.r, c.g, c.b); this.l.push(KIND[kind], side, r[5] ?? 0, PART[r[6] ?? part]); } });
    this.p.push(...p); this.n.push(...g.attributes.normal.array); this.i.push(...idx.map(k => k + base));
  }
  // faces: any of x X y Y z Z (upper case = positive side); leave out the ones nobody can see
  box(kind, side, part, col, [x, y, z], [w, h, d], lower = 0, faces = 'xXyYzZ') {
    const c = new THREE.Color(col), F = { X: [1, 0, 0], x: [-1, 0, 0], Y: [0, 1, 0], y: [0, -1, 0], Z: [0, 0, 1], z: [0, 0, -1] };
    for (const f of faces) {
      const N = new THREE.Vector3(...F[f]), U = new THREE.Vector3(...(Math.abs(N.y) ? [1, 0, 0] : [0, 1, 0])), V = N.clone().cross(U), b = this.p.length / 3;
      for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        this.p.push(x + (N.x + U.x * u + V.x * v) * w / 2, y + (N.y + U.y * u + V.y * v) * h / 2, z + (N.z + U.z * u + V.z * v) * d / 2);
        this.n.push(N.x, N.y, N.z); this.c.push(c.r, c.g, c.b); this.l.push(KIND[kind], side, lower, PART[part]);
      }
      this.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
  }
}

// Rain-soaked, months-old clothing and dead skin. The style sheet's own palette reads as shop-window mannequins up close.
const DEAD = DAY ? DAYDEAD : { skin: ['#38432f', '#414731', '#2f3b2d', '#454632'], tops: ['#121417', '#1a1815', '#11161a', '#1e1a16', '#171514', '#1c1412', '#141914', '#211f1c'], legs: ['#0d0f13', '#12100e', '#0c0e0f', '#141312'] };
const W = '#ffffff', HAIR = '#1f1c19', SHOE = '#1d1a1a';
function near() {
  const f = new Figure();
  f.loft('torso', 0, 'top', W, 8, [[0.71, 0.225, 0.175], [0.98, 0.195, 0.145, 0.01], [1.2, 0.235, 0.165, 0.0], [1.4, 0.25, 0.145, -0.02], [1.5, 0.1, 0.09, 0.0]], { cap: true });
  f.loft('head', 0, 'skin', W, 6, [[1.42, 0.075, 0.075, 0.02], [1.6, 0.065, 0.07, 0.03]]);
  f.loft('head', 0, 'skin', W, 8, [[1.55, 0.07, 0.08, 0.07], [1.64, 0.125, 0.14, 0.05], [1.76, 0.15, 0.175, 0.03], [1.87, 0.13, 0.155, 0.02], [1.94, 0.06, 0.08, 0.01]], { cap: true, bottom: true });
  f.loft('head', 0, 'hair', HAIR, 8, [[1.7, 0.14, 0.13, -0.07], [1.86, 0.162, 0.165, -0.015], [1.965, 0.08, 0.1, -0.01]], { cap: true });
  f.box('head', 0, 'raw', '#160c0e', [0, 1.632, 0.17], [0.11, 0.06, 0.05], 0, 'ZyY');
  for (const s of [-1, 1]) {
    f.box('head', s, 'eye', W, [s * 0.075, 1.755, 0.19], [0.05, 0.036, 0.04], 0, 'ZYxX');
    f.loft('arm', s, 'sleeve', W, 6, [[0.76, 0.045, 0.05, 0, s * 0.33, 1, 'skin'], [1.05, 0.058, 0.062, 0, s * 0.33, 0.5, 'skin'], [1.12, 0.07, 0.075, 0, s * 0.33, 0], [1.44, 0.085, 0.085, 0, s * 0.31, 0]], { cap: true });
    f.box('arm', s, 'skin', '#c9c4b4', [s * 0.33, 0.68, 0.01], [0.05, 0.18, 0.09], 1);
    f.loft('leg', s, 'legs', W, 6, [[0.07, 0.065, 0.07, 0, s * 0.13, 1], [0.44, 0.08, 0.085, 0, s * 0.13, 0.5], [0.64, 0.09, 0.1, 0, s * 0.125, 0], [0.88, 0.075, 0.09, 0, s * 0.09, 0]]);
    f.box('leg', s, 'raw', SHOE, [s * 0.13, 0.055, 0.055], [0.13, 0.11, 0.3], 2, 'xXYzZ');
  }
  return f;
}
function mid() {
  const f = new Figure();
  f.loft('torso', 0, 'top', W, 6, [[0.71, 0.225, 0.175], [1.2, 0.24, 0.17], [1.46, 0.2, 0.12, -0.02]], { cap: true });
  f.loft('head', 0, 'skin', W, 5, [[1.45, 0.07, 0.08, 0.03], [1.68, 0.15, 0.165, 0.045], [1.87, 0.13, 0.15, 0.02]], { turn: 0.5 });
  f.loft('head', 0, 'hair', HAIR, 5, [[1.72, 0.15, 0.13, -0.06], [1.94, 0.11, 0.13, 0.0]], { cap: true, turn: 0.5 });
  for (const s of [-1, 1]) {
    f.box('head', s, 'eye', W, [s * 0.075, 1.755, 0.17], [0.055, 0.042, 0.05], 0, 'Z');
    f.loft('arm', s, 'sleeve', W, 4, [[0.6, 0.05, 0.065, 0, s * 0.33, 1, 'skin'], [1.05, 0.066, 0.07, 0, s * 0.33, 0.5, 'skin'], [1.45, 0.095, 0.09, 0, s * 0.31, 0]]);
    f.loft('leg', s, 'legs', W, 4, [[0.05, 0.08, 0.085, 0, s * 0.13, 1], [0.44, 0.095, 0.1, 0, s * 0.13, 0.5], [0.86, 0.085, 0.1, 0, s * 0.095, 0]]);
    f.box('leg', s, 'raw', SHOE, [s * 0.13, 0.05, 0.06], [0.13, 0.1, 0.29], 2, 'xXYZ');
  }
  return f;
}
function far() {
  const f = new Figure();
  f.loft('torso', 0, 'top', W, 4, [[0.78, 0.2, 0.17], [1.46, 0.3, 0.2]], { cap: true, turn: 0.5 });
  f.loft('head', 0, 'skin', W, 4, [[1.48, 0.1, 0.12, 0.04], [1.82, 0.17, 0.19, 0.03]], { turn: 0.5 });
  f.loft('head', 0, 'hair', HAIR, 4, [[1.79, 0.18, 0.2, 0.0], [1.95, 0.12, 0.14, 0.0]], { cap: true, turn: 0.5 });
  f.box('head', 0, 'eye', W, [0, 1.755, 0.15], [0.19, 0.042, 0.05], 0, 'Z');
  for (const s of [-1, 1]) {
    f.loft('arm', s, 'skin', W, 3, [[0.64, 0.055, 0.055, 0, s * 0.33, 0], [1.42, 0.07, 0.07, 0, s * 0.33, 0]]);
    f.loft('leg', s, 'legs', W, 3, [[0, 0.1, 0.11, 0, s * 0.13, 0], [0.85, 0.12, 0.13, 0, s * 0.12, 0]]);
  }
  return f;
}
const BUILD = [near, mid, far];

// places of the figures one instance stands for: the leader is in front so companions never poke through what it leans on
export const GROUP = { 1: [[0, 0, 0]], 2: [[0, 0, 0], [0.72, -0.62, 0.413]], 3: [[0, 0, 0], [-0.78, -0.72, 0.413], [0.62, -0.95, 0.737]] };

export function walkerGeometry(level, figures = 1) {
  const f = BUILD[level](), g = new THREE.InstancedBufferGeometry(), n = f.p.length / 3, rep = a => GROUP[figures].flatMap(() => a);
  g.setAttribute('position', new THREE.Float32BufferAttribute(rep(f.p), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(rep(f.n), 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(rep(f.c), 3)); g.setAttribute('aL', new THREE.Float32BufferAttribute(rep(f.l), 4));
  if (figures > 1) g.setAttribute('aF', new THREE.Float32BufferAttribute(GROUP[figures].flatMap(o => Array.from({ length: n }, () => o).flat()), 3));
  g.setIndex(GROUP[figures].flatMap((_, k) => f.i.map(i => i + k * n)));
  g.userData.tris = f.i.length / 3 * figures; g.userData.verts = n * figures; return g;
}

/* Instance data: iA = x, y, z, heading.  iB = walk phase, stride angle (rad), claw 0..1, runner 0..1.
   iC = seed, scale / 2, seconds dead / 8 (0 = alive), direction of fall / 2pi */
const VERT_PARS = `
attribute vec4 aL,iA,iB,iC;
#ifdef GROUPED
attribute vec3 aF;
#else
#define aF vec3(0.)
#endif
uniform float uT,uPx;uniform vec3 uSkin[4],uTop[8],uLeg[4];varying float vEye,vRim;vec3 hP,hN,hC;
float hh(float x){return fract(sin(x*91.73+.37)*4375.85);}
void rX(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.yz=vec2(p.y*c-p.z*s,p.y*s+p.z*c);n.yz=vec2(n.y*c-n.z*s,n.y*s+n.z*c);}
void rZ(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xy=vec2(p.x*c-p.y*s,p.x*s+p.y*c);n.xy=vec2(n.x*c-n.y*s,n.x*s+n.y*c);}
void rY(inout vec3 p,inout vec3 n,float a){float c=cos(a),s=sin(a);p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);}
// x: foot position -1..1, linear while planted so the sole does not slide; y: lift while swinging forward
vec2 step1(float u,float d){if(u<d)return vec2(1.-2.*u/d,0.);float w=(u-d)/(1.-d);return vec2(-1.+2.*w*w*(3.-2.*w),sin(w*PI));}
void horde(){
  float sd=fract(iC.x+aF.z),h1=hh(sd),h2=hh(sd+1.),h3=hh(sd+2.),h4=hh(sd+3.),h5=hh(sd+4.);
  float ph=fract(iB.x+aF.z*3.7),A=iB.y,cl=iB.z,run=iB.w,sA=sin(A),d=mix(${STANCE[0].toFixed(2)},${STANCE[1].toFixed(2)},run),side=aL.y,w=aL.z;
  float dead=iC.z>0.?max(iC.z*8.-h4*.12,0.):0.,k=min(dead/.42,1.);k*=k;float limp=smoothstep(0.,.35,dead);
  k-=step(.42,dead)*.07*abs(sin((dead-.42)*11.))*exp(-(dead-.42)*7.);
  vec2 L=step1(ph,d),Rr=step1(fract(ph+.5),d);float sl=L.x*sA,sr=Rr.x*sA,cA=cos(A);
  float drop=${LEG.toFixed(2)}*(1.-max(L.y>0.?cA:sqrt(1.-sl*sl),Rr.y>0.?cA:sqrt(1.-sr*sr)))*(1.-limp);
  float wob=sin(uT*(1.1+h1)+sd*40.),beat=sin(ph*PI2),tq=uT*(4.2+2.6*h2)+sd*50.;
  float lean=mix(mix(.12+.26*h1,.5+.12*h1,run),.3+.12*sin(tq*.5),cl)+wob*.04;lean*=1.-limp;
  vec3 p=position,n=normal;
  if(aL.x<.5){
    vec2 g=side<0.?L:Rr;float lame=abs(side-(h3<.5?-1.:1.))<.5&&h4<.6?mix(.3,1.,run):1.;                 // most drag one foot
    float th=asin(g.x*sA),kn=g.y*(.2+1.25*A+.75*run)*lame+.03;float up=-(th+kn*.5);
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
      if(aL.w>2.5&&aL.w<3.5){                                                                             // eyes never shrink below about a pixel, or a far crowd twinkles
        vec3 c=vec3(side*.075,1.755,p.z);p=c+(p-c)*clamp(distance(cameraPosition,iA.xyz)*uPx*.8/.042,1.,2.2);}
      vec3 j=vec3(0.,1.47,.02);p-=j;rZ(p,n,(h4-.5)*.75+beat*.05);rX(p,n,-lean*.55+(h5-.5)*.3+cl*.12*sin(tq*.7)-limp*.3);rY(p,n,(h3-.5)*.7+wob*.12);p+=j;
    }
    p.y-=.81;rX(p,n,lean);rZ(p,n,beat*.09*(.4+A)+(h5-.5)*.16+wob*.02);rY(p,n,(sl-sr)*.22+cl*.18*sin(tq*.5));p.y+=.81;
  }
  p.y-=drop;p.xz+=vec2(wob,sin(uT*1.3+sd*70.))*.02*p.y*(1.-limp);p*=iC.y*2.;
  float q=iC.w*PI2-iA.w+(h1-.5)*.9*step(.001,dead);vec2 F=vec2(sin(q),cos(q));
  float an=k*1.5,c=cos(an),s=sin(an),a=dot(p.xz,F),na=dot(n.xz,F);
  p.xz+=F*(a*c+p.y*s-a);p.y=p.y*c-a*s+.17*k;n.xz+=F*(na*c+n.y*s-na);n.y=n.y*c-na*s;
  p.xz+=aF.xy;rY(p,n,iA.w);hP=p+iA.xyz;hN=n;
  float pt=aL.w;vec3 skin=uSkin[int(h1*3.99)],top=uTop[int(h2*7.99)]*mix(vec3(1.),vec3(1.7,.7,.6),run*.7);
  hC=pt<.5?skin:pt<1.5?top:pt<2.5?uLeg[int(h3*3.99)]:pt<3.5?vec3(.03):pt<4.5?vec3(1.):pt<5.5?vec3(.45+h4*.9):h5<.5?top:skin;
  vEye=pt>2.5&&pt<3.5?1.-limp:0.;vRim=smoothstep(.3,1.,normalize(n).y)*(1.-limp*.85);
}`;

/** Wet shoulders catching the sky: without it a crowd walking away from the camera at night cannot be seen. Dawn turns it off. */
export const uRim = { value: DAY ? 0 : 1 };

// Starts from the shared horde material, so whatever that material learns later (dark blocks, dawn) applies here too.
export function walkerMaterial(base, uniforms, palette, eyeColor, grouped) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), cols = a => a.map(c => new THREE.Color(c)), fill = (a, n) => Array.from({ length: n }, (_, i) => a[i % a.length]);
  const own = { ...uniforms, uRim, uSkin: { value: fill(cols(DEAD.skin), 4) }, uTop: { value: fill(cols(DEAD.tops), 8) }, uLeg: { value: fill(cols(DEAD.legs), 4) }, uEye: { value: new THREE.Color(palette.eyes).multiply(eyeColor) } };
  if (grouped) mat.defines = { GROUPED: 1 };
  const put = (src, tag, code) => { if (!src.includes(tag)) throw new Error('walker shader: missing ' + tag); return src.replace(tag, code); };
  mat.onBeforeCompile = (sh, r) => {
    base.onBeforeCompile(sh, r); Object.assign(sh.uniforms, own);
    let v = put(sh.vertexShader, '#include <common>', '#include <common>\n' + VERT_PARS);
    v = put(v, '#include <color_vertex>', '#include <color_vertex>\nhorde();vColor.rgb*=hC;');
    v = put(v, '#include <beginnormal_vertex>', 'vec3 objectNormal=hN;');
    sh.vertexShader = put(v, '#include <project_vertex>', 'transformed=hP;vWP=hP;vWN=hN;\n#include <project_vertex>');
    const f = put(sh.fragmentShader, '#include <common>', '#include <common>\nvarying float vEye,vRim;uniform vec3 uEye;uniform float uRim;');
    sh.fragmentShader = put(f, '#include <opaque_fragment>', DAY ? '#include <opaque_fragment>' : 'outgoingLight+=vec3(.06,.088,.118)*vRim*uRim;if(vEye>.02)outgoingLight=uEye*vEye;\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey = () => 'walker' + base.customProgramCacheKey();
  return mat;
}

// soft dark patch under each body, sharing the instance buffers of the figure it belongs to
export function blobGeometry(figures) {
  const g = new THREE.InstancedBufferGeometry(), at = GROUP[figures], q = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  g.setAttribute('position', new THREE.Float32BufferAttribute(at.flatMap(o => q.flatMap(([a, b]) => [a, 0, b])), 3)); g.setAttribute('aF', new THREE.Float32BufferAttribute(at.flatMap(o => [...o, ...o, ...o, ...o]), 3));
  g.setIndex(at.flatMap((_, k) => [0, 2, 1, 0, 3, 2].map(i => i + k * 4))); return g;
}
export const blobMaterial = (long = false) => DAY ? dayBlob(long) : new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
  vertexShader: `attribute vec3 aF;attribute vec4 iA,iC;varying vec2 q;varying float a;void main(){q=position.xz;float t=iC.z*8.;a=t>0.?max(1.-t*5.,smoothstep(.5,1.,t)*.8):1.;
    float s=sin(iA.w),c=cos(iA.w);vec2 o=aF.xy+position.xz*vec2(1.05,.85);if(t>.5)o+=vec2(sin(iC.w*6.2832-iA.w),cos(iC.w*6.2832-iA.w))*.9;vec2 w=vec2(o.x*c+o.y*s,o.y*c-o.x*s);gl_Position=projectionMatrix*viewMatrix*vec4(iA.x+w.x,iA.y+.045,iA.z+w.y,1.);}`,
  fragmentShader: 'varying vec2 q;varying float a;void main(){float k=1.-dot(q,q);if(k<0.)discard;gl_FragColor=vec4(0.,0.,0.,k*.5*a);}' });

/* ---------- daylight ---------- */
// Low tier has no moving shadow map, so the patch is stretched away from the sun instead; elsewhere it is only the contact under the feet.
const dayBlob = long => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { fall: { value: new THREE.Vector2(...CAST) } },
  vertexShader: `attribute vec3 aF;attribute vec4 iA,iC;uniform vec2 fall;varying vec2 q;varying float a;void main(){q=position.xz;float t=iC.z*8.;a=t>0.?max(1.-t*5.,smoothstep(.5,1.,t)*.8):1.;
    float s=sin(iA.w),c=cos(iA.w);vec2 o=aF.xy;${long ? 'float up=t>0.?max(1.-t*2.4,.12):1.;' : 'o+=position.xz*vec2(.62,.55);'}if(t>.5)o+=vec2(sin(iC.w*6.2832-iA.w),cos(iC.w*6.2832-iA.w))*.9;vec2 w=vec2(o.x*c+o.y*s,o.y*c-o.x*s);
    ${long ? 'vec2 d=normalize(fall);float L=length(fall)*1.75*up;w+=d*(L*.5)+d*position.x*(L*.5+.35)+vec2(-d.y,d.x)*position.z*.40;' : ''}gl_Position=projectionMatrix*viewMatrix*vec4(iA.x+w.x,iA.y+.045,iA.z+w.y,1.);}`,
  fragmentShader: `varying vec2 q;varying float a;void main(){float k=1.-dot(q,q);if(k<0.)discard;gl_FragColor=vec4(.018,.014,.016,${long ? 'smoothstep(0.,.5,k)*.55' : 'k*.42'}*a);}` });
/** Draws the same walking figures into the moving-shadow map. */
export function walkerShadowMaterial(uniforms, grouped) {
  const m = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), fill = n => Array.from({ length: n }, () => new THREE.Color()); if (grouped) m.defines = { GROUPED: 1 };
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, uniforms, { uSkin: { value: fill(4) }, uTop: { value: fill(8) }, uLeg: { value: fill(4) } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_PARS).replace('#include <project_vertex>', 'horde();transformed=hP;\n#include <project_vertex>'); };
  m.customProgramCacheKey = () => 'walkershadow' + grouped; return m;
}
