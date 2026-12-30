// docs/art/sounds.html: the listening page. Also the bench of tools/audio-check.mjs, through window.__audio.
import { EVERY as SOUNDS, PLACES, MIX } from './bank.js';
import { takes, effort } from './synth.js';
import { createMixer, heard } from './mixer.js';
import { createDirector } from './director.js';
import { measure, spectra, drawWave, drawSpectrum } from './measure.js';
import '../../docs/play/assets/recordings.js';                            // carried in this page's own script; the game fetches it
import { clip, unpack } from './samples.js';
import { standIn } from './stand-ins.js';
import { battle, crowd } from './battle.js';
import { perform } from './offline.js';

const $ = id => document.getElementById(id), el = (tag, cls, text, at) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; at?.append(e); return e; };
const bank = new Map(), WEAPON = '己方武器'; let ac = null, mix, dir, far = 0, timers = [];
window.__audio = { SOUNDS, MIX, bank, takes, PLACES, perform, battle, crowd, measure, spectra, unpack, clip, SETS: Object.keys(globalThis.LSPACK.recordings.data), CLIPS: Object.keys(globalThis.LSPACK.recordings.clips), standIn, drawWave, drawSpectrum, heard, ready: false };

function awake() { const C = window.AudioContext || window.webkitAudioContext; if (!ac) { ac = new C(); fresh(); } if (ac.state !== 'running') ac.resume(); }
const loud = () => Math.pow(+$('vol').value, 2);
function fresh(pad) { mix?.close(); mix = createMixer(ac, bank, { volume: loud(), pad }); dir = createDirector(mix, bank); }
const later = (s, f) => timers.push(setTimeout(f, s * 1000));
function silence(pad) { timers.forEach(clearTimeout); timers = []; document.querySelectorAll('.play.go').forEach(b => { b.classList.remove('go'); b.textContent = '播放'; }); if (ac) fresh(pad); }
const run = script => { for (const [t, name, a] of script) later(t, () => dir[name](...a)); };

/** Plays one sound the way the game would use it, from the chosen distance. */
function demo(p) {
  const near = !far, o = p.demo ?? {};
  if (p.loop) { const h = near ? { g: 1, fc: 14000 } : heard(far, p.carry), T = p.length > 4 ? 6 : 3; mix.loop('demo', p.id, { cls: near ? 'self' : 'blast', g: h.g, fc: h.fc, filter: true, up: 0.15 }); later(T, () => mix.endLoop('demo', 0.4)); return T + 0.5; }
  const every = o.every ?? 1, n = o.repeat ?? 1; if (p.pattern) { [1, 2, 3, 4].forEach((k, i) => later(i * 0.8, () => mix.play(p.id, { notes: p.pattern[k], d: far, cls: near ? 'self' : 'blast' }))); return 3.6; }
  for (let i = 0; i < n; i++) later(i * every, () => (p.group === WEAPON ? dir.shot(p.id, far, near) : mix.play(p.id, { cls: near ? 'self' : 'blast', d: far, rate: 1 + i * (o.rise ?? 0) }))); return (n - 1) * every + Math.max(p.length, p.burst ? p.burst.n * p.burst.gap : 0) + 0.3;
}
const ride = (kind, w, gap) => { const E = []; for (let t = 0; t < 10; t += 0.05) E.push([t, 'engine', [kind, t < 1.5 ? 0 : t < 7.5 ? Math.min(1, (t - 1.5) / 1.5) : Math.max(0, 1 - (t - 7.5))]]); if (w) for (let t = 3; t < 7; t += gap) E.push([t, 'shot', [w, 0, true, 0]]); E.push([10, 'engine', [null, 0]]); return E.sort((a, b) => a[0] - b[0]); };
const RIDES = { anvil: ride('anvil', 'cannon', 5), rain: ride('rain', 'rocket', 8), mule: ride('mule', 'hmg', 0.3), herd: ride('herd', 'chain', 0.4), owl: ride('owl', 'gun', 0.3) };
const PASS = Array.from({ length: 100 }, (_, i) => { const x = (i / 10 - 5) * 12; return [i / 10, 'fleet', [[{ id: 1, kind: 'herd', v: 1, d: Math.hypot(x, 10), pan: Math.max(-1, Math.min(1, x / 40)) }, { id: 2, kind: 'owl', v: 1, d: Math.hypot(x * 1.6 + 20, 38), pan: Math.max(-1, Math.min(1, x / 30)) }]]]; }).concat([[10, 'fleet', [[]]]]);
const quietCity = (id, day) => [[0, 'weather', [day ? 'wind' : 'rain', true, 1]], [0, 'place', [id, day, true, 1]], ...Array.from({ length: 17 }, (_, i) => [i, 'hordeBed', [0]]), [17, 'weather', ['rain', false, 0.8]], [17, 'place', [null, day, false, 0.8]]].sort((a, b) => a[0] - b[0]);
Object.assign(window.__audio, { SCRIPTS: { RIDES, PASS, quietCity } });
const SCENES = [
  { id: 'battle', name: '30 人混战十秒', note: '你开一辆铁砧，旁边三个队友，远处还有两圈人在打，尸群越来越近；中间路障塌一次，最后 Boss 登场。听整体糊不糊、自己的炮突不突出、吵不吵。', time: 12, go: () => run(battle(10)) },
  { id: 'battle_wick', name: '30 人混战十秒（你是步兵班）', note: '同样的战场，换成你带着三人小队开枪。听自己的枪声在炮声里还清不清楚。', time: 12, go: () => run(battle(10, 7, 'wick')) },
  { id: 'battle_pad', name: '30 人混战十秒（平板省电版）', note: '同一段，同时发出的声音更少。听和上面一条差多少。', time: 12, go: () => { fresh(true); run(battle(10)); } },
  { id: 'gatling', name: '加特林：完整一轮', note: '转起来、扫射四秒、停转，下面有弹壳声。', time: 5, go: () => { dir.gatling(true, far, !far); later(4.3, () => dir.gatling(false, far, !far)); } },
  { id: 'tank', name: '铁砧：开炮到入膛', note: '开炮，远处炸开，三秒后炮弹入膛，再开一炮。', time: 7, go: () => run([[0, 'shot', ['cannon', far, !far]], [0.15, 'blast', ['m', far + 90]], [3.1, 'reload', ['anvil']], [4, 'shot', ['cannon', far, !far]], [4.15, 'blast', ['m', far + 90]]]) },
  { id: 'rockets', name: '连枷：一轮四枚，落在身边', note: '发射、下坠的哨音、连续四声大爆炸。', time: 6, go: () => run([0, 1, 2, 3].flatMap(k => [[k * 0.2, 'shot', ['rocket', far, !far]], [1.6 + k * 0.2, 'incoming', [18 + far, k * 0.3 - 0.4]], [2.25 + k * 0.2, 'blast', ['l', 18 + far, k * 0.3 - 0.4]]])) },
  ...[['anvil', '铁砧（坦克）'], ['rain', '连枷（火箭车）'], ['mule', '驮马（轻型车）'], ['herd', '牧犬（步兵战车）'], ['owl', '游隼（直升机）']].map(([k, name]) => ({ id: k, name: `${name}：停着、起步、跑、停下`, note: '真实录音。停着一秒半，一秒半里加到全速，中间开火，最后停下。听起步的时候两段接得顺不顺，停着时有没有嗡嗡声。', time: 11, go: () => run(RIDES[k]) })),
  { id: 'pass', name: '别人的车和直升机从旁边过去', note: '一辆牧犬从左到右开过，一架游隼在后面飞过。应该比自己的车小、闷。', time: 11, go: () => run(PASS) },
  ...Object.entries({ shanghai: '上海', tokyo: '东京', block8: '第八街区' }).flatMap(([id, name]) => [[false, '夜里'], [true, '白天']].map(([day, when]) => ({ id: `city_${id}_${day ? 'day' : 'night'}`, name: `${name}，${when}，没有人打仗`, note: '天气、这座城自己的底噪、远处的一声，和游戏里一样响。听有没有一直不断的嗡嗡声。', time: 18, go: () => run(quietCity(id, day)) }))),
  { id: 'squad', name: '三人小队连射、换弹', note: '四秒步枪，然后咔哒换弹。', time: 6, go: () => { for (let i = 0; i < 8; i++) later(i * 0.5, () => dir.shot('rifle', far, !far)); later(4.2, () => dir.reload('wick')); } },
];

/* ---------- rows ---------- */
const votes = {}; function tell() { const of = k => Object.entries(votes).filter(v => v[1] === k).map(v => v[0]); const a = of('ok'), b = of('bad'); $('says').value = `不行的：${b.join('、') || '（还没有）'}\n可以的：${a.join('、') || '（还没有）'}\n哪里不行（太闷 / 太尖 / 太轻 / 太短 / 不像）：\n`; }
function row(box, o, act) {
  const r = el('div', 'row', undefined, box), b = el('button', 'play', '播放', r), t = el('div', '', undefined, r); el('b', '', o.name, t); el('p', '', o.note, t); const c = el('canvas', '', undefined, r), n = el('div', 'num', undefined, r), v = el('div', 'vote', undefined, r); c.width = 460; c.height = 92; c.setAttribute('role', 'img'); c.setAttribute('aria-label', o.name + '的波形');
  for (const [k, text] of [['ok', '可以'], ['bad', '不行']]) { const q = el('button', k, text, v); q.onclick = () => { const on = votes[o.name] !== k; v.querySelectorAll('.ok,.bad').forEach(x => x.classList.remove('on')); if (on) { votes[o.name] = k; q.classList.add('on'); } else delete votes[o.name]; tell(); }; }
  b.onclick = () => { const again = b.classList.contains('go'); awake(); silence(); if (again) return; b.classList.add('go'); b.textContent = '停'; const T = act(); later(T, () => { b.classList.remove('go'); b.textContent = '播放'; }); }; return { r, b, c, n, v };
}
function picture(w, buffer, m = measure(buffer)) { const g = w.c.getContext('2d'); g.clearRect(0, 0, 460, 92); g.fillStyle = '#2a3138'; g.fillRect(0, 45.5, 460, 1); drawWave(g, buffer, 0, 0, 460, 92, '#ffb25a'); w.n.replaceChildren(); for (const [k, v] of [['响度', m.lufs.toFixed(1)], ['时长', m.seconds.toFixed(2) + ' 秒']]) { const d = el('div', '', k + ' ', w.n); el('i', '', v, d); } }

/* ---------- sliders ---------- */
const WORD = { level: '音量', pitch: '每次音高随机', length: '总长（秒）', carry: '能传多远', drive: '饱满、压得狠', gain: '这一层多响', f0: '开始的音高', f1: '滑到的音高', f2: '再滑到', sweep: '滑多快（秒）', sweep2: '第二段滑多快', attack: '起得多慢（秒）', hold: '保持（秒）', decay: '多久消失（秒）', at: '晚多久开始（秒）', q: '集中程度', count: '颗粒数量', span: '撒多长（秒）', short: '颗粒最短', long: '颗粒最长', early: '集中在开头', rate: '每秒几下', n: '一次打几发', gap: '两发间隔（秒）', loose: '间隔随机', mix: '回声多少', time: '回声多长（秒）', low: '回声亮度', grit: '沙哑程度', wobble: '轻重不齐', uneven: '快慢不齐', rough: '嗓子粗糙', bend: '音调弯多少', harmonics: '泛音数量', fall: '泛音减弱', vary: '随机程度', lean: '重心位置' };
const WHOLE = new Set(['count', 'n', 'harmonics']);
function slider(box, o, k, changed) {
  const v0 = o[k]; if (typeof v0 !== 'number' || !WORD[k]) return; const log = ['f0', 'f1', 'f2', 'low'].includes(k), l = el('label', '', undefined, box); el('span', '', WORD[k], l); const i = el('input', '', undefined, l), out = el('output', '', undefined, l), show = () => { out.textContent = Math.abs(o[k]) >= 100 ? Math.round(o[k]) : +o[k].toFixed(o[k] < 0.01 ? 4 : 3); };
  i.type = 'range'; if (log) { i.min = Math.log(v0 / 4); i.max = Math.log(v0 * 4); i.step = 0.01; i.value = Math.log(v0); } else { i.min = 0; i.max = k === 'level' ? 1 : v0 ? v0 * 3 : 0.5; i.step = WHOLE.has(k) ? 1 : (i.max || 1) / 200; i.value = v0; if (WHOLE.has(k)) i.min = 1; } show();
  i.oninput = () => { o[k] = log ? Math.exp(+i.value) : +i.value; if (log) o[k] = Math.round(o[k]); show(); }; i.onchange = changed;
}
const text = p => { const line = o => JSON.stringify(o).replace(/":/g, '": ').replace(/,"/g, ', "').replace(/^\{/, '{ ').replace(/\}$/, ' }'), { layers, ...r } = p; return `{\n${Object.entries(r).map(([k, v]) => `  "${k}": ${typeof v === 'object' ? line(v) : JSON.stringify(v)}`).join(',\n')},\n  "layers": [\n${layers.map(l => '    ' + line(l)).join(',\n')}\n  ]\n}\n`; };
function tuner(p, w) {
  let box = null; const open = el('button', '', '调一调', w.v);
  const build = () => {
    const q = bank.get(p.id).p; box = el('div', 'tune', undefined, w.r); const changed = async () => { bank.set(p.id, { p: q, takes: await takes(q) }); picture(w, bank.get(p.id).takes[0]); ta.value = text(q); awake(); silence(); demo(q); };
    const whole = el('fieldset', '', undefined, box); el('legend', '', '整个声音', whole); for (const k of ['level', 'pitch', 'length', 'carry', 'drive']) if (!(k === 'length' && q.loop)) slider(whole, q, k, changed); for (const k of ['n', 'gap', 'loose']) if (q.burst) slider(whole, q.burst, k, changed); for (const k of ['mix', 'time', 'low']) if (q.tail) slider(whole, q.tail, k, changed);
    for (const l of q.layers) { const f = el('fieldset', '', undefined, box), h = el('label', '', undefined, el('legend', '', undefined, f)), c = el('input', '', undefined, h); c.type = 'checkbox'; c.checked = !l.off; el('span', '', l.name, h); c.onchange = () => { if (c.checked) delete l.off; else l.off = true; if (q.layers.every(x => x.off)) { delete l.off; c.checked = true; } changed(); }; for (const k of ['gain', 'f0', 'f1', 'f2', 'decay', 'attack', 'hold', 'at', 'sweep', 'sweep2', 'q', 'drive', 'count', 'span', 'short', 'long', 'early', 'rate', 'grit', 'wobble', 'uneven', 'rough', 'bend', 'harmonics', 'fall']) slider(f, l, k, changed); }
    const ta = document.createElement('textarea'); ta.readOnly = true; ta.value = text(q); ta.setAttribute('aria-label', '参数'); const acts = el('div', 'acts', undefined, box); el('button', '', '复制参数', acts).onclick = e => copy(ta, e.target); el('button', '', '存成文件', acts).onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ta.value], { type: 'application/json' })); a.download = `sound.${p.id}.json`; a.click(); };
    el('button', '', '恢复原样', acts).onclick = async () => { bank.set(p.id, { p: structuredClone(p), takes: await takes(p) }); picture(w, bank.get(p.id).takes[0]); box.remove(); build(); }; el('p', 'dim', `存下来的文件替换掉 assets/params/sound.${p.id}.json，重新打包后游戏里就是新的声音。也可以把参数直接发给我。`, box); box.append(ta);
  };
  open.onclick = () => { if (box) { box.remove(); box = null; open.classList.remove('on'); } else { build(); open.classList.add('on'); } };
}
async function copy(t, b) { try { await navigator.clipboard.writeText(t.value); } catch { t.select(); document.execCommand('copy'); } const s = b.textContent; b.textContent = '已复制'; setTimeout(() => { b.textContent = s; }, 1200); }

/* ---------- start ---------- */
[['近处', 0], ['100 米', 100], ['300 米', 300]].forEach(([name, d]) => { const b = el('button', d === far ? 'on' : '', name, $('far')); b.onclick = () => { far = d; $('far').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }; });
$('vol').oninput = () => mix?.volume(loud()); $('stop').onclick = () => silence(); $('copy').onclick = e => copy($('says'), e.target); tell();
(async () => {
  const list = $('list'), scenes = el('section', '', undefined, list); el('h2', '', '合起来听', scenes); const top = SCENES.map(s => [s, row(scenes, s, () => { s.go(); return s.time; })]), rows = new Map();
  for (const g of new Set(SOUNDS.map(s => s.group))) { const box = el('section', '', undefined, list); el('h2', '', g, box); for (const p of SOUNDS.filter(s => s.group === g)) { const w = row(box, p, () => demo(bank.get(p.id).p)); rows.set(p.id, w); tuner(p, w); } }
  if (!(window.OfflineAudioContext || window.webkitOfflineAudioContext)) { $('wait').textContent = '这个浏览器不支持合成声音，请换 Chrome、Edge 或 Safari 打开。'; return; }
  let k = 0, most = 0; const t0 = performance.now(), cost = {}, own = {}, piece = {}; for (const p of SOUNDS) { const t = performance.now(), e0 = effort.script, q = structuredClone(p); effort.longest = 0; const tk = await takes(q); cost[p.id] = performance.now() - t; own[p.id] = effort.script - e0; piece[p.id] = effort.longest; most = Math.max(most, effort.longest); bank.set(p.id, { p: q, takes: tk }); picture(rows.get(p.id), tk[0]); $('wait').textContent = `正在准备声音… ${++k}/${SOUNDS.length}`; }
  window.__audio.bakeMs = performance.now() - t0; window.__audio.cost = cost; window.__audio.effort = { ...effort, longest: most, own, piece }; window.__audio.piece = async id => { effort.longest = 0; await takes(structuredClone(bank.get(id).p)); return effort.longest; }; const film = async (id, script, T, pad) => { const { buffer } = await perform(bank, script, T, { pad }); picture(top.find(x => x[0].id === id)[1], buffer); }; await film('battle', battle(10), 11.5, false); await film('battle_wick', battle(10, 7, 'wick'), 11.5, false); await film('battle_pad', battle(10), 11.5, true);
  await film('gatling', [[0, 'gatling', [true, 0, true]], [4.3, 'gatling', [false, 0, true]]], 5.2); await film('tank', [[0, 'shot', ['cannon', 0, true]], [0.15, 'blast', ['m', 90]], [3.1, 'reload', ['anvil']], [4, 'shot', ['cannon', 0, true]], [4.15, 'blast', ['m', 90]]], 6.4); await film('rockets', [0, 1, 2, 3].flatMap(i => [[i * 0.2, 'shot', ['rocket', 0, true]], [1.6 + i * 0.2, 'incoming', [18, 0]], [2.25 + i * 0.2, 'blast', ['l', 18, 0]]]).sort((a, b) => a[0] - b[0]), 5.6); for (const [k, s] of Object.entries(RIDES)) await film(k, s, 10.5); await film('pass', PASS, 10.5); for (const c of Object.keys(PLACES)) for (const day of [false, true]) await film(`city_${c}_${day ? 'day' : 'night'}`, quietCity(c, day), 18); await film('squad', [...Array.from({ length: 8 }, (_, i) => [i * 0.5, 'shot', ['rifle', 0, true]]), [4.2, 'reload', ['wick']]], 5.4);
  $('wait').textContent = ''; window.__audio.ready = true;
})();
