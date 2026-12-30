import * as THREE from 'three';
import { Kit } from '../kit.js';
import { DRONE, addDrone } from './drone.js';
import { SQUAD } from './wick.js';
import { beam, disc, finish, quad, slab, soot } from './arsenal-kit.js';
import { BODY, man, pack, rifle, ring } from './troop-kit.js';

const PI = Math.PI, V = (...a) => new THREE.Vector3(...a);
/* ================= 灯芯小队 · 重做（规格单 specs/human-units/soldiers-v1.md，第 9 节定稿优先；C-206 是 S1：亚洲型四人小样；C-210 按 ART-750 到 753 返工）=================
   守最后一道防线的普通步兵：布军服、胸挂、背包、圆盔带檐，衣服和本家的车同色（亚洲军绿、欧洲蓝灰、美洲沙黄；C-268），颜色只从参数文件取。没有外骨骼、肩甲、灯条、数字、十字。
   一个人在对局镜头里只有十几像素，四个兵种各靠一个别人没有的大件认：
     机枪手 m0    背架撑起一只圆弹鼓，高过肩、盘面朝上偏后，转管机枪端在腰侧朝前，腰间一根承重臂；全队最宽
     火箭筒手 m1  一根比人长的发射筒（行军时 models.js 把它斜挎到背上），全队唯一的斜线；全队最窄
     操作员 m2    窄而高的电台包，顶上一块横板（定向天线），鞭状天线上一小片队伍色；左前臂一块平板；无人机待机在他正上方
     医疗兵 m3    比肩宽的浅色硬壳箱，箱顶横捆一卷担架；全队只有他是浅色。盖子那一面留空，符号等用户设计
   骨头名、挂点名、站位和 wick-arsenal.js 一模一样（44 根）。机枪手不再另画步枪（rifle 那根骨头留着、空的），他的枪口点就是转管机枪的枪口。
   头盔：圆盔带檐；p.wedge = 1 换成楔形（只当备选，放在旁边比）。 */
/* 三个联邦：底色各随本家的车（C-268），四个兵种的大件位置和大小一致。都从圆盔出发，只在下面这几样上变（规格单 2.3、9.3）：
     亚洲 cn  窄檐圆盔；背包窄而高；步枪中等长；发射筒粗而短
     美洲 us  无檐、两侧护耳、盔前一道目镜带；背包和胸一样宽、扁；步枪最短、护木粗；发射筒方截面、最长
     欧洲 ru  锅盔，后面一片长护颈；衣摆盖到大腿中段；背一卷圆筒包；步枪最长；发射筒细，弹头露在外面、比筒粗一倍 */
const KIND = {
  cn: { cut: {}, steps: 0, rifle: {}, tubeN: 6, tubeLen: 1, tubeR: 1, packW: .42, packH: .5, packD: .14 },
  us: { cut: { brim: 0, ear: .07 }, steps: 24, band: 1, rifle: { len: 1.02, body: .82 }, tubeN: 4, tubeLen: 1.14, tubeR: .92, packW: .6, packH: .4, packD: .12 },
  ru: { cut: { brim: .45, nape: .07 }, steps: 24, skirt: .2, rifle: { len: 1.38, body: .7 }, tubeN: 6, tubeLen: .96, tubeR: .68, warhead: 1, roll: 1 },
};
const make = sys => function makeTroop(p, { team, lite }) {
  const K = KIND[sys];
  const k = new Kit(), muzzle = [], near = !lite, { arms: ARMS } = BODY; let eject = null, big = null, tube = null, breech = null;
  const gunCol = { body: p.gunBody, metal: p.metal, barrel: p.barrel }, zb = -.21;
  const perch = [SQUAD[2][0], (BODY.top + 1.6 / p.size) * p.size, SQUAD[2][1]];                                        // 无人机待机：操作员正上方，离盔顶 1.6 米（ART-753），四个朝向都不压人
  SQUAD.forEach(([X, Z], i) => {
    const gun = i === 0, rocket = i === 1, lead = i === 2, medic = i === 3, n = 'm' + i, G = p.gun;
    k.push(X, 0, Z, 0, 0, 0, p.size); k.bone(n, 'root', 0, 0, 0); k.shadow(0, 0, .95, .95, .7); k.pool(p.lantern, p.lanternPool, 0, -.25, 1.6, 1.6); ring(k, team, p.ring, .74, .86, lite ? 8 : 12);
    const { arm, W } = man(k, n, { w: gun ? p.gunnerWide : rocket ? p.rocketSlim : 1, lite, h: p.helmet, helmet: p.wedge ? 'wedge' : 'brim', cut: { ...K.cut, band: K.band && !medic ? p.boot : null }, skirt: K.skirt, lampGlow: p.lampGlow, c: { coat: p.coat, trouser: p.trouser, boot: p.boot, glove: p.boot, rig: p.coatDark, helm: medic ? p.medicHelm : p.helmetCol, face: p.coatDark, lamp: p.lamp, team } });
    // 背上的大件，都挂在躯干上
    if (gun) {                                                    // 背架撑起一只圆弹鼓（ART-752）：直径 0.56、厚 0.20（往下加厚，侧面才像鼓不像盘子，ART-791），盘面和地面夹角 27 度、朝上偏后，圆心在脊背之后 0.38、离地 1.52；往下 55 度从正面看，它从头盔后面露出一圈
      const R = .28 * p.drumSize, dy = 1.52, dz = zb - .38; pack(k, p.coatDark, 0, 1.0, zb, W(.4), .46, .1);
      k.push(0, dy, dz, 0, -.47).lathe('metal', [p.drum, p.drumLid], [[R, -.14], [R, .06], [0, .07]], lite ? 6 : 8, { flat: true }).pop();
      if (near) beam(k, p.metal, [0, 1.22, zb - .08], [0, dy - .03, dz + .02], .18, .12);                              // 背架
      k.tube('metal', p.brass, [W(.2), dy - .14, dz + .12], [W(.36), .98, .0], .06, .055, 3); if (near) k.tube('metal', p.brass, [W(.36), .98, .0], [.22, 1.0, .5], .055, .05, 3);
      if (near) beam(k, p.steel, [W(.3), 1.0, zb - .04], [W(.34), .92, .4], .06, .07);                                 // 腰间承重臂：别人没有
      k.bone('belt', n + 'torso', W(.28), 1.14, -.3); k.on(n + 'torso');
    } else if (rocket) { if (K.roll) k.tube('cloth', p.coatDark, [-W(.32), 1.3, zb - .12], [W(.32), 1.3, zb - .12], .13, .13, 4, near, p.coatDark); else pack(k, p.coatDark, 0, 1.0, zb, W(K.packW), K.packH, K.packD); }   // 扁背包；欧洲型是一卷圆筒包
    else if (lead) {                                              // 电台：窄而高，上面一截更窄的天线座，顶在 2.15 米（ART-792）；鞭状天线上一小片队伍色
      pack(k, [p.coatDark, p.coatDark], 0, .98, zb, .34, .82, .24); pack(k, p.metal, 0, 1.8, zb - .03, .22, .35, .17, { cls: 'metal', faces: near ? 'lrfb' : 'lrb' });
      k.push(0, 2.15, zb - .115, 0, -.35); slab(k, 'paint', p.helmetCol, 0, 0, 0, .46, .05, .24, near ? 'udlrfb' : 'ub'); k.pop();   // 包顶一块横板，当定向天线（ART-753）：宽 0.46、深 0.24、厚 0.05，向后斜 20 度；不发光
      k.tube('metal', p.steel, [-.08, 2.05, zb - .1], [-.3, 1.55 + p.aerial, -.5], .026, .016, 3);
      const P = [[-.26, 1.55 + .72 * p.aerial + .2, -.44], [-.3, 1.55 + p.aerial, -.5], [-.36, 1.55 + .84 * p.aerial, -.88]].map(v => V(...v)); k.emit('cloth', [[P[0], P[1], P[2], team], [P[0], P[2], P[1], team]]);
    } else {                                                      // 硬壳箱：比肩宽，上盖向后斜，浅色；箱顶横捆一卷担架。不画任何符号
      const x = .385 * p.medicPack, d = .3 * p.medicPack, at = (r, y) => r.map(([a, b]) => [a, y, b]);
      if (near) k.side('paint', p.medicBox, [[zb, .96], [zb - d, .96], [zb - d - .02, 1.3], [zb - .1, 1.72], [zb, 1.72]], -x, x); else k.loft('paint', p.medicBox, [at([[-x, zb - d], [x, zb - d], [x, zb], [-x, zb]], .98), at([[-x, zb - .1], [x, zb - .1], [x, zb], [-x, zb]], 1.72)], { cap: p.medicBox });
      const r = .08, y = 1.72 + r * .8, z = zb - .06, e = x + .1; k.tube('cloth', p.stretcher, [-e, y, z], [e, y, z], r, r, near ? 4 : 3, near, p.stretcher); if (near) disc(k, 'cloth', p.stretcher, -e, y, z, r, 4, 'x', -1);
    }
    { const x = gun ? -.24 : lead ? -.2 : .19, z = zb - (gun ? .05 : lead ? .26 : rocket ? .08 : 0), y = gun ? 1.46 : lead ? 1.5 : 1.52; if (!medic) { if (lite) quad(k, 'glowS', p.lantern, [x - .07, y + .1, z - .07], [x + .07, y + .1, z - .07], [x + .07, y + .1, z + .07], [x - .07, y + .1, z + .07], [0, 1, 0]); else { slab(k, 'glowS', p.lantern, x, y, z, .09, .11, .09, 'lrb'); quad(k, 'dark', p.metal, [x - .075, y + .12, z - .075], [x + .075, y + .12, z - .075], [x + .075, y + .12, z + .075], [x - .075, y + .12, z + .075], [0, 1, 0]); } k.halo(p.lantern, p.lanternHalo, x, y + .07, z, p.lanternSize, .0024); } }
    k.on(n + 'arms');
    if (gun) {                                                    // 转管机枪端在右腰侧，朝前；技能时 models.js 把三脚架放出来
      const x = .3, y = 1.02, g = G * p.gat, z0 = .3; arm(1, [W(.44), 1.14, .0], [x + .02, y + .1, z0 - .02]); arm(-1, [-W(.4), 1.14, .2], [x - .16, y + .14, z0 + .34]);
      k.bone('rifle', n + 'torso', .1, 1.3, .5);                                                                       // 留着这根骨头（models.js 要它），上面不画东西
      k.bone('gat', n + 'torso', x, y, z0 + .12); k.cbox('metal', p.gunBody, x, y - .15 * g, z0 + .1, .25 * g, .29 * g, .46, 0);
      const L = .82 * G, z1 = z0 + .33, r = .095 * g; k.bone('barrels', 'gat', x, y, z1);
      if (lite) k.tube('metal', p.metal, [x, y, z1], [x, y, z1 + L], r * .85, r * .85, 5);
      else { for (let b = 0; b < 3; b++) { const q = b / 3 * PI * 2 + .5, c = Math.cos(q) * r, d = Math.sin(q) * r; k.tube('metal', b % 2 ? p.barrel : p.metal, [x + c, y + d, z1], [x + c, y + d, z1 + L], .058 * g, .058 * g, 3); } k.tube('metal', p.metal, [x, y, z1 + L * .86], [x, y, z1 + L * .86 + .1], r * 1.65, r * 1.65, 5, true, p.visor); }
      big = [x, y - ARMS, z1 + L]; eject = [x - .2 * g, y - ARMS - .04, z0 + .1]; muzzle[i] = [x, y - ARMS, z1 + L];
      k.bone('stand', n, x, 0, 1.0); const hub = [x, .8, 1.0]; for (const [a, b] of [[-.5, .42], [.5, .42], [0, -.55]]) k.tube('metal', p.metal, hub, [x + a, 0, 1 + b], .05, .035, 3);
    } else if (rocket) {                                          // 步枪在手里；发射筒画在右肩上，行军时 models.js 把它斜挎到背上
      const x = .1, y = 1.3, z0 = .2; arm(1, [W(.4), 1.14, .08], [.15, 1.22, .32]); arm(-1, [-W(.38), 1.16, .14], [.0, 1.25, .24 + .36 * G]);
      k.bone('rifle1', n + 'torso', x, y, z0 + .3); { const m = rifle(k, x, y, z0, G, { c: gunCol, lite, ...K.rifle }); muzzle[i] = [m[0], m[1] - ARMS, m[2]]; }
      const X1 = .3, Y1 = 1.8, m = K.tubeN === 4 ? 4 : lite ? 5 : 6, T = p.tube * K.tubeLen, r = p.bore * 1.22 * K.tubeR, a = -.92 * T, b = .86 * T, off = m === 4 ? .5 : 0; k.bone('tube', n + 'torso', X1, Y1, .1);
      const P = (q, z, j) => { const u = (j + off) / m * 2 * PI; return [X1 + Math.cos(u) * q, Y1 + Math.sin(u) * q, z]; }, hoop = (r0, za, r1, z1, col) => { for (let j = 0; j < m; j++) { const u = (j + .5 + off) / m * 2 * PI; quad(k, 'paint', col, P(r0, za, j), P(r0, za, j + 1), P(r1, z1, j + 1), P(r1, z1, j), [Math.cos(u), Math.sin(u), 0]); } };
      hoop(r, a, r, b - .16, p.tubeCol); hoop(r, a, r * 1.3, a - .2, p.metal);                                        // 一根和头盔差不多粗的筒（ART-752）；后喷口只靠略张开的平口认，不刷警示条
      hoop(r, b - .16, r * 1.18, b, p.tubeRing);                                                                       // 筒口一圈白，略张开
      if (near) { if (!K.warhead) disc(k, 'dark', p.visor, X1, Y1, b - .03, r * 1.12, m, 'z', 1, off); disc(k, 'dark', p.visor, X1, Y1, a - .16, r * 1.2, m, 'z', -1, off); beam(k, p.metal, [.2, 1.24, .34], [.26, Y1 - r, .34], .08, .1); }   // 两端是平口，看得见黑的膛；握把
      k.bone('round', 'tube', X1, Y1, b);                                                                              // 亚洲、美洲型弹头不露在外面；骨头留着，models.js 要它
      if (K.warhead) k.push(X1, Y1, b, 0, PI / 2).lathe('paint', p.tubeCol, [[r * 2, .02], [r * 1.5, .46], [0, .46]], lite ? 4 : 5, { flat: true }).pop();   // 欧洲型：弹头露在外面，比筒粗一倍，前端是平的一只短罐（ART-795：收成尖的就是现实里那种肩扛火箭筒）；打出去以后 models.js 把它收掉
      tube = [X1, Y1 - ARMS, b + (K.warhead ? .5 : .05)]; breech = [X1, Y1 - ARMS, a - .3];
    } else {
      const g = G * (lead ? .8 : .86), x = .1, y = 1.3, z0 = .2; arm(1, [W(.39), 1.14, .08], [.14, 1.22, .32]);
      if (lead) { k.bone('sign', n + 'arms', -.3, ARMS + .02, .04); const e = [-W(.37), 1.16, .14], hd = [.0, 1.25, .24 + .36 * g]; arm(-1, e, hd); const c = e.map((v, j) => v + (hd[j] - v) * .45); slab(k, 'metal', [p.steel, p.metal], c[0] - .02, c[1] + .08, c[2], .2, .03, .27, 'u'); k.on(n + 'arms'); }   // 平板：挂在抬手的那根骨头上
      else { arm(-1, [-W(.37), 1.16, .14], [.0, 1.25, .24 + .36 * g]); k.bone('rifle3', n + 'torso', x, y, z0 + .3); }
      const m = rifle(k, x, y, z0, g, { c: gunCol, lite, mag: true, ...K.rifle }); muzzle[i] = [m[0], m[1] - ARMS, m[2]];
    }
    { const t = i ? [.1, 1.19, .2 + .85 * G] : [.3, 1.02, .2 + .85 * G]; k.on(n + 'arms'); k.halo(DRONE.lamp, p.torchGlow, ...t, .16); }             // 枪下手电的灯头；光束在 src/game/beams.js
    k.pop();
  });
  // 四人之间一片很淡的队伍色：四个角各挂在一个人身上，散开时跟着拉长
  { const f = k.f, n = f.p.length / 3, T = [0, 1, 3, 0, 3, 2], c = new THREE.Color(team); for (let t = 0; t < 6; t += 3) k.fxTri(T.slice(t, t + 3).map(i => [SQUAD[i][0], .055, SQUAD[i][1]]), [0, 1, 2].map(() => [p.field, 0]), 8, c); T.forEach((i, j) => { f.i[(n + j) * 4] = k.idx('m' + i); }); }
  // 无人机：三个联邦同一个造型，深灰的壳，背上一条队伍色（造型和重排面是 S3，这里只换壳色）
  { const D = { ...DRONE, hull: p.droneHull }, [x, y, z] = perch; k.bone('drone', 'root', x, y, z); addDrone(k, D, team, x, y, z, lite); }
  const m = v => v.map(q => q * p.size), { hip, knee, waist } = BODY; soot(k, p.soot, (lite ? .5 : .3) * p.size, .02 * p.size, lite ? .92 : .5, SQUAD.flatMap((_, i) => [`m${i}shinL`, `m${i}shinR`]));
  return finish(k.occlude(.13, .75, K.steps), { at: { size: p.size, /* 支点和跪下时沉多少，动画照这些算 */ waist, neck: ARMS - waist, kneel: ((hip - knee) * (1 - Math.cos(1.45)) + .02) * p.size, torch: m([.1, 1.19 - ARMS, .15 + .85 * p.gun]), torchHeld: m([.3, 1.02 - ARMS, .15 + .85 * p.gun]), muzzle: muzzle.map(m), big: m(big), eject: m(eject), tube: m(tube), breech: m(breech), perch, /* 机枪平时就在手里，不上背（models.js 和 unit-anim.js 照这个走） */ held: 1 } });
};
export const TROOP = { cn: make('cn'), us: make('us'), ru: make('ru') };
