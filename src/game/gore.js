// Blood. Two layers, both worked out on the graphics card from the bodies of crowd-sim.js, so a death costs the CPU nothing:
//   ground: one map of the district (rgba8, 528 m a side). Ten times a second every body that has just come down prints its own stain into it; kills out of sight are added as blots from
//           the events. The ground shaders read it (night: look.js, day: day.js), so it takes the light of the street like the asphalt does. It stays for the match and pales slowly.
//   air:    one draw for everything that flies: the spray out of the back of a body that was shot, and per explosion a dark mist and torn pieces.
// Colour (C-171): a near-black brown everywhere, in the air a dark red-brown. Nothing of it may read as red: red that shines is LOGOS and the alarms. How much of a street it may cover: BLOOD_ROOM in day.js.
// Rules, colours and limits: .claude/skills/ls-fx-audio, 血. Everything comes from the `kills` events, which online clients get as well.
import * as THREE from 'three';
import { STATE_GLSL } from './crowd-sim.js';
import { AIR, NIGHT, airUniforms } from './airlight.js';
import { NOISE_LITE } from '../lite.js';
import { N3, G } from './look.js';
import { DU, BOX, across } from './day.js';
import { layout as L } from '../shared/layout.js';

const HALF = BOX / 2, N = L.grid.n, OUT = L.size / 2, SLOTS = 24, BURSTS = 6, BEAT = 0.1, LAND = 0.36;
// spray: bodies that may spray at once. bursts: explosions at once, each with `mist` clouds and `bits` pieces. map: texels along a side
const LIMIT = { high: { spray: 220, bursts: 6, mist: 9, bits: 27, map: 2048 }, mid: { spray: 110, bursts: 5, mist: 6, bits: 14, map: 2048 }, pad: { spray: 36, bursts: 3, mist: 4, bits: 7, map: 1024 }, low: { spray: 0, bursts: 0, mist: 0, bits: 0, map: 1024 } };
const FADE = [1, NIGHT ? 9 : 45, 3];                                      // out of 255, every two seconds: gathered (every third time), wet, single stains. By day wet is the colour of fresh blood: gone in about 10 s, so bright red means somebody is dying there now. At night it is only the gloss, and that stays for a minute

/* Droplet k of a body, metres a second: along the shot, across it, up. The spray in the air and its drops on the ground use the same numbers, so they meet. */
const SPURT = `
vec3 spurt(float s,int k){float f=float(k)*7.31+s*53.;return vec3(1.4+4.6*hh(f),(hh(f+1.3)-.5)*2.2,.3+2.4*hh(f+2.7));}
float fallT(float up,float h){return (up+sqrt(up*up+19.6*h))/9.8;}
vec2 pushed(Body b){return b.mode!=FLAT&&dot(b.v,b.v)>1e-5?normalize(b.v):vec2(sin(b.ph*6.2831853),cos(b.ph*6.2831853));}
`;

/* ---------- prints on the ground: r gathered (adds up), g wet (adds up, dries fast), a single stains (the strongest wins) ---------- */
const PRINT_V = `precision highp float;precision highp int;precision highp usampler2D;precision highp sampler2D;in float position;
uniform usampler2D s0,s1;uniform sampler2D tHeap;uniform int uLive;uniform float uT,uD,uTex;uniform vec4 uS0[${SLOTS}],uS1[${SLOTS}];
flat out vec4 A,B,C;                                                      // A: middle (texels), reach (m), kind. B: direction, strength, seed. C: added, wet, pool radius, first time
${STATE_GLSL}${SPURT}
void main(){int i=gl_VertexID;vec2 p;gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;
  if(i<${SLOTS}){A.w=uS0[i].w;A.z=uS0[i].z;if(A.z<=0.)return;p=uS0[i].xy;B=vec4(uS1[i].xy,uS1[i].z,uS1[i].w);C=vec4(uS1[i].z,1.,0.,1.);}
  else if((i-=${SLOTS})<uLive){
    Body b=body(s0,s1,i);if(b.mode<DEAD||b.t<=0.||b.t>3.2)return;vec2 F=vec2(sin(b.ph*6.2831853),cos(b.ph*6.2831853)),d=pushed(b);float t=b.t;p=b.p;B=vec4(d,.95,b.seed);
    if(b.mode==FLAT){if(t<.08||t>=.08+uD)return;A=vec4(0.,0.,2.7,3.);p+=d*.9;C=vec4(.05,1.,0.,1.);}
    else{float at=b.mode==DROP?${LAND}:1.5;bool now=t>=at&&t<at+uD;if(!now&&(t<at||b.air>.05))return;A=vec4(0.,0.,now?3.1:1.3,1.);p+=now?vec2(0.):F*1.05;
      C=vec4(now?.036:0.,now?.8:.06,(.30+.50*hh(b.seed+3.))*(.45+.55*smoothstep(at,3.,t)),now?1.:0.);if(now)B.w=b.seed;}
  }else{i-=uLive;int k=i*2;vec4 a=texelFetch(tHeap,ivec2(k&127,k>>7),0),c=texelFetch(tHeap,ivec2((k&127)+1,k>>7),0);float t=uT-c.z;if(t<0.||t>=uD)return;p=a.xz+vec2(sin(c.y),cos(c.y))*.9;A=vec4(0.,0.,1.5,1.);B=vec4(1.,0.,.85,c.x);C=vec4(.02,.3,.75,0.);}
  vec2 q=(p+${HALF}.)/${BOX}.;A.xy=q*uTex;gl_PointSize=ceil(A.z*2.*uTex/${BOX}.)+2.;gl_Position=vec4(q*2.-1.,0.,1.);}`;
const PRINT_F = `precision highp float;flat in vec4 A,B,C;uniform float uTex;out vec4 o;
float hh(float x){return fract(sin(x*91.73+.37)*4375.85);}${SPURT.replace(/vec2 pushed[^\n]*\n/, '')}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}
void main(){if(any(lessThan(gl_FragCoord.xy,vec2(2.)))||any(greaterThan(gl_FragCoord.xy,vec2(uTex-2.))))discard;
  float m=${BOX}./uTex,s=B.w*97.;vec2 d=(gl_FragCoord.xy-A.xy)*m;float r=length(d)/A.z,a=0.,add=0.;if(r>1.)discard;vec2 q=vec2(dot(d,B.xy),dot(d,vec2(-B.y,B.x)));
  if(A.w<.5){float n=n2(d*1.1+s)*.65+n2(d*2.3+s)*.35;a=smoothstep(.72-.42*B.z,.95-.42*B.z,n)*(1.-smoothstep(.6,1.,r))*.8;add=C.x*(1.-r*r)*(.5+n);}          // several bodies out of sight
  else if(A.w<1.5){                                                        // one body: the pool under it, and once the drops that flew past it
    float e=m*.7,R=max(C.z,m*.8);if(C.w>.5){vec2 c=vec2(1.05,0.);a=(1.-smoothstep(R*.55-e*.5,R*.55+e,length(q-c)))*.8;add=C.x*max(0.,1.-dot(q-c,q-c)*.35);
      for(int k=0;k<6;k++){vec3 v=spurt(B.w,k);vec2 l=vec2(v.x,v.y)*fallT(v.z,1.25);float w=.07+.10*hh(s+float(k)),x=clamp(dot(q,l)/dot(l,l),.72,1.);a=max(a,(1.-smoothstep(w,w+e,length(q-l*x)))*min(1.,.45+w/e));}}
    else{float w=(n2(d*2.6+s)-.5)*.5;a=(1.-smoothstep(R-e*.6,R+e*.6,length(d*vec2(1.,1.+.35*hh(s)))+w*R))*.97;add=C.x*(1.-r);}}
  else if(A.w<2.5){                                                        // an explosion: rays outwards, broken up towards their ends, less in the burnt middle
    float an=atan(d.y,d.x),ray=n2(vec2(an*5.1+s,s))*.55+n2(vec2(an*13.+s,3.))*.6,len=.30+.75*ray*ray,brk=n2(vec2(an*9.+s,r*A.z*.9)),k=1.-smoothstep(len*.72,len,r);
    a=k*smoothstep(.30+.35*r,.62+.30*r,brk*.6+ray*.55)*(.45+.55*smoothstep(.02,.22,r))*(.55+.45*B.z);vec2 g=floor(d/.9);float c=h2(g+s);a=max(a,step(.80+.17*r,c)*(1.-smoothstep(.12+.2*fract(c*37.),.16+.2*fract(c*37.)+m,length(d-(g+.5)*.9)))*.8*B.z);add=.10*B.z*k*(1.-r);}
  else{float u=q.x/A.z,x=q.y/(.62-.22*u),f=n2(vec2(q.y*4.5+s,q.x*.55))*.6+n2(vec2(q.y*9.+s,q.x*.9))*.4;a=(1.-smoothstep(.55,1.,abs(x)+(f-.5)*.8))*smoothstep(-1.,-.72,u)*(1.-smoothstep(.25,1.,u+(f-.5)*.9))*mix(1.,smoothstep(.30,.62,f),.5+.5*u);add=C.x*a;}
  float di=h2(gl_FragCoord.xy+s)*.98/255.;o=vec4(floor((add+di)*255.)/255.,C.y*step(.2,a),0.,a);}`;
const WIPE_V = 'in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}', WIPE_F = 'precision highp float;uniform vec4 k;out vec4 o;void main(){o=k;}';

/* ---------- in the air ---------- */
const DROPS = 6, DD = Array.from({ length: DROPS }, (_, k) => `d${k}_`).join(), AIR_V = `
uniform highp usampler2D s0,s1;uniform int uPieces,uPer,uMist;uniform float uT,uPx,uShare;uniform vec4 uB0[${BURSTS}],uB1[${BURSTS}];
flat varying vec4 ${DD};flat varying vec4 K,M;flat varying vec3 Li;varying vec2 v;                                            // d0_ and on: head and tail of every drop. K: kind, thickness, strength, size of a pixel. M: middle of the mist, radius, strength
${STATE_GLSL}${SPURT}${AIR}
vec2 see(vec3 p){return (viewMatrix*vec4(p,1.)).xy;}
void main(){
  gl_Position=vec4(3.,3.,3.,1.);v=vec2(0.);Li=vec3(0.);K=M=vec4(0.);vec4 D[${DROPS}];for(int k=0;k<${DROPS};k++)D[k]=vec4(1e5);vec3 c;float R=.2;int id=gl_InstanceID;
  if(id>=uPieces){
    Body b=body(s0,s1,id-uPieces);if(b.mode<DEAD||b.t<=0.)return;bool fly=b.mode==DEAD;float t=b.t,end=fly?1.:.72;if(t>end||hh(b.seed*31.+3.)>uShare)return;
    vec2 d=pushed(b),n=vec2(-d.y,d.x);float squash=b.mode==FLAT?.45:1.;vec3 o=vec3(b.p.x,b.y+1.25*squash,b.p.y);
    if(fly){                                                               // drips behind a body that flies
      c=vec3(b.p.x,b.y+.8,b.p.y);vec4 C=viewMatrix*vec4(c,1.);for(int k=0;k<${DROPS};k++){float l=.05+.075*float(k)*(.7+.6*hh(b.seed*9.+float(k))),l2=l+.05;vec2 j=n*(hh(b.seed*17.+float(k))-.5)*.8*l*5.;if(l>t)continue;
        vec3 h=vec3(b.p.x-b.v.x*l+j.x,max(b.y+.8-b.vy*l-6.*l*l,.1),b.p.y-b.v.y*l+j.y),q=vec3(b.p.x-b.v.x*l2+j.x,max(b.y+.8-b.vy*l2-6.*l2*l2,.1),b.p.y-b.v.y*l2+j.y);D[k]=vec4(see(h),see(q));R=max(R,distance(D[k].zw,C.xy)+.25);}
      K=vec4(0.,.075,1.-smoothstep(.7,1.,t/end),0.);float u=t/.5;M=vec4(C.xy,.45+.5*u,max(0.,1.-u)*.6);R=max(R,M.z);
    }else{
      c=o+vec3(d.x,0.,d.y)*.9;vec4 C=viewMatrix*vec4(c,1.);for(int k=0;k<${DROPS};k++){vec3 s=spurt(b.seed,k);s.xy*=mix(1.,.6,float(b.mode==FLAT));float T=fallT(s.z,1.25*squash),t1=min(t,T),t0=max(0.,min(t-.045,T));
        vec2 w=d*s.x+n*s.y;vec3 h=vec3(o.x+w.x*t1,o.y+s.z*t1-4.9*t1*t1+.05,o.z+w.y*t1),q=vec3(o.x+w.x*t0,o.y+s.z*t0-4.9*t0*t0+.05,o.z+w.y*t0);D[k]=vec4(see(h),see(q));R=max(R,distance(D[k].xy,C.xy)+.25);}
      K=vec4(0.,.085,1.-smoothstep(.8,1.,t/end),0.);float u=t/.46;M=vec4(see(o+vec3(d.x,-.15*u,d.y)*(.25+1.35*sqrt(u))),.26+.62*u,max(0.,1.-u)*.85);if(u<1.)R=max(R,distance(M.xy,C.xy)+M.z);
    }
  }else{
    int e=id/uPer,k=id-e*uPer;vec4 a=uB0[e],g=uB1[e];float t=uT-a.w,s=fract(a.w*7.13+a.x*.31)+float(k)*1.37,h1=hh(s),h2=hh(s+.31),h3=hh(s+.57),h4=hh(s+.83);bool mist=k<uMist;if(t<0.||(float(mist?k:k-uMist)+.5)/float(mist?uMist:uPer-uMist)>g.z)return;
    float an=(float(k)+h1)*2.39996,sc=clamp(a.z/12.,.35,1.);vec2 d=vec2(sin(an),cos(an));d=normalize(d+g.xy*1.3+1e-4);vec3 o=vec3(a.x,.5,a.y)+vec3(d.x,0.,d.y)*a.z*(.10+.45*h2);
    if(mist){float life=.75+.6*h3,u=t/life;if(u>1.)return;float q=(1.-exp(-3.2*t))/3.2;c=o+vec3(d.x*(7.+8.*h4)*sc*q,(5.+5.*h1)*sc*q-1.6*t*t+.5,d.y*(7.+8.*h4)*sc*q);c.y=max(c.y,.4);R=mix(.8,2.5,sqrt(u))*(.55+.5*sc);
      vec4 C=viewMatrix*vec4(c,1.);K=vec4(1.,h1*40.,1.,0.);M=vec4(C.xy,R,smoothstep(0.,.06,t)*pow(1.-u,1.3)*.8);}
    else{float life=1.5+.8*h3;if(t>life)return;vec2 w=d*(4.+9.*h3)*sc;float up=(5.+8.*h4)*mix(.7,1.,sc),T=(up+sqrt(up*up+32.*.5))/16.,t1=min(t,T),t0=max(0.,t1-.09*step(t,T));o.y=.5;
      c=o+vec3(w.x*t1,up*t1-8.*t1*t1,w.y*t1);c.y=max(c.y,.12);float z=(.13+.20*h2*h2)*(1.-smoothstep(.8,1.,t/life)),tw=t1*(9.+8.*h1)+h2*6.;vec3 ax=vec3(cos(tw)*sin(h4*6.3),sin(tw),cos(tw)*cos(h4*6.3));if(t>T)ax=normalize(vec3(ax.x,0.,ax.z)+.01);
      vec4 C=viewMatrix*vec4(c,1.);D[0]=vec4(see(c+ax*z),see(c-ax*z));vec3 b0=o+vec3(w.x*t0,up*t0-8.*t0*t0,w.y*t0);if(t<T)D[1]=vec4(C.xy,see(b0));K=vec4(2.,z*.8,1.,0.);R=max(z*2.2,t<T?distance(C.xy,D[1].zw)+.1:0.);}
  }
  ${Array.from({ length: DROPS }, (_, k) => `d${k}_=D[${k}];`).join('')}vec4 C=viewMatrix*vec4(c,1.);Li=air(c)*.3183;${NIGHT ? 'Li/=1.+1.5*max(Li.r,max(Li.g,Li.b));' : ''}K.w=-C.z*uPx;R+=K.w;v=C.xy+position.xy*R;gl_Position=projectionMatrix*vec4(v,C.z+.9,1.);}`;
const AIR_F = `flat varying vec4 ${DD};flat varying vec4 K,M;flat varying vec3 Li;varying vec2 v;${NOISE_LITE}
float seg(vec4 s){vec2 a=v-s.xy,b=s.zw-s.xy;return length(a-b*clamp(dot(a,b)/max(dot(b,b),1e-5),0.,1.));}
void main(){float a=0.,w=K.w;vec4 D[${DROPS}];${Array.from({ length: DROPS }, (_, k) => `D[${k}]=d${k}_;`).join('')}vec3 c=vec3(0.);
  if(M.w>.01){vec2 q=(v-M.xy)/M.z;float r=length(q);if(r<1.){float n=fbm(vec3(q*(K.x>.5?2.1:1.5)+K.y*3.,M.z*1.3+K.y)),m=smoothstep(.25,.62,(1.-r)*.9+(n-.5)*1.5)*M.w;c=Li*vec3(${NIGHT ? '.100,.030,.022' : '.110,.036,.026'})*(.75+.5*smoothstep(-.7,.8,q.y));a=m;c*=m;}}
  if(K.x<.5||K.x>1.5){float b=0.;for(int k=0;k<${DROPS};k++){if(D[k].x>9e4)continue;float t=K.x>1.5?(k==0?K.y:K.y*.45):K.y*(.65+.7*fract(float(k)*.618)),R=max(t,w*(K.x>1.5&&k==0?1.5:.9));b=max(b,1.-smoothstep(R-w*.6,R+w*.6,seg(D[k])));}
    b*=K.z;float hi=K.x>1.5?.65+.6*smoothstep(-1.,1.,(v.y-(D[0].y+D[0].w)*.5)/max(K.y*1.6,w)):1.;vec3 k=Li*vec3(${NIGHT ? '.075,.022,.017' : '.075,.026,.020'})*hi;c=mix(c,k,b);a=max(a,b);}
  if(a<.01)discard;gl_FragColor=vec4(c,a);}`;

export function createGore({ renderer, scene, fx, tier }) {
  let Q = LIMIT[tier] ?? LIMIT.low; const S = Q.map, raw = o => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, ...o });
  const rt = new THREE.WebGLRenderTarget(S, S, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, depthBuffer: false, stencilBuffer: false }); G.tBlood.value = DU.tStain.value = rt.texture;
  const vec = n => Array.from({ length: n }, () => new THREE.Vector4()), uT = { value: 0 }, u = { s0: { value: null }, s1: { value: null }, tHeap: { value: null }, uLive: { value: 0 }, uT, uD: { value: 0 }, uTex: { value: S }, uS0: { value: vec(SLOTS) }, uS1: { value: vec(SLOTS) } };
  const dots = new THREE.BufferGeometry(), one = new THREE.BufferGeometry(), sphere = new THREE.Sphere(); one.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); one.boundingSphere = dots.boundingSphere = sphere;
  const print = new THREE.Points(dots, raw({ uniforms: u, vertexShader: PRINT_V, fragmentShader: PRINT_F, blendEquationAlpha: THREE.MaxEquation, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor }));
  const wipe = new THREE.Mesh(one, raw({ uniforms: { k: { value: new THREE.Vector4() } }, vertexShader: WIPE_V, fragmentShader: WIPE_F, blendEquation: THREE.ReverseSubtractEquation }));
  const s1 = new THREE.Scene(), s2 = new THREE.Scene(), cam = new THREE.Camera(); print.frustumCulled = wipe.frustumCulled = false; s1.add(print); s2.add(wipe); s1.matrixWorldAutoUpdate = s2.matrixWorldAutoUpdate = false;

  const tri = new THREE.InstancedBufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-1.7321, -1, 0, 1.7321, -1, 0, 0, 2, 0], 3)); tri.instanceCount = 0;
  const au = { s0: u.s0, s1: u.s1, uT, uPx: fx?.uPx ?? { value: 0.001 }, uShare: { value: 1 }, uPieces: { value: 0 }, uPer: { value: 1 }, uMist: { value: 0 }, uB0: { value: vec(BURSTS) }, uB1: { value: vec(BURSTS) }, tN3: { value: N3 }, ...airUniforms() };
  const air = new THREE.Mesh(tri, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: au, vertexShader: AIR_V, fragmentShader: AIR_F }));
  air.frustumCulled = false; air.layers.set(1); air.renderOrder = 4; air.name = 'gore'; air.visible = false; scene.add(air);

  const cc = new THREE.Color(), queue = [], far = new Float32Array(N * N), born = new Float64Array(BURSTS).fill(-99), fresh = new Float32Array(10); let time = 0, since = 0, wait = 0, busy = 0, faded = 0, turn = 0, share = 1, freshT = 0;
  function pass(what) {
    const target = renderer.getRenderTarget(), auto = renderer.autoClear, shadow = renderer.shadowMap.needsUpdate, alpha = renderer.getClearAlpha(); renderer.getClearColor(cc); renderer.shadowMap.needsUpdate = false; renderer.autoClear = false; renderer.setRenderTarget(rt);
    if (what) renderer.render(what, cam); else { renderer.setClearColor(0, 0); renderer.clear(true, false, false); renderer.setClearColor(cc, alpha); } renderer.setRenderTarget(target); renderer.autoClear = auto; renderer.shadowMap.needsUpdate = shadow;
  }
  /** kind 0: several bodies nobody saw fall. 2: an explosion. k: how much, 0..1. */
  const blot = (x, z, r, kind, k) => { if (queue.length < 400) queue.push([x, z, r, kind, k]); };
  function prints() {
    const n = Math.min(SLOTS, queue.length); for (let i = 0; i < SLOTS; i++) { const o = u.uS0.value[i]; if (i >= n) { o.z = 0; continue; } const [x, z, r, kind, k] = queue[i]; o.set(x, z, r, kind); u.uS1.value[i].set(1, 0, k, Math.random()); } queue.splice(0, n);
    pass(s1);
  }
  const self = {
    mesh: air, texture: rt.texture,
    /** The crowd is built again when the quality changes: here is the new one. count: most bodies, the fallen included. */
    attach(sim, heap, count, name) { u.s0 = au.s0 = sim.s0; u.s1 = au.s1 = sim.s1; u.tHeap.value = heap; dots.setAttribute('position', new THREE.BufferAttribute(new Uint8Array(count + SLOTS), 1)); Q = LIMIT[name] ?? LIMIT.low; au.uPer.value = Math.max(1, Q.mist + Q.bits); au.uMist.value = Q.mist; born.fill(-99); },
    /** One kill of the match. n: in bodies shown. seen: they fall in the picture, so each of them prints his own stain. */
    kill(x, z, r, n, blast, power, dx, dz, seen) {
      if (n < 0.05 || self.still) return; busy = time;
      if (!seen) { const i = Math.floor((x + OUT) / 4), j = Math.floor((z + OUT) / 4), c = j * N + i; if (i < 0 || j < 0 || i >= N || j >= N) return; const m = far[c] += n; if (m > 5) { far[c] = 0; blot(x + (Math.random() - 0.5) * 3, z + (Math.random() - 0.5) * 3, Math.max(2.8, Math.min(6, r)), 0, Math.min(1, m / 16)); } }
      else fresh[freshT | 0] += n;
      if (!blast) return; blot(x + dx * r * 0.3, z + dz * r * 0.3, r * 1.15, 2, Math.min(1, 0.25 + n / 30)); if (!seen || !Q.bursts) return;
      let i = 0; for (let k = 0; k < Q.bursts; k++) { const b = au.uB0.value[k]; if (time - born[k] < 0.12 && Math.hypot(b.x - x, b.y - z) < r * 0.5) { au.uB1.value[k].z = Math.min(1, au.uB1.value[k].z + n / 26); return; } if (born[k] < born[i]) i = k; }
      if (time - born[i] < 0.5) return; born[i] = time; au.uB0.value[i].set(x, z, r, time % 3600); au.uB1.value[i].set(dx, dz, Math.min(1, 0.2 + n / 26), power);
    },
    /** After the crowd has moved by dt. live: places in use. heaps: the fallen that stay. far: the picture is too small for drops. */
    frame(dt, now, live, heaps, wide) {
      time = now; uT.value = now % 3600; since += dt; wait += dt; u.uLive.value = self.still ? 0 : live;
      freshT += dt * 10; if (freshT >= 10) freshT -= 10; fresh[(freshT + 1) % 10 | 0] = 0;
      if (wait >= BEAT && (now - busy < 9 || queue.length)) {
        if ((faded += wait) > 2) { faded = 0; wait = 0; turn = (turn + 1) % 3; wipe.material.uniforms.k.value.set(turn ? 0 : FADE[0] / 255, FADE[1] / 255, 0, FADE[2] / 255); pass(s2); }          // takes the place of a print, whose turn then covers both
        else { wait = 0; u.uD.value = since; since = 0; dots.setDrawRange(0, SLOTS + live + heaps); prints(); }
      } else if (now - busy >= 9) { since = 0; if ((faded += dt) > 2) { faded = 0; if (now - busy < 900) { turn = (turn + 1) % 3; wipe.material.uniforms.k.value.set(turn ? 0 : FADE[0] / 255, FADE[1] / 255, 0, FADE[2] / 255); pass(s2); } } }
      let top = 0; for (let k = 0; k < Q.bursts; k++) if (now - born[k] < 2.4) top = k + 1; const pieces = top * au.uPer.value, dying = fresh.reduce((a, b) => a + b, 0), room = fx ? Math.max(0, fx.limit.parts - fx.stats().particles - pieces) : 1e6, want = Math.min(1, Math.min(Q.spray, room) / Math.max(1, dying));
      share += (want - share) * (want < share ? 1 : Math.min(1, dt * 3)); au.uShare.value = share; au.uPieces.value = pieces; const spray = dying > 0.2 && Q.spray > 0 && !self.still;
      tri.instanceCount = pieces + (spray ? live : 0); air.visible = tri.instanceCount > 0 && !wide; self.count = wide ? 0 : Math.round(pieces + Math.min(dying * share, dying));
    },
    /** At dawn whoever is left just drops in the light: no blood. */
    still: false, count: 0,
    /** A new match: clean streets, or as they must look after `killed` have fallen, for whoever joins in the middle. */
    reset(killed = 0) {
      self.still = false; queue.length = 0; far.fill(0); born.fill(-99); fresh.fill(0); pass(null); busy = killed ? time : -99; const k = Math.min(1, killed / 9000); if (!k) return;
      for (const q of L.GATES) if (!q.line) for (let i = 0, n = Math.round(4 + 30 * k); i < n; i++) { const v = 1.5 + Math.random() ** 1.5 * 26, w = (Math.random() * 2 - 1) * (q.half + 2); blot(q.x + q.d[0] * v + across(q)[0] * w, q.z + q.d[1] * v + across(q)[1] * w, 3.5 + Math.random() * 3, 0, 0.3 + 0.6 * k); }
    },
    dispose() { scene.remove(air); rt.dispose(); dots.dispose(); one.dispose(); tri.dispose(); for (const m of [print, wipe, air]) m.material.dispose(); },
  };
  pass(null); return self;
}
