// Looking closer at an exhibit (C-285, the owner on 2026-12-30): wheel, + − 0, three buttons, two fingers. The camera never moves: the picture itself is enlarged (setViewOffset), so the eye cannot get into the model or under the road, nothing bends, and at 1 the picture is the very one there was before.
// Every point of the picture at 1, measured from the middle of the exhibit, is q; on the canvas it lies at middle + q × z + (x, y). What is under the pointer or between the fingers stays there.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), NEAR = 520, MIN = .5, STEP = 1.5;
const WORDS = { zh: { in: '放大', out: '缩小', home: '复位', deck: '缩放和标尺' }, en: { in: 'Zoom in', out: 'Zoom out', home: 'Reset', deck: 'Zoom and ruler' } };
const icon = d => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}"/></svg>`, BUTTONS = [['out', 'M+4 10h12'], ['in', 'M+4 10h12M+10 4v12'], ['home', 'M+3 7V3h4M+13 3h4v4M+17 13v4h-4M+7 17H3v-4M+8 10h4M+10 8v4']];
export const ZOOM_CSS = `
.deck { position: absolute; z-index: 2; display: flex; background: rgb(4 6 8 / .72); } .deck[hidden] { display: none; }
.deck button { width: 44px; height: 44px; padding: 0; display: grid; place-items: center; border: 1px solid var(--line); background: none; color: var(--soft); touch-action: manipulation; } .deck button + button { margin-left: -1px; }
.deck button:hover { color: var(--bone); border-color: var(--dim); z-index: 1; position: relative; } .deck button:disabled { color: var(--faint); border-color: var(--line); cursor: default; } .deck svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.5; }
.marks { transition: opacity .18s; } .marks.away { opacity: 0; } @media (prefers-reduced-motion: reduce) { .marks { transition: none; } }`;

/** on.wake(): something will move. on.hold(): two fingers have taken over, let go of the model. on.settle(): the turn that runs by itself ends here. on.turning(): does it run. on.pose(): [yaw, pitch]; on.pose(yaw, pitch) sets them. on.rest(): the pose it comes to rest in. on.live(): is the room open and drawn. */
export function createLens(canvas, on, still) {
  let z = 1, x = 0, y = 0, unit = 1, box = null, max = 6, goal = null, pinch = null, pan = null, tap = null, down = null; const fingers = new Map(), el = document.createElement('div'), b = {};
  el.className = 'deck'; el.setAttribute('role', 'group'); for (const [k, d] of BUTTONS) { const e = b[k] = document.createElement('button'); e.type = 'button'; e.dataset.zoom = k; e.innerHTML = icon(d); e.onclick = () => (k === 'home' ? home() : by(k === 'in' ? STEP : 1 / STEP)); el.append(e); }
  const words = () => { const W = WORDS[document.documentElement.lang.startsWith('zh') ? 'zh' : 'en']; el.setAttribute('aria-label', W.deck); for (const k in b) { b[k].title = W[k]; b[k].setAttribute('aria-label', W[k]); } };
  const spot = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, under = ([mx, my]) => [(mx - box.fx - x) / z, (my - box.fy - y) / z];
  /** How far the picture may be pushed: until the edge of the exhibit is in the middle, and not at all when all of it is in sight. */
  const keep = () => { const k = z <= 1 ? 0 : Math.min(z, 2.2 * (z - 1)) / 2; x = clamp(x, -box.fw * k, box.fw * k); y = clamp(y, -box.fh * k, box.fh * k); };
  const say = () => { b.in.disabled = (goal?.z ?? z) > max * .999; b.out.disabled = (goal?.z ?? z) < MIN * 1.001; };
  /** Goes to a size, with the point m of the canvas standing still. Closer than 1.3 the exhibit stops turning by itself: a rivet that is being looked at does not walk away. */
  function to(size, m = [box.fx, box.fy]) { const s = clamp(size, MIN, max); if (s > 1.3 && s > z) on.settle(); goal = { z: s, m, q: under(m) }; say(); if (still()) step(1); on.wake(); }
  const by = k => box && to((goal?.z ?? z) * k);
  /** Back to the first picture: its size, its middle and its side. A model that is still turning by itself goes on: it ends there anyway. now: without the way there. */
  function home(now) { if (now) { goal = pinch = pan = tap = null; z = 1; x = y = 0; say(); return; } if (!box) return; goal = { z: 1, home: true, pose: on.turning() ? null : on.rest() }; say(); if (still()) step(1); on.wake(); }
  /** One frame of the way. True when the picture has changed. */
  function step(dt) {
    if (!goal || !box) return false; const k = still() ? 1 : 1 - Math.exp(-dt * 13), g = goal; let left = Math.abs(Math.log(g.z / z)); z = left < .002 || k === 1 ? g.z : z * (g.z / z) ** k;
    if (g.home) { x *= 1 - k; y *= 1 - k; left = Math.max(left, (Math.abs(x) + Math.abs(y)) / 400); } else { x = g.m[0] - box.fx - g.q[0] * z; y = g.m[1] - box.fy - g.q[1] * z; }
    if (g.pose) { const [a, p] = on.pose(), full = Math.PI * 2, d = ((g.pose[0] - a) % full + full * 1.5) % full - Math.PI, e = g.pose[1] - p, end = Math.abs(d) + Math.abs(e) < .003 || k === 1; if (end) on.pose(g.pose[0], g.pose[1]); else { on.pose(a + d * k, p + e * k); left = 1; } }
    if (left < .002 || k === 1) { z = g.z; if (g.home) x = y = 0; goal = null; } keep(); say(); return true;
  }

  // These listeners come before those of the stage and keep from it what is theirs: the second finger, the push with shift or the other buttons.
  const mine = e => e.stopImmediatePropagation(), opt = { capture: true }, far = ([p, q]) => Math.hypot(p[0] - q[0], p[1] - q[1]), mid = ([p, q]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  canvas.addEventListener('pointerdown', e => {
    if (!box) return; const p = spot(e); if (goal?.pose) goal.pose = null;
    if (e.pointerType === 'touch') { fingers.set(e.pointerId, p); if (fingers.size > 1) { mine(e); tap = down = null; if (fingers.size === 2) { on.hold(); goal = null; const l = [...fingers.values()]; pinch = { d: Math.max(20, far(l)), z, q: under(mid(l)) }; for (const id of fingers.keys()) try { canvas.setPointerCapture(id); } catch { /* already gone */ } } return; } }
    else if (z > 1 && (e.button === 1 || e.button === 2 || e.button === 0 && e.shiftKey)) { mine(e); e.preventDefault(); goal = null; pan = { p, x, y, id: e.pointerId }; try { canvas.setPointerCapture(e.pointerId); } catch { /* already gone */ } return; }
    down = e.button ? null : { p, at: e.timeStamp };
  }, opt);
  canvas.addEventListener('pointermove', e => {
    if (fingers.has(e.pointerId)) { fingers.set(e.pointerId, spot(e)); if (pinch && fingers.size === 2) { mine(e); const l = [...fingers.values()], m = mid(l); z = clamp(pinch.z * far(l) / pinch.d, MIN, max); x = m[0] - box.fx - pinch.q[0] * z; y = m[1] - box.fy - pinch.q[1] * z; keep(); say(); on.moved(); } }
    else if (pan?.id === e.pointerId) { mine(e); const p = spot(e); x = pan.x + p[0] - pan.p[0]; y = pan.y + p[1] - pan.p[1]; keep(); on.moved(); }
  }, opt);
  const up = e => {
    fingers.delete(e.pointerId); if (pinch) { mine(e); if (fingers.size < 2) pinch = null; down = tap = null; return; } if (pan) { mine(e); pan = null; return; }
    const p = spot(e), was = down; down = null; if (e.type !== 'pointerup' || !was || far([p, was.p]) > 8 || e.timeStamp - was.at > 300) { tap = null; return; }
    if (tap && e.timeStamp - tap.at < 350 && far([p, tap.p]) < 26) { tap = null; home(); } else tap = { p, at: e.timeStamp };
  }; canvas.addEventListener('pointerup', up, opt); canvas.addEventListener('pointercancel', up, opt);
  canvas.addEventListener('contextmenu', e => { if (z > 1) e.preventDefault(); });
  // Where the page scrolls (box.scrolls) one finger and the wheel are the page's; two fingers and the pinch of a touchpad (a wheel with ctrl) are ours.
  canvas.addEventListener('wheel', e => { if (!box || box.scrolls && !e.ctrlKey) return; e.preventDefault(); const d = clamp(e.deltaY * [1, 16, 400][e.deltaMode], -240, 240); to((goal?.z ?? z) * Math.exp(-d * (e.ctrlKey ? .01 : .002)), spot(e)); }, { passive: false });
  for (const k of ['touchstart', 'touchmove']) canvas.addEventListener(k, e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }, { passive: false }); for (const k of ['gesturestart', 'gesturechange']) canvas.addEventListener(k, e => e.preventDefault());
  document.addEventListener('keydown', e => { if (!box || !on.live() || !canvas.isConnected || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; const k = { '+': STEP, '=': STEP, '-': 1 / STEP, _: 1 / STEP, 0: 0 }[e.key]; if (k === undefined) return; e.preventDefault(); k ? by(k) : home(); });
  words();
  return {
    el, by, home, step, words, get z() { return z; }, get max() { return max; }, get ppm() { return unit; }, get moving() { return !!goal; }, get at() { return [x, y]; },
    /** Do the leader lines still make sense: their words stand beside the exhibit as it is at 1. */
    get plain() { return z > .85 && z < 1.12 && Math.abs(x) + Math.abs(y) < 40; },
    /** While it is close, a drag turns it by less: what is under the finger moves about as far as the finger. */
    get slow() { return Math.max(1, z); },
    /** The free part of the canvas (main.js, measure) and the pixels of one metre at 1. The closest is 520 pixels to the metre: a rivet of 2 cm is ten pixels, a number on the armour as high as the palm of a hand. */
    fit(b2, ppm) { if (b2 !== box) { if (box) { x *= b2.fw / box.fw; y *= b2.fh / box.fh; } const s = b2.scrolls; el.style.cssText = s ? 'right:10px;bottom:10px' : `left:${b2.fx.toFixed(1)}px;top:${(b2.fy + b2.fh / 2).toFixed(1)}px;transform:translate(-50%,-100%)`; } box = b2; unit = ppm; max = clamp(NEAR / ppm, 6, 12); if (z > max) z = max; keep(); say(); },
    /** The camera's window: at 1 the numbers are those of the stage before. */
    view(cam) { cam.setViewOffset(box.w * z, box.h * z, box.w * z / 2 - box.fx - x, box.h * z / 2 - box.fy - y, box.w, box.h); },
  };
}
