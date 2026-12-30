// 第九日 · 步兵通用件（规格单 docs/design/ninth-day/specs/human-units/soldiers-v1.md 第 5、9 节，C-206；C-210 按美术评审 ART-750 到 753 返工）。
// 穿布军服的普通人：棱台的四肢、上衣、胸挂、圆盔带檐、靴子和手套比肢体粗一圈。士兵、以后的平民都从 man() 出；limb() 别的两足生物也能用。
// 都往 Kit 的「当前骨头」上加形状，颜色由调用的人给（参数文件 → 颜色表），这里不写死颜色。接口：k 在前，位置其次，可选项最后。
import * as THREE from 'three';
import { rect } from '../kit.js';
import { beam, quad, slab } from './arsenal-kit.js';

const PI = Math.PI, S = [-1, 1];
/** 身材（没乘大小之前，米）：总高 1.98，头盔占六分之一，腿占 45%。骨头的支点就在这四个高度上，动画照它算，不许改（用户 12-29：头身比例不动）。 */
export const BODY = { hip: .94, knee: .5, waist: .97, arms: 1.42, top: 1.99 };

/** 脚下队伍色的圈（画在特效那一层）。a 浓淡，r0、r1 内外半径，n 段数。 */
export function ring(k, team, a, r0, r1, n) { const c = new THREE.Color(team), P = (r, j) => [Math.cos(j / n * 2 * PI) * r, .07, Math.sin(j / n * 2 * PI) * r], q = [[a, 0], [a, 0], [a, 0]]; for (let j = 0; j < n; j++) { k.fxTri([P(r0, j), P(r1, j + 1), P(r1, j)], q, 7, c); k.fxTri([P(r0, j), P(r0, j + 1), P(r1, j + 1)], q, 7, c); } }

/** 三棱的一圈 [x, z]：平的一面朝外（side = 1 朝 +x，-1 朝 -x），尖朝里。只给远处的简版用（规格单 9.1）。 */
export const tri = (x0, x1, z0, z1, side) => (side > 0 ? [[x1, z0], [x1, z1], [x0, (z0 + z1) / 2]] : [[x0, z1], [x0, z0], [x1, (z0 + z1) / 2]]);
/**
 * 一节棱台肢体：a、b 是上下两圈 [x, z]（点数相同，三个或四个），高 y0 到 y1，只画侧壁。
 * o.skip 不画第几面（省掉贴着另一条腿的那面）；o.cap 给颜色就把上口封上（靴面）。一面两个三角形。
 */
export function limb(k, cls, col, a, y0, b, y1, o = {}) {
  const n = a.length, cx = a.reduce((s, p) => s + p[0], 0) / n, cz = a.reduce((s, p) => s + p[1], 0) / n;
  for (let j = 0; j < n; j++) if (j !== o.skip) { const i = (j + 1) % n; quad(k, cls, col, [a[j][0], y0, a[j][1]], [a[i][0], y0, a[i][1]], [b[i][0], y1, b[i][1]], [b[j][0], y1, b[j][1]], [(a[j][0] + a[i][0]) / 2 - cx, 0, (a[j][1] + a[i][1]) / 2 - cz]); }
  if (o.cap) for (let j = 1; j + 1 < n; j++) quad(k, cls, o.cap, [a[0][0], y0, a[0][1]], [a[j][0], y0, a[j][1]], [a[j + 1][0], y0, a[j + 1][1]], [a[j + 1][0], y0, a[j + 1][1]], [0, 1, 0]);
  return k;
}

/**
 * 头盔，戴在当前骨头上，脚底为零的高度里占 1.64 到 1.99。kind：'brim' 圆盔带一圈檐（三家都从它出发，规格单 9.3）；'wedge' 前沿收成楔形、一道中脊（只当备选）。
 * h 头盔大小（只放大水平方向），col 盔色，o.face 盔檐下那一截脸和脖子的颜色（不给就不画），o.lite 远处的简版。
 */
export function helmet(k, kind, h, col, o = {}) {
  const lite = o.lite, at = (r, y) => r.map(([x, z]) => [x, y, z]);
  if (kind === 'wedge') { const F = (a, z0, z1) => [[0, z0], [a, z0 * .3], [a * .85, z1 * .75], [0, z1], [-a * .85, z1 * .75], [-a, z0 * .3]].map(([x, z]) => [x * h, z * h + .02]); return k.loft('paint', col, lite ? [at(F(.17, -.2, .25), 1.64), at(F(.09, -.2, .1), 1.98)] : [at(F(.14, -.18, .19), 1.64), at(F(.185, -.22, .27), 1.8), at(F(.1, -.2, .12), 1.98)], { cap: col }); }
  k.push(0, 0, .01);
  // 圆盔带檐（ART-751）：盔体宽 0.30；檐在前面和两侧只出 0.03、后面出 0.05 斜成护颈；两侧和后面的盔沿比前面低 0.05 到 0.08，盖到领口，盔下不留一圈黑。
  // o.brim 檐出多少的倍数（1 = 亚洲型的窄檐），o.ear 两侧再往下盖多少米（护耳），o.nape 护颈再往后、往下多少米，o.band 给颜色就在盔前加一道目镜带。三家只在这四样上变。
  const { brim = 1, ear = 0, nape = 0 } = o, R = (hw, zf, zb, yf, ys, yb) => [[-hw * .55, yf, zf], [hw * .55, yf, zf], [hw, ys, (zf - zb) * .3], [hw * .55, yb, -zb], [-hw * .55, yb, -zb], [-hw, ys, (zf - zb) * .3]].map(([x, y, z]) => [x * h, y, z * h]);
  if (lite) k.lathe('paint', col, [[(.155 + .03 * brim) * h, 1.69 - ear * .5], [.155 * h, 1.78], [.125 * h, 1.93], [0, BODY.top]], 5, { flat: true, off: .25 });
  else { if (o.face) k.lathe('cloth', o.face, [[.16 * h, 1.63], [.17 * h, 1.76]], 4, { flat: true, off: .5 });
    k.loft('paint', col, [R(.15 + .03 * brim, .155 + .035 * brim, .16 + .05 * brim + nape, 1.74, 1.685 - ear, 1.655 - nape), R(.15, .155, .16, 1.8, 1.775, 1.75), R(.122, .122, .128, 1.93, 1.93, 1.925), R(.05, .05, .05, BODY.top, BODY.top, BODY.top)], { cap: col });
    if (o.band) { const y0 = 1.805, y1 = 1.86, a = .157 * h + .012, x = .088 * h, e = .158 * h; quad(k, 'dark', o.band, [-x, y0, a], [x, y0, a], [x * .93, y1, a - .014], [-x * .93, y1, a - .014], [0, 0, 1]); for (const q of S) quad(k, 'dark', o.band, [q * x, y0, a], [q * e, y0 - .01, .01], [q * e * .95, y1 - .01, .01], [q * x * .93, y1, a - .014], [q, 0, .5]); } }   // 目镜带：盔前一道深色横带（美洲型的记号）
  return k.pop();
}

/** 背在背上的方包：贴背的那面和底面不画。x 中心，y 底，z 贴背那一面的位置（包往 -z 长），sx 宽、sy 高、sz 厚。col 可以是 [顶面色, 侧面色]。o.front 也画朝前的面（高过肩膀、从前面看得见的包）；o.faces 直接点名画哪几面。 */
export function pack(k, col, x, y, z, sx, sy, sz, o = {}) { return slab(k, o.cls ?? 'cloth', col, x, y, z - sz / 2, sx, sy, sz, o.faces ?? (o.front ? 'ulrfb' : 'ulrb')); }

/**
 * 一支步枪，画在当前骨头上：机匣、枪管，近处多一块枪口面和弹匣。x, y 枪的轴线，z0 枪托那头，g 枪的大小。
 * o.len 全长、o.body 机匣长（米，没乘 g 之前）、o.mag 要不要弹匣、o.lite 简版、o.c = { body, metal, barrel }。返回枪口在哪 [x, y, z]。
 */
export function rifle(k, x, y, z0, g, o) {
  const { len = 1.2, body = .74, c } = o, zb = z0 + (body / 2 - .09) * g, z1 = z0 + (body - .12) * g, z2 = z0 + len * g;
  beam(k, c.body, [x, y, zb - body * g / 2], [x, y, zb + body * g / 2], .11, .17, { cls: 'metal' });
  if (!o.lite) { quad(k, 'dark', c.metal, [x - .055, y - .085, zb + body * g / 2], [x + .055, y - .085, zb + body * g / 2], [x + .055, y + .085, zb + body * g / 2], [x - .055, y + .085, zb + body * g / 2], [0, 0, 1]); if (o.mag) beam(k, c.metal, [x, y - .06, zb + .03], [x, y - .3, zb + .06], .07, .1); }
  beam(k, [c.barrel, c.metal], [x, y + .01, z1], [x, y + .01, z2], .07, .075, { cls: 'metal' });
  return [x, y + .02, z0 + (len + .02) * g - .05];
}

/**
 * 一个人：八根骨头（n、n+body、n+thighL/R、n+shinL/R、n+torso、n+arms）和腿、上衣、胸挂、头盔。调用前先 k.push 到他站的位置，做完自己 k.pop。
 * 做完当前骨头停在 n+'torso'；背包、武器由调用的人接着加，手臂用返回的 arm()。
 * o.w 肩和胯的宽度倍数；o.lite 远处的简版（三棱的腿、没有手套和胸挂）；o.h 头盔大小；o.helmet 'brim' | 'wedge' | null（平民不戴）；
 * o.c = { coat 上衣, trouser 裤子, boot 靴子, glove 手套, rig 胸挂, helm 头盔, face 盔下的脸, lamp 头盔灯, team 队伍色 }；o.lampGlow 头盔灯光晕；o.strip 肩上要不要那道队伍色细条；o.cut = { brim, ear, nape, band } 头盔的檐、护耳、护颈、目镜带（见 helmet()）；o.skirt 衣摆往下加长多少米。
 * 返回 { arm(s, elbow, hand) 画一条手臂（先 k.on 到要挂的骨头上）, W(v) 按宽度倍数放大 }。
 */
export function man(k, n, o) {
  const { w = 1, lite, h = 1, c } = o, near = !lite, W = v => v * w, { hip, knee, waist, arms } = BODY;
  k.bone(n + 'body', n, 0, 0, 0);
  for (const s of S) {
    // 两腿分开（ART-751）：髋离中线 0.145（宽的人再宽一点），大腿根宽 0.20 厚 0.22，膝 0.16 并往前突 0.03，裤脚 0.15；靴宽 0.18、长 0.30、高 0.25，比裤脚往前多出 0.10。
    const a = s < 0 ? 'L' : 'R', q = .145 + (w - 1) * .1, e = q + .005, R = (cx, hx, z0, z1) => (lite ? tri(s * cx - hx, s * cx + hx, z0, z1, s) : rect(s * cx - hx, s * cx + hx, z0, z1));
    k.bone(n + 'thigh' + a, n + 'body', s * q, hip, 0); limb(k, 'cloth', c.trouser, R(q, .1, -.11, .11), 1.0, R(e, .08, -.05, .14), knee + .02);                         // 大腿：上粗下细，膝往前突
    k.bone(n + 'shin' + a, n + 'thigh' + a, s * e, knee, 0);
    if (lite) limb(k, 'cloth', c.trouser, R(e, .08, -.05, .14), knee + .02, R(e, .09, -.1, .2), 0);                                                                     // 远处：小腿连靴一节，脚那一头由调用的人用烟灰压黑
    else { limb(k, 'cloth', c.trouser, R(e, .08, -.05, .14), knee + .02, R(e, .075, -.075, .075), .25); limb(k, 'cloth', c.boot, R(e, .09, -.1, .15), .25, R(e, .09, -.1, .2), 0, { cap: c.boot }); }   // 裤脚收进靴口；靴子是一大块，近黑涂到离地 0.25
  }
  k.bone(n + 'torso', n + 'body', 0, waist, 0);
  { const A = (x, z0, z1, y) => rect(-W(x), W(x), z0, z1).map(([a, b]) => [a, y, b]);                                                                                    // 上衣：下摆盖过腰，胸最宽，肩往脖子收
    if (near) k.loft('cloth', [c.rig, c.coat, c.coat], [A(.245, -.15, .16, .86), A(.25, -.155, .165, .94), A(.31, -.22, .24, 1.37), A(.21, -.16, .17, 1.64)], { cap: c.coat });   // 最下 0.08 米是腰带那一圈，深一档（ART-750）
    else k.loft('cloth', c.coat, [A(.245, -.15, .18, .86), A(.3, -.22, .28, 1.64)], { cap: c.coat });
    if (near) slab(k, 'cloth', c.rig, 0, 1.02, .29, W(.5), .38, .14, 'ulrf'); }                                                                                        // 胸挂：一个凸出的扁盒，不画小包
  if (o.skirt && near) for (const q of S) { const x0 = W(.245), x1 = W(.265), y1 = .86 - o.skirt, P = (x, y, z) => [q * x, y, z]; k.on(n + 'thigh' + (q < 0 ? 'L' : 'R'));                // 长衣摆：左右各一半，挂在大腿骨上，走路时跟着腿摆（欧洲型的记号）
    quad(k, 'cloth', c.coat, P(0, .86, .16), P(x0, .86, .16), P(x1, y1, .18), P(0, y1, .18), [0, 0, 1]); quad(k, 'cloth', c.coat, P(x0, .86, .16), P(x0, .86, -.15), P(x1, y1, -.17), P(x1, y1, .18), [q, 0, 0]); quad(k, 'cloth', c.coat, P(0, .86, -.15), P(x0, .86, -.15), P(x1, y1, -.17), P(0, y1, -.17), [0, 0, -1]); k.on(n + 'torso'); }
  if (o.strip !== false) for (const s of S) { const P = (t, z) => [s * (W(.31 + (.21 - .31) * t) + .012), 1.37 + .27 * t + .012, z]; quad(k, 'paint', c.team, P(.25, -.04), P(.25, .04), P(.7, .04), P(.7, -.04), [s, 1, 0]); }   // 队伍色：肩上一道细条（原有的位置）
  if (o.helmet !== null) { helmet(k, o.helmet ?? 'brim', h, c.helm, { lite, face: c.face, ...o.cut });
    if (near && c.lamp) quad(k, 'glow', c.lamp, [-.05, 1.825, .151 * h + .02], [.05, 1.825, .151 * h + .02], [.046, 1.87, .139 * h + .02], [-.046, 1.87, .139 * h + .02], [0, .25, 1]);
    if (c.lamp) k.halo(c.lamp, o.lampGlow ?? .3, 0, 1.84, .3, .22, .0012); }
  k.bone(n + 'arms', n + 'torso', 0, arms, .05); k.on(n + 'torso');
  /** 一条手臂：肩到肘是袖子，肘到手是前臂，手上一只比前臂粗一圈的手套。s 哪一边，elbow、hand 是 [x, y, z]。 */
  const arm = (s, elbow, hand) => { const sh = [s * W(.36), 1.47, -.02]; beam(k, c.coat, sh, elbow, near ? .2 : .19, near ? .2 : .19, { cls: 'cloth' }); beam(k, c.coat, elbow, hand, .165, .17, { cls: 'cloth' });
    if (near) { const t = .72, g = elbow.map((v, i) => v + (hand[i] - v) * t), e = hand.map((v, i) => v + (v - elbow[i]) * .1); beam(k, c.glove, g, e, .2, .2, { cls: 'cloth' }); } };
  return { arm, W };
}
