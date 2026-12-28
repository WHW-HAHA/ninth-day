import * as THREE from 'three';
import { Kit, rect } from '../kit.js';
import { C } from '../tokens.js';
import { DRONE, addDrone } from './drone.js';
import { SQUAD, PERCH } from './wick.js';
import { SYSTEM } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI;
/* ================= 灯芯 · 三个军械体系的四人小队（STYLE.md §7）。骨头、挂点、站位和 wick.js 一模一样，models.js 的动画不用改 =================
   四个角色还是靠背上的大件认：机枪手的弹鼓和加特林、火箭手的发射筒、无人机手的线盘和号旗、医疗兵的白十字包。
   三个体系靠三样东西分，都是俯视看得见的：
     头盔    中：宽檐圆盔，脑后一片护颈帘        美：扁而宽的盔，额前一个夜视仪座        俄：窄而高的钢盔，坐在一圈宽翻领里
     外套    中：过胯的雨披，下摆比肩宽          美：短夹克，胸前一块挂板，两条腿露着    俄：到膝的长大衣，下面是黑色高筒靴
     枪和筒  中：QBZ-191（中等长）、PF-98 粗筒   美：M4A1（短，枪口一截粗的消音器）、卡尔·古斯塔夫（细长筒，后面一个喇叭口）   俄：AK-12（最长，褐色护木）、RPG-7（细杆，前面露着一个大尖弹头）
   被围两年的小件只挑两样：每人背上的提灯（灯芯的灯，带罩）；无人机手背的是线盘，不是电台（静默里没有无线电，无人机拖着线飞）。 */
function ring(k, team, a, r0, r1, n) { const c = new THREE.Color(team), P = (r, j) => [Math.cos(j / n * 2 * PI) * r, .07, Math.sin(j / n * 2 * PI) * r], q = [[a, 0], [a, 0], [a, 0]]; for (let j = 0; j < n; j++) { k.fxTri([P(r0, j), P(r1, j + 1), P(r1, j)], q, 7, c); k.fxTri([P(r0, j), P(r0, j + 1), P(r1, j + 1)], q, 7, c); } }
function cross(k, col, o, u, v, r, w) { const P = (a, b) => new THREE.Vector3(...o).addScaledVector(u, a).addScaledVector(v, b), q = (a0, a1, b0, b1) => [[P(a0, b0), P(a1, b0), P(a1, b1), col], [P(a0, b0), P(a1, b1), P(a0, b1), col]]; k.emit('cloth', [...q(-w, w, -r, r), ...q(-r, -w, -w, w), ...q(w, r, -w, w)]); }
const V = (...a) => new THREE.Vector3(...a), quad = (k, cls, col, a, b, c, d) => k.emit(cls, [[V(...a), V(...b), V(...c), col], [V(...a), V(...c), V(...d), col]]);

const make = sys => function makeWick(p, { team, lite }) {
  const k = new Kit(), muzzle = [], band = SYSTEM[sys].band, cn = sys === 'cn', us = sys === 'us', ru = sys === 'ru'; let eject = null, big = null, tube = null, breech = null; const n3 = lite ? 3 : 4;
  /** A rifle in both hands, on whatever bone is current. The three differ in length and in what sits at the muzzle. */
  const rifle = (x, y, z0, g, mag) => {
    const len = cn ? 1.2 : us ? 1.06 : 1.28, body = cn ? .72 : us ? .62 : .76, zb = z0 + (.3 - .39 + body / 2) * g;
    k.cbox('metal', p.gunBody, x, y - .08, zb, .14, .17, body * g, 0);
    if (mag && !lite) k.cbox('dark', ru ? p.brass : p.metal, x, y - .27, zb + (ru ? .08 : .02) * g, .08, .21, ru ? .17 : .12, 0);                    // magazine; the Russian one is the brown one
    if (ru && mag !== null && !lite) k.cbox('metal', p.brass, x, y - .06, z0 + (body - .16) * g, .15, .13, .26 * g, 0);                                               // AK: brown handguard
    if (cn && mag !== null && !lite) k.cbox('dark', p.metal, x, y + .09, zb - .02, .07, .08, .22, 0);                                                                // 191: the sight on its rail
    k.tube('metal', p.barrel, [x, y + .02, z0 + (body - .1) * g], [x, y + .02, z0 + len * g], .058, .05, 3);
    if (us && !lite) k.tube('metal', p.barrel, [x, y + .02, z0 + (len - .3) * g], [x, y + .02, z0 + len * g], .085, .085, 3);                        // M4: the fat silencer
    return [x, y + .02 - 1.36, z0 + (len + .02) * g - .05]; };
  SQUAD.forEach(([X, Z], i) => {
    const gun = i === 0, rocket = i === 1, lead = i === 2, medic = i === 3, n = 'm' + i, w = gun ? p.gunnerWide : rocket ? p.rocketSlim : 1, h = p.helmet, G = p.gun, W = v => v * w;
    k.push(X, 0, Z, 0, 0, 0, p.size); k.bone(n, 'root', 0, 0, 0); k.shadow(0, 0, .95, .95, .7); k.pool(p.lantern, p.lanternPool, 0, -.25, 1.6, 1.6); ring(k, team, p.ring, .74, .86, lite ? 8 : 12); k.bone(n + 'body', n, 0, 0, 0);
    // legs
    for (const s of S) { const a = s < 0 ? 'L' : 'R', q = W(.15); k.bone(n + 'thigh' + a, n + 'body', s * .13, .9, 0);
      k.loft('cloth', ru ? p.jacket : p.deep, [rect(s * q - .12, s * q + .12, -.13, .13), rect(s * q - .09, s * q + .09, -.1, .11)].map((r, j) => r.map(([x, z]) => [x, j ? .44 : .98, z])), { cap: false });
      k.bone(n + 'shin' + a, n + 'thigh' + a, s * .14, .48, 0); k.loft('cloth', ru ? C.pitch : p.deep, [rect(s * q - .1, s * q + .1, -.1, .1), rect(s * q - .075, s * q + .075, -.08, .08)].map((r, j) => r.map(([x, z]) => [x, j ? .1 : .5, z])), { cap: false }); if (ru) { if (!lite) { quad(k, 'rubber', C.pitch, [s * q - .09, .13, -.08], [s * q - .09, .13, .23], [s * q + .09, .13, .23], [s * q + .09, .13, -.08]); quad(k, 'rubber', C.pitch, [s * q - .09, 0, .23], [s * q + .09, 0, .23], [s * q + .09, .13, .23], [s * q - .09, .13, .23]); } } else if (!lite) k.cbox('rubber', C.pitch, s * q, 0, .05, .18, .15, .37, 0); }
    if (ru) { k.on(n + 'body'); k.loft('cloth', [p.jacket], [rect(-W(.36), W(.36), -.31, .31), rect(-W(.25), W(.25), -.18, .19)].map((r, j) => r.map(([x, z]) => [x, j ? .98 : .42, z])), { cap: false }); }      // the greatcoat: a skirt to below the knee; the legs walk inside it
    k.bone(n + 'torso', n + 'body', 0, .92, 0);
    if (cn) k.loft('cloth', [p.coat], [rect(-W(.52), W(.52), -.44, .42), rect(-W(.3), W(.3), -.2, .2)].map((r, j) => r.map(([x, z]) => [x, j ? 1.2 : .62, z])), { cap: false });      // the rain cape: wider at the hem than at the shoulders
    else { k.loft('cloth', p.jacket, [rect(-W(.23), W(.23), -.16, .17), rect(-W(.27), W(.27), -.17, .18)].map((r, j) => r.map(([x, z]) => [x, j ? 1.26 : .84, z])), { cap: false });
      if (us && !lite) { const a = W(.2); quad(k, 'cloth', p.coat, [-a, .9, .27], [a, .9, .27], [a, 1.2, .25], [-a, 1.2, .25]); quad(k, 'cloth', p.coat, [-a, 1.2, .25], [a, 1.2, .25], [a, 1.22, .17], [-a, 1.22, .17]); } }                                                                       // the plate carrier with its pouches
    { const a = W(cn ? .5 : us ? .47 : .45), f = .3, b = -.36, c = cn ? .2 : us ? .1 : .16; k.plan('cloth', [p.jacket, team], [[-a + c, b], [a - c, b], [a, (f + b) / 2], [a - c, f], [-a + c, f], [-a, (f + b) / 2]], [[1.12, -.03], [1.46 - .2 * p.teamBand, .02], [1.54, .15]], { cap: p.jacket }); }          // shoulders: the one bright field
    // helmets
    const crown = medic ? p.medicDark : p.helmetCol, seg = lite ? 5 : 6; let top = 1.66 + .28 * h;
    if (cn) { k.push(0, 0, .04).lathe('paint', [C.humanSkin, C.pitch, crown, crown], [[.12, 1.48], [.17 * h, 1.62], [.3 * h, 1.66], [.23 * h, 1.66 + .17 * h], [0, 1.66 + .28 * h]], seg).pop();
      quad(k, 'cloth', p.coat, [-.17 * h, 1.67, -.2 * h], [.17 * h, 1.67, -.2 * h], [.2 * h, 1.47, -.33 * h], [-.2 * h, 1.47, -.33 * h]); }                // the neck curtain
    else if (us) { k.scaled(0, 0, .04, 1.16, 1, 1, q => q.lathe('paint', [C.humanSkin, C.pitch, crown, crown], [[.12, 1.48], [.18 * h, 1.6], [.25 * h, 1.64], [.22 * h, 1.66 + .13 * h], [0, 1.66 + .2 * h]], seg)); top = 1.66 + .2 * h;
      { const y0 = 1.66 + .05 * h, y1 = y0 + .11, z0 = .04 + .17 * h, z1 = .04 + .31 * h; quad(k, 'dark', p.metal, [-.08, y1, z0], [-.08, y1, z1], [.08, y1, z1], [.08, y1, z0]); quad(k, 'dark', p.metal, [-.08, y0, z1], [.08, y0, z1], [.08, y1, z1], [-.08, y1, z1]); } }                                                                    // night-sight mount on the brow
    else { k.push(0, 0, .04).lathe('cloth', p.collar, [[.37 * h, 1.5], [.18 * h, 1.6]], lite ? 4 : seg).lathe('paint', [C.humanSkin, crown, crown], [[.12, 1.5], [.215 * h, 1.61], [.17 * h, 1.66 + .2 * h], [0, 1.66 + .27 * h]], seg).pop(); top = 1.66 + .27 * h; }      // a narrow steel pot in a wide turned-up collar
    if (medic) cross(k, p.cross, [0, top + .04, .04], V(1, 0, 0), V(0, 0, -1), (us ? .22 : ru ? .2 : .26) * h, .085 * h);
    if (gun) {                                                    // a round drum on the back, a belt over the hip to the gun
      k.push(.0, 1.17, -.3, 0, -PI / 2).lathe('metal', [p.drum, p.drum, p.drumLid], [[.36 * p.drumSize, 0], [.4 * p.drumSize, .1], [.36 * p.drumSize, .26], [0, .28]], 6, { flat: true }).pop();
      k.bone('belt', n + 'torso', W(.34), 1.08, -.36);
      k.tube('metal', p.brass, [W(.34), 1.08, -.36], [W(.52), .98, .06], .065, .06, 3); k.tube('metal', p.brass, [W(.52), .98, .06], [.32, 1.14, .5], .06, .055, 3); k.on(n + 'torso');
    } else if (lead) {                                            // the wire drum on his back: in the silence the drone flies on a line. The whip with the scrap of team colour is his signal flag
      k.push(0, 1.12, -.36, 0, 0, PI / 2).lathe('dark', C.arsHood, [[0, -.19], [.27, -.19]], 6, { flat: true }).lathe('cloth', C.arsReel, [[.2, -.19], [.2, .19]], 6).lathe('dark', C.arsHood, [[.27, .19], [0, .19]], 6, { flat: true }).pop();
      k.tube('metal', p.steel, [-.18, 1.45, -.4], [-.24, 2.2, -.46], .026, .02, 3); if (!lite) k.tube('metal', p.steel, [-.24, 2.2, -.46], [-.42, 1.5 + p.aerial, -.8], .02, .014, 3);
      const P = [[-.33, 1.5 + .66 * p.aerial, -.63], [-.42, 1.5 + p.aerial, -.8], [-.5, 1.5 + .8 * p.aerial, -1.5]].map(v => V(...v)); k.emit('cloth', [[P[0], P[1], P[2], team], [P[0], P[2], P[1], team]]);
    } else if (medic) {                                           // a big square pack, dark, with a white cross that fills its back and its lid
      const m = p.medicPack, x = .33 * m, y0 = 1.42 - .74 * m, y1 = 1.5, z0 = -.2, z1 = z0 - .38 * m; k.loft('cloth', p.medicDark, [[[-x, y0, z0], [x, y0, z0], [x, y0, z1 - .06], [-x, y0, z1 - .06]], [[-x, y1, z0], [x, y1, z0], [x, y1, z1 + .08], [-x, y1, z1 + .08]]], { cap: p.cross });
      const v = V(0, y1 - y0, .14).normalize(); cross(k, p.cross, [0, (y0 + y1) / 2, (z1 + .01) - .015], V(-1, 0, 0), v, x * .92, x * .3);
    } else { k.cbox('cloth', p.pack, 0, .92, -.32, .34, .5, .18, 0); }   // the rocket man: a flat pack, the launcher lies across it
    { const x = gun ? -W(.34) : .24, z = gun ? -.34 : lead ? -.56 : -.5, y = gun ? 1.6 : 1.34; if (!medic) { k.cbox('glowS', p.lantern, x, y, z, .12, .16, .12, 0); if (!lite) k.cbox('dark', C.pitch, x, y + .16, z, .19, .05, .19, 0); k.halo(p.lantern, p.lanternHalo, x, y + .08, z, p.lanternSize, .0024); } }
    k.bone(n + 'arms', n + 'torso', 0, 1.36, .05);
    const arm = (s, e, hnd) => { k.tube('cloth', p.jacket, [s * W(.34), 1.4, .02], e, .105, .085, 3); k.tube('cloth', p.jacket, e, hnd, .085, .06, n3); };
    if (gun) {                                                    // two guns: the rifle he fights with, and the gatling that rides on his back until it is needed
      arm(-1, [-W(.44), 1.14, .22], [-.02, 1.2, .74]); arm(1, [W(.46), 1.08, .1], [.18, 1.12, .34]);
      { const x = .1, y = 1.22, z0 = .3; k.bone('rifle', n + 'torso', x, y, z0 + .3); muzzle[i] = rifle(x, y, z0, G * .92, null); }
      const x = .14, y = 1.12, g = G, z0 = .42; k.bone('gat', n + 'torso', x, y, z0 + .12); k.cbox('paint', p.gunBody, x, y - .17 * g, z0 + .12, .3 * g, .34 * g, .62, lite ? 0 : .05); if (!lite) k.cbox('dark', p.metal, x, y + .17 * g, z0 + .02, .08, .1, .34, 0);
      const L = 1.12 * g, z1 = z0 + .43, r = .105 * g; k.bone('barrels', 'gat', x, y, z1); const nb = lite ? 3 : 6;
      for (let b = 0; b < nb; b++) { const q = b / nb * PI * 2, c = Math.cos(q) * r, d = Math.sin(q) * r, f = lite ? 1.6 : 1; k.tube('metal', b % 2 ? p.barrel : p.metal, [x + c, y + d, z1], [x + c, y + d, z1 + L], .05 * g * f, .048 * g * f, 3, !lite, C.pitch); }
      for (const q of lite ? [.93] : [.34, .93]) k.tube('metal', q > .5 ? band : p.steel, [x, y, z1 + L * q], [x, y, z1 + L * q + .07], r * 1.5, r * 1.5, lite ? 5 : 6, q > .5, p.steel);      // the clamp at the muzzle carries the band of the arsenal
      big = [x, y - 1.36, z1 + L]; eject = [x - .2 * g, y - 1.4, z0 + .1];
      k.bone('stand', n, x, 0, 1.0); const hub = [x, .78, 1.0]; for (const [a, b] of [[-.5, .42], [.5, .42], [0, -.55]]) k.tube('metal', p.metal, hub, [x + a, 0, 1 + b], .045, .03, 3); if (!lite) k.cbox('dark', p.metal, x, .72, 1, .16, .14, .2, 0);
    } else if (rocket) {                                          // his rifle, and the launcher drawn on his right shoulder; on the march models.js hangs it across his back
      const x = .1, y = 1.22, z0 = .3; arm(1, [W(.46), 1.1, .14], [.16, 1.18, .36]); arm(-1, [-W(.42), 1.1, .2], [-.02, 1.2, .3 + .36 * G]);
      k.bone('rifle1', n + 'torso', x, y, z0 + .3); muzzle[i] = rifle(x, y, z0, G, null);
      const X1 = .34, Y1 = 1.62, e = lite ? 5 : 6, T = p.tube, r = p.bore * (cn ? 1.5 : us ? .92 : .62), a = (cn ? -.72 : us ? -1.02 : -.95) * T, b = (cn ? .78 : us ? .84 : .62) * T; k.bone('tube', n + 'torso', X1, Y1, .1);
      k.tube('paint', p.tubeCol, [X1, Y1, a], [X1, Y1, b], r, r, e);
      if (cn) { k.tube('dark', p.metal, [X1, Y1, a], [X1, Y1, a - .12], r, r * 1.2, e, true, C.pitch); if (!lite) k.tube('paint', band, [X1, Y1, b - .3], [X1, Y1, b - .14], r * 1.08, r * 1.08, e); if (!lite) k.cbox('dark', p.metal, X1 - r - .06, Y1 - .02, .2, .12, .22, .3, 0); }      // PF-98: a fat pipe, short flare, the band near the mouth, a big sight box
      else if (us) { k.tube('dark', p.metal, [X1, Y1, a], [X1, Y1, a - .34], r, r * 2.3, e, true, C.pitch); if (!lite) k.tube('paint', band, [X1, Y1, b * .3], [X1, Y1, b * .3 + .14], r * 1.14, r * 1.14, e); if (!lite) k.cbox('dark', p.metal, X1 - .13, Y1 + .06, .32, .07, .18, .16, 0); }   // Gustaf: long and slim, a wide venturi behind
      else { k.tube('dark', p.metal, [X1, Y1, a], [X1, Y1, a - .26], r, r * 2.6, e, true, C.pitch); if (!lite) { k.tube('paint', p.brass, [X1, Y1, -.3], [X1, Y1, .2], r * 1.5, r * 1.5, e); k.tube('paint', band, [X1, Y1, b - .2], [X1, Y1, b - .08], r * 1.3, r * 1.3, e); } }                // RPG-7: a thin pipe in a brown heat shield, a cone behind
      k.cbox('dark', p.metal, .2, 1.16, .34, .09, Y1 - 1.18, .11, 0); if (!lite && !us) k.cbox('dark', p.metal, .14, 1.18, .76, .09, Y1 - 1.2, .1, 0);                              // the two grips reach down to his hands
      k.bone('round', 'tube', X1, Y1, b); k.push(X1, Y1, b, 0, PI / 2);
      if (cn) k.lathe('metal', [p.brass, p.brass], [[r * .92, -.02], [r * .86, .16], [0, .34]], e); else if (us) k.lathe('metal', [p.brass, p.brass], [[r * .8, -.02], [r * .7, .1], [0, .2]], e); else k.lathe('metal', [p.brass, p.brass, p.brass, p.metal], lite ? [[r * .9, -.02], [.2, .22], [0, .96]] : [[r * .9, -.02], [.2, .2], [.17, .4], [.06, .64], [0, .96]], e);   // only the RPG shows its warhead: thicker than the pipe, long and pointed
      k.pop(); tube = [X1, Y1 - 1.36, b + (ru ? .8 : .4)]; breech = [X1, Y1 - 1.36, a - .34];
    } else {
      const g = G * (lead ? .8 : .86), x = .1, y = 1.22, z0 = .3; arm(1, [W(.42), 1.1, .14], [.14, 1.16, .36]);
      if (lead) k.bone('sign', n + 'arms', -.34, 1.38, .04); arm(-1, [-W(.4), 1.1, .2], [-.02, 1.2, .3 + .36 * g]); if (medic) k.bone('rifle3', n + 'torso', x, y, z0 + .3); else k.on(n + 'arms');
      muzzle[i] = rifle(x, y, z0, g, lead);
    }
    // the lamp of the torch under the barrel; its beam: src/game/beams.js
    { const t = [.1, 1.12, .3 + .85 * G]; k.on(n + 'arms'); k.halo(DRONE.lamp, p.torchGlow, ...t, .16); }
    k.pop();
  });
  // a faint field of the team colour between the four: each corner hangs on one of them, so it stretches as they spread out
  { const f = k.f, n = f.p.length / 3, T = [0, 1, 3, 0, 3, 2], c = new THREE.Color(team); for (let t = 0; t < 6; t += 3) k.fxTri(T.slice(t, t + 3).map(i => [SQUAD[i][0], .055, SQUAD[i][1]]), [0, 1, 2].map(() => [p.field, 0]), 8, c); T.forEach((i, j) => { f.i[(n + j) * 4] = k.idx('m' + i); }); }
  // the drone: one design for all three arsenals, with a strip of the band across its back
  k.bone('drone', 'root', ...PERCH); addDrone(k, DRONE, team, ...PERCH, lite); k.cbox('paint', band, PERCH[0], PERCH[1] + .15 * DRONE.body, PERCH[2] + .3 * DRONE.body, .3 * DRONE.body, .045, .12 * DRONE.body, 0);
  const m = v => v.map(q => q * p.size); return k.occlude(.13, .75).done('hard', { at: { size: p.size, muzzle: muzzle.map(m), big: m(big), eject: m(eject), tube: m(tube), breech: m(breech), perch: PERCH } });
};
export const WICK = { cn: make('cn'), us: make('us'), ru: make('ru') };
