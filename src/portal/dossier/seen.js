// What this player has met: the record behind 档案收录 (the owner's decision 9, GD-017). Kept in this browser under ls.seen. The page only reads it; the game writes it (not yet).
//
//   ls.seen = {"v":1,"foes":{"walker":2,"dog.shanghai":1}}
//
//   v      the version of this format, a whole number. Something that has to change its meaning gets a new number; a new id does not.
//   foes   one number for each enemy met. Ids are those of IDS below. A beast is told apart by city, because every city keeps its own kind: shooting a buffalo in Shanghai says nothing about the boar in Tokyo.
//            1  LIT   once it stood in a light of the player's own squad, in sight: its outline, its name, one line
//            2  FULL  the player took part in bringing one down (did damage to it himself): everything
//          An enemy that is not there has not been met: the page says in which city it is rumoured to be. A number only ever goes up.
//
// No record at all, or one that cannot be read: everything is open, as it was before there was a record. A torn file must never take away what somebody could read yesterday.
// To write, use note(): it keeps whatever it does not know, never lowers a number, and starts afresh from a text that cannot be read. Nothing here touches the browser or the clock, so the game can import this file as it is:
//   const old = localStorage.getItem(KEY), next = note(old, 'dog.shanghai', LIT); if (next !== old) localStorage.setItem(KEY, next);      // once at the end of a battle is enough; inside try, a private window may refuse
export const KEY = 'ls.seen', VERSION = 1, LIT = 1, FULL = 2;
export const IDS = ['walker', 'brute', 'spitter', 'boss', 'dog.shanghai', 'dog.tokyo', 'charger.shanghai', 'charger.tokyo', 'siege.shanghai', 'siege.tokyo'];

const plain = o => typeof o === 'object' && o !== null && !Array.isArray(o), step = v => { const n = typeof v === 'number' || typeof v === 'string' || v === true ? Math.floor(Number(v)) : 0; return n >= FULL ? FULL : n >= LIT ? LIT : 0; };
const parse = text => { try { const o = JSON.parse(text); return plain(o) && plain(o.foes) ? o : null; } catch { return null; } };
/** { found: 'none' | 'broken' | 'ok', level(id) → 0, 1 or 2 }. A later version is read for what is known here; a number that makes no sense counts as not met. */
export function read(text) {
  if (text === null || text === undefined || text === '') return { found: 'none', level: () => FULL }; const o = parse(text);
  return o ? { found: 'ok', level: id => (Object.hasOwn(o.foes, id) ? step(o.foes[id]) : 0) } : { found: 'broken', level: () => FULL };
}
/** The record with one more thing in it, as text. */
export function note(text, id, level) { const o = parse(text) ?? { v: VERSION, foes: {} }, was = Object.hasOwn(o.foes, id) ? step(o.foes[id]) : 0; return level <= was && text ? text : JSON.stringify({ ...o, v: Math.max(VERSION, Math.floor(o.v) || VERSION), foes: { ...o.foes, [id]: Math.max(was, step(level)) } }); }

/** Records to try the page with (tools/portal-check.mjs, tools/portal-shots.mjs). By hand: localStorage.setItem('ls.seen', …), or in the address  portal.html?seen=none | 1 | 2 | walker:2,dog.shanghai:1 , which leaves the browser's own record alone. */
export const SAMPLES = {
  nothing: '{"v":1,"foes":{}}', lit: JSON.stringify({ v: 1, foes: Object.fromEntries(IDS.map(id => [id, LIT])) }), full: JSON.stringify({ v: 1, foes: Object.fromEntries(IDS.map(id => [id, FULL])) }),
  mixed: '{"v":1,"foes":{"walker":2,"brute":1,"dog.shanghai":2,"charger.shanghai":1,"siege.tokyo":1}}',                       // one evening in Shanghai, and one look at the bear in Tokyo
  torn: '{"v":1,"foes":{"walker":2,', odd: '{"v":1,"foes":{"walker":"2","brute":true,"spitter":null,"boss":-4,"dog.shanghai":9,"dog.tokyo":{},"crow.london":2}}', later: '{"v":7,"foes":{"walker":2,"brute":1},"machines":{"swarm":1}}', wrong: '[1,2,3]',
};
/** The same from an address: none, 1, 2, or a list. */
export const fromAddress = q => JSON.stringify({ v: 1, foes: /^[12]$/.test(q) ? Object.fromEntries(IDS.map(id => [id, +q])) : Object.fromEntries(q.split(',').map(s => s.split(':')).filter(([id]) => IDS.includes(id)).map(([id, n]) => [id, +(n ?? FULL)])) });
