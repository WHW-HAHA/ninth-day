// Destination ring and route line on the street. Drawn twice: plainly where they are in sight, faintly where a building stands in front.
import * as THREE from 'three';
import { DAY } from './day.js';

const MAX = 700, LIFT = 0.28, AMBER = DAY ? 'vec3(1.,.33,.03)' : 'vec3(1.9,.92,.26)';
const OUT = DAY ? 'gl_FragColor=vec4(C*a,max(a,o));' : 'gl_FragColor=vec4(C*a,a*.35);';     // glow adds nothing to a sunlit street, so by day the lines are painted and the ring gets a dark edge
const mat = (uniforms, dim, vertexShader, body) => new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader: `uniform float uK;${body.replace('MAIN', `const vec3 C=${AMBER};float o=0.;`).replace('PUT', `float q0=uK*${dim ? '.5' : '1.'};a*=q0;o*=q0;${OUT}`)}`, transparent: true, depthWrite: false, depthFunc: dim ? THREE.GreaterDepth : THREE.LessEqualDepth, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide });

export function createNavMark(scene) {
  const U = { uK: { value: 0 }, uT: { value: 9 }, uR: { value: 2 }, uP: { value: new THREE.Vector3() }, uM: { value: 0.1 }, uS: { value: 0 }, uL: { value: 1 } }, root = new THREE.Group(); root.visible = false; scene.add(root);
  const add = (g, vs, fs) => { for (const dim of [true, false]) { const m = new THREE.Mesh(g, mat(U, dim, vs, fs)); m.frustumCulled = false; m.layers.set(1); m.renderOrder = 4; root.add(m); } };

  /* ring with four short ticks; on every order a second ring closes in on it and goes out */
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); q.setIndex([0, 1, 2, 0, 2, 3]);
  add(q, 'uniform vec3 uP;uniform float uR;varying vec2 q;void main(){q=position.xy*3.;gl_Position=projectionMatrix*viewMatrix*vec4(uP.x+q.x*uR,uP.y,uP.z+q.y*uR,1.);}',
    `varying vec2 q;uniform float uT,uR,uM;void main(){MAIN float s=length(q),w=uM/uR,h=w*.9;float a=1.-smoothstep(h,h+w,abs(s-1.));vec2 p=abs(q);float t=smoothstep(.0,.25,uT),e=1.-smoothstep(.35,1.6,uT),n=min(p.x,p.y),f=max(p.x,p.y);
      a=max(a,(1.-smoothstep(h,h+w,n))*step(1.22,f)*step(f,1.22+.55)*mix(.38,1.,e));a=max(a,(1.-smoothstep(h,h+w,abs(s-mix(2.8,1.,1.-pow(1.-min(uT/.45,1.),3.)))))*step(uT,.45)*.8);a=max(a,(1.-smoothstep(w,w*2.2,s))*.8);${DAY ? 'o=(1.-smoothstep(h+w,h+w*3.,abs(s-1.)))*.55;' : ''}PUT}`);

  /* the route: a thin dashed ribbon, gone where the unit has already been */
  const pos = new Float32Array(MAX * 6), dir = new Float32Array(MAX * 8), g = new THREE.BufferGeometry(), idx = []; for (let i = 0; i < MAX - 1; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('a', new THREE.BufferAttribute(dir, 4)); g.setIndex(idx); g.setDrawRange(0, 0);
  add(g, 'attribute vec4 a;uniform float uM;varying float s,e;void main(){s=a.z;e=a.w;gl_Position=projectionMatrix*viewMatrix*vec4(position.x+a.x*a.w*uM*1.7,position.y,position.z+a.y*a.w*uM*1.7,1.);}',
    'varying float s,e;uniform float uS,uL,uM,uR;void main(){MAIN float p=uM*26.,d=abs(fract((uL-s)/p)-.5);float a=(1.-smoothstep(.45,1.,abs(e)))*smoothstep(.30,.26,d)*smoothstep(uS+2.,uS+6.,s)*smoothstep(uL-uR*1.25,uL-uR*1.25-.4,s)*.42;PUT}');
  let serial = -1, total = 0, born = 0, k = 0;

  function lay(pts) {                                              // corners become short curves: the unit rounds them too
    const p = [pts[0]]; for (let i = 1; i < pts.length - 1; i++) { const [x, z] = pts[i], [ax, az] = pts[i - 1], [bx, bz] = pts[i + 1], a = Math.hypot(ax - x, az - z) || 1, b = Math.hypot(bx - x, bz - z) || 1, r = Math.min(4, a / 2, b / 2), sx = x + (ax - x) / a * r, sz = z + (az - z) / a * r, ex = x + (bx - x) / b * r, ez = z + (bz - z) / b * r; for (let t = 0; t <= 4; t++) { const u = t / 4, v = 1 - u; p.push([v * v * sx + 2 * v * u * x + u * u * ex, v * v * sz + 2 * v * u * z + u * u * ez]); } } p.push(pts.at(-1));
    const n = Math.min(MAX, p.length); let s = 0; for (let i = 0; i < n; i++) { if (i) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, X = -(b[1] - a[1]) / l, Z = (b[0] - a[0]) / l; for (const e of [0, 1]) { pos.set([p[i][0], LIFT, p[i][1]], (i * 2 + e) * 3); dir.set([X, Z, s, e ? 1 : -1], (i * 2 + e) * 4); } }
    g.attributes.position.needsUpdate = g.attributes.a.needsUpdate = true; g.setDrawRange(0, (n - 1) * 6); total = s;
  }
  return {
    /** Once a frame. mpp: metres one screen pixel covers. */
    update(nav, dt, mpp) {
      born += dt; if (nav.pts && nav.serial !== serial) { const [x, z] = nav.goal; if (Math.hypot(x - U.uP.value.x, z - U.uP.value.z) > 3 || k < 0.5) born = 0; serial = nav.serial; U.uP.value.set(x, LIFT, z); lay(nav.pts); }   // while the button is held the ring slides; it only announces itself after a jump
      k = nav.pts ? Math.min(1, k + dt * 9) : Math.max(0, k - dt * 3.2); root.visible = k > 0; if (!root.visible) return;
      U.uK.value = k; U.uT.value = born; U.uM.value = Math.max(0.045, mpp * 0.8); U.uR.value = Math.max(1.7, mpp * 13); U.uL.value = total; U.uS.value = nav.pts ? Math.max(0, total - nav.left) : total;
    },
  };
}
