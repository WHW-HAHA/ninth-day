// Supply points, without a browser (C-187): node tools/depot-check.mjs [--play 5,6,7]     a second; --play adds whole matches of computer players in Block 8, half a minute
//   1. where the racks stand (layout.racks): the collar, 5.2 x 4 m, at least 0.2 m from every wall, not in a carriageway, on our side, within the ground of its depot (GD-210)
//   2. the rack makes way in time (GD-211, ART-480): a vehicle at full speed finds the lid flat when its nose comes to the hatch, at 45, 60 and 120 pictures a second, for the player's own unit and for one that comes over the wire ten times a second
//   3. a squad that walks by does not make it jerk
//   --play: how often somebody is drawn in a rack that still stands (12 a match at most) and how much of the serving time each rack is stood on (10 % at most)
import { readFileSync } from 'node:fs';
import { layoutOf, MAP_IDS } from '../src/shared/layout.js'; import { UNITS, DT } from '../src/shared/constants.js'; import { moveUnit } from '../src/sim/units.js';
import { blocks, rackStep, HATCH, BASE } from '../src/game/rack.js';
const { abs, min, max, hypot, sin, cos, PI, exp } = Math; let bad = 0; const ok = (yes, what) => { if (!yes) bad++; console.log(`${yes ? 'ok  ' : 'FAIL'} ${what}`); };

/* ---- 1 ---- */
for (const id of MAP_IDS) {
  const L = layoutOf(id), off = [], rows = [];
  const road = (x, z) => { let m = 1e9; if (L.free) for (const r of L.roads) for (let i = 1; i < r.pts.length; i++) { const p = r.pts[i - 1], q = r.pts[i], a = q[0] - p[0], b = q[1] - p[1], t = max(0, min(1, ((x - p[0]) * a + (z - p[1]) * b) / (a * a + b * b || 1))); m = min(m, hypot(x - p[0] - a * t, z - p[1] - b * t) - r.half); } else { for (const [c, w] of L.RV) m = min(m, abs(x - c) - w); for (const [c, w] of L.RH) m = min(m, abs(z - c) - w); } return m; };
  const inside = (b, x, z) => { if (!b.f) return max(b.x0 - x, x - b.x1, b.z0 - z, z - b.z1); const dx = x - b.x, dz = z - b.z, u = abs(dx * b.f[1] - dz * b.f[0]) - b.w / 2, v = abs(dx * b.f[0] + dz * b.f[1]) - b.d / 2; return u > 0 && v > 0 ? hypot(u, v) : max(u, v); };
  if (L.racks?.length !== L.depots.length) { ok(false, `${id}: ${L.racks?.length} racks for ${L.depots.length} depots`); continue; }
  for (const d of L.depots) {
    const [ox, oz] = L.racks[d.id], hx = d.x + ox, hz = d.z + oz; let way = 1e9, wall = 1e9, ours = true;
    for (let u = -BASE[0]; u <= BASE[0] + 1e-9; u += 0.1) for (let v = -BASE[1]; v <= BASE[1] + 1e-9; v += 0.1) { const x = hx + u, z = hz + v; way = min(way, road(x, z)); for (const b of L.solids) if (b.x0 < x + 3 && b.x1 > x - 3 && b.z0 < z + 3 && b.z1 > z - 3) wall = min(wall, inside(b, x, z)); if (!L.ours(x, z, 0)) ours = false; }
    const far = hypot(ox, oz); rows.push(`${d.id}${d.air ? ' air' : ''} road ${way.toFixed(1)} wall ${wall > 3 ? '>3' : wall.toFixed(2)}`); if (wall < 0.2 || way < 0 || !ours || far > (d.air ? 10.6 : 7)) off.push(`${d.id}: road ${way.toFixed(2)}, wall ${wall.toFixed(2)}, ours ${ours}, ${far.toFixed(1)} m from the middle`);
  }
  ok(!off.length, `${id}: ${L.racks.length} racks stand clear${off.length ? ': ' + off.join('; ') : ''}`); console.log('       ' + rows.join(' | '));
}

/* ---- 2 and 3: the way of a unit from the rules to the picture is that of src/game/actors.js; its Track is taken from there as it stands ---- */
const src = readFileSync(new URL('../src/game/actors.js', import.meta.url), 'utf8'), body = /class Track \{[\s\S]*?\n\}/.exec(src)?.[0];
ok(!!body && src.includes('u.vx = ease(u.vx, vx, dt, 8)') && src.includes('time - arrived) * 10) - 1.05'), 'actors.js still draws units the way this test does');
const wrap = a => a - 2 * PI * Math.floor(a / 2 / PI + 0.5), clamp = (v, a, b) => min(b, max(a, v)), Track = new Function('wrap', 'clamp', `${body}; return Track;`)(wrap, clamp), ease = (a, b, dt, k) => a + (b - a) * (1 - exp(-dt * k));
const OPEN = { unitFree: () => true }, NOSE = { anvil: 4.49, rain: 5.51, herd: 3.51, mule: 2.95, wick: 1.4 }, HALF = { anvil: 2.41, rain: 1.93, herd: 1.83, mule: 1.2, wick: 1.4 };       // of the longest and the widest model (BOX in clip-check.mjs)
/** Drives from x, z (the hatch is at 0, 0) as cmd(t, unit) says, and tells what the picture shows. */
function drive({ kind, x, z, ry, fps, own, cmd, last = 8 }) {
  let r = { kind, x, z, y: 0, ry, aim: 0, aimR: 30 }, u = { x, z, ry, vx: 0, vz: 0, lx: x, lz: z }, tick = 0, play = -1.05, arrived = 0, left = 0; const tr = new Track(), s = { u: 1, hold: 0 }, dt = 1 / fps, o = { touch: null, turns: 0, low: 1 }; let dir = 0, was = 1; tr.push(0, x, z, ry, 0);
  for (let t = 0; t < last; t += dt) {
    if (own) { r = { ...r, ...moveUnit(r, cmd(t, r), dt, OPEN) }; u.x = r.x; u.z = r.z; u.ry = r.ry; }
    else { left += dt; while (left >= DT) { left -= DT; r = { ...r, ...moveUnit(r, cmd(t, r), DT, OPEN) }; tr.push(++tick, r.x, r.z, r.ry, 0); arrived = t; } const goal = tick + min(3, (t - arrived) * 10) - 1.05; play += dt * 10 + (goal - play - dt * 10) * min(1, dt * 6); tr.at(play); u.x = tr.x; u.z = tr.z; u.ry = tr.ry; }
    u.vx = ease(u.vx, (u.x - u.lx) / dt, dt, 8); u.vz = ease(u.vz, (u.z - u.lz) / dt, dt, 8); u.lx = u.x; u.lz = u.z;
    rackStep(s, dt, true, blocks(kind, u.x, u.z, u.ry, u.vx, u.vz, 0, 0)); o.low = min(o.low, s.u); const d = Math.sign(s.u - was); if (d && dir && d !== dir) o.turns++; if (d) dir = d; was = s.u;
    if (o.touch === null) { const S = sin(u.ry), C = cos(u.ry), n = NOSE[kind], h = HALF[kind]; for (let a = -1; a <= 1; a += 0.25) { const X = u.x + S * n + C * h * a, Z = u.z + C * n - S * h * a; if (abs(X) < HATCH[0] && abs(Z) < HATCH[1]) { o.touch = s.u; o.at = t; o.v = hypot(u.vx, u.vz); break; } } }
  } return o;
}
const FPS = [45, 60, 120];
for (const kind of ['anvil', 'rain', 'herd', 'mule', 'wick']) {
  const out = []; let good = true; for (const own of [true, false]) for (const fps of FPS) { let worst = 0, v = 0; for (let k = 0; k < 8; k++) { const a = k * PI / 4, o = drive({ kind, x: -sin(a) * 50, z: -cos(a) * 50, ry: a, fps, own, cmd: () => ({ mx: sin(a), mz: cos(a), run: true, ax: 0, az: 0 }) }); if (o.touch === null) { good = false; continue; } worst = max(worst, o.touch); v = max(v, o.v); } if (worst > 0) good = false; out.push(`${own ? 'own' : 'wire'} ${fps}: ${worst.toFixed(2)}`); if (own && fps === 60) out.unshift(`${v.toFixed(1)} m/s`); }
  ok(good, `${kind} straight at the hatch from eight sides, share of the rack still up when the nose comes to it: ${out.join(', ')}`);
}
{ const out = []; let good = true; for (const own of [true, false]) for (const fps of FPS) for (const [run, off] of [[false, 2.2], [false, 3.5], [true, 3.5], [false, 5]]) { const o = drive({ kind: 'wick', x: -20, z: off, ry: PI / 2, fps, own, last: 12, cmd: t => ({ mx: 1, mz: sin(t * 9) * 0.08, run, ax: 0, az: 0 }) }); if (o.turns > 1) good = false; out.push(o.turns); } ok(good, `a squad walks and runs past at 2.2 to 5 m, how often the rack changes its mind (down and up again: 1): ${out.join(' ')}`); }
{ const row = (name, x, z, ry, cmd) => FPS.map(fps => { const o = drive({ kind: 'anvil', x, z, ry, fps, own: true, cmd }); return o.touch === null ? '-' : o.touch.toFixed(2); }).join('/'); console.log(`       accepted, for the record (tank, share still up at 45/60/120): starts from rest with its nose 4 m from the hatch ${row('', 0, 9.9, PI, () => ({ mx: 0, mz: -1, run: true }))}; turns hard into it at full speed from 9 m abreast ${row('', -9, 14, PI, (t, r) => (r.z > 6 ? { mx: 0, mz: -1, run: true } : { mx: -r.x, mz: -r.z, run: true }))}`); }

/* ---- whole matches ---- */
const at = process.argv.indexOf('--play'); if (at > 0) {
  const { createSim } = await import('../src/sim/index.js'), L = layoutOf('block8'), D = L.depots.filter(d => !d.air), seeds = (process.argv[at + 1] ?? '5,6,7').split(',').map(Number), clips = D.map(() => 0), on = D.map(() => 0), down = D.map(() => 0), serve = D.map(() => 0), each = [];
  for (const seed of seeds) { const sim = createSim({ seed, city: 'block8', botSkill: 0.7 }), st = sim.state, S = D.map(() => ({ u: 1, hold: 0, in: new Set() })), U = st.players.map(() => null); let n = 0, tick = 0; const sub = 3, dt = DT / sub;
    while (st.phase !== 'dawn' && st.phase !== 'lost' && tick++ < 14000) { sim.step(); sim.drainEvents();
      for (let k = 1; k <= sub; k++) { st.players.forEach((p, i) => { let u = U[i]; if (!u || u.kind !== p.kind || hypot(p.x - u.x, p.z - u.z) > 12) u = U[i] = { kind: p.kind, x: p.x, z: p.z, ry: p.ry, vx: 0, vz: 0, fx: p.x, fz: p.z }; if (k === 1) { u.fx = u.x; u.fz = u.z; } const x = u.fx + (p.x - u.fx) * k / sub, z = u.fz + (p.z - u.fz) * k / sub; u.vx = ease(u.vx, (x - u.x) / dt, dt, 8); u.vz = ease(u.vz, (z - u.z) / dt, dt, 8); u.x = x; u.z = z; u.ry = p.ry; });
        D.forEach((d, i) => { const s = S[i], o = st.depots[d.id], hx = d.x + L.racks[d.id][0], hz = d.z + L.racks[d.id][1]; let b = false, stood = false; st.players.forEach((p, j) => { const u = U[j]; if (p.down || p.kind === 'owl') return; if (blocks(u.kind, u.x, u.z, u.ry, u.vx, u.vz, hx, hz)) b = true; if (abs(u.x - hx) < HATCH[0] + UNITS[p.kind].r && abs(u.z - hz) < HATCH[1] + UNITS[p.kind].r) stood = true; });
          rackStep(s, dt, o.on, b); if (o.on && o.serving > 0) { serve[i] += dt; if (stood) on[i] += dt; if (s.u < 0.6) down[i] += dt; }
          st.players.forEach((p, j) => { const u = U[j], r = UNITS[p.kind].r * 0.75; const hit = !p.down && p.kind !== 'owl' && (process.env.HULL ? [...(UNITS[p.kind].hull ?? []), 0] : [0]).some(f => abs(u.x + sin(u.ry) * f - hx) < HATCH[0] + r && abs(u.z + cos(u.ry) * f - hz) < HATCH[1] + r); if (hit && s.u > 0.12 && !s.in.has(j)) { s.in.add(j); clips[i]++; n++; } if (!hit) s.in.delete(j); }); }); } }
    each.push(n); console.log(`       seed ${seed}: ${st.phase} at ${st.time.toFixed(0)} s, ${n} times somebody in a standing rack`); }
  ok(each.every(n => n <= 12), `Block 8, ${seeds.length} matches: ${each.join(', ')} times (12 at most); by depot ${clips.join(' ')}`);
  ok(D.every((d, i) => serve[i] < 60 * seeds.length || on[i] <= 0.1 * serve[i]), `stood on while serving, of a point that serves a minute a match or more: ${D.map((d, i) => `${d.id} ${Math.round(on[i] / max(1, serve[i]) * 100)} % of ${serve[i].toFixed(0)} s`).join(', ')}; down while serving: ${D.map((d, i) => Math.round(down[i] / max(1, serve[i]) * 100) + ' %').join(' ')}`);
}
console.log(bad ? `${bad} FAILED` : 'all good'); process.exitCode = bad ? 1 : 0;
