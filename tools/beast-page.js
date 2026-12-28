// 变异兽的预览页（只给 tools/beast-shots.mjs 用）：和游戏打成一个包，所以材质、灯、街区、丧尸都是游戏里真的那一套。
// beast-shots.mjs 打包时在 main.js 末尾接一行，把场景交到 window.__H；这里往场景里摆兽、摆机位、出排版图。
import * as THREE from 'three';
import '../src/game/main.js';
import { stamp, MAT } from '../src/game/kit.js';
import { proto } from '../src/art/baked.js';
import { M, SEEN } from '../src/game/look.js';
import { DAY } from '../src/game/day.js';
import * as X from '../src/game/models.js';
import { resolve } from '../src/art/tokens.js';
import { beast, createPack, createHerd, rowOf, CLIP, HERD_CLIP } from '../src/art/make/beast-pack.js';
import pSh from '../assets/params/foe.packsh.json'; import pTk from '../assets/params/foe.packtk.json';

const BIG = ['buffalo', 'boar', 'elephant', 'bear'], O = new THREE.Vector3(0, 600, 0), packs = {}, herds = {}, big = {}, rad = d => d * Math.PI / 180, HALF = new URLSearchParams(location.search).get('half') === '1';
const pack = city => packs[city] ??= (() => { const p = createPack(resolve(city === 'tokyo' ? pTk : pSh), city, { base: M.horde, seen: SEEN, night: !DAY, max: 96, half: HALF }); window.__H.scene.add(p.mesh); return p; })();
const herd = kind => herds[kind] ??= (() => { const h = createHerd(stamp(proto('foe.' + kind)), { brute: MAT.brute, max: 16, half: HALF }); window.__H.scene.add(h.mesh); return h; })();
const herdRow = (state, t, o = {}) => state === 'die' ? rowOf(o.side < 0 ? 'dieR' : 'dieL', t, HERD_CLIP) : state === 'walk' || state === 'charge' ? rowOf(state, o.phase ?? t, HERD_CLIP) : rowOf(state, t, HERD_CLIP);
/** 名字 → 是什么。犬：packsh0 野狗、packsh1 貉、packtk0 野犬、packtk1 狐。 */
const dogOf = k => /^pack(sh|tk)([01])$/.exec(k), LABEL = { packsh0: '野狗（上海）', packsh1: '貉（上海）', packtk0: '野犬（东京）', packtk1: '狐（东京）', buffalo: '水牛（上海）', boar: '野猪（东京）', elephant: '象（上海）', bear: '棕熊（东京）' };
const dogRow = (state, t, o = {}) => state === 'die' ? rowOf(o.side < 0 ? 'dieR' : 'dieL', t) : CLIP[state].loop && state !== 'stand' ? rowOf(state, (o.phase ?? t / CLIP[state].dur) * CLIP[state].dur) : rowOf(state, t);
function bigOne(kind) { const G = beast(stamp(proto('foe.' + kind)), MAT.brute); G.traverse(m => { if (m.isMesh) m.frustumCulled = false; }); return G; }
const tris = k => { const d = dogOf(k); return d ? pack(d[1] === 'tk' ? 'tokyo' : 'shanghai').tris[+d[2]] : (big[k] ??= bigOne(k)).userData.tris; };
/** 把一只摆出来。返回拿掉它的函数。 */
function put(kind, x, y, z, heading, state, t, o = {}, slot = 0, noShadow = false) {
  const d = dogOf(kind); if (d) { const p = pack(d[1] === 'tk' ? 'tokyo' : 'shanghai'); p.set(slot, x, y, z, heading, dogRow(state, t, o), +d[2], o.seed ?? slot * .137 + 2.71); p.shade.visible = !noShadow; return p; }
  if (o.herd) { const h = herd(kind); h.set(slot, x, y, z, heading, herdRow(state, t, o), 0, slot * .37 + .11); h.shade.visible = !noShadow; return h; }      // the batched version of a charger
  const G = o.fresh ? bigOne(kind) : big[kind] ??= bigOne(kind); if (o.fresh) spare.push(G); G.position.set(x, y, z); G.rotation.y = heading; G.userData.pose(t, state, o); if (G.userData.fx) G.userData.fx.visible = !noShadow; window.__H.scene.add(G); return G;
}
const spare = [], clear = () => { for (const G of spare.splice(0)) G.removeFromParent(); for (const p of [...Object.values(packs), ...Object.values(herds)]) p.count(0); for (const k in big) big[k].removeFromParent(); };

/** 棚拍排版图。cells: [{ kind, state, t, o, yaw, pitch（度）, size（画面高度对应几米）, mid（看多高）, label }]；black: 纯黑剪影放灰底。返回 PNG 的 data URL。 */
async function sheet({ cells, cols, cw = 480, ch = 360, title = '', black = false, bg = '#23272c', head = 34 }) {
  const { scene, stage, renderer, hemi, moon, look } = window.__H, cam = new THREE.PerspectiveCamera(8, cw / ch, 1, 4000), pass = stage.composer.passes[0], keep = [scene.background, hemi.intensity, moon.intensity, scene.fog.density, look.vg.value, moon.position.clone(), hemi.color.clone()];
  { const u = window.__H.actors.me; O.set(u.x, 600, u.z); } cam.layers.enable(1); pass.camera = cam; scene.background = new THREE.Color(black ? '#8a8f94' : bg); hemi.intensity = DAY ? 2.3 : 5; moon.intensity = DAY ? 4.2 : 9; scene.fog.density = 0; look.vg.value = 0; moon.position.set(-120, 830, 160); if (DAY) hemi.color.set('#cdbfa6');
  const rows = Math.ceil(cells.length / cols), out = document.createElement('canvas'), g = out.getContext('2d'), tmp = document.createElement('canvas'), tg = tmp.getContext('2d', { willReadFrequently: true }); out.width = cols * cw; out.height = rows * ch + (title ? head : 0); tmp.width = cw; tmp.height = ch;
  g.fillStyle = black ? '#8a8f94' : '#14171a'; g.fillRect(0, 0, out.width, out.height); g.font = '20px "Microsoft YaHei UI", sans-serif'; g.fillStyle = black ? '#1a1c1e' : '#e9e2d0'; if (title) g.fillText(title, 12, 24);
  for (const [i, c] of cells.entries()) {
    clear(); if (c.kind) { const many = c.many ?? [c]; many.forEach((q, j) => { const p = put(q.kind ?? c.kind, O.x + (q.x ?? 0), O.y, O.z + (q.z ?? 0), q.heading ?? 0, q.state ?? 'stand', q.t ?? 0, { ...(q.o ?? {}), fresh: j > 0 }, j, black); p.count?.(many.length); });
      const d = c.size / (2 * Math.tan(rad(4))) , yaw = rad(c.yaw ?? 90), pitch = rad(c.pitch ?? 0), y = O.y + (c.mid ?? c.size * .3); cam.position.set(O.x + Math.sin(yaw) * Math.cos(pitch) * d, y + Math.sin(pitch) * d, O.z + Math.cos(yaw) * Math.cos(pitch) * d); cam.lookAt(O.x, y, O.z); cam.near = Math.max(1, d - 60); cam.far = d + 60; cam.updateProjectionMatrix();
      stage.render(); const W = renderer.domElement.width, Hh = renderer.domElement.height, sw = Math.min(W, Hh * cw / ch), sh = sw * ch / cw; tg.drawImage(renderer.domElement, (W - sw) / 2, (Hh - sh) / 2, sw, sh, 0, 0, cw, ch);
      if (black) { const im = tg.getImageData(0, 0, cw, ch), q = im.data; clear(); stage.render(); tg.drawImage(renderer.domElement, (W - sw) / 2, (Hh - sh) / 2, sw, sh, 0, 0, cw, ch); const b = tg.getImageData(0, 0, cw, ch).data;      /* the same frame without the animal: what differs is the animal (the picture has a vignette, so one background colour will not do) */
        for (let k = 0; k < q.length; k += 4) { const diff = Math.abs(q[k] - b[k]) + Math.abs(q[k + 1] - b[k + 1]) + Math.abs(q[k + 2] - b[k + 2]); if (diff > 26) q[k] = q[k + 1] = q[k + 2] = 8; else { q[k] = 138; q[k + 1] = 143; q[k + 2] = 148; } } tg.putImageData(im, 0, 0); }
      const x0 = (i % cols) * cw, y0 = Math.floor(i / cols) * ch + (title ? head : 0); g.drawImage(tmp, x0, y0); }
    if (c.label) { const x0 = (i % cols) * cw, y0 = Math.floor(i / cols) * ch + (title ? head : 0); g.font = '15px "Microsoft YaHei UI", sans-serif'; g.fillStyle = black ? '#1a1c1e' : '#cfc8b6'; c.label.split('\n').forEach((l, j) => g.fillText(l, x0 + 10, y0 + 20 + j * 19)); }
    if (i % 6 === 5) await new Promise(r => setTimeout(r, 0));
  }
  clear(); pass.camera = window.__H.camera; [scene.background, hemi.intensity, moon.intensity, scene.fog.density, look.vg.value] = keep; moon.position.copy(keep[5]); hemi.color.copy(keep[6]); return out.toDataURL('image/png');
}
/** 游戏里的合影：以 (ax, az) 为准，朝 heading 排一线冲阵兽、一群犬、一头攻城兽，旁边一个巨汉。city: 'shanghai' | 'tokyo'。t 是动作时间。 */
const extra = [];
function muster({ ax, az, city = 'shanghai', t = .4, dir = [0, 1], spread = 1, dogs = 16, line: nl = 6 }) {
  clear(); for (const o of extra.splice(0)) o.removeFromParent(); const { scene, groundY } = window.__H, tk = city === 'tokyo', [dx, dz] = dir, hx = Math.atan2(dx, dz), R = (f, s) => [ax + dx * f - dz * s, az + dz * f + dx * s], Y = (x, z) => groundY(x, z);
  const siege = tk ? 'bear' : 'elephant', line = tk ? 'boar' : 'buffalo'; let [x, z] = R(-41, 0); put(siege, x, Y(x, z), z, hx, 'walk', t, { phase: .3 });
  const h = herd(line); for (let i = 0; i < nl; i++) { [x, z] = R(-28 + (i % 2) * .9, (i - (nl - 1) / 2) * 2.5 * spread); const st = i < 2 ? 'paw' : i < 4 ? 'charge' : i < 5 ? 'halt' : i === 6 ? 'die' : 'walk'; h.set(i, x, Y(x, z), z, hx, herdRow(st, st === 'paw' ? 1.3 + i * .25 : 1.2 + i * .37, { phase: t + i * .21 }), 0, i * .37 + .11); } h.count(nl);      // the whole line is one batch: two draws
  const p = pack(city), n = dogs; let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { [x, z] = R(-20 + rnd() * 13, (rnd() - .5) * (n > 30 ? 20 : 12) * spread); const h = hx + (rnd() - .5) * .5, k = i % 3 === 2 ? 1 : 0, st = i === 3 ? 'pounce' : i === 7 ? 'die' : i % 4 === 1 ? 'run' : 'trot'; p.set(i, x, Y(x, z), z, h, dogRow(st, st === 'pounce' ? .42 : st === 'die' ? .9 : 0, { phase: rnd() }), k, rnd()); } p.count(n);
  [x, z] = R(-4, 5 * spread); const b = X.brute(); b.position.set(x, Y(x, z), z); b.rotation.y = hx; b.userData.pose(t, 'walk'); scene.add(b); extra.push(b);
  return { tris: { [siege]: tris(siege), [line]: tris(line), dogs: p.tris } };
}
window.__B = { sheet, muster, clear, tris, LABEL, BIG, packs, herds, info: () => ({ day: DAY, half: HALF, tris: Object.fromEntries(Object.keys(LABEL).map(k => [k, tris(k)])), rows: pack('shanghai').rows, bones: pack('shanghai').bones, ms: { packsh: pack('shanghai').ms, packtk: pack('tokyo').ms, buffalo: herd('buffalo').ms, boar: herd('boar').ms }, herd: { rows: herd('boar').rows, bones: herd('boar').bones } }) };
