import { Kit, rect } from '../kit.js';
import { C } from '../tokens.js';

const S = [-1, 1], PI = Math.PI;
/* ================= relay box: where a dark block gets switched back on ================= */
const LIT = C.relayLit, OUT = C.relayOut;
export default function makeRelay() {
  const k = new Kit(), grey = C.boxGrey, g2 = C.boxGreyDark; k.shadow(0, 0, 1.2, .9, .6);
  k.cbox('conc', C.boxPlinth, 0, 0, 0, 1.5, .18, .85, .03); k.cbox('paint', [grey, g2], 0, .18, 0, 1.25, 1.4, .58, .05); k.plan('paint', g2, rect(-.7, .7, -.36, .4), [[1.56, 0], [1.62, 0], [1.7, .12]], { cap: grey });
  for (const s of S) { k.cbox('paint', C.boxDoor, s * .3, .3, .3, .54, 1.16, .03, 0); for (let i = 0; i < 3; i++) k.cbox('dark', C.pitch, s * .3, 1.12 + i * .08, .32, .34, .03, .02, 0); } k.cbox('metal', C.steel, .07, .8, .33, .05, .22, .05, 0); k.cbox('paint', C.boxSign, -.3, .62, .32, .2, .2, .012, 0);
  k.push(.95, 0, -.05).lathe('dark', [C.gunmetal, C.gunmetal, C.gunmetal], [[.17, 0], [.17, .3], [.07, .38], [.055, 4.7]], 7).pop(); k.tube('dark', C.gunmetal, [.95, .5, -.05], [.6, .5, -.05], .05, .05, 5);
  k.push(.95, 4.7, -.05).lathe('dark', C.gunmetal, [[.05, 0], [.2, .06], [.2, .1]], 8).pop(); k.push(.95, 5.2, -.05).lathe('dark', [C.gunmetal, C.hullDeep], [[.27, 0], [.08, .16], [0, .18]], 8).pop(); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .4; k.tube('dark', C.gunmetal, [.95 + Math.cos(a) * .2, 4.78, -.05 + Math.sin(a) * .2], [.95 + Math.cos(a) * .2, 5.22, -.05 + Math.sin(a) * .2], .015, .015, 3); }
  for (const [n, c] of [['lit', LIT], ['dark', OUT]]) { k.bone(n, 'root', .95, 5, -.05); k.push(.95, 4.8, -.05).lathe('glow', c, [[.13, 0], [.16, .2], [.11, .4], [0, .42]], 7).pop(); k.cbox('glow', c, .3, 1.36, .325, .12, .05, .02, 0); k.halo(c, n === 'lit' ? .9 : .75, .95, 5, -.05, 1.2, .011); k.pool(c, .17, .7, .2, 4, 4, .2); }
  return k.occlude(.14).done();
}
