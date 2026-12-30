// The whole set of checks (tools/suite.txt), several at once, each through the queue of heavy.mjs. Main session only, after merging.
//   node tools/suite.mjs                 everything, 4 at a time (JOBS=3 changes it; 8 overloads the machine and fails falsely)
//   node tools/suite.mjs hud portalA     only these;  --list prints the names
// Output of each: .tmp/checks/<name>.txt. Ends with what failed; exit code 1 if anything failed or never got a place. Run it in the background: it takes longer than one tool call.
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), OUT = path.join(ROOT, '.tmp', 'checks'), want = process.argv.slice(2);
const all = fs.readFileSync(path.join(ROOT, 'tools', 'suite.txt'), 'utf8').split(/\r?\n/).filter(l => l.trim() && !l.startsWith('#')).map(l => { const [name, ...w] = l.trim().split(/\s+/), env = {}; while (/^[A-Z_]+=/.test(w[0])) { const [k, ...v] = w.shift().split('='); env[k] = v.join('='); } return { name, env, cmd: w }; });
if (want.includes('--list')) { console.log(all.map(j => j.name).join(' ')); process.exit(0); }
const odd = want.filter(w => !all.some(j => j.name === w)); if (odd.length) { console.error('no such check: ' + odd.join(' ')); process.exit(2); }
const jobs = want.length ? all.filter(j => want.includes(j.name)) : all, missing = jobs.filter(j => !fs.existsSync(path.join(ROOT, j.cmd[1]))); if (missing.length) { console.error('no such file: ' + missing.map(j => j.cmd[1]).join(' ')); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });
const once = (j, file) => new Promise(done => { const fd = fs.openSync(file, 'w'), p = spawn(process.execPath, ['tools/heavy.mjs', ...j.cmd], { cwd: ROOT, env: { ...process.env, ...j.env }, stdio: ['ignore', fd, fd] }); const end = c => { fs.closeSync(fd); done(c); }; p.on('error', () => end(1)); p.on('close', c => end(c ?? 1)); });
const bad = [], line = [...jobs], t0 = Date.now();
const worker = async () => { for (let j; (j = line.shift());) { const file = path.join(OUT, j.name + '.txt'), t = Date.now(); let code = 75; for (let n = 0; n < 4 && code === 75; n++) code = await once(j, file);      // 75: the queue had no place yet, nothing ran
  const say = `${code === 0 ? 'ok  ' : code === 75 ? 'NO PLACE' : 'FAIL'} ${j.name}  ${Math.round((Date.now() - t) / 1000)} s${code ? `  exit ${code}  ${path.relative(ROOT, file)}` : ''}`; fs.appendFileSync(file, `\n${say}\n`); console.log(say); if (code) bad.push(j.name); } };
await Promise.all(Array.from({ length: Math.min(Number(process.env.JOBS ?? 4), jobs.length) }, worker));
console.log(`${jobs.length - bad.length} of ${jobs.length} passed in ${Math.round((Date.now() - t0) / 60000)} min${bad.length ? '; not passed: ' + bad.join(' ') : ''}`); process.exit(bad.length ? 1 : 0);
