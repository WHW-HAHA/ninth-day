// 长产线小样的页面（C-290）：画布、复位和加减、下面一条工位条。只给小样用，接进工厂页时换成那边的排版。
import { mount, T } from './line2.js';
// C-303 起工位表在零件文件里；c290_mock 里打好的那份留作素材，不再重打（line2_build.mjs 已停用）。
const q = new URLSearchParams(location.search), $ = s => document.querySelector(s), bar = $('#bar'), P = 10.8, on = []; let shown = -1;
const line = window.Line2 = mount($('#line'), { p: q.get('p'), t: q.get('t'), speed: q.get('speed'), keep: q.has('keep'), hold: q.has('hold'), long: q.has('long'), onDraw: () => { const s = Math.max(0, Math.min(ST.length - 1, Math.round(line2().look.x / P))); if (s !== shown) { on[shown]?.removeAttribute('aria-current'); shown = s; on[s]?.setAttribute('aria-current', 'true'); $('#now').textContent = `工位 ${String(s + 1).padStart(2, '0')}　${ST[s].name}`; } } });
function line2() { return window.Line2 ?? { look: { x: 0 } }; }
ST.forEach((s, i) => { const b = document.createElement('button'); b.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b><span>${s.name}</span>`; b.setAttribute('aria-label', `看工位 ${i + 1}：${s.name}`); if (i === line.mine) b.className = 'mine'; b.onclick = () => line.go(i * P + .8, Math.max(1, line.look.z)); bar.append(b); on.push(b); });
$('#mine').textContent = line.mine < 0 ? '' : `你的车在工位 ${String(line.mine + 1).padStart(2, '0')}`;
$('#reset').onclick = () => line.reset(); $('#in').onclick = () => line.by(1.6); $('#out').onclick = () => line.by(1 / 1.6);
$('#beat').textContent = `每格 ${T} 秒，一辆车走完 ${Math.floor(T * ST.length / 60)} 分 ${T * ST.length % 60} 秒`;
