// 烘焙：node tools/bake.mjs [编号…] [--force]
// 不带编号：只重做生成函数、参数或颜色有变化的。结果合成一个包 docs/play/assets/models.js（普通 <script>，双击网页也能读），并更新素材台数据。
import { deflateRawSync } from 'node:zlib'; import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url';
import { ROOT, art, at, inputHash, readJson, sha, writeData } from './art-lib.mjs';

export async function bake({ ids = [], force = false, quiet = false } = {}) {
  const t0 = Date.now(), A = await art(), dir = at('.tmp/bake'), stats = readJson('.tmp/bake/stats.json', {}), all = [], did = []; mkdirSync(dir, { recursive: true }); mkdirSync(at('docs/play/assets'), { recursive: true });
  for (const i of ids) if (!A.byId(i)) throw new Error(`登记表里没有 ${i}`);
  const pal = d => (d ? A.DAYPAL : A.STYLES.A.pal);
  for (const a of A.CATALOG) {
    if (a.from === 'note') continue; const h = inputHash(a), file = `${dir}/${a.id}`, fresh = stats[a.id]?.input === h && stats[a.id].format === A.PACK && (a.from === 'parts' || existsSync(file + '.bin'));
    if (!fresh || force || ids.includes(a.id)) {
      did.push(a.id);
      if (a.from === 'parts') { const st = { input: h, format: A.PACK, tris: 0 }; const seen = []; for (const day of a.look === 'day' ? [true] : a.look === 'night' ? [false] : [false, true]) { const b = a.make(pal(day), day); let n = 0; for (const q of Object.values(b.parts)) { n += q.p.length / 9; seen.push(JSON.stringify([q.p.map(v => +v.toFixed(3)), q.c.map(v => +v.toFixed(4))])); } st.tris = Math.max(st.tris, n); st[day ? 'trisDay' : 'trisNight'] = n; } st.shape = sha(...seen); stats[a.id] = st; continue; }
      const out = A.newOut(), dirs = {}, look = []; let tris = 0, fxTris = 0, verts = 0;
      for (const v of A.variantsOf(a)) {
        const t = A.generate(a.id, a.team ? { ...v, team: '#ffffff' } : v), twin = a.team ? A.generate(a.id, { ...v, team: '#000000' }) : null, like = a.diff?.(v), o = like ? A.encodeLike(t, A.generate(a.id, like), A.variantKey(like), out) : A.encode(t, twin, out); dirs[A.variantKey(v)] = o; for (const g of [t.g, t.fg, twin?.g]) if (g) for (const k in g.attributes) look.push(Buffer.from(g.attributes[k].array.buffer)); look.push(JSON.stringify([t.at, t.bones])); tris = Math.max(tris, t.tris); fxTris = Math.max(fxTris, t.fxTris); verts = Math.max(verts, o.body.n);
      }
      const raw = out.bytes(); writeFileSync(file + '.bin', raw); writeFileSync(file + '.json', JSON.stringify(dirs)); stats[a.id] = { input: h, format: A.PACK, tris, fxTris, verts, bytes: deflateRawSync(raw, { level: 9 }).length + deflateRawSync(JSON.stringify(dirs)).length, shape: sha(...look) };
    }
  }
  // 合包：[目录长度][目录 JSON][数据]，整体压缩后转成 base64
  let base = 0; const dirAll = {}; for (const a of A.CATALOG) if (a.from === 'live' && a.pack !== false) { const raw = readFileSync(`${dir}/${a.id}.bin`), d = JSON.parse(readFileSync(`${dir}/${a.id}.json`, 'utf8')); for (const o of Object.values(d)) for (const m of [o.body, o.fx]) if (m) for (const k in m.at) m.at[k] += base; dirAll[a.id] = d; all.push(raw); base += raw.length; }
  const head = Buffer.from(JSON.stringify(dirAll)), n = Buffer.alloc(4); n.writeUInt32LE(head.length); const z = deflateRawSync(Buffer.concat([n, head, ...all]), { level: 9 });
  const text = `(globalThis.LSPACK??={}).models={version:${A.PACK},data:"${z.toString('base64')}"};\n`, target = at('docs/play/assets/models.js'); if (!existsSync(target) || readFileSync(target, 'utf8') !== text) writeFileSync(target, text);
  stats.$pack = { bytes: z.length, file: text.length, raw: base }; writeFileSync(`${dir}/stats.json`, JSON.stringify(stats, null, 1)); writeData(A, stats);
  if (!quiet) for (const id of did) { const s = stats[id]; console.log(id.padEnd(22), String(s.tris).padStart(6), '三角形', s.bytes ? `${(s.bytes / 1024).toFixed(1)} KB` : ''); }
  console.log(`烘焙 ${did.length} 个，其余没变；模型包压缩后 ${(z.length / 1024).toFixed(0)} KB（展开 ${(base / 1024).toFixed(0)} KB），用时 ${Date.now() - t0} 毫秒`); return { A, stats, did };
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) { process.chdir(ROOT); const a = process.argv.slice(2); await bake({ ids: a.filter(x => !x.startsWith('--')), force: a.includes('--force') }); }
