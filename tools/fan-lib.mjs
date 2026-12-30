// The fan of calls (touch, C-315) for the tests: opens it with a real tap on its key, and says whether two things on the page really touch. A sector is not its bounding box.
/** Opens the fan if it is shut. page.touchscreen, so a finger. */
export async function openFan(page) {
  const at = await page.evaluate(() => { const k = document.getElementById('callkey'), r = k?.getBoundingClientRect(); return document.documentElement.classList.contains('fan') || !r?.width ? null : [r.left + r.width / 2, r.top + r.height / 2]; }); if (at) await page.touchscreen.tap(...at);
}
/** Puts __cross(a, b, m) and __gaps() on the page. m: pixels two boxes may share. */
export const shapes = page => page.evaluate(() => {
  const poly = e => { const c = e.matches?.('#hud.touch #calls .c') && e.querySelector('.cut'); if (!c) return null; const r = c.getBoundingClientRect(); return r.width ? [...getComputedStyle(c).clipPath.matchAll(/(-?[\d.]+)px (-?[\d.]+)px/g)].map(m => [r.left + +m[1], r.top + +m[2]]) : null; };
  const inPoly = (P, x, y) => { let on = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, d] = P[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) on = !on; } return on; };
  const edge = P => P.flatMap(([a, b], i) => { const [c, d] = P[(i + 1) % P.length], n = Math.ceil(Math.hypot(c - a, d - b) / 2) || 1; return Array.from({ length: n }, (_, k) => [a + (c - a) * k / n, b + (d - b) * k / n]); });
  window.__cross = (a, b, m = 0.5) => {
    const r = a.getBoundingClientRect(), q = b.getBoundingClientRect(); if (!(r.left < q.right - m && q.left < r.right - m && r.top < q.bottom - m && q.top < r.bottom - m)) return false; const P = poly(a), Q = poly(b); if (!P && !Q) return true;
    const box = s => [[s.left + m, s.top + m], [s.right - m, s.top + m], [s.right - m, s.bottom - m], [s.left + m, s.bottom - m]], A = P ?? box(r), B = Q ?? box(q); return edge(A).some(([x, y]) => inPoly(B, x, y)) || edge(B).some(([x, y]) => inPoly(A, x, y));
  };
  /** The narrowest gap between each two sectors that stand side by side in a ring, and between the rings. */
  window.__gaps = () => { const l = [...document.querySelectorAll('#calls .c')].map(e => [e.dataset.s, poly(e)]).filter(o => o[1]), out = {}; for (const [a, b] of ['45', '56', '12', '23', '37', '78', '41', '57']) { const P = l.find(o => o[0] === a)?.[1], Q = l.find(o => o[0] === b)?.[1]; if (P && Q) { const E = edge(Q); out[a + b] = +Math.min(...edge(P).map(([x, y]) => Math.min(...E.map(([s, t]) => Math.hypot(x - s, y - t))))).toFixed(1); } } return out; };
});
