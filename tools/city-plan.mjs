// The plan of a city from above, as a picture. node tools/city-plan.mjs [block8 shanghai tokyo ...] [--v v2] [--cells]     → docs/play/draft/city/plan_<city>_<v>.png
// What is drawn is the layout and nothing else: every road, house, lamp and box as the rules know them. --cells: also where the horde can walk.
import { mkdirSync } from 'node:fs'; import { createRequire } from 'node:module';
import { layoutOf, isCity, CITY_IDS } from '../src/shared/layout.js'; import { towerField, UNIT } from '../src/sim/field.js';
process.env.TEMP = process.env.TMP = 'E:\\last-street\\.tmp';
const { chromium } = createRequire('C:/Users/user1/Desktop/Project/Visit China/mini-shanghai/package.json')('@playwright/test');
const args = process.argv.slice(2), v = args.includes('--v') ? args[args.indexOf('--v') + 1] : 'v2', cells = args.includes('--cells'), ids = args.filter(isCity), OUT = 'E:/last-street/docs/play/draft/city'; mkdirSync(OUT, { recursive: true });

const KIND = {                                                         // colour, name
  house: ['#8b95a3', '住宅'], hospital: ['#f2ead8', '医院'], lilong: ['#b9705a', '里弄 / 老城民居'], deco: ['#c9a86a', '装饰艺术楼'], bund: ['#d8cfbd', '江岸石楼'], godown: ['#8f4a3c', '仓库'],
  pencil: ['#7f8fae', '铅笔楼'], mansion: ['#5d6880', '公寓楼'], shotengai: ['#d08a4e', '商店街'], station: ['#f2ead8', '车站'], shrine: ['#d2553f', '神社'], crossing: ['#c9a86a', '路口大楼'],
}, GROUND = { hospital: '#3d4a52', garden: '#36523a', shrine: '#36523a', core: '#5a5440', lilong: '#3a2f33', oldtown: '#44333a', godown: '#30363c', bund: '#43433c', shotengai: '#453a30', station: '#3d4a52' };
const D = (pts, z = 'Z') => 'M' + pts.map(p => `${p[0]} ${p[1]}`).join('L') + z;
function svg(L) {
  const o = [], p = (d, fill, more = '') => o.push(`<path d="${d}" fill="${fill}" ${more}/>`), line = (pts, c, w, more = '') => p(D(pts, ''), 'none', `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${more}`), t = (x, z, s, size, fill = '#fff', more = '') => o.push(`<text x="${x}" y="${z}" font-size="${size}" fill="${fill}" text-anchor="middle" dominant-baseline="central" ${more}>${s}</text>`), dot = (x, z, r, fill, more = '') => o.push(`<circle cx="${x}" cy="${z}" r="${r}" fill="${fill}" ${more}/>`);
  const quad = b => { const [fx, fz] = b.f, w = b.w / 2, d = b.d / 2; return [[-w, d], [w, d], [w, -d], [-w, -d]].map(([u, q]) => [b.x + fz * u + fx * q, b.z - fx * u + fz * q]); }, boxOf = b => (b.f ? quad(b) : [[b.x0, b.z0], [b.x1, b.z0], [b.x1, b.z1], [b.x0, b.z1]]), at = { grid: L.grid };
  const cell = (test, fill, more = '') => { let d = ''; for (let c = 0; c < 25600; c++) if (test(c)) d += `M${L.cellX(c) - 2} ${L.cellZ(c) - 2}h4v4h-4z`; p(d, fill, more); };
  cell(c => at.grid.outside[c], '#4b3b3b');
  if (L.free) {
    p(D(L.outline), '#2b323b'); for (const z of L.zones) for (const k of z.blocks) p(D(L.blocks[k]), z.ring === 2 ? 'none' : GROUND[z.kind] ?? '#333b46', z.ring === 2 ? '' : 'stroke="#ffb84d" stroke-width=".35" stroke-opacity=".6" stroke-dasharray="3 2"');
    for (const r of L.roads) line(r.pts, r.kind === 'crooked' ? '#565059' : r.kind === 'sando' ? '#6d6a5c' : r.kind === 'shop' ? '#6b4a33' : '#4b5562', r.half * 2, 'stroke-linecap="butt"'); for (const w of L.water) p(D(w.pts), '#1d5673');
    for (const m of L.landmarks) if (m.type === 'bridge') { const [ex, ez] = [m.d[1], -m.d[0]], q = m.half, h = m.len / 2, c = (s, f) => [m.x + ex * s * q + m.d[0] * f * h, m.z + ez * s * q + m.d[1] * f * h]; p(D([c(-1, -1), c(1, -1), c(1, 1), c(-1, 1)]), '#59636f'); for (const s of [-1, 1]) line([c(s, -1), c(s, 1)], m.kind === 'truss' ? '#ffffff' : '#c9d2dc', m.kind === 'truss' ? 2.4 : 1, m.kind === 'truss' ? 'stroke-dasharray="3 1"' : ''); }
  } else { for (const z of L.zones) { const [a, b, c, d] = z.rect; p(D([[a, b], [c, b], [c, d], [a, d]]), '#333b46'); } cell(c => at.grid.walk[c] && !at.grid.outside[c], '#4b5562', 'opacity=".45"'); }
  if (cells) cell(c => at.grid.walk[c] && !at.grid.outside[c], '#7fe0ff', 'opacity=".22"');
  dot(L.TOWER.x, L.TOWER.z, 47, 'none', 'stroke="#ffb84d" stroke-width=".5" stroke-dasharray="3 2"');
  for (const b of L.buildings) { const q = boxOf(b), cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2; p(D(q), (KIND[b.kind] ?? ['#888'])[0], 'stroke="#10141a" stroke-width=".5"'); if (b.f) line([0.06, 0.94].map(k => [q[0][0] + (q[1][0] - q[0][0]) * k - b.f[0] * 0.8, q[0][1] + (q[1][1] - q[0][1]) * k - b.f[1] * 0.8]), '#fff', 0.8, 'opacity=".8"'); t(cx, cz, b.floors + (b.top === 'clock' ? '钟' : b.top === 'dome' ? '穹' : ''), 4, '#10141a'); }
  for (const b of L.walls ?? []) p(D(boxOf(b)), '#a34c36', 'stroke="#a34c36" stroke-width=".3"');
  for (const m of L.landmarks) {
    if (m.type === 'viaduct' && m.kind === 'brick') line(m.pts, '#ffd0b8', 0.6); if (m.kind === 'girder') for (const s of [-1, 1]) line([-1, 1].map(k => [m.x + m.d[0] * k * m.len / 2 - m.d[1] * s * 4.5, m.z + m.d[1] * k * m.len / 2 + m.d[0] * s * 4.5]), '#e2e7ec', 1.2, 'stroke-dasharray="2 1.2"');
    if (m.type === 'train') line(m.pts, '#e2e7ec', 3.4); if (m.type === 'torii' || m.type === 'archgate') line([-1, 1].map(s => [m.x - m.d[1] * s * m.w / 2, m.z + m.d[0] * s * m.w / 2]), m.type === 'torii' ? '#ff4a2e' : '#ff9a3c', 2.2);
    if (m.type === 'crossing') for (const s of m.stripes) line(s, '#dfe5ec', 1.6, 'stroke-dasharray="1.6 1.2" opacity=".8"');
  }
  for (const s of L.props) if (s.type !== 'lamp') dot(s.x, s.z, 2 * s.s, '#4f9a57', 'opacity=".75"');
  const wires = L.poles ?? []; for (const [x, z, up] of wires) line([[x, z], up < 0 ? [L.TOWER.x, L.TOWER.z] : wires[up]], '#ffcf7a', 0.7, 'opacity=".85"'); for (const z of L.zones) if (z.pole >= 0) line([z.relay, wires[z.pole]], '#ffcf7a', 0.7, 'opacity=".85"'); for (const [x, z] of wires) dot(x, z, 0.9, '#ffcf7a');
  for (const s of L.props) if (s.type === 'lamp') dot(s.x, s.z, 1, '#fff2b0');
  for (const e of L.edge ?? []) line(e.pts, { quay: '#c9d2dc', floodwall: '#9fd0ff', rail: '#c9d2dc' }[e.kind] ?? '#d8a021', 1.2); if (!L.edge) for (const f of L.fences) line([[f[0], f[1]], [f[2], f[3]]], '#d8a021', 1.4);
  for (const s of L.stops ?? []) line([-1, 1].map(k => [s.x - s.d[1] * k * s.half, s.z + s.d[0] * k * s.half]), '#d8a021', 3); for (const [x, z, ew, half = 8] of L.BLOCKED) line(ew ? [[x, z - half], [x, z + half]] : [[x - half, z], [x + half, z]], '#d8a021', 3);
  for (const d of L.depots) if (!d.air || d.always) { dot(d.x, d.z, d.r, '#1e8f5a', 'fill-opacity=".35" stroke="#4fe39a" stroke-width="1"'); t(d.x, d.z, d.air ? '空' : '补', 7, '#b9ffdc'); }
  if (L.helipad) { dot(L.helipad.x, L.helipad.z, L.helipad.r, '#1b3a44', 'stroke="#7fe0ff" stroke-width="1"'); t(L.helipad.x, L.helipad.z, 'H', 9, '#7fe0ff'); }
  dot(L.TOWER.x, L.TOWER.z, L.TOWER.r, '#ffb84d', 'stroke="#fff"'); t(L.TOWER.x, L.TOWER.z, '塔', 11, '#20262e');
  const T = towerField(L); L.GATES.forEach((g, i) => { const x = g.x + g.d[0] * 13, z = g.z + g.d[1] * 13, half = g.half + 4, d = Math.min(...L.gateCells[i].front.map(c => T[c])) * UNIT; line([-1, 1].map(k => [g.x - g.d[1] * k * half, g.z + g.d[0] * k * half]), '#ff3b30', 3.2); dot(x, z, 7.5, '#ff3b30'); t(x, z, g.id, 9); t(x + (Math.abs(g.d[0]) > 0.7 ? 0 : 23), z + (Math.abs(g.d[0]) > 0.7 ? 13 : 0), Math.round(d) + ' 米', 6.5, '#ffc2bd'); });
  L.zones.forEach((z, i) => { o.push(`<rect x="${z.relay[0] - 1.7}" y="${z.relay[1] - 1.7}" width="3.4" height="3.4" fill="#ffb84d" stroke="#000" stroke-width=".5"/>`); t(z.relay[0] + (z.relay[0] < 0 ? -5 : 5), z.relay[1], i, 5, '#ffdb9e', 'stroke="#10141a" stroke-width="1.2" paint-order="stroke"'); });
  const kinds = [...new Set(L.buildings.map(b => b.kind))], legend = [...kinds.map(k => [KIND[k]?.[0], `${KIND[k]?.[1]} ${L.buildings.filter(b => b.kind === k).length}`]), ['#ff3b30', '关口，数字是到塔的路程'], ['#ffb84d', `配电箱 ${L.zones.length}`], ['#ffcf7a', '电缆'], ['#4fe39a', '补给点'], ['#fff2b0', '路灯'], ['#d8a021', '围栏 / 堵死'], ...(L.walls?.length ? [['#a34c36', '高架']] : [])];
  let x = -226; const key = legend.map(([c, s]) => { const g = `<g transform="translate(${x} 240)"><rect width="5" height="5" y="-2.5" fill="${c}"/><text x="7" font-size="5.2" fill="#dfe5ec" dominant-baseline="central">${s}</text></g>`; x += 13 + [...s].reduce((n, ch) => n + (ch.charCodeAt(0) > 255 ? 5.2 : 2.9), 0); return g; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1070" viewBox="-230 -252 460 498" font-family="Microsoft YaHei, sans-serif" style="background:#12161c"><clipPath id="c"><rect x="-230" y="-230" width="460" height="460"/></clipPath><rect x="-230" y="-230" width="460" height="460" fill="#1b2027"/><g clip-path="url(#c)">${o.join('')}</g><text x="-226" y="-241" font-size="8.5" fill="#fff" dominant-baseline="central">${L.name.zh}　${L.zones.length} 个街坊 · ${L.buildings.length} 栋楼 · ${L.GATES.length} 个关口　（楼上的数字是层数，白边是正面；上北）</text>${key}</svg>`;
}
const b = await chromium.launch(), page = await b.newPage({ viewport: { width: 1000, height: 1070 }, deviceScaleFactor: 2 });
for (const id of ids.length ? ids : CITY_IDS.slice(1)) { await page.setContent(`<body style="margin:0">${svg(layoutOf(id))}`); await page.screenshot({ path: `${OUT}/plan_${id}_${v}.png` }); console.log(`plan_${id}_${v}.png`); }
await b.close();
