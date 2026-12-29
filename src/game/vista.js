// The one picture in which the sky can be seen (C-093, STYLE.md 0.4): behind the start page, for the first seconds of a match, and behind the last page of a city. The camera of the fight looks down and never sees any of it.
// From a roof, a little above the houses, to the north: our lamps, the wall, the fires outside; beyond it black oblongs on the horizon, all alike, the same step apart, kilometres off and running out of the top of the picture; and one straight white line across the sky.
// Three draws (sky, oblongs, line), only while it shows. The oblongs are not in the fight: seen from above and near they are cardboard.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { DAY } from './day.js';

const { sin, cos, atan2, hypot, PI, max, min } = Math, soft = k => { k = min(1, max(0, k)); return k * k * (3 - 2 * k); };
const TOKYO = L.city === 'tokyo';
/** Where the camera stands and what it looks at: x, height, z. Steles: how far, how wide, how high, the step between two, all in metres. */
const EYE = TOKYO ? [58, 126, 70] : [44, 126, 60], AT = TOKYO ? [10, 92, -330] : [-20, 92, -330], STELE = { far: 3400, w: 58, d: 34, h: 1900, step: 760, n: 9 };

export function createVista({ scene, camera, stage }) {
  if (!L.free) return null; const uD = stage.look.day, H = DAY ? '' : 'uniform float uD;', M = (a, b) => (DAY ? a : `mix(${a},${b},uD)`);      // uD: the morning after a night that was held
  const group = new THREE.Group(), uT = { value: 0 }, own = { depthWrite: false, fog: false }; group.visible = false;
  // night: charcoal, a shade lighter towards the ground, a breath of red where it still burns outside. day: the high dry blue of the city look
  const top = DAY ? TOKYO ? 'vec3(.028,.095,.30)' : 'vec3(.075,.125,.22)' : 'vec3(.0035,.0048,.0075)', low = DAY ? TOKYO ? 'vec3(.22,.36,.62)' : 'vec3(.30,.38,.50)' : 'vec3(.013,.0175,.025)', HAZE = `${H}vec3 haze(float e,float a){vec3 c=mix(${M(low,'vec3(.36,.45,.55)')},${M(top,'vec3(.12,.20,.32)')},smoothstep(-.02,.34,e));${DAY ? '' : 'c+=vec3(.030,.0062,.0010)*exp(-abs(e)*42.)*(.55+.45*sin(a*7.+1.)*sin(a*3.1))*(1.-uD);'}float d=smoothstep(.004,-.13,e);return mix(c,${DAY ? 'vec3(.030,.030,.036)' : 'mix(vec3(.0030,.0052,.0088),vec3(.23,.29,.36),uD)'},d);}`;
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...own, depthTest: true, uniforms: { uD, ip: { value: new THREE.Matrix4() }, im: { value: new THREE.Matrix4() } }, vertexShader: 'varying vec3 d;uniform mat4 ip,im;void main(){vec4 v=ip*vec4(position.xy,1.,1.);d=(im*vec4(v.xyz/v.w,0.)).xyz;gl_Position=vec4(position.xy,.99999,1.);}',
    fragmentShader: `varying vec3 d;${HAZE}void main(){vec3 u=normalize(d);gl_FragColor=vec4(haze(u.y,atan(u.x,-u.z)),1.);}` })); sky.renderOrder = -10;
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), ste = new THREE.InstancedMesh(box, new THREE.ShaderMaterial({ fog: false, uniforms: { uD }, vertexShader: 'varying vec3 w,n,o;void main(){o=position;vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `varying vec3 w,n,o;${HAZE}void main(){vec3 u=normalize(w-cameraPosition);vec3 air=haze(u.y,atan(u.x,-u.z));float foot=1.-smoothstep(-.034,${DAY ? '.045' : '.022'},u.y);vec3 c=${DAY ? 'mix(air*.34,vec3(.012,.016,.024),.45)' : 'vec3(.0006,.0007,.0010)+uD*vec3(.010,.014,.020)'};c=mix(c,air,foot*${DAY ? '.92' : '.97'});float side=step(.5,-n.x),rim=(1.-side)*(1.-smoothstep(0.,.055,.5+o.x));c+=(side*${DAY ? '.035' : '.0035'}+rim*${DAY ? '.75' : '.30'})*vec3(.70,.85,1.)*(1.-foot);gl_FragColor=vec4(c,1.);}` }), STELE.n);
  { const o = new THREE.Object3D(), f = atan2(AT[0] - EYE[0], AT[2] - EYE[2]); for (let i = 0; i < STELE.n; i++) { const k = i - (STELE.n - 1) / 2 + 0.28; o.position.set(EYE[0] + sin(f) * STELE.far + cos(f) * k * STELE.step, -20, EYE[2] + cos(f) * STELE.far - sin(f) * k * STELE.step); o.rotation.y = f + 0.32; o.scale.set(STELE.w, STELE.h, STELE.d); o.updateMatrix(); ste.setMatrixAt(i, o.matrix); } }
  // the Line: straight on the screen whatever the camera does, a pixel and a half wide at 1080 lines, the same brightness from end to end. It is not a star trail and it does not twinkle
  const line = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3)), new THREE.ShaderMaterial({ ...own, transparent: true, blending: THREE.AdditiveBlending, uniforms: { uT, a: { value: new THREE.Vector3() }, b: { value: new THREE.Vector3() }, px: { value: new THREE.Vector2(1920, 1080) } },
    vertexShader: 'uniform vec3 a,b;uniform vec2 px;varying float v;void main(){vec4 p=projectionMatrix*viewMatrix*vec4(cameraPosition+a*2000.,1.),q=projectionMatrix*viewMatrix*vec4(cameraPosition+b*2000.,1.);vec2 A=p.xy/p.w,B=q.xy/q.w,d=normalize((B-A)*px),n=vec2(-d.y,d.x);float w=max(1.,px.y/1080.)*1.15;v=position.y;gl_Position=vec4(mix(A,B,position.x*.5+.5)+n*position.y*w*2./px,.9999,1.);}',
    fragmentShader: `varying float v;void main(){gl_FragColor=vec4(vec3(.80,.90,1.)*(1.-smoothstep(.30,1.,abs(v)))*${DAY ? '.75' : '.95'},1.);}` }));
  { const f = atan2(AT[0] - EYE[0], AT[2] - EYE[2]), dir = (da, e) => new THREE.Vector3(sin(f + da) * cos(e), sin(e), cos(f + da) * cos(e)); line.material.uniforms.a.value.copy(dir(0.8, 0.040)); line.material.uniforms.b.value.copy(dir(-0.8, 0.122)); }
  for (const m of [sky, ste, line]) { m.frustumCulled = false; m.name = 'vista'; group.add(m); } line.renderOrder = 6; scene.add(group);
  const p1 = new THREE.Vector3(), q1 = new THREE.Quaternion(), ms = new THREE.Matrix4(), UP = new THREE.Vector3(0, 1, 0);
  let k = -1; const at = new THREE.Vector3(...AT), px = new THREE.Vector2();
  return {
    group, get k() { return max(0, k); },
    /** After the camera of the fight has been set. want: 1 the start page, 0 a match, 2 the match is over (it waits for the page). One eased descent into the match, one ascent at the end. A match that opens without a start page opens on the street. */
    frame(dt, t, want) {
      if (k < 0) k = want ? 1 : 0; const over = want === 2 && document.body.classList.contains('over'); k = want === 1 ? 1 : over ? min(1, k + dt / 3.4) : want === 0 ? max(0, k - dt / 2.6) : k; group.visible = k > 0; if (!k) return; const e = soft(k);
      p1.set(EYE[0] + sin(t * 0.045) * 7, EYE[1], EYE[2] + cos(t * 0.031) * 3); ms.lookAt(p1, at, UP); q1.setFromRotationMatrix(ms); camera.position.lerp(p1, e); camera.quaternion.slerp(q1, e); camera.near = 8; camera.far = 5200; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      stage.renderer.getDrawingBufferSize(px); line.material.uniforms.px.value.copy(px); sky.material.uniforms.ip.value.copy(camera.projectionMatrixInverse); sky.material.uniforms.im.value.copy(camera.matrixWorld);
    },
  };
}
