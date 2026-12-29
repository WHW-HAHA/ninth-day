// Do two builds of the game page behave exactly alike? For taking src/game/main.js apart (docs/design/plans/main-split.md, 5.1 and 5.2).
//   node tools/heavy.mjs node tools/main-same.mjs <old/index.html> <new/index.html>            every combination, one after the other
//     --only=shanghai-night-pad,flow     only the combinations whose name contains one of these     --list: their names
//     --heap     instead: how much memory a frame allocates, five stretches of 600 frames, the middle one counts
//     --out=.tmp/main-same     where pictures go when something differs     --pics: keep the pictures of every moment
// Exit code 0: no difference at all. 1: a difference, or an error in a page. 2: wrong call.
// Both pages run on a clock, timers, random numbers and picture frames that only move when told, so the smallest difference counts.
// One thing cannot be held still: the graphics card. Drawing the very same frame twice in one page now and then gives a handful of pixels that are 1/255 off, and the next time they are back (measured, C-130).
// A pixel is let off only when both pages agree on it in most of 9 more drawings and neither was more than 1/255 off from that; how many there were is printed. Numbers, texts and sounds have no such exception.
// Sound is not made (no AudioContext): what is compared is every call of the interface window.__sound, with its arguments and in order.
// To make a build: node tools/release.mjs <commit> --lab --out .tmp/<folder>
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'; import { createRequire } from 'node:module'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';

const args = process.argv.slice(2), opt = k => { const a = args.find(a => a === `--${k}` || a.startsWith(`--${k}=`)); return a === undefined ? null : a.slice(k.length + 3); };
const files = args.filter(a => !a.startsWith('--')), OUT = resolve(opt('out') || 'E:/last-street/.tmp/main-same'), PICS = opt('pics') !== null, HEAP = opt('heap') !== null;

/* ---------- the combinations ---------- */
const COMBOS = [];
for (const city of ['shanghai', 'block8']) for (const time of ['night', 'day']) for (const tier of ['pad', 'high']) COMBOS.push({ name: `${city}-${time}-${tier}`, city, time, tier, kind: 'match' });
// from the start page to the third match. Without ?tier=, so that the governor is at work as well
for (const [city, time, tier] of [['shanghai', 'night', 'pad'], ['shanghai', 'day', 'high'], ['block8', 'night', 'high'], ['block8', 'day', 'pad']]) COMBOS.push({ name: `flow-${city}-${time}-${tier}`, city, time, tier, kind: 'flow' });
const only = opt('only')?.split(',').filter(Boolean), chosen = COMBOS.filter(c => !only || only.some(o => c.name === o)) .concat(only ? COMBOS.filter(c => !only.includes(c.name) && only.some(o => !COMBOS.some(d => d.name === o) && c.name.includes(o))) : []);
if (opt('list') !== null) { console.log(COMBOS.map(c => c.name).join('\n')); process.exit(0); }
if (files.length !== 2 || files.some(f => !existsSync(f)) || !chosen.length) { console.log('node tools/main-same.mjs <old/index.html> <new/index.html> [--only=name] [--heap]', files.filter(f => !existsSync(f)).map(f => `没有这个文件：${f}`).join(' ')); process.exit(2); }

/* ---------- in the page, before anything of the game: clock, timers, random numbers, frames, sound ---------- */
function arm() {
  const W = window.__same = { hold: false, rand: 0, sounds: [], errors: [], scene: null, renderer: null, post: null, booted: 0 };
  let t = 1000, seed = 7; const EPOCH = Date.UTC(2026, 11, 29, 12), later = window.setTimeout.bind(window), real = window.requestAnimationFrame.bind(window);
  Math.random = () => { W.rand++; seed = (seed + 0x6D2B79F5) | 0; let v = Math.imul(seed ^ (seed >>> 15), 1 | seed); v = (v + Math.imul(v ^ (v >>> 7), 61 | v)) ^ v; return ((v ^ (v >>> 14)) >>> 0) / 4294967296; };
  performance.now = () => t; Date.now = () => EPOCH + t; window.Date = new Proxy(Date, { construct: (D, a) => (a.length ? new D(...a) : new D(EPOCH + t)), apply: () => new Date(EPOCH + t).toString() });
  // no sound device: it runs on a clock of its own. The calls are written down instead
  for (const k of ['AudioContext', 'webkitAudioContext', 'OfflineAudioContext', 'webkitOfflineAudioContext']) { delete window[k]; if (k in window) window[k] = undefined; }
  const show = a => { try { return JSON.stringify(a)?.slice(1, -1) ?? ''; } catch { return '?'; } }; let api;
  Object.defineProperty(window, '__sound', { configurable: true, get: () => api, set(v) { api = v; for (const [k, d] of Object.entries(Object.getOwnPropertyDescriptors(v))) if (typeof d.value === 'function' && k !== 'stats') { const f = d.value; v[k] = (...a) => { W.sounds.push(`${k}(${show(a)})`); return f(...a); }; } } });

  // small maps and the like: drawn by the processor, because the card does not draw them alike twice either
  const flats = new Set(), context = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (kind, o) { if (kind !== '2d') return context.call(this, kind, o); flats.add(this); return context.call(this, kind, { ...o, willReadFrequently: true }); };

  // timers: what is longer than a breath belongs to the game and waits for my clock; short ones are how loading takes turns
  let timers = [], ids = 1e6;
  const own = (f, ms, every, a) => { timers.push({ id: ++ids, at: t + Math.max(0, ms), f, every, a }); return ids; }, mine = ms => W.hold || ms >= 100;
  window.setTimeout = (f, ms = 0, ...a) => (mine(ms) ? own(f, ms, 0, a) : later(f, ms, ...a)); window.setInterval = (f, ms = 0, ...a) => own(f, ms, Math.max(1, ms), a);
  const { clearTimeout: ct } = window; window.clearTimeout = window.clearInterval = id => { if (id > 1e6) timers = timers.filter(o => o.id !== id); else ct.call(window, id); };
  const due = () => { for (;;) { let o = null; for (const q of timers) if (q.at <= t && (!o || q.at < o.at || q.at === o.at && q.id < o.id)) o = q; if (!o) return; if (o.every) o.at += o.every; else timers.splice(timers.indexOf(o), 1); typeof o.f === 'function' && o.f(...o.a); } };

  // frames: real ones while the page loads, without the clock moving until its main loop begins; after the first five only mine
  let queue = [], asked = false, frames = 0;
  const batch = () => { const q = queue; queue = []; for (const [, f] of q) f(t); };
  const pump = () => { if (asked) return; asked = true; real(() => { asked = false; if (W.hold) return; if (document.body?.classList.contains('ready')) t += 1000 / 60; batch(); if (window.__ready) { W.hold = true; W.booted = W.rand; W.rand = 0; seed = 99; t = 20000; } else if (queue.length) pump(); }); };
  window.requestAnimationFrame = f => { queue.push([++frames, f]); if (!W.hold) pump(); return frames; }; window.cancelAnimationFrame = id => { queue = queue.filter(q => q[0] !== id); };
  // the browser tells a ResizeObserver when it lays the page out, which is not on my clock
  const watched = []; window.ResizeObserver = class { constructor(f) { this.f = f; } observe(e) { watched.push({ o: this, e, w: -1, h: -1 }); } unobserve(e) { for (let i = watched.length; i--;) if (watched[i].o === this && watched[i].e === e) watched.splice(i, 1); } disconnect() { for (let i = watched.length; i--;) if (watched[i].o === this) watched.splice(i, 1); } };
  const measure = () => { const hit = new Map(); for (const q of watched) { const w = q.e.offsetWidth, h = q.e.offsetHeight; if (w !== q.w || h !== q.h) { q.w = w; q.h = h; if (!hit.has(q.o)) hit.set(q.o, []); hit.get(q.o).push({ target: q.e, contentRect: { width: w, height: h } }); } } for (const [o, list] of hit) o.f(list, o); };
  addEventListener('error', e => W.errors.push(String(e.message))); addEventListener('unhandledrejection', e => W.errors.push(String(e.reason?.message ?? e.reason)));

  // three.js announces every scene and renderer to its developer tools: that is how the tool sees them, wherever the page keeps them
  window.__THREE_DEVTOOLS__ = new EventTarget(); window.__THREE_DEVTOOLS__.addEventListener('observe', ({ detail: o }) => {
    if (!o.isScene) { W.renderer = o; const draw = o.render; o.render = function (s, c) { if (s.isScene && s.fog) { W.scene = s; W.camera = c; } else if (s.material?.uniforms?.vg) W.post = s.material.uniforms; return draw.call(this, s, c); }; } });

  /* ---------- what is written down ---------- */
  let last = new Map(), out = [], n = 0, texts = new Map();
  const f64 = new Float64Array(1), u32 = new Uint32Array(f64.buffer);
  const mixin = (h, v) => { f64[0] = v; h = Math.imul(h ^ u32[0], 16777619); return Math.imul(h ^ u32[1], 16777619) >>> 0; };
  const hashText = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  const hashArray = (a, from = 0, to = a.length) => { let h = 2166136261; if (a.BYTES_PER_ELEMENT === 4) { const b = new Uint32Array(a.buffer, a.byteOffset, a.length); for (let i = from; i < to; i++) h = Math.imul(h ^ b[i], 16777619); } else for (let i = from; i < to; i++) h = mixin(h, a[i]); return h >>> 0; };
  const put = (k, v) => { if (v !== v) v = 'NaN'; else if (v === undefined) v = 'undefined'; else if (typeof v === 'number' && !isFinite(v)) v = String(v); if (last.get(k) === v) return; last.set(k, v); out.push(k, v); };
  /** Long texts stay here; only their sum goes out. */
  const text = (k, s) => { const old = texts.get(k); if (old && old.at(-1)[1] === s) return; if (!old) texts.set(k, [[n, s]]); else { old.push([n, s]); if (old.length > 80) old.shift(); } put(k, `#${hashText(s)}`); };
  /** Rows of numbers: short ones can be asked for later, number by number; of the big maps there is only the sum. */
  const row = (k, a) => { if (a.length > 1100) { put(k, `=${hashArray(a)}`); return; } const h = hashArray(a); if (rows.get(k) === h) return; rows.set(k, h); text(k, [...a].join(',')); }, rows = new Map();
  const plain = v => { const p = Object.getPrototypeOf(v); return p === Object.prototype || p === null; };
  const flat = (k, v, deep = 5) => {
    if (v === null || typeof v !== 'object') { if (typeof v !== 'function') put(k, v); return; } if (ArrayBuffer.isView(v)) { row(k, v); return; }
    if (v.isDataTexture) { if (v.image?.data) row(k, v.image.data); return; } if (v.isColor) { put(k + '.r', v.r); put(k + '.g', v.g); put(k + '.b', v.b); return; } if (v.isVector2 || v.isVector3 || v.isVector4 || v.isQuaternion) { for (const c of ['x', 'y', 'z', 'w']) if (v[c] !== undefined) put(`${k}.${c}`, v[c]); return; }
    if (deep <= 0) return; if (Array.isArray(v)) { put(k + '.length', v.length); for (let i = 0; i < v.length; i++) flat(`${k}[${i}]`, v[i], deep - 1); return; } if (v instanceof Set || v instanceof Map) { put(k + '.size', v.size); return; } if (!plain(v)) return; for (const q in v) flat(k ? `${k}.${q}` : q, v[q], deep - 1);
  };
  let seen = null, tick = -1; const nameOf = e => 'ui.' + (e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + e.className);
  const page = () => { const b = document.body; if (!seen) { seen = new MutationObserver(() => {}); seen.observe(b, { subtree: true, childList: true, attributes: true, characterData: true }); for (const e of b.children) if (e.tagName !== 'CANVAS' || e.id) text(nameOf(e), e.outerHTML); }
    const hit = new Set(); for (const r of seen.takeRecords()) { let e = r.target; while (e && e.parentNode !== b && e !== b) e = e.parentNode; if (e && e !== b) hit.add(e); if (r.target === b) for (const q of r.addedNodes) if (q.nodeType === 1) hit.add(q); } for (const e of hit) if (e.isConnected && e.nodeType === 1) text(nameOf(e), e.outerHTML); put('ui.body.class', b.className); put('ui.body.children', b.children.length); };
  /** One picture frame, in numbers. Only what changed since the last one leaves the page. */
  const look = () => {
    n++; const S = __sim().debug, st = S.state; put('clock', t); put('random numbers used', W.rand); put('sound calls', W.sounds.join(' ')); W.sounds.length = 0; put('page errors', W.errors.join(' | '));
    if (st.tick !== tick || st !== W.state) { tick = st.tick; W.state = st; flat('rules', st, 5); }
    flat('info', __info()); const P = window.__sight?.parts?.(), rig = __view({}); flat('camera', { x: rig.x, z: rig.z, d: rig.d, zoom: rig.zoom, map: rig.map, wantMap: rig.wantMap, shake: rig.shake, radius: rig.radius, focus: rig.focus }); if (W.camera) { flat('camera.position', W.camera.position); flat('camera.quaternion', W.camera.quaternion); }
    if (P?.G) for (const k in P.G) flat(`G.${k}`, P.G[k].value); if (W.post) for (const k in W.post) flat(`picture.${k}`, W.post[k].value);
    const s = W.scene; if (s) { flat('sky.background', s.background); flat('sky.fog', s.fog.color); put('sky.fogDensity', s.fog.density); let i = 0; for (const o of s.children) if (o.isLight) { const k = `light${i++}.${o.type}`; flat(k + '.color', o.color); put(k + '.intensity', o.intensity); flat(k + '.position', o.position); if (o.groundColor) flat(k + '.ground', o.groundColor); } }
    const r = W.renderer.info; put('draw calls', r.render.calls); put('triangles', r.render.triangles); __units().forEach((u, i) => flat(`unit${i}`, u, 2)); if (window.__god) put('watching', !!window.__god.on); page();
  };
  /* everything in the scene, one sum for each object: too slow for every frame */
  const facts = o => { const f = {}; f.visible = o.visible; f.layers = o.layers.mask; f.order = o.renderOrder; f.cast = o.castShadow; f.receive = o.receiveShadow; f.place = o.matrixWorld.elements.reduce(mixin, 1); f.children = o.children.length; if (o.isLight) f.intensity = o.intensity; const g = o.geometry;
    if (o.isInstancedMesh) { f.count = o.count; f.instances = hashArray(o.instanceMatrix.array, 0, o.count * 16); if (o.instanceColor) f.colours = hashArray(o.instanceColor.array, 0, o.count * 3); }
    if (g) { f.from = g.drawRange.start; f.drawn = g.drawRange.count; if (g.instanceCount !== undefined) f.copies = g.instanceCount; for (const k in g.attributes) { const a = g.attributes[k], b = a.data ?? a; if (b.usage !== 35044 && b.array) f[`buffer ${k}`] = hashArray(b.array); } }
    for (const m of o.material ? [o.material].flat() : []) { f.material = `${m.type} ${m.name} ${m.visible} ${m.opacity} ${m.color?.getHex?.()} ${m.emissiveIntensity}`; if (m.uniforms) for (const k in m.uniforms) { const v = m.uniforms[k]?.value; if (typeof v === 'number' || typeof v === 'boolean') f['uniform ' + k] = v; else if (v?.toArray && !v.isTexture) f['uniform ' + k] = v.toArray().reduce(mixin, 1); else if (ArrayBuffer.isView(v)) f['uniform ' + k] = hashArray(v); } } return f; };
  const walk = (o, k, each) => { each(o, k); o.children.forEach((c, i) => walk(c, `${k}/${i}${c.name ? ':' + c.name : ''}`, each)); };
  const deep = () => { if (W.scene) walk(W.scene, 'scene', (o, k) => put(k, hashText(JSON.stringify(facts(o))))); text('ui.head', [...document.head.querySelectorAll('style')].map(e => e.textContent).join('\n/* next style */\n')); put('geometries', W.renderer.info.memory.geometries); put('textures', W.renderer.info.memory.textures); put('programs', W.renderer.info.programs.length); put('random numbers used while loading', W.booted); maps(); };
  const maps = () => { let i = 0; for (const e of flats) { const k = `ui.canvas${i++}.${e.id}`; if (e.isConnected && e.width && e.height) put(k, hashArray(new Uint32Array(e.getContext('2d').getImageData(0, 0, e.width, e.height).data.buffer))); } };
  W.facts = k => { let f = null; walk(W.scene, 'scene', (o, q) => { if (q === k) f = facts(o); }); return f; };
  W.text = (k, at) => { let s = ''; for (const [f, v] of texts.get(k) ?? []) if (f <= at) s = v; return s; };

  /* the picture as the frame left it, read before the browser takes it away; in tiles, so that only what differs has to leave the page */
  const TILE = 32, read = () => { const g = W.renderer.getContext(), w = W.w = g.drawingBufferWidth, h = W.h = g.drawingBufferHeight, b = new Uint8Array(w * h * 4); g.bindFramebuffer(g.FRAMEBUFFER, null); g.readPixels(0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, b); return b; };
  const cut = (b, i) => { const over = Math.ceil(W.w / TILE), x0 = i % over * TILE, y0 = Math.floor(i / over) * TILE, x1 = Math.min(W.w, x0 + TILE), t = []; for (let y = y0; y < Math.min(W.h, y0 + TILE); y++) for (let k = (y * W.w + x0) * 4; k < (y * W.w + x1) * 4; k++) t.push(b[k]); return t; };
  const grab = () => { const b = W.picture = read(), q = new Uint32Array(b.buffer), over = Math.ceil(W.w / TILE), sums = new Uint32Array(over * Math.ceil(W.h / TILE)).fill(2166136261); for (let y = 0, i = 0; y < W.h; y++) { const row = Math.floor(y / TILE) * over; for (let x = 0; x < W.w; x++, i++) { const k = row + (x >> 5); sums[k] = Math.imul(sums[k] ^ q[i], 16777619); } } return [...sums]; };
  W.tiles = list => list.map(i => cut(W.picture, i));
  /** What most of n more drawings of the same frame say. */
  W.again = (n, list) => { const all = []; for (let k = 0; k < n; k++) { __census(); const b = read(); all.push(list.map(i => cut(b, i))); } return list.map((_, j) => all[0][j].map((_, k) => { const c = {}; let best = 0; for (const a of all) { const v = a[j][k]; c[v] = (c[v] ?? 0) + 1; if (!(c[v] <= c[best])) best = v; } return best; })); };

  /** Runs count frames of ms each. acts: { frame number: [name, ...arguments] } out of W.act, done before that frame. Returns what changed, frame by frame, and the sums of the picture if it is wanted. */
  W.run = (count, ms, acts = {}, first = 0, pic = false) => {
    __hold(false); const all = []; for (let i = 0; i < count; i++) { t += ms; for (const [f, ...a] of acts[first + i] ?? []) W.act[f](...a); due(); measure(); batch(); look(); if (i === count - 1) deep(); all.push(out); out = []; } const sums = pic ? grab() : null; __hold(true); return { all, sums };
  };
  /** For --heap: frames without drawing and without writing anything down. */
  W.bare = count => { for (let i = 0; i < count; i++) { t += 1000 / 60; due(); __step(1 / 60, 1, false); W.sounds.length = 0; } };

  /* ---------- what is done to the page ---------- */
  const $ = id => document.getElementById(id), S = () => __sim().debug, me = () => S().state.players[__info().me], view = () => W.renderer.domElement, key = type => code => document.body.dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true, cancelable: true }));
  const at = (e, type, x, y, more = {}) => (e === 'window' ? window : e === 'view' ? view() : $(e))?.dispatchEvent(new (type.startsWith('pointer') ? PointerEvent : type === 'wheel' ? WheelEvent : MouseEvent)(type, { clientX: x * innerWidth, clientY: y * innerHeight, bubbles: true, cancelable: true, ...more }));
  W.act = {
    down: key('keydown'), up: key('keyup'), press(c) { W.act.down(c); W.act.up(c); }, click: id => $(id).click(), type: (id, s) => { $(id).value = s; }, mouse: (x, y, more = {}) => { at('window', 'pointermove', x, y, { pointerType: 'mouse' }); at('window', 'mousemove', x, y, more); },
    button: (type, x, y, b) => at('view', type, x, y, { button: b, buttons: type === 'mousedown' ? (b === 2 ? 2 : 1) : 0 }), wheel: d => at('view', 'wheel', 0.5, 0.5, { deltaY: d }),
    finger: (e, type, id, x, y) => { const r = e === 'sl' || e === 'sr' || e === 'ab' ? $(e).getBoundingClientRect() : null, p = { pointerId: id, pointerType: 'touch', isPrimary: true }; if (r) { x = (r.left + r.width * x) / innerWidth; y = (r.top + r.height * y) / innerHeight; } at(type === 'pointerdown' ? e : 'window', type, x, y, p); },
    rich: () => { me().merit = 1e5; }, boss: () => { const s = S().state; s.wave = 8; s.phase = 'wave'; s.phaseT = s.phaseLen = 1; }, kill: () => S().hitFoe(S().boss, 1e15, __info().me, 'cannon'), tower: () => S().hitTower(1e12),
    hurt: k => { const p = me(); p.hp = p.maxHp; S().hurt(p, p.maxHp * k); }, wake: () => { me().respawnT = 0.05; }, heal: () => { const p = me(); p.hp = p.maxHp; }, seat: kind => { const s = S(), p = me(), { x, z } = p; if (p.kind !== kind) { s.refit(p, kind); p.x = x; p.z = z; } },
    lose: () => { const s = S(), p = me(), n = s.L.zoneAt?.(p.x, p.z) ?? 0; W.lost = n >= 0 && n < s.state.zones.length ? n : 0; s.hold[W.lost] = 0; s.dim(W.lost, 1e9); s.hitGate(p.gate, 1e9); }, regain: () => { const z = S().state.zones[W.lost]; z.dark = false; z.light = 1; const g = S().state.gates[me().gate]; g.hp = g.maxHp; g.broken = false; },
    /** One event, as if the rules had said so. They give it to the page with their next step; also 'match' and 'net', which only a server sends. */
    ev: (type, more = {}) => { const s = S(), L = s.L, i = __info().me, p = me(), q = { x: p.x + 9, z: p.z - 14 }, mate = (i + 1) % 30, near = (a, f) => a.reduce((b, o, k) => { const [x, z] = f(o), d = Math.hypot(x - p.x, z - p.z); return d < b[0] ? [d, k] : b; }, [1e9, 0])[1], gate = near(L.GATES, g => [g.x, g.z]), zone = near(L.zones, z => z.relay);
      const fill = { me: i, mate, gate, zone, line: L.GATES[gate].line ?? 0, x: q.x, z: q.z, px: p.x, pz: p.z }, e = { t: type }; for (const k in more) { const v = more[k]; e[k] = typeof v === 'string' && v[0] === '$' ? fill[v.slice(1)] : v; } s.ev(e); },
  };
}

/* ---------- what happens in a combination: [title, frames, { frame: actions }, options] ---------- */
const MOUSE = { 5: [['rich']], 10: [['mouse', 0.62, 0.35]], 20: [['down', 'KeyD']], 70: [['down', 'ShiftLeft']], 90: [['up', 'KeyD'], ['up', 'ShiftLeft']], 100: [['down', 'KeyW'], ['mouse', 0.4, 0.25]], 130: [['up', 'KeyW'], ['down', 'Space']], 134: [['up', 'Space']], 150: [['mouse', 0.66, 0.42], ['button', 'mousedown', 0.66, 0.42, 2]], 154: [['button', 'mouseup', 0.66, 0.42, 2]],
  210: [['button', 'mousedown', 0.5, 0.3, 0]], 212: [['button', 'mouseup', 0.5, 0.3, 0]], 230: [['button', 'mousedown', 0.5, 0.3, 0]], 232: [['button', 'mouseup', 0.5, 0.3, 0]], 240: [['button', 'mousedown', 0.5, 0.5, 0]], 244: [['mouse', 0.42, 0.55, { buttons: 1 }]], 250: [['mouse', 0.35, 0.6, { buttons: 1 }]], 256: [['button', 'mouseup', 0.35, 0.6, 0]], 270: [['press', 'KeyF']],
  280: [['wheel', 400]], 300: [['down', 'KeyM']], 350: [['up', 'KeyM']], 370: [['wheel', -300]], 390: [['press', 'Digit4']], 400: [['mouse', 0.6, 0.3]], 410: [['button', 'mousedown', 0.6, 0.3, 0]], 420: [['mouse', 0.66, 0.25, { buttons: 1 }]], 424: [['button', 'mouseup', 0.66, 0.25, 0]], 450: [['press', 'KeyZ']], 460: [['press', 'Digit6']], 480: [['press', 'Escape'], ['press', 'KeyQ']], 500: [['press', 'Digit1']] };
const FINGER = { 5: [['rich']], 20: [['finger', 'sl', 'pointerdown', 1, 0.5, 0.5]], 24: [['finger', 'window', 'pointermove', 1, 0.17, 0.70]], 60: [['finger', 'sr', 'pointerdown', 2, 0.5, 0.5]], 64: [['finger', 'window', 'pointermove', 2, 0.93, 0.62]], 120: [['finger', 'window', 'pointerup', 1, 0.17, 0.70]], 160: [['finger', 'window', 'pointerup', 2, 0.93, 0.62]], 170: [['finger', 'ab', 'pointerdown', 3, 0.5, 0.5]], 172: [['finger', 'window', 'pointerup', 3, 0.9, 0.9]],
  200: [['finger', 'view', 'pointerdown', 4, 0.6, 0.35]], 205: [['finger', 'window', 'pointerup', 4, 0.6, 0.35]], 300: [['down', 'KeyM']], 350: [['up', 'KeyM']], 390: [['press', 'Digit4']], 410: [['finger', 'view', 'pointerdown', 5, 0.6, 0.3]], 420: [['finger', 'window', 'pointermove', 5, 0.66, 0.25]], 424: [['finger', 'window', 'pointerup', 5, 0.66, 0.25]], 450: [['press', 'KeyZ']], 460: [['press', 'Digit6']], 480: [['press', 'Escape'], ['press', 'KeyQ']], 500: [['press', 'Digit1']] };
const XZ = { x: '$x', z: '$z' }, shot = (w, more = {}) => ['shot ' + w, 10, 'shot', { slot: '$mate', w, x: '$px', z: '$pz', y: 1.5, tx: '$x', tz: '$z', ft: 0.2, n: 6, ...more }], blast = w => ['blast ' + w, 10, 'blast', { ...XZ, r: 6, w }];
// first everything react() in main.js answers itself, 30 frames each; then what the modules answer that it asks first
const EVENTS = [['gateHit', 30, 'gateHit', { gate: '$gate', dmg: 30, hp: 100 }], ['gateBreak', 30, 'gateBreak', { gate: '$gate', ...XZ }, 1], ['gateRepaired', 30, 'gateRepaired', { gate: '$gate' }], ['zoneDark', 30, 'zoneDark', { zone: '$zone' }], ['zoneLit', 30, 'zoneLit', { zone: '$zone', slot: '$mate' }, 1], ['waveStart', 30, 'waveStart', { wave: 3, hot: [0] }], ['waveStart boss', 30, 'waveStart', { wave: 9, hot: [0], boss: true }],
  ['lineLost', 30, 'lineLost', { line: '$line', down: 1, of: 3 }, 1], ['lineBack', 30, 'lineBack', { line: '$line', down: 0, of: 3 }], ['waveEnd', 30, 'waveEnd', { wave: 3 }], ['callout boss', 30, 'callout', { code: 'boss', gate: '$gate' }], ['callout siege', 30, 'callout', { code: 'siege', gate: '$gate' }], ['callout hot', 30, 'callout', { code: 'hot', gate: '$gate' }], ['callout gateLow', 30, 'callout', { code: 'gateLow', gate: '$gate' }],
  ['foeSpawn', 30, 'foeSpawn', { id: 9001, type: 'charger', gate: '$gate', ...XZ, n: 1 }], ['foeDie boss', 30, 'foeDie', { id: 9002, type: 'boss', ...XZ, slot: '$me' }, 1], ['foeDie', 30, 'foeDie', { id: 9001, type: 'spitter', ...XZ, slot: '$me' }], ['playerDown', 30, 'playerDown', { slot: '$me', x: '$px', z: '$pz' }], ['playerUp', 30, 'playerUp', { slot: '$me', x: '$px', z: '$pz' }], ['playerDown mate', 30, 'playerDown', { slot: '$mate', ...XZ }],
  ['ping here', 30, 'ping', { slot: '$me', kind: 1, ...XZ }], ['ping thanks', 30, 'ping', { slot: '$mate', kind: 3, ...XZ }], ['offer', 30, 'offer', { slot: '$me', pick: 0, options: ['a', 'b'] }], ['kills', 30, 'kills', { ...XZ, r: 4, n: 12, slot: '$me', w: 'rifle' }], ['kills cannon', 30, 'kills', { ...XZ, r: 4, n: 12, slot: '$mate', w: 'cannon' }],
  ...['rifle', 'pistol', 'cannon', 'canister', 'mg', 'gun', 'gatling', 'bazooka', 'rocket', 'drone', 'acid', 'shell'].map(w => shot(w)), ['salvo', 10, 'salvo', { slot: '$mate', tx: '$x', tz: '$z', r: 8, n: 4, ft: 1 }], ['gatling on', 10, 'gatling', { slot: '$mate', on: true }], ['gatling off', 10, 'gatling', { slot: '$mate', on: false }], ...['cannon', 'rocket', 'bazooka', 'gun', 'stomp', 'acid', 'bomb', 'shell'].map(blast),
  ['support jets', 10, 'support', { kind: 'jets', slot: '$me', arsenal: 'cn', ...XZ, dir: 0.4 }], ['support guns', 10, 'support', { kind: 'guns', slot: '$me', arsenal: 'cn', ...XZ, dir: 0.4 }], ['climb', 10, 'climb', { gate: '$gate', ...XZ, n: 5 }], ['charge', 10, 'charge', { ...XZ, a: 0.5, r: 12, w: 3, ft: 1.2 }], ['call', 10, 'call', { slot: '$me', kind: 'anvil' }], ['kind', 10, 'kind', { slot: '$me', kind: 'wick', was: 'anvil', by: '$me' }], ['callOff', 10, 'callOff', { slot: '$me', kind: 'anvil', why: 'place' }],
  ['refused', 10, 'refused', { slot: '$me', kind: 'anvil', why: 'merit' }], ['bail', 10, 'bail', { slot: '$me', was: 'anvil', why: 'dry' }], ['denied', 10, 'denied', { slot: '$me', what: 'seal', why: 'far' }], ['sealStop', 10, 'sealStop', { gate: '$gate', slot: '$me', why: 'hurt' }], ['gateHeld', 10, 'gateHeld', { gate: '$gate' }], ['post', 10, 'post', { id: 900, slot: '$me', ...XZ, dir: 0 }], ['postBreak', 10, 'postBreak', { id: 900, slot: '$me', ...XZ, dir: 0 }],
  ['net reconnecting', 30, 'net', { status: 'reconnecting' }], ['net live', 30, 'net', { status: 'live' }], ['net closed', 30, 'net', { status: 'closed' }], 
  // a new match right after things that are remembered: what reset() has to forget
  ['zoneLit before a new match', 10, 'zoneLit', { zone: '$zone', slot: '$mate' }], ['gateBreak before a new match', 10, 'gateBreak', { gate: '$gate', ...XZ }], ['match', 30, 'match', { seed: 5 }], ['zoneLit after it', 30, 'zoneLit', { zone: '$zone', slot: '$mate' }], ['gateRepaired after it', 30, 'gateRepaired', { gate: '$gate' }]];
/** What only shows when it really happens to me: hurt, nearly dead, down and up again, my neighbourhood dark and lit again, and one of each heavy unit. */
const LIFE = [['受伤', 45, { 0: [['hurt', 0.4]] }], ['快倒了', 45, { 0: [['hurt', 0.8]] }], ['倒下', 45, { 0: [['hurt', 2]] }, { shots: [45] }], ['重新起来', 60, { 0: [['wake']] }], ['所在的街坊灭灯，关口破了', 90, { 0: [['heal'], ['lose']] }, { shots: [90] }], ['灯又亮', 60, { 0: [['heal'], ['regain']] }],
  ...['anvil', 'owl', 'rain', 'wick'].map(k => [`坐进 ${k}`, 45, { 0: [['heal'], ['seat', k], ['down', 'KeyS']], 25: [['up', 'KeyS'], ['down', 'Space']], 30: [['up', 'Space']] }, { shots: k === 'owl' ? [45] : [] }])];
const F = 1000 / 60, match = c => [['开局', 600, c.tier === 'pad' ? FINGER : MOUSE, { shots: [150, 330, 420, 600] }], ...LIFE, ...EVENTS.map(([title, n, type, more, pic]) => [`事件 ${title}`, n, { 0: [['ev', type, more]] }, { shots: pic ? [Math.min(n, 20)] : [] }])];
const flow = (c, watch) => [['菜单', 90, {}, { shots: [90] }], ['进入', 60, { 0: [['type', 'nick', 'try'], ['click', 'enter']] }, { apart: true, shots: [60] }], ['走动', 120, c.tier === 'pad' ? FINGER : MOUSE],
  ...(watch ? [['观战', 90, { 0: [['press', 'KeyO']] }, { shots: [90] }], ['从观战回来', 60, { 0: [['press', 'KeyO']] }, { shots: [60] }]] : []),
  ['首领出场', 30, { 0: [['boss']] }], ['天亮', 90, { 0: [['kill']] }, { shots: [90] }], ['天亮到结算页', 270, {}, { ms: 33.4, shots: [270] }], ['再来一局', 60, { 0: [['click', 'again']] }, { apart: true, shots: [60] }], ['塔倒', 30, { 0: [['tower']] }, { shots: [30] }], ['塔倒到结算页', 150, {}, { ms: 33.4, shots: [150] }],
  ['又来一局', 60, { 0: [['click', 'again']] }, { apart: true, shots: [60] }], ['画面变慢，自动降档', 420, {}, { ms: 50, shots: [420] }]];

/* ---------- the browser ---------- */
let chromium; try { ({ chromium } = createRequire(import.meta.url)('playwright')); } catch { ({ chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test')); }
// --heap: a nursery that is never full, so nothing is thrown away during a stretch and what the heap has grown by is what was allocated
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-gpu-rasterization', ...(HEAP ? ['--enable-precise-memory-info', '--js-flags=--expose-gc --min-semi-space-size=512 --max-semi-space-size=512'] : [])] });
const nap = ms => new Promise(r => setTimeout(r, ms));
async function open(file, c) {
  const pad = c.tier === 'pad', ctx = await browser.newContext({ viewport: pad ? { width: 1133, height: 744 } : { width: 1280, height: 720 }, deviceScaleFactor: pad ? 2 : 1, hasTouch: pad, isMobile: pad, locale: 'zh-CN' }), p = await ctx.newPage(); p.log = [];
  p.on('pageerror', e => p.log.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FILE/.test(m.text())) p.log.push(m.text().slice(0, 600)); });
  await p.addInitScript(arm); await p.goto(`${pathToFileURL(resolve(file)).href}?lang=zh&seed=12&city=${c.city}&time=${c.time}${c.kind === 'match' ? `&go=1&t=${c.t ?? 100}&tier=${c.tier}` : ''}`);
  // asks from here: the page's own frames stand still once it is ready
  for (const t0 = Date.now(); !await p.evaluate(() => window.__same.hold); await nap(100)) if (Date.now() - t0 > 240000) throw new Error(`${file} 没有加载完：${p.log.join(' | ')}`);
  await p.addStyleTag({ content: '*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}' }); return p;      // those run on the browser's own clock
}

/* ---------- comparing ---------- */
const say = v => (typeof v === 'string' && v[0] === '=' ? `校验和 ${v.slice(1)}（一整张表，太长，不逐个列）` : v === undefined ? '（没有这一项）' : v === '' ? '（空）' : typeof v === 'string' && v.length > 300 ? v.slice(0, 300) + '…' : String(v));
/** The first place where two texts part, with a little before it; of two rows of numbers the ones that differ. */
const part = (a, b) => { let i = 0; if (/^[-\d.,e]+$/.test(a + b) && a.includes(',')) { const [x, y] = [a, b].map(s => s.split(',')), d = Array.from({ length: Math.max(x.length, y.length) }, (_, i) => i).filter(i => x[i] !== y[i]); return [x, y].map(q => `${d.slice(0, 8).map(i => `[${i}] ${q[i] ?? '没有'}`).join('  ')}${d.length > 8 ? `  …共 ${d.length} 个数不一样` : ''}`); } while (i < a.length && a[i] === b[i]) i++; const from = Math.max(0, i - 40); return [a, b].map(s => (from ? '…' : '') + s.slice(from, i + 90) + (s.length > i + 90 ? '…' : '')); };
/** Pictures: how many pixels differ and by how much at most. */
const pixels = (p, a, b) => p.evaluate(async ([a, b]) => { const load = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }), g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data; }, A = await load(a), B = await load(b); let n = 0, most = 0; for (let k = 0; k < A.length; k += 4) { const d = Math.max(Math.abs(A[k] - B[k]), Math.abs(A[k + 1] - B[k + 1]), Math.abs(A[k + 2] - B[k + 2])); if (d) n++; if (d > most) most = d; } return { n, of: A.length / 4, most }; }, [a.toString('base64'), b.toString('base64')]);

/** The same exception for the interface, which the card puts together as well: do both pages agree wherever these two differ, in most of the further pictures. */
const settled = (p, first, more) => p.evaluate(async ([first, more]) => { const load = async s => { const i = new Image(); i.src = 'data:image/png;base64,' + s; await i.decode(); const c = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }), g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data; };
  const [A, B] = [await load(first[0]), await load(first[1])], at = []; for (let k = 0; k < A.length; k++) if (A[k] !== B[k]) at.push(k); const votes = [[], []]; for (const i of [0, 1]) for (const s of more[i]) { const d = await load(s); votes[i].push(at.map(k => d[k])); }
  const most = (v, j) => { const c = new Map(); for (const a of v) c.set(a[j], (c.get(a[j]) ?? 0) + 1); return [...c].sort((x, y) => y[1] - x[1] || x[0] - y[0])[0][0]; }; return at.every((k, j) => { const x = most(votes[0], j); return x === most(votes[1], j) && Math.abs(A[k] - x) <= 1 && Math.abs(B[k] - x) <= 1; }); }, [first.map(b => b.toString('base64')), more.map(m => m.map(b => b.toString('base64')))]);

/** The canvas of the frame just drawn. null: the same; a number: that many pixels were only the card's own flicker; otherwise false. */
async function canvas(both, sums) {
  const list = sums[0].flatMap((v, i) => (v === sums[1][i] ? [] : [i])); if (sums[0].length !== sums[1].length) return false; if (!list.length) return null; if (list.length > 60) return false;
  const [a, b] = await both(p => p.evaluate(l => window.__same.tiles(l), list)), [x, y] = await both(p => p.evaluate(l => window.__same.again(9, l), list)); let n = 0;
  for (let j = 0; j < list.length; j++) for (let k = 0; k < a[j].length; k += 4) { let off = false; for (let q = k; q < k + 4; q++) if (a[j][q] !== b[j][q]) { off = true; if (x[j][q] !== y[j][q] || Math.abs(a[j][q] - x[j][q]) > 1 || Math.abs(b[j][q] - x[j][q]) > 1) return false; } if (off) n++; } return n;
}

async function compare(c) {
  const t0 = Date.now(), pages = await Promise.all(files.map(f => open(f, c))), loaded = Date.now(), now = [new Map(), new Map()], count = [0, 0]; let frame = 0, pics = 0, flicker = 0;
  const finish = async bad => { for (const p of pages) await p.context().close(); return { bad, frame, pics, items: now[0].size, flicker, load: loaded - t0, all: Date.now() - t0 }; };
  const both = f => Promise.all(pages.map(f)), shoot = () => both(p => p.screenshot()), keep = (what, shots) => { mkdirSync(OUT, { recursive: true }); return shots.map((s, i) => { const f = `${OUT}/${c.name}_${what}_${i ? 'new' : 'old'}.png`; writeFileSync(f, s); return f; }); };
  const gods = await both(p => p.evaluate(() => !!window.__god)), steps = c.kind === 'flow' ? flow(c, gods[0] && gods[1]) : match(c);
  if (c.kind === 'flow' && gods[0] !== gods[1]) { console.log(`不同  ${c.name}：只有${gods[0] ? '旧' : '新'}版有观战（window.__god）`); return finish(true); } if (c.kind === 'flow' && !gods[0]) console.log(`注意  ${c.name}：两版都没有观战，这一段没有走`);
  for (const [title, total, acts, { ms = F, shots = [], apart = false } = {}] of steps) for (let from = 0; from < total;) {
    // pieces of at most 30 frames, cut where a picture is due. apart: the first frame alone, then the browser gets a moment, because entering a match goes through promises
    const n = Math.min(30, total - from, ...shots.filter(s => s > from).map(s => s - from), apart && from === 0 ? 1 : 30), due = shots.includes(from + n), ran = await both(p => p.evaluate(a => window.__same.run(...a), [n, ms, acts, from, due])), got = ran.map(r => r.all); if (apart && from === 0) await nap(60);
    for (let i = 0; i < n; i++) {
      const touched = new Set(); got.forEach((g, k) => { const l = g[i]; for (let j = 0; j < l.length; j += 2) { now[k].set(l[j], l[j + 1]); touched.add(l[j]); } count[k] += l.length / 2; }); const off = [...touched].filter(k => now[0].get(k) !== now[1].get(k)); if (!off.length) continue;
      const at = frame + i + 1; console.log(`不同  ${c.name}：第 ${at} 帧（${title}，这一段的第 ${from + i + 1} 帧），${off.length} 项不一样。第一项：`);
      for (const [j, k] of off.slice(0, 12).entries()) {
        let [a, b] = now.map(m => m.get(k)); if (typeof a === 'string' && typeof b === 'string' && a[0] === '#' && b[0] === '#') [a, b] = part(...await both(p => p.evaluate(([k, at]) => window.__same.text(k, at), [k, at]))); else if (k === 'sound calls') { [a, b] = [a, b].map(s => s || '（没有）'); }
        else if (k.startsWith('scene')) { const [x, y] = await both(p => p.evaluate(k => window.__same.facts(k), k)); const d = [...new Set([...Object.keys(x ?? {}), ...Object.keys(y ?? {})])].filter(q => x?.[q] !== y?.[q]); a = x ? d.map(q => `${q}=${x[q]}`).join(' ') : undefined; b = y ? d.map(q => `${q}=${y[q]}`).join(' ') : undefined; }
        console.log(`${j ? '      还有' : '      '}  ${k}\n          旧：${say(a)}\n          新：${say(b)}`); }
      if (off.length > 12) console.log(`      …另外 ${off.length - 12} 项`); frame = at; console.log(`      当时的画面（这一小段走完后）：${keep('diff', await shoot()).join('  ')}`); return finish(true);
    }
    frame += n; from += n;
    if (due) {      // the canvas by itself, exactly as the frame left it; then the interface without the canvas
      pics++; if (PICS) keep(String(frame).padStart(4, '0'), await shoot()); const same = await canvas(both, ran.map(r => r.sums)); flicker += same || 0;
      if (same === false) { const s = await shoot(), d = await pixels(pages[0], ...s); console.log(`不同  ${c.name}：第 ${frame} 帧（${title}）的画面，数字都一样；截图里 ${d.n} 个像素不一样（共 ${d.of}），最多差 ${d.most}/255\n      ${keep('diff', s).join('  ')}`); return finish(true); }
      const veil = on => both(p => p.evaluate(on => { window.__same.renderer.domElement.style.visibility = on ? 'hidden' : ''; }, on)), bare = async () => { await veil(true); const s = await shoot(); await veil(false); return s; }, s = await bare();
      if (!s[0].equals(s[1])) { const d = await pixels(pages[0], ...s); if (d.n && d.most <= 1 && d.n <= 200) { const more = [[], []]; for (let k = 0; k < 9; k++) (await bare()).forEach((q, i) => more[i].push(q)); if (await settled(pages[0], s, more)) { flicker += d.n; d.n = 0; } } if (d.n) { console.log(`不同  ${c.name}：第 ${frame} 帧（${title}）的界面，数字和文字都一样；${d.n} 个像素不一样（共 ${d.of}），最多差 ${d.most}/255\n      ${keep('diff', s).join('  ')}`); return finish(true); } }
    }
  }
  const [a, b] = pages.map(p => [...new Set(p.log)].join(' | ')); if (a || b) { console.log(`出错  ${c.name}：页面报了错，后面的比较不完整\n      旧：${a.slice(0, 600) || '没有'}\n      新：${b.slice(0, 600) || '没有'}`); return finish(true); } return finish(false);
}

/* ---------- --heap ---------- */
/** Bytes a frame, five stretches of 600 frames in a fresh page. The match is the same one in every build, so stretch k can be held against stretch k. */
async function heap(file, c) {
  const p = await open(file, c), out = await p.evaluate(() => { const W = window.__same, r = [], used = () => performance.memory.usedJSHeapSize; __hold(true); W.bare(600); for (let k = 0; k < 5; k++) { let sum = 0; for (let j = 0; j < 10; j++) { gc(); const a = used(); W.bare(60); sum += used() - a; } r.push(sum / 600); } return r; }); if (p.log.length) throw new Error(p.log.join(' | ')); await p.context().close(); return out;
}
const middle = a => [...a].sort((x, y) => x - y)[a.length >> 1], kb = v => (v / 1024).toFixed(2);

let bad = 0; const began = Date.now();
try {
  if (HEAP) for (const c of only ? chosen : chosen.filter(c => c.name === 'shanghai-night-pad')) {
    // old, new, old, new, old: how far the old one is from itself is how far the new one may be
    const t0 = Date.now(), runs = [[], []]; for (const k of [0, 1, 0, 1, 0]) runs[k].push(await heap(files[k], c)); const mid = runs.map(r => r.map(middle)), [o, n] = mid.map(middle), swing = Math.max(...mid[0]) - Math.min(...mid[0]), more = n - o, fail = more > swing; if (fail) bad++;
    console.log(`${fail ? '变多' : '一样'}  ${c.name}：每帧分配 旧 ${kb(o)} KB，新 ${kb(n)} KB，相差 ${kb(more)} KB（${(more / o * 100).toFixed(2)} %）；旧版自己几次之间差 ${kb(swing)} KB（${(swing / o * 100).toFixed(2)} %）；用了 ${((Date.now() - t0) / 1000).toFixed(0)} 秒`);
    for (const k of [0, 1]) for (const r of runs[k]) console.log(`      ${k ? '新' : '旧'}  五段：${r.map(kb).join('  ')}`);
  } else for (const c of chosen) {
    const r = await compare(c); if (r.bad) bad++; console.log(`${r.bad ? '不同' : '一样'}  ${c.name}：${r.frame} 帧，${r.items} 项数字，${r.pics} 张图${r.flicker ? `（显卡自己画两遍就会差 1/255 的像素 ${r.flicker} 个，不算）` : ''}；加载 ${(r.load / 1000).toFixed(0)} 秒，一共 ${(r.all / 1000).toFixed(0)} 秒`);
  }
} catch (e) { bad++; console.log('出错 ', e.stack ?? e); } finally { await browser.close(); }
console.log(bad ? `${bad} 个组合不一样` : `全部一样（${((Date.now() - began) / 1000).toFixed(0)} 秒）`); process.exit(bad ? 1 : 0);
