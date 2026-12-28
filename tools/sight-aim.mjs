// node tools/sight-aim.mjs — 不动鼠标时，瞄准线停在谁身上，和规则真的打了谁，是不是同一个（GDD C.28）。街灯全灭的小街，近处黑里和手电里各放一只巨汉，让兵种自己选目标。
import { launch } from './weapon-lib.mjs';
const { browser, open } = await launch(), p = await open('file:///E:/last-street/docs/play/lab.html', 'go=1&kind=wick&slot=3&seed=3&time=night&tier=high', { w: 1600, h: 900 }); await p.waitForFunction(() => window.__lab?.ready);
let bad = 0; for (const kind of ['wick', 'owl']) for (const [name, foes] of [['只有黑里的', [['brute', 26, 0]]], ['黑里的近，灯下的远', [['brute', 24, 0], ['brute', 0, -30]]], ['贴身的', [['brute', 9, 3]]]]) {
  await p.mouse.move(800, 200); const r = await p.evaluate(({ kind, foes }) => {
    __hold(true); const G = __lab, S = G.S, at = [70, -100]; Object.assign(G.set, { n: 0, refill: false, god: true, ammo: true, cd: false, mates: [], gate: 'open', dark: true, kind }); G.keep(); G.kind(kind); G.go('road'); G.clear(); G.recall(); G.p.aim = Math.PI; const list = foes.map(([t, x, z]) => { G.elite(t); const f = S.state.foes.at(-1); return { f, x: at[0] + x, z: at[1] + z }; }), hits = new Map(), hurt = S.hitFoe; S.hitFoe = (f, n, slot, w) => { if (slot === G.p.slot) hits.set(f, (hits.get(f) ?? 0) + n); return hurt(f, 0, slot, w); };
    let lines = null; const guides = window.__fx.guides, show = guides.show; guides.show = (k, x, z, r, w, c, o) => { if (o?.y === 0.5 || o?.y === 1.9) lines.push([k, x, z, r, o.dir]); return show(k, x, z, r, w, c, o); };
    const seen = []; for (let i = 0; i < 240; i++) { [G.p.x, G.p.z] = at; for (const o of list) { o.f.x = o.x; o.f.z = o.z; o.f.hp = o.f.maxHp; } lines = []; __step(1 / 60, 1, i === 239); if (i > 180) seen.push(lines.slice()); } guides.show = show; S.hitFoe = hurt;
    const u = G.p, L = seen.at(-1), arc = L.find(l => l[0] === (kind === 'owl' ? 0 : 1)), end = !arc ? null : kind === 'owl' ? [arc[1], arc[2]] : [arc[1] + Math.sin(arc[4]) * arc[3], arc[2] + Math.cos(arc[4]) * arc[3]], sight = __sight.view.sight;
    return { line: end && list.map(o => +Math.hypot(end[0] - o.x, end[1] - o.z).toFixed(1)), hit: list.map(o => hits.get(o.f) ? 1 : 0), seen: list.map(o => sight.foe(o.f) ? 1 : 0), aim: +u.aim.toFixed(2), aimed: u.aimed };
  }, { kind, foes });
  const want = r.hit.indexOf(1), on = r.line ? r.line.findIndex(d => d < 5) : -1, ok = want === on; if (!ok) bad++; console.log(ok ? '一致' : '不一致', kind, name, JSON.stringify(r));
}
console.log(p.errors.slice(0, 3), bad ? bad + ' 处不一致' : '全部一致'); await browser.close(); process.exit(bad ? 1 : 0);
