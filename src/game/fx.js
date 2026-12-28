// Fire, smoke, tracers, flashes and rain. Everything is written once into ring buffers and animated in the vertex shader,
// so an explosion costs the CPU a few dozen numbers and nothing afterwards.
import * as THREE from 'three';
import { rng } from '../builder.js';
import { G, VOL, look } from './look.js';
import { DAY, DU } from './day.js';

const HALF = 256, R = rng(77);
/** Growing ring of fixed-size records in one interleaved buffer; only what was written this frame goes to the GPU. */
class Ring {
  constructor(max, stride) { this.max = max; this.n = stride; this.a = new Float32Array(max * stride); this.a.fill(-1e6); this.b = new THREE.InstancedInterleavedBuffer(this.a, stride); this.b.setUsage(THREE.DynamicDrawUsage); this.at = 0; this.from = 0; this.count = 0; }
  next() { const o = this.at * this.n; this.at = (this.at + 1) % this.max; this.count = Math.min(this.max, this.count + 1); return o; }
  attr(g, name, size, off) { g.setAttribute(name, new THREE.InterleavedBufferAttribute(this.b, size, off)); }
  flush() {
    if (!this.count) return; const { b, n } = this; b.clearUpdateRanges();
    if (this.count >= this.max) b.addUpdateRange(0, this.max * n); else if (this.from + this.count <= this.max) b.addUpdateRange(this.from * n, this.count * n); else { b.addUpdateRange(this.from * n, (this.max - this.from) * n); b.addUpdateRange(0, (this.from + this.count - this.max) * n); }
    b.needsUpdate = true; this.from = this.at; this.count = 0;
  }
}
export function puffs() {                                               // four billowing cloud shapes in one texture: warped noise under a soft round falloff
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), im = g.createImageData(256, 256), h = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const n = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; }, f = (x, y) => n(x, y) * 0.5 + n(x * 2.1, y * 2.1) * 0.27 + n(x * 4.3, y * 4.3) * 0.15 + n(x * 8.7, y * 8.7) * 0.08;
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const k = (x >> 7) + (y >> 7) * 2, u = ((x & 127) - 63.5) / 63.5, v = ((y & 127) - 63.5) / 63.5, q = f(u * 2 + k * 9, v * 2), w = f(u * 2 + 5, v * 2 + k * 7), r = Math.hypot(u, v) + (q - 0.5) * 0.75, e = Math.min(1, Math.max(0, (0.86 - r) / 0.7)), o = (x + y * 256) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = 255 * e * e * (3 - 2 * e) * Math.min(1, 0.45 + 1.1 * f(u * 3.4 + w * 2.4 + k * 5, v * 3.4 + q * 2.4)) * Math.min(1, Math.max(0, (1 - Math.hypot(u, v)) * 6)); }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.premultiplyAlpha = false; return t;
}
export const FIRE = 0, SMOKE = 1, FLASH = 2, SPARK = 3, SCORCH = 4, WAVE = 5, HEAD = 6, MARK = 7, MOTE = 8, DUST = 9;
// Thin light adds nothing to a sunlit street, so by day rings are painted instead of glowing, and smoke is lit.
const PAINT = 'float hi=max(max(c.r,c.g),max(c.b,.001)),pa=clamp(hi*2.6,.3,1.);';
const SMOKE_GL = DAY ? 'vec3 sm=mix(c,vec3(.115,.098,.082),smoothstep(0.,.30,u))*(.62+.62*smoothstep(-.7,.8,q.y-q.x*.4)+.35*(d-.5));gl_FragColor=vec4(sm*a,a*.92);return;' : 'gl_FragColor=vec4(mix(c,vec3(.030,.034,.042),smoothstep(0.,.45,u))*a,a*.85);return;';
const QUAD = [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], PREMUL = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(QUAD, 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };

export function createFx(scene, { dust = 1 } = {}) {
  const uT = { value: 0 }, uPx = { value: 0.001 };
  /* ---------- particles ---------- */
  const P = new Ring(6000, 16), pg = quad(); P.attr(pg, 'a0', 4, 0); P.attr(pg, 'a1', 4, 4); P.attr(pg, 'a2', 4, 8); P.attr(pg, 'a3', 4, 12); pg.instanceCount = P.max;
  const pm = new THREE.Mesh(pg, new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT, uPx, map: { value: puffs() } },
    vertexShader: `attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec2 q,uv2;varying vec3 c;varying float u,T;
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float t=uT-a0.w,life=a1.w;T=a2.z;if(t<0.||t>life||a0.w<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      u=t/life;c=a3.rgb;q=position.xy;float drag=a3.w;vec3 v=a1.xyz,p=a0.xyz+v*(drag>0.?(1.-exp(-drag*t))/drag:t);p.y+=.5*a2.w*t*t;
      float s=mix(a2.x,a2.y,1.-(1.-u)*(1.-u)),sd=h(a0.x+a0.z*1.7+a0.w);
      if(T>3.5&&T<5.5||T>6.5&&T<7.5){vec2 k=position.xy*(T<4.5||T>6.5?a2.x:s);gl_Position=projectionMatrix*viewMatrix*vec4(p.x+k.x,p.y,p.z+k.y,1.);return;}
      vec4 m=viewMatrix*vec4(p,1.);
      if(T>2.5&&T<3.5){vec3 w=v*exp(-drag*t);w.y+=a2.w*t;vec2 d=(viewMatrix*vec4(w,0.)).xy;float l=length(d);d=l>.001?d/l:vec2(0.,1.);float W=max(a2.x,-m.z*uPx*.9);m.xy+=d*position.y*(W+l*.022)+vec2(-d.y,d.x)*position.x*W;}
      else{float a=sd*6.28+(sd-.5)*u*1.5,k=cos(a),n=sin(a);s=max(s,T>5.5?-m.z*uPx*2.:0.);m.xyz+=normalize(-m.xyz)*min(s*.6,3.);m.xy+=mat2(k,n,-n,k)*position.xy*s;}
      uv2=(position.xy*.5+.5)*.5+vec2(floor(sd*2.),floor(h(sd)*2.))*.5;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec2 q,uv2;varying vec3 c;varying float u,T;uniform sampler2D map;
      void main(){float r=dot(q,q),f=1.-u;
      if(T<.5){float d=texture2D(map,uv2).a;float ht=clamp(d*1.5+f*.8-.62,0.,1.);vec3 k=mix(vec3(.42,.045,.008),vec3(1.5,.42,.07),smoothstep(0.,.5,ht));k=mix(k,vec3(2.6,1.7,.8),smoothstep(.5,1.,ht));float a=smoothstep(u*.62,u*.62+.34,d)*smoothstep(0.,.3,f)*min(1.,u*14.);gl_FragColor=vec4(k*c*a,a*.35);return;}
      if(T<1.5){float d=texture2D(map,uv2).a;float a=d*smoothstep(0.,.12,u)*f*sqrt(f);${SMOKE_GL}}
      if(T<2.5){float k=max(1.-r,0.);k*=k;gl_FragColor=vec4(c*k*k*f*f,0.);return;}
      if(T<3.5){gl_FragColor=vec4(c*max(1.-q.x*q.x,0.)*f,0.);return;}
      if(T<4.5){float k=max(1.-r,0.);float n=texture2D(map,q*.23+.25).a;gl_FragColor=vec4(0.,0.,0.,k*(.35+n*.7)*min(1.,f*4.)*c.r);return;}
      if(T<5.5){float s=sqrt(r);float k=smoothstep(.72,.96,s)*(1.-smoothstep(.96,1.,s));${DAY ? PAINT + 'k*=f*f*pa*.8;gl_FragColor=vec4(c/hi*k,k*.8);return;' : 'gl_FragColor=vec4(c*k*f*f,0.);return;'}}
      if(T<6.5){float s=sqrt(r);if(s>1.)discard;gl_FragColor=vec4(c*(pow(1.-s,2.)+1.6*exp(-r*18.)),0.);return;}
      if(T<7.5){float s=sqrt(r),w=fwidth(s)*1.6,k=smoothstep(1.-w*2.,1.-w,s)*(1.-smoothstep(1.-w,1.,s)),in2=step(s,1.)*.10*step(s,u);${DAY ? PAINT + 'k=(k+in2*2.)*pa;gl_FragColor=vec4(c/hi*.9*k,k);return;' : 'gl_FragColor=vec4(c*(k+in2),0.);return;'}}${DAY ? 'if(T>8.5){float d=texture2D(map,uv2).a,a=d*smoothstep(0.,.18,u)*f*.62;gl_FragColor=vec4(c*(.66+.5*smoothstep(-.7,.8,q.y-q.x*.4))*a,a);return;}' : ''}
      float k=max(1.-r,0.);gl_FragColor=vec4(c*k*k*k*sin(min(u*8.,1.)*1.57)*f,0.);}` }));
  pm.frustumCulled = false; pm.layers.set(1); pm.renderOrder = 6; scene.add(pm);
  let now = 0;
  function put(type, x, y, z, vx, vy, vz, life, s0, s1, r, g, b, grav = 0, drag = 0, delay = 0) { const o = P.next(), a = P.a; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = now + delay; a[o + 4] = vx; a[o + 5] = vy; a[o + 6] = vz; a[o + 7] = life; a[o + 8] = s0; a[o + 9] = s1; a[o + 10] = type; a[o + 11] = grav; a[o + 12] = r; a[o + 13] = g; a[o + 14] = b; a[o + 15] = drag; }

  /* ---------- tracers ---------- */
  const Q = new Ring(700, 12), qg = quad(); Q.attr(qg, 'a0', 4, 0); Q.attr(qg, 'a1', 4, 4); Q.attr(qg, 'a2', 4, 8); qg.instanceCount = Q.max;
  const qm = new THREE.Mesh(qg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT, uPx },
    vertexShader: `attribute vec4 a0,a1,a2;uniform float uT,uPx;varying vec2 q;varying vec3 c;
      void main(){float t=uT-a0.w,D=distance(a0.xyz,a1.xyz),h=t*a1.w,L=min(a1.w*.035,D*.5);if(t<0.||h-L>D||a0.w<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 d=(a1.xyz-a0.xyz)/D;vec4 A=viewMatrix*vec4(a0.xyz+d*max(h-L,0.),1.),B=viewMatrix*vec4(a0.xyz+d*min(h,D),1.);vec2 e=B.xy-A.xy;e=length(e)>1e-4?normalize(e):vec2(0.,1.);vec4 m=mix(A,B,position.y*.5+.5);float w=max(a2.w,-m.z*uPx);m.xy+=vec2(-e.y,e.x)*position.x*w;q=position.xy;c=a2.rgb;gl_Position=projectionMatrix*m;}`,
    fragmentShader: 'varying vec2 q;varying vec3 c;void main(){gl_FragColor=vec4(c*(1.-q.x*q.x)*(.35+.65*(q.y*.5+.5)),1.);}' }));
  qm.frustumCulled = false; qm.layers.set(1); qm.renderOrder = 7; scene.add(qm);
  function tracer(ax, ay, az, bx, by, bz, speed, w, r, g, b, delay = 0) { const o = Q.next(), a = Q.a; a[o] = ax; a[o + 1] = ay; a[o + 2] = az; a[o + 3] = now + delay; a[o + 4] = bx; a[o + 5] = by; a[o + 6] = bz; a[o + 7] = speed; a[o + 8] = r; a[o + 9] = g; a[o + 10] = b; a[o + 11] = w; }

  /* ---------- moving light: every flash is one additive splat in a small map of the ground, so surfaces pay the same for 1 or 60 ---------- */
  const dynScene = new THREE.Scene(), dynCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), rt = new THREE.WebGLRenderTarget(HALF, HALF, { count: 2, type: THREE.HalfFloatType, depthBuffer: false }); for (const t of rt.textures) t.generateMipmaps = false;
  const FIX = 16, B = new Ring(96, 12), HOLD = new Ring(FIX, 12), lg = [B, HOLD].map(ring => { const g = quad(); ring.attr(g, 'a0', 4, 0); ring.attr(g, 'a1', 4, 4); ring.attr(g, 'a2', 4, 8); g.instanceCount = ring.max; const m = new THREE.Mesh(g, dynMat()); m.frustumCulled = false; dynScene.add(m); return g; });
  function dynMat() {
    return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, uniforms: { uT, box: G.uDB },
      vertexShader: 'in vec4 a0,a1,a2;uniform float uT;uniform vec4 box;out vec2 q;out vec3 c;out float h,r;void main(){float t=uT-a2.x,u=t/a2.y;if(a2.x<0.||u<0.||u>1.||a0.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}r=a0.w;h=a0.y;float k=(1.-u);c=a1.rgb*mix(k*k*k,1.,a2.z)*min(1.,t*60.+.3);q=position.xy*r;gl_Position=vec4(((a0.xz+q-box.xy)*box.zw)*2.-1.,0.,1.);}',
      fragmentShader: 'in vec2 q;in vec3 c;in float h,r;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){float d2=dot(q,q)+h*h,s=sqrt(d2)/length(vec2(r,h));float e=max(1.-dot(q,q)/(r*r),0.);float k=e*e/max(d2,3.);vec3 l=c*k;float w=dot(l,vec3(.4,.5,.1));o0=vec4(l,1.);o1=vec4(vec3(-q.x,h,-q.y)/sqrt(d2)*w,w);}' });
  }
  G.tDyn.value = rt.textures[0]; G.tDynD.value = rt.textures[1]; G.uDB.value.set(VOL.min[0], VOL.min[2], 1 / VOL.size[0], 1 / VOL.size[2]);
  let lit = 1;
  function light(x, y, z, r, k, cr, cg, cb, life) { const o = B.next(), a = B.a; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = r; a[o + 4] = cr * k; a[o + 5] = cg * k; a[o + 6] = cb * k; a[o + 7] = 0; a[o + 8] = now; a[o + 9] = life; a[o + 10] = 0; a[o + 11] = 0; lit = Math.max(lit, now + life + 0.1); }
  let held = 0;                                                   // lights that stay as long as somebody asks for them every frame
  function hold(x, y, z, r, k, cr, cg, cb) { if (held >= FIX) return; const o = held++ * 12, a = HOLD.a; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = r; a[o + 4] = cr * k; a[o + 5] = cg * k; a[o + 6] = cb * k; a[o + 8] = now - 1; a[o + 9] = 1e9; a[o + 10] = 1; }

  /* ---------- rain follows the camera; drops fall in the shader and land in little rings ---------- */
  const rainU = { uT, c: { value: new THREE.Vector3() }, box: { value: new THREE.Vector3(120, 60, 90) }, k: { value: 0.2 }, len: { value: 1.6 }, uPx };
  const NR = Math.round(7000 * dust), ra = new Float32Array(NR * 8); for (let i = 0; i < NR; i++) { const x = R(), y = R(), z = R(), s = R(); ra.set([x, y, z, s, x, y, z, s + 2], i * 8); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NR * 6), 3)); rg.setAttribute('a', new THREE.BufferAttribute(ra, 4));
  const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: rainU,
    vertexShader: 'attribute vec4 a;uniform vec3 c,box;uniform float uT,len;varying float o;void main(){float e=step(1.5,a.w),s=a.w-2.*e;float y=fract(a.y-uT*(.75+.35*s)*26./box.y);vec3 p=vec3(fract(a.x-c.x/(2.*box.x)-uT*.02)-.5,y,fract(a.z-c.z/(2.*box.z))-.5);p=vec3(c.x+p.x*2.*box.x,p.y*box.y,c.z+p.z*2.*box.z);p+=vec3(.16,1.,0.)*e*len*(.5+.8*s);o=mix(.35,1.,e)*(.5+.5*s);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader: 'uniform float k;varying float o;void main(){gl_FragColor=vec4(vec3(.50,.62,.78)*k*o,1.);}' }));
  rain.frustumCulled = false; rain.layers.set(1); rain.renderOrder = 8; if (!DAY) scene.add(rain);
  const NS = Math.round(1600 * dust), sg = quad(), sa = new Float32Array(NS * 4); for (let i = 0; i < NS * 4; i++) sa[i] = R(); sg.setAttribute('a', new THREE.InstancedBufferAttribute(sa, 4)); sg.instanceCount = NS;
  const splash = new THREE.Mesh(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: rainU,
    vertexShader: 'attribute vec4 a;uniform vec3 c,box;uniform float uT;varying vec2 q;varying float u;void main(){float t=uT*2.6+a.w,n=floor(t);u=fract(t);vec2 r=fract(a.xy+n*vec2(.754,.569));vec3 p=vec3(c.x+(fract(r.x-c.x/(2.*box.x))-.5)*2.*box.x,.06,c.z+(fract(r.y-c.z/(2.*box.z))-.5)*2.*box.z);q=position.xy;p.xz+=q*(.08+.34*u);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
    fragmentShader: 'varying vec2 q;varying float u;uniform float k;void main(){float s=length(q);gl_FragColor=vec4(vec3(.5,.62,.78)*k*2.2*(1.-u)*smoothstep(.45,.8,s)*(1.-smoothstep(.8,1.,s)),1.);}' }));
  splash.frustumCulled = false; splash.layers.set(1); splash.renderOrder = 1; if (!DAY) scene.add(splash);

  /* ---------- lighthouse beams ---------- */
  const beams = new THREE.Group(), LEN = 250, bg = new THREE.CylinderGeometry(0.5, 13, LEN, 48, 1, true).translate(0, -LEN / 2, 0), bu = { k: { value: 1 }, c: { value: new THREE.Color('#ffeec4').multiplyScalar(0.3) } };
  const bm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: bu, vertexShader: `varying float t;varying vec3 n,v;void main(){t=-position.y/${LEN}.;vec4 q=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}`, fragmentShader: 'varying float t;varying vec3 n,v;uniform vec3 c;uniform float k;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*k*pow(clamp(e,0.,1.),2.2)*pow(clamp(1.-t,0.,1.),1.5)*smoothstep(0.,.03,t),1.);}' });
  if (DAY) { // hardly there in clear air, solid where it cuts through dust
    bu.tDust = DU.tDust; bu.uDBox = DU.uDBox; bu.c.value.set('#ffe9bd').multiplyScalar(0.62);
    bm.vertexShader = `varying float t;varying vec3 n,v,w;void main(){t=-position.y/${LEN}.;vec4 o=modelMatrix*vec4(position,1.),q=viewMatrix*o;w=o.xyz;n=normalMatrix*normal;v=-q.xyz;gl_Position=projectionMatrix*q;}`;
    bm.fragmentShader = 'varying float t;varying vec3 n,v,w;uniform vec3 c;uniform float k;uniform sampler2D tDust;uniform vec4 uDBox;void main(){float e=abs(dot(normalize(n),normalize(v))),d=texture2D(tDust,(w.xz-uDBox.xy)*uDBox.zw).r;gl_FragColor=vec4(c*k*mix(.34,1.,d)*pow(clamp(e,0.,1.),2.)*pow(clamp(1.-t,0.,1.),1.2)*smoothstep(0.,.03,t),1.);}';
  }
  for (const s of [1, -1]) { const m = new THREE.Mesh(bg, bm); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, -0.13, s).normalize()); m.layers.set(1); m.frustumCulled = false; m.renderOrder = 5; beams.add(m); } scene.add(beams);

  /* ---------- recipes ---------- */
  const far = { d: 200 };                                         // set by the camera: in the whole-map view an explosion is a spark, not forty puffs
  const boom = (x, y, z, k, n, hot = 1) => {
    const big = far.d > 420, m = Math.max(3, Math.round(n * dust * (big ? 0.35 : 1))), S = big ? 1.9 : 1;
    put(FLASH, x, y + k, z, 0, 0, 0, 0.16, 3.2 * k * S, 5.5 * k * S, 3 * hot, 2 * hot, 1 * hot);
    for (let i = 0; i < m; i++) { const a = R() * 6.283, r = Math.sqrt(R()), v = (3 + R() * 5) * k; put(FIRE, x + Math.cos(a) * r * k, y + 0.5 + R() * k, z + Math.sin(a) * r * k, Math.cos(a) * v * r, (2 + R() * 6) * k, Math.sin(a) * v * r, 0.35 + R() * 0.4, 0.9 * k * S, (1.9 + R() * 1.3) * k * S, 1, 1, 1, 0, 3.5); }
    for (let i = 0; i < m * 0.7; i++) { const a = R() * 6.283, r = R() * k * 1.4; put(SMOKE, x + Math.cos(a) * r, y + 1 + R() * k * 1.5, z + Math.sin(a) * r, Math.cos(a) * 1.4 + 0.8, (2 + R() * 3.4) * k, Math.sin(a) * 1.4, 1.1 + R() * 1.4, 1.5 * k * S, (3 + R() * 2) * k * S, 0.30, 0.11, 0.035, 0, 1.3, 0.05 + R() * 0.1); }
    if (!big) for (let i = 0; i < m * 0.8; i++) { const a = R() * 6.283, v = (6 + R() * 16) * Math.sqrt(k); put(SPARK, x, y + 0.6, z, Math.cos(a) * v, 5 + R() * 12, Math.sin(a) * v, 0.4 + R() * 0.5, 0.05, 0.05, 2.6, 1.2, 0.35, -22, 0.6); }
    light(x, y + 3 * k, z, 30 + 14 * k, 1900 * k * hot, 1, 0.50, 0.16, 0.42);
    if (DAY && y < 3) { const [r, g, b] = look.dustColor; for (let i = 0; i < m * 0.8; i++) { const a = R() * 6.283, v = (5 + R() * 9) * k; put(DUST, x + Math.cos(a) * k, 0.4 + R(), z + Math.sin(a) * k, Math.cos(a) * v, 0.6 + R() * 1.6, Math.sin(a) * v, 1.3 + R() * 1.5, 1.1 * k * S, (3 + R() * 2.4) * k * S, r, g, b, 0, 2.4); } }
  };
  const scorch = (x, z, s) => put(SCORCH, x, 0.05 + R() * 0.02, z, 0, 0, 0, 26, s, s, 0.75, 0, 0);
  const fx = {
    uT, put, tracer, light, hold, far, beams, beamK: bu.k, rain: rainU, boom,
    blast(x, z, r, w) {
      if (w === 'acid') { put(FLASH, x, 1, z, 0, 0, 0, 0.25, 3, 4, 0.7, 1.7, 0.1); for (let i = 0; i < 14 * dust; i++) { const a = R() * 6.283, v = 2 + R() * 7; put(SPARK, x, 0.6, z, Math.cos(a) * v, 3 + R() * 6, Math.sin(a) * v, 0.6, 0.09, 0.09, 0.6, 1.5, 0.08, -18); } for (let i = 0; i < 6 * dust; i++) { const a = R() * 6.283; put(SMOKE, x + Math.cos(a) * 2, 0.6, z + Math.sin(a) * 2, 0, 1 + R(), 0, 1.6, 1.4, 3, 0.10, 0.20, 0.02, 0, 1); } light(x, 2, z, 18, 260, 0.45, 1, 0.08, 0.6); return; }
      if (w === 'stomp') { put(WAVE, x, 0.3, z, 0, 0, 0, 0.7, 2, r * 1.5, 1.4, 0.6, 0.2); for (let i = 0; i < 18 * dust; i++) { const a = i / 18 * 6.283; put(SMOKE, x + Math.cos(a) * 4, 0.6, z + Math.sin(a) * 4, Math.cos(a) * 12, 1.5, Math.sin(a) * 12, 1.4, 2, 5, 0.09, 0.075, 0.06, 0, 2.2); } light(x, 4, z, 34, 1300, 1, 0.45, 0.14, 0.5); return; }
      if (w === 'salvo') { for (let i = 0; i < 9; i++) { const a = i * 2.4, q = Math.sqrt(i / 9) * r * 0.8, X = x + Math.cos(a) * q, Z = z + Math.sin(a) * q; setLater(i * 0.055, () => { boom(X, 0, Z, 1.15, 13); scorch(X, Z, 4); }); } return; }
      const k = w === 'cannon' ? 0.8 : w === 'strike' ? 0.95 : 0.85; boom(x, 0, z, k, w === 'cannon' ? 15 : 16); scorch(x, z, r * 0.7);
    },
    muzzle(x, y, z, dx, dz, k) { put(FLASH, x + dx * k, y, z + dz * k, 0, 0, 0, 0.07, 1.5 * k, 1.9 * k, 3.4, 2.3, 1.1); put(FIRE, x + dx * k * 0.7, y, z + dz * k * 0.7, dx * 9 * k, 0.5, dz * 9 * k, 0.13, 0.7 * k, 1.2 * k, 1.3, 1.3, 1.3); if (k > 1) for (let i = 0; i < 3; i++) put(SMOKE, x + dx * k, y, z + dz * k, dx * (3 + i * 2), 0.8, dz * (3 + i * 2), 0.8, 0.8, 2 * k, 0.16, 0.13, 0.10, 0, 2.4); light(x + dx * 2, y + 1.5, z + dz * 2, 16 + k * 7, 210 * k * k, 1, 0.62, 0.26, 0.11); },
    /** A rocket on a high arc: glowing head plus puffs that appear along the path as it passes. */
    rocket(ax, ay, az, bx, bz, ft, k = 1) {
      const d = Math.hypot(bx - ax, bz - az), h = 7 + d * 0.2, g = -8 * h / (ft * ft), vx = (bx - ax) / ft, vz = (bz - az) / ft, vy = -ay / ft - 0.5 * g * ft, n = Math.round((far.d > 420 ? 7 : 20) * dust);
      put(HEAD, ax, ay, az, vx, vy, vz, ft, 0.9 * k, 0.9 * k, 2.6, 1.7, 0.8, g);
      for (let i = 0; i < n; i++) { const t = (i + R() * 0.6) / n * ft; put(SMOKE, ax + vx * t, ay + vy * t + 0.5 * g * t * t, az + vz * t, R() - 0.5, 0.4, R() - 0.5, 0.8 + R() * 0.5, 0.4 * k, 1.25 * k, 0.75, 0.33, 0.12, 0, 1, t); }
    },
    ring: (x, z, r, life, cr, cg, cb) => put(MARK, x, 0.28, z, 0, 0, 0, life, r, r, cr, cg, cb),
    wave: (x, z, r, life, cr, cg, cb) => put(WAVE, x, 0.3, z, 0, 0, 0, life, 1, r, cr, cg, cb),
    scorch,
    update(t, camera, height) {
      now = t; uT.value = t; uPx.value = 2 * Math.tan(camera.fov * Math.PI / 360) / height; while (later.length && later[0].t <= t) later.shift().f();
      P.flush(); Q.flush(); B.flush(); if (held < FIX) for (let i = held; i < FIX; i++) HOLD.a[i * 12 + 3] = 0; HOLD.b.clearUpdateRanges(); HOLD.b.needsUpdate = true; const any = held > 0 || lit > t || wasLit; wasLit = held > 0 || lit > t; held = 0; return any;
    },
    /** Draws the moving lights into their map; call right before the frame. */
    paint(renderer) { const old = renderer.getRenderTarget(), a = renderer.getClearAlpha(); renderer.getClearColor(cc); renderer.setClearColor(0, 0); renderer.setRenderTarget(rt); renderer.clear(); renderer.render(dynScene, dynCam); renderer.setRenderTarget(old); renderer.setClearColor(cc, a); },
  };
  const later = [], cc = new THREE.Color(); let wasLit = true;
  function setLater(dt, f) { later.push({ t: now + dt, f }); later.sort((a, b) => a.t - b.t); }
  fx.later = setLater; return fx;
}
