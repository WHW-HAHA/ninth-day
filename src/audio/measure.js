// Numbers and pictures for sounds nobody in the workshop can hear. Used by the listening page and by tools/audio-check.mjs.
export const db = x => 20 * Math.log10(Math.max(x, 1e-9));

/** K-weighting of ITU-R BS.1770 (the two filters of the recommendation, recomputed for any sample rate). */
function weighted(d, rate) {
  const run = (x, [b0, b1, b2, a1, a2]) => { const y = new Float32Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < x.length; i++) { const v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; } return y; };
  let K = Math.tan(Math.PI * 1681.974450955533 / rate), Q = 0.7071752369554196; const Vh = 10 ** (3.999843853973347 / 20), Vb = Vh ** 0.4996667741545416; let a0 = 1 + K / Q + K * K;
  const shelf = [(Vh + Vb * K / Q + K * K) / a0, 2 * (K * K - Vh) / a0, (Vh - Vb * K / Q + K * K) / a0, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0];
  K = Math.tan(Math.PI * 38.13547087602444 / rate); Q = 0.5003270373238773; a0 = 1 + K / Q + K * K; return run(run(d, shelf), [1, -2, 1, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0]);
}
/** max: the loudest 400 ms (blocks every 100 ms; shorter sounds are filled up with silence, so a 0.2 s shot counts as less than a 2 s rumble, as it does to the ear). all: gated mean of the whole piece. Mono counts as one channel. */
export function loudness(channels, rate) {
  const w = channels.map(c => weighted(c, rate)), n = w[0].length, B = Math.round(0.4 * rate), H = Math.round(0.1 * rate), blocks = []; let max = 0;
  for (let s = 0; s === 0 || s + B <= n + H; s += H) { let e = 0; for (const c of w) for (let i = s; i < Math.min(n, s + B); i++) e += c[i] * c[i]; e /= B; blocks.push(e); if (e > max) max = e; }
  const L = e => -0.691 + 10 * Math.log10(Math.max(e, 1e-12)), mean = l => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length); let g = blocks.filter(e => L(e) > -70); g = g.filter(e => L(e) > L(mean(g)) - 10); return { max: L(max), all: L(mean(g)) };
}
function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } } for (let len = 2; len <= n; len <<= 1) { const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a), h = len >> 1; for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let k = 0; k < h; k++) { const p = i + k, q = p + h, xr = re[q] * cr - im[q] * ci, xi = re[q] * ci + im[q] * cr; re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } } } }
/** What is left on a tablet: its loudspeaker gives next to nothing below 250 Hz (two second-order high-passes stand in for it). */
function tablet(d, rate) { const w = 2 * Math.PI * 250 / rate, c = Math.cos(w), al = Math.sin(w) / 1.4142, a0 = 1 + al, k = [(1 + c) / 2 / a0, -(1 + c) / a0, (1 + c) / 2 / a0, -2 * c / a0, (1 - al) / a0]; let x = d; for (let r = 0; r < 2; r++) { const y = new Float32Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < x.length; i++) { const v = k[0] * x[i] + k[1] * x1 + k[2] * x2 - k[3] * y1 - k[4] * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; } x = y; } return x; }
/** Power per bin of successive frames. */
export function spectra(d, rate, N = 2048, hop = N / 2) { const out = []; for (let s = 0; s === 0 || s + N / 2 <= d.length; s += hop) { const re = new Float64Array(N), im = new Float64Array(N); for (let i = 0; i < N && s + i < d.length; i++) re[i] = d[s + i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * (i + 0.5) / N)); fft(re, im); const p = new Float64Array(N / 2); for (let i = 0; i < N / 2; i++) p[i] = re[i] * re[i] + im[i] * im[i]; out.push(p); } return out; }

export function measure(buffer) {
  const rate = buffer.sampleRate, ch = Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i)); let peak = 0, over = 0, flat = 0, first = -1, last = 0; const n = ch[0].length;
  for (const c of ch) for (let i = 0; i < n; i++) { const a = Math.abs(c[i]); if (a > peak) peak = a; if (a >= 1) over++; if (a >= 0.955) flat++; } for (let i = 0; i < n; i++) if (Math.abs(ch[0][i]) > peak * 0.003) { if (first < 0) first = i; last = i; }
  const N = 2048, sum = new Float64Array(N / 2); for (const p of spectra(ch[0], rate, N, N / 2)) for (let i = 0; i < p.length; i++) sum[i] += p[i]; let e = 0, m = 0, low = 0, mid = 0; for (let i = 1; i < N / 2; i++) { const f = i * rate / N; e += sum[i]; m += sum[i] * f; if (f < 150) low += sum[i]; else if (f < 2000) mid += sum[i]; }
  // the sum of squares below 150 Hz, as a level that can be compared between sounds (Parseval, Hann window at half overlap)
  const energy = low / (N * N) * N * 2 / 0.75 / rate, L = loudness(ch, rate); return { flat: flat / n / ch.length, small: loudness(ch.map(c => tablet(c, rate)), rate).max, peak, over, seconds: Math.max(0, last - first) / rate, lufs: L.max, all: L.all, centroid: e ? m / e : 0, low: e ? low / e : 0, mid: e ? mid / e : 0, high: e ? 1 - (low + mid) / e : 0, lowDb: 10 * Math.log10(Math.max(1e-12, energy)) };
}

export function drawWave(g, buffer, x, y, w, h, colour) { const d = buffer.getChannelData(0), n = d.length; g.fillStyle = colour; for (let i = 0; i < w; i++) { let a = 0, b = 0; for (let k = Math.floor(i * n / w), e = Math.max(k + 1, Math.floor((i + 1) * n / w)); k < e; k++) { if (d[k] > a) a = d[k]; if (d[k] < b) b = d[k]; } g.fillRect(x + i, y + h / 2 - a * h / 2, 1, Math.max(1, (a - b) * h / 2)); } }
const HEAT = [[0, 8, 10, 14], [0.25, 32, 44, 84], [0.5, 122, 52, 96], [0.75, 226, 112, 58], [1, 255, 226, 150]];
export function drawSpectrum(g, buffer, x, y, w, h) {                  // time across, 40 Hz to 16 kHz upwards on a logarithmic scale, 70 dB of range
  const d = buffer.getChannelData(0), rate = buffer.sampleRate, N = 2048, f = spectra(d, rate, N, Math.max(64, Math.floor(d.length / w))), im = g.createImageData(w, h); let top = 0; for (const p of f) for (const v of p) if (v > top) top = v;
  for (let i = 0; i < w; i++) { const p = f[Math.min(f.length - 1, Math.floor(i * f.length / w))]; for (let j = 0; j < h; j++) { const F = 40 * 400 ** (1 - j / h), F2 = 40 * 400 ** (1 - (j - 1) / h); let v = 0; for (let k = Math.max(1, Math.floor(F * N / rate)); k <= Math.min(p.length - 1, Math.max(1, Math.floor(F2 * N / rate))); k++) if (p[k] > v) v = p[k]; const u = Math.max(0, 1 + 10 * Math.log10(v / top + 1e-12) / 70); let k = 0; while (k < 3 && u > HEAT[k + 1][0]) k++; const A = HEAT[k], B = HEAT[k + 1], q = Math.min(1, (u - A[0]) / (B[0] - A[0])), o = (j * w + i) * 4; for (let c = 1; c < 4; c++) im.data[o + c - 1] = A[c] + (B[c] - A[c]) * q; im.data[o + 3] = 255; } }
  g.putImageData(im, x, y);
}
