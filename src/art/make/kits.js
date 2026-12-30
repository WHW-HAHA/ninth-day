// 改件（C-325；方向见 specs/human-units/upgrades-v1.md）：能单独装上、拿掉的外挂件，不并进基础型。主页那边的同一批件是 src/portal/make/addons_heavy.py，名字和行程一样。
// 一件改件 = 同一个生成函数的一个变体：makeAnvilCn(p, { kit: 'spade' })（远版再加 lite: 1）。只出这一件的三角形，明暗已经算进车身的遮挡；不写 kit 就是基础型，一个字节都不变。
// 件是通用的：形状在这里，颜色全从那辆车的参数取，换一家就换底色；每辆车自己的文件里只有一张 FIT 表，写装在哪、多大。给另一家装，在它的文件里加一行 FIT 就行。
// 装上去用 dress(基础型, [改件…])：合成一张网格，还是一次绘制；换一套就换一张网格，骨头不动。
import * as THREE from 'three';
import { C } from '../tokens.js';
import { mouth } from './arsenal-truck.js';
import { disc, patch, quad, slab, soot } from './arsenal-kit.js';

const S = [-1, 1], side = s => (s < 0 ? 'R' : 'L'), PRE = 'addon_', PI = Math.PI;      // 骨头名里 L 是 +x 一侧（和 addons_heavy.py 一样）
const AX = [-0.93, -Math.sqrt(1 - 0.93 ** 2)];                   // 驻锄滑出去的方向 [y, z]：往下，略往后

/* ---------- 形状：每件一个函数 (k, p, o, lite)。o 是那辆车 FIT 表里的一行 ---------- */
const MAKE = {
  /** 弹药箱：装在侧裙的位置上，左右一样。o：x [里, 外]，y [低, 高]，at [[后, 前]…] 每只箱子的前后两头。厚盖、两道绑带。 */
  ammo(k, p, { x: [x0, x1], y: [y0, y1], at }, lite) {
    for (const s of S) for (const [z0, z1] of at) { const m = s * (x0 + x1) / 2, w = x1 - x0, c = (z0 + z1) / 2, d = z1 - z0; if (lite) { slab(k, 'paint', [p.hull, p.hullDark], m + s * 0.02, y0, c, w, y1 - y0, d); continue; }
      slab(k, 'paint', p.hullDark, m - s * 0.02, y0, c, w - 0.04, y1 - y0 - 0.12, d - 0.06, 'dlrfb'); slab(k, 'paint', [p.hull, p.hullDark], m, y1 - 0.14, c, w, 0.14, d, 'udlrfb');
      for (const q of [-0.3, 0.3]) { const z = c + q * d, X = s * (x1 + 0.008); patch(k, p.dark, [[s * x0, z - 0.045], [s * x1, z - 0.045], [s * x1, z + 0.045], [s * x0, z + 0.045]], y1, 'dark'); quad(k, 'dark', p.dark, [X, y0 + 0.05, z - 0.045], [X, y0 + 0.05, z + 0.045], [X, y1, z + 0.045], [X, y1, z - 0.045], [s, 0, 0]); } }
  },
  /**
   * 驻锄：车尾左右各一只。油缸和导杆不动，锄板挂在 addon_spade_L / R 上：默认收起，动画（src/game/unit-anim.js 的 FEET）让它沿 AX 直着滑出去，齿尖正好碰地。
   * o：x [里, 外] 锄板多宽，box、rod 油缸和导杆的 x，y、z 油缸上端，beam [里, 外, 低, 高, 前, 后] 车尾横座，clear 收起时齿尖离地多高（= 行程 × 0.93 ÷ 整车缩放）。
   */
  spade(k, p, o, lite) { for (const s of S) {
    const [x0, x1] = o.x, at = (x, a, b) => [s * x, o.y + AX[0] * a - AX[1] * b, o.z + AX[1] * a + AX[0] * b], out = [0, -AX[1], AX[0]], down = [0, ...AX], neg = v => v.map(e => -e);      // a 沿滑动方向，b 朝车尾外面、略朝上
    // 一根斜的方料，只画点名的面：o 外 i 里 t 上端 d 下端 l r 两侧；w：外面那一头两端各收多少
    const bar = (cls, col, [xa, xb], [a0, a1], [b0, b1], faces, w = 0) => { const F = { o: [[xa, a0 + w, b1], [xb, a0 + w, b1], [xb, a1 - w, b1], [xa, a1 - w, b1], out], i: [[xa, a0, b0], [xb, a0, b0], [xb, a1, b0], [xa, a1, b0], neg(out)], t: [[xa, a0, b0], [xb, a0, b0], [xb, a0 + w, b1], [xa, a0 + w, b1], neg(down)], d: [[xa, a1, b0], [xb, a1, b0], [xb, a1 - w, b1], [xa, a1 - w, b1], down], l: [[xa, a0, b0], [xa, a1, b0], [xa, a1 - w, b1], [xa, a0 + w, b1], [-s, 0, 0]], r: [[xb, a0, b0], [xb, a1, b0], [xb, a1 - w, b1], [xb, a0 + w, b1], [s, 0, 0]] }; for (const f of faces) { const [q, u, v, e, n] = F[f]; quad(k, cls, col, at(...q), at(...u), at(...v), at(...e), n); } };
    const toe = (o.y - AX[1] * 0.13 - o.clear) / -AX[0], L = toe - 0.26, [ba, bb, by, bt, bf, br] = o.beam; k.on(PRE + 'spade');
    slab(k, 'dark', p.dark, s * (ba + bb) / 2, by, (bf + br) / 2, bb - ba, bt - by, bf - br, 'ulrfb'); bar('dark', p.dark, [o.box - 0.13, o.box + 0.13], [0, L], [-0.1, 0.1], lite ? 'oitlr' : 'oitdlr'); if (!lite) bar('dark', p.dark, [o.rod - 0.07, o.rod + 0.07], [0.02, L], [-0.08, 0.08], 'oitdlr');
    k.bone(PRE + 'spade_' + side(s), 'hull', 0, 0, 0);
    for (const [x, r] of lite ? [[o.box, 0.08]] : [[o.box, 0.065], [o.rod, 0.045]]) bar('dark', C.steel, [x - r, x + r], [0.02, L + 0.08], [-r, r], 'oilr');
    if (!lite) bar('dark', p.gun, [Math.min(o.box, o.rod) - 0.1, Math.max(o.box, o.rod) + 0.1], [L + 0.02, L + 0.14], [-0.075, 0.13], 'oitlr');      // 杆头：把两根杆和锄板连起来
    bar('paint', p.hullDark, o.x, [L - 0.3, L + 0.17], [0.12, 0.22], 'oitdlr'); if (lite) continue;
    bar('dark', p.steel, [x0 + 0.01, x1 - 0.01], [L + 0.09, L + 0.165], [0.2, 0.232], 'ot');                                                        // 磨亮的刃
    for (const q of [0.16, 0.5, 0.84]) { const c = x0 + (x1 - x0) * q, A = b => [at(c - 0.09, L + 0.17, b), at(c + 0.09, L + 0.17, b), at(c, toe, b)], [a, b, e] = A(0.205), [f, g, h] = A(0.135); quad(k, 'dark', p.steel, a, b, e, e, out); quad(k, 'dark', p.steel, f, g, h, h, neg(out)); quad(k, 'dark', p.steel, a, f, h, e, [-s, 0, 0]); quad(k, 'dark', p.steel, b, g, h, e, [s, 0, 0]); }      // 三只齿
    for (const q of [0.33, 0.67]) { const c = x0 + (x1 - x0) * q; bar('dark', p.gun, [c - 0.045, c + 0.045], [L - 0.26, L + 0.08], [0.21, 0.29], 'otdlr', 0.08); }      // 两道竖筋
  } },
  /** 炮口制退器：套在原来的炮口前面，两道凹槽、两片挡板，上下两道梁连着，气从左右出去。o：y、z 炮口（炮塔里的坐标，z 从座圈中心算），r 原来炮口箍的半径，long 加长多少米。 */
  brake(k, p, { y, z, r, long: l }, lite) {
    const R = r + 0.01, n = r * 0.62, cols = lite ? [p.gun, p.dark, p.gun, p.gun, C.pitch] : [p.gun, p.dark, p.gun, p.gun, p.gun, p.dark, p.gun, p.gun, p.gun, C.pitch];
    k.push(0, y, z, 0, PI / 2).lathe('metal', cols, lite ? [[n, -0.03], [n, l * 0.3], [R, l * 0.34], [R, l], [0, l]] : [[n, -0.03], [n, l * 0.26], [R, l * 0.29], [R, l * 0.45], [n, l * 0.48], [n, l * 0.68], [R, l * 0.71], [R, l * 0.95], [n, l], [0, l * 0.5]], lite ? 5 : 7, { off: 0.25 }).pop();
    if (!lite) for (const s of S) slab(k, 'dark', p.gun, 0, y + s * (n + R) / 2 - (R - n) * 0.4, z + l * 0.34, r * 0.7, (R - n) * 0.8, l * 0.74, 'udlr');
  },
  /** 发射筒面板：把箱口、箱尾的筒换成 o.col × o.row 的格子，左右两只箱子一样。o：col [x…]，row [y…]，front、back 箱子前后两个面的 z，r 筒半径。 */
  tubes(k, p, { col, row, front, back, r }, lite) { for (const s of S) for (const x of col) for (const y of row) { mouth(k, p.gun, s * x, y, front + 0.024, r, lite ? 5 : 8, 1); if (!lite) { mouth(k, C.pitch, s * x, y, front + 0.034, r * 0.725, 6, 1); mouth(k, p.gun, s * x, y, back - 0.024, r * 0.9, 5, -1); } } },
  /** 备弹架：备用火箭横着放，两头各一块厚端板，筒头露在外面数得出来。o：x 筒头到哪，y 架底，rows [y…]，cols [z…]，r 筒半径。 */
  rack(k, p, { x, y, rows, cols, r }, lite) {
    const a = Math.min(...cols) - r - 0.01, b = Math.max(...cols) + r - 0.02, c = (a + b) / 2, d = b - a, top = Math.max(...rows) + r + 0.04, e = x - 0.26; if (lite) return slab(k, 'dark', [p.gun, p.dark], 0, y, c, x * 2 - 0.08, top - y - 0.03, d);
    for (const h of rows) for (const z of cols) { k.tube('dark', p.gun, [-x, h, z], [x, h, z], r, r, 6); for (const s of S) { disc(k, 'dark', p.gun, s * x, h, z, r, 6, 'x', s, 0); disc(k, 'dark', C.pitch, s * (x + 0.008), h, z, r * 0.6, 4, 'x', s); } }
    for (const s of S) slab(k, 'paint', [p.hull, p.hullDark], s * e, y, c, 0.14, top - y, d, 'ulrfb'); slab(k, 'dark', p.dark, 0, y, c, e * 2 - 0.14, Math.min(...rows) - r * 0.8 - y, d - 0.04, 'ufb'); for (const q of [-0.5, 0.5]) slab(k, 'dark', p.dark, q, top - 0.12, c, 0.12, 0.12, d - 0.02, 'ulrfb');
  },
  /** 液压支腿：外筒不动，杆和脚板挂在 addon_leg_front / rear_L / R 上，竖直往下 clear 米正好踩到地。o.front、o.rear：{ x, z 外筒正中, y [低, 高], size [宽, 深], foot [脚板正中的 x, 宽, 深], clear }。 */
  legs(k, p, o, lite) { for (const key of ['front', 'rear']) { if (!o[key]) continue; const { x, z, y: [low, top], size: [w, d], foot: [fx, fw, fd], clear } = o[key]; for (const s of S) {
    k.on(PRE + 'legs'); slab(k, 'dark', p.dark, s * x, low, z, w, top - low, d, lite ? 'ulrfb' : 'udlrfb'); if (!lite) { const X = s * (x + w / 2 + 0.012); quad(k, 'paint', p.hullDark, [X, low + 0.12, z - d * 0.36], [X, low + 0.12, z + d * 0.36], [X, top - 0.08, z + d * 0.36], [X, top - 0.08, z - d * 0.36], [s, 0, 0]); }
    k.bone(`${PRE}leg_${key}_${side(s)}`, 'hull', 0, 0, 0); k.tube('dark', C.steel, [s * x, clear + 0.1, z], [s * x, low + clear + 0.06, z], 0.12, 0.12, lite ? 3 : 5); slab(k, 'dark', p.gun, s * fx, clear, z, fw, 0.15, fd, lite ? 'ulrfb' : 'udlrfb');
  } } },
};
/** 各件画在哪根骨头上（生成函数里的哪一段调 fit），装好以后跟着哪根骨头动。制退器跟着炮管后坐。 */
const ON = { ammo: ['hull', 'hull'], spade: ['hull', 'hull'], rack: ['hull', 'hull'], legs: ['hull', 'hull'], brake: ['gun', 'barrelL'], tubes: ['box', 'box'] };

/* ---------- 生成函数里用的两步 ---------- */
/** 第一步：在 hull / body、mantlet、box 各段的末尾调一次。只有 v.kit 点了名、又画在这根骨头上的才画。ash：这辆车烟灰的两个高度（米，缩放后），车身下沿的件也要沾。 */
export function fit(k, p, v, FIT, where, ash) {
  const o = v.kit && FIT[v.kit]; if (!o || ON[v.kit][0] !== where) return; const was = k.cur; k.bone(PRE + v.kit, where, 0, 0, 0); MAKE[v.kit](k, p, o, !!v.lite); if (ash) soot(k, p.ash, ash[0], ash[1], p.ashK, [PRE + v.kit], [p.bone]); k.cur = was;
}
/** 第二步：整车生成完，只留改件自己的三角形。t：骨架的结果。size：整车缩放。at 里只写要换掉的点；hide：装上以后基础型上让位的地方，[|x| 小, 大, y 小, 大, z 小, 大]，整片都在里面的三角形不画。 */
export function only(t, v, FIT, size, at) {
  if (!v.kit) return t; if (!FIT[v.kit]) throw new Error(`这辆车没有改件 ${v.kit}`); const mine = new Set(t.bones.flatMap((b, i) => (b.name.startsWith(PRE) ? [i] : []))), A = t.g.attributes, keep = []; for (let i = 0; i < A.position.count; i += 3) if (mine.has(A.skinIndex.getX(i))) keep.push(i, i + 1, i + 2);
  const g = new THREE.BufferGeometry(); for (const [n, a] of Object.entries(A)) { const w = a.itemSize, q = new a.array.constructor(keep.length * w); keep.forEach((j, i) => q.set(a.array.subarray(j * w, (j + 1) * w), i * w)); g.setAttribute(n, new THREE.BufferAttribute(q, w)); } g.computeBoundingSphere();
  const on = ON[v.kit][1], hub = t.bones.find(b => b.name === PRE + v.kit); hub.parent = t.bones.findIndex(b => b.name === on); const hide = (FIT[v.kit].hide ?? []).map(b => b.map(e => +(e * size).toFixed(4)));
  return { ...t, g, fg: null, tris: keep.length / 3, fxTris: 0, at: { ...at?.(t.at), ...(hide.length ? { hide } : {}) } };
}

/* ---------- 装上去 ---------- */
/**
 * 基础型加几件改件，合成一份能 stamp() 的模型：一张网格、一次绘制。base、on 里每一项都是 proto() 或生成函数的结果（同一档：近配近，远配远）。
 * all：以后可能换上的全部改件（默认就是 on）。骨头按 all 建，所以装别的几件时只换 geometry，骨架和动画不用动：body.geometry = dress(base, 另几件, all).g。
 */
export function dress(base, on, all = on) {
  const bones = base.bones.map(b => ({ ...b })), id = n => bones.findIndex(b => b.name === n); for (const t of all) for (const b of t.bones) if (b.name.startsWith(PRE) && id(b.name) < 0) bones.push({ name: b.name, parent: id(t.bones[b.parent].name), at: b.at });
  const par = base.par ? bones.length : 0, hide = on.flatMap(t => t.at.hide ?? []), E = 0.004, P = base.g.attributes.position, gone = v => hide.some(([a, b, c, d, e, f]) => v.every(i => { const x = Math.abs(P.getX(i)), y = P.getY(i), z = P.getZ(i); return x > a - E && x < b + E && y > c - E && y < d + E && z > e - E && z < f + E; }));
  const W = { position: 3, normal: 3, color: 3, aS: 4, skinWeight: 4 }, list = [base, ...on], n = list.reduce((s, t) => s + t.g.attributes.position.count, 0), out = Object.fromEntries(Object.entries(W).map(([k, w]) => [k, new Float32Array(n * w)])), si = new Uint8Array(n * 4), index = []; let o = 0;
  for (const t of list) { const A = t.g.attributes, m = A.position.count, to = t.bones.map(b => Math.max(0, id(b.name))), ix = t.g.index?.array, c = ix ? ix.length : m;
    for (const [k, w] of Object.entries(W)) for (let i = 0; i < m; i++) for (let j = 0; j < w; j++) out[k][(o + i) * w + j] = A[k].getComponent(i, j); for (let i = 0; i < m; i++) { for (let j = 0; j < 4; j++) si[(o + i) * 4 + j] = to[A.skinIndex.getComponent(i, j)] ?? 0; if (par) si[(o + i) * 4 + 3] = par; }
    for (let i = 0; i < c; i += 3) { const v = [0, 1, 2].map(j => (ix ? ix[i + j] : i + j)); if (t !== base || !hide.length || !gone(v)) index.push(...v.map(q => q + o)); } o += m; }
  const g = new THREE.BufferGeometry(); for (const [k, w] of Object.entries(W)) g.setAttribute(k, new THREE.BufferAttribute(out[k], w)); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(index), 1)); g.computeBoundingSphere();
  let fg = base.fg; if (fg && par) { fg = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(base.fg.attributes)) fg.setAttribute(k, a); fg.setIndex(base.fg.index); fg.boundingSphere = base.fg.boundingSphere; const q = base.fg.attributes.skinIndex.array.slice(); for (let i = 3; i < q.length; i += 4) q[i] = par; fg.setAttribute('skinIndex', new THREE.BufferAttribute(q, 4)); }
  const at = Object.assign({}, base.at, ...on.map(t => t.at)); delete at.hide; return { ...base, g, fg, par, bones, inv: bones.map(b => new THREE.Matrix4().makeTranslation(-b.at.x, -b.at.y, -b.at.z)), at, tris: index.length / 3 };
}
