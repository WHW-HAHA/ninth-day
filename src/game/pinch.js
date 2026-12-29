// Two fingers on the picture: the same range of heights as the wheel (GDD C.35). While the thumbs hold the sticks the picture is theirs, so in a fight a pinch is two fingers that come down together and close to each other,
// or two that hold no stick; in the god view there are no sticks, and one finger drags the picture.
const { hypot, min, max } = Math, TOGETHER = 300, CLOSE = 0.42;       // milliseconds between the two, and how far apart at most, as a share of the picture's width

export function createPinch(rig, cam) {
  const on = new Map(); let pair = null, far = 1, from = 1;
  const span = () => max(20, hypot(pair[0].x - pair[1].x, pair[0].y - pair[1].y));
  const P = {
    get active() { return !!pair; },
    /** A finger comes down on the picture. holds: a thumb is on a stick already. drop(): takes the thumbs off the sticks. True: the finger is taken. */
    down(e, holds, drop) {
      const f = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() }; on.set(f.id, f); if (pair) return true;
      const o = [...on.values()].find(q => q !== f); if (o && on.size === 2 && (cam.watching || !holds || f.t - o.t < TOGETHER && hypot(f.x - o.x, f.y - o.y) < innerWidth * CLOSE)) { pair = [o, f]; far = span(); from = rig.zoom; cam.drop(); drop(); return true; }
      if (cam.watching) { cam.grab(f.x, f.y); return true; } return false;
    },
    /** True: nothing else may use this finger. */
    move(e) { const f = on.get(e.pointerId); if (!f) return false; f.x = e.clientX; f.y = e.clientY; if (pair) { rig.zoom = min(rig.zmax, max(rig.zmin, from * far / span())); return true; } if (cam.watching && cam.dragging) { cam.move(f.x, f.y); return true; } return false; },
    up(e) { const f = on.get(e.pointerId); if (!f) return; on.delete(e.pointerId); if (pair?.includes(f)) { pair = null; const o = on.values().next().value; if (cam.watching && o) cam.grab(o.x, o.y); } else if (cam.watching) cam.drop(); },
  };
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, P.up); return P;
}
