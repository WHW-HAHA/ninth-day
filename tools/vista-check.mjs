// The view from the height (src/game/vista.js) against STYLE.md 0.7 and ART-001, worked out without a browser: node tools/vista-check.mjs
// For both cities, four picture shapes and the whole sway of the camera: the lit edges of the oblongs never meet the line in the sky; every foot stands under the horizon; unequal gaps, one section; no oblong shows its top; all of them upright; none within 24 pixels of an edge of the page.
import * as THREE from 'three';
import { STELE } from '../src/art/tokens.js';
// vista.js reads the lamps from look.js, which paints a few textures when it is loaded: here nobody looks at them
const any = new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 0 : any), set: () => true, apply: () => any }); globalThis.document ??= { getElementById: () => null, createElement: () => ({ getContext: () => any }) };
const { VIEW, RISE, ROW, LINE, row } = await import('../src/game/vista.js');
/** Left and right edge of the start page and of the last page, in pixels, as measured in the browser (C-104). */
const PAGE = { '1920x1080': [810, 90, 900], '1133x744': [660, 57, 717] };
let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log(c ? 'ok  ' : 'FAIL', n, x); };
const V = (...a) => new THREE.Vector3(...a), tall = ROW.w * STELE.tall.horizon, prime = n => n > 1 && ![2, 3, 5, 7].some(d => d < n && n % d === 0);
/** Where two pieces of straight line on the screen meet: the angle between them in degrees, or 0. */
const meet = ([a, b], [c, d]) => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], k = r[0] * s[1] - r[1] * s[0]; if (Math.abs(k) < 1e-9) return 0; const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / k, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / k; if (t < 0 || t > 1 || u < 0 || u > 1) return 0; return Math.acos(Math.min(1, Math.abs(r[0] * s[0] + r[1] * s[1]) / Math.hypot(...r) / Math.hypot(...s))) * 180 / Math.PI || 1e-3; };
const at = row(), gaps = at.slice(1).map((v, i) => (v - at[i]) / ROW.step); ok('at most 9 oblongs', at.length <= 9, at.length); ok('gaps 2, 3, 5, 7 times the step, over and over', gaps.every((g, i) => Math.abs(g - STELE.gaps[i % 4]) < 1e-9), gaps.join(' ')); ok('section 3:5, height a prime times the width', Math.abs(STELE.deep - 0.6) < 1e-9 && prime(STELE.tall.horizon), `${ROW.w} x ${ROW.w * STELE.deep} x ${tall}`); ok('lit on the top fifth at most', STELE.lit <= 0.2);
for (const [city, { eye, yaw }] of Object.entries(VIEW)) for (const [W, H] of [[1920, 1080], [1133, 744], [844, 390], [2560, 1080]]) {
  let hits = 0, near = 1e9, seen = 0, over = 1e9, foot = 1e9, lean = 0, page = 1e9; const E = V(...eye), f = Math.PI - yaw * Math.PI / 180;
  for (const [sx, sz] of [[0, 0], [7, 3], [7, -3], [-7, 3], [-7, -3]]) {
    const cam = new THREE.PerspectiveCamera(30, W / H, 8, 5200); cam.position.set(E.x + sx, E.y, E.z + sz); cam.rotation.y = f - Math.PI; cam.updateMatrixWorld(); cam.projectionMatrix.elements[9] = -RISE * cam.projectionMatrix.elements[5]; const px = p => { const q = p.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; };
    const dir = x => V(Math.sin(f) - Math.cos(f) * x, (x - LINE.from) * Math.tan(LINE.lean * Math.PI / 180), Math.cos(f) + Math.sin(f) * x), line = [LINE.from, LINE.to].map(x => px(cam.position.clone().addScaledVector(dir(x), 2000))), horizon = px(cam.position.clone().add(V(Math.sin(f), 0, Math.cos(f)).multiplyScalar(4000)))[1];
    for (const k of at) {
      const m = new THREE.Matrix4().makeRotationY(STELE.bearing).setPosition(E.x + Math.sin(f) * ROW.far - Math.cos(f) * k, ROW.foot, E.z + Math.cos(f) * ROW.far + Math.sin(f) * k), P = (x, y, z) => px(V(x * ROW.w, y * tall, z * ROW.w * STELE.deep).applyMatrix4(m)), mid = P(0, 0.5, 0); if (mid[0] < -40 || mid[0] > W + 40) continue; if (!sx) seen++;
      for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) { for (const q of PAGE[`${W}x${H}`] ?? []) page = Math.min(page, Math.abs(P(x, 0.5, z)[0] - q)); lean = Math.max(lean, Math.abs(P(x, 0, z)[0] - P(x, 1, z)[0])); const e = [P(x, 1 - STELE.lit, z), P(x, 1, z)]; foot = Math.min(foot, P(x, 0, z)[1] - horizon); over = Math.min(over, -e[1][1]); if (meet(e, line)) hits++; const t = (e[0][0] - line[0][0]) / (line[1][0] - line[0][0]); if (t > 0 && t < 1) near = Math.min(near, line[0][1] + (line[1][1] - line[0][1]) * t - e[0][1]); }
    }
  }
  ok(`${city} ${W}x${H}: cold lines that meet`, hits === 0, `${hits}; the line passes at least ${near.toFixed(0)} px under the lit part; ${seen} oblongs in the picture`); ok(`${city} ${W}x${H}: every foot under the horizon`, foot > 0, `by ${foot.toFixed(0)} px`); ok(`${city} ${W}x${H}: tops out of the picture`, over > 0, `by ${over.toFixed(0)} px`); ok(`${city} ${W}x${H}: all upright`, lean < 0.5, `${lean.toFixed(2)} px off`); if (page < 1e9) ok(`${city} ${W}x${H}: clear of the page`, page >= 24, `${page.toFixed(0)} px`);
}
console.log(bad ? `${bad} FAILED` : 'all ok'); process.exit(bad ? 1 : 0);
