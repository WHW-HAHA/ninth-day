// 预览页用的「第八街区 · 新外观」：和 src/game/world.js 同一套流程、同一份灯光清单，只是楼、塔、街上的东西换成 src/art/make/block8.js，另加标记、电缆、屋顶角灯。
// 接进游戏时照这个文件改 world.js（步骤写在 docs/CHANGELOG.md 的 C-084）。不动 src/game/**。
import * as THREE from 'three';
import { Builder, rng } from '../builder.js';
import { STYLES } from '../styles.js';
import { layout as L } from '../shared/layout.js';
import { M, VOL, G, GATE0, C_TOWER, C_ON, C_OFF, CIRCUITS, bakeLights, lampCones, streaks, surface } from '../game/look.js';
import * as X from '../game/models.js';
import { stamp } from '../game/kit.js';
import { DAY, DAYPAL } from '../game/day.js';
import { bakeGround } from '../game/day-town.js';
import { C } from '../art/tokens.js';
import { palette, block8City, block8Marks, block8Cables, parkedCar } from '../art/make/block8.js';
import { FORT } from '../art/make/style-fort.js';
import { Marks, loadMarkFonts } from '../art/make/style-marks.js';
import { Lamps, buildCables } from '../art/make/style-cables.js';
import makeRelayShrine from '../art/make/style-shrine.js';

const P = DAY ? DAYPAL : STYLES.A.pal;
Object.assign(VOL, { min: [-264, 0, -264], size: [528, 20, 528], cell: 2 });
export const zoneCirc = (x, z) => { const q = L.zoneAt(x, z); return q === 255 ? C_ON : q; };
export const groundY = (x, z) => { let a = false; for (const [x0, x1] of L.BX) if (x > x0 && x < x1) { a = true; break; } if (!a) return 0; for (const [z0, z1] of L.BZ) if (z > z0 && z < z1) return 0.19; return 0; };
const MAT = { ...M, far: M.wall, fort: surface(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }), DAY ? FORT.day : FORT.night, { xray: true, power: true }) };

/** 每一类一个网格，不切块：整座街区的静态模型才几万个三角形，切块省下的顶点不值那些绘制调用。 */
function addParts(scene, b, power) {
  const by = {};
  for (const cls of Object.keys(b.parts)) {
    const { p, n, c } = b.parts[cls], V = p.length / 3, gn = new Int8Array(V * 4), gc = new Uint16Array(V * 4), needZ = cls === 'glow' || cls === 'fort' || cls === 'tower', gz = needZ ? new Uint8Array(V) : null;
    for (let v = 0; v < V; v++) { for (let q = 0; q < 3; q++) { gn[v * 4 + q] = Math.round(n[v * 3 + q] * 127); gc[v * 4 + q] = Math.min(1, c[v * 3 + q]) * 65535; } gc[v * 4 + 3] = 65535; if (gz) { const t = Math.floor(v / 3) * 9; gz[v] = power(cls, (p[t] + p[t + 3] + p[t + 6]) / 3, (p[t + 1] + p[t + 4] + p[t + 7]) / 3, (p[t + 2] + p[t + 5] + p[t + 8]) / 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(gn, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(gc, 4, true)); if (gz) g.setAttribute('aZ', new THREE.BufferAttribute(gz, 1));
    const m = new THREE.Mesh(g, MAT[cls] ?? M.soft); m.castShadow = cls !== 'glow' && cls !== 'ground' && cls !== 'water'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); m.name = 'b8-' + cls; g.computeBoundingSphere(); scene.add(m); by[cls] = V / 3;
  }
  return by;
}

export async function buildWorld(scene) {
  await loadMarkFonts();
  const b = new Builder(), R = rng(8088), F = palette(DAY), { GATES, TOWER: T, EDGE } = L, t0 = performance.now();
  const city = block8City(b, L, P, F, R, zoneCirc), lamps = city.lamps, inside = (x, z) => Math.abs(x) < EDGE + 1 && z > -EDGE - 1 && z < 146;
  if (DAY) bakeGround(city.prints);
  const parts = addParts(scene, b, (cls, x, y, z) => cls === 'tower' ? C_TOWER : Math.hypot(x - T.x, z - T.z) < 8 && y > 30 ? C_TOWER : inside(x, z) ? zoneCirc(x, z) : C_OFF), tower = scene.children.find(o => o.name === 'b8-tower');

  /* ---------------- 灯光：和 world.js 一字不差 ---------------- */
  const baked = lamps.map(({ p, circ }) => ({ p, circ, c: '#ff9d45', k: p[1] > 5 ? 275 : 90, r: 34, ...(p[1] > 5 ? { to: [p[0], 0, p[2]], ang: 1.35, pen: 0.733 } : {}) }));
  GATES.forEach((g, i) => { const [dx, dz] = g.d; for (const s of [-1, 1]) { const w = g.half + 3.5, x = g.x - dz * s * w + dx * 1.5, z = g.z + dx * s * w + dz * 1.5; baked.push({ p: [x, 6, z], circ: GATE0 + i, c: '#dfeaff', k: 900, r: 62, to: [x + dx * 20 + dz * s * 6, 0, z + dz * 20 - dx * s * 6], ang: 0.8, pen: 0.65 }); baked.push({ p: [x, 9, z], circ: GATE0 + i, c: '#dfeaff', k: 2400, r: 95, to: [g.x + dx * 46, 0, g.z + dz * 46], ang: 0.42, pen: 0.8 }); } });
  GATES.forEach((g, i) => { const [dx, dz] = g.d; baked.push({ p: [g.x + dx * 2, 14, g.z + dz * 2], circ: GATE0 + i, c: '#dfeaff', k: 2000, r: 98, to: [g.x + dx * 66, 0, g.z + dz * 66], ang: 0.62, pen: 0.75 }, { p: [g.x - dx * 5, 10, g.z - dz * 5], circ: GATE0 + i, c: '#dfeaff', k: 130, r: 28, to: [g.x - dx * 7, 0, g.z - dz * 7], ang: 1.25, pen: 0.75 }); });
  for (const d of L.depots) if (!d.always) baked.push({ p: [d.x, 7, d.z], circ: zoneCirc(d.x, d.z), c: '#ffd9a0', k: 130, r: 17 });
  for (const [x, z] of [[0, 13], [0, -13], [14, 0], [-14, 0]]) baked.push({ p: [T.x + x, 14, T.z + z], circ: C_TOWER, c: '#ffd9a0', k: 420, r: 45 });
  const power = DAY ? { power: new Float32Array(CIRCUITS).fill(1), set(i, v) { this.power[i] = v; }, flush() {} } : bakeLights(baked, L.zoneAt);
  const cones = lampCones(lamps.filter(l => l.p[1] > 5)); if (!DAY) scene.add(cones);
  const wetLights = streaks([...lamps.map(({ p, circ }) => ({ p, circ, c: '#ff9d45', k: 0.55, w: 0.9, l: 3.6 })), ...lamps.filter(l => l.p[2] > 112).map(({ p, circ }) => ({ p: [p[0], p[1] + 3, p[2]], circ, c: '#ff9d45', k: 0.9, w: 1.2, l: 7 })), { p: city.beacon, circ: C_TOWER, c: '#fff0c8', k: 1.1, w: 3, l: 12 }]); if (!DAY) scene.add(wetLights);
  { const n = 640, a = new Uint8Array(n * n).fill(0); for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) { const c = L.cellOf(x - 320, z - 320); a[z * n + x] = L.grid.walk[c] || Math.hypot(x - 320 - T.x, z - 320 - T.z) < T.r + 2 ? 255 : 0; }
    for (const q of L.buildings) for (let z = Math.max(0, Math.floor(q.z0 + 320)); z < q.z1 + 320; z++) a.fill(0, z * n + Math.floor(q.x0 + 320), z * n + Math.floor(q.x1 + 320));
    const t = new THREE.DataTexture(a, n, n, THREE.RedFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; G.tWalk.value = t; }

  /* ---------------- 共用风格套件：标记、电缆、小灯 ---------------- */
  const marks = block8Marks(new Marks(C.bone), L, city, groundY), markMesh = marks.build(surface, DAY ? { glow: [0, 0, 0], k: [0.92, 0.62, 0.9] } : { glow: [0, 0.005, 0.004], k: [0.6, 0.2, 0.8] }); scene.add(markMesh);
  const dots = new Lamps(); for (const r of city.roofs) dots.add(...r.lamp, r.zone, 0.4);
  const plan = block8Cables(L, city), cables = buildCables(plan, { circ: G.tCirc, day: DAY, lamps: dots, wire: C.cable, live: C.cableLive }), lampMesh = dots.build({ circ: G.tCirc, day: DAY, color: C.shrineAmber, k: 0.95 }); scene.add(cables.mesh, lampMesh);
  if (plan.missed.length) console.warn('电缆没连上的街坊：', plan.missed);

  /* ---------------- 会变的东西 ---------------- */
  const gates = GATES.map(g => { const o = X.barricade(g.half * 2 + 8), u = o.userData; for (const s of ['broken', 'hurt', 'ok']) u.setState(s); o.position.set(g.x + g.d[0] * 0.7, 0, g.z + g.d[1] * 0.7); o.rotation.y = Math.atan2(g.d[0], g.d[1]); scene.add(o); o.traverse(q => { q.castShadow = DAY && !!q.isMesh && !q.material.transparent; }); return o; });
  const shrine = makeRelayShrine(), ease = x => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
  const relays = L.zones.map(q => { const o = stamp(shrine), u = o.userData, Pt = u.parts; let lit = true; u.setLit = v => { lit = v; Pt.lit.scale.setScalar(v ? 1 : .0001); Pt.dark.scale.setScalar(v ? .0001 : 1); }; u.tick = t => { if (!lit) Pt.dark.scale.setScalar(Math.max(.0001, ease((Math.sin(t * Math.PI * 1.25) + .55) * 2))); }; u.setLit(true); o.position.set(q.relay[0], groundY(...q.relay), q.relay[1]); scene.add(o); o.traverse(m => { m.castShadow = DAY && !!m.isMesh && !m.material.transparent; }); return o; });
  const mark = X.respawnMark(15.5, 0.2); mark.position.set(T.x, 0, T.z); mark.traverse(q => { q.castShadow = false; }); scene.add(mark);
  const cb = new Builder(); parkedCar(cb); const fleet = new THREE.InstancedMesh(cb.geometry('metal'), M.metal, city.cars.length), o3 = new THREE.Object3D(), col = new THREE.Color(); fleet.receiveShadow = true; fleet.castShadow = DAY; fleet.frustumCulled = false; fleet.name = 'b8-cars';
  city.cars.forEach((c, i) => { o3.position.set(c.x, groundY(c.x, c.z), c.z); o3.rotation.set(0, c.ry, 0); o3.updateMatrix(); fleet.setMatrixAt(i, o3.matrix); fleet.setColorAt(i, col.set(R.pick(F.cars))); }); scene.add(fleet);
  const carTris = cb.parts.metal.p.length / 9 * city.cars.length, sum = Object.values(parts).reduce((a, v) => a + v, 0);
  const stats = { classes: parts, city: city.tris, static: sum, marks: markMesh.userData.quads * 2, patches: markMesh.userData.patches, cables: cables.tris, cableSpans: cables.spans, cableWires: cables.wires, cableLength: Math.round(cables.length), dots: dots.count, cars: carTris, total: sum + markMesh.userData.quads * 2 + cables.tris + carTris, buildMs: Math.round(performance.now() - t0), missed: plan.missed };
  return { power, gates, relays, mark, beacon: city.beacon, cones, wetLights, lamps, tower, markMesh, cables: cables.mesh, lampMesh, stats, city };
}
