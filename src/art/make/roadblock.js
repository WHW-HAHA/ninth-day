import { Kit } from '../kit.js';
import { rng } from '../../builder.js';
import { C } from '../tokens.js';

/* ================= a heap across a street (C-097): one stretch of it, w metres wide, outside is +z. A squad unfolds crates, fills them, and leans armour plates against them. st: 0 whole, 1 battered =================
   The camera looks down steeply, so what is read is the plan: a pale row of filled crates two metres deep, and in front of it the slope of the plates with a striped band, ours. */
const S = [-1, 1];
export default function makeRoadblock(p, { st = 0, w = 2.4 } = {}) {
  const k = new Kit(), R = rng(29 + st * 7), h = w / 2, sand = [C.sandA, C.sandC], bag = (x, y, z, ry) => k.scaled(x, y, z, 1.05, 1, .66, q => q.lathe('cloth', R.pick([C.sandA, C.sandB, C.sandC]), [[.44, 0], [.5, .12], [.38, .27], [0, .31]], 6), ry);
  // the crates: steel frame, sand to the brim
  for (const [i, s] of S.entries()) { const sunk = st && s > 0, y = sunk ? .62 : 1.12; k.push(s * h * .5 + (sunk ? .1 : 0), 0, -.55 - (sunk ? .3 : 0), st ? s * .13 : 0, 0, sunk ? .16 : 0);
    k.cbox('metal', [C.gunmetal, C.steel], 0, 0, 0, h - .05, y, 1.3, .04); k.cbox('cloth', sand[i], 0, y - .02, 0, h - .26, .13, 1.06, .05); k.pop(); }
  // the plates, leaning on them: dark steel, the band across the middle
  for (const s of S) { const off = st && s > 0; k.push(s * h * .5 + (off ? .22 : 0), 0, off ? .95 : .62, off ? .5 : 0, off ? -1.25 : -.62, 0);
    k.cbox('metal', [C.steel, C.gunmetal], 0, 0, 0, h - .06, 1.62, .1, .04); for (let j = 0; j < 4; j++) k.cbox('paint', j % 2 ? C.pitch : C.markAmber, (j - 1.5) * (h - .1) / 4, .74, .06, (h - .1) / 4, .5, .025, 0); k.pop(); }
  if (!st) { bag(-h * .5, 1.2, -.35, .25); bag(h * .42, 1.2, -.75, -.3); } else { bag(h * .3, 0, 1.6, .8); bag(-h * .2, 0, 1.35, -.5); bag(h * .7, .5, -.9, .2); }
  // the lamp on its corner, hooded, as on everything we hold
  k.cbox('dark', C.arsHood, -h + .16, 1.1, -1.05, .16, .62, .16, 0); k.cbox('dark', C.arsHood, -h + .16, 1.8, -.98, .36, .08, .36, 0); if (!st) k.cbox('glow', C.arsLamp, -h + .16, 1.68, -.98, .26, .12, .26, 0);
  k.shadow(0, 0, h + .25, 1.9, .55); return k.occlude(.2, .7).done();
}
