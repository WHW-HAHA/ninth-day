// A fixed number of records in one instanced buffer. Free places are found by their end time, so nothing alive is overwritten before its time is up
// (except by something more important, when the pool is full). Only what was written this frame goes to the graphics card.
import * as THREE from 'three';

export const QUAD = [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0];
export const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(QUAD, 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
export const PREMUL = { transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
/** How much of the cap each rank may fill: 0 dressing, 1 somebody else's far away, 2 somebody else's near, 3 the player's own and whatever must be seen. */
const SHARE = [0.5, 0.72, 0.9, 1];

export class Pool {
  constructor(max, stride) {
    this.max = this.cap = max; this.n = stride; this.a = new Float32Array(max * stride); for (let i = 3; i < this.a.length; i += stride) this.a[i] = -1e6;
    this.b = new THREE.InstancedInterleavedBuffer(this.a, stride); this.b.setUsage(THREE.DynamicDrawUsage); this.ends = new Float64Array(max); this.rank = new Uint8Array(max); this.at = 0; this.live = 0; this.peak = 0; this.lo = max; this.hi = -1; this.dropped = 0; this.used = 0;
  }
  attrs(g, ...sizes) { let o = 0; sizes.forEach((s, i) => { g.setAttribute('a' + i, new THREE.InterleavedBufferAttribute(this.b, s, o)); o += s; }); this.g = g; g.instanceCount = 0; return g; }
  room(rank) { return this.live < this.cap * SHARE[rank]; }
  /** Offset of a free record that will be used until `end`, or -1. */
  take(now, end, rank = 1) {
    let i = this.at; if (this.live >= this.cap * SHARE[rank]) { if (rank < 3) { this.dropped++; return -1; } let best = -1, r = 3; for (let k = 0; k < 64; k++) { const q = (this.at + k * 7) % this.cap; if (this.rank[q] < r) { r = this.rank[q]; best = q; } } if (best < 0) return -1; i = best; this.at = (best + 1) % this.cap; } // full: the least important of a handful makes room
    else { while (i < this.max && this.ends[i] > now) i++; if (i >= this.max) { i = 0; while (i < this.max && this.ends[i] > now) i++; if (i >= this.max) return -1; } this.at = i + 1; this.live++; }
    this.ends[i] = end; this.rank[i] = rank; if (i < this.lo) this.lo = i; if (i > this.hi) this.hi = i; if (i >= this.used) this.used = i + 1; return i * this.n;
  }
  /** Counts what is alive and hands the changed part over. */
  flush(now) {
    let n = 0, top = 0; const e = this.ends; for (let i = 0, m = this.used; i < m; i++) if (e[i] > now) { n++; top = i + 1; } this.live = n; if (n > this.peak) this.peak = n; this.used = top; this.at = 0; this.g.instanceCount = top;
    if (this.hi >= this.lo) { let a = this.lo * this.n, z = (this.hi + 1) * this.n; for (const r of this.b.updateRanges) { a = Math.min(a, r.start); z = Math.max(z, r.start + r.count); }         // what an undrawn frame left waiting goes along
      this.b.clearUpdateRanges(); this.b.addUpdateRange(a, z - a); this.b.needsUpdate = true; this.lo = this.max; this.hi = -1; }
  }
  clear() { this.ends.fill(0); this.live = this.used = 0; }
}
