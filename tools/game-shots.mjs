// node tools/play.mjs tools/game-shots.mjs — builds, then stages the pictures in docs/play/draft/game. SCENES=breach,relight picks some.
// Balance numbers keep moving, so the moments are searched for first, in a frozen copy of the very simulation that was bundled.
import { build } from 'esbuild'; import { execSync } from 'node:child_process';
async function plan() {
  execSync('node build.mjs', { cwd: 'E:/last-street' }); await build({ entryPoints: ['E:/last-street/src/game/session.js'], bundle: true, format: 'esm', outfile: 'E:/last-street/.tmp/session.mjs', logLevel: 'error' });
  const { LocalSession, L } = await import('file:///E:/last-street/.tmp/session.mjs?' + Date.now()), out = {};
  for (let seed = 12; seed < 40 && !(out.breach && out.relight && out.edge && out.boss && out.dawn && out.loss); seed++) {
    const s = new LocalSession({ name: 'x', kind: 'anvil', seed, watch: true }), S = s.sim.state, near = (x, z, r, kinds) => S.players.findIndex(p => !p.down && kinds.includes(p.kind) && Math.hypot(p.x - x, p.z - z) < r); let lastDark = 0;
    while (S.phase !== 'dawn' && S.phase !== 'lost') { s.sim.step(); const dark = S.zones.filter(z => z.dark).length;
      for (const e of s.sim.drainEvents()) {
        if (e.t === 'gateBreak' && !out.breach && S.time > 200 && L.GATES[e.gate].d[1] === -1) { const k = near(L.GATES[e.gate].x, L.GATES[e.gate].z, 20, ['anvil']); if (k >= 0) out.breach = { seed, t: S.time, slot: k, gate: e.gate }; }
        if (e.t === 'zoneLit' && !out.relight && dark < 4) { const k = near(...L.zones[e.zone].relay, 12, ['wick']); if (k >= 0) out.relight = { seed, t: S.time, slot: k, zone: e.zone }; }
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
  const want = (process.env.SCENES ?? 'start,muster,hot,breach,edge,relight,map,boss,dawn,loss,cards,touch,low').split(',');
  const at = await plan(); console.log(JSON.stringify(at)); const go = (s, lead) => open(`seed=${at[s].seed}&tier=${process.env.TIER ?? 'high'}&bots=1&t=${Math.max(0, at[s].t - lead).toFixed(1)}&slot=${at[s].slot}`), when = (p, src) => p.waitForFunction(src, null, { timeout: 90000 });
  for (const s of want) {
    if (s === 'start') { const p = await open('seed=12&tier=high'); await p.waitForTimeout(1200); await p.fill('#nick', '阿岚'); await p.shot('01_start'); await p.close(); }
    if (s === 'muster') { const p = await open('seed=12&tier=high&t=22&slot=3&name=阿岚'); await p.mouse.move(960, 260); console.log('muster', JSON.stringify(await p.drive([[0, -172]], 14)).slice(0, 160)); await p.waitForTimeout(500); await p.shot('02_muster_at_gate'); await p.close(); }
    if (s === 'breach') { const p = await go(s, 5); await p.evaluate(g => { window.__g = g; }, at.breach.gate); await when(p, () => window.__sim().state.gates[window.__g].broken); await p.waitForTimeout(500); await p.shot('05_breach_a'); await p.waitForTimeout(3500); await p.shot('05_breach'); await p.close(); }
    if (s === 'relight') { const p = await go(s, 6); await p.evaluate(g => { window.__g = g; }, at.relight.zone); await p.waitForTimeout(2500); await p.shot('07_relight_before'); await when(p, () => !window.__sim().state.zones[window.__g].dark); for (const k of [1, 2, 3]) { await p.waitForTimeout(550); await p.shot('07_relight_after' + k); } await p.close(); }
    if (s === 'edge') { const p = await go(s, 5); await p.waitForTimeout(1500); await p.shot('06_dark_next_to_lit'); await p.close(); }
    if (s === 'map') { const p = await go(s, 5); await p.waitForTimeout(1000); await p.keyboard.down('m'); await p.waitForTimeout(2200); await p.shot('08_whole_district'); await p.close(); }
    if (s === 'boss') { const p = await go(s, 1); await p.waitForTimeout(5000); await p.shot('09_boss_a'); await p.waitForTimeout(6000); await p.shot('09_boss'); await p.close(); }
    if (s === 'hot') { const p = await open(`seed=${at.breach.seed}&tier=high&t=${(at.breach.t - 16).toFixed(1)}&slot=${at.breach.slot}&name=阿岚`); await p.mouse.move(960, 330); await p.waitForTimeout(6000); await p.shot('03_hot_gate'); await p.mouse.move(1000, 260); await p.keyboard.press('Space'); await p.waitForTimeout(130); await p.shot('03_hot_gate_canister'); await p.mouse.wheel(0, -700); await p.waitForTimeout(2000); await p.shot('04_near_camera'); await p.close(); }
    if (s === 'low') { const p = await open(`seed=${at.breach.seed}&tier=low&bots=1&t=${(at.breach.t - 12).toFixed(1)}&slot=${at.breach.slot}`); await p.waitForTimeout(6000); await p.shot('14_low_tier_hot_gate'); await p.close(); }
    if (s === 'touch') { const p = await open(`seed=${at.breach.seed}&t=${(at.breach.t - 14).toFixed(1)}&slot=${at.breach.slot}&name=阿岚`, { w: 844, h: 390, dpr: 2, touch: true }); await p.waitForTimeout(500); const c = await p.context().newCDPSession(p), pt = (id, x, y) => ({ id, x, y }); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(1, 110, 290)] }); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt(1, 110, 290), pt(2, 730, 290)] }); const a = await p.info(); for (let i = 1; i < 12; i++) { await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [pt(1, 110 + i, 290 + i * 4), pt(2, 730 - i, 290 - i * 3)] }); await p.waitForTimeout(100); } await p.waitForTimeout(1500); const b = await p.info(); console.log('touch moved', (b.x - a.x).toFixed(1), (b.z - a.z).toFixed(1)); await p.shot('13_touch_844'); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.close(); const q = await open('seed=3', { w: 844, h: 390, dpr: 2, touch: true }); await q.waitForTimeout(800); await q.shot('13_touch_start'); await q.close(); }
    if (s === 'cards') { const p = await open('seed=12&tier=high&t=272&slot=6&name=阿岚'); await when(p, () => window.__sim().state.players[window.__info().me].offer >= 0); await p.waitForTimeout(600); await p.shot('12_upgrade_cards'); await p.keyboard.press('q'); await p.waitForTimeout(500); console.log('after pick', await p.evaluate(() => JSON.stringify(window.__sim().state.players[window.__info().me], (k, v) => (typeof v === 'number' ? +v.toFixed(2) : v)))); await p.close(); }
    if (s === 'dawn') { const p = await go(s, 5); await when(p, () => window.__info().phase === 'dawn'); await p.waitForTimeout(4000); await p.shot('10_dawn_a'); await p.waitForTimeout(4600); await p.shot('10_dawn'); await p.waitForTimeout(2600); await p.shot('10_dawn_end'); await p.close(); }
    if (s === 'loss') { const p = await go(s, 5); await when(p, () => window.__info().phase === 'lost'); await p.waitForTimeout(1300); await p.shot('11_loss_a'); await p.waitForTimeout(1700); await p.shot('11_loss'); await p.waitForTimeout(2800); await p.shot('11_loss_end'); await p.close(); }
  }
};
