import { Kit } from '../kit.js';
import { S, AB, hide, ramp, eye, horn, slab, slice } from './beast-kit.js';

/* ================= 冲阵兽 · 野猪（东京）：前高后低的楔子。头占身长四成；肩峰连着硬鬃被一刀斜切掉，断面上等距立着三块黑板；外翻的獠牙，细短的后腿 =================
   朝 +z。骨头和水牛同名：hips > chest > neck > head，tail；armL/R > foreL/R，thighL/R > shinL/R。 */
export default function makeBoar(p) {
  const k = new Kit(), G = p.girth, T = p.tusks; k.push(0, 0, 0, 0, 0, 0, p.size); k.shadow(0, .3, .95, 1.75, .7);
  k.bone('hips', 'root', 0, .85, -.72).bone('chest', 'hips', 0, .98, .2).bone('neck', 'chest', 0, .95, .6).bone('head', 'neck', 0, .8, .98).bone('tail', 'hips', 0, .95, -1.0);
  const pr = [['chest', [0, 1.02, .45], [0, .95, -.12], .6, .47, { sq: [.86 * G, 1.2, 1] }], ['chest', [0, 1.5, .5], [0, 1.2, -.25], .4, .2, { sq: [.8, 1, 1] }],          // the slab of the shoulders and the hump on it
    ['hips', [0, .88, -.2], [0, .82, -.82], .38, .28, { sq: [.86 * G, 1, 1] }], ['hips', [0, .84, -.8], [0, .72, -1.0], .24, .16], ['hips', [-.17, .98, -.78], [.17, .98, -.78], .13, .13],
    ['neck', [0, 1.04, .55], [0, .86, .98], .48, .36, { sq: [.9, 1.05, 1] }], ['head', [0, .84, .98], [0, .57, 1.5], .34, .2, { sq: [1, 1, 1] }], ['head', [0, .56, 1.5], [0, .5, 1.7], .18, .18],
    ['tail', [0, .95, -1.0], [0, .55, -1.16], .035, .03, { k: .03 }]];
  for (const s of S) { const a = AB(s); k.bone('arm' + a, 'chest', s * .31, .95, .35).bone('fore' + a, 'arm' + a, s * .32, .5, .35).bone('thigh' + a, 'hips', s * .24, .8, -.75).bone('shin' + a, 'thigh' + a, s * .27, .47, -.62);
    pr.push(['chest', [s * .18, 1.4, .34], [s * .35, 1.02, .44], .15, .18],
      ['arm' + a, [s * .31, .96, .35], [s * .32, .52, .35], .19, .115], ['fore' + a, [s * .32, .5, .35], [s * .32, .1, .38], .1, .1],
      ['thigh' + a, [s * .24, .82, -.75], [s * .27, .49, -.62], .18, .1], ['shin' + a, [s * .27, .47, -.62], [s * .27, .28, -.8], .085, .065], ['shin' + a, [s * .27, .28, -.8], [s * .27, .09, -.75], .065, .085]); }
  const from = k.a.p.length / 3; k.sculpt(pr, { cell: .055, tris: p.tris, k: .09, soft: .07, paint: hide({ fur: p.fur, top: p.furTop, skin: p.skin, dark: p.hoof, mange: p.mange, f: 2.6, ribs: [-.4, .3, .55, 1.2, 4], sock: .5, extra: (q, n, b, c) => { if (b === 'head') c.multiplyScalar(1 - .45 * ramp(1.0, 1.5, q.z)); } }) });
  // the hump and the mane are gone: one slanted cut where they were, and three slabs in it, upright, of one size, one distance apart
  const at = z => 1.36 + .3 * z; slice(k, from, [0, 1.36, 0], [0, 1, -.3], { max: 13, grow: 1.05, lift: .012 });
  k.on('chest'); for (let i = 0; i < 3; i++) { const z = .72 - i * .48; slab(k, [0, at(z) - .05, z], .54 * p.slabs, .56 * p.slabs, .12, { line: ['front', false, 'back'][i] }); }
  k.on('head').push(0, .5, 1.68, 0, 1.45, 0).lathe('hide', p.skin, [[.215, 0], [.215, .09], [0, .1]], 6).pop();                         // the flat disc of the snout
  for (const s of S) {
    horn(k, 'bone', p.tusk, [[s * .15, .47, 1.5, .08], [s * (.15 + .2 * T), .52 + .08 * T, 1.57, .065], [s * (.15 + .27 * T), .52 + .36 * T, 1.5, 0]]);        // tusks: out to the side first, then up
    k.push(s * .25, 1.08, .94, 0, -.3, -s * .75).lathe('hide', p.fur, [[.09, 0], [0, .26]], 3).pop(); eye(k, p.eye, s * .25, .86, 1.3, .04 * p.eyes, [s * .8, .55, .3]); }
  const z = v => v * p.size; return k.done('brute', { at: { kind: 'boar', size: p.size, long: z(2.8), wide: z(.44), horn: [0, z(.6), z(1.7)] } });
}
