// The three beasts of the cities as the page shows them (rules: src/sim/beasts.js, models: src/art/make/beast-*.js, GDD C.32). Six draws for all of them together: every dog of the city in one batch, every charger in one,
// the siege beast by itself, each with its shadow on the ground. Built with the page in a city that has them, else when the first one turns up (the test ground).
// They are kept apart from the brutes and spitters of actors.js: split() takes them out of what that file is given. Whoever wants both, the tracers and the name plates, asks here for foes.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';
import { CITY, FOES } from '../shared/constants.js';
import { resolve, C } from '../art/tokens.js';
import { proto } from '../art/baked.js';
import { beast, createPack, createHerd, rowOf, CLIP, HERD_CLIP } from '../art/make/beast-pack.js';
import { stride } from '../art/make/beast-pose.js';
import { stamp, MAT } from './kit.js';
import { M, SEEN, G as MAPS } from './look.js';
import { groundY } from './world.js';
import { emerge } from './emerge.js';
import { DUST, SHOCK, SMOKE } from './fx.js';
import { jolt } from './fx-level.js';
import { LINE, FRAME, STROKE } from './guides.js';
import { DAY } from './day.js';
import pSh from '../../assets/params/foe.packsh.json'; import pTk from '../../assets/params/foe.packtk.json';

const { sin, cos, hypot, atan2, min, max, abs, floor, random, exp, PI } = Math, TAU = PI * 2, wrap = a => a - TAU * floor(a / TAU + 0.5), clamp = (v, a, b) => min(b, max(a, v));
export const HAS = !!CITY[L.id]?.beasts, isBeast = f => FOES[f.type].beast === true;
const TOKYO = L.id.startsWith('tokyo'), HERD = TOKYO ? 'boar' : 'buffalo', BIG = TOKYO ? 'bear' : 'elephant', DOGS = 88, HEADS = 20;       // places in a batch: the living and those that lie about
const FALLEN = { dog: 9, charger: 16 }, DIRT = DAY ? [0.62, 0.55, 0.46] : [0.17, 0.145, 0.13], WARN = DAY ? [0.85, 0.05, 0.03] : [1.5, 0.07, 0.04];
/** The cold light of the machine, on the siege beast and on nothing else that walks (GD-046): how long the frame stays where a foot came down, its long side and the half of its line in metres. INK: what a cold line needs behind it on pale ground. */
const COLD = new THREE.Color(C.logosRed).multiplyScalar(0.5).toArray(),      /* ART-411: the red of LOGOS at half strength, dimmer than the line on the slab; the name stays */  INK = [0.012, 0.014, 0.017], PRINT = { life: 1.2, size: 2, w: 0.045 };
/** What the siege beast wears when it is seen from high above (ART-159). Pixels of the page: the bar on its back, whole width and height, never less; the gap round it; the least width of a block on the ground, and the ink that shows on each side of it. Metres: a block, the gap after it (2:1), half its width; how high they lie outside: just over the heads of the horde, for at its feet every head bites a hole that crawls along, and that flickers; how far from the middle of the gate the last one ends; how far they reach once it is inside and heads for the lighthouse. k: their strength: quieter than the bar. */
const BAR = { w: 5, h: 14, gap: 11 }, LANE = { on: 6, off: 3, half: 0.55, least: 1.6, ink: 1, y: 2.4, stop: 9, reach: 40, k: DAY ? 0.7 : 0.3, end: 0.6, under: 0.7 }, SOFT = 0.775;      // SOFT: guides.js lets a line fade over its outer part; this much of its half width is seen
/** What throws a body about. Anything else, and that is bullets and dogs under a track, lays it down where it was. */
const THROWS = new Set(['cannon', 'rocket', 'bazooka', 'strike', 'canister', 'stomp', 'rubble', 'howitzer', 'bomblet', 'breaker', 'barrage', 'hornet', 'lance']);

/** A blow against a wall, metres forward over time (FOES.siege.ram: it lands at 0.85 s): it leans back, throws itself in, and rocks out again. */
const LUNGE = s => (s < 0.55 ? -1.1 * sin(s / 0.55 * PI / 2) : s < 0.85 ? -1.1 + 7.1 * ((s - 0.55) / 0.3) ** 2 : 6 * (1 - clamp((s - 1) / 0.7, 0, 1)) ** 1.5);

export function createBeastView({ scene, fx, rig, actors, audio, dust = () => true }) {
  const foes = new Map(), fallen = [], ends = new Map(), charges = []; let kit = null, done = false, t = 0, latest = -1, thin = null, from = null;
  actors.foes.beasts = foes;                                                                // arms.js aims the tracers at them
  function build() {
    if (kit) return kit; const pack = createPack(resolve(TOKYO ? pTk : pSh), TOKYO ? 'tokyo' : 'shanghai', { base: M.horde, seen: SEEN, night: !DAY, max: DOGS }), herd = createHerd(stamp(proto('foe.' + HERD)), { brute: MAT.brute, max: HEADS }), big = beast(stamp(proto('foe.' + BIG)), MAT.brute);
    for (const o of [pack.mesh, herd.mesh]) { o.visible = false; o.name = 'beasts'; scene.add(o); } big.name = 'beasts'; big.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); const leg = big.userData.parts, tall = leg.hips.userData.p0.y + leg.chest.userData.p0.y + leg.armL.userData.p0.y;
    return kit = { pack, herd, big, thread: threadOf(big), step: { trot: stride('dog', 'trot', 0.9), run: stride('dog', 'run', 0.9), walk: stride(HERD, 'walk', 1.35), charge: stride(HERD, 'charge', 1.35), bigWalk: stride(BIG, 'walk', tall), bigCharge: stride(BIG, 'charge', tall) }, tris: { dogs: pack.tris, charger: herd.tris[0], siege: big.userData.tris } };
  }
  const prints = [0, 1].map(() => ({ x: 0, y: 0, z: 0, at: -9 })), P1 = new THREE.Vector3(), P2 = new THREE.Vector3(), P3 = new THREE.Vector3(), OPT = { k: 1, dir: 0, half: 0, y: 0, over: false }; let print = 0;
  /** The three ends of the cold thread on the stele, as they stand on the chest bone: read from the model, so they stay right whatever is done to it. */
  function threadOf(big) {
    const g = big.userData.body.geometry, P = g.attributes.position, S = g.attributes.aS, J = g.attributes.skinIndex, sk = big.userData.body.skeleton, b = sk.bones.findIndex(q => q === big.userData.parts.chest), v = new THREE.Vector3(), best = [-1e9, -1e9, -1e9], r = [0, 1, 2].map(() => new THREE.Vector3());
    for (let i = 0; i < P.count; i++) if (S.getZ(i) > 1 && J.getX(i) === b) { v.fromBufferAttribute(P, i); [v.y * 40 + v.z - v.x * 4, v.y * 40 + v.z + v.x * 4, -v.y * 40 + v.z + v.x * 4].forEach((k, j) => { if (k > best[j]) { best[j] = k; r[j].copy(v); } }); }
    return best[0] > -1e9 ? r.map(q => q.applyMatrix4(sk.boneInverses[b])) : null;
  }
  /** How well this place is seen, 0..1, from the picture the shaders use (sight-view.js). */
  const seenAt = (x, z) => { const { data, width: n } = MAPS.tSeen.value.image, i = floor((x / L.size + 0.5) * n), j = floor((z / L.size + 0.5) * n); return i < 0 || j < 0 || i >= n || j >= n ? 0 : data[j * n + i] / 255; };
  /** A straight line in the air from a to b. */
  function stroke(a, b, w, col, k = 1, over = false) { const x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, l = hypot(x, y, z); if (l < 0.01) return; OPT.k = k; OPT.dir = atan2(x, z); OPT.half = Math.acos(clamp(y / l, -1, 1)); OPT.y = a.y; OPT.over = over; fx.guides.show(STROKE, a.x, a.z, l, w, col, OPT); }
  /** Cold blocks on the ground, the way the marked ground of our own guns is drawn (support-view.js): each a flat piece of so many metres, so that it shrinks with the distance. They are counted from where they lead to and do not travel with the beast: it walks over them, and the first one gets shorter. Outside the walls houses and smoke hide them like anything else; inside they show through the houses, as the marked ground does. */
  function lane(o, px) {
    const g = L.GATES[o.gate], out = g && (o.x - g.x) * g.d[0] + (o.z - g.z) * g.d[1] > 0, to = out ? g : L.TOWER, dx = o.x - to.x, dz = o.z - to.z, l = hypot(dx, dz), near_ = l - BAR.gap * px, far = out ? LANE.stop : max(0, l - LANE.reach), step = LANE.on + LANE.off, w = max(LANE.half, LANE.least / 2 * px) / SOFT, ink = LANE.ink * px;
    OPT.dir = atan2(dx, dz); OPT.half = 0; OPT.over = !out;
    for (const cold of [false, true]) for (let i = floor(far / step); i * step < near_; i++) { const a = max(far, i * step), b = min(near_, i * step + LANE.on); if (b - a < px) continue; const e = cold ? 0 : ink, x = to.x + dx / l * (a - e), z = to.z + dz / l * (a - e); OPT.k = cold ? LANE.k * (LANE.end + (1 - LANE.end) * min(1, b / l)) : LANE.under; OPT.y = groundY(to.x + dx / l * (a + b) / 2, to.z + dz / l * (a + b) / 2) + (out ? LANE.y : 0.25); fx.guides.show(LINE, x, z, b - a + 2 * e, w + (cold ? 0 : ink / SOFT), cold ? COLD : INK, OPT); }
  }
  /** The siege beast in the dark (ART-070): the lit edge of its stele, a frame on the ground where each foot came down; from high above one upright bar, and cold blocks lying on the ground from it to the gate it is walking to; inside the walls, towards the lighthouse. Some 30 places at the most, all in the one draw of guides.js, and nothing here moves on its own. */
  function tell(o) {
    if (fx.whole()) {
      const cam = actors.camera; if (!cam) return; const e = cam.matrixWorld.elements, y = groundY(o.x, o.z) + 4, deep = (e[12] - o.x) * e[8] + (e[13] - y) * e[9] + (e[14] - o.z) * e[10], px = 2 * deep * Math.tan(cam.fov * PI / 360) / innerHeight;      // metres that make one pixel of the page there
      P3.set(e[4], e[5], e[6]); P1.set(o.x, y, o.z).addScaledVector(P3, -BAR.h / 2 * px); P2.copy(P1).addScaledVector(P3, BAR.h * px); const bar = BAR.w / 2 / SOFT * px; if (DAY) stroke(P1, P2, bar + px, INK, 0.8, true); stroke(P1, P2, bar, COLD, 1, true); lane(o, px); return;
    }
    if (!near(o.x, o.z)) return; const dark = seenAt(o.x, o.z) < 0.5;
    for (const p of prints) if (t >= p.at && t - p.at < PRINT.life) { OPT.half = OPT.dir = 0; OPT.over = false; OPT.y = p.y; if (DAY) { OPT.k = 0.75; fx.guides.show(FRAME, p.x, p.z, PRINT.size, PRINT.w * 2.6, INK, OPT); } OPT.k = 1; fx.guides.show(FRAME, p.x, p.z, PRINT.size, PRINT.w, COLD, OPT); }
    if (!dark || !kit.thread) return; const b = kit.big.userData.parts.chest; b.updateWorldMatrix(true, false); const [a, c, d] = kit.thread; P1.copy(a).applyMatrix4(b.matrixWorld); P2.copy(c).applyMatrix4(b.matrixWorld); P3.copy(d).applyMatrix4(b.matrixWorld); stroke(P1, P2, 0.05, COLD); stroke(P3, P2, 0.05, COLD);
  }
  const near = (x, z, k = 1) => abs(x - rig.focus.x) < rig.radius * 1.9 * k + 6 && abs(z - rig.focus.z) < rig.radius * 1.5 * k + 6;
  const quake = (x, z, what) => { const u = actors.units[actors.beasts?.me ?? 0]; if (u) rig.shake = max(rig.shake, jolt(what, hypot(x - u.x, z - u.z))); };
  function kick(x, z, n, v, s) { if (!near(x, z)) return; const y = groundY(x, z); for (let i = 0; i < (dust() ? n : n / 2); i++) { const a = random() * TAU, q = v * (0.4 + random() * 0.6); fx.put(DUST, x + cos(a) * 0.4, y + 0.25, z + sin(a) * 0.4, cos(a) * q, 0.5 + random(), sin(a) * q, 0.8 + random() * 0.5, s * 0.5, s * 2, ...DIRT, 0, 2.4); } }

  /** One body: where it was shown last, where the rules have it now, and how far it has walked, so that its feet do not slide. */
  function track(f, first) { return { born: first ? -99 : t, id: f.id, type: f.type, gate: f.gate, x: f.x, z: f.z, ry: f.ry, ax: f.x, az: f.z, ar: f.ry, bx: f.x, bz: f.z, br: f.ry, t0: t, dur: 0.1, speed: 0, dist: (f.id * 0.37) % 3, state: f.state, since: t, hp: 1, seen: 0, seed: (f.id * 0.6180339) % 1, side: f.id & 1 ? 1 : -1, G: null, off: 0, foot: 0, hurt: -9 }; }
  function sync(s) {
    if (s.tick === latest) return; if (s.tick < latest) clear(); const first = latest < 0; latest = s.tick;
    for (const f of s.foes) {
      if (!isBeast(f)) continue; let o = foes.get(f.id); if (!o && done) continue; if (!o) foes.set(f.id, o = track(f, first)); o.seen = latest; const hp = f.hp / f.maxHp; if (hp < o.hp - 0.004) o.hurt = t; o.hp = hp; if (f.state !== o.state) { o.state = f.state; o.since = t; o.hit = false; }
      if (f.x === o.bx && f.z === o.bz && f.ry === o.br && f.type === 'dog') continue;       // over a network a dog is told of every other step
      const far = hypot(f.x - o.x, f.z - o.z) > 14; o.ax = far ? f.x : o.x; o.az = far ? f.z : o.z; o.ar = o.ry; o.bx = f.x; o.bz = f.z; o.br = f.ry; o.dur = clamp(t - o.t0, 0.09, 0.24); o.t0 = t;
    }
    for (const [id, o] of foes) if (o.seen !== latest) { foes.delete(id); fall(o, ends.get(id)); ends.delete(id); }
  }
  /** Bullets lay a beast down on its side where it ran; an explosion throws it. */
  function fall(o, e) {
    o.dieT = t; o.v = null; if (o.type !== 'siege' && e && THROWS.has(e.w)) {
      let dx = o.x - (e.sx ?? o.x), dz = o.z - (e.sz ?? o.z), l = hypot(dx, dz); if (l < 0.3) { l = 1; dx = sin(o.seed * TAU); dz = cos(o.seed * TAU); } const k = (o.type === 'dog' ? 1 : 0.42) * (0.75 + random() * 0.5); o.v = [dx / l * 8 * k, 8.5 * k, dz / l * 8 * k]; o.spin = (random() - 0.5) * 9 * k; o.y = 0;
    } else o.slide = min(o.speed, 5);
    if (o.type === 'siege') { quake(o.x, o.z, 'siegeFall'); audio.roar?.(); } fallen.push(o); if (fallen.length > 60) fallen.shift();
  }
  function event(e, s) {
    if (e.t === 'blast') { from = { x: e.x, z: e.z, t }; return false; }
    if (e.t === 'foeDie' && FOES[e.type]?.beast) { const p = s.players[e.slot], b = from && t - from.t < 0.4 && hypot(from.x - e.x, from.z - e.z) < 14 ? from : p; ends.set(e.id, { w: e.w, sx: b?.x, sz: b?.z }); return true; }
    if (e.t === 'charge') { charges.push({ ...e, at: t }); return true; } return false;
  }
  const sink = (o, end) => { const s = t - o.dieT - end + 2; return s > 0 ? -s * 0.7 : 0; };

  function update(dt, now) {
    t = now; if (showing) return; if (!foes.size && !fallen.length) { if (kit) { kit.pack.mesh.visible = kit.herd.mesh.visible = false; kit.big.removeFromParent(); } V.boss = null; return; } build(); V.boss = null; let n = 0, m = 0, giant = null; const { pack, herd, step } = kit;
    for (const o of foes.values()) {
      const u = clamp((t - o.t0) / o.dur, 0, 1.2), x = o.ax + (o.bx - o.ax) * u, z = o.az + (o.bz - o.az) * u, d = hypot(x - o.x, z - o.z); o.x = x; o.z = z; o.ry = o.ar + wrap(o.br - o.ar) * min(1, u); o.speed += ((dt > 0 ? d / dt : 0) - o.speed) * (1 - exp(-dt * 9)); const s = t - o.since;
      if (o.type === 'siege') { giant = o; continue; } if (!near(x, z)) { o.dist += d; o.G = null; continue; } o.G = SHOWN; const y = groundY(x, z) + emerge(o.type, t - o.born);
      if (o.type === 'dog') {
        if (n >= DOGS) continue; const gait = o.speed > 2.9 ? 'run' : 'trot'; o.dist += d / step[gait]; const row = o.state === 'pounce' && s < 0.9 ? rowOf('pounce', s) : o.speed < 0.35 ? rowOf('stand', t + o.seed * 5) : rowOf(gait, o.dist * CLIP[gait].dur); pack.set(n++, x, y, z, o.ry, row, o.seed > 0.66 ? 1 : 0, o.seed, 0.92 + o.seed * 0.2);
      } else {
        if (m >= HEADS) continue; const run = o.state === 'charge'; o.dist += d / step[run ? 'charge' : 'walk']; const row = o.state === 'paw' || o.state === 'halt' ? rowOf(o.state, s, HERD_CLIP) : o.speed < 0.3 && !run ? rowOf('stand', t + o.seed * 7, HERD_CLIP) : rowOf(run ? 'charge' : 'walk', o.dist, HERD_CLIP); herd.set(m++, x, y, z, o.ry, row, 0, o.seed, 0.95 + o.seed * 0.12);
        if (run && (o.foot -= dt) < 0) { o.foot = 0.07; kick(x - sin(o.ry) * 1.5, z - cos(o.ry) * 1.5, 2, 2.4, 1.1); } if (o.state === 'paw' && (o.foot -= dt) < 0) { o.foot = 0.16; const y1 = y + 0.2; if (near(x, z)) fx.put(DUST, x + sin(o.ry) * 0.9, y1, z + cos(o.ry) * 0.9, -sin(o.ry) * 5, 1.6, -cos(o.ry) * 5, 0.7, 0.35, 1.2, ...DIRT, -4, 2); }
        if (o.state === 'halt' && !o.hit) { o.hit = true; kick(x + sin(o.ry), z + cos(o.ry), 12, 6, 1.6); quake(x, z, 'beastHalt'); }
        if (o.state === 'paw') line(o, s);
      }
    }
    for (let k = fallen.length - 1; k >= 0; k--) {
      const o = fallen[k], s = t - o.dieT; if (o.type === 'siege') { giant ??= o; if (o !== giant) fallen.splice(k, 1); continue; } const end = FALLEN[o.type]; if (s > end) { fallen.splice(k, 1); continue; }
      if (o.v) { o.v[1] -= 22 * dt; const x = o.x + o.v[0] * dt, z = o.z + o.v[2] * dt, c = L.cellOf(x, z); if (c >= 0 && !L.grid.solid[c]) { o.x = x; o.z = z; } o.y += o.v[1] * dt; o.ry += o.spin * dt; if (o.y <= 0) { o.y = 0; o.v = null; kick(o.x, o.z, o.type === 'dog' ? 2 : 7, 2.5, o.type === 'dog' ? 0.6 : 1.2); } } else if (o.slide > 0.1) { const v = o.slide * exp(-s * 5) * dt; o.x += sin(o.ry) * v; o.z += cos(o.ry) * v; }
      if (!near(o.x, o.z)) continue; const y = groundY(o.x, o.z) + (o.y ?? 0) + sink(o, end), dog = o.type === 'dog'; if (dog ? n >= DOGS : m >= HEADS) continue; const row = rowOf(o.side > 0 ? 'dieL' : 'dieR', o.v ? min(s, 0.45) : s + (o.spin ? 0.4 : 0), dog ? CLIP : HERD_CLIP);
      if (dog) pack.set(n++, o.x, y, o.z, o.ry, row, o.seed > 0.66 ? 1 : 0, o.seed, 0.92 + o.seed * 0.2); else herd.set(m++, o.x, y, o.z, o.ry, row, 0, o.seed, 0.95 + o.seed * 0.12);
    }
    pack.count(n); pack.mesh.visible = n > 0; herd.count(m); herd.mesh.visible = m > 0; if (giant) { giantAt(giant, dt); if (giant.dieT === undefined) tell(giant); } else kit.big.removeFromParent();
    for (let k = charges.length - 1; k >= 0; k--) if (t - charges[k].at > charges[k].ft + 0.3) charges.splice(k, 1);
  }
  /** Where it is about to run: a red line that shoots out along the road while it scrapes. Only as far as it means to go. */
  function line(o, s) { let r = 30, b = 1e9; for (const c of charges) { const d = hypot(c.x - o.x, c.z - o.z); if (d < b && d < 16) { b = d; r = c.r; } } const k = clamp(s / 0.7, 0, 1), beat = 0.65 + 0.35 * sin(s * (5 + s * 5)); fx.guides.show(LINE, o.x + sin(o.ry) * 1.8, o.z + cos(o.ry) * 1.8, r * k, 0.24, WARN, { dir: o.ry, k: beat, half: 2.4, y: 0.16 + groundY(o.x, o.z) }); }
  function giantAt(o, dt) {
    const G = kit.big, dead = o.dieT !== undefined, s = t - (dead ? o.dieT : o.since); if (!G.parent) actors.root.add(G); if (!dead) V.boss = o; o.G = G; G.position.set(o.x, groundY(o.x, o.z) + (dead ? 0 : emerge(o.type, t - o.born)), o.z); G.rotation.y = o.ry; const pose = G.userData.pose; if (!dead && o.state === 'ram') { const b = LUNGE(s); G.position.x += sin(o.ry) * b; G.position.z += cos(o.ry) * b; }
    if (dead) { pose(min(s, 3.4), 'die', { side: 1 }); if (s > 2 && !o.down) { o.down = true; quake(o.x, o.z, 'siegeDown'); audio.crash?.(0, 0); for (let i = 0; i < 3; i++) kick(o.x + cos(o.ry) * (i - 1) * 3, o.z - sin(o.ry) * (i - 1) * 3, 16, 9, 3); if (near(o.x, o.z)) fx.put(SHOCK, o.x, 0.4, o.z, 0, 0, 0, 0.8, 2, 14, 0.4, 0.37, 0.34); } return; }
    const flinch = max(0, 1 - (t - o.hurt) / 0.25) * 0.4, run = o.state === 'charge', kind = o.state === 'rage' ? 'rage' : o.state === 'ram' ? 'ram' : o.state === 'hit' ? 'rage' : null;
    if (kind) { pose(o.state === 'hit' ? 0.8 + s : s, kind, { flinch, side: o.side }); if (o.state === 'ram' && s > 0.84 && !o.hit) { o.hit = true; const x = o.x + sin(o.ry) * 5.5, z = o.z + cos(o.ry) * 5.5; kick(x, z, 12, 9, 2); quake(o.x, o.z, 'siegeRam'); for (let i = 0; i < 3; i++) fx.put(SMOKE, x, 1.5 + i, z, (random() - 0.5) * 6, 2, (random() - 0.5) * 6, 1.4, 1.2, 3.4, ...DIRT.map(v => v * 0.8), 0, 1.2); } if (o.state === 'rage' && !o.cried) { o.cried = true; audio.roar?.(); } return; }
    o.cried = false; const v = o.speed * dt / kit.step[run ? 'bigCharge' : 'bigWalk'], was = floor(o.dist * 4); o.dist += v; if (o.speed < 0.25) { pose(t, 'stand', { flinch }); return; } pose(t, run ? 'charge' : 'walk', { phase: o.dist, flinch });
    if (floor(o.dist * 4) !== was) { const k = floor(o.dist * 4) & 1 ? 1 : -1, x = o.x + cos(o.ry) * k * 1.5 + sin(o.ry) * 1.8, z = o.z - sin(o.ry) * k * 1.5 + cos(o.ry) * 1.8, u = actors.units[V.me]; quake(o.x, o.z, run ? 'siegeRun' : 'siegeStep'); if (u) audio.bossStep?.(hypot(u.x - o.x, u.z - o.z), 0); kick(x, z, run ? 8 : 5, run ? 6 : 4, run ? 1.6 : 1.1); const p = prints[print ^= 1]; p.x = x; p.z = z; p.y = groundY(x, z) + 0.12; p.at = t; }       // a foot comes down four times in a round
    actors.props?.hit(o.x, o.z, FOES.siege.r, t, sin(o.ry), cos(o.ry));                                  // lamps and trees along its road
  }
  const clear = () => { done = false; foes.clear(); fallen.length = 0; ends.clear(); charges.length = 0; latest = -1; V.boss = null; prints[0].at = prints[1].at = -9; };
  let showing = false; const SHOWN = { parent: true };                                       // the interface asks a foe for its model to learn whether it is in the picture
  const V = {
    foes, event, update, clear, build,
    /** Daybreak: whatever still runs goes down where it is. */
    over() { for (const o of foes.values()) if (o.type !== 'siege') { fall(o, null); o.dieT = t + random() * 2.5; } for (const [id, o] of foes) if (o.type !== 'siege') foes.delete(id); done = true; },
    boss: null, me: 0, get tris() { return kit?.tris; },
    /** The state without the beasts, for actors.js. */
    split(s, me) { V.me = me; sync(s); if (!s.foes.some(isBeast)) return s; thin = Object.create(s, { foes: { value: s.foes.filter(f => !isBeast(f)), configurable: true } }); return thin; },
    /** Before the match: one of each in the picture, so that no shader is built in the middle of a fight. Returns what takes them away again. */
    show(at) { showing = true; build(); const { pack, herd, big } = kit; pack.set(0, at.x + 3, 0, at.z, 0, 0); herd.set(0, at.x - 3, 0, at.z, 0, 0); pack.count(1); herd.count(1); pack.mesh.visible = herd.mesh.visible = true; big.position.set(at.x, 0, at.z - 6); big.userData.pose(0, 'stand'); actors.root.add(big); return () => { showing = false; pack.mesh.visible = herd.mesh.visible = false; big.removeFromParent(); }; },
  };
  return V;
}
