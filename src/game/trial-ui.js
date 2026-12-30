// What the test level (GDD C.40, src/sim/trial.js) puts on the page: its name and three keys, whose equipment the next call brings, at the row of calls. A line above it with a mouse; with fingers three squares under the fan, beside the stick, there while it is open.
// The rules keep the choice (state.trial.arsenal); a key sends one command with `arsenal`. Everybody else only asks whether there is a state.trial.
import { ARSENALS } from '../shared/constants.js';
import { T, ZH } from './text.js';
import { badge, HUE } from './ui-frame.js';
import { PLACE } from './ui-shell.js';

const CSS = `#fed{position:absolute;right:0;bottom:calc(100% + .45em);display:flex;align-items:stretch;gap:.3em;height:2.3em;white-space:nowrap}#fed b{display:flex;align-items:center;font:900 1.05em/1.1 var(--serif);color:var(--amber);background:var(--plate);padding:0 .8em}
#fed button{all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:.45em;padding:0 .75em;background:var(--plate);border:1px solid var(--rule);color:var(--dim);font-size:.95em;pointer-events:auto;cursor:pointer;touch-action:none}#fed button::before{content:"";width:.55em;height:.55em;background:var(--hue)}
#fed [aria-checked=true]{color:var(--ink);border-color:var(--amber);box-shadow:inset 0 -3px 0 var(--amber)}@media (hover:hover){#fed button:hover{color:var(--ink)}}#hud.whole #fed button,body.done #fed button{pointer-events:none}
#hud.touch #fed{position:fixed;right:auto;left:calc(var(--x) + 18px + var(--stick));bottom:calc(var(--b) + var(--stick) + 8px + var(--key)/2 - var(--c)*50 - var(--mk));display:grid;grid-template-columns:repeat(3,var(--mk));gap:4px;height:var(--mk)}#hud.touch #fed b{display:none}#hud.touch #fed button{flex-direction:column;gap:5px;padding:0;font-size:12px}#hud.touch #fed button::before{width:14px;height:4px}
#fed b span+span{margin-left:var(--gap)}
#start #time #replay{all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;font-size:1em;display:inline-flex;align-items:center;color:var(--dim);text-decoration:underline;text-underline-offset:.35em;margin-left:1.3em;white-space:nowrap}#start #time #replay:is(:hover,:focus-visible){color:var(--amber)}`;
{ const e = document.createElement('style'); e.textContent = CSS; document.head.append(e); }

/** The small way back into the lesson, on the start page beside dusk and day. */
export function replayButton(press) { const b = Object.assign(document.createElement('button'), { type: 'button', id: 'replay', textContent: T.trial.replay }); b.onclick = press; document.getElementById('time').append(b); }

export function createTrialUi({ session, input, say, click }) {
  const box = document.createElement('div'), $ = id => document.getElementById(id); box.id = 'fed'; box.setAttribute('role', 'radiogroup'); box.setAttribute('aria-label', T.trial.which); box.style.cssText = 'display:none;order:9'; box.innerHTML = '<b></b>'; box.firstChild.append(...T.trial.name.split(/ |(?=关卡)/).map(w => Object.assign(document.createElement('span'), { textContent: w }))); box.style.setProperty('--gap', ZH ? '0' : '.3em');
  const keys = ARSENALS.map(k => { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: T.trial.fed[k] }); b.dataset.fed = k; b.setAttribute('role', 'radio'); b.style.setProperty('--hue', HUE[k]); b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (!e.button) choose(k); }); box.append(b); return b; }); $('calls').append(box);
  let on = false, shown = '', worn = '';
  function choose(k) { const s = session()?.state; if (!s?.trial || s.trial.arsenal === k) return; click(); session().input({ ...input.cmd, ability: false, ping: 0, pick: 0, kind: '', support: null, fort: '', arsenal: k }); say(T.trial.next(T.trial.fed[k]), 'ok'); }
  return {
    /** Once a frame while somebody plays; touches the page only after a change. */
    update(s, me) {
      const V = s.trial; if (!!V !== on) { on = !!V; box.style.display = on ? '' : 'none'; $('ps').textContent = on ? T.trial.name : PLACE.sub; if (!on) { shown = worn = ''; badge($('um'), PLACE.mark); } } if (!V) return;
      if (V.arsenal !== shown) { shown = V.arsenal; for (const b of keys) b.setAttribute('aria-checked', b.dataset.fed === shown); } const a = s.players[me].arsenal; if (a !== worn) { worn = a; badge($('um'), HUE[a]); }
    },
  };
}
