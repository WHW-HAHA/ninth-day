// Every unit, elite, boss and street prop of the match. Models face +z, stand on y = 0, one unit = one metre.
// The shapes are made in src/art/make/ from assets/params/ and arrive baked (src/art/baked.js); this file gives them life: parts, poses, muzzles.
// Each function returns a THREE.Group; moving parts are in group.userData.parts (rest position in part.userData.p0 / r0).
import * as THREE from 'three';
import { MAT, clock, stamp } from './kit.js';
import { proto } from '../art/baked.js';
import { TEAM } from '../art/tokens.js';
import { SQUAD } from '../art/make/wick.js';

export { TEAM, SQUAD };
export const tickModels = t => { clock.value = t; };           // call once a frame: fire, sacs, rotor shimmer

const S = [-1, 1], PI = Math.PI;
const ease = x => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); }, bump = (x, a, b, c) => ease((x - a) / (b - a)) * (1 - ease((x - b) / (c - b)));
const reset = parts => { for (const o of Object.values(parts)) { o.position.copy(o.userData.p0); o.rotation.copy(o.userData.r0); } };

/* ================= anvil ================= */
export function anvil(team = TEAM.me) {
  const G = stamp(proto('unit.anvil', { team })), u = G.userData, P = u.parts;
  u.muzzles = S.map(s => { const o = new THREE.Object3D(); o.position.set(...u.at.muzzle); (s < 0 ? P.barrelL : P.barrelR).add(o); return o; });
  u.fire = (side, age) => { const b = side ? P.barrelR : P.barrelL; b.position.z = b.userData.p0.z - .65 * bump(age, 0, .05, .5); P.turret.position.z = P.turret.userData.p0.z - .05 * bump(age, 0, .05, .3); };  // age: seconds since that barrel fired
  u.links = ['linkFL', 'linkRL', 'linkFR', 'linkRR'].map(n => P[n]); return G;
}

/* ================= rain ================= */
export function rain(team = TEAM.me) {
  const G = stamp(proto('unit.rain', { team })), u = G.userData, P = u.parts;
  u.wheels = Object.keys(P).filter(n => n.startsWith('wheel')).map(n => P[n]);
  u.roll = (metres, steer = 0) => u.wheels.forEach((w, i) => w.rotation.set(metres / .63, i < 2 ? steer : 0, 0, 'YXZ'));
  u.fire = age => { P.box.rotation.x = -.5 - .05 * bump(age, 0, .06, .4); };
  u.muzzle = new THREE.Object3D(); u.muzzle.position.set(...u.at.muzzle); P.box.add(u.muzzle);
  u.breech = new THREE.Object3D(); u.breech.position.set(...u.at.breech); P.box.add(u.breech);
  return G;
}

/* ================= wick ================= */
export function wick(team = TEAM.me) {
  const G = stamp(proto('unit.wick', { team })), u = G.userData, P = u.parts;
  u.soldiers = SQUAD.map((_, i) => ({ root: P['m' + i], body: P[`m${i}body`], torso: P[`m${i}torso`], arms: P[`m${i}arms`], legs: ['L', 'R'].map(a => [P[`m${i}thigh${a}`], P[`m${i}shin${a}`]]), kneels: !!SQUAD[i][2] }));
  // state: 'aim' (front pair kneel) | 'stand' | 'walk'; one: only this soldier index
  u.pose = (t, state = 'aim', one = -1) => u.soldiers.forEach((m, i) => {
    if (one >= 0 && one !== i) return; const kn = state === 'aim' && m.kneels, walk = state === 'walk', a = t * 7.5 + i * 1.9, s = Math.sin(a);
    m.body.position.y = (kn ? -.42 * u.at.size : walk ? .04 * Math.abs(s) : 0);
    m.legs.forEach(([th, sh], j) => { const q = j ? -1 : 1; if (kn) { th.rotation.x = j ? .15 : -1.45; sh.rotation.x = j ? 1.35 : 1.45; } else if (walk) { th.rotation.x = -.62 * s * q; sh.rotation.x = .75 * Math.max(0, Math.cos(a) * q); } else { th.rotation.x = j ? .2 : -.22; sh.rotation.x = .1; } });
    m.torso.rotation.set(walk ? .2 : kn ? .1 : .13, walk ? .12 * s : 0, 0); m.arms.rotation.x = walk ? .45 : state === 'stand' ? .5 : -.02;
  });
  u.pose(0, 'aim'); return G;
}

/* ================= owl ================= */
export function owl(team = TEAM.me) {
  const G = stamp(proto('unit.owl', { team })), u = G.userData, P = u.parts;
  u.rotors = [P.rotorL, P.rotorR]; u.spin = t => { P.rotorL.rotation.y = t * 24; P.rotorR.rotation.y = -t * 24; };
  // the group sits at flying height; tell it how far the street is below so its light pool lands there
  u.setAltitude = h => { P.ground.position.y = -h; P.beam.scale.set(3.4, h - .8, 3.4); }; u.setAltitude(12); u.fx.frustumCulled = false;                 // its light pool hangs far below the body
  u.lean = (pitch, roll) => { P.body.rotation.set(pitch, 0, roll); };
  u.muzzle = new THREE.Object3D(); u.muzzle.position.set(...u.at.muzzle); P.gun.add(u.muzzle);
  return G;
}

/* ---------- foes ---------- */
// shared walking rig: legs and arms swing about their pivots
function rig(G) {
  const u = G.userData, P = u.parts, leg = (a, hip, knee) => { P['thigh' + a].rotation.x += hip; P['shin' + a].rotation.x += knee; }, arm = (a, sh, el, out = 0) => { P['arm' + a].rotation.x += sh; P['fore' + a].rotation.x += el; P['arm' + a].rotation.z += (a === 'L' ? -1 : 1) * out; };
  return { P, leg, arm };
}

export function brute() {
  const G = stamp(proto('foe.brute')), u = G.userData, { P, leg, arm } = rig(G);
  u.pose = (t, state = 'walk') => { reset(P);
    if (state === 'walk') { const a = t * 4.2, s = Math.sin(a), c = Math.cos(a); leg('L', -.5 * s, .55 * Math.max(0, c)); leg('R', .5 * s, .55 * Math.max(0, -c)); arm('L', .42 * s, -.12 - .15 * c); arm('R', -.42 * s, -.12 + .15 * c); P.hips.position.y += .05 * Math.abs(c) - .03; P.spine.rotation.set(.06 + .04 * Math.cos(2 * a), .14 * s, .07 * s); P.head.rotation.set(-.08, -.12 * s, 0); }
    if (state === 'attack') { const q = t % 1.3, up = bump(q, 0, .5, .68), hit = bump(q, .6, .7, 1.25); P.spine.rotation.x = -.45 * up + .4 * hit; arm('L', -2.5 * up - .55 * hit, -.5 * up, .15 * up); arm('R', -2.5 * up - .55 * hit, -.5 * up, .15 * up); P.head.rotation.x = -.3 * hit; leg('L', -.25, .3); leg('R', .3, .15); }
    if (state === 'die') { const q = ease(t / .9); P.hips.position.y -= .58 * q; P.hips.rotation.x = 1.25 * q; P.hips.position.z += .4 * q; leg('L', .2 * q, .5 * q); leg('R', -.1 * q, .2 * q); arm('L', -1.1 * q, -.2 * q, .5 * q); arm('R', -.4 * q, .2 * q, .7 * q); P.head.rotation.set(-.4 * q, .5 * q, 0); } };
  u.pose(0); return G;
}

export function spitter() {
  const G = stamp(proto('foe.spitter')), u = G.userData, { P, leg, arm } = rig(G);
  u.muzzle = new THREE.Object3D(); u.muzzle.position.set(...u.at.muzzle); P.head.add(u.muzzle);
  u.pose = (t, state = 'walk') => { reset(P);
    if (state === 'walk') { const a = t * 5, s = Math.sin(a), c = Math.cos(a); leg('L', -.6 * s, .8 * Math.max(0, c)); leg('R', .6 * s, .8 * Math.max(0, -c)); arm('L', .35 * s - .2, -.3); arm('R', -.35 * s - .2, -.3); P.hips.position.y += .04 * Math.abs(c); P.spine.rotation.set(-.12, .16 * s, .08 * c); P.head.rotation.set(.1, 0, .1 * s); }
    if (state === 'attack') { const q = t % 1.5, up = bump(q, 0, .7, .85), hit = bump(q, .78, .88, 1.4); P.spine.rotation.x = -.45 * up + .5 * hit; P.head.rotation.x = -.5 * up + .35 * hit; P.spine.scale.setScalar(1 + .12 * up); arm('L', .5 * up - .9 * hit, -.4, .7 * up); arm('R', .5 * up - .9 * hit, -.4, .7 * up); leg('L', -.35, .4); leg('R', .3, .2); } else P.spine.scale.setScalar(1);
    if (state === 'die') { const q = ease(t / .8); P.hips.position.y -= .78 * q; P.hips.rotation.x = -1.4 * q; leg('L', -.3 * q, .8 * q); leg('R', .15 * q, .2 * q); arm('L', -.6 * q, 0, .9 * q); arm('R', .1 * q, 0, .7 * q); P.head.rotation.x = -.3 * q; P.spine.scale.setScalar(1 - .22 * q); } };
  u.pose(0); return G;
}

export function boss() {
  const G = stamp(proto('foe.boss')), u = G.userData, { P, leg, arm } = rig(G), hot = MAT.boss.userData.glow, hot0 = new THREE.Color(u.at.fire);
  u.heat = k => { hot.copy(hot0).multiplyScalar(k); const f = Math.max(.001, Math.min(1.25, k)); P.floor.scale.set(f, 1, f); };          // furnace brightness, 0..1+ (one boss per match, so it is shared)
  u.muzzle = new THREE.Object3D(); u.muzzle.position.set(...u.at.muzzle); P.head.add(u.muzzle);                                                                  // where the fire comes from
  u.pose = (t, state = 'walk') => { reset(P); u.heat(state === 'die' ? 1 - ease((t - .5) / 2.5) : 1);
    if (state === 'walk') { const a = t * 1.9, s = Math.sin(a), c = Math.cos(a); arm('L', -.3 * s, -.3 * Math.max(0, c)); arm('R', .3 * s, -.3 * Math.max(0, -c)); P.handL.rotation.x = .3 * s; P.handR.rotation.x = -.3 * s; leg('R', -.32 * s, .4 * Math.max(0, c)); leg('L', .32 * s, .4 * Math.max(0, -c)); P.hips.position.y += .12 * Math.cos(2 * a); P.spine.rotation.set(.02 * Math.sin(2 * a), .05 * s, .05 * c); P.chest.rotation.set(0, .05 * s, -.04 * c); P.head.rotation.set(.05 * Math.cos(2 * a), -.12 * s, 0); P.jaw.rotation.x = .12 + .08 * Math.sin(t * 2.3); }
    if (state === 'attack') { const q = t % 3.2, up = bump(q, 0, 1.3, 1.75), hit = bump(q, 1.6, 1.8, 3); P.spine.rotation.x = -.5 * up + .12 * hit; P.chest.rotation.x = -.14 * up + .1 * hit; P.hips.position.y += .7 * up - .3 * hit; P.hips.position.z += 1.0 * up; P.head.rotation.x = .35 * up; P.jaw.rotation.x = .5 * up + .25 * hit; arm('L', -1.6 * up + .1 * hit, -.6 * up, .3 * up); arm('R', -1.6 * up + .1 * hit, -.6 * up, .3 * up); leg('L', -.25 * up, .3 * up); leg('R', -.1 * up, .15 * up); u.heat(1 + .8 * up); }
    if (state === 'die') { const q = ease(t / 1.6), w = ease((t - .7) / 1.6); P.hips.position.y -= 1.9 * w; P.spine.rotation.x = .3 * q; P.chest.rotation.set(.22 * q, 0, .16 * w); arm('L', -.75 * q, .7 * q, .45 * w); arm('R', .55 * q, -.9 * q, .3 * w); P.head.rotation.set(.35 * q, .3 * w, 0); P.jaw.rotation.x = .5 * q; leg('L', -.9 * w, 1.3 * w); leg('R', -.7 * w, 1.1 * w); } };
  u.pose(0); return G;
}

/* ================= barricade: outside is +z, w = road width ================= */
const STATES = { ok: 0, hurt: 1, broken: 2 };
export function barricade(w = 18) {
  const G = new THREE.Group(), made = {}, u = G.userData; u.parts = {};
  u.setState = name => { const i = STATES[name]; made[name] ??= (() => { const g = stamp(proto('prop.barricade', { w, st: i })); G.add(g); return g; })(); for (const n in made) made[n].visible = n === name; u.state = name; u.body = made[name].userData.body; u.tris = made[name].userData.tris; u.fxTris = made[name].userData.fxTris; };
  u.setState('ok'); return G;
}

/* ================= relay box ================= */
export function relay() {
  const G = stamp(proto('prop.relay')), u = G.userData, P = u.parts; let lit = true;
  u.setLit = v => { lit = v; P.lit.scale.setScalar(v ? 1 : .0001); P.dark.scale.setScalar(v ? .0001 : 1); };
  u.tick = t => { if (!lit) P.dark.scale.setScalar(Math.max(.0001, ease((Math.sin(t * PI * 1.25) + .55) * 2))); };                                              // slow red blink, one every 1.6 s
  u.setLit(true); return G;
}

/* ================= respawn mark ================= */
export function respawnMark(r = 15.5, y = .2) {
  const G = stamp(proto('landmark.respawn', { r, y })); return G;
}
