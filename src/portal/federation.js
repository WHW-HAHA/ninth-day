// What a federation gives its people: the only place in the portal where these numbers stand. Authority: docs/design/EXPANSION.md 5.3 (the owner's table); tools/portal-check.mjs compares the two.
// Shape and names are those of FEDS in the rules' plan (docs/design/plans/rules-batch.md 7.3). When batch R7 brings src/shared/feds.js: take BONUS from there, and turn LIVE to true.
export const LIVE = false;                                                                 // false: no match knows of them yet, and every line on the page says so
export const BONUS = { cn: { load: 1.2 }, us: { range: 1.15, light: 1.15 }, ru: { price: 0.85, not: ['mule'] } };
const SQUAD = 1200, part = k => Math.round(Math.abs(k - 1) * 100), num = n => Math.round(n).toLocaleString('en-US');          // SQUAD: what a squad carries, UNITS.wick.load.ammo in src/shared/constants.js; the rules are too big for the first page, so the number stands here and the check compares it
/** The figures the sentences in text.js are filled with. */
export const GIVES = { load: part(BONUS.cn.load), had: num(SQUAD), has: num(SQUAD * BONUS.cn.load), far: part(BONUS.us.range), less: part(BONUS.ru.price) };
