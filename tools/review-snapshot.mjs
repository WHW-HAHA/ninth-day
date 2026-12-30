// Refresh the reviewers' folder: a clean copy of a commit (finished work only) plus the accepted pictures.
//   node tools/review-snapshot.mjs [commit]      (default HEAD; only the main session runs it)
// E:\ninth-day\archive\review is a git worktree, so half-done files of running agents never appear in it.
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = 'E:/ninth-day', OUT = 'E:/ninth-day/archive/review', rev = process.argv[2] ?? 'HEAD';
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8' }).trim();
const sha = git('rev-parse', '--short', rev);
if (!fs.existsSync(OUT)) git('worktree', 'add', '--detach', OUT, sha); else execFileSync('git', ['checkout', '-q', '--detach', sha], { cwd: OUT });
if (!fs.existsSync(`${OUT}/node_modules`)) execFileSync('cmd', ['/c', 'mklink', '/J', 'E:\\ninth-day\\archive\\review\\node_modules', 'E:\\ninth-day\\node_modules']);
// the accepted pictures (docs/for-review/gallery.json: { "<folder in gallery>": ["<glob-like prefix under docs/play/draft>", ...] })
const list = JSON.parse(fs.readFileSync(`${OUT}/docs/for-review/gallery.json`, 'utf8')); const G = `${OUT}/gallery`; fs.rmSync(G, { recursive: true, force: true }); let n = 0;
for (const [to, froms] of Object.entries(list)) for (const f of froms) {
  const dir = path.posix.dirname(f), pre = path.posix.basename(f).replace(/\*$/, ''), src = `${ROOT}/docs/play/draft/${dir}`; if (!fs.existsSync(src)) { console.log('missing', f); continue; }
  for (const name of fs.readdirSync(src)) if (name.startsWith(pre) && /\.(jpg|png|webp)$/i.test(name)) { fs.mkdirSync(`${G}/${to}`, { recursive: true }); fs.copyFileSync(`${src}/${name}`, `${G}/${to}/${name}`); n++; }
}
// the playable build the user has
if (fs.existsSync(`${ROOT}/docs/test/version.json`)) { fs.rmSync(`${OUT}/play`, { recursive: true, force: true }); fs.cpSync(`${ROOT}/docs/test`, `${OUT}/play`, { recursive: true }); }
fs.writeFileSync(`${OUT}/SNAPSHOT.txt`, `commit ${sha}\n${git('log', '-1', '--format=%s', sha)}\nmade ${new Date().toISOString().slice(0, 16).replace('T', ' ')}\npictures ${n}\nplay/ = docs/test (${fs.existsSync(`${ROOT}/docs/test/version.json`) ? JSON.parse(fs.readFileSync(`${ROOT}/docs/test/version.json`, 'utf8')).commit : 'none'})\n`);
console.log(`review folder at ${sha}: ${n} pictures`);
