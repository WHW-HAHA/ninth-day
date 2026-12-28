// Cheap stand-ins for the expensive parts of style A.
import * as THREE from 'three';

/* 1. Noise baked once into a small tiling 3D texture: one fetch instead of four octaves of hashing per pixel. */
export function noiseTexture() {
  const N = 96, P = 16, data = new Uint8Array(N * N * N * 2);
  const lattice = n => { const a = new Float32Array(n * n * n); let s = 1234 + n; for (let i = 0; i < a.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; a[i] = s / 4294967296; } return a; };
  const oct = [P, P * 2, P * 4].map(n => {
    const L = lattice(n), i0 = new Int32Array(N), i1 = new Int32Array(N), f = new Float32Array(N);
    for (let i = 0; i < N; i++) { const p = i / N * n, k = Math.floor(p), t = p - k; i0[i] = k % n; i1[i] = (k + 1) % n; f[i] = t * t * (3 - 2 * t); }
    return (x, y, z) => { const a = i0[x], b = i1[x], c = i0[y] * n, d = i1[y] * n, e = i0[z] * n * n, g = i1[z] * n * n, u = f[x], v = f[y], w = f[z], m = (p, q, t) => p + (q - p) * t;
      return m(m(m(L[a + c + e], L[b + c + e], u), m(L[a + d + e], L[b + d + e], u), v), m(m(L[a + c + g], L[b + c + g], u), m(L[a + d + g], L[b + d + g], u), v), w); };
  });
  let i = 0; for (let z = 0; z < N; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = oct[0](x, y, z); data[i++] = 255 * (a * 0.5 + oct[1](x, y, z) * 0.28 + oct[2](x, y, z) * 0.18 + 0.02); data[i++] = 255 * a; }
  const t = new THREE.Data3DTexture(data, N, N, N); t.format = THREE.RGFormat; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.unpackAlignment = 1; t.needsUpdate = true;
  return t;
}
export const NOISE_LITE = `
uniform sampler3D tN3;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float fbm(vec3 p){return texture(tN3,p/16.).r;}
float vn(vec3 p){return texture(tN3,p/16.).g;}`;

/* 2. All lights that never move are baked into a 1 m light grid. Cost per pixel is the same for 10 lamps or 500. */
export const VOL = { min: [-60, 0, -60], size: [160, 14, 120], cell: 1 };   // size in metres; change before building materials
export function lightVolume(lights) {
  const [W, H, D] = VOL.size.map(v => Math.round(v / VOL.cell)), col = new Uint16Array(W * H * D * 4), dir = new Uint8Array(W * H * D * 4), half = THREE.DataUtils.toHalfFloat, sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const L = lights.map(l => { const c = new THREE.Color(l.c); const d = l.to && new THREE.Vector3(...l.to).sub(new THREE.Vector3(...l.p)).normalize(); return { ...l, rgb: [c.r * l.k, c.g * l.k, c.b * l.k], d, c0: Math.cos(l.ang ?? 0), c1: Math.cos((l.ang ?? 0) * (1 - (l.pen ?? 0))) }; });
  const C = VOL.cell, [mx, my, mz] = VOL.min, acc = new Float32Array(W * H * D * 7), lo = (v, m) => Math.max(0, Math.floor((v - m) / C)), hi = (v, m, n) => Math.min(n - 1, Math.floor((v - m) / C));
  for (const l of L) {
    const rr = Math.min(l.r, Math.sqrt(l.k / 0.02));                          // stop where the light is too faint to see
    for (let z = lo(l.p[2] - rr, mz); z <= hi(l.p[2] + rr, mz, D); z++) for (let y = lo(l.p[1] - rr, my); y <= hi(l.p[1] + rr, my, H); y++) for (let x = lo(l.p[0] - rr, mx); x <= hi(l.p[0] + rr, mx, W); x++) {
      const ax = l.p[0] - (mx + (x + 0.5) * C), ay = l.p[1] - (my + (y + 0.5) * C), az = l.p[2] - (mz + (z + 0.5) * C), q = ax * ax + ay * ay + az * az; if (q > rr * rr) continue;
      const s = Math.sqrt(q) || 1; let k = Math.pow(1 - Math.pow(s / l.r, 4), 2) / Math.max(q, 2) - 0.02 / l.k; if (l.d) k *= sst(l.c0, l.c1, -(ax * l.d.x + ay * l.d.y + az * l.d.z) / s); if (k <= 0) continue;
      const i = (z * H * W + y * W + x) * 7, m = k * l.k; acc[i] += l.rgb[0] * k; acc[i + 1] += l.rgb[1] * k; acc[i + 2] += l.rgb[2] * k; acc[i + 3] += ax / s * m; acc[i + 4] += ay / s * m; acc[i + 5] += az / s * m; acc[i + 6] += m;
    }
  }
  for (let i = 0, a = 0; i < col.length; i += 4, a += 7) { const w = acc[a + 6] || 1; for (let k = 0; k < 3; k++) { col[i + k] = half(acc[a + k]); dir[i + k] = 127.5 + 127.5 * acc[a + 3 + k] / w; } col[i + 3] = half(1); }
  const mk = (a, type) => { const t = new THREE.Data3DTexture(a, W, H, D); t.type = type; t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
  return { tVC: { value: mk(col, THREE.HalfFloatType) }, tVD: { value: mk(dir, THREE.UnsignedByteType) } };
}
export const VOL_PARS = 'uniform sampler3D tVC,tVD;';
export const VOL_LIGHT = spec => `{
  vec3 vq=(vWP+normalize(vWN)*.4-vec3(${VOL.min.map(v => v.toFixed(1)).join()}))/vec3(${VOL.size.map(v => v.toFixed(1)).join()});
  if(all(greaterThan(vq.xz,vec2(0.)))&&all(lessThan(vq.xz,vec2(1.)))){
    vec3 vc=texture(tVC,vq).rgb*(1.-smoothstep(.85,1.1,vq.y)),vd=texture(tVD,vq).xyz*2.-1.,wn=normalize(vWN);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vc*RECIPROCAL_PI*max(dot(wn,vd)*.85+.15,0.);
    ${spec ? 'vec3 hv=normalize(normalize(cameraPosition-vWP)+normalize(vd+.0001));float gl=1.-roughnessFactor;reflectedLight.directSpecular+=vc*pow(max(dot(wn,hv),0.),mix(6.,90.,gl))*gl*gl*.22;' : ''}
  }}`;

/* 3. Wet-road reflections: each bright thing gets one stretched quad at its mirror point, instead of drawing the city twice. */
export function streaks(list, noise, mask = 'if(abs(w.z)>7.)discard;') {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 2, 1, 0, 3, 2]);
  g.setAttribute('ip', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(o => o.p)), 3)); g.setAttribute('ic', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(o => new THREE.Color(o.c).multiplyScalar(o.k).toArray())), 3)); g.setAttribute('is', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(o => [o.w, o.l])), 2));
  g.instanceCount = list.length;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { tN3: { value: noise } },
    vertexShader: 'attribute vec3 ip,ic;attribute vec2 is;varying vec2 q;varying vec3 c,w;void main(){vec2 C=cameraPosition.xz,P=mix(C,ip.xz,cameraPosition.y/(cameraPosition.y+ip.y)),d=normalize(P-C),s=vec2(-d.y,d.x);P+=s*position.x*is.x+d*position.z*is.y;q=position.xz;c=ic;w=vec3(P.x,.035,P.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader: `varying vec2 q;varying vec3 c,w;${NOISE_LITE}
      void main(){${mask}float pud=1.-smoothstep(.36,.6,fbm(w*vec3(.33,1.,.33)+20.));float wob=(vn(w*4.)-.5)*.5;float f=exp(-pow(abs(q.x+wob)*2.2,2.))*pow(max(1.-abs(q.y),0.),1.6);gl_FragColor=vec4(c*f*mix(.25,1.,pud)*(.6+.8*vn(w*6.)),1.);}` }));
  m.frustumCulled = false; m.layers.set(1); return m;
}
