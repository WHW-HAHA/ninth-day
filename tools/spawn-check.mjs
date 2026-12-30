// Everybody starts in the middle (C-196): does every squad get to its own gate before the muster is over, and does the first wave wait for that (GD-230, 2 and 3).
// node tools/heavy.mjs node tools/spawn-check.mjs shanghai [seeds=1-10] [seconds after the muster=45]
import { createSim } from '../src/sim/index.js'; import { mapId } from '../src/shared/layout.js'; import { MUSTER } from '../src/shared/constants.js';
const [, , name = 'block8', seeds = '1-10', after = '45'] = process.argv, teach = name === 'lesson', city = teach ? 'block8' : mapId(name), [a, b = a] = seeds.split('-').map(Number); let bad = 0; const worst = [], first = [];
for (let seed = a; seed <= b; seed++) {
  const sim = createSim({ seed, city, teach }), s = sim.state, L = sim.layout, M = s.phaseLen, near = new Array(30).fill(null), fell = new Set(), hit = new Array(L.outer).fill(null), broke = []; let left = 0;
  while (s.time < M + +after) {
    sim.step(); const t = +s.time.toFixed(1); for (const p of s.players) { const G = L.GATES[p.gate]; if (p.down) fell.add(p.slot); if (near[p.slot] === null && Math.hypot(p.x - G.x, p.z - G.z) < MUSTER.near) near[p.slot] = t; }
    for (const e of sim.drainEvents()) { if (e.t === 'gateHit' && e.gate < L.outer) hit[e.gate] ??= t; if (e.t === 'gateBreak') broke.push(`${e.gate}@${t}`); } if (s.phase === 'muster') left = s.players.filter(p => near[p.slot] === null && !fell.has(p.slot)).length;
  }
  const late = s.players.filter(p => !fell.has(p.slot) && !(near[p.slot] <= M)), hits = hit.filter(t => t !== null), h = Math.min(...hits, Infinity), byGate = Array.from({ length: L.outer }, (_, g) => Math.max(...s.players.filter(p => p.gate === g).map(p => near[p.slot] ?? 999))); worst.push(Math.max(...near.map(t => t ?? 999))); first.push(h);
  const early = h < M; if (late.length || early) bad++; console.log(`${name} seed ${seed}: muster ${M}, slowest squad ${worst.at(-1)} s, late ${late.map(p => `${p.slot}(gate ${p.gate})`).join(' ') || 'none'}, fell ${[...fell].length}, first gate hit ${h} s${early ? ' TOO EARLY' : ''}; by gate ${byGate.join(' ')}; hits ${hit.map(t => t ?? '-').join(' ')}; fallen gates ${broke.join(' ') || 'none'}`);
}
console.log(`${name}: ${b - a + 1} seeds, slowest ${Math.max(...worst)} s, earliest hit ${Math.min(...first)} s, ${bad ? bad + ' FAILED' : 'all good'}`); process.exit(bad ? 1 : 0);
