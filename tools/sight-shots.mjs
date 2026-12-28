// node tools/sight-shots.mjs <名字前缀> [场景,...] — 「黑暗里的丧尸隐进黑里」（C.28b）的图。PAGE=别的目录/lab.html 换一个版本拍同一时刻；OUT=目录；BAND=1 打开「显示看得见的范围」。
// 每个场景都停住时钟、按固定步数走，所以两个版本拍到的是同一时刻。
import { mkdirSync } from 'node:fs'; import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path'; import { launch } from './weapon-lib.mjs';
const [tag = 'v0', only] = process.argv.slice(2), OUT = process.env.OUT ?? 'E:/last-street/.tmp/c077/shots', PAGE = pathToFileURL(resolve(process.env.PAGE ?? 'E:/last-street/docs/play/lab.html')).href; mkdirSync(OUT, { recursive: true });
/** mass: 一块地方放丧尸（中心 x, z，半宽，长，每格几只）；set: 面板上的设定；at: 站在哪；aim: 往哪指（角度，0 = 南，π = 北）；run: 先走几秒；zoom: 镜头倍数；then: 拍之前在页面里做的事；clip: 只留哪一块。 */
export const SCENES = {
  side: { set: { n: 900, dark: true, far: 25, from: 'round', still: true }, at: [70, -100], aim: Math.PI, run: 3 },
  road: { set: { n: 2400, far: 20, from: 'round', still: true }, at: [0, -150], aim: Math.PI, run: 3 },
  alley: { set: { n: 3000, far: 14, from: 'round', still: true }, at: [70, -100], aim: Math.PI / 2, run: 3 },
  day: { time: 'day', set: { n: 1500, dark: true, far: 14, from: 'round', still: true }, at: [70, -100], aim: Math.PI, run: 5 },
  dayroad: { time: 'day', set: { n: 1500, far: 20, from: 'round', still: true }, at: [0, -150], aim: Math.PI, run: 5 },
  pad: { w: 1133, h: 744, dpr: 2, touch: true, q: '&tier=pad', set: { n: 1200, dark: true, far: 14, from: 'round', still: true }, at: [70, -100], aim: Math.PI, run: 3 },
  brute: { set: { n: 900, dark: true, far: 14, from: 'round', still: true }, at: [70, -100], aim: 0, run: 3, zoom: 0.35, foes: [['brute', -3, -14], ['brute', 4, -18], ['brute', 0, -23], ['brute', 1, 16]] },
  brutefar: { set: { n: 1200, dark: true, far: 14, from: 'round', still: true }, at: [70, -100], aim: 0, run: 3, foes: [['brute', -3, -14], ['brute', 4, -18], ['brute', 0, -23], ['brute', 1, 16]] },
  street: { set: { n: 0, dark: true, still: true }, at: [70, -100], aim: Math.PI, run: 3, mass: [[70, -150, 10, 140, 1.6], [70, -75, 10, 20, 1.6], [36, -100, 24, 4, 1.4], [104, -100, 24, 4, 1.4]] },
  all: { set: { n: 0 }, at: [0, -150], aim: Math.PI, run: 3, zoom: 2.4, seen: true },
  tank: { set: { n: 600, dark: true, kind: 'anvil', far: 20, from: 'round', still: true }, at: [70, -100], aim: Math.PI, run: 3, seen: true, zoom: 1.2 },
  truck: { set: { n: 600, dark: true, kind: 'rain', far: 20, from: 'round', still: true }, at: [70, -100], aim: Math.PI, run: 3, seen: true, zoom: 1.2 },
  owl: { set: { n: 600, dark: true, kind: 'owl', far: 20, from: 'round', still: true }, at: [70, -100], aim: Math.PI, run: 5, seen: true, zoom: 1.2 },
  torch: { set: { n: 900, dark: true, far: 14, from: 'round', still: true }, at: [70, -100], aim: Math.PI, run: 3, sweep: true },
};
const { browser, open } = await launch();
for (const [name, s] of Object.entries(SCENES)) {
  if (only ? !only.split(',').includes(name) : false) continue; const { time = 'night', w = 1920, h = 1080, dpr = 1, touch = false, q = '&tier=high' } = s, p = await open(PAGE, `go=1&kind=wick&slot=3&seed=3&time=${time}${q}`, { w, h, dpr, touch });
  await p.waitForFunction(() => window.__lab?.ready); await p.evaluate(({ s, band }) => {
    __hold(true); const G = window.G = __lab, S = window.S = G.S; document.body.classList.add('shy'); Object.assign(G.set, { refill: false, god: true, ammo: true, cd: true, safe: true, mates: [], still: false, runners: 0.15, gate: 'open', kind: 'wick', dark: false }, s.set); G.keep(); G.kind(G.set.kind); G.recall();
    G.go('road'); [G.p.x, G.p.z] = s.at; if (s.set.kind !== 'owl') G.p.y = 0; G.clear(); G.fill(); for (const [x, z, w, h, n] of s.mass ?? []) for (let c = 0; c < 25600; c++) if (S.L.grid.walk[c] && Math.abs(S.L.cellX(c) - x) < w && Math.abs(S.L.cellZ(c) - z) < h / 2 && Math.hypot(S.L.cellX(c) - s.at[0], S.L.cellZ(c) - s.at[1]) > 11) S.field.walkers[c] = n; for (const [t, x, z] of s.foes ?? []) { G.elite(t); const f = S.state.foes.at(-1); f.x = s.at[0] + x; f.z = s.at[1] + z; f.ry = Math.atan2(-x, -z); f.hold = true; }
    window.keep = () => { const p = G.p; [p.x, p.z] = s.at; p.reload = 9; S.priv[p.slot].t1 = S.priv[p.slot].t2 = 9; for (const [i, f] of S.state.foes.entries()) { const [, x, z] = s.foes?.[i] ?? []; if (x !== undefined) { f.x = s.at[0] + x; f.z = s.at[1] + z; f.hp = f.maxHp; f.ry = Math.atan2(-x, -z); f.state = 'walk'; } } };
    if (s.zoom) __view({ zoom: s.zoom }); if (s.seen || band) window.__sight?.show(true);
  }, { s, band: process.env.BAND === '1' });
  const mouse = a => p.mouse.move(w / 2 + Math.sin(a) * h * 0.34, h / 2 + Math.cos(a) * h * 0.30); await mouse(s.aim); const go = (sec, draw = true) => p.evaluate(({ n, draw }) => { for (let i = 0; i < n; i++) { keep(); __step(1 / 60, 1, draw && i === n - 1); } }, { n: Math.round(sec * 60), draw });
  await go(s.run); const shot = k => p.screenshot({ path: `${OUT}/${tag}_${name}${k}.jpg`, type: 'jpeg', quality: 92 });
  if (s.sweep) { await shot('_0'); await mouse(s.aim - 1.1); for (const [i, t] of [0.15, 0.15, 0.15, 0.3].entries()) { await go(t); await shot('_' + (i + 1)); } } else await shot('');
  console.log(name, p.errors.slice(0, 2).join('|'), JSON.stringify(await p.evaluate(() => { const i = __info(), c = __cost(); return { calls: c.calls, tris: c.tris, x: i.x, z: i.z, aim: G.p.aim.toFixed(2), foes: S.state.foes.length }; }))); await p.context().close();
}
await browser.close();
