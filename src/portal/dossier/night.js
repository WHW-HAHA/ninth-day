// The night set (C-253, the owner on 2026-12-30: everything on the main page is shown by this light, in this place): a leaning armoured wall with orange bars, a dark road, one amber street lamp whose circle lies on the ground, blue light from behind.
// It is src/portal/make/stage.py, LIGHT['night'] and floor(), line for line in the same metres and watts, so that a machine looks here as it does in its Blender picture; when that file changes, change this one. The lights stand still and the machine turns, as in the picture. One set for every exhibit of the arsenal.
import * as THREE from 'three';
import { C } from '../../art/tokens.js';
import { NOISE_LITE } from '../../lite.js';
import { N3 } from './stand-ins.js';

const RAD = Math.PI / 180, WALL = { tilt: 13.5, h: 4.8, far: 16, turn: 24, bars: -9.5 }, TH = Math.tan(WALL.tilt * RAD), TOP = WALL.h + .69;
/** Standard view transform, exposure +0.35 stops. */
export const EXPOSURE = 2 ** .35;
/** From the middle toward a light: a degrees to the left of the camera, e degrees up. */
export const toward = (a, e) => new THREE.Vector3(-Math.sin(a * RAD) * Math.cos(e * RAD), Math.sin(e * RAD), Math.cos(a * RAD) * Math.cos(e * RAD));

/** Everything that stands there, in one mesh: aK says what a corner belongs to: 0 the face of the wall, 1 plain concrete, 2 railings, 3 the road, 4 the sky. */
function shapes() {
  const p = [], n = [], k = [], quad = (a, b, c, d, kind) => { const u = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), v = new THREE.Vector3(...d).sub(new THREE.Vector3(...a)), m = u.cross(v).normalize(); for (const q of [a, b, c, a, c, d]) { p.push(...q); n.push(m.x, m.y, m.z); k.push(kind); } };
  const hexa = (lo, hi, kind) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(lo[i], lo[j], hi[j], hi[i], kind); } quad(...hi, kind); }, rect = (x0, x1, y, z0, z1) => [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]], box = (x0, x1, y0, y1, z0, z1, kind) => hexa(rect(x0, x1, y0, z0, z1), rect(x0, x1, y1, z0, z1), kind);
  const z0 = -WALL.far, z = y => z0 - y * TH, L = 90; quad([-L, 0, z0], [L, 0, z0], [L, TOP, z(TOP)], [-L, TOP, z(TOP)], 0); quad([-L, TOP, z(TOP)], [L, TOP, z(TOP)], [L, TOP, z(TOP) - 3], [-L, TOP, z(TOP) - 3], 1);
  const r = z(WALL.h) - .5; for (let x = -45; x < 60; x += 3) box(x - .045, x + .045, TOP, WALL.h + 1.79, r - .045, r + .045, 2); for (const y of [1.25, 1.77]) box(-60, L, WALL.h + y - .04, WALL.h + y + .04, r - .04, r + .04, 2);
  for (let x = 2; x < 34; x += 7) { const m = z0 + 1.6; hexa(rect(x - 1.25, x + 1.25, 0, m - .75, m + .75), rect(x - 1.25, x + 1.25, .35, m - .7, m + .7), 1); hexa(rect(x - 1.25, x + 1.25, .35, m - .7, m + .7), rect(x - 1.22, x + 1.22, .5, m - .45, m + .45), 1); box(x - 1.2, x + 1.2, .5, 1.1, m - .45, m + .45, 1); }
  quad([-120, 0, 90], [120, 0, 90], [120, 0, -60], [-120, 0, -60], 3); quad([-260, -8, -70], [260, -8, -70], [260, 90, -70], [-260, 90, -70], 4);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(k, 1)); return g;
}
/** uFoot: middle and half size of what the machine stands on, turned by uYaw: the ground under it gets no light. */
function material(own) {
  const m = new THREE.MeshLambertMaterial({ dithering: true }), col = h => new THREE.Color(h);
  Object.assign(own, { tN3: { value: N3 }, uWall: { value: col(C.armorPaleN) }, uBar: { value: col('#a94402').lerp(col('#5b626b'), .06) }, uSeam: { value: col('#0b0e12') }, uRail: { value: col(C.gunmetal) }, uRoad: { value: col('#515464') }, uLine: { value: col(C.liveryWhite) }, uSky0: { value: col('#04080c') }, uSky1: { value: col('#0a141d') }, uWash: { value: col('#9ecbff').multiplyScalar(.4 / Math.PI) }, uFoot: { value: new THREE.Vector4(0, 0, 1, 1) }, uYaw: { value: 0 } });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, own); sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aK;varying float vK;varying vec3 vL,vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvK=aK;vL=position;vW=(modelMatrix*vec4(position,1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vK;varying vec3 vL,vW;uniform vec3 uWall,uBar,uSeam,uRail,uRoad,uLine,uSky0,uSky1,uWash;uniform vec4 uFoot;uniform float uYaw;${NOISE_LITE}
      float band(float d,float w,float a){a=a*.75+1e-5;return 1.-smoothstep(w-a,w+a,abs(d));}`)
      .replace('#include <color_fragment>', `float open=1.;vec3 own=vec3(0.),col=uRail;
        if(vK<.5){float H=${WALL.h.toFixed(2)},sx=mod(vL.x+3.,6.)-3.,sy=vL.y-H*.5;col=uWall*(.95+.1*vn(vL*1.3));
          float bar=vL.x-(${(WALL.bars - 1.1).toFixed(2)})-vL.y*.5,fx=fwidth(vL.x),fy=fwidth(vL.y),fb=fwidth(bar),on=max(band(bar-.75,.75,fb),band(bar-3.15,.75,fb))*step(vL.y,H);col=mix(col,uBar*(.94+.12*vn(vL*2.1)),on);
          float seam=max(max(band(sx,.035,fx),band(sy,.035,fy))*step(vL.y,H),band(vL.y-H-.025,.03,fy)),lip=max(band(sx,.075,fx),band(sy,.075,fy))*step(vL.y,H);col=mix(mix(col,col*1.3,lip),uSeam,seam);
          open=mix(.55,1.,smoothstep(0.,.9,vL.y));own=uWash*(1.-seam);}
        else if(vK<1.5){col=uWall;open=mix(.45,1.,smoothstep(0.,.5,vL.y));own=uWash*.7*max(dot(normalize(vNormal),vec3(0.,0.,1.)),.25);}
        else if(vK>2.5&&vK<3.5){float d=vL.z+${WALL.far.toFixed(1)};col=uRoad*mix(.9,1.,vn(vL*9.))*(.94+.12*vn(vL*.6));float x=mod(vL.x+16.,16.)-8.;col=mix(col,uLine,band(vL.z+6.4,.17,fwidth(vL.z))*band(x-4.,4.,fwidth(vL.x)));open=mix(.5,1.,smoothstep(0.,1.6,d));
          vec2 q=vW.xz;float c=cos(uYaw),s=sin(uYaw);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)-uFoot.xy;vec2 e=abs(q)-uFoot.zw;float o=length(max(e,0.))+min(max(e.x,e.y),0.);open*=mix(.12,1.,smoothstep(-.35,.75,o));}
        diffuseColor.rgb=col;`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=own*col*open;')
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=open*.3;reflectedLight.directDiffuse*=open;')
      .replace('#include <opaque_fragment>', 'if(vK>3.5)outgoingLight=mix(uSky0,uSky1,smoothstep(.42,.6,fbm(vec3(vL.x*.035,vL.y*.16,3.)*1.6)));\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'night'; return m;
}
/** Round lamps glow a little past their edge. The points come toward the eye by a hand's breadth, so that the lamp itself does not hide them. */
function halos() {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uPx: { value: 1 } }, vertexShader: 'attribute vec4 aC;varying vec3 vC;uniform float uPx;void main(){vC=aC.rgb;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz-=normalize(p.xyz)*.3;gl_Position=projectionMatrix*p;gl_PointSize=min(aC.w*uPx/-p.z,400.);}', fragmentShader: 'varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float a=max(1.-r,0.);gl_FragColor=vec4(vC*(a*a*a*.75),1.);}' }), o = new THREE.Points(new THREE.BufferGeometry(), m);
  o.frustumCulled = false; o.renderOrder = 3; o.visible = false; return o;
}

/** turn: the group that turns with the machine; its headlamps hang on it. */
export function createNight(scene, turn) {
  const own = {}, set = new THREE.Mesh(shapes(), material(own)), at = new THREE.Vector3(0, 0, -WALL.far); set.rotation.y = WALL.turn * RAD; set.position.copy(at).sub(at.clone().applyEuler(set.rotation)); set.receiveShadow = true; set.castShadow = true; set.frustumCulled = false; set.renderOrder = -3;
  const amb = new THREE.HemisphereLight('#22364a', '#5a4a3c', .5), sun = new THREE.DirectionalLight('#9fc0dc', .4), fill = new THREE.SpotLight('#3b5d80', 1, 0, 1.5, 1), rim = new THREE.SpotLight('#7fa3c6', 1, 0, 1.45, 1), street = new THREE.SpotLight('#ffcf9a', 1, 0, 37.5 * RAD, .12), heads = [0, 1].map(() => new THREE.SpotLight('#ffe2b0', 0, 0, 13 * RAD, .7)), glow = halos(), all = [set, amb, sun, sun.target, fill, fill.target, rim, rim.target, street, street.target];
  for (const [l, size, soft] of [[street, 2048, 1.2], [rim, 1024, 7]]) { l.castShadow = true; l.shadow.mapSize.setScalar(size); l.shadow.radius = soft; l.shadow.bias = -.0008; l.shadow.normalBias = .03; } street.shadow.normalBias = .06; rim.shadow.intensity = .5; rim.shadow.focus = .33;      // its cone is almost a half sphere: the map looks at the machine only; a lamp five metres wide throws no sharp shadow
  scene.add(...all); turn.add(glow, ...heads.flatMap(l => [l, l.target]));
  return {
    own, glow, on: false,
    show(on) { this.on = on; for (const o of all) o.visible = on; for (const l of heads) l.visible = on; glow.visible = on && !!glow.geometry.attributes.position; },
    /** r: half the width of the exhibit, y: its middle, front: the light from the front times this (D-100: under a wide rotor the nose is black). The lamps stand back from a larger one and burn brighter, as in stage.py. */
    size(r, y, front = 1) {
      const k = (r / 4) ** 2, put = (l, a, e, d, w, up = 0) => { l.position.copy(toward(a, e)).multiplyScalar(d * r); l.position.y += y + up * r; l.target.position.set(0, y, 0); l.intensity = w; };
      put(sun, -120, 42, 8, .4); put(fill, 50, 32, 3.2, 80 * 6 * k * front / Math.PI); put(rim, 150, 38, 3, 380 * 4 * k / Math.PI); put(street, -62, 0, 1.25, 760 * 4 * k / (4 * Math.PI), 2.1);
      for (const l of [street, rim]) { const c = l.shadow.camera; c.near = r; c.far = r * 7; c.updateProjectionMatrix(); }
    },
    /** What the machine brings along: where it stands, its lamps (halos) and its headlamps (beams on the ground). off: x, z it was moved by to stand in the middle. */
    dress(u, [ox, oz], r) {
      const f = u.foot ?? [0, 0, 1, 1]; own.uFoot.value.set(f[0] + ox, f[1] + oz, f[2], f[3]); const L = u.lamps ?? [], g = glow.geometry; g.dispose(); glow.geometry = new THREE.BufferGeometry();
      if (L.length) { glow.geometry.setAttribute('position', new THREE.Float32BufferAttribute(L.flatMap(l => [l.at[0] + ox, l.at[1], l.at[2] + oz]), 3)); glow.geometry.setAttribute('aC', new THREE.Float32BufferAttribute(L.flatMap(l => [...(l.mat === 'lamp' ? l.c : [1, .55, .16]), l.mat === 'lamp' ? 1.5 : 2.2 * (l.size < .06 ? .09 : Math.max(.4, Math.min(1, l.size * 3)))]), 4)); } glow.visible = L.length > 0;
      heads.forEach((l, i) => { const h = u.heads?.[i]; l.intensity = h ? 1000 * (r / 4) ** 2 / (4 * Math.PI) : 0; if (h) { const [p, d] = h; l.position.set(p[0] + ox, p[1], p[2] + oz); l.target.position.set(p[0] + ox + d[0], p[1] + d[1], p[2] + oz + d[2]); } });
    },
    /** For tests (stage.js, paint): the beams of the headlamps off and on again. Off by strength, not by visible: the shaders stay the same. */
    beams(on) { for (const l of heads) { if (!on) { l.userData.was ??= l.intensity; l.intensity = 0; } else if (l.userData.was !== undefined) { l.intensity = l.userData.was; delete l.userData.was; } } },
    frame(yaw, px) { own.uYaw.value = yaw; glow.material.uniforms.uPx.value = px; },
  };
}
