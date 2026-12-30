// 第九日 · 工厂页 · 长产线（C-290 小样）：网页里实时画的坦克总装线。零件文件由 shop.py 写，里面带着工位表（来自 cars/<车>.json，C-303）：工位、名字、节奏都不写在这里；规格单 docs/design/ninth-day/specs/works/line-v2.md。
// 打包：node src/forge/line-build.mjs。改了模型或工位表：node tools/works.mjs anvil
//
// 一切都是时刻 t 的函数，没有累积的状态：T 秒一拍，前 MOVE 秒整条线走一格，剩下的时间各工位装自己的几件；第 s 个工位上的车永远装好了 s 以前的件，所以线能一直循环。
// 坐标：x 沿线，y 上，z 朝镜头；第 s 个工位（从 0 数）在 x = s * PITCH。
// 光：一套公式，不管多少个工位都一样贵。每个工位头顶一盏琥珀灯 = 一束平行光乘上按工位重复的圆斑；整个画面只要一张影子图。后墙那排灯是一条线光。
import * as THREE from 'three';
import { inflateSync } from 'three/examples/jsm/libs/fflate.module.js';

export const T = 24, MOVE = 3.4;
const V3 = THREE.Vector3, Mat4 = THREE.Matrix4, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const TABLE_Z = -9, PRIMER = '#525f70', PRIMER_D = '#3d4754';
/** 起步慢、刹车更慢。 */
const drive = x => { x = clamp(x, 0, 1); const a = .35; return x < a ? x * x / a : 1 - (1 - x) * (1 - x) / (1 - a); };

// ---------- 零件文件 ----------
function read() {
  const s = atob(window.LINE2), z = new Uint8Array(s.length); for (let i = 0; i < z.length; i++) z[i] = s.charCodeAt(i); window.LINE2 = null;
  const raw = inflateSync(z), hn = new DataView(raw.buffer, raw.byteOffset).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + hn))), out = { ...head, geo: {} }; let at = 4 + hn;
  for (const [g, { verts: n, idx: k, pieces }] of Object.entries(head.groups)) {
    const P = new Int16Array(n * 4), Q = new Int8Array(n * 4), I = new Uint32Array(k);
    for (let a = 0; a < 4; a++, at += 2 * n) for (let i = 0, v = 0; i < n; i++) { v = (v + (raw[at + i] | raw[at + n + i] << 8)) << 16 >> 16; P[i * 4 + a] = v; }
    for (let a = 0; a < 4; a++, at += n) for (let i = 0, v = 0; i < n; i++) { v = (v + raw[at + i]) << 24 >> 24; Q[i * 4 + a] = v; }
    for (let i = 0, top = 0; i < k; i++) { const v = top - (raw[at + i] | raw[at + k + i] << 8); I[i] = v; if (v === top) top++; } at += 2 * k;
    out.geo[g] = { P: new THREE.BufferAttribute(P, 4), Q: new THREE.BufferAttribute(Q, 4, true), I: new THREE.BufferAttribute(n > 65535 ? I : new Uint16Array(I), 1), by: Object.fromEntries(pieces.map(([name, from, count, x0, y0, z0, x1, y1, z1, bold]) => [name, { from, count, bold, lo: [x0, y0, z0], hi: [x1, y1, z1], c: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2] }])) };
  }
  return out;
}

// ---------- 材质：一种着色器 ----------
const VS = `attribute vec4 aP;attribute vec4 aQ;varying vec3 vW,vN,vL;varying float vA,vE;varying vec3 vC;varying vec4 vM;uniform vec4 uC[PAL];uniform vec4 uM[PAL];uniform float uNos;
void main(){vec4 p=vec4(aP.xyz*.001,1.);vL=p.xyz;mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
float k=aP.w;int i=int(floor(k*.5+.01));vE=k-2.*float(i);vC=uC[i].rgb;vM=uM[i];vA=aQ.w;vec4 w=m*p;if(uNos>-.5)vA=floor((p.x+w.x-p.x)/PITCH+.5);vW=w.xyz;vN=mat3(m)*aQ.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const LIGHT = `uniform sampler2D tS;uniform mat4 uS;uniform vec3 uL;uniform vec2 uTexel;
float tap(vec2 u,float z){return step(z,textureLod(tS,u,0.).x);}
float shade(vec3 p,vec3 n){vec4 q=uS*vec4(p+n*.05,1.);vec3 s=q.xyz;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)return 1.;float z=s.z-.0012;vec2 f=fract(s.xy/uTexel-.5),b=(floor(s.xy/uTexel-.5)+.5)*uTexel;float r=0.;
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 w=vec2(x==-1?1.-f.x:x==1?f.x:1.,y==-1?1.-f.y:y==1?f.y:1.);r+=w.x*w.y*tap(b+vec2(x,y)*uTexel,z);}return r*.25;}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 lit(vec3 c,vec3 p,vec3 n,float ao,vec4 m,vec3 eye){
 vec2 g=p.xz-uL.xz*(p.y/uL.y);float sx=mod(g.x+PITCH*.5,PITCH)-PITCH*.5;
 float r1=length(vec2(sx-.1,(g.y+.4)*.98)),r2=length(vec2(sx,(g.y+9.2)*1.05));
 float pool=smoothstep(5.3,4.95,r1)+smoothstep(4.3,3.6,r2)*1.3*step(g.y,-5.4)*step(abs(floor(g.x/PITCH+.5)-BAYM),BAYR);
 float up=smoothstep(3.,9.,p.y)*step(-8.,p.z);pool=max(pool,up*.55);
 float sh=pool>.001?shade(p,n):1.;
 vec3 amb=vec3(.011,.023,.043)*2.7*(.6+.4*n.y)*ao;
 float gapw=smoothstep(0.,2.,p.y);vec3 e=amb;e+=vec3(.20,.42,.74)*.30*max(dot(n,normalize(vec3(-.29,.91,-.29))),0.)*ao;e+=vec3(.21,.37,.56)*.24*max(dot(n,normalize(vec3(-.65,.55,.5))),0.)*ao;
 e+=vec3(1.,.5,.2)*.16*smoothstep(-10.,-12.5,p.z)*max(n.z,0.)*ao*gapw;float d=max(dot(n,uL),0.);vec3 lamp=mix(vec3(1.,.555,.255),vec3(.43,.35,.33),min(m.z,1.));e+=lamp*3.*d*pool*sh*mix(.45,1.,ao);e+=lamp*.055*pool*ao*(.6+.4*n.y);
 vec2 w=vec2(10.5-p.y,-12.9-p.z);float dl=length(w)+.35;float sxb=mod(p.x+PITCH*.5,PITCH)-PITCH*.5;float gap=mix(1.,.35+.65*smoothstep(4.6,3.6,abs(sxb)),smoothstep(5.,1.,dl));
 vec3 wd=vec3(0.,w.x,w.y+.55)/dl;e+=vec3(1.,.48,.145)*2.7*max(dot(n,normalize(wd)),0.)/(dl+.9)*gap*ao*step(p.y,10.7);
 vec3 h=normalize(uL+eye);float gl=mix(60.,14.,m.x);float s=pow(max(dot(n,h),0.),gl)*(gl+8.)*.02*(1.-m.x*.7);vec3 sc=mix(vec3(.04),c,m.y);
 return c*(1.-m.y*.3)*e+sc*lamp*s*2.*pool*sh*d+sc*vec3(.2,.42,.74)*pow(max(dot(n,normalize(normalize(vec3(-.29,.91,-.29))+eye)),0.),10.)*.35*ao;}
vec3 film(vec3 c){return mix(c,1.-exp(-c*1.0),smoothstep(.55,1.5,max(c.r,max(c.g,c.b))));}`;
const FS = `precision highp float;varying vec3 vW,vN,vL,vC;varying float vA,vE;varying vec4 vM;uniform float uPaint,uShow,uLit,uNos,uGlow;uniform vec3 uPr,uPd,uMine;${LIGHT}
void main(){vec3 c=vC;vec4 m=vM;float dir=uShow>50.?1.:uShow;if(uShow<50.&&vL.x>uShow)discard;
 if(m.z>.5&&uPaint<50.){float wet=smoothstep(-.05,.35,vL.x-uPaint+.10*sin(vL.y*7.+vL.z*5.));c=mix(c,m.z>1.5?uPd:uPr,wet);m.z*=1.-wet;}
 c=mix(c,min(c*1.9+.02,vec3(1.)),vE*.55);vec3 n=normalize(vN),eye=normalize(cameraPosition-vW);float ao=uNos>-.5?1.:vA*1.0;vec3 o=lit(c,vW,n,ao*ao*.7+ao*.3,m,eye);
 if(m.w>.5){float on=m.w>1.5?uGlow:uLit;o=mix(o*.45,vC*3.2,on);}
 if(uNos>-.5&&abs(vA-uMine.x)<.5)o=vec3(1.,.72,.36)*(1.05+.12*uMine.y);
 gl_FragColor=vec4(film(o),1.);
 #include <colorspace_fragment>
}`;
const DVS = `attribute vec4 aP;void main(){mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
gl_Position=projectionMatrix*viewMatrix*m*vec4(aP.xyz*.001,1.);}`;

export function mount(el, opt = {}) {
  let still = opt.still ?? matchMedia('(prefers-reduced-motion: reduce)').matches;                    // 系统设置中途改了也跟着变（见最下面）
  const D = read(), ST = D.line.stations.map(s => ({ ...s })), N = ST.length, FEED = ST.flatMap((s, i) => (i && s.parts.length ? [i] : [])), PAINT = ST.findIndex(s => s.dev === 'paint'), MARK = ST.findIndex(s => s.dev === 'mark'), LAMP = ST.findIndex(s => s.dev === 'lamp'), TWO = ST[MARK].marks, LAST = ST.flatMap(s => s.parts.map(n => (s.far ? n.replace(/L$/, 'R') : n))).at(-1), HEAVY = new Set(D.line.heavy), GRAB = D.line.grab, LIGHTS = D.line.lights;      // 工位表跟着零件文件来：FEED 有料口的工位，PAINT、MARK、LAMP 三个收尾的工位
  const P = D.pitch, canvas = el, calm = matchMedia('(prefers-reduced-motion: reduce)'), speed = +(opt.speed || 1);
  const gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.keep }); gl.setClearColor('#04070b'); gl.info.autoReset = false;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(2 * Math.atan(.12 / (opt.long ? 8 : 1)) * 180 / Math.PI, 3, opt.long ? 400 : 4, opt.long ? 900 : 260);
  // 颜色表
  const mats = [...D.mats, ['road', '#515464', .85, 0]], pal = mats.length, lin = h => new THREE.Color(h), L = new V3(2.1, 13.8, 6.1).normalize();
  const shared = {
    uC: { value: mats.map(m => { const c = lin(m[1]); return new THREE.Vector4(c.r, c.g, c.b, 1); }) }, uM: { value: mats.map(m => new THREE.Vector4(m[2], m[3], m[0] === 'green' ? 1 : m[0] === 'greenDark' ? 2 : 0, m[0] === 'lamp' ? 1 : m[0] === 'amber' ? 1 : 0)) },
    tS: { value: null }, uS: { value: new Mat4() }, uL: { value: L }, uTexel: { value: new THREE.Vector2() }, uPr: { value: lin(PRIMER) }, uPd: { value: lin(PRIMER_D) }, uMine: { value: new V3(-9, 0, 0) },
  };
  const mk = (own = {}, more = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, defines: { PAL: pal, PITCH: P.toFixed(3), BAYM: ((FEED[0] + FEED.at(-1)) / 2).toFixed(2), BAYR: ((FEED.at(-1) - FEED[0]) / 2 + .1).toFixed(2) }, uniforms: { ...shared, uPaint: { value: 99 }, uShow: { value: 99 }, uLit: { value: 1 }, uGlow: { value: 1 }, uNos: { value: -1 }, ...own }, ...more });
  const plain = mk(), depth = new THREE.ShaderMaterial({ vertexShader: DVS, fragmentShader: 'void main(){gl_FragColor=vec4(1.);}' });
  const geo = (g, from, count, I) => { const b = new THREE.BufferGeometry(); b.setAttribute('aP', g.P); b.setAttribute('aQ', g.Q); b.setIndex(I ?? g.I); b.setDrawRange(from, count); b.boundingSphere = new THREE.Sphere(new V3(), 1e6); return b; };
  for (const g in D.geo) D.geo[g].name = g; const car = D.geo.car, works = D.geo.works, cp = car.by, names = Object.keys(cp), endOf = n => cp[n].from + cp[n].count;
  const WHOLE = new Set(ST.filter(s => s.whole).flatMap(s => s.parts.flatMap(n => [n, n.replace(/L$/, 'R')])));
  /** 影子图里看不出的小三角形（边长几厘米的）和细件（顺序表的 fine：螺栓、把手、吊环）不画。同一份顶点，另一份编号；at[i] 是原来画到第 i 个编号时这里画到第几个。 */
  const thinOf = new Map(), thinAll = (g, min = 9000) => { const key = min + g.name; if (thinOf.has(key)) return thinOf.get(key); const A = g.I.array, p = g.P.array, out = [], at = new Uint32Array(A.length + 1), wheels = min < 9000 && g.by ? Object.keys(g.by).filter(n => WHOLE.has(n)).map(n => [g.by[n].from, g.by[n].from + g.by[n].count]) : [], fine = new Uint8Array(A.length / 3); for (const p of Object.values(g.by ?? {})) fine.fill(1, (p.from + p.bold) / 3, (p.from + p.count) / 3); for (let i = 0; i < A.length; i += 3) { at[i] = at[i + 1] = at[i + 2] = out.length; const [a, b, c] = [A[i] * 4, A[i + 1] * 4, A[i + 2] * 4], x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], u = p[c] - p[a], v = p[c + 1] - p[a + 1], w = p[c + 2] - p[a + 2]; if (wheels.some(([a, b]) => i >= a && i < b) || (!fine[i / 3] && Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u) > min)) out.push(A[i], A[i + 1], A[i + 2]); } at[A.length] = out.length; const q = { I: new THREE.BufferAttribute(new A.constructor(out), 1), at }; thinOf.set(key, q); return q; };
  const thin = (g, from, count, min) => { const q = thinAll(g, min), b = geo(g, 0, 0, q.I); b.userData = { at: q.at }; b.setDrawRange(q.at[from], q.at[from + count] - q.at[from]); return b; };
  /** 触屏上省的（C-299，规格单「接入」）：far 远侧那排托架上的件不画；small 看整条线时，小到一两个像素的三角形不画，放大过 1.5 倍就画全；half 影子图隔一帧更新一次；slim 影子图里不画油缸、夹具这些细件，小三角形的门槛也高一档。轮子的盘面是一圈细三角形，去掉会变黑，所以轮子不减。 */
  const touch = matchMedia('(pointer: coarse)').matches, cut = opt.cut ?? { far: touch, small: touch, half: touch, slim: touch }, FINE = 1.5, low = []; let few = false;
  const lower = (m, g, from, count) => { m.userData.low = thin(g, from, count, SMALL); low.push(m); }, SMALL = 4000, SHADE = cut.slim ? 36000 : 9000;
  const solid = [];                                                   // 投影子的
  const inst = (name, max, cast = true, mat = plain) => { const p = works.by[name], m = new THREE.InstancedMesh(geo(works, p.from, p.count), mat, max); m.frustumCulled = false; m.count = 0; scene.add(m); if (cast) { solid.push(m); m.userData.thin = thin(works, p.from, p.count, SHADE); m.userData.slim = /lift|reach|tool/.test(name); } if (touch || opt.cut) lower(m, works, p.from, p.count); m.name = name; return m; };
  const put = (m, x, y = 0, z = 0) => { tmp.makeTranslation(x, y, z); m.setMatrixAt(m.count++, tmp); }, tmp = new Mat4();

  // 车间。传送带的钢板在灯下反光，渲图里是亮的：单给它一个亮一档的颜色
  const belt = mk({ uC: { value: shared.uC.value.map((c, i) => { if (mats[i][0] !== 'gun') return c; const k = lin('#55575b'); return new THREE.Vector4(k.r, k.g, k.b, 1); }) } });
  const floorG = new THREE.BufferGeometry(), road = mats.length - 1; floorG.setAttribute('aP', new THREE.BufferAttribute(new Int16Array([-30000, 0, 30000, road * 2, 30000, 0, 30000, road * 2, 30000, 0, -14000, road * 2, -30000, 0, -14000, road * 2]), 4)); floorG.setAttribute('aQ', new THREE.BufferAttribute(new Int8Array(Array(4).fill([0, 127, 0, 127]).flat()), 4, true)); floorG.setIndex([0, 1, 2, 0, 2, 3]); floorG.boundingSphere = new THREE.Sphere(new V3(), 1e6);
  const floor = new THREE.InstancedMesh(floorG, plain, 5); floor.frustumCulled = false; floor.count = 0; for (let i = 0; i < 5; i++) put(floor, -40 + i * 60); scene.add(floor);
  const open = s => FEED.includes(s), FROM = -4, TO = N + 4, I = { bayO: inst('bayO', 24, false), bayC: inst('bayC', 24, false), slats: inst('slats', 26, false, belt), bars: inst('bars', 3, false), booth: inst('booth', 2, false), crane: inst('crane', 3, false), table: inst('table', FEED.length), skid: inst('skid', 24), gantry: inst('gantry', 2), trolley: inst('trolley', 3), hook: inst('hook', 3), cable: inst('cable', 12), toolS: inst('toolS', 4), toolL: inst('toolL', 4), toolT: inst('toolT', 6) };
  const nosP = D.geo.nos.by, nos = [];
  { const g = D.geo.nos; for (const p of Object.values(nosP)) { const m = new THREE.Mesh(geo(g, p.from, p.count), mk({ uNos: { value: 1 } })); m.frustumCulled = false; m.position.x = nos.length * P; scene.add(m); nos.push(m); } }
  // 机械臂
  const armSets = {}; for (const a of ['a', 'b']) { armSets[a] = {}; for (const j of ['_ped', '_yaw', '_shoulder', '_elbow', '_wrist', '_liftA', '_liftB', '_reachA', '_reachB']) armSets[a][j] = inst(a + j, 5); }
  // 光晕
  const glowG = new THREE.PlaneGeometry(1, 1), glowM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: {}, vertexShader: `varying vec2 vU;varying vec3 vC;void main(){vU=uv*2.-1.;vC=instanceColor;vec4 c=viewMatrix*vec4(instanceMatrix[3].xyz,1.);c.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);c.z+=.6;gl_Position=projectionMatrix*c;}`.replace('varying vec2', '\nvarying vec2'), fragmentShader: `varying vec2 vU;varying vec3 vC;void main(){float r=length(vU);float a=pow(max(1.-r,0.),2.4);gl_FragColor=vec4(vC*a,1.);}` });
  const glow = new THREE.InstancedMesh(glowG, glowM, 120); glow.frustumCulled = false; glow.setColorAt(0, new THREE.Color(1, 1, 1)); glow.renderOrder = 5; scene.add(glow); const gc = new THREE.Color();
  const shine = (x, y, z, w, h, r, g, b) => { if (glow.count >= 120) return; tmp.makeScale(w, h, 1).setPosition(x, y, z); glow.setMatrixAt(glow.count, tmp); glow.setColorAt(glow.count++, gc.setRGB(r, g, b)); };

  // 远侧的件：排在随车托架上，跟着车走；装掉一件少画一段。位移写死在一份单独的顶点里，一辆车只画一次。
  const right = []; for (const s of ST) if (s.far) for (const n of s.parts) right.push(n.replace(/L$/, 'R')); const outs = Object.fromEntries(ST.flatMap(s => (s.far ? s.parts.map(n => [n.replace(/L$/, 'R'), s.far]) : []))), outBy = n => outs[n];
  const kitI = [], kitP = car.P.array.slice(), kitAt = {}; { const done = new Set(); for (const n of right) { kitAt[n] = kitI.length; const p = cp[n]; for (let i = p.from; i < p.from + p.count; i++) { const v = car.I.array[i]; kitI.push(v); if (!done.has(v)) { done.add(v); kitP[v * 4 + 2] -= outBy(n) * 1000; } } } }
  const map = new Map(), kP = [], kQ = [], kI = kitI.map(v => { if (!map.has(v)) { map.set(v, map.size); kP.push(...kitP.subarray(v * 4, v * 4 + 4)); kQ.push(...car.Q.array.subarray(v * 4, v * 4 + 4)); } return map.get(v); });
  const kit = { name: 'kit', P: new THREE.BufferAttribute(new Int16Array(kP), 4), Q: new THREE.BufferAttribute(new Int8Array(kQ), 4, true), I: new THREE.BufferAttribute(new Uint16Array(kI), 1) };

  // 车
  const raw = () => ({ uPaint: { value: -99 }, uLit: { value: 0 }, uGlow: { value: 0 } }), rawM = mk(raw()), CARS = [];
  const mesh = (g, m, src) => { const o = new THREE.Mesh(g, m); o.frustumCulled = false; scene.add(o); if (src) { solid.push(o); o.userData.thin = thin(src, 0, 0, SHADE); if (touch || opt.cut) lower(o, src, 0, 0); } return o; };
  for (let s = 0; s <= N + 1; s++) { const own = { uPaint: { value: -99 }, uLit: { value: 0 }, uGlow: { value: 0 } }; const o = { s, own, body: mesh(geo(car, 0, 0), mk(own), car), rack: mesh(geo(kit, 0, 0), rawM, kit) }; if (s >= MARK) { const po = { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }; o.ms = { value: 99 }; o.mn = { value: 99 }; o.stripes = mesh(geo(car, cp[TWO[0]].from, cp[TWO[0]].count), mk({ uShow: o.ms }, po)); o.number = mesh(geo(car, cp[TWO[1]].from, cp[TWO[1]].count), mk({ uShow: o.mn }, po)); } CARS.push(o); }
  // 手里、料台上、正从远侧推进来的件
  for (const s of ST) { s.i = ST.indexOf(s); s.go = {}; for (const n of s.parts) s.go[n] = mesh(geo(car, cp[n].from, cp[n].count), rawM, car); if (s.far) for (const n of s.parts) { const r = n.replace(/L$/, 'R'); s.go[r] = mesh(geo(car, cp[r].from, cp[r].count), rawM, car); } }

  // ---------- 每个工位一拍里的动作 ----------
  /** 过点的光滑曲线，不过冲；同一个值连着两次就是停住。 */
  const curve = keys => { const n = keys.length, sl = c => keys.map((k, i) => { if (!i || i === n - 1) return 0; const l = (k[c] - keys[i - 1][c]) / (k[0] - keys[i - 1][0]), r = (keys[i + 1][c] - k[c]) / (keys[i + 1][0] - k[0]); return l * r <= 0 ? 0 : 2 * l * r / (l + r); }), S = [0, sl(1), sl(2), sl(3)]; return t => { let i = 0; while (i < n - 2 && keys[i + 1][0] <= t) i++; const a = keys[i], b = keys[i + 1], h = b[0] - a[0], s = clamp((t - a[0]) / h, 0, 1), s2 = s * s, s3 = s2 * s; return [1, 2, 3].map(c => (2 * s3 - 3 * s2 + 1) * a[c] + (s3 - 2 * s2 + s) * h * S[c][i] + (3 * s2 - 2 * s3) * b[c] + (s3 - s2) * h * S[c][i + 1]); }; };
  const LAND = [];
  for (const s of ST) {
    s.x = s.i * P; if (!s.parts.length) continue; const n = s.parts.length, from = MOVE + .3 + s.wait, len = (T - .5 - from - s.rest) / n, arm = s.dev !== 'crane', side = !!s.side, f = s.flip ? -1 : 1;
    s.base = [f * 3.9, -5.6]; s.jobs = []; let q = 0;
    const cyl = p => arm ? (() => { let a = Math.atan2(-(p[2] - s.base[1]), p[0] - s.base[0]); if (f > 0) a = (a + 2 * Math.PI) % (2 * Math.PI); else if (a > Math.PI * .75) a -= 2 * Math.PI; return [a, Math.hypot(p[0] - s.base[0], p[2] - s.base[1]), p[1]]; })() : p, K = [], key = (t, p) => K.push([t, ...cyl(p)]);
    s.parts.forEach((name, i) => {
      const p = cp[name], c = p.c, seat = side ? [c[0], c[1], GRAB[name] ?? p.hi[2]] : [c[0], GRAB[name] ?? p.hi[1], c[2]], zs = p.hi[2] - p.lo[2]; if (i) q += Math.max(2.5, zs / 2 + s.jobs[i - 1].zs / 2 + .5);
      const hold = [-c[0], 1.02 - p.lo[1], TABLE_Z - c[2]], pick = !s.i ? [0, 15.5, 0] : seat.map((v, j) => v + hold[j]), t0 = from + i * len, job = { name, c, seat, hold, pick, zs, q, grip: t0 + len * .27, land: t0 + len * .84, t0, len };
      s.jobs.push(job); LAND.push([+job.land.toFixed(2), s.i + 1, name]);
    });
    s.long = q;
    const tall = s.tall ? 4.6 : 3.7, mid = [0, tall, -2.6], add = (a, x, y, z) => [a[0] + x, a[1] + y, a[2] + z], J = s.jobs, hull = !s.i;
    if (hull) { const j = J[0], g = 4; j.grip = -1; j.land = 14; key(0, j.pick); key(MOVE, j.pick); key(MOVE + g + 3, add(j.seat, 0, 1.5, 0)); key(12.2, add(j.seat, 0, .3, 0)); key(12.7, add(j.seat, 0, .3, 0)); key(14, j.seat); key(14.9, j.seat); key(17, add(j.seat, 0, 1.6, 0)); key(T, j.pick); LAND[0][0] = 14; }
    else {
      const last = J[n - 1], end = side ? add(last.seat, 0, tall + .4 - last.seat[1], .9) : add(last.seat, 0, Math.max(1.6, tall + .3 - last.seat[1]), 0), home = add(J[0].pick, 0, 1.7, 0);
      key(0, side ? [end[0] * .6, tall + .6, -1] : end); key(MOVE * .85, home);
      J.forEach((j, i) => {
        const at = k => j.t0 + j.len * k, near = side ? [0, .06, .75] : [0, .95, 0], hov = side ? [0, .02, .22] : [0, .24, 0], over = (a, b, h) => [(a[0] + b[0]) / 2, h, -3.6];
        key(at(.19), add(j.pick, 0, side ? .8 : .6, 0)); key(at(.255), j.pick); key(at(.29), j.pick); key(at(.38), add(j.pick, 0, 1.3, 0));
        key(at(.5), over(j.pick, j.seat, side ? tall : Math.max(j.pick[1] + 1.4, j.seat[1] + 1.3))); if (side) key(at(.585), [j.seat[0], tall - .5, 1.6 + .9]);
        key(at(.68), add(j.seat, ...near)); key(at(.735), add(j.seat, ...hov)); key(at(.765), add(j.seat, ...hov)); key(at(.84), j.seat); key(at(.87), j.seat); key(at(.93), add(j.seat, ...near));
        if (i < n - 1) key(at(1.05), over(J[i + 1].pick, j.seat, side ? tall : Math.max(j.pick[1] + 1.5, j.seat[1] + 1.4)));
      }); key(T, side ? [end[0] * .6, tall + .6, -1] : end);
    }
    s.path = curve(K); s.keys = K;
    s.pos = t => { const v = s.path(t); return arm ? [s.base[0] + v[1] * Math.cos(v[0]), v[2], s.base[1] - v[1] * Math.sin(v[0])] : v; };
  }
  LAND.sort((a, b) => a[0] - b[0]);

  // ---------- 机械臂的反解 ----------
  const X = new Mat4(), Y = new Mat4(), Z = new Mat4(), va = new V3(), vb = new V3(), vx = new V3(), vy = new V3(), vz = new V3(); let reach = 0;
  const strut = (set, pa, pb) => { for (const [m, a, b] of [[set[0], pa, pb], [set[1], pb, pa]]) { vx.subVectors(b, a).normalize(); vz.crossVectors(vx, vy.set(0, 1, 0)).normalize(); vy.crossVectors(vz, vx); tmp.makeBasis(vx, vy, vz).setPosition(a); m.setMatrixAt(m.count++, tmp); } };
  const drawArm = (kind, bx, bz, w) => {
    const A = D.arms[kind], S = armSets[kind], d = Math.hypot(w[0] - bx, w[2] - bz), dy = w[1] - A.hs; let r = Math.hypot(d, dy); reach = Math.max(reach, r / (A.L1 + A.L2)); r = Math.min(r, (A.L1 + A.L2) * .998);
    const a1 = Math.atan2(dy, d) + Math.acos(clamp((A.L1 ** 2 + r * r - A.L2 ** 2) / (2 * A.L1 * r), -1, 1)), a2 = a1 - (Math.PI - Math.acos(clamp((A.L1 ** 2 + A.L2 ** 2 - r * r) / (2 * A.L1 * A.L2), -1, 1))), yaw = Math.atan2(-(w[2] - bz), w[0] - bx);
    const set = (j, m) => S[j].setMatrixAt(S[j].count++, m), pin = (n, m) => new V3(...A.pins[n]).applyMatrix4(m);
    set('_ped', tmp.makeTranslation(bx, 0, bz)); X.makeRotationY(yaw).setPosition(bx, .9, bz); set('_yaw', X); const l1 = pin('liftA', X);
    Y.makeRotationZ(a1).setPosition(0, A.hs - .9, 0).premultiply(X); set('_shoulder', Y); const l2 = pin('liftB', Y), r1 = pin('reachA', Y);
    Z.makeRotationZ(a2 - a1).setPosition(A.L1, 0, 0).premultiply(Y); set('_elbow', Z); const r2 = pin('reachB', Z);
    tmp.makeRotationZ(-a2).setPosition(A.L2, 0, 0).premultiply(Z); set('_wrist', tmp); strut([S._liftA, S._liftB], l1, l2); strut([S._reachA, S._reachB], r1, r2);
  };

  // ---------- 镜头 ----------
  const AZ = (opt.long ? 4 : 16) * Math.PI / 180, FAR = opt.long ? 8 : 1, EL = 15 * Math.PI / 180, look = { x: 0, z: 1, vx: 0 }, LIM = { x: [0, (N - 1) * P], z: [.72, 6] }; let touched = false, mine = -1; const mineAt = p => p == null ? -1 : Math.min(N - 1, Math.floor(clamp(+p, 0, 1) * N)); mine = mineAt(opt.p); shared.uMine.value.x = mine;
  const home = () => ({ x: clamp((mine < 0 ? 2 : mine) * P + (mine < 0 ? 0 : .8), ...LIM.x), z: 1 }); Object.assign(look, home());
  let W = 0, H = 0, range = [0, 0];
  const width = (z = look.z) => 2 * .12 * 78 / z * (W / H) / Math.cos(AZ);
  const aim = () => {
    const k = clamp((look.z - 1) / 2.2, 0, 1), at = [look.x + 1.2 * (1 - k), 3.2 - 1.55 * k, -.9 + .9 * k], d = 78 / look.z * FAR; cam.position.set(at[0] + Math.sin(AZ) * Math.cos(EL) * d, at[1] + Math.sin(EL) * d, at[2] + Math.cos(AZ) * Math.cos(EL) * d); cam.lookAt(...at); cam.updateMatrixWorld();
    let a = 1e9, b = -1e9; for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (const z of [-15, 5]) { va.set(u, v, .5).unproject(cam).sub(cam.position); const t = (z - cam.position.z) / va.z, x = cam.position.x + va.x * t; a = Math.min(a, x); b = Math.max(b, x); } range = [a, b];
  };
  const size = () => { const r = canvas.getBoundingClientRect(); if (!r.width) return; W = r.width; H = r.height; let d = Math.min(devicePixelRatio || 1, 2); const cap = matchMedia('(pointer: coarse)').matches ? 1.5e6 : 5e6; d = Math.min(d, Math.sqrt(cap / (W * H))); gl.setPixelRatio(d); gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); dirty = true; };

  // ---------- 影子 ----------
  const SW = 2048, SH = 1024, sun = new THREE.OrthographicCamera(-1, 1, 14, -12, 1, 80), rt = new THREE.WebGLRenderTarget(SW, SH, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); rt.depthTexture = new THREE.DepthTexture(SW, SH, THREE.UnsignedIntType); shared.tS.value = rt.depthTexture; shared.uTexel.value.set(1 / SW, 1 / SH); sun.up.set(0, L.z, -L.y);      // 沿线的边在影子图里正好是横的，不出锯齿
 
  const shadows = () => {
    const a = Math.max(range[0], look.x - 60) - 2, b = Math.min(range[1], look.x + 60) + 4, w = Math.ceil((b - a) / 2), c = Math.round((a + b) / 2 / (2 * w / SW)) * (2 * w / SW); sun.left = -w; sun.right = w; sun.position.set(c, 0, -3).addScaledVector(L, 40); sun.lookAt(c, 0, -3); sun.updateProjectionMatrix(); sun.updateMatrixWorld();
    shared.uS.value.makeTranslation(.5, .5, .5).multiply(tmp.makeScale(.5, .5, .5)).multiply(sun.projectionMatrix).multiply(sun.matrixWorldInverse);
    const was = scene.children.map(o => o.visible); for (const o of scene.children) if (!o.userData.thin || (cut.slim && o.userData.slim)) o.visible = false; const full = solid.map(o => { const g = o.geometry, q = o.userData.thin, d = g.drawRange, at = q.userData.at; q.setDrawRange(at[d.start], at[d.start + d.count] - at[d.start]); o.geometry = q; return g; }); scene.overrideMaterial = depth; gl.setRenderTarget(rt); gl.clear(); gl.render(scene, sun); gl.setRenderTarget(null); scene.overrideMaterial = null; solid.forEach((o, i) => { o.geometry = full[i]; }); scene.children.forEach((o, i) => { o.visible = was[i]; });
  };

  // ---------- 一帧 ----------
  let clock = opt.t != null ? +opt.t : still ? 12.6 : 9, dirty = true, frames = 0, lastX = 1e9, lastZ = 1e9; const api = { cut };
  const seen = x => x > range[0] - 6 && x < range[1] + 6;
  const thud = (t, land, k) => { const u = t - land; return u < 0 || u > .9 ? 0 : -k * Math.exp(-u * 5) * Math.sin(u * 13); };      // 落位时车身往下一沉再弹回
  function pose() {
    few = cut.far && look.z < FINE; const t = ((clock % T) + T) % T, mv = drive(t / MOVE), slide = (mv - 1) * P; aim();
    for (const m of Object.values(I)) m.count = 0; for (const s of Object.values(armSets)) for (const m of Object.values(s)) m.count = 0; glow.count = 0;
    for (let s = FROM; s <= TO; s++) { const x = s * P; if (!seen(x) && !seen(x + P)) continue; put(open(s) ? I.bayO : I.bayC, x); put(I.slats, x + slide); if (s === N - 1 || s === N) put(I.bars, x); for (const q of [-3, 0, 3]) shine(x + q, 10.55, -14, 4.6, 2.3, .38, .19, .055); }
    for (let i = 0; i < N; i++) { nos[i].visible = seen(i * P); nos[i].material.uniforms.uNos.value = 1; }
    for (let s = FROM; s <= N + 2; s++) if (seen(s * P + slide)) put(I.skid, s * P + slide);
    // 车
    for (const o of CARS) {
      const s = o.s, x = s * P + slide, st = ST[s], on = seen(x); let from = 0, rack = 0, dip = 0; o.body.visible = o.rack.visible = on; if (o.stripes) { o.stripes.visible = on; o.number.visible = on; } if (!on) { continue; }
      for (let i = 0; i < Math.min(s, N); i++) { for (const n of ST[i].parts) from = Math.max(from, endOf(ST[i].far ? n.replace(/L$/, 'R') : n)); if (ST[i].far) rack += ST[i].parts.length; }
      if (st?.jobs) for (const j of st.jobs) { if (t >= j.land) { from = Math.max(from, endOf(j.name)); dip += thud(t, j.land, HEAVY.has(j.name) ? .06 : .025); } if (st.far) { const r = j.name.replace(/L$/, 'R'), a = j.land + .35, b = a + 1.3; if (t >= a) rack++; const g = st.go[r]; g.visible = t >= a && t < b && !few; if (g.visible) g.position.set(x, dip, -outBy(r) * (1 - smooth((t - a) / 1.3))); if (t >= b) from = Math.max(from, endOf(r)); } }
      if (s >= N - 1) from = endOf(LAST); from = Math.min(from, endOf(LAST));
      o.body.geometry.setDrawRange(0, from); o.body.visible = from > 0; o.body.position.set(x, dip, 0); const k0 = rack < right.length ? kitAt[right[rack]] : kI.length; o.rack.geometry.setDrawRange(k0, kI.length - k0); o.rack.visible = k0 < kI.length && !few; o.rack.position.set(x, 0, 0);
      const U = o.own; U.uPaint.value = s < PAINT ? -99 : s > PAINT ? 99 : t < MOVE + 1 ? -99 : -4.6 + 9.6 * clamp((t - MOVE - 1) / 14, 0, 1); if (s === PAINT && t > MOVE + 15.2) U.uPaint.value = 99;
      if (o.stripes) { o.stripes.position.copy(o.body.position); o.number.position.copy(o.body.position); o.ms.value = s > MARK ? 99 : t < MOVE + 1 ? -40 : -4.6 + 9.6 * clamp((t - MOVE - 1) / 8, 0, 1); o.mn.value = s > MARK ? 99 : t < MOVE + 10 ? -40 : -4.6 + 9.6 * clamp((t - MOVE - 10) / 8, 0, 1); }
      const lamp = s > LAMP ? 1 : s < LAMP ? 0 : smooth((t - 11) / .25), head = s > LAMP ? 1 : s < LAMP ? 0 : smooth((t - 8) / .25) * .35 + smooth((t - 14) / .2) * .65; U.uLit.value = Math.max(lamp * .0 + head, 0);
      if (head > 0) { const [hx, hy, hz] = LIGHTS.head, [bx, by, bz] = LIGHTS.beacon; for (const z of [-hz, hz]) shine(x + hx, hy, z, 2.6 * head, 1.5 * head, .8, .62, .34); shine(x + bx, by, bz, 2.2 * head, 1.7 * head, .75, .34, .07); }
    }
    // 工位
    for (const s of ST) {
      const x = s.x, on = seen(x); if (s.dev === 'paint' || s.dev === 'mark') {
        if (!on) continue; put(I.booth, x); const w = s.dev === 'paint' ? [[0, -4.9], [MOVE, -4.9], [MOVE + 1, -4.6], [MOVE + 15, 5], [T, -4.9]] : [[0, -4.9], [MOVE, -4.9], [MOVE + 1, -4.6], [MOVE + 9, 5], [MOVE + 9.9, -4.6], [MOVE + 10, -4.6], [MOVE + 18, 5], [T, -4.9]]; let i = 0; while (i < w.length - 2 && w[i + 1][0] <= t) i++; const u = clamp((t - w[i][0]) / (w[i + 1][0] - w[i][0]), 0, 1), gx = w[i][1] + (w[i + 1][1] - w[i][1]) * (w[i + 1][1] < w[i][1] ? smooth(u) : u); put(I.gantry, x + gx);
        const spray = s.dev === 'paint' ? t > MOVE + 1 && t < MOVE + 15 : (t > MOVE + 1 && t < MOVE + 9) || (t > MOVE + 10 && t < MOVE + 18); if (spray && !still) for (let j = 0; j < 5; j++) { const f = (t * 1.3 + j * .37) % 1, a = (s.dev === 'paint' ? .12 : .08) * Math.sin(f * Math.PI); shine(x + gx + .1, 3.2 - f * 1.3 - (j % 2) * .5, 2.2 - j * 1.0, 1.4 + f * 1.4, 1.6 + f, a * .8, a * .85, a * .72); }
        continue;
      }
      if (!s.jobs) continue; if (s.i) { if (on) put(I.table, x); } for (const j of s.jobs) { const g = s.go[j.name]; g.visible = false; } if (!on) { for (const g of Object.values(s.go)) g.visible = false; continue; }
      const p = s.pos(t); let done = 0; s.jobs.forEach((j, i) => { if (i) done += (j.q - s.jobs[i - 1].q) * smooth((t - s.jobs[i - 1].grip - .1 * j.len) / (.22 * j.len)); });
      for (const j of s.jobs) { const g = s.go[j.name]; if (t >= j.land) continue; g.visible = true; if (t >= j.grip) g.position.set(x + p[0] - j.seat[0], p[1] - j.seat[1], p[2] - j.seat[2]); else g.position.set(x + j.hold[0], j.hold[1], j.hold[2] - (j.q - done) - 9.5 * (1 - smooth(t / (MOVE - .4)))); g.visible = g.position.z + j.c[2] > -17.2; }
      if (s.dev === 'crane') { put(I.crane, x); put(I.trolley, x, 10.18, p[2]); put(I.hook, x + p[0], p[1], p[2]); for (const a of [-1.3, 1.3]) for (const b of [-.5, .5]) { const y0 = p[1] + 1.1; if (y0 < 10.4) { tmp.makeScale(1, 10.6 - y0, 1).setPosition(x + p[0] + a, y0, p[2] + b); I.cable.setMatrixAt(I.cable.count++, tmp); } } continue; }
      const A = D.arms[s.dev], up = s.side ? [0, 2.0, .42] : [0, 1.15, 0]; drawArm(s.dev, x + s.base[0], s.base[1], [x + p[0], p[1] + up[1] + A.stem, p[2] + up[2]]); put(s.side === 'S' ? I.toolS : s.side === 'L' ? I.toolL : I.toolT, x + p[0], p[1], p[2]);
    }
    for (const m of [...Object.values(I), ...Object.values(armSets).flatMap(Object.values), glow]) { m.instanceMatrix.needsUpdate = true; m.visible = m.count > 0; } glow.instanceColor.needsUpdate = true;
    for (const c of scene.children) c.updateMatrixWorld();
  }
  function draw() { const a = performance.now(); gl.info.reset(); pose(); if (!cut.half || api.manual || !(frames & 1) || Math.abs(look.x - lastX) + Math.abs(look.z - lastZ) * 20 > .8) { shadows(); lastX = look.x; lastZ = look.z; } const sc = gl.info.render.calls, st = gl.info.render.triangles, full = cut.small && look.z < FINE ? low.map(o => { const g = o.geometry, q = o.userData.low, d = g.drawRange, at = q.userData.at; q.setDrawRange(at[d.start], at[d.start + d.count] - at[d.start]); o.geometry = q; return g; }) : null; gl.render(scene, cam); full?.forEach((g, i) => { low[i].geometry = g; }); api.ms = performance.now() - a; api.calls = gl.info.render.calls; api.tris = gl.info.render.triangles; api.shadow = [sc, st]; frames++; dirty = false; opt.onDraw?.(api); }

  // ---------- 手 ----------
  const pts = new Map(); let pinch = null, last = 0, tween = null; const bound = () => { const x = clamp(look.x, ...LIM.x); if (x !== look.x) { look.x = x; look.vx = 0; } look.z = clamp(look.z, ...LIM.z); dirty = true; };
  /** 以画面上的一点为中心缩放：那一点下面的东西不动。 */
  const zoom = (z, px) => { const u = (px - canvas.getBoundingClientRect().left) / W - .5, a = width(); look.z = clamp(z, ...LIM.z); look.x += u * (a - width()); look.vx = 0; bound(); };
  const go = (x, z) => { x = clamp(x, ...LIM.x); if (still) { Object.assign(look, { x, z, vx: 0 }); dirty = true; return; } tween = { x0: look.x, z0: look.z, x, z, t: 0 }; };
  canvas.style.touchAction = 'pan-y';                                 // 竖着划还是翻页，横着划和两指归我们
  canvas.addEventListener('pointerdown', e => { if (e.button) return; pts.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch { /* 合成的事件没有真的指针 */ } tween = null; look.vx = 0; pinch = null; touched = true; canvas.classList.add('drag'); });
  canvas.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) { const m = -dx * width() / W, now = performance.now(), dt = Math.max(4, now - last); last = now; look.x += m; look.vx = look.vx * .6 + m / dt * 1000 * .4; bound(); }
    else { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), c = (a[0] + b[0]) / 2; if (pinch) { zoom(pinch.z * d / pinch.d, c); look.x -= (c - pinch.c) * width() / W; pinch.c = c; bound(); } else pinch = { d, z: look.z, c }; } });
  const lift = e => { if (!pts.delete(e.pointerId)) return; pinch = null; if (performance.now() - last > 90 || still) look.vx = 0; if (!pts.size) canvas.classList.remove('drag'); }; canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
  let rolled = 0, passing = false; canvas.addEventListener('wheel', e => { const now = performance.now(); if (now - rolled > 250) passing = !!opt.leave?.(); rolled = now; if (passing) return; const z = look.z * Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0016)); if (clamp(z, ...LIM.z) === look.z) return; e.preventDefault(); tween = null; touched = true; zoom(z, e.clientX); }, { passive: false });      // 已经到头了就让页面自己滚；页面正滚着、只是路过这里，这一下就一直归页面，停下来再滚才是缩放
  canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [-P, 1], ArrowRight: [P, 1], '+': [0, 1.35], '=': [0, 1.35], '-': [0, 1 / 1.35] }[e.key]; if (k) { e.preventDefault(); touched = true; go((tween?.x ?? look.x) + k[0], clamp((tween?.z ?? look.z) * k[1], ...LIM.z)); } });

  let prev = 0, inView = true, busy = !still && !opt.hold; new IntersectionObserver(q => { inView = q.at(-1).isIntersecting; }).observe(canvas); new ResizeObserver(size).observe(canvas); size();
  const loop = now => { const dt = Math.min(.1, (now - prev) / 1000 || 0); prev = now; requestAnimationFrame(loop); if (document.hidden || !inView || !W || api.manual) return;
    if (tween) { tween.t += dt / .7; const k = smooth(tween.t); look.x = tween.x0 + (tween.x - tween.x0) * k; look.z = tween.z0 * (tween.z / tween.z0) ** k; dirty = true; if (tween.t >= 1) tween = null; }
    else if (!pts.size && look.vx) { look.x += look.vx * dt; look.vx *= Math.exp(-6 * dt); if (Math.abs(look.vx) < .05) look.vx = 0; bound(); }
    if (busy) { clock += dt * speed; dirty = true; } if (dirty) draw(); };
  requestAnimationFrame(loop);
  calm.addEventListener('change', () => { if (opt.still != null) return; still = calm.matches; busy = !still && !opt.hold; tween = null; look.vx = 0; dirty = true; }); canvas.addEventListener('webglcontextrestored', () => { dirty = true; });
  /** 真实进度变了就叫一次：p 是 0 到 1，没有在造的车给 null。换了工位，地上的编号跟着换；人还没动过镜头，镜头也跟过去。 */
  const set = p => { const m = mineAt(p); if (m === mine) return; mine = m; shared.uMine.value.x = m; dirty = true; if (!touched) { const h = home(); go(h.x, h.z); } };
  return Object.defineProperties(api, Object.getOwnPropertyDescriptors({ look, LIM, spot: (x, y, z) => { va.set(x, y, z).project(cam); return [(va.x + 1) / 2 * W, (1 - va.y) / 2 * H]; }, LAND, ST, go: (x, z) => { touched = true; go(x, z); }, home, set, get mine() { return mine; }, get still() { return still; }, reset: () => { touched = false; const h = home(); go(h.x, h.z); }, by: k => { touched = true; go(look.x, clamp((tween?.z ?? look.z) * k, ...LIM.z)); }, at: (t, x, z) => { api.manual = true; clock = t; if (x != null) look.x = x; if (z != null) look.z = z; tween = null; look.vx = 0; draw(); }, play: () => { api.manual = false; }, get clock() { return clock; }, get frames() { return frames; }, get reach() { return reach; }, get width() { return width(); }, get px() { return [canvas.width, canvas.height]; } }));
}
