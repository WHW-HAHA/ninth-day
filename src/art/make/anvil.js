import { Kit, grow, rect } from '../kit.js';
import { C } from '../tokens.js';

const S = [-1, 1], PI = Math.PI;
/* ================= anvil: wide, low, turret set back, two long barrels ================= */
export default function makeAnvil(p, { team }) {
  const k = new Kit();
  k.shadow(0, 0, 3.1, 4.3, .8); k.throwLight(p.lamp, p.lampThrow, -1.55, 3.3, 2.6, 9); k.throwLight(p.lamp, p.lampThrow, 1.55, 3.3, 2.6, 9); k.pool(p.tail, p.tailPool, 0, -4.1, 2.6, 1.3);
  for (const s of S) {
    k.side('rubber', C.rubber, [[-3.15, .5], [-2.8, .08], [2.45, .08], [3.25, .62], [3.3, .95], [2.95, 1.2], [-3.05, 1.2], [-3.3, .9]], Math.min(s * 1.3, s * 2.06), Math.max(s * 1.3, s * 2.06), .05);
    for (const z of [2.7, -2.68]) { k.bone('link' + (z > 0 ? 'F' : 'R') + (s < 0 ? 'L' : 'R'), 'root', s * 1.68, .7, z); for (let i = 0; i < 7; i++) k.push(s * 1.68, .7, z, 0, i / 7 * PI * 2).cbox('dark', p.steel, 0, .53, 0, .8, .13, .2, 0).pop(); }
    k.on('root');
  }
  k.bone('hull', 'root', 0, .55, 0);
  for (const s of S) {
    // skirts: separate plates, one knocked loose
    [[-2.42, 1.5], [-.86, 1.5], [.7, 1.5], [2.22, 1.42]].forEach(([z, l], i) => { const off = s < 0 && i === 2; k.push(s * 2.2, off ? .5 : .42, z, 0, off ? .05 : 0, s * (off ? .2 : .07)).plan('paint', i % 2 ? p.hullDark : p.hull, rect(-.05, .05, -l / 2, l / 2), [[0, 0], [.8 * p.skirt, 0], [.86 * p.skirt, .02]]).pop(); });
    k.plan('paint', p.hullDark, [[s * 1.25, -2.95], [s * 2.2, -2.95], [s * 2.2, 2.4], [s * 1.98, 2.86], [s * 1.25, 2.86]], [[1.18, 0], [1.27, 0], [1.3, .04]]);
    k.cbox('dark', p.metal, s * 1.68, 1.28, 2.62, .46, .3, .4, .06); k.cbox('glow', p.lamp, s * 1.68, 1.36, 2.83, .3, .15, .04, 0); k.halo(p.lamp, p.lampHalo, s * 1.68, 1.43, 2.94, .5, .003); k.cbox('glow', p.tail, s * 1.85, 1.3, -2.94, .26, .1, .05, 0);
    k.cbox('paint', p.hullDark, s * 1.8, 1.28, -2.1, .62, .3, 1.35, .05); // stowage bins
  }
  k.side('paint', [p.deep, p.hull, p.deep], [[-3.05, .45], [2.5, .45], [3.42, .98], [3.3, 1.16], [1.75, 1.62], [-2.7, 1.62], [-3.25, 1.35]], -1.32, 1.32, .1);
  k.cbox('paint', p.hull, 1.86, 1.28, .55, .5, .22, 1.5, .04);
  for (let i = -2; i <= 2; i++) k.push(i * .37, 1.42, 2.42, 0, .285).cbox('dark', p.metal, 0, 0, 0, .3, .12, .42, .03).pop();  // spare track links on the glacis
  for (const s of S) k.push(s * .92, 1.06, 3.38, 0, 1.2).cbox('dark', p.steel, 0, -.05, 0, .14, .16, .22, 0).pop();
  k.push(-.72, 1.62, 1.28).lathe('paint', [p.deep, p.hullDark], [[.34, 0], [.34, .08], [0, .1]], 9).pop();
  k.cbox('dark', C.pitch, .62, 1.6, 1.25, .95, .03, .62, 0); for (let i = 0; i < 4; i++) k.push(.62, 1.63, 1.02 + i * .155, 0, -.5).cbox('dark', p.steel, 0, 0, 0, .9, .02, .09, 0).pop();
  k.tube('dark', p.metal, [-1.5, 1.34, 2.5], [-1.62, 1.34, -1.4], .045, .045, 4);  // tow cable
  k.cbox('dark', C.pitch, 0, 1.45, -3.02, 1.9, .16, .3, 0);

  const tz = -.85; k.bone('turret', 'hull', 0, 1.62, tz);
  k.push(0, 1.62 - 1.62 * p.turret, tz, 0, 0, 0, p.turret);
  k.push(0, 1.58, 0).lathe('dark', C.pitch, [[1.35, 0], [1.35, .16]], 14).pop();
  const pl = [[-.72, 1.72], [-1.52, .62], [-1.6, -1.15], [-1.12, -1.85], [1.12, -1.85], [1.6, -1.15], [1.52, .62], [.72, 1.72]];
  k.plan('paint', [p.hullDark, p.hull, p.hull], pl, [[1.7, .3], [1.98, 0], [2.38, .22], [2.44, .3]], { cap: p.hull });
  const roof = [[-.98, .82], [-1.2, .4], [-1.22, -1.0], [-.82, -1.5], [.82, -1.5], [1.22, -1.0], [1.2, .4], [.98, .82]].map(grow(p.teamArea, 0, -.34)); k.plan('paint', team, roof, [[2.43, 0], [2.49, .03]]);  // team colour: one clean plate
  k.plan('paint', p.hullDark, [[-.8, .72], [.8, .72], [.5, 1.3], [-.5, 1.3]], [[2.42, 0], [2.56, .05]]);  // mantlet cover
  k.push(-.5, 2.44, -1.0).lathe('dark', [p.metal, p.hullDark, p.deep], [[.36, 0], [.34, .18], [.25, .24], [0, .24]], 9).pop();
  k.cbox('paint', p.hullDark, .0, 2.46, -.12, 2.1, .05, .1, 0);  // weld seam splitting the plate
  k.cbox('dark', p.metal, 1.16, 2.2, .42, .36, .42, .5, .05); k.push(1.16, 2.6, .5, 0, PI / 2 + .1).lathe('dark', [p.metal, p.steel], [[.13, -.2], [.17, .1], [.14, .13]], 7).pop(); k.push(1.16, 2.6, .5, 0, PI / 2 + .1).lathe('glow', p.lamp, [[.14, .11], [0, .12]], 7).pop();   // searchlight
  for (const s of S) k.push(s * 1.55, 2.0, .35, -s * .55, 0, 0).cbox('dark', p.metal, 0, 0, 0, .2, .26, .5, .04).pop();  // smoke launchers
  k.cbox('dark', p.deep, 0, 1.92, -2.12, 2.0, .34, .5, .04); k.tube('cloth', p.cloth, [-.92, 2.36, -2.1], [.5, 2.36, -2.1], .2, .2, 7); k.cbox('cloth', p.hullDark, .8, 2.24, -2.12, .4, .26, .42, .06); // bustle rack
  k.tube('dark', p.metal, [-1.2, 2.35, -1.55], [-1.36, 4.3, -2.1], .022, .01, 3);
  k.bone('gun', 'turret', 0, 2.04, 1.1); k.cbox('dark', p.metal, 0, 1.76, 1.55, 1.66, .56, .62, .1);
  for (const s of S) { k.bone(s < 0 ? 'barrelL' : 'barrelR', 'gun', s * .45, 2.05, 1.7); k.push(s * .45, 2.05, 1.75, 0, PI / 2).lathe('metal', [p.hull, p.hull, p.steel, p.steel, p.steel, p.metal, p.steel, C.pitch], [[.25, 0], [.23, 1.45], [.15, 1.5], [.13, 4.1], [.23, 4.14], [.23, 4.75], [.17, 4.8], [0, 4.7]].map(([r, y]) => [r * p.gunThick, y * p.gunLength]), 7).pop(); }
  k.pop();
  return k.occlude(.2).done('hard', { at: { muzzle: [0, 0, 4.9 * p.gunLength * p.turret] } });
}
