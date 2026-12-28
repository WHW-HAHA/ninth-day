// node tools/weapon-smoke.mjs — 夜战、白昼 × 四种单位 × 高、平板两档各开一局：从 t=60 起按住开火和技能跑 20 秒，再混编 30 人跑 20 秒；报错数必须是 0。直接打开 docs/play 的正式页面。
import { launch, rig } from './weapon-lib.mjs';
const { browser, open } = await launch(), url = process.env.PAGE ?? 'file:///E:/last-street/docs/play/index.html'; let bad = 0;
for (const time of ['night', 'day']) for (const [i, kind] of ['anvil', 'rain', 'wick', 'owl'].entries()) { const tier = i % 2 ? 'pad' : 'high', pad = tier === 'pad';
  const p = await open(url, `seed=${20 + i}&bots=1&slot=${3 + i}&kind=${kind}&t=60&tier=${tier}&time=${time}`, pad ? { w: 1133, h: 744, dpr: 2, touch: true } : {}); await rig(p);
  const r = await p.evaluate(slot => { const kinds = new Set(), seen = {}; for (let k = 0; k < 40; k++) { if (k === 20) __mix(slot); if (k % 6 === 0) { const u = __S.state.players[slot]; u.reload = 0; u.cd = 0; } __step(1 / 60, 60); kinds.add(__S.state.players[slot].kind); } for (const e of __log) seen[e.t + (e.w ? ':' + e.w : '')] = (seen[e.t + (e.w ? ':' + e.w : '')] ?? 0) + 1; return { kinds: [...kinds], seen, stats: __fx.stats() }; }, 3 + i);
  bad += p.errors.length; console.log(time, tier, kind, '报错', p.errors.length, '开过的单位', r.kinds.join(), '特效绘制调用', r.stats.calls, '粒子峰值', r.stats.peak.particles, '事件', Object.keys(r.seen).length, JSON.stringify(r.seen)); await p.context().close(); }
await browser.close(); console.log(bad ? '不合格' : '合格', bad); process.exit(bad ? 1 : 0);
