import * as THREE from 'three';
import { Kit, rect } from '../kit.js';
import { C } from '../tokens.js';
import { DRONE, addDrone } from './drone.js';

const S = [-1, 1], PI = Math.PI;
/* ================= wick: four people in a diamond. In front the gunner with the gatling, left the rocket man, right the drone operator, behind them the medic =================
   At playing distance a man is 15 to 20 pixels: each is told by one big thing on his back or over his head, never by a detail. */
export const SQUAD = [[.5, 2.5, 0], [-2.75, -.1, 1], [2.8, -.45, 1], [-.65, -2.8, 0]];  // x, z, kneels when aiming
export const ROLES = ['gunner', 'rocketeer', 'operator', 'medic'];
/** Where the drone rests while nobody flies it (portraits): over the operator's shoulder. */
export const PERCH = [2.2, 4.1, -1.3];
/** A thin ring on the ground in the team colour. */
function ring(k, team, a, r0, r1, n) { const c = new THREE.Color(team), P = (r, j) => [Math.cos(j / n * 2 * PI) * r, .07, Math.sin(j / n * 2 * PI) * r], q = [[a, 0], [a, 0], [a, 0]]; for (let j = 0; j < n; j++) { k.fxTri([P(r0, j), P(r1, j + 1), P(r1, j)], q, 7, c); k.fxTri([P(r0, j), P(r0, j + 1), P(r1, j + 1)], q, 7, c); } }
/** A plus sign from two crossing bars of three quads, on the plane through o along the unit vectors u (right) and v (up). */
function cross(k, col, o, u, v, r, w) { const P = (a, b) => new THREE.Vector3(...o).addScaledVector(u, a).addScaledVector(v, b), q = (a0, a1, b0, b1) => [[P(a0, b0), P(a1, b0), P(a1, b1), col], [P(a0, b0), P(a1, b1), P(a0, b1), col]]; k.emit('cloth', [...q(-w, w, -r, r), ...q(-r, -w, -w, w), ...q(w, r, -w, w)]); }
/** lite: the same people and the same moving parts with about half the triangles, for far away and for weak devices. */
export default function makeWick(p, { team, lite }) {
  const k = new Kit(), muzzle = []; let eject = null, big = null, tube = null, breech = null; const V = (...a) => new THREE.Vector3(...a), n3 = lite ? 3 : 4;
  /** A rifle in both hands, on whatever bone is current. */
  const rifle = (x, y, z0, g, scope) => { k.cbox('metal', p.gunBody, x, y - .08, z0 + .3 * g, .14, .17, .78 * g, 0); if (scope !== null && !lite) k.cbox('dark', p.metal, x, y - .26, z0 + .3 * g, .08, .2, .12, 0); if (scope && !lite) k.cbox('dark', p.metal, x, y + .09, z0 + .3 * g, .08, .08, .26, 0); k.tube('metal', p.barrel, [x, y + .02, z0 + .68 * g], [x, y + .02, z0 + 1.28 * g], .058, .05, 3); return [x, y + .02 - 1.36, z0 + 1.3 * g - .05]; };
  SQUAD.forEach(([X, Z], i) => {
    const gun = i === 0, rocket = i === 1, lead = i === 2, medic = i === 3, n = 'm' + i, w = gun ? p.gunnerWide : rocket ? p.rocketSlim : 1, h = p.helmet, G = p.gun, W = v => v * w;
    k.push(X, 0, Z, 0, 0, 0, p.size); k.bone(n, 'root', 0, 0, 0); k.shadow(0, 0, .95, .95, .7); k.pool(p.lantern, p.lanternPool, 0, -.25, 1.6, 1.6); ring(k, team, p.ring, .74, .86, lite ? 8 : 12); k.bone(n + 'body', n, 0, 0, 0);
    for (const s of S) { const a = s < 0 ? 'L' : 'R', q = W(.15); k.bone(n + 'thigh' + a, n + 'body', s * .13, .9, 0); k.loft('cloth', p.deep, [rect(s * q - .12, s * q + .12, -.13, .13), rect(s * q - .09, s * q + .09, -.1, .11)].map((r, j) => r.map(([x, z]) => [x, j ? .44 : .98, z])), { cap: false });
      k.bone(n + 'shin' + a, n + 'thigh' + a, s * .14, .48, 0); k.loft('cloth', p.deep, [rect(s * q - .1, s * q + .1, -.1, .1), rect(s * q - .075, s * q + .075, -.08, .08)].map((r, j) => r.map(([x, z]) => [x, j ? .1 : .5, z])), { cap: false }); if (!lite) k.cbox('rubber', C.pitch, s * q, 0, .05, .18, .15, .37, 0); }
    k.bone(n + 'torso', n + 'body', 0, .92, 0);
    k.loft('cloth', p.jacket, [rect(-W(.23), W(.23), -.16, .17), rect(-W(.27), W(.27), -.17, .18)].map((r, j) => r.map(([x, z]) => [x, j ? 1.26 : .84, z])), { cap: false });
    k.plan('cloth', [p.jacket, team], rect(-W(.49), W(.49), -.36, .3, .13), [[1.12, -.03], [1.46 - .2 * p.teamBand, .02], [1.54, .15]], { cap: p.jacket });          // shoulders: the one bright field
    // helmet: wide brim, pale crown, so a head is a head from above; the medic's is dark, with a white cross on top that shows whichever way he faces
    const crown = medic ? p.medicDark : p.helmetCol; k.push(0, 0, .04).lathe('paint', [C.humanSkin, C.pitch, crown, crown], [[.12, 1.48], [.17 * h, 1.62], [.29 * h, 1.66], [.23 * h, 1.66 + .17 * h], [0, 1.66 + .28 * h]], lite ? 5 : 6).pop();
    if (medic) cross(k, p.cross, [0, 1.70 + .28 * h, .04], V(1, 0, 0), V(0, 0, -1), .26 * h, .085 * h);
    if (gun) {                                                    // a round drum on the back, a belt over the hip to the gun
      k.push(.0, 1.17, -.3, 0, -PI / 2).lathe('metal', [p.drum, p.drum, p.drumLid], [[.36 * p.drumSize, 0], [.4 * p.drumSize, .1], [.36 * p.drumSize, .26], [0, .28]], 6, { flat: true }).pop();
      k.bone('belt', n + 'torso', W(.34), 1.08, -.36);                // only there while the gatling is in his hands
      k.tube('metal', p.brass, [W(.34), 1.08, -.36], [W(.52), .98, .06], .065, .06, 3); k.tube('metal', p.brass, [W(.52), .98, .06], [.32, 1.14, .5], .06, .055, 3); k.on(n + 'torso');
    } else if (lead) {                                            // radio, whip aerial with a scrap of team colour: he talks to the drone and waves the others on
      k.cbox('paint', p.pack, 0, 1.0, -.38, .5, .5, .24, lite ? 0 : .05);
      k.tube('metal', p.steel, [-.18, 1.45, -.4], [-.24, 2.2, -.46], .026, .02, 3); if (!lite) k.tube('metal', p.steel, [-.24, 2.2, -.46], [-.42, 1.5 + p.aerial, -.8], .02, .014, 3);
      const P = [[-.33, 1.5 + .66 * p.aerial, -.63], [-.42, 1.5 + p.aerial, -.8], [-.5, 1.5 + .8 * p.aerial, -1.5]].map(v => V(...v)); k.emit('cloth', [[P[0], P[1], P[2], team], [P[0], P[2], P[1], team]]);
    } else if (medic) {                                           // a big square pack, dark, with a white cross that fills its back and its lid
      const m = p.medicPack, x = .33 * m, y0 = 1.42 - .74 * m, y1 = 1.5, z0 = -.2, z1 = z0 - .38 * m; k.loft('cloth', p.medicDark, [[[-x, y0, z0], [x, y0, z0], [x, y0, z1 - .06], [-x, y0, z1 - .06]], [[-x, y1, z0], [x, y1, z0], [x, y1, z1 + .08], [-x, y1, z1 + .08]]], { cap: p.cross });
      const v = V(0, y1 - y0, .14).normalize(); cross(k, p.cross, [0, (y0 + y1) / 2, (z1 + .01) - .015], V(-1, 0, 0), v, x * .92, x * .3);
    } else { k.cbox('cloth', p.pack, 0, .92, -.32, .34, .5, .18, 0); }   // the rocket man: a flat pack, the launcher lies across it
    { const x = gun ? -W(.34) : .24, z = gun ? -.34 : -.5, y = gun ? 1.6 : 1.34; if (!medic) { k.cbox('glowS', p.lantern, x, y, z, .12, .16, .12, 0); if (!lite) k.cbox('dark', C.pitch, x, y + .16, z, .16, .05, .16, 0); k.halo(p.lantern, p.lanternHalo, x, y + .08, z, p.lanternSize, .0024); } }
    k.bone(n + 'arms', n + 'torso', 0, 1.36, .05);
    const arm = (s, e, hnd) => { k.tube('cloth', p.jacket, [s * W(.34), 1.4, .02], e, .105, .085, n3); k.tube('cloth', p.jacket, e, hnd, .085, .06, n3); };
    if (gun) {                                                    // two guns: the rifle he fights with, and the gatling that rides on his back until it is needed. Both are drawn here in his hands; models.js hangs the other one on the back
      arm(-1, [-W(.44), 1.14, .22], [-.02, 1.2, .74]); arm(1, [W(.46), 1.08, .1], [.18, 1.12, .34]);
      { const x = .1, y = 1.22, z0 = .3; k.bone('rifle', n + 'torso', x, y, z0 + .3); muzzle[i] = rifle(x, y, z0, G * .92, null); }
      const x = .14, y = 1.12, g = G, z0 = .42; k.bone('gat', n + 'torso', x, y, z0 + .12); k.cbox('paint', p.gunBody, x, y - .17 * g, z0 + .12, .3 * g, .34 * g, .62, lite ? 0 : .05); if (!lite) k.cbox('dark', p.metal, x, y + .17 * g, z0 + .02, .08, .1, .34, 0); // housing, carry handle
      const L = 1.12 * g, z1 = z0 + .43, r = .105 * g; k.bone('barrels', 'gat', x, y, z1); const nb = lite ? 3 : 6;
      for (let b = 0; b < nb; b++) { const q = b / nb * PI * 2, c = Math.cos(q) * r, d = Math.sin(q) * r, f = lite ? 1.6 : 1; k.tube('metal', b % 2 ? p.barrel : p.metal, [x + c, y + d, z1], [x + c, y + d, z1 + L], .05 * g * f, .048 * g * f, 3, !lite, C.pitch); }
      for (const q of lite ? [.93] : [.34, .93]) k.tube('metal', p.steel, [x, y, z1 + L * q], [x, y, z1 + L * q + .07], r * 1.5, r * 1.5, lite ? 5 : 6, q > .5, p.steel);
      big = [x, y - 1.36, z1 + L]; eject = [x - .2 * g, y - 1.4, z0 + .1];
      k.bone('stand', n, x, 0, 1.0); const hub = [x, .78, 1.0]; for (const [a, b] of [[-.5, .42], [.5, .42], [0, -.55]]) k.tube('metal', p.metal, hub, [x + a, 0, 1 + b], .045, .03, 3); if (!lite) k.cbox('dark', p.metal, x, .72, 1, .16, .14, .2, 0);
    } else if (rocket) {                                          // his rifle, and the launcher drawn on his right shoulder; on the march models.js hangs it across his back
      const x = .1, y = 1.22, z0 = .3; arm(1, [W(.46), 1.1, .14], [.16, 1.18, .36]); arm(-1, [-W(.42), 1.1, .2], [-.02, 1.2, .3 + .36 * G]);
      k.bone('rifle1', n + 'torso', x, y, z0 + .3); muzzle[i] = rifle(x, y, z0, G, null);
      const X1 = .34, Y1 = 1.62, a = -.95 * p.tube, b = .82 * p.tube, r = p.bore, e = lite ? 5 : 6; k.bone('tube', n + 'torso', X1, Y1, .1);
      k.tube('paint', p.tubeCol, [X1, Y1, a], [X1, Y1, b], r, r, e); k.tube('dark', p.metal, [X1, Y1, a], [X1, Y1, a - .26], r, r * 1.75, e, true, C.pitch);                       // tube, flared breech
      if (!lite) { k.tube('paint', p.brass, [X1, Y1, b * .28], [X1, Y1, b * .28 + .16], r * 1.16, r * 1.16, e); k.cbox('dark', p.metal, X1 - .14, Y1 + .08, .3, .07, .2, .16, 0); }   // band, sight
      k.cbox('dark', p.metal, .2, 1.16, .34, .09, Y1 - 1.18, .11, 0); if (!lite) k.cbox('dark', p.metal, .14, 1.18, .76, .09, Y1 - 1.2, .1, 0);                                   // the two grips reach down to his hands
      k.bone('round', 'tube', X1, Y1, b); k.push(X1, Y1, b, 0, PI / 2).lathe('metal', [p.brass, p.brass, p.metal], [[r * .8, -.02], [r * 1.75, .2], [r * 1.5, .34], [0, .74]], e).pop();             // the warhead stands out in front, thicker than the tube
      tube = [X1, Y1 - 1.36, b + .6]; breech = [X1, Y1 - 1.36, a - .3];
    } else {
      const g = G * (lead ? .8 : .86), x = .1, y = 1.22, z0 = .3; arm(1, [W(.42), 1.1, .14], [.14, 1.16, .36]);
      if (lead) k.bone('sign', n + 'arms', -.34, 1.38, .04); arm(-1, [-W(.4), 1.1, .2], [-.02, 1.2, .3 + .36 * g]); if (medic) k.bone('rifle3', n + 'torso', x, y, z0 + .3); else k.on(n + 'arms');
      muzzle[i] = rifle(x, y, z0, g, medic ? null : false);
    }
    // the lamp of the torch under the barrel; its beam: src/game/beams.js
    { const t = [.1, 1.12, .3 + .85 * G]; k.on(n + 'arms'); k.halo(DRONE.lamp, p.torchGlow, ...t, .16); }
    k.pop();
  });
  // a faint field of the team colour between the four: each corner hangs on one of them, so it stretches as they spread out
  { const f = k.f, n = f.p.length / 3, T = [0, 1, 3, 0, 3, 2], c = new THREE.Color(team); for (let t = 0; t < 6; t += 3) k.fxTri(T.slice(t, t + 3).map(i => [SQUAD[i][0], .055, SQUAD[i][1]]), [0, 1, 2].map(() => [p.field, 0]), 8, c); T.forEach((i, j) => { f.i[(n + j) * 4] = k.idx('m' + i); }); }
  // the drone
  k.bone('drone', 'root', ...PERCH); addDrone(k, DRONE, team, ...PERCH, lite);
  const m = v => v.map(q => q * p.size); return k.occlude(.13, .75).done('hard', { at: { size: p.size, muzzle: muzzle.map(m), big: m(big), eject: m(eject), tube: m(tube), breech: m(breech), perch: PERCH } });
}
