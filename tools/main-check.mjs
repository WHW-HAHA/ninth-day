// Is src/game/main.js still taken apart the way the plan says (docs/design/plans/main-split.md, 3 and 5.3)? Reads the files only, no browser.
//   node tools/main-check.mjs [folder, default src/game]
// The rules hold from the moment run.js exists in that folder. Before that it only prints how things stand and ends with 0.
// Exit code 0: fine, or not taken apart yet. 1: a rule is broken; every place is listed with its line. 2: no such folder.
// It works on words of the program, not on lines of text, so what stands in comments and strings does not count.
import { readFileSync, existsSync } from 'node:fs'; import { resolve, basename } from 'node:path'; import { fileURLToPath } from 'node:url';

const DIR = resolve(process.argv[2] ?? fileURLToPath(new URL('../src/game', import.meta.url))), LINES = 120, WIDE = 240;
/** The files main.js is taken apart into. Those that are not there yet are left out. */
const FILES = ['run', 'night', 'lamps', 'crowd-feed', 'news', 'ending', 'controls', 'lens', 'quality', 'match', 'front', 'boot', 'extras', 'probe', 'portraits'].map(n => n + '.js');
/** Who may write which key of `run` (3.1). run.js itself only says that they exist. */
const RUN = { time: ['main'], session: ['match'], menu: ['match'], finish: ['ending'], result: ['ending'], tier: ['quality'], mapHeld: ['controls'], snapNext: ['match', 'quality', 'lens'], lightsDue: ['main', 'quality'], hold: ['probe'], storm: ['lamps'] };
/** snapNext: who may switch it on and who off. */
const SNAP = { true: ['match', 'quality'], false: ['lens'] };
/** `game` is filled while loading and then left alone, but for the crowd, which is made anew when the quality changes. */
const GAME = { horde: ['crowd-feed'], '*': ['main', 'boot'] };

if (!existsSync(DIR)) { console.log(`没有这个文件夹：${DIR}`); process.exit(2); }
const read = f => readFileSync(`${DIR}/${f}`, 'utf8'), lines = s => s.replace(/\r?\n$/, '').split(/\r?\n/);
const wide = s => lines(s).map((l, i) => [i + 1, l.length]).filter(([, n]) => n > WIDE);

/* ---------- words ---------- */
const PAIR = { ')': '(', ']': '[', '}': '{' }, VALUE = /^(?:[\w$]|['"`)\]}])/, BEFORE = new Set(['return', 'typeof', 'case', 'in', 'of', 'delete', 'void', 'throw', 'new', 'else', 'do', 'await', 'yield', 'instanceof']);
const SIGN = /^(?:>>>=|\.\.\.|===|!==|\*\*=|<<=|>>=|>>>|&&=|\|\|=|\?\?=|=>|==|!=|<=|>=|&&|\|\||\?\?|\?\.(?!\d)|\+\+|--|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|<<|>>|\*\*|[{}()[\];,<>+\-*/%&|^!~?:=.@#])/;
/** [{ s: word, line }]. Strings become '' and regular expressions too; what stands in ${ } of a template counts as program. */
function words(src) {
  const out = [], open = []; let i = 0, line = 1; const add = s => out.push({ s, line }), skip = n => { for (const e = i + n; i < e; i++) if (src[i] === '\n') line++; };
  const template = () => { for (; i < src.length;) { if (src[i] === '\\') skip(2); else if (src[i] === '`') { skip(1); return; } else if (src.startsWith('${', i)) { skip(2); add('('); open.push('$'); return; } else skip(1); } };
  while (i < src.length) {
    const c = src[i], rest = src.slice(i, i + 4); if (/\s/.test(c)) { skip(1); continue; }
    if (rest.startsWith('//')) { const e = src.indexOf('\n', i); skip((e < 0 ? src.length : e) - i); continue; } if (rest.startsWith('/*')) { const e = src.indexOf('*/', i + 2); skip((e < 0 ? src.length : e + 2) - i); continue; }
    if (c === '"' || c === "'") { add("''"); let e = i + 1; while (e < src.length && src[e] !== c) e += src[e] === '\\' ? 2 : 1; out.at(-1).text = src.slice(i + 1, e); skip(e + 1 - i); continue; }
    if (c === '`') { add("''"); skip(1); template(); continue; }
    if (c === '}' && open.at(-1) === '$') { open.pop(); add(')'); skip(1); template(); continue; }
    const w = /^[\p{L}\p{N}_$]+(?:\.\d+(?:e[+-]?\d+)?)?/u.exec(src.slice(i, i + 200)); if (w) { const s = /^\d/.test(w[0]) ? w[0] : w[0].split('.')[0]; add(s); skip(s.length); continue; }
    const p = out.at(-1)?.s; if (c === '/' && !(p && VALUE.test(p) && !BEFORE.has(p))) { let e = i + 1, set = false; for (; e < src.length && (src[e] !== '/' || set); e++) { if (src[e] === '\\') e++; else if (src[e] === '[') set = true; else if (src[e] === ']') set = false; } e++; while (/[a-z]/.test(src[e] ?? '')) e++; add("''"); skip(e - i); continue; }
    const s = SIGN.exec(rest)?.[0] ?? c; if (s === '{') open.push('{'); else if (s === '}') open.pop(); add(s); skip(s.length);
  }
  return out;
}
/** Marks every word that only runs when somebody calls: the bodies of functions, methods and arrows. The rest runs as the file is loaded. */
function later(w) {
  const mate = [], stack = []; w.forEach((o, i) => { if ('([{'.includes(o.s)) stack.push(i); else if (PAIR[o.s]) { const a = stack.pop(); if (a !== undefined) { mate[a] = i; mate[i] = a; } } });
  const off = new Uint8Array(w.length), shut = (a, b) => off.fill(1, a, b);
  for (let i = 0; i < w.length; i++) {
    if (w[i].s === '=>') {      // up to the end of the block, or of the expression
      let e = i + 1; if (w[e]?.s === '{') e = mate[e] ?? w.length; else for (; e < w.length && ![',', ';', ')', ']', '}'].includes(w[e].s); e++) { if (mate[e] > e) e = mate[e]; if (w[e + 1] && w[e + 1].line > w[e].line && /^(?:const|let|var|function|class|export|import|if|for|while|return)$/.test(w[e + 1].s)) { e++; break; } } shut(i, e);
    } else if (w[i].s === '{' && w[i - 1]?.s === ')') { const a = mate[i - 1], k = w[a - 1]?.s; if (!['if', 'for', 'while', 'switch', 'catch', 'with', 'await'].includes(k)) shut(i, mate[i] ?? w.length); }
  }
  return off;
}

/* ---------- the rules ---------- */
const SET = new Set(['=', '+=', '-=', '*=', '/=', '%=', '**=', '&=', '|=', '^=', '<<=', '>>=', '>>>=', '&&=', '||=', '??=']);
const bad = [], fail = (f, line, what) => bad.push(`${f}${line ? ':' + line : ''}  ${what}`), who = f => f.replace('.js', ''), names = a => a.map(n => n + '.js').join('、');
function writes(f, w) {
  for (let i = 0; i < w.length; i++) {
    const o = w[i].s, before = w[i - 1]?.s; if (o !== 'run' && o !== 'game' || before === '.' || before === '?.') continue;
    if (w[i + 1]?.s === '=' && !['const', 'let', 'var'].includes(before)) fail(f, w[i].line, `不能整个换掉 ${o}`);
    if (before === '(' && w[i - 2]?.s === 'assign' && w[i + 1]?.s === ',') { fail(f, w[i].line, `不能用 Object.assign 写 ${o}：看不出写了哪些键`); continue; }
    let key, e; if (w[i + 1]?.s === '.') { key = w[i + 2]?.s; e = i + 3; } else if (w[i + 1]?.s === '[') { key = w[i + 2]?.text; e = i + 4; if (key === undefined || w[i + 3]?.s !== ']') { let d = 0, k = i + 1; do { if (w[k].s === '[') d++; else if (w[k].s === ']') d--; k++; } while (d && k < w.length); if (SET.has(w[k]?.s)) fail(f, w[i].line, `不能用算出来的名字写 ${o}[…]`); continue; } } else continue;
    // also run.a = in a list being taken apart, [run.a, run.b] = …
    const sign = w[e]?.s, step = sign === '++' || sign === '--' || before === '++' || before === '--' || before === 'delete', list = !SET.has(sign) && !step && taken(w, i); if (!SET.has(sign) && !step && !list) continue;
    if (o === 'run') { const may = RUN[key]; if (!may) { fail(f, w[i].line, `run 没有 ${key} 这个键，不许加新键`); continue; } if (!may.includes(who(f))) { fail(f, w[i].line, `run.${key} 只许 ${names(may)} 写`); continue; }
      if (key === 'snapNext' && sign === '=' && SNAP[w[e + 1]?.s] && !SNAP[w[e + 1].s].includes(who(f))) fail(f, w[i].line, `run.snapNext 设成 ${w[e + 1].s} 只许 ${names(SNAP[w[e + 1].s])}`); }
    else { const may = GAME[key] ?? GAME['*']; if (!may.includes(who(f))) fail(f, w[i].line, `game.${key} 只许 ${names(may)} 写`); }
  }
}
/** Is word i inside [ … ] or { … } that something is assigned to. */
function taken(w, i) { let d = 0, k = i; for (; k >= 0; k--) { const s = w[k].s; if (PAIR[s]) d++; else if ('([{'.includes(s)) { if (!d) break; d--; } else if (s === ';' && !d) return false; } if (k < 0 || w[k].s === '(' || w[k - 1] && VALUE.test(w[k - 1].s) && !BEFORE.has(w[k - 1].s) && w[k].s === '[') return false; d = 0; for (; k < w.length; k++) { if ('([{'.includes(w[k].s)) d++; else if (PAIR[w[k].s] && !--d) return w[k + 1]?.s === '='; } return false; }
/** run.js names every key once; none may be missing and none may be new. */
function keys(w) {
  const i = w.findIndex((o, k) => o.s === 'run' && w[k + 1]?.s === '=' && w[k + 2]?.s === '{'); if (i < 0) { fail('run.js', 0, '找不到 run = { … }'); return; } const found = []; let d = 0;
  for (let k = i + 2; k < w.length; k++) { const s = w[k].s; if ('([{'.includes(s)) d++; else if (PAIR[s] && !--d) break; else if (d === 1 && (w[k - 1].s === '{' || w[k - 1].s === ',')) { if (s === '...') fail('run.js', w[k].line, 'run 的键要一个个写出来，不能用 ...'); else found.push([w[k].text ?? s, w[k].line]); } }
  for (const [k, line] of found) if (!RUN[k]) fail('run.js', line, `run 多了一个键 ${k}：先写进方案 3.1 的表和这个工具`); for (const k in RUN) if (!found.some(f => f[0] === k)) fail('run.js', w[i].line, `run 少了键 ${k}：创建时要写全`);
}

const main = existsSync(`${DIR}/main.js`) ? read('main.js') : null, there = FILES.filter(f => existsSync(`${DIR}/${f}`));
if (main === null) { console.log(`没有 main.js：${DIR}`); process.exit(2); }
const size = f => { const s = f === 'main.js' ? main : read(f), l = wide(s); return `${f.padEnd(15)} ${String(lines(s).length).padStart(4)} 行，超过 ${WIDE} 字的 ${l.length} 行${l.length ? `，最长 ${Math.max(...l.map(x => x[1]))} 字` : ''}`; };
if (!there.includes('run.js')) {
  const w = words(main), l = wide(main); console.log(`还没拆（${basename(DIR)}/ 里没有 run.js），规则暂不执行。现状：\n  ${size('main.js')}，超过 400 字的 ${l.filter(x => x[1] > 400).length} 行\n  引入 ${w.filter((o, i) => o.s === 'import' && w[i + 1]?.s !== '(').length} 个模块，测试接口 window.__* ${new Set([...main.matchAll(/window\.(__\w+)\s*=(?!=)/g)].map(m => m[1])).size} 个`);
  if (there.length) console.log(`  已经有的新文件：${there.join('、')}`); console.log(`  目标：main.js 不超过 ${LINES} 行，没有超过 ${WIDE} 字的行`); process.exit(0);
}
if (lines(main).length > LINES) fail('main.js', 0, `${lines(main).length} 行，最多 ${LINES} 行`);
for (const f of ['main.js', ...there]) {
  const s = f === 'main.js' ? main : read(f), w = words(s), off = later(w); for (const [n, l] of wide(s)) fail(f, n, `这一行 ${l} 字，最多 ${WIDE} 字`);
  if (f === 'run.js') keys(w); writes(f, w); if (f === 'main.js') continue;
  w.forEach((o, i) => { if (o.text !== undefined && /(?:^|\/)main(?:\.js)?$/.test(o.text) && (['from', 'import'].includes(w[i - 1]?.s) || w[i - 1]?.s === '(' && w[i - 2]?.s === 'import')) fail(f, o.line, '不许引入 main.js'); if (o.s === 'document' && ['.', '?.', '['].includes(w[i + 1]?.s) && !off[i] && (w[i - 1]?.s !== '.' || ['window', 'globalThis'].includes(w[i - 2]?.s))) fail(f, o.line, '顶层不许碰 document：放进函数，由 main.js 或 boot.js 调用'); });
}
console.log(['main.js', ...there].map(f => '  ' + size(f)).join('\n')); const none = FILES.filter(f => !there.includes(f)); if (none.length) console.log(`  还没有：${none.join('、')}`);
console.log(bad.length ? `不合规矩的 ${bad.length} 处：\n  ${bad.join('\n  ')}` : '都合规矩'); process.exit(bad.length ? 1 : 0);
