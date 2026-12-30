// The small squares of the row of calls, lower right (C-099): the picture and its key, dim until it can be had. What it is, what it costs and why not yet stand on a slip that comes up beside the row while
// the mouse is on the square or a finger rests on it. callin.js, support-aim.js and works.js fill the squares; the look is in docs/play/index.html (#calls).
// With fingers (C-315) they are the sectors of a fan round one key over the left stick: the three strikes inside, the five vehicles outside. A tap opens it and it works as before; or hold the key, slide onto one and let go.
const REST = 320, STAY = 2200, AGAIN = 3000;                           // ms: a finger that stays this long asks what it is instead of calling it; the slip stays so long after it has gone; so long the second tap on a vehicle counts (GD-022)

// What C-125 adds to the look in index.html. Not to be had yet: the same picture at 40 % of the bone white, so that it can still be told apart; the pale line at the lower edge is how much of the price is earned. .v: a vehicle (call-icons.js),
// drawn wider than the rest; with a mouse it stands lower, clear of the key in the corner. The open square of a finger gets the frame a mouse gives it; its slip lets nothing of the messages behind it through.
const CSS = `#calls .pic{color:var(--ink);opacity:.4}#calls .pic.v{inset:22% auto auto 14%;width:78%;height:78%}#calls .on .pic{transform:scale(.8)}#calls .tip{background:rgb(4 6 8)}
#calls .m{position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--dim);transform:scaleX(0);transform-origin:0 50%;pointer-events:none}#calls .can .m{opacity:0}
#calls .c{margin-left:calc(var(--seg,0)*.5em)}#calls .cut{display:none}
html:not(.fan) #hud.touch #calls{display:none}html.fan #hud.touch #feed{visibility:hidden}
#hud.touch #calls{display:block;position:fixed;left:calc(var(--x) + 10px + var(--key)/2);right:auto;bottom:calc(var(--b) + var(--stick) + 8px + var(--key)/2);width:calc(var(--c)*150);height:calc(var(--c)*150);border-radius:0 100% 0 0;pointer-events:auto;touch-action:none}
#hud.touch #calls .c{position:absolute;margin:0;border:0;background:none;box-shadow:none;outline:0;pointer-events:none}#hud.touch #calls .cut{display:block;position:absolute;inset:0;clip-path:var(--cut);background:#55534c;pointer-events:auto}#hud.touch #calls .cut::before{content:"";position:absolute;inset:0;clip-path:var(--in);background:var(--bg)}
#hud.touch #calls .c::after{clip-path:var(--cut)}#hud.touch #calls :is(.can,.go,.on) .cut{background:var(--amber)}#hud.touch #calls .c[data-tip] .cut{background:var(--ink)}#hud.touch #calls .c[data-tip] .cut::before{background:#26282a}
#hud.touch #calls .c>svg{inset:auto;left:var(--px);top:calc(var(--py) - var(--c)*6);width:calc(var(--c)*28);height:calc(var(--c)*28);translate:-50% -50%}#hud.touch #calls .c>.pic.v{width:calc(var(--c)*32);height:calc(var(--c)*32)}#hud.touch #calls .c>svg:not(.pic){width:calc(var(--c)*35);height:calc(var(--c)*35)}
#hud.touch #calls .c::before{content:attr(data-p);position:absolute;z-index:1;left:var(--px);top:calc(var(--py) + var(--c)*14);translate:-50% -50%;font:700 max(12px,calc(var(--c)*12.5))/1 var(--cond);font-variant-numeric:tabular-nums;color:var(--dim);pointer-events:none}#hud.touch #calls .can::before{color:var(--ink)}#hud.touch #calls .c[data-p=""]>svg{top:var(--py)}
#hud.touch #calls .m{left:calc(var(--px) - var(--c)*13);right:auto;width:calc(var(--c)*26);bottom:auto;top:calc(var(--py) + var(--c)*21)}#hud.touch #calls .k{display:none}
#hud.touch #calls .tip{position:fixed;left:calc(var(--x) + 10px + var(--key)/2 + var(--c)*158);right:auto;top:auto;bottom:calc(var(--b) + var(--stick) + 8px + var(--key)/2 + var(--c)*46);font-size:max(13px,.9em)}#hud.touch #calls .tip :is(i,.y,.s){font-size:max(12px,.9em)}#hud.touch #calls .c:not([data-tip]) .tip{visibility:hidden}`;

/* The fan. Lengths are in units of --c (1 px on a phone, more on a tablet) from the middle of the key; angles clockwise from straight up. Every gap is GAP wide, between two rings as between two neighbours. SLOTS: which number stands where. */
const GAP = 4, RINGS = [[48, 98], [102, 150]], FROM = -10, TO = 106, SLOTS = [[4, 5, 6], [1, 2, 3, 7, 8]], rad = Math.PI / 180, n1 = v => Math.round(v * 10) / 10;
/** The outline of a sector, drawn in by `rim`. */
const outline = ([r0, r1], a, b, rim = 0) => { const out = [], arc = (r, p, q) => { const cut = Math.asin((GAP / 2 + rim) / r) / rad; for (let i = 0; i <= 8; i++) { const t = (p + (q - p) * i / 8 + (p < q ? cut : -cut) * (1 - i / 4)) * rad; out.push([r * Math.sin(t), -r * Math.cos(t)]); } }; arc(r1 - rim, a, b); arc(r0 + rim, b, a); return out; };
/** For each number: its outline from the middle of the key, for the tests too. */
export const SECTOR = {};
const place = SLOTS.flatMap((l, k) => l.map((n, i) => { const w = (TO - FROM) / l.length, a = FROM + i * w, p = SECTOR[n] = outline(RINGS[k], a, a + w), xs = p.map(q => q[0]), ys = p.map(q => q[1]), x = Math.min(...xs), y = Math.min(...ys), X = Math.max(...xs), Y = Math.max(...ys), m = (a + w / 2) * rad, r = (RINGS[k][0] + RINGS[k][1]) / 2, u = v => `calc(var(--c)*${n1(v)})`, poly = q => `polygon(${q.map(([s, t]) => `${u(s - x)} ${u(t - y)}`).join()})`;
  return `#hud.touch #calls .c[data-s="${n}"]{left:${u(x)};bottom:${u(-Y)};width:${u(X - x)};height:${u(Y - y)};--px:${u(r * Math.sin(m) - x)};--py:${u(-r * Math.cos(m) - y)};--cut:${poly(p)};--in:${poly(outline(RINGS[k], a, a + w, 1.5))}}`; })).join('\n');
{ const e = document.createElement('style'); e.textContent = CSS + '\n' + place; document.head.append(e); }

/** The inside of a square. note, slots, price and the line of what is earned are found again by their classes: .y, .s, .p, .m. */
export const inside = (art, key, name, role, price) => `<i class="cut"></i>${art}<u class="m"></u><kbd class="k">${key}</kbd><div class="tip"><b>${name}</b><i>${role}</i><span class="ft"><span class="p">${price}</span><span class="y"></span><span class="s"></span></span></div>`;

let open = null, gone = 0, kept = null;                                // kept: the chosen square whose slip a finger that rests has turned into the plain one; it is chosen again if that finger turns out to have been quick
const shut = () => { if (open) { delete open.dataset.tip; delete open.dataset.sure; delete open.dataset.slide; } open = kept = null; clearTimeout(gone); };
/** Is this square chosen, and does the next tap on it call? callin.js writes "tap again" on the slip then. */
export const chosen = e => e.dataset.sure !== undefined;
/** Is the finger that opened the fan over this one now? Letting go calls it. */
export const slid = e => e.dataset.slide !== undefined;
const root = document.documentElement, calls = new WeakMap();
/** Is the fan open? The class .fan of the page says it; nothing here runs in a frame. */
export const fan = { get open() { return root.classList.contains('fan'); }, set(v) { if (v === fan.open) return; root.classList.toggle('fan', v); if (!v) shut(); } };
/** The key that opens the fan. busy(): the square whose choosing of a place is still on: then the key breaks that off. The key keeps its finger, so neither the stick nor the street hears of it. The fan is measured once, as the finger comes down. */
export function wireFan(key, box, busy) {
  let id = -1, x = 0, y = 0, c = 1, far = false, at = null;
  const under = v => { const dx = (v.clientX - x) / c, dy = (v.clientY - y) / c, r = Math.hypot(dx, dy), a = Math.atan2(dx, -dy) / rad, k = r < RINGS[0][0] - 4 || r > RINGS[1][1] + 26 ? -1 : r < RINGS[0][1] + GAP / 2 ? 0 : 1; if (k < 0 || a < FROM - 4 || a > TO + 4) return null; const l = SLOTS[k], n = l[Math.min(l.length - 1, Math.max(0, Math.floor((a - FROM) / (TO - FROM) * l.length)))]; return [...box.children].find(e => e.dataset.s === String(n) && e.style.display !== 'none') ?? null; };
  key.addEventListener('pointerdown', v => {
    v.preventDefault(); v.stopPropagation(); if (v.button || id >= 0) return; const b = busy(); if (b) { calls.get(b)(); return; } if (fan.open) { fan.set(false); return; }
    fan.set(true); id = v.pointerId; const r = key.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; c = box.offsetWidth / RINGS[1][1] || 1; far = false; at = null; try { key.setPointerCapture(id); } catch { /* a made-up event of a test */ }
  });
  key.addEventListener('pointermove', v => { if (v.pointerId !== id) return; if (!far && Math.hypot(v.clientX - x, v.clientY - y) < key.offsetWidth / 2 + 4) return; far = true; const e = under(v); if (e === at) return; at = e; shut(); if (e) { open = e; e.dataset.tip = e.dataset.slide = ''; } });
  const end = (v, ok) => { if (v.pointerId !== id) return; id = -1; const e = ok && far ? under(v) : null; if (far) fan.set(false); if (e) calls.get(e)?.(); };
  key.addEventListener('pointerup', v => end(v, true)); key.addEventListener('pointercancel', v => end(v, false)); for (const e of [key, box]) for (const k of ['touchstart', 'touchmove']) e.addEventListener(k, v => v.preventDefault(), { passive: false });
}
document.addEventListener('pointerdown', v => { if (open && (chosen(open) || kept) && !open.contains(v.target)) shut(); if (v.target.id === 'view') fan.set(false); }, true);      // a touch anywhere else: not this one after all
/** Mouse: pressed is pressed. Finger: a tap calls, resting on it shows the slip. key: its place in the row. twice(): a tap only chooses it and shows the slip, the next one on the same square calls (the vehicles: a wrong one costs a whole wave of merit). */
export function wire(e, press, key, twice = null) {
  e.style.order = key; e.dataset.s = key; calls.set(e, press); e.style.setProperty('--seg', key === 4 || key === 7 ? 1 : 0);      // three groups, 1–3, 4–6, 7–8, with a gap between them in the row of a mouse
  e.setAttribute('role', 'button'); let id = -1, timer = 0, t0 = 0, rested = false;
  e.addEventListener('pointerdown', v => {
    v.preventDefault(); v.stopPropagation(); if (v.button) return; if (v.pointerType === 'mouse') { press(); return; }
    if (open === e && chosen(e)) clearTimeout(gone); else shut(); id = v.pointerId; t0 = v.timeStamp; rested = false; try { e.setPointerCapture(id); } catch { /* a made-up event of a test */ } clearTimeout(timer); timer = setTimeout(rest, REST);
  });
  const rest = () => { rested = true; const was = chosen(e); shut(); open = e; e.dataset.tip = ''; if (was) kept = e; };      // resting: only what it is
  const up = (v, call) => {
    if (v.pointerId !== id) return; id = -1; clearTimeout(timer);
    // Only the finger's own clock says whether it rested; the timer merely brings the slip up early. While a slow frame holds the page up, the timer can run before the lifting of a quick tap is heard (C-158), or not yet have run when a long one is lifted (TECH-084).
    if (v.timeStamp - t0 >= REST) { if (call && !rested) rest(); if (rested) { if (open === e) { kept = null; clearTimeout(gone); gone = setTimeout(shut, STAY); } return; } } const sure = chosen(e) || kept === e;
    if (call && twice) { const r = e.getBoundingClientRect(); if (v.clientX < r.left || v.clientX > r.right || v.clientY < r.top || v.clientY > r.bottom) call = false; }      // slid off it: no
    if (!call) { if (open === e) shut(); return; } if (sure || !twice?.()) { shut(); fan.set(false); press(); return; } open = e; e.dataset.tip = e.dataset.sure = ''; gone = setTimeout(shut, AGAIN);
  };
  e.addEventListener('pointerup', v => up(v, true)); e.addEventListener('pointercancel', v => up(v, false)); return e;
}
