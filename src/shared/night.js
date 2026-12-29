// Which night it is. The one place that counts them: the portal, the works, the start page, the waves and the end of a match all show the same number.
// 29 December 2026 here (UTC) is night 4391 there, and every day here is one night there (docs/design/ninth-day/specs/remake/portal-v1.md, 3). Shown: the number, the year and the time of day. Never a month or a day: the date the war began is not settled.
const DAY = 864e5, SINCE = Date.UTC(2026, 11, 29), FIRST = 4391;
export const YEAR = 2050;
export const night = now => FIRST + Math.floor((now - SINCE) / DAY);
/** The moment, here, at which night n began. */
export const began = n => SINCE + (n - FIRST) * DAY;
/** The line every page has, in three parts, so that a page can set the number larger: 第九日 · 第 4391 夜. Joined: LINE.zh(n).join(' ').trim(). No comma in the number. */
export const LINE = { zh: n => ['第九日 · 第', n, '夜'], en: n => ['THE NINTH DAY · NIGHT', n, ''] };
/** The same moment in the year of the story, in milliseconds. Only for where the sun stands over the globe; never for words. */
export const there = now => Date.UTC(YEAR, 5, 8) + (now - SINCE);
