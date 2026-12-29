// What the game's own model files (src/game/kit.js, models.js, walker.js, src/art/make/beast-pack.js) ask of the street around them, in the smallest form that works without a street:
// no light grid, no dust, no weather, no crowd. tools/portal-build.mjs puts this file in the place of look.js, day.js, crowd-sim.js, shared/layout.js and art/baked.js, so the models themselves are the game's, line for line.
import * as THREE from 'three';
import { inflateSync } from 'three/examples/jsm/libs/fflate.module.js';
import { noiseTexture, NOISE_LITE } from '../../lite.js';
import { decode, PACK } from '../../art/pack.js';

/* ---------- look.js ---------- */
export const N3 = noiseTexture(), SEEN = '\n#define SEEN_AT(p) 1.\n', look = { time: 'night' };
const VARY = '#include <common>\nvarying vec3 vWP,vWN;', base = m => { m.onBeforeCompile = sh => { sh.uniforms.tN3 = { value: N3 }; sh.vertexShader = sh.vertexShader.replace('#include <common>', VARY); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', VARY + NOISE_LITE); }; return m; };
export const M = { uMetal: base(new THREE.MeshStandardMaterial()), horde: base(new THREE.MeshLambertMaterial({ vertexColors: true })) };
/* ---------- day.js, crowd-sim.js, layout.js ---------- */
export const DAY = false, DAYDEAD = null, STATE_GLSL = '', GAIT_GLSL = '', layout = { buildings: [], size: 100, zones: [], GATES: [] };
/* ---------- baked.js: one model per file, docs/play/portal-models/<id>.js, made by tools/portal-build.mjs ---------- */
const packs = new Map();
/** Unpacks what the file of this model has left in globalThis.LSMODEL. Returns false when it is not there or of another make. */
export function unpack(id) {
  if (packs.has(id)) return true; const m = globalThis.LSMODEL?.[id]; if (!m || m.v !== PACK) return false; delete globalThis.LSMODEL[id];
  const s = atob(m.data), z = new Uint8Array(s.length); for (let i = 0; i < z.length; i++) z[i] = s.charCodeAt(i); const raw = inflateSync(z), n = new DataView(raw.buffer, raw.byteOffset).getUint32(0, true);
  packs.set(id, { dir: { [id]: { '{}': JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + n))) } }, bytes: raw.subarray(4 + n) }); return true;
}
export function proto(id, v = {}) { const { lite, ...rest } = v, t = packs.has(id) && decode(packs.get(id), id, rest); if (!t) throw new Error('no model ' + id); return t; }
