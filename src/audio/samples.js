// The recorded gunshots and engines: where they come from and how they are unpacked. They are not in the game's own script but in docs/play/assets/recordings.js, which comes in behind the start screen (C-118).
// It is made by tools/make-samples.py from assets/samples and says: (globalThis.LSPACK ??= {}).recordings = { version, rate, rates, soft, clips, data }. A plain script, so that a double click on index.html is enough; fetch() refuses file://.
import { PACK } from './stamp.js';

const pack = () => { const p = globalThis.LSPACK?.recordings; return p?.version === PACK ? p : null; };
/** Are they here, the ones this script was built with? */
export const arrived = () => !!pack();
/** Is any of this sound a recording? */
export const recorded = p => p.layers.some(l => l.type === 'sample');
/** Brings them in, after everything the page itself is waiting for. True when they are here; false when they will not come, after three tries. Never throws. */
export async function fetchRecordings(src = 'assets/recordings.js', pauses = [0, 4, 20]) {
  const wait = s => new Promise(r => setTimeout(r, s * 1000)); if (document.readyState !== 'complete') await Promise.race([new Promise(r => addEventListener('load', r, { once: true })), wait(8)]);
  for (const s of pauses) { if (s) await wait(s); if (arrived()) return true; await new Promise(r => { const e = document.createElement('script'); e.async = true; e.fetchPriority = 'low'; e.onload = e.onerror = r; e.src = `${src}?v=${PACK}`; document.head.append(e); }); if (arrived()) return true; } return false;
}
/** Lets go of the packed and the unpacked bytes, once everything is baked. */
export function dropRecordings() { open.clear(); soft.clear(); if (globalThis.LSPACK) globalThis.LSPACK.recordings = null; }

const open = new Map(), level = i => (Math.pow(256, Math.abs(i - 128) / 127) - 1) / 255 * Math.sign(i - 128), TABLE = Float32Array.from({ length: 256 }, (_, i) => level(i)), LIN = Int32Array.from({ length: 256 }, (_, i) => Math.sign(i - 128) * Math.floor(Math.abs(level(i)) * 32768 + 0.5));
const back = new Int8Array(128); for (let c = 33, k = 0; c < 127; c++) if (c !== 39 && c !== 92 && c !== 60) back[c] = k++;
/** Base 91 -> bytes. */
function* bytes(text, src) { let acc = 0, bits = 0, n = 0; for (let i = 0; i < text.length; i += 2) { if (!(i & 8190)) yield; const x = back[text.charCodeAt(i)] + 91 * back[text.charCodeAt(i + 1)], w = (x & 8191) > 88 ? 13 : 14; acc |= x << bits; bits += w; while (bits > 7) { src[n++] = acc & 255; acc >>>= 8; bits -= 8; } } return src; }
/** Engines, rotors, a rocket leaving: nothing in them bangs, so they are mp3 (C-313). The browser unpacks them on a thread of its own; has to be done before take() asks for them. A loop carries `edge` samples of itself on both sides: browsers begin an mp3 at different places, and any window of its length is the loop. */
const soft = new Map();
export function* clip(id) { const c = pack().clips[id]; return c && (yield* bytes(c[1], new Uint8Array(c[0][0]))); }
export async function soften(p, go) {
  for (const l of p.layers) if (l.type === 'sample' && pack()?.clips[l.id] && !soft.has(l.id)) {
    const [, n, edge] = pack().clips[l.id][0], raw = await go(clip(l.id)), C = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext; let c; try { c = new C(1, 1, pack().soft); } catch { c = new C(1, 1, 48000); }
    const b = await new Promise((ok, no) => { c.decodeAudioData(raw.buffer, ok, no)?.catch?.(no); }), k = b.sampleRate / pack().soft, N = Math.round(n * k); let at = Math.round(edge * k), d = b.getChannelData(0); if (!edge) while (at < d.length - 1 && Math.abs(d[at]) < 0.004) at++; if (edge && at + N > d.length) throw Error(l.id + ': shorter than it says'); soft.set(l.id, { rate: b.sampleRate, d: d.slice(at, at + N) });
  }
}
/** A long loop out of a short one, so that nobody hears it come round: pieces of it in another order, each laid over the end of the one before. cuts: [first sample, samples], worked out by tools/make-samples.py so that the engine keeps its beat. */
function* weave({ d, rate }, cuts) {
  const k = rate / pack().soft, m = Math.round(rate * 0.06), at = [0]; for (const [, n] of cuts) at.push(at.at(-1) + n); const N = Math.round(at.at(-1) * k), out = new Float32Array(N), L = d.length;
  for (const [j, [from]] of cuts.entries()) { const a = Math.round(at[j] * k), n = Math.round(at[j + 1] * k) - a, s = Math.round(from * k); for (let i = 0; i < n + m; i++) { const w = i < m ? (i / m) ** 0.7 : i >= n ? (1 - (i - n) / m) ** 0.7 : 1; out[(a + i) % N] += w * d[(s + i) % L]; if (!(i & 4095)) yield; } } return out;
}
/** Unpacks all takes of a sound: base 91, then the range coder, bit by bit (squeeze() in tools/make-samples.py is the other half). Pauses now and then, see go() in synth.js. */
export function* unpack(id) {
  if (open.has(id)) return open.get(id); const [sizes, text] = pack().data[id], src = yield* bytes(text, new Uint8Array(text.length)), P = new Uint16Array(44 * 256).fill(32768), Q = P.slice();
  let at = 4, code = ((src[0] << 24) | (src[1] << 16) | (src[2] << 8) | src[3]) >>> 0, range = 0xffffffff; const takes = [];
  for (let t = 0; t < sizes.length; t++) { const d = new Uint8Array(sizes[t]); let a = 128, b = 128; for (let i = 0; i < d.length; i++) { if (!(i & 1023)) yield;
    const A = LIN[a], p = A + ((A - LIN[b]) >> 1), m = (p < 0 ? -p : p) + 64, e = 31 - Math.clz32(m), h = (e - 6) * 2 + ((m >> (e - 1)) & 1), c = ((h > 21 ? 21 : h) + (p > 0 ? 22 : 0)) << 8; let v = 1;
    while (v < 256) { const k = c + v, x = P[k], y = Q[k], z = (x + y) >> 5, bound = (range >>> 12) * (z < 32 ? 32 : z > 4063 ? 4063 : z); if (code < bound) { range = bound; P[k] = x + ((65536 - x) >> 4); Q[k] = y + ((65536 - y) >> 7); v += v + 1; } else { code -= bound; range -= bound; P[k] = x - (x >> 4); Q[k] = y - (y >> 7); v += v; } while (range < 16777216) { range *= 256; code = code * 256 + src[at++]; } }
    b = a; a = v & 255; d[i] = a; } takes.push(d); } open.set(id, takes); return takes;
}
/** Take v of a recorded sound, as an AudioBuffer of its own rate. */
export function* sample(ctx, id, v, cuts) { const c = soft.get(id); if (c) { const d = cuts ? yield* weave(c, cuts) : c.d, b = ctx.createBuffer(1, d.length, c.rate); b.getChannelData(0).set(d); return b; } const list = yield* unpack(id), { rate, rates } = pack(), s = list[v % list.length], b = ctx.createBuffer(1, s.length, rates[id] ?? rate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = TABLE[s[i]]; return b; }
