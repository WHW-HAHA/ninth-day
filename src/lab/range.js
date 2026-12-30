// The range one can see (C-317): one unit, one kind of enemy, a start button, and a film mode that leaves nothing on the picture but the street. The scene and the hand on the trigger are those of tools/range-test.mjs (range-rules.js).
// By address: lab.html?range=anvil.cn&foe=brute&n=3&far=60&film=1&cam=orbit&play=1 (range: kind.federation; foe: one of FOE; n: how many, walkers as drawn; far: metres; hand=1: I aim myself; cam: fixed, orbit, unit; dist, high, turn: metres, degrees up, degrees round;
// play=1: starts by itself after two seconds; time=day, city as everywhere). Keys while filming: Space or Enter start, R set up again, C next camera, Esc back to the panel.
import { DT } from '../shared/constants.js';
import { FED } from '../shared/federations.js';
import { RANGE, crowd, placeFoes, post, load, gunner, meter, dry } from './range-rules.js';
import { DRAWN } from './ground.js';

export const FOE = { horde: ['行尸', 300], runner: ['奔袭者', 300], brute: ['巨汉', 1], spitter: ['喷吐者', 1], dog: ['犬群', 1], charger: ['冲阵兽', 1], boss: ['Boss', 1], siege: ['攻城兽', 1] };
const MOST = { horde: 3000, runner: 3000 }, CAMS = ['fixed', 'orbit', 'unit'], TURN = 65, RAD = Math.PI / 180, CSS = `body.film>:not(#view):not(script):not(style){display:none!important}body.film,body.film *{cursor:none!important}`;

/** TURN: the camera stays south of the scene. The game never looks from the north, so the houses have no north walls. */
export function createRange(g, set) {
  const { S, p } = g, sim = window.__sim(), me = p.slot, parts = window.__sight.parts(), { rig, camera, scene } = parts.stage, body = document.body, Q = new URLSearchParams(location.search), num = (k, d, lo, hi) => { const v = Q.has(k) ? +Q.get(k) : NaN; return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
  const o = { kind: set.kind, fed: set.arsenal, foe: 'horde', n: 300, far: RANGE.post[set.kind], hand: false, cam: 'fixed', dist: 0, high: 38, turn: 12 }, wide = () => Math.min(220, 45 + o.far); o.dist = wide();      // wide: both ends of the street in the picture
  let on = false, film = false, state = 'off', keep = null, hand = null, M = null, pins = [], t = 0, all = 1, turned = 0, wait = 0, result = '', watch = () => {}; const eye = { x: 0, z: 0 };
  document.head.append(Object.assign(document.createElement('style'), { textContent: CSS }));

  /* ---- the rules: stand ready, go, stop the clock ---- */
  const crowded = () => o.foe === 'horde' || o.foe === 'runner', alive = () => S.state.foes.filter(f => pins.some(q => q.f === f) && f.hp > 0), left = () => (crowded() ? S.field.total() : alive().reduce((v, f) => v + f.hp, 0)) / all;
  /** Everything as it was before the first shot: a fresh unit with a full load, the enemy in the gate, nobody moves until go(). */
  function setup() {
    if (!on) { keep = structuredClone(set); on = true; } Object.assign(set, { kind: o.kind, arsenal: o.fed, n: 0, refill: false, god: true, ammo: false, cd: false, safe: true, dark: false, gate: 'open', mates: [], tough: 1, bite: 1, speed: 1, still: true, from: 'front', far: 45 });
    g.dismiss(); g.clear(); p.arsenal = o.fed; if (p.down) p.down = false; S.refit(p, o.kind); g.kind(o.kind); post(S, p, o.kind, o.far); load(p); p.stamina = 1; pins = [];
    if (crowded()) { all = crowd(S, Math.round(o.n / DRAWN), 1); if (o.foe === 'runner') for (let c = 0; c < S.field.C; c++) { S.field.runners[c] += S.field.walkers[c]; S.field.walkers[c] = 0; } }
    else { const was = new Set(S.state.foes); for (let i = 0; i < o.n; i++) g.elite(o.foe); const list = S.state.foes.filter(f => !was.has(f)); placeFoes(list); pins = list.map(f => ({ f, x: f.x, z: f.z })); all = list.reduce((v, f) => v + f.hp, 0) || 1; }
    hand = gunner(S, p); M = meter(p); p.bot = !o.hand; t = 0; turned = 0; wait = 0; result = ''; state = 'ready'; eye.x = p.x; eye.z = p.z - o.far * 0.45; watch();
  }
  function go() { if (!on || state !== 'ready') setup(); set.still = false; S.priv[me].safe = 0; state = 'run'; watch(); }
  function leave() { if (!on) return; shoot(false); on = false; state = 'off'; p.bot = false; g.clear(); Object.assign(set, keep); g.kind(set.kind); g.go('road'); g.recall(); watch(); }
  const words = () => `${t.toFixed(1)} 秒，${Math.round(M.out.shots)} 发${M.out.belt ? `，机枪 ${M.out.belt} 发` : ''}${M.out.skill ? `，技能 ${M.out.skill} 次` : ''}`;
  const run = sim.step, think = S.bots.cmd; S.bots.cmd = q => (on && q === p ? hand.cmd() : think.call(S.bots, q));
  sim.step = () => {
    if (on && state === 'ready') S.priv[me].safe = 1; run(); if (!on) return;
    if (state === 'ready') { for (const { f, x, z } of pins) { f.x = x; f.z = z; f.state = 'walk'; } if (wait > 0 && (wait -= DT) <= 0) go(); return; }
    if (state !== 'run') return; t += DT; if (p.kind === o.kind) M.look(); const rest = left();
    if (rest <= (crowded() ? RANGE.left : 0)) { result = `打完：${words()}`; state = 'done'; watch(); } else if (p.kind !== o.kind || p.call || dry(S, p)) { result = `弹药打光，还剩 ${Math.round(rest * 100)}%：${words()}`; state = 'done'; watch(); }
  };

  /* ---- the camera: from outside, after the game has done with it. unit: the game's own ---- */
  const own = rig.update; rig.update = function (dt, x, z, snap) {
    if (!film || o.cam === 'unit') return own.call(this, dt, x, z, snap); own.call(this, dt, eye.x, eye.z, true); if (o.cam === 'orbit') turned += dt;
    const a = (o.turn + (o.cam === 'orbit' ? Math.sin(turned * 0.12) * 28 : 0)) * RAD, h = o.high * RAD, d = o.dist; camera.position.set(eye.x + Math.sin(a) * Math.cos(h) * d, Math.sin(h) * d, eye.z + Math.cos(a) * Math.cos(h) * d); camera.lookAt(eye.x, 1, eye.z);
    camera.near = Math.max(1, d * 0.1); camera.far = d + 700; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); this.d = d; this.radius = Math.max(this.radius, d * 0.9);
  };
  /** Rings under the units and lines on the ground are drawn in the picture itself; the page lies over it. */
  const drawn = () => scene.children.filter(m => m.isMesh && m.layers.mask === 2 && (m.renderOrder === 3 && m.material.uniforms?.uPx && m.geometry.isInstancedBufferGeometry || m.renderOrder === 4 && m.name === 'fx')); let hidden = [];
  function shoot(v) { if (v === film) return; film = v; body.classList.toggle('film', v); for (const m of hidden) m.visible = true; hidden = v ? drawn() : []; for (const m of hidden) m.visible = false; turned = 0; if (!v) rig.zoom = Math.min(rig.zmax, Math.max(rig.zmin, 1)); watch(); }
  addEventListener('keydown', e => { if (!film) return; const k = e.code; if (['Space', 'Enter', 'KeyR', 'KeyC', 'Escape'].includes(k)) { e.stopImmediatePropagation(); e.preventDefault(); if (e.repeat) return; } if (k === 'Space' || k === 'Enter') go(); else if (k === 'KeyR') setup(); else if (k === 'KeyC') { o.cam = CAMS[(CAMS.indexOf(o.cam) + 1) % 3]; turned = 0; } else if (k === 'Escape') shoot(false); }, true);

  /** From the address of the page; says whether it asked for the range at all. */
  function open() {
    const [kind, fed] = (Q.get('range') ?? '').split('.'); if (!RANGE.post[kind]) return false; o.kind = kind; if (['cn', 'us', 'ru'].includes(fed)) o.fed = fed; if (Object.hasOwn(FOE, Q.get('foe') ?? '')) o.foe = Q.get('foe');
    o.n = Math.round(num('n', FOE[o.foe][1], 1, MOST[o.foe] ?? 12)); o.far = num('far', RANGE.post[kind], 15, 140); o.hand = Q.get('hand') === '1'; if (CAMS.includes(Q.get('cam'))) o.cam = Q.get('cam'); o.dist = num('dist', wide(), 20, 220); o.high = num('high', o.high, 12, 80); o.turn = num('turn', o.turn, -TURN, TURN);
    setup(); if (Q.get('film') === '1') shoot(true); if (Q.get('play') === '1') wait = 2; return true;
  }

  /** The third page of the panel. tools: what lab.js builds its own with. */
  function page({ el, btn, seg, slide, KINDS, FEDS }) {
    const say = el('p', { className: 'note' }), again = () => { if (on) setup(); }; const box = el('div', {},
      el('p', { className: 'note', style: 'margin:0', textContent: '一件装备对一种敌人。摆好以后谁都不动，点「开始」才开打、计时。' }),
      el('h3', {}, '装备'), seg(KINDS, () => o.kind, k => { o.kind = k; o.far = RANGE.post[k]; o.dist = wide(); again(); }), el('div', { style: 'height:2px' }), seg(FEDS, () => o.fed, k => { o.fed = k; again(); }),
      el('h3', {}, '敌人'), ...[0, 4].map(i => el('div', { style: 'margin-bottom:2px' }, seg(Object.entries(FOE).slice(i, i + 4).map(([k, [name]]) => [k, name]), () => o.foe, k => { o.foe = k; o.n = FOE[k][1]; again(); }))),
      ...slide('来几只', 1, 12, 1, () => (crowded() ? Math.round(o.n / 250) : o.n), v => { o.n = crowded() ? v * 250 : v; again(); }, () => (o.foe === 'dog' ? o.n + ' 群' : o.n + ' 只')), ...slide('隔多远', 15, 140, 5, () => o.far, v => { o.far = v; o.dist = wide(); again(); }, v => v + ' 米'),
      el('h3', {}, '谁来瞄准'), seg([[false, '自动打（和命令行一样）'], [true, '我自己打']], () => o.hand, v => { o.hand = v; again(); }),
      el('div', { style: 'height:.9em' }), el('div', { className: 'seg' }, btn('开始', go), btn('重置', setup)), say,
      el('h3', {}, '录像的镜头'), seg([['fixed', '固定'], ['orbit', '慢慢绕'], ['unit', '跟着单位']], () => o.cam, k => { o.cam = k; }), ...slide('镜头多远', 20, 220, 5, () => o.dist, v => { o.dist = v; }, v => v + ' 米'), ...slide('镜头多高', 12, 80, 1, () => o.high, v => { o.high = v; }, v => v + '°'), ...slide('镜头方向', -TURN, TURN, 5, () => o.turn, v => { o.turn = v; }, v => v + '°'),
      el('div', { style: 'height:.6em' }), btn('录像模式：只留画面', () => { if (!on) setup(); shoot(true); }), el('p', { className: 'note', textContent: '录像时：空格开始，R 重置，C 换镜头，Esc 退出。' }), el('p', { className: 'note', textContent: `三家的数值现在${FED.live ? '开着' : '关着，三家打起来一样'}。` }));
    let line = ''; setInterval(() => { const s = !on ? '还没摆好，点「重置」。' : state === 'ready' ? '准备好了。' : state === 'run' ? `在打：${words()}，还剩 ${Math.round(left() * 100)}%` : result; if (s !== line) say.textContent = line = s; }, 200); return box;
  }
  return { o, open, setup, go, leave, shoot, page, get on() { return on; }, get film() { return film; }, get state() { return state; }, get result() { return result; }, get hidden() { return hidden.length; }, get left() { return left(); }, set onchange(f) { watch = f; } };
}
