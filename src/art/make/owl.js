import { Kit, grow } from '../kit.js';
import { C } from '../tokens.js';

const S = [-1, 1], PI = Math.PI;
/* ================= owl: two big ducted rotors like a pair of eyes, needle tail ================= */
export default function makeOwl(p, { team }) {
  const DX = p.ductOut, DR = p.duct;  // duct offset and outer radius
  const k = new Kit(); k.bone('ground', 'root', 0, 0, 0); k.shadow(0, 0, 4.4, 2.6, .5); k.pool(p.beam, p.beamPool, 0, 2.2, 4.4, 4.4);
  k.bone('body', 'root', 0, 0, 0);
  const sec = (z, w, lo, hi, c = .32) => { const h = hi - lo, m = lo + h * .5; return [[-w * .55, lo, z], [w * .55, lo, z], [w, m - h * c * .5, z], [w, m + h * c * .35, z], [w * .5, hi, z], [-w * .5, hi, z], [-w, m + h * c * .35, z], [-w, m - h * c * .5, z]]; };
  k.loft('paint', [p.hullDark, p.hull, p.hull, p.hullDark, p.hullDark, p.metal], [sec(3.15, .16, -.42, -.12), sec(2.7, .42, -.62, .12), sec(1.5, .66, -.75, .66), sec(-.3, .74, -.7, .78), sec(-1.7, .5, -.42, .6), sec(-2.5, .2, 0, .42), sec(-6.4, .09, .22, .4)]);
  k.loft('glass', C.glassDark, [[[-.24, .12, 2.72], [.24, .12, 2.72], [.45, .24, 2.3], [.33, .72, 1.5], [-.33, .72, 1.5], [-.45, .24, 2.3]], [[-.18, .22, 2.6], [.18, .22, 2.6], [.36, .36, 2.2], [.25, .84, 1.42], [-.25, .84, 1.42], [-.36, .36, 2.2]]]);
  k.plan('paint', team, [[-.3, .95], [.3, .95], [.36, -.9], [.12, -1.9], [-.12, -1.9], [-.36, -.9]].map(grow(p.teamArea, 0, -.4)), [[.74, 0], [.84, .05]]);
  k.cbox('dark', C.pitch, 0, .83, .55, .36, .1, .5, .02);
  for (const s of S) {
    const at = s * DX;
    k.loft('paint', p.hullDark, [[-.55, .1, -.25, .1], [.55, .1, .55, .1]].map((_, j) => { const x = j ? s * .95 : s * .5; return [[x, .05, .8 - j * .25], [x, .38, .6 - j * .2], [x, .38, -.75 + j * .2], [x, .05, -.9 + j * .25]]; }), { cap: false });
    // duct: dark barrel, pale outer skin, thin team-coloured lip
    k.push(at, 0, 0); k.bone(s < 0 ? 'ductL' : 'ductR', 'body', 0, 0, 0); k.lathe('paint', [p.hullDark, p.hull, team, p.deep, C.pitch], [[DR - .14, -.34], [DR, .02], [DR - .05, .36], [DR - .27, .46], [DR - .36, .3], [DR - .3, -.34]], 22);
    for (let i = 0; i < 3; i++) { const a = i * 2 * PI / 3 + (s > 0 ? .5 : -.5) + PI / 2; k.tube('dark', p.metal, [0, -.12, 0], [Math.cos(a) * (DR - .3), -.12, Math.sin(a) * (DR - .3)], .06, .05, 4); }
    k.lathe('dark', [p.metal, p.metal], [[.26, -.3], [.3, .1]], 8); k.cbox('glow', s < 0 ? C.navRed : C.navWhite, s * (DR + .02), .02, 0, .1, .14, .24, 0); k.halo(s < 0 ? C.navRed : C.navWhite, p.navHalo, s * (DR + .1), .09, 0, .4, .003); k.pop();
    k.bone(s < 0 ? 'rotorL' : 'rotorR', s < 0 ? 'ductL' : 'ductR', at, .16, 0); k.push(at, .16, 0);
    for (let i = 0; i < 4; i++) { const a = i * PI / 2; k.push(0, 0, 0, a); k.loft('dark', p.metal, [[[.2, .09, -.1], [.2, .13, -.1], [.2, 0, .14], [.2, -.04, .14]], [[DR - .4, .05, -.17], [DR - .4, .08, -.17], [DR - .4, .0, .16], [DR - .4, -.03, .16]]]); k.pop(); }
    k.lathe('dark', [p.steel, team], [[.3, -.02], [.24, .2], [0, .3]], 8); k.decal(4, C.rotorBlur, .10, 0, .1, 0, DR - .32, DR - .32); k.pop();
    k.on('body');
    k.push(s * .1, .3, -6.05, 0, 0, -s * .75).loft('paint', p.hull, [[[-.03, 0, .45], [.03, 0, .45], [.03, 0, -.4], [-.03, 0, -.4]], [[-.03, 1.25, -.25], [.03, 1.25, -.25], [.03, 1.25, -.75], [-.03, 1.25, -.75]]]).pop();
    k.cbox('paint', p.hullDark, s * .82, -.52, .1, .62, .12, .7, .03);     // stub wing, and under it the rocket pod: big enough to be seen from the street camera, its front full of holes
    k.push(s * 1.12, -.8, -.85, 0, PI / 2).lathe('paint', [p.hullDark, p.hull, p.hull, team, p.metal], [[0, 0], [.24, .08], [.36, .3], [.36, 1.55], [.36, 1.75], [.33, 1.8]], 10).lathe('dark', C.pitch, [[.33, 1.8], [0, 1.77]], 10).pop();
    for (let i = 0; i < 7; i++) { const a = i * PI / 3, r = i ? .21 : 0; k.push(s * 1.12 + Math.cos(a) * r, -.8 + Math.sin(a) * r, .93, 0, PI / 2).lathe('metal', p.steel, [[.085, 0], [.07, .05]], 6).pop(); }
  }
  k.cbox('dark', C.pitch, 0, -.86, 1.15, .4, .16, .4, 0); k.push(0, -.84, 1.15, 0, PI).lathe('glow', p.beam, [[.17, 0], [.15, .08], [0, .1]], 8).pop();
  k.bone('gun', 'body', 0, -.62, 2.1); k.push(0, -.95, 2.1).lathe('dark', [C.pitch, p.metal, p.metal], [[0, 0], [.2, .04], [.26, .2], [.2, .36]], 8).pop(); for (const s of S) k.tube('metal', p.steel, [s * .09, -.8, 2.2], [s * .09, -.8, 3.9], .055, .045, 5, true, C.pitch);
  k.bone('beam', 'root', 0, -.8, 1.15); k.shaft(p.beam, p.beamShaft, [0, -.8, 1.15], [0, -1.8, 1.15], .14, 1, 18);
  return k.occlude(.2).done('hard', { at: { muzzle: [0, -.18, 1.9], podL: [-1.12, -.8, 1.1], podR: [1.12, -.8, 1.1] } });
}
