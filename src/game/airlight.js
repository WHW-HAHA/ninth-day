// How much street light hangs at a point in the air: for smoke, dust, trails, marks on the ground. The same recipe the surfaces use, worked out per corner instead of per pixel.
import * as THREE from 'three';
import { G, VOL, vol, look } from './look.js';

export const NIGHT = look.time !== 'day';
const f3 = a => a.map(v => v.toFixed(1)).join();
/** GLSL: vec3 air(vec3 p) = light arriving at p. Multiply by albedo / pi. */
export const AIR = NIGHT ? `uniform vec3 uAmb;uniform sampler3D tVC;uniform sampler2D tLamp,tDyn;uniform vec4 uLB,uDB;
  vec3 air(vec3 p){vec2 pw=texture(tLamp,(p.xz-uLB.xy)*uLB.zw).rg*2.;vec3 L=uAmb*mix(.4,1.,min(pw.g,1.)),q=(p-vec3(${f3(VOL.min)}))/vec3(${f3(VOL.size)});
  if(q.x>0.&&q.z>0.&&q.x<1.&&q.z<1.)L+=texture(tVC,vec3(q.x,clamp(q.y,.03,.97),q.z)).rgb*pw.r*.6*(1.-smoothstep(.9,1.6,q.y));
  return L+min(texture(tDyn,(p.xz-uDB.xy)*uDB.zw).rgb*.6*exp(-max(p.y,0.)*.07),vec3(2.6));}` : `uniform vec3 uAmb;vec3 air(vec3 p){return uAmb;}`;
const uAmb = { value: new THREE.Color() }, tVC = { value: null }; let hemi = null, sun = null;
/** Uniforms every user of AIR shares. */
export const airUniforms = () => (NIGHT ? { uAmb, tVC, tLamp: G.tLamp, tDyn: G.tDyn, uLB: G.uLB, uDB: G.uDB } : { uAmb });
/** Once a frame: sky and sun as they are now. */
export function tickAir(scene) {
  if (NIGHT) tVC.value = vol.tVC?.value ?? null; if (!hemi) for (const o of scene.children) { if (o.isHemisphereLight) hemi = o; if (o.isDirectionalLight) sun = o; } if (!hemi) return;
  const k = NIGHT ? 2.2 : 1, h = hemi.intensity * 0.8 * k, s = sun ? sun.intensity * 0.5 * k : 0, c = uAmb.value;      // thin wet air catches more light than a surface
  c.setRGB(hemi.color.r * h + (sun ? sun.color.r * s : 0), hemi.color.g * h + (sun ? sun.color.g * s : 0), hemi.color.b * h + (sun ? sun.color.b * s : 0)); const g = (c.r + c.g + c.b) / 3; c.setRGB((c.r + g) / 2, (c.g + g) / 2, (c.b + g) / 2);
}
