// Keyboard, mouse and touch, all reduced to one command: { mx, mz, ax, az, run, ability, ping, pick, kind }.
// Mouse: the cursor aims, the right button sends the unit somewhere, the left button drags the picture.
import { UNITS } from '../shared/constants.js';
import { layout as L } from '../shared/layout.js';
import { createNav } from './nav.js';
import { createNavMark } from './nav-mark.js';
import { createCam } from './cam.js';

const SLOP = 5;                                                       // pixels a held button may wander before it counts as a drag

export function createInput(stage, el, on) {
  const keys = new Set(), mouse = { x: innerWidth / 2, y: innerHeight * 0.35 }, aim = { x: 0, z: 0 }, cmd = { mx: 0, mz: 0, ax: 0, az: -30, run: false, ability: false, ping: 0, pick: 0, kind: null }, tap = { ability: false, ping: 0, pick: 0, kind: null };
  const coarse = matchMedia('(pointer:coarse)').matches || new URLSearchParams(location.search).get('touch') === '1', S = { l: { id: -1, x: 0, y: 0, el: el.sl }, r: { id: -1, x: 0, y: 0, el: el.sr } }; let touch = coarse, wasTouch = false;
  const nav = createNav(L), mark = createNavMark(stage.scene), cam = createCam(stage), left = { on: false, x: 0, y: 0 }, right = { on: false, drag: false, x: 0, y: 0, t: 0 }, spot = { x: 0, z: 0 }; let order = false, finger = false, seen = performance.now(); nav.warm();
  const KIND = { KeyZ: 'anvil', KeyX: 'rain', KeyC: 'wick', KeyV: 'owl' };
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault(); if (e.repeat) return; keys.add(e.code); touch = false;
    if (e.code === 'Space') tap.ability = true; if (e.code === 'KeyM') on.map(true); if (e.code === 'KeyF' || e.code === 'Home') cam.home(); if (e.code === 'KeyQ') tap.pick = 1; if (e.code === 'KeyE') tap.pick = 2; if (KIND[e.code]) tap.kind = KIND[e.code]; const n = /^(?:Digit|Numpad)([1-4])$/.exec(e.code); if (n) tap.ping = +n[1];
  });
  addEventListener('keyup', e => { keys.delete(e.code); if (e.code === 'KeyM') on.map(false); });
  addEventListener('blur', () => { keys.clear(); on.map(false); release(); });
  const view = stage.renderer.domElement, playing = () => document.body.classList.contains('play');
  // Mouse events, not pointer events: with one button already down a second one sends no pointerdown.
  function release() { left.on = right.on = false; cam.drop(); view.style.cursor = ''; }
  view.addEventListener('mousedown', e => { if (finger || !playing()) return; const b = e.button === 0 ? left : e.button === 2 ? right : null; if (!b) return; b.on = true; b.x = e.clientX; b.y = e.clientY; if (b === right) { right.drag = false; order = true; } });
  addEventListener('mousemove', e => {
    if (left.on && !(e.buttons & 1) || right.on && !(e.buttons & 2)) release(); const far = b => Math.hypot(e.clientX - b.x, e.clientY - b.y) >= SLOP;
    if (left.on) { if (!cam.dragging && far(left) && cam.grab(left.x, left.y)) view.style.cursor = 'grabbing'; if (cam.dragging) cam.move(e.clientX, e.clientY); else if (far(left)) left.on = false; } if (right.on && far(right)) right.drag = true;
  });
  addEventListener('mouseup', e => { if (e.button === 0) { left.on = false; cam.drop(); view.style.cursor = ''; } if (e.button === 2) right.on = false; });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; if (!coarse) touch = false; return; } for (const s of [S.l, S.r]) if (s.id === e.pointerId) drag(s, e); });
  view.addEventListener('pointerdown', e => { finger = e.pointerType !== 'mouse'; if (!finger) return; touch = true; if (e.clientY > innerHeight * 0.3) { const s = e.clientX < innerWidth * 0.42 ? S.l : e.clientX > innerWidth * 0.58 ? S.r : null; if (s && s.id < 0) { s.id = e.pointerId; s.ox = e.clientX; s.oy = e.clientY; drag(s, e); } } }); // a thumb that misses the ring still steers, from where it landed
  addEventListener('contextmenu', e => { if (e.target.tagName !== 'INPUT') e.preventDefault(); }); view.addEventListener('wheel', e => { e.preventDefault(); stage.rig.zoom = Math.min(1.5, Math.max(0.35, stage.rig.zoom * Math.exp(e.deltaY * 0.0011))); }, { passive: false });
  function drag(s, e) { const r = s.el.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - s.ox) / R, y = (e.clientY - s.oy) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } s.x = x; s.y = y; s.el.style.setProperty('--x', x * R * 0.6 + 'px'); s.el.style.setProperty('--y', y * R * 0.6 + 'px'); }
  for (const s of [S.l, S.r]) { s.el.addEventListener('pointerdown', e => { e.preventDefault(); const r = s.el.getBoundingClientRect(); s.ox = r.left + r.width / 2; s.oy = r.top + r.height / 2; s.id = e.pointerId; touch = true; drag(s, e); }); const end = e => { if (e.pointerId !== s.id) return; s.id = -1; s.x = s.y = 0; s.el.style.setProperty('--x', '0px'); s.el.style.setProperty('--y', '0px'); }; addEventListener('pointerup', end); addEventListener('pointercancel', end); }
  el.ability.addEventListener('pointerdown', e => { e.preventDefault(); tap.ability = true; });
  const axis = (a, b) => (keys.has(a) || keys.has(b) ? 1 : 0);
  return {
    cmd, mouse, aim, tap, cam, nav, get touch() { return touch; },
    /** A new match, or a new seat: forget the route and look at the unit again. */
    reset() { nav.stop(); release(); cam.home(); order = false; },
    /** Reads the devices; x, z is where the unit is now, idle says it cannot take orders. Returns true when something was tapped and should be sent at once. */
    read(x, z, kind, idle = false) {
      const now = performance.now(), dt = Math.min(0.1, (now - seen) / 1000); seen = now;
      cmd.mx = axis('KeyD', 'ArrowRight') - axis('KeyA', 'ArrowLeft'); cmd.mz = axis('KeyS', 'ArrowDown') - axis('KeyW', 'ArrowUp'); if (S.l.id >= 0) { cmd.mx = S.l.x; cmd.mz = S.l.y; } const l = Math.hypot(cmd.mx, cmd.mz); if (l > 1) { cmd.mx /= l; cmd.mz /= l; }
      cmd.run = keys.has('ShiftLeft') || keys.has('ShiftRight') || (S.l.id >= 0 && l >= 0.95);
      if (l > 0.05 || idle) { nav.stop(); order = false; if (l > 0.05) right.on = false; }          // hands on the stick always win
      else { if (right.on && right.drag && now - right.t > 110) order = true; if (order) { order = false; right.t = now; stage.ground(mouse.x, mouse.y, spot); nav.go(kind, x, z, spot.x, spot.z); } nav.drive(cmd, kind, x, z, dt); }
      mark.update(nav, dt, 2 * Math.tan(stage.camera.fov * Math.PI / 360) * stage.rig.d / stage.H);
      if (touch) {
        const m = UNITS[kind].main, far = m.range, near = m.min ?? 8, sl = Math.hypot(S.r.x, S.r.y);
        if (sl > 0.2) { const d = near + (far - near) * Math.min(1, (sl - 0.2) / 0.75); cmd.ax = S.r.x / sl * d; cmd.az = S.r.y / sl * d; } else if (!wasTouch) { cmd.ax = 0; cmd.az = -near - 10; } wasTouch = true; aim.x = x + cmd.ax; aim.z = z + cmd.az;
      } else { wasTouch = false; if (!cam.dragging) stage.ground(mouse.x, mouse.y, aim); cmd.ax = aim.x - x; cmd.az = aim.z - z; }
      const hot = tap.ability || tap.ping || tap.pick || tap.kind; cmd.ability = tap.ability || keys.has('Space'); cmd.ping = tap.ping; cmd.pick = tap.pick; cmd.kind = tap.kind; tap.ability = false; tap.ping = tap.pick = 0; tap.kind = null; return !!hot;
    },
  };
}
