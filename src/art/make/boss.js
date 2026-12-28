import { Kit } from '../kit.js';
import { rng } from '../../builder.js';

const S = [-1, 1], PI = Math.PI;
/* ================= the lamp eater: a black hill on four limbs, dead street lamps in its back, a furnace for a chest ================= */
export default function makeBoss(p) {
  const k = new Kit(), R = rng(11), hide = p.hide, hide2 = p.hideTop; k.push(0, 0, 0, 0, 0, 0, p.size);
  k.shadow(0, -.3, 5.4, 6, .85); k.bone('floor', 'root', 0, 0, 6); k.pool(p.fire, p.firePool, 0, 6, 5.4, 5.4);
  k.bone('hips', 'root', 0, 3.2, -3).bone('spine', 'hips', 0, 3.4, -2.6).bone('chest', 'spine', 0, 4.4, -.8).bone('head', 'chest', 0, 6.4, 1.3).bone('jaw', 'head', 0, 6.05, 2.1);
  for (const s of S) { const a = s < 0 ? 'L' : 'R'; k.bone('arm' + a, 'chest', s * 2.5, 5.6, 1.0).bone('fore' + a, 'arm' + a, s * 3.6, 3.1, 2.0).bone('hand' + a, 'fore' + a, s * 3.8, 1.0, 3.0).bone('thigh' + a, 'hips', s * 1.6, 3.1, -3).bone('shin' + a, 'thigh' + a, s * 2.4, 1.6, -2.2); }
  const pr = [['hips', [-.9, 3.3, -3.3], [.9, 3.3, -3.3], 1.45, 1.45], ['spine', [0, 3.9, -2.6], [0, 4.9, -1.2], 1.7, 2.1, { sq: [1.3, 1, 1] }], ['chest', [0, 4.9, -.4], [0, 4.5, 1.9], 2.1, 1.75, { sq: [1.25, 1, 1] }], ['chest', [-1.1, 6.2, -1.1], [1.2, 6.5, -.5], 1.85, 1.7],
    ['head', [0, 6.5, .8], [0, 6.75, 1.9], 1.1, .8], ['head', [0, 6.75, 2.1], [0, 6.35, 3.2], .76, .42, { k: .3 }], ['jaw', [0, 5.95, 2.3], [0, 5.55, 3.15], .42, .26, { k: .15 }]];
  for (const s of S) { const a = s < 0 ? 'L' : 'R', q = s < 0 ? 1.08 : 1;
    pr.push(['arm' + a, [s * 2.5, 5.85, .6], [s * 3.5, 3.3, 1.9], 1.4 * q, .95 * q], ['fore' + a, [s * 3.6, 3.1, 2.0], [s * 3.8, 1.3, 2.9], .92 * q, 1.12 * q], ['hand' + a, [s * 3.8, .8, 3.0], [s * 3.7, .6, 4.1], .95 * q, .62 * q],
      ['thigh' + a, [s * 1.6, 3.1, -3], [s * 2.4, 1.7, -2.2], 1.2, .8], ['shin' + a, [s * 2.4, 1.6, -2.2], [s * 2.3, .55, -3.0], .75, .55], ['shin' + a, [s * 2.3, .45, -3.0], [s * 2.45, .38, -1.9], .5, .42]); }
  // the wound runs from under the jaw down the front of the barrel chest and faces up and forward, so it is seen from the game camera
  const W = p.wound, cut = [[[0, 6.05, 2.5], [0, 5.0, 3.35], .5 * W, .85 * W], [[0, 5.0, 3.35], [0, 3.1, 3.7], .85 * W, .4 * W]];
  k.sculpt(pr, { cell: .27, tris: p.tris, k: .5, ck: .3, cut, lump: p.lump, lumpF: 1.35, soft: .3, paint: (p, n, b, d) => { const limb = /arm|fore|hand|hips|thigh|shin/.test(b), g = Math.max(0, 1 - Math.max(0, d) / (b === 'chest' ? 1.5 : .8)); return limb ? [n.y > .5 ? hide2 : hide, [.46, 0, .16, 0]] : [n.y > .5 && d > 1 ? hide2 : hide, [.34, 0, .16, g > .85 ? 1 : g * .5]]; } });
  // ribs down the opening, like the bars of a grate; one has snapped
  k.on('chest'); [-.78, -.27, .24, .74].forEach((x, i) => { const A = [x * .8, 5.85, 3.0], B = [x * 1.12, 4.75, 3.86 - Math.abs(x) * .3], D = [x * .95, 3.25, 3.5 - Math.abs(x) * .2]; k.tube('bone', p.rib, A, B, .15, .12, 4); if (i === 2) k.tube('bone', p.rib, D, [x * 1.5, 3.95, 4.05], .13, .03, 4); else k.tube('bone', p.rib, B, D, .12, .15, 4); });
  k.on('head'); for (const s of S) for (let i = 0; i < 2; i++) k.push(s * (.16 + i * .08), 6.1, 3.35 - i * .4, 0, PI).lathe('bone', p.tooth, [[.08, 0], [0, .34]], 4).pop();
  k.on('jaw'); for (const s of S) for (let i = 0; i < 2; i++) k.push(s * (.14 + i * .08), 5.72, 3.2 - i * .4).lathe('bone', p.tooth, [[.07, 0], [0, .34]], 4).pop();
  // street lamps it has pulled up and stuck into itself: pole, bent arm, dead head
  const L = [['chest', -.9, 7.0, -.9, -.35, -.5, 4.6], ['chest', .8, 7.1, -.7, .3, -.35, 5.2], ['chest', 0, 7.2, -.1, -.05, .1, 4.2], ['chest', 1.6, 6.8, .1, .6, .05, 3.9], ['chest', -1.7, 6.8, .2, -.62, .1, 4.4], ['chest', -.2, 6.5, -1.9, -.1, -.9, 4.3], ['chest', 1.2, 6.3, -1.7, .45, -.85, 3.8], ['chest', -1.4, 6.2, -1.6, -.6, -.75, 3.6],
    ['armL', -2.8, 6.8, .7, -.95, .1, 3.7], ['armR', 2.8, 6.8, .6, .9, .2, 4.1], ['armR', 3.2, 6.4, 1.2, 1.15, .55, 2.9], ['spine', .4, 5.4, -3.0, .2, -1.05, 3.4], ['spine', -.7, 5.2, -3.0, -.35, -1.2, 3.0]];
  L.slice(0, p.lamps).forEach(([b, x, y, z, lx, lz, l0], i) => { k.on(b); const len = l0 * p.lampLength; const tip = [x + lx * len * .62, y + len * .86, z + lz * len * .62], base = [x - lx * .9, y - 1.1, z - lz * .9], a = R() * 6.28, r = 1.15 + R() * .5, end = [tip[0] + Math.cos(a) * r, tip[1] + (i % 3 ? .15 : -.7), tip[2] + Math.sin(a) * r];
    k.tube('dark', i % 4 ? p.pole : p.poleRust, base, tip, .15 * p.lampThick, .1 * p.lampThick, 4); k.tube('dark', p.pole, tip, end, .09 * p.lampThick, .07 * p.lampThick, 4);
    k.push(...end, -a + PI / 2, 0, 0).cbox('dark', p.lampHead, 0, -.12, .35, .5, .22, 1.15, 0).pop(); });
  for (const [a, b, c] of [[[-2.6, 9.3, .4], [-1.6, 7.6, -.2], [-.2, 10.4, 0]], [[1.6, 10.6, -1.6], [2.2, 8.0, -1.0], [4.6, 9.4, 1.0]]]) { k.on('chest'); const q = u => a.map((v, i) => v * (1 - u) ** 2 + 2 * b[i] * u * (1 - u) + c[i] * u * u); for (let i = 0; i < 4; i++) k.tube('dark', p.cable, q(i / 4), q((i + 1) / 4), .05, .05, 3); }  // torn cables
  return k.done('boss', { at: { muzzle: [0, -.5 * p.size, 2.1 * p.size], fire: p.fire } });
}
