// What stands on the floor of the two showrooms. Every shape is the game's own; this file only says which files it needs, how it stands, how big it is and where the leader lines end.
// marks: [bone (a part of the model, '' = the model itself), x, y, z in metres from that bone, side of the picture its label is on, height of the label 0..1, 1 = on top, in sight from every side]. The words are in text.js, in the same order.
import * as THREE from 'three';
import * as X from '../../game/models.js';
import { MAT, stamp } from '../../game/kit.js';
import { beast } from '../../art/make/beast-pack.js';
import { resolve } from '../../art/tokens.js';
import { proto } from './stand-ins.js';
import { crowd } from './crowd.js'; import { pack } from './pack.js';
import { MODELS as FILES } from './files.js';
const { anvil, rain, wick, owl, brute, spitter, boss, TEAM } = X;                         // 牧犬 and 驮马 are taken as X.herd, X.mule: a copy of the game that does not have them yet still builds
import pSh from '../../../assets/params/foe.packsh.json'; import pTk from '../../../assets/params/foe.packtk.json';

const big = (id, state = 'stand', t = 0, o = {}) => { const G = beast(stamp(proto(id)), MAT.brute); G.userData.pose(t, state, o); return G; };
/** A mesh that has no bones of its own, in the shape the stage expects. */
const plain = m => { const G = new THREE.Group(); G.add(m); G.userData = { body: m, tris: m.userData.tris, drop: () => { m.geometry.dispose(); m.material.dispose(); } }; return G; };
/** Six dogs of one city, both kinds: one stands and looks, the others trot in. */
const dogs = (p, city) => plain(pack(resolve(p), city, [[0, 1.35, 0, 0], [-1.75, .5, .16, 1], [1.7, .25, -.14, 0], [-.6, -1.3, .06, 0], [1.05, -1.8, -.05, 1], [-2.5, -1.9, .16, 0]].map(([x, z, ry, kind], i) => ({ x, z, ry, kind, state: i ? 'trot' : 'stand', t: i * .13, seed: .17 + i * .29 }))));
/** Rows of them, wider toward the back, and one that runs, in front. Always the same thirty-four. from 1: without the one that runs. */
const homeward = (from = 0) => plain(crowd(Array.from({ length: 34 }, (_, i) => { const row = i < 1 ? 0 : i < 5 ? 1 : i < 11 ? 2 : i < 18 ? 3 : i < 26 ? 4 : 5, first = [0, 1, 5, 11, 18, 26][row], n = [1, 4, 6, 7, 8, 8][row], j = i - first, r = q => { const x = Math.sin(i * 12.9 + q * 78.2) * 43758.5; return x - Math.floor(x); }; return { x: (j - (n - 1) / 2) * 1.05 + (r(1) - .5) * .5 - (row ? 0 : .3), z: 2.7 - row * 1.15 + (r(2) - .5) * .5, ry: (r(3) - .5) * .5, sd: 3.3 + i * 2.7, ph: r(4), run: row ? 0 : 1 }; }).slice(from)));

/** For the small outline on the button: three of a crowd, with air between them. A whole crowd is a smudge at that size. */
const threeWalkers = () => plain(crowd([[-1.25, .15, 2.1], [0, .62, 4.4], [1.3, .3, 7.7]].map(([x, ph, sd], i) => ({ x, z: 0, ry: -.5, sd, ph, run: i === 2 ? 1 : 0 })))), threeDogs = (p, city) => () => plain(pack(resolve(p), city, [[-1.95, 'trot', .08], [0, 'stand', 0], [1.95, 'trot', .3]].map(([x, state, t], i) => ({ x, z: 0, ry: 1.25, kind: i === 1 ? 0 : i >> 1, state, t, seed: .3 + i * .29 }))));

/** slab: it carries one, and an outline of it keeps the line along the slab's upper edge. hush: the bone whose cold faces do not. few: what the small outline shows instead (shapes.mjs), with the size it needs. r, h: half width and height in metres that have to fit. y: height of the middle. dim: [key, rim, fill, sky, slab] times the room's light. night: it stands in the street of night.js though it is one of theirs. mates: those who stay the game's own when the fine model takes the place of the first (fine.js, at). yaw: how it faces when it has come to rest (degrees; 0 = straight at you). */
export const MODELS = {
  'anvil.cn': { make: () => anvil(TEAM.me, 'cn'), r: 5.2, h: 3.4, y: 1.3, yaw: -38, marks: [['turret', -0.13, 0.94, -1.46, 1, 0.06, 1], ['turret', 1.18, 0.43, 1.71, -1, 0.2], ['hull', 1.05, -0.01, 4, -1, 0.84]] },
  'anvil.us': { make: () => anvil(TEAM.me, 'us'), r: 5.2, h: 3.4, y: 1.3, yaw: -38, marks: [['turret', -0.12, 0.93, -2.62, -1, 0.06, 1], ['turret', 2.55, 0.7, -0.32, 1, 0.12], ['hull', 0.02, 0.19, 3.52, -1, 0.84]] },
  'anvil.ru': { make: () => anvil(TEAM.me, 'ru'), r: 5.2, h: 3.6, y: 1.5, yaw: -38, marks: [['turret', -0.02, 1.61, -0.86, 1, 0.02, 1], ['barrelL', 0.21, 0.17, 3.35, -1, 0.24], ['hull', 1.51, 0.03, 3.39, -1, 0.84]] },
  'rain.cn': { make: () => rain(TEAM.me, 'cn'), r: 5.6, h: 4.2, y: 1.6, yaw: -38, marks: [['box', 1.09, 0.39, 3.66, 1, 0.02, 1], ['hull', 0.48, 1.26, 4.21, -1, 0.3], ['hull', 1.25, 0.09, 0.65, 1, 0.78]] },
  'rain.us': { make: () => rain(TEAM.me, 'us'), r: 5.2, h: 4.2, y: 1.6, yaw: -38, marks: [['box', 0.14, 0.38, 2.89, 1, 0.2, 1], ['box', 1.4, 1.32, 3.91, -1, 0, 1], ['hull', 0.13, 1.54, 2.96, -1, 0.3]] },
  'rain.ru': { make: () => rain(TEAM.me, 'ru'), r: 5.6, h: 4.2, y: 1.6, yaw: -38, marks: [['box', 0.26, 0.31, 3.3, 1, 0.02, 1], ['hull', -1.12, 1.94, 1.58, -1, 0.18], ['hull', 1.86, 0.48, 1.21, 1, 0.78]] },
  'owl.cn': { make: () => owl(TEAM.me, 'cn'), fly: 2.6, r: 7, h: 5, y: 3.6, yaw: -38, marks: [['body', 1.42, -0.16, 1.14, 1, 0.62], ['body', 0.87, 1.11, -6.21, 1, 0.04, 1], ['gun', 0.04, -0.19, 2.9, -1, 0.8]] },
  'owl.us': { make: () => owl(TEAM.me, 'us'), fly: 2.6, r: 7, h: 5, y: 3.6, yaw: -38, marks: [['body', 0.5, 2.3, 0.64, -1, 0.08, 1], ['body', 2.6, -0.78, 2.2, 1, 0.72], ['gun', 0.09, -0.35, 1.7, -1, 0.8]] },
  'owl.ru': { make: () => owl(TEAM.me, 'ru'), fly: 2.6, r: 7, h: 5, y: 3.6, yaw: -38, marks: [['rotorL', 0.21, 0.1, 0.27, -1, 0.04, 1], ['body', 3.58, 0, 0.86, 1, 0.66], ['gun', -0.15, -0.09, 2.88, -1, 0.76]] },
  'wick.cn': { make: () => wick(TEAM.me, 'cn'), r: 4.2, h: 5.6, y: 2.1, yaw: -24, marks: [['barrels', -0.04, -0.23, 1.25, 1, 0.42], ['drone', 0.1, 0.16, 0.43, 1, 0.0, 1], ['tube', 0.15, -0.01, -0.55, -1, 0.34, 1]] },
  'wick.us': { make: () => wick(TEAM.me, 'us'), r: 4.2, h: 5.6, y: 2.1, yaw: -24, marks: [['barrels', -0.04, -0.23, 1.25, 1, 0.42], ['drone', 0.1, 0.16, 0.43, 1, 0.0, 1], ['tube', 0.15, -0.01, -0.55, -1, 0.34, 1]] },
  'wick.ru': { make: () => wick(TEAM.me, 'ru'), r: 4.2, h: 5.6, y: 2.1, yaw: -24, marks: [['barrels', -0.04, -0.23, 1.25, 1, 0.42], ['drone', 0.1, 0.16, 0.43, 1, 0.0, 1], ['tube', 0.15, -0.01, -0.55, -1, 0.34, 1]] },
  walker: { night: true, make: () => homeward(), mates: () => homeward(1), few: { make: threeWalkers, r: 2.1, h: 2.2, y: 1 }, r: 4.1, h: 3.4, y: 1.0, yaw: -8, pitch: 8, dim: [.42, 1.35, .3, .5, 2.2], marks: [['', -.3, 1.45, 2.95, -1, .86, 1], ['', 1.7, 1.55, .5, 1, .02, 1]] },
  brute: { make: brute, r: 2.25, h: 3.1, y: 1.15, yaw: -28, marks: [['foreR', 0.32, -0.11, 0.16, 1, 0.8], ['spine', 0.8, 1.05, 0.51, 1, 0, 1]] },
  spitter: { make: spitter, r: 1.6, h: 2.6, y: 1.05, yaw: -28, marks: [['spine', 0.12, 0.13, 0.53, -1, 0.5], ['head', 0.01, 0.34, 0.31, 1, 0.08]] },
  boss: { make: boss, r: 15.5, h: 26, y: 10, yaw: -30, marks: [['chest', -0.34, -1.33, 7.27, -1, 0.6], ['lamps2chest', 7.72, 9.07, 3.78, 1, 0.02, 1]] },
  'dog.shanghai': { slab: true, make: () => dogs(pSh, 'shanghai'), few: { make: threeDogs(pSh, 'shanghai'), r: 3, h: 2.2, y: .8 }, r: 3, h: 2, y: .7, yaw: -26, marks: [['', 0.04, 1.39, 1.89, -1, 0.04], ['', 2.07, 1.03, -0.3, 1, 0.1]] },
  'dog.tokyo': { slab: true, make: () => dogs(pTk, 'tokyo'), few: { make: threeDogs(pTk, 'tokyo'), r: 3, h: 2.2, y: .8 }, r: 3, h: 2, y: .7, yaw: -26, marks: [['', -0.01, 1.37, 1.82, -1, 0.04], ['', 1.85, 1.08, -0.32, 1, 0.1]] },
  'charger.shanghai': { slab: true, hush: 'head', make: () => big('foe.buffalo'), r: 2.6, h: 2.9, y: 1.1, yaw: -40, marks: [['chest', 0.06, 0.75, 0.35, 1, 0.02, 1], ['head', 0.05, 0.07, 0.38, -1, 0.7]] },
  'charger.tokyo': { slab: true, make: () => big('foe.boar'), r: 2, h: 2.2, y: .85, yaw: -40, marks: [['chest', 0.04, 0.87, 0.58, 1, 0.02, 1], ['head', -0.47, 0.02, 0.59, -1, 0.6]] },
  'siege.shanghai': { slab: true, make: () => big('foe.elephant'), r: 6.5, h: 8.4, y: 3.4, yaw: -40, marks: [['chest', -0.02, 3.15, -0.21, 1, 0.02, 1], ['head', 0.85, -1.44, 2.85, -1, 0.78]] },
  'siege.tokyo': { slab: true, make: () => big('foe.bear'), r: 5, h: 6, y: 2.2, yaw: -40, marks: [['chest', 0.05, 2.35, 0.37, 1, 0.02, 1], ['foreR', 0.34, -0.26, 0.4, 1, 0.76]] },
};
// 牧犬 and 驮马 stand here only when they are in service (../service.js); their shapes are stand-ins (src/art/make/cars.js), alike in all three federations but for the colours
if (FILES['herd.cn']) for (const s of ['cn', 'us', 'ru']) {
  MODELS['herd.' + s] = { make: () => X.herd(TEAM.me, s), r: 4.4, h: 3.6, y: 1.3, yaw: -38, marks: [['turret', -1.3, .7, .4, -1, .06, 1], ['gun', 0, .1, 2.4, -1, .3], ['hull', 1.8, 0, .4, 1, .84]] };
  MODELS['mule.' + s] = { make: () => X.mule(TEAM.me, s), r: 3.6, h: 3.2, y: 1.2, yaw: -38, marks: [['gun', 0, .06, 1.2, -1, .12, 1], ['crate1', .2, .5, 0, 1, .06, 1], s === 'cn' ? ['hull', 1.2, 0, .4, 1, .8] : ['hull', 0, .5, -3.1, 1, .8]] };
}
for (const [k, m] of Object.entries(MODELS)) m.files = FILES[k].files;
