// Every unit, elite, boss and street prop of the match. Models face +z, stand on y = 0, one unit = one metre.
// Each builder returns a THREE.Group; moving parts are in group.userData.parts (rest position in part.userData.p0 / r0).
import * as THREE from 'three';
import { rng } from '../builder.js';
import { Kit, MAT, FX, clock, rect, stamp } from './kit.js';

export const TEAM = { me: '#ff7a1a', mate: '#19c3e6', other: '#d9dde0' };
export const tickModels = t => { clock.value = t; };           // call once a frame: fire, sacs, rotor shimmer

// cold dark olive and gunmetal; only team colour, lamps and fire are allowed to be bright
const C = { olive: '#4c5446', olive2: '#3c433a', deep: '#262b28', gun: '#2b3033', steel: '#596063', black: '#0d0f10', rubber: '#121314', canvas: '#5b5342', glass: '#0c1419', warm: '#ffe2b0', lantern: '#ff9836', tail: '#ff2a16', amber: '#ffa11f', skin: '#a07a60', wood: '#4a3a2a' };
const S = [-1, 1], PI = Math.PI, cache = new Map();
const proto = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };
const ease = x => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); }, bump = (x, a, b, c) => ease((x - a) / (b - a)) * (1 - ease((x - b) / (c - b)));
const reset = parts => { for (const o of Object.values(parts)) { o.position.copy(o.userData.p0); o.rotation.copy(o.userData.r0); } };

/* ================= anvil: wide, low, turret set back, two long barrels ================= */
function makeAnvil(team) {
  const k = new Kit();
  k.shadow(0, 0, 3.1, 4.3, .8); k.throwLight(C.warm, .34, -1.55, 3.3, 2.6, 9); k.throwLight(C.warm, .34, 1.55, 3.3, 2.6, 9); k.pool(C.tail, .07, 0, -4.1, 2.6, 1.3);
  for (const s of S) {
    k.side('rubber', C.rubber, [[-3.15, .5], [-2.8, .08], [2.45, .08], [3.25, .62], [3.3, .95], [2.95, 1.2], [-3.05, 1.2], [-3.3, .9]], Math.min(s * 1.3, s * 2.06), Math.max(s * 1.3, s * 2.06), .05);
    for (const z of [2.7, -2.68]) { k.bone('link' + (z > 0 ? 'F' : 'R') + (s < 0 ? 'L' : 'R'), 'root', s * 1.68, .7, z); for (let i = 0; i < 7; i++) k.push(s * 1.68, .7, z, 0, i / 7 * PI * 2).cbox('dark', C.steel, 0, .53, 0, .8, .13, .2, 0).pop(); }
    k.on('root');
  }
  k.bone('hull', 'root', 0, .55, 0);
  for (const s of S) {
    // skirts: separate plates, one knocked loose
    [[-2.42, 1.5], [-.86, 1.5], [.7, 1.5], [2.22, 1.42]].forEach(([z, l], i) => { const off = s < 0 && i === 2; k.push(s * 2.2, off ? .5 : .42, z, 0, off ? .05 : 0, s * (off ? .2 : .07)).plan('paint', i % 2 ? C.olive2 : C.olive, rect(-.05, .05, -l / 2, l / 2), [[0, 0], [.8, 0], [.86, .02]]).pop(); });
    k.plan('paint', C.olive2, [[s * 1.25, -2.95], [s * 2.2, -2.95], [s * 2.2, 2.4], [s * 1.98, 2.86], [s * 1.25, 2.86]], [[1.18, 0], [1.27, 0], [1.3, .04]]);
    k.cbox('dark', C.gun, s * 1.68, 1.28, 2.62, .46, .3, .4, .06); k.cbox('glow', C.warm, s * 1.68, 1.36, 2.83, .3, .15, .04, 0); k.halo(C.warm, .7, s * 1.68, 1.43, 2.94, .5, .003); k.cbox('glow', C.tail, s * 1.85, 1.3, -2.94, .26, .1, .05, 0);
    k.cbox('paint', C.olive2, s * 1.8, 1.28, -2.1, .62, .3, 1.35, .05); // stowage bins
  }
  k.side('paint', [C.deep, C.olive, C.deep], [[-3.05, .45], [2.5, .45], [3.42, .98], [3.3, 1.16], [1.75, 1.62], [-2.7, 1.62], [-3.25, 1.35]], -1.32, 1.32, .1);
  k.cbox('paint', C.olive, 1.86, 1.28, .55, .5, .22, 1.5, .04);
  for (let i = -2; i <= 2; i++) k.push(i * .37, 1.42, 2.42, 0, .285).cbox('dark', C.gun, 0, 0, 0, .3, .12, .42, .03).pop();                                // spare track links on the glacis
  for (const s of S) k.push(s * .92, 1.06, 3.38, 0, 1.2).cbox('dark', C.steel, 0, -.05, 0, .14, .16, .22, 0).pop();
  k.push(-.72, 1.62, 1.28).lathe('paint', [C.deep, C.olive2], [[.34, 0], [.34, .08], [0, .1]], 9).pop();
  k.cbox('dark', C.black, .62, 1.6, 1.25, .95, .03, .62, 0); for (let i = 0; i < 4; i++) k.push(.62, 1.63, 1.02 + i * .155, 0, -.5).cbox('dark', C.steel, 0, 0, 0, .9, .02, .09, 0).pop();
  k.tube('dark', C.gun, [-1.5, 1.34, 2.5], [-1.62, 1.34, -1.4], .045, .045, 4);                                                                            // tow cable
  k.cbox('dark', C.black, 0, 1.45, -3.02, 1.9, .16, .3, 0);

  const tz = -.85; k.bone('turret', 'hull', 0, 1.62, tz);
  k.push(0, 0, tz);
  k.push(0, 1.58, 0).lathe('dark', C.black, [[1.35, 0], [1.35, .16]], 14).pop();
  const pl = [[-.72, 1.72], [-1.52, .62], [-1.6, -1.15], [-1.12, -1.85], [1.12, -1.85], [1.6, -1.15], [1.52, .62], [.72, 1.72]];
  k.plan('paint', [C.olive2, C.olive, C.olive], pl, [[1.7, .3], [1.98, 0], [2.38, .22], [2.44, .3]], { cap: C.olive });
  const roof = [[-.98, .82], [-1.2, .4], [-1.22, -1.0], [-.82, -1.5], [.82, -1.5], [1.22, -1.0], [1.2, .4], [.98, .82]]; k.plan('paint', team, roof, [[2.43, 0], [2.49, .03]]);                        // team colour: one clean plate
  k.plan('paint', C.olive2, [[-.8, .72], [.8, .72], [.5, 1.3], [-.5, 1.3]], [[2.42, 0], [2.56, .05]]);                                         // mantlet cover
  k.push(-.5, 2.44, -1.0).lathe('dark', [C.gun, C.olive2, C.deep], [[.36, 0], [.34, .18], [.25, .24], [0, .24]], 9).pop();
  k.cbox('paint', C.olive2, .0, 2.46, -.12, 2.1, .05, .1, 0);                                                                                                 // weld seam splitting the plate
  k.cbox('dark', C.gun, 1.16, 2.2, .42, .36, .42, .5, .05); k.push(1.16, 2.6, .5, 0, PI / 2 + .1).lathe('dark', [C.gun, C.steel], [[.13, -.2], [.17, .1], [.14, .13]], 7).pop(); k.push(1.16, 2.6, .5, 0, PI / 2 + .1).lathe('glow', C.warm, [[.14, .11], [0, .12]], 7).pop();   // searchlight
  for (const s of S) k.push(s * 1.55, 2.0, .35, -s * .55, 0, 0).cbox('dark', C.gun, 0, 0, 0, .2, .26, .5, .04).pop();                                       // smoke launchers
  k.cbox('dark', C.deep, 0, 1.92, -2.12, 2.0, .34, .5, .04); k.tube('cloth', C.canvas, [-.92, 2.36, -2.1], [.5, 2.36, -2.1], .2, .2, 7); k.cbox('cloth', C.olive2, .8, 2.24, -2.12, .4, .26, .42, .06); // bustle rack
  k.tube('dark', C.gun, [-1.2, 2.35, -1.55], [-1.36, 4.3, -2.1], .022, .01, 3);
  k.bone('gun', 'turret', 0, 2.04, 1.1); k.cbox('dark', C.gun, 0, 1.76, 1.55, 1.66, .56, .62, .1);
  for (const s of S) { k.bone(s < 0 ? 'barrelL' : 'barrelR', 'gun', s * .45, 2.05, 1.7); k.push(s * .45, 2.05, 1.75, 0, PI / 2).lathe('metal', [C.olive, C.olive, C.steel, C.steel, C.steel, C.gun, C.steel, C.black], [[.25, 0], [.23, 1.45], [.15, 1.5], [.13, 4.1], [.23, 4.14], [.23, 4.75], [.17, 4.8], [0, 4.7]], 7).pop(); }
  k.pop();
  return k.occlude(.2).done();
}
export function anvil(team = TEAM.me) {
  const G = stamp(proto('anvil' + team, () => makeAnvil(team))), u = G.userData, P = u.parts;
  u.muzzles = S.map(s => { const o = new THREE.Object3D(); o.position.set(0, 0, 4.9); (s < 0 ? P.barrelL : P.barrelR).add(o); return o; });
  u.fire = (side, age) => { const b = side ? P.barrelR : P.barrelL; b.position.z = b.userData.p0.z - .65 * bump(age, 0, .05, .5); P.turret.position.z = P.turret.userData.p0.z - .05 * bump(age, 0, .05, .3); };  // age: seconds since that barrel fired
  u.links = ['linkFL', 'linkRL', 'linkFR', 'linkRR'].map(n => P[n]); return G;
}

/* ================= rain: long thin six-wheeler, small cab, one raised box of tubes ================= */
function makeRain(team) {
  const k = new Kit();
  k.shadow(0, 0, 1.9, 5, .8); k.throwLight(C.warm, .32, -.8, 4.2, 2.1, 9); k.throwLight(C.warm, .32, .8, 4.2, 2.1, 9); k.pool(C.amber, .13, 0, -4.6, 2.6, 1.7);
  k.bone('hull', 'root', 0, .75, 0); k.cbox('dark', C.gun, 0, .8, -.2, .95, .3, 8, .04);
  // cab: short, forward-leaning
  k.side('paint', [C.deep, C.olive, C.deep], [[2.25, .82], [4.2, .82], [4.4, 1.2], [4.32, 1.72], [3.62, 2.5], [2.5, 2.58], [2.25, 2.4]], -1.16, 1.16, .1);
  k.loft('glass', C.glass, [[[-.98, 1.8, 4.28], [.98, 1.8, 4.28], [.86, 2.43, 3.71], [-.86, 2.43, 3.71]], [[-.98, 1.84, 4.32], [.98, 1.84, 4.32], [.86, 2.47, 3.75], [-.86, 2.47, 3.75]]]);
  for (const s of S) { k.plan('glass', C.glass, [[s * 1.1, 2.75], [s * 1.18, 2.75], [s * 1.18, 3.65], [s * 1.1, 3.65]], [[1.75, 0], [2.3, .0]]); k.cbox('dark', C.gun, s * 1.34, 1.85, 3.75, .16, .42, .1, 0);
    k.cbox('glow', C.warm, s * .82, 1.08, 4.4, .26, .16, .08, 0); k.halo(C.warm, .7, s * .82, 1.16, 4.52, .5, .003); k.cbox('dark', C.gun, s * 1.0, .62, 4.3, .42, .28, .42, .05); }
  k.cbox('dark', C.gun, 0, .7, 4.42, 2.2, .3, .2, .05); k.plan('paint', team, rect(-.8, .8, 2.62, 3.42, .1), [[2.52, 0], [2.6, .03]]); k.cbox('dark', C.deep, 0, 2.5, 2.44, 1.5, .14, .16, .03);
  // between cab and launcher: spare wheel lying flat, exhausts, tank, crate
  k.cbox('dark', C.deep, 0, 1.08, .55, 1.9, .14, 3.1, .03);
  k.push(-.32, 1.22, .95).lathe('rubber', [C.rubber, C.rubber, C.steel], [[.6, 0], [.6, .24], [.4, .33], [0, .24]], 11).pop();
  for (const s of S) k.tube('dark', C.gun, [s * .98, 1.1, 1.95], [s * .98, 2.75, 1.9], .1, .09, 6, true, C.black);
  k.push(-1.0, .72, .15, 0, PI / 2).lathe('metal', [C.olive2, C.gun], [[.32, 0], [.32, 1.7], [0, 1.72]], 9).pop(); k.push(-1.0, .72, .15, 0, PI / 2).lathe('metal', C.gun, [[0, 0], [.32, 0]], 9).pop();
  k.cbox('paint', C.olive2, 1.0, .72, 1.0, .52, .62, 1.6, .05); k.cbox('cloth', C.canvas, .72, 1.22, -.3, .55, .34, .8, .07); k.cbox('paint', C.olive, .78, 1.22, 1.25, .55, .3, .6, .05);
  for (const s of S) { k.plan('paint', C.olive2, [[s * .72, -3.75], [s * 1.36, -3.55], [s * 1.36, -.85], [s * .72, -.65]], [[1.3, 0], [1.38, 0], [1.42, .04]]); k.cbox('glow', C.tail, s * 1.08, 1.12, -4.12, .2, .1, .05, 0); k.push(s * 1.05, .3, -4.0, 0, 0, s * .12).cbox('dark', C.steel, 0, 0, 0, .16, 1.0, .18, 0).pop(); k.cbox('dark', C.gun, s * 1.12, .2, -4.0, .4, .1, .4, .03); }
  k.push(0, 1.05, -2.3).lathe('dark', [C.black, C.gun], [[.95, 0], [.95, .22], [.7, .3]], 12).pop();
  [3.05, -1.45, -2.95].forEach((z, i) => S.forEach(s => { k.bone('wheel' + i + (s < 0 ? 'L' : 'R'), 'root', s * 1.0, .63, z); const x = s * (i ? .82 : .95); k.push(x, .63, z, 0, 0, -s * PI / 2).lathe('rubber', [C.rubber, C.rubber, C.gun], [[.63, 0], [.63, .34], [.46, .42], [0, .34]], 10).cbox('dark', C.steel, 0, .34, 0, .16, .07, .8, 0).pop(); }));
  k.bone('launcher', 'hull', 0, 1.35, -2.3); k.cbox('dark', C.deep, 0, 1.32, -2.75, 1.5, .5, 1.5, .08); for (const s of S) k.side('dark', C.gun, [[-3.75, 1.4], [-2.2, 1.4], [-2.9, 2.3], [-3.6, 2.3]], Math.min(s * .8, s * .98), Math.max(s * .8, s * .98));
  for (const s of S) k.tube('metal', C.steel, [s * .55, 1.75, -2.25], [s * .55, 3.0, -1.35], .09, .07, 5);
  k.bone('box', 'launcher', 0, 1.8, -3.3);
  // the box is authored level and tipped up by its rest rotation
  const z0 = -4.05, z1 = -.35, w = 1.32, y0 = 1.55;
  k.side('paint', C.olive2, [[z0, y0], [z1 - .1, y0], [z1 - .1, y0 + 1.42], [z0, y0 + 1.42]], -w, w, .07);
  for (const s of S) k.cbox('paint', C.olive, s * (w + .02), y0 + .5, -2.6, .1, .4, 2.2, .03);
  k.plan('paint', team, rect(-1.08, 1.08, -3.75, -1.95, .16), [[y0 + 1.39, 0], [y0 + 1.45, .03]]);
  for (const s of S) k.cbox('dark', C.gun, s * .98, y0 + 1.4, -1.2, .12, .09, 1.1, .02);
  k.cbox('dark', C.black, 0, y0 + .1, z1 - .16, 2.42, 1.22, .1, 0);                                                                                          // dark face the tube mouths sit in
  k.cbox('dark', C.gun, 0, y0 - .06, z1 - .62, 2.78, 1.56, .2, .05);
  const tubes = []; [5, 4, 5].forEach((n, r) => { for (let i = 0; i < n; i++) tubes.push([(i - (n - 1) / 2) * .49, y0 + .29 + r * .42]); });
  for (const [x, y] of tubes) k.push(x, y, z1 - .1, 0, PI / 2).lathe('dark', [C.steel, C.black], [[.235, .1], [.175, .13], [0, -.02]], 6, { off: .5 }).pop();
  k.cbox('dark', C.black, 0, y0 + .12, z0 - .06, 2.2, 1.15, .1, 0); for (const s of S) { k.cbox('dark', C.gun, s * 1.05, y0 + 1.4, z0 + .16, .26, .07, .26, 0); k.push(s * 1.05, y0 + 1.46, z0 + .16).lathe('glow', C.amber, [[.1, 0], [.09, .13], [0, .17]], 6).pop(); k.halo(C.amber, .7, s * 1.05, y0 + 1.55, z0 + .16, .45, .003); }
  return k.occlude(.2).done(MAT.hard, { box: [-.5, 0, 0] });
}
export function rain(team = TEAM.me) {
  const G = stamp(proto('rain' + team, () => makeRain(team))), u = G.userData, P = u.parts;
  u.wheels = Object.keys(P).filter(n => n.startsWith('wheel')).map(n => P[n]);
  u.roll = (metres, steer = 0) => u.wheels.forEach((w, i) => w.rotation.set(metres / .63, i < 2 ? steer : 0, 0, 'YXZ'));
  u.fire = age => { P.box.rotation.x = -.5 - .05 * bump(age, 0, .06, .4); };
  u.muzzle = new THREE.Object3D(); u.muzzle.position.set(0, .45, 3.1); P.box.add(u.muzzle);
  u.breech = new THREE.Object3D(); u.breech.position.set(0, .45, -1.1); P.box.add(u.breech);
  return G;
}

/* ================= wick: six people, each carrying a small lantern on the back ================= */
export const SQUAD = [[-1.05, 1.5, 1], [1.15, 1.35, 1], [-2.2, .1, 0], [2.3, -.1, 0], [-.75, -1.25, 0], [1.0, -1.5, 0]];                                       // x, z, kneels when aiming
const SZ = 1.22;                                              // drawn a little over life size: they are the smallest unit on screen
function makeWick(team) {
  const k = new Kit();
  SQUAD.forEach(([X, Z], i) => {
    const lead = i === 4, n = 'm' + i; k.push(X, 0, Z, 0, 0, 0, SZ); k.bone(n, 'root', 0, 0, 0); k.shadow(0, 0, .85, .85, .6); k.pool(C.lantern, .13, 0, -.3, 1.7, 1.7); k.bone(n + 'body', n, 0, 0, 0);
    for (const s of S) { const a = s < 0 ? 'L' : 'R'; k.bone(n + 'thigh' + a, n + 'body', s * .13, .9, 0); k.loft('cloth', C.deep, [rect(s * .13 - .1, s * .13 + .1, -.12, .12), rect(s * .14 - .08, s * .14 + .08, -.09, .1)].map((r, j) => r.map(([x, z]) => [x, j ? .46 : .96, z])), { cap: false });
      k.bone(n + 'shin' + a, n + 'thigh' + a, s * .14, .48, 0); k.loft('cloth', C.deep, [rect(s * .14 - .08, s * .14 + .08, -.09, .09), rect(s * .15 - .06, s * .15 + .06, -.07, .07)].map((r, j) => r.map(([x, z]) => [x, j ? .1 : .5, z])), { cap: false }); k.cbox('rubber', C.black, s * .15, 0, .05, .15, .13, .32, 0); }
    k.bone(n + 'torso', n + 'body', 0, .92, 0);
    k.loft('cloth', C.olive2, [rect(-.19, .19, -.13, .13), rect(-.24, .24, -.15, .16)].map((r, j) => r.map(([x, z]) => [x, j ? 1.2 : .86, z])), { cap: false });
    k.plan('cloth', [C.olive2, team], rect(-.42, .42, -.33, .25, .15), [[.98, -.04], [1.28, .05], [1.53, .21]], { cap: C.olive2 });                      // short rain cape, high-visibility shoulders
    k.cbox('cloth', C.canvas, 0, .98, -.36, .42, .44, .24, .06);                                                                                               // pack
    k.push(0, 0, .02).lathe('dark', [C.skin, C.gun, C.olive2], [[.11, 1.5], [.21, 1.67], [.19, 1.82], [0, 1.91]], 6).pop();
    k.tube('dark', C.gun, [0, 1.36, -.4], [0, 1.78, -.5], .02, .02, 3);                                                                                        // lantern on a short hook, clear of the head
    k.cbox('glowS', C.lantern, 0, 1.58, -.56, .13, .17, .13, 0); k.cbox('dark', C.black, 0, 1.75, -.56, .16, .04, .16, 0); k.halo(C.lantern, 1.1, 0, 1.66, -.56, .36, .0045);
    if (lead) k.tube('dark', C.steel, [-.18, 1.4, -.42], [-.3, 3.0, -.6], .016, .01, 3);
    k.bone(n + 'arms', n + 'torso', 0, 1.36, .05);
    for (const s of S) { const h = s < 0 ? [-.02, 1.22, .62] : [.14, 1.18, .3], e = [s * .36, 1.1, .2]; k.tube('cloth', C.olive2, [s * .3, 1.4, .02], e, .09, .075, 4); k.tube('cloth', C.olive2, e, h, .075, .055, 4); }
    k.cbox('dark', C.gun, .1, 1.2, .42, .075, .13, .85, 0); k.tube('dark', C.black, [.1, 1.28, .8], [.1, 1.28, 1.3], .03, .025, 3);
    k.pop();
  });
  return k.occlude(.13, .8).done();
}
export function wick(team = TEAM.me) {
  const G = stamp(proto('wick' + team, () => makeWick(team))), u = G.userData, P = u.parts;
  u.soldiers = SQUAD.map((_, i) => ({ root: P['m' + i], body: P[`m${i}body`], torso: P[`m${i}torso`], arms: P[`m${i}arms`], legs: ['L', 'R'].map(a => [P[`m${i}thigh${a}`], P[`m${i}shin${a}`]]), kneels: !!SQUAD[i][2] }));
  // state: 'aim' (front pair kneel) | 'stand' | 'walk'; one: only this soldier index
  u.pose = (t, state = 'aim', one = -1) => u.soldiers.forEach((m, i) => {
    if (one >= 0 && one !== i) return; const kn = state === 'aim' && m.kneels, walk = state === 'walk', a = t * 7.5 + i * 1.9, s = Math.sin(a);
    m.body.position.y = (kn ? -.42 * SZ : walk ? .04 * Math.abs(s) : 0);
    m.legs.forEach(([th, sh], j) => { const q = j ? -1 : 1; if (kn) { th.rotation.x = j ? .15 : -1.45; sh.rotation.x = j ? 1.35 : 1.45; } else if (walk) { th.rotation.x = -.62 * s * q; sh.rotation.x = .75 * Math.max(0, Math.cos(a) * q); } else { th.rotation.x = j ? .2 : -.22; sh.rotation.x = .1; } });
    m.torso.rotation.set(walk ? .2 : kn ? .1 : .13, walk ? .12 * s : 0, 0); m.arms.rotation.x = walk ? .45 : state === 'stand' ? .5 : -.02;
  });
  u.pose(0, 'aim'); return G;
}

/* ================= owl: two big ducted rotors like a pair of eyes, needle tail ================= */
const DX = 2.6, DR = 2.2;                                     // duct offset and outer radius
function makeOwl(team) {
  const k = new Kit(); k.bone('ground', 'root', 0, 0, 0); k.shadow(0, 0, 4.4, 2.6, .5); k.pool('#fff0d0', .34, 0, 2.2, 4.4, 4.4);
  k.bone('body', 'root', 0, 0, 0);
  const sec = (z, w, lo, hi, c = .32) => { const h = hi - lo, m = lo + h * .5; return [[-w * .55, lo, z], [w * .55, lo, z], [w, m - h * c * .5, z], [w, m + h * c * .35, z], [w * .5, hi, z], [-w * .5, hi, z], [-w, m + h * c * .35, z], [-w, m - h * c * .5, z]]; };
  k.loft('paint', [C.olive2, C.olive, C.olive, C.olive2, C.olive2, C.gun], [sec(3.15, .16, -.42, -.12), sec(2.7, .42, -.62, .12), sec(1.5, .66, -.75, .66), sec(-.3, .74, -.7, .78), sec(-1.7, .5, -.42, .6), sec(-2.5, .2, 0, .42), sec(-6.4, .09, .22, .4)]);
  k.loft('glass', C.glass, [[[-.24, .12, 2.72], [.24, .12, 2.72], [.45, .24, 2.3], [.33, .72, 1.5], [-.33, .72, 1.5], [-.45, .24, 2.3]], [[-.18, .22, 2.6], [.18, .22, 2.6], [.36, .36, 2.2], [.25, .84, 1.42], [-.25, .84, 1.42], [-.36, .36, 2.2]]]);
  k.plan('paint', team, [[-.3, .95], [.3, .95], [.36, -.9], [.12, -1.9], [-.12, -1.9], [-.36, -.9]], [[.74, 0], [.84, .05]]);
  k.cbox('dark', C.black, 0, .83, .55, .36, .1, .5, .02);
  for (const s of S) {
    const at = s * DX;
    k.loft('paint', C.olive2, [[-.55, .1, -.25, .1], [.55, .1, .55, .1]].map((_, j) => { const x = j ? s * .95 : s * .5; return [[x, .05, .8 - j * .25], [x, .38, .6 - j * .2], [x, .38, -.75 + j * .2], [x, .05, -.9 + j * .25]]; }), { cap: false });
    // duct: dark barrel, pale outer skin, thin team-coloured lip
    k.push(at, 0, 0); k.bone(s < 0 ? 'ductL' : 'ductR', 'body', 0, 0, 0); k.lathe('paint', [C.olive2, C.olive, team, C.deep, C.black], [[DR - .14, -.34], [DR, .02], [DR - .05, .36], [DR - .27, .46], [DR - .36, .3], [DR - .3, -.34]], 22);
    for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + (s > 0 ? .5 : -.5) + PI / 2; k.tube('dark', C.gun, [0, -.12, 0], [Math.cos(a) * (DR - .3), -.12, Math.sin(a) * (DR - .3)], .06, .05, 4); }
    k.lathe('dark', [C.gun, C.gun], [[.26, -.3], [.3, .1]], 8); k.cbox('glow', s < 0 ? '#ff2414' : '#eaf2ff', s * (DR + .02), .02, 0, .1, .14, .24, 0); k.halo(s < 0 ? '#ff2414' : '#eaf2ff', .6, s * (DR + .1), .09, 0, .4, .003); k.pop();
    k.bone(s < 0 ? 'rotorL' : 'rotorR', s < 0 ? 'ductL' : 'ductR', at, .16, 0); k.push(at, .16, 0);
    for (let i = 0; i < 4; i++) { const a = i * PI / 2; k.push(0, 0, 0, a); k.loft('dark', C.gun, [[[.2, .09, -.1], [.2, .13, -.1], [.2, 0, .14], [.2, -.04, .14]], [[DR - .4, .05, -.17], [DR - .4, .08, -.17], [DR - .4, .0, .16], [DR - .4, -.03, .16]]]); k.pop(); }
    k.lathe('dark', [C.steel, team], [[.3, -.02], [.24, .2], [0, .3]], 8); k.decal(4, '#5c6b78', .10, 0, .1, 0, DR - .32, DR - .32); k.pop();
    k.on('body');
    k.push(s * .1, .3, -6.05, 0, 0, -s * .75).loft('paint', C.olive, [[[-.03, 0, .45], [.03, 0, .45], [.03, 0, -.4], [-.03, 0, -.4]], [[-.03, 1.25, -.25], [.03, 1.25, -.25], [.03, 1.25, -.75], [-.03, 1.25, -.75]]]).pop();
    k.push(s * .82, -.62, -.55, 0, PI / 2).lathe('dark', [C.gun, C.olive2, C.black], [[0, 0], [.2, .1], [.22, 1.5], [0, 1.45]], 7).pop();                      // rocket pods
  }
  k.cbox('dark', C.black, 0, -.86, 1.15, .4, .16, .4, 0); k.push(0, -.84, 1.15, 0, PI).lathe('glow', '#fff0d0', [[.17, 0], [.15, .08], [0, .1]], 8).pop();
  k.bone('gun', 'body', 0, -.62, 2.1); k.push(0, -.95, 2.1).lathe('dark', [C.black, C.gun, C.gun], [[0, 0], [.2, .04], [.26, .2], [.2, .36]], 8).pop(); for (const s of S) k.tube('metal', C.steel, [s * .09, -.8, 2.2], [s * .09, -.8, 3.9], .055, .045, 5, true, C.black);
  k.bone('beam', 'root', 0, -.8, 1.15); k.shaft('#fff0d0', .085, [0, -.8, 1.15], [0, -1.8, 1.15], .14, 1, 18);
  return k.occlude(.2).done();
}
export function owl(team = TEAM.me) {
  const G = stamp(proto('owl' + team, () => makeOwl(team))), u = G.userData, P = u.parts;
  u.rotors = [P.rotorL, P.rotorR]; u.spin = t => { P.rotorL.rotation.y = t * 24; P.rotorR.rotation.y = -t * 24; };
  // the group sits at flying height; tell it how far the street is below so its light pool lands there
  u.setAltitude = h => { P.ground.position.y = -h; P.beam.scale.set(3.4, h - .8, 3.4); }; u.setAltitude(12); u.fx.frustumCulled = false;                 // its light pool hangs far below the body
  u.lean = (pitch, roll) => { P.body.rotation.set(pitch, 0, roll); };
  u.muzzle = new THREE.Object3D(); u.muzzle.position.set(0, -.18, 1.9); P.gun.add(u.muzzle);
  return G;
}

/* ---------- foes ---------- */
const mix3 = (lo, hi, ny) => lo + (hi - lo) * Math.max(0, ny);                               // sacs are darker on top: the fluid settles
// shared walking rig: legs and arms swing about their pivots
function rig(G) {
  const u = G.userData, P = u.parts, leg = (a, hip, knee) => { P['thigh' + a].rotation.x += hip; P['shin' + a].rotation.x += knee; }, arm = (a, sh, el, out = 0) => { P['arm' + a].rotation.x += sh; P['fore' + a].rotation.x += el; P['arm' + a].rotation.z += (a === 'L' ? -1 : 1) * out; };
  return { P, leg, arm };
}

/* ================= brute: a pale hunched slab dragging two enormous forearms ================= */
function makeBrute() {
  const k = new Kit(), skin = '#a19e93', cloth = '#2c3038';
  k.shadow(0, .15, 1.7, 1.35, .78);
  k.bone('hips', 'root', 0, 1.02, -.2).bone('spine', 'hips', 0, 1.2, -.15).bone('head', 'spine', 0, 1.95, .5);
  for (const s of S) { const a = s < 0 ? 'L' : 'R', q = s < 0 ? 1 : 1.12; k.bone('arm' + a, 'spine', s * .8, 1.98, .15).bone('fore' + a, 'arm' + a, s * 1.12 * q, 1.2, .38).bone('thigh' + a, 'hips', s * .3, 1.0, -.2).bone('shin' + a, 'thigh' + a, s * .4, .55, -.02); }
  const pr = [['hips', [-.18, 1.02, -.24], [.18, 1.02, -.24], .3, .3], ['spine', [0, 1.2, -.1], [0, 1.5, .05], .4, .42, { sq: [1.15, 1, 1] }], ['spine', [-.36, 2.0, -.16], [.36, 2.02, -.16], .47, .47], ['spine', [0, 2.3, -.3], [0, 1.75, -.42], .3, .28], ['head', [0, 1.92, .5], [0, 1.88, .8], .26, .21], ['head', [0, 1.88, .92], [0, 1.72, 1.04], .2, .15, { k: .07 }]];
  for (const s of S) { const a = s < 0 ? 'L' : 'R', q = s < 0 ? 1 : 1.12;
    pr.push(['spine', [s * .3, 1.74, .3], [s * .5, 1.8, .24], .26, .26], ['spine', [s * .25, 2.28, .14], [s * .7, 2.18, .08], .22, .26], ['arm' + a, [s * .84, 2.05, .1], [s * .86, 2.02, .12], .37, .37], ['arm' + a, [s * .92, 1.75, .22], [s * 1.04, 1.4, .34], .26, .22], ['fore' + a, [s * 1.08 * q, 1.24, .38], [s * 1.14 * q, .92, .5], .2, .33 * q], ['fore' + a, [s * 1.14 * q, .92, .5], [s * 1.14 * q, .55, .62], .33 * q, .25 * q],
      ['fore' + a, [s * 1.12 * q, .38, .72], [s * 1.08 * q, .34, .82], .28 * q, .26 * q]); for (let i = 0; i < 3; i++) pr.push(['fore' + a, [s * (.9 + i * .2) * q, .32, .98], [s * (.9 + i * .2) * q, .16, .92], .13, .12, { k: .05 }]);
    pr.push(['thigh' + a, [s * .28, 1.0, -.22], [s * .42, .58, .02], .27, .19], ['shin' + a, [s * .42, .52, .0], [s * .44, .16, -.16], .18, .13], ['shin' + a, [s * .44, .1, -.14], [s * .5, .08, .22], .13, .11]); }
  k.sculpt(pr, { cell: .115, tris: 540, k: .1, soft: .06, paint: (p, n, b) => { const leg = /hips|thigh|shin/.test(b) && p.y > .26 && p.y < 1.25, hand = b.startsWith('fore') && p.y < .5; return [leg ? cloth : hand ? '#6f5a54' : p.z < -.3 && Math.abs(p.x) < .28 ? '#6f6964' : skin, leg ? [.8, 0, .04, 0] : [.42, 0, .09, 0]]; } });
  k.on('head'); for (const s of S) { k.cbox('eye', '#ff9a3c', s * .085, 1.915, 1.1, .04, .03, .04, 0); k.push(s * .07, 1.7, 1.17).lathe('bone', '#b5a88c', [[.03, 0], [0, .1]], 4).pop(); } k.cbox('hide', '#140b0c', 0, 1.68, 1.1, .24, .07, .1, 0);
  return k.done(MAT.brute);
}
export function brute() {
  const G = stamp(proto('brute', makeBrute)), u = G.userData, { P, leg, arm } = rig(G);
  u.pose = (t, state = 'walk') => { reset(P);
    if (state === 'walk') { const a = t * 4.2, s = Math.sin(a), c = Math.cos(a); leg('L', -.5 * s, .55 * Math.max(0, c)); leg('R', .5 * s, .55 * Math.max(0, -c)); arm('L', .42 * s, -.12 - .15 * c); arm('R', -.42 * s, -.12 + .15 * c); P.hips.position.y += .05 * Math.abs(c) - .03; P.spine.rotation.set(.06 + .04 * Math.cos(2 * a), .14 * s, .07 * s); P.head.rotation.set(-.08, -.12 * s, 0); }
    if (state === 'attack') { const q = t % 1.3, up = bump(q, 0, .5, .68), hit = bump(q, .6, .7, 1.25); P.spine.rotation.x = -.45 * up + .4 * hit; arm('L', -2.5 * up - .55 * hit, -.5 * up, .15 * up); arm('R', -2.5 * up - .55 * hit, -.5 * up, .15 * up); P.head.rotation.x = -.3 * hit; leg('L', -.25, .3); leg('R', .3, .15); }
    if (state === 'die') { const q = ease(t / .9); P.hips.position.y -= .58 * q; P.hips.rotation.x = 1.25 * q; P.hips.position.z += .4 * q; leg('L', .2 * q, .5 * q); leg('R', -.1 * q, .2 * q); arm('L', -1.1 * q, -.2 * q, .5 * q); arm('R', -.4 * q, .2 * q, .7 * q); P.head.rotation.set(-.4 * q, .5 * q, 0); } };
  u.pose(0); return G;
}

/* ================= spitter: stick limbs hung on glowing sacs, the only green thing in the game ================= */
function makeSpitter() {
  const k = new Kit(), skin = '#6e5f62', sacs = [[.03, 1.4, .2, .3], [-.13, 1.18, .24, .27], [.16, 1.1, .2, .22], [-.02, 1.0, .3, .17], [0, 2.02, .27, .2], [.06, 1.9, .3, .17], [-.17, 1.86, -.2, .17], [.16, 1.64, -.24, .14]];
  k.shadow(0, 0, .95, .85, .6); k.pool('#6cff10', .07, 0, .4, 2.3, 2.3);
  k.bone('hips', 'root', 0, 1.04, 0).bone('spine', 'hips', 0, 1.1, -.05).bone('head', 'spine', 0, 1.95, -.02);
  const pr = [['hips', [-.1, 1.02, -.05], [.1, 1.02, -.05], .13, .13], ['spine', [0, 1.1, -.08], [0, 1.85, -.12], .13, .15], ['spine', [-.3, 1.84, -.08], [.3, 1.84, -.08], .1, .1], ['head', [0, 1.95, -.05], [0, 2.3, .06], .09, .1, { k: .06 }], ['head', [0, 2.36, .06], [0, 2.4, .26], .13, .09, { k: .05 }], ['head', [0, 2.26, .12], [0, 2.24, .3], .07, .055, { k: .03 }]];
  sacs.forEach(([x, y, z, r], i) => pr.push([i === 4 || i === 5 ? 'head' : 'spine', [x, y, z], [x, y - r * .25, z], r, r * 1.05, { k: .07 }]));
  k.sculpt(pr, { cell: .075, tris: 350, k: .09, soft: .06, paint: (p, n) => { let g = 0; for (const [x, y, z, r] of sacs) { const d = Math.hypot(p.x - x, p.y - y + r * .12, p.z - z) / r; g = Math.max(g, 1 - Math.abs(d - 1) * 3.2); } g = Math.max(0, g) * mix3(.95, .5, n.y); return [g > .35 ? '#2f3018' : skin, [g > .35 ? .2 : .48, 0, .06, Math.min(.72, g)]]; } });
  const T = (part, a, b, r0, r1) => { k.on(part); k.tube('hide', skin, a, b, r0, r1, 5); };
  for (const s of S) { const a = s < 0 ? 'L' : 'R'; k.bone('arm' + a, 'spine', s * .34, 1.84, -.08); k.bone('fore' + a, 'arm' + a, s * .56, 1.34, .0); T('arm' + a, [s * .32, 1.86, -.08], [s * .57, 1.32, .0], .085, .055); T('fore' + a, [s * .56, 1.38, -.02], [s * .64, .78, .3], .062, .042); k.tube('hide', '#3a3032', [s * .64, .82, .28], [s * .66, .5, .46], .07, .01, 4);
    k.bone('thigh' + a, 'hips', s * .12, 1.04, -.04); k.bone('shin' + a, 'thigh' + a, s * .22, .56, .12); T('thigh' + a, [s * .11, 1.06, -.05], [s * .22, .52, .13], .1, .065); T('shin' + a, [s * .22, .58, .12], [s * .22, .06, -.08], .068, .045); k.cbox('hide', '#3a3032', s * .2, 0, .04, .12, .08, .3, 0); }
  k.on('head'); for (const s of S) k.cbox('eye', '#ffb45a', s * .06, 2.42, .33, .035, .03, .03, 0);
  k.on('spine'); k.halo('#6cff10', .13, 0, 1.5, .3, 1.0, .006);
  return k.done(MAT.spitter);
}
export function spitter() {
  const G = stamp(proto('spitter', makeSpitter)), u = G.userData, { P, leg, arm } = rig(G);
  u.muzzle = new THREE.Object3D(); u.muzzle.position.set(0, .5, .3); P.head.add(u.muzzle);
  u.pose = (t, state = 'walk') => { reset(P);
    if (state === 'walk') { const a = t * 5, s = Math.sin(a), c = Math.cos(a); leg('L', -.6 * s, .8 * Math.max(0, c)); leg('R', .6 * s, .8 * Math.max(0, -c)); arm('L', .35 * s - .2, -.3); arm('R', -.35 * s - .2, -.3); P.hips.position.y += .04 * Math.abs(c); P.spine.rotation.set(-.12, .16 * s, .08 * c); P.head.rotation.set(.1, 0, .1 * s); }
    if (state === 'attack') { const q = t % 1.5, up = bump(q, 0, .7, .85), hit = bump(q, .78, .88, 1.4); P.spine.rotation.x = -.45 * up + .5 * hit; P.head.rotation.x = -.5 * up + .35 * hit; P.spine.scale.setScalar(1 + .12 * up); arm('L', .5 * up - .9 * hit, -.4, .7 * up); arm('R', .5 * up - .9 * hit, -.4, .7 * up); leg('L', -.35, .4); leg('R', .3, .2); } else P.spine.scale.setScalar(1);
    if (state === 'die') { const q = ease(t / .8); P.hips.position.y -= .78 * q; P.hips.rotation.x = -1.4 * q; leg('L', -.3 * q, .8 * q); leg('R', .15 * q, .2 * q); arm('L', -.6 * q, 0, .9 * q); arm('R', .1 * q, 0, .7 * q); P.head.rotation.x = -.3 * q; P.spine.scale.setScalar(1 - .22 * q); } };
  u.pose(0); return G;
}

/* ================= the lamp eater: a black hill on four limbs, dead street lamps in its back, a furnace for a chest ================= */
function makeBoss() {
  const k = new Kit(), R = rng(11), hide = '#1d1c1f', hide2 = '#2b2a2d';
  k.shadow(0, -.3, 5.4, 6, .85); k.bone('floor', 'root', 0, 0, 6); k.pool('#ff5a14', .55, 0, 6, 5.4, 5.4);
  k.bone('hips', 'root', 0, 3.2, -3).bone('spine', 'hips', 0, 3.4, -2.6).bone('chest', 'spine', 0, 4.4, -.8).bone('head', 'chest', 0, 6.4, 1.3).bone('jaw', 'head', 0, 6.05, 2.1);
  for (const s of S) { const a = s < 0 ? 'L' : 'R'; k.bone('arm' + a, 'chest', s * 2.5, 5.6, 1.0).bone('fore' + a, 'arm' + a, s * 3.6, 3.1, 2.0).bone('hand' + a, 'fore' + a, s * 3.8, 1.0, 3.0).bone('thigh' + a, 'hips', s * 1.6, 3.1, -3).bone('shin' + a, 'thigh' + a, s * 2.4, 1.6, -2.2); }
  const pr = [['hips', [-.9, 3.3, -3.3], [.9, 3.3, -3.3], 1.45, 1.45], ['spine', [0, 3.9, -2.6], [0, 4.9, -1.2], 1.7, 2.1, { sq: [1.3, 1, 1] }], ['chest', [0, 4.9, -.4], [0, 4.5, 1.9], 2.1, 1.75, { sq: [1.25, 1, 1] }], ['chest', [-1.1, 6.2, -1.1], [1.2, 6.5, -.5], 1.85, 1.7],
    ['head', [0, 6.5, .8], [0, 6.75, 1.9], 1.1, .8], ['head', [0, 6.75, 2.1], [0, 6.35, 3.2], .76, .42, { k: .3 }], ['jaw', [0, 5.95, 2.3], [0, 5.55, 3.15], .42, .26, { k: .15 }]];
  for (const s of S) { const a = s < 0 ? 'L' : 'R', q = s < 0 ? 1.08 : 1;
    pr.push(['arm' + a, [s * 2.5, 5.85, .6], [s * 3.5, 3.3, 1.9], 1.4 * q, .95 * q], ['fore' + a, [s * 3.6, 3.1, 2.0], [s * 3.8, 1.3, 2.9], .92 * q, 1.12 * q], ['hand' + a, [s * 3.8, .8, 3.0], [s * 3.7, .6, 4.1], .95 * q, .62 * q],
      ['thigh' + a, [s * 1.6, 3.1, -3], [s * 2.4, 1.7, -2.2], 1.2, .8], ['shin' + a, [s * 2.4, 1.6, -2.2], [s * 2.3, .55, -3.0], .75, .55], ['shin' + a, [s * 2.3, .45, -3.0], [s * 2.45, .38, -1.9], .5, .42]); }
  // the wound runs from under the jaw down the front of the barrel chest and faces up and forward, so it is seen from the game camera
  const cut = [[[0, 6.05, 2.5], [0, 5.0, 3.35], .5, .85], [[0, 5.0, 3.35], [0, 3.1, 3.7], .85, .4]];
  k.sculpt(pr, { cell: .27, tris: 2050, k: .5, ck: .3, cut, lump: .16, lumpF: 1.35, soft: .3, paint: (p, n, b, d) => { const limb = /arm|fore|hand|hips|thigh|shin/.test(b), g = Math.max(0, 1 - Math.max(0, d) / (b === 'chest' ? 1.5 : .8)); return limb ? [n.y > .5 ? hide2 : hide, [.46, 0, .16, 0]] : [n.y > .5 && d > 1 ? hide2 : hide, [.34, 0, .16, g > .85 ? 1 : g * .5]]; } });
  // ribs down the opening, like the bars of a grate; one has snapped
  k.on('chest'); [-.78, -.27, .24, .74].forEach((x, i) => { const A = [x * .8, 5.85, 3.0], B = [x * 1.12, 4.75, 3.86 - Math.abs(x) * .3], D = [x * .95, 3.25, 3.5 - Math.abs(x) * .2]; k.tube('bone', '#17100f', A, B, .15, .12, 4); if (i === 2) k.tube('bone', '#17100f', D, [x * 1.5, 3.95, 4.05], .13, .03, 4); else k.tube('bone', '#17100f', B, D, .12, .15, 4); });
  k.on('head'); for (const s of S) for (let i = 0; i < 2; i++) k.push(s * (.16 + i * .08), 6.1, 3.35 - i * .4, 0, PI).lathe('bone', '#6d6152', [[.08, 0], [0, .34]], 4).pop();
  k.on('jaw'); for (const s of S) for (let i = 0; i < 2; i++) k.push(s * (.14 + i * .08), 5.72, 3.2 - i * .4).lathe('bone', '#6d6152', [[.07, 0], [0, .34]], 4).pop();
  // street lamps it has pulled up and stuck into itself: pole, bent arm, dead head
  const L = [['chest', -.9, 7.0, -.9, -.35, -.5, 4.6], ['chest', .8, 7.1, -.7, .3, -.35, 5.2], ['chest', 0, 7.2, -.1, -.05, .1, 4.2], ['chest', 1.6, 6.8, .1, .6, .05, 3.9], ['chest', -1.7, 6.8, .2, -.62, .1, 4.4], ['chest', -.2, 6.5, -1.9, -.1, -.9, 4.3], ['chest', 1.2, 6.3, -1.7, .45, -.85, 3.8], ['chest', -1.4, 6.2, -1.6, -.6, -.75, 3.6],
    ['armL', -2.8, 6.8, .7, -.95, .1, 3.7], ['armR', 2.8, 6.8, .6, .9, .2, 4.1], ['armR', 3.2, 6.4, 1.2, 1.15, .55, 2.9], ['spine', .4, 5.4, -3.0, .2, -1.05, 3.4], ['spine', -.7, 5.2, -3.0, -.35, -1.2, 3.0]];
  L.forEach(([b, x, y, z, lx, lz, len], i) => { k.on(b); const tip = [x + lx * len * .62, y + len * .86, z + lz * len * .62], base = [x - lx * .9, y - 1.1, z - lz * .9], a = R() * 6.28, r = 1.15 + R() * .5, end = [tip[0] + Math.cos(a) * r, tip[1] + (i % 3 ? .15 : -.7), tip[2] + Math.sin(a) * r];
    k.tube('dark', i % 4 ? '#3b4043' : '#4d4038', base, tip, .15, .1, 4); k.tube('dark', '#3b4043', tip, end, .09, .07, 4);
    k.push(...end, -a + PI / 2, 0, 0).cbox('dark', '#30363a', 0, -.12, .35, .5, .22, 1.15, 0).pop(); });
  for (const [a, b, c] of [[[-2.6, 9.3, .4], [-1.6, 7.6, -.2], [-.2, 10.4, 0]], [[1.6, 10.6, -1.6], [2.2, 8.0, -1.0], [4.6, 9.4, 1.0]]]) { k.on('chest'); const q = u => a.map((v, i) => v * (1 - u) ** 2 + 2 * b[i] * u * (1 - u) + c[i] * u * u); for (let i = 0; i < 4; i++) k.tube('dark', '#101214', q(i / 4), q((i + 1) / 4), .05, .05, 3); }                                    // torn cables
  return k.done(MAT.boss);
}
export function boss() {
  const G = stamp(proto('boss', makeBoss)), u = G.userData, { P, leg, arm } = rig(G), hot = MAT.boss.userData.glow, hot0 = new THREE.Color('#ff5a14');
  u.heat = k => { hot.copy(hot0).multiplyScalar(k); const f = Math.max(.001, Math.min(1.25, k)); P.floor.scale.set(f, 1, f); };          // furnace brightness, 0..1+ (one boss per match, so it is shared)
  u.muzzle = new THREE.Object3D(); u.muzzle.position.set(0, -.5, 2.1); P.head.add(u.muzzle);                                                                  // where the fire comes from
  u.pose = (t, state = 'walk') => { reset(P); u.heat(state === 'die' ? 1 - ease((t - .5) / 2.5) : 1);
    if (state === 'walk') { const a = t * 1.9, s = Math.sin(a), c = Math.cos(a); arm('L', -.3 * s, -.3 * Math.max(0, c)); arm('R', .3 * s, -.3 * Math.max(0, -c)); P.handL.rotation.x = .3 * s; P.handR.rotation.x = -.3 * s; leg('R', -.32 * s, .4 * Math.max(0, c)); leg('L', .32 * s, .4 * Math.max(0, -c)); P.hips.position.y += .12 * Math.cos(2 * a); P.spine.rotation.set(.02 * Math.sin(2 * a), .05 * s, .05 * c); P.chest.rotation.set(0, .05 * s, -.04 * c); P.head.rotation.set(.05 * Math.cos(2 * a), -.12 * s, 0); P.jaw.rotation.x = .12 + .08 * Math.sin(t * 2.3); }
    if (state === 'attack') { const q = t % 3.2, up = bump(q, 0, 1.3, 1.75), hit = bump(q, 1.6, 1.8, 3); P.spine.rotation.x = -.5 * up + .12 * hit; P.chest.rotation.x = -.14 * up + .1 * hit; P.hips.position.y += .7 * up - .3 * hit; P.hips.position.z += 1.0 * up; P.head.rotation.x = .35 * up; P.jaw.rotation.x = .5 * up + .25 * hit; arm('L', -1.6 * up + .1 * hit, -.6 * up, .3 * up); arm('R', -1.6 * up + .1 * hit, -.6 * up, .3 * up); leg('L', -.25 * up, .3 * up); leg('R', -.1 * up, .15 * up); u.heat(1 + .8 * up); }
    if (state === 'die') { const q = ease(t / 1.6), w = ease((t - .7) / 1.6); P.hips.position.y -= 1.9 * w; P.spine.rotation.x = .3 * q; P.chest.rotation.set(.22 * q, 0, .16 * w); arm('L', -.75 * q, .7 * q, .45 * w); arm('R', .55 * q, -.9 * q, .3 * w); P.head.rotation.set(.35 * q, .3 * w, 0); P.jaw.rotation.x = .5 * q; leg('L', -.9 * w, 1.3 * w); leg('R', -.7 * w, 1.1 * w); } };
  u.pose(0); return G;
}

/* ================= barricade: outside is +z, w = road width ================= */
const FLOOD = '#e4eeff';
function makeBarricade(w, st) {
  const k = new Kit(), R = rng(71), h = w / 2, gap = st === 2 ? w * .24 : st === 1 ? 1.5 : 0, gx = st === 1 ? -w * .1 : 0, open = (x, r = .5) => gap && Math.abs(x - gx) < gap + r - .5;
  const sand = ['#6a5f49', '#5b5140', '#72664e'], bag = (x, y, z, ry = 0, rx = 0) => k.scaled(x, y, z, .92, .95, .56, q => q.lathe('cloth', R.pick(sand), [[.44, 0], [.5, .12], [.38, .27], [0, .31]], 6), ry + R.range(-.1, .1), rx);
  // concrete blocks: the front line
  const jersey = (x, z, ry, rx, rz, y = 0) => { k.push(x, y, z, ry, rx, rz).side('conc', '#6e6e69', [[-.36, 0], [.36, 0], [.34, .22], [.15, .42], [.11, 1.0], [-.11, 1.0], [-.15, .42], [-.34, .22]], -1.15, 1.15, .03); k.cbox('paint', '#a34a20', 0, .62, .13, .5, .16, .05, 0); k.cbox('paint', '#8d8a80', .5, .62, .13, .5, .16, .05, 0); k.cbox('paint', '#8d8a80', -.5, .62, .13, .5, .16, .05, 0); k.pop(); };
  const n = Math.floor(w / 2.55); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 2.55, off = open(x, 1.2); if (st === 2 && off) { if (i % 2) jersey(x * 1.1, -1.6 - R() * 1.5, R.range(-1, 1), PI / 2 * .98, 0, .35); continue; } if (st === 1 && off) { jersey(x + .2, .1, .75, .25, 0); continue; } jersey(x, 1.25, st ? R.range(-.16, .16) : R.range(-.03, .03), 0, 0); }
  // sandbags behind, higher at the ends, a firing notch in the middle
  for (let r = 0; r < 4; r++) for (let x = -h + .6 + (r % 2) * .42; x < h - .4; x += .86) { const top = Math.abs(x) > h * .52 ? 4 : Math.abs(x) > h * .2 ? 3 : 2; if (r >= top || (x > h * .22 && x < h * .22 + 4.6)) continue; if (open(x, r * .5)) { if (st === 1 ? R() < .5 : R() < .35) bag(x + R.range(-1, 1), 0, R.range(-2.6, 2.4), R() * 3); continue; } if (st === 1 && r === top - 1 && R() < .45) continue; bag(x, r * .27, .1 + R.range(-.05, .05)); if (r === 0) bag(x + .3, 0, -.5); }
  // a dead car shoved in sideways
  const cx = h * .22 + 2.35 + (st === 2 ? 1.6 : 0); k.push(cx, 0, st === 2 ? -1.3 : -.1, PI / 2 + (st ? .3 : .06) + (st === 2 ? .6 : 0), st === 1 ? .06 : 0, st ? -.12 : 0);
  k.side('paint', ['#30353a', '#4d5a62', '#30353a'], [[-2.15, .38], [2.1, .38], [2.2, .7], [2.05, .95], [.95, 1.06], [-1.75, 1.08], [-2.2, .95]], -.92, .92, .08); k.plan('glass', C.glass, rect(-.8, .8, -1.6, .85), [[1.05, 0], [1.42, .2]]); k.plan('paint', '#4d5a62', rect(-.62, .62, -1.42, .5, .1), [[1.4, 0], [1.5, .04]]); k.cbox('dark', '#5a3322', 0, 1.0, 1.45, 1.3, .06, .9, 0);
  for (const s of S) for (const z of [-1.35, 1.35]) k.push(s * .7, .33, z, 0, 0, -s * PI / 2).lathe('rubber', [C.rubber, C.steel], [[.34, .0], [.34, .22], [0, .2]], 8).pop(); for (const s of S) { k.cbox('dark', C.steel, s * .68, .62, 2.12, .34, .16, .08, 0); k.cbox('dark', '#4a1410', s * .72, .68, -2.14, .3, .14, .08, 0); } k.pop();
  // steel crosses out in front
  for (const x of [-h * .62, -h * .02, h * .6]) { if (st === 2 && Math.abs(x) < h * .3) continue; const j = st ? R.range(-.8, .8) : 0; k.push(x + j, .62, 3.1 + j * .4, R.range(0, 1.5), st ? R.range(-.5, .5) : 0); for (const [a, b] of [[[-.7, -.6, -.4], [.7, .6, .4]], [[.7, -.6, -.4], [-.7, .6, .4]], [[0, -.5, .8], [0, .6, -.8]]]) k.tube('metal', '#54483f', a, b, .09, .09, 4, true); k.pop(); }
  // barbed wire: a loose coil along the concrete
  for (let x0 = -h + .4; x0 < h - .5; x0 += .28 * .5) { if (open(x0, .9)) continue; const f = q => { const a = q / .75 * PI * 2, sag = st ? .15 * Math.sin(q * 2) : 0; return [q + .1 * Math.sin(a * 2), 1.34 + sag + Math.cos(a) * .36, 1.3 + Math.sin(a) * .36]; }, a = f(x0), b = f(x0 + .14), r = .016; const A = a.map((v, i) => new THREE.Vector3(...a)), t = [new THREE.Vector3(...a), new THREE.Vector3(...b), new THREE.Vector3(b[0], b[1] + r, b[2] + r), new THREE.Vector3(a[0], a[1] + r, a[2] + r)]; k.emit('metal', [[t[0], t[1], t[2], '#8b9498'], [t[0], t[2], t[3], '#8b9498'], [t[0], t[2], t[1], '#8b9498'], [t[0], t[3], t[2], '#8b9498']]); }
  // drums
  if (st < 2) for (const [x, z] of [[-h * .36, -1.35], [-h * .36 + .75, -1.5]]) k.push(x, st ? .3 : 0, z, .4, st && x < -h * .33 ? PI / 2 : 0).lathe('metal', ['#5a3a2a', '#6b4530', '#5a3a2a', '#2a2422'], [[.3, 0], [.3, .42], [.32, .45], [.3, .88], [0, .86]], 9).pop();
  // two floodlight masts
  for (const s of S) { const dead = st === 2 || (st === 1 && s < 0), lean = st === 2 ? (s < 0 ? 1.35 : .5) : st === 1 && s < 0 ? .22 : 0; k.push(s * (h - .1), 0, -.55, 0, st === 2 && s < 0 ? -lean : 0, st === 2 && s < 0 ? 0 : s * lean);
    k.cbox('conc', '#5c5b57', 0, 0, 0, .7, .3, .7, .05); k.tube('dark', C.gun, [0, .3, 0], [0, 5.5, 0], .1, .075, 6); k.cbox('dark', C.gun, 0, 5.4, 0, 1.5, .1, .1, 0);
    for (const q of S) { k.push(q * .45, 5.45, .06, 0, .5).cbox('dark', C.gun, 0, 0, 0, .66, .46, .24, .05); k.cbox(dead ? 'glass' : 'glow', dead ? C.glass : FLOOD, 0, .05, .13, .54, .34, .03, 0); k.pop(); }
    if (!dead) { k.halo(FLOOD, .8, 0, 5.65, .35, 1.3, .007); k.shaft(FLOOD, .07, [0, 5.6, .3], [-s * w * .16, .2, 17], .5, 5, 16); } k.pop(); if (!dead) k.throwLight(FLOOD, .13, s * h * .6, 3, h * .75, 24); }
  k.shadow(0, .4, h + .6, 2.4, st === 2 ? .3 : .55);
  if (st === 2) for (let i = 0; i < 26; i++) { const x = R.range(-h * .8, h * .8); k.push(x, 0, R.range(-3, 3.2), R() * 3, R.range(-.3, .3)).cbox(R() < .6 ? 'conc' : 'dark', R.pick(['#5f5e5a', '#4a4844', '#3a3431']), 0, 0, 0, R.range(.15, .55), R.range(.08, .28), R.range(.15, .5), 0).pop(); }
  return k.occlude(.25, .7).done();
}
const STATES = { ok: 0, hurt: 1, broken: 2 };
export function barricade(w = 18) {
  const G = new THREE.Group(), made = {}, u = G.userData; u.parts = {};
  u.setState = name => { const i = STATES[name]; made[name] ??= (() => { const g = stamp(proto(`bar${w}/${i}`, () => makeBarricade(w, i))); G.add(g); return g; })(); for (const n in made) made[n].visible = n === name; u.state = name; u.body = made[name].userData.body; u.tris = made[name].userData.tris; u.fxTris = made[name].userData.fxTris; };
  u.setState('ok'); return G;
}

/* ================= relay box: where a dark block gets switched back on ================= */
const LIT = '#ff8f24', OUT = '#ff2a14';
function makeRelay() {
  const k = new Kit(), grey = '#5d6260', g2 = '#4a4f4e'; k.shadow(0, 0, 1.2, .9, .6);
  k.cbox('conc', '#66645f', 0, 0, 0, 1.5, .18, .85, .03); k.cbox('paint', [grey, g2], 0, .18, 0, 1.25, 1.4, .58, .05); k.plan('paint', g2, rect(-.7, .7, -.36, .4), [[1.56, 0], [1.62, 0], [1.7, .12]], { cap: grey });
  for (const s of S) { k.cbox('paint', '#6b706d', s * .3, .3, .3, .54, 1.16, .03, 0); for (let i = 0; i < 3; i++) k.cbox('dark', C.black, s * .3, 1.12 + i * .08, .32, .34, .03, .02, 0); } k.cbox('metal', C.steel, .07, .8, .33, .05, .22, .05, 0); k.cbox('paint', '#a5742a', -.3, .62, .32, .2, .2, .012, 0);
  k.push(.95, 0, -.05).lathe('dark', [C.gun, C.gun, C.gun], [[.17, 0], [.17, .3], [.07, .38], [.055, 4.7]], 7).pop(); k.tube('dark', C.gun, [.95, .5, -.05], [.6, .5, -.05], .05, .05, 5);
  k.push(.95, 4.7, -.05).lathe('dark', C.gun, [[.05, 0], [.2, .06], [.2, .1]], 8).pop(); k.push(.95, 5.2, -.05).lathe('dark', [C.gun, C.deep], [[.27, 0], [.08, .16], [0, .18]], 8).pop(); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .4; k.tube('dark', C.gun, [.95 + Math.cos(a) * .2, 4.78, -.05 + Math.sin(a) * .2], [.95 + Math.cos(a) * .2, 5.22, -.05 + Math.sin(a) * .2], .015, .015, 3); }
  for (const [n, c] of [['lit', LIT], ['dark', OUT]]) { k.bone(n, 'root', .95, 5, -.05); k.push(.95, 4.8, -.05).lathe('glow', c, [[.13, 0], [.16, .2], [.11, .4], [0, .42]], 7).pop(); k.cbox('glow', c, .3, 1.36, .325, .12, .05, .02, 0); k.halo(c, n === 'lit' ? .9 : .75, .95, 5, -.05, 1.2, .011); k.pool(c, .17, .7, .2, 4, 4, .2); }
  return k.occlude(.14).done();
}
export function relay() {
  const G = stamp(proto('relay', makeRelay)), u = G.userData, P = u.parts; let lit = true;
  u.setLit = v => { lit = v; P.lit.scale.setScalar(v ? 1 : .0001); P.dark.scale.setScalar(v ? .0001 : 1); };
  u.tick = t => { if (!lit) P.dark.scale.setScalar(Math.max(.0001, ease((Math.sin(t * PI * 1.25) + .55) * 2))); };                                              // slow red blink, one every 1.6 s
  u.setLit(true); return G;
}

/* ================= respawn mark: a ring of 30 bays round the foot of the lighthouse, one per player ================= */
export function respawnMark(r = 15.5, y = .2) {
  const G = stamp(proto(`mark${r}/${y}`, () => {
    const k = new Kit(), pt = (a, q) => [Math.sin(a) * q, y + .03, Math.cos(a) * q], c = v => new THREE.Color('#ffc070').multiplyScalar(v), arc = (a0, a1, r0, r1, col, n = 1) => { for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n; k.fxTri([pt(a, r0), pt(b, r0), pt(b, r1)], [[0, 0], [0, 0], [0, 0]], 6, col); k.fxTri([pt(a, r0), pt(b, r1), pt(a, r1)], [[0, 0], [0, 0], [0, 0]], 6, col); } };
    for (let i = 0; i < 30; i++) { const a = i / 30 * PI * 2, d = PI / 30, m = .74; arc(a - d, a + d, r, r + .16, c(.55), 2); const s = d * m; arc(a - s, a - s + .012, r + .5, r + 2.6, c(.34)); arc(a + s - .012, a + s, r + .5, r + 2.6, c(.34)); arc(a - s, a + s, r + 2.6, r + 2.72, c(.34)); k.fxTri([pt(a - s * .4, r + 1.3), pt(a + s * .4, r + 1.3), pt(a, r + 1.95)], [[0, 0], [0, 0], [0, 0]], 6, c(.22)); k.push(...pt(a, r - .3), a).cbox('dark', C.gun, 0, -.03, 0, .34, .1, .2, 0).cbox('glowS', '#ffc070', 0, .07, 0, .2, .02, .09, 0).pop(); }
    return k.done();
  })); return G;
}
