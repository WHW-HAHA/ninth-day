// node tools/sight-check.mjs [光源,...] — 「有光才有视野」（GDD C.28）：每一种光，画出来照到的地面和规则算「看得见」的地面差多少米。PAGE=lab.html 的位置；MAP=1 另存一张对照图到 .tmp。
// 「画面照到」= 这种光给地面的亮度不低于夜空给地面的亮度（光让地面至少亮一倍）。地面每米取一点；只算画面少照的（规则看得见、画面不亮）和多照的（画面亮、规则看不见），量它到最近的对得上的地方有多远。规则按 4 米一格，所以 2 米以内是取整。
import { mkdirSync, writeFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path'; import { launch } from './weapon-lib.mjs';
const only = process.argv[2]?.split(','), PAGE = pathToFileURL(resolve(process.env.PAGE ?? 'E:/last-street/docs/play/lab.html')).href, OUT = 'E:/last-street/.tmp/c077/maps'; mkdirSync(OUT, { recursive: true });
const side = [70, -100], N = Math.PI, dark = { dark: true }, box = (x, z, r) => [x - r, x + r, z - r, z + r];
/** use: 哪一层光。at/aim: 站哪、指哪。box: 量哪一块。only: 只算规则里这一种来源的格子（别的来源会混进来时用）。 */
const CASES = {
  路灯: { use: 'bake', at: [300, 300], box: [-150, 150, -165, 0], only: 'lamps' },
  关口探照灯: { use: 'bake', at: [300, 300], set: { ...dark, gate: 'shut' }, box: [-45, 45, -302, -165], only: 'gate' },
  关口探照灯外75米内: { use: 'bake', at: [300, 300], set: { ...dark, gate: 'shut' }, box: [-26, 26, -258, -165], only: 'gate' },
  灯塔广场: { use: 'bake', at: [300, 300], set: dark, box: 'tower', only: 'plaza' },
  灯塔光柱: { use: 'beam', at: [300, 300], set: dark, box: 'all', only: 'beams', skip: 46 },
  补给点: { use: 'bake', at: [300, 300], box: ['depot', 6], only: 'depots' },
  手电: { use: 'dyn', at: side, set: dark, box: box(70, -110, 55) }, 手电跑步: { use: 'dyn', at: side, set: dark, box: box(70, -110, 55), run: true },
  队友的步兵: { use: 'dyn', at: side, set: dark, box: box(78, -110, 50), mate: 'wick' }, 无人机放技能: { use: 'dyn', at: side, set: dark, box: box(70, -100, 45), gat: true },
  停下来差一点角度: { use: 'dyn', at: side, set: dark, box: box(70, -110, 55), turn: 0.28 },
  坦克车灯: { use: 'dyn', at: side, set: { ...dark, kind: 'anvil' }, box: box(70, -110, 60) }, 火箭车车灯: { use: 'dyn', at: side, set: { ...dark, kind: 'rain' }, box: box(70, -110, 60) },
  直升机探照灯: { use: 'dyn', at: side, set: { ...dark, kind: 'owl' }, box: box(70, -115, 60) }, 队友的坦克: { use: 'dyn', at: side, set: dark, box: box(78, -110, 50), mate: 'anvil' }, 队友的直升机: { use: 'dyn', at: side, set: dark, box: box(78, -115, 50), mate: 'owl' },
};
const { browser, open } = await launch(), p = await open(PAGE, 'go=1&kind=wick&slot=3&seed=3&time=night&tier=high', { w: 1600, h: 900 }); await p.waitForFunction(() => window.__lab?.ready);
await p.evaluate(() => {
  window.OLD = !__sight.view.units;__hold(true); const G = window.G = __lab, S = window.S = G.S, h2f = h => { const s = h >> 15 ? -1 : 1, e = h >> 10 & 31, f = h & 1023; return s * (e ? 2 ** (e - 15) * (1 + f / 1024) : f / 1024 * 2 ** -14); }, lum = (r, g, b) => r * 0.4 + g * 0.5 + b * 0.1;
  window.measure = ({ use, box: b, only, skip }) => {
    const { G: U, vol, fx, renderer, L } = __sight.parts(), v = __sight.view, T = L.TOWER, src = use.split('+'), sight = v.sight, M = sight.map, set = list => { const a = new Uint8Array(25600); for (const c of list) a[c] = 1; return a; }, turn = a => ((Math.round(a / (Math.PI * 2) * 720) % 720) + 720) % 720, alone = () => { const s = S.state, s0 = { zones: s.zones.map(() => ({ dark: true })), gates: s.gates.map(() => ({ broken: true })), tower: { hp: 0, beams: [] } }; return new sight.constructor(L).update(s0, v.units).seen; }, fixed = !only ? alone() : only === 'lamps' ? set(M.zones.flat()) : only === 'gate' ? set(M.gates[1]) : only === 'plaza' ? set(M.plaza) : only === 'beams' ? set((S.state.tower.beams.flatMap(b => Array.from({ length: 41 }, (_, i) => M.ring[(turn(b.a) + i - 20 + 720) % 720]).flat()))) : set(M.zones[L.depots[b[1]].zone].filter(c => Math.hypot(L.cellX(c) - L.depots[b[1]].x, L.cellZ(c) - L.depots[b[1]].z) < 12));
    const tl = U.tLamp.value.image, uv = (x, z) => [(x + 264) / 2 - 0.5, (z + 264) / 2 - 0.5], bil = (get, x, z, W, H) => { const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, c = (a, b) => get(Math.max(0, Math.min(W - 1, a)), Math.max(0, Math.min(H - 1, b))); return (c(i, j) * (1 - f) + c(i + 1, j) * f) * (1 - g) + (c(i, j + 1) * (1 - f) + c(i + 1, j + 1) * f) * g; };
    const V = vol.tVC.value.image, base = (x, z) => { if (Math.abs(x) > 264 || Math.abs(z) > 264) return 0; const [i, j] = uv(x, z), on = bil((a, b) => tl.data[(b * tl.width + a) * 4] / 127.5, i, j, 264, 264); return on * bil((a, b) => { const o = (b * V.width * V.height + a) * 4; return lum(h2f(V.data[o]), h2f(V.data[o + 1]), h2f(V.data[o + 2])); }, i, j, 264, 264); }, mood = (x, z) => { const [i, j] = uv(x, z); return 0.1 * (0.62 + 0.93 * Math.min(1, bil((a, b) => tl.data[(b * tl.width + a) * 4 + 1] / 127.5, i, j, 264, 264))); };
    const rt = fx.dyn, W = rt.width, buf = new Uint16Array(W * W * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, W, buf); const dyn = (x, z) => bil((a, b) => { const o = (b * W + a) * 4; return lum(h2f(buf[o]), h2f(buf[o + 1]), h2f(buf[o + 2])); }, (x + 264) / 528 * W - 0.5, (z + 264) / 528 * W - 0.5, W, W);
    const q = U.uBeam.value, k = U.uBeamK.value, st = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, ray = (dx, dz, s, c) => { const al = dx * s + dz * c; if (al <= 0) return 0; const ac = (dx * c - dz * s) / (window.OLD ? 4 + al * 0.155 : 2.6 + al * 0.15); return Math.exp(-2.2 * ac * ac) * st(8, 46, al) * (1 - (window.OLD ? st(150, 262, al) : st(196, 290, al))); }, beam = (x, z) => 0.47 * Math.PI * (k.x * ray(x - T.x, z - T.z, q.x, q.y) + k.y * ray(x - T.x, z - T.z, q.z, q.w));
    if (b === 'tower') b = [T.x - 80, T.x + 80, T.z - 80, T.z + 80]; if (b[0] === 'depot') b = [L.depots[b[1]].x - 15, L.depots[b[1]].x + 15, L.depots[b[1]].z - 15, L.depots[b[1]].z + 15]; if (b === 'all') b = [-300, 300, -300, 300];
    const w = b[1] - b[0], h = b[3] - b[2], lit = new Uint8Array(w * h), seen = new Uint8Array(w * h), use1 = new Uint8Array(w * h), map = fixed ?? sight.seen;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = b[0] + i + 0.5, z = b[2] + j + 0.5, c = L.cellOf(x, z), o = j * w + i; if (c < 0 || L.grid.solid[c] || Math.hypot(x - T.x, z - T.z) < (skip ?? 0)) continue; use1[o] = 1; seen[o] = map[c]; const e = (src.includes('bake') ? base(x, z) : 0) + (src.includes('dyn') ? dyn(x, z) : 0) + (src.includes('beam') ? beam(x, z) : 0); lit[o] = e >= mood(x, z) ? 1 : 0; }
    const far = (A, B) => { const d = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const o = j * w + i; if (!use1[o] || !A[o] || B[o]) continue; let m = 40; for (let r = 1; r < m; r++) for (let t = -r; t <= r; t++) for (const [a, e] of [[t, -r], [t, r], [-r, t], [r, t]]) { const X = i + a, Y = j + e; if (X >= 0 && Y >= 0 && X < w && Y < h && B[Y * w + X] && use1[Y * w + X]) m = Math.min(m, Math.hypot(a, e)); } d.push(m); } d.sort((a, b) => a - b); const s = seen.reduce((n, v, o) => n + v * use1[o], 0) || 1; return { share: +(d.length / s * 100).toFixed(1), p90: +(d[Math.floor(d.length * 0.9)] ?? 0).toFixed(1), max: +(d.at(-1) ?? 0).toFixed(1), beyond: +(d.filter(v => v > 4.5).length / s * 100).toFixed(1) }; };
    return { less: far(seen, lit), more: far(lit, seen), w, h, pic: Array.from(lit, (v, o) => (use1[o] ? 1 + v + 2 * seen[o] : 0)) };
  };
});
for (const [name, s] of Object.entries(CASES)) {
  if (only && !only.includes(name)) continue;
  await p.evaluate(s => { Object.assign(G.set, { n: 0, refill: false, god: true, ammo: true, cd: true, safe: true, mates: s.mate ? [s.mate] : [], order: 'stay', gate: 'open', kind: 'wick', dark: false, ...s.set }); G.keep(); G.kind(G.set.kind); G.go('road'); G.clear(); [G.p.x, G.p.z] = s.at; G.recall(); window.still = () => { [G.p.x, G.p.z] = s.mate ? [0, -100] : s.at; if (s.mate) for (const q of G.mates) { [q.x, q.z] = s.at; q.aim = Math.PI; q.aimR = 30; } if (s.gat) G.p.gat = 3; }; }, s);
  const a = N + (s.turn ?? 0), mouse = d => p.mouse.move(800 + Math.sin(d) * 300, 450 + Math.cos(d) * 260), go = sec => p.evaluate(n => { for (let i = 0; i < n; i++) { still(); __step(1 / 60, 1, i === n - 1); } }, sec * 60);
  await mouse(N); if (s.run) { await p.keyboard.down('ShiftLeft'); await p.keyboard.down('KeyW'); } await go(4); if (s.turn) { await mouse(a); await go(4); }
  const r = await p.evaluate(s => { return measure(s); }, s); console.log(name.padEnd(10, '　'), '少照', JSON.stringify(r.less), '多照', JSON.stringify(r.more)); if (s.run) { await p.keyboard.up('ShiftLeft'); await p.keyboard.up('KeyW'); } if (process.env.MAP) writeFileSync(`${OUT}/${name}.json`, JSON.stringify(r));
}
if (p.errors.length) console.log(p.errors.slice(0, 3)); await browser.close();
