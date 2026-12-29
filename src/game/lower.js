// Houses give way as a whole (C-114, ART-122). A house that stands between the camera and ground the player's squad can see goes down as one block, and its cap is drawn like a section in an engineer's plan: a the wall that was cut as a pale band, sparse hatching in ink, the colour of its own walls, its number; nothing is ever cut through the middle of a house.
// Until then the picture was cut along the streets, pixel by pixel: the edge of that cut ran in curves across the houses.
//   Which houses: worked out here from their outlines whenever the squad or the camera has moved, on a raster of one metre. A house whose outline comes within NEAR metres of the squad goes down to HIGH, one that would cover a body on ground in the squad's own sight goes down to UNDER.
//   How: every corner of a house carries the number of its house (attribute aH: number * 2, + 1 for what hangs over a street), the vertex shader looks its height up in a small texture. No draw more than before, no question asked per pixel, and the shadows stay those of the full house.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { DAY } from './day.js';

const { sin, cos, min, max, floor, hypot, abs, sqrt } = Math, S = L.size, H = S / 2, W = 64, ROWS = 32, MAX = W * ROWS;
export const HIGH = 12, UNDER = 3, NEAR = 24, EASE = 0.25, STAY = 0.7;     // metres, metres, metres, seconds, seconds a house stays down after it has stopped being in the way
/** number, what stands where: ground is the number of the house whose outline (or up to 3 m around it) covers this square metre, over the same for what hangs above a street. */
const ground = new Uint16Array(S * S), over = new Uint16Array(S * S), gap = new Uint8Array(S * S).fill(255), units = [null, null];      // 0: nothing, 1: a cable
export const WIRE = 3;
const who = new THREE.DataTexture(ground, S, S, THREE.RedIntegerFormat, THREE.UnsignedShortType); who.internalFormat = 'R16UI'; who.unpackAlignment = 2; who.needsUpdate = true;
/** Four texels a house: where it stands { x, z, sin, cos }; its outline at HIGH and at UNDER { middle u, v, half width, half depth }; { two spare; colour of the cap, three times 8 bits; how far down it is, 0 to 1 }. One texture for all of it: the walls of a city have no other to spare. */
const lot = new Float32Array(MAX * 16), lots = new THREE.DataTexture(lot, W * 4, ROWS, THREE.RGBAFormat, THREE.FloatType); lots.needsUpdate = true;
export const LOWU = { tLot: { value: lots }, tUnit: { value: who } };

/** One thing that gives way as a whole. parts: rectangles { x, z, w, d, f: [sin, cos], y0, y1 }; one with y0 > 0 hangs over a street and goes away altogether. house: it also goes down when the squad is merely near. shy: only makes room for the squad itself, not for what the squad sees (the lighthouse: everybody finds his way by it). */
export function unit(parts, { house = false, shy = false } = {}) {
  const id = units.length; if (id >= MAX) return 0; units.push({ parts, house, shy, top: max(...parts.map(p => p.y1)), s: 0, goal: 0, hold: 0, hid: 0 });
  for (const p of parts) { const air = p.y0 > 0, r = hypot(p.w, p.d) / 2 + 3, [fx, fz] = p.f; for (let j = max(0, floor(p.z - r + H)); j < min(S, p.z + r + H); j++) for (let i = max(0, floor(p.x - r + H)); i < min(S, p.x + r + H); i++) { const dx = i + 0.5 - H - p.x, dz = j + 0.5 - H - p.z, u = max(0, abs(dx * fz - dz * fx) - p.w / 2), v = max(0, abs(dx * fx + dz * fz) - p.d / 2), g = hypot(u, v), k = j * S + i; if (g > (air ? 1.2 : 3)) continue; if (air) { over[k] = id; continue; } const e = floor(g * 80); if (e < gap[k]) { gap[k] = e; ground[k] = id; } } }
  const { x, z, w, d, f } = parts[0]; lot.set([x, z, f[0], f[1], 0, 0, w / 2, d / 2, 0, 0, w / 2, d / 2], id * 16); who.needsUpdate = true; lots.needsUpdate = true; return id;
}
/** Several that go down together, each with an outline of its own: the two piers and the lintel of a gate. */
const mates = []; export const together = (...ids) => mates.push(ids);
const cell = (x, z) => { const i = floor(x + H), j = floor(z + H); return i < 0 || j < 0 || i >= S || j >= S ? -1 : j * S + i; };
/** The attribute of a triangle or a letter: its middle, and which way it looks. 0: belongs to nothing that gives way. */
export function belongs(x, y, z, nx = 0, nz = 0) {
  const k = cell(x - nx * 0.4, z - nz * 0.4); if (k < 0) return 0; const o = over[k]; if (o) for (const p of units[o].parts) if (p.y0 > 0 && y >= p.y0 - 0.7 && y < p.y1 + 9) { const dx = x - p.x, dz = z - p.z; if (abs(dx * p.f[1] - dz * p.f[0]) < p.w / 2 + 1.2 && abs(dx * p.f[0] + dz * p.f[1]) < p.d / 2 + 1.2) return o * 2 + 1; } return ground[k] * 2;
}
/** aH for a list of corners, three a triangle. Two triangles that share an edge and lie in one plane are one face and go together, or a corner of a wall would be left standing as a white splinter. */
export function numbers(p, n = p.length / 3) {
  const a = new Uint16Array(n), dir = t => { const ax = p[t + 3] - p[t], ay = p[t + 4] - p[t + 1], az = p[t + 5] - p[t + 2], bx = p[t + 6] - p[t], by = p[t + 7] - p[t + 1], bz = p[t + 8] - p[t + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, l = sqrt(x * x + y * y + z * z) || 1; return [x / l, y / l, z / l]; }, same = (u, v) => abs(p[u] - p[v]) + abs(p[u + 1] - p[v + 1]) + abs(p[u + 2] - p[v + 2]) < 2e-3;
  for (let i = 0; i < n; ) { const t = i * 3, d = dir(t); let x = (p[t] + p[t + 3] + p[t + 6]) / 3, y = (p[t + 1] + p[t + 4] + p[t + 7]) / 3, z = (p[t + 2] + p[t + 5] + p[t + 8]) / 3, k = 3;
    if (i + 3 < n) { const e = dir(t + 9); let m = 0; for (let u = 0; u < 9; u += 3) for (let v = 9; v < 18; v += 3) if (same(t + u, t + v)) m++; if (m > 1 && d[0] * e[0] + d[1] * e[1] + d[2] * e[2] > 0.999) { x = (x + (p[t + 9] + p[t + 12] + p[t + 15]) / 3) / 2; y = (y + (p[t + 10] + p[t + 13] + p[t + 16]) / 3) / 2; z = (z + (p[t + 11] + p[t + 14] + p[t + 17]) / 3) / 2; k = 6; } }
    const h = belongs(x, y, z, d[0], d[2]); a.fill(h, i, i + k); i += k; } return a;
}
/** The same for the letters (style-marks.js): four corners each, number * 4 here, + 1 for what hangs over a street, + 2 for a number on a roof: that one stays on the cap, where it is. What is painted on the ground stays. */
export function letters(mesh) {
  const g = mesh.geometry, p = g.attributes.position.array, m = g.attributes.normal.array, k = g.attributes.aMk.array, a = new Uint16Array(p.length / 3), on = new Map();
  for (let i = 0; i < a.length; i += 4) { const t = i * 3, y = (p[t + 1] + p[t + 7]) / 2; if (y <= 1.2) continue; const h = belongs((p[t] + p[t + 6]) / 2, y, (p[t + 2] + p[t + 8]) / 2, m[t], m[t + 2]), id = h >> 1; a.fill(id * 4 + (h & 1), i, i + 4); if (id && !(h & 1) && m[t + 1] > 0.5 && k[i * 4] !== k[i * 4 + 8]) { if (!on.has(id)) on.set(id, []); on.get(id).push({ i, h: hypot(p[t + 9] - p[t], p[t + 11] - p[t + 2]) }); } }
  for (const [id, q] of on) { const mid = q.map(o => o.h).sort((u, v) => u - v)[q.length >> 1], o = q.filter(e => e.h < mid * 1.3); if (o.length < 2) continue; for (const e of o) a.fill(id * 4 + 2, e.i, e.i + 4); }      // one letter alone is the H of a landing place, not a number
  g.setAttribute('aH', new THREE.BufferAttribute(a, 1));
}
/** The outline of a house at both heights, from the walls that cross them: for each of the four sides the outermost plane that carries a good part of its length. Ribs and gutters in front of it are folded in. */
const planes = new Map(), LEV = [HIGH, UNDER];
function section(p, t, id) {
  const o = id * 16, X = lot[o], Z = lot[o + 1], fs = lot[o + 2], fc = lot[o + 3]; for (let l = 0; l < 2; l++) { const y = LEV[l], c = []; for (let e = 0; e < 3; e++) { const a = t + e * 3, b = t + (e + 1) % 3 * 3, d = p[b + 1] - p[a + 1]; if (p[a + 1] < y === p[b + 1] < y) continue; const k = (y - p[a + 1]) / d; c.push([p[a] + (p[b] - p[a]) * k - X, p[a + 2] + (p[b + 2] - p[a + 2]) * k - Z]); }
    if (c.length < 2) continue; const [u0, v0, u1, v1] = c.slice(0, 2).flatMap(([x, z]) => [x * fc - z * fs, x * fs + z * fc]), du = abs(u1 - u0), dv = abs(v1 - v0), side = dv > du * 8 ? (u0 > 0 ? 0 : 1) : du > dv * 8 ? (v0 > 0 ? 2 : 3) : -1; if (side < 0) continue; const key = id * 8 + l * 4 + side, at = Math.round(abs(side < 2 ? u0 : v0) * 10); let m = planes.get(key); if (!m) planes.set(key, m = new Map()); m.set(at, (m.get(at) ?? 0) + max(du, dv)); }
}
function outlines() {
  for (const [key, m] of planes) { const o = (key >> 3) * 16, l = key >> 2 & 1, side = key & 3, { w, d } = units[key >> 3].parts[0], need = (side < 2 ? d : w) * 0.4; let best = 0, most = 0, out = -1; for (const [at] of m) { let n = 0; for (let k = -2; k < 3; k++) n += m.get(at + k) ?? 0; if (n > need && at > out) out = at; if (n > most) { most = n; best = at; } } m.pick = (out < 0 ? best : out) / 10; }
  for (let id = 2; id < units.length; id++) for (let l = 0; l < 2; l++) { const o = id * 16 + 4 + l * 4, { w, d } = units[id].parts[0], [a, b, c, e] = [0, 1, 2, 3].map(q => planes.get(id * 8 + l * 4 + q)?.pick ?? (q < 2 ? w : d) / 2); lot.set([(a - b) / 2, (c - e) / 2, (a + b) / 2, (c + e) / 2], o); }
  lots.needsUpdate = true;
}
/** The colour most of the wall of each house has, windows and doors left out, 55 % as bright as they stand in the light: brick stays brick, white concrete a pale warm grey. Warm red walls lose most of their colour first (ART-183): by night a dark red slab reads as blood. TONE: linear light of the darkest and the palest cap. */
const TONE = DAY ? [0.040, 0.170] : [0.030, 0.090], paint = [], CALM = 0.25;
/** Hue from 340 to 30 degrees and more than 0.35 saturated, as the eye sees it: down to CALM. */
function calm(q) { const d = q.map(v => Math.pow(v, 1 / 2.2)), m = max(...d), c = m - min(...d), h = c ? 60 * (d[1] - d[2]) / c : 0; return m === d[0] && c > 0.35 * m && h >= -20 && h <= 30 ? d.map(v => Math.pow(m - (m - v) * CALM * m / c, 2.2)) : q; }
export function tint(p, c, step, h, scale = 1) { for (let i = 0; i < h.length; i += 3) { const id = h[i] >> 1; if (!id || h[i] === WIRE || h[i] & 1) continue; const t = i * 3, y = (p[t + 1] + p[t + 4] + p[t + 7]) / 3, e = [p[t + 3] - p[t], p[t + 4] - p[t + 1], p[t + 5] - p[t + 2]], f = [p[t + 6] - p[t], p[t + 7] - p[t + 1], p[t + 8] - p[t + 2]], nx = e[1] * f[2] - e[2] * f[1], nz = e[0] * f[1] - e[1] * f[0], a = hypot(nx, nz); if (a < 0.2) continue; section(p, t, id); if (y < 2) continue; const k = i * step, r = c[k] * scale, g = c[k + 1] * scale, b = c[k + 2] * scale; const glass = r * 0.21 + g * 0.72 + b * 0.07 < 0.10 && r < 1.7 * g ? 0.05 : 1, m = paint[id] ??= new Map(), q = floor(sqrt(r) * 20) * 1024 + floor(sqrt(g) * 20) * 32 + floor(sqrt(b) * 20), o = m.get(q) ?? [0, 0, 0, 0, 0]; o[0] += r * a; o[1] += g * a; o[2] += b * a; o[3] += a; o[4] = o[3] * glass; m.set(q, o); } caps(); outlines(); }
function caps() { for (let id = 0; id < MAX; id++) { let o = null; if (paint[id]) for (const e of paint[id].values()) if (!o || e[4] > o[4]) o = e; const w = [0, 1, 2].map(i => (o ? o[i] / o[3] : 0.4)), q = calm(w), y0 = w[0] * 0.21 + w[1] * 0.72 + w[2] * 0.07, l = max(1e-3, q[0] * 0.21 + q[1] * 0.72 + q[2] * 0.07), sat = (max(...q) - min(...q)) / max(1e-3, ...q), warm = max(0, 1 - sat / 0.3), to = min(TONE[1], max(TONE[0], y0 * (DAY ? 0.24 : 0.14))) * (0.93 + 0.14 * (id * 0.618 % 1)); q.forEach((v, i) => { q[i] = floor(min(255, sqrt(to * v / l * (1 + warm * [0.03, 0, -0.07][i])) * 510)); }); lot[id * 16 + 14] = q[0] + q[1] * 256 + q[2] * 65536; } lots.needsUpdate = true; }

/* ---------- which ones ---------- */
let cam = null, last = -1, due = 0, active = [], stamp = 0; const at = [1e9, 0, 0, 0, 0, 0], C = S / 2, seen = new Uint32Array(C * C), list = new Int32Array(C * C); let n = 0;
/** The camera that draws the street (block-world.js, city-world.js: onBeforeRender of the ground). */
export const watch = mesh => { const was = mesh.onBeforeRender; mesh.onBeforeRender = function (r, s, c) { if (c.isPerspectiveCamera) cam = c; was.apply(this, arguments); }; return mesh; };
const RAYS = Array.from({ length: 256 }, (_, a) => [sin(a * Math.PI / 128), cos(a * Math.PI / 128)]);
/** Ground the squad can see in a straight line, in squares of 2 m; farther than 20 m every other square is enough. A camera without a squad (the start page, a spectator) may hang over a house: a line counts from where it comes out. */
function look(x, z, r) {
  n = 0; stamp++; for (const [dx, dz] of RAYS) { let out = false; for (let d = 0; d < r; d += 1.6) { const i = floor(x + dx * d + H), j = floor(z + dz * d + H); if (i < 0 || j < 0 || i >= S || j >= S) break; const k = j * S + i; if (ground[k] !== 0 && gap[k] === 0) { if (out) break; continue; } out = true; const a = i >> 1, b = j >> 1, q = b * C + a; if (d > 20 && (a + b & 1)) continue; if (seen[q] !== stamp) { seen[q] = stamp; list[n++] = q; } } }
}
/** From each of those squares towards the camera: what is higher than the line of sight there? Fine steps as high as houses are, long ones where only towers reach. */
function choose(x, z, r) {
  for (const u of units) if (u) u.hid = 0; if (!cam) return; look(x, z, r); const c = cam.position, up = c.y - 1.2;
  for (let m = 0; m < n; m++) { const X = (list[m] % C) * 2 + 1 - H, Z = floor(list[m] / C) * 2 + 1 - H, dx = c.x - X, dz = c.z - Z, l = sqrt(dx * dx + dz * dz) || 1, tan = up / l, ex = dx / l, ez = dz / l, e = (X - x) * (X - x) + (Z - z) * (Z - z), mine = e < 64 ? 3 : e < 400 ? 1 : 2; let was = 0;
    for (let s = 0.8; s < l; ) { const y = 1.2 + s * tan; if (y > 118) break; const i = floor(X + ex * s + H), j = floor(Z + ez * s + H); if (i < 0 || j < 0 || i >= S || j >= S) break; const k = j * S + i, g = ground[k], o = over[k]; s += y < 40 ? 1.5 : 4;
      if (g !== 0 && g !== was && gap[k] < 8 && units[g].top > y) { if (!units[g].shy || mine === 3) units[g].hid += mine; was = g; } if (o !== 0) for (const p of units[o].parts) if (p.y0 > 0 && y > p.y0 - 1 && y < p.y1 + 1) { if (!units[o].shy || mine === 3) units[o].hid += mine; break; } } }
  for (const m of mates) { const n = m.reduce((q, id) => q + units[id].hid, 0); for (const id of m) units[id].hid = n; }
  for (const u of units) if (u) { let g = u.hid > 2 ? 1 : 0; if (!g && u.house) for (const p of u.parts) { const dx = x - p.x, dz = z - p.z; if (hypot(max(0, abs(dx * p.f[1] - dz * p.f[0]) - p.w / 2), max(0, abs(dx * p.f[0] + dz * p.f[1]) - p.d / 2)) < NEAR) g = 0.5; } u.goal = g; }
}
/** Once a frame. eye: G.uXr (x, z, reach, strength). time: G.uClk. */
function frame(eye, time) {
  let dt = time - last; last = time; if (dt < 0 || dt > 0.6) dt = 9; const c = cam?.position, on = eye.w > 0.5; due -= dt; let moved = false;
  if (on && c && (hypot(eye.x - at[0], eye.y - at[1]) > 0.6 || hypot(c.x - at[2], c.y - at[3], c.z - at[4]) > 1.5 || at[5] !== 1) && (due <= 0 || dt === 9)) { due = 0.12; choose(eye.x, eye.y, eye.z); at.splice(0, 6, eye.x, eye.y, c.x, c.y, c.z, 1); active = units.filter(Boolean); } else if (!on && at[5]) { at[5] = 0; for (const u of units) if (u) u.goal = u.hold = 0; active = units.filter(Boolean); }
  if (!active.length) return; let still = 0;
  for (let i = 0; i < active.length; i++) { const u = active[i]; let g = u.goal; if (g >= u.s) u.hold = STAY; else if (u.hold > 0 && dt !== 9) { u.hold -= dt; g = u.s; } if (g !== u.s) { const d = dt / EASE; u.s = g > u.s ? min(g, u.s + d) : max(g, u.s - d); moved = true; } if (u.s !== u.goal) active[still++] = u; u.moved = true; }
  active.length = still; if (moved) { for (let id = 2; id < units.length; id++) { const s = units[id].s, h = s % 0.5 * 2, e = s === 1 ? 1 : (floor(s * 2) + h * h * (3 - 2 * h)) / 2; lot[id * 16 + 15] = e; } lots.needsUpdate = true; }
}
/** An empty thing in the scene that keeps the houses up to date; it draws nothing. */
export function keeper(G) { const o = new THREE.Object3D(); o.name = 'lower'; o.matrixAutoUpdate = false; o.updateMatrixWorld = () => frame(G.uXr.value, G.uClk.value); return o; }
export const lowered = () => units.reduce((l, u, id) => { if (u?.s) l.push([id, +u.s.toFixed(2), u.hid]); return l; }, []);

/* ---------- the shaders ---------- */
/** kind: 'own' the corners carry the number of their house, 'ink' the same for letters, 'place' they carry none (rooms of a broken house, src/ruin): the raster knows whose they are. Needs vWP and a function down(). dy: metres it came down. vLot: where on the plan of its house a corner is, and the half width and depth of the outline there; what sticks out over the cut is folded in. */
export const LOW_PARS = kind => `${kind === 'place' ? 'uniform highp usampler2D tUnit;' : 'attribute float aH;'}uniform highp sampler2D tLot;flat varying vec4 vLow;varying vec4 vLot;
void down(inout vec3 v,mat4 m,vec3 d){vWP+=d;v+=vec3(dot(m[0].xyz,d)/dot(m[0].xyz,m[0].xyz),dot(m[1].xyz,d)/dot(m[1].xyz,m[1].xyz),dot(m[2].xyz,d)/dot(m[2].xyz,m[2].xyz));}\n`;
export const LOW_V = kind => { const ink = kind === 'ink', b = ink ? 2 : 1; return `float wasY=vWP.y;vLot=vec4(0.);{mat4 lm=modelMatrix;
      #ifdef USE_INSTANCING
      lm=lm*instanceMatrix;
      #endif
      int li=${kind === 'place' ? `int(texelFetch(tUnit,ivec2(clamp(vWP.xz+${H.toFixed(1)},0.,${S - 1}.)),0).r)*2` : 'int(aH+.5)'};vLow=vec4(0.);${ink ? '' : 'if(li==3)vLow.a=2.;else '}if(li>1){int ln=li>>${b};ivec2 lt=ivec2((ln&${W - 1})*4,ln>>${Math.log2(W)});vec4 ls=texelFetch(tLot,lt+ivec2(3,0),0);int lc=int(ls.z+.5);vLow=vec4(vec3(ivec3(lc&255,lc>>8&255,lc>>16))/255.,ls.w);vLow.rgb*=vLow.rgb*.25;
      if((li&1)==1){vLow.a=-vLow.a;if(vLow.a<-.99)transformed=vec3(0.,-90.,0.);}else if(vLow.a>0.){vec4 la=texelFetch(tLot,lt,0),lb=texelFetch(tLot,lt+ivec2(vLow.a>.51?2:1,0),0);
      vec2 lp=vWP.xz-la.xy;lp=vec2(lp.x*la.w-lp.y*la.z,lp.x*la.z+lp.y*la.w)-lb.xy;float y=vWP.y,lk=0.;if(y>${HIGH}.){lk=min(1.,vLow.a*2.);y=mix(y,${HIGH}.+(y-${HIGH}.)*.004,lk);}if(y>${UNDER}.){float k=max(0.,vLow.a*2.-1.);lk=max(lk,k);y=mix(y,${UNDER}.+(y-${UNDER}.)*.004,k);}
      ${ink ? 'if(y<vWP.y){vLot.z=(li&2)==2?1.:0.;down(transformed,lm,vec3(0.,y+.06-vWP.y,0.));}'
      : 'vec2 lq=clamp(lp,-lb.zw,lb.zw);if(y<vWP.y){lq=mix(lp,lq,lk)-lp;lp+=lq;down(transformed,lm,vec3(lq.x*la.w+lq.y*la.z,y-vWP.y,lq.y*la.w-lq.x*la.z));}vLot=vec4(lp,lb.zw);'}}}}wasY-=vWP.y;`; };
/** The sun's map holds the house at its full height; asked at the lowered cap it would answer "shade". What looks up is asked far above the roofs, or the gear that stood there would leave its shadow on the cap. */
export const LOW_SUN = '#ifdef USE_SHADOWMAP\nworldPosition.y+=wasY>.5&&normal.y>.5?wasY+140.:wasY;\n#endif\n#include <shadowmap_vertex>';
export const LOW_FPARS = 'flat varying vec4 vLow;varying vec4 vLot;';
/** lowQ: how much of this pixel is cap. What hangs over a street goes in grains, a quarter of a second long.
 *  lowC, the cap itself: the house as an engineer's plan shows what was cut through. Along the outline the wall that was cut, 0.7 m of it, never thinner than a pixel, in the full brightness of its own colour; inside it 55 % of that and hatching in ink, 45 degrees to the map, the same for the whole city, every 3 m. The lines thin out by coverage as the camera rises, before they could turn to grit. */
// While a house goes down or comes up only its top is the cap, dark from the first frame to the last and without the pale edge (ART-186)
export const LOW_F = `float lowQ=0.;vec3 lowC=vLow.rgb;bool lowM=abs(fract(vLow.a*2.+.5)-.5)>.004,lowU=abs(normalize(cross(dFdx(vWP),dFdy(vWP))).y)>.5;{float ld=min(vLot.z-abs(vLot.x),vLot.w-abs(vLot.y)),lf=clamp(fwidth(ld),1e-4,9.),lh=(vWP.x+vWP.z)*.2357,lg=clamp(fwidth(lh),1e-5,9.);
  lowC*=1.-${DAY ? '.42' : '.30'}*clamp((max(.045,lg*.5)-abs(fract(lh)-.5))/lg+.5,0.,1.)*min(1.,.09/lg)*(1.-smoothstep(.14,.30,lg));lowC=mix(lowC,vLow.rgb*${DAY ? '3.6' : '2.6'},lowM?0.:clamp((max(.7,lf)-ld)/lf+.5,0.,1.));}
  if(vLow.a>0.&&vLow.a<1.5)lowQ=lowM&&!lowU?0.:step(vLow.a>.502?${UNDER - 0.001}:${HIGH - 0.001},vWP.y);else if(vLow.a<0.&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))<-vLow.a)discard;\n`;
/** Whatever stood on the roof is now part of the cap: all of it looks up. */
export const LOW_N = 'vec3 lowN=lowQ>.5?vec3(0.,1.,0.):vWN;\n#define vWN lowN\n';
/** The cap: no sun and no shade on it. By night the lamps still fall on it. Rims that shine go out on a house that is down. LOW_END comes before the air of the day, so that dust lies on a cap as it lies on the street beside it; in a lost block a cap is as dim as the ground there. */
export const LOW_COLOR = 'diffuseColor.rgb=mix(diffuseColor.rgb,lowC,lowQ);\n', LOW_EMIT = 'totalEmissiveRadiance*=vLow.a>0.&&vLow.a<1.5?(1.-lowQ)*(1.-min(1.,vLow.a*2.)*step(5.,vWP.y)):1.;if(lowQ>.5)normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);\n', LOW_END = DAY ? 'outgoingLight=mix(outgoingLight,lowC*mix(1.,.20,dz),lowQ);\n' : '';
/** Letters on what goes down go with it, all but the number of the house: pale ink, fainter than on a roof that stands. mA: style-marks.js. */
export const LOW_INK = `if(lowQ>0.){float li=${DAY ? 'dot(vLow.rgb,vec3(.21,.72,.07));li=(pow(pow(li,.4545)+.18,2.2)-li)/(.58-li)' : '.17'};lowC=vec3(.60,.575,.52);diffuseColor.rgb=mix(diffuseColor.rgb,lowC,lowQ);diffuseColor.a=mix(diffuseColor.a,vLot.z*mA*li,lowQ);}if(diffuseColor.a<.01)discard;\n`;
