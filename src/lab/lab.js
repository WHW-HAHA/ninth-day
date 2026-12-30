// Panel of the test ground (docs/play/lab.html). Loaded before the game: it fixes the address, then waits for the match and takes it over (ground.js).
import '../game/city.js';                                               // first: says which map the page is about
import { createGround, DEFAULTS } from './ground.js';
import { ITEMS } from './items.js';
import { createRange } from './range.js';
import { HUE, badge } from '../game/ui-frame.js';

const Q = new URLSearchParams(location.search), load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } };
const set = { ...DEFAULTS, ...load('ls.lab.set', {}) }, marks = load('ls.lab.marks', {});
if (Q.get('go') !== '1') { Q.set('go', '1'); Q.set('kind', 'wick'); Q.set('slot', '3'); Q.set('seed', '3'); Q.set('time', Q.get('time') ?? load('ls.lab.time', 'night')); Q.set('city', Q.get('city') ?? load('ls.lab.city', 'block8')); location.search = Q.toString(); } else {
  window.LastStreetNet = null; window.LastStreetLesson = false;                                           // always a match of my own, also when the page comes from a server
  const wait = setInterval(() => { if (window.__ready) { clearInterval(wait); start(); } }, 100);
}

const CSS = `body.lab #night{display:none!important}body.lab #hud{right:21em}body.lab.shy #hud{right:0}
#lab{position:fixed;inset:0 0 0 auto;width:21em;z-index:15;font:clamp(12px,1.3vmin + 4px,16px)/1.4 var(--sans);color:var(--ink);background:rgb(4 6 8/.95);border-left:1px solid var(--rule);overflow:auto;padding:.9em 1.1em 2em;user-select:none;touch-action:pan-y;cursor:default}
#lab *{box-sizing:border-box}body.shy #lab{display:none}body:not(.shy) #labt{display:none}#labt{all:unset;position:fixed;right:0;bottom:1em;z-index:16;cursor:pointer;background:var(--amber);color:var(--bg);font:600 13px var(--sans);padding:.7em .9em}
#lab button{all:unset;cursor:pointer;box-sizing:border-box;text-align:center;padding:.45em .5em;color:var(--dim);background:rgb(233 226 208/.07);min-height:2.3em}#lab button:hover{color:var(--ink);background:rgb(233 226 208/.14)}#lab button.on{color:var(--bg);background:var(--amber);font-weight:600}#lab button:focus-visible{outline:2px solid var(--ink)}#lab button[disabled]{opacity:.4;cursor:default}
#lab .tabs{display:grid;grid-template-columns:1fr 1.3fr .7fr auto;gap:2px;margin-bottom:1em}#lab .seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:2px}#lab .hue{display:inline-block;width:.85em;height:.85em;margin-right:.45em;vertical-align:-.06em}#lab h3{font-size:.84em;font-weight:500;letter-spacing:.06em;color:var(--dim);margin:1.15em 0 .4em;display:flex;justify-content:space-between;align-items:baseline}#lab h3 b{color:var(--amber);font:700 1.3em/1 var(--cond);letter-spacing:.01em}
#lab input[type=range]{width:100%;height:1.9em;margin:0;accent-color:#ffb25a;cursor:pointer}#lab .sub{padding-left:.8em;border-left:1px solid var(--rule)}#lab .sub h3{margin:.5em 0 0}#lab .ck{display:grid;grid-template-columns:1fr 1fr;gap:2px}
#lab .rd{display:grid;grid-template-columns:1fr 1fr;gap:.35em 1em;margin:.3em 0 0;font-size:.92em}#lab .rd span{color:var(--dim)}#lab .rd b{float:right;font:500 1.15em/1.2 var(--cond);color:var(--ink)}
#lab .it{padding:.8em 0;border-top:1px solid var(--rule)}#lab .it.off{opacity:.5}#lab .it p{margin:.2em 0 .5em;color:var(--dim);font-size:.92em}#lab .it .t{display:flex;justify-content:space-between;gap:.6em;font-weight:600}#lab .it .t i{font-style:normal;font-weight:400;font-size:.85em;white-space:nowrap;color:var(--dim)}#lab .it .t i.y{color:var(--amber)}#lab .it .t i.n{color:var(--red)}
#lab textarea{width:100%;font:inherit;color:var(--ink);background:rgb(4 6 8/.6);border:1px solid var(--rule);border-radius:0;padding:.4em;margin-top:.4em;resize:vertical;min-height:3.4em;user-select:text}#lab .note{color:var(--dim);font-size:.88em;margin:.5em 0 0}`;
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

function start() {
  const g = window.__lab = createGround(set), body = document.body, panel = el('div', { id: 'lab' }), paint = [], keep = () => { if (!range.on) save('ls.lab.set', set); for (const f of paint) f(); }; g.set = set; g.keep = keep; const range = g.range = createRange(g, set);      // C-317; what it sets is not remembered
  document.head.append(el('style', { textContent: CSS })); new MutationObserver(() => { if (!body.classList.contains('lab')) body.classList.add('lab'); }).observe(body, { attributes: true, attributeFilter: ['class'] }); body.classList.add('lab');
  for (const t of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'wheel', 'click', 'contextmenu', 'keydown', 'keyup', 'touchstart', 'touchend']) panel.addEventListener(t, e => { if (!(t === 'keyup' && e.target.tagName !== 'TEXTAREA')) e.stopPropagation(); });   // what happens on the panel is not for the unit
  const btn = (text, fn, on) => { const b = el('button', { type: 'button' }, ...[text].flat()); b.onclick = () => { fn(); b.blur(); keep(); }; if (on) paint.push(() => { const v = on(); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); }); return b; };
  const seg = (list, get, put) => el('div', { className: 'seg' }, ...list.map(([k, t]) => btn(t, () => put(k), () => get() === k)));
  const slide = (name, lo, hi, step, get, put, show) => { const v = el('b'), r = el('input', { type: 'range', min: lo, max: hi, step }); r.setAttribute('aria-label', name); r.oninput = () => { put(+r.value); keep(); }; r.onchange = () => r.blur(); paint.push(() => { r.value = get(); v.textContent = show(get()); }); return [el('h3', {}, name, v), r]; };
  const flip = (k, t, after) => btn(t, () => { set[k] = !set[k]; after?.(); }, () => set[k]), x = v => v.toFixed(v < 1 ? 2 : 1) + '×';

  /* ---- clock: normal speed is the game's own loop, everything else is stepped from here ---- */
  let rate = 1, last = 0; const clock = r => { rate = r; window.__hold(r !== 1); }; (function loop(now) { requestAnimationFrame(loop); const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; if (rate !== 1 && rate > 0 && dt > 0) window.__step(dt * rate); })(0);
  const town = ['shanghai', 'tokyo'].includes(Q.get('city')) ? Q.get('city') : 'block8', travel = c => { save('ls.lab.city', c); Q.set('city', c); location.search = Q.toString(); };
  const day = Q.get('time') === 'day', turn = t => { save('ls.lab.time', t); Q.set('time', t); location.search = Q.toString(); };

  const power = () => (set.tough === set.bite && set.bite === set.speed ? set.tough : Math.cbrt(set.tough * set.bite * set.speed)), troop = el('b'), rd = Object.fromEntries(['mates', 'rate', 'alive', 'near', 'hit', 'ms', 'hp'].map(k => [k, el('b')]));
  const far = k => { g.merit(); window.__sim().debug.state.support[k].ready = 0; window.__strikes.aim.press(k); };                      // C-094: paid for and ready at once; the place is picked on the street as in a match
  const setup = el('div', {},
    el('h3', {}, '城市'), seg([['block8', '第八街区'], ['shanghai', '上海'], ['tokyo', '东京']], () => town, k => { if (k !== town) travel(k); }),
    el('h3', {}, '兵种'), seg([['wick', '步兵'], ['anvil', '坦克'], ['rain', '火箭车'], ['owl', '直升机'], ['mule', '越野车'], ['herd', '步兵车']], () => g.kindNow, k => { set.kind = k; g.kind(k); const far = { wick: 45, anvil: 60, rain: 90, owl: 45, mule: 45, herd: 60 }[k]; if (far !== set.far) { set.far = far; g.clear(); g.fill(); } }),
    el('h3', {}, '军械体系'), seg([['cn', '亚洲联邦'], ['us', '美洲联邦'], ['ru', '欧洲联邦']].map(([k, name]) => [k, [el('i', { className: 'hue', style: `background:${HUE[k]}` }), name]]), () => set.arsenal, k => { set.arsenal = k; }), el('div', { style: 'height:2px' }), seg([['mixed', '队友三系混编'], ['same', '队友和我一样']], () => set.kin, k => { set.kin = k; }),
    ...slide('僵尸数量', 0, 6000, 50, () => set.n, v => { set.n = v; g.fill(); }, v => v + ' 只'),
    ...slide('僵尸强度', 0.5, 5, 0.1, power, v => { set.tough = set.bite = v; set.speed = Math.min(v, 2.5); set.speed = Math.max(0.5, set.speed); }, x),
    el('div', { className: 'sub' }, ...slide('耐打', 0.5, 5, 0.1, () => set.tough, v => { set.tough = v; }, x), ...slide('咬人', 0, 5, 0.1, () => set.bite, v => { set.bite = v; }, x), ...slide('速度', 0.5, 2.5, 0.1, () => set.speed, v => { set.speed = v; }, x), ...slide('奔跑的比例', 0, 1, 0.05, () => set.runners, v => { set.runners = v; g.clear(); g.fill(); }, v => Math.round(v * 100) + '%')),
    el('h3', {}, '从哪来'), seg([['front', '街口'], ['aim', '我瞄的方向'], ['round', '四面']], () => set.from, k => { set.from = k; g.clear(); g.fill(); }),
    ...slide('离我多远出现', 10, 120, 5, () => set.far, v => { set.far = v; g.clear(); g.fill(); }, v => v + ' 米'),
    el('div', { className: 'ck' }, flip('still', '站着不动当靶子'), flip('refill', '死了自动补'), btn('重新摆一批', () => { g.clear(); g.fill(); }), btn('清空', () => { set.n = 0; g.clear(); })),
    el('h3', {}, '加一只特殊的'), el('div', { className: 'seg' }, btn('巨汉', () => g.elite('brute')), btn('喷吐者', () => g.elite('spitter')), btn('Boss', () => g.elite('boss'))),
    el('div', { className: 'seg' }, btn('放一群犬', () => g.elite('dog')), btn('一只冲阵兽', () => g.elite('charger')), btn('一只攻城兽', () => g.elite('siege'))),
    el('h3', {}, '从远处叫来'), el('div', { className: 'seg' }, btn('呼叫战机', () => far('jets')), btn('呼叫舰炮', () => far('guns'))),
    el('h3', {}, '工事'), el('div', { className: 'seg' }, btn('让路口失守', () => g.breach()), btn('重封或架路障（6）', () => { g.merit(); window.__works.press(); })),
    el('h3', {}, '我自己'), el('div', { className: 'ck' }, flip('god', '无敌'), flip('ammo', '无限弹药'), flip('cd', '技能无冷却'), flip('safe', '灯和路障不坏'), btn('战功加满', () => g.merit()), btn('战功清零', () => g.merit(0)), btn('受伤，剩一半血', () => g.wound(0.5)), btn('重伤，剩两成血', () => g.wound(0.2))),
    el('h3', {}, 'AI 小队', troop), el('div', { className: 'seg' }, ...[['wick', '＋步兵'], ['anvil', '＋坦克'], ['rain', '＋火箭车'], ['owl', '＋直升机'], ['mule', '＋越野车'], ['herd', '＋步兵车']].map(([k, t]) => btn(t, () => { if (set.mates.length < 29) { set.mates = [...set.mates, k]; g.call(k); } }))),
    el('div', { style: 'height:2px' }), seg([['follow', '跟着我'], ['stay', '守在原地']], () => set.order, k => { set.order = k; g.hold(); }), el('div', { style: 'height:2px' }), el('div', { className: 'seg' }, btn('撤走一队', () => { if (set.mates.length) { set.mates = set.mates.slice(0, -1); g.dismiss(1); } }), btn('全部撤走', () => { set.mates = []; g.dismiss(); })),
    el('h3', {}, '场地'), seg([['road', '大路'], ['side', '暗的小街'], ['tall', '高楼旁'], ['house', '一栋楼前'], ['tower', '中枢'], ['depot', '补给点']], () => '', k => g.go(k)), el('div', { style: 'height:2px' }), seg([['open', '路障打开'], ['shut', '路障关上'], ['fallen', '失守，可重封']], () => set.gate, k => { if (k === 'fallen') g.breach(); else set.gate = k; }), el('div', { style: 'height:2px' }), seg([['night', '夜战'], ['day', '白昼']], () => (day ? 'day' : 'night'), t => { if ((t === 'day') !== day) turn(t); }), el('div', { style: 'height:2px' }), seg([[false, '街灯亮着'], [true, '街灯全灭']], () => set.dark, k => { set.dark = k; }), el('div', { style: 'height:2px' }), seg([[true, '楼会塌'], [false, '楼不会塌']], () => set.ruins, k => { set.ruins = k; g.ruins(); }), el('div', { style: 'height:2px' }), flip('seen', '显示看得见的范围', () => window.__sight.show(set.seen)),
    el('h3', {}, '挡住小队的楼'), seg([[true, '变成淡玻璃'], [false, '不变']], () => window.__see().on, v => { window.__see().on = v; }), el('h3', {}, '时间'), seg([[0, '暂停'], [0.1, '1/10'], [0.3, '1/3'], [1, '正常']], () => rate, clock), el('div', { style: 'height:2px' }), btn('走一帧', () => { clock(0); window.__step(1 / 30); }),
    el('h3', {}, '读数'), el('div', { className: 'rd' }, ...[['rate', '我每秒击杀'], ['mates', '队友每秒击杀'], ['alive', '场上丧尸'], ['near', '最近的丧尸'], ['hit', '打中的平均距离'], ['ms', '每帧耗时'], ['hp', '我的血量']].map(([k, t]) => el('span', {}, t, rd[k]))),
    el('p', { className: 'note', textContent: '强度只影响子弹、咬人和速度。炮弹和火箭范围内的仍然全死，这是游戏规则。' }));

  paint.push(() => { const m = document.getElementById('um'); if (m) badge(m, HUE[set.arsenal]); for (const i of document.querySelectorAll('#calls img')) { const s = i.src.replace(/-(cn|us|ru)-/, `-${set.arsenal}-`); if (s !== i.src) i.src = s; } });      // the block of colour on the unit panel and the pictures on the three cards follow
  paint.push(() => { troop.textContent = set.mates.length ? set.mates.length + ' 队' : '没有'; });

  /* ---- verdicts ---- */
  const key = i => `${i.id}/${i.v}`, scene = s => { const { spot, foe, low, merit, wound, ...o } = s; Object.assign(set, DEFAULTS, { arsenal: set.arsenal, kin: set.kin }, o); g.kind(set.kind); window.__sight.show(set.seen); g.go(spot ?? 'road'); g.recall(); if (foe) g.elite(foe); if (low) g.p.ammo = Math.ceil(g.p.ammo * 0.3); g.merit(merit ?? 0); if (set.gate === 'fallen') g.breach(); if (wound) g.wound(wound); };
  const row = i => {
    const st = el('i'), note = el('textarea', { placeholder: '哪里不对？写一句就行' }), mark = v => { const m = marks[key(i)] ??= {}; m.v = m.v === v ? '' : v; save('ls.lab.marks', marks); }, now = () => marks[key(i)]?.v ?? '';
    note.value = marks[key(i)]?.note ?? ''; note.oninput = () => { (marks[key(i)] ??= {}).note = note.value; save('ls.lab.marks', marks); }; paint.push(() => { const v = now(); st.className = v === 'ok' ? 'y' : v === 'no' ? 'n' : ''; st.textContent = !i.ready ? '还在做' : v === 'ok' ? '通过' : v === 'no' ? '不行' : '待测'; note.hidden = v !== 'no'; });
    const e = el('div', { className: 'it' + (i.ready ? '' : ' off') }, el('div', { className: 't' }, i.title, st), el('p', { textContent: i.look })); if (i.ready) e.append(el('div', { className: 'seg' }, btn('摆好场景', () => scene(i.scene)), btn('通过', () => mark('ok'), () => now() === 'ok'), btn('不行', () => mark('no'), () => now() === 'no')), note); return e;
  };
  const report = () => ITEMS.filter(i => i.ready).map(i => { const m = marks[key(i)]; return `${i.id} ${i.title}：${m?.v === 'ok' ? '通过' : m?.v === 'no' ? '不行' + (m.note ? '，' + m.note : '') : '没测'}`; }).join('\n');
  const out = el('textarea', { readOnly: true, hidden: true, rows: 8 }), copy = el('button', { type: 'button', textContent: '复制结果，发给 Claude' }); copy.onclick = async () => { const t = '测试空间结果\n' + report(); out.value = t; try { await navigator.clipboard.writeText(t); copy.textContent = '已复制，粘贴到对话里'; } catch { out.hidden = false; out.select(); copy.textContent = '请手动复制下面的文字'; } setTimeout(() => { copy.textContent = '复制结果，发给 Claude'; }, 4000); };
  const list = el('div', {}, el('p', { className: 'note', style: 'margin:0 0 .8em', textContent: '点「摆好场景」再试。标了「通过」的才会放进正式游戏。' }), ...[...ITEMS].sort((a, b) => b.ready - a.ready).map(row), copy, out); copy.style.cssText = 'width:100%;margin-top:1em'; g.report = report;

  const field = range.page({ el, btn, seg, slide, KINDS: [['wick', '步兵'], ['anvil', '坦克'], ['rain', '火箭车'], ['owl', '直升机'], ['mule', '越野车'], ['herd', '步兵车']], FEDS: [['cn', '亚洲联邦'], ['us', '美洲联邦'], ['ru', '欧洲联邦']] });
  let tab = 'setup'; panel.append(el('div', { className: 'tabs' }, btn('调场地', () => { range.leave(); tab = 'setup'; }, () => tab === 'setup'), btn(`待测功能 ${ITEMS.filter(i => i.ready).length}`, () => { range.leave(); tab = 'list'; }, () => tab === 'list'), btn('靶场', () => { if (!range.on) range.setup(); tab = 'range'; }, () => tab === 'range'), btn('收起', () => hide(true))), setup, list, field); paint.push(() => { field.hidden = tab !== 'range'; setup.hidden = tab !== 'setup'; list.hidden = tab !== 'list'; });
  const shy = el('button', { id: 'labt', type: 'button' }), hide = v => { body.classList.toggle('shy', v); }; shy.textContent = '打开面板'; for (const t of ['pointerdown', 'mousedown', 'touchstart']) shy.addEventListener(t, e => e.stopPropagation()); shy.onclick = () => { hide(false); shy.blur(); }; hide(false); body.append(panel, shy);
  let ms = 0; setInterval(() => { const s = g.stats, f = n => Math.round(n).toLocaleString('en-US'); ms = window.__cost().all; rd.rate.textContent = s.rate.toFixed(1); rd.mates.textContent = s.mates.toFixed(1); rd.alive.textContent = f(s.alive); rd.near.textContent = s.near < 1e3 ? s.near.toFixed(0) + ' 米' : '—'; rd.hit.textContent = s.hit ? s.hit.toFixed(0) + ' 米' : '—'; rd.ms.textContent = ms.toFixed(1) + ' ms'; rd.hp.textContent = `${Math.ceil(g.p.hp)}/${Math.round(g.p.maxHp)}`; if (g.kindNow !== start.k) { start.k = g.kindNow; for (const p of paint) p(); } }, 250);
  if (set.seen) window.__sight.show(true); if (range.open()) tab = 'range'; range.onchange = () => { for (const f of paint) f(); }; keep(); g.ready = true;
}
