// The alarms of a match (C-272; specs/ui/alarm-v1.md, alarm-v2.md). One component: everybody else only calls raise(). Two sizes: BIG, slanted plates at the top and on both sides for a second and a half, see-through,
// which leaves the strip; STRIP, one line under the wave bar. The third size, a line in the bulletins, is hud.js as it always was.
// Nothing moves: things appear and go in steps of 0.08 s, by opacity alone. The big plates are painted once into at most eleven small canvases (one a row and side, one for the word) and thrown away afterwards.
// The words are in text.js (T.alarm); what is said when, and with which figures, in hud.js.
export const BIG = 1, STRIP = 2;
const STEP = 0.08, STAND = 1.2, FULL = STAND + 4 * STEP, CALM = 1.5, FAIR = 2;      // seconds: a step; the wall begins to go; it is gone; without motion; what a strip is shown at least before its equal takes over
/** rank: who has the strip (small wins). weight: who has the screen (large wins). hold: seconds the strip stays. bars: its look at both ends. last: the match is over, everything else goes. */
export const EVENTS = {
  lost: { rank: 0, weight: 4, hold: 1e9, last: true }, dawn: { rank: 0, hold: 4.5, look: 'bone', last: true }, towerLow: { rank: 0.5, weight: 2, hold: 4.7 }, towerHalf: { rank: 1, hold: 5, hatch: true },
  gateBroken: { rank: 4, own: 2, hold: 5 }, lineLost: { rank: 3, hold: 5 }, gateLow: { rank: 6, own: 5, hold: 8, hatch: true }, plaza: { rank: 7, hold: 5 }, rage: { rank: 7, hold: 5 },
  boss: { rank: 8, weight: 3, hold: 4.7 }, wave: { rank: 8, weight: 1, hold: 4.7 }, muster: { rank: 9, hold: 5, look: 'org', steady: true },
};

/** Who is on and who gives way. No page needed: tools/alarm-test.mjs runs it alone. */
export function createQueue() {
  let big = null, strip = null, wait = null;
  const put = (o, t) => { o.t = big ? Math.max(t, big.t + big.len) : t; o.end = o.t + o.hold; strip = o; wait = null; };
  return {
    get big() { return big; }, get strip() { return strip; }, get wait() { return wait; },
    clear() { big = strip = wait = null; },
    /** own: it is my gate. data.over(state): true once it no longer holds. calm: no plates at the sides, a little shorter. Returns the size it got, 0 if only the bulletins have it. */
    raise(level, id, data, t, calm = false) {
      const E = EVENTS[id], o = { ...E, id, data, rank: data.own && E.own ? E.own : E.rank }; if (E.last) this.clear(); let got = 0;
      if (level === BIG && E.weight && !(big && big.weight >= E.weight)) { big = { ...o, t, calm, len: calm ? CALM : FULL }; got = BIG; if (strip && strip.rank < o.rank) strip.end += big.len; }
      if (!strip || o.rank < strip.rank) put(o, t); else if (o.rank === strip.rank) { if (t - strip.t >= FAIR) put(o, t); else wait = o; } else return got; return got || STRIP;
    },
    step(t, s) {
      if (big && t >= big.t + big.len) big = null; if (!strip) return; if (!strip.done && s && strip.data.over?.(s)) { strip.done = true; strip.end = Math.min(strip.end, t + 3 * STEP); }
      if (wait && t - strip.t >= FAIR || t >= strip.end) { const o = wait; strip = wait = null; if (o && !(s && o.data.over?.(s))) put(o, t); }
    },
  };
}

/* The strip takes its measures from the wave bar over it (#night in the page), so nothing has to be measured. 1em inside .s is its height. */
const CSS = `:root{--alarm:#e62a1c}#alarm{position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden;contain:strict;display:none}#alarm.on{display:block}body.menu #alarm,body.over #alarm{display:none}#alarm canvas{position:absolute;opacity:0;will-change:opacity}
#alert{display:none;top:calc(4.1em + 6px);left:50%;transform:translateX(-50%);white-space:nowrap}#alert.on{display:block}#alert[data-go]::after{content:"";position:absolute;inset:-4px 0 -10px}
#alert .s{display:flex;justify-content:center;font-size:calc(2.55em*var(--k,1));line-height:1;height:1em}#alert .s>*{height:1em;box-sizing:border-box;clip-path:polygon(1em 0,100% 0,calc(100% - 1em) 100%,0 100%)}
#alert .b{width:1.5em;background:rgb(230 42 28/.72);will-change:opacity}#alert .b,#alert .p{margin-right:-.8em}#alert .b:last-child{margin-right:0}#alert .p{display:flex;align-items:center;gap:.32em;padding:0 1.3em;background:rgb(230 42 28/.86);box-shadow:inset 0 2px 0 var(--alarm),inset 0 -2px 0 var(--alarm);color:#0b0706}
#alert .p b{font:900 .56em/1 var(--serif)}#alert .p i,#alert .p u{font:700 .44em/1 var(--cond),var(--sans);font-variant-numeric:tabular-nums;letter-spacing:.04em;text-decoration:none}#alert .p u{border-left:1px solid;padding-left:.75em;min-width:4.4em}#alert .p :is(b,i,u):empty{display:none}
#alert.slim .b:is(:nth-child(-n+2),:nth-last-child(-n+2)){display:none}#hud #alert.slim .b:nth-last-child(3){margin-right:0}#alert.slim .p{gap:.22em;padding:0 1.1em}#alert.slim .p u{min-width:0;padding-left:.5em}#alert.bare .p i{display:none}
#alert.hatch .b{background:repeating-linear-gradient(-45deg,var(--alarm) 0 .13em,#0000 .13em .26em)}#alert.org .p{background:var(--plate);box-shadow:inset 0 2px 0 var(--me);color:var(--me)}#alert.org .b{background:var(--me)}#alert.bone .p,#alert .b.bone{background:var(--ink);box-shadow:none}
#alert .era{display:none;width:max-content;margin:5px auto 0;background:var(--plate);color:var(--ink);font:900 max(12px,.86em)/1.75 var(--serif);letter-spacing:.14em;padding:0 1.2em}#alert.two .era{display:block}#alert.on~#net{margin-top:2.6em}#alert.two~#net{margin-top:4.3em}
#hud.touch #alert{top:calc(var(--st) + 3.2em + 16px);left:calc(var(--x) + 16.1em + 10px);right:calc(var(--y) + 16em + 10px);width:max-content;margin:0 auto;transform:none}#hud.touch #alert .b:is(:first-child,:last-child){display:none}#hud.touch #alert .b:nth-last-child(2){margin-right:0}
@media (max-height:520px){#hud.touch #alert{top:calc(var(--st) + 2.9em + 16px);left:calc(var(--x) + 13em + 10px);right:calc(var(--y) + 9.9em + 10px)}#hud.touch #alert .s{font-size:calc(2.35em*var(--k,1))}#hud.touch #alert .p i{display:none}#hud.touch #alert .p :is(b,u){font-size:max(12px,.54em)}#hud.touch #alert.on~:is(#feed,#net){margin-top:2.7em}#hud.touch #alert.two~:is(#feed,#net){margin-top:4.8em}#hud.touch #alert.two~#feed{margin-left:34px}#hud.touch #alert.on~#feed div:nth-child(n+2){display:none}}`;
const RED = a => `rgba(230,42,28,${a})`, INK = '#0b0706', BODY = 0.25, WORD = 0.7, LINES = 0.6;      // how solid a small plate, the plate of the word and the stripes are: the owner chose the clearest of three (alarm-v2.md, 3)

/** Where the plates stand. box: the wave bar, { x: its middle, y: its lower edge }. */
export function plan(W, H, box, touch) {
  const small = H < 520, u = Math.round(H * (small ? 0.113 : 0.104)), g = Math.round(u * 0.11), py = u + g, w = Math.round(u * 2.7), px = w - u + g, Hb = 2 * u + g, nMain = touch ? (small && W >= 760 ? 4 : 3) : W / u < 11 ? 3 : 4, nList = touch || W / u < 15 ? 0 : 2, n = nMain + nList, y0 = Math.round(box.y + Math.max(6, u * 0.11));
  const X = Math.round(box.x - (n * px - g + Hb) / 2 + Hb - u), rows = [];
  for (let r = 0; r < 2 || y0 + r * py + u <= H * 0.66; r++) for (const side of [0, 1]) {      // the lower third, the middle and every other place stay open
    const cells = []; for (let c = -14; c < 24; c++) { const x = X + c * px - r * py, mid = x + w / 2 - box.x; if (x > W || x + w < 0 || (mid > 0) !== !!side || r < 2 && c >= 0 && c < n) continue; if (r >= 2 && (Math.abs(mid) < W * 0.3 || (c + r) % 2)) continue; cells.push({ x, hatch: (((c + 2 * r) % 4) + 4) % 4 === 0, no: ((r * 7 + c + 40) % 90) + 10 }); }
    if (cells.length) rows.push({ y: y0 + r * py, step: r < 2 ? 1 : r < 4 ? 2 : 3, x0: Math.max(0, Math.min(...cells.map(c => c.x))), x1: Math.min(W, Math.max(...cells.map(c => c.x)) + w), cells });
  }
  return { u, g, w, Hb, y0, rows, main: { x: X + u - Hb, w: nMain * px - g + Hb }, list: nList && { x: X + nMain * px + u - Hb, w: nList * px - g + Hb }, figure: nMain === 4 };
}

/** stage: { W, H }. low(): the lowest tier, which gets no plates at the sides. */
export function createAlarm({ stage, low = () => false }) {
  { const e = document.createElement('style'); e.textContent = CSS; document.head.append(e); } const Q = createQueue(), still = matchMedia('(prefers-reduced-motion:reduce)'), make = (tag, html = '') => Object.assign(document.createElement(tag), { innerHTML: html });
  const hud = document.getElementById('hud'), wall = make('div'), box = make('div', `<div class="s">${'<i class="b"></i>'.repeat(3)}<span class="p"><b></b><i></i><u></u></span>${'<i class="b"></i>'.repeat(3)}</div><div class="era"></div>`); wall.id = 'alarm'; hud.before(wall); box.id = 'alert'; document.getElementById('feed').before(box);
  const [word, sub, dist] = box.querySelector('.p').children, bars = [...box.querySelectorAll('.b')], era = box.lastChild, was = new Map(), put = (e, k, v) => { let m = was.get(e); if (!m) was.set(e, m = {}); if (m[k] === v) return; m[k] = v; if (k === 'text') e.textContent = v; else if (k === 'class') e.className = v; else if (k === 'go') { if (v) e.dataset.go = v; else delete e.dataset.go; } else if (k[0] === '-') e.style.setProperty(k, v); else e.style[k] = v; };
  let at = { x: 0, y: 0 }, touch = false, room = 1e9, shown = null, face = null, on = null, jobs = [], tiles = [], next = 0, faces = null;

  /* ---------- the big one ---------- */
  const slant = (c, x, y, w, h, s = h) => { c.beginPath(); c.moveTo(x + s, y); c.lineTo(x + w, y); c.lineTo(x + w - s, y + h); c.lineTo(x, y + h); c.closePath(); };
  const type = (c, weight, px, face) => { faces ??= Object.fromEntries(['serif', 'cond', 'sans'].map(k => [k, getComputedStyle(document.documentElement).getPropertyValue('--' + k).trim()])); c.font = `${weight} ${px}px ${face === 'cond' ? faces.cond.replace(/,\s*sans-serif$/, '') + ',' + faces.sans : faces.serif}`; };
  /** Writes in the size asked for, or smaller until it fits. Returns the width. */
  const write = (c, text, x, y, weight, px, face, room = 1e9, right = false) => { type(c, weight, px, face); let w = c.measureText(text).width; if (w > room) { type(c, weight, px * room / w, face); w = room; } c.fillText(text, right ? x - w : x, y); return w; };
  function tile(x, y, w, h, step, paint) { const k = Math.min(2, devicePixelRatio || 1), e = document.createElement('canvas'); e.width = Math.ceil(w * k); e.height = Math.ceil(h * k); e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; const c = e.getContext('2d'); c.scale(k, k); c.translate(-x, -y); c.textBaseline = 'middle'; paint(c); wall.append(e); tiles.push({ e, step }); }
  const edges = (c, x, y, w, h, t) => { c.save(); slant(c, x, y, w, h); c.clip(); c.fillStyle = RED(1); c.fillRect(x, y, w, t); c.fillRect(x, y + h - t, w, t); c.restore(); };
  function row(P, r, cell) {
    const { u, w } = P, em = Math.max(12, u * (/[a-z]/i.test(cell) ? 0.22 : 0.34)); tile(r.x0, r.y, r.x1 - r.x0, u, r.step, c => { for (const o of r.cells) {
      if (o.hatch) { const b = u * 0.226; c.fillStyle = RED(LINES); for (let x = o.x; x + b <= o.x + w - u + 1; x += 2 * b) { slant(c, x, r.y, u + b, u); c.fill(); } continue; }
      c.fillStyle = RED(BODY); slant(c, o.x, r.y, w, u); c.fill(); edges(c, o.x, r.y, w, u, 2);
      const no = u < 60 ? '' : String(o.no), h = em * 1.45; type(c, 900, em, 'serif'); const a = c.measureText(cell).width; type(c, 700, em * 0.42, 'cond'); const b = no ? c.measureText(no).width + em * 0.25 : 0, W = a + b + em * 3.1, x = o.x + (w - W) / 2, y = r.y + (u - h) / 2;      // the word lies on a small solid label: the plate itself is too clear to read on
      c.fillStyle = RED(1); slant(c, x, y, W, h); c.fill(); c.fillStyle = INK; write(c, cell, x + em * 1.55, y + h * 0.52, 900, em, 'serif'); if (no) write(c, no, x + em * 1.8 + a, y + h * 0.52, 700, em * 0.42, 'cond'); } });
  }
  /** d: { word, top, code, figure: [big, small], foot: [left, right], list: [[name, value], ...], clock } */
  function head(P, d) {
    const { Hb, y0, main: m, list: l } = P, fine = Math.max(12, Hb * 0.105), end = l ? l.x + l.w : m.x + m.w, dim = getComputedStyle(document.documentElement).getPropertyValue('--dim');
    tile(m.x, y0, end - m.x, Hb, 0, c => {
      c.fillStyle = RED(WORD); slant(c, m.x, y0, m.w, Hb); c.fill(); edges(c, m.x, y0, m.w, Hb, 3); c.fillStyle = INK; const L = m.x + Hb * 0.94, R = m.x + m.w - Hb * 0.74, fl = m.x + Hb * 0.4, fr = m.x + m.w - Hb * 1.0;
      const q = write(c, d.code, R + Hb * 0.3, y0 + Hb * 0.145, 700, fine, 'cond', 1e9, true); write(c, d.top, L, y0 + Hb * 0.145, 900, fine, 'serif', R + Hb * 0.3 - q - fine - L); c.fillRect(L - Hb * 0.06, y0 + Hb * 0.225, R + Hb * 0.36 - L, Math.max(1, Hb * 0.012));
      let to = R; if (P.figure && d.figure && !/[a-z]/i.test(d.word)) { const [a, b] = d.figure, s = b ? write(c, b, R, y0 + Hb * 0.6, 500, Hb * 0.17, 'cond', 1e9, true) + Hb * 0.02 : 0; to = R - s - write(c, a, R - s, y0 + Hb * 0.515, 700, Hb * 0.46, 'cond', 1e9, true) - Hb * 0.12; }
      write(c, d.word, m.x + Hb * 0.64, y0 + Hb * 0.51, 900, Hb * 0.54, 'serif', to - m.x - Hb * 0.64); c.fillRect(fl, y0 + Hb * 0.785, fr - fl, Math.max(1, Hb * 0.012)); const f = l || !P.figure || !d.foot[1] ? 0 : write(c, d.foot[1], fr, y0 + Hb * 0.88, 700, fine, 'cond', (fr - fl) * 0.6, true) + fine; write(c, d.foot[0], fl, y0 + Hb * 0.88, 700, fine, 'cond', fr - fl - f);
      if (!l) return; c.fillStyle = 'rgba(4,6,8,.78)'; slant(c, l.x, y0, l.w, Hb); c.fill(); const px = Math.max(12, P.u * 0.16); [[d.code, d.clock], ...d.list].forEach(([k, v], i) => { const yy = Hb * (0.15 + i * 0.178), x = l.x + Hb - yy + Hb * 0.22, room = l.w - Hb - Hb * 0.4 - px * 4.8; c.fillStyle = i ? dim : '#e9e2d0'; write(c, k, x, y0 + yy, i ? 500 : 700, px, 'cond', px * 4.4); c.fillStyle = i ? '#ff8a2e' : '#e9e2d0'; write(c, v, x + px * 4.8, y0 + yy, i ? 500 : 700, px, 'cond', room); if (!i) { c.fillStyle = 'rgba(233,226,208,.24)'; c.fillRect(x, y0 + yy + px * 0.8, px * 4.8 + room, 1); } });
    });
  }
  function drop() { for (const { e } of tiles) { e.remove(); e.width = e.height = 0; } tiles = []; jobs = []; shown = face = null; put(wall, 'class', ''); }
  function screen(t) {
    const b = Q.big; if (b !== shown) { drop(); if (b) { shown = b; put(wall, 'class', 'on'); const P = plan(stage.W, stage.H, at, touch); head(P, b.data.big); const l = P.list || P.main; face = [P.main.x + P.Hb / 2, P.y0, l.x + l.w - P.Hb / 2, P.y0 + P.Hb]; if (!b.calm) jobs = P.rows.map(r => ({ step: r.step, run: () => row(P, r, b.data.big.cell) })); } } if (!b) return; const u = t - b.t;
    for (let n = 0; jobs.length && (n < 2 || u >= jobs[0].step * STEP); n++) jobs.shift().run();      // two rows a frame, so that none of them pays for all
    for (const { e, step } of tiles) put(e, 'opacity', b.calm || u >= step * STEP && u < STAND + (4 - step) * STEP ? '1' : '0');
  }

  /* ---------- the strip ---------- */
  function line(t, s) {
    const o = !Q.big && Q.strip && t >= Q.strip.t ? Q.strip : null; if (!o) { if (on) { on = null; put(box, 'class', ''); put(box, 'go', ''); } return; } const u = t - o.t, d = o.data, calm = still.matches;
    const fresh = o !== on; if (fresh) { on = o; next = 0; put(box, '--k', '1'); put(box, 'class', `on ${o.look ?? ''}${o.hatch ? ' hatch' : ''}${d.era ? ' two' : ''}`); put(box, 'go', d.go ?? ''); put(word, 'text', d.word); put(era, 'text', d.era ?? ''); } if (t >= next && s) { next = t + 1; const v = d.live?.(s) ?? {}; put(sub, 'text', v.sub ?? d.sub ?? ''); put(dist, 'text', v.dist ?? ''); if (fresh) fit(); }
    bars.forEach((e, k) => { const i = k < 3 ? 2 - k : k - 3; put(e, 'class', o.id === 'dawn' && (calm || u >= (k + 1) * 0.12) ? 'b bone' : 'b');      // i: 0 beside the word, 2 outermost
      put(e, 'opacity', calm ? '1' : u < i * STEP && !(o.id === 'dawn') || o.end - t < (3 - i) * STEP - 0.001 && o.end - t < 1 ? '0' : o.steady || o.look || u < 0.3 || u >= 3.3 || (Math.floor((u - 0.3) / 0.5) + i) % 2 === 0 ? '1' : '.3'); });      // each bar changes twice a second for three seconds: never more than that anywhere
  }
  /** Between the panels at the sides: fewer bars first, then a little smaller, then without the middle part, which the bulletins have too. The page is measured once an alarm, when it comes up. */
  function fit() { if (box.offsetWidth <= room) return; const cls = was.get(box).class + ' slim'; put(box, 'class', cls); let w = box.offsetWidth; if (w * 0.88 > room) { put(box, 'class', cls + ' bare'); w = box.offsetWidth; } if (w > room) put(box, '--k', Math.max(0.8, room / w).toFixed(3)); }
  const api = {
    /** level: BIG or STRIP. id: a key of EVENTS. data: { word, sub, go, era, own, over(state), live(state) → { sub, dist }, big: what head() writes and the word of the small plates }. */
    raise(level, id, data, t) { return Q.raise(level === BIG && data.big ? BIG : STRIP, id, data, t, still.matches || low()); },
    /** Where the wave bar is, and how much room there is between the panels beside it: hud.js says so whenever it measures its panels. */
    place(x, y, fingers, wide) { at = { x, y }; touch = fingers; if (wide > 0) room = wide; }, clear() { Q.clear(); drop(); on = null; put(box, 'class', ''); put(box, 'go', ''); },
    /** Once a frame; writes to the page only in the frames in which a step falls. */
    frame(t, s) { if (!Q.big && !Q.strip && !shown && !on) return; Q.step(t, s); screen(t); line(t, s); }, queue: Q, /** The box of the large word while it stands, or null: the arrows at the rim keep off it. */ get face() { return face; }, nodes: () => tiles.length,
  };
  return window.__alarm = api;
}
