import { Kit } from '../kit.js';
import { C } from '../tokens.js';
import { glare } from './beast-kit.js';

const S = [-1, 1];
/* ================= brute: a pale hunched slab dragging two enormous forearms ================= */
export default function makeBrute() {
  const k = new Kit(), skin = C.bruteSkin, cloth = C.bruteCloth;
  k.shadow(0, .15, 1.7, 1.35, .78);
  k.bone('hips', 'root', 0, 1.02, -.2).bone('spine', 'hips', 0, 1.2, -.15).bone('head', 'spine', 0, 1.95, .5);
  for (const s of S) { const a = s < 0 ? 'L' : 'R', q = s < 0 ? 1 : 1.12; k.bone('arm' + a, 'spine', s * .8, 1.98, .15).bone('fore' + a, 'arm' + a, s * 1.12 * q, 1.2, .38).bone('thigh' + a, 'hips', s * .3, 1.0, -.2).bone('shin' + a, 'thigh' + a, s * .4, .55, -.02); }
  const pr = [['hips', [-.18, 1.02, -.24], [.18, 1.02, -.24], .3, .3], ['spine', [0, 1.2, -.1], [0, 1.5, .05], .4, .42, { sq: [1.15, 1, 1] }], ['spine', [-.36, 2.0, -.16], [.36, 2.02, -.16], .47, .47], ['spine', [0, 2.3, -.3], [0, 1.75, -.42], .3, .28], ['head', [0, 1.92, .5], [0, 1.88, .8], .26, .21], ['head', [0, 1.88, .92], [0, 1.72, 1.04], .2, .15, { k: .07 }]];
  for (const s of S) { const a = s < 0 ? 'L' : 'R', q = s < 0 ? 1 : 1.12;
    pr.push(['spine', [s * .3, 1.74, .3], [s * .5, 1.8, .24], .26, .26], ['spine', [s * .25, 2.28, .14], [s * .7, 2.18, .08], .22, .26], ['arm' + a, [s * .84, 2.05, .1], [s * .86, 2.02, .12], .37, .37], ['arm' + a, [s * .92, 1.75, .22], [s * 1.04, 1.4, .34], .26, .22], ['fore' + a, [s * 1.08 * q, 1.24, .38], [s * 1.14 * q, .92, .5], .2, .33 * q], ['fore' + a, [s * 1.14 * q, .92, .5], [s * 1.14 * q, .55, .62], .33 * q, .25 * q],
      ['fore' + a, [s * 1.12 * q, .38, .72], [s * 1.08 * q, .34, .82], .28 * q, .26 * q]); for (let i = 0; i < 3; i++) pr.push(['fore' + a, [s * (.9 + i * .2) * q, .32, .98], [s * (.9 + i * .2) * q, .16, .92], .13, .12, { k: .05 }]);
    pr.push(['thigh' + a, [s * .28, 1.0, -.22], [s * .42, .58, .02], .27, .19], ['shin' + a, [s * .42, .52, .0], [s * .44, .16, -.16], .18, .13], ['shin' + a, [s * .44, .1, -.14], [s * .5, .08, .22], .13, .11]); }
  k.sculpt(pr, { cell: .115, tris: 540, k: .1, soft: .06, paint: (p, n, b) => { const leg = /hips|thigh|shin/.test(b) && p.y > .26 && p.y < 1.25, hand = b.startsWith('fore') && p.y < .5; return [leg ? cloth : hand ? C.bruteFist : p.z < -.3 && Math.abs(p.x) < .28 ? C.bruteBack : skin, leg ? [.8, 0, .04, 0] : [.42, 0, .09, 0]]; } });
  k.on('head'); for (const s of S) { { const n = k.a.s.length; k.cbox('eye', C.beastEye, s * .085, 1.915, 1.1, .04, .03, .04, 0); glare(k, n); } k.push(s * .07, 1.7, 1.17).lathe('bone', C.bruteTooth, [[.03, 0], [0, .1]], 4).pop(); } k.cbox('hide', C.maw, 0, 1.68, 1.1, .24, .07, .1, 0);
  return k.done('brute');
}
