import { Kit } from '../kit.js';
import { S, AB, hide, eye, horn, plate } from './beast-kit.js';

/* ================= 冲阵兽 · 野猪（东京）：前高后低的楔子。头占身长四成，肩背高高隆起，从头顶到肩一道竖起的深色硬鬃，平吻盘，外翻的獠牙，细短的后腿 =================
   朝 +z。骨头和水牛同名：hips > chest > neck > head，tail；armL/R > foreL/R，thighL/R > shinL/R。 */
export default function makeBoar(p) {
  const k = new Kit(), G = p.girth, T = p.tusks, M = p.mane; k.push(0, 0, 0, 0, 0, 0, p.size); k.shadow(0, .3, .9, 1.75, .7);
  k.bone('hips', 'root', 0, .85, -.72).bone('chest', 'hips', 0, .98, .2).bone('neck', 'chest', 0, .95, .6).bone('head', 'neck', 0, .8, .98).bone('tail', 'hips', 0, .95, -1.0);
  const pr = [['chest', [0, 1.02, .45], [0, .95, -.12], .56, .45, { sq: [.8 * G, 1.2, 1] }], ['chest', [0, 1.52, .46], [0, 1.2, -.25], .38, .15, { sq: [.72, 1, 1] }],          // the slab of the shoulders and the hump on it
    ['hips', [0, .86, -.2], [0, .8, -.82], .36, .26, { sq: [.8 * G, 1, 1] }], ['hips', [0, .82, -.8], [0, .7, -1.0], .24, .16], ['hips', [-.17, .98, -.78], [.17, .98, -.78], .12, .12],
    ['hips', [0, 1.2, -.25], [0, 1.02, -.9], .06, .05, { k: .04 }],
    ['neck', [0, 1.02, .55], [0, .84, .98], .46, .35, { sq: [.84, 1.05, 1] }], ['head', [0, .82, .98], [0, .57, 1.5], .33, .2, { sq: [.92, 1, 1] }], ['head', [0, .56, 1.5], [0, .5, 1.7], .175, .175],
    ['tail', [0, .95, -1.0], [0, .6, -1.16], .035, .025, { k: .03 }]];
  for (const s of S) { const a = AB(s); k.bone('arm' + a, 'chest', s * .31, .95, .35).bone('fore' + a, 'arm' + a, s * .32, .5, .35).bone('thigh' + a, 'hips', s * .24, .8, -.75).bone('shin' + a, 'thigh' + a, s * .27, .47, -.62);
    pr.push(['chest', [s * .15, 1.46, .34], [s * .32, 1.02, .44], .14, .17],
      ['arm' + a, [s * .31, .96, .35], [s * .32, .52, .35], .18, .11], ['fore' + a, [s * .32, .5, .35], [s * .32, .09, .38], .1, .095],
      ['thigh' + a, [s * .24, .82, -.75], [s * .27, .49, -.62], .17, .09], ['shin' + a, [s * .27, .47, -.62], [s * .27, .28, -.8], .08, .06], ['shin' + a, [s * .27, .28, -.8], [s * .27, .08, -.75], .06, .075]); }
  k.sculpt(pr, { cell: .055, tris: p.tris, k: .09, soft: .07, paint: hide({ fur: p.fur, top: p.furTop, skin: p.skin, dark: p.hoof, mange: p.mange, f: 2.6, ribs: [-.3, .35, .55, 1.25, 4], sock: .36 }) });
  // the mane: one unbroken dark blade from the crown over the hump to the middle of the back, thick enough to be a black stripe from above
  k.on('chest'); plate(k, 'hide', p.maneCol, [[1.04, 1.06], [.92, 1.42 + .04 * M], [.7, 1.74 + .08 * M], [.46, 1.92 + .1 * M], [.16, 1.8 + .1 * M], [-.16, 1.5 + .08 * M], [-.5, 1.18 + .04 * M], [-.48, 1.02], [.3, 1.3]], [0, 0, 0], [0, 0, 1], [0, 1, 0], .17);
  k.on('head').push(0, .5, 1.68, 0, 1.45, 0).lathe('hide', p.skin, [[.21, 0], [.21, .09], [0, .1]], 6).pop();                         // the flat disc of the snout
  for (const s of S) {
    horn(k, 'bone', p.tusk, [[s * .15, .47, 1.5, .075], [s * (.15 + .2 * T), .52 + .08 * T, 1.57, .06], [s * (.15 + .27 * T), .52 + .36 * T, 1.5, 0]]);        // tusks: out to the side first, then up
    k.push(s * .25, 1.1, .9, 0, -.3, -s * .75).lathe('hide', p.fur, [[.085, 0], [0, .26]], 3).pop(); eye(k, p.eye, s * .24, .84, 1.3, .04 * p.eyes, [s * .8, .55, .3]); }
  const z = v => v * p.size; return k.done('brute', { at: { kind: 'boar', size: p.size, long: z(2.8), wide: z(.44), horn: [0, z(.6), z(1.7)] } });
}
