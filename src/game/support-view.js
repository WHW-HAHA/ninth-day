// Jets and naval guns (GDD C.30) as everybody sees and hears them: the red flare and its smoke, the marked ground with its clock, the pair that flies over, the shells coming in from the sea.
// Read from state.support, so that whoever joins late sees the same ground marked; the events only add what happens once. How it is asked for: support-aim.js. The numbers: SUPPORT in constants.js.
// Draws of its own: aircraft 1, their shadow 1 (jets.js). All the rest goes through the pools of fx.js, the marks and the guides.
import { SUPPORT, DT } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';
import { CALLS, supportGap } from '../sim/index.js';
import { BAND, ZONE } from './guides.js';
import { DUST, SMOKE as GLOW, HEAD, SHOCK, FLASH, JET } from './fx.js';
import { createJets } from './jets.js';
import { roofAt, groundY } from './world.js';
import { DAY } from './day.js';
import { T } from './text.js';

const { sin, cos, hypot, max, min, random, PI } = Math, clamp = (v, a, b) => min(b, max(a, v)), J = SUPPORT.kinds.jets, N = SUPPORT.kinds.guns, TAU = PI * 2;
const RED = DAY ? [0.80, 0.045, 0.02] : [1.35, 0.075, 0.035], SMOKE = DAY ? [0.62, 0.05, 0.035] : [1.9, 0.10, 0.06];
const FAR = 330, LEAD = 20, APART = 8.5, BEHIND = 24, LOW = 44, HIGH = 104, CLEAR = 15;      // metres: where the pair comes into being before the strip; how far ahead of its bombs it looks (what flies high seems further up the picture than it is); between the two, sideways and lengthways; how low, how high, how much over a roof
const FLARE = 0.75;                                                     // seconds the red light flies

export function createSupportView({ fx, audio, actors, cues, rig, stage, sight, say }) {
  const jets = createJets(stage.scene, fx.uT), run = {}, hud = document.getElementById('hud'), $ = q => document.querySelector(q), G = fx.guides; let t = 0, tick = -1, me = 0, live = false;
  const near = (x, z, pad = 1.4) => Math.abs(x - rig.focus.x) < rig.radius * 1.9 * pad && Math.abs(z - rig.focus.z) < rig.radius * 1.4 * pad, ground = (x, z) => groundY(x, z) + 0.25;
  const label = () => { const e = document.createElement('div'); e.className = 'tag big call'; e.innerHTML = '<span><b></b></span>'; e.style.opacity = 0; $('#tags').append(e); return e; }, v = stage.camera.position.clone();
  const mid = (k, o) => (k === 'jets' ? [o.x + sin(o.dir) * J.len / 2, o.z + cos(o.dir) * J.len / 2] : [o.x, o.z]);

  /** One of them is on its way: works out what does not change any more. */
  function begin(k, o) {
    const r = run[k] = { k, o: { x: o.x, z: o.z, dir: o.dir }, at: o.at, end: o.end, t0: t + (o.at - tick) * DT, over: 0, sys: o.arsenal, puff: 0, fired: 0, roar: false, brr: false, lit: t };
    if (k === 'jets') { const need = [], dx = sin(o.dir), dz = cos(o.dir); for (let s = -FAR; s <= FAR + 200; s += 10) { let h = 0; for (const w of [-12, 0, 12]) h = max(h, roofAt(o.x + dx * s + dz * w, o.z + dz * s - dx * w, 6)); need.push(clamp(h + CLEAR, LOW, HIGH)); } r.high = need.map((_, i) => { let a = 0, n = 0; for (let j = -6; j <= 6; j++) { const h = max(...need.slice(clamp(i + j - 4, 0, need.length - 1), clamp(i + j + 5, 1, need.length))); a += h; n++; } return a / n; }); r.last = [null, null]; }      // over the roofs, and smoothly
    return r;
  }
  const high = (r, s) => { const q = clamp((s + FAR) / 10, 0, r.high.length - 1.01), i = Math.floor(q); return r.high[i] + (r.high[i + 1] - r.high[i]) * (q - i); };

  /** Smoke that everybody can see: where the flare lies until the first one lands. */
  function smoke(r, dt) {
    if (t < r.lit || !near(r.o.x, r.o.z)) return; const { x, z } = r.o, y = groundY(x, z); if (!DAY) fx.hold(x, y + 1.2, z, 17, 95 + 25 * sin(t * 23), 1, 0.10, 0.05); r.puff += dt; for (const gap = fx.whole() ? 0.5 : 0.15; r.puff > gap; r.puff -= gap) fx.ranked(2, () => fx.put(DUST, x + random() - 0.5, y + 0.5, z + random() - 0.5, 0.6 + random(), 4.6 + random() * 1.6, -0.4 - random() * 0.5, 2.6 + random(), 0.7, 3.6 + random() * 1.4, ...SMOKE, 0, 0.35)); if (!DAY && random() < 0.12) fx.ranked(2, () => fx.put(GLOW, x, y + 0.6, z, 0.4, 3.6, -0.3, 1.5, 0.6, 2.6, 0.9, 0.05, 0.03, 0, 0.35));
  }
  /** The pair over the strip. s: metres along the line, 0 where it was marked. */
  function fly(r, dt) {
    const { x, z, dir } = r.o, dx = sin(dir), dz = cos(dir), S0 = (t - r.t0) * J.speed, S = S0 + LEAD + 0.7 * dz * high(r, S0); if (S < -FAR || S > FAR + 160) { jets.show(null); return S > FAR; }
    const list = [0, 1].map(i => { const s = S - i * BEHIND, w = (i ? 1 : -1) * APART, y = high(r, s) + (i ? 2.5 : 0) + sin(t * 2.3 + i * 2) * 0.4, pitch = (high(r, s + 14) - high(r, s - 14)) / 28; return { x: x + dx * s + dz * w, z: z + dz * s - dx * w, y, ry: dir, rx: -pitch * 0.8, rz: sin(t * 3.1 + i) * 0.05 + (i ? -0.05 : 0.05), s }; }); jets.show(list, r.sys);
    const look = near(list[0].x, list[0].z, 1.5) && !fx.whole(); if (!r.roar && S > -210) { r.roar = true; const [mx, mz] = mid('jets', r.o); fx.later(cues.dist(mx, mz) / 900, () => audio.jets?.('pass', cues.dist(mx, mz), cues.pan(mx, mz))); }
    if (look) fx.ranked(3, () => list.forEach((q, i) => {               // two threads of white air off the wing tips; the fans' light on the street by night
      const [wx, wz] = jets.tip(r.sys), at = [1, -1].map(m => [q.x + dx * wz + dz * wx * m, q.y + 0.5, q.z + dz * wz - dx * wx * m]); r.last[i] ??= { t, at }; const L_ = r.last[i], u = t - L_.t;
      if (u > 0.07) { if (u < 0.3) at.forEach((a, m) => { const b = L_.at[m]; fx.trail(...b, (a[0] - b[0]) / u, (a[1] - b[1]) / u, (a[2] - b[2]) / u, 0, u, 0.10, 0.9, 1, -0.34, DAY ? 1.5 : 0.9); }); r.last[i] = { t, at }; } if (!DAY) fx.hold(q.x - dx * 12, 9, q.z - dz * 12, 30, 95, 1, 0.55, 0.28);
    }));
    // the guns speak first, along each one's own lane: 20 rounds a second, one in two is seen
    if (S > -70 && S < J.len - 26) { if (!r.brr) { r.brr = true; const [mx, mz] = mid('jets', r.o); audio.jets?.('gun', cues.dist(mx, mz), cues.pan(mx, mz)); }
      r.fired += dt * (fx.limit.k < 0.5 ? 13 : 24); for (; r.fired >= 1; r.fired--) for (let i = 0; i < 2; i++) { const q = list[i], s = clamp(q.s + 52 + random() * 12, 2, J.len - 2), w = (i ? 1 : -1) * APART * 0.62 + (random() - 0.5) * 2.4, tx = x + dx * s + dz * w, tz = z + dz * s - dx * w; if (!near(tx, tz)) continue; const roof = roofAt(tx, tz), ty = roof || groundY(tx, tz), d = hypot(tx - q.x, ty - q.y, tz - q.z);
        fx.ranked(2, () => { fx.tracer(q.x + dx * 9 + dz * 1.1, q.y, q.z + dz * 9 - dx * 1.1, tx, ty, tz, 620, 0.15, 3.4, 2.1, 0.85, 0, 17); fx.later(d / 620, () => { fx.put(JET, tx, ty + 0.1, tz, dx * 3, 8 + random() * 5, dz * 3, 0.55, 0.32, 0.4, DAY ? 0.42 : 0.15, DAY ? 0.36 : 0.13, DAY ? 0.29 : 0.11, -20, 0.5); if (random() < 0.4) fx.sparks(tx, ty + 0.3, tz, 2, 9, 7, 0.4); }); }); } }
    return false;
  }

  /** A shell's last second: a bright line out of the sky from where the ships lie. */
  function incoming(e, dir) { const { tx, tz, ft } = e, top = roofAt(tx, tz) || groundY(tx, tz), run_ = 150, up = 118, d = hypot(run_, up), speed = 255, delay = max(0, ft - d / speed); fx.later(max(0, ft - 1.15), () => audio.jets?.('shell', cues.dist(tx, tz), cues.pan(tx, tz))); if (!near(tx, tz, 1.6) || fx.whole()) return; fx.ranked(3, () => { fx.tracer(tx - sin(dir) * run_, top + up, tz - cos(dir) * run_, tx, top + 1, tz, speed, 0.34, 4.2, 2.5, 1.15, delay, 30); fx.tracer(tx - sin(dir) * run_, top + up, tz - cos(dir) * run_, tx, top + 1, tz, speed, 0.24, DAY ? 0.5 : 0.34, DAY ? 0.46 : 0.2, DAY ? 0.42 : 0.13, delay, 1, 0.42); }); }
  /** The biggest explosion of the game: what a heavy rocket does, and a tower of earth over it that stands for a moment. Bigger, not brighter. */
  function shell(e) {
    const { x, z, r } = e, y = roofAt(x, z), c = DAY ? [0.27, 0.22, 0.16] : [0.115, 0.095, 0.08]; if (!near(x, z) || fx.whole()) return; const some = fx.some;
    fx.ranked(3, () => { for (let i = 0, n = max(5, some(15)); i < n; i++) { const a = random() * TAU, q = 0.05 + random() * 0.30, v_ = 30 + random() * 17; fx.put(JET, x + cos(a) * 1.5, y + 0.3, z + sin(a) * 1.5, cos(a) * v_ * q, v_, sin(a) * v_ * q, 1.9 + random() * 0.8, 1.5 + random() * 1.3, 2.4, ...c, -19, 0.35); } fx.put(SHOCK, x, 0.4, z, 0, 0, 0, 0.95, 3, r * 1.75, c[0] * 1.5, c[1] * 1.5, c[2] * 1.5); });
    fx.ranked(3, () => fx.fireball(x, y + 6, z, r * 0.95, max(4, some(11)), 2.9, 0.7));
    fx.ranked(2, () => { fx.skirt(x, z, some(14), 34, 2.6, 2.8); for (let i = 0, n = max(3, some(9)); i < n; i++) { const a = random() * TAU, q = random() * 4; fx.put(DUST, x + cos(a) * q, y + 3 + random() * 6, z + sin(a) * q, cos(a) * 2.4, 6 + random() * 6, sin(a) * 2.4, 3.4 + random() * 1.8, 2.8, 7.5 + random() * 3, c[0] * 1.1, c[1] * 1.1, c[2] * 1.1, -0.9, 0.7, 0.10 + random() * 0.25); } });
    if (!y) { fx.marks.crater(x, z, r * 0.56); fx.marks.scorch(x, z, r * 1.25); } actors.props?.hit?.(x, z, 7, t);
  }

  /** The clock over the marked ground. Kept inside the picture as long as any of the ground is in it. */
  function clock(r, map) {
    r.el ??= label(); const [x, z] = r.k === 'jets' ? [r.o.x + sin(r.o.dir) * 20, r.o.z + cos(r.o.dir) * 20] : [r.o.x, r.o.z], [mx, mz] = mid(r.k, r.o), left = r.t0 - t; v.set(near(mx, mz, 0.75) && !near(x, z, 0.5) ? mx : x, 3, near(mx, mz, 0.75) && !near(x, z, 0.5) ? mz : z).project(stage.camera);
    const show = live && !map && v.z < 1 && (near(mx, mz, 1.05) || near(x, z, 1.05)) && t < r.t0 + (r.end - r.at) * DT - 1, p = actors.units[me], own = p.kind !== 'owl' && supportGap(r.k, r.o, p.x, p.z) <= 0, said = show && (left > 0 || own); r.el.style.opacity = said ? 1 : 0; if (!said) return; const n = left > 0 ? Math.ceil(left) : 0, key = `${n}|${own}`;
    if (key !== r.key) { r.key = key; const s = r.el.firstChild; s.innerHTML = `${T.strike.name[r.k]}<b>${n || ''}</b>${own ? T.strike.leave : ''}`; r.el.classList.toggle('own', own); } r.el.style.transform = `translate(${clamp((v.x + 1) / 2 * stage.W, 90, stage.W - 90).toFixed(1)}px,${clamp((1 - v.y) / 2 * stage.H, stage.H * 0.2, stage.H * 0.72).toFixed(1)}px) translate(-50%,-100%)`;
  }
  const drop = k => { run[k]?.el?.remove(); delete run[k]; };

  return {
    jets, run, get running() { return CALLS.some(k => run[k]); },
    reset() { for (const k of CALLS) drop(k); jets.show(null); tick = -1; },
    /** One event of the match. True: nothing left for the others to do. */
    event(e, s) {
      switch (e.t) {
        case 'support': { const u = actors.units[e.slot], y0 = (u.y ?? 0) + 2, dx = e.x - u.x, dz = e.z - u.z, g = -26, y1 = groundY(e.x, e.z), d = cues.dist(u.x, u.z), vy = (y1 - y0 - 0.5 * g * FLARE * FLARE) / FLARE;
          if (near(u.x, u.z) || near(e.x, e.z)) fx.ranked(3, () => { fx.put(HEAD, u.x, y0, u.z, dx / FLARE, vy, dz / FLARE, FLARE, 1.1, 0.9, 3.4, 0.42, 0.16, g); fx.trail(u.x, y0, u.z, dx / FLARE, vy, dz / FLARE, g, FLARE, 0.34, 1.8, 8, -0.7, DAY ? 0.8 : 0.5); for (let i = 1; i < 6; i++) fx.light(u.x + dx * i / 6, 5, u.z + dz * i / 6, 20, 170, 1, 0.12, 0.05, 0.3, FLARE * i / 6); });
          audio.jets?.('flare', d, e.slot === me ? 0 : cues.pan(u.x, u.z)); if (run[e.kind]) drop(e.kind); (begin(e.kind, s.support[e.kind].at ? s.support[e.kind] : { ...e, at: s.tick + SUPPORT.kinds[e.kind].delay / DT, end: s.tick + 200 })).lit = t + FLARE; if (cues.dist(e.x, e.z) < 170) fx.later(FLARE, () => audio.jets?.('warn')); return false; }
        case 'shot': if (e.w !== 'shell') return false; incoming(e, run.guns?.o.dir ?? s.support.guns.dir); return true;
        case 'blast': { if (e.w !== 'shell' && e.w !== 'bomb') return false; const big = e.w === 'shell', d = cues.dist(e.x, e.z); actors.blast(e); if (big) shell(e); if (big || (run.jets ? run.jets.n = (run.jets.n ?? 0) + 1 : 1) % 2) audio.blast(big ? 'xl' : 'bomb', d, cues.pan(e.x, e.z)); cues.quake(big ? min(1.15, 1.45 - d / 75) : min(0.75, 0.9 - d / 75)); return true; }
      } return false;
    },
    /** Every frame, after the units have moved. playing: the player sits in his unit and the match is on. */
    frame(now, dt, s, slot, playing) {
      t = now; me = slot; live = playing; const map = rig.map > 0.5; const fresh = s.tick !== tick; tick = s.tick; let flying = false;
      for (const k of CALLS) {
        const o = s.support[k]; let r = run[k]; if (o.at > 0 && (!r || r.at !== o.at && r.at + 3 < o.at)) { if (r) drop(k); r = begin(k, o); } if (!r) continue; if (fresh && o.at > 0) { r.at = o.at; r.end = o.end; const est = t + (o.at - s.tick) * DT, off = est - r.t0; r.t0 += Math.abs(off) > 0.6 ? off : off * 0.06; }
        const left = r.t0 - t, all = SUPPORT.kinds[k].delay, over = t > r.t0 + (r.end - r.at) * DT - 0.6; let gone = o.at <= 0 && t > r.t0 + 0.5;
        if (!over && !gone && t >= r.lit - 0.25) {                      // the ground itself: seen through houses a little, for a street is easily hidden behind one. While it lands the hatch stays, a little quieter
          const k_ = (left > 0 ? 1 : 0.62) * min(1, (t - r.lit + 0.25) * 4) * (left > 0 && left < 1.5 ? 0.82 + 0.18 * cos(left * 12) : 1), half = clamp(1 - left / all, 0, 1), big = map ? 2.2 : 1; const kind = k === 'jets' ? BAND : ZONE, size = k === 'jets' ? J.len : N.spread + N.r, w = k === 'jets' ? J.half : 1, y = ground(r.o.x, r.o.z), opt = { dir: r.o.dir, half, y };
          G.show(kind, r.o.x, r.o.z, size, w, RED, { ...opt, k: 0.95 * k_ }); G.show(kind, r.o.x, r.o.z, size, w, RED, { ...opt, k: 0.30 * k_ * big, over: true });
        }
        if (left > -0.2) smoke(r, dt); clock(r, map); if (k === 'jets') { flying = true; if (!fly(r, dt)) gone = false; } if (gone) { drop(k); if (k === 'jets') flying = false; }
      } if (!flying) jets.show(null);
    },
  };
}

/** On the small maps: the marked ground, in the colour of danger. u: metres per unit of line width there. */
export function drawSupport(g, s, u = 1, now = 0) {
  for (const k of CALLS) { const o = s.support?.[k]; if (!o?.at) continue; g.save(); g.fillStyle = g.strokeStyle = '#ff4a26'; g.lineWidth = 2 * u; g.beginPath(); if (k === 'jets') { g.translate(o.x, o.z); g.rotate(-o.dir); g.rect(-J.half, 0, J.half * 2, J.len); } else g.arc(o.x, o.z, N.spread + N.r, 0, 7); g.globalAlpha = 0.34 + 0.12 * sin(now * 9); g.fill(); g.globalAlpha = 1; g.stroke(); g.restore(); }
}
