import * as THREE from 'three';
import { Kit } from '../kit.js';
import { S, AB, hide, eye, slab, bar, slice } from './beast-kit.js';

/* ================= 攻城兽 · 棕熊（东京）：肩上一座峰，头压得很低；站起来有两层楼高 =================
   朝 +z。尺寸按真熊写（肩峰 1.45 米），整体再乘 size。骨头：hips > chest > neck > head > jaw，tail；armL/R > foreL/R，thighL/R > shinL/R。 */
export default function makeBear(p) {
  const k = new Kit(), G = p.girth, H = p.hump, muz = new THREE.Color(p.muzzle); k.push(0, 0, 0, 0, 0, 0, p.size); k.shadow(0, .15, 1.0, 1.9, .8);
  k.bone('hips', 'root', 0, .98, -.75).bone('chest', 'hips', 0, 1.0, .22).bone('neck', 'chest', 0, 1.05, .62).bone('head', 'neck', 0, .95, 1.0).bone('jaw', 'head', 0, .79, 1.14).bone('tail', 'hips', 0, 1.05, -1.1);
  const pr = [['chest', [0, .97, .45], [0, .95, -.05], .54, .46, { sq: [.92 * G, 1.02, 1] }], ['hips', [0, .9, -.2], [0, .95, -.75], .37, .37, { sq: [.84 * G, 1, 1] }], ['hips', [0, 1.02, -.75], [0, .86, -1.04], .42, .35, { sq: [1.05, 1, 1] }],
    ['chest', [0, 1.34 + .2 * H, .4], [0, 1.24 + .04 * H, -.02], .3, .17], ['hips', [0, 1.3, -.1], [0, 1.24, -.9], .075, .07, { k: .05 }],                         // the hump over the shoulders; the spine behind it
    ['neck', [0, 1.02, .62], [0, .97, .95], .33, .27], ['head', [0, .97, 1.0], [0, .93, 1.16], .3, .27, { sq: [1.22, .95, 1], k: .06 }], ['head', [0, .82, 1.26], [0, .78, 1.52], .165, .15, { sq: [1.12, .9, 1], k: .035 }], ['jaw', [0, .7, 1.15], [0, .66, 1.44], .12, .09, { sq: [1.2, .8, 1], k: .03 }],
    ['tail', [0, 1.05, -1.08], [0, .92, -1.2], .08, .05]];
  for (const s of S) { const a = AB(s); k.bone('arm' + a, 'chest', s * .4, 1.05, .42).bone('fore' + a, 'arm' + a, s * .46, .56, .45).bone('thigh' + a, 'hips', s * .33, .98, -.75).bone('shin' + a, 'thigh' + a, s * .4, .5, -.6);
    pr.push(['head', [s * .27, 1.16, .98], [s * .33, 1.25, .95], .075, .08, { k: .02 }], ['chest', [s * .22, 1.36 + .1 * H, .36], [s * .5, 1.0, .5], .18, .24], ['hips', [s * .24, 1.2, -.8], [s * .3, 1.02, -.9], .12, .14],
      ['arm' + a, [s * .4, 1.05, .42], [s * .46, .56, .45], .25, .17], ...(s > 0 ? [] : [['fore' + a, [s * .46, .56, .45], [s * .47, .15, .5], .16, .15], ['fore' + a, [s * .47, .1, .48], [s * .6, .09, .76], .17, .16]]), /* forepaws broad and turned out */
      ['thigh' + a, [s * .33, .98, -.75], [s * .4, .5, -.6], .27, .18], ['shin' + a, [s * .4, .5, -.62], [s * .4, .15, -.8], .155, .13], ['shin' + a, [s * .4, .1, -.82], [s * .41, .085, -.5], .125, .115]); }
  const from = k.a.p.length / 3; k.sculpt(pr, { cell: .05, tris: p.tris, k: .11, soft: .08, lump: p.shag, lumpF: 9, paint: hide({ fur: p.fur, top: p.furTop, skin: p.skin, dark: p.paw, mange: p.mange, f: 2.3, ribs: [-.55, .3, .6, 1.2, 5], sock: .22,
    extra: (q, n, b, c) => { const in_ = b === 'jaw' && n.y > .2; if ((b === 'head' || b === 'jaw') && q.z > 1.32 && q.y < .97 && !in_) c.copy(muz); if (b === 'head' && q.z > 1.62 && q.y > .76) c.set(p.paw); /* the pale muzzle and the black nose: which end is the front, from any height */ if (in_) c.set(p.maw); } }) });
  // the hump is cut off level and a stele stands in its place; the right foreleg is cut above the elbow and a square post stands in for it
  slice(k, from, [0, 1.5, 0], [0, 1, 0], { only: (q, b) => b === 'chest' || b === 'hips' || b === 'neck', max: 12 }); slice(k, from, [0, .8, 0], [0, -1, 0], { only: (q, b) => b === 'armR' || b === 'foreR', max: 8 });
  k.on('chest'); slab(k, [0, 1.42, .3], .74 * p.slabs, 1.15 * p.slabs, .24, { line: .045, down: .032, rx: -.05 }); k.on('foreR'); bar(k, [.47, .88, .43], [.49, .0, .47], .36);
  for (const s of S) {
    k.on('fore' + AB(s)); if (s < 0) for (const x of [-.11, 0, .11]) k.push(s * .62 + x, .1, .87 - Math.abs(x) * .3 - s * x * .4, s * .42, 1.25, 0).lathe('bone', p.claw, [[.035, 0], [0, .2 * p.claws]], 3).pop();
    k.on('head').push(s * .09, .72, 1.52, 0, Math.PI, 0).lathe('bone', p.tooth, [[.028, 0], [0, .1]], 3).pop(); k.on('jaw').push(s * .075, .7, 1.42).lathe('bone', p.tooth, [[.025, 0], [0, .08]], 3).pop();
    k.on('head'); eye(k, p.eye, s * .2, 1.02, 1.375, .042 * p.eyes, [s * .7, .6, .4]); }
  const z = v => v * p.size; return k.done('brute', { at: { kind: 'bear', size: p.size, long: z(2.9), wide: z(.6), head: [0, z(.9), z(1.3)], muzzle: [0, z(.75), z(1.6)] } });
}
