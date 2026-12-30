// Every unit, elite, boss and street prop of the match. Models face +z, stand on y = 0, one unit = one metre.
// The shapes are made in src/art/make/ from assets/params/ and arrive baked (src/art/baked.js); this file gives them life: parts, poses, muzzles.
// Each function returns a THREE.Group; moving parts are in group.userData.parts (rest position in part.userData.p0 / r0).
import * as THREE from 'three';
import { MAT, clock, stamp, thing as prop } from './kit.js';
import { look } from './look.js';
import { layout as L } from '../shared/layout.js';
import { proto } from '../art/baked.js';
import { TEAM } from '../art/tokens.js';
import { ARSENALS } from '../shared/constants.js';
import { SQUAD, ROLES } from '../art/make/wick.js';

export { TEAM, SQUAD };
export const tickModels = t => { clock.value = t; };           // call once a frame: fire, sacs, rotor shimmer

const PI = Math.PI;
const ease = x => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); }, bump = (x, a, b, c) => ease((x - a) / (b - a)) * (1 - ease((x - b) / (c - b)));
const reset = parts => { for (const o of Object.values(parts)) { o.position.copy(o.userData.p0); o.rotation.copy(o.userData.r0); } };

/* The four units exist in three arsenals (STYLE.md 7): unit.<kind>.<cn|us|ru>. They share their parts and their life; where a muzzle, a wheel or a hip is comes with the model (`at`, and the resting places of its bones), never from here.
   sys = '': the first version, retired; only the asset desk still asks for it. */
const named = (kind, sys) => (sys ? `unit.${kind}.${sys}` : `unit.${kind}`), spot = (p, on) => { const o = new THREE.Object3D(); o.position.set(...p); on.add(o); return o; };
/** Far away: the same bones carry a mesh with half the triangles. */
const thinner = (u, id, team) => { const full = u.body.geometry; let thin = null; u.lite = on => { u.body.geometry = on ? thin ??= proto(id, { team, lite: 1 }).g : full; }; };

/* ================= anvil ================= */
export function anvil(team = TEAM.me, sys = ARSENALS[0], kind = 'anvil', recoil = .5) {
  const id = named(kind, sys), G = stamp(proto(id, { team })), u = G.userData, P = u.parts, two = [P.barrelL, P.barrelR], single = P.barrelL.userData.p0.x === P.barrelR.userData.p0.x, back = [0, 0];      // single: one gun that hangs on both barrel bones, half on each
  u.muzzles = two.map(b => spot(u.at.muzzle, b)); u.mg = spot(u.at.mg ?? [0, 1.28, 3.25], P.turret); if (sys) thinner(u, id, team);
  u.fire = (side, age) => { back[side] = bump(age, 0, .05, .5); two.forEach((b, i) => { b.position.z = b.userData.p0.z - (single ? recoil * Math.max(...back) : .65 * back[i]); }); P.turret.position.z = P.turret.userData.p0.z - .05 * bump(age, 0, .05, .3); };  // age: seconds since that barrel fired
  const [front, rear] = u.at.links ?? [.66, .66], links = ['linkFL', 'linkRL', 'linkFR', 'linkRR'].map(n => P[n]); u.half = P.linkFR.userData.p0.x; u.rear = P.linkRR.userData.p0.z - .4;
  /** Metres each track has run. */
  u.roll = (left, right) => links.forEach((l, i) => { l.rotation.x = ((i < 2 ? left : right) / (i % 2 ? rear : front)) % (2 * PI); });
  return G;
}

/* ================= herd (C-099, a stand-in shape on the tank's bones) ================= */
export function herd(team = TEAM.me, sys = ARSENALS[0]) {
  const G = anvil(team, sys, 'herd', .16), u = G.userData; u.muzzles.length = 1; u.tube = u.mg; return G;      // tube: where the missile leaves, left of the turret
}

/* ================= mule (C-099, a stand-in shape) ================= */
export function mule(team = TEAM.me, sys = ARSENALS[0]) {
  const id = named('mule', sys), G = stamp(proto(id, { team })), u = G.userData, P = u.parts, W = u.wheels = ['wheel0L', 'wheel0R', 'wheel1L', 'wheel1R'].map(n => P[n]); if (sys) thinner(u, id, team);
  const R = W[0].userData.p0.y; u.base = W[0].userData.p0.z - W[2].userData.p0.z; u.half = W[1].userData.p0.x; u.rear = W[3].userData.p0.z - .5; u.mg = spot(u.at.muzzle, P.gun); u.lamp = spot(u.at.lamp, P.turret);
  u.roll = (metres, steer = 0) => { const a = (metres / R) % (2 * PI); W.forEach((w, i) => w.rotation.set(a, i < 2 ? steer : 0, 0, 'YXZ')); };
  u.fire = age => { P.gun.position.z = P.gun.userData.p0.z - .09 * bump(age, 0, .03, .12); };
  /** The crates on its bed: as many as it has left. */
  let on = 2; u.crates = n => { if (n === on) return; on = n; [P.crate0, P.crate1].forEach((b, i) => b.scale.setScalar(i < n ? 1 : .001)); };
  return G;
}

/* ================= rain ================= */
export function rain(team = TEAM.me, sys = ARSENALS[0]) {
  const id = named('rain', sys), G = stamp(proto(id, { team })), u = G.userData, P = u.parts; if (sys) thinner(u, id, team);
  u.wheels = Object.keys(P).filter(n => n.startsWith('wheel')).map(n => P[n]);
  // axles from front to back; of four the first two steer, the second one less. A wheel turns about its own height above the street
  const zs = u.wheels.map(w => w.userData.p0.z), n = zs.length, turning = n > 6 ? 4 : 2, R = u.wheels[0].userData.p0.y, fixed = zs.slice(turning).reduce((a, z) => a + z, 0) / (n - turning); u.base = zs[0] - fixed; u.half = u.wheels[1].userData.p0.x; u.rear = zs[n - 1] - .75;
  u.roll = (metres, steer = 0) => { const a = (metres / R) % (2 * PI); u.wheels.forEach((w, i) => w.rotation.set(a, i >= turning ? 0 : i < 2 ? steer : Math.atan(Math.tan(steer) * (zs[i] - fixed) / u.base), 0, 'YXZ')); };
  u.fire = age => { P.box.rotation.x = -.5 - .05 * bump(age, 0, .06, .4); };
  u.muzzle = new THREE.Object3D(); u.muzzle.position.set(...u.at.muzzle); P.box.add(u.muzzle);
  u.breech = new THREE.Object3D(); u.breech.position.set(...u.at.breech); P.box.add(u.breech);
  // the rockets leave one tube after the other, and not two neighbours in a row
  const tubes = u.at.tubes, step = tubes && { 8: 3, 6: 5, 32: 13 }[tubes.length] || 1; let next = 0;
  /** Puts muzzle and breech at the next tube. */
  u.load = () => { if (!tubes) return; const [x, y, z] = tubes[next]; next = (next + step) % tubes.length; u.muzzle.position.set(x, y, z); u.breech.position.set(x, y, u.at.breech[2]); };
  return G;
}

/* ================= wick ================= */
// Thirty squads are fifteen hundred bones a frame. Three rebuilds every one of them from angles, whether it moved or not; these write the matrix themselves, and only when something moved.
const ONE = new THREE.Vector3(1, 1, 1), still = b => { b.matrixAutoUpdate = false; b.updateMatrix(); b.bent = 1e9; return b; }, moved = b => { b.updateMatrix(); };
/** Turn a leg about its joint, x axis only. It is a bone that still() has taken over; a change nobody can see is left out. */
export function bend(b, a) { if (Math.abs(a - b.bent) < 2e-4) return; b.bent = a; const e = b.matrix.elements, s = Math.sin(a), c = Math.cos(a); e[5] = e[10] = c; e[6] = s; e[9] = -s; b.matrixWorldNeedsUpdate = true; }
export function wick(team = TEAM.me, sys = ARSENALS[0]) {
  const id = named('wick', sys), G = stamp(proto(id, { team })), u = G.userData, P = u.parts; u.at = { waist: .92, neck: .44, kneel: .51, torch: [.1, -.24, 1.1], ...u.at }; for (const o of G.children) if (o.isBone) o.visible = false;      // bones are never drawn; this spares the renderer from looking at fifteen hundred of them in every pass
  const point = (p, on) => { const o = new THREE.Object3D(); o.position.set(...p); o.parent = on; return o; };      // not among the children: nobody works out where it is until somebody asks (updateWorldMatrix)
  u.soldiers = SQUAD.map((_, i) => ({ role: ROLES[i], root: P['m' + i], body: P[`m${i}body`], torso: P[`m${i}torso`], arms: P[`m${i}arms`], legs: ['L', 'R'].map(a => [still(P[`m${i}thigh${a}`]), still(P[`m${i}shin${a}`])]), kneels: !!SQUAD[i][2], muzzle: point(u.at.muzzle[i], P[`m${i}arms`]) }));
  // Some things are in a man's hands at one moment and on his back at another: the rocket man's launcher and rifle, the medic's rifle. All are drawn in the hands; hang(thing, k) carries them between the two (0 = hands, 1 = back).
  // Call it after the arms have been posed: what is in the hands follows them. In between it comes over the shoulder.
  const z = u.at.size, slung = (x, y, zz, side, up, sight = -1) => { const d = new THREE.Vector3(side, up, 0).normalize(), b = new THREE.Vector3(0, 0, sight); return { p: new THREE.Vector3(x, y - u.at.waist, zz).multiplyScalar(z), q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(b, d), b, d)) }; };
  const thing = (part, man, hop, s) => ({ b: still(P[part]), arms: P[`m${man}arms`], hop, s, k: -1 }), v = new THREE.Vector3(), w = new THREE.Quaternion(), show = x => Math.max(.001, ease(x));
  const gat = thing('gat', 0, .35, slung(-.6, 1.0, -.8, .8, .6)), rifle0 = thing('rifle', 0, -.35, slung(.42, .95, -.74, -.62, .78)), tube = thing('tube', 1, .2, slung(.1, 1.2, -.6, -.8, .6)), rifle1 = thing('rifle1', 1, -.35, slung(.36, .96, -.56, -.5, .86)), rifle3 = thing('rifle3', 3, -.4, slung(.55, .95, -.36, 0, 1, 1));      // the medic's stands upright beside his box, magazine to the back: the box is as wide as he is
  const hang = (o, k) => { const { b, arms, hop, s } = o; if (k >= 1 && o.k >= 1) return; o.k = k; v.copy(b.userData.p0).sub(arms.userData.p0).applyQuaternion(arms.quaternion).add(arms.position); w.copy(arms.quaternion); if (k > 0) { const h = Math.sin(k * PI) * z; v.lerp(s.p, k); v.y += .75 * h; v.x += hop * h; w.slerp(s.q, k); } b.matrix.compose(v, w, ONE); b.matrixWorldNeedsUpdate = true; };
  const size = b => { let was = -1; still(b); return k => { if (k !== was) { was = k; b.scale.setScalar(show(k)); moved(b); } }; }, belt = size(P.belt), stand = size(P.stand), round = size(P.round); still(P.barrels); still(P.sign);
  /** The gunner's gatling is in his hands all the time (at.held), its muzzle is where his rounds leave; deploy(k): 0 = as he walks, 1 = on its tripod with the belt out. A model without `held` (the retired ones) carries it on his back at 0 and fights with a rifle. spin: barrels, seconds */
  u.gatling = { muzzle: point(u.at.big, P.m0arms), eject: point(u.at.eject, P.m0arms), spin: t => { if (P.barrels.rotation.z !== t * 38) { P.barrels.rotation.z = t * 38; moved(P.barrels); } }, deploy: k => { hang(rifle0, ease(k * 2)); hang(gat, u.at.held ? 0 : 1 - ease((k - .25) / .75)); const up = Math.max(0, (k - .7) / .3); belt(up); stand(up); } };
  /** The same for the rocket man: 0 = launcher across his back, 1 = on his shoulder. loaded: the warhead stands out of the tube (0 = just fired). */
  u.launcher = { muzzle: point(u.at.tube, P.m1arms), breech: point(u.at.breech, P.m1arms), deploy: k => { hang(rifle1, ease(k * 2)); hang(tube, 1 - ease((k - .2) / .8)); }, load: round };
  u.stow = k => hang(rifle3, ease(k));                                                  // the medic needs both hands
  let arm = 0; u.gesture = k => { if (k !== arm) { arm = k; P.sign.rotation.set(-1.5 * k, 0, -.5 * k); moved(P.sign); } };                        // the operator's left forearm goes up, elbow bent: "with me"
  // the drone and the patch of light under it: src/game/drone.js flies them. For portraits it hangs still over his shoulder
  u.drone = P.drone;
  thinner(u, id, team);
  for (const m of [u.body, u.fx]) m.boundingSphere.set(v.set(0, 5, 0), 24);               // the drone and its light hang far from the men
  // state: 'aim' (those who kneel do) | 'stand' | 'walk' | 'gatling' (the ability: gun on its tripod, launcher on the shoulder); one: only this soldier index
  u.pose = (t, state = 'aim', one = -1) => u.soldiers.forEach((m, i) => {
    if (one >= 0 && one !== i) return; const all = state === 'gatling', kn = all || state === 'aim' && m.kneels, walk = state === 'walk', a = t * 7.5 + i * 1.9, s = Math.sin(a);
    m.body.position.y = (kn ? -u.at.kneel : walk ? .04 * Math.abs(s) : 0);
    m.legs.forEach(([th, sh], j) => { const q = j ? -1 : 1; if (kn) { bend(th, j ? .15 : -1.45); bend(sh, j ? 1.35 : 1.45); } else if (walk) { bend(th, -.62 * s * q); bend(sh, .75 * Math.max(0, Math.cos(a) * q)); } else { bend(th, j ? .2 : -.22); bend(sh, .1); } });
    m.torso.rotation.set(walk ? .2 : kn ? .1 : .13, walk ? .12 * s : 0, 0); m.arms.rotation.x = walk ? .22 : state === 'stand' ? .28 : kn ? -.07 : -.1;      // long barrels: any lower and they are in the ground
    if (all && !i) m.torso.rotation.x = .06;
    if (!i) { u.gatling.deploy(all ? 1 : 0); u.gatling.spin(all ? t : 0); } else if (i === 1) { u.launcher.deploy(all ? 1 : 0); u.launcher.load(1); } else if (i === 3) u.stow(0);
  });
  u.gesture(0); u.pose(0, 'aim'); return G;
}
/** The drone by itself, for the asset desk. */
export function drone(team = TEAM.me) { return stamp(proto('unit.drone', { team })); }

/* ================= owl ================= */
export function owl(team = TEAM.me, sys = ARSENALS[0]) {
  const id = named('owl', sys), G = stamp(proto(id, { team })), u = G.userData, P = u.parts; if (sys === 'cn') thinner(u, id, team);      // the other two have one mesh for all distances
  for (const n of ['podL', 'podR']) { u[n] = new THREE.Object3D(); u[n].position.set(...u.at[n]); P.body.add(u[n]); }
  u.rotors = [P.rotorL, P.rotorR]; u.spin = t => { P.rotorL.rotation.y = t * 24; P.rotorR.rotation.y = -t * 24; };
  // the group sits at flying height; tell it how far the street is below so its light pool lands there
  /** Searchlight: from the nose to a point `f` metres ahead and `h` below, `w` wide there. The pool straight below goes out; whoever aims it draws the one on the ground. */
  u.setLight = (f, h, w) => { P.ground.scale.setScalar(0.001); const a = f - 1.15, b = Math.max(0.5, h - 0.8); P.beam.rotation.x = -Math.atan2(a, b); P.beam.scale.set(w, Math.hypot(a, b), w); };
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

/** How far something `R` metres wide to each side has to step aside at x, z so that no house wall is nearer than R; in the middle of the street if it is narrower than that. */
function aside(x, z, R, out) {
  let px = x, pz = z; for (let k = 0; k < 14; k++) {
    let mx = 0, mz = 0; for (const b of L.buildings) { const ax = Math.max(b.x0 - px, 0, px - b.x1), az = Math.max(b.z0 - pz, 0, pz - b.z1); if (ax >= R || az >= R) continue; const d = Math.hypot(ax, az); if (d >= R) continue;
      if (d < .01) { const l = px - b.x0, r = b.x1 - px, t = pz - b.z0, u = b.z1 - pz, m = Math.min(l, r, t, u); if (m === l) mx -= m + 1; else if (m === r) mx += m + 1; else if (m === t) mz -= m + 1; else mz += m + 1; } else { mx += (px < b.x0 ? -ax : ax) / d * (R - d); mz += (pz < b.z0 ? -az : az) / d * (R - d); } }
    if (Math.hypot(mx, mz) < .05) break; px += mx * .6; pz += mz * .6; } out.x = px - x; out.z = pz - z;
}
/* The boss walks on planted hands and feet: each pose places the trunk, says where the four palms and soles are, and two-bone limbs reach for them.
   Set G.position and G.rotation.y before calling pose: from them it works out how far the rear lags behind in a turn, and it stands a little to the side
   of its place in the rules where that place is too close to a wall (the parts move, not the group; u.furnace and the like move with them). */
const POOL = look.time === 'day' ? .5 : 1;                          // in sunlight the glow on the ground is smaller
export function boss() {
  const G = stamp(proto('foe.boss')), u = G.userData, P = u.parts, Z = u.at.size, hot = MAT.boss.userData.glow, hot0 = new THREE.Color(u.at.fire), sin = Math.sin, cos = Math.cos, max = Math.max, min = Math.min;
  const spot = (p, on) => { const o = new THREE.Object3D(); o.position.set(...p); on.add(o); return o; }, V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), M = () => new THREE.Matrix4();
  let stage = 0; const lamps = Object.keys(P).filter(n => n.startsWith('lamps')).map(n => [+n[5], P[n]]);
  u.heat = k => { k *= 1 + .22 * stage; hot.copy(hot0).multiplyScalar(k); const f = max(.001, min(1.35, k)); P.floor.scale.set(f * POOL, 1, f * POOL); };      // furnace brightness, 0..1+ (one boss per match, so it is shared)
  u.setStage = n => { stage = n; for (const [b, o] of lamps) o.scale.setScalar(b < n ? .0001 : 1); };                                            // 0 whole, 1 and 2: a third of the lamp posts gone each time, and hotter
  u.muzzle = spot(u.at.muzzle, P.head); u.furnace = spot(u.at.furnace, P.chest);                                                                  // where the slag leaves; the middle of the fire
  /* limbs: rest lengths and the hinge of the elbow, in the space of the part they hang on */
  const limb = (hang, up, low, end) => { const S = P[up].userData.p0.clone(), a = P[low].userData.p0.clone(), b = P[end].userData.p0.clone(), h = V().crossVectors(a, b).normalize(), rest = Math.acos(min(1, max(-1, a.dot(b) / a.length() / b.length()))); return { hang: P[hang], up: P[up], low: P[low], end: P[end], S, a, b, h, la: a.length(), lb: b.length(), rest, at: V(), home: V() }; };
  const H = [limb('chest', 'armL', 'foreL', 'handL'), limb('chest', 'armR', 'foreR', 'handR')], F = [limb('hips', 'thighL', 'shinL', 'footL'), limb('hips', 'thighR', 'shinR', 'footR')], all = [...H, ...F];
  u.hands = [0, 1].map(i => spot([0, -1.5 * Z, 1.5 * Z], H[i].end)); u.feet = [0, 1].map(i => spot([0, -.95 * Z, .9 * Z], F[i].end));                                       // on the ground under each palm and sole
  const w0 = V(), w1 = V(), w2 = V(), q0 = Q(), q1 = Q(), q2 = Q(), m0 = M(), up1 = new THREE.Vector3(0, 1, 0);
  const chain = o => { m0.identity(); const l = []; for (let n = o; n && n !== P.root; n = n.parent) l.push(n); for (let i = l.length - 1; i >= 0; i--) { l[i].updateMatrix(); m0.multiply(l[i].matrix); } return m0; };
  G.updateMatrixWorld(true); for (const l of all) { chain(l.end); l.home.setFromMatrixPosition(m0); }
  /** Puts the wrist of a limb at l.at (group space) and keeps the palm level, turned by yaw. */
  function reach(l, yaw = 0, tilt = 0) {
    chain(l.hang); q2.setFromRotationMatrix(m0); m0.invert(); w0.copy(l.at).applyMatrix4(m0).sub(l.S); const d = min(l.la + l.lb - .05, max(Math.abs(l.la - l.lb) + .3, w0.length()));
    const bend = Math.acos(min(1, max(-1, (d * d - l.la * l.la - l.lb * l.lb) / (2 * l.la * l.lb)))) - l.rest; q1.setFromAxisAngle(l.h, bend); w1.copy(l.b).applyQuaternion(q1).add(l.a); l.up.quaternion.setFromUnitVectors(w1.normalize(), w2.copy(w0).normalize()); l.low.quaternion.copy(q1);
    q2.multiply(l.up.quaternion).multiply(q1).invert(); l.end.quaternion.copy(q2).multiply(q0.setFromAxisAngle(up1, yaw)); if (tilt) l.end.quaternion.multiply(q1.setFromAxisAngle(w1.set(1, 0, 0), tilt));
  }
  u.drawn = { x: 0, z: 0 };                                       // where the body is really drawn: at most 3 m from its place in the rules. Labels, light and smoke go here
  const want = { x: 0, z: 0 }, step = { x: 0, z: 0 }; let tail = 0, ox = 1e9, oz = 0;   // tail: which way the rear still points; step: metres moved away from walls
  function trailing() { const ry = G.rotation.y, ds = Math.hypot(G.position.x - ox, G.position.z - oz), wrap = a => a - 2 * PI * Math.floor(a / (2 * PI) + .5); ox = G.position.x; oz = G.position.z; aside(ox, oz, 9 * Z, want); const far = Math.hypot(want.x, want.z), cut = far > 3 ? 3 / far : 1; want.x *= cut; want.z *= cut; const near = ds > 8 ? 1 : 1 - Math.exp(-ds / 3), c = cos(ry), s = sin(ry); step.x += (want.x - step.x) * near; step.z += (want.z - step.z) * near; u.drawn.x = ox + step.x; u.drawn.z = oz + step.z; P.root.position.set(step.x * c - step.z * s, 0, step.x * s + step.z * c); if (ds > 8) tail = ry; else tail += wrap(ry - tail) * (1 - Math.exp(-ds / 7)); const b = wrap(ry - tail); if (Math.abs(b) > 1.1) tail = ry - Math.sign(b) * 1.1; return Math.sign(b) * min(Math.abs(b), 1.1); }
  const CYCLE = 2 * PI / 1.9, DUTY = .62, STRIDE = 2.35 * CYCLE * DUTY;  // 2.35 m/s: its speed in the rules, so what is planted stays where it is
  const swing = ph => { ph -= Math.floor(ph); if (ph < DUTY) return [STRIDE * (.5 - ph / DUTY), 0]; const x = (ph - DUTY) / (1 - DUTY); return [STRIDE * (ease(x) - .5), sin(PI * Math.pow(x, .8))]; };
  u.pose = (t, state = 'walk') => {
    reset(P); let heat = 1, jaw = .14 + .08 * sin(t * 2.3); const lag = trailing(), T = P.hips.position, sp = P.spine.rotation, ch = P.chest.rotation, hd = P.head.rotation, gone = [0, 0, 0, 0]; for (const l of all) l.at.copy(l.home);
    if (state === 'attack') state = 'strike';
    if (state === 'walk') {
      const a = t * 1.9, ph = (a - PI / 2) / (2 * PI), thud = Math.exp(-(((a - PI / 2) / PI) % 1 + 1) % 1 * 5), s = sin(a), c = cos(a);       // one hand comes down at a = PI/2, the other half a cycle later (cues.js sounds the footfall there)
      [[H[0], ph, 2.1], [H[1], ph + .5, 2.1], [F[1], ph - .06, 1.0], [F[0], ph + .44, 1.0]].forEach(([l, q, lift], i) => { const [z, y] = swing(q); l.at.z += z * Z; l.at.y += y * lift * Z; gone[i] = y; });
      T.y += (.22 * cos(2 * a - .6) - .38 * thud) * Z; T.x += .4 * s * Z; sp.set(.035 * sin(2 * a), .07 * c, .05 * s); ch.set(.03 * thud, .07 * c, .09 * s); hd.set(.12 * thud - .05, -.13 * c + .05 * sin(t * .7), -.06 * s);
      P.armL.position.y += .55 * gone[0] * Z; P.armR.position.y += .55 * gone[1] * Z;                                                                        // the shoulder over the lifted hand rides up
    } else {
      const rear = state === 'rear' ? ease(t / 1.6) : 0, q = state === 'strike' ? t % 3.2 : 0, up = state === 'strike' ? bump(q, 0, 1.3, 1.78) : rear, hit = state === 'strike' ? bump(q, 1.62, 1.78, 3.1) : 0;
      if (up || hit) {                                            // up on its hind legs, arms over the head; then all of it comes down
        const sway = sin(t * 1.4) * .03 * up; T.y += (.9 * up - .9 * hit) * Z; T.z += (4.2 * up + .8 * hit) * Z; P.hips.rotation.x = -.5 * up + .04 * hit; sp.set(-.5 * up + .06 * hit, 0, sway); ch.set(-.42 * up + .16 * hit, 0, sway); hd.x = .85 * up - .25 * hit; jaw = .3 + .5 * max(up, hit); heat = 1 + .55 * max(up, hit);
        const lash = state === 'rear' ? .1 * sin(t * 2.1) : 0; H.forEach((l, i) => { const s = i ? 1 : -1; l.at.lerp(w2.set(s * (4.6 + lash), 23 + (i ? lash : -lash) * 6, 5).multiplyScalar(Z), up); l.at.z += 2.2 * hit * Z; }); F.forEach(l => { l.at.z += 4.0 * up * Z; });
      }
      if (state === 'hurl') {                                     // scoops slag out of its own chest and throws it overarm; it leaves the hand at t = 1.0
        const dig = bump(t, 0, .45, .85), lift = bump(t, .5, .88, 1.05), go = bump(t, .9, 1.06, 1.9); sp.set(-.1 * lift + .08 * go, -.22 * lift + .3 * go, 0); ch.set(-.2 * lift + .14 * go, -.3 * lift + .34 * go, 0); hd.set(.1 - .2 * go, .3 * lift, 0); T.y += .5 * lift * Z; heat = 1 + .7 * max(dig, lift); jaw = .5 * go;
        const l = H[1]; l.at.lerp(w2.set(1.6, 6.8, 9.0).multiplyScalar(Z), dig).lerp(w2.set(6.5, 18, .5).multiplyScalar(Z), lift).lerp(w2.set(2.6, 11, 12).multiplyScalar(Z), go);
      }
      if (state === 'die') {                                      // the hands slide away, the chest hits the street, the fire goes out
        const s = bump(t, 0, .5, 1.3), k = ease((t - .7) / 1.1), roll = ease((t - 1.5) / 1.5), b = t > 1.75 ? Math.exp(-(t - 1.75) * 4) * sin((t - 1.75) * 13) * .25 : 0; T.y += (.6 * s - 4.2 * k + b) * Z; T.z += .8 * k * Z; P.hips.rotation.set(.0, 0, .1 * roll); sp.set(-.16 * s + .06 * k, .1 * roll, .08 * roll); ch.set(-.2 * s + .1 * k, .16 * roll, .12 * roll); hd.set(-.5 * s + .5 * k, .3 * roll, .25 * roll); jaw = .6 * k;
        const slip = [[-3.4, 1.2, 3.4], [2.8, 0, 4.6]]; H.forEach((l, i) => { l.at.x += slip[i][0] * k * Z; l.at.z += slip[i][2] * k * Z; }); F.forEach((l, i) => { l.at.x += (i ? 2.2 : -2.2) * k * Z; l.at.z -= 2.0 * k * Z; }); heat = (1 + .5 * s) * (1 - ease((t - .9) / 2.8));
      }
    }
    P.jaw.rotation.x = jaw; u.heat(heat);
    if (lag) {                                                    // the rear still points the old way: turn everything behind the chest about the group's origin
      const c = cos(-lag), s = sin(-lag), rot = v => { const x = v.x * c + v.z * s; v.z = v.z * c - v.x * s; v.x = x; }; rot(T); for (const l of F) rot(l.at); P.hips.rotation.y -= lag; sp.y += lag * .5; ch.y += lag * .5;
    }
    H.forEach((l, i) => reach(l, 0, .5 * (gone[i] ?? 0))); F.forEach((l, i) => reach(l, -lag, .35 * (gone[3 - i] ?? 0)));
  };
  u.setStage(0); u.pose(0); return G;
}

/* ================= barricade: outside is +z, w = road width ================= */
const STATES = { ok: 0, hurt: 1, broken: 2 };
/** nd：第八街区黄昏的那一版，隔离墩刷双道橙斜条（ART-321）。 */
export function barricade(w = 18, nd = false) {
  const G = new THREE.Group(), made = {}, u = G.userData; u.parts = {};
  u.setState = name => { const i = STATES[name]; made[name] ??= (() => { const g = prop(proto('prop.barricade', nd ? { w, st: i, nd: 1 } : { w, st: i })); G.add(g); return g; })(); for (const n in made) made[n].visible = n === name; u.state = name; u.body = made[name].userData.body; u.tris = made[name].userData.tris; u.fxTris = made[name].userData.fxTris; };
  u.setState('ok'); return G;
}

/* ================= one stretch of a heap across a street; st: 1 battered ================= */
export const roadblock = st => prop(proto('prop.roadblock', { st }));

/* ================= relay box ================= */
export function relay() {
  const G = prop(proto('prop.relay')), u = G.userData, P = u.parts; let lit = true;
  u.setLit = v => { lit = v; P.lit.scale.setScalar(v ? 1 : .0001); P.dark.scale.setScalar(v ? .0001 : 1); };
  u.tick = t => { if (!lit) P.dark.scale.setScalar(Math.max(.0001, ease((Math.sin(t * PI * 1.25) + .55) * 2))); };                                              // slow red blink, one every 1.6 s
  u.setLit(true); return G;
}

/* ================= respawn mark ================= */
export function respawnMark(r = 15.5, y = .2) {
  const G = stamp(proto('landmark.respawn', { r, y })); return G;
}
