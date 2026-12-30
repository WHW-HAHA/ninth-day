// How big it is (C-285, the owner on 2026-12-30): sizes in metres, taken from the corners of the model that stands there, never written by hand. Two looks: 'road', a rule painted on the ground beside it with a staff at its back; 'sheet', thin lines along its edges as on a drawing. A man of 1.8 m stands next to it in both.
// Everything hangs in the group that turns with the model, so that zoom and turning cannot change a reading: only the ends of the lines move on the canvas.
import * as THREE from 'three';
import { C } from '../../art/tokens.js';

const MAN = 1.8, WORDS = { zh: { hull: '车体长', gun: '含炮管', long: '长', body: '机身长', wide: '宽', high: '高', tall: '身高', rotor: '旋翼直径', man: '人', m: '米', on: '标尺', aria: '标尺，单位米' }, en: { hull: 'Hull', gun: 'With gun', long: 'Length', body: 'Fuselage', wide: 'Width', high: 'Height', tall: 'Height', rotor: 'Rotor', man: 'Man', m: 'm', on: 'Ruler', aria: 'Ruler, in metres' } };
export const RULER_CSS = `
.sizes { position: absolute; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; } .sizes svg { position: absolute; inset: 0; width: 100%; height: 100%; } .sizes path { fill: none; stroke: var(--bone); stroke-width: 1; opacity: .8; } .sizes path.thin { opacity: .34; }
.sizes div { position: absolute; left: 0; top: 0; display: flex; align-items: baseline; gap: 4px; padding: 0 5px; white-space: nowrap; background: rgb(4 6 8 / .72); color: var(--soft); font: 12px/1.5 var(--sans); } .sizes b { font: 700 18px/1.25 var(--cond); font-variant-numeric: tabular-nums; color: var(--bone); } .sizes .man { color: var(--dim); } .sizes .man b { font-size: 14px; color: var(--soft); }
.deck .rule { width: auto; padding: 0 12px; display: flex; align-items: center; gap: 7px; font: 13px/1 var(--sans); } .deck .rule.on { color: var(--bone); box-shadow: inset 0 -2px 0 var(--bone); }
@media (max-width: 700px) { .sizes b { font-size: 15px; } .sizes div { font-size: 11px; gap: 3px; padding: 0 3px; } }`;

/* ---------- measuring ---------- */
const v = new THREE.Vector3();
/** Every corner of the model as it stands, in metres of its own room (before it is moved to the middle), and its faces. */
function corners(model, skip) {
  const u = model.userData, P = [], F = []; model.updateMatrixWorld(true); const back = model.matrixWorld.clone().invert();
  model.traverse(o => { if (!o.isMesh || !o.visible || o === u.fx || u.extra?.includes(o)) return; o.skeleton?.update(); const g = o.geometry, n = g.attributes.position.count, at = P.length / 3, m = back.clone().multiply(o.matrixWorld), I = g.index?.array, k = I ? I.length : n; for (let i = 0; i < n; i++) { o.getVertexPosition(i, v).applyMatrix4(m); P.push(v.x, v.y, v.z); } for (let i = 0; i < k; i++) F.push(at + (I ? I[i] : i)); });
  if (skip) for (let i = 0; i < P.length; i += 3) if (skip(P[i], P[i + 1], P[i + 2])) P[i] = NaN; return { P, F };
}
/** The top of the thing without its antennas: the height above which less than `area` m² of surface faces the sky. */
function crown({ P, F }, area) {
  const at = [], max = []; for (let i = 0; i < F.length; i += 3) { const [a, b, c] = [F[i] * 3, F[i + 1] * 3, F[i + 2] * 3], s = ((P[b + 2] - P[a + 2]) * (P[c] - P[a]) - (P[b] - P[a]) * (P[c + 2] - P[a + 2])) / 2; if (!(s > 0)) continue; const y = (P[a + 1] + P[b + 1] + P[c + 1]) / 3, k = Math.max(0, Math.round(y * 50)); at[k] = (at[k] ?? 0) + s; max[k] = Math.max(max[k] ?? 0, y); }
  let sum = 0; for (let k = at.length - 1; k >= 0; k--) if ((sum += at[k] ?? 0) >= area) return max[k]; return 0;
}
const reach = (P, a, ok = () => true) => { let lo = 1e9, hi = -1e9; for (let i = 0; i < P.length; i += 3) { const q = P[i + a]; if (q === q && ok(P[i], P[i + 1], P[i + 2])) { if (q < lo) lo = q; if (q > hi) hi = q; } } return [lo, hi]; };
/** x, z: from where to where it lies; hull: where the body ends in front, without the barrel; y: its height; rotor: [middle x, y, z, radius]. */
export function measure(model, id) {
  model.updateMatrixWorld(true); const u = model.userData, kind = id.split('.')[0], at = k => u.parts?.[k] && model.worldToLocal(u.parts[k].getWorldPosition(new THREE.Vector3()));
  if (kind === 'owl') {
    const all = corners(model), hubs = ['rotorL', 'rotorR'].map(at).filter(h => h && h.y > 3), hub = hubs[0], P = all.P; let R = 0; if (!hub) return null;
    for (let i = 0; i < P.length; i += 3) if (Math.abs(P[i] - hub.x) > 1.6 && Math.abs(P[i + 1] - hub.y) < .4) R = Math.max(R, Math.hypot(P[i] - hub.x, P[i + 2] - hub.z));       // the blades: level with the hub and away from the middle line, where the tail is
    const solid = (x, y) => hubs.every(h => y < h.y - .4 || y > h.y + .3); return { x: reach(P, 0, solid), z: reach(P, 2, solid), y: crown(all, .03), rotor: [hub.x, Math.max(...hubs.map(h => h.y)), hub.z, R] };
  }
  if (kind === 'wick') {
    const d = at('drone'), all = corners(model, d && ((x, y, z) => y > d.y - .35 && Math.hypot(x - d.x, z - d.z) < 1.5)), m = u.mats?.indexOf('w.face') ?? -1; let y = 0;
    if (m >= 0) { const S = u.body.geometry.attributes.aS, k = u.body.matrix, men = Object.keys(u.parts).filter(k => /^m\d/.test(k)).map(at), g = u.body.geometry.attributes.position; for (const o of men) { let n = 0, x = 0, z = 0; for (let i = 0; i < S.count; i++) if (Math.round(S.getX(i)) === m) { v.fromBufferAttribute(g, i).applyMatrix4(k); if (Math.hypot(v.x - o.x, v.z - o.z) < .55) { n++; x += v.x; z += v.z; } } if (n) y = Math.max(y, reach(all.P, 1, (a, b, c) => Math.hypot(a - x / n, c - z / n) < .13)[1]); } }       // the top of the helmet, over the face; not the pack, the rifle or the aerial behind it
    return { x: reach(all.P, 0), z: reach(all.P, 2), y: y || crown(all, .004), man: true };
  }
  const all = corners(model), P = all.P; if (!u.hull && !/^(anvil|rain|herd|mule)$/.test(kind)) { const Y = reach(P, 1); return { x: reach(P, 0), z: reach(P, 2), y: Y[1] - Math.max(0, Y[0]), man: !/^(boss|dog|charger|siege)$/.test(kind), foe: true }; }
  const z = reach(P, 2), hull = reach(P, 2, x => Math.abs(x) > .4)[1]; return { x: reach(P, 0), z, hull: z[1] - hull > .15 ? hull : null, y: crown(all, .03) };
}

/* ---------- drawing ---------- */
/** Half of a standing man, metres, from the crown down the right side to the crotch. */
const HALF = [[0, 1.8], [.05, 1.79], [.085, 1.745], [.095, 1.68], [.083, 1.61], [.055, 1.56], [.055, 1.5], [.13, 1.47], [.2, 1.43], [.235, 1.35], [.255, 1.18], [.275, 1], [.29, .84], [.275, .74], [.24, .74], [.225, .84], [.213, 1], [.19, 1.19], [.165, 1.05], [.175, .92], [.178, .74], [.16, .5], [.15, .28], [.125, .08], [.17, 0], [.06, 0], [.055, .1], [.052, .3], [.045, .5], [.018, .8]];
/** aB: metres sideways and up as the picture shows it, for what always faces the eye (the man, the staff). aV: 0 always, 1 to 4 only while the right, left, front, rear side is the near one. aT: x, y in the strip of figures, and what it is: 0 paint, 1 a painted figure, 2 flat bone, 3 flat ink, 4 the man, 5 a flat figure. */
class Pen {
  p = []; b = []; t = []; v = [];
  put(at, off, uv, side) { this.p.push(...at); this.b.push(...off); this.t.push(...uv); this.v.push(side); }
  quad(c, side, kind, u = [0, 1]) { for (const i of [0, 1, 2, 0, 2, 3]) this.put(c[i].off ? c[i].at : c[i], c[i].off ?? [0, 0], [i === 0 || i === 3 ? u[0] : u[1], i < 2 ? 0 : 1, kind], side); }
}
const FIG = 11, digits = n => String(n).split('').map(Number);
function strip() {
  const c = document.createElement('canvas'), g = c.getContext('2d'), t = new THREE.CanvasTexture(c); c.width = 44 * FIG; c.height = 64; t.generateMipmaps = true; t.anisotropy = 8;
  const draw = () => { g.clearRect(0, 0, c.width, c.height); g.fillStyle = '#fff'; g.font = '700 66px "LS Cond","Bahnschrift","Arial Narrow",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; for (let i = 0; i < 10; i++) g.fillText(i, i * 44 + 22, 56); t.needsUpdate = true; }; draw(); return { t, draw };
}

/** turn: the group that turns with the model. on.wake(): draw again. */
export function createRuler(turn, on) {
  const fig = strip(), U = { uA: { value: new THREE.Vector4() }, uS: { value: new THREE.Vector2() }, tF: { value: fig.t }, uBone: { value: new THREE.Color(C.bone) }, uInk: { value: new THREE.Color(C.ink) } }, mat = new THREE.MeshLambertMaterial({ color: C.bone, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true });
  mat.onBeforeCompile = sh => { Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aB;attribute vec3 aT;attribute float aV;uniform vec4 uA;uniform vec2 uS;varying vec3 vT;varying float vA;').replace('#include <begin_vertex>', '#include <begin_vertex>\nif(aT.z>1.5)transformed.z+=uS.x;vT=aT;vA=aV<.5?1.:aV<1.5?uA.x:aV<2.5?uA.y:aV<3.5?uA.z:uA.w;')
      .replace('#include <project_vertex>', 'vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);mvPosition.xyz+=(viewMatrix*vec4(aB.x+(aT.z>1.5?uS.y:0.),aB.y,0.,0.)).xyz;gl_Position=projectionMatrix*mvPosition;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tF;uniform vec3 uBone,uInk;varying vec3 vT;varying float vA;')
      .replace('#include <color_fragment>', 'float kind=floor(vT.z+.5);bool fg=kind==1.||kind==5.;float ink=fg?texture2D(tF,vT.xy).a:1.;diffuseColor.a*=vA*ink*(kind<1.5?.86:kind==4.?.6:.92);if(diffuseColor.a<.01)discard;')
      .replace('#include <opaque_fragment>', 'if(kind>1.5)outgoingLight=kind==3.?uInk:uBone*(kind==4.?.5:.5);else outgoingLight=max(outgoingLight,uBone*.13);\n#include <opaque_fragment>'); };
  mat.customProgramCacheKey = () => 'ruler'; const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.renderOrder = 2; mesh.visible = false; turn.add(mesh);
  const el = document.createElement('div'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), [ext, line] = ['thin', ''].map(c => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); if (c) p.setAttribute('class', c); svg.append(p); return p; }), btn = document.createElement('button'), known = new Map(); el.className = 'sizes'; el.setAttribute('role', 'img'); btn.type = 'button'; btn.className = 'rule'; btn.onclick = () => set({ on: !shown });
  let shown = true, style = 'sheet', M = null, slide = 0, push = 0, dims = [], labels = [], all = 0, first = 0;
  document.fonts?.load('700 66px "LS Cond"', '0123456789').then(() => { fig.draw(); on.wake(); }).catch(() => {});

  /** The lines of this exhibit, in the metres of the turning group. side: the near side they need (aV); a, b: ends on the thing itself; n: outward; gap: how far out the line runs. */
  function lay() {
    const { X, Z, y, hull, rotor, man, foe } = M, s = M.s, out = []; if (!man && !foe) for (const [side, x, n] of [[1, X[1], 1], [2, X[0], -1]]) {
      const run = (key, z0, z1, gap, own) => out.push({ key, side, m: z1 - Z[0], a: [x, 0, z0], b: [x, 0, z1], n: [n, 0, 0], gap: gap * s, own }); if (hull) { run('hull', Z[0], hull, .45); run('gun', Z[0], Z[1], 1.05, [hull, Z[1]]); } else run(rotor ? 'body' : 'long', Z[0], Z[1], .45); }
    if (!man && !foe) for (const [side, z, n] of [[3, hull ?? Z[1], 1], [4, Z[0], -1]]) out.push({ key: 'wide', side, m: X[1] - X[0], a: [X[0], 0, z], b: [X[1], 0, z], n: [0, 0, n], gap: .45 * s });
    for (const side of [1, 2]) out.push({ key: man ? 'tall' : 'high', side, m: y, a: [M.post[side - 1], 0, M.pz], b: [M.post[side - 1], y, M.pz], up: true });
    if (rotor) out.push({ key: 'rotor', side: 0, m: rotor[3] * 2, disc: rotor }); return out;
  }
  function build() {
    const { X, Z, y, hull, s, man, foe, rotor } = M, pen = new Pen(), W = .06 * s;
    for (const side of [1, 2]) { const at = [M.stand[side - 1], 0, M.pz]; const pts = [...HALF, ...HALF.slice(1).reverse().map(([x, h]) => [-x, h])], shape = pts.map(p => new THREE.Vector2(...p)); for (const f of THREE.ShapeUtils.triangulateShape(shape, [])) for (const i of f) pen.put(at, pts[i], [0, 0, 4], side); }
    first = pen.v.length;
    // the staff: half metres in turn, its foot on the ground, a figure at every metre
    const every = y > 9 ? 2 : 1, end = y, half = .05 * s; for (const side of [1, 2]) { const at = [M.post[side - 1], 0, M.pz], r = (x0, x1, y0, y1, kind, u) => pen.quad([[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(off => ({ at, off })), side, kind, u);
      for (let h = 0, i = 0; h < end - 1e-6; h += every / 2, i++) r(-half, half, h, Math.min(end, h + every / 2), i % 2 ? 3 : 2); r(-half - .016 * s, -half, 0, end, 2); r(half, half + .016 * s, 0, end, 2); for (let h = every; h <= end - .12 * s; h += every) digits(h).forEach((q, i, l) => r(half + (.07 + i * .13) * s, half + (.2 + i * .13) * s, h - .1 * s, h + .1 * s, 5, [q / FIG, (q + 1) / FIG])); }
    // the paint on the road: one line, a tick every half metre, longer ones and a figure every metre, drawn out as road letters are
    const flat = (o, n, along, side) => { const L = Math.hypot(o.b[0] - o.a[0], o.b[2] - o.a[2]), H = .014, P = (t, d) => [o.a[0] + along[0] * t + n[0] * d, H, o.a[2] + along[2] * t + n[2] * d], g = o.gap, bar = (t0, t1, d0, d1, kind = 0, u) => pen.quad([P(t0, d1), P(t1, d1), P(t1, d0), P(t0, d0)], side, kind, u), r = n[2] * along[0] - n[0] * along[2] > 0;       // r: for whoever stands outside, does it run to the right
      bar(0, L, g, g + W); for (let k = 0; k <= L * 2 + 1e-6; k++) { const t = k / 2, whole = k % 2 === 0, w = whole ? W : W * .6; bar(Math.max(0, t - w / 2), Math.min(L, t + w / 2), g + W, g + (whole ? .3 : .17) * s); if (whole && k) digits(k / 2).forEach((q, i, l) => { const c = t + (i - (l.length - 1) / 2) * .24 * s * (r ? 1 : -1), e = .13 * s * (r ? 1 : -1); bar(c - e, c + e, g + .38 * s, g + .98 * s, 1, [q / FIG, (q + 1) / FIG]); }); } bar(L - W, L, g + W, g + .5 * s); if (o.stop) bar(o.stop - W, o.stop, g - .3 * s, g + .5 * s); };
    if (!man && !foe) { for (const [side, x, n] of [[1, X[1], 1], [2, X[0], -1]]) flat({ a: [x, 0, Z[0]], b: [x, 0, Z[1]], gap: .45 * s, stop: hull ? hull - Z[0] : 0 }, [n, 0, 0], [0, 0, 1], side); for (const [side, z, n] of [[3, hull ?? Z[1], 1], [4, Z[0], -1]]) flat({ a: [X[0], 0, z], b: [X[1], 0, z], gap: .45 * s }, [0, 0, n], [1, 0, 0], side); }
    if (rotor) { const [cx, , cz, R] = rotor, N = 144, w = .035; for (let i = 0; i < N; i += 2) { const q = [i, i + 1.2].map(k => k / N * Math.PI * 2), c = (a, r) => [cx + Math.cos(a) * r, .013, cz + Math.sin(a) * r]; pen.quad([c(q[0], R - w), c(q[1], R - w), c(q[1], R + w), c(q[0], R + w)], 0, 0); } }
    all = pen.v.length; const g = new THREE.BufferGeometry(), put = (k, a, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, n)); put('position', pen.p, 3); put('normal', pen.p.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3); put('aB', pen.b, 2); put('aT', pen.t, 3); put('aV', pen.v, 1); mesh.geometry.dispose(); mesh.geometry = g;
  }
  const W = () => WORDS[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'], say = (m, man) => m.toFixed(man ? 2 : 1);
  function write() {
    const T = W(); btn.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M+2 7h16v6H2zM+5 7v3M+8 7v2M+11 7v3M+14 7v2"/></svg>'; btn.append(T.on); btn.title = T.aria; btn.setAttribute('aria-label', T.aria); btn.disabled = !M; btn.classList.toggle('on', shown && !!M); btn.setAttribute('aria-pressed', String(shown)); const live = shown && !!M; el.style.display = live ? '' : 'none'; mesh.visible = live; svg.style.display = style === 'sheet' ? '' : 'none'; mesh.geometry.setDrawRange(0, style === 'sheet' ? first : Infinity); if (!M) return;
    dims = lay(); const keys = [...new Set(dims.map(d => d.key))]; labels = [...keys, 'man'].map(key => { const d = dims.find(q => q.key === key), e = document.createElement('div'), b = document.createElement('b'); b.textContent = d ? say(d.m, M.man) : say(MAN, true); e.dataset.size = key; if (!d) e.className = 'man'; e.append(...(document.documentElement.lang.startsWith('zh') || d ? [T[key]] : [T.man]), b, T.m); return { key, e, w: 0, t: .5 }; });
    el.setAttribute('aria-label', labels.slice(0, -1).map(l => l.e.textContent).join(' · ')); el.replaceChildren(svg, ...labels.map(l => l.e));
  }
  function set(o) { shown = o.on ?? shown; style = o.style ?? style; write(); on.wake(); }

  const p = new THREE.Vector3(), clip = (a, b, R) => { let t0 = 0, t1 = 1; const d = [b[0] - a[0], b[1] - a[1]]; for (const [q, r] of [[-d[0], a[0] - R[0]], [d[0], R[2] - a[0]], [-d[1], a[1] - R[1]], [d[1], R[3] - a[1]]]) { if (!q) { if (r < 0) return null; } else if (q < 0) t0 = Math.max(t0, r / q); else t1 = Math.min(t1, r / q); } return t0 < t1 ? [t0, t1] : null; };
  const hit = (a, b) => a[0] < b[2] + 4 && b[0] < a[2] + 4 && a[1] < b[3] + 2 && b[1] < a[3] + 2, smooth = x => { const t = Math.min(1, Math.max(0, (x + .05) / .1)); return t * t * (3 - 2 * t); };
  return {
    el, btn, set, words: write, mesh, get on() { return shown; }, get style() { return style; }, get sizes() { return M && Object.fromEntries(dims.map(d => [d.key, d.m])); },
    /** Nothing is measured: an empty floor, or something known only by its outline, whose size is not on file yet. */
    strip() { M = null; dims = []; mesh.visible = false; write(); },
    /** off: how far the model was moved to stand in the middle (stage.js, centre). Not measured: a model in the air, there for a moment until the fine one has come, and the game's own squad, whose men are made larger than life so that they can be seen from above. */
    dress(model, id, off, spec) {
      if (spec.fly || /^wick/.test(id) && !model.userData.fine) { M = null; write(); return; } const key = id + !!model.userData.fine; let q = known.get(key); if (!q) known.set(key, q = measure(model, id)); if (!q) { M = null; write(); return; }
      const X = q.x.map(n => n + off[0]), Z = q.z.map(n => n + off[1]), s = Math.min(3, Math.max(.6, spec.r / 5.2)), crowd = q.man || q.foe, out = q.rotor ? .2 : crowd ? .1 + .1 * s : .35 * s, pz = /^(walker|dog)/.test(id) ? Z[1] - .2 : crowd ? (Z[0] + Z[1]) / 2 - (Z[1] - Z[0]) * .3 : Z[0] - .3, x = [X[1] + out, X[0] - out], more = .42 + .1 * s; M = { ...q, X, Z, s, hull: q.hull && q.hull + off[1], rotor: q.rotor && [q.rotor[0] + off[0], q.rotor[1], q.rotor[2] + off[1], q.rotor[3]], pz, lim: spec.r - .3 - .1 * s, post: x, stand: [x[0] + more, x[1] - more] }; build(); write();
    },
    /** Before a frame: which sides are the near ones. */
    aim(yaw, box, ppm) { if (!M) return; slide = push = 0; { const c = Math.cos(yaw), q = Math.sin(yaw), x = M.stand[-q >= 0 ? 0 : 1], far = x * c + M.pz * q, away = box.h / 2 / Math.tan(13 * Math.PI / 180) / ppm, edge = box.half / ppm * (1 - (M.pz * c - x * q) / away) - .5, lim = Math.min(M.lim, edge); if (Math.abs(far) > lim && Math.abs(q) > .15) slide = Math.min(M.pz < 0 ? -M.pz : 0, Math.max(0, (Math.sign(far) * lim - x * c) / q - M.pz)); const rest = far + slide * q; push = Math.sign(rest) * Math.min(0, edge - Math.abs(rest)); } U.uS.value.set(slide, push);       // seen from the side, the man and the staff come a step along the machine, or they would stand among the words
      const a = smooth(-Math.sin(yaw)), b = smooth(Math.cos(yaw)); U.uA.value.set(a, 1 - a, b, 1 - b); },
    /** After a frame: the lines and words over it. free: the part of the canvas (main.js, measure) that belongs to the exhibit; shut: rectangles where other words stand. */
    frame(cam, yaw, box, shut) {
      if (!M || !shown) return; const sheet = style === 'sheet', s = M.s, near = d => !d.side || [-Math.sin(yaw), Math.sin(yaw), Math.cos(yaw), -Math.cos(yaw)][d.side - 1] >= 0, to = ([x, y, z]) => { p.set(x, y, z).applyMatrix4(turn.matrixWorld).project(cam); return [(p.x * .5 + .5) * box.w, (.5 - p.y * .5) * box.h]; }, R = [Math.max(4, box.fx - box.half), 4, Math.min(box.w - 4, box.fx + box.half), box.scrolls ? box.h - 58 : box.fy + box.fh / 2 - 50]; let L = '', E = ''; const taken = [...shut];
      const wide = Math.sin(yaw), cosy = Math.cos(yaw), mv = (a, b) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
      const stroke = (a, b) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = [-(b[1] - a[1]) / n * 5, (b[0] - a[0]) / n * 5]; L += mv(a, b); for (const e of [a, b]) L += mv([e[0] - t[0], e[1] - t[1]], [e[0] + t[0], e[1] + t[1]]); };
      for (const l of labels) {
        const d = l.key === 'man' ? null : dims.find(q => q.key === l.key && near(q)); l.w ||= l.e.offsetWidth; l.h ||= l.e.offsetHeight; let a, b, out, need = 0, alts = null;
        if (!d) { const k = -Math.sin(yaw) >= 0 ? 0 : 1; const q = h => to([M.stand[k] + push * cosy, h, M.pz + slide + push * wide]); alts = [q(0), [...q(MAN), -1]]; a = b = alts[0]; out = [0, 1]; }
        else if (d.disc) { const [x, y, z, r] = d.disc, h = sheet ? y + .5 : 0; if (sheet) { a = to([x - r * cosy, h, z - r * wide]); b = to([x + r * cosy, h, z + r * wide]); out = [0, -1]; for (const q of [-1, 1]) E += mv(to([x + q * r * cosy, y, z + q * r * wide]), to([x + q * r * cosy, h + .15, z + q * r * wide])); } else { const c = [-.55, .55, -1, 1, -1.4, 1.4].map(q => to([x + r * Math.sin(q - yaw), 0, z + r * Math.cos(q - yaw)])); alts = c; a = b = c[0]; out = [0, 1]; } }
        else if (d.up) { const q = e => to([e[0] + push * cosy, e[1], e[2] + slide + push * wide]); a = q(d.a); b = q(d.b); if (sheet && !M.man && !M.foe) E += mv(to([d.side === 1 ? M.X[1] : M.X[0], d.m, d.a[2] + slide]), b); if (sheet) { stroke(a, b); } a = b; out = [0, -1]; }
        else { const g = sheet ? d.gap : .45 * s, q = (e, k) => to([e[0] + d.n[0] * k, 0, e[2] + d.n[2] * k]), own = !sheet && d.own ? [[d.a[0], 0, d.own[0]], [d.b[0], 0, d.own[1]]] : [d.a, d.b]; a = q(own[0], g + (sheet ? 0 : 1.05 * s)); b = q(own[1], g + (sheet ? 0 : 1.05 * s)); if (sheet) for (const e of [d.a, d.b]) E += mv(q(e, .1), q(e, g + .16 * s)); const c = q(own[0], g + s), f = q(own[0], g), n = Math.hypot(c[0] - f[0], c[1] - f[1]) || 1; out = [(c[0] - f[0]) / n, (c[1] - f[1]) / n]; need = Math.hypot(a[0] - b[0], a[1] - b[1]) < (sheet ? 26 : 14) ? 1 : 0; }
        // both ends of a line carry a short stroke across it
        if (sheet && d && a !== b) stroke(a, b);
        const inside = q => q[0] > R[0] && q[0] < R[2] && q[1] > R[1] && q[1] < R[3], point = a === b, c = point ? [0, 1] : clip(a, b, R); let ok = null; if (c && !need) for (const t of point ? alts ?? [a] : [l.t, .5, .36, .64, .22, .78, .1, .9]) { if (point) { a = b = t; if (!inside(a)) continue; if (t[2]) out = [0, t[2]]; } const k = c[0] + (c[1] - c[0]) * (point ? 0 : t), far = (Math.abs(out[0]) * l.w + Math.abs(out[1]) * l.h) / 2 + 5, x = Math.min(R[2] - l.w / 2, Math.max(R[0] + l.w / 2, a[0] + (b[0] - a[0]) * k + out[0] * far)), y = Math.min(R[3] - l.h / 2, Math.max(R[1] + l.h / 2, a[1] + (b[1] - a[1]) * k + out[1] * far)), r = [x - l.w / 2, y - l.h / 2, x + l.w / 2, y + l.h / 2]; if (!taken.some(q => hit(r, q))) { ok = r; if (!point) l.t = t; break; } }
        l.e.style.visibility = ok ? '' : 'hidden'; if (ok) { taken.push(ok); l.e.style.transform = `translate(${ok[0].toFixed(1)}px,${ok[1].toFixed(1)}px)`; }
      }
      svg.style.clipPath = `inset(0 ${(box.w - R[2]).toFixed(0)}px ${(box.h - R[3]).toFixed(0)}px ${R[0].toFixed(0)}px)`; if (sheet) { line.setAttribute('d', L); ext.setAttribute('d', E); }
    },
  };
}
