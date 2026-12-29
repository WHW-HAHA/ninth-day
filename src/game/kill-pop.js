// Jumping kill numbers: what MY unit just killed, where it fell. Teammates' kills never show, so a number always means "that was me".
// Shots that land close together in time and place feed one number, which jumps and grows; the sum of all numbers equals the counter in the corner.
import * as THREE from 'three';
import { CROWD_X } from './horde.js';

const CALLED = new Set(['bomb', 'shell']), LIVE = 12, BLAST = new Set(['rocket', 'bazooka', 'strike', 'canister', 'cannon']), LIFE = 1.1;
/** Three splashes, drawn once as pictures: a ragged blot, thrown drops, runs downwards. */
const splash = seed => { let a = seed; const r = () => (a = (a * 16807) % 2147483647) / 2147483647, N = 22, p = []; for (let i = 0; i < N; i++) { const w = i / N * 6.2832, d = (i % 2 ? 21 : 29) + r() * 13; p.push([50 + Math.cos(w) * d * 1.18, 44 + Math.sin(w) * d * 0.74]); }
  const mid = (q, s) => [(q[0] + s[0]) / 2, (q[1] + s[1]) / 2], f = q => q.map(n => n.toFixed(1)).join(' '); let d = 'M' + f(mid(p[N - 1], p[0])); p.forEach((q, i) => { d += 'Q' + f(q) + ' ' + f(mid(q, p[(i + 1) % N])); });
  let drops = ''; for (let i = 0; i < 9; i++) { const w = r() * 6.2832, l = 38 + r() * 12; drops += `<circle cx='${(50 + Math.cos(w) * l * 1.05).toFixed(1)}' cy='${(44 + Math.sin(w) * l * 0.85).toFixed(1)}' r='${(1.2 + r() * 2.6).toFixed(1)}'/>`; } for (let i = 0; i < 3; i++) { const x = 30 + i * 18 + r() * 8, h = 72 + r() * 24; drops += `<path d='M${x - 2.4} 55L${x - 1.3} ${h}A2.2 2.6 0 1 0 ${x + 1.3} ${h}L${x + 2.4} 55z'/>`; }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 104'><g fill='#4a0303'><path d='${d}' transform='translate(0 2)'/></g><g fill='#a30b08'><path d='${d}'/>${drops}</g></svg>`)}")`; };
const CSS = `#pops{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:1;font-family:inherit}
#pops b{position:absolute;left:0;top:0;white-space:nowrap;font:700 1em/1.2 var(--cond),var(--sans);font-variant-numeric:tabular-nums;letter-spacing:.01em;color:#f6efdd;will-change:transform,opacity;text-shadow:0 0 2px #2a0000,0 0 2px #2a0000,0 1px 3px #2a0000}
#pops b::before{content:'';position:absolute;z-index:-1;left:50%;top:50%;width:max(3em,135%);height:2.9em;transform:translate(-50%,-46%);background:var(--s) center/100% 100% no-repeat;opacity:.9}
#pops b.mid::before{width:max(3.5em,150%);height:3.3em;opacity:1}#pops b.big{color:#ffd9c2}#pops b.w{font-family:var(--serif);font-weight:900;letter-spacing:0}#pops b.big::before{width:max(4.1em,165%);height:3.9em;opacity:1}
${[11, 47, 83].map((s, i) => `#pops b.s${i}{--s:${splash(s * 7919)}}`).join('')}`;

export function createKillPops(stage, names) {
  const css = document.createElement('style'); css.textContent = CSS; document.head.append(css);
  const box = document.createElement('div'); box.id = 'pops'; document.body.insertBefore(box, document.getElementById('hud').nextSibling);
  const pool = Array.from({ length: LIVE }, (_, i) => { const e = document.createElement('b'); e.style.display = 'none'; box.append(e); return { e, i: i % 3, on: false }; }), v = new THREE.Vector3(); let carry = 0;
  const free = () => pool.find(o => !o.on) ?? pool.reduce((a, b) => (a.hit < b.hit ? a : b));
  const show = (o, t) => { o.on = true; o.hit = t; o.e.style.display = ''; };
  function paint(o) { o.e.textContent = o.text ?? '+' + o.n; o.e.className = `s${o.i} ` + (o.text ? 'big w' : o.n >= 60 ? 'big' : o.n >= 20 ? 'mid' : ''); o.size = o.text ? 24 : Math.min(CALLED.has(o.blast) ? 46 : 40, 17 + 3.2 * Math.sqrt(o.n)); o.e.style.fontSize = o.size + 'px'; }
  return {
    /** The events of one tick. */
    take(list, me, t) {
      for (const e of list) {
        if (e.slot !== me) continue;
        if (e.t === 'foeDie') { const o = free(); Object.assign(o, { text: names[e.type] ?? '', n: 0, x: e.x, y: 5, z: e.z, born: t, dx: 0, blast: false }); if (o.text) { paint(o); show(o, t); } continue; }
        if (e.t !== 'kills' || !(e.n > 0)) continue;
        carry += e.n * CROWD_X; const n = Math.floor(carry + 1e-6); if (n < 1) continue; carry -= n;
        const called = CALLED.has(e.w), blast = called ? e.w : BLAST.has(e.w), hold = called ? 2.6 : blast ? 0.3 : 0.7, near = called ? 150 : blast ? 14 : 12;       // a whole string of bombs, or all nine shells, is one number: a dozen of them would hide the street
        let o = pool.find(o => o.on && !o.text && o.blast === blast && t - o.hit < hold && t - o.born < (called ? 8 : 2.5) && Math.hypot(o.x - e.x, o.z - e.z) < near);
        if (o) o.n += n; else { o = free(); Object.assign(o, { text: null, n, x: e.x, y: called ? 15 : 2.4, z: e.z, born: t, dx: (Math.random() - 0.5) * 26, blast }); }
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
