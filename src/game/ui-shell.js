// What the interface needs besides the match itself (C-087): the two packed typefaces, the place the match is in, and the fixed words of the two pages before and after it.
// Nothing here runs in the game loop. The fonts never hold the start up: the page is laid out in system type first and they are swapped in when decoded (the blocks are anchored, so nothing moves).
import { SERIF, COND5, COND7 } from '../ui/fonts.js';
import { T } from './text.js';
import { badge, where } from './ui-frame.js';

/** { city, name, sub, no, roman, mark (a colour), arsenal }: city= and arsenal= of the address; block 8 and no arsenal when they are missing. */
export const PLACE = where(T, new URLSearchParams(location.search));
const $ = id => document.getElementById(id), put = (id, v) => { const e = $(id); if (e) e.textContent = v; };

function fonts() {
  if (!window.FontFace || !document.fonts) return;
  for (const [family, weight, data] of [['LS Cond', 700, COND7], ['LS Cond', 500, COND5], ['LS Serif', 900, SERIF]]) { const f = new FontFace(family, `url(data:font/woff2;base64,${data}) format("woff2")`, { weight: String(weight) }); f.load().then(() => document.fonts.add(f), () => {}); }
}
if ($('hud')) (window.requestAnimationFrame ?? setTimeout)(() => setTimeout(fonts, 0));      // after the first picture of the start page

/* ---------- the start page: who signs on, and where to ---------- */
if ($('where')) {
  put('sh', `${T.ui.pact} · ${T.ui.enlist}`); put('sy', '2050'); const [plate, names, mark, arsenal] = $('where').children;
  plate.textContent = PLACE.no; if (PLACE.roman) plate.classList.add('rm'); plate.classList.add('n'); names.children[0].textContent = PLACE.name; names.children[1].textContent = PLACE.sub; badge(mark, PLACE.mark); arsenal.textContent = PLACE.arsenal;
}
/* ---------- the bulletin after the match: main.js writes the title and the three numbers; the seal, the last lamps and the closing line are added when it comes up ---------- */
if ($('end')) {
  put('el', T.ui.lights); put('eh', `${T.ui.report} · ${PLACE.name}`); let was = false;
  new MutationObserver(() => {
    const over = document.body.classList.contains('over'); if (over === was) return; was = over; if (!over) return;
    const won = $('end').classList.contains('won'), mm = $('mm'), em = $('em'); put('es', T.ui.seal[won ? 'won' : 'lost']); put('ev', won ? T.ui.vow.won : T.ui.vow.lost(PLACE.name)); put('ew', PLACE.wave ?? '');
    if (mm?.width && em) { em.width = mm.width; em.height = mm.height; em.getContext('2d').drawImage(mm, 0, 0); }
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}
