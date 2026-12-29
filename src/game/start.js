// 开局怎么加载：开始界面先出来、能操作，其余一段一段在后面做，中间把主线程让给界面。main.js 的 boot() 只负责把这些按顺序串起来。
import * as THREE from 'three';
import { DAY } from './day.js';

/** 让界面有机会响应点击和重画。比 setTimeout 快：不会被浏览器强制等 4 毫秒。 */
const box = new MessageChannel(), wake = []; box.port1.onmessage = () => wake.shift()?.(); export const breathe = () => new Promise(r => { wake.push(r); box.port2.postMessage(0); });
/** 等一次真正的重画（页面在后台时浏览器不重画，所以最多等 60 毫秒）。 */
export const painted = () => new Promise(r => { const t = setTimeout(r, 60); requestAnimationFrame(() => { clearTimeout(t); breathe().then(r); }); });
/** 把生成器一段一段跑完，每段之间让一次。 */
export async function unroll(steps, each) { for (;;) { const r = steps.next(); if (r.done) return r.value; each?.(); await breathe(); } }

/* ---------- 选单位的头像：预先渲染好的图（node tools/art-sheet.mjs --faces 重做） ---------- */
export const face = (kind, arsenal) => `assets/face-${kind}-${arsenal}-${DAY ? 'day.webp' : 'night.jpg'}`;

/** 「进入」按钮从一开始就能点：没加载完时点了，就记下来，加载完自动进。返回 { step(0..1), ready() }；ready() 之后 go() 才真正执行。 */
export function enterButton(el, T, go) {
  let done = false, want = false, at = 0; const show = () => { el.style.setProperty('--p', `${Math.round(at * 100)}%`); el.textContent = want && !done ? `${T.loading} ${Math.round(at * 100)}%` : T.enter; };
  el.disabled = false; el.classList.add('wait'); show();
  return { get wanted() { return want; }, press() { if (done) return go(); want = true; show(); }, step(k) { at = Math.max(at, k); show(); }, ready() { done = true; at = 1; el.classList.remove('wait'); show(); if (want) go(); } };
}

/* ---------- 着色器：先全部交给驱动并行编译，自己接着干别的；都好了再画第一帧 ---------- */
/** draw()：照常画一帧（包括尸群、特效自己的离屏画面）。这一帧里所有「画」都换成「只编译」，所以编出来的正好是以后要用的那些。
 *  返回 ready()：全部编译好时为真；collect()：取回结果。 */
export function compileAll({ renderer, scene, camera, composer }, draw) {
  const parallel = !!renderer.getContext().getExtension('KHR_parallel_shader_compile'), before = new Set(renderer.info.programs), real = renderer.render, flag = renderer.shadowMap.needsUpdate, target = renderer.getRenderTarget();
  renderer.render = (s, c) => { const o = s.overrideMaterial, was = []; if (o) s.traverse(m => { if (m.isMesh) { was.push([m, m.material]); m.material = o; } }); renderer.compile(s, c); for (const [m, x] of was) m.material = x; };
  try { draw(); if (renderer.shadowMap.enabled) shadows(renderer, scene, camera, composer.renderTarget1); } finally { renderer.render = real; renderer.setRenderTarget(target); renderer.shadowMap.needsUpdate = flag; }
  const list = renderer.info.programs.filter(p => !before.has(p)); 
  return { count: list.length, ready: () => !parallel || list.every(p => p.isReady()), /** 逐个取回编译结果：放在第一次画之前做，画的时候就不用一个等一个。 */ async collect() { let t = performance.now(); for (const p of list) { p.getUniforms(); p.getAttributes(); if (performance.now() - t > 10) { await breathe(); t = performance.now(); } } } };
}
/** 投影用的着色器由 three 内部保管，这里用同样的条件先编一份，它要用时直接命中。 */
function shadows(renderer, scene, camera, target) {
  let on = false; scene.traverseVisible(o => { on ||= o.isDirectionalLight && o.castShadow; }); if (!on) return;
  const room = new THREE.Scene(), kinds = new Map(), side = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide };
  scene.traverse(o => { if (!o.isMesh || !o.castShadow || o.customDepthMaterial || !o.material.isMaterial) return; const m = o.material, s = m.shadowSide ?? side[m.side], k = [o.type, s, o.isInstancedMesh && !!o.instanceColor, o.receiveShadow, m.alphaTest].join(); if (!kinds.has(k)) kinds.set(k, [o, s, m]); });
  for (const [o, s, m] of kinds.values()) { const q = new THREE.MeshDepthMaterial({ side: s, alphaTest: m.alphaTest }); q.map = m.alphaTest > 0 ? m.map : null; const c = o.isSkinnedMesh ? new THREE.SkinnedMesh(o.geometry, q) : o.isInstancedMesh ? new THREE.InstancedMesh(o.geometry, q, 1) : new THREE.Mesh(o.geometry, q); c.receiveShadow = o.receiveShadow; if (o.instanceColor) c.instanceColor = o.instanceColor; if (o.isSkinnedMesh) c.bind(o.skeleton, o.bindMatrix); room.add(c); }
  renderer.setRenderTarget(target); renderer.compile(room, camera, scene);
}
export async function until(test, wait = 15000) { for (const t = performance.now(); !test() && performance.now() - t < wait;) await new Promise(r => setTimeout(r, 8)); }

/* ---------- 开始界面背后的演示局：让它先打一会儿，分成小段做 ---------- */
/** 一次最多占用 12 毫秒。有人已经点了「进入」就不再往下演。 */
export async function rehearse(sim, seconds, dt, stop, each) {
  const n = Math.round(seconds / dt); let k = 0; while (k < n && !stop()) { const t = performance.now(); do { sim.step(); if (++k % 50 === 0) sim.drainEvents(); } while (k < n && performance.now() - t < 12); each?.(k / n); await breathe(); } sim.drainEvents();
}
