// Lines on the ground that tell the player something: where a shell will come down, how far a weapon reaches, where acid lies. Never left out, whatever the quality. One draw call.
import * as THREE from 'three';
import { DAY } from './day.js';
import { PREMUL } from './pool.js';
import { STELE } from '../art/tokens.js';

// BAND, ZONE: ground that somebody has called fire on (GDD C.30): a strip and a circle with a hard edge, hatched, and a second tone that fills it as the time runs out (half: 0 to 1).
// FRAME: a thin upright 3:5 rectangle, always on the bearing of the steles (size: its long side, w: half its line). STROKE: a short straight line in the air, never thinner than 2 pixels (size: length, y: height of its foot, half: how far it leans from the upright, dir: which way).
// In the shader the kinds are told apart by their size, so whatever is new there comes before the older branches.
export const RING = 0, ARC = 1, LINE = 2, DISC = 3, POOL = 4, BAND = 5, ZONE = 6, FRAME = 7, STROKE = 8;
const SEG = 72, FEW = 48, EACH = 96, MAX = 176, N = 16, NONE = {};      // the first EACH places are written anew every frame (aiming), the rest run on their own. FEW: pieces of a ring on a tablet; both can be divided by 4, for the corners of FRAME

export function createGuides(scene, uT, uPx) {
  const [BC, BS] = [Math.cos(STELE.bearing), Math.sin(STELE.bearing)].map(v => v.toFixed(4)), p = [], ix = []; for (let i = 0; i <= SEG; i++) { p.push(i / SEG, -1, 0, i / SEG, 1, 0); if (i < SEG) { const o = i * 2; ix.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); const a = new Float32Array(MAX * N), sent = new Float32Array(MAX * N), b = new THREE.InstancedInterleavedBuffer(sent, N); b.setUsage(THREE.DynamicDrawUsage); ['a0', 'a1', 'a2', 'a3'].forEach((n, i) => g.setAttribute(n, new THREE.InterleavedBufferAttribute(b, 4, i * 4)));
  // a0: x, z, size at the end, kind. a1: colour, strength. a2: start, life, width, size at the start. a3: direction, half angle or dash length, 1 = seen through buildings, height
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...PREMUL, side: THREE.DoubleSide, uniforms: { uT, uPx },
    vertexShader: `attribute vec4 a0,a1,a2,a3;uniform float uT,uPx;varying vec4 c;varying vec2 q;varying vec4 k;
      void main(){float t=uT-a2.x,u=clamp(t/a2.y,0.,1.);if(a1.w<=0.||t<0.||t>a2.y){gl_Position=vec4(2.,2.,2.,1.);return;}
      float R=mix(a2.w,a0.z,u),v=position.y;vec3 w=vec3(a0.x,a3.w,a0.y);vec4 o=viewMatrix*vec4(w,1.);float px=-o.z*uPx,W=max(a2.z,px*1.1);c=a1;k=vec4(a0.w,u,0.,0.);
      if(a0.w>7.5){float n=sin(a3.y);vec3 d=vec3(sin(a3.x)*n,cos(a3.y),cos(a3.x)*n);vec4 m=viewMatrix*vec4(w+d*R*position.x,1.);vec2 e=(viewMatrix*vec4(d,0.)).xy;float l=length(e);e=l>.001?e/l:vec2(0.,1.);m.xy+=vec2(-e.y,e.x)*v*max(a2.z,px*1.3);q=vec2(position.x,v);m.xyz+=normalize(-m.xyz)*.35;gl_Position=projectionMatrix*m;if(a3.z>.5)gl_Position.z=-gl_Position.w*.98;return;}
      if(a0.w>6.5){float s=position.x*4.,f=fract(s)*2.-1.;vec2 e=s<1.?vec2(f,-1.):s<2.?vec2(1.,f):s<3.?vec2(-f,1.):s<4.?vec2(-1.,-f):vec2(-1.);e*=vec2(.3,.5)*R+v*W;w.xz+=e.x*vec2(${BC},${BS})+e.y*vec2(-${BS},${BC});q=vec2(position.x,v);}
      else if(a0.w<1.5){float an=a0.w<.5?position.x*6.28319:a3.x+(position.x*2.-1.)*a3.y;vec2 d=vec2(sin(an),cos(an));w.xz+=d*(R+v*W);q=vec2(position.x,v);if(a0.w>.5)c.a*=smoothstep(0.,.12,min(position.x,1.-position.x));else if(a3.y>0.)k.z=1./a3.y;}
      else if(a0.w<2.5){vec2 d=vec2(sin(a3.x),cos(a3.x));w.xz+=d*R*position.x+vec2(d.y,-d.x)*v*W;q=vec2(R*position.x,v);k.z=a3.y;}
      else if(a0.w>4.5&&a0.w<5.5){vec2 d=vec2(sin(a3.x),cos(a3.x));w.xz+=d*R*position.x+vec2(d.y,-d.x)*v*a2.z;q=vec2(R*position.x,v*a2.z);k=vec4(a0.w,R,a3.y,a2.z);}
      else if(a0.w>5.5){float an=position.x*6.28319,r=v*.5+.5;vec2 d=vec2(sin(an),cos(an));w.xz+=d*R*r;q=d*R*r;k=vec4(a0.w,R,a3.y,0.);}
      else{float an=position.x*6.28319,r=v*.5+.5;vec2 d=vec2(sin(an),cos(an));w.xz+=d*R*r;q=d*r;k.w=a0.x+a0.y;if(a0.w>3.5&&a3.y>0.)k.z=R;}
      vec4 m=viewMatrix*vec4(w,1.);m.xyz+=normalize(-m.xyz)*.35;gl_Position=projectionMatrix*m;if(a3.z>.5)gl_Position.z=-gl_Position.w*.98;}`,
    fragmentShader: `varying vec4 c;varying vec2 q;varying vec4 k;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){float a=c.a;vec3 l=c.rgb;if(k.x>6.5){a*=1.-smoothstep(.55,1.,abs(q.y));gl_FragColor=vec4(l*a,a*${DAY ? '.95' : '.6'});return;}
      if(k.x>4.5){float e,s,hatch;if(k.x<5.5){e=min(min(q.x,k.y-q.x),k.w-abs(q.y));s=step(q.x,k.y*k.z);hatch=fract((q.x+abs(q.y)*.9)/12.);}else{float R=length(q);e=k.y-R;s=step(R,k.y*k.z);hatch=fract((q.x+q.y)/12.);}
        float p=max(fwidth(q.x)+fwidth(q.y),.05),rim=1.-smoothstep(.55,.55+p,abs(e-.55)),b=smoothstep(.5,.5+p/12.,hatch)*(1.-smoothstep(1.-p/12.,1.,hatch));a*=max(rim,.02+${DAY ? '.09' : '.018'}*b+${DAY ? '.07' : '.014'}*s+.30*(1.-smoothstep(0.,p*1.4+.25,abs(k.y*k.z-(k.x<5.5?q.x:length(q)))))*step(.01,k.z))*step(0.,e);gl_FragColor=vec4(l*a,a*${DAY ? '.95' : '.5'});return;}
      if(k.x<2.5){a*=1.-smoothstep(.55,1.,abs(q.y));if(k.z>0.)a*=step(.42,fract(q.x/k.z));gl_FragColor=vec4(l*a,a*${DAY ? '.95' : '.6'});return;}
      float r=length(q);if(k.x<3.5){a*=1.-smoothstep(.97,1.,r);gl_FragColor=vec4(l*a,a*${DAY ? '.8' : '.35'});return;}
      float e=r+(n(q*3.+k.w)-.5)*.5+(n(q*9.+k.w)-.5)*.16,s=smoothstep(0.,.07,k.y)*(1.-smoothstep(.75,1.,k.y)),b=n(q*7.+vec2(0.,k.y*9.));a*=(1.-smoothstep(.78,.86,e))*s;if(k.z>0.){float wd=max(.25/k.z,fwidth(r)*2.),edge=smoothstep(.82-wd*1.35,.82-wd,e)*${DAY ? '.8' : '.72'},f=.55*(1.-edge);a=a/max(c.a,.001);gl_FragColor=vec4((l*(.86+.45*smoothstep(.72,.8,b))*f+vec3(.0086,.0103,.0024)*edge)*a,(f+edge)*a);return;}
      float rim=smoothstep(.62,.8,e);gl_FragColor=vec4(l*(.42+.55*rim+.9*smoothstep(.72,.8,b))*a,a*.86);}` }));
  mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 4; mesh.name = 'fx'; scene.add(mesh); let now = 0, used = 0, was = 0, dirty = true, seg = SEG, lost = 0, cut = 0; const ends = new Float64Array(MAX), live = new Int16Array(MAX - EACH).fill(-1); let lives = 0;      // a: every place. sent: what is drawn, without the empty places between (C-228): this frame's, then the timed ones that still run, in the order of their places
  function put(i, kind, x, z, size, w, col, { life = 1, k = 1, from = size, dir = 0, half = 0, over = false, y = 0.2, delay = 0 } = NONE, stay = 0) { const o = i * N; if (stay) life = stay; a[o] = x; a[o + 1] = z; a[o + 2] = size; a[o + 3] = kind; a[o + 4] = col[0]; a[o + 5] = col[1]; a[o + 6] = col[2]; a[o + 7] = k; a[o + 8] = now + delay; a[o + 9] = life; a[o + 10] = w; a[o + 11] = from; a[o + 12] = dir; a[o + 13] = half; a[o + 14] = over ? 1 : 0; a[o + 15] = y; ends[i] = now + delay + life; dirty = true; }
  const timed = (...v) => { let i = EACH, old = EACH; for (; i < MAX && ends[i] > now; i++) if (ends[i] < ends[old]) old = i; if (i === MAX) cut++; put(i < MAX ? i : old, ...v); };
  return {
    mesh,
    /** Runs for opt.life seconds. opt.from: radius it starts with (it closes in to r). ring, opt.half: broken into that many dashes. pool, opt.half 1: acid that lies there and does nothing any more: see-through, with a dark edge and no ring. */
    ring: (x, z, r, w, col, opt) => timed(RING, x, z, r, w, col, opt), pool: (x, z, r, col, opt) => timed(POOL, x, z, r, 0, col, opt), disc: (x, z, r, col, opt) => timed(DISC, x, z, r, 0, col, opt),
    /** For this frame only: kind, x, z, size, width, colour, options. */
    show(kind, x, z, size, w, col, opt) { if (used < EACH) put(used++, kind, x, z, size, w, col, opt, 1e6); else lost++; },
    /** Rings on a tablet are cut into fewer pieces: 3 cm off the round at 14 m. */
    quality(n) { const want = n === 'high' || n === 'mid' ? SEG : FEW; if (want === seg) return; seg = want; const q = g.attributes.position; for (let i = 0; i <= seg; i++) { q.setX(i * 2, i / seg); q.setX(i * 2 + 1, i / seg); } q.needsUpdate = true; g.setDrawRange(0, seg * 6); },
    /** For tools. dropped: what found no place in a frame, must stay 0; cut: timed ones that ended early for a newer one. */
    stats: () => ({ used: was, dropped: lost, cut, seg, drawn: g.instanceCount }), resetStats() { lost = cut = 0; },
    update(t) { now = t; for (let i = used; i < was; i++) { a[i * N + 7] = 0; ends[i] = 0; dirty = true; } was = used; used = 0; let n = 0; for (let i = EACH; i < MAX; i++) if (ends[i] > t) { if (live[n] !== i) { live[n] = i; dirty = true; } n++; } if (n !== lives) { lives = n; dirty = true; }
      const top = was + n; g.instanceCount = top; mesh.visible = top > 0; if (dirty) { sent.set(a.subarray(0, was * N)); for (let k = 0; k < n; k++) sent.set(a.subarray(live[k] * N, live[k] * N + N), (was + k) * N); b.needsUpdate = true; dirty = false; } },
    clear() { a.fill(0); ends.fill(0); dirty = true; },
  };
}
