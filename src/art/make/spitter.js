import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { glare } from './beast-kit.js';

const S = [-1, 1];
const mix3 = (lo, hi, ny) => lo + (hi - lo) * Math.max(0, ny);  // sacs are darker on top: the fluid settles
/* ================= spitter: stick limbs hung on glowing sacs, the only green thing in the game ================= */
export default function makeSpitter() {
  const k = new Kit(), skin = C.spitSkin, sacs = [[.03, 1.4, .2, .3], [-.13, 1.18, .24, .27], [.16, 1.1, .2, .22], [-.02, 1.0, .3, .17], [0, 2.02, .27, .2], [.06, 1.9, .3, .17], [-.17, 1.86, -.2, .17], [.16, 1.64, -.24, .14]];
  k.shadow(0, 0, .95, .85, .6); k.pool(C.acid, .07, 0, .4, 2.3, 2.3);
  k.bone('hips', 'root', 0, 1.04, 0).bone('spine', 'hips', 0, 1.1, -.05).bone('head', 'spine', 0, 1.95, -.02);
  const pr = [['hips', [-.1, 1.02, -.05], [.1, 1.02, -.05], .13, .13], ['spine', [0, 1.1, -.08], [0, 1.85, -.12], .13, .15], ['spine', [-.3, 1.84, -.08], [.3, 1.84, -.08], .1, .1], ['head', [0, 1.95, -.05], [0, 2.3, .06], .09, .1, { k: .06 }], ['head', [0, 2.36, .06], [0, 2.4, .26], .13, .09, { k: .05 }], ['head', [0, 2.26, .12], [0, 2.24, .3], .07, .055, { k: .03 }]];
  sacs.forEach(([x, y, z, r], i) => pr.push([i === 4 || i === 5 ? 'head' : 'spine', [x, y, z], [x, y - r * .25, z], r, r * 1.05, { k: .07 }]));
  k.sculpt(pr, { cell: .075, tris: 350, k: .09, soft: .06, paint: (p, n) => { let g = 0; for (const [x, y, z, r] of sacs) { const d = Math.hypot(p.x - x, p.y - y + r * .12, p.z - z) / r; g = Math.max(g, 1 - Math.abs(d - 1) * 3.2); } g = Math.max(0, g) * mix3(.95, .5, n.y); return [g > .35 ? C.spitSac : skin, [g > .35 ? .2 : .48, 0, .06, Math.min(.72, g)]]; } });
  const T = (part, a, b, r0, r1) => { k.on(part); k.tube('hide', skin, a, b, r0, r1, 5); };
  for (const s of S) { const a = s < 0 ? 'L' : 'R'; k.bone('arm' + a, 'spine', s * .34, 1.84, -.08); k.bone('fore' + a, 'arm' + a, s * .56, 1.34, .0); T('arm' + a, [s * .32, 1.86, -.08], [s * .57, 1.32, .0], .085, .055); T('fore' + a, [s * .56, 1.38, -.02], [s * .64, .78, .3], .062, .042); k.tube('hide', C.spitClaw, [s * .64, .82, .28], [s * .66, .5, .46], .07, .01, 4);
    k.bone('thigh' + a, 'hips', s * .12, 1.04, -.04); k.bone('shin' + a, 'thigh' + a, s * .22, .56, .12); T('thigh' + a, [s * .11, 1.06, -.05], [s * .22, .52, .13], .1, .065); T('shin' + a, [s * .22, .58, .12], [s * .22, .06, -.08], .068, .045); k.cbox('hide', C.spitClaw, s * .2, 0, .04, .12, .08, .3, 0); }
  k.on('head'); for (const s of S) { const n = k.a.s.length; k.cbox('eye', C.beastEye, s * .06, 2.42, .33, .035, .03, .03, 0); glare(k, n, 6.5); }
  k.on('spine'); k.halo(C.acid, .13, 0, 1.5, .3, 1.0, .006);
  return k.done('spitter', { at: { muzzle: [0, .5, .3] } });
}
