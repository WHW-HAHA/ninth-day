// Jumping kill numbers: what MY unit just killed, where it fell. Teammates' kills never show, so a number always means "that was me".
// Shots that land close together in time and place feed one number, which jumps and grows; the sum of all numbers equals the counter in the corner.
import * as THREE from 'three';
import { CROWD_X } from './horde.js';

const LIVE = 12, BLAST = new Set(['rocket', 'strike', 'canister', 'cannon']), LIFE = 1.1;
const CSS = `#pops{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:1;font-family:inherit}
#pops b{position:absolute;left:0;top:0;white-space:nowrap;font-weight:800;font-variant-numeric:tabular-nums;color:#fff3d6;will-change:transform,opacity;text-shadow:0 0 2px #000,0 0 3px #000,0 2px 6px #000c}
#pops b.mid{color:#ffd23c}#pops b.big{color:#ff9a2a}#pops b.foe{color:#ff7a5c}`;

export function createKillPops(stage, names) {
  const css = document.createElement('style'); css.textContent = CSS; document.head.append(css);
  const box = document.createElement('div'); box.id = 'pops'; document.body.insertBefore(box, document.getElementById('hud').nextSibling);
  const pool = Array.from({ length: LIVE }, () => { const e = document.createElement('b'); e.style.display = 'none'; box.append(e); return { e, on: false }; }), v = new THREE.Vector3(); let carry = 0;
  const free = () => pool.find(o => !o.on) ?? pool.reduce((a, b) => (a.hit < b.hit ? a : b));
  const show = (o, t) => { o.on = true; o.hit = t; o.e.style.display = ''; };
  function paint(o) { o.e.textContent = o.text ?? '+' + o.n; o.e.className = o.text ? 'foe' : o.n >= 60 ? 'big' : o.n >= 20 ? 'mid' : ''; o.size = o.text ? 24 : Math.min(40, 17 + 3.2 * Math.sqrt(o.n)); o.e.style.fontSize = o.size + 'px'; }
  return {
    /** The events of one tick. */
    take(list, me, t) {
      for (const e of list) {
        if (e.slot !== me) continue;
        if (e.t === 'foeDie') { const o = free(); Object.assign(o, { text: names[e.type] ?? '', n: 0, x: e.x, y: 5, z: e.z, born: t, dx: 0, blast: false }); if (o.text) { paint(o); show(o, t); } continue; }
        if (e.t !== 'kills' || !(e.n > 0)) continue;
        carry += e.n * CROWD_X; const n = Math.floor(carry + 1e-6); if (n < 1) continue; carry -= n;
        const blast = BLAST.has(e.w), hold = blast ? 0.3 : 0.7, near = blast ? 14 : 12;
        let o = pool.find(o => o.on && !o.text && o.blast === blast && t - o.hit < hold && t - o.born < 2.5 && Math.hypot(o.x - e.x, o.z - e.z) < near);
        if (o) o.n += n; else { o = free(); Object.assign(o, { text: null, n, x: e.x, y: 2.4, z: e.z, born: t, dx: (Math.random() - 0.5) * 26, blast }); }
        paint(o); show(o, t);
      }
    },
    update(t, off) {
      for (const o of pool) {
        if (!o.on) continue; const a = (t - o.hit) / LIFE; if (a >= 1 || a < 0 || off) { o.on = false; o.e.style.display = 'none'; continue; }
        v.set(o.x, o.y, o.z).project(stage.camera); const kick = Math.max(0, 1 - (t - o.hit) / 0.14), keep = (n, lo, hi) => Math.min(hi, Math.max(lo, n)), x = keep((v.x + 1) / 2 * stage.W + o.dx, 48, stage.W - 48), y = keep((1 - v.y) / 2 * stage.H, 150, stage.H - 130) - 10 - 34 * (1 - (1 - a) ** 2);       // rockets land out of the picture: their numbers stay at its edge
        o.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%) scale(${(1 + 0.45 * kick * kick).toFixed(3)})`; o.e.style.opacity = v.z > 1 ? 0 : Math.min(1, (1 - a) * 2.6).toFixed(2);
      }
    },
    clear() { carry = 0; for (const o of pool) { o.on = false; o.e.style.display = 'none'; } },
  };
}
