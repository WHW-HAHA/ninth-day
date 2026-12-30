// Work that is too long for one frame, done a slice a frame. A piece of work is a generator: it yields after every small step (well under 0.1 ms) and returns what came out. First used for the glass houses (glass-pass.js).
/**
 * make(key): the generator for one piece of work; done(key, result). What was begun is kept, so another key may come in between.
 * frame(key, ms): goes on with it for at most ms milliseconds (Safari's clock counts whole ones, so there it may be one more). True when it is done.
 */
export function createSlices({ make, done }) {
  const begun = new Map(), stats = { longest: 0, step: 0, total: 0, done: 0 };
  return { stats, frame(key, ms = 1.5) {
    let g = begun.get(key), r; if (!g) begun.set(key, g = make(key)); const t0 = performance.now(); let t = t0, was; do { r = g.next(); was = t; t = performance.now(); if (t - was > stats.step) stats.step = t - was; } while (!r.done && t - t0 < ms);
    if (r.done) { begun.delete(key); done(key, r.value); stats.done++; t = performance.now(); } stats.longest = Math.max(stats.longest, t - t0); stats.total += t - t0; return r.done;
  } };
}
