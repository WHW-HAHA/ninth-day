// A handful of the Homeward, standing still: the game's own figure (src/game/walker.js, 107 triangles) put into the game's own walking pose once, on the processor.
// The pose is the living part of walker.js' vertex shader, line for line, without the crowd around it: ph = where in the stride, run = 0 walker, 1 runner, seed = who it is.
import * as THREE from 'three';
import { walkerGeometry } from '../../game/walker.js';
const { sin, cos, asin, sqrt, abs, max, min, PI } = Math, mix = (a, b, k) => a + (b - a) * k, fract = x => x - Math.floor(x), hh = x => fract(sin(x * 91.73 + .37) * 4375.85), LEG = .8;
const rX = (p, a) => { const c = cos(a), s = sin(a), y = p.y; p.y = y * c - p.z * s; p.z = y * s + p.z * c; }, rZ = (p, a) => { const c = cos(a), s = sin(a), x = p.x; p.x = x * c - p.y * s; p.y = x * s + p.y * c; }, rY = (p, a) => { const c = cos(a), s = sin(a), x = p.x; p.x = x * c + p.z * s; p.z = p.z * c - x * s; };
const step1 = (u, d) => { if (u < d) return [1 - 2 * u / d, 0]; const w = (u - d) / (1 - d); return [-1 + 2 * w * w * (3 - 2 * w), sin(w * PI)]; };
const SKIN = ['#66655b', '#6d6355', '#5e6257', '#6f655b'], TOPS = ['#4a2a26', '#3b3f45', '#484238', '#343e42', '#4d4338', '#3a3540'], LEGS = ['#26292e', '#2e2a25', '#232629', '#312c28'];      // close to the game's own

function one(out, G, { x, z, ry, sd, ph, run }) {
  const P = G.attributes.position.array, C = G.attributes.color.array, L = G.attributes.aL.array, h1 = hh(sd), h2 = hh(sd + 1), h3 = hh(sd + 2), h4 = hh(sd + 3), h5 = hh(sd + 4), sc = .96 + .22 * h2, A = mix(.32 + .18 * h5, .6 + .14 * h5, run), sA = sin(A), cA = cos(A), d = mix(.56, .42, run);
  const LL = step1(ph, d), RR = step1(fract(ph + .5), d), sl = LL[0] * sA, sr = RR[0] * sA, drop = LEG * (1 - max(LL[1] > 0 ? cA : sqrt(1 - sl * sl), RR[1] > 0 ? cA : sqrt(1 - sr * sr))), beat = sin(ph * 2 * PI), wob = sin(sd * 40), lean = mix(.12 + .26 * h1, .5 + .12 * h1, run);
  const pick = (a, h) => new THREE.Color(a[Math.floor(h * (a.length - .01))]), skin = pick(SKIN, h1), top = pick(TOPS, h2), leg = pick(LEGS, h3), raw = new THREE.Color('#fff'), hair = skin.clone().multiplyScalar(.25 + .5 * h4), p = new THREE.Vector3(), at = [];
  for (let i = 0; i < P.length / 3; i++) {
    const kind = L[i * 4], side = L[i * 4 + 1], w = L[i * 4 + 2], pt = L[i * 4 + 3]; p.fromArray(P, i * 3);
    if (kind < .5) {
      const g = side < 0 ? LL : RR, lame = abs(side - (h3 < .5 ? -1 : 1)) < .5 && h4 < .6 ? mix(.3, 1, run) : 1, th = asin(g[0] * sA), kn = g[1] * (.2 + 1.25 * A + .75 * run) * lame + .03, up = -(th + kn * .5); p.y -= .86;
      if (w > 1.5) { p.y += .8; rX(p, -(up + kn) * .85); p.y -= .8; } if (w > .01) { p.y += .42; rX(p, kn * min(w, 1)); p.y -= .42; } rX(p, up); rZ(p, side * .03); p.y += .86;
    } else {
      if (kind > 2.5) {
        const s = side < 0 ? -beat : beat, hang = (h2 < .3 && side < 0) || (h2 > .7 && side > 0) ? 1 : 0; let a = mix(-(1.12 + .45 * h3 + .12 * side * (h4 - .5)) + .13 * s, .12 - .45 * s * A, hang); a = mix(a, -1.15 + .75 * s, run); const el = mix(-mix(.3 + .3 * h5, .12 + .2 * h3, hang), -1 + .3 * s, run);
        p.x -= side * .33; p.y -= 1.41; if (w > .01) { p.y += .36; rX(p, el * min(w, 1)); p.y -= .36; } rX(p, a); rZ(p, side * (mix(.1, -.12, a >= -.6 ? 0 : 1) + .1 * h5 * (1 - hang))); p.x += side * .33; p.y += 1.41;
      } else if (kind > 1.5) { p.y -= 1.47; p.z -= .02; rZ(p, (h4 - .5) * .75 + beat * .05); rX(p, -lean * .55 + (h5 - .5) * .3); rY(p, (h3 - .5) * .7 + wob * .12); p.y += 1.47; p.z += .02; }
      p.y -= .81; rX(p, lean); rZ(p, beat * .09 * (.4 + A) + (h5 - .5) * .16 + wob * .02); rY(p, (sl - sr) * .22); p.y += .81;
    }
    p.y -= drop; p.multiplyScalar(sc); rY(p, ry); at.push(p.x + x, max(p.y, .004), p.z + z);
    const c = pt < .5 ? skin : pt < 1.5 ? top : pt < 2.5 ? leg : pt < 4.5 ? raw : pt < 5.5 ? hair : h5 < .5 ? top : skin; out.c.push(c.r * C[i * 3], c.g * C[i * 3 + 1], c.b * C[i * 3 + 2]);
  }
  const base = out.p.length / 3; out.p.push(...at); for (const i of G.index.array) out.i.push(i + base);
}
/** A mesh of its own shape: list = [{ x, z, ry, sd, ph, run }]. One draw. */
export function crowd(list) {
  const G = walkerGeometry(0), out = { p: [], c: [], i: [] }; for (const b of list) one(out, G, b); G.dispose();
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(out.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(out.c, 3)); g.setIndex(out.i); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, metalness: 0, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; m.userData.tris = out.i.length / 3; return m;
}
