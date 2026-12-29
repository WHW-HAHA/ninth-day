// The ash component (C-093, STYLE.md 0.5), for every free map: what burns and what is left lying about. The ground itself is ash-map.js.
//   The burnt-out cars and trucks are wrecks.js.
//   createAsh()  fire (one draw) and smoke (one draw), for the whole city; which places burn follows the lines of the match (state.lines[k].lost).
// Limits: CAP. A place that comes into the picture fades in, one that leaves gives its seat to a nearer one, so a city of two hundred places never draws more than the cap.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { rng } from '../builder.js';
import { DAY } from './day.js';
import { puffs } from './fx.js';
import { AIR, airUniforms } from './airlight.js';
import { PREMUL, quad } from './pool.js';
import { ashU, burns, LOST_N, GRID_FULL } from './ash-map.js';

const { sin, cos, hypot, min, max, floor, PI } = Math, clamp = (v, a, b) => min(b, max(a, v));

/* ---------- fire and smoke ---------- */
// all: seats for fires and for columns of smoke, puffs: clouds in a column. The collapse of a house smokes too (src/ruin/ash.js), hence 20 and not 24 on a tablet.
const CAP = { high: { fires: 56, smokes: 30, puffs: 13, lights: 16 }, mid: { fires: 48, smokes: 26, puffs: 11, lights: 12 }, pad: { fires: 40, smokes: 20, puffs: 9, lights: 8 }, low: { fires: 28, smokes: 14, puffs: 7, lights: 6 } };
const MAX = CAP.high;

/** fx: for the light the fires throw. ground(x, z): height of the street. */
export function createAsh({ scene, fx, rig, tier, ground }) {
  if (!L.free) return null; const R = rng(70707), spots = [];
  // line -1: outside, burns from the first second
  for (const o of burns) if (o.side) { spots.push({ x: o.x + (R() - 0.5) * 3, y: 0.8, z: o.z + (R() - 0.5) * 3, s: 1.5 + R() * 0.7, smoke: 1, line: -1 }); if (R() < 0.6) spots.push({ x: o.x + (R() - 0.5) * 13, y: 0, z: o.z + (R() - 0.5) * 13, s: 0.8 + R() * 0.5, smoke: 0, line: -1 }); } else if (Math.abs(o.v) > L.GATES[o.gate].half * 0.7) spots.push({ x: o.x, y: 0, z: o.z, s: 0.75 + R() * 0.5, smoke: 0, line: -1 });
  L.zones.forEach((q, i) => {                                             // inside, a neighbourhood: two houses that burn from the foot of the side the camera sees, two small fires on the pavement or in a yard, never in the middle of a road
    const [x0, z0, x1, z1] = q.rect, got = []; if (q.ring === 2) return; const homes = L.buildings.filter(h => h.zone === i && h.w * h.d > 90);
    for (let k = 0; k < 60 && got.length < 2 && homes.length; k++) { const h = homes[floor(R() * homes.length)]; let a = 0, b = -2, off = 0, len = 0; for (let e = 0; e < 4; e++) { const w = h.ry + e * PI / 2; if (cos(w) > b) { b = cos(w); a = w; off = (e % 2 ? h.w : h.d) / 2 + 0.9; len = e % 2 ? h.d : h.w; } } const v = (R() - 0.5) * len * 0.6, x = h.x + sin(a) * off + cos(a) * v, z = h.z + cos(a) * off - sin(a) * v; if (L.zoneAt(x, z) !== i || L.buildings.some(o => o !== h && hypot(o.x - x, o.z - z - 5) < min(o.w, o.d) / 2) || got.some(o => hypot(o.x - x, o.z - z) < 34)) continue; got.push({ x, y: ground(x, z), z, s: 2 + R() * 0.8, smoke: 1, line: q.line, zone: i }); }
    for (let k = 0; k < 400 && got.length < 4; k++) { const x = x0 + (x1 - x0) * R(), z = z0 + (z1 - z0) * R(), c = L.cellOf(x, z); if (c < 0 || L.zoneAt(x, z) !== i || !L.grid.walk[c] || ground(x, z) < 0.05 && k < 300 || L.water.some(w => near(x, z, w.pts)) || got.some(o => hypot(o.x - x, o.z - z) < 22) || L.depots.some(d => hypot(d.x - x, d.z - z) < d.r + 5) || L.GATES.some(g => hypot(g.x - x, g.z - z) < 12)) continue; got.push({ x, y: ground(x, z), z, s: 1 + R() * 0.7, smoke: 0, line: q.line, zone: i }); }
    spots.push(...got);
  });
  function near(x, z, p) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; }
  for (const o of spots) { o.k = 0; o.seed = R(); o.seat = -1; o.seat2 = -1; }

  const uT = { value: 0 }, uMe = { value: new THREE.Vector3(0, 0, 0) }, map = { value: puffs() };
  const fireA = new Float32Array(MAX.fires * 4), fireB = new Float32Array(MAX.fires * 2), fg = quad(), fa = new THREE.InstancedBufferAttribute(fireA, 4), fb = new THREE.InstancedBufferAttribute(fireB, 2); fa.setUsage(THREE.DynamicDrawUsage); fb.setUsage(THREE.DynamicDrawUsage); fg.setAttribute('a0', fa); fg.setAttribute('a1', fb); fg.instanceCount = 0;
  // Flames: one upright sheet for a fire, five tongues that rise, pinch off and go out. Red-orange with a yellow heart low down: it must never be taken for a lamp, which is yellow, small and still.
  const flame = new THREE.Mesh(fg, new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT, map },
    vertexShader: `attribute vec4 a0;attribute vec2 a1;uniform float uT;varying vec2 q;varying vec2 k;void main(){if(a1.x<.01){gl_Position=vec4(2.,2.,2.,1.);return;}q=position.xy;k=a1;vec4 m=viewMatrix*vec4(a0.xyz,1.);vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;m.xyz+=vec3(1.,0.,0.)*position.x*a0.w*1.15+up*(position.y*.5+.44)*a0.w*3.6*(.5+.5*a1.x);m.xyz+=normalize(-m.xyz)*1.2;gl_Position=projectionMatrix*m;}`,
    fragmentShader: `varying vec2 q;varying vec2 k;uniform float uT;uniform sampler2D map;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
      void main(){float y=q.y*.5+.5,t=uT*1.9,s=k.y*61.;vec2 p=vec2(q.x*1.7+s,y*2.2-t);float w1=n(p)-.5,w2=n(p*2.3+vec2(9.,-t*.8))-.5,x=q.x+(w1*.75+w2*.30)*(.15+y);
        float hi=.34+.66*n(vec2(x*2.1+s*1.3,uT*.9)),wide=(1.-smoothstep(.40,.95,abs(x))),u=y/max(hi*wide,.02);float a=1.-smoothstep(.30,1.05,u+w2*.55*y);
        a*=smoothstep(-.42,.10,w1*.8+w2+.55*(1.-u*.8));a*=smoothstep(.0,.16,y-.12*x*x)*(1.-smoothstep(.72,1.,abs(q.x)))*k.x;if(a<.015)discard;
        float hot=clamp(a*(1.25-u*1.05)+w2*.35,0.,1.);vec3 c=mix(vec3(.50,.028,.003),vec3(1.9,.33,.03),smoothstep(.10,.55,hot));c=mix(c,vec3(2.7,1.05,.17),smoothstep(.66,1.,hot));gl_FragColor=vec4(c*a,a*${DAY ? '.8' : '.45'});}` }));
  // Smoke: a column is a dozen round clouds on their way up, each a third wider than the last, bent over by the wind and torn at the top. From below the fire lights them, from above the sky. No strip, no cone: seen one by one they are clouds.
  const PM = MAX.smokes * MAX.puffs, sg = quad(), sa = new Float32Array(PM * 4), sb = new Float32Array(PM * 2), sA = new THREE.InstancedBufferAttribute(sa, 4), sB = new THREE.InstancedBufferAttribute(sb, 2); sA.setUsage(THREE.DynamicDrawUsage); sB.setUsage(THREE.DynamicDrawUsage); sg.setAttribute('a0', sA); sg.setAttribute('a1', sB); sg.instanceCount = 0;
  const smoke = new THREE.Mesh(sg, new THREE.ShaderMaterial({ ...PREMUL, uniforms: { uT, map, uMe, ...airUniforms() },
    vertexShader: `attribute vec4 a0;attribute vec2 a1;uniform float uT;uniform vec3 uMe;varying vec2 q,uv2;varying vec3 L;varying vec3 k;${AIR}
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){if(a1.x<.01){gl_Position=vec4(2.,2.,2.,1.);return;}float sd=floor(a1.y),e=a1.y-sd,cyc=uT/(9.5+2.*h(sd+3.))+e,u=fract(cyc),r=h(sd*7.1+e*31.+floor(cyc)*3.7),r2=h(r*91.7+e),r3=h(r2*37.);
      float s=a0.w*(1.0+4.4*pow(u,.75))*(.70+.6*r);vec3 p=a0.xyz;p.y+=.9+a0.w*(15.*pow(u,.82)+r2*1.6);vec2 wd=normalize(vec2(1.5,-.7));p.xz+=wd*a0.w*(7.5*u*u+1.8*u)+vec2(r2-.5,r3-.5)*a0.w*(.5+4.2*u)+vec2(sin(uT*.31+sd),cos(uT*.27+sd*2.))*u*a0.w*1.1;
      L=air(vec3(p.x,min(p.y,14.),p.z))*.3183;L/=1.+${DAY ? '.22' : '.75'}*max(L.r,max(L.g,L.b));float a=(r-.5)*6.28+(r2-.5)*u*2.2,c=cos(a),n=sin(a);q=position.xy;uv2=(mat2(c,n,-n,c)*position.xy*.5+.5)*.5+vec2(floor(r2*2.),floor(r3*2.))*.5;
      float mine=1.-smoothstep(7.,15.,length(p.xz-uMe.xz))*1.;k=vec3(smoothstep(0.,.07,u)*pow(1.-u,.85)*a1.x*${DAY ? '.92' : '.78'}*(1.-.65*mine*uMe.y),exp(-(p.y-a0.y)/(a0.w*2.6)),.82+.18*sin(uT*7.3+sd*5.)*sin(uT*4.1+sd));
      vec4 m=viewMatrix*vec4(p,1.);m.xy+=position.xy*s;m.xyz+=normalize(-m.xyz)*min(s*.5,3.);gl_Position=projectionMatrix*m;}`,
    // the light side of a cloud is where it gets thinner towards the light: two looks at the same picture, one shifted
    fragmentShader: `varying vec2 q,uv2;varying vec3 L,k;uniform sampler2D map;void main(){float d=texture2D(map,uv2).a,e=texture2D(map,uv2+vec2(-.022,.030)).a;if(d<.03)discard;float up=smoothstep(-.9,.9,q.y-q.x*.35),lump=clamp((d-e)*2.6,-.45,.6);
      vec3 c=${DAY ? 'vec3(.105,.112,.128)' : 'vec3(.205,.215,.232)'}*L*(.30+.62*up+lump+.5*(d-.42));float under=clamp(1.-up+lump*.8,0.,1.4);c+=${DAY ? 'vec3(.16,.040,.008)' : 'vec3(.46,.085,.010)'}*k.y*k.z*under*under;
      float a=smoothstep(.05,.40,d)*k.x;gl_FragColor=vec4(max(c,0.)*a,a);}` }));
  for (const [m, o] of [[smoke, 5], [flame, 4]]) { m.frustumCulled = false; m.layers.set(1); m.renderOrder = o; m.name = 'ash'; scene.add(m); }

  /* ---------- which places burn ---------- */
  const lost = ashU.tLost.value, ld = lost.image.data, lineOf = new Uint8Array(LOST_N * LOST_N).fill(255), S8 = L.size / LOST_N, fronts = [];   // fronts: lines whose ash is still spreading
  for (let j = 0; j < LOST_N; j++) for (let i = 0; i < LOST_N; i++) { const q = L.zoneAt((i + 0.5) * S8 - L.size / 2, (j + 0.5) * S8 - L.size / 2); if (q !== 255) lineOf[j * LOST_N + i] = L.zones[q].line; }
  const grid = (k, v) => ashU.uGrid.value.setComponent(k, v);              // the survey grid of a line of defence (ash-map.js: SURVEY): all of it at once for now
  const base = ld.slice(), down = [0, 0, 0], fires = [], smokes = []; let cap = CAP[tier] ?? CAP.low, pick = 0, now = 0;
  let wide = false; const OUT = { x: 0, z: -290 };                         // wide: the picture is taken from a roof (vista.js) and looks north over the wall
  const FAR = 78;                                                          // metres from the middle of the picture; the map view shows them all
  function choose() {
    const f = wide ? OUT : rig.focus, near = wide || rig.map > 0.3 ? 1e9 : FAR * max(1, rig.d / 190), want = [];
    for (const o of spots) { o.d = hypot(o.x - f.x, (o.z - f.z) * 0.9) - (o.seat >= 0 ? 12 : 0); o.lit = o.line < 0 || down[o.line] > hypot(o.x - (o.fx ?? 0), o.z - (o.fz ?? 0)) && down[o.line] > 0; if (o.lit && o.d < near) want.push(o); }
    want.sort((a, b) => a.d - b.d); const fs = new Set(want.slice(0, cap.fires)), ss = new Set(want.filter(o => o.smoke).slice(0, cap.smokes)); for (const o of spots) { o.f = fs.has(o); o.g = ss.has(o); }
  }
  for (const o of spots) o.kf = o.kg = 0;
  function seats(list, key, seat, most) { let n = 0; for (const o of spots) { if ((o[key] > 0 || (key === 'kf' ? o.f : o.g)) && o[seat] < 0) { let i = 0; while (i < most && list[i]) i++; if (i < most) { list[i] = o; o[seat] = i; } } if (o[seat] >= 0) n = max(n, o[seat] + 1); } return n; }
  const api = {
    spots, stats: { fires: 0, smokes: 0 },
    quality(n) { cap = CAP[n] ?? CAP.low; for (const o of spots) { o.kf = o.kg = 0; o.seat = o.seat2 = -1; } fires.length = smokes.length = 0; pick = 0; },
    /** Line k has gone (x, z: where the light fell) or has been taken back. Taken back: the fires go out, the ash stays. */
    lose(k, x, z) { grid(k, GRID_FULL); down[k] = 1e-3; fronts.push({ k, x, z }); for (const o of spots) if (o.line === k) { o.fx = x; o.fz = z; } pick = 0; },
    relight(k) { grid(k, 0); down[k] = 0; pick = 0; },
    /** At the start of a match, or when somebody comes into one: the state as it stands, without a show. */
    jump(lines) { ld.set(base); fronts.length = 0; down.fill(0); ashU.uGrid.value.set(0, 0, 0); lines?.forEach((q, k) => { if (q?.lost) { grid(k, GRID_FULL); down[k] = 1e4; for (let i = 0; i < lineOf.length; i++) if (lineOf[i] === k) ld[i * 4] = 255; } }); lost.needsUpdate = true; for (const o of spots) { o.kf = o.kg = 0; o.seat = o.seat2 = -1; } fires.length = smokes.length = 0; pick = 0; },
    frame(dt, t, me, over, roof = false) {
      if (roof !== wide) { wide = roof; pick = 0; } now += dt; uT.value = t % 1000; uMe.value.set(me.x, over ? 0 : 1, me.z);
      for (let k = 0; k < 3; k++) if (down[k] > 0 && down[k] < 1e4) down[k] += dt * 60;
      for (let n = fronts.length - 1; n >= 0; n--) { const f = fronts[n]; f.r = (f.r ?? 0) + dt * 60; if (f.at === floor(f.r / 6)) continue; f.at = floor(f.r / 6); let left = 0; for (let j = 0, i = 0; j < LOST_N; j++) for (let e = 0; e < LOST_N; e++, i++) if (lineOf[i] === f.k && ld[i * 4] < 255) { const v = clamp((f.r - hypot((e + 0.5) * S8 - L.size / 2 - f.x, (j + 0.5) * S8 - L.size / 2 - f.z)) / 40, 0, 1) * 255; if (v > ld[i * 4]) ld[i * 4] = v; if (ld[i * 4] < 255) left++; } lost.needsUpdate = true; if (!left) fronts.splice(n, 1); }
      if ((pick -= dt) <= 0) { pick = 0.35; choose(); }
      const nf = seats(fires, 'kf', 'seat', cap.fires), ns = seats(smokes, 'kg', 'seat2', cap.smokes), P = cap.puffs; let a = 0, b = 0;
      for (let i = 0; i < nf; i++) { const o = fires[i], j = i * 4; if (!o) { fireB[i * 2] = 0; continue; } o.kf = clamp(o.kf + (o.f ? dt / 1.2 : -dt / 0.9), 0, 1); if (!o.kf && !o.f) { fires[i] = null; o.seat = -1; } else a++; fireA[j] = o.x; fireA[j + 1] = o.y; fireA[j + 2] = o.z; fireA[j + 3] = o.s; fireB[i * 2] = o.kf; fireB[i * 2 + 1] = o.seed; }
      for (let i = 0; i < ns; i++) { const o = smokes[i]; if (o) { o.kg = clamp(o.kg + (o.g ? dt / 2 : -dt / 2.5), 0, 1); if (!o.kg && !o.g) { smokes[i] = null; o.seat2 = -1; } else b++; } for (let e = 0; e < P; e++) { const n = i * P + e; if (!o) { sb[n * 2] = 0; continue; } sa[n * 4] = o.x; sa[n * 4 + 1] = o.y; sa[n * 4 + 2] = o.z; sa[n * 4 + 3] = o.s; sb[n * 2] = o.kg; sb[n * 2 + 1] = floor(o.seed * 900) + (e + 0.5) / P; } }
      fg.instanceCount = nf; sg.instanceCount = ns * P; flame.visible = nf > 0; smoke.visible = ns > 0; fa.needsUpdate = fb.needsUpdate = sA.needsUpdate = sB.needsUpdate = true; api.stats.fires = a; api.stats.smokes = b;
      let n = 0; if (rig.map < 0.5) for (const o of fires) if (o && o.d < FAR && n < cap.lights) { n++; const fl = 0.8 + 0.13 * sin(t * 9.1 + o.seed * 50) + 0.1 * sin(t * 15.7 + o.seed * 90); fx.hold(o.x, o.y + 2.2, o.z, 13 + 8 * o.s, 105 * o.s * o.kf * fl, 1, 0.22, 0.035); }
    },
  };
  return api;
}
