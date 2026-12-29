import { Kit } from '../kit.js';
import { S, AB, hide, eye, horn, plate, slab, bar, slice } from './beast-kit.js';

/* ================= 攻城兽 · 象（上海）：动物园里出来的亚洲象。瘦得背脊像一道山梁，两片破了边的大耳朵，一根断牙 =================
   朝 +z。尺寸按真象写（肩高 2.75 米），整体再乘 size。骨头：hips > chest > neck > head > trunk1..4，head > earL/R，tail；armL/R > foreL/R，thighL/R > shinL/R。 */
export default function makeElephant(p) {
  const k = new Kit(), G = p.girth, E = p.ears; k.push(0, 0, 0, 0, 0, 0, p.size); k.shadow(0, .2, 1.7, 3.3, .8);
  k.bone('hips', 'root', 0, 2.0, -1.25).bone('chest', 'hips', 0, 2.0, .45).bone('neck', 'chest', 0, 2.2, 1.15).bone('head', 'neck', 0, 2.3, 1.65).bone('trunk1', 'head', 0, 1.95, 2.28).bone('trunk2', 'trunk1', 0, 1.47, 2.48).bone('trunk3', 'trunk2', 0, 1.02, 2.55).bone('trunk4', 'trunk3', 0, .62, 2.53).bone('tail', 'hips', 0, 2.2, -1.9);
  const pr = [['chest', [0, 1.95, .8], [0, 1.92, -.15], .85, .85, { sq: [.78 * G, 1.04, 1] }], ['hips', [0, 1.9, -.15], [0, 1.95, -1.25], .82, .7, { sq: [.8 * G, 1, 1] }], ['hips', [0, 1.9, -1.3], [0, 1.55, -1.75], .62, .45, { sq: [.85, 1, 1] }],
    ['chest', [0, 2.72, .95], [0, 2.88, .0], .22, .24, { k: .2 }], ['hips', [0, 2.88, .0], [0, 2.7, -1.0], .24, .2, { k: .2 }], ['hips', [0, 2.8, -1.0], [0, 2.25, -1.85], .13, .1, { k: .12 }],   // an arched back with every vertebra showing
    ['neck', [0, 2.2, 1.0], [0, 2.25, 1.55], .58, .5, { sq: [.85, 1, 1] }], ['head', [0, 2.35, 1.8], [0, 2.0, 2.2], .46, .36, { sq: [.85, 1, 1] }], ['head', [0, 1.85, 1.85], [0, 1.72, 2.08], .26, .2],
    ['trunk1', [0, 2.0, 2.26], [0, 1.5, 2.47], .27, .21], ['trunk2', [0, 1.5, 2.47], [0, 1.04, 2.55], .21, .165], ['trunk3', [0, 1.04, 2.55], [0, .62, 2.53], .165, .125], ['trunk4', [0, .62, 2.53], [0, .26, 2.4], .125, .095],
    ['tail', [0, 2.22, -1.86], [0, 1.0, -2.08], .075, .045, { k: .05 }], ['tail', [0, 1.0, -2.08], [0, .78, -2.1], .08, .04, { k: .05 }]];
  for (const s of S) { const a = AB(s); k.bone('arm' + a, 'chest', s * .55, 1.85, .85).bone('fore' + a, 'arm' + a, s * .56, .98, .85).bone('thigh' + a, 'hips', s * .5, 1.75, -1.3).bone('shin' + a, 'thigh' + a, s * .54, .95, -1.2); k.bone('ear' + a, 'head', s * .5, 2.62, 1.6);
    pr.push(['head', [s * .2, 2.72, 1.72], [s * .19, 2.5, 2.0], .3, .27], ['chest', [s * .45, 2.6, .7], [s * .62, 1.95, .9], .19, .22], ['hips', [s * .42, 2.5, -1.15], [s * .58, 2.1, -1.35], .17, .2],      // skull dome, shoulder blade, hip bone
      ['arm' + a, [s * .55, 1.8, .85], [s * .56, .98, .85], .34, .24], ['fore' + a, [s * .56, .95, .85], [s * .56, .22, .87], .22, .25],
      ['thigh' + a, [s * .5, 1.75, -1.3], [s * .54, .95, -1.2], .38, .25], ['shin' + a, [s * .54, .92, -1.2], [s * .54, .22, -1.28], .22, .25]); }
  const from = k.a.p.length / 3; k.sculpt(pr, { cell: .085, tris: p.tris, k: .16, soft: .13, paint: hide({ fur: p.hideCol, top: p.hideTop, skin: p.skin, dark: p.foot, mange: p.mange, f: 1.1, ridge: .16, ribs: [-.45, .8, 1.35, 2.5, 6], sock: .3,
    extra: (q, n, b, c) => { if (b.startsWith('trunk')) c.multiplyScalar(1 - .22 * Math.max(0, Math.sin(q.y * 26)) ** 2); } }) });                         // rings round the trunk
  // the ridge of the back is cut away in one plane and a stele stands in the cut: the only thing on it that is exactly upright
  slice(k, from, [0, 2.8, 0], [0, 1, -.17], { only: (q, b) => b !== 'head' && !b.startsWith('trunk'), max: 14 });
  k.on('chest'); slab(k, [0, 2.72, .12], 1.3 * p.slabs, 1.9 * p.slabs, .42, { line: .07, down: .05 });
  for (const s of S) {
    // ear: hinged at its front edge like a door, so anger can swing it wide. A notch and a torn lobe: it has been through fences
    k.on('ear' + AB(s)); const tear = s > 0 ? [[.98 * E, .62 * E], [.8 * E, .7 * E], [.84 * E, 1.02 * E]] : [[1.02 * E, .78 * E]];
    plate(k, 'hide', p.ear, [[0, -.22 * E], [.5 * E, -.5 * E], [1.0 * E, -.3 * E], [1.2 * E, .2 * E], ...tear, [.5 * E, 1.3 * E], [.16 * E, .95 * E], [0, .35 * E]], [s * .56, 2.62, 1.62], [s * .4, 0, -.917], [s * .05, -1, 0], .07);
    k.on('head'); horn(k, 'bone', p.tusk, s < 0 ? [[s * .3, 1.86, 2.08, .1], [s * .4, 1.46, 2.56, .085], [s * .4, 1.36, 2.56 + .5 * p.tusks, .06], [s * .33, 1.56, 2.56 + .92 * p.tusks, 0]] : [[s * .3, 1.86, 2.08, .1], [s * .4, 1.46, 2.56, .085], [s * .41, 1.4, 2.82, .075]], 5);
    if (s > 0) bar(k, [.41, 1.39, 2.78], [.41, 1.39 + .1, 2.56 + .92 * p.tusks], .15, { tip: true });                                                   // the right tusk was broken off short: it has been made up to the length of the left, dead straight
    eye(k, p.eye, s * .41, 2.36, 2.02, .075 * p.eyes, [s * .85, .3, .45]); }
  const z = v => v * p.size; return k.done('brute', { at: { kind: 'elephant', size: p.size, long: z(5.2), wide: z(1.0), head: [0, z(2.3), z(2.3)], muzzle: [0, z(.3), z(2.4)] } });
}
