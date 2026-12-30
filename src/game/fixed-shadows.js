// The map of the fixed shadows (houses, parked cars, barricades), drawn anew over several frames (C-226). In one frame it was the dearest picture of the match: 18,000 to 71,000 triangles and 14 to 56 draws on top of the rest.
// Two maps. The picture keeps reading the one that is whole, with the matrix it was drawn with; the other is filled a few things a frame and takes its place when nothing is missing. So no frame ever sees half a shadow, and what comes out is dot for dot what one draw would have given.
// It hangs in the place where three draws its shadow maps, so every rule of the things themselves (strips.js, slim(), herd(), customDepthMaterial, shadowSide) holds as before.
//   ask()                               something has changed: a new map, in slices. While one is being drawn it begins again before anyone has seen it, or a house that falls between two slices would leave half its shadow standing.
//   again()                             the same, but only for a map that is being drawn: false when there is none, or when it has begun again too often. For who has a rhythm of his own (day-scene.js).
//   renderer.shadowMap.needsUpdate      as ever: the whole map in this very frame. For a camera that has jumped, a new sun, a card that was taken away.
import * as THREE from 'three';

const TRIS = 9000, CALLS = 4, FRAMES = 7, OVER = 2;       // a frame's share; a map that would need more than FRAMES of them gets larger ones. OVER: how often a map is begun again because something moved while it was being drawn

/** things(): everything that may throw a shadow, also what is not in the picture. fresh(): called before the first slice, to bring the matrices of what is not in the picture up to date. */
export function createFixedShadows({ renderer, scene, things, fresh }) {
  const sm = renderer.shadowMap, draw = sm.render, info = renderer.info.render, one = new THREE.Object3D(), ready = new THREE.Matrix4(), next = new THREE.Matrix4(), none = [], nothing = () => {};
  let back = null, list = none, at = 0, asked = false, busy = false, stale = false, tries = 0, share = TRIS, calls = CALLS, bare = true; one.matrixAutoUpdate = false;
  const make = S => { const t = new THREE.WebGLRenderTarget(S.mapSize.x, S.mapSize.y, { format: THREE.RedFormat, generateMipmaps: false }), d = t.depthTexture = new THREE.DepthTexture(S.mapSize.x, S.mapSize.y, THREE.UnsignedIntType); d.format = THREE.DepthFormat; d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; return t; };      // as three makes its own, but the colours that nobody reads take one byte, not four
  /** Triangles in the map of the sun, or a little more. Asked right after intersectsFrustum(), which is where strips and herds settle what they show. */
  const price = o => o.shade ?? Math.min((o.geometry.index ?? o.geometry.attributes.position).count, o.geometry.drawRange.count) / 3 * (o.isInstancedMesh ? o.count : 1);
  /** One thing, or null to wipe only, into the map that is being filled. */
  function put(o, lights, cam) {
    const S = lights[0].shadow, front = S.map, clear = renderer.clear, kids = o?.children; ready.copy(S.matrix); S.map = back; one.children = o ? [o] : none; if (o) o.children = none; if (!bare) renderer.clear = nothing; sm.needsUpdate = true;
    try { draw.call(sm, lights, one, cam); } finally { if (o) o.children = kids; one.children = none; renderer.clear = clear; sm.needsUpdate = false; S.map = front; next.copy(S.matrix); S.matrix.copy(ready); } bare = false;
  }
  function begin(lights, cam) {
    const S = lights[0].shadow; asked = stale = false; busy = bare = true; at = 0; list = []; fresh(); back ??= make(S); put(null, lights, cam); const f = S.getFrustum(); let tris = 0;      // put() has set the frustum of the new place
    const walk = o => { if (!o.visible) return; if (o.isMesh && o.castShadow && o.layers.test(cam.layers) && (!o.frustumCulled || o.intersectsFrustum(f))) { const n = price(o); list.push([o, n]); tris += n; } for (const c of o.children) walk(c); }; for (const o of things()) walk(o);
    share = Math.max(TRIS, tris / (FRAMES - 1)); calls = Math.max(CALLS, Math.ceil(list.length / (FRAMES - 1)));
  }
  const shown = o => { for (; o; o = o.parent) { if (!o.visible) return false; if (o === scene) return true; } return false; };      // it may have been taken away since the first slice
  function slice(lights, cam) {
    const t0 = info.triangles, c0 = info.calls; while (at < list.length) {
      const [o, n] = list[at], used = info.triangles - t0; if (info.calls - c0 >= calls || used && used + n > share) return; at++; if (shown(o)) put(o, lights, cam);
    }
    if (stale) { tries++; begin(lights, cam); return; } const S = lights[0].shadow, was = S.map; S.map = back; back = was; S.matrix.copy(next); busy = false; list = none; api.done();
  }
  sm.render = (lights, what, cam) => {
    if (what !== scene || !lights.length || lights.length > 1) return draw.call(sm, lights, what, cam);
    if (sm.needsUpdate) { busy = asked = stale = false; list = none; lights[0].shadow.map ??= make(lights[0].shadow); draw.call(sm, lights, what, cam); api.done(); return; }
    if (!busy && asked && lights[0].shadow.map) { tries = 0; begin(lights, cam); } if (busy) slice(lights, cam);
  };
  const api = {
    whole: false,                                                          // true while things are left out of the picture (vista.js): then always at once
    get busy() { return busy; },
    again() { if (!busy || tries >= OVER) return false; return stale = true; },
    ask() { if (api.whole) sm.needsUpdate = true; else if (!api.again()) asked = true; },
    done() {},                                                             // the new map is the one in the picture (shadow-area.js)
  };
  return api;
}
