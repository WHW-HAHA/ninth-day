// 烘焙包的格式：把一份模型（kit.done() 的结果）压成很小的字节流，再原样还原成能直接上显卡的数组。
// 位置按 0.5 毫米取整、法线 8 位、颜色 12 位（开方后），画面上看不出差别；相同的顶点合并成一个。
// 己方单位只存一份：队伍色的面存成「队伍色 × 明暗」，运行时乘上去，三种队伍色共用位置、法线、骨头。
import * as THREE from 'three';

export const PACK = 1;                                          // 格式变了就加一，旧包会被忽略
const CMAX = 4095, SQ = 5000, FQ = 4000, NQ = 5000;
const bytesOf = (a, w) => { const n = a.length, o = new Uint8Array(n * w); for (let i = 0; i < n; i++) for (let b = 0; b < w; b++) o[b * n + i] = a[i] >> (8 * b) & 255; return o; };
const zig = v => (v << 1) ^ (v >> 31), zag = v => (v >>> 1) ^ -(v & 1);

/* ---------- 压 ---------- */
class Out {
  constructor() { this.parts = []; this.at = 0; }
  put(u8) { const at = this.at; this.parts.push(u8); this.at += u8.length; return at; }
  /** 一列整数：与前一个的差，高低字节分开放，这样最好压。 */
  delta(a) { const o = new Uint16Array(a.length); let p = 0; for (let i = 0; i < a.length; i++) { o[i] = zig((a[i] - p) << 16 >> 16) & 65535; p = a[i]; } return this.put(bytesOf(o, 2)); }
  bytes() { const o = new Uint8Array(this.at); let at = 0; for (const p of this.parts) { o.set(p, at); at += p.length; } return o; }
}
function weld(cols, n) {                                        // cols: [[整数数组, 每顶点几个]…]；完全相同的顶点合并
  const map = new Map(), index = new Uint32Array(n), pick = []; for (let i = 0; i < n; i++) { let k = ''; for (const [a, w] of cols) for (let c = 0; c < w; c++) k += a[i * w + c] + ','; let j = map.get(k); if (j === undefined) { j = pick.length; map.set(k, j); pick.push(i); } index[i] = j; }
  return { index, pick };
}
const take = (a, w, c, pick) => pick.map(i => a[i * w + c]);
function encodeMesh(g, twin, fx, out) {
  const A = g.attributes, n = A.position.count, P = A.position.array, N = A.normal.array, K = A.color.array, K2 = twin?.attributes.color.array;
  let ext = 0; for (const v of P) ext = Math.max(ext, Math.abs(v)); const step = Math.max(0.0005, ext / 32000), pos = Int32Array.from(P, v => Math.round(v / step)), nor = Int32Array.from(N, v => Math.round(v * (fx ? NQ : 127)));
  const team = new Uint8Array(n); if (K2) for (let i = 0; i < n; i++) team[i] = K[i * 3] !== K2[i * 3] || K[i * 3 + 1] !== K2[i * 3 + 1] || K[i * 3 + 2] !== K2[i * 3 + 2] ? 1 : 0;
  let gain = 1; for (const v of K) gain = Math.max(gain, v);     // 发光面的颜色可以大于 1
  const col = Int32Array.from(K, v => Math.round(Math.sqrt(Math.max(0, v) / gain) * CMAX)), si = Int32Array.from(A.skinIndex.array), W = A.skinWeight.array, sw = new Int32Array(n * 4);
  for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < 4; k++) s += sw[i * 4 + k] = Math.round(W[i * 4 + k] * 255); sw[i * 4] += 255 - s; }
  const extra = Int32Array.from(fx ? A.aF.array : A.aS.array, v => Math.round(v * (fx ? FQ : SQ))), ew = fx ? 3 : 4, { index, pick } = weld([[pos, 3], [nor, 3], [col, 3], [team, 1], [si, 4], [sw, 4], [extra, ew]], n), o = { n: pick.length, i: index.length, step, gain, at: {} };
  let hi = -1; o.at.index = out.put(bytesOf(Uint16Array.from(index, v => { const d = hi + 1 - v; if (v > hi) hi = v; return d; }), 2));
  for (let c = 0; c < 3; c++) o.at['p' + c] = out.delta(take(pos, 3, c, pick)); for (let c = 0; c < 3; c++) o.at['n' + c] = fx ? out.delta(take(nor, 3, c, pick)) : out.put(Uint8Array.from(take(nor, 3, c, pick), v => v & 255));
  for (let c = 0; c < 3; c++) { const a = take(col, 3, c, pick); if (c) { const b = take(col, 3, c - 1, pick); for (let i = 0; i < a.length; i++) a[i] -= b[i]; } o.at['c' + c] = out.delta(a); }
  if (team.some(Boolean)) o.at.team = out.put(Uint8Array.from(take(team, 1, 0, pick)));
  for (let c = 0; c < ew; c++) o.at['e' + c] = out.delta(take(extra, ew, c, pick)); for (let c = 0; c < 4; c++) { o.at['i' + c] = out.put(Uint8Array.from(take(si, 4, c, pick))); o.at['w' + c] = out.put(Uint8Array.from(take(sw, 4, c, pick))); }
  g.computeBoundingSphere(); const b = g.boundingSphere; o.ball = [...b.center.toArray(), b.radius].map(v => +v.toFixed(4)); return o;
}
/** t：kit.done() 的结果；twin：同一个模型换一种队伍色再生成一次，两份颜色不同的顶点就是队伍色。t 必须用纯白队伍色生成。 */
export function encode(t, twin, out) {
  const o = { mat: t.mat, par: t.par, rest: t.rest, at: t.at, tris: t.tris, fxTris: t.fxTris, bones: t.bones.map(b => [b.name, b.parent, ...b.at.toArray()]) };
  const from = out.at; o.body = encodeMesh(t.g, twin?.g, false, out); if (t.fg) o.fx = encodeMesh(t.fg, twin?.fg, true, out); o.raw = out.at - from; return o;
}
export const newOut = () => new Out();
export const variantKey = v => { const { team, ...rest } = v; return JSON.stringify(rest); };

/* ---------- 解 ---------- */
function decodeMesh(o, B, fx, shared) {
  const { n, at } = o, u16 = (a, k, m = n) => B[a + k] | B[a + m + k] << 8;
  const column = (name, out, w, c, f) => { const a = at[name + c]; let p = 0; for (let i = 0; i < n; i++) { p = (p + zag(u16(a, i))) << 16 >> 16; out[i * w + c] = f(p); } };
  let base = shared.get(o); if (!base) {
    const g = new THREE.BufferGeometry(), set = (name, a, w, norm = false) => g.setAttribute(name, new THREE.BufferAttribute(a, w, norm)), pos = new Float32Array(n * 3), ew = fx ? 3 : 4, ex = new Float32Array(n * ew), si = new Uint8Array(n * 4), sw = new Uint8Array(n * 4);
    for (let c = 0; c < 3; c++) column('p', pos, 3, c, v => v * o.step); set('position', pos, 3);
    if (fx) { const nor = new Float32Array(n * 3); for (let c = 0; c < 3; c++) column('n', nor, 3, c, v => v / NQ); set('normal', nor, 3); } else { const nor = new Int8Array(n * 4); for (let c = 0; c < 3; c++) for (let i = 0; i < n; i++) nor[i * 4 + c] = B[at['n' + c] + i] << 24 >> 24; set('normal', nor, 4, true); }
    for (let c = 0; c < ew; c++) column('e', ex, ew, c, v => v / (fx ? FQ : SQ)); set(fx ? 'aF' : 'aS', ex, ew);
    for (let c = 0; c < 4; c++) for (let i = 0; i < n; i++) { si[i * 4 + c] = B[at['i' + c] + i]; sw[i * 4 + c] = B[at['w' + c] + i]; } set('skinIndex', si, 4); set('skinWeight', sw, 4, true);
    const idx = new Uint16Array(o.i); let hi = 0; for (let k = 0; k < o.i; k++) { const v = hi - u16(at.index, k, o.i) & 65535; idx[k] = v; if (v === hi) hi++; } g.setIndex(new THREE.BufferAttribute(idx, 1));
    // 颜色先还原成线性值（队伍色的面这里是明暗）
    const col = new Float32Array(n * 3); { const sum = new Int32Array(n); for (let c = 0; c < 3; c++) { let p = 0; const s = at['c' + c]; for (let i = 0; i < n; i++) { p = (p + zag(u16(s, i))) << 16 >> 16; sum[i] += p; const q = sum[i] / CMAX; col[i * 3 + c] = q * q * o.gain; } } }
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(o.ball[0], o.ball[1], o.ball[2]), o.ball[3]); shared.set(o, base = { g, col });
  }
  return base;
}
const paint = ({ g, col }, o, B, team) => {                      // 三种队伍色：只有颜色这一列各有一份，其余共用
  const out = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(g.attributes)) out.setAttribute(k, a); out.setIndex(g.index); out.boundingSphere = g.boundingSphere; let c = col;
  if (o.at.team !== undefined && team) { const t = new THREE.Color(team), q = [t.r, t.g, t.b], m = o.at.team; c = col.slice(); for (let i = 0; i < o.n; i++) if (B[m + i]) for (let k = 0; k < 3; k++) c[i * 3 + k] = col[i * 3 + k] * q[k]; }
  out.setAttribute('color', new THREE.BufferAttribute(c, 3)); return out;
};
const shared = new Map();
export function decode(pack, id, v) {
  const o = pack.dir[id]?.[variantKey(v)]; if (!o) return null; const B = pack.bytes, V = b => new THREE.Vector3(b[2], b[3], b[4]);
  const g = paint(decodeMesh(o.body, B, false, shared), o.body, B, v.team), fg = o.fx ? paint(decodeMesh(o.fx, B, true, shared), o.fx, B, v.team) : null;
  return { g, fg, mat: o.mat, rest: o.rest, at: o.at, par: o.par, bones: o.bones.map(b => ({ name: b[0], parent: b[1], at: V(b) })), inv: o.bones.map(b => new THREE.Matrix4().makeTranslation(-b[2], -b[3], -b[4])), tris: o.tris, fxTris: o.fxTris };
}
