// 犬群和冲阵兽怎么画：一次绘制画完一座城的两种犬（createPack），一次画完一座城的冲阵兽（createHerd）。每只 8 个数（位置、朝向、姿态表里的第几行、哪一种、随机数、大小）。
// 姿态不在着色器里算：开局用 beast-pose.js 把每个动作的关键帧算成一张小表（骨头 × 帧，每块骨头 3 个像素），顶点着色器查两行、插值。
// 所以动作只有一份（和大兽同一个 pose 函数），改动作不用碰着色器。代价见 ls-unit-design「动物类敌人」。
import * as THREE from 'three';
import { pose, rig } from './beast-pose.js';
import makeDogs from './beast-dog.js';

/** 姿态表里的动作：[名字, 状态, 帧数, 时长（秒；循环动作是一圈）, 是否循环, 附加参数（time: 循环动作按时间算而不是按步子）] */
function clips(list) { const C = {}; let rows = 0; for (const [name, state, n, dur, loop, o] of list) { C[name] = { row: rows, n, dur, loop, state, o: o ?? {} }; rows += n + (loop ? 1 : 0); } return [C, rows]; }
export const [CLIP, ROWS] = clips([['stand', 'stand', 12, 5.712, true, { time: 1 }], ['trot', 'trot', 16, 1 / 2.6, true], ['run', 'run', 12, 1 / 3.1, true], ['pounce', 'pounce', 14, .9, false], ['dieL', 'die', 12, 1, false, { side: 1 }], ['dieR', 'die', 12, 1, false, { side: -1 }]]);
/** 冲阵兽合批用的动作表。stand 一圈 7.854 秒；paw 两秒（刨地越来越快）；halt 三秒（0.6 秒滑停，之后喘气）。 */
export const [HERD_CLIP, HERD_ROWS] = clips([['stand', 'stand', 24, 7.854, true, { time: 1 }], ['walk', 'walk', 16, 1, true], ['paw', 'paw', 44, 2, false], ['charge', 'charge', 12, 1, true], ['halt', 'halt', 48, 3, false], ['dieL', 'die', 14, 1.3, false, { side: 1 }], ['dieR', 'die', 14, 1.3, false, { side: -1 }]]);
/** 这一刻该查姿态表的第几行（带小数）。循环动作的 t 可以换成「路程 / 一圈步子的长度 × dur」来对上脚步。C 默认是犬的表，冲阵兽传 HERD_CLIP。 */
export const rowOf = (name, t, C = CLIP) => { const c = C[name]; return c.loop ? c.row + (t / c.dur - Math.floor(t / c.dur)) * c.n : c.row + Math.min(Math.max(t / c.dur, 0), 1) * (c.n - 1); };

/** 把动作算成一张表。rigs: 每一种一个 { kind（pose 的 kind）, P 骨头表, bones [Object3D], inv [Matrix4], root, wide }。half: 用半浮点（不支持浮点贴图的机器；精度约 1–2 毫米）。 */
function poseTable(rigs, C, rows, half) {
  const nb = rigs[0].bones.length, data = new Float32Array(nb * 3 * rows * rigs.length * 4), m = new THREE.Matrix4();
  rigs.forEach((K, v) => {
    for (const c of Object.values(C)) for (let f = 0; f < c.n + (c.loop ? 1 : 0); f++) {
      if (c.loop && c.o.time) pose(K.P, K.kind, f / c.n * c.dur, c.state, { wide: K.wide }); else if (c.loop) pose(K.P, K.kind, 0, c.state, { phase: f / c.n, wide: K.wide }); else pose(K.P, K.kind, f / (c.n - 1) * c.dur, c.state, { ...c.o, wide: K.wide }); K.root.updateMatrixWorld(true);
      K.bones.forEach((o, i) => { if (!o) return; m.multiplyMatrices(o.matrixWorld, K.inv[i]); const e = m.elements, at = (((v * rows + c.row + f) * nb + i) * 3) * 4; data.set([e[0], e[4], e[8], e[12], e[1], e[5], e[9], e[13], e[2], e[6], e[10], e[14]], at); });
    }
  });
  const tex = half ? new THREE.DataTexture(Uint16Array.from(data, THREE.DataUtils.toHalfFloat), nb * 3, rows * rigs.length, THREE.RGBAFormat, THREE.HalfFloatType) : new THREE.DataTexture(data, nb * 3, rows * rigs.length, THREE.RGBAFormat, THREE.FloatType);
  tex.magFilter = tex.minFilter = THREE.NearestFilter; tex.generateMipmaps = false; tex.needsUpdate = true; return tex;
}
/** kinds: [{ p, n, c, b: [骨A, 骨B, B 的权重, 上色码], i, s?: 材质四元组（大兽的 aS）}] */
function geometry(kinds, max) {
  const g = new THREE.InstancedBufferGeometry(), cat = k => kinds.flatMap(K => Array.from(K[k])), idx = []; let base = 0; const aV = [];
  for (const [v, K] of kinds.entries()) { for (const i of K.i) idx.push(i + base); const n = K.p.length / 3; for (let i = 0; i < n; i++) aV.push(v); base += n; }
  g.setAttribute('position', new THREE.Float32BufferAttribute(cat('p'), 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(cat('n'), 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cat('c'), 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(cat('b'), 4)); g.setAttribute('aV', new THREE.Float32BufferAttribute(aV, 1)); if (kinds[0].s) g.setAttribute('aS', new THREE.Float32BufferAttribute(cat('s'), 4)); g.setIndex(idx);
  const iAt = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4), iAn = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); iAt.setUsage(THREE.DynamicDrawUsage); iAn.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iAt', iAt); g.setAttribute('iAn', iAn); g.instanceCount = 0; return g;
}
// 顶点着色器里的公共部分：这一只在哪、摆成什么姿势。beastAt(v)：v 是这个顶点属于第几种；不是这一只的那一种就扔到地下。出 bP、bN。
const XF_GLSL = `
attribute vec4 aB,iAt,iAn;attribute float aV;uniform highp sampler2D tPose;uniform float uRows;vec3 bP,bN;
float bh(float n){return fract(sin(n*91.7)*43758.5453);}
mat4 bM(float b,int y){int x=int(b+.5)*3;vec4 r0=texelFetch(tPose,ivec2(x,y),0),r1=texelFetch(tPose,ivec2(x+1,y),0),r2=texelFetch(tPose,ivec2(x+2,y),0);return mat4(r0.x,r1.x,r2.x,0.,r0.y,r1.y,r2.y,0.,r0.z,r1.z,r2.z,0.,r0.w,r1.w,r2.w,1.);}
bool beastAt(float v){
  if(abs(v-iAn.y)>.5||iAn.w<=0.){bP=vec3(0.,-9e3,0.);bN=vec3(0.,1.,0.);return false;}                 // the other kind of the pair, or an empty slot
  float row=iAn.x+iAn.y*uRows;int y=int(row);float f=row-float(y);
  mat4 m=(bM(aB.x,y)*(1.-aB.z)+bM(aB.y,y)*aB.z)*(1.-f)+(bM(aB.x,y+1)*(1.-aB.z)+bM(aB.y,y+1)*aB.z)*f;
  vec3 p=(m*vec4(position,1.)).xyz*iAn.w,n=normalize(mat3(m)*normal);float c=cos(iAt.w),s=sin(iAt.w);
  p.xz=vec2(p.x*c+p.z*s,p.z*c-p.x*s);n.xz=vec2(n.x*c+n.z*s,n.z*c-n.x*s);bP=p+iAt.xyz;bN=n;return true;
}`;
export const PACK_GLSL = XF_GLSL + `
uniform vec3 uBare;uniform float uMange;vec3 bC;float bEye;
void beast(){
  bEye=0.;bC=vec3(0.);if(!beastAt(aV))return;bEye=step(8.5,aB.w);
  bC=color*(bEye>.5?1.:mix(.78,1.12,bh(iAn.z*3.1)));if(aB.w>.5&&aB.w<8.5&&bh(iAn.z*7.3+aB.w)<uMange)bC=uBare*mix(.8,1.25,bh(iAn.z+aB.w));   // each one has lost its coat in different places
}`;
const put = (src, tag, code) => { if (!src.includes(tag)) throw new Error('pack shader: missing ' + tag); return src.replace(tag, code); };
/** 和尸群同一个底子（base = 游戏里的 M.horde），所以路灯、火、光柱、沙尘、看不见就沉进黑里，都和丧尸一样。seen 是 look.js 的 SEEN；night 夜战时为真。
 *  eyes：上色码 9 的面自己发多少光。C-175 起眼睛不发光，码 9 只剩背板上那道红线：面的颜色压到近黑、自己发的光是它的 6 倍，灯和太阳照不亮它，红才不会发粉。暗处不加亮。 */
export function packMaterial(base, uniforms, { seen, night = true, eyes = 6 } = {}) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, flatShading: true });       // legs are open on the inside: both faces are drawn
  mat.onBeforeCompile = (sh, r) => {
    base.onBeforeCompile(sh, r); Object.assign(sh.uniforms, uniforms);
    let v = put(sh.vertexShader, '#include <common>', '#include <common>\nvarying float vSeen,vEye;' + seen + PACK_GLSL); v = put(v, '#include <color_vertex>', '#include <color_vertex>\nbeast();vColor.rgb=bC;vEye=bEye;vSeen=SEEN_AT(bP.xz);'); v = put(v, '#include <beginnormal_vertex>', 'vec3 objectNormal=bN;');
    sh.vertexShader = put(v, '#include <project_vertex>', 'transformed=bP;vWP=bP;vWN=bN;\n#include <project_vertex>');
    let f = put(sh.fragmentShader, '#include <common>', '#include <common>\nvarying float vSeen,vEye;uniform float uSky;\n#define SEEN vSeen\n');
    f = put(f, '#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + (night ? 'float up=max(normalize(vWN).y,0.);up*=up*up;reflectedLight.directDiffuse*=uSky*(.9+.15*up);reflectedLight.indirectDiffuse*=uSky*(.45+9.*up);totalEmissiveRadiance+=vec3(.0075,.0115,.018)*up*(1.-vSeen)*(1.-uDay);' : '') + `totalEmissiveRadiance+=vColor.rgb*vEye*${eyes.toFixed(2)};`);
    sh.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => 'beastpack' + (night ? 'n' : 'd') + eyes + base.customProgramCacheKey(); return mat;
}
/** 贴地的暗斑：整群一次绘制，和身体用同一份每只的数据。sizes: 每一种 [半宽, 半长, 多黑]。和游戏里单位脚下那块（kit.js 的 FX）同一个画法、同一层。 */
function blobs(body, sizes) {
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1], 3)); g.setIndex([0, 2, 1, 0, 3, 2]); g.setAttribute('iAt', body.attributes.iAt); g.setAttribute('iAn', body.attributes.iAn); g.instanceCount = 0;
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uSize: { value: [0, 1].map(i => new THREE.Vector3(...(sizes[i] ?? sizes[0]))) } },
    vertexShader: 'attribute vec4 iAt,iAn;uniform vec3 uSize[2];varying vec3 vQ;void main(){vec3 s=uSize[int(iAn.y+.5)];vec2 p=position.xz*s.xy*iAn.w;float c=cos(iAt.w),n=sin(iAt.w);vec4 q=viewMatrix*vec4(iAt.x+p.x*c+p.y*n,iAt.y+.045,iAt.z+p.y*c-p.x*n,1.);q.xyz*=1.-.4/max(length(q.xyz),1.);vQ=vec3(position.xz,s.z);gl_Position=iAn.w>0.?projectionMatrix*q:vec4(2.,2.,2.,1.);}',
    fragmentShader: 'varying vec3 vQ;void main(){vec2 a=max(abs(vQ.xy)-.45,0.)/.55;float s=max(1.-dot(a,a),0.);gl_FragColor=vec4(0.,0.,0.,s*s*vQ.z);}' });
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.layers.set(1); m.renderOrder = 2; return m;
}
const handle = (body, shade, more) => { const g = body.geometry, A = g.attributes.iAt, N = g.attributes.iAn, max = A.count, mesh = new THREE.Group(); mesh.add(body, shade); body.frustumCulled = false; body.castShadow = false; body.receiveShadow = true;
  return { mesh, body, shade, max, ...more, set(i, x, y, z, heading, row, kind = 0, seed = i * .137, scale = 1) { A.array.set([x, y, z, heading], i * 4); N.array.set([row, kind, seed, scale], i * 4); A.needsUpdate = N.needsUpdate = true; },
    count(n) { g.instanceCount = shade.geometry.instanceCount = Math.min(n, max); }, dispose() { g.dispose(); shade.geometry.dispose(); shade.material.dispose(); more.tex.dispose(); body.material.dispose(); } }; };
/** 一座城的犬群：身体一次绘制 + 贴地暗斑一次绘制。p：参数（resolve 过的），city：'shanghai' | 'tokyo'。half：姿态表用半浮点。
 *  返回 { mesh（放进场景）, max, tris: [两种各多少三角形], ms 姿态表算了多久, set(i, x, y, z, heading, row, kind, seed, scale = 1), count(n) }；row 用 rowOf('trot', t) 算，kind 是 0 或 1。 */
export function createPack(p, city, { base, seen, night = true, max = 64, uniforms = {}, half = false } = {}) {
  const t0 = performance.now(), D = makeDogs(p, city), rigs = D.kinds.map(K => { const root = new THREE.Group(), P = {}, bones = D.bones.map((name, i) => { const o = new THREE.Object3D(), a = K.at[name], q = D.parent[i] < 0 ? [0, 0, 0] : K.at[D.bones[D.parent[i]]]; o.position.set(a[0] - q[0], a[1] - q[1], a[2] - q[2]); o.userData.p0 = o.position.clone(); o.userData.r0 = o.rotation.clone(); P[name] = o; return o; });
    bones.forEach((o, i) => (D.parent[i] < 0 ? root : bones[D.parent[i]]).add(o)); return { kind: 'dog', P, bones, root, wide: K.at.armR[0] * 1.3, inv: D.bones.map(n => new THREE.Matrix4().makeTranslation(-K.at[n][0], -K.at[n][1], -K.at[n][2])) }; });
  const tex = poseTable(rigs, CLIP, ROWS, half), g = geometry(D.kinds, max), own = { tPose: { value: tex }, uBare: { value: new THREE.Color(D.bare) }, uMange: { value: D.mange }, uRows: { value: ROWS }, uSky: { value: .85 }, ...uniforms };
  const body = new THREE.Mesh(g, packMaterial(base, own, { seen, night })), shade = blobs(g, D.kinds.map(K => [K.at.armR[0] * 2.1, (K.at.head[2] - K.at.tail[2]) * .68, .5]));
  return handle(body, shade, { tex, kinds: D.kinds.map(K => K.name), tris: D.kinds.map(K => K.tris), rows: ROWS, bones: D.bones.length, ms: performance.now() - t0 });
}
/** 一座城的冲阵兽合成一批：身体一次绘制 + 贴地暗斑一次绘制，不管几头（单独摆是每头两次）。
 *  G：stamp(proto('foe.buffalo' | 'foe.boar')) 出来的一头，只拿它的网格和骨架来算，不进场景。brute：游戏的 MAT.brute。材质和单独摆的那头是同一套（beastMaterial），只是位置和姿势改从表里查。
 *  返回和 createPack 一样；row 用 rowOf('paw', t, HERD_CLIP) 算，kind 恒为 0。动作表：stand walk paw charge halt dieL dieR。不投真实阴影。 */
export function createHerd(G, { brute, max = 16, half = false } = {}) {
  const t0 = performance.now(), u = G.userData, src = u.body.geometry, sk = u.body.skeleton, n = src.attributes.position.count, W = src.attributes.skinWeight, J = src.attributes.skinIndex, b = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { const w = [0, 1, 2, 3].map(k => [W.getComponent(i, k), J.getComponent(i, k)]).sort((x, y) => y[0] - x[0]), sum = w[0][0] + w[1][0] || 1; b.set([w[0][1], w[1][1], w[1][0] / sum, 0], i * 4); }      // the two heaviest bones of each vertex; the rest is folded into them
  G.position.set(0, 0, 0); G.rotation.set(0, 0, 0); G.scale.set(1, 1, 1);
  const tex = poseTable([{ kind: u.at.kind, P: u.parts, bones: sk.bones, inv: sk.boneInverses, root: G, wide: u.at.wide }], HERD_CLIP, HERD_ROWS, half);
  const read = (name, size) => { const A = src.attributes[name], out = new Float32Array(n * size); for (let i = 0; i < n; i++) for (let k = 0; k < size; k++) out[i * size + k] = A.getComponent(i, k); return out; };      // the baked model packs normals and colours into bytes: read them through the attribute, not from its array
  const g = geometry([{ p: read('position', 3), n: read('normal', 3), c: read('color', 3), s: read('aS', 4), b, i: src.index ? src.index.array : Array.from({ length: n }, (_, i) => i) }], max);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, flatShading: true }), own = { tPose: { value: tex }, uRows: { value: HERD_ROWS } };
  mat.onBeforeCompile = (sh, r) => { tame(brute, sh, r); Object.assign(sh.uniforms, own);
    let v = sh.vertexShader.replace(/if\(skinIndex\.w>\.5\)\{[^}]*\}/, ''); if (v.includes('skinIndex')) throw new Error('herd shader: the game kit reads the skin somewhere new');
    v = put(v, '#include <common>', '#include <common>\n' + XF_GLSL); v = put(v, '#include <color_vertex>', '#include <color_vertex>\nbeastAt(0.);vColor.rgb*=mix(.8,1.12,bh(iAn.z*3.1));'); v = put(v, '#include <beginnormal_vertex>', 'vec3 objectNormal=bN;'); sh.vertexShader = put(v, '#include <begin_vertex>', 'vec3 transformed=bP;'); };
  mat.customProgramCacheKey = () => 'kit-beast-herd';
  const body = new THREE.Mesh(g, mat), shade = blobs(g, [[u.at.wide * 2, u.at.long * .62, .7]]);
  return handle(body, shade, { tex, kinds: [u.at.kind], tris: [u.tris], rows: HERD_ROWS, bones: sk.bones.length, clips: HERD_CLIP, ms: performance.now() - t0 });
}
/** 巨汉那一套病皮，去掉巨汉专用的「暗处把眼睛放大」（它按巨汉头的位置写死），红斑从 .55 降到 .22（路灯下整只发红）。 */
function tame(brute, sh, r) { brute.onBeforeCompile(sh, r); const a = sh.vertexShader.indexOf('if(aS.z>1.){float e='); if (a >= 0) sh.vertexShader = sh.vertexShader.slice(0, a) + sh.vertexShader.slice(sh.vertexShader.indexOf('\n', a)); 
  const rim = 'float rimF=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);'; if (!sh.fragmentShader.includes(rim)) throw new Error('beast shader: the rim light of the game kit has changed'); sh.fragmentShader = sh.fragmentShader.replace(rim, rim + 'rimF*=step(vS.y,.01);');      // the slabs have no sheen at all: the rim light is for skin. (C-175: the old patch looked for a '*.26' the kit no longer has and did nothing; the cold rim, times the own light of the red line, turned it pink)
  const at = 'diffuseColor.rgb*=mix(.55,1.3,nA)*mix(.75,1.2,nB);', f = sh.fragmentShader; if (!f.includes(at)) throw new Error('beast shader: the flesh of the game kit has changed'); sh.fragmentShader = f.replace(at, 'float grown=step(vS.y,.01);diffuseColor.rgb*=mix(.84,1.12,nA);if(grown<.5)diffuseColor.rgb=vColor.rgb;').replace('fbm(vOP*1.5+9.))*.55', 'fbm(vOP*1.5+9.))*0.').replace('*3.*smoothstep(1.,.4,vS.w)', '*.7*smoothstep(1.,.4,vS.w)').replace('clamp(vS.x*(.55+.8*nB),.05,1.)', '(vS.y>.01?vS.x:clamp(vS.x*(.7+.5*nB),.05,1.))'); if (!sh.fragmentShader.includes('*.7*smoothstep') || !sh.fragmentShader.includes('(vS.y>.01?vS.x')) throw new Error('beast shader: the flesh of the game kit has changed'); }
/** 大兽的材质：见 tame。brute 传游戏里的 MAT.brute。 */
let hideMat = null;
export function beastMaterial(brute) {
  if (hideMat) return hideMat; const m = hideMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, flatShading: true });
  m.onBeforeCompile = (sh, r) => tame(brute, sh, r); m.customProgramCacheKey = () => 'kit-beast'; return m;
}
/** 把 stamp(proto('foe.buffalo' …)) 出来的模型变成能用的大兽：换材质、装动作。之后 G.userData.pose(t, state, o)。 */
export function beast(G, brute) { G.userData.body.material = beastMaterial(brute); return rig(G); }
