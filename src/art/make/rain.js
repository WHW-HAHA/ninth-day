import { Kit, grow, rect } from '../kit.js';
import { C } from '../tokens.js';

const S = [-1, 1], PI = Math.PI;
/* ================= rain: long thin six-wheeler, small cab, one raised box of tubes ================= */
export default function makeRain(p, { team }) {
  const k = new Kit();
  k.shadow(0, 0, 1.9, 5, .8); k.throwLight(p.lamp, p.lampThrow, -.8, 4.2, 2.1, 9); k.throwLight(p.lamp, p.lampThrow, .8, 4.2, 2.1, 9); k.pool(p.warn, p.warnPool, 0, -4.6, 2.6, 1.7);
  k.bone('hull', 'root', 0, .75, 0); k.cbox('dark', p.metal, 0, .8, -.2, .95, .3, 8, .04);
  // cab: short, forward-leaning
  k.side('paint', [p.deep, p.hull, p.deep], [[2.25, .82], [4.2, .82], [4.4, 1.2], [4.32, 1.72], [3.62, 2.5], [2.5, 2.58], [2.25, 2.4]], -1.16, 1.16, .1);
  k.loft('glass', C.glassDark, [[[-.98, 1.8, 4.28], [.98, 1.8, 4.28], [.86, 2.43, 3.71], [-.86, 2.43, 3.71]], [[-.98, 1.84, 4.32], [.98, 1.84, 4.32], [.86, 2.47, 3.75], [-.86, 2.47, 3.75]]]);
  for (const s of S) { k.plan('glass', C.glassDark, [[s * 1.1, 2.75], [s * 1.18, 2.75], [s * 1.18, 3.65], [s * 1.1, 3.65]], [[1.75, 0], [2.3, .0]]); k.cbox('dark', p.metal, s * 1.34, 1.85, 3.75, .16, .42, .1, 0);
    k.cbox('glow', p.lamp, s * .82, 1.08, 4.4, .26, .16, .08, 0); k.halo(p.lamp, p.lampHalo, s * .82, 1.16, 4.52, .5, .003); k.cbox('dark', p.metal, s * 1.0, .62, 4.3, .42, .28, .42, .05); }
  k.cbox('dark', p.metal, 0, .7, 4.42, 2.2, .3, .2, .05); k.plan('paint', team, rect(-.8, .8, 2.62, 3.42, .1).map(grow(p.teamArea, 0, 3.02)), [[2.52, 0], [2.6, .03]]); k.cbox('dark', p.deep, 0, 2.5, 2.44, 1.5, .14, .16, .03);
  // between cab and launcher: spare wheel lying flat, exhausts, tank, crate
  k.cbox('dark', p.deep, 0, 1.08, .55, 1.9, .14, 3.1, .03);
  k.push(-.32, 1.22, .95).lathe('rubber', [C.rubber, C.rubber, p.steel], [[.6, 0], [.6, .24], [.4, .33], [0, .24]], 11).pop();
  for (const s of S) k.tube('dark', p.metal, [s * .98, 1.1, 1.95], [s * .98, 2.75, 1.9], .1, .09, 6, true, C.pitch);
  k.push(-1.0, .72, .15, 0, PI / 2).lathe('metal', [p.hullDark, p.metal], [[.32, 0], [.32, 1.7], [0, 1.72]], 9).pop(); k.push(-1.0, .72, .15, 0, PI / 2).lathe('metal', p.metal, [[0, 0], [.32, 0]], 9).pop();
  k.cbox('paint', p.hullDark, 1.0, .72, 1.0, .52, .62, 1.6, .05); k.cbox('cloth', p.cloth, .72, 1.22, -.3, .55, .34, .8, .07); k.cbox('paint', p.hull, .78, 1.22, 1.25, .55, .3, .6, .05);
  for (const s of S) { k.plan('paint', p.hullDark, [[s * .72, -3.75], [s * 1.36, -3.55], [s * 1.36, -.85], [s * .72, -.65]], [[1.3, 0], [1.38, 0], [1.42, .04]]); k.cbox('glow', p.tail, s * 1.08, 1.12, -4.12, .2, .1, .05, 0); k.push(s * 1.05, .3, -4.0, 0, 0, s * .12).cbox('dark', p.steel, 0, 0, 0, .16, 1.0, .18, 0).pop(); k.cbox('dark', p.metal, s * 1.12, .2, -4.0, .4, .1, .4, .03); }
  k.push(0, 1.05, -2.3).lathe('dark', [C.pitch, p.metal], [[.95, 0], [.95, .22], [.7, .3]], 12).pop();
  [3.05, -1.45, -2.95].forEach((z, i) => S.forEach(s => { k.bone('wheel' + i + (s < 0 ? 'L' : 'R'), 'root', s * 1.0, .63, z); const x = s * (i ? .82 : .95); k.push(x, .63, z, 0, 0, -s * PI / 2).lathe('rubber', [C.rubber, C.rubber, p.metal], [[.63, 0], [.63, .34], [.46, .42], [0, .34]], 10).cbox('dark', p.steel, 0, .34, 0, .16, .07, .8, 0).pop(); }));
  k.bone('launcher', 'hull', 0, 1.35, -2.3); k.cbox('dark', p.deep, 0, 1.32, -2.75, 1.5, .5, 1.5, .08); for (const s of S) k.side('dark', p.metal, [[-3.75, 1.4], [-2.2, 1.4], [-2.9, 2.3], [-3.6, 2.3]], Math.min(s * .8, s * .98), Math.max(s * .8, s * .98));
  for (const s of S) k.tube('metal', p.steel, [s * .55, 1.75, -2.25], [s * .55, 3.0, -1.35], .09, .07, 5);
  k.bone('box', 'launcher', 0, 1.8, -3.3);
  // the box is authored level and tipped up by its rest rotation; it grows about its hinge
  k.push(0, 1.8 - 1.8 * p.box, -3.3 + 3.3 * p.box, 0, 0, 0, p.box);
  const z0 = -4.05, z1 = -.35, w = 1.32, y0 = 1.55;
  k.side('paint', p.hullDark, [[z0, y0], [z1 - .1, y0], [z1 - .1, y0 + 1.42], [z0, y0 + 1.42]], -w, w, .07);
  for (const s of S) k.cbox('paint', p.hull, s * (w + .02), y0 + .5, -2.6, .1, .4, 2.2, .03);
  k.plan('paint', team, rect(-1.08, 1.08, -3.75, -1.95, .16).map(grow(p.teamArea, 0, -2.85)), [[y0 + 1.39, 0], [y0 + 1.45, .03]]);
  for (const s of S) k.cbox('dark', p.metal, s * .98, y0 + 1.4, -1.2, .12, .09, 1.1, .02);
  k.cbox('dark', C.pitch, 0, y0 + .1, z1 - .16, 2.42, 1.22, .1, 0);  // dark face the tube mouths sit in
  k.cbox('dark', p.metal, 0, y0 - .06, z1 - .62, 2.78, 1.56, .2, .05);
  const tubes = []; [5, 4, 5].forEach((n, r) => { for (let i = 0; i < n; i++) tubes.push([(i - (n - 1) / 2) * .49, y0 + .29 + r * .42]); });
  for (const [x, y] of tubes) k.push(x, y, z1 - .1, 0, PI / 2).lathe('dark', [p.steel, C.pitch], [[.235 * p.tube, .1], [.175 * p.tube, .13], [0, -.02]], 6, { off: .5 }).pop();
  k.cbox('dark', C.pitch, 0, y0 + .12, z0 - .06, 2.2, 1.15, .1, 0); for (const s of S) { k.cbox('dark', p.metal, s * 1.05, y0 + 1.4, z0 + .16, .26, .07, .26, 0); k.push(s * 1.05, y0 + 1.46, z0 + .16).lathe('glow', p.warn, [[.1, 0], [.09, .13], [0, .17]], 6).pop(); k.halo(p.warn, p.warnHalo, s * 1.05, y0 + 1.55, z0 + .16, .45, .003); }
  k.pop();
  return k.occlude(.2).done('hard', { rest: { box: [-.5, 0, 0] }, at: { muzzle: [0, .45 * p.box, 3.1 * p.box], breech: [0, .45 * p.box, -1.1 * p.box] } });
}
