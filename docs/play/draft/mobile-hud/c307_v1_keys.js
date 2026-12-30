// C-307 小样（v1）：甲、乙两个方案共用的少量脚本。只多出两个键：「呼叫」(#c7call) 和「菜单」(#c7menu)，其余全是样式（c307_v1_a.css / c307_v1_b.css）。
// 用法：把本文件和一份样式注入对局页面，再给 <html> 加 class：c307a（甲）或 c307b（乙）；c7open = 呼叫打开，c7menu = 菜单打开。
// 接进游戏时：键的内容归 src/game/callin.js（战功、能叫几样）和 src/game/ui-frame.js（标记），尺寸变量归 hud.js 的 measure()；这里每帧量矩形只是小样的写法，不要照搬。
(() => { const $ = id => document.getElementById(id), hud = $('hud'), R = document.documentElement, EN = /(^|[?&])lang=en/.test(location.search) || R.lang === 'en';
  const call = document.createElement('div'); call.id = 'c7call'; call.setAttribute('role', 'button'); call.innerHTML = `<b class="w">${EN ? 'CALL' : '呼叫'}</b><span class="m"></span><i class="n"></i><u><i></i></u>`;
  const menu = document.createElement('div'); menu.id = 'c7menu'; menu.setAttribute('role', 'button'); menu.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  hud.append(call, menu);
  const sync = window.__c7sync = () => { const n = document.querySelectorAll('#calls .c.can').length, t = document.querySelector('#merit .t'), b = t?.querySelector('b'), e = [...(t?.querySelectorAll('em') ?? [])];
    call.classList.toggle('can', n > 0); call.querySelector('.n').textContent = n || ''; call.querySelector('.m').innerHTML = (b?.outerHTML ?? '') + (n ? '' : e.map(x => x.outerHTML).join('')); call.querySelector('u i').style.transform = n ? 'scaleX(0)' : document.querySelector('#merit .ln i')?.style.transform ?? '';
    const a = $('ab')?.querySelector('svg')?.getBoundingClientRect(), m = $('map').getBoundingClientRect(), u = $('unit').querySelector('.bars').getBoundingClientRect();
    if (a && a.width) { R.style.setProperty('--c7hl', a.left + 'px'); R.style.setProperty('--c7ht', a.top - 50 + 'px'); R.style.setProperty('--c7hw', a.width + 'px'); } hud.style.setProperty('--c7mb', m.bottom + 'px'); hud.style.setProperty('--c7uw', u.width + 'px'); };
  let due = 0; const later = () => { due ||= requestAnimationFrame(() => { due = 0; sync(); }); };
  new MutationObserver(later).observe($('unit'), { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] }); new ResizeObserver(later).observe($('map')); new ResizeObserver(later).observe($('unit')); addEventListener('resize', later);
  const tog = (k, e) => { e.preventDefault(); e.stopPropagation(); const on = !R.classList.contains(k); R.classList.remove('c7open', 'c7menu'); R.classList.toggle(k, on); };
  call.addEventListener('pointerdown', e => tog('c7open', e)); menu.addEventListener('pointerdown', e => tog('c7menu', e));
  $('view')?.addEventListener('pointerdown', () => R.classList.remove('c7open', 'c7menu'), true); sync(); })();
