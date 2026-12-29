import * as THREE from 'three';
import { Kit, rect } from '../kit.js';
import { C } from '../tokens.js';
import { DRONE, addDrone } from './drone.js';
import { SQUAD, PERCH } from './wick.js';
import { beam, digits, disc, finish, quad, slab, soot } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI, V = (...a) => new THREE.Vector3(...a);
/* ================= 灯芯 · 三个军械体系的四人小队 · 第二版（STYLE.md §0.2、§0.3、§0.5、§7「军械第二版」）=================
   2050 年的公约军步兵：军人的身材（头是身高的六分之一，腿占 45%，腰收窄），外面穿外骨骼和整块的厚甲。腿分开，外侧一道裸钢支架；肩甲盖住上臂；背一只动力包。面干净、成块，不铺铆钉；小腿以下一片往上淡出的烟灰（顶点色）。
   一个人在游戏里只有十几像素，所以三个体系各用一个最简单的形状，识别色涂在肩上：
     中「箭」  两片后掠的肩甲拼成一个 V，几乎整片朱红；楔形头盔；背包窄而高、顶上朱红
     美「方」  两只方盒盖住上臂，连成一条横杠，左边一只钴蓝；方盔、一条宽目镜；背包和胸一样宽，后面一道钴蓝
     俄「钟」  从领口披到膝的甲片大衣：披肩、收腰、开衩的甲裙。左肩整片铬黄（黑字），右臂外侧只有一块；领圈深色；背两只气瓶
   头盔灯和直升机的机头灯是同一套：中系一道长缝，美系左右两只方灯，俄系一只圆灯。左肩一个大号编号。没有国别字。
   四个角色靠背上和头顶的大件认：机枪手的弹鼓和加特林、火箭手的发射筒、无人机手的线盘和天线（头上飞着无人机）、医疗兵的骨白头盔和背包上的一个白十字。
   队伍色只有肩上一道细条和天线上一小片旗；黄黑警示只在发射筒的后喷口。
   骨头名、挂点名、站位和 wick.js 一模一样，models.js 的动画不用改；胯、膝、躯干、手臂的支点比 wick.js 高 2 到 6 厘米（腿长了）。 */
function ring(k, team, a, r0, r1, n) { const c = new THREE.Color(team), P = (r, j) => [Math.cos(j / n * 2 * PI) * r, .07, Math.sin(j / n * 2 * PI) * r], q = [[a, 0], [a, 0], [a, 0]]; for (let j = 0; j < n; j++) { k.fxTri([P(r0, j), P(r1, j + 1), P(r1, j)], q, 7, c); k.fxTri([P(r0, j), P(r0, j + 1), P(r1, j + 1)], q, 7, c); } }
/** 白十字：一横两短，贴在过 o、沿 u（右）v（上）的平面上。r 臂长，w 半宽。 */
function cross(k, col, o, u, v, r, w) { const P = (a, b) => V(...o).addScaledVector(u, a).addScaledVector(v, b), q = (a0, a1, b0, b1) => [[P(a0, b0), P(a1, b0), P(a1, b1), col], [P(a0, b0), P(a1, b1), P(a0, b1), col]]; k.emit('cloth', [...q(-w, w, -r, r), ...q(-r, -w, -w, w), ...q(w, r, -w, w)]); }
/** 一块厚甲：top 是上表面的四个角（绕着排），t 是往下的厚度；上沿收一圈磨亮的边。lite 不收边。 */
function plate(k, col, edge, side, top, t, lite, inset = .1) {
  const c = [0, 1, 2].map(i => top.reduce((s, q) => s + q[i], 0) / top.length), low = top.map(([x, y, z]) => [x, y - t, z]), mid = top.map(([x, y, z]) => [x, y - t * .22, z]), up = top.map(q => q.map((v, i) => v + (c[i] - v) * inset + (i === 1 ? .01 : 0)));
  return k.loft('paint', lite ? side : [side, edge], lite ? [low, top] : [low, mid, up], { cap: col });
}
/** 腿上的一节：两圈方截面 [x, z]（从上到下，高 y0、y1）之间的侧壁。skip：不画哪一面（1 右、3 左），远处的简版省掉贴着另一条腿的那面。 */
function limb(k, cls, col, a, y0, b, y1, skip = -1) { const n = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]]; for (let j = 0; j < 4; j++) if (j !== skip) { const i = (j + 1) % 4; quad(k, cls, col, [a[j][0], y0, a[j][1]], [a[i][0], y0, a[i][1]], [b[i][0], y1, b[i][1]], [b[j][0], y1, b[j][1]], n[j]); } }
/** 围着竖轴的一圈甲片，每一片自己的颜色：col(第几层, 第几片)。n 片，正中一片朝左（+x）。 */
function shingle(k, col, prof, n, sx = 1, sz = 1, z = 0) {
  const P = (r, y, j) => { const a = (j - .5) / n * 2 * PI; return [Math.cos(a) * r * sx, y, Math.sin(a) * r * sz + z]; };
  for (let i = 0; i + 1 < prof.length; i++) for (let j = 0; j < n; j++) { const [r0, y0] = prof[i], [r1, y1] = prof[i + 1], a = j / n * 2 * PI, up = Math.abs(y1 - y0) < .06; quad(k, 'paint', col(i, j), P(r0, y0, j), P(r0, y0, j + 1), P(r1, y1, j + 1), P(r1, y1, j), up ? [0, 1, 0] : [Math.cos(a), .2, Math.sin(a)]); }
}

/* 身材（没乘大小之前，单位米）：总高 1.98。裤裆 .91（腿占 45%），胯轴 .94，膝 .5，胸甲最宽 .54，肩甲外沿不超过胸宽的两倍，头盔高 .34（六分之一）。 */
const HIP = .94, KNEE = .5, WAIST = .97, ARMS = 1.42;
const make = sys => function makeWick(p, { team, lite }) {
  const k = new Kit(), muzzle = [], cn = sys === 'cn', us = sys === 'us', ru = sys === 'ru', near = !lite, NO = [1, 2, 4, 7]; let eject = null, big = null, tube = null, breech = null;
  /** A rifle in both hands, on whatever bone is current: receiver, barrel shroud, magazine. The three differ in length and in the magazine. */
  const rifle = (x, y, z0, g, mag) => {
    const len = cn ? 1.2 : us ? 1.06 : 1.26, body = cn ? .74 : us ? .66 : .74, zb = z0 + (body / 2 - .09) * g, z1 = z0 + (body - .12) * g, z2 = z0 + len * g;
    beam(k, p.gunBody, [x, y, zb - body * g / 2], [x, y, zb + body * g / 2], us ? .13 : .11, .17, { cls: 'metal' }); if (near) quad(k, 'dark', p.metal, [x - .055, y - .085, zb + body * g / 2], [x + .055, y - .085, zb + body * g / 2], [x + .055, y + .085, zb + body * g / 2], [x - .055, y + .085, zb + body * g / 2], [0, 0, 1]); if (mag && near) beam(k, p.metal, [x, y - .06, zb + .03], [x, y - .3, zb + (ru ? .13 : .06)], ru ? .12 : .07, .1);
    beam(k, [p.barrel, p.metal], [x, y + .01, z1], [x, y + .01, z2], us ? .085 : .07, us ? .085 : .075, { cls: 'metal' });
    return [x, y + .02 - ARMS, z0 + (len + .02) * g - .05]; };
  SQUAD.forEach(([X, Z], i) => {
    const gun = i === 0, rocket = i === 1, lead = i === 2, medic = i === 3, n = 'm' + i, w = gun ? p.gunnerWide : rocket ? p.rocketSlim : 1, h = p.helmet, G = p.gun, W = v => v * w;
    k.push(X, 0, Z, 0, 0, 0, p.size); k.bone(n, 'root', 0, 0, 0); k.shadow(0, 0, .95, .95, .7); k.pool(p.lantern, p.lanternPool, 0, -.25, 1.6, 1.6); ring(k, team, p.ring, .74, .86, lite ? 8 : 12); k.bone(n + 'body', n, 0, 0, 0);
    // legs, apart from each other: a dark thigh under a hip plate, a greave narrowing to the ankle, a boot, a bare steel strut down the outside
    for (const s of S) { const a = s < 0 ? 'L' : 'R', q = W(.13), e = q + .035, sk = s > 0 ? 3 : 1, R = (c, x, z0, z1) => rect(s * c - x, s * c + x, z0, z1); k.bone(n + 'thigh' + a, n + 'body', s * .13, HIP, 0);
      if (!ru || (near && SQUAD[i][2])) limb(k, 'cloth', p.deep, R(q, .1, -.12, .12), 1, R(e, .08, -.09, .1), KNEE - .02, lite ? sk : -1);
      if (ru) {                                                      // the bell: the skirt of a greatcoat in plates, split in the middle, one half on each thigh, so it opens over the raised knee
        const T = [[.0, .2], [.24, .16], [.24, -.15], [.0, -.2]], B = [[.03, .31], [.4, .25], [.4, -.25], [.03, -.32]], N = [[.2, .2, 1], [1, .2, 0], [.2, .2, -1]], c = [s > 0 ? p.ident : p.armour, p.armourMid, p.armourDark], pt = (P, j, y) => [s * W(P[j][0]), y, P[j][1]];
        for (let j = 0; j < 3; j++) { quad(k, 'paint', c[j], pt(T, j, 1.06), pt(T, j + 1, 1.06), pt(B, j + 1, .5), pt(B, j, .5), [N[j][0] * s, .2, N[j][2]]); }
      } else if (near) { quad(k, 'paint', p.armour, [s * W(.02), 1.0, .15], [s * W(.235), 1.0, .13], [s * W(.235), .72, .15], [s * W(.05), .68, .165], [0, 0, 1]); quad(k, 'metal', p.steel, [s * (q + .112), .96, .05], [s * (q + .125), .96, -.02], [s * (e + .105), .5, -.02], [s * (e + .09), .5, .05], [s, 0, .3]); }
      k.bone(n + 'shin' + a, n + 'thigh' + a, s * .14, KNEE, 0);
      if (lite) limb(k, 'paint', p.armourDark, R(e, .085, -.1, .12), .56, R(e, .09, -.12, .2), 0, sk);
      else { limb(k, 'paint', p.armourDark, R(e, .088, -.1, .11), .54, R(e, .068, -.08, .085), .12); limb(k, 'cloth', p.deep, R(e, .072, -.085, .09), .14, R(e, .085, -.12, .24), 0);
        quad(k, 'paint', p.armour, [s * e - .062, .15, .1], [s * e + .062, .15, .1], [s * e + .09, .6, .145], [s * e - .09, .6, .145], [0, 0, 1]); if (!ru) quad(k, 'metal', p.steel, [s * (e + .1), .5, .05], [s * (e + .115), .5, -.02], [s * (e + .1), .08, -.02], [s * (e + .085), .08, .05], [s, 0, .3]); } }
    // the cuirass: narrow at the hip, widest at the chest, a dark neck
    k.bone(n + 'torso', n + 'body', 0, WAIST, 0);
    { const A = (x, z0, z1, y) => rect(-W(x), W(x), z0, z1).map(([a, b]) => [a, y, b]); k.loft('paint', lite ? p.armourDark : [p.armourDark, p.armourDark, p.deep], lite ? [A(.18, -.13, .15, .9), A(ru ? .2 : .27, ru ? -.15 : -.19, ru ? .16 : .22, 1.56)] : ru ? [A(.18, -.13, .14, .9), A(.25, -.17, .22, 1.34), A(.13, -.11, .1, 1.6)] : [A(.18, -.13, .14, .9), A(.27, -.19, .22, 1.36), A(.2, -.16, .15, 1.58), A(.11, -.1, .1, 1.7)], { cap: false });
      if (near && !ru) { quad(k, 'paint', p.armour, [-W(.2), 1.2, .225], [W(.2), 1.2, .225], [W(.23), 1.38, .24], [-W(.23), 1.38, .24], [0, 0, 1]); quad(k, 'paint', p.armour, [-W(.23), 1.38, .24], [W(.23), 1.38, .24], [W(.17), 1.55, .18], [-W(.17), 1.55, .18], [0, .3, 1]); } }
    // shoulders: the shape that names the arsenal, and its colour on it
    if (cn) for (const s of S) {                                  // the arrow: two plates swept back, high at the neck and low at the tips; most of each is painted
      const yb = 1.67 - .19 * (W(.45) - .11) / (W(.53) - .11), T = [[s * .11, 1.67, .2], [s * W(.53), 1.48, -.13], [s * W(.45), yb, -.43], [s * .11, 1.67, -.23]], at = (u, v, d = .014) => { const L = (a, b, t) => a.map((q, i) => q + (b[i] - q) * t), q = L(L(T[0], T[1], u), L(T[3], T[2], u), v); return [q[0], q[1] + d, q[2]]; };
      plate(k, p.armour, p.edge, p.armourDark, T, .17, lite, .08);
      quad(k, 'paint', p.ident, at(.29, .05), at(.98, .05), at(.98, .95), at(.29, .95), [0, 1, 0]); quad(k, 'paint', team, at(.14, .1), at(.2, .1), at(.2, .9), at(.14, .9), [0, 1, 0]);
      if (near && s > 0 && !medic) digits(k, NO[i], at(.62, .5, .026), [-1, .45, 0], [0, 0, 1], .24, { col: p.trim });
    } else if (us) for (const s of S) {                            // the bar: two square boxes over the upper arms, the left one painted
      const x0 = .13, x1 = W(.53), id = s > 0; plate(k, id ? p.ident : p.armour, p.edge, id ? p.identDark : p.armourDark, [[s * x0, 1.66, .24], [s * x1, 1.62, .24], [s * x1, 1.62, -.26], [s * x0, 1.66, -.26]], .17, lite, .08);
      if (near) for (const [a, b, c, d, nn] of [[.49, .19, .49, -.21, [s, 0, 0]], [.33, .19, .49, .19, [0, 0, 1]]]) quad(k, 'paint', id ? p.ident : p.armourDark, [s * W(a), 1.46, b], [s * W(c), 1.46, d], [s * W(c - .02), 1.24, d], [s * W(a), 1.24, b], nn);
      quad(k, 'paint', team, [s * (x1 - .1), 1.642, .2], [s * (x1 - .05), 1.638, .2], [s * (x1 - .05), 1.638, -.22], [s * (x1 - .1), 1.642, -.22], [0, 1, 0]); if (near && id && !medic) digits(k, NO[i], [x0 + (x1 - x0 - .1) / 2, 1.664, -.01], [-1, .1, 0], [0, 0, 1], .29, { col: p.trim });
    } else {                                                       // the bell, upper half: a mantle of plates over each arm, sloping from the neck; the left one is painted whole. The collar is dark
      const pr = [[.15, 1.67], [.36, 1.52], [.475, 1.2]], pl = [pr[0], [.42, 1.38], [.485, 1.17]], m = lite ? 2 : 3, A = lite ? .9 : PI / 8 * 3, P = (s, t, j, d = 0) => { const a = -A + 2 * A * j / m; return [s * W(Math.cos(a) * ((lite && s < 0 ? pl : pr)[t][0] + d)), (lite && s < 0 ? pl : pr)[t][1], Math.sin(a) * ((lite && s < 0 ? pl : pr)[t][0] + d) * .86 - .02]; };
      for (const s of S) for (let t = 0; t < 2; t++) for (let j = 0; j < m; j++) { const a = -A + 2 * A * (j + .5) / m, N = [s * Math.cos(a), .4, Math.sin(a)], id = s > 0; quad(k, 'paint', id || (lite && t) ? p.ident : t ? p.armour : p.armourMid, P(s, t, j), P(s, t, j + 1), P(s, t + 1, j + 1), P(s, t + 1, j), N);
        if (near && t) { const e = (o, y, d) => { const v = P(s, 2, o, d); return [v[0], y, v[2]]; }; if (id) quad(k, 'paint', p.identDark, e(j, 1.2, .008), e(j + 1, 1.2, .008), e(j + 1, 1.14, .008), e(j, 1.14, .008), N); else if (j === 1) quad(k, 'paint', p.ident, e(j, 1.42, -.066), e(j + 1, 1.42, -.066), e(j + 1, 1.17, .024), e(j, 1.17, .024), N); else quad(k, 'paint', p.edge, e(j, 1.2, .008), e(j + 1, 1.2, .008), e(j + 1, 1.15, .008), e(j, 1.15, .008), N); } }
      shingle(k, () => p.armourDark, [[.23, 1.58], [.125, 1.73]], near ? 8 : 5, w, .86, -.02);
      { const r = [.25, .29], y = [1.6, 1.57], a0 = -.36, a1 = .36, q = (u, a) => [-W(Math.cos(a) * (r[u] + .012)), y[u], Math.sin(a) * (r[u] + .012) * .86 - .02]; quad(k, 'paint', team, q(0, a0), q(0, a1), q(1, a1), q(1, a0), [-1, .4, 0]); }
      if (near && !medic) digits(k, NO[i], [W(.924 * .418 + .012), 1.36, -.02], [0, 0, -1], [-.106, .32, 0], .24, { col: p.trim });
    }
    // helmets: a sixth of the man, each with its lamp. The medic's is white
    const crown = medic ? p.medicHelm : p.helmetCol, slot = (a, b, c, d) => quad(k, 'glow', p.lamp, a, b, c, d, [0, .25, 1]), at = (r, y) => r.map(([x, z]) => [x, y, z]); 
    if (cn) { const F = (a, z0, z1) => [[0, z0], [a, z0 * .3], [a * .85, z1 * .75], [0, z1], [-a * .85, z1 * .75], [-a, z0 * .3]].map(([x, z]) => [x * h, z * h + .02]);      // a wedge: pointed in front, one clean ridge from brow to nape
      k.loft('paint', lite ? crown : [p.visor, crown], lite ? [at(F(.155, -.2, .24), 1.62), at(F(.085, -.2, .1), 1.97)] : [at(F(.12, -.17, .17), 1.64), at(F(.155, -.21, .25), 1.8), at(F(.09, -.2, .11), 1.97)], { cap: crown });
      if (near) for (const s of S) slot([s * .012, 1.75, .272 * h], [s * .135 * h, 1.75, .21 * h], [s * .135 * h, 1.795, .213 * h], [s * .012, 1.795, .276 * h]); }                             // one long slit of light across the brow
    else if (us) { const B = (x, z0, z1, y) => at(rect(-x * h, x * h, z0 * h, z1 * h), y);       // a box with its upper corners knocked off
      k.loft('paint', lite ? crown : [crown, medic ? crown : p.edge], lite ? [B(.15, -.19, .19, 1.62), B(.13, -.16, .15, 1.99)] : [B(.145, -.18, .19, 1.66), B(.155, -.2, .2, 1.9), B(.11, -.15, .14, 1.99)], { cap: crown });
      if (near) { quad(k, 'dark', p.visor, [-.15, 1.75, .212], [.15, 1.75, .212], [.158, 1.85, .216], [-.158, 1.85, .216], [0, 0, 1]); for (const s of S) { quad(k, 'dark', p.visor, [s * .162, 1.76, .21], [s * .164, 1.85, .21], [s * .164, 1.85, -.02], [s * .162, 1.76, -.02], [s, 0, 0]); slot([s * .12 - .034, 1.765, .222], [s * .12 + .034, 1.765, .222], [s * .12 + .034, 1.835, .224], [s * .12 - .034, 1.835, .224]); } } }      // a wide goggle bar, a square lamp at each end of it
    else { k.push(0, 0, .01).lathe('paint', crown, [[.172 * h, 1.71], [.15 * h, 1.9], [0, 1.98]], 6, { flat: true }).pop();      // a round pot, sunk to the ears in the collar
      if (near) { disc(k, 'dark', C.arsHood, 0, 1.86, .185, .075, 6, 'z', 1); disc(k, 'glow', p.lamp, 0, 1.86, .19, .055, 6, 'z', 1); } }
    k.halo(p.lamp, p.lampGlow, 0, cn ? 1.77 : us ? 1.8 : 1.86, .3, .22, .0012);
    // the power pack: its outline follows the arsenal too; one strip of instrument light down its back
    const zb = -.18; if (!medic) {
      if (cn) k.loft('paint', p.armourDark, [[[-.13, .98, zb], [.13, .98, zb], [.11, .98, zb - .17], [-.11, .98, zb - .17]], [[-.13, 1.74, zb + .02], [.13, 1.74, zb + .02], [.09, 1.68, zb - .2], [-.09, 1.68, zb - .2]]], { cap: p.ident });               // narrow and tall
      else if (us) { k.cbox('paint', p.armourDark, 0, .98, zb - .12, W(.54), .62, .25, 0, { cap: p.armour }); quad(k, 'paint', p.ident, [-W(.27), 1.36, zb - .252], [W(.27), 1.36, zb - .252], [W(.27), 1.53, zb - .252], [-W(.27), 1.53, zb - .252], [0, 0, -1]); }                                                                                                                      // a square box as wide as the chest
      else if (lite) k.cbox('paint', p.armourDark, 0, .98, zb - .1, .44, .6, .2, 0, { cap: p.edge }); else for (const s of S) k.push(s * .125, .96, zb - .1).lathe('paint', [p.armourDark, p.edge], [[.115, 0], [.115, .6], [0, .63]], 4, { flat: true }).pop();                                                      // two bottles
      if (!lead && !gun) { const z = zb - (cn ? .19 : us ? .254 : .19), x = us ? .18 : 0, y = us ? 1.3 : 1.45; quad(k, 'glowS', p.strip, [x - .022, 1.06, z], [x + .022, 1.06, z], [x + .022, y, z], [x - .022, y, z], [0, 0, -1]); }
    }
    if (gun) {                                                    // a drum on the back, a belt over the hip to the gun
      k.push(0, 1.2, zb - (us ? .24 : .18), 0, -PI / 2).lathe('metal', [p.drum, p.drumLid], [[.42 * p.drumSize, 0], [.42 * p.drumSize, .17], [0, .18]], lite ? 6 : 8, { flat: true }).pop();
      k.bone('belt', n + 'torso', W(.28), 1.14, -.3);
      k.tube('metal', p.brass, [W(.28), 1.14, -.3], lite ? [.26, 1.2, .5] : [W(.42), 1.04, .06], .06, .055, 3); if (near) k.tube('metal', p.brass, [W(.42), 1.04, .06], [.26, 1.2, .5], .055, .05, 3); k.on(n + 'torso');
    } else if (lead) {                                            // the wire drum on his back: in the silence the drone flies on a line. The whip carries a scrap of the team colour
      const e = lite ? 6 : 7, zr = zb - (us ? .44 : .38); k.push(0, 1.16, zr, 0, 0, PI / 2).lathe('dark', [p.steel, C.arsReel, p.steel], [[0, -.2], [.23, -.19], [.23, .19], [0, .2]], e, { flat: true }).pop();
      k.tube('metal', p.steel, [-.2, 1.5, zb - .1], [-.3, 1.55 + p.aerial, -.5], .026, .016, 3);
      const P = [[-.28, 1.55 + .72 * p.aerial, -.43], [-.3, 1.55 + p.aerial, -.5], [-.36, 1.55 + .84 * p.aerial, -.88]].map(v => V(...v)); k.emit('cloth', [[P[0], P[1], P[2], team], [P[0], P[2], P[1], team]]);
    } else if (medic) {                                           // a plain pack in the colour of his armour, its lid sloping back; one white cross on the slope, to be seen from behind and from above
      const x = .29 * p.medicPack, d = .26 * p.medicPack; if (near) k.side('paint', p.medicPackCol, [[zb, .98], [zb - d, .98], [zb - d - .04, 1.24], [zb - .08, 1.7], [zb, 1.7]], -x, x); else k.loft('paint', p.medicPackCol, [at(rect(-x, x, zb - d - .03, zb), 1.0), at(rect(-x, x, zb - d - .04, zb), 1.24), at(rect(-x, x, zb - .08, zb), 1.7)], { cap: false });
      const a = V(0, 1.24, zb - d - .04), b = V(0, 1.7, zb - .08), v = b.clone().sub(a), nn = V(0, v.z, -v.y).normalize(), o = a.add(b).multiplyScalar(.5).addScaledVector(nn, .012); cross(k, p.cross, o.toArray(), V(-1, 0, 0), v.normalize(), .2 * p.medicPack, .068 * p.medicPack);
    }
    { const x = gun ? -.2 : us ? -.2 : ru ? 0 : .19, z = zb - (gun ? .1 : us ? .12 : ru ? .1 : .06), y = us ? 1.6 : ru ? 1.6 : 1.58; if (!medic) { if (lite) quad(k, 'glowS', p.lantern, [x - .07, y + .1, z - .07], [x + .07, y + .1, z - .07], [x + .07, y + .1, z + .07], [x - .07, y + .1, z + .07], [0, 1, 0]); else { slab(k, 'glowS', p.lantern, x, y, z, .09, .11, .09, 'lrb'); quad(k, 'dark', C.arsHood, [x - .075, y + .12, z - .075], [x + .075, y + .12, z - .075], [x + .075, y + .12, z + .075], [x - .075, y + .12, z + .075], [0, 1, 0]); } k.halo(p.lantern, p.lanternHalo, x, y + .07, z, p.lanternSize, .0024); } }
    k.bone(n + 'arms', n + 'torso', 0, ARMS, .05);
    const arm = (s, e, hnd) => { if (near && !ru) beam(k, us ? p.deep : p.armourDark, [s * W(us ? .32 : .34), 1.46, -.08], e, .14, .15, { cls: 'paint' }); beam(k, [p.armour, p.armourDark], e, hnd, .115, .125, { cls: 'paint' }); };      // sleeve, then a square gauntlet
    if (gun) {                                                    // two guns: the rifle he fights with, and the gatling that rides on his back until it is needed
      arm(-1, [-W(.37), 1.18, .16], [.0, 1.25, .66]); arm(1, [W(.39), 1.13, .06], [.15, 1.2, .3]);
      { const x = .1, y = 1.3, z0 = .2; k.bone('rifle', n + 'torso', x, y, z0 + .3); muzzle[i] = rifle(x, y, z0, G * .94, null); }
      const x = .14, y = 1.18, g = G * p.gat, z0 = .42; k.bone('gat', n + 'torso', x, y, z0 + .12); k.cbox('metal', p.gunBody, x, y - .15 * g, z0 + .12, .25 * g, .29 * g, .54, 0);
      const L = 1.2 * G, z1 = z0 + .41, r = .105 * g; k.bone('barrels', 'gat', x, y, z1); const nb = lite ? 3 : 4;
      for (let b = 0; b < nb; b++) { const q = b / nb * PI * 2, c = Math.cos(q) * r, d = Math.sin(q) * r, f = lite ? 1.5 : 1.15; k.tube('metal', b % 2 ? p.barrel : p.metal, [x + c, y + d, z1], [x + c, y + d, z1 + L], .045 * g * f, .045 * g * f, 3); }
      for (const q of lite ? [.9] : [.4, .9]) k.tube('metal', p.metal, [x, y, z1 + L * q], [x, y, z1 + L * q + .09], r * 1.6, r * 1.6, 5, near && q > .5, C.pitch);
      big = [x, y - ARMS, z1 + L]; eject = [x - .2 * g, y - ARMS - .04, z0 + .1];
      k.bone('stand', n, x, 0, 1.0); const hub = [x, .8, 1.0]; for (const [a, b] of [[-.5, .42], [.5, .42], [0, -.55]]) k.tube('metal', p.metal, hub, [x + a, 0, 1 + b], .05, .035, 3);
    } else if (rocket) {                                          // his rifle, and the launcher drawn on his right shoulder; on the march models.js hangs it across his back
      const x = .1, y = 1.3, z0 = .2; arm(1, [W(.39), 1.14, .08], [.15, 1.22, .32]); arm(-1, [-W(.37), 1.16, .14], [.0, 1.25, .24 + .36 * G]);
      k.bone('rifle1', n + 'torso', x, y, z0 + .3); muzzle[i] = rifle(x, y, z0, G, null);
      const X1 = .3, Y1 = 1.72 + (cn ? .06 : us ? .1 : .04), m = us ? 4 : lite ? 5 : 6, T = p.tube, r = p.bore * (cn ? 1.22 : us ? 1.3 : .72), a = (cn ? -.72 : us ? -.95 : -.86) * T, b = (cn ? .78 : us ? .8 : .56) * T, flare = cn ? 1.25 : us ? 1.45 : 2.2, la = cn ? .15 : .24, off = us ? .5 : 0; k.bone('tube', n + 'torso', X1, Y1, .1);
      const P = (q, z, j) => { const u = (j + off) / m * 2 * PI; return [X1 + Math.cos(u) * q, Y1 + Math.sin(u) * q, z]; }, hoop = (r0, za, r1, zb1, col) => { for (let j = 0; j < m; j++) { const u = (j + .5 + off) / m * 2 * PI; quad(k, 'paint', col(j), P(r0, za, j), P(r0, za, j + 1), P(r1, zb1, j + 1), P(r1, zb1, j), [Math.cos(u), Math.sin(u), 0]); } };
      hoop(r, a, r, b, () => p.tubeCol); hoop(r, a, r * flare, a - la, j => (j % 2 ? C.infWarn : C.pitch));                                    // the mouth of the blast is black and yellow: stand clear
      if (near) { hoop(r * 1.12, b - .22, r * 1.12, b - .08, () => p.ident); if (!ru) slab(k, 'dark', p.metal, X1 - r - .07, Y1 - .04, .24, .12, .19, .3, 'ulfb'); } if (ru && near) hoop(r * 1.45, -.36, r * 1.45, .18, () => p.armourDark);
      beam(k, p.metal, [.2, 1.24, .34], [.26, Y1 - r, .34], .08, .1);                              // the grip reaches down to his hands
      k.bone('round', 'tube', X1, Y1, b); k.push(X1, Y1, b, 0, PI / 2);
      if (ru) k.lathe('metal', [p.metal, p.round, p.round], lite ? [[r * .8, -.02], [.17, .2], [0, .72]] : [[r * .8, -.02], [.175, .18], [.14, .36], [0, .72]], lite ? 5 : 6, { flat: true }); else k.lathe('metal', p.round, [[r * .92, -.02], [r * .84, .1], [0, cn ? .3 : .17]], lite ? 5 : 6, { flat: true });   // only the Russian one shows its warhead: twice as thick as the pipe, long and pointed
      k.pop(); tube = [X1, Y1 - ARMS, b + (ru ? .7 : .4)]; breech = [X1, Y1 - ARMS, a - .3];
    } else {
      const g = G * (lead ? .8 : .86), x = .1, y = 1.3, z0 = .2; arm(1, [W(.38), 1.14, .08], [.14, 1.22, .32]);
      if (lead) k.bone('sign', n + 'arms', -.3, ARMS + .02, .04); arm(-1, [-W(.36), 1.16, .14], [.0, 1.25, .24 + .36 * g]); if (medic) k.bone('rifle3', n + 'torso', x, y, z0 + .3); else k.on(n + 'arms');
      muzzle[i] = rifle(x, y, z0, g, true);
    }
    // the lamp of the torch under the barrel; its beam: src/game/beams.js
    { const t = [.1, 1.19, .2 + .85 * G]; k.on(n + 'arms'); k.halo(DRONE.lamp, p.torchGlow, ...t, .16); }
    k.pop();
  });
  // a faint field of the team colour between the four: each corner hangs on one of them, so it stretches as they spread out
  { const f = k.f, n = f.p.length / 3, T = [0, 1, 3, 0, 3, 2], c = new THREE.Color(team); for (let t = 0; t < 6; t += 3) k.fxTri(T.slice(t, t + 3).map(i => [SQUAD[i][0], .055, SQUAD[i][1]]), [0, 1, 2].map(() => [p.field, 0]), 8, c); T.forEach((i, j) => { f.i[(n + j) * 4] = k.idx('m' + i); }); }
  // the drone: one design for all three arsenals, in the armour colour of the squad, a thin strip of the team colour on its back
  { const D = { ...DRONE, hull: p.droneHull }, h = DRONE.body, [x, y, z] = PERCH; k.bone('drone', 'root', ...PERCH); addDrone(k, D, p.ident, x, y, z, lite); quad(k, 'paint', team, [x - .05 * h, y + .2 * h, z - .32 * h], [x + .05 * h, y + .2 * h, z - .32 * h], [x + .05 * h, y + .2 * h, z + .12 * h], [x - .05 * h, y + .2 * h, z + .12 * h], [0, 1, 0]); }
  const m = v => v.map(q => q * p.size); soot(k, p.soot, .54 * p.size, .04 * p.size, .8, SQUAD.flatMap((_, i) => [`m${i}shinL`, `m${i}shinR`])); return finish(k.occlude(.13, .75), { at: { size: p.size, /* 支点和跪下时沉多少，动画照这些算 */ waist: WAIST, neck: ARMS - WAIST, kneel: ((HIP - KNEE) * (1 - Math.cos(1.45)) + .02) * p.size, torch: m([.1, 1.19 - ARMS, .15 + .85 * p.gun]), muzzle: muzzle.map(m), big: m(big), eject: m(eject), tube: m(tube), breech: m(breech), perch: PERCH } });
};
export const WICK = { cn: make('cn'), us: make('us'), ru: make('ru') };
