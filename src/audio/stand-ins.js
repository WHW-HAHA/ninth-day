// What a gun or an engine sounds like while its recording is not here yet, or if it never comes (C-118). Synthetic, two takes, quick to make. The first five are the ones the game had before the recordings (version 1 of their parameter files).
// Only a makeshift: the user found the synthetic rifle "like a toy" twice (12-28). `level` is set so that each is as loud as its recording; tools/audio-check.mjs compares.
const crack = (f0, f1, decay, gain, q = 0.7) => ({ type: 'noise', filter: 'bandpass', f0, f1, q, attack: 0.0005, decay, gain }), knock = (f0, f1, sweep, decay, gain, drive) => ({ type: 'tone', f0, f1, sweep, attack: 0.0006, decay, gain, drive }), body = (f0, f1, sweep, decay, gain) => ({ type: 'noise', filter: 'lowpass', f0, f1, sweep, attack: 0.0006, decay, gain });
const pulses = (rate, f0, decay, grit, gain) => ({ type: 'pulses', rate, f0, decay, grit, wobble: 0.35, uneven: 0.06, vary: 0.12, gain }), hum = (f0, harmonics, gain) => ({ type: 'hum', f0, harmonics, fall: 0.8, gain });
const STAND = {
  rifle: { level: 0.85, length: 0.32, drive: 3, tail: { mix: 0.32, time: 0.28, low: 3200, echoes: [[0.05, 0.5]] }, layers: [crack(3400, 1700, 0.075, 1, 0.55), body(1500, 320, 0.06, 0.085, 0.6), knock(260, 105, 0.03, 0.07, 0.55)] },
  mg: { level: 0.73, length: 0.34, drive: 1.6, tail: { mix: 0.18, time: 0.25, low: 2000 }, layers: [crack(2300, 1100, 0.07, 0.9, 0.6), knock(240, 92, 0.035, 0.09, 0.65, 1.6), { type: 'metal', f0: 760, decay: 0.09, at: 0.03, gain: 0.16 }] },
  pistol: { level: 0.72, length: 0.22, tail: { mix: 0.12, time: 0.18, low: 2600 }, layers: [crack(2500, 1500, 0.05, 0.9, 1), { ...knock(520, 230, 0.03, 0.05, 0.5), wave: 'triangle' }] },
  gun: { length: 0.42, drive: 1.8, tail: { mix: 0.2, time: 0.32, low: 1400 }, layers: [{ ...knock(230, 74, 0.05, 0.14, 0.75, 2.2), hold: 0.008 }, body(3000, 380, 0.09, 0.13, 1), crack(2000, 1200, 0.04, 0.8)] },
  hmg: { level: 0.72, length: 0.42, drive: 1.8, tail: { mix: 0.2, time: 0.3, low: 1700 }, layers: [{ ...knock(210, 70, 0.05, 0.15, 0.8, 2.2), hold: 0.008 }, body(2400, 340, 0.09, 0.13, 0.9), crack(1900, 1000, 0.05, 0.7)] },
  chain: { length: 0.6, drive: 1.9, tail: { mix: 0.22, time: 0.5, low: 1300 }, layers: [{ ...knock(170, 52, 0.07, 0.24, 0.9, 2.2), hold: 0.012 }, body(2200, 260, 0.12, 0.2, 0.9), crack(1700, 900, 0.05, 0.6)] },
  gatling_fire: { level: 0.69, length: 1, drive: 1.7, tail: { mix: 0.22, time: 0.4, low: 1600 }, layers: [pulses(50, 175, 0.03, 0.55, 0.9), { type: 'noise', filter: 'bandpass', f0: 1700, q: 0.6, gain: 0.42, am: { rate: 50, depth: 0.75, sharp: 2 } }, hum(50, 5, 0.4)] },
  engine_mule: { length: 1, layers: [pulses(42, 165, 0.022, 0.5, 0.8), hum(84, 10, 0.5), { type: 'noise', filter: 'lowpass', f0: 700, gain: 0.3 }] },
  engine_herd: { length: 1, layers: [pulses(26, 110, 0.034, 0.5, 0.9), hum(52, 12, 0.55), { type: 'noise', filter: 'lowpass', f0: 500, gain: 0.35 }] },
  flare: { level: 0.26, layers: [{ type: 'tone', f0: 170, f1: 70, sweep: 0.08, attack: 0.001, decay: 0.2, gain: 0.5 }, { type: 'noise', filter: 'bandpass', f0: 3400, f1: 1500, sweep: 1, q: 1.1, at: 0.06, attack: 0.04, hold: 0.35, decay: 0.8, gain: 0.34 }] },
  tower_hum: { level: 0.58, length: 1, layers: [{ ...pulses(100, 900, 0.007, 0.6, 0.8), wobble: 0.1, uneven: 0 }, { type: 'noise', filter: 'bandpass', f0: 2600, q: 0.8, gain: 0.25, am: { rate: 100, depth: 0.8, sharp: 2 } }] },
  jet_gun: { level: 0.9, drive: 2, layers: [pulses(75, 150, 0.024, 0.6, 0.9), { type: 'noise', filter: 'lowpass', f0: 700, f1: 260, sweep: 1, q: 0.7, attack: 0.04, hold: 0.7, decay: 0.4, gain: 0.45 }] },
};
/** The same sound without a recording in it. A sound that is not listed simply goes without that layer. */
export const standIn = p => { const s = STAND[p.id]; return s ? { ...p, ...s } : { ...p, layers: p.layers.filter(l => l.type !== 'sample') }; };
