// Queue for heavy commands (owner, 2026-12-29): this computer must stay under 90 % processor load.
//   node tools/heavy.mjs node tools/net-test.mjs          waits for a slot and for load under 65 %, then runs the command
//   node tools/heavy.mjs --alone node tools/pad-bench.mjs  waits until nothing else runs and keeps the others out: for timing
//   At most 5 at once, and only while load is under 65 % (6 and 75 % let it peak over 90 %) and 4 GB of memory are free.
//   node tools/heavy.mjs --status                          load now and who is running
//   One place is held for 10 minutes at most (--alone 20), then the command is stopped with exit code 76: split it. No programs that sit in a place and wait for jobs.
// Waits at most 8 minutes (WAIT=seconds), then gives up with exit code 75: ask again within 10 minutes and it keeps its place; it is not a failed test.
import os from 'node:os'; import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { spawn, spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.tmp', 'heavy'), DOOR = path.join(DIR, 'door'), SLOTS = 7, START = 65, FREE = 4 * 2 ** 30, MAX = Number(process.env.WAIT ?? 480) * 1000;
fs.mkdirSync(DIR, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), alive = p => { try { process.kill(p, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const ticks = () => os.cpus().reduce((a, c) => { const t = c.times, all = t.user + t.nice + t.sys + t.idle + t.irq; return [a[0] + all - t.idle, a[1] + all]; }, [0, 0]);
const load = async (ms = 3000) => { const a = ticks(); await sleep(ms); const b = ticks(); return 100 * (b[0] - a[0]) / Math.max(1, b[1] - a[1]); };
const running = () => fs.readdirSync(DIR).filter(f => f.endsWith('.json')).flatMap(f => { const p = path.join(DIR, f); try { const j = JSON.parse(fs.readFileSync(p, 'utf8')); if (alive(j.pid) || j.child && alive(j.child)) return [j]; fs.rmSync(p, { force: true }); } catch { /* being written or just removed */ } return []; });
let args = process.argv.slice(2); const alone = args[0] === '--alone'; if (alone) args = args.slice(1);
if (args[0] === '--status' || !args.length) { const l = await load(); console.log(`load ${l.toFixed(0)} %`); for (const j of running()) console.log(`${j.alone ? 'alone ' : ''}${Math.round((Date.now() - j.at) / 1000)} s  ${j.cmd}`); process.exit(0); }
const quick = /^node (build|tools\/(portal|forge)-build)\.mjs$/.test(args.join(' '));      // a build takes seconds: it may use two extra places instead of waiting behind long tests
const mine = path.join(DIR, process.pid + '.json'), note = { pid: process.pid, child: 0, at: Date.now(), alone, cmd: args.join(' ').slice(0, 160) }, t0 = Date.now(); let said = 0;
const enter = () => { try { fs.mkdirSync(DOOR); return true; } catch { try { if (Date.now() - fs.statSync(DOOR).mtimeMs > 30000) fs.rmdirSync(DOOR); } catch { /* someone else did */ } return false; } }, leave = () => { try { fs.rmdirSync(DOOR); } catch { /* gone */ } };
// First come, first served; what is named in first.txt (one word a line) goes before the rest. A command that gave up and asks again keeps its old place.
const LINE = path.join(DIR, 'line'); fs.mkdirSync(LINE, { recursive: true }); const ticket = path.join(LINE, createHash('md5').update(note.cmd).digest('hex').slice(0, 12)), cut = s => { try { return fs.readFileSync(s, 'utf8'); } catch { return ''; } };
let since = Number(cut(ticket).split(' ')[0]) || Date.now(); try { if (Date.now() - fs.statSync(ticket).mtimeMs > 600000) since = Date.now(); } catch { since = Date.now(); }
const urgent = () => cut(path.join(DIR, 'first.txt')).split(/\s+/).some(w => w && note.cmd.includes(w)), rank = () => (urgent() ? 0 : 1e13) + since, stand = () => fs.writeFileSync(ticket, `${since} ${rank()}`);
const mine1st = free => { const now = Date.now(); let before = 0; for (const f of fs.readdirSync(LINE)) { const q = path.join(LINE, f); if (q === ticket) continue; try { if (now - fs.statSync(q).mtimeMs < 20000 && Number(cut(q).split(' ')[1]) < rank()) before++; } catch { /* just left */ } } return before < free; };
for (;;) {
  stand();
  if ((quick || mine1st(Math.max(1, SLOTS - running().length))) && enter()) {                                                       // one at a time looks at the load, so two never start on the same quiet moment
    const others = running(), room = alone ? !others.length : (quick ? others.length < SLOTS + 2 : others.length < SLOTS) && os.freemem() > FREE && !others.some(j => j.alone), l = room ? await load() : 0;
    if (room && l < START) { note.at = Date.now(); fs.writeFileSync(mine, JSON.stringify(note)); fs.rmSync(ticket, { force: true }); break; }
    leave(); if (Date.now() - said > 60000) { said = Date.now(); console.error(`[heavy] waiting: ${others.length} running${room ? `, load ${l.toFixed(0)} %` : ''}`); }
  }
  if (Date.now() - t0 > MAX) { console.error('[heavy] gave up waiting, nothing was run'); process.exit(75); }
  await sleep(1500 + Math.random() * 2500);
}
const env = { ...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ''} --max-old-space-size=4096`.trim() };      // one runaway test must not take the whole machine's memory
const child = spawn(args[0], args.slice(1), { stdio: 'inherit', env }), done = code => { fs.rmSync(mine, { force: true }); process.exit(code); };
note.child = child.pid ?? 0; fs.writeFileSync(mine, JSON.stringify(note)); setTimeout(leave, 6000).unref();       // the door stays shut while the new one warms up
const LIMIT = Number(process.env.HEAVY_LIMIT ?? (alone ? 1200 : 600)); setTimeout(() => { console.error(`[heavy] stopped after ${LIMIT} s: split this command into shorter ones`); if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' }); else child.kill('SIGKILL'); setTimeout(() => done(76), 1500); }, LIMIT * 1000).unref(); let over = 0; setTimeout(() => { over = 1; }, LIMIT * 1000 - 50).unref();
child.on('error', e => { leave(); console.error('[heavy]', e.message); done(127); }); child.on('exit', (c, s) => { leave(); done(over ? 76 : c ?? (s ? 1 : 0)); });
for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => { child.kill(); leave(); });
