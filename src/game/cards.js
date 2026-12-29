// The small squares of the row of calls, lower right (C-099): the picture and its key, dim until it can be had. What it is, what it costs and why not yet stand on a slip that comes up beside the row while
// the mouse is on the square or a finger rests on it. callin.js, support-aim.js and works.js fill the squares; the look is in docs/play/index.html (#calls).
const REST = 320, STAY = 2200, AGAIN = 3000;                           // ms: a finger that stays this long asks what it is instead of calling it; the slip stays so long after it has gone; so long the second tap on a vehicle counts (GD-022)

// What C-125 adds to the look in index.html. Not to be had yet: the same picture at 40 % of the bone white, so that it can still be told apart; the pale line at the lower edge is how much of the price is earned. .v: a vehicle (call-icons.js),
// drawn wider than the rest; with a mouse it stands lower, clear of the key in the corner. The open square of a finger gets the frame a mouse gives it; its slip lets nothing of the messages behind it through.
const CSS = `#calls .pic{color:var(--ink);opacity:.4}#calls .pic.v{inset:22% auto auto 14%;width:78%;height:78%}#calls .on .pic{transform:scale(.8)}#calls .tip{background:rgb(4 6 8)}
#calls .m{position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--dim);transform:scaleX(0);transform-origin:0 50%;pointer-events:none}#calls .can .m{opacity:0}
#calls .c{margin-left:calc(var(--seg,0)*.5em)}
#hud.touch #calls{gap:6px;--part:8px;padding-right:var(--part)}#hud.touch #calls .c{margin-left:0;left:calc(var(--off,0)*var(--part))}#hud.touch #calls .tip{left:calc(-1px - var(--col,0)*(var(--tile) + 6px) - var(--off,0)*var(--part))}@media (max-width:780px){#hud.touch #calls{--part:0px}}
#hud.touch #calls .c:not([data-tip]) .tip{visibility:hidden}#hud.touch #calls .c:not([data-tip]):not(.can):hover{border-color:var(--rule)}#hud.touch #calls .can:not([data-tip]):hover{border-color:var(--amber)}
#hud.touch #calls .pic.v{inset:10% auto auto 8%;width:84%;height:84%}#hud.touch #calls [data-tip]{border-color:var(--ink);outline:1px solid var(--ink)}`;
{ const e = document.createElement('style'); e.textContent = CSS; document.head.append(e); }

/** The inside of a square. note, slots, price and the line of what is earned are found again by their classes: .y, .s, .p, .m. */
export const inside = (art, key, name, role, price) => `${art}<u class="m"></u><kbd class="k">${key}</kbd><div class="tip"><b>${name}</b><i>${role}</i><span class="ft"><span class="p">${price}</span><span class="y"></span><span class="s"></span></span></div>`;

let open = null, gone = 0;
const shut = () => { if (open) { delete open.dataset.tip; delete open.dataset.sure; } open = null; clearTimeout(gone); };
/** Is this square chosen, and does the next tap on it call? callin.js writes "tap again" on the slip then. */
export const chosen = e => e.dataset.sure !== undefined;
document.addEventListener('pointerdown', v => { if (open && chosen(open) && !open.contains(v.target)) shut(); }, true);      // a touch anywhere else: not this one after all
/** Mouse: pressed is pressed. Finger: a tap calls, resting on it shows the slip. key: its place in the row. twice(): a tap only chooses it and shows the slip, the next one on the same square calls (the vehicles: a wrong one costs a whole wave of merit). */
export function wire(e, press, key, twice = null) {
  e.style.order = key; e.style.setProperty('--col', (key - 1) % 4); e.style.setProperty('--seg', key === 4 || key === 7 ? 1 : 0); e.style.setProperty('--off', key === 4 || key > 6 ? 1 : 0);      // three groups, 1–3, 4–6, 7–8: in one row or in two rows of four, each row has one gap
  e.setAttribute('role', 'button'); let id = -1, timer = 0;
  e.addEventListener('pointerdown', v => {
    v.preventDefault(); v.stopPropagation(); if (v.button) return; if (v.pointerType === 'mouse') { press(); return; }
    const sure = open === e && chosen(e); if (!sure) shut(); id = v.pointerId; try { e.setPointerCapture(id); } catch { /* a made-up event of a test */ } clearTimeout(timer); timer = setTimeout(() => { shut(); open = e; e.dataset.tip = ''; }, REST);      // resting: only what it is
  });
  const up = (v, call) => {
    if (v.pointerId !== id) return; id = -1; clearTimeout(timer); const sure = chosen(e); if (open === e && !sure) { clearTimeout(gone); gone = setTimeout(shut, STAY); return; }
    if (call && twice) { const r = e.getBoundingClientRect(); if (v.clientX < r.left || v.clientX > r.right || v.clientY < r.top || v.clientY > r.bottom) call = false; }      // slid off it: no
    if (!call) { if (sure) shut(); return; } if (sure || !twice?.()) { shut(); press(); return; } open = e; e.dataset.tip = e.dataset.sure = ''; gone = setTimeout(shut, AGAIN);
  };
  e.addEventListener('pointerup', v => up(v, true)); e.addEventListener('pointercancel', v => up(v, false)); return e;
}
