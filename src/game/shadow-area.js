// The fixed shadows of a city 960 m wide (C-090). One map over all of it would be coarse, and would have to be drawn again as a whole whenever a house falls.
// So the map covers only what the camera can see and a rim of STEP metres. It is drawn when the camera leaves that rim or when something in it has changed: a handful of tiles, never the city. In the map view it covers everything.
// The centre sits on whole texels and the size stays the same, so edges do not crawl.
import * as THREE from 'three';
import { layout as L } from '../shared/layout.js';

const STEP = 26, UP = new THREE.Vector3(0, 1, 0);
// Block 8 by day uses it too, where the map is small (C-095): one map over the whole district gave half a metre a dot and a hitch whenever a house fell.
/** light: the DirectionalLight; dir: from the ground to the light; high: how far up things matter that stand at the rim; away, far: metres from the ground to the light and to the end of what it sees.
 *  whole: { x, z, left, right, top, bottom }, what the map covers in the map view. Without it: the bounds of the map. */
export function shadowArea({ scene, stage, light, dir, high = 70, away = 460, far = 980, whole = null }) {
  const { rig, renderer } = stage, S = light.shadow, cam = S.camera, D = new THREE.Vector3(), RX = new THREE.Vector3(), RY = new THREE.Vector3(), at = new THREE.Vector3(), f = new THREE.Vector3(); let u = 1e9, v = 1e9, ex = 0, ey = 0;
  const place = () => { light.position.copy(at).addScaledVector(D, away); light.target.position.copy(at); light.target.updateMatrixWorld(); };
  scene.add(light.target); Object.assign(cam, { near: 60, far });
  const A = {
    aim(x, y, z) { D.set(x, y, z).normalize(); RX.crossVectors(UP, D).normalize(); RY.crossVectors(D, RX); u = 1e9; place(); },
    place,
    /** Once a frame, after the camera. Returns true when the map has to be drawn again because the picture has moved on. */
    follow() {
      const all = rig.map > 0.02;
      if (all && whole) { if (ex === -1) return false; ex = ey = -1; at.set(whole.x, 0, whole.z); const { left, right, top, bottom } = whole; Object.assign(cam, { left, right, top, bottom }); cam.updateProjectionMatrix(); place(); if (light.castShadow) renderer.shadowMap.needsUpdate = true; return true; }
      const B = L.bounds, d = all ? 0 : Math.ceil(rig.d / rig.base * 4) / 4 * rig.base, hx = all ? (B.x1 - B.x0) / 2 + 40 : d * 0.268 * stage.W / stage.H * 1.1, hz = all ? (B.z1 - B.z0) / 2 + 40 : d * 0.268 * 1.36;
      if (all) f.set((B.x0 + B.x1) / 2, 0, (B.z0 + B.z1) / 2); else { f.copy(rig.focus); f.z -= d * 0.05; }
      const X = Math.abs(RX.x) * hx + Math.abs(RX.z) * hz + STEP, Y = Math.abs(RY.x) * hx + Math.abs(RY.z) * hz + STEP, fu = f.dot(RX), fv = f.dot(RY);
      if (X === ex && Y === ey && Math.abs(fu - u) < STEP && Math.abs(fv - v) < STEP) return false;
      ex = X; ey = Y; const px = 2 * X / S.mapSize.x, py = (2 * Y + RY.y * high) / S.mapSize.y; u = Math.round(fu / px) * px; v = Math.round(fv / py) * py; at.copy(f).addScaledVector(RX, u - fu).addScaledVector(RY, v - fv);
      cam.left = -X; cam.right = X; cam.bottom = -Y; cam.top = Y + RY.y * high; cam.updateProjectionMatrix(); place(); if (light.castShadow) renderer.shadowMap.needsUpdate = true; return true;
    },
  };
  A.aim(dir.x, dir.y, dir.z); return A;
}
