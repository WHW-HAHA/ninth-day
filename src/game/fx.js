// Fire, smoke, tracers, trails, flashes and rain. Everything is written once into a handful of buffers and animated in the vertex shader,
// so an explosion costs the CPU a few dozen numbers and nothing afterwards. Rules and limits: .claude/skills/ls-fx-audio.
// What is drawn: particles 1 call, tracers 1, smoke trails 1, marks on the ground 1 (marks.js), guides 1 (guides.js); the units' own spray is one more (unit-fx.js).
import * as THREE from 'three';
import { rng } from '../builder.js';
import { G, VOL, look } from './look.js';
import { DAY, DU, BEAM } from './day.js';
import { layout as L } from '../shared/layout.js';
import { AIR, NIGHT, airUniforms, tickAir } from './airlight.js';
import { Pool, PREMUL, quad } from './pool.js';
import { createMarks } from './marks.js';
import { createGuides } from './guides.js';
import { C } from '../art/tokens.js';
import { FX, COLUMNS } from './fx-level.js';

const HALF = 256, R = rng(77), TAU = Math.PI * 2, { sin, cos, sqrt, max, min, round, floor, hypot } = Math;
/** Nothing comes down twice alike (ART-051): five numbers out of where and when. turn: all the way round; size 0.7 to 1.4; ratio, breadth to length, 0.75 to 1.3; flip: 1 or -1, seen in a mirror; dx, dz: off its place, a share of its own size, up to 0.2.
 *  Smoke, burns, craters and fireballs all take theirs from here; the shader of the particles does the same with its own seed (sd). One object, written over at every call. */
const VARY = { turn: 0, size: 1, ratio: 1, flip: 1, dx: 0, dz: 0 }, h1 = v => { const q = Math.sin(v) * 43758.5453; return q - Math.floor(q); };
export function vary(x, z, t) { const s = x * 12.9898 + z * 78.233 + t * 37.719, V = VARY, q = h1(s + 5.1); V.turn = h1(s) * TAU; V.size = 0.7 + 0.7 * h1(s + 1.7); V.ratio = 0.75 + 0.55 * h1(s + 2.9); V.flip = h1(s + 4.3) < 0.5 ? -1 : 1; const d = 0.2 * Math.sqrt(h1(s + 6.7)); V.dx = cos(q * TAU) * d; V.dz = sin(q * TAU) * d; return V; }

/** Four cloud shapes in one texture, no two with the same outline: a round billow, two lobes, a long one (it lies where the trails of the rockets read, along their run), a torn wisp. Warped noise under a soft falloff. */
let clouds = null;                                                        // made once: smoke, the columns over fires (ash.js) and the haze by day (day-scene.js) read the same picture, so nobody may dispose of it
export function puffs() {
  if (clouds) return clouds;
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), im = g.createImageData(256, 256), h = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const n = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; }, f = (x, y) => n(x, y) * 0.5 + n(x * 2.1, y * 2.1) * 0.27 + n(x * 4.3, y * 4.3) * 0.15 + n(x * 8.7, y * 8.7) * 0.08;
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const k = (x >> 7) + (y >> 7) * 2, u = ((x & 127) - 63.5) / 63.5, v = ((y & 127) - 63.5) / 63.5, q = f(u * 2 + k * 9, v * 2), w = f(u * 2 + 5, v * 2 + k * 7), r = (k === 0 ? Math.hypot(u, v) : k === 1 ? Math.min(Math.hypot(u + 0.32, v - 0.24) + 0.12, Math.hypot(u - 0.40, v + 0.28) + 0.20) : k === 2 ? Math.hypot(u / 0.70, v * 0.86) : Math.hypot((u + 0.55 * v * v - 0.20) / 0.62, (v - 0.3 * u) * 0.84)) + (q - 0.5) * (k === 3 ? 1.0 : 0.75), e = Math.min(1, Math.max(0, (0.86 - r) / 0.7)), o = (x + y * 256) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = 255 * e * e * (3 - 2 * e) * Math.min(1, 0.45 + 1.1 * f(u * 3.4 + w * 2.4 + k * 5, v * 3.4 + q * 2.4)) * Math.min(1, Math.max(0, (1 - Math.hypot(u, v)) * 6)); }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.premultiplyAlpha = false; return clouds = t;
}
// SMOKE: r, g, b glow at birth, then lit by the street. DUST: albedo. BALL: fire that turns into smoke; r = share of its life it burns, g = albedo of the smoke, b = heat.
// HEAL: three short upright strokes, the middle one taller, over a man who is being looked after (never lying still: a line of Tiansuan's does not move, ours do).
// JET: earth thrown up, a streak from where it started to where its tip flies; r, g, b albedo. SHOCK: ring of dust or spray running out along the ground. EMPTY: the "out of ammunition" sign.
// ROCKET, MISSILE, DART, BAZOOKA, BOMB: what flies and is seen flying, drawn along its path, one shape each (C-197): size at birth = length of the body, at death = its thickness, both in metres; r, g, b = the band that says whose it is.
// The body is a round steel tube of middle grey, never darker than a lit road and never glowing, with a dull bone nose (the dart has none), at night at most 1.6 times as light as the body (ART-691); only the flame at the tail is bright, and a bomb has none. It is drawn 3 m nearer than it is, so that no roof cuts it; with a drag of -1 where it really is, for one that still slides out of its tube. Seen from far it grows as a whole, so that it keeps its proportions.
// What others blow up keeps off the player's own unit: the billows thin out round it on the screen (uMe). What is written with rank 3 is exempt; it is marked by a quarter added to the kind.
export const FIRE = 0, SMOKE = 1, FLASH = 2, SPARK = 3, WAVE = 5, HEAD = 6, HEAL = 7, MOTE = 8, DUST = 9, SHOCK = 10, JET = 11, EMPTY = 12, BALL = 13, ROCKET = 14, MISSILE = 15, DART = 16, BAZOOKA = 17, BOMB = 18;
// parts, trac, trail, cols: the limits of the skill. k: how much of an explosion is drawn. bits: flying debris at once (unit-fx.js draws it).
const LIMIT = { high: { parts: 1500, trac: 256, trail: 600, cols: COLUMNS.high, k: 1, seg: 12, bits: 300 }, mid: { parts: 900, trac: 160, trail: 350, cols: COLUMNS.mid, k: 0.62, seg: 9, bits: 160 }, low: { parts: 400, trac: 96, trail: 160, cols: COLUMNS.low, k: 0.34, seg: 5, bits: 60 } };
const WIND = [1.5, -0.7], WGL = 'vec2(1.5,-.7)';
// Thin light adds nothing to a sunlit street, so by day rings are painted instead of glowing.
const PAINT = 'float hi=max(max(c.r,c.g),max(c.b,.001)),pa=clamp(hi*2.6,.3,1.);', [DR, DG, DB] = DAY ? [0.46, 0.37, 0.26] : [0.34, 0.33, 0.33];
const lin = k => { const c = new THREE.Color(C[k]); return `vec3(${[c.r, c.g, c.b].map(v => v.toFixed(4)).join()})`; }, INK = lin('ink'), BONE = lin('bone'), [BR, BG, BB] = DAY ? [0.40, 0.34, 0.27] : [0.24, 0.225, 0.215];

export function createFx(scene, { dust = 1 } = {}) {
  const uT = { value: 0 }, uPx = { value: 0.001 }, uMe = { value: new THREE.Vector3(0, 0, 0) }, marks = createMarks(scene, vary), guides = createGuides(scene, uT, uPx); let Q = LIMIT.high, name = '', now = 0, spent = 0;
  /* ---------- particles ---------- */
  const P = new Pool(1500, 16), pg = P.attrs(quad(), 4, 4, 4, 4);       // place, birth | speed, life | size at birth, at death, kind, pull | colour, drag
  const pm = new THREE.Mesh(pg, new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT, uPx, uMe, map: { value: puffs() }, ...airUniforms() },
    vertexShader: `attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q,uv2;varying vec3 c,L;varying float u,T;${AIR}
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float t=uT-a0.w,life=a1.w;T=a2.z;if(t<0.||t>life){gl_Position=vec4(2.,2.,2.,1.);return;}
      u=t/life;c=a3.rgb;q=position.xy;L=vec3(0.);float drag=a3.w;vec3 v=a1.xyz,p=a0.xyz+v*(drag>0.?(1.-exp(-drag*t))/drag:t);p.y+=.5*a2.w*t*t;
      float s=mix(a2.x,a2.y,1.-(1.-u)*(1.-u)),sd=h(a0.x+a0.z*1.7+a0.w);bool cl=T<1.5||T>8.5&&T<9.5||T>12.5&&T<13.5;uv2=(position.xy*vec2(cl&&h(sd*5.3)<.5?-1.:1.,1.)*.5+.5)*.5+vec2(floor(sd*2.),floor(h(sd)*2.))*.5;
      if(T>.5&&T<1.5||T>8.5&&T<11.5||T>12.5){if(T<11.5||T>12.5&&T<13.5)p.xz+=${WGL}*t*u;p.y=max(p.y,.1);L=air(p)*.3183;L/=1.+.22*max(L.r,max(L.g,L.b));}
      if(T>4.5&&T<5.5||T>9.5&&T<10.5){s=mix(a2.x,a2.y,1.-pow(1.-u,2.5));vec2 k=position.xy*s;gl_Position=projectionMatrix*viewMatrix*vec4(p.x+k.x,a0.y,p.z+k.y,1.);return;}
      vec4 m=viewMatrix*vec4(p,1.);
      if(T>13.5){float k=floor(T)-14.;vec3 w=v;w.y+=a2.w*t;w=normalize(w);float px=-m.z*uPx,z=max(1.,px*max(16./a2.x,3./a2.y)),B=a2.x*z,M=k<.5?1.75:k<1.5?2.8:1.3,F=B*(k<.5?.62:k<1.5?.55:k<3.5?.5:0.)*(1.+.22*sin(t*71.+sd*6.)),l0=B+F;vec4 a=viewMatrix*vec4(p-w*(B*.5+F),1.),b=viewMatrix*vec4(p+w*B*.5,1.);vec2 d=b.xy-a.xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);float lo=l0*(k>3.5?.95:.5);if(l<lo)a.xy=b.xy-d*lo;
        m=mix(a,b,position.y*.5+.5);vec2 n=vec2(-d.y,d.x);m.xy+=n*position.x*M*a2.y*z*.5;m.xyz+=normalize(-m.xyz)*(drag<0.?0.:3.);u=F/l0;q.x*=M;uv2=vec2(dot(n,vec2(-.5,.866)),0.);gl_Position=projectionMatrix*m;return;}
      if(T>10.5&&T<11.5){vec4 b=viewMatrix*vec4(mix(a0.xyz,p,smoothstep(.15,1.,u)*.8),1.);vec2 d=m.xy-b.xy;float l=length(d);d=l>.05?d/l:vec2(0.,1.);float e=position.y*.5+.5,W=a2.x*mix(.45,1.,e)+a2.y*u*e;m=mix(b,m,e);m.xy+=d*position.y*W*.8+vec2(-d.y,d.x)*position.x*W;}
      else if(T>2.5&&T<3.5){vec3 w=v*exp(-drag*t);w.y+=a2.w*t;vec2 d=(viewMatrix*vec4(w,0.)).xy;float l=length(d);d=l>.001?d/l:vec2(0.,1.);float W=max(a2.x,-m.z*uPx*.9);m.xy+=d*position.y*(W+l*.022)+vec2(-d.y,d.x)*position.x*W;}
      else if(T>11.5&&T<12.5)m.xy+=position.xy*max(s,-m.z*uPx*11.);
      else if(T>6.5&&T<7.5)m.xy+=position.xy*max(s,-m.z*uPx*6.5);
      else{float a=sd*6.28+(sd-.5)*u*1.5,k=cos(a),n=sin(a);s=max(s,T>5.5&&T<7.5?-m.z*uPx*2.:0.);vec2 as=vec2(1.);if(cl){float ra=mix(.75,1.3,h(sd*3.7));as=vec2(sqrt(ra),1./sqrt(ra))*(T<12.5&&T>.5?mix(.82,1.22,h(sd*7.9)):1.);}m.xyz+=normalize(-m.xyz)*min(s*.6,3.);m.xy+=mat2(k,n,-n,k)*(position.xy*as)*s;q=T>12.5||T<1.5||T>8.5?mat2(k,n,-n,k)*position.xy:position.xy;}
      gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec2 q,uv2;varying vec3 c,L;varying float u,T;uniform sampler2D map;uniform vec3 uMe;
      vec3 heat(float t){vec3 k=mix(vec3(.11,.008,.0),vec3(1.7,.42,.06),smoothstep(0.,.5,t));return mix(k,vec3(2.1,.92,.2),smoothstep(.72,1.,t));}
      float lit(float d){return .52+.62*smoothstep(-.9,.9,q.y-q.x*.4)+.8*(d-.42);}
      // q.x: from the axis outwards, in half thicknesses of the body; s: along it, 0 tail, 1 nose; h: half width of the body there; g: how far the fins reach
      void rocket(){float y=clamp(q.y*.5+.5,0.,1.),X=abs(q.x),e=max(fwidth(q.x)*.8,1e-4),k=floor(T)-14.;
        if(u>0.&&y<u){float s=(u-y)/u,w=mix(k<.5?.95:.8,.1,s*s),i=smoothstep(w,w*.3,X)*(1.-s);gl_FragColor=vec4(mix(vec3(2.6,.62,.08),vec3(4.6,3.3,1.7),smoothstep(.75,.1,s)*smoothstep(w,0.,X))*i,i*${DAY ? '.6' : '.2'});return;}
        float s=(y-u)/(1.-u),es=max(fwidth(q.y)*.5/(1.-u),1e-4),h=1.,g=0.,b0=.50,b1=.64,o=k>.5&&k<3.5?.05:0.;
        if(k<.5){h=(s<.05?.8:1.)*(1.-.50*pow(clamp((s-.80)/.20,0.,1.),2.6));g=s<.03?0.:s<.15?1.6:1.6-(s-.15)*9.;}
        else if(k<1.5){h=1.-.7*pow(clamp((s-.80)/.20,0.,1.),2.);g=s<.12?1.5:s>.34?min(2.6,1.+(.62-s)*11.):0.;b0=.63;b1=.76;}
        else if(k<2.5)h=1.-.92*pow(clamp((s-.68)/.32,0.,1.),1.4);
        else if(k<3.5){h=s<.62?mix(.80,1.,smoothstep(.40,.52,s)):1.-.75*pow(clamp((s-.72)/.28,0.,1.),1.8);g=s<.14?1.15:0.;b0=.56;b1=.70;}
        else{h=mix(.36,1.,smoothstep(.10,.44,s))*(1.-.62*pow(clamp((s-.78)/.22,0.,1.),2.2));g=s<.18?1.08:0.;}
        float body=1.-smoothstep(h-e,h+e*.3,X),a=max(body,1.-smoothstep(g-e,g+e*.3,X))*smoothstep(0.,es*1.5,1.-s)*(u>0.?1.:smoothstep(0.,es*1.5,s));if(a<=.01){gl_FragColor=vec4(0.);return;}
        float x=clamp(q.x/max(h,.05),-1.,1.),sh=.22+1.15*clamp(uv2.x*x*.70+.58*sqrt(max(1.-x*x,0.)),0.,1.),band=step(b0,s)*step(s,b1),nose=k>1.5&&k<2.5?0.:smoothstep(.86-es,.86+es,s),seam=1.-(k<.5||k>3.5?.75:.42)*(1.-smoothstep(.012,.012+es*1.6,abs(s-.845)))-(k<.5?.55*(1.-smoothstep(.008,.008+es*1.4,abs(s-.30))):0.);
        float fin=(.60+.34*uv2.x*sign(q.x))*(k>3.5?mix(.45,1.,smoothstep(.55,.8,X)):1.);if(g>1.&&k<3.5)sh*=X<.16?1.3:.72;
        vec3 al=mix(vec3(.150,.156,.155),${BONE}*${NIGHT ? '.30' : '.62'},nose)*seam*(s<.035&&u>0.?.25:1.)*(1.-.75*step(b0-o,s)*step(s,b1+o));
        vec3 lit=mix(vec3(.105)*fin,al*sh,body)*(L*1.25+${NIGHT ? '.20' : '.6'})+c*band*body*${NIGHT ? '.42' : '1.'}*sh;if(u>0.)lit+=vec3(.7,.2,.03)*smoothstep(.07,0.,s)*step(X,.9);gl_FragColor=vec4(lit*a,a);}
      void paint(){float r=dot(q,q),f=max(1.-u,0.);
      if(T<.5){float d=texture2D(map,uv2).a,ht=clamp(d*1.5+f*.8-.62,0.,1.),a=smoothstep(u*.62,u*.62+.34,d)*smoothstep(0.,.3,f)*min(1.,u*14.+.2);gl_FragColor=vec4(heat(ht)*c*a,a*.45);return;}
      if(T<1.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.10,u)*f*sqrt(f);vec3 s=L*${DAY ? '.17' : '.085'}*lit(d);gl_FragColor=vec4((s+c*(1.-smoothstep(0.,.35,u)))*a,a*.9);return;}
      if(T>12.5){float d=texture2D(map,uv2).a,h1=clamp(1.-u/max(c.r,.001),0.,1.),ht=clamp(d*1.15+h1*1.5-1.05,0.,1.),k=smoothstep(.0,.22,ht);
        float a=smoothstep(.02+u*.26,.34+u*.42,d)*min(1.,.35+u*30.)*(1.-smoothstep(.45,1.,u));gl_FragColor=vec4(mix(L*c.g*lit(d),heat(ht)*c.b,k)*a,a*mix(.94,.88,k));return;}
      if(T<2.5){float k=max(1.-r,0.);k*=k;gl_FragColor=vec4(c*k*k*f*f,0.);return;}
      if(T<3.5){gl_FragColor=vec4(c*max(1.-q.x*q.x,0.)*f,0.);return;}
      if(T<5.5){float s=sqrt(r);float k=smoothstep(.72,.96,s)*(1.-smoothstep(.96,1.,s));${DAY ? PAINT + 'k*=f*f*pa*.8;gl_FragColor=vec4(c/hi*k,k*.8);return;' : 'gl_FragColor=vec4(c*k*f*f,0.);return;'}}
      if(T>6.5&&T<7.5){vec2 b=vec2(abs(q.x)<.29?abs(q.x):abs(abs(q.x)-.58),abs(q.y+(abs(q.x)<.29?0.:.16)));float w=fwidth(q.x),e=max(b.x-.115,b.y-(abs(q.x)<.29?.86:.48)),v=smoothstep(0.,.12,u)*smoothstep(0.,.55,f),k=(1.-smoothstep(-w*.5,w*.5,e))*v,o=${DAY ? '(1.-smoothstep(.04,.04+w*1.6,e))*v*.62' : '0.'};gl_FragColor=vec4(c*k,max(k*.9,o));return;}
      if(T<6.5){float s=sqrt(r);if(s>1.)discard;gl_FragColor=vec4(c*(pow(1.-s,2.)+1.6*exp(-r*18.)),0.);return;}
      if(T<8.5){float k=max(1.-r,0.);gl_FragColor=vec4(c*k*k*k*sin(min(u*8.,1.)*1.57)*f,0.);return;}
      if(T<9.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.14,u)*f*.5;gl_FragColor=vec4(${NIGHT ? 'c*L*lit(d)*.62' : 'c*(.66+.5*smoothstep(-.7,.8,q.y-q.x*.4))'}*a,a);return;}
      if(T<10.5){float s=sqrt(r),an=atan(q.y,q.x),n=texture2D(map,vec2(an*.32,s*.5+.1)).a*.6+texture2D(map,q*.42+.5).a*.7;float k=smoothstep(.30,.92,s)*(1.-smoothstep(.88,1.,s+(n-.5)*.16))*smoothstep(.34,.80,n)*f*sqrt(f);k=min(k,.55);gl_FragColor=vec4(c*L*${DAY ? '1.' : '1.3'}*k,k*.9);return;}
      if(T<11.5){float y=q.y*.5+.5,n=texture2D(map,vec2(q.x*.22+.25,y*.42-u*.25)+floor(uv2*2.)*.5).a,w=1.-smoothstep(.25,1.,abs(q.x)),a=smoothstep(.10+u*.35,.55+u*.3,n*w*(.6+.6*y)*(1.-smoothstep(.55,1.,y)))*(1.-smoothstep(.55,1.,u));
        vec3 k=c*L*(.7+.7*n)+vec3(1.9,.55,.09)*max(0.,1.-u*4.5)*(1.-y*.6);gl_FragColor=vec4(k*a,a*.92);return;}
      vec2 p=q*vec2(1.,1.);vec2 b=abs(p-vec2(0.,-.12))-vec2(.17,.40);float o=length(max(b,0.))+min(max(b.x,b.y),0.),tip=length(p-vec2(0.,.30))-.17;o=min(o,tip)-.05;float sl=max(abs(dot(p,vec2(.7071,-.7071)))-.055,abs(dot(p,vec2(.7071)))-.86),gap=abs(dot(p,vec2(.7071,-.7071)))-.13;
      float w=fwidth(q.y)*1.2,k=max((1.-smoothstep(0.,w,abs(o)-.05))*smoothstep(0.,w,gap),1.-smoothstep(0.,w,sl)),e=1.-smoothstep(0.,w*2.,min(abs(o)-.13,sl-.09));gl_FragColor=vec4(c*k*1.15,max(k,e*.75));}
      void main(){if(T>13.5){rocket();return;}paint();if(fract(T)<.1&&T<11.5||T>12.5&&T<13.1)gl_FragColor*=mix(.06,1.,smoothstep(.8,1.4,distance(gl_FragCoord.xy,uMe.xy)/max(uMe.z,.001)));}` }));
  pm.frustumCulled = false; pm.layers.set(1); pm.renderOrder = 6; pm.name = 'fx'; scene.add(pm);
  let what = '';                                                        // the weapon whose explosion is being written (fx-level.js); none: by its size
  let rank = 1;                                                         // how important what is being written now is (pool.js); recipes and callers set it and put it back
  function put(type, x, y, z, vx, vy, vz, life, s0, s1, r, g, b, grav = 0, drag = 0, delay = 0) { const t = now + delay, o = P.take(now, t + life, rank); if (o < 0) return; const a = P.a; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = t; a[o + 4] = vx; a[o + 5] = vy; a[o + 6] = vz; a[o + 7] = life; a[o + 8] = s0; a[o + 9] = s1; a[o + 10] = type + (rank === 3 && type !== EMPTY ? 0.25 : 0); a[o + 11] = grav; a[o + 12] = r; a[o + 13] = g; a[o + 14] = b; a[o + 15] = drag; }

  /* ---------- tracers: a bright slug of a given length running down a straight line, or (wake > 0) the hot air left along it ---------- */
  const K = new Pool(256, 16), qm = new THREE.Mesh(K.attrs(quad(), 4, 4, 4, 4), new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT, uPx },
    vertexShader: `attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying float w0,ed;
      void main(){ed=a3.z;float t=uT-a0.w,D=distance(a0.xyz,a1.xyz),h=(t+.004)*a1.w,L=min(a3.x,D*.7),wk=a3.y;if(t<0.||wk<=0.&&h-L>D||wk>0.&&t>D/a1.w+wk){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 d=(a1.xyz-a0.xyz)/D;vec3 a=wk>0.?a0.xyz:a0.xyz+d*max(h-L,0.),b=a0.xyz+d*min(h,D);w0=wk;vec4 A=viewMatrix*vec4(a,1.),B=viewMatrix*vec4(b,1.);vec2 e=B.xy-A.xy;e=length(e)>1e-4?normalize(e):vec2(0.,1.);vec4 m=mix(A,B,position.y*.5+.5);
      float f=wk>0.?max(0.,1.-(t-distance(a0.xyz,mix(a,b,position.y*.5+.5))/a1.w)/wk):1.;float w=max(a2.w*(wk>0.?1.6-.6*f:1.),-m.z*uPx*(ed>.5?1.6:.85));m.xy+=vec2(-e.y,e.x)*position.x*w+e*position.y*w*.5;q=position.xy;c=a2.rgb*f*f;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec2 q;varying vec3 c;varying float w0,ed;void main(){float k=max(1.-q.x*q.x,0.),y=clamp(q.y*.5+.5,0.,1.);${DAY ? `if(ed>.5){float w=fwidth(q.x),x=abs(q.x),o=c.r*(.3+.7*smoothstep(0.,.35,y))*(1.-smoothstep(1.-w*.5,1.,x)),i=1.-smoothstep(.40-w*.25,.40+w*.25,x);gl_FragColor=vec4(mix(${INK}*.45,${BONE},i)*o,mix(.45,1.,i)*o);return;}` : ''}if(w0>0.){k*=k;gl_FragColor=vec4(c*k,0.);return;}k*=(.18+.82*y*y);gl_FragColor=vec4(c*(k+k*k*k*y*.8),${DAY ? 'k*.55' : '0.'});}` }));
  qm.frustumCulled = false; qm.layers.set(1); qm.renderOrder = 7; qm.name = 'fx'; scene.add(qm);
  /** edge 1 (by day): the one round in ten that is a tracer: bone with an edge of ink, so that pale concrete does not swallow it; r is then how solid it is. */
  function tracer(ax, ay, az, bx, by, bz, speed, w, r, g, b, delay = 0, len = 0, wake = 0, edge = 0) { const t = now + delay, o = K.take(now, t + hypot(bx - ax, by - ay, bz - az) / speed + 0.02 + (len || 6) / speed + wake, rank); if (o < 0) return; const a = K.a; a[o] = ax; a[o + 1] = ay; a[o + 2] = az; a[o + 3] = t; a[o + 4] = bx; a[o + 5] = by; a[o + 6] = bz; a[o + 7] = speed; a[o + 8] = r; a[o + 9] = g; a[o + 10] = b; a[o + 11] = w; a[o + 12] = len || speed * 0.035; a[o + 13] = wake; a[o + 14] = edge; }

  /* ---------- smoke trails: ribbons cut out of the exact flight path; each piece knows when the rocket passed each of its ends ---------- */
  const S = new Pool(600, 16), sm = new THREE.Mesh(S.attrs(quad(), 4, 4, 4, 4), new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT, uPx, map: pm.material.uniforms.map, ...airUniforms() },
    // a0 start, launch. a1 speed, pull. a2 from, to (seconds into the flight), width, life of the smoke. a3 albedo, strength.
    vertexShader: `attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q;varying vec3 c;varying vec4 k;${AIR}
      vec3 at(float s){return a0.xyz+a1.xyz*s+vec3(0.,.5*a1.w*s*s,0.);}
      void main(){float t=uT-a0.w;if(t<a2.x||t>a2.y+a2.w){gl_Position=vec4(2.,2.,2.,1.);return;}
      float e=min(mix(a2.x,a2.y,position.y*.5+.5),t),age=t-e,u=clamp(age/a2.w,0.,1.);vec3 p=at(e),v=a1.xyz+vec3(0.,a1.w*e,0.);
      float sp=length(v),n=e*sp*.05+a0.w*3.;p.xz+=${WGL}*age*.9+vec2(sin(n*2.3),cos(n*1.9))*u*1.3;p.y+=age*.5;c=a3.rgb*air(p)*.3183;
      vec4 m=viewMatrix*vec4(p,1.);vec2 d=(viewMatrix*vec4(v,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);float w=max(a2.z*(.6+3.4*sqrt(u)),-m.z*uPx);m.xy+=vec2(-d.y,d.x)*position.x*w;q=vec2(position.x,e*sp/9.);k=vec4(age,u,a3.w,0.);gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec2 q;varying vec3 c;varying vec4 k;uniform sampler2D map;void main(){float n=texture2D(map,vec2(q.x*.24+.25,fract(q.y*.13)*.44+.03)).a+.35*texture2D(map,vec2(q.x*.2+.75,fract(q.y*.31)*.44+.03)).a,r=max(1.-q.x*q.x,0.);
      float a=smoothstep(.10+k.y*.42,.75+k.y*.35,n*r*sqrt(r))*abs(k.z)*pow(max(1.-k.y,0.),.8)*smoothstep(0.,.03,k.x);float g=k.z>0.?exp(-k.x*20.):0.;vec3 fl=mix(vec3(2.1,.62,.10),vec3(3.6,2.5,1.3),g*g)*g*r*r;gl_FragColor=vec4(c*(.75+.5*n)*a*(1.-g)+fl,a*(1.-g));}` }));
  sm.frustumCulled = false; sm.layers.set(1); sm.renderOrder = 5; sm.name = 'fx'; scene.add(sm);
  /** Smoke and flame of something that flies ft seconds on a parabola (g = 0: straight). k: strength; negative: no flame. */
  function trail(ax, ay, az, vx, vy, vz, g, ft, width, life, n, k = 0.75, al = DAY ? 0.62 : 0.52, delay = 0) {
    for (let i = 0; i < n; i++) { const t0 = i / n * ft, t1 = (i + 1) / n * ft, o = S.take(now, now + delay + t1 + life, rank); if (o < 0) return; const a = S.a; a[o] = ax; a[o + 1] = ay; a[o + 2] = az; a[o + 3] = now + delay; a[o + 4] = vx; a[o + 5] = vy; a[o + 6] = vz; a[o + 7] = g; a[o + 8] = t0; a[o + 9] = t1; a[o + 10] = width; a[o + 11] = life; a[o + 12] = al; a[o + 13] = al * 0.98; a[o + 14] = al * 0.95; a[o + 15] = k; }
  }

  /* ---------- moving light: every flash is one additive splat in a small map of the ground, so surfaces pay the same for 1 or 60 ---------- */
  const FIX = 112, LN = 208, la = new Float32Array(LN * 12), lb = new THREE.InstancedInterleavedBuffer(la, 12), lg = quad(); lb.setUsage(THREE.DynamicDrawUsage); ['a0', 'a1', 'a2'].forEach((n, i) => lg.setAttribute(n, new THREE.InterleavedBufferAttribute(lb, 4, i * 4))); lg.instanceCount = LN; let lat = FIX;       // the first FIX places are held lights
  const dynScene = new THREE.Scene(), dynCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), rt = new THREE.WebGLRenderTarget(HALF, HALF, { count: 2, type: THREE.HalfFloatType, depthBuffer: false }); for (const t of rt.textures) t.generateMipmaps = false;
  { const m = new THREE.Mesh(lg, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { uT, box: G.uDB, tWalk: G.tWalk },
    // a cone (a2.w = half its angle, a1.w = where it points) is a torch in somebody's hands: even along its length, soft at the rim, and it stops at the first house. So does a matte light (the lamp of a drone)
    vertexShader: 'in vec4 a0,a1,a2;uniform float uT;uniform vec4 box;out vec2 q;out vec3 c;out float h,r;flat out vec2 o,cn;void main(){o=a0.xz;cn=vec2(a1.w,a2.w);float t=uT-a2.x,u=t/a2.y;if(a2.x<0.||u<0.||u>1.||a0.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}r=a0.w;h=a0.y;float k=(1.-u);c=a1.rgb*mix(k*k*k,1.,a2.z)*min(1.,t*60.+.3);q=position.xy*r;if(cn.y>0.){vec2 d=vec2(sin(cn.x),cos(cn.x));q=d*(position.y*.5+.5)*r+vec2(d.y,-d.x)*position.x*(1.+r*tan(cn.y*1.15));if(cn.y>3.)q=position.xy*r;}gl_Position=vec4(((a0.xz+q-box.xy)*box.zw)*2.-1.,0.,1.);}',
    fragmentShader: 'in vec2 q;in vec3 c;in float h,r;flat in vec2 o,cn;uniform sampler2D tWalk;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){if(cn.y>0.){float d=length(q),a=abs(atan(q.x,q.y)-cn.x);a=min(a,6.28319-a);float k=(1.-smoothstep(cn.y*.62,cn.y*1.12+.5/max(d,1.),a))*(1.-smoothstep(r*.68,r,d))*(cn.y>3.?1.:smoothstep(0.,3.,d));if(k<.004)discard;float v=1.,e=max(d-2.5,0.);for(int i=1;i<11;i++)v=min(v,texture(tWalk,(o+q/max(d,.01)*e*float(i)/10.)/' + L.size + '.+.5).r);k*=smoothstep(.22,.5,v)/(1.+d*d*.0007);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,w);o1=vec4(normalize(vec3(-q.x,h+d*.3,-q.y))*w,w);return;}float d2=dot(q,q)+h*h,s=sqrt(d2)/length(vec2(r,h));float e=max(1.-dot(q,q)/(r*r),0.);float k=e*e/max(d2,3.);if(cn.x<-.5){float d=length(q),b=max(d-2.5,0.),v=1.;for(int i=1;i<11;i++)v=min(v,texture(tWalk,(o+q/max(d,.01)*b*float(i)/10.)/' + L.size + '.+.5).r);k*=smoothstep(.22,.5,v);if(k<=0.)discard;}vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,cn.x<-.5?w:0.);o1=vec4(vec3(-q.x,h,-q.y)/sqrt(d2)*w,w);}' })); m.frustumCulled = false; dynScene.add(m); }
  G.tDyn.value = rt.textures[0]; G.tDynD.value = rt.textures[1]; G.uDB.value.set(VOL.min[0], VOL.min[2], 1 / VOL.size[0], 1 / VOL.size[2]);
  let lit = 1, held = 0;                                                // held: lights that stay as long as somebody asks for them every frame
  function light(x, y, z, r, k, cr, cg, cb, life, delay = 0) { const o = lat * 12, a = la; if (++lat === LN) lat = FIX; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = r; a[o + 4] = cr * k; a[o + 5] = cg * k; a[o + 6] = cb * k; a[o + 7] = 0; a[o + 8] = now + delay; a[o + 9] = life; a[o + 10] = 0; a[o + 11] = 0; lit = max(lit, now + delay + life + 0.1); }
  function hold(x, y, z, r, k, cr, cg, cb, matte = false) { if (held >= FIX) return; const o = held++ * 12, a = la; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = r; a[o + 4] = cr * k; a[o + 5] = cg * k; a[o + 6] = cb * k; a[o + 7] = matte ? -1 : 0; a[o + 8] = max(0, now - 1); a[o + 9] = 1e9; a[o + 10] = 1; a[o + 11] = 0; }
  /** The same for a torch: from x, y, z towards dir as far as reach, half: half its angle. */
  function cone(x, y, z, reach, half, dir, k, cr, cg, cb) { if (held >= FIX) return; hold(x, y, z, reach, k, cr, cg, cb); const o = held * 12 - 12; la[o + 7] = dir; la[o + 11] = half; }

  /* ---------- rain follows the camera; drops fall in the shader and land in little rings. Seen only where light falls on it: under lamps, by fires, in the two rays, never over a dark street or roof ---------- */
  /** An even light all round x, z that stops at the houses: the ground a unit sees without a lamp. */
  const disc = (x, y, z, r, k, cr, cg, cb) => cone(x, y, z, r, 6, 0, k, cr, cg, cb);
  const rainU = { uT, c: { value: new THREE.Vector3() }, box: { value: new THREE.Vector3(120, 60, 90) }, k: { value: 0.2 }, len: { value: 1.6 }, uPx, tVC: airUniforms().tVC ?? { value: null }, tLamp: G.tLamp, tDyn: G.tDyn, uLB: G.uLB, uDB: G.uDB, uBeam: G.uBeam, uBeamK: G.uBeamK, uTw: G.uTw };
  const LIT = `uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;${BEAM}
    float lit(vec3 p){vec3 q=(p-vec3(${VOL.min.map(v => v.toFixed(1)).join()}))/vec3(${VOL.size.map(v => v.toFixed(1)).join()}),L=vec3(0.);if(q.x>0.&&q.z>0.&&q.x<1.&&q.z<1.)L=texture(tVC,vec3(q.x,max(q.y,.03),q.z)).rgb*texture(tLamp,(p.xz-uLB.xy)*uLB.zw).r*2.*(1.-smoothstep(.8,1.05,q.y));
    L+=texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.5*exp(-max(p.y,0.)*.09);return clamp((dot(L,vec3(.4,.5,.1))-.10)*.62,0.,1.)+.3*beamAt(p.xz)*(1.-smoothstep(16.,38.,p.y));}
    `;
  const NR = Math.round(7000 * dust), ra = new Float32Array(NR * 8); for (let i = 0; i < NR; i++) { const x = R(), y = R(), z = R(), s = R(); ra.set([x, y, z, s, x, y, z, s + 2], i * 8); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NR * 6), 3)); rg.setAttribute('a', new THREE.BufferAttribute(ra, 4));
  const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: rainU,
    vertexShader: LIT + 'attribute vec4 a;uniform vec3 c,box;uniform float uT,len;varying float o;void main(){float e=step(1.5,a.w),s=a.w-2.*e;float y=fract(a.y-uT*(.75+.35*s)*26./box.y);vec3 p=vec3(fract(a.x-c.x/(2.*box.x)-uT*.02)-.5,y,fract(a.z-c.z/(2.*box.z))-.5);p=vec3(c.x+p.x*2.*box.x,p.y*box.y,c.z+p.z*2.*box.z);float l=lit(p);if(l<.03){gl_Position=vec4(2.,2.,2.,1.);return;}p+=vec3(.16,1.,0.)*e*len*(.5+.8*s);o=mix(.35,1.,e)*(.5+.5*s)*l;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader: 'uniform float k;varying float o;void main(){gl_FragColor=vec4(vec3(.50,.62,.78)*k*o,1.);}' }));
  rain.frustumCulled = false; rain.layers.set(1); rain.renderOrder = 8; rain.name = 'weather'; if (!DAY) scene.add(rain);
  const NS = Math.round(1600 * dust), sg = quad(), sa = new Float32Array(NS * 4); for (let i = 0; i < NS * 4; i++) sa[i] = R(); sg.setAttribute('a', new THREE.InstancedBufferAttribute(sa, 4)); sg.instanceCount = NS;
  const splash = new THREE.Mesh(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: rainU,
    vertexShader: LIT + 'attribute vec4 a;uniform vec3 c,box;uniform float uT;varying vec2 q;varying float u,l;void main(){float t=uT*2.6+a.w,n=floor(t);u=fract(t);vec2 r=fract(a.xy+n*vec2(.754,.569));vec3 p=vec3(c.x+(fract(r.x-c.x/(2.*box.x))-.5)*2.*box.x,.06,c.z+(fract(r.y-c.z/(2.*box.z))-.5)*2.*box.z);l=lit(p);if(l<.03){gl_Position=vec4(2.,2.,2.,1.);return;}q=position.xy;p.xz+=q*(.08+.34*u);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader: 'varying vec2 q;varying float u,l;uniform float k;void main(){float s=length(q);gl_FragColor=vec4(vec3(.5,.62,.78)*k*l*2.2*(1.-u)*smoothstep(.45,.8,s)*(1.-smoothstep(.8,1.,s)),1.);}' }));
  splash.frustumCulled = false; splash.layers.set(1); splash.renderOrder = 1; splash.name = 'weather'; if (!DAY) scene.add(splash);

  /* ---------- the two rays of the lighthouse: held on two bearings of their own, one draw ---------- */
  const LEN = 250, bg = new THREE.InstancedBufferGeometry(); { const c = new THREE.CylinderGeometry(0.5, 20, LEN, 40, 1, true).translate(0, -LEN / 2, 0); bg.index = c.index; bg.setAttribute('position', c.attributes.position); bg.setAttribute('normal', c.attributes.normal); bg.setAttribute('which', new THREE.InstancedBufferAttribute(new Float32Array([0, 1]), 1)); bg.instanceCount = 2; }
  // Thin in the air: densest in the middle, gone at the rim, gone near the camera and round the player's own unit, so it never lies across the picture like a board. Only a hint of the shaft: what counts is the light on the ground, for that is where the rules see (ART-055), and whoever walks behind the shaft must stay readable.
  const bu = { uBeam: G.uBeam, uBeamK: G.uBeamK, uMe, k: { value: 1 }, c: { value: DAY ? new THREE.Color('#ffe9bd').multiplyScalar(0.22) : new THREE.Color('#ffeec4').multiplyScalar(0.09) }, tDust: DU.tDust, uDBox: DU.uDBox };
  const beams = new THREE.Mesh(bg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: bu,
    vertexShader: `attribute float which;uniform vec4 uBeam;uniform vec2 uBeamK;varying float t,s;varying vec3 n,v,w;void main(){vec2 d=which<.5?uBeam.xy:uBeam.zw;s=which<.5?uBeamK.x:uBeamK.y;if(s<=.002){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 D=normalize(vec3(d.x,-.13,d.y)),X=vec3(d.y,0.,-d.x),Y=cross(D,X);t=-position.y/${LEN}.;w=(modelMatrix*vec4(D*-position.y+X*position.x+Y*position.z,1.)).xyz;n=(viewMatrix*vec4(D*-normal.y+X*normal.x+Y*normal.z,0.)).xyz;vec4 q=viewMatrix*vec4(w,1.);v=-q.xyz;gl_Position=projectionMatrix*q;}`,
    fragmentShader: `varying float t,s;varying vec3 n,v,w;uniform vec3 c,uMe;uniform float k;uniform sampler2D tDust;uniform vec4 uDBox;void main(){float e=abs(dot(normalize(n),normalize(v)));float a=k*s*pow(clamp(e,0.,1.),4.)*pow(clamp(1.-t,0.,1.),1.4)*smoothstep(0.,.03,t);
      a*=smoothstep(70.,175.,length(v))*mix(.12,1.,smoothstep(1.4,4.2,distance(gl_FragCoord.xy,uMe.xy)/max(uMe.z,.001)));${DAY ? 'a*=mix(.34,1.,texture2D(tDust,(w.xz-uDBox.xy)*uDBox.zw).r);' : ''}gl_FragColor=vec4(c*a,1.);}` }));
  beams.layers.set(1); beams.frustumCulled = false; beams.renderOrder = 5; beams.name = 'beams'; scene.add(beams);
  const ray = [{ a: 0, k: 0, on: false }, { a: 0, k: 0, on: false }], GROUND = DAY ? 3.4 : 2.1;
  /** The rays as the match has them now: two of { a: bearing, k: 0..1 }. The match speaks ten times a second; here they glide. strength: how much of the lamp is left. air: how much of that hangs in the air. */
  function aimBeams(list, strength, dt, air = 1) {
    const u = G.uBeam.value, f = 1 - Math.exp(-dt * 7); list.forEach((b, i) => { const r = ray[i], w = b.a - r.a, d = Math.atan2(Math.sin(w), Math.cos(w)); if (!r.on) { r.on = true; r.a = b.a; r.k = b.k; } else { r.a += d * f; r.k += (b.k - r.k) * f; } });
    u.set(Math.sin(ray[0].a), Math.cos(ray[0].a), Math.sin(ray[1].a), Math.cos(ray[1].a)); G.uBeamK.value.set(ray[0].k, ray[1].k).multiplyScalar(GROUND * strength); bu.k.value = air / GROUND; beams.visible = strength > 0.01;
  }

  /* ---------- explosions, layer by layer ---------- */
  const far = { d: 200 }, cols = new Float64Array(6);                   // far.d is set by the camera: in the whole-map view an explosion is a spark, not forty puffs. cols: when each smoke column is over
  const whole = () => far.d > 420, some = n => { const v = n * Q.k; return Math.floor(v) + (R() < v % 1 ? 1 : 0); };
  /** What makes one fireball differ from the next (ART-079, 100): size 0.7 to 1.25, tall 0.8 to 1.3, life 0.8 to 1.3, its middle up to 0.15 of the blast's radius off. Only the fire: rings, burns and craters stay as large as the rules say.
   *  Size is dealt, not thrown: DECK steps of the range in a shuffled order, and never the same step or the next one to it for two blasts that lie side by side. A second fireball on the same spot at the same moment (naval guns) is the same blast and gets the same card. */
  const DECK = 6, deck = new Uint8Array(DECK), dealt = Array.from({ length: 16 }, () => ({ x: 0, z: 0, t: -99, step: 0, size: 1, tall: 1, life: 1, ox: 0, oz: 0 })); let left = 0, turn = 0;
  function deal(x, z, k) {
    for (const d of dealt) if (now - d.t < 0.3 && hypot(d.x - x, d.z - z) < 1) return d; if (now - dealt[(turn + 15) % 16].t > 3) left = 0;
    if (!left) { for (let i = 0; i < DECK; i++) { const j = floor(R() * (i + 1)); deck[i] = deck[j]; deck[j] = i; } left = DECK; }
    let best = 0, gap = -1, by = null; for (let i = 0; i < left; i++) { let g = 9; for (const d of dealt) if (now - d.t < 2.5 && hypot(d.x - x, d.z - z) < k * 3.6) g = min(g, Math.abs(d.step - deck[i])); if (g > gap) { gap = g; best = i; } if (g > 1) break; }
    const D = dealt[turn], step = deck[best]; deck[best] = deck[--left]; let near = k * 3.6; for (const d of dealt) if (now - d.t < 2.5 && hypot(d.x - x, d.z - z) < near) { near = hypot(d.x - x, d.z - z); by = d; }
    D.size = 0.7 + 0.55 * (step + 0.4 + R() * 0.2) / DECK; D.tall = 0.8 + R() * 0.5; for (let i = 0; i < 4 && by && Math.abs(D.size * D.tall / (by.size * by.tall) - 1) < 0.15; i++) D.tall = 0.8 + R() * 0.5;
    const V = vary(x, z, now), o = min(1, (1.05 - 0.7 * D.size) / 0.4); D.ox = V.dx * o; D.oz = V.dz * o; D.x = x; D.z = z; D.t = now; D.step = step; D.life = 0.8 + R() * 0.5; turn = (turn + 1) % 16; return D;
  }
  /** k = radius of the fireball in metres before the dealing; its smoke reaches about twice that. y: height of the middle. burn, glow: how long of its life it is fire, how bright (fx-level.js). */
  function fireball(x, y, z, k, n, life, heat = 1, burn = 1, glow = 1) { const D = deal(x, z, k), tall = D.tall; x += D.ox * k; z += D.oz * k; k *= D.size; life *= D.life; for (let i = 0; i < n; i++) { const a = i / n * TAU + R(), r = sqrt((i + 0.5) / n), v = k * (1.9 - r * 0.7) / sqrt(tall); put(BALL, x + cos(a) * r * k * 0.3, y + R() * k * 0.25 * tall, z + sin(a) * r * k * 0.3, cos(a) * r * v * 1.7, k * tall * (0.7 + (1 - r) * 2.2 + R() * 0.7), sin(a) * r * v * 1.7, life * (0.75 + R() * 0.5), k * (0.42 + R() * 0.16), k * (0.86 + R() * 0.36), ((DAY ? 0.22 : 0.3) + R() * 0.14) * (0.4 + 0.6 * heat) * burn, DAY ? 0.1 : 0.055, heat * glow, k * 0.12, 2.7, i ? R() * 0.05 : 0); } }
  function jets(x, z, n, v, w, spread, life = 1) { for (let i = 0; i < n; i++) { const a = i / n * TAU + R() * 1.4, s = spread * (0.35 + R() * 0.75), u = v * (0.6 + R() * 0.55); put(JET, x + cos(a) * w, 0.2, z + sin(a) * w, cos(a) * u * s, u, sin(a) * u * s, life * (0.8 + R() * 0.4), w * (0.55 + R() * 0.5), w * 1.1, DAY ? 0.24 : 0.1, DAY ? 0.18 : 0.08, DAY ? 0.12 : 0.065, -20, 0.5); } }
  function skirt(x, z, n, v, s, life, k = 1) { for (let i = 0; i < n; i++) { const a = i / n * TAU + R() * 0.5, u = v * (0.75 + R() * 0.4); put(DUST, x + cos(a) * s, s * 0.5, z + sin(a) * s, cos(a) * u, 0.6 + R(), sin(a) * u, life * (0.7 + R() * 0.6), s * 0.75, s * (2.4 + R() * 0.9), DR * k, DG * k, DB * k, 0, 2.6); } }
  function sparks(x, y, z, n, v, up, life) { for (let i = 0; i < n; i++) { const a = R() * TAU, u = v * (0.35 + R() * 0.8); put(SPARK, x, y, z, cos(a) * u, up * (0.4 + R() * 0.8), sin(a) * u, life * (0.5 + R() * 0.6), 0.055, 0.05, 3, 1.35, 0.35, -20, 0.5); } }
  /** The pillar of dark smoke a big hit leaves. No more than a few at once: the player's own takes the place of the one nearest its end. */
  function column(x, z, k) {
    let i = 0; for (let j = 0; j < Q.cols; j++) if (cols[j] < cols[i]) i = j; if (cols[i] > now && rank < 3) return; if (cols[i] > now + 3) return; cols[i] = now + 6.5;
    const n = round(5 + 13 * Q.k); for (let j = 0; j < n; j++) { const q = j / n, a = R() * TAU; put(SMOKE, x + cos(a) * k * 0.3, 1 + R() * 2, z + sin(a) * k * 0.3, WIND[0] * 0.4 + cos(a) * 0.5, 5.6 - q * 1.6 + R(), WIND[1] * 0.4 + sin(a) * 0.5, 3.2 + R() * 1.8 - q, k * 0.3, k * (0.62 + R() * 0.35), q < 0.35 ? 0.1 : 0.02, q < 0.35 ? 0.018 : 0.003, 0, -0.35, 0.12, 0.25 + q * 2.6); }
  }
  /** Explosions near each other in place and time share one budget of light: the first gets it all, the next ones less and less, so four rockets on one street are brighter than one, not four times as bright. */
  const recent = []; function budget(x, z, r) { while (recent.length && recent[0].t < now - 1) recent.shift(); let load = 0; for (const b of recent) load += max(0, 1 - hypot(b.x - x, b.z - z) / (r + b.r + 12)) * (1 - (now - b.t)); recent.push({ x, z, r, t: now }); return (1 + load) ** -1.4; }
  /** How much of its fire a blast gets: all of it, or a flare if as many as its line allows (most) are burning round it already. */
  const fires = []; function turnOf(own, x, z, r) { if (!own.most) return 1; let n = 0; for (let i = fires.length; i--;) { const f = fires[i]; if (f.t < now) fires.splice(i, 1); else if (hypot(f.x - x, f.z - z) < r * 4) n++; } if (n >= own.most) return 0.3; fires.push({ x, z, t: now + own.ball.life * own.ball.burn * 0.4 }); return 1; }
  /** size: 's' grenade, autocannon · 'm' tank shell, aircraft rocket · 'l' heavy rocket. r: radius the rules use, metres. dir: which way it was flying: a heavy one throws the earth on ahead. */
  function explode(size, x, z, r, y = 0, dir = R() * TAU) {
    const own = FX[what]?.ball ? FX[what] : FX[size], { life, glow } = own.ball, burn = own.ball.burn * (whole() ? 1 : turnOf(own, x, z, r));
    if (whole()) { const k = r * 0.55; put(FLASH, x, k, z, 0, 0, 0, 0.3, k * 1.6, k * 2.6, 3, 1.7, 0.6); put(BALL, x, k * 0.6, z, 0, k * 0.4, 0, 1.3, k * 0.8, k * 1.5, 0.45, 0.12, 1, 0, 2); light(x, 8, z, 60, 2600, 1, 0.5, 0.16, 0.5); marks.scorch(x, z, r * 0.8); return; }
    if (size === 's') { put(FLASH, x, y + 0.6, z, 0, 0, 0, 0.1, 1.6, 2.4, 3, 1.9, 0.8); if (own.fire) put(SHOCK, x, y + 0.3, z, 0, 0, 0, 0.36, 0.6, r * 1.06, DR, DG, DB); fireball(x, y + 0.4, z, own.fire ? r * own.fire : 1.1, some(3), life, 1, burn, glow); jets(x, z, some(3), 9, 0.4, 0.5, 0.6); skirt(x, z, some(4), 7, 0.6, 0.8); light(x, 2, z, 16, 200, 1, 0.55, 0.2, 0.2); marks.scorch(x, z, r); return; }
    const big = size === 'l', k = r * (own.fire ?? (big ? 0.7 : 0.75)), h = budget(x, z, r);
    put(FLASH, x, k * 0.7, z, 0, 0, 0, 0.034, k * 1.5, k * 1.7, 2.4 * h, 1.35 * h, 0.45 * h); put(FLASH, x, k * 0.5, z, 0, 0, 0, big ? 0.34 : 0.24, k * 2, k * 2.3, 0.4 * h, 0.12 * h, 0.02 * h);      // the white core: two frames, no more
    if (big) { put(SHOCK, x, 0.35, z, 0, 0, 0, 0.62, 2, r * 1.1, DR, DG, DB); put(WAVE, x, 0.45, z, 0, 0, 0, 0.26, 1.5, r * 1.06, 1.2 * h, 0.7 * h, 0.32 * h); } else put(SHOCK, x, 0.35, z, 0, 0, 0, 0.42, 1, r * 1.1, DR, DG, DB);
    skirt(x, z, some(big ? 12 : 8), big ? 25 : 15, k * 0.32, big ? 2 : 1.4); jets(x, z, some(big ? 13 : 8), big ? 23 : 15, big ? 1.15 : 0.7, 0.62, big ? 1.35 : 0.95);
    fireball(x, k * 0.42, z, k, max(3, some(big ? 13 : 8)), life, 0.4 + 0.6 * h, burn, glow); sparks(x, 1, z, some(big ? 16 : 10), big ? 24 : 16, big ? 20 : 13, big ? 1.1 : 0.8);
    light(x, big ? 7 : 4, z, big ? 72 : 44, (big ? 3600 : 1800) * h, 1, 0.52, 0.17, big ? 0.42 : 0.32); if (big) light(x, 3, z, 26, 380 * h * glow, 1, 0.36, 0.08, 1.6 * burn);
    if (own.column) column(x, z, r * own.column); marks.scorch(x, z, r * (big ? 0.95 : 0.85)); if (big || size === 'm') marks.crater(x, z, r * (big ? 0.36 : 0.32), big, dir);
  }
  /** The old small-change explosion: wrecks, barricades, elites. k scales it, n counts puffs. */
  const boom = (x, y, z, k, n, hot = 1) => {
    const big = whole(), m = max(3, round(n * 0.5 * (big ? 0.35 : max(0.4, Q.k)))), s = big ? 1.9 : 1; hot *= budget(x, z, 3 * k); put(FLASH, x, y + k, z, 0, 0, 0, 0.05, 3 * k * s, 4 * k * s, 2.4 * hot, 1.5 * hot, 0.7 * hot); fireball(x, y + 0.6 * k, z, 2.3 * k * s, m, FX.wreck.ball.life, hot, FX.wreck.ball.burn, FX.wreck.ball.glow);
    if (!big) { sparks(x, y + 0.6, z, some(n * 0.6), 18 * sqrt(k), 13, 0.7); if (y < 2) skirt(x, z, some(n * 0.4), 11 * k, k * 0.8, 1.4); } light(x, y + 3 * k, z, 30 + 14 * k, 1900 * k * hot, 1, 0.50, 0.16, 0.42);
  };
  /** A gate has just been broken open: x, z its middle, dx, dz the way in, w half its width. Fire and smoke burst through it, most in the middle, fastest there; nothing stands in rows (ART-051). */
  function breach(x, z, dx, dz, w) {
    for (let i = 0; i < 5; i++) { const q = ((i + 0.15 + R() * 0.7) / 2.5 - 1) * w, s = R() * 3 - 1; fx.later(i * 0.06 + R() * 0.05, () => boom(x - dz * q + dx * s, 0.4, z + dx * q + dz * s, 0.8, 12, 0.7)); }
    if (!whole()) for (let i = 0, n = some(18); i < n; i++) { const e = R() + R() - 1, m = 1 - e * e, v = 3 + (R() * 0.6 + 0.4 * m) * 10, a = (R() - 0.5) * 0.9 + e * 0.35, vx = dx * cos(a) - dz * sin(a), vz = dz * cos(a) + dx * sin(a); put(DUST, x - dz * e * w + dx * (R() * 2 - 1), 0.5 + R() * 1.4, z + dx * e * w + dz * (R() * 2 - 1), vx * v, 0.8 + R() * 1.6, vz * v, 1.8 + R() * 1.6, 1.2 + R() * 1.6, 4.5 + R() * 4.5, BR, BG, BB, 0, 1.2, R() * 0.3); }
  }
  const fx = {
    uT, uPx, breach, put, fireball, tracer, trail, light, hold, cone, disc, far, beams, aimBeams, rain: rainU, boom, explode, column, marks, guides, whole, some, skirt, jets, sparks,
    /** Set by main.js: throws everyone standing or lying within r of a point (horde.js). */
    fling: null,
    /** Where the player's own unit is: what others blow up leaves r metres round it in sight. r 0: nowhere. */
    guard(x, y, z, r) { me.set(x, y, z); meR = r; },
    /** For this frame: smoke keeps off this much round the own unit, in metres; less than 35 % of it is left there. */
    widen(r) { wide = max(wide, r); },
    /** Runs f with everything it writes ranked: 0 dressing … 3 must be seen. */
    ranked(k, f) { const old = rank; rank = k; try { f(); } finally { rank = old; } }, get rank() { return rank; }, set rank(k) { rank = k; },
    /** Runs f; what explodes in it is drawn by the line of weapon w in fx-level.js. */
    as(w, f) { const old = what; what = w; try { f(); } finally { what = old; } },
    /** quality: high | mid | low; anything unknown counts as low. */
    quality(n) { if (n === name) return; name = n; Q = LIMIT[n] ?? LIMIT.low; P.cap = Q.parts; K.cap = Q.trac; S.cap = Q.trail; marks.quality(n); guides.quality(n); }, get limit() { return Q; },
    /** Kept for main.js, which draws every shader once before the match. */
    blast(x, z, r) { explode('m', x, z, r); marks.casings(x, z, 1); guides.ring(x, z, 3, 0.1, [1, 0.5, 0.1], { life: 0.2 }); trail(x, 1, z, 1, 1, 0, 0, 0.1, 0.3, 0.2, 1); },
    muzzle(x, y, z, dx, dz, k) { put(FLASH, x + dx * k, y, z + dz * k, 0, 0, 0, 0.07, 1.5 * k, 1.9 * k, 3.4, 2.3, 1.1); put(FIRE, x + dx * k * 0.7, y, z + dz * k * 0.7, dx * 9 * k, 0.5, dz * 9 * k, 0.13, 0.7 * k, 1.2 * k, 1.3, 1.3, 1.3); light(x + dx * 2, y + 1.5, z + dz * 2, 16 + k * 7, 210 * k * k, 1, 0.62, 0.26, 0.11); },
    wave: (x, z, r, life, cr, cg, cb) => put(WAVE, x, 0.3, z, 0, 0, 0, life, 1, r, cr, cg, cb),
    ring: (x, z, r, life, cr, cg, cb) => guides.ring(x, z, r, 0.16, [cr, cg, cb], { life }),
    scorch: (x, z, s) => marks.scorch(x, z, s),
    update(t, camera, height) {
      const t0 = performance.now(); now = t; uT.value = t; uPx.value = 2 * Math.tan(camera.fov * Math.PI / 360) / height; { pv.copy(me).applyMatrix4(camera.matrixWorldInverse); const d = -pv.z, w = height * camera.aspect; pv.copy(me).project(camera); uMe.value.set((pv.x * 0.5 + 0.5) * w, (pv.y * 0.5 + 0.5) * height, d > 0 ? max(meR, wide) / (d * uPx.value) : 0); wide = 0; } while (later.length && later[0].t <= t) later.shift().f(); tickAir(scene);
      P.flush(t); K.flush(t); S.flush(t); pm.visible = P.live > 0; qm.visible = K.live > 0; sm.visible = S.live > 0; marks.update(t); guides.update(t); rank = 1;
      for (let i = held; i < FIX; i++) la[i * 12 + 3] = 0; const on = held > 0 || lit > t, any = on || wasLit; if (any) lb.needsUpdate = true; wasLit = on; held = 0; spent = performance.now() - t0; return any;
    },
    /** Draws the moving lights into their map; call right before the frame. */
    paint(renderer) { const old = renderer.getRenderTarget(), a = renderer.getClearAlpha(); renderer.getClearColor(cc); renderer.setClearColor(0, 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(dynScene, dynCam); renderer.setRenderTarget(old); renderer.setClearColor(cc, a); },
    dyn: rt,
    /** For tools: what is alive, the most there has been, what had to be left out, and how many draw calls it takes. */
    stats: () => ({ particles: P.live, tracers: K.live, trails: S.live, marks: marks.count(), guides: guides.stats(), peak: { particles: P.peak, tracers: K.peak, trails: S.peak }, dropped: { particles: P.dropped, tracers: K.dropped, trails: S.dropped }, columns: cols.reduce((n, v) => n + (v > now), 0), calls: [pm, qm, sm, marks.mesh, guides.mesh].filter(m => m.visible).length, ms: spent }),
    resetStats() { for (const q of [P, K, S]) q.peak = q.dropped = 0; guides.resetStats(); },
    clear() { marks.clear(); guides.clear(); later.length = 0; recent.length = fires.length = 0; cols.fill(0); for (const d of dealt) d.t = -99; left = 0; },
  };
  const me = new THREE.Vector3(), pv = new THREE.Vector3(); let meR = 0, wide = 0;
  const later = [], cc = new THREE.Color(); let wasLit = true;
  /** f runs in dt seconds, with the rank that is in force now. */
  fx.later = (dt, f) => { const k = rank; later.push({ t: now + dt, f: () => { rank = k; f(); rank = 1; } }); later.sort((a, b) => a.t - b.t); }; fx.quality('high'); window.__fx = fx; return fx;
}
