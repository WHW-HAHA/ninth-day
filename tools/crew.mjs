// The duty room: who is working on the project right now, in which group, on what, and how it goes (owner, 2026-12-29).
//   node tools/crew.mjs            serves http://127.0.0.1:4390 on this computer only; Ctrl+C stops it
//   node tools/crew.mjs --state    prints what the page would show, once
// Read-only. It reads the work logs Claude Code keeps for this project, the queue of tools/heavy.mjs and docs/BOARD.md. Nothing is typed in by hand, so it cannot go out of date.
// Tokens: every reply in those logs says what it used; they are added up per person, kind of job and model, and kept in docs/crew/tokens.json, because the logs themselves are cleared after some weeks.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import http from 'node:http'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), HEAVY = path.join(ROOT, '.tmp', 'heavy'), PORT = Number(process.env.PORT ?? 4390);
// the logs lie in a folder named after the project's own; it was E:\last-street until 12-30, and what was done there still counts
const LOGS = [ROOT, 'e:/last-street', 'e:/ninth-day'].map(d => path.join(os.homedir(), '.claude', 'projects', d.replace(/[\\/]+$/, '').replace(/[^A-Za-z0-9]/g, '-').toLowerCase())).filter((d, i, a) => a.indexOf(d) === i), DAY = 864e5;
const LATE = 60, STILL = 12;                 // minutes: a job is cut to fit in an hour; no command may run longer than ten minutes, so twelve without a sign is worth a look

// The owner's review page (/review): docs/crew/review.json says what to look at, every answer is added to docs/crew/verdicts.jsonl and the last one per item counts.
const REVIEW = path.join(ROOT, 'docs', 'crew', 'review.json'), VERDICTS = process.env.VERDICTS ?? path.join(ROOT, 'docs', 'crew', 'verdicts.jsonl'), ITEMS = () => JSON.parse(fs.readFileSync(REVIEW, 'utf8'));
const votes = () => { const o = {}; try { for (const l of fs.readFileSync(VERDICTS, 'utf8').split('\n')) if (l) { const v = JSON.parse(l); o[v.id] = v; } } catch {} return o; };
// what still waits for the owner, counted as the review page counts it: no answer yet, or new pictures since the answer; `chat` is when it was settled in the conversation instead
const asks = () => { try { const v = votes(); return ITEMS().filter(i => !(i.chat && i.chat >= (i.since ?? '')) && (!v[i.id] || (i.since && v[i.id].at < i.since))).map(i => i.title); } catch { return null; } };       // null: the list cannot be read just now
function vote(q, r) {
  const say = (c, o) => { r.writeHead(c, { 'content-type': 'application/json; charset=utf-8' }); r.end(JSON.stringify(o)); };
  if (!/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(q.headers.origin ?? '')) return say(403, { error: 'origin' });       // only this page may answer for the owner
  const list = a => (Array.isArray(a) ? a : []).slice(0, 20).map(x => String(x).slice(0, 40));
  let b = ''; q.setEncoding('utf8'); q.on('data', d => { b += d; if (b.length > 20000) q.destroy(); }).on('end', () => {
    try { const v = JSON.parse(b), i = ITEMS().find(x => x.id === v.id); if (!i || !['yes', 'fix', 'rebuild', 'three', 'drop'].includes(v.say)) return say(400, { error: 'bad' });
      const o = { id: i.id, title: i.title, say: v.say, text: String(v.text ?? '').slice(0, 4000), wrong: list(v.wrong), like: list(v.like), pics: i.pics.map(p => p.f), at: new Date().toISOString() }; fs.appendFileSync(VERDICTS, JSON.stringify(o) + '\n'); say(200, o);
    } catch (e) { say(400, { error: String(e.message) }); }
  });
}

// Which group a job belongs to, read from its title; the first line that fits wins. A title can also say it itself: "开发组：…" or "开发：…"
const GROUPS = [['chief', '指挥'], ['plan', '方案组'], ['film', '拍摄组'], ['dev', '开发组'], ['art', '美术组'], ['review', '评审组']];
const RULES = [['review', /评审/], ['film', /补拍|录像|拍摄|截图/], ['plan', /查资料|收参考图|审视|改造单|方案|查[^修]*耗时|文案|调研|核对/], ['art', /颜色|特效|涂装|模型|小样|Blender|尸潮|灯光|封面|声音/i]];
const groupOf = t => { const said = GROUPS.find(([, n]) => t.startsWith(n) || t.startsWith(n.replace('组', '：'))); return said ? said[0] : (RULES.find(([, r]) => r.test(t)) ?? ['dev'])[0]; };
const NAMES = { dev: '扳手 铆钉 焊枪 千斤 卷尺 螺栓 齿轮 楔子 撬棍 绞盘 砂轮 垫片', art: '炭笔 朱砂 石膏 刮刀 松烟 赭石 靛青 画架', plan: '罗盘 粉笔 探针 听筒 手电 图钉 等高 路标 放大镜 索引 图签 书签 卡片 纸夹 胶水 目录', review: '标尺 红笔 天平 砝码 卡尺 印泥 算盘 准星 铅封 镇纸 水平 刻度', film: '快门 胶卷 测光 三脚 暗房' };
const ROLE = { dev: '开发', art: '美术', plan: '查问题、写方案', film: '拍摄' }, roleOf = (g, t) => g === 'review' ? `${(t.match(/美术|设计|技术/) ?? [''])[0]}评审` : /查资料|收参考图/.test(t) ? '收参考图' : ROLE[g];

// A name stays with a person for good; when a group runs out, the one who left longest ago lends theirs
const CALLED = path.join(ROOT, '.tmp', 'crew', 'names.json'); let called = {}; try { called = JSON.parse(fs.readFileSync(CALLED, 'utf8')); } catch { /* first day */ }

// ---- what somebody is doing, in plain words
const base = p => String(p ?? '').split(/[\\/]/).pop(), PIC = /\.(png|jpe?g|webp)$/i;
const KNOWN = [[/build\.mjs|portal-build|forge-build/, '打包游戏'], [/net-test/, '跑联网测试'], [/sim-test/, '跑规则测试'], [/clip-check/, '量穿模'], [/film\.mjs/, '拍录像'], [/art-sheet|art-check|bake\.mjs/, '出素材图、查素材'], [/portal-(check|shots)/, '检查主页'], [/forge-/, '检查工厂页'], [/hud-(shots|check)/, '拍对局界面'], [/lab-check/, '跑测试空间'], [/webkit-test/, '查 Safari'], [/call-check/, '测呼叫'], [/balance/, '跑平衡局'], [/blender/i, '用 Blender 出图'], [/play\.mjs/, '开浏览器看画面'], [/heavy\.mjs --status/, '看机器忙不忙'], [/git (diff|log|show|status|grep)/, '翻改动记录'], [/\b(grep|rg|find|ls)\b/, '找东西'], [/\b(cat|sed -n|head|tail)\b/, '读文件'], [/\b(python|node)\b/, '跑脚本']];
const doing = (name, i = {}) => {
  if (name === 'Read') return PIC.test(i.file_path) ? `看图 ${base(i.file_path)}` : `读 ${base(i.file_path)}`;
  if (name === 'Edit' || name === 'NotebookEdit') return `改 ${base(i.file_path)}`;
  if (name === 'Write') return `写 ${base(i.file_path)}`;
  if (name === 'Grep' || name === 'Glob') return `找「${String(i.pattern ?? '').slice(0, 28)}」`;
  if (name === 'Bash' || name === 'PowerShell') { const c = String(i.command ?? ''), k = KNOWN.find(([r]) => r.test(c)); return k ? k[1] : '跑命令'; }
  if (name === 'Agent') return `派活：${i.description ?? ''}`;
  if (name === 'SendMessage') return '传话';
  if (/Handback/.test(name)) return '交报告';
  return '用工具';
};

// ---- the logs grow while we look: each is read once and then only its new end. Lines with pictures in them are megabytes, so only short ones are parsed
const seen = new Map();
const follow = (file, from = 0) => {
  const st = fs.statSync(file); let s = seen.get(file);
  if (!s || st.size < s.at) seen.set(file, s = { at: Math.max(0, st.size - (from || st.size)), rest: Buffer.alloc(0), first: 0, last: 0, open: new Map(), acts: [], tools: 0, use: {} });
  if (st.size === s.at) return s;
  const fd = fs.openSync(file, 'r'); let buf = Buffer.alloc(st.size - s.at); buf = buf.subarray(0, fs.readSync(fd, buf, 0, buf.length, s.at)); fs.closeSync(fd); s.at += buf.length;
  buf = Buffer.concat([s.rest, buf]); let a = 0;
  for (let b; (b = buf.indexOf(10, a)) >= 0; a = b + 1) line(s, buf.subarray(a, b));
  s.rest = Buffer.from(buf.subarray(a)); return s;
};
const line = (s, b) => {
  const ends = b.length > 6e5 ? b.subarray(0, 3000).toString() + b.subarray(-3000).toString() : b.toString(), at = Date.parse((ends.match(/"timestamp":"([^"]+)"/g) ?? []).pop()?.slice(13, -1) ?? '');
  if (/"type":"user"/.test(ends) && !ends.includes('"tool_result"')) { if (ends.includes('[Request interrupted by user')) s.over = true; else if (at && s.over) { s.round = at; s.over = false; } }      // sent back for another go: the hour starts again, the wait in between was nobody's work
  if (at) { if (!s.first && /"type":"user"/.test(ends)) s.first = at; s.last = Math.max(s.last, at); }      // the lines before the brief are copies of older ones
  if (ends.includes('"usage":{"input_tokens"')) spend(s, ends);
  if (ends.includes('"tool_result"')) for (const m of ends.matchAll(/"tool_use_id":"([^"]+)"/g)) s.open.delete(m[1]);
  if (b.length > 6e5 || !ends.includes('"tool_use"')) return;
  let o; try { o = JSON.parse(ends); } catch { return; }
  if (o.message?.role !== 'assistant' || !Array.isArray(o.message.content)) return;
  for (const c of o.message.content) if (c.type === 'tool_use') { const act = { at: at || Date.now(), text: doing(c.name, c.input), cmd: /Bash|PowerShell/.test(c.name) ? String(c.input?.command ?? '') : '' }; if (/Handback/.test(c.name)) s.over = true; s.open.set(c.id, act); s.acts.push(act); s.tools++; if (s.acts.length > 12) s.acts.shift(); }
};

// ---- tokens. One reply is several lines with the same id, each with the whole sum so far; a fork's log begins with copies of its parent's lines. So: one id counts once, for the log that had it first
const paid = new Map(), MODEL = { fable: 'Fable', opus: 'Opus', sonnet: 'Sonnet', haiku: 'Haiku' }, modelOf = m => MODEL[(String(m ?? '').match(/fable|opus|sonnet|haiku/) ?? [])[0]] ?? '';
const spend = (s, ends) => {
  const id = ends.match(/"id":"(msg_[^"]+)"/)?.[1], model = modelOf(ends.match(/"model":"([^"]+)"/)?.[1]), u = ends.slice(ends.lastIndexOf('"usage":{"input_tokens"')); if (!id || !model) return;
  const n = k => Number(u.match(new RegExp(`"${k}":(\\d+)`))?.[1] ?? 0), now = [n('input_tokens') + n('cache_creation_input_tokens'), n('output_tokens'), n('cache_read_input_tokens')], had = paid.get(id); if (had && had.s !== s) return;
  const sum = s.use[model] ??= [0, 0, 0], best = now.map((v, i) => Math.max(v, had?.now[i] ?? 0)); best.forEach((v, i) => { sum[i] += v - (had?.now[i] ?? 0); }); paid.set(id, { s, now: best });
};
const BOOK = path.join(ROOT, 'docs', 'crew', 'tokens.json'); let book = {}; try { book = JSON.parse(fs.readFileSync(BOOK, 'utf8')); } catch { /* first day */ }
const add = (a, b) => a.map((v, i) => v + b[i]), total = use => Object.values(use).reduce(add, [0, 0, 0]);
const keep = (rows, chief) => {       // rows: [id, { kind, task, start, end, use }], finished jobs only; the main conversation is brought up to date when one of them comes in (the owner, 12-30: once per finished job, not live)
  let changed = false; for (const [id, r] of rows) if (total(r.use)[1] && JSON.stringify(book[id]) !== JSON.stringify(r)) { book[id] = r; changed = true; }
  if (chief && (changed || !book[chief[0]])) { book[chief[0]] = chief[1]; changed = true; }
  if (changed) { fs.mkdirSync(path.dirname(BOOK), { recursive: true }); fs.writeFileSync(BOOK + '.new', JSON.stringify(book, null, 1)); fs.renameSync(BOOK + '.new', BOOK); }
  const kinds = {}, models = {}, all = Object.values(book);
  for (const r of all) { const k = kinds[r.kind] ??= { n: 0, use: [0, 0, 0] }; k.n++; k.use = add(k.use, total(r.use)); for (const [m, v] of Object.entries(r.use)) { const x = models[m] ??= { n: 0, use: [0, 0, 0] }; x.n++; x.use = add(x.use, v); } }
  const rank = o => Object.entries(o).map(([name, v]) => ({ name, ...v })).sort((a, b) => b.use[0] + b.use[1] - a.use[0] - a.use[1]);
  return { since: Math.min(...all.map(r => r.start).filter(Boolean)), sum: all.reduce((s, r) => add(s, total(r.use)), [0, 0, 0]), kinds: rank(kinds), models: rank(models) };
};

// ---- the machine: load, and who holds a place in the queue for heavy work
let ticks = null, load = 0;
const measure = () => { const t = os.cpus().reduce((a, c) => { const x = c.times, all = x.user + x.nice + x.sys + x.idle + x.irq; return [a[0] + all - x.idle, a[1] + all]; }, [0, 0]); if (ticks && t[1] > ticks[1]) load = Math.round(100 * (t[0] - ticks[0]) / (t[1] - ticks[1])); ticks = t; };
const json = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } }, list = d => { try { return fs.readdirSync(d); } catch { return []; } };
const alive = p => { try { process.kill(p, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const running = () => list(HEAVY).filter(f => f.endsWith('.json')).map(f => json(path.join(HEAVY, f))).filter(j => j && alive(j.pid));
const waiting = () => new Set(list(path.join(HEAVY, 'line')).filter(f => { try { return Date.now() - fs.statSync(path.join(HEAVY, 'line', f)).mtimeMs < 20000; } catch { return false; } }));
const plain = c => c.replace(/["']/g, '').replace(/\s+/g, ' ');
const queued = (cmd, line) => [...cmd.matchAll(/heavy\.mjs\s+(?:--alone\s+)?([^\n|;&>]+)/g)].some(m => { const w = m[1].replace(/\s+2$/, '').trim(); return line.has(createHash('md5').update(plain(w).slice(0, 160)).digest('hex').slice(0, 12)); });

const logs = () => LOGS.flatMap(l => list(l).map(d => path.join(l, d, 'subagents'))).flatMap(d => list(d).filter(f => f.endsWith('.meta.json')).map(f => path.join(d, f.slice(0, -10) + '.jsonl')).filter(f => { try { return Date.now() - fs.statSync(f).mtimeMs < DAY; } catch { return false; } }));
const board = () => { let t = ''; try { t = fs.readFileSync(path.join(ROOT, 'docs', 'BOARD.md'), 'utf8').replace(/\r/g, ''); } catch { /* no board */ } const part = h => (t.split(new RegExp(`^## ${h}.*$`, 'm'))[1] ?? '').split(/^## /m)[0]; return { goal: (part('现在的阶段目标').match(/\*\*(.+?)\*\*/) ?? [])[1] ?? '', next: part('排队').split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2).replace(/[`*]/g, '')) }; };
const nights = () => 4391 + Math.floor(Date.now() / DAY) - Math.floor(Date.UTC(2026, 11, 29) / DAY);

export const state = () => {
  measure(); const now = Date.now(), run = running(), line = waiting(), min = t => Math.floor((now - t) / 60000);
  const main = LOGS.flatMap(l => list(l).filter(f => f.endsWith('.jsonl')).map(f => path.join(l, f))).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0], own = main ? follow(main) : null;       // first, so that what a fork copied from it counts for it
  const people = logs().map(f => ({ f, meta: json(f.replace(/\.jsonl$/, '.meta.json')) })).filter(x => x.meta?.description).map(({ f, meta }) => {
    const s = follow(f), task = meta.description.trim().replace(/（[^）]*）$/, '').replace(/^F\d+\s*/, ''), group = groupOf(task), act = [...s.open.values()].pop(), quiet = (now - Math.max(s.last, fs.statSync(f).mtimeMs)) / 60000;
    let status = 'work', text = act ? act.text : '在想下一步';
    if (meta.finished) { status = 'done'; text = '交了'; }
    else if (s.over) { status = 'done'; text = '停了'; }      // told to stop, or its report is in and only the mark on disk is late: nobody to ring for
    else if (quiet > STILL) { status = 'stuck'; text = `${Math.round(quiet)} 分钟没动静`; }
    else if (act?.cmd.includes('heavy.mjs') && !/heavy\.mjs --status/.test(act.cmd) && !run.some(j => plain(act.cmd).includes(plain(j.cmd))) && queued(act.cmd, line)) { status = 'wait'; text = act.text; }
    return { id: path.basename(f, '.jsonl').slice(6), task, group, role: roleOf(group, task), model: modelOf(meta.model) || Object.keys(s.use)[0] || '', use: s.use, status, text, start: s.first, round: s.round || s.first, again: !!s.round, end: s.last, late: status !== 'done' && min(s.round || s.first) >= LATE, tools: s.tools, acts: s.acts.slice(-8).reverse().map(a => ({ at: a.at, text: a.text })) };
  }).filter(p => p.start).sort((a, b) => a.start - b.start);
  let fresh = 0; for (const p of people) { if (!called[p.id]) { const pool = NAMES[p.group].split(' '), taken = new Map(); for (const q of people) if (called[q.id]) taken.set(called[q.id], Math.max(taken.get(called[q.id]) ?? 0, q.status === 'done' ? q.end : Infinity)); called[p.id] = pool.find(n => !taken.has(n)) ?? pool.reduce((a, b) => taken.get(b) < taken.get(a) ? b : a); fresh++; } p.name = called[p.id]; }
  if (fresh) { fs.mkdirSync(path.dirname(CALLED), { recursive: true }); fs.writeFileSync(CALLED, JSON.stringify(called, null, 1)); }
  const CHIEF = main && `chief ${path.basename(main, '.jsonl').slice(0, 8)}`, spent = keep(people.filter(p => p.status === 'done').map(p => [p.id, { kind: p.role, task: p.task, start: p.start, end: p.end, use: p.use }]), own && [CHIEF, { kind: '主会话', task: '派活、验收、回话', start: own.first, end: own.last, use: { ...own.use } }]);
  if (main) { const s = own, act = [...s.open.values()].filter(a => now - a.at < 6e5).pop(), rest = now - fs.statSync(main).mtimeMs > 9e4 && !act; people.unshift({ id: 'chief', name: '值班长', task: '派活、验收、回你的话', group: 'chief', role: '主会话', model: '', use: book[CHIEF]?.use ?? {}, status: rest ? 'idle' : 'work', text: rest ? '等交付，等你说话' : act?.text ?? '在想下一步', start: 0, end: s.last, late: false, tools: 0, acts: s.acts.slice(-8).reverse().map(a => ({ at: a.at, text: a.text })) }); }
  return { now, night: nights(), load, jobs: run.map(j => ({ cmd: j.cmd, at: j.at })), line: line.size, limit: LATE, asks: asks(), groups: GROUPS, spent, people: people.map(p => ({ ...p, use: total(p.status === 'done' || p.id === 'chief' ? p.use : book[p.id]?.use ?? {}) })), ...board() };
};

// the bell: sleeps beside the main session and ends, which wakes it, as soon as somebody is past the hour or has gone quiet. Each round rings once, then again every half hour; it gives up by itself after four hours
const TOLD = path.join(ROOT, '.tmp', 'crew', 'told.json');
const bell = until => {
  let told = {}; try { told = JSON.parse(fs.readFileSync(TOLD, 'utf8')); } catch { /* nobody yet */ }
  const now = Date.now(), who = state().people.filter(p => p.id !== 'chief' && (p.late || p.status === 'stuck') && now - (told[`${p.id} ${p.round}`] ?? 0) > 18e5);
  if (who.length) { for (const p of who) { told[`${p.id} ${p.round}`] = now; console.log(`该去查：${p.name}（${p.id}）「${p.task}」这一轮 ${Math.floor((now - p.round) / 60000)} 分钟，${p.text}`); } fs.mkdirSync(path.dirname(TOLD), { recursive: true }); fs.writeFileSync(TOLD, JSON.stringify(told)); process.exit(0); }
  if (now > until) { console.log('四小时到了，没有人超时。还有人在干活就再开一次'); process.exit(0); }
  setTimeout(bell, 60000, until);
};
if (process.argv.includes('--watch')) { state(); setTimeout(bell, 1500, Date.now() + 4 * 36e5); }
else if (process.argv.includes('--state')) { state(); setTimeout(() => console.log(JSON.stringify(state(), null, 1)), 800); }
else {
  const page = path.join(ROOT, 'tools', 'crew'), TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
  state();
  http.createServer((q, r) => {
    const u = new URL(q.url, 'http://x').pathname, own = /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(q.headers.host ?? '');       // another site's page must not read this through a borrowed name
    if (!own) { r.writeHead(403); return r.end(); }
    try {
      if (u === '/state') { const b = JSON.stringify(state()); r.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); return r.end(b); }
      if (u === '/spent') { state(); r.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); return r.end(JSON.stringify(Object.values(book))); }       // every job by itself, for the ledger
      if (u === '/review') { const b = fs.readFileSync(path.join(page, 'review.html')); r.writeHead(200, { 'content-type': TYPE['.html'], 'cache-control': 'no-store' }); return r.end(b); }
      if (u === '/review.json') { r.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); return r.end(JSON.stringify({ items: ITEMS(), votes: votes() })); }
      if (u === '/pic') { const f = new URL(q.url, 'http://x').searchParams.get('f'); if (!ITEMS().some(i => i.pics.some(p => p.f === f))) throw 0; const b = fs.readFileSync(path.join(ROOT, f)); r.writeHead(200, { 'content-type': { '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.m4a': 'audio/mp4' }[path.extname(f)] ?? 'application/octet-stream', 'cache-control': 'max-age=60' }); return r.end(b); }
      if (u === '/vote' && q.method === 'POST') return vote(q, r);
      const f = path.join(page, u === '/' ? 'index.html' : path.basename(u)); const b = fs.readFileSync(f); r.writeHead(200, { 'content-type': TYPE[path.extname(f)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); r.end(b);
    } catch (e) { r.writeHead(u === '/state' ? 500 : 404); r.end(String(u === '/state' ? e.message : 'not here')); }
  }).on('error', e => { console.error(e.code === 'EADDRINUSE' ? `已经开着了：http://127.0.0.1:${PORT}` : e.message); process.exit(1); }).listen(PORT, '127.0.0.1', () => console.log(`值班室：http://127.0.0.1:${PORT}`));
}
