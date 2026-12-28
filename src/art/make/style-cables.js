// 共用风格套件 · 电缆网和小灯（STYLE.md §5）：从静默塔到每个街坊的灯龛（配电箱），沿楼角和路边架着，微微下垂；街坊守住，线上的小琥珀灯亮着，失守就灭。
// 全图的电缆是一个合并的条带网格（一次绘制调用，≤ 6,000 三角形），小灯和屋顶角灯是同一批点精灵（一次绘制调用）。不投影子，不参与规则。
// 不假设方格：只认点。给它塔、每个街坊的配电箱、一批可挂点（楼角、杆塔，任意位置），它自己找路；也可以直接给折线（routes），弯路、斜路都行。
// 街坊的明暗读一张 64×1 的贴图（r × 2 = 通电程度），就是 src/game/look.js 的 G.tCirc；所以游戏里换街坊状态时这里一行代码都不用跑。没有它时用 zoneTexture()。
import * as THREE from 'three';

/** 自己的一张街坊状态贴图（预览页、工具用）。set(states)：数组，1 = 守住，0 = 失守，中间值也行。uniform 给 buildCables 和 Lamps。 */
export function zoneTexture(n = 64) { const a = new Uint8Array(n * 4).fill(127), t = new THREE.DataTexture(a, n, 1); t.needsUpdate = true; return { uniform: { value: t }, set(s) { for (let i = 0; i < s.length && i < n; i++) a[i * 4] = Math.min(255, s[i] * 127.5); t.needsUpdate = true; } }; }

/**
 * 找路。o：{
 *   tower: { x, y, z }（电缆在塔上出线的位置：塔心和出线高度）, hubs: [{ x, y, z }]（塔周围的杆塔，可以没有；有的话电缆先从塔拉到杆塔）,
 *   relays: [{ x, y, z, zone }]（每个街坊的配电箱顶）, anchors: [{ x, y, z }]（可挂点）,
 *   maxSpan（两个挂点之间最远多少米，默认 34）, blocked(a, b)（这一跨不许拉：穿楼、压在路中间……；a、b 是挂点）, weight(a, b)（这一跨的代价倍数，默认 1；过街的给大一点） }
 * 返回 { spans: [{ a: [x, y, z], b: [x, y, z], zones: [..] }], missed: [zone]（没连上的街坊） }。同一跨上走着所有下游街坊的线，所以越靠近塔越粗。
 */
export function planCables(o) {
  const { tower, hubs = [], relays, anchors, maxSpan = 34, blocked = () => false, weight = () => 1 } = o, N = [{ ...tower, kind: 0 }, ...hubs.map(h => ({ ...h, kind: 1 })), ...anchors.map(a => ({ ...a, kind: 2 })), ...relays.map(r => ({ ...r, kind: 3 }))], n = N.length;
  const dist = new Float64Array(n).fill(Infinity), prev = new Int32Array(n).fill(-1), done = new Uint8Array(n), d2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z); dist[0] = 0;
  const cell = maxSpan, grid = new Map(), key = (x, z) => Math.floor(x / cell) * 8192 + Math.floor(z / cell); N.forEach((p, i) => { const k = key(p.x, p.z); grid.has(k) ? grid.get(k).push(i) : grid.set(k, [i]); });
  const link = (i, j) => { const a = N[i], b = N[j]; if (b.kind === 0 || a.kind === 3) return Infinity; if (a.kind === 0) return hubs.length ? (b.kind === 1 ? d2(a, b) : Infinity) : (b.kind === 2 && d2(a, b) < maxSpan * 1.7 ? d2(a, b) : Infinity); const l = d2(a, b); if (l > maxSpan || l < 0.5 || blocked(a, b)) return Infinity; return l * weight(a, b) + 5; };
  for (;;) {
    let u = -1; for (let i = 0; i < n; i++) if (!done[i] && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i; if (u < 0) break; done[u] = 1; if (N[u].kind === 3) continue;
    const near = N[u].kind === 0 ? N.map((_, i) => i) : (() => { const l = [], cx = Math.floor(N[u].x / cell), cz = Math.floor(N[u].z / cell); for (let a = cx - 1; a <= cx + 1; a++) for (let c = cz - 1; c <= cz + 1; c++) l.push(...(grid.get(a * 8192 + c) ?? [])); return l; })();
    for (const v of near) { if (done[v] || v === u) continue; const w = link(u, v); if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; prev[v] = u; } }
  }
  const edges = new Map(), missed = [];
  for (let i = 0; i < n; i++) { if (N[i].kind !== 3) continue; if (prev[i] < 0) { missed.push(N[i].zone); continue; } for (let v = i; prev[v] >= 0; v = prev[v]) { const k = prev[v] * n + v; let e = edges.get(k); if (!e) edges.set(k, e = { a: [N[prev[v]].x, N[prev[v]].y, N[prev[v]].z], b: [N[v].x, N[v].y, N[v].z], zones: [] }); e.zones.push(N[i].zone); } }
  return { spans: [...edges.values()], missed };
}
/** 直接给折线：routes：[{ zone, pts: [[x, y, z], ...] }]（从塔到配电箱，一个街坊一条；共用的那几段点要完全相同）。返回和 planCables 一样的 spans。 */
export function cablesFromRoutes(routes) { const edges = new Map(), k = p => p.map(v => v.toFixed(2)).join(); for (const { zone, pts } of routes) for (let i = 0; i + 1 < pts.length; i++) { const id = k(pts[i]) + '|' + k(pts[i + 1]); let e = edges.get(id); if (!e) edges.set(id, e = { a: pts[i], b: pts[i + 1], zones: [] }); e.zones.push(zone); } return { spans: [...edges.values()], missed: [] }; }

const PX = 'uniform vec2 uPx;';                                         // x：屏幕高（像素）× 投影的 y 缩放 ÷ 2；一个像素在距离 w 处是 w / x 米
function follow(mesh, u) { const v = new THREE.Vector2(); mesh.onBeforeRender = (r, s, cam) => { r.getDrawingBufferSize(v); u.value.set(v.y * cam.projectionMatrix.elements[5] / 2, 0); }; }

/** 小灯：电缆上的和屋顶角上的都加进这里，最后 build() 成一批点精灵。add(x, y, z, 街坊号, 大小米)。 */
export class Lamps {
  constructor() { this.p = []; this.z = []; this.s = []; }
  add(x, y, z, zone, size = 0.5) { this.p.push(x, y, z); this.z.push(zone); this.s.push(size); return this; }
  get count() { return this.z.length; }
  /** circ：街坊状态贴图的 uniform（G.tCirc 或 zoneTexture().uniform）；day：白昼（不加亮，画成小的琥珀点）；color：亮着的颜色。 */
  build({ circ, day = false, color = '#ffb25a', k = 1.5 }) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('aZ', new THREE.Float32BufferAttribute(this.z, 1)); g.setAttribute('aS', new THREE.Float32BufferAttribute(this.s, 1));
    const uPx = { value: new THREE.Vector2(500, 0) }, m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: day ? THREE.NormalBlending : THREE.AdditiveBlending, uniforms: { tCirc: circ, uPx, c: { value: new THREE.Color(color).multiplyScalar(day ? 1 : k) } },
      vertexShader: `attribute float aZ,aS;uniform sampler2D tCirc;${PX}varying float vP,vK;void main(){vP=min(texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.,1.);vec4 q=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;float s=aS*uPx.x/gl_Position.w*${day ? '1.6' : '3.2'};vK=min(s/${day ? '1.6' : '2.4'},1.);gl_PointSize=max(s,${day ? '1.6' : '2.4'});${day ? '' : 'if(vP<.02)gl_Position=vec4(2.,2.,2.,1.);'}}`,
      fragmentShader: day ? 'uniform vec3 c;varying float vP,vK;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(vec3(.13,.12,.11)*(1.-.35*r),(1.-smoothstep(.7,1.,r))*mix(.5,1.,vK));}'
        : 'uniform vec3 c;varying float vP,vK;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*vP*(exp(-r*r*9.)+.22*pow(max(1.-r,0.),2.))*mix(.55,1.,vK),1.);}' }));
    m.frustumCulled = false; m.layers.set(1); m.renderOrder = 3; m.name = 'styleLamps'; follow(m, uPx); return m;
  }
}

/**
 * 把 spans 做成网格。opt：{ circ（街坊状态贴图的 uniform）, day, lamps（Lamps，线上的小灯加进去）, lampEvery（隔多少米一盏；默认 0 = 只在每跨的挂点上放一盏，跨中间不放）, lampSize（默认 0.2）, width（一根线多宽，米，默认 0.13）, maxWires（一束最多画几根，默认 4）, sag（下垂系数，默认 1）, wire、live（线的颜色、通电时的微光） }
 * 返回 { mesh, tris, spans, wires, length（米） }。线太细时在着色器里撑到一个像素多宽并按比例变淡，所以全图视角里也是连续的细线，不闪。
 */
export function buildCables(plan, opt = {}) {
  const { circ, day = false, lamps = null, lampEvery = 0, lampSize = 0.2, width = 0.13, maxWires = 4, sag = 1, wire = '#14161a', live = '#6a4418' } = opt, p = [], sd = [], zz = [], ix = []; let wires = 0, length = 0; const seen = new Set();
  plan.spans.forEach((s, si) => {
    const [ax, ay, az] = s.a, [bx, by, bz] = s.b, dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz, by - ay), flatLen = Math.hypot(dx, dz) || 1, nx = -dz / flatLen, nz = dx / flatLen, k = s.zones.length, nw = Math.min(maxWires, k < 2 ? 1 : k < 4 ? 2 : k < 8 ? 3 : 4), seg = Math.max(3, Math.min(8, Math.round(len / 6)));
    const drop = t => 4 * t * (1 - t), dip = w => Math.min(len * 0.11, len * len * 0.0019 * sag * (1 + 0.3 * w)); length += len;
    for (let w = 0; w < nw; w++) { const off = (w - (nw - 1) / 2) * 0.34, zone = s.zones[w % k], d = dip(w), i0 = p.length / 3; wires++;
      for (let i = 0; i <= seg; i++) { const t = i / seg, x = ax + dx * t + nx * off * (0.4 + 0.6 * drop(t)), y = ay + (by - ay) * t - d * drop(t), z = az + dz * t + nz * off * (0.4 + 0.6 * drop(t)); for (const e of [-1, 1]) { p.push(x, y, z); sd.push(nx * e, 0, nz * e); zz.push(zone); } if (i) { const q = i0 + (i - 1) * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } }
    if (lamps && !lampEvery) { const key = `${Math.round(bx * 4)},${Math.round(by * 4)},${Math.round(bz * 4)}`; if (!seen.has(key)) { seen.add(key); lamps.add(bx, by - 0.12, bz, s.zones[0], lampSize); } }   // 默认：只在挂点上一盏，跨中间不放
    if (lamps && lampEvery) { const m = Math.max(1, Math.round(len / lampEvery)), d = dip(0); for (let i = 0; i < m; i++) { const t = (i + 0.5) / m; lamps.add(ax + dx * t, ay + (by - ay) * t - d * drop(t) - 0.15, az + dz * t, s.zones[(i + si) % k], 0.42); } }
  });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aSide', new THREE.Float32BufferAttribute(sd, 3)); g.setAttribute('aZ', new THREE.Float32BufferAttribute(zz, 1)); g.setIndex(ix);
  const uPx = { value: new THREE.Vector2(500, 0) }, mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { tCirc: circ, uPx, uW: { value: width / 2 }, cWire: { value: new THREE.Color(wire) }, cLive: { value: new THREE.Color(live) } },
    vertexShader: `attribute vec3 aSide;attribute float aZ;uniform sampler2D tCirc;uniform float uW;${PX}varying float vP,vA;void main(){vP=min(texelFetch(tCirc,ivec2(int(aZ+.5),0),0).r*2.,1.);vec4 c=projectionMatrix*viewMatrix*vec4(position,1.);float px=c.w/uPx.x,w=max(uW,px*.65);vA=uW/w;gl_Position=projectionMatrix*viewMatrix*vec4(position+aSide*w,1.);}`,
    fragmentShader: `uniform vec3 cWire,cLive;varying float vP,vA;void main(){gl_FragColor=vec4(${day ? 'cWire' : 'mix(cWire*.35,cLive,vP*.55)'},${day ? 'mix(.55,.95,vA)' : 'mix(.5,1.,vA)'});}` }));
  mesh.frustumCulled = false; mesh.layers.set(1); mesh.renderOrder = 2; mesh.name = 'cables'; follow(mesh, uPx);
  return { mesh, tris: ix.length / 3, spans: plan.spans.length, wires, length };
}
