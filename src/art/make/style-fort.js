// 共用风格套件 · 堡垒件（STYLE.md §2「重量」、§3）：厚底座、扶壁竖肋、切角、女儿墙、封死的底层。三座城都用。
// 只往 Builder 里写看得见的面（没有底面、没有埋在别的体块里的面），所以比 b.box 省一半以上。
// 坐标都是「当前 b.push 之后」的本地坐标：楼要转向，就先 b.push(x, 0, z, 朝向角) 再调用，底面可以任意旋转。
// 类名：'fort' = 有门窗的墙（着色器在 FORT 里，画封死的底层和暗窗）；'wall' = 素水泥（底座顶、肋、女儿墙、屋面）。
import * as THREE from 'three';

const COLS = new Map();
export const lin = c => { if (typeof c !== 'string') return c; let q = COLS.get(c); if (!q) COLS.set(c, q = new THREE.Color(c)); return q; };
/** 调暗或调亮一个颜色。 */
export const shade = (c, k) => { const key = c + '*' + k; let q = COLS.get(key); if (!q) COLS.set(key, q = new THREE.Color(c).multiplyScalar(k)); return q; };

/** 一个凸多边形面。pts：[[x, y, z], ...]；hint：外面朝哪边（本地坐标），绕向不对会自动翻过来。返回三角形数。 */
export function face(b, cls, col, pts, hint) {
  const part = (b.parts[cls] ??= { p: [], n: [], c: [] }), m = b.top.elements, q = lin(col), n = pts.length, w = new Array(n);
  for (let i = 0; i < n; i++) { const [x, y, z] = pts[i]; w[i] = [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]]; }
  const ux = w[1][0] - w[0][0], uy = w[1][1] - w[0][1], uz = w[1][2] - w[0][2], vx = w[n - 1][0] - w[0][0], vy = w[n - 1][1] - w[0][1], vz = w[n - 1][2] - w[0][2];
  let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
  const hx = m[0] * hint[0] + m[4] * hint[1] + m[8] * hint[2], hy = m[1] * hint[0] + m[5] * hint[1] + m[9] * hint[2], hz = m[2] * hint[0] + m[6] * hint[1] + m[10] * hint[2], flip = nx * hx + ny * hy + nz * hz < 0; if (flip) { nx = -nx; ny = -ny; nz = -nz; }
  for (let i = 1; i < n - 1; i++) { const a = w[0], c = w[flip ? i + 1 : i], d = w[flip ? i : i + 1]; part.p.push(a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]); part.n.push(nx, ny, nz, nx, ny, nz, nx, ny, nz); part.c.push(q.r, q.g, q.b, q.r, q.g, q.b, q.r, q.g, q.b); }
  return n - 2;
}

/** 长方形的外轮廓，c > 0 时切掉四个角（八边形）。原点在 (x, z)。 */
export const rectPoly = (w, d, c = 0, x = 0, z = 0) => { const a = w / 2, e = d / 2; return c > 0 ? [[x - a + c, z - e], [x + a - c, z - e], [x + a, z - e + c], [x + a, z + e - c], [x + a - c, z + e], [x - a + c, z + e], [x - a, z + e - c], [x - a, z - e + c]] : [[x - a, z - e], [x + a, z - e], [x + a, z + e], [x - a, z + e]]; };
const mid = poly => { let x = 0, z = 0; for (const p of poly) { x += p[0]; z += p[1]; } return [x / poly.length, z / poly.length]; };

/** 棱柱：把外轮廓 poly（[[x, z], ...]，凸）从 y0 拉到 y1。o.poly1：顶上的轮廓（收分、斜墙）；o.top：顶面颜色，false 不要顶；o.topCls：顶面的类；o.skip(i)：第 i 条边不要。 */
export function prism(b, cls, col, poly, y0, y1, o = {}) {
  const n = poly.length, P1 = o.poly1 ?? poly, [cx, cz] = mid(poly);
  for (let i = 0; i < n; i++) { if (o.skip?.(i)) continue; const j = (i + 1) % n, a = poly[i], c = poly[j]; face(b, cls, o.cols ? o.cols[i % o.cols.length] : col, [[a[0], y0, a[1]], [c[0], y0, c[1]], [P1[j][0], y1, P1[j][1]], [P1[i][0], y1, P1[i][1]]], [(a[0] + c[0]) / 2 - cx, 0, (a[1] + c[1]) / 2 - cz]); }
  if (o.top !== false) face(b, o.topCls ?? cls, o.top ?? col, P1.map(p => [p[0], y1, p[1]]), [0, 1, 0]);
}
/** 两圈轮廓之间朝上的一圈面（底座的台面、女儿墙的压顶）。两圈点数相同。 */
export function ledge(b, cls, col, outer, inner, y) { for (let i = 0, n = outer.length; i < n; i++) { const j = (i + 1) % n; face(b, cls, col, [[outer[i][0], y, outer[i][1]], [outer[j][0], y, outer[j][1]], [inner[j][0], y, inner[j][1]], [inner[i][0], y, inner[i][1]]], [0, 1, 0]); } }
/** 轮廓朝里的一圈墙（女儿墙的内侧），从 y1 往下到 y0。 */
export function well(b, cls, col, poly, y0, y1) { const [cx, cz] = mid(poly); for (let i = 0, n = poly.length; i < n; i++) { const j = (i + 1) % n, a = poly[i], c = poly[j]; face(b, cls, col, [[a[0], y0, a[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [a[0], y1, a[1]]], [cx - (a[0] + c[0]) / 2, 0, cz - (a[1] + c[1]) / 2]); } }
/** 把轮廓往里收 s 米（只用于 rectPoly 做出来的轮廓）。 */
export const shrink = (w, d, c, s, x = 0, z = 0) => rectPoly(w - 2 * s, d - 2 * s, Math.max(0, c - s * 0.4), x, z);

/** 女儿墙和屋面：外墙从 y 升到 y + up（素水泥的压顶带），压顶宽 t，里面是低 drop 的屋面。返回屋面高度。8 边形 48 个三角形，4 边形 24 个。 */
export function parapet(b, P, w, d, c, y, o = {}) {
  const { up = 1.0, t = 0.55, drop = 0.7, x = 0, z = 0 } = o, outer = rectPoly(w, d, c, x, z), inner = shrink(w, d, c, t, x, z);
  prism(b, 'wall', o.band ?? P.band, outer, y, y + up, { top: false }); ledge(b, 'wall', o.cap ?? P.cap, outer, inner, y + up); well(b, 'wall', P.capIn, inner, y + up - drop, y + up); face(b, 'wall', o.deck ?? P.deck, inner.map(p => [p[0], y + up - drop, p[1]]), [0, 1, 0]);
  return y + up - drop;
}

/** 扶壁一样的竖肋：贴在一面墙外，脚下厚 foot、顶上厚 head（上薄下厚），宽 wide。p：墙面上肋中心的位置 [x, z]；n：墙面朝外的方向 [nx, nz]（单位向量）。8 个三角形。 */
export function rib(b, col, p, n, y0, y1, wide, foot, head, cls = 'wall') {
  const tx = -n[1], tz = n[0], h = wide / 2, P = (s, k, y) => [p[0] + tx * s * h + n[0] * k, y, p[1] + tz * s * h + n[1] * k];
  face(b, cls, col, [P(-1, foot, y0), P(1, foot, y0), P(1, head, y1), P(-1, head, y1)], [n[0], 0.2, n[1]]);
  for (const s of [-1, 1]) face(b, cls, shade(col, 0.86), [P(s, 0, y0), P(s, foot, y0), P(s, head, y1), P(s, 0, y1)], [tx * s, 0, tz * s]);
  face(b, cls, shade(col, 1.08), [P(-1, 0, y1), P(1, 0, y1), P(1, head, y1), P(-1, head, y1)], [0, 1, 0]);
}
/** 沿一面墙排一列竖肋。a、c：墙的两端 [x, z]；n：朝外；step：间距（门窗网格是 3 米，肋落在 6 米上正好夹在两列窗之间）。 */
export function ribs(b, col, a, c, n, y0, y1, o = {}) {
  const { step = 6, wide = 1.0, foot = 0.9, head = 0.35, ends = 1.6 } = o, len = Math.hypot(c[0] - a[0], c[1] - a[1]), k = Math.max(0, Math.floor((len - 2 * ends) / step)), first = (len - k * step) / 2;
  for (let i = 0; i <= k; i++) { const u = (first + i * step) / len; rib(b, col, [a[0] + (c[0] - a[0]) * u, a[1] + (c[1] - a[1]) * u], n, y0, y1, wide, foot, head); }
  return k + 1;
}

/**
 * 一栋堡垒楼，原点在占地中心的街面，占地 w（x 向）× d（z 向），高 h。全部在占地以内。
 * P：{ walls: [..]（墙色，取一个）, plinth, plinthTop, rib, band, cap, capIn, deck }；R：随机数。
 * o.kind：'slab' 板楼（长边排扶壁）、'keep' 碉楼（四角墩子，四面扶壁，顶上再退一层）、'bunker' 库房（斜墙，矮）、'step' 退台楼（两三层退台）。
 * o.tight：游戏里的第八街区用（C-105）。墙贴着占地走、不切角、不退台：被打掉几层的楼，断面是按占地整块画的（src/ruin），墙退进去就会露出一圈楼板。
 * 返回 { roofY, roof: [x0, z0, x1, z1]（屋面上空着、能写号的长方形，本地坐标）, tris }。
 */
export function fortBlock(b, P, R, w, d, h, o = {}) {
  const tight = !!o.tight, kind = tight && o.kind === 'step' ? 'slab' : o.kind ?? 'slab', col = o.col ?? R.pick(P.walls), before = count(b), FL = 3.2, hp = Math.min(FL + 0.8, h * 0.5), full = rectPoly(w, d), foot = rectPoly(w - 0.7, d - 0.7);
  let roofY, roof;
  if (kind === 'bunker') {
    const s = tight ? 0.3 : Math.min(1.5, h * 0.14), top = rectPoly(w - 2 * s, d - 2 * s); prism(b, 'fort', col, full, 0, h, { poly1: top, top: false });
    roofY = parapet(b, P, w - 2 * s, d - 2 * s, 0, h, { up: 0.6, t: 0.9, drop: 0.45 }); roof = [-w / 2 + s + 0.9, -d / 2 + s + 0.9, w / 2 - s - 0.9, d / 2 - s - 0.9];
    for (const [a, c, n] of [[[-w / 2, d / 2], [w / 2, d / 2], [0, 1]], [[-w / 2, -d / 2], [w / 2, -d / 2], [0, -1]], [[w / 2, -d / 2], [w / 2, d / 2], [1, 0]], [[-w / 2, -d / 2], [-w / 2, d / 2], [-1, 0]]]) if (Math.hypot(c[0] - a[0], c[1] - a[1]) > 17) ribs(b, shade(col, 1.06), [a[0] - n[0] * s, a[1] - n[1] * s], [c[0] - n[0] * s, c[1] - n[1] * s], n, 0, h + 0.6, { step: 9, wide: 1.8, foot: Math.max(s, 0.6), head: 0.2, ends: 3 });
  } else if (kind === 'step') {
    const s1 = 0.8, s2 = Math.min(3, Math.min(w, d) * 0.16), h1 = Math.max(hp + FL, Math.round(h * 0.58 / FL) * FL), c1 = Math.min(1.8, Math.min(w, d) * 0.1), low = rectPoly(w - 2 * s1, d - 2 * s1, c1);
    prism(b, 'fort', shade(col, 0.8), full, 0, hp, { poly1: foot, top: false }); ledge(b, 'wall', P.plinthTop, foot, rectPoly(w - 2 * s1, d - 2 * s1), hp); prism(b, 'fort', col, low, hp, h1, { top: false });
    const W2 = w - 2 * s1 - 2 * s2, D2 = d - 2 * s1 - 2 * s2, up = rectPoly(W2, D2, c1); prism(b, 'wall', P.band, low, h1, h1 + 0.8, { top: false }); ledge(b, 'wall', P.cap, low, shrink(w - 2 * s1, d - 2 * s1, c1, 0.55), h1 + 0.8); ledge(b, 'wall', P.deck, shrink(w - 2 * s1, d - 2 * s1, c1, 0.55), up, h1 + 0.8);
    prism(b, 'fort', shade(col, 0.94), up, h1 + 0.8, h, { top: false }); roofY = parapet(b, P, W2, D2, c1, h); roof = [-W2 / 2 + 0.8, -D2 / 2 + 0.8, W2 / 2 - 0.8, D2 / 2 - 0.8];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) rib(b, P.rib, [sx * (W2 / 2 - c1 * 0.5), sz * (D2 / 2 - c1 * 0.5)], [sx * 0.7071, sz * 0.7071], h1 + 0.8, h + 1.6, 1.5, s2 * 0.9, 0.25);
  } else {
    const keep = kind === 'keep', s = tight ? 0.2 : keep ? 1.1 : 0.9, c = keep || tight ? 0 : Math.min(2.4, Math.min(w, d) * 0.12), W = w - 2 * s, D = d - 2 * s, body = rectPoly(W, D, c);
    prism(b, 'fort', shade(col, 0.8), full, 0, hp, { poly1: tight ? body : foot, top: false }); if (!tight) ledge(b, 'wall', P.plinthTop, foot, rectPoly(W, D), hp);
    const crown = keep && !tight && h > 8 * FL ? 2 * FL : 0, hb = h - crown; prism(b, 'fort', col, body, hp, hb, { top: false });
    const sides = [[[-W / 2, D / 2], [W / 2, D / 2], [0, 1]], [[-W / 2, -D / 2], [W / 2, -D / 2], [0, -1]], [[W / 2, -D / 2], [W / 2, D / 2], [1, 0]], [[-W / 2, -D / 2], [-W / 2, D / 2], [-1, 0]]];
    for (const [a, e, n] of sides) { const len = Math.hypot(e[0] - a[0], e[1] - a[1]), long = n[0] ? d >= w : w >= d; if (keep || long || len > 20) ribs(b, P.rib, a, e, n, hp, hb + (crown ? 0.8 : 1.5), { wide: 1.2, foot: tight ? 0.5 : s - 0.35, head: keep ? 0.4 : 0.25, ends: c + (keep ? 3 : 1.4) }); }
    if (keep) for (const sx of [-1, 1]) for (const sz of [-1, 1]) prism(b, 'wall', P.rib, rectPoly(2.6, 2.6, 0, sx * (w / 2 - 1.3), sz * (d / 2 - 1.3)), hp, hb + (crown ? 1.4 : 2.4), { top: shade(P.rib, 1.08), skip: i => false });
    if (crown) {
      const s2 = 1.6, W2 = W - 2 * s2, D2 = D - 2 * s2; prism(b, 'wall', P.band, body, hb, hb + 0.8, { top: false }); ledge(b, 'wall', P.cap, body, rectPoly(W - 1.1, D - 1.1), hb + 0.8); ledge(b, 'wall', P.deck, rectPoly(W - 1.1, D - 1.1), rectPoly(W2, D2), hb + 0.8);
      prism(b, 'fort', shade(col, 0.94), rectPoly(W2, D2), hb + 0.8, h, { top: false }); roofY = parapet(b, P, W2, D2, 0, h); roof = [-W2 / 2 + 0.8, -D2 / 2 + 0.8, W2 / 2 - 0.8, D2 / 2 - 0.8];
    } else { roofY = parapet(b, P, W, D, c, hb); roof = [-W / 2 + 0.8, -D / 2 + 0.8, W / 2 - 0.8, D / 2 - 0.8]; }
  }
  return { roofY, roof, tris: count(b) - before };
}
const count = b => { let n = 0; for (const k in b.parts) n += b.parts[k].p.length; return n / 9; };

/** 屋顶上的一件大东西（每栋最多一两件，STYLE §4）。kind：'tank' 水箱、'vent' 风机房、'array' 天线阵。原点在它脚下。12–28 个三角形。 */
export function roofPiece(b, P, kind, s = 1) {
  if (kind === 'tank') { const r = 2.1 * s, hex = [0, 1, 2, 3, 4, 5].map(i => [Math.cos(i * Math.PI / 3 + 0.5) * r, Math.sin(i * Math.PI / 3 + 0.5) * r]); prism(b, 'wall', P.piece, rectPoly(r * 1.5, r * 1.5), 0, 0.7 * s, { top: false }); prism(b, 'wall', P.piece, hex, 0.7 * s, 3.3 * s, { top: shade(P.piece, 1.15) }); }
  else if (kind === 'vent') { const w = 4.4 * s, d = 2.8 * s; prism(b, 'wall', P.piece, rectPoly(w, d), 0, 2.2 * s, { poly1: rectPoly(w, d), top: false }); face(b, 'wall', shade(P.piece, 1.15), [[-w / 2, 2.2 * s, d / 2], [w / 2, 2.2 * s, d / 2], [w / 2, 3.4 * s, -d / 2], [-w / 2, 3.4 * s, -d / 2]], [0, 1, 0]); for (const sx of [-1, 1]) face(b, 'wall', P.piece, [[sx * w / 2, 2.2 * s, d / 2], [sx * w / 2, 2.2 * s, -d / 2], [sx * w / 2, 3.4 * s, -d / 2]], [sx, 0, 0]); face(b, 'wall', shade(P.piece, 0.7), [[-w / 2, 2.2 * s, -d / 2], [w / 2, 2.2 * s, -d / 2], [w / 2, 3.4 * s, -d / 2], [-w / 2, 3.4 * s, -d / 2]], [0, 0, -1]); }
  else { for (let i = -1; i <= 1; i++) { const x = i * 2.5 * s; prism(b, 'wall', P.piece, rectPoly(0.5 * s, 0.5 * s, 0, x, 0), 0, 1.6 * s, { top: false }); face(b, 'wall', shade(P.piece, 1.2), [[x - s, 0.9 * s, 1.5 * s], [x + s, 0.9 * s, 1.5 * s], [x + s, 2.6 * s, -1.1 * s], [x - s, 2.6 * s, -1.1 * s]], [0, 1, 0.5]); face(b, 'wall', shade(P.piece, 0.6), [[x - s, 0.9 * s, 1.5 * s], [x + s, 0.9 * s, 1.5 * s], [x + s, 2.6 * s, -1.1 * s], [x - s, 2.6 * s, -1.1 * s]], [0, -1, -0.5]); } }
}

/* ---------- 墙的着色器：封死的底层、成排的暗窗、零星的暖窗 ----------
   用法（src/game/look.js 的 M 里加一行）：fort: surface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }), DAY ? FORT.day : FORT.night, { xray: true, power: true })
   窗格 3 米 × 3.2 米，沿墙面自己的方向量（不看世界坐标轴），所以楼转了向也对。底层（y < 3.2）每格是卷帘、砖砌、钢板或素墙之一；上面是窄窗，一半钉了板。
   夜里只有通电的街坊零星亮几扇暖窗（rate）；没有霓虹、没有招牌。 */
const HEAD = `float isB=step(1.3,diffuseColor.r/max(diffuseColor.g,1e-4));vec3 fN=normalize(vWN);float side=step(.5,1.-abs(fN.y));float n=fbm(vWP*.9),m2=fbm(vWP*.21+3.);`;
const GRID = `vec2 ft=normalize(vec2(-fN.z,fN.x)+1e-5);float U=dot(vWP.xz,ft),pn=floor(dot(vWP.xz,fN.xz)*.5+.3);vec2 cell=vec2(floor(U/3.),floor(vWP.y/3.2)),f=vec2(fract(U/3.)*3.-1.5,fract(vWP.y/3.2)*3.2),aa=max(vec2(fwidth(U),fwidth(vWP.y)),vec2(.004));
    float s1=h31(vec3(cell,pn+7.)),s2=h31(vec3(cell.yx+5.,pn+3.)),s3=h31(vec3(cell+17.,pn+9.));
    #define RECT(cx,cy,hx,hy) (clamp((hx-abs(f.x-(cx)))/aa.x+.5,0.,1.)*clamp((hy-abs(f.y-(cy)))/aa.y+.5,0.,1.))
    float far=1.-smoothstep(.18,.5,max(aa.x,aa.y));
    if(isB>.5){vec2 bu=vec2(U*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);diffuseColor.rgb*=(.72+.5*h31(vec3(floor(bu),2.)))*mix(.82,.55+.45*step(bf.x,.45)*step(bf.y,.38),far);}`;
// 底层的一格：kind 由 s1 定。卷帘（横条）、砖砌（错缝）、钢板（两道斜撑）、素墙。
const GROUND = (steel, brick, slat) => `float op=RECT(0.,1.42,1.22,1.34),k=s1;
      vec3 g=diffuseColor.rgb;
      if(k<.40){float sl=.62+.38*smoothstep(.15,.45,abs(fract(vWP.y*4.2)-.5));g=${slat}*sl*(.8+.4*n);g*=1.-.5*RECT(0.,.2,1.22,.12);}
      else if(k<.66){vec2 bu=vec2(U*2.6,vWP.y*6.);bu.x+=.5*mod(floor(bu.y),2.);vec2 bf=abs(fract(bu)-.5);g=${brick}*(.7+.5*h31(vec3(floor(bu),2.)))*(.5+.5*step(bf.x,.45)*step(bf.y,.38)*far+.5*(1.-far)*.8);}
      else if(k<.86){float dg=min(abs(f.x*1.1-(f.y-1.42)),abs(f.x*1.1+(f.y-1.42)));g=${steel}*(.8+.35*n)*(1.-.4*(1.-smoothstep(.04,.12,dg))*far);g=mix(g,vec3(.17,.08,.04),smoothstep(.55,.7,fbm(vWP*2.3+4.))*.5);}
      else op=0.;
      diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.3*(RECT(0.,1.42,1.34,1.46)-op)),g,op);`;
/* C-105：干净版，给游戏里的第八街区用。和两座城的墙同一种说法（look.js 的 CLEAN）：板缝、脚下一道暗，没有污水痕和剥落；窗开得比上面两版大，拉远了还读得出一排排黑窗。 */
const CLEAN_WALL = night => HEAD.replace('n=fbm(vWP*.9),m2=fbm(vWP*.21+3.)', 'n=vn(vWP*.83)') + `diffuseColor.rgb*=mix(.95,1.05,n);vec3 fEm=vec3(0.);
  if(side>.5){` + GRID + `
    vec2 pq=abs(fract(vec2(U/6.,vWP.y/3.2))-.5),pf=vec2(aa.x/6.,aa.y/3.2);diffuseColor.rgb*=(1.-.26*max(smoothstep(.490-pf.x,.495,pq.x),smoothstep(.484-pf.y,.492,pq.y))*(1.-smoothstep(.1,.4,max(pf.x,pf.y))))*(.95+.10*h31(vec3(floor(U/6.),cell.y,pn)));
    if(cell.y>.5){
      float has=step(.12,s3)*step(.10,h31(vec3(cell.x,pn,3.)))*(1.-isB),gl=RECT(0.,1.72,.92,.74)*has,board=step(.80,s2);
      vec3 w=mix(${night ? 'vec3(.010,.013,.017)' : 'vec3(.020,.027,.034)+vec3(.030,.036,.044)*step(.55,s1)*smoothstep(-.4,.9,f.y-1.4+f.x*.5)'},diffuseColor.rgb*.42,board);w*=1.-.5*RECT(0.,1.72,.04,.74)*(1.-board);
      diffuseColor.rgb=mix(diffuseColor.rgb,w,gl);${night ? 'float on=step(.84,s1)*(1.-board);fEm=mix(vec3(1.,.50,.16),vec3(1.,.70,.36),s2)*on*gl*(1.-.5*RECT(0.,1.72,.04,.74))*.8;' : ''}
    }else{` + (night ? GROUND('vec3(.105,.11,.115)', 'vec3(.17,.12,.10)', 'vec3(.085,.095,.10)') : GROUND('vec3(.17,.18,.19)', 'vec3(.30,.17,.12)', 'vec3(.10,.11,.12)')) + `}
    diffuseColor.rgb*=1.-.34*(1.-smoothstep(0.,2.6,vWP.y));
  }`;
export const FORT = {
  clean: { day: { color: CLEAN_WALL(false) }, night: { color: CLEAN_WALL(true), emit: 'totalEmissiveRadiance+=fEm*vPow;' } },
  night: {
    color: HEAD + `diffuseColor.rgb*=mix(.6,1.16,n)*mix(.86,1.1,m2);float st=fbm(vec3(vWP.x*2.6,vWP.y*.16,vWP.z*2.6));diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.6+.46,side);diffuseColor.rgb*=mix(.62,1.,smoothstep(0.,2.4,vWP.y));
  vec3 fEm=vec3(0.);
  if(side>.5){` + GRID + `
    if(cell.y>.5){
      float has=step(.34,s3)*step(.22,h31(vec3(cell.x,pn,3.)))*(1.-isB),fr=RECT(0.,1.75,.44,.90)*has,gl=RECT(0.,1.75,.27,.72)*has,board=step(s3,.66);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.60,fr);
      vec3 w=mix(vec3(.010,.014,.020),vec3(.13,.125,.11)*(.7+.5*n)*(.75+.25*step(.12,abs(fract(f.y*2.2)-.5))),board);
      diffuseColor.rgb=mix(diffuseColor.rgb,w,gl);
      float on=step(.84,s1)*(1.-board);vec3 warm=mix(vec3(1.,.50,.16),vec3(1.,.70,.36),s2);fEm=warm*on*gl*(1.-.5*RECT(0.,1.75,.03,.72))*.8;
    }else{` + GROUND('vec3(.105,.11,.115)', 'vec3(.20,.12,.09)', 'vec3(.085,.095,.10)') + `}
    diffuseColor.rgb*=1.-.28*RECT(0.,3.12,3.,.08)*step(.5,cell.y+.6);
  }`,
    emit: 'totalEmissiveRadiance+=fEm*vPow;',
  },
  day: {
    color: HEAD + `if(side>.5){float st=fbm(vec3(vWP.x*2.3,vWP.y*.13,vWP.z*2.3));diffuseColor.rgb*=mix(.82,1.12,n)*mix(.88,1.1,m2)*(smoothstep(.22,.55,st)*.28+.74);
    float ft2=1.-smoothstep(0.,2.6,vWP.y+(n-.5)*2.4);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.54,.44),ft2*.7);` + GRID + `
    if(cell.y>.5){
      float has=step(.34,s3)*step(.22,h31(vec3(cell.x,pn,3.)))*(1.-isB),fr=RECT(0.,1.75,.44,.90)*has,gl=RECT(0.,1.75,.27,.72)*has,board=step(s3,.66);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.72,fr);
      vec3 w=mix(vec3(.035,.040,.045),vec3(.40,.36,.29)*(.75+.4*n)*(.78+.22*step(.12,abs(fract(f.y*2.2)-.5))),board);
      w*=1.-.5*(1.-smoothstep(.02,.3,2.6-f.y))*(1.-board);diffuseColor.rgb=mix(diffuseColor.rgb,w,gl);
    }else{` + GROUND('vec3(.30,.30,.29)', 'vec3(.42,.27,.19)', 'vec3(.25,.26,.25)') + `}
    diffuseColor.rgb*=1.-.2*RECT(0.,3.12,3.,.08)*step(.5,cell.y+.6);
  }else{diffuseColor.rgb*=mix(.74,1.14,fbm(vWP*.4))*(.9+.2*vn(vWP*3.6));}`,
  },
};
