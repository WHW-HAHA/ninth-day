// The light you can see in the air: the thin beams of our own squad's torches and the slanting ray of our own drone. One draw for the player's squad, nothing for the others; what they light up is in fx.js (cone, hold).
import * as THREE from 'three';
const N = 5, SIDES = 10;

export function createBeams(scene) {
  const c = new THREE.CylinderGeometry(1, 0.016, 1, SIDES, 1, true).translate(0, 0.5, 0).rotateX(Math.PI / 2), g = new THREE.InstancedBufferGeometry(); g.index = c.index; g.setAttribute('position', c.attributes.position);      // from the lamp along +z, one metre long, one metre wide at the end
  const a = new Float32Array(N * 8), b = new THREE.InstancedInterleavedBuffer(a, 8); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('a0', new THREE.InterleavedBufferAttribute(b, 4, 0)); g.setAttribute('a1', new THREE.InterleavedBufferAttribute(b, 4, 4)); g.instanceCount = N;
  // a0: where the lamp is, strength. a1: where the light goes (its length is the length of the beam), radius at the end
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec4 a0,a1;varying float t,s;varying vec3 n,v;void main(){s=a0.w;if(s<=.002){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 D=normalize(a1.xyz),X=normalize(cross(vec3(0.,1.,0.),D)),Y=cross(D,X);t=position.z;
      vec4 q=viewMatrix*vec4(a0.xyz+a1.xyz*t+(X*position.x+Y*position.y)*a1.w,1.);n=(viewMatrix*vec4(X*position.x+Y*position.y,0.)).xyz;v=-q.xyz;gl_Position=projectionMatrix*q;}`,
    fragmentShader: 'varying float t,s;varying vec3 n,v;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(vec3(1.,.83,.6)*s*e*e*pow(max(1.-t,0.),1.6)*smoothstep(0.,.05,t),1.);}' }));
  m.frustumCulled = false; m.layers.set(1); m.renderOrder = 2; m.name = 'fx'; m.visible = false; scene.add(m); let used = false;
  return {
    /** Beam i from x, y, z along dx, dy, dz, w wide where it ends; k: strength, 0 = out. Good for this frame only. */
    set(i, x, y, z, dx, dy, dz, w, k) { const o = i * 8; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = k; a[o + 4] = dx; a[o + 5] = dy; a[o + 6] = dz; a[o + 7] = w; used = true; },
    end() { if (used) b.needsUpdate = true; m.visible = used; used = false; },
  };
}
