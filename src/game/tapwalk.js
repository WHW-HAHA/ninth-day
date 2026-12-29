// With a finger: a tap on the street sends the unit there, as the right button does with a mouse; two taps in the same place and it runs. A finger that stays down on the free part of the picture keeps moving the destination.
// The rings keep their thumbs: a finger that starts to push is a stick (input.js), two fingers are a pinch.
const { hypot } = Math, SLOP = 14, TAP = 300, AGAIN = 200, TWICE = 380, NEAR = 70;      // pixels a tap may wander; milliseconds: longest tap, between two destinations of a held finger, between two taps; pixels between them

/** Has this player ever sent the unit somewhere with a tap? Until then hud.js shows one line that says how. Remembered in the browser. at: when he learned it. */
export const lesson = { done: (() => { try { return localStorage.getItem('ls.tapwalk') === '1'; } catch { return false; } })(), at: -1e9, learn(now) { if (lesson.done) return; lesson.done = true; lesson.at = now; try { localStorage.setItem('ls.tapwalk', '1'); } catch { /* private window */ } } };

export function createTapWalk() {
  let f = null, sent = 0, last = { x: 0, y: 0, t: -1e9 }, order = null;
  const W = {
    x: 0, y: 0, /** It runs until it is there. */ rush: false,
    /** stick: the finger has come down where a ring may still take it, so it can only be a tap. */
    down(e, stick) { if (!f) f = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: e.timeStamp, stick, far: false }; },
    move(e) { if (f?.id !== e.pointerId) return; f.x = e.clientX; f.y = e.clientY; if (!f.far && hypot(f.x - f.x0, f.y - f.y0) > SLOP) { f.far = true; if (f.stick) f = null; } },
    cancel() { f = order = null; },
    /** Once a frame: true when there is a new place to go to, at x, y of the picture. */
    want(now) {
      if (order) { lesson.learn(now); W.x = order.x; W.y = order.y; order = null; return true; }
      if (f && !f.stick && now - f.t > TAP && now - sent > AGAIN) { sent = now; W.rush = false; W.x = f.x; W.y = f.y; return true; } return false;
    },
  };
  addEventListener('pointerup', e => {
    if (f?.id !== e.pointerId) return; const q = f, t = e.timeStamp; f = null;     // when the finger was there, not when a slow frame got round to it
    if (q.far && t - q.t < TAP || t - q.t >= TAP) return;
    W.rush = t - last.t < TWICE && hypot(q.x - last.x, q.y - last.y) < NEAR; last = { x: q.x, y: q.y, t }; order = { x: q.x, y: q.y };
  });
  addEventListener('pointercancel', e => { if (f?.id === e.pointerId) f = null; }); return W;
}
