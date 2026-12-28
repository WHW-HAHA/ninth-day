// 上海 · 河口的素材包（三）：街上的东西和招牌。梧桐、路灯、球灯、全息公告柱、弄堂口的过街楼和牌坊、竖排汉字招牌（一张 1024 图集，画布现画）。
// 坐标约定同 shanghai.js。招牌是上海自己的图集和一次绘制；骨白大字、电缆、灯龛是共用套件（style-*.js）的事，这里不做。
import { K, TAU, beam, gable, lathe, pane, ring, seen, slab, slabless, world, dirOf } from './shanghai.js';
import { C } from '../tokens.js';

/* ================= 梧桐：浅色斑驳的树干，三股杈，宽而平的树冠。成排种在弯路两侧，路灯在树冠下面 ================= */
export function planeTree(b, P, R, x, z, s = 1, y = 0) {
  s *= K.tree; const a0 = R() * TAU; lathe(b, 'soft', R() < 0.5 ? P.bark : P.barkDark, x, y, z, [[0.36 * s, 0], [0.25 * s, 3.3 * s]], 5);
  for (let i = 0; i < 3; i++) { const a = a0 + i * TAU / 3 + R.range(-0.3, 0.3), r = R.range(2.0, 2.7) * s, ex = x + Math.cos(a) * r, ez = z + Math.sin(a) * r, ey = y + R.range(5.6, 6.4) * s; beam(b, 'soft', i % 2 ? P.bark : P.barkDark, [x, y + 3.1 * s, z], [ex, ey, ez], 0.3 * s, 0.3 * s, 0.14 * s, 0.14 * s); b.add('leaf', 'ball0', R.pick(P.leaf), ex * 1.0 + Math.cos(a) * 0.6 * s, ey + 0.9 * s, ez + Math.sin(a) * 0.6 * s, R.range(4.2, 5.2) * s, R.range(2.3, 3.0) * s, R.range(4.2, 5.2) * s, R() * 3); }
  b.add('leaf', 'ball0', R.pick(P.leaf), x, y + 8.4 * s, z, 4.8 * s, 2.9 * s, 4.8 * s, R() * 3);
}

/* ================= 灯 ================= */
/** 路灯：本地 +z 朝路心伸出一只灯。灯在 7.3 米高（和现有的光锥一样高）。out.lamps 里记下灯的位置。 */
export function streetLamp(b, P, out = {}) {
  slab(b, 'metal', P.steelDark, 0, 0, 0, 0.62, 1.0, 0.62); beam(b, 'metal', P.steelDark, [0, 1, 0], [0, 7.5, 0], 0.26, 0.26, 0.16, 0.16); beam(b, 'metal', P.steelDark, [0, 7.35, 0], [0, 7.62, 2.5], 0.14); beam(b, 'metal', P.steelDark, [0, 6.3, 0], [0, 7.45, 1.2], 0.1);
  slab(b, 'metal', P.steelDark, 0, 7.42, 2.3, 0.7, 0.2, 1.2); slabless(b, 'glow', P.lamp, 0, 7.2, 2.3, 0.46, 0.22, 0.9); (out.lamps ??= []).push({ p: world(b, 0, 7.3, 2.3) });
}
/** 球灯：石墩或短铁杆上的一只矮灯（桥头、江堤、花园、医院门口）。h：杆高。 */
export function globeLamp(b, P, x, y, z, out = {}, h = 0) {
  if (h) beam(b, 'metal', P.iron, [x, y, z], [x, y + h, z], 0.2, 0.2, 0.14, 0.14); slabless(b, 'glow', P.lamp, x, y + h, z, 0.62, 0.62, 0.62); (out.lamps ??= []).push({ p: world(b, x, y + h + 0.4, z), low: 1 });
}

/* ================= 全息公告柱：2050 年的街角广告柱。守住的街坊里亮着公约的公告，丢了就只剩一根黑柱子 ================= */
export function holo(b, P, R, S) {
  lathe(b, 'metal', P.steelDark, 0, 0, 0, [[0.8, 0], [0.55, 0.7], [0.4, 0.7], [0.4, 5.2], [0.62, 5.2], [0.62, 5.5], [0, 5.5]], 6);
  for (const s of [-1, 1]) beam(b, 'metal', P.steelDark, [s * 0.4, 4.9, 0], [s * 1.9, 4.9, 0], 0.1);
  if (S) for (const s of [-1, 1]) S.board(b, s * 1.2, 1.5, 0, 1.36, 3.4, S.pick(R, 'holo'), 1, true);
}

/* ================= 弄堂口：只有步兵和吉普进得去的窄门 ================= */
/**
 * 本地 +z 朝街，弄堂沿 z 方向穿过去；span 是门洞净宽。o.v：0 过街楼（门洞上面骑着一间屋）、1 石牌坊。
 * 进深只有 2.6 米：盖住的路面很短，而且它是墙的材质，人走到跟前会被「让开视线」切掉。
 */
export function lilongGate(b, P, R, span, o = {}, S, out = {}) {
  const v = o.v ?? 0, px = span / 2 + 0.75, brick = o.red ? P.brickRed : P.brickGrey;
  if (v === 0) {
    for (const s of [-1, 1]) slab(b, 'wall', brick, s * px, 0, 0, 1.5, 3.9, 2.6); slab(b, 'wall', P.stonePale, 0, 3.9, 0, span + 3.2, 0.55, 2.9); ring(b, 'wall', brick, 0, 4.45, 0, span + 3.0, 2.6, 7.3);
    gable(b, 'wall', P.tileGrey, 0, 7.3, 0, span + 3.4, 3.4, 1.1, ['wall', brick]);
    for (const s of [1, -1]) { b.push(0, 0, s * 1.3, s > 0 ? 0 : Math.PI); if (seen(b, 0, 1)) { const n = Math.max(1, Math.round(span / 2.4)); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (span + 1) / n, lit = R() < 0.4; pane(b, lit ? 'glow' : 'wall', lit ? P.win : P.slot, x, 5.2, 0.04, 1.2, 1.4); } if (S) S.board(b, 0, 3.95, 0.2, Math.min(span, 3.6), 0.9, S.pick(R, 'lane'), 0.35); } b.pop(); }
  } else {
    for (const s of [-1, 1]) { slab(b, 'wall', P.stone, s * px, 0, 0, 1.5, 5.0, 1.5, P.stonePale); slab(b, 'wall', P.stonePale, s * px, 5.0, 0, 1.9, 0.4, 1.9); }
    slab(b, 'wall', P.stone, 0, 3.7, 0, span + 1.6, 1.3, 1.0, P.stonePale); slab(b, 'wall', P.stonePale, 0, 5.0, 0, span * 0.6, 0.7, 1.2); if (S) for (const s of [1, -1]) { b.push(0, 0, s * 0.5, s > 0 ? 0 : Math.PI); if (seen(b, 0, 1)) S.board(b, 0, 3.85, 0.04, Math.min(span, 3.6), 0.9, S.pick(R, 'lane'), 0.35); b.pop(); }
  }
  slabless(b, 'glow', P.lamp, 0, 3.55, 0, 0.5, 0.3, 0.5); (out.lamps ??= []).push({ p: world(b, 0, 3.5, 0), low: 1 });
}

/* ================= 竖排汉字招牌 ================= */
// 店名全部自拟（查过：不是知名老字号、商标、真实地名上的名店）。颜色只有两种：暖红（宋体）和旧金（楷体）。
const V = [['潮生茶楼', 'g'], ['久安旅社', 'r'], ['渡口照相', 'g'], ['河口面馆', 'r'], ['灯下书店', 'g'], ['雨前茶庄', 'g'], ['锦云绸布', 'r'], ['同舟药房', 'g'], ['夜航钟表', 'g'], ['听潮饭店', 'r'], ['长明电料', 'g'], ['不夜酒家', 'r'],
  ['梧桐咖啡', 'g'], ['阿婆馄饨', 'r'], ['金桂理发', 'r'], ['渡安当铺', 'g'], ['北河旅馆', 'r'], ['阿芳烟纸', 'g'], ['守灯客栈', 'g'], ['河口百货', 'r'], ['老虎灶', 'r'], ['南货', 'r'], ['酱园', 'g'], ['裁缝', 'g'], ['修表', 'g'], ['生煎', 'r'], ['小笼', 'g'], ['汤圆', 'g'], ['酒', 'r'], ['茶', 'g'], ['當', 'g'], ['药', 'r']];
const H = [['安澜里', 'lane'], ['听潮里', 'lane'], ['守灯里', 'lane'], ['同春坊', 'lane'], ['久长里', 'lane'], ['汇泉坊', 'lane'], ['北河栈', 'paint'], ['第三货栈', 'paint'], ['棉纱栈', 'paint'], ['河口医院', 'lane']];
const HOLO = ['六城公约', '灯在人在', '守住这条街'];          // 竖排，放在竖招牌的格子里
const CELL = 64, COLS = 16, VROWS = 3, ALL = [...V.map(([t, c]) => ({ t, c, kind: 'v' })), ...HOLO.map(t => ({ t, c: 'h', kind: 'holo' }))];
/** 图集上的格子（像素）：竖的一格 64 × 256，最多四个字（五个字的挤一挤）；横的一格 256 × 64。 */
export const SIGNS = [...ALL.map((s, i) => ({ ...s, n: Math.min(4, s.t.length), x: (i % COLS) * CELL, y: Math.floor(i / COLS) * CELL * 4, w: CELL, h: CELL * Math.min(4, s.t.length) })), ...H.map(([t, kind], i) => ({ t, kind, x: (i % 4) * 256, y: VROWS * 256 + Math.floor(i / 4) * CELL, w: 256, h: CELL, n: t.length }))];
const KAI = '"KaiTi","STKaiti","Kaiti SC","BiauKai",serif', SONG = '"Source Han Serif SC","Noto Serif CJK SC","Songti SC","STZhongsong","SimSun",serif';
/** 在一张 1024 × 1024 的画布上画出全部招牌。只在浏览器里调用；约 20 毫秒。 */
export function drawSigns(canvas) {
  canvas.width = canvas.height = 1024; const g = canvas.getContext('2d'); g.clearRect(0, 0, 1024, 1024); g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const s of SIGNS) {
    g.save(); g.translate(s.x, s.y);
    if (s.kind === 'v' || s.kind === 'holo') {
      const col = s.c === 'r' ? C.shNNeonRed : s.c === 'g' ? C.shNNeonGold : C.lamp, n = s.t.length, ch = s.h / n;
      g.fillStyle = C.shNBoard; g.fillRect(0, 0, s.w, s.h); g.strokeStyle = col; g.globalAlpha = s.kind === 'holo' ? 0.9 : 0.55; g.lineWidth = 2.5; g.strokeRect(4.5, 4.5, s.w - 9, s.h - 9); g.globalAlpha = 1;
      g.font = `${s.kind === 'holo' ? 700 : 900} ${Math.min(50, ch * 0.84)}px ${s.c === 'g' ? KAI : SONG}`;
      for (let i = 0; i < n; i++) { const y = (i + 0.5) * ch + 2; g.shadowColor = col; g.shadowBlur = 9; g.fillStyle = col; g.fillText(s.t[i], s.w / 2, y); g.shadowBlur = 0; g.globalAlpha = 0.5; g.fillStyle = C.bone; g.fillText(s.t[i], s.w / 2, y); g.globalAlpha = 1; }
      if (s.kind === 'holo') { g.fillStyle = col; for (let i = 0; i < 6; i++) g.fillRect(11 + i * 7.4, 9, 4.4, 2.6); }
    } else if (s.kind === 'lane') {
      g.fillStyle = C.shDStonePale; g.fillRect(0, 0, s.w, s.h); g.strokeStyle = C.shNIron; g.lineWidth = 3; g.strokeRect(5.5, 5.5, s.w - 11, s.h - 11); g.fillStyle = C.shNIron; g.font = `900 44px ${KAI}`; const n = s.t.length; for (let i = 0; i < n; i++) g.fillText(s.t[i], s.w / 2 + (i - (n - 1) / 2) * Math.min(62, 220 / n), s.h / 2 + 2);
    } else { g.fillStyle = C.bone; g.font = `900 50px ${SONG}`; const n = s.t.length; for (let i = 0; i < n; i++) g.fillText(s.t[i], s.w / 2 + (i - (n - 1) / 2) * 250 / Math.max(n, 3.4), s.h / 2 + 2); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) g.fillRect((i * 97.3) % 256, (i * 41.7) % 64, 1 + i % 3, 1 + (i * 7) % 2); }   // 刷在砖墙上的旧字：掉了些漆
    g.restore();
  }
  return canvas;
}
/**
 * 一座城的全部招牌：所有贴片合成一个网格、一张图、一次绘制。
 * S.hang(b, P, R, x, y, z, 最高多高, 大的)：在本地的墙面 z 上挂一块竖招牌，下沿在 y。墙朝南就平贴在墙上，朝东西就垂直伸出去，两种都让字面朝着镜头。
 * S.board(b, x, y, z, w, h, 格子, 亮度, 双面)：在 z 这个面上贴一块（朝本地 +z）。S.paint(b, x, y, z, w)：刷在仓库山墙上的栈名。
 * S.geometry(THREE, circ)：circ(x, y, z) 给出这块招牌接哪条电路。配 signMaterial 用。
 */
export function signSet() {
  const p = [], uv = [], k = [], put = (b, pts, s, gain) => { const u0 = s.x / 1024, u1 = (s.x + s.w) / 1024, v0 = 1 - (s.y + s.h) / 1024, v1 = 1 - s.y / 1024, W = pts.map(q => world(b, q[0], q[1], q[2])); for (const [i, u, v] of [[0, u0, v0], [1, u1, v0], [2, u1, v1], [0, u0, v0], [2, u1, v1], [3, u0, v1]]) { p.push(W[i][0], W[i][1], W[i][2]); uv.push(u, v); k.push(gain); } };
  const S = {
    get count() { return p.length / 9; },
    pick: (R, kind) => { const l = SIGNS.filter(s => s.kind === kind); return l[Math.floor(R() * l.length)]; },
    board(b, x, y, z, w, h, s, gain = 1, both = false) { put(b, [[x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]], s, gain); if (both) put(b, [[x + w / 2, y, z - 0.02], [x - w / 2, y, z - 0.02], [x - w / 2, y + h, z - 0.02], [x + w / 2, y + h, z - 0.02]], s, gain); },
    hang(b, P, R, x, y, z, max, big) {
      const s = S.pick(R, 'v'), cs = Math.min(big ? 2.1 : 1.35, max / s.n), w = cs, h = cs * s.n, flat = dirOf(b, 0, 1)[1] > 0.55;
      if (flat) { slabless(b, 'metal', P.steelDark, x, y - 0.1, z + 0.11, w + 0.24, h + 0.2, 0.22); S.board(b, x, y, z + 0.24, w, h, s); return; }
      b.push(x, y, z + 0.3 + w / 2, Math.PI / 2); slabless(b, 'metal', P.steelDark, 0, -0.1, 0, w + 0.24, h + 0.2, 0.24); beam(b, 'metal', P.steelDark, [w / 2, h - 0.2, 0], [w / 2 + 0.35, h - 0.2, 0], 0.1); for (const q of [1, -1]) { b.push(0, 0, 0, q > 0 ? 0 : Math.PI); if (seen(b, 0, 1)) S.board(b, 0, 0, 0.13, w, h, s); b.pop(); } b.pop();
    },
    paint(b, x, y, z, w) { const [wx, , wz] = world(b, x, y, z), l = SIGNS.filter(s => s.kind === 'paint'); S.board(b, x, y, z, w, w / 4, l[Math.abs(Math.round(wx * 7 + wz * 13)) % l.length], 0.07); },
    geometry(THREE, circ) { const g = new THREE.BufferGeometry(), n = p.length / 3, z = new Float32Array(n); for (let i = 0; i < n; i += 3) z[i] = z[i + 1] = z[i + 2] = circ((p[i * 3] + p[i * 3 + 3] + p[i * 3 + 6]) / 3, p[i * 3 + 1], (p[i * 3 + 2] + p[i * 3 + 5] + p[i * 3 + 8]) / 3); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('aK', new THREE.Float32BufferAttribute(k, 1)); g.setAttribute('aZ', new THREE.BufferAttribute(z, 1)); return g; },
  };
  return S;
}
/**
 * 招牌的材质。G：src/game/look.js 的 G（只用 G.tCirc：每条电路有没有电）。tex：drawSigns 画好的画布做成的贴图。
 * 夜里：有电时字是亮的（亮度 K.signGain × 每块自己的 aK），没电只剩一点底色。白昼：当成一块漆过的牌子，不发光。雾照常。
 */
export function signMaterial(THREE, G, tex, day = false) {
  return new THREE.ShaderMaterial({
    fog: true, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), tCirc: G.tCirc, map: { value: tex }, uK: { value: new THREE.Vector3(K.signGain, K.signOff, day ? 1 : 0) } },
    vertexShader: 'attribute float aZ,aK;uniform sampler2D tCirc;varying vec2 vUv;varying float vP;\n#include <fog_pars_vertex>\nvoid main(){vUv=uv;vP=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.*aK;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: 'uniform sampler2D map;uniform vec3 uK;varying vec2 vUv;varying float vP;\n#include <fog_pars_fragment>\nvoid main(){vec4 t=texture2D(map,vUv);if(t.a<.35)discard;gl_FragColor=vec4(t.rgb*mix(uK.y+vP*uK.x,.5,uK.z),1.);\n#include <fog_fragment>\n}',
  });
}
