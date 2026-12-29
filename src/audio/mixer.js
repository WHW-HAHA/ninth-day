// Plays finished buffers: distance, delay, side, voice limits, ducking, limiter. Works the same on a live context and on an off-line one
// (the check tool renders a whole battle through it), so nothing after the set-up may use `param.value = x` or wait for an event to know the time.
import { MIX } from './bank.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** What distance does to a sound that carries `carry` metres: loudness, low-pass corner (hertz), seconds late. */
export function heard(d, carry = 60, D = MIX.distance) { return { g: 1 / (1 + (d / carry) ** D.fall), fc: D.open / (1 + (d / D.dullAt) ** D.dull), late: Math.min(D.latest, d / D.speed) }; }

/** opt.raw leaves out limiter and ceiling (to measure one thing against another, never to listen). bank: Map id -> { p, takes: [AudioBuffer] }. opt.clock replaces the context's own clock when rendering off-line. */
export function createMixer(ctx, bank, opt = {}) {
  const now = opt.clock ?? (() => ctx.currentTime), rand = opt.random ?? Math.random, stats = { made: 0, voices: 0, dropped: 0, cut: 0, played: 0, automation: 0 };
  let caps = opt.pad ? MIX.capsPad : MIX.caps, pad = !!opt.pad;
  const node = (k, n) => { stats.made++; return n; }, gain = v => { const g = node('gain', ctx.createGain()); g.gain.setValueAtTime(v, 0); return g; };
  // buses -> (duck) -> pre -> limiter -> hard ceiling -> volume -> out
  const LM = MIX.limiter, bus = {}, duck = gain(1), pre = gain(LM.pre), vol = gain(opt.volume ?? 1), comp = node('comp', ctx.createDynamicsCompressor()), top = node('shaper', ctx.createWaveShaper());
  for (const k of ['threshold', 'knee', 'ratio', 'attack', 'release']) comp[k].value = LM[k];
  const c = new Float32Array(2049), soft = 0.75; for (let i = 0; i < 2049; i++) { const x = i / 1024 - 1, a = Math.abs(x); c[i] = Math.sign(x) * LM.ceiling * (a < soft ? a : soft + (1 - soft) * Math.tanh((a - soft) / (1 - soft) * 1.6) / Math.tanh(1.6)); } top.curve = c; // straight up to three quarters, then rounded; what comes in above 1 stays at the ceiling
  for (const [k, v] of Object.entries(MIX.buses)) { bus[k] = gain(v); bus[k].connect(k === 'other' || k === 'amb' ? duck : pre); } duck.connect(pre); if (opt.raw) pre.connect(vol); else { pre.connect(comp); comp.connect(top); top.connect(vol); }  vol.connect(opt.out ?? ctx.destination);

  const active = { self: [], alert: [], blast: [], other: [] }, loops = new Map();
  const sweep = (list, t) => { let k = 0; for (const v of list) if (v.end > t) list[k++] = v; else if (opt.clock) release(v); list.length = k; };
  function release(v) { if (v.gone) return; v.gone = true; stats.voices--; if (!opt.clock) v.g.disconnect(); }
  function head(cls, g, fc, side, t) {                                 // [filter] - gain - [panner] -> bus
    const a = gain(0); a.gain.setValueAtTime(g * (side ? Math.SQRT2 : 1), t); let first = a, last = a, count = 1, f = null, p = null;
    if (fc && fc < 15000) { f = node('filter', ctx.createBiquadFilter()); f.type = 'lowpass'; f.Q.setValueAtTime(-3, 0); f.frequency.setValueAtTime(fc, 0); f.connect(a); first = f; count++; }
    if (side && ctx.createStereoPanner) { p = node('pan', ctx.createStereoPanner()); p.pan.setValueAtTime(side, 0); a.connect(p); last = p; count++; }
    last.connect(bus[cls]); return { first, g: a, f, p, last, count };
  }
  /** One sound, or one burst of the same sound, as one voice. Returns the voice, or null when there was no room or nothing to hear. */
  function play(id, { cls = 'self', d = 0, pan = 0, k = 1, rate = 1, at = 0, n, gap, loose, notes, tight = false } = {}) {
    const s = bank.get(id); if (!s?.takes.length) return null; const p = s.p, t = now(), own = cls === 'self' || (cls === 'alert' && !d), h = own ? { g: 1, fc: 0, late: 0 } : heard(d, p.carry), g = h.g * k; if (g < MIX.distance.least) { stats.dropped++; return null; }
    const list = active[cls], score = g * p.level; sweep(list, t);
    if (caps[cls] && list.length >= caps[cls]) { let low = list[0]; for (const v of list) if (v.score < low.score) low = v; if (low.score * 1.6 > score) { stats.dropped++; return null; } cut(low, t); list.splice(list.indexOf(low), 1); stats.cut++; }
    const t0 = Math.max(t, t + at + h.late), v = head(cls, g, h.fc, clamp(pan, -1, 1) * MIX.distance.side, t); v.score = score; v.src = []; v.end = 0;
    const plan = notes ?? (n > 1 ? Array.from({ length: n }, (_, i) => [i * gap + (i ? (rand() - 0.5) * 2 * (loose ?? 0) * gap : 0), 1]) : [[0, 1]]);
    for (const [dt, r] of plan) {
      const b = s.takes[Math.floor(rand() * s.takes.length)], q = node('source', ctx.createBufferSource()), sp = rate * r * (1 + (rand() * 2 - 1) * (p.pitch ?? 0)), when = Math.max(t, t0 + dt), end = when + b.duration / sp;
      q.buffer = b; q.playbackRate.setValueAtTime(sp, 0); q.connect(v.first); q.start(when); v.src.push(q); v.count++; if (end > v.end) { v.end = end; v.last1 = q; }
    }
    if (!opt.clock) v.last1.onended = () => release(v); stats.voices++; stats.played++; list.push(v); return v;
  }
  function cut(v, t) { v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, 0.008); for (const q of v.src) q.stop(t + 0.05); if (opt.clock) release(v); }

  /** Pushes the background down for a moment: k 0..1. */
  function dip(k) { const D = MIX.duck, t = now(); if (k <= 0.05) return; duck.gain.cancelScheduledValues(t); duck.gain.setTargetAtTime(1 - (1 - D.to) * Math.min(1, k), t, 0.012); duck.gain.setTargetAtTime(1, t + D.hold, D.back); }

  /** Makes room for a warning: for s seconds everybody else's weapons, the background and explosions step back; one's own weapon does not. Its own handle, so that a dip in between does not undo it. */
  let open = 0; function clear(s) { const t = now(), C = MIX.clear; if (t + s <= open) return; open = t + s; for (const k of ['other', 'amb', 'blast']) { const g = bus[k].gain, v = MIX.buses[k]; g.cancelScheduledValues(t); g.setTargetAtTime(v * C[k], t, 0.02); g.setTargetAtTime(v, t + s, C.back); } }

  /** Not a sound for s seconds, whatever is playing; then everything again, at once. */
  function still(s) { const g = pre.gain, t = now(); g.cancelScheduledValues(t); g.setValueAtTime(LM.pre, t); g.linearRampToValueAtTime(0, t + 0.09); g.setValueAtTime(0, t + s); g.linearRampToValueAtTime(LM.pre, t + s + 0.04); }

  /** Keeps a looping sound running under `key`. Calling it every frame is fine: it only touches the graph when something moved audibly. */
  function loop(key, id, { cls = 'amb', g = 1, rate = 1, fc = 0, pan = 0, up = 0.3, from = rate, filter = false, wait = 0 } = {}) {
    const s = bank.get(id); if (!s?.takes.length) return null; let o = loops.get(key); const t = now() + (o ? 0 : wait);
    if (!o) {
      const q = node('source', ctx.createBufferSource()), v = head(cls, 0, filter ? Math.min(14000, fc || 14000) : 0, pan || (cls === 'other' ? 0.001 : 0), t); q.buffer = s.takes[0]; q.loop = true; q.playbackRate.setValueAtTime(from, t); if (from !== rate) q.playbackRate.linearRampToValueAtTime(rate, t + up); q.connect(v.first); q.start(t, rand() * s.takes[0].duration * 0.9);
      o = { ...v, q, cls, was: {}, count: v.count + 1, ramp: t + up }; loops.set(key, o); stats.voices++; stats.played++;
    }
    const set = (name, param, x, tau) => { if (!param || (o.was[name] !== undefined && Math.abs(o.was[name] - x) <= 0.03 * Math.max(Math.abs(x), 0.05))) return; o.was[name] = x; stats.automation++; param.setTargetAtTime(x, t, tau); };
    set('g', o.g.gain, g * (o.p ? Math.SQRT2 : 1), up / 3); if (t >= o.ramp) set('rate', o.q.playbackRate, rate, 0.12); else o.was.rate ??= rate; if (o.f) set('fc', o.f.frequency, fc, 0.1); if (o.p) set('pan', o.p.pan, clamp(pan, -1, 1) * MIX.distance.side, 0.05); return o;
  }
  function endLoop(key, down = 0.3, to = null) {
    const o = loops.get(key); if (!o) return; loops.delete(key); const t = now(); o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(0, t, down / 4); if (to !== null) { o.q.playbackRate.cancelScheduledValues(t); o.q.playbackRate.setTargetAtTime(to, t, down / 2); } o.q.stop(t + down * 1.5 + 0.05);
    if (opt.clock) release(o); else o.q.onended = () => release(o);
  }
  return {
    play, loop, endLoop, dip, clear, still, stats, now, get caps() { return caps; }, get pad() { return pad; }, loops,
    volume(v, tau = 0.03) { vol.gain.setTargetAtTime(v, now(), tau); },
    close() { vol.disconnect(); },
    setPad(on) { pad = on; caps = on ? MIX.capsPad : MIX.caps; },
    /** Nodes alive right now, counted from the voices (the 10 or so fixed ones included). */
    nodes() { const t = now(); let n = 10; for (const l of Object.values(active)) { sweep(l, t); for (const v of l) n += v.count; } for (const o of loops.values()) n += o.count; return n; },
    voices() { const t = now(), out = {}; for (const k in active) { sweep(active[k], t); out[k] = active[k].length; } out.loops = loops.size; return out; },
  };
}
