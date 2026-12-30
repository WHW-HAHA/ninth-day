// 创作素材归档（用户 12-29：「创作素材都保留，我们后面需要生成制作心路历程的视频」）
// 把过程图、录像、声音、草稿页从 .tmp 和 docs/play/draft 等处复制到 E:\ninth-day\archive\making（在主文件夹里，但不进版本库）。
// 只增不删：同名文件内容变了就另存一份（文件名加修改时间），从不覆盖。保留原修改时间，方便排时间线。
// 用法：node tools/keep-making.mjs            全部
//       node tools/keep-making.mjs tmp|draft|docs   只做一部分（可以同时开几个）
//       node tools/keep-making.mjs tmp:1/4          只做第 1 份（共 4 份，按顶层目录分），中断了重跑会接着做
import { readdir, stat, copyFile, utimes, mkdir, appendFile, rename } from 'node:fs/promises';
import { join, extname, dirname, relative, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.MAKING || 'E:/ninth-day/archive/making';
const MEDIA = new Set('.jpg .jpeg .png .webp .gif .svg .mp4 .webm .mov .wav .ogg .mp3 .flac .m4a .glb .blend .psd'.split(' '));
const PAGES = new Set('.html .md .txt'.split(' '));
const SKIP = /^(node_modules|npm-cache|pw|\.git|playwright.*|.*_chromiumdev_profile.*)$/;
const PARTS = {
  tmp: ['.tmp'],
  draft: ['docs/play/draft'],
  docs: ['docs/art', 'docs/style', 'docs/review', 'docs/for-review/shots', 'docs/for-review/findings', 'docs/design/portal'],
};
const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PARTS);

async function* walk(dir) {
  let list; try { list = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of list) {
    if (e.isSymbolicLink()) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP.test(e.name)) yield* walk(p); }
    else if (e.isFile()) yield p;
  }
}
const same = (a, b) => a.size === b.size && Math.abs(a.mtimeMs - b.mtimeMs) < 2000;
const stamp = (t) => new Date(t).toISOString().replace(/[-:]/g, '').slice(0, 15);
const tally = { new: 0, version: 0, kept: 0, failed: 0, bytes: 0 };

async function keep(src) {
  const ext = extname(src).toLowerCase();
  if (!MEDIA.has(ext) && !PAGES.has(ext)) return;
  try {
    const s = await stat(src);
    if (!s.size || (PAGES.has(ext) && s.size > 5e6)) return;
    let dst = join(OUT, 'files', relative(ROOT, src).replace(/^\.tmp/, 'tmp'));
    const old = await stat(dst).catch(() => null);
    if (old) {
      if (same(s, old)) { tally.kept++; return; }
      dst = join(dirname(dst), `${basename(dst, extname(dst))}@${stamp(s.mtimeMs)}${extname(dst)}`);
      if (await stat(dst).catch(() => null)) { tally.kept++; return; }
      tally.version++;
    } else tally.new++;
    await mkdir(dirname(dst), { recursive: true });
    const part = `${dst}.part${process.pid}`;           // 半截文件不会冒充成品
    await copyFile(src, part); await utimes(part, s.atime, s.mtime); await rename(part, dst);
    tally.bytes += s.size;
  } catch (e) { tally.failed++; console.log('失败', relative(ROOT, src), e.code || e.message); }
}

for (const arg of want) {
  const [part, share] = arg.split(':'); const [n, of] = (share || '1/1').split('/').map(Number);
  if (!PARTS[part]) { console.log('没有这一部分：', part); process.exit(1); }
  const files = [];
  for (const d of PARTS[part]) {
    const top = (await readdir(join(ROOT, d), { withFileTypes: true }).catch(() => [])).filter((e) => !SKIP.test(e.name) && !e.isSymbolicLink());
    for (const [k, e] of top.entries()) {
      if (k % of !== n - 1) continue;
      if (e.isDirectory()) for await (const f of walk(join(ROOT, d, e.name))) files.push(f);
      else if (e.isFile()) files.push(join(ROOT, d, e.name));
    }
  }
  let i = 0;
  await Promise.all(Array.from({ length: 8 }, async () => { while (i < files.length) await keep(files[i++]); }));
}
const line = `${new Date().toLocaleString('sv')} ${want.join('+')} 新增 ${tally.new} 改版另存 ${tally.version} 已有 ${tally.kept} 失败 ${tally.failed} 共 ${(tally.bytes / 1e6).toFixed(0)} MB`;
await mkdir(OUT, { recursive: true }); await appendFile(join(OUT, 'log.txt'), line + '\n');
console.log(line); process.exit(tally.failed ? 1 : 0);
