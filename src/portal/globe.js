// The globe of the portal. Ten draws, no post-processing, no shadows, no depth buffer: everything is a flat sprite or a thin ribbon placed by the same small projection, back to front.
// Look: docs/design/portal/sheet.html (first frame). One unit on the sheet is 1/326 of the globe's radius there, so sizes below are the sheet's pixels.
import { WebGLRenderer, Scene, Camera, Mesh, Points, BufferGeometry, BufferAttribute, RawShaderMaterial, GLSL3, Quaternion, Vector4, Vector3, Vector2, Matrix3, Matrix4, NormalBlending, DynamicDrawUsage } from 'three';
import { LAND } from './land.js'; import { CITIES } from './war.js'; import { C } from '../art/tokens.js';

const D = Math.PI / 180, HOME = { lat: 80, lon: 62 }, SWAY = 8, SWAY_MS = 90e3, REST = 8000, ZOOM = [0.8, 2.2], NEAR = 1.6, SHEET = 326;
const at = (lat, lon) => { const p = lat * D, l = lon * D; return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)]; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const n = Math.hypot(...a); return a.map(q => q / n); }, angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) / D;
const slerp = (a, b, t) => { const w = angle(a, b) * D, s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s; return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q]; };
const random = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), LAMP = rgb(C.lamp), ALARM = rgb(C.alarm), COLD = rgb(C.cold), FELL = rgb(C.fallen);
const SPOT = CITIES.map(c => at(c.lat, c.lon)), RING = [0, 1, 2, 4, 3, 5, 0], TURN = new Vector3(0, 1, 0), TILT = new Vector3(1, 0, 0);
/** The orientation that puts a place in the middle of the view, north up. */
const pose = (lat, lon, q = new Quaternion()) => q.setFromAxisAngle(TILT, lat * D).multiply(new Quaternion().setFromAxisAngle(TURN, -lon * D));

/** Two arms of the Line, in the world: it turns with the globe like anything else in the sky. Stood so that from home it runs steeply up between Moscow and Shanghai, clear of every lamp's glow and of every name on all four screens, wherever the slow sway has taken it; 1.26 globes across, so it stays clear of the columns too. */
const AXES = (() => { const roll = 54 * D, tilt = -12 * D, s = Math.sin(tilt), back = pose(HOME.lat, HOME.lon).invert(); return [[Math.cos(roll), Math.sin(roll), 0], [-Math.sin(roll) * s, Math.cos(roll) * s, Math.cos(tilt)]].map(a => new Vector3(...a).applyQuaternion(back).toArray()); })(), HOOP = AXES.map(a => a.map(n => (n * 1.26).toFixed(5)));

const HEAD = `precision highp float; uniform mat3 uR; uniform vec2 uC, uV; uniform float uS, uDpr, uT; uniform vec3 uSun; uniform vec4 uHot;
vec4 put(vec2 p) { return vec4(p.x / uV.x * 2.0 - 1.0, 1.0 - p.y / uV.y * 2.0, 0.0, 1.0); }
vec2 flat2(vec3 v) { return uC + vec2(v.x, -v.y) * uS; }
float limb(vec3 v) { return 1.0 - 0.6 * clamp((length(v.xy) - 0.72) / 0.28, 0.0, 1.0); }
const vec4 GONE = vec4(2.0, 2.0, 0.0, 1.0);
float inHot(vec3 q) { return step(uHot.w, dot(q, uHot.xyz)); }                          // inside the ring round the city under attack (uHot: the city, and the cosine of the ring's radius; 2 when there is none)
`;
const FRAG = 'precision highp float; out vec4 o;\n';
const SHADERS = {
  disc: [`in vec2 position; out vec2 p; uniform float uU; void main() { p = position * (uS + 30.0 * uU); gl_Position = put(uC + vec2(p.x, -p.y)); }`,
    `uniform float uS, uU, uDpr; in vec2 p; void main() { float d = length(p), px = 1.0 / uDpr; vec3 c = mix(vec3(11, 17, 22), vec3(5, 8, 11), clamp(length(p - vec2(-0.215, 0.276) * uS) / uS, 0.0, 1.0)) / 255.0; float a = clamp((uS - d) / px + 0.5, 0.0, 1.0);
      float rim = clamp(1.0 - abs(d - uS) / px * 0.9, 0.0, 1.0) * 0.22; vec3 cold = vec3(${COLD}); c = mix(c, cold, a > 0.0 ? rim / max(rim, a) : 1.0); a = max(a, rim);
      if (d > uS + 11.0 * uU) { float g = atan(p.x, p.y) / 0.0523598776, n = floor(g + 0.5); bool big = mod(n + 120.0, 10.0) < 0.5; float off = abs(g - n) * 0.0523598776 * d, end = uS + (big ? 22.0 : 16.0) * uU; float k = clamp(1.0 - off / px, 0.0, 1.0) * step(uS + 12.0 * uU, d) * step(d, end); c = vec3(139, 145, 152) / 255.0; a = k * (big ? 0.6 : 0.3); }
      o = vec4(c, a); }`],
  land: [`in vec3 position; in vec2 aNear; out vec4 c; out float r; uniform vec2 uReach[18]; void main() { vec3 v = uR * position; if (v.z < 0.03) { gl_Position = GONE; gl_PointSize = 0.0; return; } gl_Position = put(flat2(v)); r = max(uS * ${(1.5 / SHEET).toFixed(5)} * uDpr, 1.15); gl_PointSize = r + 1.0; r /= gl_PointSize;
      float day = clamp((dot(position, uSun) + 0.1) / 0.3, 0.0, 1.0); c = vec4((vec3(82, 82, 84) + vec3(48, 46, 44) * day) / 255.0, (0.44 + 0.5 * v.z) * limb(v));
      if (aNear.x >= 0.0) { vec2 to = uReach[int(aNear.x)]; float past = aNear.y - to.x; if (past < 0.0) c = vec4(vec3(${LAMP}), (0.3 + 0.42 * v.z) * limb(v)); else if (past < to.y) c = vec4(vec3(${FELL}) * 1.25, (0.5 + 0.5 * v.z) * limb(v)); } c.a *= 1.0 - 0.7 * inHot(position); }`,
    `in vec4 c; in float r; void main() { vec2 q = abs(gl_PointCoord - 0.5) * 2.0; float w = 1.0 - r, k = clamp((1.0 - max(q.x, q.y)) / max(w, 0.001) * 0.5, 0.0, 1.0); o = vec4(c.rgb, c.a * k); }`],
  ember: [`in vec3 position; in vec4 aTone; out float a, core, halo; void main() { vec3 v = uR * position; if (v.z < 0.04) { gl_Position = GONE; gl_PointSize = 0.0; return; } gl_Position = put(flat2(v)); float r = max(uS * ${(1.05 / SHEET).toFixed(5)}, 0.6), all = aTone.w > 0.5 ? r * 5.5 : r + 0.5 / uDpr; halo = aTone.w; core = r / all; gl_PointSize = all * 2.0 * uDpr;
      a = aTone.x * (0.4 + 0.6 * v.z) * limb(v) * (1.0 + 0.32 * sin(6.2831853 * (uT / aTone.y + aTone.z))); }`,
    `in float a, core, halo; void main() { float d = length(gl_PointCoord - 0.5) * 2.0, soft = max(fwidth(d), 0.01); float k = clamp((core - d) / soft + 0.5, 0.0, 1.0) * a; if (halo > 0.5) k = max(k, 0.16 * a * (1.0 - d * d) * step(d, 1.0)); o = vec4(0.808, 0.22, 0.133, k); }`],
  ribbon: [`in vec3 position, aTo; in vec4 aCol; in vec3 aHow; in vec2 aDash; out vec4 c; out float side, dash, wide, away; void main() { vec3 a = uR * position, b = uR * aTo, v = aHow.y > 0.5 ? b : a; if (min(a.z, b.z) < 0.02) { gl_Position = GONE; return; } vec2 p = flat2(a), q = flat2(b), n = q - p; n = length(n) < 0.001 ? vec2(0) : normalize(n); n = vec2(-n.y, n.x);
      float half_ = aHow.z * 0.5 + 0.5 / uDpr; side = aHow.x * half_; dash = (aHow.y > 0.5 ? aDash.y : aDash.x) * ${SHEET}.0; c = vec4(aCol.rgb, aCol.a * smoothstep(0.02, 0.14, v.z)); wide = aHow.z * 0.5; away = uHot.w - dot(aHow.y > 0.5 ? aTo : position, uHot.xyz); gl_Position = put((aHow.y > 0.5 ? q : p) + n * side); }`,
    `uniform float uDpr; in vec4 c; in float side, dash, wide, away; void main() { if (away < 0.0) discard; float k = clamp((wide - abs(side)) * uDpr + 0.5, 0.0, 1.0); if (dash > 0.0) k *= step(mod(dash, 10.0), 5.0); o = vec4(c.rgb, c.a * k); }`],
  spark: [`in vec3 position; in vec4 aCol; in vec2 aKind; out vec4 c; out float kind; void main() { vec3 v = uR * position; if (v.z < 0.06 || aCol.a <= 0.0) { gl_Position = GONE; gl_PointSize = 0.0; return; } gl_Position = put(flat2(v)); kind = aKind.x; gl_PointSize = max(aKind.y * uS / ${SHEET}.0, aKind.y * 0.62) * uDpr; c = vec4(aCol.rgb, aCol.a * (kind < 0.5 ? 0.35 + 0.6 * v.z : 1.0)); }`,
    `in vec4 c; in float kind; void main() { vec2 q = abs(gl_PointCoord - 0.5) * 2.0; float d = kind < 0.5 ? q.x + q.y : kind < 1.5 ? max(q.x, q.y) : length(q), s = max(fwidth(d), 0.02), k = kind < 1.5 ? clamp((0.92 - d) / s + 0.5, 0.0, 1.0) : pow(max(0.0, 1.0 - d), 2.0); o = vec4(c.rgb, c.a * k); }`],
  lamp: [`in vec3 position; in vec2 aOne; out float a, core, own; uniform float uU; void main() { vec3 v = uR * position; own = uHot.w < 1.5 && dot(position, uHot.xyz) > 0.99999 ? 1.0 : 0.0; if (v.z < 0.0) { gl_Position = GONE; gl_PointSize = 0.0; return; } gl_Position = put(flat2(v)); float r = max(30.0 * uU, 19.0) * (1.0 + 0.05 * sin(6.2831853 * (uT / 5.3 + aOne.x))); core = max(3.1 * uU, 2.0) / r; a = smoothstep(0.0, 0.10, v.z) * aOne.y; gl_PointSize = 2.0 * r * uDpr; }`,
    `in float a, core, own; uniform mat3 uR; uniform vec4 uHot; uniform vec2 uC, uV; uniform float uS, uDpr; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard; vec2 at = vec2(gl_FragCoord.x / uDpr - uC.x, uC.y - uV.y + gl_FragCoord.y / uDpr) / uS; bool in_ = uHot.w < 1.5 && dot(vec3(at, sqrt(max(0.0, 1.0 - dot(at, at)))), uR * uHot.xyz) > uHot.w; float h = own > 0.5 || in_ ? 0.0 : d < 0.25 ? mix(0.75, 0.30, d * 4.0) : 0.30 * (1.0 - (d - 0.25) / 0.75); vec3 warm = mix(vec3(1.0, 0.769, 0.47), vec3(${LAMP}), min(1.0, d * 4.0)); float k = clamp((core - d) / max(fwidth(d), 0.01) + 0.5, 0.0, 1.0); o = vec4(mix(warm, vec3(1.0, 0.957, 0.87), k), max(h, k) * a); }`],
  // The ring round the city under attack: one hard line of alarm red, 1.5 pixels, the same for all six (ART-127). No glow of its own, and no lamp's glow inside it: red on amber turns orange.
  hot: [`in vec2 position; out float side; uniform vec3 uEast, uNorth; void main() { float k = uHot.w, s = sqrt(max(0.0, 1.0 - k * k)), c = cos(position.x), d = sin(position.x); vec3 v = uR * (uHot.xyz * k + (uNorth * c + uEast * d) * s), t = uR * (uEast * c - uNorth * d); if (k > 1.0 || v.z < 0.0) { gl_Position = GONE; return; } side = position.y * (0.75 + 0.5 / uDpr); gl_Position = put(flat2(v) + normalize(vec2(t.y, t.x) + 1e-6) * side); }`,
    `uniform float uDpr; in float side; void main() { o = vec4(${ALARM}, clamp((0.75 - abs(side)) * uDpr + 0.5, 0.0, 1.0)); }`],
  // The Line: a ring round the globe. The old story had the enemy build it in orbit, the new one does not know it: it goes when the red Steles come (portal-v1.md 2.3). One hard line, one brightness, no glow, and nothing about it ever changes. Drawn last, so no lamp tints it; the globe hides its far half.
  orbit: [`in vec2 position; out vec3 v; out float side, wide; uniform float uU; void main() { wide = min(1.0, 0.7 + 0.3 * uU) * 0.5; float c = cos(position.x), s = sin(position.x); vec3 a = uR * vec3(${HOOP[0]}), b = uR * vec3(${HOOP[1]}), t = b * c - a * s; v = a * c + b * s; side = position.y * (wide + 0.5 / uDpr); gl_Position = put(flat2(v) + normalize(vec2(t.y, t.x)) * side); }`,
    `uniform float uS, uDpr; in vec3 v; in float side, wide; void main() { float k = clamp((wide - abs(side)) * uDpr + 0.5, 0.0, 1.0); if (v.z < 0.0) k *= clamp((length(v.xy) - 1.0) * uS * uDpr + 0.5, 0.0, 1.0); o = vec4(${COLD}, k * 0.92); }`],
};

/** Thin lines of constant width. Each piece: { a, b, col, alpha, w, dash: [from, to] in radians or null }. */
function ribbons(pieces) {
  const n = pieces.length, P = new Float32Array(n * 12), T = new Float32Array(n * 12), K = new Float32Array(n * 16), H = new Float32Array(n * 12), S = new Float32Array(n * 8), I = new Uint16Array(n * 6);
  pieces.forEach((s, i) => { for (let v = 0; v < 4; v++) { P.set(s.a, (i * 4 + v) * 3); T.set(s.b, (i * 4 + v) * 3); K.set([...s.col, s.alpha], (i * 4 + v) * 4); H.set([v & 1 ? 1 : -1, v >> 1, s.w ?? 1], (i * 4 + v) * 3); S.set(s.dash ?? [0, 0], (i * 4 + v) * 2); } I.set([0, 1, 2, 2, 1, 3].map(v => v + i * 4), i * 6); });
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('aTo', new BufferAttribute(T, 3)); g.setAttribute('aCol', new BufferAttribute(K, 4)); g.setAttribute('aHow', new BufferAttribute(H, 3)); g.setAttribute('aDash', new BufferAttribute(S, 2)); g.setIndex(new BufferAttribute(I, 1)); return g;
}
const line = (pts, o) => { const out = []; let s = 0; for (let i = 0; i + 1 < pts.length; i++) { const d = o.dashed ? angle(pts[i], pts[i + 1]) * D : 0; out.push({ ...o, a: pts[i], b: pts[i + 1], dash: o.dashed ? [s + 1e-4, s + d + 1e-4] : null }); s += d; } return out; };
/** A circle on the ground round a place, from bearing to bearing, degrees clockwise from north. */
const circle = (q, r, from = 0, to = 360, step = 6) => { const e = unit(cross([0, 1, 0], q)), n = cross(q, e), out = [], m = Math.max(1, Math.round((to - from) / step)); for (let i = 0; i <= m; i++) { const a = (from + (to - from) * i / m) * D, s = Math.sin(r * D), k = Math.cos(r * D); out.push([0, 1, 2].map(j => q[j] * k + (n[j] * Math.cos(a) + e[j] * Math.sin(a)) * s)); } return out; };

/** How wide a ring round a city may be: under half the way to the next lamp, so that one ring never holds two (London and Paris are three degrees apart). part: the share of that way. The red ring round a city under attack is measured on the screen instead: see ring(). */
const reach = (i, r, part = 0.45) => Math.min(r, part * Math.min(...SPOT.map((q, j) => (j === i ? 180 : angle(q, SPOT[i])))));

/** Everything that never changes: the land, the fallen, the steles and their net, the lines between the cities. Same seed, same world. */
function world() {
  const raw = atob(LAND.bits), bits = Uint8Array.from(raw, c => c.charCodeAt(0)), rnd = random(20350607), far = (v, d) => SPOT.every(q => angle(q, v) > d);
  const land = (lat, lon) => { const x = Math.floor(((lon + 540) % 360) / 360 * LAND.w) % LAND.w, y = Math.min(LAND.h - 1, Math.max(0, Math.floor((90 - lat) / 180 * LAND.h))), i = y * LAND.w + x; return bits[i >> 3] >> (i & 7) & 1; };
  const dots = []; for (let lat = 89, row = 0; lat > -84; lat -= 0.66, row++) { const n = Math.max(1, Math.round(545 * Math.cos(lat * D))); for (let k = 0; k < n; k++) { const lon = -180 + (k + (row % 2) * 0.5) * 360 / n; if (land(lat, lon)) dots.push(...at(lat, lon)); } }
  const near = new Float32Array(dots.length / 3 * 2).fill(-1), edge = Math.cos(9 * D); SPOT.forEach((q, c) => { const e = unit(cross([0, 1, 0], q)), n = cross(q, e); for (let i = 0, j = 0; i < dots.length; i += 3, j += 2) { if (dots[i] * q[0] + dots[i + 1] * q[1] + dots[i + 2] * q[2] < edge) continue; const v = dots.slice(i, i + 3), d = angle(q, v); if (near[j] >= 0 && near[j + 1] <= d) continue; near[j] = c * 3 + Math.round((Math.atan2(dot(v, e), dot(v, n)) / D - CITIES[c].from + 360) / 120) % 3; near[j + 1] = d; } });      // which front of which city a dot of land lies in, and how many degrees out
  const fallen = [], tone = []; for (let guard = 0; fallen.length < 1928 * 3 && guard < 4e5; guard++) { const lat = -45 + rnd() * 112, lon = -180 + rnd() * 360; if (!land(lat, lon) || rnd() > 0.1 + 0.9 * Math.exp(-(((lat - 30) / 22) ** 2)) || (lat > 59 && lon > -75 && lon < -10)) continue; const v = at(lat, lon); if (!far(v, 3.4)) continue; fallen.push(...v); tone.push(0.28 + 0.62 * rnd(), 4 + 5 * rnd(), rnd(), rnd() < 0.07 ? 1 : 0); }
  // Its steles stand on a grid it laid over the whole planet, by the bearing of the Line (STYLE.md 0.7): great circles through the Line's two ends, and great circles square to it. Apart by 2, 3, 5 and 7 times one length, over and over; four rounds of that close the circle. It joins them along those two directions only, so there is no triangle anywhere in it.
  const UNIT = 180 / 68, [p, q] = AXES, r = cross(p, q), turns = [], steles = [], rows = new Map(), joined = []; for (let k = 0, i = 0; k < 68; k += [2, 3, 5, 7][i++ % 4]) turns.push(k * UNIT * D);
  for (const side of [1, -1]) turns.forEach((a, i) => turns.forEach((b, j) => { const k = side * Math.cos(a), n = [Math.sin(b) * k, Math.cos(b) * k, side * Math.sin(a) * Math.cos(b)]; if (Math.hypot(...n) < 1e-6) return; const v = unit([0, 1, 2].map(m => p[m] * n[0] + q[m] * n[1] + r[m] * n[2])); if (!land(Math.asin(v[1]) / D, Math.atan2(v[0], v[2]) / D) || v[1] < -0.77 || !far(v, 12) || steles.some(o => angle(o, v) < 5.2)) return; const id = steles.push(v) - 1; for (const [key, by] of [[`a${i}`, Math.atan2(v.reduce((s, x, m) => s + x * p[m], 0), dot(v, q.map((x, m) => x * Math.cos(a) + r[m] * Math.sin(a))))], [`b${j}`, Math.atan2(dot(v, r), dot(v, q.map((x, m) => x * Math.cos(b) + p[m] * Math.sin(b))))]]) { if (!rows.has(key)) rows.set(key, []); rows.get(key).push([by, id]); } }));
  const clear = (a, b) => [0.25, 0.5, 0.75].every(t => far(slerp(a, b, t), 11)), walks = [];                 // no line of its net comes near a city either
  for (const row of rows.values()) { row.sort((a, b) => a[0] - b[0]); let run = [row[0][1]]; const end = () => { if (run.length > 2) walks.push(run.slice(0, 5).map(i => steles[i])); }; for (let i = 1; i < row.length; i++) { const [a, b] = [row[i - 1][1], row[i][1]]; if (angle(steles[a], steles[b]) < 25 && clear(steles[a], steles[b])) { joined.push([a, b]); run.push(b); } else { end(); run = [b]; } } end(); }
  const grid = []; for (let la = -60; la <= 60; la += 30) grid.push(...line(Array.from({ length: 73 }, (_, i) => at(la, -180 + i * 5)), { col: COLD, alpha: 0.06, w: 0.8 })); for (let lo = -180; lo < 180; lo += 30) grid.push(...line(Array.from({ length: 35 }, (_, i) => at(-85 + i * 5, lo)), { col: COLD, alpha: 0.06, w: 0.8 }));
  const lines = joined.map(([i, j]) => ({ a: steles[i], b: steles[j], col: COLD, alpha: 0.2, w: 0.7 }));
  const legs = RING.slice(1).map((b, i) => ({ a: SPOT[RING[i]], b: SPOT[b], w: angle(SPOT[RING[i]], SPOT[b]) })); for (const l of legs) lines.push(...line(Array.from({ length: 41 }, (_, i) => slerp(l.a, l.b, i / 40)), { col: LAMP, alpha: 0.5, w: 1, dashed: true }));
  SPOT.forEach((q, i) => lines.push(...line(circle(q, reach(i, 2.6), 0, 360, 9), { col: LAMP, alpha: 0.5, w: 1 })));
  return { dots, near, fallen, tone, steles, joined, walks, grid, lines, legs };
}

/** hooks: pick(cityId | null), lost(gone), moved(labels: [{x, y, on}], centre: {lat, lon}). layout comes from the page: { w, h, cx, cy, r, near: { cx, cy } } in CSS pixels. */
export function createGlobe(canvas, hooks) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), W = world(), U = { uR: { value: new Matrix3() }, uC: { value: new Vector2() }, uV: { value: new Vector2(1, 1) }, uS: { value: 1 }, uU: { value: 1 }, uDpr: { value: 1 }, uT: { value: 0 }, uSun: { value: new Vector3(1, 0, 0) }, uHot: { value: new Vector4(0, 1, 0, 2) }, uEast: { value: new Vector3() }, uNorth: { value: new Vector3() }, uReach: { value: new Float32Array(36) } };
  let gl = null; try { gl = new WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' }); } catch { /* no WebGL: the page goes on without the picture */ }
  for (const [e, gone] of [['webglcontextlost', true], ['webglcontextrestored', false]]) canvas.addEventListener(e, () => { if (!gone) gl?.setClearColor(C.ink, 1); hooks.lost?.(gone); });      // the browser took the picture away, or gave it back
  const scene = new Scene(), camera = new Camera(); scene.matrixAutoUpdate = false;
  const add = (kind, geometry, points) => { const m = new RawShaderMaterial({ glslVersion: GLSL3, uniforms: U, vertexShader: HEAD + SHADERS[kind][0], fragmentShader: FRAG + SHADERS[kind][1], transparent: true, depthTest: false, depthWrite: false, blending: NormalBlending }), o = points ? new Points(geometry, m) : new Mesh(geometry, m); o.frustumCulled = false; o.matrixAutoUpdate = false; scene.add(o); return o; };
  const cloud = sets => { const g = new BufferGeometry(); for (const [k, [a, n, live]] of Object.entries(sets)) { const b = new BufferAttribute(a instanceof Float32Array ? a : new Float32Array(a), n); if (live) b.setUsage(DynamicDrawUsage); g.setAttribute(k, b); } return g; };
  const quad = new BufferGeometry(); quad.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2)); quad.setIndex([0, 1, 2, 2, 1, 3]); add('disc', quad);
  add('ribbon', ribbons(W.grid)); add('land', cloud({ position: [W.dots, 3], aNear: [W.near, 2] }), true); add('ember', cloud({ position: [W.fallen, 3], aTone: [W.tone, 4] }), true); add('ribbon', ribbons(W.lines));
  const PULSES = 3, still = W.steles.length, trips = W.legs.flatMap((l, i) => (l.w < 12 ? [] : [0.3, 0.64].map((from, n) => ({ ...l, from: from + n * 0.03 * i })))), total = still + PULSES + trips.length, sp = new Float32Array(total * 3), sc = new Float32Array(total * 4), sk = new Float32Array(total * 2);
  for (let i = 0; i < total; i++) { const k = i < still ? 0 : i < still + PULSES ? 2 : 1; sp.set(W.steles[i] ?? [0, 1, 0], i * 3); sc.set(k === 1 ? [1, 0.851, 0.651, 1] : [...COLD, k ? 0 : 1], i * 4); sk.set([k, [4.6, 3.6, 17][k]], i * 2); }
  const sparks = add('spark', cloud({ position: [sp, 3, 1], aCol: [sc, 4, 1], aKind: [sk, 2] }), true), marks = add('ribbon', ribbons([{ a: SPOT[0], b: SPOT[0], col: ALARM, alpha: 0 }])), lampOn = new Float32Array(CITIES.flatMap((_, i) => [i * 0.37 % 1, 1])), lamps = add('lamp', cloud({ position: [SPOT.flat(), 3], aOne: [lampOn, 2, 1] }), true);
  const band = n => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(Array.from({ length: n * 2 + 2 }, (_, i) => [(i >> 1) / n * 2 * Math.PI, i & 1 ? 1 : -1]).flat()), 2)); g.setIndex(Array.from({ length: n }, (_, i) => [0, 1, 2, 2, 1, 3].map(k => k + i * 2)).flat()); return g; }, hot = add('hot', band(72)); add('orbit', band(256));
  if (gl) { gl.setClearColor(C.ink, 1); gl.sortObjects = false; }                                // drawn in the order they were added

  // where we look
  let L = { w: 1, h: 1, cx: 0, cy: 0, r: 100, near: { cx: 0, cy: 0 } }, chosen = -1, attack = -1, marked = '', sign = '';
  const q = pose(HOME.lat, HOME.lon), goal = new Quaternion(), spin = new Vector2(), step = new Quaternion(), m4 = new Matrix4(), eye = { zoom: 1, cx: 0, cy: 0 }; let zoomTo = 1, touched = -Infinity, held = 0, now = 0;
  const aim = () => (chosen >= 0 ? pose(CITIES[chosen].lat - 9, CITIES[chosen].lon, goal) : pose(HOME.lat, HOME.lon + (calm.matches ? 0 : SWAY * Math.sin(2 * Math.PI * (now % SWAY_MS) / SWAY_MS)), goal));
  const free = () => held > 0 || performance.now() - touched < REST, turn = (dx, dy) => { const a = Math.hypot(dx, dy); if (a < 1e-6) return; q.premultiply(step.setFromAxisAngle(new Vector3(dy / a, dx / a, 0), a / (L.r * eye.zoom))).normalize(); };
  const settle = () => { q.copy(aim()); eye.zoom = zoomTo = chosen >= 0 ? NEAR : 1; const c = chosen >= 0 ? L.near : L; eye.cx = c.cx; eye.cy = c.cy; spin.set(0, 0); touched = -Infinity; };

  // fingers and the mouse
  const down = new Map(); let moved = 0, gap = 0, last = 0;
  const spot = e => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }, spread = () => { const [a, b] = [...down.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  canvas.addEventListener('pointerdown', e => { if (e.button > 0) return; try { canvas.setPointerCapture(e.pointerId); } catch { /* a made-up pointer in a test */ } down.set(e.pointerId, spot(e)); held = down.size; if (held === 1) moved = 0; else { moved = 99; if (held === 2) gap = spread(); } spin.set(0, 0); last = e.timeStamp; });
  canvas.addEventListener('pointermove', e => { const was = down.get(e.pointerId); if (!was) return; const p = spot(e), dx = (p[0] - was[0]) / down.size, dy = (p[1] - was[1]) / down.size; down.set(e.pointerId, p); moved += Math.hypot(dx, dy); if (moved < 5) return; touched = performance.now(); turn(dx, dy);
    if (down.size === 2) { const g = spread(); zoomTo = eye.zoom = Math.min(ZOOM[1], Math.max(ZOOM[0], eye.zoom * g / Math.max(1, gap))); gap = g; } else { const dt = Math.max(4, e.timeStamp - last) / 1000; last = e.timeStamp; spin.lerp(new Vector2(dx / dt, dy / dt), 0.35); } });
  const up = e => { const p = down.get(e.pointerId); if (!p) return; down.delete(e.pointerId); held = down.size; if (held) return; if (e.timeStamp - last > 90 || calm.matches) spin.set(0, 0); if (moved < 5 && e.type === 'pointerup') { spin.set(0, 0); hooks.pick(nearest(p)); } else touched = performance.now(); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey && !e.deltaY) return; zoomTo = Math.min(ZOOM[1], Math.max(ZOOM[0], zoomTo * Math.exp(-Math.max(-120, Math.min(120, e.deltaY * (e.deltaMode ? 30 : 1))) * 0.0016))); touched = performance.now(); }, { passive: false });

  const v3 = new Vector3(), project = (i, at = SPOT[i]) => { v3.set(...at).applyQuaternion(q); return { x: eye.cx + v3.x * L.r * eye.zoom, y: eye.cy - v3.y * L.r * eye.zoom, z: v3.z }; };
  const nearest = p => { let best = null, d = 30; CITIES.forEach((c, i) => { const s = project(i), g = Math.hypot(s.x - p[0], s.y - p[1]); if (s.z > 0.02 && g < d) { d = g; best = c.id; } }); return best; };
  /** How wide the red ring round city i is from here, in radians: 0.45 of the way to the nearest lamp in sight, four degrees at most, but never under 9 pixels, so that it is a ring and not a dot. Except that it never touches the neighbour: where the two stand closer than that on a small globe, this comes first. */
  function ring(i) {
    const R = L.r * eye.zoom, core = Math.max(3.1 * L.r / SHEET, 2), me = project(i); let want = 4 * D, room = Infinity;
    SPOT.forEach((q, j) => { const p = project(j); if (j === i || p.z <= 0) return; const a = angle(q, SPOT[i]) * D, s = Math.hypot(p.x - me.x, p.y - me.y); want = Math.min(want, a * 0.45); room = Math.min(room, a * (1 - (core + 1.75) / Math.max(s, 0.01))); });
    return Math.max(Math.min(Math.max(want, 9 / R), room), (core + 0.6) / R);
  }
  /** The three fronts round the chosen city. */
  function mark(state) {
    const say = `${chosen}|${chosen >= 0 ? state.cities[chosen].fronts.map(f => f.state) : ''}`; if (say === marked) return; marked = say; const p = [];
    if (chosen >= 0) state.cities[chosen].fronts.forEach((f, i) => { const from = CITIES[chosen].from - 50 + i * 120; p.push(...line(circle(SPOT[chosen], reach(chosen, 5.8, 0.84), from, from + 100, 5), { col: f.state === 'held' ? LAMP : ALARM, alpha: f.state === 'held' ? 0.9 : 1, w: 2.4 })); });
    marks.geometry.dispose(); marks.geometry = ribbons(p.length ? p : [{ a: SPOT[0], b: SPOT[0], col: ALARM, alpha: 0 }]);
  }
  /** What moves by the clock alone: lights travelling along the net, convoys on the supply ring. */
  function walk(t) {
    for (let k = 0; k < PULSES; k++) { const span = 17e3 + k * 4e3, n = Math.floor(t / span), into = t - n * span, w = W.walks[(Math.imul(n + 7, 2654435761) >>> 9) * (k + 1) % W.walks.length], each = 2100, i = Math.floor(into / each), j = still + k; if (i < w.length - 1) { sp.set(slerp(w[i], w[i + 1], into / each - i), j * 3); sc[j * 4 + 3] = 0.95 * Math.min(1, into / 400, (each * (w.length - 1) - into) / 400); } else sc[j * 4 + 3] = 0; }
    trips.forEach((s, i) => sp.set(slerp(s.a, s.b, (s.from + t / (s.w * 2600)) % 1), (still + PULSES + i) * 3)); sparks.geometry.attributes.position.needsUpdate = sparks.geometry.attributes.aCol.needsUpdate = true;
  }
  return {
    get lost() { return !gl || gl.getContext().isContextLost(); }, info: () => ({ calls: gl?.info.render.calls ?? 0, triangles: gl?.info.render.triangles ?? 0, points: gl?.info.render.points ?? 0, land: W.dots.length / 3, fallen: W.fallen.length / 3, steles: still, net: W.joined, zoom: eye.zoom, chosen: CITIES[chosen]?.id ?? null, lamps: CITIES.map((c, i) => ({ id: c.id, ...project(i), ring: circle(SPOT[i], ring(i) / D).map(p => { const s = project(i, p); return [s.x, s.y]; }), wide: ring(i) * L.r * eye.zoom, core: Math.max(3.1 * L.r / SHEET, 2) })), size: [canvas.width, canvas.height] }),
    layout(next, dpr) { const first = L.w === 1; L = next; U.uV.value.set(L.w, L.h); U.uDpr.value = dpr; U.uU.value = L.r / SHEET; gl?.setPixelRatio(dpr); gl?.setSize(L.w, L.h, false); if (first) settle(); else if (!free()) { const c = chosen >= 0 ? L.near : L; eye.cx = c.cx; eye.cy = c.cy; } },
    choose(id) { chosen = id ? CITIES.findIndex(c => c.id === id) : -1; touched = -Infinity; spin.set(0, 0); if (calm.matches) settle(); }, settle,
    war(state) { attack = CITIES.findIndex(c => c.id === state.offensive.city); const h = state.date, hour = h / 3600e3 % 24, n = (h - Date.UTC(new Date(h).getUTCFullYear(), 0, 0)) / 864e5; U.uSun.value.set(...at(23.44 * Math.sin(2 * Math.PI * (284 + n) / 365), (12 - hour) * 15)); state.cities.forEach((c, i) => { lampOn[i * 2 + 1] = c.state === 'fallen' ? 0 : 1; }); const s = [...lampOn].join(); if (s !== sign) { sign = s; lamps.geometry.attributes.aOne.needsUpdate = true; } state.cities.forEach((c, i) => c.fronts.forEach((f, n) => { U.uReach.value.set(c.state === 'fallen' ? [0, 0] : [f.state === 'lost' ? 2.6 : 2.6 + f.hold * 0.05, f.state === 'held' ? 0 : 1.5], (i * 3 + n) * 2); })); mark(state); },
    /** One frame. ms: the page's clock; dt: seconds since the last frame. */
    frame(ms, dt) {
      now = ms; const home = !free(), k = 1 - Math.exp(-dt * 3.2), c = chosen >= 0 ? L.near : L; if (!held && spin.lengthSq() > 1) { turn(spin.x * dt, spin.y * dt); spin.multiplyScalar(Math.exp(-dt * 2.6)); }
      if (home) { q.slerp(aim(), k); zoomTo = chosen >= 0 ? NEAR : 1; } eye.zoom += (zoomTo - eye.zoom) * (home ? k : 1 - Math.exp(-dt * 12)); eye.cx += (c.cx - eye.cx) * k; eye.cy += (c.cy - eye.cy) * k;
      U.uR.value.setFromMatrix4(m4.makeRotationFromQuaternion(q)); U.uC.value.set(eye.cx, eye.cy); U.uS.value = L.r * eye.zoom; U.uT.value = ms / 1000 % 5040; walk(ms % 864e5); hot.visible = attack >= 0; if (attack >= 0) { const a = SPOT[attack], e = unit(cross([0, 1, 0], a)); U.uHot.value.set(...a, Math.cos(ring(attack))); U.uEast.value.set(...e); U.uNorth.value.set(...cross(a, e)); } else U.uHot.value.w = 2;
      gl?.render(scene, camera); v3.set(0, 0, 1).applyQuaternion(step.copy(q).invert()); const centre = { lat: Math.asin(v3.y) / D, lon: Math.atan2(v3.x, v3.z) / D, zoom: eye.zoom }; hooks.moved(CITIES.map((_, i) => project(i)), centre);
    },
  };
}
