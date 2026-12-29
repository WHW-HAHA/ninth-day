// 共用风格套件 · 标记（STYLE.md §2「大字」、§4）：全游戏共用一张 1024 的骨白大字图集，所有贴片合成一个网格、一个材质、一次绘制调用。
// 图集是运行时画的：两种内嵌的子集字体（style-font.js，file:// 下可用）画到画布上，再转成距离场（单通道），所以十米高的字贴近看边也是利的。
// 字不发光：材质走 look.js 的 surface()，和路面一样吃路灯、车灯、白昼的太阳和影子。屋顶号另有一个很小的自发光底（uGlow），夜里压到刚好读得出。
// 摆放不假设方格：每个贴片由「中心 + 右方向 + 上方向」三个向量定，地面、屋顶、任意朝向的墙都一样。
import * as THREE from 'three';
import { HANZI, LATIN } from './style-glyphs.js';
import { SERIF, COND } from './style-font.js';

// 图集 1024 见方不变；一格 72 像素、每行 14 个：汉字最多 10 行 = 140 个，下面留 3 行给西文（C-080 扩容；原来一格 100、每行 10 个、60 个字）
const SIZE = 1024, PER = 14, CELL = 72, EM = 58, LW_PAD = 10, SPREAD = 8, INF = 1e20;
let fonts = null, atlas = null;
/** 把两种字体登记给页面。画图集之前等它；失败（太旧的浏览器）就用系统字体，不报错。 */
export function loadMarkFonts() {
  return fonts ??= (async () => { try { const f = [new FontFace('LS Mark Serif', `url(data:font/woff2;base64,${SERIF})`, { weight: '900' }), new FontFace('LS Mark Cond', `url(data:font/woff2;base64,${COND})`, { weight: '700' })]; for (const q of f) { await q.load(); document.fonts.add(q); } return true; } catch (e) { console.warn('标记字体没装上，用系统字体', e); return false; } })();
}

function dt1(f, n, d, v, z) { let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let q = 1; q < n; q++) { let s; for (;;) { const p = v[k]; s = ((f[q] + q * q) - (f[p] + p * p)) / (2 * q - 2 * p); if (s > z[k]) break; k--; } k++; v[k] = q; z[k] = s; z[k + 1] = INF; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; const p = v[k]; d[q] = (q - p) * (q - p) + f[p]; } }
function edt(g, w, h) { const n = Math.max(w, h), f = new Float64Array(n), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1); for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) f[y] = g[y * w + x]; dt1(f, h, d, v, z); for (let y = 0; y < h; y++) g[y * w + x] = d[y]; } for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) f[x] = g[y * w + x]; dt1(f, w, d, v, z); for (let x = 0; x < w; x++) g[y * w + x] = Math.sqrt(d[x]); } }

/** 图集：{ tex（单通道距离场，0.5 是字的边）, glyph: { 字: { u0, v0, u1, v1, w, h, adv } }（w、h、adv 以字高为 1）, solid: [u, v] }。先 await loadMarkFonts()。只做一次。 */
export function markAtlas() {
  if (atlas) return atlas;
  const cv = document.createElement('canvas'); cv.width = cv.height = SIZE; const g = cv.getContext('2d', { willReadFrequently: true }), glyph = {}; g.fillStyle = '#000'; g.fillRect(0, 0, SIZE, SIZE); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = `900 ${EM}px "LS Mark Serif","Noto Serif SC","Songti SC",SimSun,serif`;
  [...HANZI].forEach((ch, i) => { const x = (i % PER) * CELL, y = Math.floor(i / PER) * CELL; g.fillText(ch, x + CELL / 2, y + (CELL - EM) / 2 + EM * 0.86); glyph[ch] = { u0: x / SIZE, v0: y / SIZE, u1: (x + CELL) / SIZE, v1: (y + CELL) / SIZE, w: CELL / EM, h: CELL / EM, adv: 1, cjk: 1 }; });
  const fs = Math.round(EM / 0.7); g.font = `700 ${fs}px "LS Mark Cond","Barlow Condensed","Arial Narrow",sans-serif`; let x = 0, y = Math.ceil([...HANZI].length / PER) * CELL;
  for (const ch of LATIN) { const m = g.measureText(ch), w = Math.ceil(m.width) + 2 * LW_PAD; if (x + w > SIZE) { x = 0; y += CELL; } g.fillText(ch, x + w / 2, y + LW_PAD + EM); glyph[ch] = { u0: x / SIZE, v0: y / SIZE, u1: (x + w) / SIZE, v1: (y + CELL) / SIZE, w: w / EM, h: CELL / EM, adv: m.width / EM }; x += w; }
  if (y + CELL > SIZE - 20) console.warn('标记图集放不下了：减字或缩小一格');
  g.fillRect(SIZE - 24, SIZE - 24, 24, 24);                                // 实心的一块：线、框、斜纹用
  const px = g.getImageData(0, 0, SIZE, SIZE).data, n = SIZE * SIZE, out = new Float64Array(n), inn = new Float64Array(n), sd = new Uint8Array(n);
  for (let i = 0; i < n; i++) { const a = px[i * 4] / 255; out[i] = a >= 1 ? 0 : a <= 0 ? INF : Math.max(0, 0.5 - a) ** 2; inn[i] = a >= 1 ? INF : a <= 0 ? 0 : Math.max(0, a - 0.5) ** 2; }
  edt(out, SIZE, SIZE); edt(inn, SIZE, SIZE); for (let i = 0; i < n; i++) sd[i] = Math.max(0, Math.min(255, Math.round(255 * (0.5 - (out[i] - inn[i]) / (2 * SPREAD)))));
  const tex = new THREE.DataTexture(sd, SIZE, SIZE, THREE.RedFormat); tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = true; tex.anisotropy = 4; tex.unpackAlignment = 1; tex.needsUpdate = true;
  return atlas = { tex, glyph, solid: [(SIZE - 12) / SIZE, (SIZE - 12) / SIZE], canvas: cv, size: SIZE };
}

/** 贴在地上、屋顶上：字头朝 heading 方向（弧度，从北顺时针；0 = 字头朝北，镜头里是正的）。返回 { right, up, n }。 */
export const flat = (heading = 0) => ({ right: [Math.cos(heading), 0, Math.sin(heading)], up: [Math.sin(heading), 0, -Math.cos(heading)], n: [0, 1, 0] });
/** 字头朝一个方向向量 [dx, dz]（比如关口朝外的方向）。 */
export const flatTo = (dx, dz) => flat(Math.atan2(dx, -dz));
/** 贴在墙上：墙面朝外的方向 [nx, nz]。 */
export const onWall = (nx, nz) => { const l = Math.hypot(nx, nz) || 1; return { right: [nz / l, 0, -nx / l], up: [0, 1, 0], n: [nx / l, 0, nz / l] }; };

export const LAYER = { road: 0, roof: 1, wall: 2 };
/**
 * 收集贴片，最后 build() 成一个网格。所有方法都返回 this。
 * 共用的选项 o：{ right, up, n }（用 flat()/flatTo()/onWall() 得到；默认字头朝北贴地）、tint（颜色，默认骨白）、layer（LAYER.road / roof / wall，决定夜里的亮度）、wear（0–1，磨损）。
 */
export class Marks {
  constructor(tint = '#e9e2d0') { this.p = []; this.nn = []; this.c = []; this.m = []; this.ix = []; this.patches = 0; this.quads = 0; this.tint = new THREE.Color(tint); this.A = markAtlas(); }
  _quad(P, R, U, w, h, uv, o) {                                             // 中心 P，右 R、上 U（单位向量），宽 w 高 h
    const i = this.p.length / 3, n = o.n ?? [0, 1, 0], t = o.tint ? (o.tint.isColor ? o.tint : new THREE.Color(o.tint)) : this.tint, ly = o.layer ?? 0, wr = o.wear ?? 0.5, e = 0.004 * (i % 7);   // e：叠在一起的贴片错开一点高度
    for (const [a, b, u, v] of [[-1, -1, uv[0], uv[3]], [1, -1, uv[2], uv[3]], [1, 1, uv[2], uv[1]], [-1, 1, uv[0], uv[1]]]) { this.p.push(P[0] + R[0] * a * w / 2 + U[0] * b * h / 2 + n[0] * e, P[1] + R[1] * a * w / 2 + U[1] * b * h / 2 + n[1] * e, P[2] + R[2] * a * w / 2 + U[2] * b * h / 2 + n[2] * e); this.nn.push(n[0], n[1], n[2]); this.c.push(t.r, t.g, t.b); this.m.push(u, v, ly, wr); }
    this.ix.push(i, i + 1, i + 2, i, i + 2, i + 3); this.quads++;
  }
  /** 一行字，中心在 P（[x, y, z]）。o.h：字高（米，汉字的字身；数字和字母按 o.num 倍，默认 0.9）；o.track：字距（字高的倍数，默认 0.06）。返回这一行的宽度写在 this.last。 */
  text(str, P, o = {}) {
    const { h = 6, track = 0.06, num = 0.9 } = o, F = o.right ? o : { ...flat(), ...o }, G = this.A.glyph, items = []; let wsum = 0;
    for (const ch of str) { const q = G[ch], s = q?.cjk ? 1 : num; if (!q) { wsum += h * 0.45; items.push(null, h * 0.45); continue; } const adv = q.adv * s * h * (1 + track); items.push([q, s], adv); wsum += adv; }
    let x = -wsum / 2; for (let i = 0; i < items.length; i += 2) { const it = items[i], adv = items[i + 1]; if (it) { const [q, s] = it, c = x + adv / 2; this._quad([P[0] + F.right[0] * c, P[1] + F.right[1] * c, P[2] + F.right[2] * c], F.right, F.up, q.w * s * h, q.h * s * h, [q.u0, q.v0, q.u1, q.v1], F); } x += adv; }
    this.patches++; this.last = wsum; return this;
  }
  /** 实心的长方形，中心 P，宽 w（沿 right）、高 h（沿 up）。 */
  bar(P, w, h, o = {}) { const F = o.right ? o : { ...flat(), ...o }, s = this.A.solid; this._quad(P, F.right, F.up, w, h, [s[0], s[1], s[0], s[1]], F); this.patches++; return this; }
  /** 地上（或任何平面上）两点之间的一条线，宽 w。a、b：[x, y, z]。 */
  line(a, b, w, o = {}) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz) || 1, n = o.n ?? [0, 1, 0], R = [dx / l, dy / l, dz / l], U = [n[1] * R[2] - n[2] * R[1], n[2] * R[0] - n[0] * R[2], n[0] * R[1] - n[1] * R[0]]; return this.bar([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], l, w, { ...o, right: R, up: U, n }); }
  /** 细线框，中心 P，外宽 w、外高 h，线宽 t。算一个贴片。 */
  frame(P, w, h, t, o = {}) { const F = o.right ? o : { ...flat(), ...o }, at = (a, b) => [P[0] + F.right[0] * a + F.up[0] * b, P[1] + F.right[1] * a + F.up[1] * b, P[2] + F.right[2] * a + F.up[2] * b], n0 = this.patches; this.bar(at(0, h / 2 - t / 2), w, t, F).bar(at(0, -h / 2 + t / 2), w, t, F).bar(at(-w / 2 + t / 2, 0), t, h - 2 * t, F).bar(at(w / 2 - t / 2, 0), t, h - 2 * t, F); this.patches = n0 + 1; return this; }
  /** 警示斜纹带（只用在关口和会动的机器上，STYLE §3）：中心 P，长 w（沿 right）、宽 h（沿 up），条宽 s。算一个贴片。 */
  hazard(P, w, h, s = 1.1, o = {}) {
    const F = o.right ? o : { ...flat(), ...o }, sol = this.A.solid, n = F.n ?? [0, 1, 0], t = (o.tint ? new THREE.Color(o.tint) : this.tint), ly = o.layer ?? 0, wr = o.wear ?? 0.5, at = (a, b) => [P[0] + F.right[0] * a + F.up[0] * b, P[1] + F.right[1] * a + F.up[1] * b, P[2] + F.right[2] * a + F.up[2] * b];
    for (let x = -w / 2; x + s + h <= w / 2 + 1e-6; x += 2 * s) { const i = this.p.length / 3; for (const q of [at(x, -h / 2), at(x + s, -h / 2), at(x + s + h, h / 2), at(x + h, h / 2)]) { this.p.push(...q); this.nn.push(...n); this.c.push(t.r, t.g, t.b); this.m.push(sol[0], sol[1], ly, wr); } this.ix.push(i, i + 1, i + 2, i, i + 2, i + 3); this.quads++; }
    this.patches++; return this;
  }
  /** 绕一个圆写一圈字（塔周围的那一圈）。C：圆心 [x, y, z]；r：字中心的半径；o.h 字高；o.start：第一个字的方位（弧度，从北顺时针）；o.gap：字距（米，默认字高的 0.25）；字头朝圆心，逆时针排，站在圈外面朝塔读。算一个贴片。 */
  ring(str, C, r, o = {}) {
    const { h = 4, start = Math.PI * 1.5 } = o, gap = o.gap ?? h * 0.25, chars = [...str], step = (h + gap) / r, n0 = this.patches; let a = start;
    for (const ch of chars) { if (ch !== ' ') this.text(ch, [C[0] + Math.sin(a) * r, C[1], C[2] - Math.cos(a) * r], { ...o, ...flat(a + Math.PI), h }); a -= step * (ch === ' ' ? 0.6 : 1); }
    this.patches = n0 + 1; this.last = (start - a) * r; return this;
  }
  /**
   * 合成网格。surface：src/game/look.js 的 surface（必须给，字靠它吃灯光）。opt.glow：三层各自的自发光底 [路面, 屋顶, 墙]；opt.k：三层各自的亮度倍数。
   * 返回的 mesh.userData：{ glow, k（THREE.Vector3，运行时可调）, patches, quads }。
   */
  build(surface, opt = {}) {
    if (!surface) throw new Error('Marks.build 需要 look.js 的 surface');
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nn, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aMk', new THREE.Float32BufferAttribute(this.m, 4)); g.setIndex(this.ix);
    const glow = new THREE.Vector3(...(opt.glow ?? [0, 0, 0])), k = new THREE.Vector3(...(opt.k ?? [1, 1, 1])), tex = this.A.tex;
    const mat = surface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), {
      color: `float mSd=texture2D(tMark,vMk.xy).r,mE=fwidth(mSd)*.75+.003,mW=vMk.w*(max(fbm(vWP*.37+7.)-.40,0.)*.9+(vn(vWP*4.3)-.5)*.10);float mA=smoothstep(.5-mE,.5+mE,mSd-mW);if(mA<.012)discard;
        float mL=vMk.z,mK=mL<.5?uMarkK.x:mL<1.5?uMarkK.y:uMarkK.z;diffuseColor.rgb*=mK*(.78+.34*fbm(vWP*1.9));diffuseColor.a=mA;`,
      emit: 'totalEmissiveRadiance+=diffuseColor.rgb*(mL<.5?uMarkGlow.x:mL<1.5?uMarkGlow.y:uMarkGlow.z);',
    }, { xray: true });
    const inner = mat.onBeforeCompile; mat.onBeforeCompile = (sh, r) => { inner(sh, r); Object.assign(sh.uniforms, { tMark: { value: tex }, uMarkK: { value: k }, uMarkGlow: { value: glow } });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMk;varying vec4 vMk;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMk=aMk;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vMk;uniform sampler2D tMark;uniform vec3 uMarkK,uMarkGlow;'); };
    const key = mat.customProgramCacheKey; mat.customProgramCacheKey = () => 'marks' + key(); mat.name = 'marks';
    const mesh = new THREE.Mesh(g, mat); mesh.name = 'marks'; mesh.receiveShadow = true; mesh.castShadow = false; mesh.renderOrder = 1; mesh.matrixAutoUpdate = false; mesh.frustumCulled = false; Object.assign(mesh.userData, { glow, k, patches: this.patches, quads: this.quads }); return mesh;
  }
}
