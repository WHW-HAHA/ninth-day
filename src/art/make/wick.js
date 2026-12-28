import { Kit, rect } from '../kit.js';
import { C } from '../tokens.js';

const S = [-1, 1], PI = Math.PI;
/* ================= wick: six people, each carrying a small lantern on the back ================= */
export const SQUAD = [[-1.05, 1.5, 1], [1.15, 1.35, 1], [-2.2, .1, 0], [2.3, -.1, 0], [-.75, -1.25, 0], [1.0, -1.5, 0]];  // x, z, kneels when aiming
export default function makeWick(p, { team }) {
  const k = new Kit();
  SQUAD.forEach(([X, Z], i) => {
    const lead = i === 4, n = 'm' + i; k.push(X, 0, Z, 0, 0, 0, p.size); k.bone(n, 'root', 0, 0, 0); k.shadow(0, 0, .85, .85, .6); k.pool(p.lantern, p.lanternPool, 0, -.3, 1.7, 1.7); k.bone(n + 'body', n, 0, 0, 0);
    for (const s of S) { const a = s < 0 ? 'L' : 'R'; k.bone(n + 'thigh' + a, n + 'body', s * .13, .9, 0); k.loft('cloth', p.deep, [rect(s * .13 - .1, s * .13 + .1, -.12, .12), rect(s * .14 - .08, s * .14 + .08, -.09, .1)].map((r, j) => r.map(([x, z]) => [x, j ? .46 : .96, z])), { cap: false });
      k.bone(n + 'shin' + a, n + 'thigh' + a, s * .14, .48, 0); k.loft('cloth', p.deep, [rect(s * .14 - .08, s * .14 + .08, -.09, .09), rect(s * .15 - .06, s * .15 + .06, -.07, .07)].map((r, j) => r.map(([x, z]) => [x, j ? .1 : .5, z])), { cap: false }); k.cbox('rubber', C.pitch, s * .15, 0, .05, .15, .13, .32, 0); }
    k.bone(n + 'torso', n + 'body', 0, .92, 0);
    k.loft('cloth', p.hullDark, [rect(-.19, .19, -.13, .13), rect(-.24, .24, -.15, .16)].map((r, j) => r.map(([x, z]) => [x, j ? 1.2 : .86, z])), { cap: false });
    k.plan('cloth', [p.hullDark, team], rect(-.42 * p.cape, .42 * p.cape, -.33, .25, .15), [[.98, -.04], [1.53 - .25 * p.teamBand, .05], [1.53, .21]], { cap: p.hullDark });  // short rain cape, high-visibility shoulders
    k.cbox('cloth', p.cloth, 0, .98, -.36, .42, .44, .24, .06);  // pack
    k.push(0, 0, .02).lathe('dark', [C.humanSkin, p.metal, p.hullDark], [[.11, 1.5], [.21, 1.67], [.19, 1.82], [0, 1.91]], 6).pop();
    k.tube('dark', p.metal, [0, 1.36, -.4], [0, 1.78, -.5], .02, .02, 3);  // lantern on a short hook, clear of the head
    k.cbox('glowS', p.lantern, 0, 1.58, -.56, .13, .17, .13, 0); k.cbox('dark', C.pitch, 0, 1.75, -.56, .16, .04, .16, 0); k.halo(p.lantern, p.lanternHalo, 0, 1.66, -.56, p.lanternSize, .0045);
    if (lead) k.tube('dark', p.steel, [-.18, 1.4, -.42], [-.3, 3.0, -.6], .016, .01, 3);
    k.bone(n + 'arms', n + 'torso', 0, 1.36, .05);
    for (const s of S) { const h = s < 0 ? [-.02, 1.22, .62] : [.14, 1.18, .3], e = [s * .36, 1.1, .2]; k.tube('cloth', p.hullDark, [s * .3, 1.4, .02], e, .09, .075, 4); k.tube('cloth', p.hullDark, e, h, .075, .055, 4); }
    k.cbox('dark', p.metal, .1, 1.2, .42, .075, .13, .85, 0); k.tube('dark', C.pitch, [.1, 1.28, .8], [.1, 1.28, 1.3], .03, .025, 3);
    k.pop();
  });
  return k.occlude(.13, .8).done('hard', { at: { size: p.size } });
}
