// 第九日 · 弹药件（规格单 armour-v1.md 第 4 节）：炮弹和钢弹药箱的低面数版本，精细版是 src/portal/make/ammo.py。地上的箱子（src/game/crates.js）和驮马车斗里的箱子是同一只。
// 都往 Kit 的「当前骨头」上加形状，颜色只用颜色表。
import { C } from '../tokens.js';
import { quad, slab } from './arsenal-kit.js';

/** 每种弹从尾到头的截面 [r, z]（米，真实尺寸，z 从尾算起）和每一段的颜色、材质。加新弹种就在这里加一行。 */
const ROUND = { shell: { long: 1.1, prof: [[0.08, 0], [0.08, 0.66], [0.08, 0.86], [0.05, 1.1]], cols: [['metal', 'brass'], ['dark', 'gunmetal'], ['conc', 'ammoBand']] } };
/** 一发弹，轴朝 +z，(x, y, z) 是正中。o.s 大小，o.fat 只加粗几倍（游戏里从上面看得见），o.n 上半圈几个面（默认 3）。只画朝上的半圈，两头不封：躺在箱里、架上的弹看不见下半圈和两头。 */
export function round(k, kind, x, y, z, o = {}) {
  const { long, prof, cols } = ROUND[kind], s = o.s ?? 1, f = s * (o.fat ?? 1), n = o.n ?? 3, P = ([r, l], j) => { const a = j / n * Math.PI; return [x + Math.cos(a) * r * f, y + Math.sin(a) * r * f, z + (l - long / 2) * s]; };
  for (let i = 0; i + 1 < prof.length; i++) for (let j = 0; j < n; j++) { const a = (j + 0.5) / n * Math.PI; quad(k, cols[i][0], C[cols[i][1]], P(prof[i], j), P(prof[i], j + 1), P(prof[i + 1], j + 1), P(prof[i + 1], j), [Math.cos(a), Math.sin(a), 0]); }
  return k;
}

/**
 * 一只钢弹药箱：军绿，箱角包铁，一道米色漆带。(x, z) 正中，y 箱底，长边沿 x，s 大小（1 = 真实尺寸 1.36 × 0.78 × 0.72）。
 * o.size 换成别的 [长, 宽, 高]；o.band 漆带占长边几成（默认 0.27，规格单要不小于 0.25），o.at 漆带的中心离箱子正中多远（占长边几成）；o.cols = { top, side, band, iron }；
 * o.open 盖掀到背后，露三发 o.kind（默认坦克炮弹），o.lean 盖往后靠多少（弧度）；o.bed 装在车斗里、侧面看不见：漆带和包角只画顶上；o.lite 远档，再去掉包角。
 */
export function ammoBox(k, x, y, z, s, o = {}) {
  const [L, W, H] = (o.size ?? [1.36, 0.78, 0.72]).map(v => v * s), { top = C.rigCn, side = C.rigCnDark, band = C.ammoBand, iron = C.vehAsh } = o.cols ?? {}, S = [-1, 1], a = L / 2, b = W / 2, e = 0.012, w = L * (o.band ?? 0.27) / 2, m = L * (o.at ?? 0), c = Math.min(L, W) * 0.2;
  k.push(x, y, z); const h = o.open ? H * 0.74 : H;
  slab(k, 'paint', [top, side], 0, 0, 0, L, h, W, o.open ? 'lrfb' : 'ulrfb'); const only = o.bed || o.lite; if (!only) for (const f of o.open ? [1] : S) quad(k, 'conc', band, [m - w, 0, f * (b + e)], [m + w, 0, f * (b + e)], [m + w, h, f * (b + e)], [m - w, h, f * (b + e)], [0, 0, f]);
  // 包角：竖着的两面；顶上那一块只有合着盖的才有
  if (!o.lite) for (const i of S) for (const j of S) { const X = i * (a + e * 2), Z = j * (b + e * 2), u = i * (a - c), v = j * (b - c); if (!only) { if (!o.open || j > 0) quad(k, 'dark', iron, [u, 0, Z], [X, 0, Z], [X, h, Z], [u, h, Z], [0, 0, j]); quad(k, 'dark', iron, [X, 0, v], [X, 0, Z], [X, h, Z], [X, h, v], [i, 0, 0]); } if (!o.open) quad(k, 'dark', iron, [u, h + e * 2, v], [X, h + e * 2, v], [X, h + e * 2, Z], [u, h + e * 2, Z], [0, 1, 0]); }
  if (!o.open) { quad(k, 'conc', band, [m - w, h + e, -b], [m + w, h + e, -b], [m + w, h + e, b], [m - w, h + e, b], [0, 1, 0]); return k.pop(); }
  // 掀开的箱子：一圈箱沿、近黑的里子、三发弹；盖翻在背后，往后靠，里面一块深色的里衬（从上面看才像一只盖，不像一块板）
  const t = 0.07 * s, A = a - t, B = b - t, r = 0.08, fat = (2 * B / 6) / (r * s) * 0.94, q = h - r * s * fat * 0.55;
  for (const f of S) { quad(k, 'paint', top, [-a, h, f * b], [a, h, f * b], [A, h, f * B], [-A, h, f * B], [0, 1, 0]); quad(k, 'paint', top, [f * a, h, -b], [f * a, h, b], [f * A, h, B], [f * A, h, -B], [0, 1, 0]); }
  quad(k, 'dark', C.pitch, [-A, q, -B], [A, q, -B], [A, q, B], [-A, q, B], [0, 1, 0]); for (let i = 0; i < 3; i++) k.push(0, 0, 0, -Math.PI / 2), round(k, o.kind ?? 'shell', (i - 1) * 2 * B / 3, q, 0, { s: s * 1.08, fat: fat / 1.08 }), k.pop();
  k.push(0, h, -b, 0, -(o.lean ?? 0.6)); slab(k, 'paint', [top, top], 0, 0, -0.17 * s, L, W, 0.17 * s, 'ulrfb'); quad(k, 'paint', C.rigCnDeep, [-A, t, e], [A, t, e], [A, W - t, e], [-A, W - t, e], [0, 0, 1]);
  for (const i of S) quad(k, 'dark', iron, [i * a, W - c, e], [i * (a - c), W - c, e], [i * (a - c), W + e, e], [i * a, W + e, e], [0, 0, 1]); k.pop(); return k.pop();
}
