import * as THREE from 'three';
import { Kit, rect } from '../kit.js';
import { rng } from '../../builder.js';
import { C } from '../tokens.js';

const S = [-1, 1], PI = Math.PI;
/* ================= barricade: outside is +z, w = road width ================= */
const FLOOD = C.flood;
/** nd: the jersey blocks of Block 8 at dusk (ART-321, after the master Tokyo 03): instead of the small band, two slanted orange stripes over both faces and the top, 0.36 + 0.2 + 0.36 m, 60 degrees to the ground. The same block, the same place; without nd nothing changes, so Shanghai, Tokyo and the baked models are what they were. */
const BANDS = (() => { const prof = [[.34, .22], [.15, .42], [.11, 1.0], [-.11, 1.0], [-.15, .42], [-.34, .22]], lean = y => (y - .6) * .577, e = .014, T = [];
  for (const x of [-.46, .1]) for (let i = 0; i + 1 < prof.length; i++) { const [z0, y0] = prof[i], [z1, y1] = prof[i + 1], l = Math.hypot(z1 - z0, y1 - y0); let nz = (y1 - y0) / l, ny = -(z1 - z0) / l; if (nz * (z0 + z1) / 2 + ny * ((y0 + y1) / 2 - .5) < 0) { nz = -nz; ny = -ny; }
    const P = (u, z, y) => new THREE.Vector3(x + u + lean(y), y + ny * e, z + nz * e), q = [P(0, z0, y0), P(.36, z0, y0), P(.36, z1, y1), P(0, z1, y1)], out = new THREE.Vector3().subVectors(q[1], q[0]).cross(new THREE.Vector3().subVectors(q[2], q[0])).dot(new THREE.Vector3(0, ny, nz)) > 0;
    T.push(out ? [q[0], q[1], q[2], C.hazard] : [q[0], q[2], q[1], C.hazard], out ? [q[0], q[2], q[3], C.hazard] : [q[0], q[3], q[2], C.hazard]); }
  return T; })();
export default function makeBarricade(p, { w, st, nd }) {
  const k = new Kit(), R = rng(71), h = w / 2, gap = st === 2 ? w * .24 : st === 1 ? 1.5 : 0, gx = st === 1 ? -w * .1 : 0, open = (x, r = .5) => gap && Math.abs(x - gx) < gap + r - .5;
  const sand = [C.sandA, C.sandB, C.sandC], bag = (x, y, z, ry = 0, rx = 0) => k.scaled(x, y, z, .92, .95, .56, q => q.lathe('cloth', R.pick(sand), [[.44, 0], [.5, .12], [.38, .27], [0, .31]], 6), ry + R.range(-.1, .1), rx);
  // concrete blocks: the front line
  const jersey = (x, z, ry, rx, rz, y = 0) => { k.push(x, y, z, ry, rx, rz).side('conc', C.jersey, [[-.36, 0], [.36, 0], [.34, .22], [.15, .42], [.11, 1.0], [-.11, 1.0], [-.15, .42], [-.34, .22]], -1.15, 1.15, .03); if (nd) k.emit('paint', BANDS); else { k.cbox('paint', C.hazard, 0, .62, .13, .5, .16, .05, 0); k.cbox('paint', C.hazardPale, .5, .62, .13, .5, .16, .05, 0); k.cbox('paint', C.hazardPale, -.5, .62, .13, .5, .16, .05, 0); } k.pop(); };
  const n = Math.floor(w / 2.55); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 2.55, off = open(x, 1.2); if (st === 2 && off) { if (i % 2) jersey(x * 1.1, -1.6 - R() * 1.5, R.range(-1, 1), PI / 2 * .98, 0, .35); continue; } if (st === 1 && off) { jersey(x + .2, .1, .75, .25, 0); continue; } jersey(x, 1.25, st ? R.range(-.16, .16) : R.range(-.03, .03), 0, 0); }
  // sandbags behind, higher at the ends, a firing notch in the middle
  for (let r = 0; r < 4; r++) for (let x = -h + .6 + (r % 2) * .42; x < h - .4; x += .86) { const top = Math.abs(x) > h * .52 ? 4 : Math.abs(x) > h * .2 ? 3 : 2; if (r >= top || (x > h * .22 && x < h * .22 + 4.6)) continue; if (open(x, r * .5)) { if (st === 1 ? R() < .5 : R() < .35) bag(x + R.range(-1, 1), 0, R.range(-2.6, 2.4), R() * 3); continue; } if (st === 1 && r === top - 1 && R() < .45) continue; bag(x, r * .27, .1 + R.range(-.05, .05)); if (r === 0) bag(x + .3, 0, -.5); }
  // a dead car shoved in sideways
  const cx = h * .22 + 2.35 + (st === 2 ? 1.6 : 0); k.push(cx, 0, st === 2 ? -1.3 : -.1, PI / 2 + (st ? .3 : .06) + (st === 2 ? .6 : 0), st === 1 ? .06 : 0, st ? -.12 : 0);
  k.side('paint', [C.wreckDark, C.wreck, C.wreckDark], [[-2.15, .38], [2.1, .38], [2.2, .7], [2.05, .95], [.95, 1.06], [-1.75, 1.08], [-2.2, .95]], -.92, .92, .08); k.plan('glass', C.glassDark, rect(-.8, .8, -1.6, .85), [[1.05, 0], [1.42, .2]]); k.plan('paint', C.wreck, rect(-.62, .62, -1.42, .5, .1), [[1.4, 0], [1.5, .04]]); k.cbox('dark', C.wreckRust, 0, 1.0, 1.45, 1.3, .06, .9, 0);
  for (const s of S) for (const z of [-1.35, 1.35]) k.push(s * .7, .33, z, 0, 0, -s * PI / 2).lathe('rubber', [C.rubber, C.steel], [[.34, .0], [.34, .22], [0, .2]], 8).pop(); for (const s of S) { k.cbox('dark', C.steel, s * .68, .62, 2.12, .34, .16, .08, 0); k.cbox('dark', C.wreckTail, s * .72, .68, -2.14, .3, .14, .08, 0); } k.pop();
  // steel crosses out in front
  for (const x of [-h * .62, -h * .02, h * .6]) { if (st === 2 && Math.abs(x) < h * .3) continue; const j = st ? R.range(-.8, .8) : 0; k.push(x + j, .62, 3.1 + j * .4, R.range(0, 1.5), st ? R.range(-.5, .5) : 0); for (const [a, b] of [[[-.7, -.6, -.4], [.7, .6, .4]], [[.7, -.6, -.4], [-.7, .6, .4]], [[0, -.5, .8], [0, .6, -.8]]]) k.tube('metal', C.crossRust, a, b, .09, .09, 4, true); k.pop(); }
  // barbed wire: a loose coil along the concrete
  for (let x0 = -h + .4; x0 < h - .5; x0 += .28 * .5) { if (open(x0, .9)) continue; const f = q => { const a = q / .75 * PI * 2, sag = st ? .15 * Math.sin(q * 2) : 0; return [q + .1 * Math.sin(a * 2), 1.34 + sag + Math.cos(a) * .36, 1.3 + Math.sin(a) * .36]; }, a = f(x0), b = f(x0 + .14), r = .016; const A = a.map((v, i) => new THREE.Vector3(...a)), t = [new THREE.Vector3(...a), new THREE.Vector3(...b), new THREE.Vector3(b[0], b[1] + r, b[2] + r), new THREE.Vector3(a[0], a[1] + r, a[2] + r)]; k.emit('metal', [[t[0], t[1], t[2], C.wire], [t[0], t[2], t[3], C.wire], [t[0], t[2], t[1], C.wire], [t[0], t[3], t[2], C.wire]]); }
  // drums
  if (st < 2) for (const [x, z] of [[-h * .36, -1.35], [-h * .36 + .75, -1.5]]) k.push(x, st ? .3 : 0, z, .4, st && x < -h * .33 ? PI / 2 : 0).lathe('metal', [C.drumRust, C.drumRustLight, C.drumRust, C.drumLid], [[.3, 0], [.3, .42], [.32, .45], [.3, .88], [0, .86]], 9).pop();
  // two floodlight masts
  for (const s of S) { const dead = st === 2 || (st === 1 && s < 0), lean = st === 2 ? (s < 0 ? 1.35 : .5) : st === 1 && s < 0 ? .22 : 0; k.push(s * (h - .1), 0, -.55, 0, st === 2 && s < 0 ? -lean : 0, st === 2 && s < 0 ? 0 : s * lean);
    k.cbox('conc', C.mastFoot, 0, 0, 0, .7, .3, .7, .05); k.tube('dark', C.gunmetal, [0, .3, 0], [0, 5.5, 0], .1, .075, 6); k.cbox('dark', C.gunmetal, 0, 5.4, 0, 1.5, .1, .1, 0);
    for (const q of S) { k.push(q * .45, 5.45, .06, 0, .5).cbox('dark', C.gunmetal, 0, 0, 0, .66, .46, .24, .05); k.cbox(dead ? 'glass' : 'glow', dead ? C.glassDark : FLOOD, 0, .05, .13, .54, .34, .03, 0); k.pop(); }
    if (!dead) { k.halo(FLOOD, .8, 0, 5.65, .35, 1.3, .007); k.shaft(FLOOD, .07, [0, 5.6, .3], [-s * w * .16, .2, 17], .5, 5, 16); } k.pop(); if (!dead) k.throwLight(FLOOD, .13, s * h * .6, 3, h * .75, 24); }
  k.shadow(0, .4, h + .6, 2.4, st === 2 ? .3 : .55);
  if (st === 2) for (let i = 0; i < 26; i++) { const x = R.range(-h * .8, h * .8); k.push(x, 0, R.range(-3, 3.2), R() * 3, R.range(-.3, .3)).cbox(R() < .6 ? 'conc' : 'dark', R.pick([C.debrisA, C.debrisB, C.debrisC]), 0, 0, 0, R.range(.15, .55), R.range(.08, .28), R.range(.15, .5), 0).pop(); }
  return k.occlude(.25, .7).done();
}
