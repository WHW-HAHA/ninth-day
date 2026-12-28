import { Kit } from '../kit.js';
import { S, AB, hide, eye, horn } from './beast-kit.js';

/* ================= 冲阵兽 · 水牛（上海）：一块黑色的楔子，前面顶着一弯浅色的角 =================
   朝 +z，站在 y = 0。骨头：hips > chest > neck > head，tail；armL/R > foreL/R（前腿），thighL/R > shinL/R（后腿）。动作在 beast-pose.js。 */
export default function makeBuffalo(p) {
  const k = new Kit(), G = p.girth, W = p.horns; k.push(0, 0, 0, 0, 0, 0, p.size); k.shadow(0, .3, 1.0, 2.2, .7);
  k.bone('hips', 'root', 0, 1.42, -1.0).bone('chest', 'hips', 0, 1.42, .3).bone('neck', 'chest', 0, 1.5, .85).bone('head', 'neck', 0, 1.34, 1.5).bone('tail', 'hips', 0, 1.6, -1.45);
  const pr = [['chest', [0, 1.2, .62], [0, 1.18, -.15], .6, .52, { sq: [.8 * G, 1.1, 1] }], ['hips', [0, 1.26, -.15], [0, 1.32, -.95], .46, .36, { sq: [.8 * G, 1, 1] }], ['hips', [-.26, 1.52, -1.02], [.26, 1.52, -1.02], .2, .2], ['hips', [0, 1.4, -1.05], [0, 1.2, -1.38], .3, .2],
    ['chest', [0, 1.87, .42], [0, 1.75, -.3], .075, .065, { k: .04 }], ['hips', [0, 1.75, -.3], [0, 1.73, -1.15], .065, .06, { k: .04 }],                      // the spine stands out of the back
    ['neck', [0, 1.5, .8], [0, 1.4, 1.45], .37, .28, { sq: [.8, 1.1, 1] }], ['head', [0, 1.4, 1.5], [0, 1.2, 1.98], .26, .19], ['head', [0, 1.18, 2.0], [0, 1.1, 2.24], .17, .16],
    ['tail', [0, 1.62, -1.42], [0, .95, -1.58], .045, .03, { k: .03 }], ['tail', [0, .95, -1.58], [0, .68, -1.6], .065, .03, { k: .03 }]];
  for (const s of S) { const a = AB(s); k.bone('arm' + a, 'chest', s * .34, 1.4, .55).bone('fore' + a, 'arm' + a, s * .36, .83, .5).bone('thigh' + a, 'hips', s * .3, 1.42, -1.02).bone('shin' + a, 'thigh' + a, s * .36, .89, -.81);
    pr.push(['chest', [s * .17, 1.8, .45], [s * .36, 1.3, .62], .12, .17],                                                                                  // shoulder blade
      ['arm' + a, [s * .34, 1.38, .55], [s * .36, .84, .5], .19, .11], ['fore' + a, [s * .36, .82, .5], [s * .36, .44, .53], .115, .085], ['fore' + a, [s * .36, .42, .53], [s * .36, .1, .56], .085, .115],
      ['thigh' + a, [s * .3, 1.42, -1.02], [s * .36, .9, -.8], .23, .13], ['shin' + a, [s * .36, .88, -.82], [s * .36, .5, -1.08], .12, .085], ['shin' + a, [s * .36, .5, -1.08], [s * .36, .1, -1.0], .085, .115]); }
  k.sculpt(pr, { cell: .07, tris: p.tris, k: .1, soft: .08, paint: hide({ fur: p.fur, top: p.furTop, skin: p.skin, dark: p.hoof, mange: p.mange, f: 1.9, ridge: .1, ribs: [-.25, .6, .85, 1.6, 5], sock: .5 }) });
  k.on('head'); for (const s of S) {
    horn(k, 'bone', p.horn, [[s * .14, 1.52, 1.56, .14], [s * .62 * W, 1.6, 1.4, .125], [s * 1.06 * W, 1.86, 1.1, .09], [s * 1.12 * W, 2.3, .78, 0]]);  // out, back, and up at the tip: a crescent open to the rear
    k.push(s * .25, 1.38, 1.5, 0, 0, -s * 1.75).lathe('hide', p.fur, [[.07, 0], [0, .26]], 3).pop(); eye(k, p.eye, s * .23, 1.4, 1.76, .045 * p.eyes, [s * .8, .55, .3]); }
  const z = v => v * p.size; return k.done('brute', { at: { kind: 'buffalo', size: p.size, long: z(3.6), wide: z(.5), horn: [0, z(1.2), z(2.0)] } });
}
