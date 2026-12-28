// 单位身边的丧尸：画出来的和规则里的对不对得上、朝不朝人走、枪打的是不是最近的。TIER=high TIME=night HASTE=1 node tools/near-check.mjs（约 1 分钟，四个场景并行）
// 合格线：25 米内 noFieldInCell 低于 3%（没破的路障那一格不算：前排本来就靠在上面）；towardsMe 0-12m 不低于 0.6。HASTE 是规则里的行进倍率，后期的波次更快。
import { pack, launch, rig } from './weapon-lib.mjs'; import { BULLET } from '../src/shared/constants.js';
const { TIER = 'high', TIME = 'night', HASTE = '' } = process.env;
const url = await pack('near'); const { browser, open } = await launch();
const run = async ([name, seed, dist, dens, quiet]) => { const page = await open(url, `go=1&kind=wick&seed=${seed}&tier=${TIER}&time=${TIME}`, { w: 1600, h: 900 }); await rig(page); if (HASTE) await page.evaluate(h => { const F = window.__S.field, step = F.step; F.step = function (t) { this.haste = window.__S.state.field.haste = h; step.call(this, t); }; }, +HASTE);
  const out = await page.evaluate(([dist, dens, quiet, blocks]) => {
    const me = __info().me, S = window.__S, st = S.state, p = st.players[me], F = S.field, L = S.L, H = __crowd(); if (!H) return 'no horde handle';
    for (const o of st.players) if (o !== p) { o.down = true; o.respawnT = 1e9; o.hp = 0; }
    const g = p.gate, G = L.GATES[g]; F.walkers.fill(0); F.runners.fill(0); S.hitGate(g, 1e9); __step(1 / 30, 2);
    const P0 = [G.x - G.d[0] * dist, G.z - G.d[1] * dist]; const res = [];
    const sum = { bodies: { 6: 0, 12: 0, 25: 0 }, ghost: { 6: 0, 12: 0, 25: 0 }, empty: { 6: 0, 12: 0, 25: 0 }, dir: { 12: [0, 0], 30: [0, 0] }, fired: 0, close: 0, stuck: 0, kills: 0 };
    for (let k = 0; k < 40; k++) {
      p.x = P0[0]; p.z = P0[1]; p.hp = p.maxHp; p.ammo = 960; p.down = false; if (quiet) S.priv[me].safe = 999; st.gates[g].hp = 0; for (const c of L.gateCells[g].approach) { const f = (L.cellX(c) - G.x) * G.d[0] + (L.cellZ(c) - G.z) * G.d[1]; if (f > 10 && f < 22) F.walkers[c] = Math.max(F.walkers[c], dens); }
      const n0 = __log.length; __step(1 / 30, 30); const ev = __log.slice(n0).filter(e => e.slot === me), B = H.debug.read().filter(b => b.mode === 1 || b.mode === 2); if (k < 12) continue;
      sum.kills += ev.filter(e => e.t === 'kills').reduce((a, e) => a + e.n, 0); sum.fired += ev.some(e => e.t === 'shot'); let near = 0;
      for (const b of B) { if (F.shut[L.cellOf(b.x, b.z)]) continue; const d = Math.hypot(b.x - p.x, b.z - p.z), n = F.at(b.x, b.z); let nb = 0; F.around(b.x, b.z, 4, c => { nb += F.walkers[c] + F.runners[c]; });
        for (const r of [6, 12, 25]) if (d < r) { sum.bodies[r]++; sum.ghost[r] += n <= blocks; sum.empty[r] += nb <= blocks; } if (d < 8) near++;
        const v = Math.hypot(b.vx, b.vz); if (v > 0.2 && d > 2) for (const [r, lo] of [[12, 0], [30, 12]]) if (d >= lo && d < r) { sum.dir[r][0] += (b.vx * (p.x - b.x) + b.vz * (p.z - b.z)) / v / d; sum.dir[r][1]++; } }
      { let nd = 99; for (const b of B) nd = Math.min(nd, Math.hypot(b.x - p.x, b.z - p.z)); const ks = ev.filter(e => e.t === 'kills'), tot = ks.reduce((q, e) => q + e.n, 0); if (nd < 8 && tot) { (sum.kd ??= []).push([+nd.toFixed(1), +(ks.reduce((q, e) => q + e.n * Math.hypot(e.x - p.x, e.z - p.z), 0) / tot).toFixed(1)]); } }
      { const w8 = ev.some(e => e.t === 'kills' && Math.hypot(e.x - p.x, e.z - p.z) < 10); if (near) { sum.nearKill = (sum.nearKill ?? 0) + w8; sum.aimed = (sum.aimed ?? 0) + !!p.aimed; } }
      if (near) { sum.close++; if (!ev.some(e => e.t === 'kills')) sum.stuck++; }
    }
    const pc = (a, b) => (b ? Math.round(a / b * 100) + '%' : '-');
    return { nearestVsKillDistance: (sum.kd ?? []).slice(0, 14), farOff: (sum.kd ?? []).filter(k => k[1] > k[0] + 6).length + '/' + (sum.kd ?? []).length, broken: st.gates[g].broken, drawn: sum.bodies, noFieldInCell: Object.fromEntries([6, 12, 25].map(r => [r, pc(sum.ghost[r], sum.bodies[r])])), noFieldNearby: Object.fromEntries([6, 12, 25].map(r => [r, pc(sum.empty[r], sum.bodies[r])])), towardsMe: { '0-12m': +(sum.dir[12][0] / sum.dir[12][1]).toFixed(2), '12-30m': +(sum.dir[30][0] / sum.dir[30][1]).toFixed(2) }, secondsWithSomeoneWithin8m: sum.close, ofThoseNoKill: sum.stuck, ofThoseKillWithin10m: sum.nearKill ?? 0, ofThosePointedByHand: sum.aimed ?? 0, secondsFiring: sum.fired, kills: +sum.kills.toFixed(1), ammo: p.ammo };
  }, [dist, dens, quiet, BULLET.blocks]); console.log(name, JSON.stringify(out), page.errors.length); await page.evaluate(() => __step(1 / 60, 1)); await page.screenshot({ path: `E:/last-street/.tmp/wick/near-${name}.jpg`, type: 'jpeg', quality: 88 }); };
try { await Promise.all([['thin', 3, 16, 1.2, false], ['mid', 3, 16, 3, false], ['mid7', 7, 25, 3, false], ['wide', 5, 32, 3, false]].map(run)); } finally { await browser.close(); }
