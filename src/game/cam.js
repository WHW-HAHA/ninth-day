// Where the camera looks: at the player's unit, or wherever the player has dragged the picture to.
import { layout as L } from '../shared/layout.js';

const PAD = 28, LIM = { x: L.EDGE + PAD, z0: -L.EDGE - PAD, z1: (L.free ? L.EDGE : 144) + PAD }, clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createCam(stage) {
  const { rig, camera } = stage, at = { x: 0, z: 0 }, grip = { x: 0, z: 0 }, cur = { x: 0, y: 0 };
  /** Street point under a pixel, relative to the point the camera looks at. Worked out from the rig instead of the camera matrix, so shaking cannot jerk a drag. */
  function reach(px, py, out) {
    const T = Math.tan(camera.fov * Math.PI / 360), u = (px / stage.W * 2 - 1) * T * stage.W / stage.H, v = (1 - py / stage.H * 2) * T, s = Math.sin(rig.pitch), c = Math.cos(rig.pitch), k = (s * rig.d - 0.3) / (s - v * c); out.x = u * k; out.z = c * rig.d - k * (v * s + c); return out;
  }
  const cam = {
    detached: false, dragging: false,
    /** Takes hold of the ground under this pixel. Not while the whole district is on screen: there is nothing to pan to. */
    grab(px, py) { if (rig.map > 0) return false; reach(px, py, at); grip.x = rig.x + at.x; grip.z = rig.z + at.z; cur.x = px; cur.y = py; cam.dragging = cam.detached = true; return true; },
    move(px, py) { cur.x = px; cur.y = py; },
    drop() { cam.dragging = false; },
    home() { cam.detached = cam.dragging = false; },
    /** Once a frame, with the place the camera would follow. */
    update(dt, x, z, snap) {
      if (snap) cam.home(); if (!cam.detached) return rig.update(dt, x, z, snap);
      if (cam.dragging) { if (rig.map > 0 || rig.wantMap) cam.drop(); else { reach(cur.x, cur.y, at); rig.x = clamp(grip.x - at.x, -LIM.x, LIM.x); rig.z = clamp(grip.z - at.z, LIM.z0, LIM.z1); } }
      rig.update(dt, rig.x, rig.z, false);
    },
  };
  return cam;
}
