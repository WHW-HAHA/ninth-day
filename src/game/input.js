// Keyboard, mouse and touch, all reduced to one command: { mx, mz, ax, az, run, manual, ability, ping, pick, kind, support, fort, wide, hold }. ax, az: what is pointed at, in metres from the unit; 0, 0 = nothing (a tablet's right stick at rest).
// Mouse: the cursor aims, the right button sends the unit somewhere, the left button drags the picture, and a click with it holds fire or lets the guns go again (hold.js).
import { unitOf } from '../shared/federations.js';
import { layout as L } from '../shared/layout.js';
import { createNav } from './nav.js';
import { createNavMark } from './nav-mark.js';
import { createCam } from './cam.js';
import { createPinch } from './pinch.js';
import { createTapWalk } from './tapwalk.js';
import { TOUCH } from './device.js';

const SLOP = 5;                                                       // pixels a held button may wander before it counts as a drag

export function createInput(stage, el, on) {
  const keys = new Set(), mouse = { x: innerWidth / 2, y: innerHeight * 0.35 }, aim = { x: 0, z: 0 }, cmd = { mx: 0, mz: 0, ax: 0, az: -30, run: false, manual: false, wide: false, hold: false, ability: false, ping: 0, pick: 0, kind: null, support: null, fort: null }, tap = { ability: false, ping: 0, pick: 0, kind: null, support: null, fort: null };
  const S = { l: { id: -1, x: 0, y: 0, el: el.sl }, r: { id: -1, x: 0, y: 0, el: el.sr } }; let touch = TOUCH;
  const nav = createNav(L), mark = createNavMark(stage.scene), cam = createCam(stage), left = { on: false, x: 0, y: 0 }, right = { on: false, drag: false, x: 0, y: 0, t: 0 }, spot = { x: 0, z: 0 }; const pinch = createPinch(stage.rig, cam); const walk = createTapWalk(); let order = false, finger = false, houses = false, seen = performance.now(); nav.warm();
  const PING = ['KeyZ', 'KeyX', 'KeyC', 'KeyV'];                      // 1, 2, 3 call in a heavy unit (callin.js), 4, 5 jets and naval guns (support-aim.js), 6 seal or block (works.js), 7, 8 the jeep and the carrier
  let grab = null, spotting = -1; const mine = b => { if (!grab) return false; if (b === 0) return true; grab.stop(); return true; };       // grab: { down, move, up, stop }, who has the pointer while a place on the street is being picked
  // away: the computer has the seat (takeover.js); hand: when somebody last pressed something or pushed a stick; here: when anything at all last moved, on any page of the match. A key that lies there and repeats is nobody, nor is a mouse the browser reports again where it was.
  let away = false, hand = 0, here = 0; for (const k of ['keydown', 'pointerdown', 'mousedown']) addEventListener(k, e => { if (e.isTrusted && !e.repeat) hand = performance.now(); }, true);
  for (const k of ['pointermove', 'touchstart', 'touchmove', 'wheel']) addEventListener(k, e => { if (e.isTrusted && (e.pointerType !== 'mouse' || e.clientX !== mouse.x || e.clientY !== mouse.y)) here = performance.now(); }, { capture: true, passive: true });
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault(); if (e.ctrlKey && /^(Key[WASDFQEMZXCV]|Digit[1-8])$/.test(e.code)) e.preventDefault(); if (e.repeat) return; if (!away || e.code !== 'Space') keys.add(e.code);   // Ctrl is a key of the game: no saving or searching while it is held
    touch = false;
    if (e.code === 'Escape') grab?.stop(); if (e.code === 'Space') tap.ability = true; if (e.code === 'KeyM') on.map(true); if (e.code === 'KeyF' || e.code === 'Home') cam.home(); if (e.code === 'KeyQ') tap.pick = 1; if (e.code === 'KeyE') tap.pick = 2; if (PING.includes(e.code)) tap.ping = PING.indexOf(e.code) + 1; const n = /^(?:Digit|Numpad)([1-8])$/.exec(e.code); if (n) on.call(+n[1] - 1);
  });
  addEventListener('keyup', e => { keys.delete(e.code); if (e.code === 'KeyM') on.map(false); });
  addEventListener('blur', () => { keys.clear(); on.map(false); release(); });
  addEventListener('visibilitychange', () => { if (document.hidden) for (const s of [S.l, S.r]) letGo(s); });
  // Safari on a tablet: no zoom by double tap or pinch, no loupe or menu after a long press, no rubber band
  for (const k of ['gesturestart', 'gesturechange', 'dblclick']) addEventListener(k, e => e.preventDefault(), { passive: false });
  for (const o of [stage.renderer.domElement, el.sl, el.sr, el.ability]) for (const k of ['touchstart', 'touchmove']) o.addEventListener(k, e => { if (document.body.classList.contains('play')) e.preventDefault(); }, { passive: false });
  const view = stage.renderer.domElement, playing = () => document.body.classList.contains('play');
  // Mouse events, not pointer events: with one button already down a second one sends no pointerdown.
  function release() { left.on = right.on = false; cam.drop(); view.style.cursor = ''; }
  view.addEventListener('mousedown', e => { if (finger || !playing()) return; if (mine(e.button)) { if (e.button === 0) grab.down(e.clientX, e.clientY); return; } const b = e.button === 0 ? left : e.button === 2 ? right : null; if (!b) return; b.on = true; b.wakes = away; b.x = e.clientX; b.y = e.clientY; if (b === right) { right.drag = false; order = true; } });
  addEventListener('mousemove', e => {
    if (grab) { grab.move(e.clientX, e.clientY); return; }
    if (left.on && !(e.buttons & 1) || right.on && !(e.buttons & 2)) release(); const far = b => Math.hypot(e.clientX - b.x, e.clientY - b.y) >= SLOP;
    if (left.on) { if (!cam.dragging && far(left) && cam.grab(left.x, left.y)) view.style.cursor = 'grabbing'; if (cam.dragging) cam.move(e.clientX, e.clientY); else if (far(left)) left.on = false; } if (right.on && far(right)) right.drag = true;
  });
  addEventListener('mouseup', e => { if (grab && e.button === 0) { grab.up(); return; } if (e.button === 0) { if (left.on && !left.wakes && !cam.dragging && !cam.watching && playing()) { cmd.hold = !cmd.hold; on.hold?.(cmd.hold); } left.on = false; cam.drop(); view.style.cursor = ''; } if (e.button === 2) right.on = false; });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; if (!TOUCH) touch = false; return; } if (grab && e.pointerId === spotting) { grab.move(e.clientX, e.clientY); return; } if (pinch.move(e)) return; walk.move(e); for (const s of [S.l, S.r]) if (s.id === e.pointerId) { drag(s, e); hand = performance.now(); } });
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') touch = true; }, true);      // also when a notice keeps the tap for itself (goto.js)
  view.addEventListener('pointerdown', e => { finger = e.pointerType !== 'mouse'; if (!finger) return; touch = true; if (grab) { if (spotting < 0) { spotting = e.pointerId; grab.down(e.clientX, e.clientY); } return; } if (pinch.down(e, S.l.id >= 0 || S.r.id >= 0, () => { letGo(S.l); letGo(S.r); })) { walk.cancel(); return; } const s = e.clientY <= innerHeight * 0.4 ? null : e.clientX < innerWidth * 0.45 ? S.l : e.clientX > innerWidth * 0.55 ? S.r : null, free = s && s.id < 0 && by(s, e); if (playing()) walk.down(e, !!free); if (free) hold(s, e); }); // a thumb that just misses the ring still steers: the ring comes to it. Farther off it is a finger on the street and leads the squad (tapwalk.js)
  addEventListener('contextmenu', e => { if (e.target.tagName !== 'INPUT') e.preventDefault(); }); view.addEventListener('wheel', e => { e.preventDefault(); stage.rig.zoom = Math.min(stage.rig.zmax ?? 1.5, Math.max(stage.rig.zmin ?? 0.35, stage.rig.zoom * Math.exp(e.deltaY * 0.0011))); }, { passive: false });
  /** Near enough to a ring to mean it: 90 pixels from its middle, and 25 past the rim of a big one. In the god view there are none. */
  const by = (s, e) => { const r = s.el.getBoundingClientRect(); return r.width > 0 && Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) <= Math.max(90, r.width / 2 + 25); };
  /** Takes the thumb. The ring is measured here, once a touch, and not while it moves. */
  function hold(s, e, stay = false) {
    if (s.id >= 0) return; const r = s.el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; s.id = e.pointerId; s.R = r.width / 2; touch = true; s.ox = stay ? cx : Math.min(innerWidth - s.R, Math.max(s.R, e.clientX)); s.oy = stay ? cy : Math.min(innerHeight - s.R, e.clientY);
    s.shift = stay ? '' : `translate(${s.ox - cx}px,${s.oy - cy}px)`; s.on = stay; if (stay) s.el.classList.add('held'); drag(s, e);
  }
  function drag(s, e) { const { R } = s; let x = (e.clientX - s.ox) / R, y = (e.clientY - s.oy) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } if (!s.on) { if (l < 0.2) return; s.on = true; s.el.style.transform = s.shift; s.el.classList.add('held'); } /* the ring comes once the thumb pushes: a tap is an order to walk (tapwalk.js) */ s.x = x; s.y = y; s.el.firstChild.style.transform = `translate(${x * R * 0.6}px,${y * R * 0.6}px)`; if (s === S.l) s.el.classList.toggle('run', l >= 0.95); }
  const letGo = s => { s.id = -1; s.x = s.y = 0; s.el.style.transform = s.el.firstChild.style.transform = ''; s.el.classList.remove('held', 'run'); };
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => { if (e.pointerId !== spotting) return; spotting = -1; if (k === 'pointerup') grab?.up(); else grab?.stop(); });
  for (const s of [S.l, S.r]) { s.el.addEventListener('pointerdown', e => { e.preventDefault(); hold(s, e, true); }); const end = e => { if (e.pointerId === s.id) letGo(s); }; addEventListener('pointerup', end); addEventListener('pointercancel', end); }
  el.ability.addEventListener('pointerdown', e => { e.preventDefault(); tap.ability = true; });
  const axis = (a, b) => (keys.has(a) || keys.has(b) ? 1 : 0);
  return {
    cmd, mouse, aim, tap, cam, nav, get touch() { return touch; }, get hand() { return hand; }, get here() { return Math.max(hand, here); }, set grab(g) { grab = g; spotting = -1; if (g) release(); },
    /** A new match, or a new seat: forget the route and look at the unit again. */
    reset() { nav.stop(); walk.cancel(); walk.rush = false; release(); cam.home(); order = houses = false; cmd.hold = false; }, setHold(v) { cmd.hold = !!v; },
    /** With thumbs: the right one points at the spot itself, houses included, as Ctrl does with a mouse (GDD C.27). A long press on the plate over the ability key, hold.js. */
    get houses() { return houses; }, set houses(v) { houses = !!v; },
    /** Reads the devices; x, z is where the unit is now, idle says it cannot take orders, gone that the computer drives it: an order to walk given now is kept until the seat is back. Returns true when something was tapped and should be sent at once. */
    read(x, z, kind, idle = false, gone = false, sys = '') {
      if (gone !== away) { away = gone; if (gone) { grab?.stop(); nav.stop(); walk.cancel(); order = walk.rush = false; } }
      const now = performance.now(), dt = Math.min(0.1, (now - seen) / 1000); seen = now;
      cmd.mx = axis('KeyD', 'ArrowRight') - axis('KeyA', 'ArrowLeft'); cmd.mz = axis('KeyS', 'ArrowDown') - axis('KeyW', 'ArrowUp'); if (S.l.id >= 0) { cmd.mx = S.l.x; cmd.mz = S.l.y; } const l = Math.hypot(cmd.mx, cmd.mz); if (l > 1) { cmd.mx /= l; cmd.mz /= l; }
      cmd.run = keys.has('ShiftLeft') || keys.has('ShiftRight') || (S.l.id >= 0 && l >= 0.95);
      if (l > 0.05 || idle) { nav.stop(); order = walk.rush = false; if (idle) walk.cancel(); else walk.want(now); if (l > 0.05) right.on = false; }          // hands on the stick always win
      else { if (right.on && right.drag && now - right.t > 110) order = true; if (order) { order = false; right.t = now; stage.ground(mouse.x, mouse.y, spot); nav.go(kind, x, z, spot.x, spot.z); } if (walk.want(now)) { stage.ground(walk.x, walk.y, spot); nav.go(kind, x, z, spot.x, spot.z); } if (gone) { /* it goes once the seat is back */ } else if (nav.drive(cmd, kind, x, z, dt, sys)) { if (walk.rush) cmd.run = true; } else walk.rush = false; }
      mark.update(nav, dt, 2 * Math.tan(stage.camera.fov * Math.PI / 360) * stage.rig.d / stage.H);
      if (touch) {
        const m = unitOf(kind, sys).main, far = m.range, near = m.min ?? 8, sl = Math.hypot(S.r.x, S.r.y);
        if (sl > 0.2) { const d = near + (far - near) * Math.min(1, (sl - 0.2) / 0.75); cmd.ax = S.r.x / sl * d; cmd.az = S.r.y / sl * d; } else cmd.ax = cmd.az = 0; cmd.manual = houses && sl > 0.2; cmd.wide = !cmd.manual; aim.x = x + cmd.ax; aim.z = z + cmd.az;
      } else { if (!cam.dragging) stage.ground(mouse.x, mouse.y, aim); cmd.ax = aim.x - x; cmd.az = aim.z - z; cmd.wide = false; cmd.manual = keys.has('ControlLeft') || keys.has('ControlRight'); }
      const hot = tap.ability || tap.ping || tap.pick || tap.kind || tap.support || tap.fort; cmd.ability = tap.ability || keys.has('Space'); cmd.ping = tap.ping; cmd.pick = tap.pick; cmd.kind = tap.kind; cmd.support = tap.support; cmd.fort = tap.fort; tap.support = tap.fort = null; tap.ability = false; tap.ping = tap.pick = 0; tap.kind = null; return !!hot;
    },
  };
}
