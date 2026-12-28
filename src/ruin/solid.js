// A small solver for falling pieces of masonry: boxes with weight, spin, bounce and friction against a height field and upright walls, and a rough shove between each other.
// Only for the eye: the rules (rules.js) never read anything from here. Arrays of numbers, nothing is allocated after construction.
const { sqrt, abs, min, max, floor } = Math, G = 9.81, HASH = 1024;

export class Solid {
  /** world: { F: height of the ground or the rubble every metre, 640 x 640 from -320; S: top of a wall standing there or -1, 136 x 136 squares of 3 m from -204 }. Read straight from the arrays: a function that hands back a fraction leaves garbage behind on every call, and this asks ten thousand times a frame. onHit(i, speed), onRest(i): called while stepping. */
  constructor(cap, world, onHit, onRest) {
    this.cap = cap; this.world = world; this.onHit = onHit; this.onRest = onRest; const f = n => new Float32Array(cap * n);
    this.p = f(3); this.v = f(3); this.q = f(4); this.w = f(3); this.h = f(3); this.wait = f(1); this.age = f(1); this.calm = f(1); this.r = f(1); this.out = f(2);           // h: half sizes. out: the way it is pushed while it lies on a stump
    this.live = new Uint8Array(cap); this.hits = new Uint8Array(cap); this.top = 0; this.n = 0; this.head = new Int16Array(HASH); this.link = new Int16Array(cap); this.free = 0;
  }
  add() { let i = this.free; while (i < this.cap && this.live[i]) i++; if (i >= this.cap) return -1; this.free = i + 1; this.live[i] = 1; this.hits[i] = 0; this.wait[i] = this.age[i] = this.calm[i] = 0; this.out[i * 2] = this.out[i * 2 + 1] = 0; if (i >= this.top) this.top = i + 1; this.n++; return i; }
  remove(i) { if (!this.live[i]) return; this.live[i] = 0; this.n--; if (i < this.free) this.free = i; while (this.top && !this.live[this.top - 1]) this.top--; }
  clear() { this.live.fill(0); this.n = this.top = this.free = 0; }
  step(dt) { const n = dt > 0.0175 ? min(4, Math.ceil(dt * 60 - 0.05)) : 1; for (let k = 0; k < n; k++) this.sub(dt / n); if (this.n > 1) this.shove(dt); }
  sub(dt) {
    const { p, v, q, w, h, live, wait, age, calm, r, out } = this, { F, S } = this.world;
    for (let i = 0, m = this.top; i < m; i++) {
      if (!live[i]) continue; if (wait[i] > 0) { wait[i] -= dt; continue; } const a = i * 3, b = i * 4; age[i] += dt; if (p[a] > 195 || p[a] < -195 || p[a + 2] > 195 || p[a + 2] < -195) { this.onRest(i); continue; }
      v[a + 1] -= G * dt; const px = p[a] += v[a] * dt; let py = p[a + 1] += v[a + 1] * dt; const pz = p[a + 2] += v[a + 2] * dt; let wx = w[a], wy = w[a + 1], wz = w[a + 2];
      let x = q[b], y = q[b + 1], z = q[b + 2], s = q[b + 3]; const k = dt * 0.5, nx = x + k * (wx * s + wy * z - wz * y), ny = y + k * (wy * s + wz * x - wx * z), nz = z + k * (wz * s + wx * y - wy * x), ns = s - k * (wx * x + wy * y + wz * z), l = 1 / sqrt(nx * nx + ny * ny + nz * nz + ns * ns); x = q[b] = nx * l; y = q[b + 1] = ny * l; z = q[b + 2] = nz * l; s = q[b + 3] = ns * l;
      /* a wall in the way: out through its nearest face */
      const wx0 = (px + 204) / 3 | 0, wz0 = (pz + 204) / 3 | 0, wall = S[wz0 * 136 + wx0]; if (wall > py + 0.4 && age[i] > 0.05) { const E = 0.7; let bx = 0, bz = 0; if (S[wz0 * 136 + ((px + E + 204) / 3 | 0)] < py) bx = 1; else if (S[wz0 * 136 + ((px - E + 204) / 3 | 0)] < py) bx = -1; else if (S[((pz + E + 204) / 3 | 0) * 136 + wx0] < py) bz = 1; else if (S[((pz - E + 204) / 3 | 0) * 136 + wx0] < py) bz = -1; else { bx = out[i * 2]; bz = out[i * 2 + 1]; } p[a] += bx * dt * 6; p[a + 2] += bz * dt * 6; const vn = v[a] * bx + v[a + 2] * bz; if (vn < 0.5) { v[a] += bx * (0.5 - vn); v[a + 2] += bz * (0.5 - vn); } }
      let base = wall; if (wall < 0) { const U = px + 320, V = pz + 320, m0 = U | 0, n0 = V | 0, o = n0 * 640 + m0, f = U - m0, k = V - n0; base = (F[o] * (1 - f) + F[o + 1] * f) * (1 - k) + (F[o + 640] * (1 - f) + F[o + 641] * f) * k; } else if (wall > py + 0.4) base = 0; if (py < base - 0.3) { py = p[a + 1] = min(base - 0.3, py + 0.16); if (v[a + 1] < -2) v[a + 1] *= 0.5; }      // never through the street, however fast
      if (py - r[i] > base + 0.8 + r[i] * 0.5) continue;
      /* corners */
      const X = h[a], Y = h[a + 1], Z = h[a + 2], ax = (1 - 2 * (y * y + z * z)) * X, ay = 2 * (x * y + z * s) * X, az = 2 * (x * z - y * s) * X, cx = 2 * (x * y - z * s) * Y, cy = (1 - 2 * (x * x + z * z)) * Y, cz = 2 * (y * z + x * s) * Y, dx = 2 * (x * z + y * s) * Z, dy = 2 * (y * z - x * s) * Z, dz = (1 - 2 * (x * x + y * y)) * Z;
      const inv = 3.6 / (X * X + Y * Y + Z * Z), mu = 0.62; let deep = 0, touch = 0, hard = 0;
      for (let c = 0; c < 8; c++) {
        const e = c & 1 ? 1 : -1, f = c & 2 ? 1 : -1, g = c & 4 ? 1 : -1, rx = ax * e + cx * f + dx * g, ry = ay * e + cy * f + dy * g, rz = az * e + cz * f + dz * g, gx = px + rx, gz = pz + rz, U = gx + 320, V = gz + 320, m0 = U | 0, o0 = V | 0, o = o0 * 640 + m0, fu = U - m0, fv = V - o0, A = F[o], B = F[o + 1], C = F[o + 640], D = F[o + 641], st = S[((gz + 204) / 3 | 0) * 136 + ((gx + 204) / 3 | 0)], gh = st >= 0 ? st : (A * (1 - fu) + B * fu) * (1 - fv) + (C * (1 - fu) + D * fu) * fv, pen = gh - py - ry; if (pen < 0 || pen > 1.2 && st >= 0) continue; touch++; if (pen > deep) deep = pen;
        // straight up is good enough as the direction of the push; the slope of a heap comes in through a sideways part of it
        const sx = st >= 0 ? 0 : (A - B) * (1 - fv) + (C - D) * fv, sz = st >= 0 ? 0 : (A - C) * (1 - fu) + (B - D) * fu; let n0 = abs(sx) < 1.5 ? sx : 0, n1 = 1, n2 = abs(sz) < 1.5 ? sz : 0; const nl = 1 / sqrt(n0 * n0 + 1 + n2 * n2); n0 *= nl; n1 *= nl; n2 *= nl;
        const vx = v[a] + wy * rz - wz * ry, vy = v[a + 1] + wz * rx - wx * rz, vz = v[a + 2] + wx * ry - wy * rx, vn = vx * n0 + vy * n1 + vz * n2; if (vn >= 0) continue; if (-vn > hard) hard = -vn;
        const tx = ry * n2 - rz * n1, ty = rz * n0 - rx * n2, tz = rx * n1 - ry * n0, j = -vn * (vn < -2.5 ? 1.14 : 1) / (1 + inv * (tx * tx + ty * ty + tz * tz)); let ix = n0 * j, iy = n1 * j, iz = n2 * j;
        const fx = vx - vn * n0, fy = vy - vn * n1, fz = vz - vn * n2, fl = sqrt(fx * fx + fy * fy + fz * fz); if (fl > 1e-4) { const J = min(mu * j, fl / (1 + inv * (rx * rx + ry * ry + rz * rz))) / fl; ix -= fx * J; iy -= fy * J; iz -= fz * J; }
        v[a] += ix; v[a + 1] += iy; v[a + 2] += iz; wx += inv * (ry * iz - rz * iy); wy += inv * (rz * ix - rx * iz); wz += inv * (rx * iy - ry * ix);
      }
      if (touch) { p[a + 1] += min(deep * 0.3, 0.14); const old = age[i] > 4 ? 6 : 1.6, d = 1 - min(0.5, old * dt); wx *= d; wy *= d; wz *= d; const e = 1 - min(0.5, (age[i] > 4 ? 5 : 0.8) * dt); v[a] *= e; v[a + 2] *= e;
        if (out[i * 2] || out[i * 2 + 1]) if (wall >= 0 && wall <= py + 0.4) { v[a] += out[i * 2] * 5 * dt; v[a + 2] += out[i * 2 + 1] * 5 * dt; } }
      const sp = wx * wx + wy * wy + wz * wz; if (sp > 90) { const d = 9.5 / sqrt(sp); wx *= d; wy *= d; wz *= d; } w[a] = wx; w[a + 1] = wy; w[a + 2] = wz;
      if (hard > 3.2) this.onHit(i, hard); if (!live[i]) continue;
      const lim = age[i] > 5 ? 0.6 : age[i] > 2.5 ? 0.22 : 0.1, slow = v[a] * v[a] + v[a + 1] * v[a + 1] + v[a + 2] * v[a + 2] + (wx * wx + wy * wy + wz * wz) * r[i] * r[i] * 0.5; calm[i] = touch > (age[i] > 3 ? 0 : 1) && slow < lim ? calm[i] + dt : max(0, calm[i] - dt); if (calm[i] > 0.22 || age[i] > 7 && (touch || py < base + r[i])) this.onRest(i);
    }
  }
  /** Pieces close to each other swap some of their speed, so a falling wall jostles instead of passing through itself. */
  shove() {
    const { p, v, w, r, live, wait, age, head, link } = this, key = (x, z) => (Math.imul(x, 73) ^ Math.imul(z, 179)) & HASH - 1; head.fill(-1);
    for (let i = 0; i < this.top; i++) { if (!live[i] || wait[i] > 0 || age[i] < 0.35 || r[i] < 0.5) continue; const X = floor(p[i * 3] / 2.4), Z = floor(p[i * 3 + 2] / 2.4), k = key(X, Z); 
      for (let j = head[k], n = 0; j >= 0 && n < 6; j = link[j], n++) { const dx = p[i * 3] - p[j * 3], dy = p[i * 3 + 1] - p[j * 3 + 1], dz = p[i * 3 + 2] - p[j * 3 + 2], R = (r[i] + r[j]) * 0.62, d2 = dx * dx + dy * dy + dz * dz; if (d2 > R * R || d2 < 1e-4) continue; const d = 1 / sqrt(d2), a = i * 3, b = j * 3, rel = ((v[a] - v[b]) * dx + (v[a + 1] - v[b + 1]) * dy + (v[a + 2] - v[b + 2]) * dz) * d; if (rel > 0.2) continue;
        const m = r[i] * r[i] * r[i], o = r[j] * r[j] * r[j], J = (0.25 - rel) * 0.7, s = J * o / (m + o), t = J * m / (m + o); v[a] += dx * d * s; v[a + 1] += dy * d * s * 0.5; v[a + 2] += dz * d * s; v[b] -= dx * d * t; v[b + 1] -= dy * d * t * 0.5; v[b + 2] -= dz * d * t; w[a] += dz * d * s * 0.5; w[a + 2] -= dx * d * s * 0.5; }
      link[i] = head[k]; head[k] = i; }
  }
}
