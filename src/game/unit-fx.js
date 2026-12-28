// Sprites that belong to the players' own units: track spray, damage smoke, small flames, debris, rotor wash.
// One instanced draw for all 30 units. The pool is fixed at 400; when it is nearly full the everyday effects are simply not made, so a
// destruction always finds room. Colours are albedos and are lit by the street, so the same puff is grey spray in the rain and dust in the sun.
import * as THREE from 'three';
import { G, N3, VOL, vol, look } from './look.js';
import { NOISE_LITE } from '../lite.js';

export const PUFF = 0, FLAME = 1, CHUNK = 2, RING = 3, DROP = 4;
const MAX = 400, EVERYDAY = 290, N = 16, NIGHT = look.time !== 'day';

export function createUnitFx(scene) {
  const a = new Float32Array(MAX * N).fill(-1e6), ends = new Float64Array(MAX), g = new THREE.InstancedBufferGeometry(), buf = new THREE.InstancedInterleavedBuffer(a, N); buf.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); ['a0', 'a1', 'a2', 'a3'].forEach((n, i) => g.setAttribute(n, new THREE.InterleavedBufferAttribute(buf, 4, i * 4))); g.instanceCount = MAX;
  const u = { uT: { value: 0 }, uAmb: { value: new THREE.Color() }, tN3: { value: N3 } }; if (NIGHT) for (const k of ['tLamp', 'tDyn', 'uLB', 'uDB']) u[k] = G[k]; if (NIGHT) u.tVC = { value: vol.tVC?.value ?? null };
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: u,
    // a0: place, birth. a1: speed, life. a2: size at birth, size at death (CHUNK: height of the floor), kind, gravity. a3: colour, strength.
    vertexShader: `attribute vec4 a0,a1,a2,a3;uniform float uT;uniform vec3 uAmb;varying vec2 q;varying vec4 c;varying float u,T,sd;
      ${NIGHT ? 'uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;' : ''}
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float t=uT-a0.w,life=a1.w;T=a2.z;if(t<0.||t>life){gl_Position=vec4(2.,2.,2.,1.);return;}
      u=t/life;sd=h(a0.x+a0.z*1.7+a0.w);q=position.xy;float drag=T<.5?1.7:T<1.5?1.2:T<2.5?.25:.5;vec3 v=a1.xyz,p=a0.xyz;float up=1.;
      if(T>1.5&&T<2.5){ // debris: one arc, one short bounce, then it lies still
        float gr=-a2.w,V=sqrt(v.y*v.y+2.*gr*max(p.y-a2.y,0.)),t1=(v.y+V)/gr,vb=V*.26,t2=2.*vb/gr,ta=min(t,t1),tb=clamp(t-t1,0.,t2),m=(1.-exp(-drag*ta))/drag+tb*.45;
        p.xz+=v.xz*m;p.y=t<t1?p.y+v.y*t-.5*gr*t*t:a2.y+vb*tb-.5*gr*tb*tb;p.y=max(p.y,a2.y)+.07;
        float w=(ta+tb*.6)*(5.+9.*sd)+sd*6.,k=w*.7+sd*9.;vec3 X=vec3(cos(k),sin(w)*.6,sin(k)),Y=normalize(cross(X,vec3(sin(w*.8),cos(w),.3)));if(t>t1+t2){X=normalize(vec3(X.x,0.,X.z)+vec3(.001,0.,0.));Y=vec3(-X.z,.25,X.x);}
        vec2 o=q*vec2(1.,.45+.5*h(sd+1.));o.x+=q.y*(h(sd+2.)-.5)*.9;up=.35+1.1*abs(normalize(cross(X,Y)).y);p+=(normalize(X)*o.x+Y*o.y)*a2.x*(1.-smoothstep(.85,1.,u));
      }else p+=v*((1.-exp(-drag*t))/drag);
      if(T<1.5||T>3.5)p.y+=.5*a2.w*t*t;
      vec3 L=uAmb;${NIGHT ? `vec2 pw=texture(tLamp,(p.xz-uLB.xy)*uLB.zw).rg*2.;L*=mix(.4,1.,min(pw.g,1.));vec3 vq=(p-vec3(${VOL.min.join('.,')}.))/vec3(${VOL.size.join('.,')}.);
      if(vq.x>0.&&vq.z>0.&&vq.x<1.&&vq.z<1.)L+=texture(tVC,vec3(vq.x,clamp(vq.y,.03,.97),vq.z)).rgb*pw.r*.6;L+=texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.6*exp(-p.y*.09);` : ''}
      c=vec4(a3.rgb*L*.3183,a3.a);if(T>.5&&T<1.5)c.rgb=a3.rgb;
      if(T>1.5&&T<2.5){c.rgb*=up;c.rgb+=vec3(1.5,.38,.05)*exp(-t*3.6)*a3.a;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);return;}
      float s=mix(a2.x,a2.y,1.-(1.-u)*(1.-u));
      if(T>2.5&&T<3.5){gl_Position=projectionMatrix*viewMatrix*vec4(p.x+q.x*s,p.y,p.z+q.y*s,1.);return;}
      vec4 m=viewMatrix*vec4(p,1.);
      if(T>3.5){vec3 w=v*exp(-drag*t);w.y+=a2.w*t;vec2 d=(viewMatrix*vec4(w,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);m.xy+=d*q.y*(a2.x+l*.018)+vec2(-d.y,d.x)*q.x*a2.x;}
      else{m.xyz+=normalize(-m.xyz)*min(s*.6,2.5);if(T<.5){float w=sd*6.28+(sd-.5)*u;m.xy+=mat2(cos(w),sin(w),-sin(w),cos(w))*q*s;}else m.xy+=q*vec2(s*.72,s*1.35)+vec2(0.,s*.6);}
      gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec2 q;varying vec4 c;varying float u,T,sd;uniform float uT;${NOISE_LITE}
      void main(){
      if(T<.5){float r=length(q)+(fbm(vec3(q*1.5,sd*16.+u*.6))-.5)*1.1;float d=1.-smoothstep(.25,.95,r);d*=.55+.9*(fbm(vec3(q*3.1+sd*9.,u))-.2);float k=d*smoothstep(0.,.10,u)*pow(1.-u,1.4)*c.a;k=clamp(k,0.,1.)*step(length(q),1.);gl_FragColor=vec4(c.rgb*(.75+.5*smoothstep(-.8,.8,q.y))*k,k);return;}
      if(T<1.5){float y=q.y*.5+.5,n=fbm(vec3(q.x*1.7+sd*9.,q.y*1.3-uT*3.2,sd*16.+uT*.7)),w=1.-smoothstep(.0,1.,abs(q.x+(n-.5)*y*1.6)/max(.06,(1.-y*.9)*smoothstep(-.02,.25,y)));float f=w*smoothstep(.22,.62,n+(1.-y)*.45)*smoothstep(0.,.18,u)*(1.-smoothstep(.55,1.,u));
        vec3 k=mix(vec3(.75,.10,.012),vec3(2.1,.95,.26),smoothstep(.15,.85,f));gl_FragColor=vec4(k*c.rgb*f,f*.55*c.a);return;}
      if(T<2.5){gl_FragColor=vec4(c.rgb,1.);return;}
      if(T<3.5){float s=length(q);float k=smoothstep(.45,.86,s)*(1.-smoothstep(.86,1.,s))*(.35+1.1*smoothstep(.3,.7,fbm(vec3(q*4.,sd*16.+u*2.))))*sin(min(u*4.,1.)*1.57)*(1.-u)*c.a;gl_FragColor=vec4(c.rgb*k,k);return;}
      float k=max(1.-dot(q,q),0.)*(1.-u)*c.a;gl_FragColor=vec4(c.rgb*k,k);}`,
  });
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 6; mesh.visible = false; scene.add(mesh);
  let now = 0, at = 0, live = 0, dirty = false, hemi = null, sun = null;
  const self = {
    live: () => live,
    /** must: part of a one-off event, may use the reserve. Returns false when there was no room. */
    put(kind, x, y, z, vx, vy, vz, life, s0, s1, r, gr, b, k, grav = 0, delay = 0, must = false) {
      if (live >= (must ? MAX : EVERYDAY)) return false; let i = at, n = 0; while (ends[i] > now && n++ < MAX) i = i + 1 === MAX ? 0 : i + 1; if (n >= MAX) return false; at = i + 1 === MAX ? 0 : i + 1; live++; dirty = true;
      const o = i * N; ends[i] = now + delay + life; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = now + delay; a[o + 4] = vx; a[o + 5] = vy; a[o + 6] = vz; a[o + 7] = life; a[o + 8] = s0; a[o + 9] = s1; a[o + 10] = kind; a[o + 11] = grav; a[o + 12] = r; a[o + 13] = gr; a[o + 14] = b; a[o + 15] = k; return true;
    },
    begin(t) { now = u.uT.value = t; live = 0; for (let i = 0; i < MAX; i++) if (ends[i] > t) live++; },
    end() {
      if (NIGHT) u.tVC.value = vol.tVC.value;
      if (!hemi) for (const o of scene.children) { if (o.isHemisphereLight) hemi = o; if (o.isDirectionalLight) sun = o; }
      if (hemi) { const k = NIGHT ? 2.2 : 1, h = hemi.intensity * 0.8 * k, s = sun ? sun.intensity * 0.5 * k : 0; // thin wet air catches more light than a surface
      u.uAmb.value.setRGB(hemi.color.r * h + (sun ? sun.color.r * s : 0), hemi.color.g * h + (sun ? sun.color.g * s : 0), hemi.color.b * h + (sun ? sun.color.b * s : 0)); }
      { const c = u.uAmb.value, g = (c.r + c.g + c.b) / 3; c.setRGB((c.r + g) / 2, (c.g + g) / 2, (c.b + g) / 2); }
      if (dirty) { buf.needsUpdate = true; dirty = false; } mesh.visible = live > 0;
    },
    clear() { ends.fill(0); a.fill(-1e6); dirty = true; },
  };
  return self;
}
