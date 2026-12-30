// Turns one parameter file (assets/params/sound.<id>.json) into finished AudioBuffers, off-line, before the match.
// Playing a sound afterwards is one buffer through a filter and a gain, however many layers it was made of.
import { sample, soften } from './samples.js';
const Offline = () => globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
export const RATE = 48000, effort = { script: 0, longest: 0, slices: 0 };       // milliseconds of the page's own thread spent on baking, and the longest stretch of it without a pause; the rest is the browser's audio thread

/* Baking in slices (C-118): whatever runs over many samples is a generator and says `yield` every few thousand of them. go() lets it run for `pace.slice` milliseconds, then the page has its turn. Where the pauses fall changes nothing in the result. */
/** slice: how long at a stretch. gentle: a match is on, so there is a real rest between slices and a frame does not get several of them in a row. */
export const pace = { slice: 6, gentle: false };
const SOME = 4095, turns = []; let since = 0, last = 0, line = null;    // SOME: samples between two looks at the clock, less one
const fresh = () => { since = last = performance.now(); }, note = () => { const t = performance.now(); effort.script += t - last; last = t; effort.longest = Math.max(effort.longest, t - since); };
/** The page's turn. A message comes back at once; setTimeout waits four milliseconds, and a whole second in a page that is out of sight. */
export function rest() { return new Promise(r => { if (pace.gentle && !document.hidden) { setTimeout(r, 4); return; } if (!line) { line = new MessageChannel(); line.port1.onmessage = () => turns.shift()(); } turns.push(r); line.port2.postMessage(0); }); }
async function go(work) { for (;;) { let r; do r = work.next(); while (!r.done && performance.now() - since < pace.slice); note(); if (r.done) return r.value; effort.slices++; await rest(); fresh(); } }
const TAU = Math.PI * 2, METAL = [1, 1.52, 2.31, 3.17, 4.43, 5.93];

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const seedOf = (s, k) => { let h = 2166136261 ^ k; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h; };
const between = (R, a, b) => a * Math.pow(b / a, R());                 // even on the ear's scale, not on the ruler's
const curves = new Map();
function curve(k) { if (!curves.has(k)) { const c = new Float32Array(1025), n = Math.tanh(k); for (let i = 0; i < 1025; i++) c[i] = Math.tanh(k * (i / 512 - 1)) / n; curves.set(k, c); } return curves.get(k); }
function* toOne(d) { let m = 0; for (let i = 0; i < d.length; i++) { m = Math.max(m, Math.abs(d[i])); if (!(i & SOME)) yield; } if (m > 1e-6) for (let i = 0; i < d.length; i++) { d[i] /= m; if (!(i & SOME)) yield; } return d; }

/** Layers that are written sample by sample. `n` samples long; with `wrap` whatever runs past the end continues at the start, so the result loops without a seam. */
const WRITE = {
  /** Struck metal: a handful of partials that do not form a chord. */
  *metal(d, l, R, rate) {
    const parts = l.ratios ?? METAL, slow = l.decay;
    for (const [i, k] of parts.entries()) { const f = l.f0 * k * (1 + (R() - 0.5) * 0.02), a = 1 / (1 + i * 0.55), q = 6.9 / (slow / Math.sqrt(k)), ph = R() * TAU, w = TAU * f / rate, end = Math.min(d.length, slow * rate), fade = Math.exp(-q / rate); if (f > rate * 0.45) continue; let e = a; for (let j = 0; j < end; j++, e *= fade) { d[j] += e * Math.sin(ph + w * j) * Math.min(1, j / 24); if (!(j & SOME)) yield; } }
  },
  /** Many small events: rubble, dirt, spent cases, rain drops. ping = they ring, otherwise they are dry. */
  *grains(d, l, R, rate, wrap) {
    for (let i = 0; i < l.count; i++) { if (!(i & 7)) yield;
      const u = wrap ? R() : Math.pow(R(), l.early ?? 1.6), at = Math.floor(u * l.span * rate), f = between(R, l.f0, l.f1), len = between(R, l.short ?? 0.004, l.long ?? 0.02), n = Math.floor(len * rate), a = (0.25 + 0.75 * R() * R()) * (wrap ? 1 : 1 - 0.75 * u), w = TAU * f / rate; let lp = 0, fall = 1; const c = 1 - Math.exp(-w), fade = Math.exp(-5 / n);
      for (let j = 0; j < n; j++, fall *= fade) { let k = at + j; if (k >= d.length) { if (!wrap) break; k %= d.length; } const e = fall * Math.min(1, j / 12); if (l.ping) d[k] += a * e * Math.sin(w * j); else { lp += c * (R() * 2 - 1 - lp); d[k] += a * e * lp * 1.6; } }
    }
  },
  /** An even train of short knocks: `rate` a second. Fast enough it stops being shots and becomes a tone. */
  *pulses(d, l, R, rate, wrap) {
    const count = Math.round(d.length / rate * l.rate), step = d.length / count, n = Math.floor(l.decay * rate);
    for (let i = 0; i < count; i++) { yield; const at = Math.max(0, Math.floor((i + (R() - 0.5) * (l.uneven ?? 0)) * step)), a = 1 - R() * (l.wobble ?? 0.3), f = l.f0 * (1 + (R() - 0.5) * (l.vary ?? 0.1)), w = TAU * f / rate, g = l.grit ?? 0.5; let lp = 0, e = a; const c = 1 - Math.exp(-TAU * Math.min(rate * 0.4, f * 4) / rate), fade = Math.exp(-6.9 / n); for (let j = 0; j < n; j++, e *= fade) { let k = at + j; if (k >= d.length) { if (!wrap) break; k %= d.length; } lp += c * (R() * 2 - 1 - lp); d[k] += e * ((1 - g) * Math.sin(w * j) + g * 1.5 * lp); } }
  },
  /** A machine turning: a stack of harmonics, whole cycles per loop. */
  *hum(d, l, R, rate) {
    const T = d.length / rate; for (let h = 1; h <= (l.harmonics ?? 8); h++) { const f = Math.round(l.f0 * h * T) / T, w = TAU * f / rate, a = Math.pow(h, -(l.fall ?? 1)) * (0.6 + 0.4 * R()), ph = R() * TAU; if (f > rate * 0.45) break; for (let j = 0; j < d.length; j++) { d[j] += a * Math.sin(ph + w * j); if (!(j & SOME)) yield; } }
  },
  /** Throats: a buzzing source through two vowel resonances, each with its own pitch, length and bend. */
  *moans(d, l, R, rate, wrap) {
    for (let i = 0; i < l.count; i++) {
      const at = Math.floor((wrap ? R() * d.length : (l.start ?? 0) * rate)), T = between(R, l.short, l.long), n = Math.floor(T * rate), f = between(R, l.f0, l.f1), bend = 1 + (R() - 0.35) * (l.bend ?? 0.5), rough = l.rough ?? 0.3, a = 0.35 + 0.65 * R(), res = [between(R, ...l.throat), between(R, ...l.mouth)].map((F, k) => { const r = Math.exp(-Math.PI * (F / (k ? 7 : 5)) / rate); return [2 * r * Math.cos(TAU * F / rate), r * r, 1 - r, 0, 0]; }); let ph = 0, wob = 0, e = 0, env = 0;
      for (let j = 0; j < n; j++) {
        if (!(j & SOME)) yield; const u = j / n; if (j % 240 === 0) { wob = wob * 0.8 + (R() - 0.5) * rough; e = Math.pow(Math.sin(Math.PI * Math.pow(Math.min(1, u), l.lean ?? 0.6)), 1.3) * a; } env += (e - env) * 0.01; ph += f * (1 + (bend - 1) * u + wob) / rate; ph -= Math.floor(ph); const x = (1 - 2 * ph) * (1 - rough * 0.6) + (R() * 2 - 1) * rough * 0.8; let y = 0;
        for (const q of res) { const o = q[2] * x + q[0] * q[3] - q[1] * q[4]; q[4] = q[3]; q[3] = o; y += o; } let k = at + j; if (k >= d.length) { if (!wrap) break; k %= d.length; } d[k] += y * env;
      }
    }
  },
};

const hisses = new Map();
/** Two seconds of white noise are shared by all one-shots (each starts somewhere else in it); a loop needs noise exactly as long as itself. */
function* hiss(ctx, n) { const key = n + '.' + ctx.sampleRate; if (hisses.has(key)) return hisses.get(key); const b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0), R = rng(n); for (let i = 0; i < n; i++) { d[i] = R() * 2 - 1; if (!(i & SOME)) yield; } hisses.set(key, b); return b; }
/** Frees the working buffers once everything is baked. */
export const tidy = () => { hisses.clear(); streets.clear(); };
const streets = new Map();
function* street(ctx, t, R) {                                            // the tail of a street: a few hard echoes off the fronts, then a wash that gets duller
  const rate = ctx.sampleRate, key = rate + JSON.stringify(t); if (streets.has(key)) return streets.get(key); if (streets.size > 8) streets.clear(); const n = Math.ceil(t.time * rate), b = ctx.createBuffer(1, n, rate), d = b.getChannelData(0); let lp = 0, e = 1, c = 0; const fade = Math.exp(-6.9 / n);
  for (let i = 0; i < n; i++, e *= fade) { if (i % 256 === 0) c = 1 - Math.exp(-TAU * t.low * (1 - 0.7 * i / n) / rate); lp += c * (R() * 2 - 1 - lp); d[i] = lp * e * Math.min(1, i / (0.012 * rate)); if (!(i & SOME)) yield; }
  for (const [at, g] of t.echoes ?? []) { const i0 = Math.floor(at * rate), m = Math.floor(0.006 * rate); lp = 0; const c = 1 - Math.exp(-TAU * t.low / rate); for (let j = 0; j < m && i0 + j < n; j++) { lp += c * (R() * 2 - 1 - lp); d[i0 + j] += g * lp * (1 - j / m) * 3; } } streets.set(key, b); return b;
}

function sweepTo(param, l, at, k = 1) { const top = RATE * 0.45, F = v => Math.max(10, Math.min(top, v * k)); param.setValueAtTime(F(l.f0), at); if (l.f1) param.exponentialRampToValueAtTime(F(l.f1), at + (l.sweep ?? l.decay ?? 0.2)); if (l.f2) param.exponentialRampToValueAtTime(F(l.f2), at + (l.sweep ?? 0.2) + (l.sweep2 ?? 0.3)); }

function* layer(ctx, l, R, out, noise, loopN, v = 0) {
  if (l.type === 'sample') { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = yield* sample(ctx, l.id, v, l.cuts); if (loopN) s.loop = true; else s.playbackRate.value = (l.rate ?? 1) * (1 + (R() - 0.5) * 2 * (l.vary ?? 0)); g.gain.value = l.gain; s.connect(g).connect(out); s.start(l.at ?? 0); return; }      // a recording; a looping one is exactly `length` long and stays at its own speed
  const rate = ctx.sampleRate, near = 1 + (R() - 0.5) * 2 * (l.vary ?? 0.03), at = Math.max(0, l.at ?? 0), loud = l.gain * (1 + (R() - 0.5) * 0.12);
  const g = ctx.createGain(); let head = g, end = at + (l.attack ?? 0) + (l.hold ?? 0) + (l.decay ?? 0) + 0.02;
  if (l.drive) { const s = ctx.createWaveShaper(); s.curve = curve(l.drive); g.connect(s); const post = ctx.createGain(); post.gain.value = loud; s.connect(post).connect(out); } else g.connect(out);
  const peak = l.drive ? 1 : loud;
  if (l.am) { const m = ctx.createGain(), b = ctx.createBuffer(1, loopN || Math.ceil(rate * 2), rate), d = b.getChannelData(0), T = d.length / rate, cyc = Math.max(1, Math.round(l.am.rate * T)); for (let i = 0; i < d.length; i++) { d[i] = 1 - l.am.depth + l.am.depth * Math.pow(0.5 + 0.5 * Math.cos(TAU * cyc * i / d.length), l.am.sharp ?? 1); if (!(i & SOME)) yield; } m.gain.value = 0; const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.connect(m.gain); s.start(0); m.connect(head); head = m; }
  if (l.formants) { const m = ctx.createGain(); for (const [f, q, a] of l.formants) { const b = ctx.createBiquadFilter(), v = ctx.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; v.gain.value = a; m.connect(b).connect(v).connect(head); } head = m; }
  if (l.filter && l.type !== 'noise') { const f = ctx.createBiquadFilter(); f.type = l.filter.type; f.Q.value = l.filter.q ?? 0.7; sweepTo(f.frequency, l.filter, at); f.connect(head); head = f; }
  const shape = (p, a, v) => { if (loopN) { p.setValueAtTime(v, 0); return; } p.setValueAtTime(0, 0); p.setValueAtTime(0, a); p.linearRampToValueAtTime(v, a + (l.attack ?? 0.001)); if (l.hold) p.setValueAtTime(v, a + (l.attack ?? 0.001) + l.hold); p.exponentialRampToValueAtTime(v * 0.001, a + (l.attack ?? 0.001) + (l.hold ?? 0) + l.decay); p.linearRampToValueAtTime(0, a + (l.attack ?? 0.001) + (l.hold ?? 0) + l.decay + 0.01); };
  if (l.type === 'tone') {
    for (const [dt, f, a = 1] of l.notes ?? [[0, l.f0]]) {
      const o = ctx.createOscillator(), v = ctx.createGain(); o.type = l.wave ?? 'sine'; const k = l.notes ? 1 : near; if (l.notes) { o.frequency.setValueAtTime(f, at + dt); if (l.bend) o.frequency.exponentialRampToValueAtTime(f * l.bend, at + dt + (l.sweep ?? l.decay)); } else sweepTo(o.frequency, l, at, k);
      if (l.fm) { const m = ctx.createOscillator(), h = ctx.createGain(); m.frequency.value = l.fm.rate * near; h.gain.value = l.fm.depth; m.connect(h).connect(o.frequency); m.start(0); }
      shape(v.gain, at + dt, peak * a); o.connect(v).connect(head); o.start(at + dt); if (!loopN) o.stop(end + dt);
    }
  } else if (l.type === 'noise') {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), v = ctx.createGain(), mid = Math.sqrt(l.f0 * (l.f1 ?? l.f0)), q = l.q ?? 0.7, half = rate / 2, kind = l.filter ?? 'lowpass';
    const part = kind === 'bandpass' ? Math.min(1, 1.57 * mid / Math.max(0.3, q) / half) : kind === 'highpass' ? Math.max(0.05, 1 - mid / half) : Math.min(1, 1.1 * mid / half); // how much of the noise gets through, made up for: gain in the file means loudness, not leftovers
    s.buffer = noise; s.loop = true; f.type = kind; f.Q.value = kind === 'bandpass' ? q : 20 * Math.log10(q); sweepTo(f.frequency, l, at, near); shape(v.gain, at, peak * Math.min(9, 0.52 / Math.sqrt(part))); s.connect(f).connect(v).connect(head); s.start(at, loopN ? 0 : R() * 1.4); if (!loopN) s.stop(end);
  } else {
    const low = l.type === 'moans' ? rate / 2 : rate, n = loopN ? Math.round(loopN * low / rate) : Math.ceil((l.type === 'grains' ? l.span + (l.long ?? 0.02) : l.type === 'moans' ? l.long + (l.start ?? 0) : l.decay) * low) + 8, b = ctx.createBuffer(1, n, low);
    yield* WRITE[l.type](b.getChannelData(0), l, R, low, !!loopN); yield* toOne(b.getChannelData(0)); const s = ctx.createBufferSource(); s.buffer = b; s.loop = !!loopN; g.gain.value = peak; s.connect(head); s.start(at);
  }
}

/** The first half of a take: the graph, up to the moment the browser's audio thread takes over. */
function* build(p, v) {
  const C = Offline(), len = p.length; let rate = p.rate ?? RATE, ctx; const make = r => new C(1, Math.round(len * r) * (p.loop ? 2 : 1), r); try { ctx = make(rate); } catch { ctx = make(rate = RATE); }
  const R = rng(seedOf(p.id, v * 7919)), loopN = p.loop ? Math.round(len * rate) : 0, noise = yield* hiss(ctx, loopN || rate * 2);
  const mix = ctx.createGain(), hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 28; hp.Q.value = -3; let dry = mix; if (p.drive) { const s = ctx.createWaveShaper(); s.curve = curve(p.drive); const half = ctx.createGain(); half.gain.value = 0.5; mix.connect(half).connect(s); dry = s; } dry.connect(hp).connect(ctx.destination);
  if (p.tail?.mix) { const c = ctx.createConvolver(), g = ctx.createGain(); c.buffer = yield* street(ctx, p.tail, R); g.gain.value = p.tail.mix; dry.connect(c).connect(g).connect(hp); yield; }
  for (const l of p.layers) { if (l.off) continue; if (l.repeat) for (const [t, a = 1, k = 1] of l.repeat) { yield* layer(ctx, { ...l, at: (l.at ?? 0) + t, gain: l.gain * a, f0: l.f0 * k, f1: l.f1 && l.f1 * k }, R, mix, noise, loopN); yield; } else { yield* layer(ctx, l, R, mix, noise, loopN, v); yield; } }
  return { ctx, rate, loopN };
}
/** The second half: the highest sample at `level`, silence cut off, the end faded. */
function* finish(p, { ctx, rate, loopN }, done) {
  let d = done.getChannelData(0); if (p.loop) d = d.slice(loopN); yield* toOne(d);
  let n = d.length; if (!p.loop) { while (n > 480 && Math.abs(d[n - 1]) < 0.0006) { n--; if (!(n & SOME)) yield; } }
  const b = ctx.createBuffer(1, n, rate), o = b.getChannelData(0), fade = Math.min(n, Math.round(rate * 0.012)); for (let i = 0; i < n; i++) { o[i] = d[i] * p.level * (!p.loop && i > n - fade ? (n - i) / fade : 1); if (!(i & SOME)) yield; } return b;
}
/** One take of a sound: a mono AudioBuffer whose highest sample is exactly `level`. */
export async function take(p, v = 0) {
  await soften(p, go); fresh();
  const g = await go(build(p, v)), done = await new Promise((ok, no) => { g.ctx.oncomplete = e => ok(e.renderedBuffer); const r = g.ctx.startRendering(); r?.catch?.(no); note(); }); fresh(); return go(finish(p, g, done));
}
/** All takes, the louder ones brought down to the quietest so that chance decides the colour but not the loudness. */
export async function takes(p, most = 9) {
  fresh(); const list = []; for (let v = 0; v < Math.min(most, p.variants ?? 1); v++) list.push(await take(p, v)); return list.length < 2 ? list : go(even(list));
}
function* even(list) {
  const e = []; for (const b of list) { const d = b.getChannelData(0), n = Math.min(d.length, Math.round(b.sampleRate * 0.4)); let s = 0; for (let i = 0; i < n; i++) s += d[i] * d[i]; e.push(Math.sqrt(s)); yield; }
  const low = Math.min(...e); for (const [i, b] of list.entries()) { const k = low / e[i], d = b.getChannelData(0); if (k < 0.99) for (let j = 0; j < d.length; j++) { d[j] *= k; if (!(j & SOME)) yield; } } return list;
}
