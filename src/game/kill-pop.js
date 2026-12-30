// Jumping kill numbers: what MY unit just killed, where it fell. Teammates' kills never show, so a number always means "that was me".
// Shots that land close together in time and place feed one number, which jumps and grows; the sum of all numbers equals the counter in the corner.
import * as THREE from 'three';
import { CROWD_X } from './horde.js';
import { C } from '../art/tokens.js';
import { panels, WHOLE } from './panels.js';

const CALLED = new Set(['bomb', 'shell']), LIVE = 3, BLAST = new Set(['rocket', 'bazooka', 'strike', 'canister', 'cannon', 'howitzer', 'bomblet', 'breaker', 'barrage', 'hornet', 'lance']), LIFE = 1.1, HOLD = 2.6;      // seconds; the three rounds of the guns are 2.2 apart, so their number waits for the next
// The bottom of a number is a plate of the bulletin (user 12-29, after ART round 1): ink, square corners, one red line under it; from 60 on a square seal is stamped over its corner, in the amber of the seal on the last page (ART-094). Blood belongs to the street, not to the interface.
const CSS = `#pops{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:0;font-family:inherit}
#pops b{position:absolute;left:0;top:0;white-space:nowrap;padding:.06em .26em .14em;background:var(--plate);box-shadow:inset 0 -.075em 0 ${C.uiRed};font:700 1em/1.08 var(--cond),var(--sans);font-variant-numeric:tabular-nums;letter-spacing:.01em;color:var(--ink);will-change:transform,opacity}
#pops b.mid,#pops b.big{box-shadow:inset 0 -.11em 0 ${C.uiRed};padding-bottom:.18em}#pops b.w{font-family:var(--serif);font-weight:900;letter-spacing:0;padding:.14em .4em .24em}
#pops b.big::after{content:'击';position:absolute;right:-1.05em;top:-.72em;width:1.5em;height:1.5em;display:grid;place-items:center;font:900 .44em/1 var(--serif);color:${C.uiGround};background:var(--amber);box-shadow:inset 0 0 0 .09em var(--amber),inset 0 0 0 .15em ${C.uiGround};transform:rotate(-7deg)}`;

export function createKillPops(stage, names) {
  const css = document.createElement('style'); css.textContent = CSS; document.head.append(css);
  const box = document.createElement('div'); box.id = 'pops'; document.body.insertBefore(box, document.getElementById('hud').nextSibling);
  const pool = Array.from({ length: LIVE }, () => { const e = document.createElement('b'); e.style.display = 'none'; box.append(e); return { e, on: false, hit: 0, born: 0, lift: 0 }; }), order = [...pool], v = new THREE.Vector3(); let carry = 0;
  const called = o => +CALLED.has(o.blast), free = () => pool.find(o => !o.on) ?? pool.reduce((a, b) => (called(a) - called(b) || a.hit - b.hit) < 0 ? a : b);       // what was called in goes last
  const show = (o, t) => { if (!o.on) o.lift = 0; o.on = true; o.hit = t; o.e.style.display = ''; };
  // On a phone held sideways 46 px does not fit between four lines of the feed and the middle of the picture, and what does not fit is not shown at all: 30 does.
  function paint(o) { o.e.textContent = o.text ?? '+' + o.n; o.e.className = (o.text ? 'w' : o.n >= 60 ? 'big' : o.n >= 20 ? 'mid' : ''); o.size = o.text ? 24 : Math.min(stage.H < 520 ? 30 : CALLED.has(o.blast) ? 46 : 40, 17 + 3.2 * Math.sqrt(o.n)); o.e.style.fontSize = o.size + 'px'; }
  return {
    /** The events of one tick. */
    take(list, me, t) {
      for (const e of list) {
        if (e.slot !== me) continue;
        if (e.t === 'foeDie') { const o = free(); Object.assign(o, { text: names[e.type] ?? '', n: 0, x: e.x, y: 5, z: e.z, born: t, dx: 0, blast: false }); if (o.text) { paint(o); show(o, t); } continue; }
        if (e.t !== 'kills' || !(e.n > 0)) continue;
        carry += e.n * CROWD_X; const n = Math.floor(carry + 1e-6); if (n < 1) continue; carry -= n;
        const big = CALLED.has(e.w), blast = big ? e.w : BLAST.has(e.w), hold = big ? HOLD : blast ? 0.3 : 0.7, near = big ? 150 : blast ? 14 : 12;       // a whole string of bombs, or all nine shells, is one number: a dozen of them would hide the street
        let o = pool.find(o => o.on && !o.text && o.blast === blast && t - o.hit < hold && t - o.born < (big ? 8 : 2.5) && Math.hypot(o.x - e.x, o.z - e.z) < near);
        if (o) o.n += n; else { o = free(); Object.assign(o, { text: null, n, x: e.x, y: big ? 15 : 2.4, z: e.z, born: t, dx: (Math.random() - 0.5) * 26, blast }); }
        paint(o); show(o, t);
      }
    },
    /** The newest keeps its place; an older one under it is pushed up whole; never on a panel or on another label (panels.js). Over the whole city there are none.
     *  What was called in is placed first and gives way downwards, to the middle of the picture at most, then upwards: sideways only off the rim of a panel and by 38 px at most, or it would seem to belong to another street (GD-200). */
    update(t, off) {
      off ||= stage.rig.d > WHOLE; panels.round(4); order.sort((a, b) => called(b) - called(a) || b.hit - a.hit || b.born - a.born);
      for (const o of order) {
        if (!o.on) continue; const a = (t - o.hit) / (o.blast === 'shell' ? HOLD : LIFE); if (a >= 1 || a < 0 || off) { o.on = false; o.e.style.display = 'none'; continue; }
        v.set(o.x, o.y, o.z).project(stage.camera); const kick = Math.max(0, 1 - (t - o.hit) / 0.14), keep = (n, lo, hi) => Math.min(hi, Math.max(lo, n)), x = keep((v.x + 1) / 2 * stage.W + o.dx, 48, stage.W - 48), y = keep((1 - v.y) / 2 * stage.H, Math.max(150, 106 + o.size * 1.77), stage.H - 130) - 10 - 34 * (1 - (1 - a) ** 2);       // rockets land out of the picture: their numbers stay at its edge
        const w = panels.wide(o.e.textContent, o.size, o.text ? '900' : '700', o.text ? 'serif' : '"LS Cond","Bahnschrift","Arial Narrow",sans-serif') + o.size * 0.8, big = !o.text && o.n >= 60 ? 1 : 0, h = o.size * (1.45 + 0.32 * big), more = o.size * 0.46 * big; let X = x, Y = y, ok = false, up = false;
        for (let i = 0; i < 6 && !ok; i++) { const l = X - w / 2, r = X + w / 2 + more, a = panels.wall(l, Y - h, r, Y, 2), b = a ? null : panels.other(4, l, Y - h, r, Y); const side = a && ((a[0] + a[2]) / 2 < x ? a[2] + w / 2 + 4 : a[0] - w / 2 - more - 4); if (called(o) && a && X === x && Math.abs(side - x) <= 38) X = side; else if (called(o) && (a || b)) { const q = a || b, low = q[3] + h + 4; up ||= low > stage.H / 2; Y = up ? q[1] - 3 : low; } else if (a) X = (a[0] + a[2]) / 2 < stage.W / 2 ? a[2] + w / 2 + 4 : a[0] - w / 2 - more - 4; else if (b) Y = b[1] - 3; else ok = true; }
        if (!ok || Y - h < 0 || X < w / 2 || X > stage.W - w / 2 || Math.abs(X - x) > stage.W * 0.3) { o.e.style.opacity = 0; continue; } panels.claim(4, X - w / 2, Y - h, X + w / 2, Y); o.lift += (Y - y - o.lift) * 0.35; if (Math.abs(Y - y - o.lift) < 1 || panels.wall(X - w / 2, y + o.lift - h, X + w / 2, y + o.lift, 1)) o.lift = Y - y;
        const jump = kick && !panels.wall(X - w * 0.73, Y - h * 1.23, X + w * 0.73, Y + h * 0.23) ? 1 + 0.45 * kick * kick : 1;      // beside a panel it does not swell
        o.e.style.transform = `translate(${X.toFixed(1)}px,${(y + o.lift).toFixed(1)}px) translate(-50%,-100%) scale(${jump.toFixed(3)})`; o.e.style.opacity = v.z > 1 ? 0 : Math.min(1, (1 - a) * 2.6).toFixed(2);
      }
    },
    clear() { carry = 0; for (const o of pool) { o.on = false; o.e.style.display = 'none'; } },
  };
}
