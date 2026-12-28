// 模型从哪来：先用烘焙好的（docs/play/assets/models.js，用 <script> 加载，所以双击 index.html 也行），没有就现场生成。
import { LIVE, generate } from './live.js';
import { decode, PACK } from './pack.js';

const cache = new Map(), patches = new Map(), stand = new Map(), key = (id, v) => id + JSON.stringify(v); let pack = null;
export const stats = { baked: 0, live: 0, missing: [] };        // 启动后看这里：live 应该是 0
/** 给 stamp 用的一份模型。同一个变体只做一次。 */
export function proto(id, v = {}) {
  id = stand.get(id) ?? id; const k = key(id, v); let t = cache.get(k); if (t) return t;
  if (pack && !patches.has(id)) t = decode(pack, id, v); if (t) stats.baked++; else { stats.live++; stats.missing.push(k); t = generate(id, v, patches.get(id)); }
  cache.set(k, t); return t;
}
/** 素材台用：临时盖上参数，之后的 proto 都现场生成。null 恢复。 */
export function override(id, patch) { patch ? patches.set(id, patch) : patches.delete(id); for (const k of [...cache.keys()]) if (k.startsWith(id + '{')) cache.delete(k); }
/** 顶替（C-086）：fn 运行期间，要 id 的地方拿到的是 as 的模型。素材台用它让军械体系的游隼、灯芯直接跑 models.js 里现役单位的动作代码。 */
export function standIn(id, as, fn) { stand.set(id, as); try { return fn(); } finally { stand.delete(id); } }
export const has = id => id in LIVE;

/** 等烘焙包到位并解开。包在 globalThis.LSPACK 里；页面没有它、浏览器太旧、版本不对，都直接返回，由现场生成顶上。 */
export async function loadModels(wait = 8000) {
  if (new URLSearchParams(globalThis.location?.search ?? '').get('bake') === '0' || typeof DecompressionStream === 'undefined') return false;
  const tag = typeof document === 'undefined' ? null : document.querySelector('script[data-pack=models]'); let dead = !tag; tag?.addEventListener('error', () => { dead = true; });
  for (const t0 = performance.now(); !globalThis.LSPACK?.models; ) { if (dead || performance.now() - t0 > wait) return false; await new Promise(r => setTimeout(r, 15)); }
  const { version, data } = globalThis.LSPACK.models; if (version !== PACK) { console.warn('烘焙包版本不对，改为现场生成'); return false; }
  const s = atob(data), z = new Uint8Array(s.length); for (let i = 0; i < z.length; i++) z[i] = s.charCodeAt(i); globalThis.LSPACK.models = null;
  const raw = new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
  const n = new DataView(raw.buffer).getUint32(0, true); pack = { dir: JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + n))), bytes: raw.subarray(4 + n) }; return true;
}
export function usePack(p) { pack = p; cache.clear(); }
