// The pair that flies over when somebody calls for it (GDD C.30, support-view.js moves them): one silhouette per arsenal, seen from straight above for little more than a second, so what counts is the outline.
// Two draws for everything: the two aircraft, and the shadow they pull over streets and roofs. Nose to +z, metres. No undersides: nobody ever looks up at them.
import * as THREE from 'three';
import { C } from '../art/tokens.js';
import { PREMUL } from './pool.js';
import { DAY, CAST } from './day.js';
import { roofAt, groundY } from './world.js';

/* Half of each aircraft, mirrored. body: cross-sections from the nose back [z, half width, height, half width on top]; pods: the engines [x, z front, z back, half width, height]; wing, tail, more: flat plates in plan [x, z], the
   last number how high; fin: [x at the foot, x at the tip, z front, z back at the foot, z front, z back at the tip, height]; id: the plate on the outer wing; jet: where the flames are; tip: the lamp on the wing. */
const SHAPES = {
  // twin fins, long tail sting, wing that grows out of the nose: slim
  cn: { body: [[11.2, 0.05, 0.1, 0.02], [8.6, 0.62, 0.9, 0.3], [6, 0.86, 1.75, 0.34], [2.6, 0.95, 1.5, 0.5], [-3, 1.1, 1.1, 0.7], [-8, 0.5, 0.7, 0.2], [-10.9, 0.16, 0.4, 0.05]], pods: [[1.72, 2.6, -8.6, 0.86, 1.1]],
    wing: [[0.8, 7.2], [1.75, 3.6], [2.6, 2.2], [7.3, -2.9], [7.3, -4.7], [2.5, -4.6], [0.8, -4.6]], tail: [[2.4, -6], [4.95, -8.7], [4.95, -10.1], [2.4, -9.4]], fin: [2.55, 2.95, -3.6, -8.4, -6.6, -9.2, 3.5], id: [[4.3, 0.34], [5.7, -1.17], [5.7, -4.64], [4.3, -4.62]], jet: [[1.72, -8.8]], tip: [7.3, -3.8] },
  // square intakes beside the cockpit, broad wing with a cut tip, tailplanes that stand out behind the engines: a block
  us: { body: [[9.6, 0.05, 0.1, 0.02], [7.4, 0.66, 0.95, 0.3], [5, 0.9, 1.8, 0.36], [1.8, 0.95, 1.45, 0.55], [-4, 1.0, 1.1, 0.8], [-7.6, 0.9, 0.8, 0.6]], pods: [[1.75, 4.6, -8.2, 0.98, 1.35]],
    wing: [[0.9, 2.9], [2.7, 2.5], [6.3, -2.4], [6.55, -3.3], [5.6, -5.3], [2.7, -5.1], [0.9, -5.1]], tail: [[2.6, -5.6], [3.1, -6.2], [5.1, -8.6], [5.1, -10.6], [3.7, -10.8], [2.6, -9.4]], fin: [2.95, 2.95, -4.6, -9, -7.2, -9.6, 3.3], id: [[2.8, 2.36], [4.3, 0.32], [4.3, -5.2], [2.8, -5.1]], jet: [[1.05, -8.4]], tip: [6.4, -3.4] },
  // a flat broad beak, a second small pair of wings behind it, a thick boom out of the tail: heavy at both ends
  ru: { body: [[11.8, 0.5, 0.1, 0.2], [10, 1.35, 0.6, 0.7], [7.2, 1.62, 1.95, 0.8], [3.6, 1.35, 1.7, 0.7], [-3, 1.2, 1.2, 0.8], [-8.4, 0.72, 1, 0.4], [-12.6, 0.42, 0.75, 0.2]], pods: [[1.85, 2.4, -8.8, 0.92, 1.15]],
    wing: [[1.2, 6], [1.95, 3.4], [2.8, 2], [7.4, -3], [7.4, -4.9], [2.7, -4.8], [1.2, -4.8]], more: [[1.4, 6.9], [3.7, 5], [3.7, 4.1], [1.4, 4.7]], tail: [[2.6, -6.2], [5, -8.9], [5, -10.3], [2.6, -9.6]], fin: [2.75, 3.1, -3.8, -8.6, -6.8, -9.4, 3.4], id: [[5.9, -1.37], [7.4, -3], [7.4, -4.9], [5.9, -4.86]], jet: [[1.85, -9]], tip: [7.4, -4] },
};
const LOOK = Object.fromEntries([['cn', 'rigCn'], ['us', 'rigUs'], ['ru', 'rigRu']].map(([k, c]) => [k, [c + 'Dark', c + 'Deep', c + 'Dark', c + 'Deep']]));      // top, side, then the plate on the wing and its shaded side: the two dark shades of the vehicles of the same side, so that it stays a dark shape (ART-240, ART-310). support-view.js `unred` looks for the old red and now finds nothing to change

function build(sys) {
  const Q = SHAPES[sys], P = [], N = [], K = [], col = LOOK[sys].map(n => new THREE.Color(C[n])), glass = new THREE.Color('#0b1216'), a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3();
  const tri = (p, q, r, c, glow = 0, up = false) => { n.crossVectors(a.fromArray(q).sub(b.fromArray(p)), new THREE.Vector3().fromArray(r).sub(b)).normalize(); let t = [p, q, r]; if (n.y < 0 && up) { n.negate(); t = [p, r, q]; } for (const v of t) { P.push(...v); N.push(n.x, n.y, n.z); K.push(c.r, c.g, c.b, glow); } };
  const quad = (p, q, r, s, c) => { tri(p, q, r, c); tri(p, r, s, c); };
  /** A flat plate seen from above: its top, and the edge that catches the light all the way round is left to the shader. */
  const plate = (list, y, c, m) => { const v = list.map(([x, z]) => [x * m, y, z]); for (let i = 1; i + 1 < v.length; i++) tri(v[0], v[i], v[i + 1], c, 0, true); };
  const box = (x, z0, z1, w, h, c, m) => { const y0 = -0.4, A = [[x - w, y0, z0], [x - w * 0.62, h, z0 - 0.7], [x + w * 0.62, h, z0 - 0.7], [x + w, y0, z0]], B = [[x - w * 0.9, y0, z1], [x - w * 0.5, h * 0.8, z1], [x + w * 0.5, h * 0.8, z1], [x + w * 0.9, y0, z1]], f = v => [v[0] * m, v[1], v[2]]; for (let i = 0; i < 3; i++) { const [p, q, r, s] = [A[i], A[i + 1], B[i + 1], B[i]].map(f); m > 0 ? quad(p, q, r, s, i === 1 ? c : col[1]) : quad(s, r, q, p, i === 1 ? c : col[1]); } };
  for (let i = 0; i + 1 < Q.body.length; i++) { const [z0, w0, h0, t0] = Q.body[i], [z1, w1, h1, t1] = Q.body[i + 1], top = i === 1 ? glass : col[0]; for (const m of [1, -1]) { const s = [[w0 * m, 0, z0], [w1 * m, 0, z1], [t1 * m, h1, z1], [t0 * m, h0, z0]]; m > 0 ? quad(s[0], s[3], s[2], s[1], col[1]) : quad(s[0], s[1], s[2], s[3], col[1]); } tri([-t0, h0, z0], [-t1, h1, z1], [t1, h1, z1], top, 0, true); tri([-t0, h0, z0], [t1, h1, z1], [t0, h0, z0], top, 0, true); }
  for (const m of [1, -1]) {
    for (const [x, z0, z1, w, h] of Q.pods) box(x, z0, z1, w, h, col[0], m); plate(Q.wing, 0.25, col[1], m); plate(Q.id, 0.32, col[2], m); plate(Q.tail, 0.1, col[0], m); if (Q.more) plate(Q.more, 0.5, col[0], m);
    { const [x0, x1, a0, a1, b0, b1, h] = Q.fin, t = 0.13, v = (x, y, z) => [x * m, y, z]; for (const s of [-1, 1]) { const e = [v(x0 + t * s, 0.5, a0), v(x0 + t * s, 0.5, a1), v(x1 + t * s, h, b1), v(x1 + t * s, h, b0)]; s * m > 0 ? quad(e[0], e[3], e[2], e[1], col[0]) : quad(e[0], e[1], e[2], e[3], col[0]); } quad(v(x1 - t * m, h, b0), v(x1 + t * m, h, b0), v(x1 + t * m, h, b1), v(x1 - t * m, h, b1), col[2]); }
    for (const [x, z] of Q.jet) { const w = 0.42, hot = new THREE.Color(1, 0.46, 0.17); for (const turn of [0, 1]) { const u = turn ? 0 : w, y = turn ? w : 0; tri([(x - u) * m, 0.4 - y, z], [(x + u) * m, 0.4 + y, z], [x * m, 0.4, z - 5.6], hot, turn ? 2 : 3); } }      // glow 2, 3: the flame, thinner towards its end
    { const [x, z] = Q.tip, s = 0.2, c = new THREE.Color(1, 0.93, 0.8); tri([(x - s) * m, 0.6, z - s], [(x + s) * m, 0.6, z - s], [x * m, 0.6, z + s * 1.4], c, 1, true); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('ink', new THREE.Float32BufferAttribute(K, 4)); return g;
}
export const jetTriangles = () => Object.fromEntries(Object.keys(SHAPES).map(k => [k, build(k).attributes.position.count / 3]));

const SPAN = 14, CELLS = 1, HIGH = DAY ? CAST : [0.6, 0.35];            // the shadow is one flat piece, 2 SPAN wide, at the height of what lies below it, over everything on the ground. Laid over every roof and gutter it fell to pieces and nobody could tell what flew there. By night it falls from the moon, and is only a passing darkness
/** How high what is below stands, about a place. */
const topAt = (x, z) => { let h = 0; for (const [a, b] of [[0, 0], [6, 0], [-6, 0], [0, 6], [0, -6]]) h += Math.max(0, roofAt(x + a, z + b) || groundY(x + a, z + b)); return h / 5; };
function outline() {                                                     // the three outlines side by side, soft at the edge
  const S = 96, c = document.createElement('canvas'); c.width = S * 3; c.height = S; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.filter = 'blur(1.1px)';
  Object.values(SHAPES).forEach((Q, i) => { g.save(); g.beginPath(); g.rect(i * S, 0, S, S); g.clip(); g.translate((i + 0.5) * S, S / 2); g.scale(S / 2 / SPAN, S / 2 / SPAN); const fill = (l, m) => { g.beginPath(); l.forEach(([x, z], k) => g[k ? 'lineTo' : 'moveTo'](x * m, z)); g.fill(); }; for (const m of [1, -1]) { for (const l of [Q.wing, Q.tail, Q.more]) if (l) fill(l, m); fill([...Q.body.map(([z, w]) => [w, z]), [0, Q.body.at(-1)[0]], [0, Q.body[0][0]]], m); for (const [x, z0, z1, w] of Q.pods) fill([[x - w, z0], [x + w, z0], [x + w, z1], [x - w, z1]], m); } g.restore(); });
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t;
}

export function createJets(scene, uT) {
  const sets = {}, kinds = Object.keys(SHAPES); for (const k of kinds) sets[k] = build(k); const day = DAY ? 1 : 0;
  const body = new THREE.InstancedMesh(sets.cn, new THREE.ShaderMaterial({ ...PREMUL, depthWrite: true, uniforms: { uT },
    vertexShader: 'attribute vec4 ink;varying vec3 n;varying vec4 c;varying float e;void main(){vec4 p=instanceMatrix*vec4(position,1.);n=normalize(mat3(instanceMatrix)*normal);c=ink;e=0.;gl_Position=projectionMatrix*viewMatrix*p;}',
    // by day in the sun; by night two dark tones under the sky and what the burning street throws up at their edges
    fragmentShader: `varying vec3 n;varying vec4 c;uniform float uT;void main(){if(c.a>.5){float f=c.a>1.5?.75+.25*sin(uT*90.+c.a*2.):1.;gl_FragColor=vec4(c.rgb*(c.a>1.5?${day ? '1.7' : '2.3'}:${day ? '1.2' : '2.6'})*f,c.a>1.5?0.:1.);return;}
      vec3 N=normalize(n);float s=max(dot(N,normalize(vec3(${DAY ? '-.52,.80,.30' : '-.5,.75,.35'}))),0.);s=mix(s,smoothstep(.35,.8,s),.6);vec3 l=${DAY ? 'vec3(.40,.50,.74)*(.5+.5*N.y)+vec3(1.15,1.08,.95)*s' : 'vec3(.075,.095,.13)*(.4+.6*N.y)+vec3(.13,.15,.19)*s+vec3(.24,.11,.04)*(1.-abs(N.y))'};gl_FragColor=vec4(c.rgb*l,1.);}` }), 2);
  body.instanceMatrix.setUsage(THREE.DynamicDrawUsage); body.frustumCulled = false; body.layers.set(1); body.renderOrder = 9; body.name = 'fx'; scene.add(body);
  const V = (CELLS + 1) ** 2, pos = new Float32Array(V * 2 * 3), uv = new Float32Array(V * 2 * 2), ix = []; for (let q = 0; q < 2; q++) for (let j = 0; j <= CELLS; j++) for (let i = 0; i <= CELLS; i++) { const o = q * V + j * (CELLS + 1) + i; if (i < CELLS && j < CELLS) ix.push(o, o + CELLS + 1, o + 1, o + 1, o + CELLS + 1, o + CELLS + 2); }
  const cloth = new THREE.BufferGeometry(), at = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage), tex = new THREE.BufferAttribute(uv, 2); cloth.setAttribute('position', at); cloth.setAttribute('uv', tex); cloth.setIndex(ix);
  const shade = new THREE.Mesh(cloth, new THREE.ShaderMaterial({ ...PREMUL, depthTest: false, uniforms: { map: { value: outline() }, k: { value: DAY ? 0.62 : 0.5 } },
    vertexShader: 'varying vec2 q;void main(){q=uv;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;}', fragmentShader: `varying vec2 q;uniform sampler2D map;uniform float k;void main(){float a=texture2D(map,q).a*k;gl_FragColor=vec4(${DAY ? 'vec3(.014, .017, .024)' : 'vec3(0.)'}*a,a);}` }));
  shade.frustumCulled = false; shade.layers.set(1); shade.renderOrder = 3; shade.name = 'fx'; scene.add(shade);
  const low = [-1, -1]; let sys = '', warm = 4; const m = new THREE.Matrix4(), e = new THREE.Euler(0, 0, 0, 'YXZ'), qt = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(); for (const i of [0, 1]) body.setMatrixAt(i, m.makeTranslation(0, -900, 0));
  return {
    body, shade, tip: k => SHAPES[k].tip, jet: k => SHAPES[k].jet[0],
    /** The two as they are now: list of { x, y, z, ry, rx, rz }. Without a list: gone. In the first frames both stay in, far under the street, so that their shaders are ready before a match. */
    show(list, kind) {
      if (!list) { if (warm > 0) { warm--; return; } if (body.visible) { body.visible = shade.visible = false; low.fill(-1); } return; } warm = 0;
      if (sys !== kind) { sys = kind; body.geometry = sets[kind] ?? sets.cn; const i = Math.max(0, kinds.indexOf(kind)); for (let q = 0; q < 2; q++) for (let v = 0; v < V; v++) { uv[(q * V + v) * 2] = (i + v % (CELLS + 1) / CELLS) / 3; uv[(q * V + v) * 2 + 1] = Math.floor(v / (CELLS + 1)) / CELLS; } tex.needsUpdate = true; }
      body.visible = shade.visible = true; list.forEach((o, q) => {
        body.setMatrixAt(q, m.compose(p.set(o.x, o.y, o.z), qt.setFromEuler(e.set(o.rx, o.ry, o.rz)), one)); const s = Math.sin(o.ry), c = Math.cos(o.ry);
        { let h = low[q] < 0 ? 0 : low[q]; const under = Math.min(topAt(o.x + HIGH[0] * (o.y - h), o.z + HIGH[1] * (o.y - h)), o.y - 4); h = low[q] = low[q] < 0 ? under : h + (under - h) * 0.2; for (let v = 0; v < V; v++) { const u = (v % (CELLS + 1) / CELLS * 2 - 1) * SPAN, w = (Math.floor(v / (CELLS + 1)) / CELLS * 2 - 1) * SPAN, i = (q * V + v) * 3; pos[i] = o.x + c * u + s * w + HIGH[0] * (o.y - h); pos[i + 1] = h + 0.3; pos[i + 2] = o.z - s * u + c * w + HIGH[1] * (o.y - h); } }
      }); body.instanceMatrix.needsUpdate = at.needsUpdate = true;
    },
  };
}
