// Stands in for ../samples.js while the samples are rendered (tools/ambience.mjs): the recordings the game already has, plus the short new ones of clips.json, which come as mp3 and are decoded by the browser.
// Going live, this is the only piece samples.js has to learn: where `sample()` finds a clip that is not in recordings.js.
import { sample as old } from '../samples.js';
export * from '../samples.js';
const have = new Map();
/** Decodes every clip once. A loop gets back exactly its length: it carries a margin of itself on both sides, so the window may begin anywhere in it. */
export async function decode({ rate, clips }, only) {
  const C = globalThis.OfflineAudioContext, out = {}; for (const [id, c] of Object.entries(clips)) { if (only && !only.includes(id)) continue; const t = performance.now(), raw = Uint8Array.from(atob(c.mp3), x => x.charCodeAt(0)), b = await new C(1, 1, rate).decodeAudioData(raw.buffer), d = b.getChannelData(0), n = Math.round(c.length * rate); let at = c.loop ? Math.round(c.margin * rate) : 0; if (!c.loop) while (at < d.length && Math.abs(d[at]) < 0.004) at++;
    if (c.loop && at + n > d.length) throw Error(id + ': loop too short after decoding'); have.set(id, { rate, d: d.slice(at, at + n) }); out[id] = { ms: performance.now() - t, seconds: b.duration }; } return out;
}
export function* sample(ctx, id, v) { const c = have.get(id); if (!c) return yield* old(ctx, id, v); const b = ctx.createBuffer(1, c.d.length, c.rate); b.getChannelData(0).set(c.d); return b; }
