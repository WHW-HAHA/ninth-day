// The god view (GDD C.35, C-100): the camera looks for the hottest fight by itself. It looks long, moves rarely and gently, and never does anything that turns a stomach: no turning, no tilting, no shaking.
// createWatch() is the whole of it as plain numbers, no page and no three.js, so that tools/director-check.mjs can run it over whole matches; the page hands it events, a second's clock and the rig (main.js),
// the words and buttons are in watch-ui.js. Nothing here touches the rules: the heat is worked out on the page from what the match says anyway.

const { hypot, min, max, abs, sin, cos, atan2, PI } = Math, TAN = Math.tan(PI / 12), PITCH = 55 * PI / 180, clamp = (v, a, b) => min(b, max(a, v));
export const WATCH = {
  stay: 12, lead: 1.5, eager: 1, calm: 30, hold: 3, least: 25,        // eager: right after a move it must be that much hotter still (2.5 times at 12 s, 1.5 from 30 s on), so that it does not hop. The rest: seconds at one place at least; another one must be so much hotter, for so many seconds on end, and hot at all
  urgent: 30, settle: 6,                                               // what has a claim (the boss sets out, shells coming in) jumps the queue at most every so many seconds, and never cuts a look short; nothing follows on the heels of another move
  owed: 15,                                                            // what everybody must have seen (C-137: a barricade or a line falls, a boss breaks into the inner blocks) is in the picture within so many seconds; it waits for the 12 s like everything else
  quiet: 8, few: 6, spark: 2, burst: 5,                                // so many seconds without a fight in the picture and it goes wherever there is one, however small. burst: what one second counts at most then, a fight that goes on is worth more than one salvo; few: the least of that in 5 s; spark: what in one second still is a fight
  same: 38,                                                            // metres: what is as near as that is the same place
  pan: 32, slow: 2.6,                                                  // near places: metres a second at the fastest point of a move, and seconds it takes at least. The rule is 60; half of it is easier on the eye
  dim: 0.4, dark: [0.16, 0.22],                                        // far places: seconds of the blink, and when in it the picture is quite dark (that is when it jumps)
  drift: 3, roam: 15,                                                  // while it looks: metres a second along with the fight, and how far from the place itself
  height: 1.12, boss: 1.38, rise: 3, step: 0.3,                        // the wheel's number it likes, and with the boss in sight; seconds a change of height takes, and how much of a change it may be
  back: 6,                                                             // seconds after the last touch of a hand until it takes over again
  brawl: { r: 34, guns: 70, squads: 4, full: 60, worth: 10, ahead: 80, wide: 50 },   // for the very first look, both sides in one place: metres around it, metres to a squad that can reach it, squads and bodies that are enough, and what that is worth in the coin of burst. ahead, wide: where before a gate those gather who come next
  bins: 5, steady: 0.12,                                               // seconds of fighting that count; and how fast the long memory of a place follows (about 8 s): one salvo is no fight, and a lull of a second no end of it
  blast: { cannon: 5, rocket: 8, bazooka: 4, strike: 3, canister: 4, bomb: 10, shell: 15, stomp: 15, acid: 1 }, kill: 1, down: 20, hurt: 40, gate: 260, broken: 60, dark_: 30, fall: 30, chief: 45, lost: 80, called: 60,
};
const ease = k => k * k * k * (k * (k * 6 - 15) + 10);                 // slow, fast, slow; its fastest point is 1.875 times the average

/** Places worth a name: every gate (a little outside it, where they come from) and every block. { key, x, z, gate or zone } */
export function placesOf(L) {
  const out = L.GATES.map((g, i) => ({ key: 'gate:' + i, x: g.x + g.d[0] * 9, z: g.z + g.d[1] * 9, gate: i }));
  L.zones.forEach((o, i) => { const [x0, z0, x1, z1] = o.rect, core = o.ring === 2; out.push({ key: 'zone:' + i, x: core ? L.TOWER.x : (o.relay[0] + (x0 + x1) / 2) / 2, z: core ? L.TOWER.z : (o.relay[1] + (z0 + z1) / 2) / 2, zone: i }); }); return out;
}

export function createWatch(L, { log = null } = {}) {
  const P = placesOf(L).map(p => ({ ...p, n: new Float32Array(WATCH.bins), sx: new Float32Array(WATCH.bins), sz: new Float32Array(WATCH.bins), f: new Float32Array(WATCH.bins), fray: 0, heat: 0, warm: 0, lead: 0 })), hp = [], wall = [];
  let bin = 0, now = 0, clock = 0, cur = null, since = 0, moved = -1e9, broke = -1e9, urgent = null, move = null, vx = 0, vz = 0, lift = null, hand = -1, mine = false, last = null, chief = null, owed = [], deep = 0, still = 0, seen = 0; const eye = { d: 190, aspect: 1.6 };       // deep: how far in the boss has come; still: seconds without a fight in the picture; seen: what this second has shown; eye: the picture
  const W = { x: 0, z: 0, veil: 0, places: P, get at() { return cur; }, get taken() { return hand >= 0; }, get now() { return now; }, get chief() { return !!chief; }, get back() { return hand < 0 ? 0 : max(0, WATCH.back - (now - hand)); } };
  const near = (x, z) => { let b = null, bd = 90; for (const p of P) { const d = hypot(p.x - x, p.z - z) - (p.gate !== undefined ? 16 : 0); if (d < bd) { bd = d; b = p; } } return b; };
  /** Is x, z in the picture, and not just at its rim? The street is seen at a slant: more of it above the middle than below. */
  const sees = (x, z, k = 0.9) => { const dz = z - W.z, w = (eye.d - dz * cos(PITCH)) * TAN * k; return abs(x - W.x) < w * eye.aspect && abs(dz) * sin(PITCH) < w; };
  /** Something everybody must see. rank: what goes first when there are two. */
  const owe = (x, z, rank, foe = false) => { owed.push({ x, z, rank, foe, t: now }); };
  const due = () => { let b = null, bv = 0; for (const o of owed) { let v = o.rank; for (const q of owed) if (q !== o && abs(q.x - o.x) < 80 && abs(q.z - o.z) < 45) v += 0.2; if (v > bv) { bv = v; b = o; } } return b && near(b.x, b.z); };       // two that fit into one picture before one alone; else the older one
  /** Something hot at x, z. fight: somebody shoots or bleeds, it is not just a horde at a barricade nobody holds. rush: it cannot wait. */
  function note(x, z, w, fight = false, rush = false) { if (!(w > 0)) return; if (fight && sees(x, z)) seen += w; const p = near(x, z); if (!p) return; if (fight) p.f[bin] += w; p.n[bin] += w; p.sx[bin] += x * w; p.sz[bin] += z * w; if (rush) urgent = { p, x, z, t: now }; }
  const mid = p => { let n = 0, x = 0, z = 0; for (let i = 0; i < WATCH.bins; i++) { n += p.n[i]; x += p.sx[i]; z += p.sz[i]; } if (n < 1) return [p.x, p.z]; x = x / n - p.x; z = z / n - p.z; const l = hypot(x, z), k = l > WATCH.roam ? WATCH.roam / l : 1; return [p.x + x * k, p.z + z * k]; };
  /** Off to another place: a slow pan when it is within half a screen, else a blink. why: 'start', 'heat', 'quiet', 'rush', 'owed', 'user', 'back'. */
  function go(p, why, rig, aspect) {
    const [x, z] = mid(p), dx = x - W.x, dz = z - W.z, wide = rig.d * TAN * aspect, high = rig.d * TAN / sin(PITCH), low = why === 'start' && !mine && rig.zoom > cap(rig), far = low || abs(dx) > wide || abs(dz) > high, d = hypot(dx, dz); log?.({ t: now, key: p.key, why, far, d, from: cur?.key });
    cur = p; since = moved = now; if (why === 'rush' || why === 'owed') broke = now; urgent = null; still = 0; vx = vz = 0; for (const q of P) q.lead = 0;
    move = far ? { t: 0, T: WATCH.dim, x, z, cut: false, low } : { t: 0, T: max(WATCH.slow, 1.875 * d / WATCH.pan), x0: W.x, z0: W.z, x, z, pan: true }; if (!low) aimHeight(rig);
  }
  const cap = rig => rig.zmax > 1.6 ? 0.49 * rig.zmax : 9;                // above that the picture begins to lean over into the view of the whole city (stage.js)
  function aimHeight(rig) { if (mine) return; const want = clamp(min(cap(rig), chief && hypot(chief.x - (cur?.x ?? 0), chief.z - (cur?.z ?? 0)) < 60 ? WATCH.boss : WATCH.height), rig.zoom * (1 - WATCH.step), rig.zoom * (1 + WATCH.step)); if (abs(want / rig.zoom - 1) > 0.04) lift = { t: 0, a: rig.zoom, b: want }; }
  const hottest = () => { let b = P[0]; for (const p of P) if (p.heat > b.heat) b = p; return b; };
  const here = () => { let h = max(cur?.heat ?? 0, cur?.warm ?? 0); for (const p of P) if (hypot(p.x - W.x, p.z - W.z) < WATCH.same) h = max(h, p.heat, p.warm); return h; };
  /** Where to begin: where they are at it, by what has been heard in the last seconds and by who stands where now (a link into the middle of a match has heard nothing yet); else the gate they come to next: the hot ones, or between waves the one with the most of them before it, those the lighthouse points at counting double; else the lighthouse. */
  function first(s) {
    const core = P.find(p => p.zone !== undefined && L.zones[p.zone].ring === 2) ?? P[0], B = WATCH.brawl, F = s?.field, N = L.grid?.n, H = N * 2, T = L.TOWER; let best = null, v = 1;
    const crowd = (x, z, r) => { let n = 0; if (F?.walkers && N) for (let b = z - r; b <= z + r; b += 4) for (let a = x - r; a <= x + r; a += 4) { const i = (a + H) >> 2, j = (b + H) >> 2; if (i >= 0 && j >= 0 && i < N && j < N) n += F.walkers[j * N + i] + F.runners[j * N + i]; } return n; };
    for (const p of P) { let guns = 0; for (const q of s?.players ?? []) if (!q.down && hypot(q.x - p.x, q.z - p.z) < B.guns) guns++; const h = p.fray + (guns && min(guns, B.squads) / B.squads * min(1, crowd(p.x, p.z, B.r) / B.full) * B.worth); if (h > v) { v = h; best = p; } } if (best || !s?.gates) return best ?? core;
    const hot = s.gates.some(g => g.hot); v = 0; for (const p of P) { const g = L.GATES[p.gate]; if (!g || g.line || hot && !s.gates[p.gate].hot) continue; const a = atan2(g.x - T.x, g.z - T.z), n = (1 + crowd(g.x + g.d[0] * B.ahead, g.z + g.d[1] * B.ahead, B.wide)) * (s.tower?.beams?.some(b => cos(b.a - a) > 0.9995) ? 2 : 1); if (n > v) { v = n; best = p; } }
    return best ?? core;
  }
  /** Once a second: how hot it is everywhere. */
  function tally(s) {
    s.players.forEach((p, i) => { const was = hp[i] ?? p.hp; if (p.hp < was) note(p.x, p.z, (was - p.hp) / p.maxHp * WATCH.hurt, true); hp[i] = p.hp; }); s.gates.forEach((g, i) => { const was = wall[i] ?? g.hp; if (g.hp < was) { const o = L.GATES[i]; note(o.x, o.z, (was - g.hp) / g.maxHp * WATCH.gate); } wall[i] = g.hp; });
    chief = null; for (const f of s.foes) if (f.type === 'boss' || f.type === 'siege') { chief = f; note(f.x, f.z, WATCH.chief); }
    if (!chief) deep = 0; else { const r = L.zones[L.zoneAt(chief.x, chief.z)]?.ring ?? 0; for (const o of owed) if (o.foe) { o.x = chief.x; o.z = chief.z; } if (r > deep) { deep = r; owe(chief.x, chief.z, 2, true); } }
    for (const p of P) { p.heat = p.fray = 0; for (let i = 0; i < WATCH.bins; i++) { p.heat += p.n[i]; p.fray += min(WATCH.burst, p.f[i]); } p.warm += (p.heat - p.warm) * WATCH.steady; } bin = (bin + 1) % WATCH.bins; for (const p of P) p.n[bin] = p.sx[bin] = p.sz[bin] = p.f[bin] = 0;
  }
  /** What everybody must see and has not yet. Asked every frame while there is any: with 12 s for a look there is not a second to lose. */
  function pay(rig, aspect) {
    if (!W.veil) owed = owed.filter(o => now - o.t < WATCH.owed && !sees(o.x, o.z)); if (move || hand >= 0 || now - moved < WATCH.stay || now - since < WATCH.settle) return;       // 12 s from the start of the last move on: a place it panned to was in the picture all the way
    const p = due(); if (p) go(p, 'owed', rig, aspect);
  }
  /** ... and whether to go. */
  function second(s, rig, aspect) {
    tally(s); still = seen >= WATCH.spark ? 0 : still + 1; seen = 0; if (hand >= 0) return; const h = here(), dull = still >= WATCH.quiet - WATCH.hold, away = p => hypot(p.x - W.x, p.z - W.z) >= WATCH.same; let best = null; const bar = WATCH.lead + WATCH.eager * clamp((WATCH.calm - (now - since)) / (WATCH.calm - WATCH.stay), 0, 1);
    for (const p of P) { p.lead = (dull ? p.fray > WATCH.few : min(p.heat, p.warm * 2) > max(WATCH.least, h * bar)) && away(p) ? p.lead + 1 : 0; if (p.lead >= WATCH.hold && (!best || (dull ? p.fray > best.fray : p.heat > best.heat))) best = p; }
    if (urgent && now - urgent.t > 4) urgent = null; if (move) return;
    if (urgent && away(urgent.p) && now - broke >= WATCH.urgent && now - since >= WATCH.stay) return go(urgent.p, 'rush', rig, aspect);
    if (best && now - since >= WATCH.stay) go(best, dull ? 'quiet' : 'heat', rig, aspect); else if (chief && !lift && rig.zoom < WATCH.boss * 0.9 && hypot(chief.x - W.x, chief.z - W.z) < 50) aimHeight(rig);
  }
  return Object.assign(W, {
    note,
    /** What the match has just said. */
    hear(list, s) {
      for (const e of list) switch (e.t) {
        case 'kills': note(e.x, e.z, e.n * WATCH.kill, true); break; case 'blast': note(e.x, e.z, WATCH.blast[e.w] ?? 3, true); break; case 'playerDown': note(e.x, e.z, WATCH.down, true); break;
        case 'gateBreak': last = L.GATES[e.gate]; note(last.x, last.z, WATCH.broken); break; case 'zoneDark': { const o = L.zones[e.zone]; note(...o.relay, WATCH.dark_); break; }
        case 'lineLost': if (last) { note(last.x, last.z, WATCH.lost); owe(last.x, last.z, 3); } break; case 'support': note(e.x, e.z, WATCH.called, false, true); break; case 'foeSpawn': if (e.type === 'boss' || e.type === 'siege') note(e.x, e.z, WATCH.chief, false, true); break;
      }
    },
    /** A house comes down (src/game/ruin.js). */
    fell(x, z, n) { note(x, z, WATCH.fall * min(2, n / 4)); },
    /** Begins at x, z, where the picture is now. s: the match, for where to begin while nothing has been heard yet. */
    start(x, z, rig, aspect, s) { W.x = x; W.z = z; W.veil = 0; cur = null; hand = -1; mine = false; move = lift = null; urgent = null; since = moved = now; broke = -1e9; owed = []; still = seen = 0; eye.d = rig.d; eye.aspect = aspect; go(first(s), 'start', rig, aspect); },
    /** Another match. */
    clear() { hp.length = wall.length = 0; last = chief = urgent = null; owed = []; deep = still = seen = 0; for (const p of P) { p.n.fill(0); p.sx.fill(0); p.sz.fill(0); p.f.fill(0); p.fray = p.heat = p.warm = p.lead = 0; } },
    /** Somebody wants to see this one now. */
    look(key, rig, aspect) { const p = P.find(p => p.key === key); if (!p) return false; W.x = rig.x; W.z = rig.z; hand = -1; go(p, 'user', rig, aspect); return true; },
    /** A hand is on the camera (true), or has let go of it. */
    take(on) { if (on) { hand = now; move = lift = null; W.veil = 0; } },
    /** Back to work at once, not after WATCH.back seconds. */
    resume() { if (hand >= 0) hand = now - WATCH.back; },
    /** The wheel: from now on the height is the player's business. */
    wheel() { mine = true; lift = null; },
    /** Once a frame while nobody looks through it: only keeps the books, so that it knows where to go when it is switched on. */
    idle(dt, s) { clock += dt; if (clock >= 1) { clock = clock > 2 ? 0 : clock - 1; tally(s); } },
    /** Once a frame. rig: { x, z, d, zoom }. Returns { x, z, cut } for the rig, and sets rig.zoom; while a hand is on the camera it only counts. */
    update(dt, s, rig, aspect) {
      now += dt; clock += dt; eye.d = rig.d; eye.aspect = aspect; let cut = false; if (clock >= 1) { clock -= 1; if (clock > 1) clock = 0; second(s, rig, aspect); } if (owed.length) pay(rig, aspect);
      if (hand >= 0) { W.x = rig.x; W.z = rig.z; if (now - hand < WATCH.back) return { x: W.x, z: W.z, cut: false }; hand = -1; const n = near(W.x, W.z), b = hottest(); since = moved = now; const o = due(); if (o) go(o, 'owed', rig, aspect); else if (n && here() * WATCH.lead >= b.heat) { cur = n; log?.({ t: now, key: n.key, why: 'stay', far: false, d: 0 }); } else go(b, 'back', rig, aspect); }
      if (move) { const m = move; m.t += dt; if (m.pan) { const k = ease(min(1, m.t / m.T)); W.x = m.x0 + (m.x - m.x0) * k; W.z = m.z0 + (m.z - m.z0) * k; }
        else { const [a, b] = WATCH.dark; if (!m.cut && m.t >= a) { m.cut = cut = true; W.x = m.x; W.z = m.z; if (m.low) rig.zoom = min(cap(rig), WATCH.height); } W.veil = m.t < a ? min(1, m.t / a) : m.t < b ? 1 : max(0, 1 - (m.t - b) / (m.T - b)); } if (m.t >= m.T) { move = null; W.veil = 0; since = now; } }
      else if (cur) { const [x, z] = mid(cur), dx = x - W.x, dz = z - W.z, d = hypot(dx, dz), v = min(WATCH.drift, d * 0.22), k = min(1, dt * 0.7); vx += ((d > 0.5 ? dx / d * v : 0) - vx) * k; vz += ((d > 0.5 ? dz / d * v : 0) - vz) * k; W.x += vx * dt; W.z += vz * dt; }
      if (lift) { lift.t += dt; const k = ease(min(1, lift.t / WATCH.rise)); rig.zoom = lift.a * (lift.b / lift.a) ** k; if (k >= 1) lift = null; }
      return { x: W.x, z: W.z, cut };
    },
  });
}
