// Runs the real mixer on an off-line context: what the game would send to the loudspeaker, as a buffer.
import { createMixer } from './mixer.js';
import { createDirector } from './director.js';
import { rng, RATE } from './synth.js';

const LEAD = 0.5;                                                       // the compressor needs a moment to settle after it is made; cut off again below
/** script: [[seconds, method, args], ...] in order. watch is called after each event with the mixer (for counting). */
export async function perform(bank, script, seconds, { pad = false, watch, channels = 2, raw = false } = {}) {
  const C = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext, ctx = new C(channels, Math.ceil((seconds + LEAD) * RATE), RATE); let t = 0; const mix = createMixer(ctx, bank, { clock: () => t, pad, raw, random: rng(3) }), dir = createDirector(mix, bank, rng(5));
  const t0 = performance.now(); for (const [at, name, args] of script) { t = at + LEAD; dir[name](...args); watch?.(mix, t, name); } const script_ms = performance.now() - t0, t1 = performance.now(), whole = await ctx.startRendering(), render_ms = performance.now() - t1, buffer = ctx.createBuffer(channels, Math.ceil(seconds * RATE), RATE); for (let i = 0; i < channels; i++) buffer.getChannelData(i).set(whole.getChannelData(i).subarray(Math.round(LEAD * RATE), Math.round(LEAD * RATE) + buffer.length)); return { buffer, script_ms, render_ms, stats: mix.stats };
}
