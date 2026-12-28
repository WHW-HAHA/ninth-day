// 东京素材的预览页（docs/play/draft/tokyo/preview.html）的源码，由 tools/tokyo-build.mjs 打包。只给素材册和验收图用，不进游戏。
// 这里的布局是**示意**：照 CITIES.md §0.1 的草图随手摆的（S 形高架、六岔路口、弯街、斜穿的商店街、带角度的参道），真正的布局由 src/shared 的布局数据给。
// 用的是游戏自己的材质和灯光（src/game/look.js、stage.js），所以这里看到的明暗就是接进游戏以后的明暗。
// ?time=day|night  ?tier=high|pad  ?sheet=pencil|machiya|konbini|station|tower|props（只摆一排变体）  ?dark=0（不关任何街坊）
import * as THREE from 'three';
import { Builder, rng } from '../src/builder.js';
import { G, M, VOL, bakeLights, lampCones, streaks, C_TOWER, C_OFF } from '../src/game/look.js';
import { createStage, TIERS } from '../src/game/stage.js';
import { DAY, DU } from '../src/game/day.js';
import { TK, DIM, pencil, wedge, machiya, konbini, station, pole, wires, vending, guardRail, holoSign, farBlock, droneGate, roofGear } from '../src/art/make/tokyo.js';
import { curve, viaduct, train, platform, silentTower, scramble, zebra, torii, sando, shrine, shotArch, lanternString } from '../src/art/make/tokyo-land.js';
import { SignList, signMesh, atlasTexture, paintAtlas, H } from '../src/art/make/tokyo-signs.js';
import { box, flat, ribbon, prism, count } from '../src/art/make/tokyo-kit.js';

const Q = new URLSearchParams(location.search), tier = TIERS[Q.get('tier')] ? Q.get('tier') : 'high', SHEET = Q.get('sheet'), PI = Math.PI;
const NIGHT = NIGHT_SKY, SKY = DAY ? { bg: '#c3ccd2', fog: '#c3ccd2', sky: '#e6eef6', soil: '#8f8a84', hemi: 1.5, sun: '#fff3df', sunK: 3.0, ex: 0.92, fogK: 0.0011 } : NIGHT;   // 昼：雨后的白亮天（示意，正式的由接入的人定）
const stage = createStage(tier), { scene, camera, rig, renderer, look } = stage; stage.resize(); addEventListener('resize', stage.resize);
scene.background = new THREE.Color(SKY.bg); scene.fog = new THREE.FogExp2(SKY.fog, SKY.fogK); const hemi = new THREE.HemisphereLight(SKY.sky, SKY.soil, SKY.hemi), sun = new THREE.DirectionalLight(SKY.sun, SKY.sunK); scene.add(hemi, sun); look.ex.value = SKY.ex; look.vg.value = DAY ? 0.42 : 0.85; look.day.value = DAY ? 1 : 0; look.sat.value = DAY ? 1 : 0.92; G.uDay.value = 0;
sun.position.set(...(DAY ? [-150, 260, 170] : [170, 230, -120])); sun.castShadow = DAY; Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300, near: 10, far: 800 }); sun.shadow.mapSize.setScalar(4096); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.12; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
Object.assign(VOL, { min: [-264, 0, -264], size: [528, 20, 528], cell: 2 });
const px4 = (...v) => { const t = new THREE.DataTexture(new Uint8Array(v), 1, 1); t.needsUpdate = true; return t; }; G.tBlood.value = px4(0, 0, 0, 0);            // 游戏里这几张图由别的模块填；默认值的不透明度是 1，会被当成满街的血
if (DAY) { DU.tGround.value = px4(255, 255, 0, 255); DU.tStain.value = px4(0, 0, 0, 0); DU.uHaze.value.set(SKY.bg); }

const P = TK(DAY), b = new Builder(), R = rng(2050), S = new SignList(), out = { lights: [], lamps: [], pads: [], gables: [], hooks: [] }, o = { signs: S, out };
let zoneOf = () => 0, beacon = [2, 60, 0], views = {};

/* ================= 示意布局 ================= */
function city() {
  const T = [2, 0], line = (pts, half, kind = '') => ({ cv: curve(pts, 3), half, kind });
  const arms = [[[2, 0], [12, -52], [26, -100], [34, -150], [40, -230]], [[2, 0], [66, -22], [130, -34], [230, -56]], [[2, 0], [44, 46], [84, 104], [112, 230]], [[2, 0], [-10, 64], [-4, 140], [-22, 230]], [[2, 0], [-66, 24], [-138, 16], [-230, 44]], [[2, 0], [-44, -40], [-78, -104], [-104, -230]]].map((q, i) => line(q, i === 0 || i === 3 ? 7.5 : 6.5, 'arm'));
  const lanes = [[[-150, -60], [-96, -50], [-44, -40]], [[30, -64], [70, -62], [108, -44], [130, -34]], [[130, -34], [150, 28], [122, 80], [84, 104]], [[-138, 16], [-150, 90], [-108, 150], [-22, 160], [30, 176]], [[44, 46], [98, 38], [150, 28]], [[-110, -168], [-30, -150], [40, -150], [124, -128], [190, -120]],
    [[20, 28], [26, 60], [8, 84]], [[-58, -8], [-98, -2], [-112, 14]], [[70, -62], [74, -100], [70, -150]], [[108, -44], [116, -96], [124, -128]], [[-150, -60], [-158, -130], [-150, -200]], [[-66, 24], [-84, -20], [-96, -50]], [[150, 28], [200, 20]], [[84, 104], [140, 100], [200, 108]], [[-108, 150], [-120, 204]], [[-4, 140], [40, 138], [70, 150]]].map(q => line(q, 3.6, 'lane'));
  const shoten = line([[-112, 52], [-62, 78], [-10, 100], [44, 114], [84, 104]], 3.6, 'shoten'), roads = [...arms, ...lanes, shoten];
  const via = curve([[-250, -152], [-160, -130], [-82, -108], [-20, -95], [36, -100], [100, -90], [160, -74], [250, -58]], 2);
  // 路口：高架和路相交的地方就是桥洞
  const gaps = []; for (const r of roads) for (const q of r.cv.pts) { let d = 1e9; for (const v of via.pts) d = Math.min(d, Math.hypot(v[0] - q[0], v[1] - q[1])); if (d < 2.2 && !gaps.some(g => Math.hypot(g.x - q[0], g.z - q[1]) < 30)) gaps.push({ x: q[0], z: q[1], half: r.half }); }
  // 街坊：二十四个，随手撒的种子，谁近归谁
  const seeds = []; { const Z = rng(77); for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) if (i * 5 + k !== 12) seeds.push([-160 + k * 80 + Z.range(-22, 22), -160 + i * 80 + Z.range(-22, 22)]); }
  zoneOf = (x, z) => { if (Math.abs(x) > 206 || Math.abs(z) > 206) return 255; let best = 0, bd = 1e9; for (let i = 0; i < seeds.length; i++) { const d = (seeds[i][0] - x) ** 2 + (seeds[i][1] - z) ** 2; if (d < bd) { bd = d; best = i; } } return best; };
  const dark = Q.get('dark') === '0' ? [] : [5, 10, 15, 16, 3, 20, 22, 8];

  /* 地面 */
  b.box('ground', P.side, 0, -0.5, 0, 800, 0.5, 800);
  for (const r of roads) { const w = r.half * 2 - (r.kind === 'arm' ? 3.6 : 0), n = Math.ceil(r.cv.len / 3); for (let i = 0; i < n; i++) { const a = r.cv.pose(i * 3 - 0.4), c = r.cv.pose(i * 3 + 3.4); ribbon(b, 'ground', P.asphalt, [a.x, 0.012, a.z], [c.x, 0.012, c.z], w); } }
  prism(b, 'ground', P.asphalt, T[0], 0.013, T[1], 23, 0.001, 20);
  const armAt = arms.map(r => { const q = r.cv.pose(20); return { a: Math.atan2(q.z - T[1], q.x - T[0]), half: r.half - 1.8 }; });
  b.push(T[0], 0, T[1]); const corners = scramble(b, P, armAt, { r: 16 }); silentTower(b, P, { legs: corners, footR: 21, out }); b.pop(); beacon = out.beacon;

  /* 占位：不许盖楼的地方 */
  const pads = [], polys = [], inPoly = (x, z, pts) => { for (let i = 0; i < pts.length; i++) { const a = pts[i], c = pts[(i + 1) % pts.length]; if ((c[0] - a[0]) * (z - a[1]) - (c[1] - a[1]) * (x - a[0]) > 0) return false; } return true; };
  const rs = roads.flatMap(r => r.cv.pts.filter((q, i) => i % 1 === 0).map(q => [q[0], q[1], r.half])), vs = via.pts;
  const clear = (x, z, m = 0.5) => { if (Math.hypot(x - T[0], z - T[1]) < 25) return false; for (const q of rs) if ((q[0] - x) ** 2 + (q[1] - z) ** 2 < (q[2] + m) ** 2) return false; for (const q of vs) if ((q[0] - x) ** 2 + (q[1] - z) ** 2 < 8.2 ** 2) return false; for (const q of polys) if (inPoly(x, z, q)) return false; return true; };
  const rect = (x, z, ry, w, d) => { const cs = Math.cos(ry), sn = Math.sin(ry); return [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]].map(([lx, lz]) => [x + cs * lx + sn * lz, z - sn * lx + cs * lz]); };
  const placed = [], hit = (A, Bq) => {
    // 分离轴：两边各自的边法线
    for (const [p, q] of [[A, Bq], [Bq, A]]) for (let i = 0; i < p.length; i++) { const a = p[i], c = p[(i + 1) % p.length], nx = -(c[1] - a[1]), nz = c[0] - a[0]; let pl = 1e9, ph = -1e9, ql = 1e9, qh = -1e9; for (const v of p) { const t = v[0] * nx + v[1] * nz; pl = Math.min(pl, t); ph = Math.max(ph, t); } for (const v of q) { const t = v[0] * nx + v[1] * nz; ql = Math.min(ql, t); qh = Math.max(qh, t); } if (ph < ql + 0.05 || qh < pl + 0.05) return false; } return true; };
  const free = (x, z, ry, w, d, m) => { if (Math.abs(x) > 198 || Math.abs(z) > 198) return null; const c = rect(x, z, ry, w, d); for (const [px, pz] of [...c, [x, z], ...c.map((q, i) => [(q[0] + c[(i + 1) % 4][0]) / 2, (q[1] + c[(i + 1) % 4][1]) / 2])]) if (!clear(px, pz, m)) return null; for (const q of placed) if (Math.abs(q.x - x) + Math.abs(q.z - z) < 44 && hit(c, q.c)) return null; return c; };
  const put = (x, z, ry, w, d, c) => placed.push({ x, z, c });

  /* 车站和站台、列车：贴着高架南侧 */
  { const s = via.near(60, -96), q = via.pose(s), nx = Math.sin(q.ry), nz = Math.cos(q.ry), sg = nz > 0 ? 1 : -1, w = 34, d = 15, cx = q.x + sg * nx * (6.6 + d / 2), cz = q.z + sg * nz * (6.6 + d / 2), ry = Math.atan2(sg * nx, sg * nz);
    b.push(cx, 0, cz, ry); station(b, P, R, w, d, o); b.pop(); polys.push(rect(cx, cz, ry, w + 2, d + 2), rect(cx + sg * nx * 14, cz + sg * nz * 14, ry, w, 14)); views.station = [cx + sg * nx * 12, cz + sg * nz * 12];
    b.push(q.x, DIM.viaH, q.z, q.ry); platform(b, P, R, 46, o); b.pop(); train(b, P, R, via, s - 70, 6, { track: sg }); }
  /* 神社和参道：和路网成一个角度 */
  { const a0 = [118, 132], dir = Math.atan2(170 - 132, 172 - 118), len = 34, ry = Math.atan2(-Math.cos(dir), -Math.sin(dir)), ex = a0[0] + Math.cos(dir) * len, ez = a0[1] + Math.sin(dir) * len, w = 40, d = 38, cx = ex + Math.cos(dir) * d / 2, cz = ez + Math.sin(dir) * d / 2;
    b.push(a0[0], 0, a0[1], ry); sando(b, P, R, len, o); b.pop(); b.push(cx, 0, cz, ry); shrine(b, P, R, w, d, o); b.pop(); polys.push(rect(cx, cz, ry, w + 1, d + 1), rect((a0[0] + ex) / 2, (a0[1] + ez) / 2, ry, 10, len + 2)); views.shrine = [cx - 6, cz - 4]; }
  /* 路口的转角楼：两条路夹出来的楔形地块 */
  { const as = [...armAt].sort((a, c) => a.a - c.a); as.forEach((m, i) => { const n2 = as[(i + 1) % as.length], a1 = m.a, a2 = n2.a + (i + 1 === as.length ? 2 * PI : 0), dl = a2 - a1, h1 = m.half + 3.4, h2 = n2.half + 3.4, r1 = Math.max(27, (h1 + h2 + 5) / (2 * Math.sin(dl / 2))), r2 = r1 + 17, pt = (r, a, lat) => [T[0] + Math.cos(a) * r - Math.sin(a) * lat, T[1] + Math.sin(a) * r + Math.cos(a) * lat];
      let pts = [pt(r1, a1, h1), pt(r2, a1, h1), pt(r2, a2, -h2), pt(r1, a2, -h2)]; let ar = 0; pts.forEach((q, k) => { const c = pts[(k + 1) % 4]; ar += q[0] * c[1] - c[0] * q[1]; }); if (ar > 0) pts.reverse();
      wedge(b, P, R, pts, pts.reduce((n, q) => n + q[1], 0) / 4 > T[1] + 4 ? 3 : 6 + Math.floor(R() * 4), o); polys.push([...pts]); }); }   // 塔南面的楼压低：镜头从南往北看，高楼会挡住路口
  for (const q of polys) { let ar = 0; q.forEach((v, k) => { const c = q[(k + 1) % q.length]; ar += v[0] * c[1] - c[0] * v[1]; }); if (ar > 0) q.reverse(); }   // inPoly 要的方向

  /* 沿街的楼：顺着每条路两侧一栋挨一栋排过去，朝向跟着路弯 */
  const build = (x, z, ry, w, d, kind, fl, extra = {}) => { b.push(x, 0, z, ry); if (kind === 'machiya') machiya(b, P, R, w, d, { ...o, ...extra }); else if (kind === 'konbini') konbini(b, P, R, w, d, { ...o, ...extra }); else pencil(b, P, R, w, d, fl, { ...o, ...extra }); b.pop(); };
  let nB = 0, nK = 0;
  for (const r of [shoten, ...arms, ...lanes]) for (const sd of [-1, 1]) { let s = 5, prev = false; while (s < r.cv.len - 5) {
    const q0 = r.cv.pose(s + 4), south = Math.cos(q0.ry) * sd > 0.4 && r.kind !== 'arm', old = Math.hypot(q0.x + 110, q0.z - 110) < 95 || q0.z < -120, km = r.kind !== 'arm' && R() < (south ? 0.8 : r.kind === 'shoten' ? 0.2 : old ? 0.55 : 0.12), kk = !km && r.kind !== 'shoten' && R() < 0.035, w = km ? R.pick([6, 7.5, 9]) : kk ? 12 : R.pick(r.kind === 'arm' ? [7.5, 9, 9, 12, 12] : [6, 6, 7.5, 9]), d = km ? R.pick([8, 9, 10]) : kk ? 11 : R.pick([11, 12, 13, 15]);
    const q = r.cv.pose(s + w / 2), nx = Math.sin(q.ry) * sd, nz = Math.cos(q.ry) * sd, off = r.half + 0.7 + d / 2, x = q.x + nx * off, z = q.z + nz * off, ry = Math.atan2(-nx, -nz), c = free(x, z, ry, w, d, 0.4);
    if (!c) { s += 1.5; prev = false; continue; }
    const near = Math.hypot(x - T[0], z - T[1]), fl = south ? 2 : r.kind === 'arm' ? (z > T[1] + 12 && near < 75 ? 3 + Math.floor(R() * 2) : 5 + Math.floor(R() * (near < 90 ? 5 : 4))) : r.kind === 'shoten' ? 3 + Math.floor(R() * 2) : 3 + Math.floor(R() * R() * 5);
    build(x, z, ry, w, d, km ? 'machiya' : kk ? 'konbini' : 'pencil', fl, kk ? { brand: nK++ % 3, above: R() < 0.5 ? 2 + Math.floor(R() * 3) : 0 } : km ? { open: r.kind === 'shoten' ? true : undefined } : { open: { l: !prev }, sign: r.kind === 'shoten' ? 2 : r.kind !== 'lane' ? 1 : undefined }); put(x, z, ry, w, d, c); nB++; prev = true; s += w + (R() < 0.12 ? R.range(0.6, 2) : 0.15);
    if (r.kind !== 'arm' && R() < 0.07) { const vq = r.cv.pose(s - w - 0.2); b.push(vq.x + nx * (r.half + 0.25), 0, vq.z + nz * (r.half + 0.25), ry); vending(b, P, R, 2 + Math.floor(R() * 3), o); b.pop(); }
  } }
  /* 街坊里面：矮房子填进去 */
  { const Z = rng(9); for (let x = -192; x < 196; x += 9.5) for (let z = -192; z < 196; z += 9.5) { const px = x + Z.range(-3, 3), pz = z + Z.range(-3, 3); let ry = 0, bd = 1e9; for (const r of roads) { const s = r.cv.near(px, pz), q = r.cv.pose(s), dd = Math.hypot(q.x - px, q.z - pz); if (dd < bd) { bd = dd; ry = q.ry + (Z() < 0.5 ? 0 : PI); } }
      const km = Z() < 0.5, w = km ? 7 : Z.pick([6, 7.5, 9]), d = km ? 8 : 10, c = free(px, pz, ry, w + 0.6, d + 0.6, 0.6); if (!c) continue; build(px, pz, ry, w, d, km ? 'machiya' : 'pencil', 2 + Math.floor(Z() * 3), { sign: 0, open: false, floors: 1 + (Z() < 0.4) }); put(px, pz, ry, w, d, c); nB++; } }

  /* 高架、无人机灯架 */
  viaduct(b, P, R, via, { gaps, signs: S, out });
  for (let s = 40; s < via.len; s += 74) { const q = via.pose(s); if (Math.abs(q.x) > 215) continue; b.push(q.x, 0, q.z, q.ry + 0.5 * Math.sin(s)); droneGate(b, P, R, { span: 15, tilt: 0.9 }); b.pop(); }

  /* 商店街：两端拱门，上空灯笼串 */
  for (const [s, i] of [[5, H.arch], [shoten.cv.len - 5, H.arch2]]) { const q = shoten.cv.pose(s); b.push(q.x, 0, q.z, q.ry + PI / 2); shotArch(b, P, R, shoten.half * 2, { ...o, i }); b.pop(); }
  for (let s = 16; s < shoten.cv.len - 14; s += 13) { const q = shoten.cv.pose(s), q2 = shoten.cv.pose(s + 8), [x0, z0] = [q.x + Math.sin(q.ry) * 4.2, q.z + Math.cos(q.ry) * 4.2], [x1, z1] = [q2.x - Math.sin(q2.ry) * 4.2, q2.z - Math.cos(q2.ry) * 4.2]; lanternString(b, P, [x0, 7.6, z0], [x1, 7.6, z1], 7); out.lights.push({ p: [(x0 + x1) / 2, 3.2, (z0 + z1) / 2], c: '#ff9a62', k: 120, r: 14 }); }
  views.shoten = (() => { const q = shoten.cv.pose(shoten.cv.len * 0.42); return [q.x, q.z]; })();

  /* 电线杆：小街两侧交错，隔一根带路灯；杆子之间拉旧电线。大路只有带灯的杆子 */
  for (const r of roads) { const lane = r.kind !== 'arm', step = lane ? 24 : 30; let last = [null, null];
    for (let s = 12, k = 0; s < r.cv.len - 6; s += step / 2, k++) { const sd = k % 2 ? 1 : -1, q = r.cv.pose(s), nx = Math.sin(q.ry) * sd, nz = Math.cos(q.ry) * sd, off = lane ? r.half - 0.35 : r.half - 1.5, x = q.x + nx * off, z = q.z + nz * off; if (Math.abs(x) > 200 || Math.abs(z) > 200 || Math.hypot(x - T[0], z - T[1]) < 26) { last[k % 2] = null; continue; } let d = 1e9; for (const v of vs) d = Math.min(d, Math.hypot(v[0] - x, v[1] - z)); if (d < 9) { last[k % 2] = null; continue; }
      let cross = false; for (const r2 of roads) if (r2 !== r) for (const v of r2.cv.pts) if ((v[0] - x) ** 2 + (v[1] - z) ** 2 < (r2.half + 1) ** 2) { cross = true; break; } if (cross) { last[k % 2] = null; continue; }
      b.push(x, 0, z, Math.atan2(-nx, -nz)); const tp = pole(b, P, R, { out, arm: (lane ? k % 4 === 0 : k % 3 !== 2) ? 0 : undefined, box: lane ? undefined : false }); b.pop(); if (lane && last[k % 2]) wires(b, P, last[k % 2], tp); last[k % 2] = tp; } }
  /* 大路边的护栏 */
  for (const r of arms) for (let s = 34; s < r.cv.len - 20; s += 26) for (const sd of [-1, 1]) { const q = r.cv.pose(s), x = q.x + Math.sin(q.ry) * sd * (r.half - 1.7), z = q.z + Math.cos(q.ry) * sd * (r.half - 1.7); if (Math.abs(x) > 200 || Math.abs(z) > 200) continue; let d = 1e9; for (const v of vs) d = Math.min(d, Math.hypot(v[0] - x, v[1] - z)); if (d < 14) continue; b.push(x, 0, z, q.ry); guardRail(b, P, 10); b.pop(); }
  /* 场地外：黑的方碑，零星冷白光点 */
  { const Z = rng(5); for (let i = 0; i < 150; i++) { const a = Z() * 2 * PI, rr = 232 + Z() * 110, x = Math.cos(a) * rr * 1.15, z = Math.sin(a) * rr * 1.15; if (Math.abs(x) < 222 && Math.abs(z) < 222) continue; let d = 1e9; for (const v of vs) d = Math.min(d, Math.hypot(v[0] - x, v[1] - z)); if (d < 22) continue; b.push(x, 0, z, Z() * 0.6); farBlock(b, P, Z, 16 + Z() * 26, 16 + Z() * 26, z > 150 ? 8 + Z() * 14 : 18 + Z() * Z() * 90, { dots: Z() < 0.5 ? 1 + Math.floor(Z() * 3) : 0 }); b.pop(); } }
  views.via = (() => { let best = null, bd = 1e9; for (let t = 20; t < via.len - 20; t += 6) { const q = via.pose(t); if (Math.abs(q.x) > 150 || dark.includes(zoneOf(q.x, q.z + 8))) continue; let g = 1e9; for (const gp of gaps) g = Math.min(g, Math.hypot(gp.x - q.x, gp.z - q.z)); const d = Math.abs(g - 26) + Math.abs(q.x + 30) * 0.2; if (d < bd) { bd = d; best = q; } } return [best.x, best.z]; })();
  views.viaCam = (() => { const free = (x, z) => !polys.some(q => inPoly(x, z, q)); let best = null, bd = 1e9; for (let t = 20; t < via.len - 20; t += 3) { const q = via.pose(t); if (Math.abs(q.x) > 150 || dark.includes(zoneOf(q.x, q.z + 8))) continue; for (const dd of [34, 28, 22]) for (const dx of [-14, 0, 14]) { const cx = q.x + dx, cz = q.z + dd; let ok = true; for (let k = 0; k <= 12 && ok; k++) ok = free(cx + (q.x - cx) * k / 14, cz + (q.z + 5 - cz) * k / 14); if (!ok) continue; const sc2 = Math.abs(q.x + 20) * 0.2 - dd; if (sc2 < bd) { bd = sc2; best = [cx, cz, q.x, q.z]; } } } if (best) views.via2 = [best[2], best[3]]; return best ?? views.via; })(); views.tower = T; views.gap = (() => { const g = gaps.find(q => Math.abs(q.x - 26) < 30) ?? gaps[0]; return [g.x, g.z]; })();
  { let d2; const keep = new Set(['shoten', 'via', 'via2', 'tower', 'station', 'shrine', 'gap'].filter(k => views[k]).flatMap(k => [zoneOf(views[k][0], views[k][1]), zoneOf(views[k][0], views[k][1] + 16)]));
    for (let t = 0; t < shoten.cv.len; t += 8) { const q = shoten.cv.pose(t); keep.add(zoneOf(q.x, q.z)); keep.add(zoneOf(q.x, q.z - 14)); } d2 = dark.filter(z => !keep.has(z)).slice(0, 5); dark.length = 0; dark.push(...d2); }
  return { dark, nB, gaps: gaps.length, roads: roads.length };
}

/* ================= 素材图：一排变体 ================= */
function sheet(kind) {
  b.box('ground', P.side, 0, -0.5, 0, 400, 0.5, 400); b.box('ground', P.asphalt, 0, 0, 30, 400, 0.012, 40); zoneOf = () => 0; const row = (n, gap, f) => { for (let i = 0; i < n; i++) { b.push((i - (n - 1) / 2) * gap, 0, 0); f(i); b.pop(); out.lamps.push({ p: [(i - (n - 1) / 2) * gap + gap / 2, 7.3, 14], foot: [0, 0] }); } };
  if (kind === 'pencil') { const W = [[6, 12, 5, 0], [9, 13, 7, 1], [7.5, 12, 6, 2], [12, 14, 9, 3], [9, 12, 4, 0], [9, 14, 8, 1]]; row(6, 15, i => pencil(b, P, R, W[i][0], W[i][1], W[i][2], { ...o, var: W[i][3], sign: 1, gear: ['tank', 'ac', 'hut', 'pods', 'none', 'pods'][i], open: { l: 1, r: 1 } }));
    b.push(-52, 0, 0); pencil(b, P, R, 9, 13, 6, { ...o, w2: 3, skew: -3, sign: 1 }); b.pop(); b.push(52, 0, 0, PI); pencil(b, P, R, 9, 13, 6, { ...o, var: 0, sign: 1 }); b.pop(); b.push(70, 0, 2); wedge(b, P, R, [[-7, 7], [9, 7], [-7, -9]], 7, o); b.pop(); }
  if (kind === 'machiya') row(6, 12, i => machiya(b, P, R, [7, 9, 7.5, 9, 6, 9][i], [9, 10, 8, 9, 8, 10][i], { ...o, var: i % 4, floors: i % 3 === 0 ? 1 : 2, open: i % 2 === 0 }));
  if (kind === 'konbini') row(4, 17, i => konbini(b, P, R, 12, 11, { ...o, brand: i % 3, above: [0, 3, 0, 5][i] }));
  if (kind === 'station') row(3, 44, i => station(b, P, R, 36, 15, { ...o, var: i }));
  if (kind === 'tower') { b.push(0, 0, 0); silentTower(b, P, { out }); scramble(b, P, [0, 1, 2, 3].map(i => ({ a: i * PI / 2, half: 7 })), { r: 13 }); b.pop(); beacon = out.beacon; }
  if (kind === 'props') { const it = [() => pole(b, P, R, { out, arm: 0, box: true }), () => vending(b, P, R, 4, o), () => guardRail(b, P, 8), () => holoSign(b, P, R, { signs: S, w: 3, h: 6 }), () => { torii(b, P, {}); }, () => shotArch(b, P, R, 7.2, o), () => droneGate(b, P, R, {}), () => farBlock(b, P, R, 8, 8, 14, { dots: 3 })]; row(it.length, 12, i => it[i]());
    const a = [-40, 8.8, 0], c = [-28, 8.8, 0]; wires(b, P, a, c); lanternString(b, P, [16, 7.4, 3], [28, 7.4, -3], 7); }
  return { dark: [] };
}

/* ================= 合并成块（和 world.js 的 addTiles 同一个办法：134 米一块，镜头外的整块不画） ================= */
const TILE = +(Q.get('tile') ?? 268);
function addTiles(power) {
  const by = {}; let all = 0;
  for (const cls of Object.keys(b.parts)) {
    const { p, n, c } = b.parts[cls], bins = new Map(), mat = M[cls] ?? M.soft, needZ = cls === 'glow' || cls === 'facade' || cls === 'tower'; by[cls] = p.length / 9; all += p.length / 9;
    for (let t = 0; t < p.length; t += 9) { const x = (p[t] + p[t + 3] + p[t + 6]) / 3, z = (p[t + 2] + p[t + 5] + p[t + 8]) / 3, k = Math.floor((x + 402) / TILE) * 100 + Math.floor((z + 402) / TILE); let a = bins.get(k); if (!a) bins.set(k, a = []); a.push(t); }
    for (const list of bins.values()) {
      const V = list.length * 3, gp = new Float32Array(V * 3), gn = new Int8Array(V * 4), gc = new Uint16Array(V * 4), gz = needZ ? new Uint8Array(V) : null; let v = 0;
      for (const t of list) { const zc = needZ ? power(cls, (p[t] + p[t + 3] + p[t + 6]) / 3, (p[t + 1] + p[t + 4] + p[t + 7]) / 3, (p[t + 2] + p[t + 5] + p[t + 8]) / 3) : 0; for (let k = 0; k < 3; k++, v++) { const s = t + k * 3; for (let q = 0; q < 3; q++) { gp[v * 3 + q] = p[s + q]; gn[v * 4 + q] = Math.round(n[s + q] * 127); gc[v * 4 + q] = Math.min(1, c[s + q]) * 65535; } gc[v * 4 + 3] = 65535; if (gz) gz[v] = zc; } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(gp, 3)); g.setAttribute('normal', new THREE.BufferAttribute(gn, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(gc, 4, true)); if (gz) g.setAttribute('aZ', new THREE.BufferAttribute(gz, 1));
      const m = new THREE.Mesh(g, mat); m.castShadow = cls !== 'glow' && cls !== 'ground' && cls !== 'eyes'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); m.name = 'city'; scene.add(m); g.computeBoundingSphere();
    }
  }
  return { by, all };
}

const info = SHEET ? sheet(SHEET) : city(), tr = addTiles((cls, x, y, z) => (cls === 'tower' ? C_TOWER : Math.hypot(x - beacon[0], z - beacon[2]) < 9 && y > 30 ? C_TOWER : zoneOf(x, z) === 255 ? C_OFF : zoneOf(x, z)));
const atlas = paintAtlas(), signs = signMesh(S, (x, y, z) => { const q = zoneOf(x, z); return q === 255 ? C_OFF : q; }, { map: atlasTexture(atlas), tCirc: G.tCirc, uClk: G.uClk, day: DAY ? 1 : 0, k: DIM.neon }); for (const m of signs) scene.add(m);
const circ = (x, z) => { const q = zoneOf(x, z); return q === 255 ? C_OFF : q; };
const baked = [...out.lamps.map(l => ({ p: l.p, circ: circ(l.p[0], l.p[2]), c: '#ff9d45', k: 275, r: 34, to: [l.p[0], 0, l.p[2]], ang: 1.35, pen: 0.733 })), ...out.lights.map(l => ({ p: l.p, circ: l.tower ? C_TOWER : circ(l.p[0], l.p[2]), c: l.c, k: l.k, r: l.r }))];
let power = null; if (!DAY) { power = bakeLights(baked, zoneOf); for (const z of info.dark) power.set(z, 0); power.flush(); const lit = out.lamps.map(l => ({ p: l.p, circ: circ(l.p[0], l.p[2]) })); scene.add(lampCones(lit));
  scene.add(streaks([...lit.map(l => ({ ...l, c: '#ff9d45', k: 0.55, w: 0.9, l: 3.6 })), ...out.lights.filter(l => !l.tower).map(l => ({ p: l.p, circ: circ(l.p[0], l.p[2]), c: l.c, k: 0.012 * l.k, w: 1.1, l: 3.2 })), { p: beacon, circ: C_TOWER, c: '#fff0c8', k: 0.5, w: 3, l: 12 }])); }

/* ================= 镜头和量数 ================= */
let free = null;
function frame() { if (free) { camera.fov = free.fov ?? 30; camera.position.set(...free.pos); camera.lookAt(...free.look); camera.near = 2; camera.far = 1400; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); scene.fog.density = SKY.fogK * 190 / Math.max(120, Math.hypot(free.pos[0] - free.look[0], free.pos[1] - free.look[1], free.pos[2] - free.look[2])); } else { camera.fov = 30; rig.update(0.016, at.x, at.z, true); scene.fog.density = SKY.fogK * 190 / rig.d; } stage.render(); }
const at = { x: 2, z: 0 };
window.__view = v => { free = null; rig.wantMap = false; rig.zoom = v.zoom ?? 1; if (v.mode === 'map') rig.wantMap = true; else if (v.mode === 'free') free = v; if (v.at) { const q = typeof v.at === 'string' ? views[v.at] : v.at; at.x = q[0]; at.z = q[1]; } if (v.mode === 'free' && typeof v.look === 'string') { const q = views[v.look]; free = { ...v, look: [q[0] + (v.dl?.[0] ?? 0), v.dl?.[1] ?? 3, q[1] + (v.dl?.[2] ?? 0)], pos: v.from && views[v.from] ? [views[v.from][0], v.pos[1], views[v.from][1]] : [q[0] + v.pos[0], v.pos[1], q[1] + v.pos[2]] }; } frame(); frame(); return true; };
window.__count = () => { const c = stage.census(), sc = c.calls.filter(q => q.k.startsWith('scene')); return { draws: sc.reduce((n, q) => n + q.calls, 0), tris: sc.reduce((n, q) => n + q.tris, 0), city: sc.filter(q => / city | tokyo-/.test(q.k)).reduce((n, q) => n + q.calls, 0), cityTris: sc.filter(q => / city | tokyo-/.test(q.k)).reduce((n, q) => n + q.tris, 0) }; };
/** 有彩度的像素占多少（STYLE.md §2 的颜色纪律）：最大通道比最小通道高出 0.22 以上、且不太暗的算有彩度。 */
window.__chroma = () => { frame(); const c = document.createElement('canvas'), w = c.width = 480, h = c.height = Math.round(480 * innerHeight / innerWidth), g = c.getContext('2d'); g.drawImage(renderer.domElement, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data; let n = 0, am = 0, lum = []; for (let i = 0; i < d.length; i += 4) { const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]); if (mx > 64 && (mx - mn) / 255 > 0.22) { n++; const r = d[i], g2 = d[i + 1], b2 = d[i + 2], hue = mx === r ? ((g2 - b2) / (mx - mn)) * 60 : 999; if (hue >= 16 && hue <= 55) am++; } lum.push(mx); } lum.sort((a, c2) => a - c2); return { chroma: +(n / (w * h) * 100).toFixed(2), amber: +(am / (w * h) * 100).toFixed(2), other: +((n - am) / (w * h) * 100).toFixed(2), median: +(lum[lum.length >> 1] / 255).toFixed(3) }; };
window.__atlas = () => atlas.toDataURL('image/png');
window.__info = { ...info, tris: tr, signs: S.n, signQuads: S.n / 2, lights: out.lights.length, lamps: out.lamps.length, pads: out.pads.length, gables: out.gables.length, hooks: out.hooks.length, total: count(b) + S.n };
if (Q.get('map') === '1') rig.wantMap = true; if (Q.get('at')) [at.x, at.z] = Q.get('at').split(',').map(Number);
addEventListener('wheel', e => { rig.zoom = Math.min(3, Math.max(0.4, rig.zoom * (e.deltaY > 0 ? 1.1 : 0.9))); }); let drag = null; addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; }); addEventListener('pointerup', () => { drag = null; }); addEventListener('pointermove', e => { if (!drag) return; const k = rig.d * 0.0011; at.x -= (e.clientX - drag[0]) * k; at.z -= (e.clientY - drag[1]) * k * 1.3; drag = [e.clientX, e.clientY]; }); addEventListener('keydown', e => { if (e.key === 'm') rig.wantMap = !rig.wantMap; });
let t0 = performance.now(); (function loop() { const t = performance.now(); G.uClk.value = (t / 1000) % 1000; t0 = t; if (!window.__still) frame(); requestAnimationFrame(loop); })();
frame(); frame(); window.__ready = true;
