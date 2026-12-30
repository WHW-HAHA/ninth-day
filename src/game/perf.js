// ?perf=1 — readings a player can check on the device and send back: frame times of the last ten seconds, script time by part, what was drawn, the machine.
import { T } from './text.js';

/** get(): { cost, tier, scale, samples, steps, size, calls, tris, load, worker }. Returns a function to call once per shown frame with the milliseconds since the last one. */
export function createPerf(get) {
  const box = document.createElement('div'), pre = document.createElement('pre'), btn = document.createElement('button'), KEYS = ['sim', 'horde', 'actors', 'hud', 'draw', 'all'], sum = Object.fromEntries(KEYS.map(k => [k, 0])), gaps = []; let n = 0, script = {}, worst = 0, worstNow = 0, told = 0;
  box.style = 'position:fixed;left:0;right:0;margin:auto;width:max-content;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:9;display:flex;gap:10px;align-items:center;background:#05080cd0;color:#eef2f5;padding:6px 10px;border:1px solid #fff3;border-radius:4px;pointer-events:none;max-width:62vw';
  pre.style = 'margin:0;font:13px/1.45 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;user-select:text;-webkit-user-select:text'; btn.type = 'button'; btn.textContent = T.copy; btn.style = 'font:600 14px system-ui;min-width:88px;height:48px;border:1px solid #ffb25a;border-radius:4px;background:#1b130a;color:#ffb25a;pointer-events:auto;touch-action:manipulation'; box.append(pre, btn); document.body.append(box);
  const q = (s, k) => s[Math.min(s.length - 1, Math.floor(s.length * k))] ?? 0, f = v => v.toFixed(1);
  function text() {
    const s = [...gaps].sort((a, b) => a - b), t = s.reduce((a, b) => a + b, 0), g = get(); if (!s.length) return '';
    return `${f(s.length / t * 1000)} fps · ms ${f(q(s, 0.5))} / p95 ${f(q(s, 0.95))} / max ${f(s.at(-1))} · >33: ${s.filter(v => v > 35).length} >50: ${s.filter(v => v > 52).length} (${(t / 1000).toFixed(0)} s)\nscript ${f(script.all ?? 0)} max ${f(worst)} = sim ${f(script.sim ?? 0)} horde ${f(script.horde ?? 0)} units ${f(script.actors ?? 0)} hud ${f(script.hud ?? 0)} draw ${f(script.draw ?? 0)}\n${g.tier} ×${g.scale} aa${g.samples} ${g.size} · ${g.calls} calls ${(g.tris / 1000).toFixed(0)}k tris${g.worker ? ' · worker' : ''}${g.steps.length ? '\n' + g.steps.join(' > ') : ''}`;
  }
  /** Everything on the panel plus the machine, as plain text. */
  function report() {
    const g = get(); let gpu = ''; try { const gl = document.createElement('canvas').getContext('webgl2'), e = gl.getExtension('WEBGL_debug_renderer_info'); gpu = gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER); gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* not told */ }
    return ['THE NINTH DAY', location.search, text(), `window ${innerWidth}x${innerHeight} @${devicePixelRatio} screen ${screen.width}x${screen.height}`, `load ${JSON.stringify(g.load)}`, `cores ${navigator.hardwareConcurrency ?? '?'} touch ${navigator.maxTouchPoints} gpu ${gpu}`, navigator.userAgent].join('\n');
  }
  // Over plain http in the home network a page has no clipboard interface, so the old way has to do; failing that, the text is put up to be copied by hand.
  btn.addEventListener('click', async () => {
    const s = report(); let ok = false; try { await navigator.clipboard.writeText(s); ok = true; } catch { /* below */ }
    if (!ok) { const a = document.createElement('textarea'); a.value = s; a.readOnly = true; a.style = 'position:fixed;inset:12% 12% auto 12%;height:46%;z-index:30;font:14px monospace;user-select:text;-webkit-user-select:text'; document.body.append(a); a.focus(); a.setSelectionRange(0, s.length); try { ok = document.execCommand('copy'); } catch { /* stays up */ } if (ok) a.remove(); else a.addEventListener('blur', () => a.remove()); }
    if (ok) { btn.textContent = T.copied; clearTimeout(told); told = setTimeout(() => { btn.textContent = T.copy; }, 1500); }
  });
  return ms => {
    if (ms < 1000) { gaps.push(ms); if (gaps.length > 600) gaps.shift(); } const { cost } = get(); for (const k of KEYS) sum[k] += cost[k]; worstNow = Math.max(worstNow, cost.all);
    if (++n % 30 === 0) { for (const k of KEYS) { script[k] = sum[k] / 30; sum[k] = 0; } worst = worstNow; worstNow = 0; pre.textContent = text(); }
  };
}
