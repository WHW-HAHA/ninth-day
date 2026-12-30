// The fixed shadows of a city 960 m wide (C-090). One map over all of it would be coarse, and would have to be drawn again as a whole whenever a house falls.
// So the map covers only what the camera can see and a rim of STEP metres. It is drawn when the camera leaves that rim or when something in it has changed: a handful of tiles, never the city. In the map view it covers everything.
// The centre sits on whole texels and the size stays the same, so edges do not crawl.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';

const STEP = 26, SOON = 12, UP = new THREE.Vector3(0, 1, 0);
// Block 8 by day uses it too, where the map is small (C-095): one map over the whole district gave half a metre a dot and a hitch whenever a house fell.
/** light: the DirectionalLight; dir: from the ground to the light; high: how far up things matter that stand at the rim; away, far: metres from the ground to the light and to the end of what it sees.
 *  whole: { x, z, left, right, top, bottom }, what the map covers in the map view. Without it: the bounds of the map. */
export function shadowArea({ scene, stage, light, dir, high = 70, away = 460, far = 980, whole = null }) {
  const { rig, renderer, fixed } = stage, S = light.shadow, cam = S.camera, D = new THREE.Vector3(), RX = new THREE.Vector3(), RY = new THREE.Vector3(), at = new THREE.Vector3(), f = new THREE.Vector3();
  const none = () => ({ u: 1e9, v: 1e9, ex: 0, ey: 0 }); let now = none(), next = now;      // what the map in the picture covers, and the one that is being drawn (fixed-shadows.js)
  const place = () => { light.position.copy(at).addScaledVector(D, away); light.target.position.copy(at); light.target.updateMatrixWorld(); }, half = (hx, hz) => [Math.abs(RX.x) * hx + Math.abs(RX.z) * hz, Math.abs(RY.x) * hx + Math.abs(RY.z) * hz];
  scene.add(light.target); Object.assign(cam, { near: 60, far }); fixed.done = () => { now = next; };
  const draw = whole => { cam.updateProjectionMatrix(); place(); if (!light.castShadow) now = next; else if (whole) renderer.shadowMap.needsUpdate = true; else fixed.ask(); return true; };
  const A = {
    aim(x, y, z) { D.set(x, y, z).normalize(); RX.crossVectors(UP, D).normalize(); RY.crossVectors(D, RX); now = next = none(); place(); },
    place,
    /** Once a frame, after the camera. Returns true when the map has to be drawn again because the picture has moved on. It begins SOON metres before the rim is used up and takes a few frames; if the picture gets past the old map meanwhile (a jump), the new one is drawn at once. */
    follow() {
      const all = rig.map > 0.02;
      if (all && whole) { if (next.ex === -1) return false; next = { u: 1e9, v: 1e9, ex: -1, ey: -1 }; at.set(whole.x, 0, whole.z); const { left, right, top, bottom } = whole; Object.assign(cam, { left, right, top, bottom }); return draw(true); }
      const B = L.bounds, seen = k => (all ? half((B.x1 - B.x0) / 2 + 40, (B.z1 - B.z0) / 2 + 40) : half(k * 0.268 * stage.W / stage.H * 1.1, k * 0.268 * 1.36)), d = all ? 0 : Math.ceil(rig.d / rig.base * 4) / 4 * rig.base;
      if (all) f.set((B.x0 + B.x1) / 2, 0, (B.z0 + B.z1) / 2); else { f.copy(rig.focus); f.z -= d * 0.05; }
      const [x, y] = seen(d), X = x + STEP, Y = y + STEP, fu = f.dot(RX), fv = f.dot(RY), [sx, sy] = seen(rig.d), out = Math.abs(fu - now.u) + sx > now.ex || Math.abs(fv - now.v) + sy > now.ey;
      if (!out && (fixed.busy || X === next.ex && Y === next.ey && Math.abs(fu - next.u) < STEP - SOON && Math.abs(fv - next.v) < STEP - SOON)) return false;
      const px = 2 * X / S.mapSize.x, py = (2 * Y + RY.y * high) / S.mapSize.y, u = Math.round(fu / px) * px, v = Math.round(fv / py) * py; next = { u, v, ex: X, ey: Y }; at.copy(f).addScaledVector(RX, u - fu).addScaledVector(RY, v - fv);
      cam.left = -X; cam.right = X; cam.bottom = -Y; cam.top = Y + RY.y * high; return draw(out);
    },
  };
  A.aim(dir.x, dir.y, dir.z); return A;
}
