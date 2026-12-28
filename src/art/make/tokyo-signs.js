// 东京的招牌：店名（全部自拟）、一张 1024 的字图集（画布现场画，不下载）、收集招牌面的清单、合成一次绘制的网格和它的材质。
// 图集只存字的形状：红通道是字，绿通道是字周围的光晕；底色、字色、亮不亮都由每块招牌自己的顶点数据决定，所以一张图够全城用。
// 骨白大字（街坊号、关口字、路面字）不在这里，是全游戏共用的「标记」套件（STYLE.md §2）。
import * as THREE from 'three';
import { lin } from './tokyo-kit.js';

/** 竖招牌（袖看板）。空格处留半个字的空；长音「ー」在竖排里会转成竖的。 */
export const VNAMES = ['やきとり 灯', '喫茶 ルナ', 'カラオケ うたげ', '居酒屋 かわせみ', 'ラーメン 潮', 'そば 千鳥', '酒場 のら', '麻雀 東風', '中華 龍月', '焼肉 すみ火', 'ホテル 月見', 'サウナ 湯けむり', 'バー 夜汽車', '寿司 しお風', '古着 ねこ目', 'くすり あおば', 'ゲーム 電脳', 'まんが 夜ふかし', '立呑み 半月', 'レコード 波'];
/** 横招牌。前六个有固定用途（见 H），其余是店面门头。 */
export const HNAMES = ['ひるよる 24', 'まちかど屋', 'よあけマート', '静塔前駅', 'ともしび通り', 'ともしび通り商店街', 'おでん', 'もつ焼', '串かつ', '大衆酒場', 'めし処', 'ホルモン', 'たばこ', '本', '薬局', 'ゆ', '不動産', '交番', 'パチンコ 流星', '牛めし', '定食 みなと', '理容 サトウ', 'クリーニング', '電器 イナズマ'];
export const H = { konbini: [0, 1, 2], station: 3, arch: 4, arch2: 5, noren: [6, 7, 8, 9, 10, 11], shop: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23] };
const SIZE = 1024, VW = 102, VH = 320, HW = 256, HH = 64, VCOLS = 10, HCOLS = 4, HY = 640;
const GOTHIC = '"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic UI","Yu Gothic","Meiryo","Noto Sans CJK JP","Noto Sans JP","MS Gothic",sans-serif', MINCHO = '"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP","Noto Serif JP","MS Mincho",serif';

/** 一块招牌在图集里的位置 [u0, v0, u1, v1]（v0 是下边）。kind：'v' 竖、'h' 横。 */
export function cell(kind, i) {
  const [x, y, w, h] = kind === 'v' ? [(i % VCOLS) * VW, Math.floor(i / VCOLS) * VH, VW, VH] : [(i % HCOLS) * HW, HY + Math.floor(i / HCOLS) * HH, HW, HH];
  return [(x + 1) / SIZE, 1 - (y + h - 1) / SIZE, (x + w - 1) / SIZE, 1 - (y + 1) / SIZE];
}
/** 画图集。给一个画布（不给就新建），返回它。只在浏览器里能用。 */
export function paintAtlas(canvas = document.createElement('canvas')) {
  canvas.width = canvas.height = SIZE; canvas.lang = 'ja'; const g = canvas.getContext('2d'); g.fillStyle = 'black'; g.fillRect(0, 0, SIZE, SIZE); g.textAlign = 'center'; g.textBaseline = 'middle';
  const ink = (f, blur) => { g.save(); g.globalCompositeOperation = 'lighter'; g.shadowColor = 'rgb(0,255,0)'; g.shadowBlur = blur; g.fillStyle = 'rgb(255,0,0)'; f(); g.restore(); };
  VNAMES.forEach((name, i) => {
    const x = (i % VCOLS) * VW, y = Math.floor(i / VCOLS) * VH, ch = [...name], units = ch.reduce((n, c) => n + (c === ' ' ? 0.5 : 1), 0), s = Math.min(VW - 18, (VH - 26) / units);
    g.save(); g.beginPath(); g.rect(x + 1, y + 1, VW - 2, VH - 2); g.clip(); let t = y + (VH - units * s) / 2; g.font = `900 ${s * 0.96}px ${i % 3 === 1 ? MINCHO : GOTHIC}`;
    for (const c of ch) { if (c === ' ') { t += s * 0.5; continue; } const cy = t + s / 2;
      ink(() => { if (c === 'ー') { g.translate(x + VW / 2, cy); g.rotate(Math.PI / 2); g.scale(1, -1); g.fillText(c, 0, 0); } else g.fillText(c, x + VW / 2, cy + s * 0.04); }, 9); t += s; }
    g.restore();
  });
  HNAMES.forEach((name, i) => {
    const x = (i % HCOLS) * HW, y = HY + Math.floor(i / HCOLS) * HH, fam = i >= 6 && i < 12 ? MINCHO : GOTHIC; let s = HH - 14; g.font = `900 ${s}px ${fam}`; const w = g.measureText(name).width; if (w > HW - 20) { s *= (HW - 20) / w; g.font = `900 ${s}px ${fam}`; }
    g.save(); g.beginPath(); g.rect(x + 1, y + 1, HW - 2, HH - 2); g.clip(); ink(() => g.fillText(name, x + HW / 2, y + HH / 2 + s * 0.05), 7); g.restore();
  });
  return canvas;
}
/** 画布 → 贴图（带多级缩小：远处字糊成一片色，不闪）。 */
export function atlasTexture(canvas = paintAtlas()) { const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; }

/** 招牌的样子。ink 亮底墨字；neon 黑底亮字；holo 全息（只有光，灭了什么都没有）；pale 色底骨白字。 */
export const MODE = { ink: 0, neon: 1, holo: 2, pale: 3 };
/**
 * 招牌清单。生成函数往里加面，最后 signMesh() 合成网格。
 * add(b, kind, i, mode, col, w, h, x, y, z, ry, tilt)：一块朝本地 +z（转 ry 之后）的招牌，(x, y, z) 是它的中心；two() 是正反两面。
 */
export class SignList {
  constructor() { this.p = []; this.uv = []; this.c = []; this.m = []; this.n = 0; }
  add(b, kind, i, mode, col, w, h, x, y, z, ry = 0, tilt = 0) {
    const e = b.top.elements, cs = Math.cos(ry), sn = Math.sin(ry), rx = cs * w / 2, rz = -sn * w / 2, ct = Math.cos(tilt) * h / 2, st = Math.sin(tilt) * h / 2, ux = -sn * st, uy = ct, uz = -cs * st, [u0, v0, u1, v1] = cell(kind, i), q = lin(col);
    const put = (lx, ly, lz, u, v) => { this.p.push(e[0] * lx + e[4] * ly + e[8] * lz + e[12], e[1] * lx + e[5] * ly + e[9] * lz + e[13], e[2] * lx + e[6] * ly + e[10] * lz + e[14]); this.uv.push(u, v); this.c.push(q.r, q.g, q.b); this.m.push(mode); };
    const A = [x - rx - ux, y - uy, z - rz - uz, u0, v0], B = [x + rx - ux, y - uy, z + rz - uz, u1, v0], C = [x + rx + ux, y + uy, z + rz + uz, u1, v1], D = [x - rx + ux, y + uy, z - rz + uz, u0, v1];
    for (const k of [A, B, C, A, C, D]) put(...k); this.n += 2; return this;
  }
  two(b, kind, i, mode, col, w, h, x, y, z, ry = 0) { return this.add(b, kind, i, mode, col, w, h, x, y, z, ry).add(b, kind, i, mode, col, w, h, x, y, z, ry + Math.PI); }
}
const VERT = `attribute vec3 aC;attribute float aM,aZ;uniform sampler2D tCirc;varying vec2 vUv;varying vec3 vC,vW;varying float vM,vPow;
void main(){vUv=uv;vC=aC;vM=aM;vPow=texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FRAG = holo => `uniform sampler2D map;uniform float uK,uDay,uClk;varying vec2 vUv;varying vec3 vC,vW;varying float vM,vPow;
void main(){vec2 t=texture2D(map,vUv).rg;float g=t.r,halo=t.g,lit=min(vPow,1.25);vec3 c;
${holo ? `if(lit<.04||(uDay>.5&&g<.3))discard;float sl=.72+.28*sin(vW.y*16.+uClk*2.);c=vC*(g*.95+halo*.5+.07)*sl*lit*uK*mix(1.,.5,uDay);`
    : `if(vM<.5)c=mix(vC*mix(vec3(.4,.34,.25),vec3(1.),uDay),vC*.035,g);else if(vM<1.5)c=vC*(g+halo*.32)+vec3(.006);else c=mix(vC*.5,vec3(1.,.9,.74)*.9,g);
vec3 dead=vM>.5&&vM<1.5?mix(vec3(.02),vC*.25+.05,g):c;c=mix(c*uK*lit+dead*.022,dead*.62,uDay);`}
gl_FragColor=vec4(c,1.);}`;
/** 招牌的材质。tCirc：街坊电路的那张图（游戏里是 look.js 的 G.tCirc）；day：0 夜 1 昼；k：整体亮度。 */
export function signMaterial({ map, tCirc, uClk = { value: 0 }, day = 0, k = 1, holo = false }) {
  return new THREE.ShaderMaterial({ uniforms: { map: { value: map }, tCirc, uClk, uK: { value: k }, uDay: { value: day } }, vertexShader: VERT, fragmentShader: FRAG(holo), ...(holo ? { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide } : {}) });
}
/**
 * 清单 → 网格（实的一次绘制，全息的另一次；没有全息就只有一个）。circOf(x, y, z)：这块招牌归哪条电路。
 * o: { map, tCirc, uClk, day, k }。全城一起提交：招牌一共几千个三角形，不值得分块。
 */
export function signMesh(list, circOf, o) {
  const out = [];
  for (const holo of [false, true]) {
    const idx = []; for (let i = 0; i < list.m.length; i += 3) if ((list.m[i] === MODE.holo) === holo) idx.push(i); if (!idx.length) continue;
    const n = idx.length * 3, P = new Float32Array(n * 3), U = new Float32Array(n * 2), C = new Float32Array(n * 3), M = new Float32Array(n), Z = new Float32Array(n); let v = 0;
    for (const i of idx) { const z = circOf((list.p[i * 3] + list.p[i * 3 + 3] + list.p[i * 3 + 6]) / 3, (list.p[i * 3 + 1] + list.p[i * 3 + 4] + list.p[i * 3 + 7]) / 3, (list.p[i * 3 + 2] + list.p[i * 3 + 5] + list.p[i * 3 + 8]) / 3);
      for (let k = i; k < i + 3; k++, v++) { for (let q = 0; q < 3; q++) { P[v * 3 + q] = list.p[k * 3 + q]; C[v * 3 + q] = list.c[k * 3 + q]; } U[v * 2] = list.uv[k * 2]; U[v * 2 + 1] = list.uv[k * 2 + 1]; M[v] = list.m[k]; Z[v] = z; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(U, 2)); g.setAttribute('aC', new THREE.BufferAttribute(C, 3)); g.setAttribute('aM', new THREE.BufferAttribute(M, 1)); g.setAttribute('aZ', new THREE.BufferAttribute(Z, 1));
    const m = new THREE.Mesh(g, signMaterial({ ...o, holo })); m.frustumCulled = false; m.matrixAutoUpdate = false; m.name = holo ? 'tokyo-holo' : 'tokyo-signs'; if (holo) { m.layers.set(1); m.renderOrder = 3; } out.push(m);
  }
  return out;
}
