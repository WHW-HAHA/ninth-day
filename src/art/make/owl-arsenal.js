import * as THREE from 'three';
import { Kit, grow } from '../kit.js';
import { C } from '../tokens.js';
import { SYSTEM, lamp, mark, markWidth, serial } from './arsenal-kit.js';

const S = [-1, 1], PI = Math.PI;
/* ================= 游隼 · 三个军械体系：直-10（中）、AH-64E（美）、卡-52（俄）。保留型号的俯视剪影，按公约军改装（STYLE.md §7） =================
   部件名和挂点同 owl.js，换模型不用改动画：
     ground 地上的影子和光；body 机身（倾斜）；rotorL 主旋翼（卡-52：上层）；rotorR 尾桨的桨毂（卡-52：下层旋翼，动画里本来就和 rotorL 反着转）；
     ductL / ductR 左右平尾（动画按前飞速度和转向给它们一点俯仰）；gun 机炮；beam 探照灯光柱。at：muzzle（相对 gun）、podL / podR（相对 body，火箭巢口）。
   俯视镜头里旋翼盘最大：桨叶是细的实物，转起来的虚影只画外面一圈，机身和短翼上的大字不被盖住。
   大字机号在短翼顶面：左翼体系字，右翼三位数字，字头朝机头。色带在尾梁、火箭巢和桨尖。带罩的琥珀灯在垂尾顶和两个翼尖。 */

/** 八边的机身截面：腰部半宽 w，肚子 lo，背 hi；tw、bw 背和肚子占半宽的几成；c 侧面直的那一段占多高；x 偏到一边（发动机舱）。 */
const sec = (z, w, lo, hi, tw = .5, bw = .55, c = .3, x = 0) => { const h = hi - lo, m = lo + h * .5, a = h * c * .5; return [[x - w * bw, lo, z], [x + w * bw, lo, z], [x + w, m - a, z], [x + w, m + a, z], [x + w * tw, hi, z], [x - w * tw, hi, z], [x - w, m + a, z], [x - w, m - a, z]]; };
/** 一片薄板：俯视或侧视的四边形，厚 t。pts 四个点 [x, y, z]（上表面），n 厚度方向。 */
const slab = (k, cls, col, pts, n, cap) => k.loft(cls, col, [pts.map(([x, y, z]) => [x - n[0], y - n[1], z - n[2]]), pts], { cap: cap ?? (Array.isArray(col) ? col[0] : col), base: Array.isArray(col) ? col[col.length - 1] : col });
/** 座舱玻璃：贴在机背上的一块多面体。前沿 zf（高 yf、半宽 wf），后沿 zb（高 yb、半宽 wb），鼓起 rise。 */
function glass(k, zf, zb, yf, yb, wf, wb, rise, mid = .45) {
  const zm = zf + (zb - zf) * mid, ym = yf + (yb - yf) * mid, wm = Math.max(wf, wb) * 1.12, lo = [[-wf, yf, zf], [wf, yf, zf], [wm, ym - .1, zm], [wb, yb, zb], [-wb, yb, zb], [-wm, ym - .1, zm]], hi = [[-wf * .7, yf + rise * .35, zf - .12], [wf * .7, yf + rise * .35, zf - .12], [wm * .72, ym + rise, zm], [wb * .74, yb + rise, zb + .1], [-wb * .74, yb + rise, zb + .1], [-wm * .72, ym + rise, zm]];
  return k.loft('glass', C.glassDark, [lo, hi]);
}
/** 一副旋翼：骨头 name 在 (x, y, z)，n 片桨叶，半径 R。桨尖一段刷色带。 */
function rotor(k, name, x, y, z, R, n, p, band, o = {}) {
  const c = o.chord ?? .3, d = o.droop ?? .12, r0 = .32, rt = R * .86; k.bone(name, 'body', x, y, z); k.push(x, y, z);
  for (let i = 0; i < n; i++) { const ring = (r, w, yy) => [[r, yy, -w], [r, yy + .05, -w], [r, yy + .05, w], [r, yy, w]]; k.push(0, 0, 0, i * 2 * PI / n + (o.phase ?? 0));
    if (o.lite) k.loft('dark', p.blade, [ring(r0, c * .5, .02), ring(R, c * .42, -d)], { cap: band }); else k.loft('dark', [p.blade, band], [ring(r0, c * .5, .02), ring(rt, c * .46, -d * .8), ring(R, c * .4, -d)], { cap: band });
    k.pop(); }
  k.lathe('dark', [p.metal, p.steel], [[.34, -.05], [.26, .14], [0, .2]], o.lite ? 5 : 6); k.pop(); return k.on('body');
}
/** 转起来的桨盘：只画 r0 以外的一圈（特效层 4：会闪的虚影），里面空着，机身和大字看得清。 */
function blur(k, col, a, x, y, z, R, r0, n = 12) {
  const c = new THREE.Color(col).multiplyScalar(a), out = R / Math.cos(PI / n), P = (r, t) => [x + Math.cos(t) * r, y, z + Math.sin(t) * r], U = (r, t) => [Math.cos(t) * r, Math.sin(t) * r];
  for (let j = 0; j < n; j++) { const t0 = j / n * 2 * PI, t1 = (j + 1) / n * 2 * PI; k.fxTri([P(r0, t0), P(out, t0), P(out, t1)], [U(.1, t0), U(out / R, t0), U(out / R, t1)], 4, c); k.fxTri([P(r0, t0), P(out, t1), P(r0, t1)], [U(.1, t0), U(out / R, t1), U(.1, t1)], 4, c); } return k;
}
/** 尾桨：桨毂是一根只绕竖轴转也看不出来的小骨头（rotorR），桨叶画成不动的一个叉，外加立着的一圈虚影。side：在垂尾哪一侧。 */
function tailRotor(k, x, y, z, R, side, p, angle, lite) {
  k.bone('rotorR', 'body', x, y, z); k.push(x, y, z).lathe('dark', p.steel, [[.11, -.1], [.11, .1], [0, .13]], 4).pop(); k.on('body');
  for (const a of lite ? [angle] : [angle, -angle]) { k.push(x + side * .05, y, z, 0, a); k.loft('dark', p.blade, [[[-.02, -R, -.07], [.02, -R, -.07], [.02, -R, .07], [-.02, -R, .07]], [[-.02, R, -.07], [.02, R, -.07], [.02, R, .07], [-.02, R, .07]]], { base: p.blade }); k.pop(); }
  k.push(x + side * .09, y, z, 0, 0, PI / 2).decal(4, C.rotorBlur, p.blur * 1.2, 0, 0, 0, R, R).pop(); return k;
}
/** 短翼下的火箭巢：圆筒朝前，口上看得见一圈管口。返回巢口的位置（给 at.podL / podR）。 */
function pod(k, x, y, z0, L, r, p, band, lite) {
  const n = lite ? 6 : 8; k.push(x, y, z0, 0, PI / 2).lathe('paint', [p.hullDark, p.hull, band, p.hull, p.metal], [[0, 0], [r * .7, .1], [r, .34], [r, L - .5], [r, L - .28], [r, L - .04], [r * .93, L]], n).lathe('metal', p.steel, [[r * .93, L], [0, L - .02]], n).pop();
  if (!lite) for (let i = 0; i < 7; i++) { const a = i * PI / 3, q = i ? r * .58 : 0, cx = x + Math.cos(a) * q, cy = y + Math.sin(a) * q, e = r * .2, zz = z0 + L + .004, V = (u, v) => new THREE.Vector3(cx + u, cy + v, zz); k.emit('dark', [[V(-e, 0), V(0, -e), V(e, 0), C.pitch], [V(-e, 0), V(e, 0), V(0, e), C.pitch]]); }
  return [x, y, z0 + L + .05];
}
/** 起落架的一个轮子（轴朝 x）和一根支柱。 */
function wheel(k, x, y, z, r, p, from) { k.push(x, y, z, 0, 0, PI / 2).lathe('rubber', [C.rubber, p.metal], [[r, -.08], [r, .08], [0, .1]], 6).lathe('rubber', C.rubber, [[0, -.1], [r, -.08]], 6).pop(); if (from) k.tube('dark', p.metal, from, [x, y, z], .06, .05, 3); return k; }
/** 机腹的探照灯（位置和 owl.js 一样，动画按它算光柱）、光柱、地上的影子和光。 */
function lights(k, p, sx, sz, zc) { k.on('body'); k.cbox('dark', C.pitch, 0, -.92, 1.15, .4, .16, .4, 0); k.push(0, -.9, 1.15, 0, PI).lathe('glow', p.beam, [[.17, 0], [.15, .08], [0, .1]], 8).pop(); k.bone('beam', 'root', 0, -.8, 1.15); k.shaft(p.beam, p.beamShaft, [0, -.8, 1.15], [0, -1.8, 1.15], .14, 1, 12); k.on('ground'); k.shadow(0, zc, sx, sz, .5); k.pool(p.beam, p.beamPool, 0, 2.2, 4.4, 4.4); return k.on('body'); }
/** 短翼顶面的大字机号：+x 一侧体系字，-x 一侧三位数字（从上面看、机头朝上时，字在左、号在右）。 */
function wingMarks(k, sys, p, y, z, x0, x1, lite) { const t = serial(sys), xc = (x0 + x1) / 2, room = x1 - x0; mark(k, t[0], [xc, y, z], [-1, 0, 0], [0, 0, 1], Math.min(p.markH, room * .95), { cls: 'conc', col: p.bone }); if (!lite) mark(k, t.slice(1), [-xc, y, z], [-1, 0, 0], [0, 0, 1], Math.min(p.numH, room / markWidth(t.slice(1), 1, .05)), { cls: 'conc', col: p.bone, gap: .05 }); }
const start = () => { const k = new Kit(); k.bone('ground', 'root', 0, 0, 0); k.bone('body', 'root', 0, 0, 0); return k; };
const finish = (k, at) => k.occlude(.2).done('hard', { at });

/* ---------- 中系 · 直-10：细长，串列的阶梯座舱，菱形截面，五片桨叶，机头下一门长管炮 ---------- */
function cn(p, { team, lite }) {
  const k = start(), band = SYSTEM.cn.band, R = p.rotor, W = p.wing, wy = -.14;
  k.loft('paint', [p.hullDark, p.hull, p.hull, p.hull, p.hullDark, p.hullDark, p.hullDark], [sec(4.55, .1, -.5, -.3, .5, .5, .1), sec(4.0, .3, -.66, -.06, .4, .5, .1), sec(3.2, .43, -.76, .14, .42, .5, .12), sec(1.5, .52, -.8, .6, .45, .5, .15), sec(.3, .56, -.76, .8, .5, .5, .2), sec(-1.5, .5, -.56, .72, .5, .5, .2), sec(-2.5, .27, -.08, .5, .5, .5, .3), sec(-6.4, .11, .2, .42, .5, .5, .3)], { base: p.hullDark });
  glass(k, 3.75, 2.62, -.02, .22, .2, .3, .34); glass(k, 2.5, 1.38, .3, .62, .26, .32, .3);                                     // the stepped tandem cockpit: two faceted panes, the rear one a head higher
  for (const s of S) {                                            // engines: two slim pods high on the flanks, exhausts turned up and out
    k.loft('paint', [p.hull, p.hull, p.hullDark], [sec(.95, .16, .12, .5, .5, .5, .3, s * .62), sec(.4, .3, .02, .68, .55, .5, .3, s * .66), sec(-1.2, .3, .04, .66, .55, .5, .3, s * .66), sec(-1.75, .2, .2, .56, .5, .5, .3, s * .7)], { cap: C.pitch, base: C.pitch });
    // stub wing: thin, swept back a little; the rocket pod hangs under it and reaches out in front
    slab(k, 'paint', [p.wingTop, p.hullDark], [[s * .45, wy, 1.2], [s * W, wy, .6], [s * W, wy, -.44], [s * .45, wy, -.4]], [0, .12, 0]);
    k.cbox('dark', p.metal, s * 1.5, wy - .34, .3, .12, .22, .7, 0);
    lamp(k, s * (W + .03), wy - .06, .1, { r: .09, halo: p.lampHalo, size: .3, lite });
    if (!lite) wheel(k, s * .82, -1.42, 2.0, .27, p, [s * .4, -.7, 1.9]);
  }
  const podL = pod(k, -1.5, wy - .62, -.55, 1.75, .27, p, band, lite), podR = pod(k, 1.5, wy - .62, -.55, 1.75, .27, p, band, lite);
  wingMarks(k, 'cn', p, wy + .028, .2, .98, W - .06, lite);
  k.plan('paint', team, [[-.3, .95], [.3, .95], [.36, -.7], [.16, -2.1], [-.16, -2.1], [-.36, -.7]].map(grow(p.teamArea, 0, -.5)), [[.76, 0], [.86, .05]]);       // the team colour: the spine behind the cockpit
  k.loft('paint', band, [sec(-3.5, .225, .03, .5, .5, .5, .3), sec(-4.3, .19, .07, .485, .5, .5, .3)], { cap: false });                                                 // the band round the tail boom
  if (!lite) for (const z of [-4.75, -5.2, -5.65]) k.cbox('paint', p.hull, 0, .4, z, .2, .1, .28, 0);                                                               // 整齐：尾梁背上排成一行的三个小箱
  // tail: swept fin, a fin below with the tail wheel, the tail rotor on the right of the fin
  slab(k, 'paint', [p.hull, p.hullDark], [[.05, .38, -5.5], [.05, 1.95, -6.55], [.05, 1.95, -7.0], [.05, .3, -6.5]], [.1, 0, 0]);
  slab(k, 'paint', p.hullDark, [[.04, .24, -5.9], [.04, .22, -6.45], [.04, -.5, -6.3], [.04, -.5, -6.1]], [.08, 0, 0]); if (!lite) wheel(k, 0, -.68, -6.2, .17, p);
  lamp(k, 0, 1.95, -6.72, { r: .1, halo: p.lampHalo, size: .34, lite });
  tailRotor(k, -.22, 1.2, -6.6, .95, -1, p, .62, lite);
  for (const s of S) { k.bone(s < 0 ? 'ductL' : 'ductR', 'body', s * .5, .3, -5.75); slab(k, 'paint', [team, p.hullDark], s > 0 ? [[.1, .32, -5.4], [1.0, .32, -5.75], [1.0, .32, -6.1], [.1, .32, -6.0]] : [[-.1, .32, -6.0], [-1.0, .32, -6.1], [-1.0, .32, -5.75], [-.1, .32, -5.4]], [0, .07, 0]); k.on('body'); }
  // mast, five blades
  k.tube('dark', p.metal, [0, .78, 0], [0, 1.22, 0], .2, .15, 6); rotor(k, 'rotorL', 0, 1.2, 0, R, 5, p, band, { chord: .27, lite }); blur(k, C.rotorBlur, p.blur, 0, 1.24, 0, R, R * .58);
  // sensor ball on the nose, the chin gun under the front seat
  if (!lite) k.push(0, -.66, 4.05).lathe('dark', [p.metal, p.metal], [[0, -.2], [.2, -.08], [.2, .06]], 5).pop();
  k.bone('gun', 'body', 0, -.74, 3.05); k.push(0, -1.04, 3.05).lathe('dark', [C.pitch, p.metal, p.metal], [[0, 0], [.2, .04], [.25, .2], [.19, .34]], lite ? 5 : 7).pop(); k.tube('metal', p.steel, [0, -.92, 3.15], [0, -.92, 5.05], .06, .05, 5, true, C.pitch); if (!lite) k.tube('metal', p.metal, [0, -.92, 4.75], [0, -.92, 5.0], .085, .085, 5);
  lights(k, p, 2.0, 5.6, -1);
  return finish(k, { muzzle: [0, -.18, 2.0], podL, podR });
}

/* ---------- 美系 · AH-64E：粗壮，方正的平板座舱，两侧的设备舱和大发动机舱，四片桨叶，桅顶一个圆罩 ---------- */
function us(p, { team, lite }) {
  const k = start(), band = SYSTEM.us.band, R = p.rotor, W = p.wing, wy = -.1;
  k.loft('paint', [p.hullDark, p.hull, p.hull, p.hull, p.hullDark, p.hullDark, p.hullDark], [sec(4.05, .3, -.62, -.12, .8, .8, .6), sec(3.5, .5, -.84, .12, .7, .8, .6), sec(1.5, .6, -.9, .78, .7, .8, .6), sec(0, .62, -.84, .86, .75, .8, .6), sec(-1.6, .56, -.58, .76, .7, .8, .5), sec(-2.6, .3, -.06, .52, .6, .6, .4), sec(-6.2, .14, .14, .44, .6, .6, .4)], { base: p.hullDark });
  k.cbox('dark', p.metal, 0, -.5, 4.2, .5, .36, .34, .06);                                                                    // the sensor drum on the nose
  glass(k, 3.45, 2.45, .1, .36, .34, .44, .36); glass(k, 2.36, 1.2, .42, .76, .42, .46, .3);                                    // flat-plate greenhouse, front seat lower
  for (const s of S) {
    k.cbox('paint', [p.hullDark, p.hull], s * .9, -.86, 1.9, .62, .56, 3.1, .08);                                            // the equipment bay along the flank: the wide shoulders
    if (!lite) k.cbox('cloth', C.canvas, s * .94, -.3, 2.6, .4, .2, .8, .05);                                                // 实用：设备舱顶上捆着的帆布包
    k.loft('paint', [p.hull, p.hull, p.hullDark], [sec(-.3, .2, .16, .6, .7, .7, .5, s * 1.0), sec(-.7, .37, .0, .76, .7, .7, .5, s * 1.02), sec(-2.2, .37, .02, .74, .7, .7, .5, s * 1.02), sec(-2.8, .3, .2, .7, .7, .7, .5, s * 1.16)], { cap: C.pitch, base: C.pitch });      // engine, the boxy exhaust turned outwards
    slab(k, 'paint', [p.wingTop, p.hullDark], [[s * .58, wy, 1.12], [s * W, wy, 1.02], [s * W, wy, -.2], [s * .58, wy, -.3]], [0, .13, 0]);
    k.cbox('dark', p.metal, s * 1.5, wy - .36, .35, .14, .24, .8, 0); if (!lite) k.cbox('dark', p.metal, s * 2.25, wy - .4, .35, .34, .28, 1.0, 0);                // pylons: the pod inboard, an empty rack outboard
    k.cbox('dark', p.metal, s * (W + .07), wy - .08, .4, .16, .16, 1.5, 0);                                                    // wingtip rail
    lamp(k, s * (W + .07), wy + .08, .7, { r: .09, halo: p.lampHalo, size: .3, lite });
    if (!lite) wheel(k, s * 1.02, -1.5, 2.25, .3, p, [s * .7, -.8, 2.9]);
  }
  const podL = pod(k, -1.5, wy - .7, -.4, 1.6, .33, p, band, lite), podR = pod(k, 1.5, wy - .7, -.4, 1.6, .33, p, band, lite);
  wingMarks(k, 'us', p, wy + .028, .4, .68, W - .06, lite);
  k.plan('paint', team, [[-.42, .9], [.42, .9], [.46, -.7], [.2, -2.2], [-.2, -2.2], [-.46, -.7]].map(grow(p.teamArea, 0, -.5)), [[.82, 0], [.92, .05]]);
  k.loft('paint', band, [sec(-3.5, .26, .0, .525, .6, .6, .4), sec(-4.3, .225, .04, .505, .6, .6, .4)], { cap: false });
  slab(k, 'paint', [p.hull, p.hullDark], [[.06, .4, -5.2], [.06, 2.1, -6.3], [.06, 2.1, -6.85], [.06, .3, -6.5]], [.12, 0, 0]);
  if (!lite) wheel(k, 0, -.3, -6.25, .17, p, [0, .2, -6.1]);
  lamp(k, 0, 2.1, -6.55, { r: .1, halo: p.lampHalo, size: .34, lite });
  tailRotor(k, .24, 1.35, -6.5, 1.0, 1, p, .48, lite);
  for (const s of S) { k.bone(s < 0 ? 'ductL' : 'ductR', 'body', s * .6, .12, -6.2); slab(k, 'paint', [team, p.hullDark], s > 0 ? [[.1, .14, -5.8], [1.75, .14, -5.9], [1.75, .14, -6.65], [.1, .14, -6.75]] : [[-.1, .14, -6.75], [-1.75, .14, -6.65], [-1.75, .14, -5.9], [-.1, .14, -5.8]], [0, .08, 0]); k.on('body'); }      // the wide stabilator, low at the very end
  k.tube('dark', p.metal, [0, .84, 0], [0, 1.3, 0], .24, .17, 6); rotor(k, 'rotorL', 0, 1.28, 0, R, 4, p, band, { chord: .36, phase: PI / 4, lite }); blur(k, C.rotorBlur, p.blur, 0, 1.32, 0, R, R * .58);
  k.push(0, 1.46, 0).lathe('paint', [p.metal, p.hullDark, p.hull, p.hull], [[.1, 0], [.12, .16], [.5, .22], [.52, .42], [0, .56]], lite ? 7 : 10).pop();                    // the round dome over the mast
  k.bone('gun', 'body', 0, -.8, 2.35); k.cbox('dark', p.metal, 0, -1.16, 2.3, .34, .3, .6, .05); k.tube('metal', p.steel, [0, -1.02, 2.5], [0, -1.02, 3.75], .075, .06, 5, true, C.pitch);
  lights(k, p, 2.4, 5.4, -1);
  return finish(k, { muzzle: [0, -.22, 1.45], podL, podR });
}

/* ---------- 俄系 · 卡-52：上下两层共轴旋翼，没有尾桨；并列座舱的宽圆机头，短尾巴上一片大垂尾，平尾两头各有一片端板；机炮在机身右侧 ---------- */
function ru(p, { team, lite }) {
  const k = start(), band = SYSTEM.ru.band, R = p.rotor, W = p.wing, wy = -.16;
  k.loft('paint', [p.hullDark, p.hull, p.hull, p.hull, p.hullDark, p.hullDark], [sec(3.95, .26, -.66, -.2, .6, .6, .4), sec(3.3, .72, -.84, .16, .6, .6, .45), sec(2.0, .86, -.9, .74, .6, .6, .45), sec(.2, .76, -.84, .86, .6, .6, .45), sec(-1.6, .6, -.62, .8, .6, .6, .45), sec(-3.0, .34, -.2, .62, .6, .6, .4), sec(-5.5, .17, .06, .5, .6, .6, .4)], { base: p.hullDark });
  glass(k, 3.5, 1.7, .08, .7, .5, .62, .34, .5);                                                                                // one wide pane: two seats side by side
  if (!lite) { k.cbox('metal', p.steel, .3, .87, -.5, .5, .03, .7, 0); k.cbox('metal', p.steel, -.42, .7, -2.2, .34, .03, .5, 0); }   // 粗：焊上去的两块没刷漆的补丁板
  for (const s of S) {
    k.loft('paint', [p.hull, p.hull, p.hullDark], [sec(.7, .18, .16, .56, .6, .6, .45, s * .84), sec(.2, .3, .04, .72, .6, .6, .45, s * .87), sec(-1.5, .3, .06, .7, .6, .6, .45, s * .87), sec(-2.1, .26, .18, .72, .6, .6, .45, s * 1.02)], { cap: C.pitch, base: C.pitch });
    slab(k, 'paint', [p.wingTop, p.hullDark], [[s * .72, wy, 1.05], [s * W, wy, .85], [s * W, wy, -.35], [s * .72, wy, -.5]], [0, .13, 0]);
    k.cbox('dark', p.metal, s * 1.6, wy - .36, .25, .14, .24, .8, 0);
    k.push(s * (W + .12), wy - .04, -.5, 0, PI / 2).lathe('paint', [p.hullDark, p.hull, p.hull, p.hullDark], [[0, 0], [.17, .12], [.17, 1.3], [.1, 1.5], [0, 1.52]], lite ? 5 : 6).pop();    // the pod on the wingtip
    lamp(k, s * (W + .12), wy + .13, .3, { r: .09, halo: p.lampHalo, size: .3, lite });
    if (!lite) wheel(k, s * .95, -1.45, -.6, .28, p, [s * .6, -.7, -.5]);
  }
  if (!lite) wheel(k, 0, -1.4, 3.0, .2, p, [0, -.8, 2.9]);
  const podL = pod(k, -1.6, wy - .7, -.75, 2.0, .31, p, band, lite), podR = pod(k, 1.6, wy - .7, -.75, 2.0, .31, p, band, lite);
  wingMarks(k, 'ru', p, wy + .028, .25, 1.19, W - .04, lite);
  k.plan('paint', team, [[-.44, .8], [.44, .8], [.48, -.8], [.22, -2.3], [-.22, -2.3], [-.48, -.8]].map(grow(p.teamArea, 0, -.6)), [[.82, 0], [.92, .05]]);
  k.loft('paint', band, [sec(-3.3, .32, -.14, .625, .6, .6, .4), sec(-4.0, .27, -.07, .59, .6, .6, .4)], { cap: false });
  slab(k, 'paint', [p.hull, p.hullDark], [[.07, .5, -4.2], [.07, 2.35, -5.3], [.07, 2.35, -6.0], [.07, .3, -5.7]], [.14, 0, 0]);                                              // the big fin
  lamp(k, 0, 2.35, -5.65, { r: .1, halo: p.lampHalo, size: .34, lite });
  for (const s of S) { k.bone(s < 0 ? 'ductL' : 'ductR', 'body', s * .6, .42, -4.7); slab(k, 'paint', [team, p.hullDark], s > 0 ? [[.12, .44, -4.3], [1.5, .44, -4.45], [1.5, .44, -5.05], [.12, .44, -5.1]] : [[-.12, .44, -5.1], [-1.5, .44, -5.05], [-1.5, .44, -4.45], [-.12, .44, -4.3]], [0, .08, 0]);
    slab(k, 'paint', [p.hull, p.hullDark], [[s * 1.5, 0, -4.3], [s * 1.5, .95, -4.6], [s * 1.5, .95, -5.15], [s * 1.5, 0, -5.2]].map(q => [q[0] + .04, q[1], q[2]]), [.08, 0, 0]); k.on('body'); }   // tailplane with an end plate on each tip
  // the tall mast and two rotors, three blades each; the lower one is rotorR and turns the other way
  k.tube('dark', p.metal, [0, .84, 0], [0, 2.3, 0], .2, .13, 6); rotor(k, 'rotorR', 0, 1.36, 0, R, 3, p, band, { chord: .36, phase: PI / 3, droop: .1, lite }); rotor(k, 'rotorL', 0, 2.3, 0, R, 3, p, band, { chord: .36, droop: .16, lite }); blur(k, C.rotorBlur, p.blur * 1.25, 0, 2.34, 0, R, R * .58);
  // the long gun on the right flank
  k.bone('gun', 'body', -.92, -.5, 1.3); k.cbox('dark', p.metal, -.94, -.72, 1.3, .3, .4, 1.1, .05); k.tube('metal', p.steel, [-.98, -.5, 1.7], [-.98, -.5, 4.0], .07, .055, 5, true, C.pitch); if (!lite) k.tube('metal', p.metal, [-.98, -.5, 3.7], [-.98, -.5, 3.96], .095, .095, 5);
  lights(k, p, 2.4, 5.0, -.8);
  return finish(k, { muzzle: [-.06, 0, 2.75], podL, podR });
}
export const OWL = { cn, us, ru };
