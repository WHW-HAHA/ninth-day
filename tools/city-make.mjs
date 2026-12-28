// Draws a city from its design (tools/city-shanghai.mjs, tools/city-tokyo.mjs) and writes the plan the game loads: node tools/city-make.mjs [shanghai tokyo]    → src/shared/city/<city>.js
// A design says where roads, shores, gates and landmarks lie and what sort of houses a block has. This file does the rest: blocks between the roads, houses along the kerbs, relay boxes, lamps, trees, cable poles, fences.
// All of it is done here, once, so that page and server only read finished numbers (src/shared/city/free.js). After a change: city-check.mjs, city-plan.mjs, and balance.mjs --city.
import { writeFileSync } from 'node:fs';
import { rng, smooth, Line, inPoly, area, corners, dots, clash, thin, outlines } from './city-geo.mjs';

const { min, max, abs, hypot, floor, round, sqrt } = Math, EDGE = 204, T = { x: 2, z: 0, r: 13 }, M = 416, O = -208, px = (x, z) => { const i = floor(x - O), j = floor(z - O); return i < 0 || j < 0 || i >= M || j >= M ? -1 : j * M + i; };       // rasters of one metre
const r1 = v => round(v * 10) / 10, r2 = v => round(v * 4) / 4, r4 = v => round(v * 1e4) / 1e4, unit = (x, z) => { const l = hypot(x, z) || 1; return [x / l, z / l]; };

export function make(D) {
  const say = [], warn = s => say.push('!! ' + s);
  /* ---- roads ---- */
  const roads = D.roads.map(r => { const pts = smooth(r.pts, 4); return { ...r, line: new Line(pts) }; }), road = id => roads.find(r => r.id === id) ?? (() => { throw new Error('no road ' + id); })();
  const gates = D.gates.map((g, i) => { const r = road(g.road), end = g.end === 0 ? 0 : r.line.len, at = r.line.at(end), s = end ? 1 : -1, d = unit(at.tx * s, at.tz * s); return { ...g, i, x: r1(at.x), z: r1(at.z), d: d.map(v => (abs(v) < 0.02 ? 0 : abs(v) > 0.9998 ? Math.sign(v) : r4(v))), half: g.half ?? r.half, r, end, s }; });

  /* ---- outline of our side: gates and corners in turn, clockwise ---- */
  const outline = [], kinds = [], corner = (x, z, kind) => { outline.push([x, z]); kinds.push(kind); };      // kind: of the stretch that begins there
  for (const o of D.outline) {
    if (o.gate !== undefined) {
      const g = gates[o.gate - 1], w = g.half + (o.neck ? 0.5 : 4), ex = -g.d[1] * w, ez = g.d[0] * w, bx = g.d[0] * o.neck, bz = g.d[1] * o.neck, next = o.kind ?? (o.neck ? 'quay' : 'wall');
      if (o.neck) corner(g.x - ex - bx, g.z - ez - bz, 'rail'); corner(g.x - ex, g.z - ez, 'gate'); corner(g.x + ex, g.z + ez, o.neck ? 'rail' : next); if (o.neck) corner(g.x + ex - bx, g.z + ez - bz, next);
    } else for (const p of o.soft ? smooth(o.pts, 12) : o.pts) corner(p[0], p[1], o.kind ?? 'wall');
  }
  for (const p of outline) { p[0] = r1(p[0]); p[1] = r1(p[1]); }
  const rim = new Line([...outline, outline[0]]), inside = (x, z) => inPoly(outline, x, z), strip = (x, z, more = 0) => gates.some(g => { const f = (x - g.x) * g.d[0] + (z - g.z) * g.d[1], s = abs((x - g.x) * g.d[1] - (z - g.z) * g.d[0]); return f > -2 && s < g.half + 4 + more; });

  /* ---- metres from the nearest kerb, for every square metre; what is water ---- */
  const clearAt = (x, z) => { let m = 1e9; for (const r of roads) { const d = r.line.dist(x, z) - r.half; if (d < m) m = d; } return m; }, wet = (x, z) => D.water.some(w => inPoly(w.pts, x, z));
  const kerb = new Float32Array(M * M), land = new Uint8Array(M * M), water = new Uint8Array(M * M); for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const x = O + i + 0.5, z = O + j + 0.5, c = j * M + i; kerb[c] = clearAt(x, z); land[c] = inside(x, z) ? 1 : 0; water[c] = wet(x, z) ? 1 : 0; }

  /* ---- the railway: brick arches, open where a road goes under it ---- */
  const walls = [], rail = D.rail ? { ...D.rail, line: new Line(smooth(D.rail.pts, 4)), open: [] } : null; if (rail) {
    let open = null; for (let t = 0; t <= rail.line.len; t += 0.5) { const p = rail.line.at(t), under = abs(p.x) < 215 && roads.find(r => r.line.dist(p.x, p.z) < r.half + (rail.verge ?? 2)); if (under && !open) open = { a: t, road: under.id }; else if (!under && open) { open.b = t; rail.open.push(open); open = null; } }
    const cuts = [0, ...rail.open.flatMap(o => [o.a, o.b]), rail.line.len]; for (let k = 0; k < cuts.length; k += 2) { const a = cuts[k], b = cuts[k + 1], n = max(1, round((b - a) / 12)); for (let q = 0; q < n; q++) { const ta = a + (b - a) * q / n - (q ? 0.4 : 0), tb = a + (b - a) * (q + 1) / n + (q < n - 1 ? 0.4 : 0), p = rail.line.at(ta), u = rail.line.at(tb), [tx, tz] = unit(u.x - p.x, u.z - p.z), x = (p.x + u.x) / 2, z = (p.z + u.z) / 2; if (max(abs(x), abs(z)) < 214) walls.push({ x: r1(x), z: r1(z), w: r1(hypot(u.x - p.x, u.z - p.z)), d: rail.wide, f: [r4(-tz), r4(tx)], h: rail.h }); } }
  }
  const railAt = (x, z) => (rail ? rail.line.dist(x, z) - rail.wide / 2 : 1e9);

  /* ---- blocks: pieces of land between the roads, each with the seed of a zone in it ---- */
  const label = new Int16Array(M * M).fill(-1), comps = [], able = c => land[c] && kerb[c] > 0, core = D.core ?? 47;
  const solidAt = (x, z) => railAt(x, z) < 0; for (let c = 0; c < M * M; c++) { if (label[c] >= 0 || !able(c)) continue; const x0 = O + c % M + 0.5, z0 = O + floor(c / M) + 0.5; if (solidAt(x0, z0)) continue; const id = comps.length, q = [c], C = { id, n: 0, zone: -1 }; label[c] = id; while (q.length) { const p = q.pop(); C.n++; for (const d of [1, -1, M, -M]) { const t = p + d; if (t < 0 || t >= M * M || label[t] >= 0 || !able(t) || solidAt(O + t % M + 0.5, O + floor(t / M) + 0.5)) continue; label[t] = id; q.push(t); } } comps.push(C); }
  const zones = D.zones.map((z, i) => ({ ...z, i })), coreZone = zones.findIndex(z => z.ring === 2);
  for (const z of zones) for (const [x, y] of z.at) { const c = label[px(x, y)]; if (z.ring === 2 && c < 0) continue; if (!(c >= 0)) { warn(`seed ${x},${y} of ${z.name} stands on a road or outside`); continue; } if (comps[c].zone >= 0 && comps[c].zone !== z.i) { const o = comps[c]; (o.more ??= [[o.at, o.zone]]).push([[x, y], z.i]); } else { comps[c].zone = z.i; comps[c].at = [x, y]; } }
  const zone = new Int16Array(M * M).fill(-1); for (let c = 0; c < M * M; c++) { const x = O + c % M + 0.5, z = O + floor(c / M) + 0.5; if (land[c] && hypot(x - T.x, z - T.z) < core) { zone[c] = coreZone; continue; } const k = label[c]; if (k < 0) continue; const C = comps[k]; if (C.more) { let m = 1e9; for (const [p, i] of C.more) { const d = hypot(p[0] - x, p[1] - z); if (d < m) { m = d; zone[c] = i; } } } else zone[c] = C.zone; }
  for (const C of comps) if (C.zone < 0 && C.n > 250) { const c = label.indexOf(C.id); warn(`nobody looks after ${C.n} m2 near ${O + c % M}, ${O + floor(c / M)}`); }
  const blockZone = zone.slice();                                      // without the roads: outlines for whoever draws; with them: who owns a cell
  { let q = []; for (let c = 0; c < M * M; c++) if (zone[c] >= 0) q.push(c); while (q.length) { const n = []; for (const c of q) for (const d of [1, -1, M, -M]) { const t = c + d, x = c % M; if (t < 0 || t >= M * M || zone[t] >= 0 || (d === 1 && x === M - 1) || (d === -1 && !x)) continue; if (!land[t]) { const X = O + t % M + 0.5, Z = O + floor(t / M) + 0.5; if (water[t] || max(abs(X), abs(Z)) > EDGE || rim.dist(X, Z) > 24) continue; } zone[t] = zone[c]; n.push(t); } q = n; } }
  const zoneAt = (x, z) => { const c = px(x, z); return c < 0 ? -1 : zone[c]; };
  const blocks = [], ofZone = zones.map(() => []); for (const z of zones) { const mask = Int8Array.from(blockZone, v => (v === z.i ? 1 : 0)); if (z.ring === 2) { ofZone[z.i].push(blocks.length); blocks.push(Array.from({ length: 24 }, (_, k) => [r1(T.x + core * Math.sin(k / 24 * 6.28319)), r1(T.z + core * Math.cos(k / 24 * 6.28319))])); continue; } for (const o of outlines(mask, M, 1)) { const p = o.map(([i, j]) => [i + O, j + O]); if (abs(area(p)) < 60) continue; const q = thin([...p, p[0]], 1.1).slice(0, -1); if (q.length < 3 || area(q) * area(p) < 0) continue; if (area(p) < 0 !== area(outlines(mask, M, 1)[0].map(([i, j]) => [i, j])) < 0) continue; ofZone[z.i].push(blocks.length); blocks.push(q); } }

  /* ---- houses ---- */
  const R = rng(D.seed), pick = (a, b) => a + R() * (b - a), houses = [], keep = [...(D.keep ?? []), ...D.depots.map(d => ({ x: d.x, z: d.z, r: d.air ? 10 : 6.5 }))], within = (p, x, z, m) => (p.r !== undefined ? hypot(x - p.x, z - p.z) < p.r + m : inPoly(p.pts, x, z) || new Line([...p.pts, p.pts[0]]).dist(x, z) < m);
  /** Does house b stand clear of kerbs, water, the railway, approach roads and other houses. */
  function fits(b, set, gap = 0.4, own = null) {
    for (const [x, z] of dots(b, 2)) { const c = px(x, z); if (c < 0 || max(abs(x), abs(z)) > EDGE || kerb[c] < set - 0.4 || water[c] || strip(x, z, 1.5) || hypot(x - T.x, z - T.z) < core - 1 || railAt(x, z) < (D.rail?.yard ?? 3) || keep.some(k => k.own !== own && within(k, x, z, 0.5))) return false; if (!land[c] && rim.dist(x, z) > 20) return false; for (let k = 0; k < 4; k++) { const e = px(x + [1.5, -1.5, 0, 0][k], z + [0, 0, 1.5, -1.5][k]); if (e >= 0 && water[e]) return false; } }
    return !houses.some(h => clash(b, h, gap));
  }
  const put = (b, rule) => { const f = rule.floors, n = round(pick(f[0], f[1] + (R() < (rule.high ?? 0) ? rule.extra ?? 3 : 0))), h = { ...b, x: r1(b.x), z: r1(b.z), w: r2(b.w), d: r2(b.d), f: b.f.map(r4), floors: b.floors ?? n, kind: b.kind ?? rule.kind, top: b.top }; houses.push(h); return h; };
  for (const b of D.houses ?? []) { const h = { floors: 4, ...b, f: unit(...b.f) }; if (!b.force && !fits(h, b.set ?? 1.5, 0.2, b.own)) warn(`the ${b.kind} at ${b.x}, ${b.z} does not fit`); put(h, { floors: [h.floors, h.floors], kind: h.kind }); }
  /** Rows of terraces with lanes between them, laid along the axes so that a file of people gets through every lane; the main roads cut across them at an angle. */
  function terraces(z, rule) {
    const own = (x, y) => { const c = px(x, y); return c >= 0 && zone[c] === z.i; }, [px0, pz0] = rule.phase ?? [0, 0]; for (let row = -204 + pz0; row < 204; row += 16) for (let col = -206 + px0; col < 204; ) { const len = rule.len[floor(R() * rule.len.length)]; let done = false; for (const w of [len, len - 4, len - 8, len - 12].filter(v => v >= 11)) for (const o of [0, 2, -2]) { if (done) break; const b = { x: col + w / 2, z: row + 8.25 + (o ? 0 : 0), w, d: 11.5, f: [0, 1] }; if (o || !own(b.x, b.z) || !own(b.x - w / 2 + 1, b.z) || !own(b.x + w / 2 - 1, b.z)) continue; if (!fits(b, rule.set ?? 2.5, 4)) continue; put(b, rule); col += w + 4.5; done = true; } if (!done) col += 4; else col = Math.ceil((col + 206 - px0 - 0.5) / 4) * 4 - 206 + px0; }
  }
  for (const z of zones) if (D.rules[z.rule]?.rows) terraces(z, D.rules[z.rule]);
  /** Along the kerbs, side by side. */
  const order = [...roads].sort((a, b) => (b.first ?? b.half) - (a.first ?? a.half)); for (const r of order) if (!r.bare) for (const side of r.sides ?? [1, -1]) for (let t = 0; t < r.line.len;) {
    const p = r.line.at(t), nx = -p.tz * side, nz = p.tx * side, zi = zoneAt(p.x + nx * (r.half + 7), p.z + nz * (r.half + 7)), z = zones[zi], rule = D.rules[D.ruleAt?.(p.x, p.z, r, z) ?? r.rule ?? z?.rule]; if (!z || !rule || rule.rows || z.ring === 2) { t += 2; continue; }
    const set = rule.set ?? 3; let done = 0; const want = pick(...rule.w), deep = pick(...rule.d);
    for (const w of [want, want * 0.8, rule.w[0]]) { if (done) break; for (const d of [deep, (deep + rule.d[0]) / 2, rule.d[0]]) { const m = r.line.at(t + w / 2), a = r.line.at(t), e = r.line.at(t + w), [tx, tz] = unit(e.x - a.x, e.z - a.z), fx = tz * side, fz = -tx * side, off = r.half + set + d / 2, b = { x: m.x - fx * off, z: m.z - fz * off, w, d, f: [fx, fz] }; if (t + w > r.line.len + 1 || !fits(b, set, rule.gap ?? 0.4)) continue; const lot = R() < (rule.lots ?? 0); if (!lot) put(b, rule); else keep.push({ pts: corners(b), lot: 1 }); done = w; break; } }
    t += done ? done + (R() < (rule.alley ?? 0.12) ? 4.5 : rule.gap ?? 0.4) : 1.5;
  }
  /** Courts behind the front row: a second one where the block is deep. */
  for (const z of zones) { const rule = D.rules[z.rule]; if (!rule?.back) continue; for (let y = -200; y < 204; y += 5) for (let x = -200; x < 204; x += 5) { if (zoneAt(x, y) !== z.i) continue; let m = 1e9, f = null; for (const r of roads) { const n = r.line.near(x, y); if (n.d - r.half < m) { m = n.d - r.half; const a = r.line.at(n.t); f = unit(a.x - x, a.z - y); } } if (m > 60) continue; const w = pick(...rule.back.w), d = pick(...rule.back.d); for (const k of [1, 0.75]) { const b = { x, z: y, w: w * k, d: d * k, f }; if (fits(b, 6, rule.back.gap ?? 3)) { put(b, { ...rule, ...rule.back }); break; } } } }
  D.finish?.({ houses, R });
  const inHouse = (x, z, m = 0) => houses.some(b => { const dx = x - b.x, dz = z - b.z; return abs(dx * b.f[1] - dz * b.f[0]) < b.w / 2 + m && abs(dx * b.f[0] + dz * b.f[1]) < b.d / 2 + m; }) || railAt(x, z) < m + 1;

  /* ---- what the light hangs on ---- */
  const depots = D.depots.map(d => [d.x, d.z, d.r ?? 8, d.air ? 1 : 0, d.always ? 1 : 0]); for (const [x, z, r] of depots) { const c = px(x, z); if (inHouse(x, z, 2.5) || !land[c]) warn(`depot at ${x}, ${z} has no room`); }
  const near = (list, x, z, m) => list.some(p => hypot(p[0] - x, p[1] - z) < m), relays = zones.map(z => { if (z.relay) return z.relay; let best = null, bd = 1e9; for (let j = 2; j < M - 2; j++) for (let i = 2; i < M - 2; i++) { const c = j * M + i; if (blockZone[c] !== z.i || kerb[c] < 0.9 || kerb[c] > 1.9) continue; const x = O + i + 0.5, y = O + j + 0.5, d = hypot(x - T.x, y - T.z); if (d > bd || !land[c] || inHouse(x, y, 0.9) || rim.dist(x, y) < 8 || near(depots, x, y, 10) || railAt(x, y) < 3) continue; bd = d; best = [x, y]; } if (!best) warn(`no place for the relay box of ${z.name}`); return best ?? z.at[0]; });
  const props = [], lamps = [], propKinds = ['street']; const prop = (t, x, z, ry, s, k) => { let n = propKinds.indexOf(k); if (n < 0) n = propKinds.push(k) - 1; props.push([t, r1(x), r1(z), round(ry * 100) / 100, round(s * 100) / 100, n]); };
  for (const r of order) if (!r.dark) { let k = 0; for (let t = 9; t < r.line.len - 4; t += r.lamps ?? 27, k++) { const p = r.line.at(t); for (const s of k % 2 ? [1, -1] : [-1, 1]) { const x = p.x - p.tz * s * (r.half + 0.8), z = p.z + p.tx * s * (r.half + 0.8), c = px(x, z); if (c < 0 || !land[c] || kerb[c] < 0.2 || rim.dist(x, z) < 1 || near(lamps, x, z, 14) || inHouse(x, z, 0.3) || near(relays, x, z, 2) || hypot(x - T.x, z - T.z) < 22 || keep.some(q => q.r && hypot(q.x - x, q.z - z) < q.r + 2)) continue; lamps.push([x, z]); prop(0, x, z, Math.atan2(p.x - x, p.z - z), 1, r.lamp ?? 'street'); break; } } }
  for (const [x, z, ry, k] of D.lamps ?? []) { lamps.push([x, z]); prop(0, x, z, ry, 1, k ?? 'street'); }
  const trees = []; for (const r of roads) if (r.trees) for (const s of [1, -1]) for (let t = 5; t < r.line.len - 3; t += r.trees) { const p = r.line.at(t), x = p.x - p.tz * s * (r.half + 1.5), z = p.z + p.tx * s * (r.half + 1.5), c = px(x, z); if (c < 0 || !land[c] || kerb[c] < 0.9 || rim.dist(x, z) < 2 || inHouse(x, z, 0.9) || near(lamps, x, z, 3) || near(relays, x, z, 3) || near(depots, x, z, 7) || near(trees, x, z, 6) || hypot(x - T.x, z - T.z) < 24) continue; trees.push([x, z]); prop(1, x, z, 0, 1 + R() * 0.35, r.tree ?? 'plane'); }
  for (const g of D.groves ?? []) for (let k = 0, n = 0; n < g.n && k < 4000; k++) { const a = R() * 6.2832, q = sqrt(R()) * g.r, x = g.x + Math.cos(a) * q, z = g.z + Math.sin(a) * q, c = px(x, z); if (g.ring && hypot(x - g.x, z - g.z) < g.ring) continue; if (c < 0 || !land[c] || kerb[c] < 1 || inHouse(x, z, 1.2) || near(trees, x, z, g.gap ?? 5) || near(depots, x, z, 9) || near(relays, x, z, 3) || keep.some(q => !q.lot && q.path && within(q, x, z, 1))) continue; trees.push([x, z]); prop(1, x, z, 0, 0.9 + R() * 0.5, g.kind); n++; }

  /* ---- a web of points on the roads, to find ways along them: cables from the lighthouse, and the way home from each gate ---- */
  const web = []; roads.forEach((r, k) => { r.from = web.length; const n = max(1, round(r.line.len / 5)); for (let i = 0; i <= n; i++) { const p = r.line.at(r.line.len * i / n); web.push({ r, x: p.x, z: p.z, tx: p.tx, tz: p.tz, to: [] }); if (i) { const a = web.length - 1; web[a].to.push(a - 1); web[a - 1].to.push(a); } } });
  web.forEach((a, i) => web.forEach((b, j) => { if (j > i && a.r !== b.r && hypot(a.x - b.x, a.z - b.z) < max(a.r.half, b.r.half, 5) * 0.9 + 1) { a.to.push(j); b.to.push(i); } }));
  const walk = (() => { const d = new Float64Array(web.length).fill(1e9), up = new Int32Array(web.length).fill(-1), left = new Set(web.keys()); web.forEach((p, i) => { const q = hypot(p.x - T.x, p.z - T.z); if (q < core + 8) d[i] = q; }); while (left.size) { let b = -1; for (const i of left) if (b < 0 || d[i] < d[b]) b = i; left.delete(b); if (d[b] > 1e8) break; for (const t of web[b].to) { const e = d[b] + hypot(web[t].x - web[b].x, web[t].z - web[b].z); if (e < d[t]) { d[t] = e; up[t] = b; } } } return { d, up }; })();
  web.forEach((p, i) => { if (walk.d[i] > 1e8 && land[px(p.x, p.z)]) warn(`road ${p.r.id} hangs loose at ${r1(p.x)}, ${r1(p.z)}`); });
  const lanes = gates.map(g => { let i = g.end ? g.r.from + max(1, round(g.r.line.len / 5)) : g.r.from; const pts = [[g.x, g.z]]; while (i >= 0) { if (hypot(web[i].x - g.x, web[i].z - g.z) > 2) pts.push([web[i].x, web[i].z]); i = walk.up[i]; } pts.push([T.x + (pts.at(-1)[0] - T.x) * 0.4, T.z + (pts.at(-1)[1] - T.z) * 0.4]); const L = new Line(pts); return Array.from({ length: 12 }, (_, k) => { const p = L.at(min(L.len, k * 10)); return [r1(p.x), r1(p.z)]; }); });
  const free = (x, z, X, Z) => { for (let k = 0; k <= 12; k++) if (inHouse(x + (X - x) * k / 12, z + (Z - z) * k / 12)) return false; return true; };
  const poles = [], poleOf = new Map(), STEP = D.poles ?? 5; const poleAt = i => { if (i < 0) return -1; if (poleOf.has(i)) return poleOf.get(i); const p = web[i]; let spot = null; for (const s of [p.r.wire ?? 1, -(p.r.wire ?? 1)]) for (const o of [0.7, 1.4, 2.2]) { if (spot) break; const x = p.x - p.tz * s * (p.r.half + o), z = p.z + p.tx * s * (p.r.half + o), c = px(x, z); if (c >= 0 && land[c] && kerb[c] > 0.3 && !inHouse(x, z, 0.2)) spot = [x, z]; }
    const way = [i]; while (way.length <= STEP && way.at(-1) >= 0) way.push(walk.up[way.at(-1)]); let parent = -2; for (let k = way.length - 1; k > 0 && parent === -2; k--) { const q = poleAt(way[k]), [x, z] = q < 0 ? [T.x, T.z] : poles[q]; if (k === 1 || !spot || free(spot[0], spot[1], x, z)) parent = q; }      // the longest span that does not go through a house
    if (!spot) { poleOf.set(i, parent); return parent; } const near = poles.findIndex(q => hypot(q[0] - spot[0], q[1] - spot[1]) < 7); const id = near >= 0 ? near : poles.push([r1(spot[0]), r1(spot[1]), parent]) - 1; poleOf.set(i, id); return id; };
  const pole = relays.map((o, k) => { if (zones[k].ring === 2) return -1; let b = -1, m = 1e9; web.forEach((p, i) => { const d = hypot(p.x - o[0], p.z - o[1]) + walk.d[i] * 0.05; if (d < m) { m = d; b = i; } }); return poleAt(b); });

  { const used = new Set(); for (let k of pole) while (k >= 0) { used.add(k); k = poles[k][2]; } const now = poles.map(() => -1); let n = 0; poles.forEach((p, i) => { if (used.has(i)) now[i] = n++; }); const kept = poles.filter((p, i) => used.has(i)).map(([x, z, up]) => [x, z, up < 0 ? -1 : now[up]]); poles.splice(0, poles.length, ...kept); pole.forEach((k, i) => { if (k >= 0) pole[i] = now[k]; }); }

  /* ---- where our side ends on open ground: what stands there is for whoever draws ---- */
  const edge = []; { let run = null; const flush = () => { if (run && run.pts.length > 1) { const p = thin(run.pts, 0.5); edge.push({ kind: run.kind, pts: p.map(q => q.map(r1)) }); } run = null; }; outline.forEach((a, k) => { const b = outline[(k + 1) % outline.length], kind = kinds[k], l = hypot(b[0] - a[0], b[1] - a[1]); if (kind === 'gate') { flush(); return; } for (let t = 0; t <= l; t += 1) { const x = a[0] + (b[0] - a[0]) * t / l, z = a[1] + (b[1] - a[1]) * t / l, free = !inHouse(x, z, 0.1); if (!free || (run && run.kind !== kind)) flush(); if (free) (run ??= { kind, pts: [] }).pts.push([x, z]); } if (run) run.pts.push([...b]); }); flush(); }
  /* roads that go on beyond our line without a gate: shut for good */
  const stops = []; for (const r of roads) for (const end of [0, r.line.len]) { const p = r.line.at(end), s = end ? 1 : -1; if (gates.some(g => g.r === r && g.end === end) || land[px(p.x, p.z)]) continue; let t = end; while (t > 0 && t < r.line.len + 1 && !land[px(r.line.at(t).x, r.line.at(t).z)]) t -= s; const q = r.line.at(t); stops.push({ x: r1(q.x), z: r1(q.z), d: [r4(q.tx * s), r4(q.tz * s)], half: r.half, road: r.id }); }

  /* ---- numbers for the file ---- */
  const cells = []; { let v = -2, n = 0; const push = () => { if (n) cells.push(v.toString(36) + (n > 1 ? '.' + n.toString(36) : '')); }; for (let c = 0; c < 25600; c++) { const x = c % 160 * 4 - 318, z = floor(c / 160) * 4 - 318, k = max(abs(x), abs(z)) < EDGE ? zoneAt(x, z) + 1 : 0; if (k === v) n++; else { push(); v = k; n = 1; } } push(); }
  const kindList = [...new Set(houses.map(h => h.kind))], X = outline.map(p => p[0]), Z = outline.map(p => p[1]);
  const landmarks = [{ type: 'tower', kind: 'silent', x: T.x, z: T.z, r: T.r, role: D.towerRole }, ...(rail ? [{ type: 'viaduct', kind: 'brick', pts: thin(rail.line.pts, 0.25).map(p => p.map(r1)), half: rail.wide / 2, h: rail.h, role: rail.role }, ...rail.open.map(o => { const p = rail.line.at((o.a + o.b) / 2); return { type: 'viaduct', kind: 'girder', x: r1(p.x), z: r1(p.z), d: [r4(p.tx), r4(p.tz)], len: r1(o.b - o.a), road: o.road, role: '桥洞：北面的尸潮只能从这里过来' }; })] : []), ...D.landmarks.map(m => (typeof m === 'function' ? m({ road, gates, Line, rail }) : m))].flat().map(m => JSON.parse(JSON.stringify(m, (k, v) => (typeof v === 'number' ? (k === 'd' ? r4(v) : round(v * 1e4) / 1e4) : v))));
  const out = {
    id: D.id, name: D.name, seed: D.seed, zones: zones.map(z => ({ ring: z.ring, kind: z.kind, name: z.name, relay: relays[z.i], pole: pole[z.i], blocks: ofZone[z.i] })), blocks, cells: cells.join(' '), kinds: kindList,
    houses: houses.map(h => [h.x, h.z, h.w, h.d, h.f[0], h.f[1], h.floors, kindList.indexOf(h.kind), ...(h.top ? [h.top] : [])]), walls: walls.map(w => [w.x, w.z, w.w, w.d, w.f[0], w.f[1], w.h]), outline,
    gates: gates.map(g => ({ x: g.x, z: g.z, d: g.d, half: g.half, side: g.side, name: g.name, road: g.road })), mid: lanes.map(l => l[10]), lanes, helipad: D.helipad ?? null, depots, props, propKinds,
    roads: roads.map(r => ({ id: r.id, name: r.name, kind: r.kind, half: r.half, pts: thin(r.line.pts, 0.2).map(p => p.map(r1)) })), water: D.water.map(w => ({ kind: w.kind, pts: w.pts.map(p => p.map(r1)) })), landmarks, decor: D.decor?.({ road, Line }) ?? [], edge, fences: edge.filter(e => e.kind !== 'rail').flatMap(e => e.pts.slice(1).map((p, i) => [...e.pts[i], ...p])), stops, poles, bounds: { x0: min(...X), x1: max(...X), z0: min(...Z), z1: max(...Z) },
  };
  say.push(`${D.id}: ${zones.length} blocks, ${houses.length} houses (${kindList.map(k => k + ' ' + houses.filter(h => h.kind === k).length).join(', ')}), ${lamps.length} lamps, ${trees.length} trees, ${poles.length} poles, ${gates.length} gates, ${stops.length} stops`);
  return { out, say };
}
const compact = v => JSON.stringify(v).replace(/"(\w+)":/g, '$1:');
if (process.argv[1].endsWith('city-make.mjs')) for (const id of process.argv.length > 2 ? process.argv.slice(2) : ['shanghai', 'tokyo']) {
  const { default: D } = await import(`./city-${id}.mjs`), { out, say } = make(D), body = Object.entries(out).map(([k, v]) => `  ${k}: ${compact(v)},`).join('\n');
  writeFileSync(new URL(`../src/shared/city/${id}.js`, import.meta.url), `// Written by tools/city-make.mjs from tools/city-${id}.mjs: change the design there, not the numbers here.\nimport { freePlan } from './free.js';\n\nconst D = {\n${body}\n};\nexport const plan = () => freePlan(D);\n`); console.log(say.join('\n'));
}
