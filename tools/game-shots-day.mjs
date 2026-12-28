// node tools/play.mjs tools/game-shots-day.mjs — the daylight pictures in docs/play/draft/day. SCENES=hot,edge picks some. Moments are searched for in the same simulation that gets bundled.
import { build } from 'esbuild'; import { mkdirSync } from 'node:fs';
const OUT = 'E:/last-street/docs/play/draft/day';
async function plan() {
  await build({ entryPoints: ['E:/last-street/src/game/session.js'], bundle: true, format: 'esm', outfile: 'E:/last-street/.tmp/day/session.mjs', logLevel: 'error' });
  const { LocalSession, L } = await import('file:///E:/last-street/.tmp/day/session.mjs?' + Date.now()), out = {};
  for (let seed = 12; seed < 40 && !(out.breach && out.relight && out.edge && out.boss && out.dawn && out.loss && out.map); seed++) {
    const s = new LocalSession({ name: 'x', kind: 'anvil', seed, watch: true }), S = s.sim.state, near = (x, z, r, kinds) => S.players.findIndex(p => !p.down && kinds.includes(p.kind) && Math.hypot(p.x - x, p.z - z) < r);
    while (S.phase !== 'dawn' && S.phase !== 'lost') { s.sim.step(); const dark = S.zones.filter(z => z.dark).length;
      for (const e of s.sim.drainEvents()) {
        if (e.t === 'gateBreak' && !out.breach && S.time > 200 && L.GATES[e.gate].d[1] === -1) { const k = near(L.GATES[e.gate].x, L.GATES[e.gate].z, 20, ['anvil']); if (k >= 0) out.breach = { seed, t: S.time, slot: k }; }
        if (e.t === 'zoneLit' && !out.relight && dark < 5) { const k = near(...L.zones[e.zone].relay, 12, ['wick']); if (k >= 0) out.relight = { seed, t: S.time, slot: k, zone: e.zone }; }
        if (e.t === 'callout' && e.code === 'bossPlaza' && !out.boss) { const b = S.foes.find(f => f.type === 'boss'), k = b ? near(b.x, b.z, 45, ['anvil', 'wick']) : -1; if (k >= 0) out.boss = { seed, t: S.time, slot: k }; }
      }
      if (!out.edge && dark >= 2 && dark < 7 && S.time > 300) { const k = S.players.findIndex(p => { if (p.down || p.kind === 'owl') return false; const at = L.zones.map((z, i) => [Math.hypot(Math.max(z.rect[0] - p.x, 0, p.x - z.rect[2]), Math.max(z.rect[1] - p.z, 0, p.z - z.rect[3])), i]).filter(a => a[0] < 24).map(a => S.zones[a[1]].dark); return at.length > 2 && at.some(q => q) && at.some(q => !q) && p.z < 90 && Math.abs(p.x) < 160; }); if (k >= 0) out.edge = { seed, t: S.time, slot: k }; }
      if (!out.map && S.time > 520 && dark > 5 && dark < 14) out.map = { seed, t: S.time, slot: 3 };
    }
    out[S.phase === 'dawn' ? 'dawn' : 'loss'] ??= { seed, t: S.time, slot: 3 };
  }
  return out;
}
export default async ({ open }) => {
  mkdirSync(OUT, { recursive: true }); const want = (process.env.SCENES ?? 'hot,edge,relight,map,boss,dawn,loss,touch,low,start,pair').split(','), at = await plan(); console.log(JSON.stringify(at));
  const shot = async (p, n) => { await p.screenshot({ path: `${OUT}/${n}.jpg`, type: 'jpeg', quality: 90 }); console.log('shot', n, p.errors.length ? p.errors : ''); };
  const go = (s, lead, more = '') => open(`time=day&seed=${at[s].seed}&tier=high&bots=1&t=${Math.max(0, at[s].t - lead).toFixed(1)}&slot=${at[s].slot}${more}`), when = (p, src) => p.waitForFunction(src, null, { timeout: 90000 });
  for (const s of want) {
    if (s === 'hot') { const p = await open(`time=day&seed=${at.breach.seed}&tier=high&t=${(at.breach.t - 16).toFixed(1)}&slot=${at.breach.slot}&name=阿岚`); await p.mouse.move(960, 330); await p.waitForTimeout(6000); await shot(p, '03_hot_gate'); await p.mouse.wheel(0, -700); await p.waitForTimeout(2000); await shot(p, '04_near_camera'); await p.close(); }
    if (s === 'edge') { const p = await go(s, 5); await p.waitForTimeout(1500); await shot(p, '06_dust_next_to_clear'); await p.close(); }
    if (s === 'relight') { const p = await go(s, 6); await p.evaluate(g => { window.__g = g; }, at.relight.zone); await p.waitForTimeout(2500); await shot(p, '07_clear_before'); await when(p, () => !window.__sim().state.zones[window.__g].dark); await p.waitForTimeout(900); await shot(p, '07_clear_during'); await p.waitForTimeout(2400); await shot(p, '07_clear_after'); await p.close(); }
    if (s === 'map') { const p = await go(s, 5); await p.waitForTimeout(1000); await p.keyboard.down('m'); await p.waitForTimeout(2200); await shot(p, '08_whole_district'); await p.close(); }
    if (s === 'boss') { const p = await go(s, 1); await p.waitForTimeout(5000); await shot(p, '09_boss_a'); await p.waitForTimeout(6000); await shot(p, '09_boss'); await p.close(); }
    if (s === 'dawn') { const p = await go(s, 5); await when(p, () => window.__info().phase === 'dawn'); await p.waitForTimeout(1500); await shot(p, '10_win_a'); await p.waitForTimeout(6000); await shot(p, '10_win'); await p.waitForTimeout(3800); await shot(p, '10_win_end'); await p.close(); }
    if (s === 'loss') { const p = await go(s, 5); await when(p, () => window.__info().phase === 'lost'); await p.waitForTimeout(3000); await shot(p, '11_loss'); await p.waitForTimeout(3000); await shot(p, '11_loss_end'); await p.close(); }
    if (s === 'low' || s === 'mid') { const p = await open(`time=day&seed=${at.breach.seed}&tier=${s}&bots=1&t=${(at.breach.t - 12).toFixed(1)}&slot=${at.breach.slot}`); await p.waitForTimeout(6000); await shot(p, `14_${s}_tier_hot_gate`); await p.close(); }
    if (s === 'touch') { const p = await open(`time=day&seed=${at.breach.seed}&t=${(at.breach.t - 14).toFixed(1)}&slot=${at.breach.slot}&name=阿岚`, { w: 844, h: 390, dpr: 2, touch: true }); await p.waitForTimeout(4000); await shot(p, '13_touch_844'); await p.close(); const q = await open('time=day&seed=3', { w: 844, h: 390, dpr: 2, touch: true }); await q.waitForTimeout(800); await shot(q, '13_touch_start'); await q.close(); }
    if (s === 'start') { const p = await open('time=day&seed=12&tier=high'); await p.waitForTimeout(1200); await shot(p, '01_start'); await p.close(); }
    if (s === 'pair') for (const t of ['night', 'day']) { const p = await open(`time=${t}&seed=${at.breach.seed}&tier=high&bots=1&t=${(at.breach.t - 12).toFixed(1)}&slot=${at.breach.slot}`); await p.evaluate(() => { window.__hold(true); window.__step(1 / 30, 150); }); await p.screenshot({ path: `E:/last-street/.tmp/day/pair_${t}.jpg`, type: 'jpeg', quality: 92 }); await p.close(); }
  }
};
