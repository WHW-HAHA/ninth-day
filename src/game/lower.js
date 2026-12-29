// Houses give way as a whole (C-114, ART-122). A house that stands between the camera and ground the player's squad can see goes down as one block, with one even grey cap; nothing is ever cut through the middle of a house.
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
const data = new Uint8Array(MAX * 4), tex = new THREE.DataTexture(data, W, ROWS); tex.needsUpdate = true;
const who = new THREE.DataTexture(ground, S, S, THREE.RedIntegerFormat, THREE.UnsignedShortType); who.internalFormat = 'R16UI'; who.unpackAlignment = 2; who.needsUpdate = true;
export const LOWU = { tLow: { value: tex }, tUnit: { value: who } };

/** One thing that gives way as a whole. parts: rectangles { x, z, w, d, f: [sin, cos], y0, y1 }; one with y0 > 0 hangs over a street and goes away altogether. house: it also goes down when the squad is merely near. shy: only makes room for the squad itself, not for what the squad sees (the lighthouse: everybody finds his way by it). */
export function unit(parts, { house = false, shy = false } = {}) {
  const id = units.length; if (id >= MAX) return 0; units.push({ parts, house, shy, top: max(...parts.map(p => p.y1)), s: 0, goal: 0, hold: 0, hid: 0 });
  for (const p of parts) { const air = p.y0 > 0, r = hypot(p.w, p.d) / 2 + 3, [fx, fz] = p.f; for (let j = max(0, floor(p.z - r + H)); j < min(S, p.z + r + H); j++) for (let i = max(0, floor(p.x - r + H)); i < min(S, p.x + r + H); i++) { const dx = i + 0.5 - H - p.x, dz = j + 0.5 - H - p.z, u = max(0, abs(dx * fz - dz * fx) - p.w / 2), v = max(0, abs(dx * fx + dz * fz) - p.d / 2), g = hypot(u, v), k = j * S + i; if (g > (air ? 1.2 : 3)) continue; if (air) { over[k] = id; continue; } const e = floor(g * 80); if (e < gap[k]) { gap[k] = e; ground[k] = id; } } }
  who.needsUpdate = true; return id;
}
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
/** The same for the letters (style-marks.js): four corners each. What is painted on the ground stays. */
export function letters(mesh) { const g = mesh.geometry, p = g.attributes.position.array, m = g.attributes.normal.array, a = new Uint16Array(p.length / 3); for (let i = 0; i < a.length; i += 4) { const t = i * 3, y = (p[t + 1] + p[t + 7]) / 2; if (y > 1.2) a.fill(belongs((p[t] + p[t + 6]) / 2, y, (p[t + 2] + p[t + 8]) / 2, m[t], m[t + 2]), i, i + 4); } g.setAttribute('aH', new THREE.BufferAttribute(a, 1)); }
/** What the walls of each house look like on average, from the corners themselves: half as bright, hardly any hue, the same narrow band of grey for all. TONE: linear light of the darkest and the palest cap. */
const TONE = DAY ? [0.052, 0.088] : [0.030, 0.055], sum = new Float32Array(MAX * 4);
export function tint(p, c, step, h, scale = 1) { for (let i = 0; i < h.length; i += 3) { const id = h[i] >> 1; if (!id) continue; const t = i * 3, y = (p[t + 1] + p[t + 4] + p[t + 7]) / 3; if (y < 2) continue; const e = [p[t + 3] - p[t], p[t + 4] - p[t + 1], p[t + 5] - p[t + 2]], f = [p[t + 6] - p[t], p[t + 7] - p[t + 1], p[t + 8] - p[t + 2]], nx = e[1] * f[2] - e[2] * f[1], nz = e[0] * f[1] - e[1] * f[0], a = hypot(nx, nz); if (a < 0.2) continue; const k = i * step; sum[id * 4] += c[k] * scale * a; sum[id * 4 + 1] += c[k + 1] * scale * a; sum[id * 4 + 2] += c[k + 2] * scale * a; sum[id * 4 + 3] += a; } caps(); }
function caps() { for (let id = 0; id < MAX; id++) { const w = sum[id * 4 + 3], r = w ? sum[id * 4] / w : 0.4, g = w ? sum[id * 4 + 1] / w : 0.4, b = w ? sum[id * 4 + 2] / w : 0.4, l = max(1e-3, r * 0.21 + g * 0.72 + b * 0.07), to = min(TONE[1], max(TONE[0], l * (DAY ? 0.22 : 0.12))); [r, g, b].forEach((v, i) => { data[id * 4 + i] = min(255, sqrt(to * (0.75 + 0.25 * v / l)) * 510); }); } tex.needsUpdate = true; }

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
  for (const u of units) if (u) { let g = u.hid > 2 ? 1 : 0; if (!g && u.house) for (const p of u.parts) { const dx = x - p.x, dz = z - p.z; if (hypot(max(0, abs(dx * p.f[1] - dz * p.f[0]) - p.w / 2), max(0, abs(dx * p.f[0] + dz * p.f[1]) - p.d / 2)) < NEAR) g = 0.5; } u.goal = g; }
}
/** Once a frame. eye: G.uXr (x, z, reach, strength). time: G.uClk. */
function frame(eye, time) {
  let dt = time - last; last = time; if (dt < 0 || dt > 0.6) dt = 9; const c = cam?.position, on = eye.w > 0.5; due -= dt; let moved = false;
  if (on && c && (hypot(eye.x - at[0], eye.y - at[1]) > 0.6 || hypot(c.x - at[2], c.y - at[3], c.z - at[4]) > 1.5 || at[5] !== 1) && (due <= 0 || dt === 9)) { due = 0.12; choose(eye.x, eye.y, eye.z); at.splice(0, 6, eye.x, eye.y, c.x, c.y, c.z, 1); active = units.filter(Boolean); } else if (!on && at[5]) { at[5] = 0; for (const u of units) if (u) u.goal = u.hold = 0; active = units.filter(Boolean); }
  if (!active.length) return; let still = 0;
  for (let i = 0; i < active.length; i++) { const u = active[i]; let g = u.goal; if (g >= u.s) u.hold = STAY; else if (u.hold > 0 && dt !== 9) { u.hold -= dt; g = u.s; } if (g !== u.s) { const d = dt / EASE; u.s = g > u.s ? min(g, u.s + d) : max(g, u.s - d); moved = true; } if (u.s !== u.goal) active[still++] = u; u.moved = true; }
  active.length = still; if (moved) { for (let id = 2; id < units.length; id++) { const s = units[id].s, h = s % 0.5 * 2, e = s === 1 ? 1 : (floor(s * 2) + h * h * (3 - 2 * h)) / 2; data[id * 4 + 3] = e * 255 + 0.5; } tex.needsUpdate = true; }
}
/** An empty thing in the scene that keeps the houses up to date; it draws nothing. */
export function keeper(G) { const o = new THREE.Object3D(); o.name = 'lower'; o.matrixAutoUpdate = false; o.updateMatrixWorld = () => frame(G.uXr.value, G.uClk.value); return o; }
export const lowered = () => units.reduce((l, u, id) => { if (u?.s) l.push([id, +u.s.toFixed(2), u.hid]); return l; }, []);

/* ---------- the shaders ---------- */
/** byPlace: the corners carry no number (rooms of a broken house, src/ruin): the raster knows whose they are. Needs vWP and a function down(). dy: metres it came down. */
export const LOW_PARS = byPlace => `${byPlace ? 'uniform highp usampler2D tUnit;' : 'attribute float aH;'}uniform sampler2D tLow;flat varying vec4 vLow;
void down(inout vec3 v,mat4 m,float dy){vWP.y+=dy;v+=dy*vec3(m[0].y/dot(m[0].xyz,m[0].xyz),m[1].y/dot(m[1].xyz,m[1].xyz),m[2].y/dot(m[2].xyz,m[2].xyz));}\n`;
export const LOW_V = byPlace => `float wasY=vWP.y;{mat4 lm=modelMatrix;
      #ifdef USE_INSTANCING
      lm=lm*instanceMatrix;
      #endif
      int li=${byPlace ? `int(texelFetch(tUnit,ivec2(clamp(vWP.xz+${H.toFixed(1)},0.,${S - 1}.)),0).r)*2` : 'int(aH+.5)'};vLow=vec4(0.);if(li==3)vLow.a=2.;else if(li>1){vLow=texelFetch(tLow,ivec2((li>>1)&${W - 1},li>>${1 + Math.log2(W)}),0);vLow.rgb*=vLow.rgb*.25;
      if((li&1)==1){vLow.a=-vLow.a;if(vLow.a<-.99)transformed=vec3(0.,-90.,0.);}else if(vLow.a>0.){float y=vWP.y;if(y>${HIGH}.)y=mix(y,${HIGH}.+(y-${HIGH}.)*.004,min(1.,vLow.a*2.));if(y>${UNDER}.)y=mix(y,${UNDER}.+(y-${UNDER}.)*.004,max(0.,vLow.a*2.-1.));if(y<vWP.y)down(transformed,lm,y-vWP.y);}}}wasY-=vWP.y;`;
/** The sun's map holds the house at its full height; asked at the lowered cap it would answer "shade". */
export const LOW_SUN = '#ifdef USE_SHADOWMAP\nworldPosition.y+=wasY;\n#endif\n#include <shadowmap_vertex>';
export const LOW_FPARS = 'uniform sampler2D tLow;flat varying vec4 vLow;';
/** lowQ: how much of this pixel is cap. What hangs over a street goes in grains, a quarter of a second long. */
export const LOW_F = `float lowQ=0.;if(vLow.a>0.&&vLow.a<1.5)lowQ=max(min(1.,vLow.a*2.)*step(${HIGH - 0.001},vWP.y),max(0.,vLow.a*2.-1.)*step(${UNDER - 0.001},vWP.y));else if(vLow.a<0.&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))<-vLow.a)discard;\n`;
/** Whatever stood on the roof is now part of the cap: all of it looks up. */
export const LOW_N = 'vec3 lowN=lowQ>.5?vec3(0.,1.,0.):vWN;\n#define vWN lowN\n';
/** The cap: one colour, no sun and no shade on it. By night the lamps still fall on it. */
export const LOW_COLOR = 'diffuseColor.rgb=mix(diffuseColor.rgb,vLow.rgb,lowQ);\n', LOW_EMIT = 'totalEmissiveRadiance*=1.-lowQ;if(lowQ>.5)normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);\n', LOW_END = DAY ? 'outgoingLight=mix(outgoingLight,vLow.rgb,lowQ);\n' : '';
/** Letters on what goes down go with it. */
export const LOW_INK = 'diffuseColor.a*=1.-lowQ;if(diffuseColor.a<.01)discard;\n';
