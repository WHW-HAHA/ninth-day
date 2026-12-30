// What the interface needs besides the match itself (C-087): the two packed typefaces, the place the match is in, and the fixed words of the two pages before and after it.
// Nothing here runs in the game loop. The fonts never hold the start up: the page is laid out in system type first and they are swapped in when decoded (the blocks are anchored, so nothing moves).
import { SERIF, COND5, COND7 } from '../ui/fonts.js';
import { night } from '../shared/night.js';
import { T, ZH } from './text.js';
import { badge, where } from './ui-frame.js';

/** { city, name, sub, no, roman, mark (a colour), arsenal }: city= and arsenal= of the address; block 8 and no arsenal when they are missing. */
export const PLACE = where(T, new URLSearchParams(location.search));
/** The night this page was opened in: the same number as the portal's. */
export const NIGHT = night(Date.now());
const $ = id => document.getElementById(id), put = (id, v) => { const e = $(id); if (e) e.textContent = v; };

function fonts() {
  if (!window.FontFace || !document.fonts) return;
  for (const [family, weight, data] of [['LS Cond', 700, COND7], ['LS Cond', 500, COND5], ['LS Serif', 900, SERIF]]) { const f = new FontFace(family, `url(data:font/woff2;base64,${data}) format("woff2")`, { weight: String(weight) }); f.load().then(() => document.fonts.add(f), () => {}); }
}
if ($('hud')) (window.requestAnimationFrame ?? setTimeout)(() => setTimeout(fonts, 0));      // after the first picture of the start page

/* ---------- the start page: who signs on, and where to ---------- */
if ($('where')) {
  put('sh', `${T.ui.pact} · ${T.ui.enlist}`); put('sy', T.ui.era(NIGHT)); const [plate, names, mark, arsenal] = $('where').children;
  plate.textContent = PLACE.no; if (PLACE.roman) plate.classList.add('rm'); plate.classList.add('n'); names.children[0].textContent = PLACE.name; names.children[1].textContent = PLACE.sub; badge(mark, PLACE.mark); arsenal.textContent = PLACE.arsenal;
}
/* ---------- the bulletin after the match: main.js writes the title and the three numbers; the seal, the last lamps and the closing line are added when it comes up ---------- */
if ($('end')) {
  put('el', T.ui.lights); put('eh', `${T.ui.report} · ${PLACE.name}`); let was = false;
  new MutationObserver(() => {
    const over = document.body.classList.contains('over'); if (over === was) return; was = over; if (!over) return;
    const won = $('end').classList.contains('won'), mm = $('mm'), em = $('em'); put('es', T.ui.seal[won ? 'won' : 'lost']); put('ev', won ? T.ui.vow.won : T.ui.vow.lost(PLACE.name)); put('ew', [T.ui.era(NIGHT), PLACE.wave].filter(Boolean).join(' · '));
    if (mm?.width && em) { em.width = mm.width; em.height = mm.height; em.getContext('2d').drawImage(mm, 0, 0); }
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}
/* ---------- the way back (QA-004): one quiet link on each of the two pages, none during a match, where a slip of the hand would throw it away. An app on the home screen of a tablet has no back button.
   Shown when the player came from the portal, or when a portal lies next to this page. The look is that of the day and night switch; at least 44 pixels high under a finger. ---------- */
function wayBack() {
  const css = document.createElement('style'); css.textContent = '.home{box-sizing:border-box;display:grid;place-items:center;font:inherit;color:var(--dim);text-decoration:none;white-space:nowrap;padding:0 1.1em;border:1px solid var(--rule);transition:color .2s}.home:hover{color:var(--ink)}.home:focus-visible{outline:2px solid var(--amber);outline-offset:2px}.mob .home{min-height:44px}#end .nx{display:flex;gap:.8em;align-items:stretch;margin-top:1.2em}#end .nx .btn{margin-top:0}@media (max-height:520px){#end .nx{margin-top:.6em}}'; document.head.append(css);
  const link = () => Object.assign(document.createElement('a'), { className: 'home', href: 'portal.html', textContent: ZH ? '返回主页' : 'Main page' }), go = $('go'), again = $('again'); go?.append(link());
  if (again) { const row = document.createElement('div'); row.className = 'nx'; again.replaceWith(row); row.append(again, link()); }
}
if ($('start')) { if (new URLSearchParams(location.search).get('from') === 'portal') wayBack(); else if (location.protocol.startsWith('http')) fetch('portal.html', { method: 'HEAD' }).then(r => r.ok && wayBack(), () => {}); }      // from a file there is nobody to ask
