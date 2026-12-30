// The markup of the match interface (C-087, look: docs/design/hud/sheet.html). Pure text, no page needed: hud.js puts it on the page, tools/hud-sheet.mjs draws the design sheet from the same lines.
// Ids are what hud.js, ammo.js, callin.js, the lab and the tests in tools/ hold on to: do not rename them.
import { C } from '../art/tokens.js';
const ARROW = '<svg viewBox="0 0 24 24"><path d="M21 12l-10-8v5H3v6h8v5z"/></svg>';
/** The ability key: a square, and the cool-down runs once round its edge (path length 132, like the ring it replaces). */
export const keyBox = id => `<rect x="2.5" y="2.5" width="43" height="43" fill="rgb(4 6 8 / .8)" stroke="rgb(233 226 208 / .32)"/><path id="${id}" d="M24 2.5H45.5V45.5H2.5V2.5H24" fill="none" stroke="#ffb25a" stroke-width="3" pathLength="132" stroke-dasharray="0 132"/>`;
export const hudHTML = (T, zones) => `
    <div id="map"><div class="hd" id="mh"><i class="plt" id="pl"></i><b class="z" id="pn"></b><span class="e" id="ps"></span></div><canvas id="mm"></canvas><div class="cap"><span>${T.lit} <b class="n" id="lit"></b><span class="n"> / ${zones}</span></span><span><span class="n">M</span> ${T.ui.map}</span></div></div>
    <div id="night"><div class="c wave"><span class="z" id="wv"></span><small id="wvs"></small></div><div class="row"><div class="c clk" id="lf"><span class="e">${T.left}</span><b class="n" id="tl"></b></div><div class="c twr"><span class="e">${T.tower}</span><span class="tw"><i id="tw"></i></span></div><div class="c hrd"><span class="e">${T.alive}</span><b class="n" id="al"></b></div></div>
      <div class="bar" id="bar"><i id="pg"></i><b style="left:25%"></b><b style="left:50%"></b><b style="left:75%"></b></div></div>
    <div id="score"><div class="l"><span>${T.kills}</span><span>${T.team} <span class="n" id="tk"></span></span></div><div class="k n" id="ki"></div>
      <div class="ic"><svg id="snd" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M17 9a4 4 0 010 6"/><path class="off" d="M17 9.5l5 5m0-5l-5 5"/></svg><svg id="fs" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></div></div>
    <div id="feed"></div><div id="net"></div>
    <div class="edge" id="sos">${ARROW}<span></span></div><div class="edge" id="home">${ARROW}<span></span></div><div class="edge" id="self">${ARROW}<span></span></div><div id="back"><kbd>F</kbd>${T.back}</div>
    <div id="tags"></div><div id="work"><span></span><i><b></b></i></div>
    <div id="unit"><div class="bars"><div class="who"><i class="mk" id="um"></i><b id="un"></b><span id="ug"></span></div><div class="hpr"><div class="hp"><i id="hp"></i></div><span class="n"><span id="hv"></span><i id="aid">+</i></span></div><!-- further lines of this unit (ammunition, merit) go above .lbl, one block each --><div class="lbl"><div class="heat"><i id="ht"></i></div><span id="hs"></span></div></div>
      <div class="ability" id="ab"><svg viewBox="0 0 48 48">${keyBox('cd')}<g id="ai" fill="none" stroke="#e9e2d0" stroke-width="1"></g><g id="brace"><path d="M2 37h-5v10h-4M46 37h5v10h4"/></g></svg><kbd id="ak"></kbd></div></div>
    <div id="shut"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></div>
    <div id="pings"><i class="disc"><svg viewBox="0 0 24 24"><path d="M4 5h16v11h-9l-4 4v-4H4zM8 9h8M8 12h5"/></svg></i>${T.ping.map((p, i) => `<span><b>${'ZXCV'[i]}</b>${p}</span>`).join('')}</div>
    <div id="offer"><div class="cap">${T.pick} <span class="n" id="ot"></span></div><div class="cards"></div></div>
    <div id="callkey" role="button" aria-label="${T.callkey.call}"><b class="z">${T.callkey.call}</b><span></span><i class="n"></i><u><i></i></u></div><div id="menukey" role="button" aria-label="${T.callkey.menu}"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></div>
    <div id="fall"><b>${T.down}</b><span></span></div>
    <div class="stick" id="sl"><i></i></div><div class="stick" id="sr"><i></i></div>`;
/** The arsenals' own colours (STYLE.md 0.3): a solid block stands for the arsenal, never a word for a country. An empty colour hides it. */
export const HUE = { cn: C.arsIdCn, us: C.arsIdUs, ru: C.arsIdRu }, badge = (e, hue) => { e.style.background = hue; e.hidden = !hue; };
/** City and block the match is in, and the arsenal the player wears: from the address (city=, arsenal=), block 8 when nothing is said. */
export const where = (T, q) => { const city = T.ui.place[q.get('city')] ? q.get('city') : 'block8', [name, sub, no] = T.ui.place[city], k = q.get('arsenal'), mark = HUE[k] ?? '', arsenal = T.ui.mark[k] ?? ''; return { city, name, sub, no, roman: city !== 'block8', mark, arsenal }; };
