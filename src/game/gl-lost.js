// The browser can take the graphics card away from the page: an iPad that was in another app, too little memory, a driver that starts anew. (C-122; how and why: docs/design/TECH.md 4.1)
// 1. The picture is put back where it was, without loading the page again: three.js rebuilds what it still has in memory; what the city handed to the card and let go of is kept here, packed.
// 2. Only when the card does not come back is there a page with a button that loads the game again. Never by itself, so it cannot go round in circles.
// Until the picture is back the rules and the sound of a local match stand still.
import * as THREE from 'three';
import { T } from './text.js';
import { PLACE } from './ui-shell.js';

const WAIT = 8000, SOON = 1500, AGAIN = 60e3, KEEP = 'ls.gl', now = () => performance.now(), $ = id => document.getElementById(id);      // WAIT: how long a page in view waits for its card. SOON: mostly it is back before that, and until then the sheet is one line and the bar: a title that size would only flash (ART-158). AGAIN: a second loss within this time is one too many
const NOISE = new Set(['shot', 'kills', 'blast', 'gateHit', 'rocket', 'salvo', 'gatling', 'charge', 'climb', 'support', 'foeSpawn', 'foeDie']);

/* ---------- what the city lets go of ---------- */
/** Buffers whose owner drops the array once it is on the card (strips.js, city-world.js). The array itself is handed over, not copied, and packed on a thread of its own: about a fifth of the size stays. */
function createStore() {
  const kept = new Map(), jobs = new Map(), stats = { arrays: 0, raw: 0, packed: 0, why: '' }, real = THREE.BufferAttribute.prototype.onUpload; let worker = null, id = 0, idle = 0;
  if (typeof Worker === 'undefined' || typeof CompressionStream === 'undefined') return { stats, thaw: () => Promise.reject(new Error('nothing kept')) };
  // no Blob.stream() and no Response in there: Safari refuses both to a page opened from a file
  const code = `let q=Promise.resolve();onmessage=({data:[id,b,back]})=>{q=q.then(async()=>{let r=b,why='';try{const c=new(back?DecompressionStream:CompressionStream)('deflate-raw'),w=c.writable.getWriter(),e=c.readable.getReader(),l=[];w.write(new Uint8Array(b)).catch(()=>{});w.close().catch(()=>{});let n=0;for(;;){const{done,value}=await e.read();if(done)break;l.push(value);n+=value.length}const o=new Uint8Array(n);n=0;for(const v of l){o.set(v,n);n+=v.length}r=o.buffer}catch(e){why=String(e)}postMessage([id,r,why],[r])})}`;
  const run = (b, back) => new Promise((ok, no) => {
    if (!worker) { const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' })); worker = new Worker(url); URL.revokeObjectURL(url); worker.onmessage = ({ data: [k, r, why] }) => { const j = jobs.get(k); jobs.delete(k); if (why) stats.why = why; j.ok([r, !why]); clearTimeout(idle); if (!jobs.size) idle = setTimeout(() => { worker.terminate(); worker = null; }, 5000); }; worker.onerror = () => { for (const j of jobs.values()) j.no(new Error('no worker')); jobs.clear(); }; }
    clearTimeout(idle); jobs.set(++id, { ok, no }); worker.postMessage([id, b, back], back ? [] : [b]);
  });
  function keep(a, array) {
    if (kept.has(a)) return; const e = { Type: array.constructor, wrote: new Map(), pack: null }, add = a.addUpdateRange; stats.arrays++; stats.raw += array.byteLength; kept.set(a, e);
    a.addUpdateRange = function (s, n) { e.wrote.set(s, Math.max(n, e.wrote.get(s) ?? 0)); add.call(this, s, n); };      // props.js: a lamp post that fell over is written into an otherwise empty sheet
    e.pack = run(array.buffer, false); e.pack.then(([p]) => { stats.packed += p.byteLength; }, () => {});      // a browser that cannot pack gives it back as it was, and it is kept like that
  }
  THREE.BufferAttribute.prototype.onUpload = function (drop) { return real.call(this, function () { const { array } = this; drop.call(this); if (array && this.array === null) keep(this, array); }); };
  return { stats,
    /** Puts every array back; the first picture hands them to the card and lets go of them again. */
    async thaw() {
      await Promise.all([...kept].map(async ([a, e]) => { const [p, small] = await e.pack; let b; if (!small) b = p.slice(0); else { const [out, fine] = await run(p, true); if (!fine) throw new Error('not unpacked: ' + stats.why); b = out; } const full = new e.Type(b), sheet = a.array; if (sheet) for (const [s, n] of e.wrote) full.set(sheet.subarray(s, s + n), s); a.array = full; a.clearUpdateRanges(); }));
    } };
}

/* ---------- the page: the same sheet as before and after a match (docs/play/index.html, .doc); beside it the lamps as they were ---------- */
const CSS = `#gl{position:fixed;inset:0;z-index:19;background:var(--bg);font:var(--u)/1.35 var(--sans);color:var(--ink);user-select:none;-webkit-user-select:none;cursor:default}#gl[hidden]{display:none}
#gl .doc{background:none}#gl h2{font:900 clamp(40px,11.5vmin,104px)/1.05 var(--serif);letter-spacing:.02em;margin:0}html[lang=en] #gl h2{font-size:clamp(30px,7.4vmin,68px);letter-spacing:0}
#gl p{font-size:1.15em;line-height:1.65;max-width:27em;margin:.9em 0 0;text-wrap:balance}#gl .e{font-size:max(12px,.78em)}#gl .bar{align-self:stretch;height:3px;margin-top:1.9em;background:var(--track)}#gl .bar i{display:block;height:100%;background:var(--amber);transform-origin:0 50%;transform:scaleX(0);transition:transform .25s}
#gl .btn{margin-top:1.5em;min-width:160px;text-align:center}#gl.soon :is(.hd,h2,.lm){visibility:hidden}#gl.soon .doc{border-color:#0000}#gl .bar[hidden],#gl .btn[hidden],#gl .lm[hidden]{display:none}#gl.gone .doc .hd{border-top-color:var(--red)}
#gl .lm{position:absolute;left:min(45em,60vw);right:0;top:0;bottom:0;display:grid;place-content:center;justify-items:start;gap:.7em;padding-right:var(--sr)}#gl .lm canvas{display:block;width:min(30vw,62vh);aspect-ratio:452/392}#gl.gone .lm canvas{filter:grayscale(1) brightness(.6)}
@media (max-height:520px){#gl h2{font-size:34px}html[lang=en] #gl h2{font-size:28px}#gl p{margin-top:.5em;line-height:1.5}#gl .bar{margin-top:1em}#gl .btn{margin-top:.9em}}@media (max-width:640px){#gl .lm{display:none}}`;
function sheet() {
  const page = Object.assign(document.createElement('div'), { id: 'gl', hidden: true, innerHTML: '<div class="doc"><div class="hd"><span class="e"></span><span class="e"></span></div><h2></h2><p></p><div class="bar"><i></i></div><button class="btn" type="button"></button></div><div class="lm"><canvas></canvas><span class="e"></span></div>' }), q = s => page.querySelector(s), css = document.createElement('style'); let full = 0; css.textContent = CSS; document.head.append(css); document.body.append(page); page.setAttribute('role', 'alertdialog');
  for (const e of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchend', 'click', 'wheel']) page.addEventListener(e, x => x.stopPropagation(), { passive: true });      // the game underneath hears nothing of it
  return { get up() { return !page.hidden; }, hide() { page.hidden = true; clearTimeout(full); }, step(k) { q('.bar i').style.transform = `scaleX(${k})`; },
    /** words: [title, line, button?]; act: what the button does, or null: then it is the page that waits, and it is plain at first. tag: which small line on top; the one of a page that never opened names no place. */
    show([title, line, word], act, { tag = 'out', map = true } = {}) {
      const fresh = page.hidden, mm = $('mm'), em = q('canvas'), [a, b] = page.querySelectorAll('.hd .e'); const lost = tag !== 'out'; page.hidden = false; page.classList.toggle('gone', lost); if (act || fresh) { clearTimeout(full); page.classList.toggle('soon', !act); if (!act) full = setTimeout(() => page.classList.remove('soon'), SOON); } a.textContent = T.gl.tag[tag] + (tag === 'none' ? '' : ` · ${PLACE.name}`); b.textContent = map ? PLACE.wave ?? '' : ''; q('h2').textContent = title; q('p').textContent = line; const btn = q('button'); btn.hidden = !act; btn.textContent = word ?? ''; btn.onclick = act; q('.bar').hidden = !!act;
      if (fresh) { q('.lm').hidden = !(map && mm?.width); if (map && mm?.width) { em.width = mm.width; em.height = mm.height; em.getContext('2d').drawImage(mm, 0, 0); } } q('.lm .e').textContent = lost ? T.ui.lights : ($('lit')?.parentElement.textContent ?? '').replace(/\s+/g, ' '); if (act) btn.focus({ preventScroll: true });
    } };
}

const losses = () => { try { return JSON.parse(sessionStorage.getItem(KEEP) ?? '[]').filter(t => Math.abs(Date.now() - t) < AGAIN); } catch { return []; } };
const again = change => { const q = new URLSearchParams(location.search); change?.(q); const to = q.toString(); if (to === new URLSearchParams(location.search).toString()) location.reload(); else location.search = to; };
/** stage.js: the browser would not give the page a card at all, which is also what a reload soon after a crash can meet. */
addEventListener('nocard', () => sheet().show(T.gl.none, () => again(), { tag: 'none', map: false }));

/**
 * hooks: { stage, tier(), session(), menu(), quiet(), back(lower, step) }. quiet(): thumbs off the sticks. back(): build again what lived on the card only, draw one picture; lower: one step down first.
 * The loop of the page asks hold() every frame and draws nothing while it is true.
 */
export function createGlLost({ stage, tier, session, menu, back, quiet }) {
  const view = stage.renderer.domElement, store = createStore(), page = sheet(), log = [], fingers = new Set(); let down = false, armed = false, twice = false, turn = 0, seen = 0;
  const words = k => (menu() || !session() ? T.gl.menu[k] : T.gl[session().local ? 'local' : 'net'][k]);
  const gone = why => { turn++; log.push(`gone: ${why}`); page.show(words('gone'), reload, { tag: 'lost', map: armed && !menu() }); };
  /** Only ever by the button. An online seat is kept by net/client.js for some seconds; go=1 walks straight back to it. */
  const reload = () => again(q => { const s = session(); if (!menu() && s && !s.local) q.set('go', '1'); else q.delete('t'); if (twice) q.set('tier', tier() === 'high' ? 'mid' : 'low'); });
  const sound = on => dispatchEvent(new Event(on ? 'pageshow' : 'pagehide'));      // audio.js goes to sleep and wakes by these
  function resume() { down = false; page.hide(); sound(true); }
  view.addEventListener('webglcontextlost', () => {
    turn++; log.push('lost'); if (down) return; down = true; seen = 0; const l = [...losses(), Date.now()].slice(-4); twice = l.length > 1; try { sessionStorage.setItem(KEEP, JSON.stringify(l)); } catch { /* private window */ }
    if (!armed) { gone('while loading'); return; } sound(false); quiet(); for (const id of fingers) dispatchEvent(new PointerEvent('pointercancel', { pointerId: id, pointerType: 'touch', bubbles: true })); fingers.clear(); if (!menu()) session().input({}); page.show(words('wait'), null, { map: !menu() }); page.step(0.08);
  });
  view.addEventListener('webglcontextrestored', async () => {
    const mine = ++turn; log.push('restored'); if (!armed) return; page.show(words('wait'), null, { map: !menu() }); page.step(0.2); const t = now();
    try {
      while (document.hidden) { await new Promise(r => document.addEventListener('visibilitychange', r, { once: true })); if (mine !== turn) return; }      // nobody looks, and the card may well be taken once more
      await store.thaw(); if (mine !== turn) return; page.step(0.45); await new Promise(r => setTimeout(r, 20)); await back(twice, k => page.step(0.45 + 0.5 * k), () => mine !== turn); if (mine !== turn) return;
    } catch (e) { console.warn('the picture did not come back:', e); if (mine === turn) gone(e.message); return; }
    log.push(`back in ${Math.round(now() - t)} ms`); if (twice) page.show(words('twice'), resume); else resume();
  });
  setInterval(() => { if (!down || document.hidden || !armed) return; if (!stage.renderer.getContext().isContextLost()) { seen = 0; return; } if ((seen += 500) === WAIT) gone('no answer'); }, 500);
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') fingers.add(e.pointerId); }, true); for (const e of ['pointerup', 'pointercancel']) addEventListener(e, x => fingers.delete(x.pointerId), true);      // their lifting is not heard below while the sheet is up
  for (const e of ['keydown', 'pointerdown', 'pointerup', 'touchend', 'click']) addEventListener(e, x => { if (down && !(x.target instanceof Element && x.target.closest('#gl'))) x.stopImmediatePropagation(); else if (down && e === 'keydown') x.stopPropagation(); }, { capture: true });
  const api = { hold() { armed = true; return down; }, get down() { return down; }, info: () => ({ down, twice, up: page.up, log: [...log], ...store.stats }) }; window.__gl = api; return api;
}
/** Events of an online match that went on without us: what happened stays, the noise and the sparks do not. */
export const calm = list => list.filter(e => !NOISE.has(e.t));
