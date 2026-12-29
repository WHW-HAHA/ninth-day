// The crowd on the graphics card asks one picture of the map how far the nearest wall is and how high the ground (horde.js, tWall: one metre a texel). When a house has come down that picture is out of
// date around it. This works it out again, 16 x 16 m at a time and only a few of those a frame, so that no frame pays for a whole street.
import * as THREE from 'three';
import { layout } from '../shared/layout.js';
import { touches } from '../ruin/rules.js';
import { seaMap } from '../sim/sea.js';

const HF = layout.grid.n * 2, N = layout.grid.n, S = HF * 2, T = 16, M = S / T, PAD = 8, W = T + 2 * PAD, { min, max, SQRT2: E } = Math;
/** L: the map, with rubble (sim/ruin.js, Ground on the shared map). blocked, groundY: as for createHorde. wall(): { signed, out, tex } of horde.js. */
export function createWalls({ L, blocked, groundY, wall, renderer }) {
  const { land } = seaMap(L), due = [], isDue = new Uint8Array(M * M), solid = new Uint8Array(W * W), d = new Float32Array(W * W), near = [], fresh = [], box = new THREE.Box2(); let wait = 0, sent = true, carrier = null;       // fresh: squares whose picture is no longer the one on the card
  const sweep = want => {
    for (let i = 0; i < d.length; i++) d[i] = solid[i] === want ? 0 : 99;
    for (let z = 0; z < W; z++) for (let x = 0; x < W; x++) { const i = z * W + x; if (!d[i]) continue; let m = d[i]; if (x) m = min(m, d[i - 1] + 1); if (z) { m = min(m, d[i - W] + 1); if (x) m = min(m, d[i - W - 1] + E); if (x < W - 1) m = min(m, d[i - W + 1] + E); } d[i] = m; }
    for (let z = W - 1; z >= 0; z--) for (let x = W - 1; x >= 0; x--) { const i = z * W + x; if (!d[i]) continue; let m = d[i]; if (x < W - 1) m = min(m, d[i + 1] + 1); if (z < W - 1) { m = min(m, d[i + W] + 1); if (x < W - 1) m = min(m, d[i + W + 1] + E); if (x) m = min(m, d[i + W - 1] + E); } d[i] = m; }
  };
  /* true: it looks different now */
  function tile(t, { signed, out }) {
    let other = false; const put = (o, v) => { const was = out[o]; out[o] = v; if (out[o] !== was) other = true; }; const X = t % M * T, Z = (t / M | 0) * T, { walk } = L.grid, ax = X - PAD - HF, az = Z - PAD - HF; near.length = 0; for (const b of L.stand) if (b.x1 > ax && b.x0 < ax + W && b.z1 > az && b.z0 < az + W) near.push(b);
    for (let j = 0; j < W; j++) for (let i = 0; i < W; i++) { const x = ax + i + 0.5, z = az + j + 0.5, c = x < -HF || z < -HF || x >= HF || z >= HF ? -1 : ((z + HF) >> 2) * N + ((x + HF) >> 2); let v = c < 0 || !(walk[c] || land[c]) || blocked(x, z) ? 1 : 0; for (let k = 0; k < near.length && !v; k++) if (touches(near[k], x, z, 0)) v = 1; solid[j * W + i] = v; }
    sweep(1); for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) signed[(Z + j) * S + X + i] = d[(j + PAD) * W + i + PAD] - 0.5;
    sweep(0); for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const o = (Z + j) * S + X + i, k = (j + PAD) * W + i + PAD; if (solid[k]) signed[o] = 0.5 - d[k]; put(o * 2, max(0, min(1, (signed[o] + 2) / 8)) * 255); put(o * 2 + 1, max(0, min(1, groundY(X + i - HF + 0.5, Z + j - HF + 0.5) / 8)) * 255); }
    return other;
  }
  /** Only the squares that have changed go to the card, whole blocks of them at a time (the full picture is 0.8 MB in the eighth quarter and 1.8 in Shanghai and Tokyo). */
  function send({ out, tex }) {
    if (fresh.length * 3 > M * M) { tex.needsUpdate = true; fresh.length = 0; return; }
    if (carrier?.image.data !== out) { carrier = new THREE.DataTexture(out, S, S, THREE.RGFormat); }       // the same bytes; never goes to the card itself, so three.js copies from memory
    const left = new Set(fresh); fresh.length = 0;
    for (const t of [...left].sort((a, b) => a - b)) { if (!left.has(t)) continue; const x = t % M, z = t / M | 0; let w = 1, h = 1; while (x + w < M && left.has(t + w)) w++; const row = k => { for (let i = 0; i < w; i++) if (!left.has(t + k * M + i)) return false; return true; }; while (z + h < M && row(h)) h++;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) left.delete(t + j * M + i); box.min.set(x * T, z * T); box.max.set((x + w) * T, (z + h) * T); renderer.copyTextureToTexture(carrier, tex, box, box.min); }
  }
  return {
    /** Something has changed in cell c. */
    mark(c) { const x = c % N * 4, z = (c / N | 0) * 4; for (let j = max(0, (z - 6) / T | 0); j <= min(M - 1, (z + 10) / T | 0); j++) for (let i = max(0, (x - 6) / T | 0); i <= min(M - 1, (x + 10) / T | 0); i++) { const t = j * M + i; if (!isDue[t]) { isDue[t] = 1; due.push(t); } } },
    /** Once a frame. The picture goes to the card at most three times a second. */
    work(dt, budget = 4) { wait -= dt; if (!due.length && sent) return; const w = wall(); if (!w) return; for (let n = 0; n < budget && due.length; n++) { const t = due.shift(); isDue[t] = 0; if (tile(t, w)) { fresh.push(t); sent = false; } } if (!sent && (wait <= 0 || budget > 99)) { wait = 0.33; sent = true; send(w); } },
    get left() { return due.length; },
  };
}
