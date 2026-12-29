import { Kit } from '../kit.js';
import { S, AB, hide, eye, horn, slab, slice } from './beast-kit.js';

/* ================= 冲阵兽 · 水牛（上海）：一弯浅色的角，背脊被一刀切平，断面上等距立着三块黑板，额前一块撞板 =================
   朝 +z，站在 y = 0。骨头：hips > chest > neck > head，tail；armL/R > foreL/R（前腿），thighL/R > shinL/R（后腿）。动作在 beast-pose.js。 */
export default function makeBuffalo(p) {
  const k = new Kit(), G = p.girth, W = p.horns; k.push(0, 0, 0, 0, 0, 0, p.size); k.shadow(0, .3, 1.05, 2.2, .7);
  k.bone('hips', 'root', 0, 1.42, -1.0).bone('chest', 'hips', 0, 1.42, .3).bone('neck', 'chest', 0, 1.5, .85).bone('head', 'neck', 0, 1.34, 1.5).bone('tail', 'hips', 0, 1.6, -1.45);
  const pr = [['chest', [0, 1.28, .62], [0, 1.2, -.1], .66, .54, { sq: [.86 * G, 1.12, 1] }], ['hips', [0, 1.26, -.1], [0, 1.36, -1.0], .47, .4, { sq: [.86 * G, 1, 1] }], ['hips', [-.3, 1.5, -1.05], [.3, 1.5, -1.05], .2, .2], ['hips', [0, 1.4, -1.1], [0, 1.18, -1.36], .3, .2],
    ['chest', [0, 1.86, .5], [0, 1.78, -.2], .2, .14, { k: .16 }],                                                                                         // the withers: what the cut takes off
    ['neck', [0, 1.44, .8], [0, 1.38, 1.4], .38, .31, { sq: [.86, 1.1, 1] }], ['head', [0, 1.4, 1.5], [0, 1.08, 1.74], .31, .23, { sq: [1.12, 1, 1] }], ['head', [0, 1.02, 1.8], [0, .86, 1.88], .2, .19, { sq: [1.15, 1, 1] }],
    ['tail', [0, 1.62, -1.42], [0, .8, -1.6], .05, .04, { k: .03 }]];
  for (const s of S) { const a = AB(s); k.bone('arm' + a, 'chest', s * .36, 1.4, .55).bone('fore' + a, 'arm' + a, s * .38, .83, .5).bone('thigh' + a, 'hips', s * .3, 1.42, -1.02).bone('shin' + a, 'thigh' + a, s * .36, .89, -.81);
    pr.push(['chest', [s * .22, 1.72, .45], [s * .42, 1.25, .62], .15, .2],                                                                                 // shoulder blade
      ['arm' + a, [s * .36, 1.38, .55], [s * .38, .84, .5], .23, .125], ['fore' + a, [s * .38, .82, .5], [s * .38, .44, .53], .125, .09], ['fore' + a, [s * .38, .42, .53], [s * .38, .12, .56], .09, .135],
      ['thigh' + a, [s * .3, 1.42, -1.02], [s * .36, .9, -.8], .27, .15], ['shin' + a, [s * .36, .88, -.82], [s * .36, .5, -1.08], .13, .09], ['shin' + a, [s * .36, .5, -1.08], [s * .36, .12, -1.0], .09, .13]); }
  const from = k.a.p.length / 3; k.sculpt(pr, { cell: .07, tris: p.tris, k: .1, soft: .08, paint: hide({ fur: p.fur, top: p.furTop, skin: p.skin, dark: p.hoof, mange: p.mange, f: 1.9, ribs: [-.5, .5, .85, 1.7, 5], sock: .8 }) });
  // one level cut from the withers to the loin, and in it three slabs of one size, one distance apart
  const y = 1.78; slice(k, from, [0, y, 0], [0, 1, -.06], { max: 11, grow: 1.05, lift: .045 });
  for (let i = 0; i < 3; i++) { k.on(i < 2 ? 'chest' : 'hips'); slab(k, [0, y - .02, .58 - i * .64], .7 * p.slabs, .64 * p.slabs, .15, { line: .05, faint: true }); }
  k.on('head'); slab(k, [0, 1.06, 1.98], .56, .64, .1, { rx: -.42, line: .05, faint: true });                                                                              // the ram: a flat plate over the brow
  for (const s of S) {
    horn(k, 'bone', p.horn, [[s * .16, 1.56, 1.5, .15], [s * .62 * W, 1.62, 1.36, .13], [s * 1.06 * W, 1.86, 1.06, .09], [s * 1.12 * W, 2.26, .74, 0]]);  // out, back, and up at the tip: a crescent open to the rear
    eye(k, p.eye, s * .3, 1.3, 1.72, .05 * p.eyes, [s * .8, .55, .3]); }
  const z = v => v * p.size; return k.done('brute', { at: { kind: 'buffalo', size: p.size, long: z(3.6), wide: z(.5), horn: [0, z(1.2), z(2.0)] } });
}
