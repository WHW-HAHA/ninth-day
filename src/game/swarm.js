// The crowd as seen on the whole-district view, where single bodies are too small to draw: specks for eyes over a red haze, straight from the density field.
import * as THREE from 'three';
import { HORDE } from '../shared/constants.js';
import { DAY } from './day.js';

export function createSwarm(scene) {
  const N = 160, data = new Uint8Array(N * N), t = new THREE.DataTexture(data, N, N, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  const g = new THREE.PlaneGeometry(640, 640).rotateX(-Math.PI / 2), u = { t: { value: t }, k: { value: 0 }, uT: { value: 0 } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: u,
    vertexShader: 'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 p;uniform sampler2D t;uniform float k,uT;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
      void main(){float d=texture2D(t,p/640.+.5).r;if(d<.01)discard;vec2 g=p/1.9,c=floor(g),o=vec2(h(c),h(c+7.3))*.5+.25;float r=h(c+3.1),on=step(r,d*1.5)*(.65+.35*sin(uT*(2.+3.*r)+r*50.));
      float s=distance(g-c,o),w=fwidth(g.x)*.95;gl_FragColor=vec4((vec3(1.35,1.2,.62)*on*(1.-smoothstep(w*.6,w*1.2,s))+vec3(.36,.024,.012)*smoothstep(0.,.8,d))*k,1.);}` }));
  if (DAY) { // a dark stain creeping over pale streets
    m.material.blending = THREE.NormalBlending;
    m.material.fragmentShader = `varying vec2 p;uniform sampler2D t;uniform float k,uT;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
      void main(){float d=texture2D(t,p/640.+.5).r;if(d<.01)discard;vec2 g=p/1.7,c=floor(g),o=vec2(h(c),h(c+7.3))*.5+.25;float r=h(c+3.1),on=step(r,d*1.7);
      float s=distance(g-c,o),w=max(fwidth(g.x)*.95,.2),dot1=on*(1.-smoothstep(w*.7,w*1.4,s)),a=smoothstep(0.,.45,d)*.80;gl_FragColor=vec4(mix(vec3(.215,.022,.012),vec3(.035,.012,.010),dot1),max(a,dot1)*k);}`;
  }
  m.position.y = 0.4; m.updateMatrix(); g.translate(0, 0.4, 0); m.layers.set(1); m.renderOrder = 2; m.visible = false; m.frustumCulled = false; scene.add(m);
  return { update(field, amount, time) { m.visible = amount > 0.02; if (!m.visible) return; u.k.value = amount; u.uT.value = time % 1000; for (let c = 0; c < data.length; c++) data[c] = Math.min(255, (field.walkers[c] + field.runners[c]) / HORDE.cap * 255); t.needsUpdate = true; } };
}
