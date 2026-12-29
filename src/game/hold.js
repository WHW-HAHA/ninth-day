// Hold fire: a click of the left button (pressed and let go without dragging) silences the unit's own guns, the next one lets them fire again. On a tablet the sign over the ability button is the switch;
// a long press on it (0.4 s) puts the right stick on houses, what Ctrl does with a mouse, until the next tap (C-100).
// The state lives on the page and goes out with every command (cmd.hold); the ability still fires when asked for.
import { T } from './text.js';

export function createHold(input, ability, click = () => {}) {
  const s = document.createElement('style'); s.textContent = `#hold{position:fixed;transform:translate(-50%,-100%);display:none;align-items:center;gap:.4em;font:600 13px/1 system-ui,sans-serif;white-space:nowrap;padding:.5em .7em;border-radius:4px;color:#ffe9e6;background:rgba(120,22,16,.88);border:1px solid #ff5a48;pointer-events:none;z-index:6}
#hold.touch{pointer-events:auto;min-width:64px;min-height:44px;justify-content:center;box-sizing:border-box}#hold.free{color:#aab6c2;background:rgba(12,12,13,.72);border-color:rgba(255,255,255,.22)}#hold.house{color:#ffe2bd;background:rgba(96,54,8,.9);border-color:#ffb25a}#hold i{width:.75em;height:.75em;background:currentColor;border-radius:1px}#hold.free i{border-radius:50%}`; document.head.append(s);
  const o = document.createElement('div'); o.id = 'hold'; o.append(document.createElement('i'), document.createElement('span')); document.body.append(o); let was = '', at = '', next = 0;
  let press = 0; const flip = f => { clearTimeout(press); press = 0; f(); click(); }; for (const k of ['touchstart', 'touchend', 'contextmenu']) o.addEventListener(k, e => e.preventDefault(), { passive: false });
  o.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); clearTimeout(press); press = setTimeout(() => flip(() => { input.setHold(false); input.houses = !input.houses; }), 400); });
  o.addEventListener('pointerup', () => { if (press) flip(() => { if (input.houses) input.houses = false; else input.setHold(!input.cmd.hold); }); }); o.addEventListener('pointercancel', () => { clearTimeout(press); press = 0; });
  return {
    update(now, on) {
      const { hold } = input.cmd, { touch, houses } = input, show = on && (hold || touch), key = [show, hold, touch, houses].join(); if (key !== was) { was = key; o.style.display = show ? 'flex' : 'none'; o.className = (touch ? 'touch' : '') + (hold ? '' : houses ? ' house' : ' free'); o.lastChild.textContent = hold ? (touch ? T.hold.on : T.hold.onMouse) : houses ? T.hold.houses : T.hold.off; next = 0; }
      if (!show || now < next) return; next = now + 0.5; const r = ability.getBoundingClientRect(), p = touch ? `${Math.round(Math.min(innerWidth - 90, r.left + r.width / 2))},${Math.round(r.top - 12)}` : `${Math.round(r.right + 10 + o.offsetWidth / 2)},${Math.round(r.bottom)}`;       // mouse: beside the key, at the lower edge
      if (p !== at) { at = p; const [x, y] = p.split(','); o.style.left = x + 'px'; o.style.top = y + 'px'; }
    },
  };
}
