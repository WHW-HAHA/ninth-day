// Vehicles (original designs), soldiers, the horde and the boss. Models face +z.
import * as THREE from 'three';
import { Builder, rng } from './builder.js';

/* ---------- vehicles: every player colour appears as big stripes so four players stay readable ---------- */
export function crawler(b, P, team, x, z, ry, aim = 0) {
  b.push(x, 0, z, ry);
  const V = P.vehicle, D = P.vehicleDark;
  for (const s of [-1, 1]) {                                   // four separate track pods instead of two long tracks
    for (const f of [-1, 1]) {
      b.push(s * 1.75, 0, f * 2.05);
      b.add('soft', 'hull', P.tyre, 0, 0.05, 0, 0.95, 1.25, 3.1); b.box('soft', P.tyre, 0, 0, 0, 0.95, 0.4, 2.3);
      for (let i = -3; i <= 3; i++) b.box('metal', D, 0, 0.0, i * 0.36, 1.04, 0.09, 0.16);
      for (let i = -1; i <= 1; i++) b.add('metal', 'cyl', D, s * 0.4, 0.52, i * 0.78, 0.66, 0.16, 0.66, 0, 0, -s * Math.PI / 2);
      b.add('metal', 'hull', V, 0, 1.12, 0, 1.25, 0.34, 2.9); b.box('metal', team, s * 0.2, 1.4, 0, 0.5, 0.09, 1.6);
      b.pop();
    }
  }
  b.add('metal', 'hull', V, 0, 0.85, 0, 2.9, 1.15, 6.6); b.box('metal', V, 0, 0.7, 0, 2.5, 0.6, 6.9);
  b.push(0, 0.35, 3.95, 0, -0.18); b.box('metal', D, 0, 0, 0, 4.7, 1.5, 0.22); for (let i = -4; i <= 4; i++) b.box('metal', P.metal, i * 0.52, -0.12, 0.1, 0.2, 0.36, 0.3); for (let i = -4; i <= 4; i++) b.box('metal', i % 2 ? P.white : team, i * 0.52, 1.02, 0.09, 0.52, 0.34, 0.1); b.pop();
  for (const s of [-1, 1]) { b.box('glow', P.head, s * 0.95, 1.5, 3.02, 0.36, 0.22, 0.3); b.box('metal', D, s * 1.05, 1.9, -2.6, 0.5, 0.35, 1.1); }
  b.push(0, 1.95, -0.35, aim);
  b.add('metal', 'cyl', D, 0, 0, 0, 2.5, 0.22, 2.5); b.add('metal', 'hull', V, 0, 0.15, -0.25, 3.0, 1.15, 3.7);
  b.box('metal', team, 0, 1.28, -0.9, 1.9, 0.06, 0.55); b.box('metal', team, 0, 1.28, -1.55, 1.9, 0.06, 0.2);
  for (const s of [-1, 1]) { b.push(s * 0.52, 0.72, 1.35, 0, Math.PI / 2 - 0.03); b.add('metal', 'cyl', V, 0, 0, 0, 0.52, 1.2, 0.52); b.add('metal', 'cyl', D, 0, 1, 0, 0.3, 3.1, 0.3); b.add('metal', 'cyl', D, 0, 3.7, 0, 0.46, 0.6, 0.46); b.pop(); b.box('metal', V, s * 1.45, 0.4, -0.5, 0.35, 0.5, 1.5); }
  b.add('metal', 'cyl', V, -0.7, 1.25, -0.2, 0.9, 0.3, 0.9); b.box('metal', D, 0.75, 1.25, 0.1, 0.55, 0.45, 0.7); b.box('glow', P.sensor, 0.75, 1.4, 0.47, 0.34, 0.18, 0.05);
  b.bar('metal', D, [1.1, 1.2, -1.6], [1.25, 4.1, -2.1], 0.025);
  b.pop(); b.pop();
}

export function rocketTruck(b, P, team, x, z, ry) {
  b.push(x, 0, z, ry);
  const V = P.vehicle, D = P.vehicleDark;
  b.box('metal', D, 0, 0.75, -0.3, 1.5, 0.35, 7.6);
  for (const s of [-1, 1]) for (const q of [2.5, -0.8, -2.5]) { b.add('soft', 'cyl', P.tyre, s * 0.86, 0.62, q, 1.24, 0.42, 1.24, 0, 0, -s * Math.PI / 2); b.add('metal', 'cyl', V, s * 1.27, 0.62, q, 0.6, 0.04, 0.6, 0, 0, -s * Math.PI / 2); }
  b.box('metal', V, 0, 1, 2.6, 2.4, 0.9, 2.2); b.add('metal', 'hull', V, 0, 1.85, 2.35, 2.4, 1.0, 1.9); b.box('glass', P.glass, 0, 2.05, 3.05, 1.8, 0.55, 0.3, 0, -0.35); b.box('metal', team, 0, 1.42, 3.72, 2.0, 0.3, 0.06);
  for (const s of [-1, 1]) { b.box('glow', P.head, s * 0.8, 1.12, 3.7, 0.34, 0.2, 0.1); b.box('metal', team, s * 1.21, 1.25, 2.6, 0.04, 0.35, 2.0); }
  b.box('metal', D, 0, 1.1, -1.6, 2.3, 0.2, 4.2);
  b.push(0, 1.6, -2.7, 0, -0.62);
  b.box('metal', V, 0, 0, 1.2, 2.5, 1.5, 3.6); b.box('metal', team, 0, 1.5, 1.2, 2.5, 0.05, 0.5);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) b.add('soft', 'cyl', P.tyre, -0.96 + i * 0.48, 0.28 + j * 0.47, 2.92, 0.38, 0.14, 0.38, 0, Math.PI / 2);
  b.pop(); b.pop();
}

export function duster(b, P, team, x, y, z, ry, tilt = 0.12) {      // twin ducted-fan gunship
  b.push(x, y, z, ry, tilt);
  const V = P.vehicle, D = P.vehicleDark;
  b.add('metal', 'ball', V, 0, 0, 0.6, 2.1, 1.9, 5.2); b.add('glass', 'ball', P.glass, 0, 0.3, 2.0, 1.6, 1.3, 2.4); b.box('metal', V, 0, -0.1, -4.2, 0.55, 0.6, 5);
  b.box('metal', team, 0, 0.1, -6.4, 0.16, 1.9, 1.1); b.box('metal', V, 0, 0.5, -6.3, 3.2, 0.12, 0.9); b.box('metal', team, 0, 0.92, -0.6, 0.9, 0.08, 1.6);
  for (const s of [-1, 1]) {
    b.bar('metal', V, [s * 0.8, 0.3, 0], [s * 2.1, 0.45, 0], 0.22);
    b.add('metal', 'ring', V, s * 3.7, 0.5, 0, 3.7, 6, 3.7); b.add('metal', 'ring', team, s * 3.7, 0.78, 0, 3.7, 1.6, 3.7);
    for (let i = 0; i < 4; i++) b.box('metal', D, s * 3.7, 0.48, 0, 3.3, 0.04, 0.2, i * Math.PI / 4);
    b.add('metal', 'cyl', D, s * 3.7, 0.2, 0, 0.5, 0.6, 0.5); b.add('metal', 'cyl', D, s * 1.1, -0.9, 0.4, 0.55, 1.7, 0.55, 0, Math.PI / 2);
    b.bar('metal', D, [s * 0.9, -1.5, -1.2], [s * 0.9, -1.5, 2.2], 0.07); b.bar('metal', D, [s * 0.6, -0.7, 0.8], [s * 0.9, -1.5, 0.8], 0.06);
  }
  b.add('metal', 'cyl', D, 0, -1.15, 2.2, 0.7, 0.35, 0.7, 0, 0.7); b.add('glow', 'ball', P.head, 0, -1.2, 2.45, 0.55, 0.55, 0.55);
  b.pop();
}

/* ---------- people ---------- */
// limb: two segments hanging down from a joint
function limb(b, cls, col, x, y, z, rx, rz, len, r, bend, end) {
  b.push(x, y, z, 0, rx + Math.PI, rz);
  b.add(cls, 'taper', col, 0, -0.03, 0, r * 2.1, len * 0.55, r * 2.1);
  b.push(0, len * 0.5, 0, 0, bend);
  b.add(cls, 'taper', col, 0, -0.02, 0, r * 1.75, len * 0.52, r * 1.75);
  if (end) b.box(end.cls, end.col, 0, len * 0.46, end.z ?? 0, end.w, end.h, end.d);
  b.pop(); b.pop();
}
function person(b, q, C) {
  b.push(0, q.y ?? 0, 0, q.ry ?? 0, q.rx ?? 0, q.rz ?? 0);
  const hip = 0.86;
  limb(b, 'legs', C.legs, -0.13, hip, 0, q.legL, 0.04, 0.88, 0.105, q.kneeL ?? 0.15, { cls: 'skin', col: C.shoe, w: 0.17, h: 0.13, d: 0.32, z: -0.06 });
  limb(b, 'legs', C.legs, 0.13, hip, 0, q.legR, -0.04, 0.88, 0.105, q.kneeR ?? 0.15, { cls: 'skin', col: C.shoe, w: 0.17, h: 0.13, d: 0.32, z: -0.06 });
  b.push(0, hip - 0.05, 0, q.twist ?? 0, q.lean ?? 0.15);
  b.add('top', 'taper', C.top, 0, 0.64, 0, 0.56, 0.62, 0.36, 0, 0, Math.PI); b.add('top', 'ball', C.top, 0, 0.58, 0, 0.56, 0.26, 0.34);
  const hand = { cls: 'skin', col: C.skin, w: 0.13, h: 0.2, d: 0.1 };
  limb(b, C.sleeve ?? 'skin', C.sleeve ? C.top : C.skin, -0.33, 0.6, 0, q.armL[0], q.armL[1], 0.72, 0.075, q.elbow ?? 0.25, hand);
  limb(b, C.sleeve ?? 'skin', C.sleeve ? C.top : C.skin, 0.33, 0.6, 0, q.armR[0], q.armR[1], 0.72, 0.075, q.elbow ?? 0.25, hand);
  b.push(0, 0.66, 0.03, q.headY ?? 0, q.head ?? 0, q.headZ ?? 0);
  b.add('skin', 'cyl6', C.skin, 0, 0, 0, 0.16, 0.14, 0.16);
  if (C.helmet) { b.add('skin', 'ball', C.skin, 0, 0.26, 0.02, 0.3, 0.34, 0.32); b.add('top', 'ball', C.helmet, 0, 0.34, -0.01, 0.44, 0.36, 0.46); b.box('top', C.team, 0, 0.34, 0.06, 0.1, 0.19, 0.42); b.box('glowp', C.visor, 0, 0.24, 0.16, 0.26, 0.08, 0.06); }
  else { b.add('skin', 'ball', C.skin, 0, 0.27, 0.02, 0.33, 0.4, 0.36); b.add('skin', 'ball', C.hair, 0, 0.35, -0.04, 0.35, 0.3, 0.35); for (const s of [-1, 1]) b.box('eyes', '#ffffff', s * 0.075, 0.27, 0.185, 0.06, 0.045, 0.04); b.box('skin', '#1a1014', 0, 0.12, 0.17, 0.12, 0.07, 0.05); }
  b.pop();
  if (C.rifle) { b.box('metal', C.rifle, 0.1, 0.42, 0.42, 0.09, 0.14, 0.95); b.box('metal', C.rifle, 0.1, 0.26, 0.3, 0.07, 0.2, 0.12); b.add('metal', 'cyl6', C.rifle, 0.1, 0.49, 0.85, 0.07, 0.45, 0.07, 0, Math.PI / 2); b.box('top', C.pack, 0, 0.08, -0.3, 0.46, 0.55, 0.26); b.box('top', C.team, 0, 0.42, -0.44, 0.34, 0.12, 0.04); }
  b.pop(); b.pop();
}

export function soldiers(b, P, list) {
  for (const s of list) {
    b.push(s.x, s.y ?? 0, s.z, s.ry, 0, 0, 1.12);
    const C = { legs: P.uniformDark, top: P.uniform, skin: P.skinHuman, shoe: P.dark, sleeve: 'top', helmet: P.uniformDark, visor: P.sensor, team: s.team, rifle: P.dark, pack: P.uniformDark };
    const kneel = s.kneel;
    person(b, { legL: kneel ? -1.45 : -0.35, legR: kneel ? 0.35 : 0.3, kneeL: kneel ? 1.5 : 0.25, kneeR: kneel ? 1.2 : 0.1, y: kneel ? -0.4 : -0.04, lean: 0.12, armL: [-1.25, -0.5], armR: [-1.0, 0.2], elbow: -0.35, head: 0.02 }, C);
    b.pop();
  }
}

const POSES = [
  ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * 6.283, s = Math.sin(a), reach = i % 3; return { w: 1, legL: s * 0.55, legR: -s * 0.55, kneeL: 0.25 + 0.4 * Math.max(0, Math.cos(a)), kneeR: 0.25 + 0.4 * Math.max(0, -Math.cos(a)), lean: 0.18 + 0.1 * (i % 4), twist: s * 0.18, armL: reach === 2 ? [0.25, 0.12] : [-1.35 - 0.2 * s, 0.1], armR: reach === 1 ? [-0.4, -0.2] : [-1.5 + 0.25 * s, -0.12], headZ: (i % 5 - 2) * 0.16, head: (i % 3 - 1) * 0.15 }; }),
  { w: 0.5, legL: -0.9, legR: 0.8, kneeL: 0.9, kneeR: 0.5, lean: 0.6, armL: [-1.9, 0.3], armR: [-0.9, -0.4], head: -0.4 },                        // sprinting
  { w: 0.25, legL: 0.1, legR: -0.15, lean: -0.25, armL: [-2.6, 0.5], armR: [-2.4, -0.5], head: -0.5 },                                            // howling
];
const DEAD = [
  { rx: -1.5, y: 0.2, legL: 0.3, legR: -0.2, armL: [-2.4, 0.9], armR: [0.3, -0.9], lean: 0 },
  { rx: 1.52, y: 0.16, legL: 0.2, legR: -0.4, armL: [-2.8, 0.4], armR: [-1.0, -1.1], lean: 0, kneeL: 1.1 },
  { rx: -1.4, rz: 1.1, y: 0.24, legL: -0.9, legR: -0.3, armL: [-1.2, 0.5], armR: [-0.4, -0.3], lean: 0.4, kneeL: 1.2 },
];
const FLY = [
  { rx: -1.0, rz: 0.5, legL: -0.9, legR: 0.6, armL: [-2.6, 1.0], armR: [-1.9, -1.2], lean: -0.4, kneeL: 0.9 },
  { rx: 0.9, rz: -0.7, legL: 0.9, legR: 0.1, armL: [-2.2, 1.3], armR: [-2.9, -0.7], lean: -0.2, kneeR: 1.0 },
];
const ALL = [...POSES, ...DEAD, ...FLY];

/* Horde: one instanced mesh per pose and body part. Clothing colour is per instance. */
export function buildHorde(P, mats, info, opt) {
  const R = rng(77), group = new THREE.Group(), lists = ALL.map(() => []);
  const goal = [-9, 0], blast = opt.blast;
  const put = (pose, x, y, z, ry, s, rx = 0, rz = 0) => lists[pose].push({ x, y, z, ry, s, rx, rz });
  const free = (x, z, pad = 0) => !info.obstacles.some(([a, c, r]) => (x - a) ** 2 + (z - c) ** 2 < (r + pad) ** 2);
  const step = 0.7 / Math.sqrt(opt.dense ?? 1);
  for (let x = -6; x < 83; x += step) for (let z = -43; z < 43; z += step) {
    const X = x + R.range(-.3, .3), Z = z + R.range(-.3, .3);
    const main = Math.abs(Z) < 10.4 && X > 3, cross = X > 26.5 && X < 37.5, plaza = X > 4 && X < 27 && Z >= 10 && Z < 31 - (26 - X) * 0.9;
    if (!main && !cross && !plaza) continue;
    let d = main ? Math.min(1, (X - 1 + Math.abs(Z) * 0.15) / 13) * 0.94 : cross ? 0.8 - Math.abs(Z) / 90 : 0.5 - (Z - 10) * 0.014;
    d *= 0.72 + 0.42 * Math.sin(X * 0.55 + Math.sin(Z * 0.7) * 1.4) * Math.sin(Z * 0.45 + X * 0.13);
    if (X > 60 && X < 68 && Math.abs(Z) < 4.6) continue;                       // the boss stands here
    const bd = Math.hypot(X - blast[0], Z - blast[1]);
    if (bd < 4.4 || R() > d * Math.min(1, (bd - 3.2) / 3.5) || !free(X, Z)) continue;
    let k = Math.floor(R() * 8); const r = R(); if (r < 0.1) k = 8; else if (r < 0.14) k = 9;
    const gx = cross && Math.abs(Z) > 11 ? 32 : goal[0], gz = cross && Math.abs(Z) > 11 ? 0 : goal[1];
    put(k, X, Math.abs(Z) > 7 && !cross ? 0.18 : 0, Z, Math.atan2(gx - X, gz - Z) + R.range(-.35, .35), R.range(0.98, 1.2));
  }
  for (let i = 0; i < 210; i++) { const X = -7 + 24 * Math.pow(R(), 1.25), Z = R.range(-8.5, 9.5); if (free(X, Z, -1)) put(10 + Math.floor(R() * 3), X, 0.03, Z, R() * 6.28, R.range(1, 1.15)); }
  for (let i = 0; i < 46; i++) { const a = R() * 6.28, r = R.range(2.6, 6.8), y = R.range(1.2, 7.5) * (1.15 - r / 9); put(13 + Math.floor(R() * 2), blast[0] + Math.cos(a) * r, y, blast[1] + Math.sin(a) * r, -a + 1.57, 1.1, R.range(-1, 1), R.range(-1, 1)); }
  hordeMeshes(group, P, mats, lists, opt);
  return group;
}

export const POSE_COUNT = { walk: 10, dead: 3, fly: 2 };
// lists[pose] = [{x,y,z,ry,s,rx,rz}]; draws them with distance-based detail
export function hordeMeshes(group, P, mats, lists, opt) {
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(); let count = 0;
  // lite: nearer zombies use a trimmed model, those beyond 62 m a much simpler one
  const dist = o => Math.hypot(o.x - opt.eye[0], o.y - opt.eye[1], o.z - opt.eye[2]), far = o => opt.lite && dist(o) > 62 && dist(o) <= 170, dot = o => opt.lite && dist(o) > 170;
  const jobs = ALL.flatMap((pose, i) => opt.lite ? [[pose, i, lists[i].filter(o => dist(o) <= 62), { ball: 'ball1' }], [pose, i, lists[i].filter(dot), { dot: true }], [pose, i, lists[i].filter(far), { ball: 'ball0', taper: 'taper4', cyl6: 'taper4' }]] : [[pose, i, lists[i], {}]]);
  let tris = 0;
  jobs.forEach(([pose, i, L, swap]) => {
    if (!L.length) return; count += L.length;
    const b = new Builder(swap);
    if (swap.dot) {                                  // beyond 170 m: six boxes, still with eyes
      const lie = i >= 10; b.push(0, lie ? 0.2 : 0, 0, 0, lie ? -1.5 : 0.12);
      b.box('legs', '#ffffff', 0, 0, 0, 0.36, 0.85, 0.24); b.box('top', '#ffffff', 0, 0.82, 0, 0.52, 0.64, 0.3); b.box('skin', '#ffffff', 0, 1.46, 0.04, 0.3, 0.34, 0.32); b.box('skin', '#ffffff', 0, 1.22, 0.4, 0.5, 0.1, 0.6); b.box('eyes', '#ffffff', 0, 1.6, 0.2, 0.24, 0.07, 0.04); b.pop();
    } else person(b, pose, { legs: '#ffffff', top: '#ffffff', skin: '#ffffff', shoe: '#3a3436', hair: P.hair });
    for (const part of ['skin', 'top', 'legs', 'eyes']) {
      const mesh = new THREE.InstancedMesh(b.geometry(part), part === 'eyes' ? mats.eyes : mats.horde, L.length);
      const S = rng(900 + i * 7 + part.length);
      L.forEach((o, j) => {
        e.set(o.rx, o.ry, o.rz, 'YXZ'); m.compose(new THREE.Vector3(o.x, o.y, o.z), q.setFromEuler(e), new THREE.Vector3(o.s, o.s, o.s)); mesh.setMatrixAt(j, m);
        c.set(part === 'skin' ? S.pick(P.skinDead) : part === 'top' ? S.pick(P.shirts) : part === 'legs' ? S.pick(P.trousers) : P.eyes); mesh.setColorAt(j, c);
      });
      tris += b.parts[part].p.length / 9 * L.length;
      mesh.castShadow = part !== 'eyes' && !opt.lite; mesh.receiveShadow = true; mesh.frustumCulled = false;
      if (part === 'eyes' && i >= 10) continue;
      group.add(mesh);
    }
  });
  if (opt.lite) {                                    // soft dark patch under each body instead of a real shadow
    const all = lists.slice(0, 13).flat(), g = new THREE.PlaneGeometry(2.1, 1.7).rotateX(-Math.PI / 2);
    const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;void main(){float a=1.-dot(q,q);if(a<0.)discard;gl_FragColor=vec4(0.,0.,0.,a*.5);}' });
    const blob = new THREE.InstancedMesh(g, mat, all.length); all.forEach((o, j) => blob.setMatrixAt(j, m.makeTranslation(o.x, o.y + 0.045, o.z))); blob.frustumCulled = false; blob.layers.set(1); group.add(blob);
  }
  group.userData.tris = Math.round(tris); group.userData.count = count;
}

export function boss(b, P, x, z, ry, s) {           // "Bell-ringer": hunched giant, one huge arm, glowing sacs
  const R = rng(5); b.push(x, 0, z, ry, 0, 0, s);
  const blob = (px, py, pz, a, c, d, rz = 0) => { b.add('flesh', 'rock', R.pick(P.boss), px, py, pz, a, c, d, R(), 0, rz); };
  for (const q of [-1, 1]) { blob(q * 1.0, 0.45, q * 0.7 + 0.2, 1.5, 0.9, 2.0); blob(q * 0.95, 1.5, q * 0.55, 1.35, 2.3, 1.5); blob(q * 0.8, 2.9, q * 0.25, 1.7, 2.1, 1.8); }
  blob(0, 4.0, 0.1, 2.9, 2.2, 2.2); blob(0, 5.4, 0.35, 3.8, 2.9, 2.8); blob(-0.9, 6.5, 0.1, 2.9, 2.1, 2.6); blob(1.2, 6.2, 0.2, 2.4, 1.9, 2.3); blob(0.1, 6.6, -0.9, 3.0, 2.2, 1.9);
  blob(0.25, 6.7, 1.9, 1.3, 1.45, 1.4); b.box('flesh', P.bossDark, 0.25, 6.0, 2.35, 0.8, 0.4, 0.5); for (let i = 0; i < 5; i++) b.add('flesh', 'cone', P.bone, 0.25 - 0.32 + i * 0.16, 6.55, 2.56, 0.14, 0.35, 0.14, 0, 0, Math.PI);
  for (const q of [-1, 1]) b.add('glow', 'ball', P.sac, 0.25 + q * 0.28, 6.95, 2.52, 0.22, 0.16, 0.16);
  blob(-2.6, 5.7, 0.7, 2.1, 2.3, 2.1); blob(-3.3, 4.0, 1.3, 1.9, 2.8, 1.9, 0.15); blob(-3.5, 2.1, 2.1, 2.3, 2.6, 2.3); blob(-3.5, 0.9, 2.6, 2.9, 1.8, 2.7);
  blob(2.3, 5.4, 0.6, 1.4, 1.7, 1.4); blob(2.9, 4.0, 1.2, 1.0, 2.2, 1.1, -0.2); blob(3.1, 2.7, 1.9, 0.9, 1.9, 1.0);
  for (const [a, c, d, r] of [[-1.7, 7.4, 0.1, 1.1], [-0.5, 7.8, -0.7, 0.9], [1.0, 7.2, -0.3, 0.8], [0.2, 4.7, 1.6, 1.0], [-3.9, 3.3, 2.2, 0.7], [-2.9, 6.7, 0.9, 0.8]]) b.add('glow', 'ball', P.sac, a, c, d, r, r, r);
  for (let i = 0; i < 11; i++) { const a = R.range(-1.2, 1.2); b.add('flesh', 'cone', P.bone, a * 1.9, 7.1 + R(), R.range(-1.6, -0.2), 0.4, R.range(0.9, 1.9), 0.4, 0, -0.6, -a * 0.5); }
  b.pop();
}
