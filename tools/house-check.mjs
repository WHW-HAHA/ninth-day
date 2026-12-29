// Houses never move (REVIEW.md C7, C-163): node tools/house-check.mjs [folder with index.html, default docs/play]     night and day, Block 8 and Shanghai; CITIES=block8 TIMES=night picks some. One minute, one browser.
// What a player sees of a house may change when he walks (the part in the way is left out), its shape may not. Looked up in the running page, so it holds for whatever is built:
//   1. nothing in a vertex shader of a house, its letters or its tint moves a corner, and none of them knows where the player is or what time it is;  2. no corner is written anew, no mesh of a house is moved while the squad walks 60 m;
//   3. no net and no dots: what cuts a house does not ask for the number of the pixel;  4. a cut exists, and the tint that fills it, as high as the houses.
import { pathToFileURL, fileURLToPath } from 'node:url'; import { resolve } from 'node:path';
/** Runs in the page. Returns { bad: [what is wrong], parts, cut }. */
export function housesStandStill() {
  const S = __sim().debug, me = __info().me, p = S.state.players[me], bad = []; const root = o => { while (o?.parent) o = o.parent; return o; }, scene = __units().map(u => root(u.model)).find(o => o?.isScene); if (!scene) return { bad: ['no scene found'], parts: 0, cut: 0 };
  const VERT = '#include <common>\n#include <begin_vertex>\n#include <project_vertex>\n#include <shadowmap_vertex>\n', FRAG = ['common', 'clipping_planes_fragment', 'roughnessmap_fragment', 'color_fragment', 'alphamap_fragment', 'emissivemap_fragment', 'lights_physical_fragment', 'lights_fragment_end', 'opaque_fragment'].map(k => `#include <${k}>`).join('\n'), seen = new Map();
  /** What our own code adds to the shaders of a material. */
  const added = m => { if (!seen.has(m)) { let sh = { uniforms: {}, vertexShader: VERT, fragmentShader: FRAG }; if (m.isShaderMaterial) sh = m; else m.onBeforeCompile(sh); seen.set(m, { v: sh.vertexShader, f: sh.fragmentShader }); } return seen.get(m); };
  const list = () => { const out = []; scene.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.geometry.attributes.position || o.geometry.isInstancedBufferGeometry && o.name !== 'ghosts' || /^ruin-/.test(o.material.name)) return; const { f } = added(o.material); if (o.name !== 'ghosts' && !(f.includes('uXr') && f.includes('discard') && f.includes('tWalk') || f.includes('vLow') || f.includes('ruinCut'))) return; out.push(o); }); return out; };
  const print = o => { const g = o.geometry; return [o.id, o.name, ...o.matrixWorld.elements.map(v => v.toFixed(4)), ...Object.entries(g.attributes).map(([k, a]) => k + (a.data ?? a).version), g.instanceCount].join(); };
  const before = new Map(list().map(o => [o, print(o)])); let cut = 0;
  for (const [m, { v, f }] of seen) { if (![...before.keys()].some(o => o.material === m)) continue; const id = m.name || m.type, own = v.replace(/vec4 wq=.*?;/, '');
    for (const u of own.matchAll(/uniform\s+(?:highp\s+|mediump\s+|lowp\s+)?\w+\s+([^;]+);/g)) for (const n of u[1].split(',')) if (n.trim() !== 'tCirc') bad.push(`${id}: vertex shader reads ${n.trim()}`);
    if (!m.isShaderMaterial && /\btransformed\b(\.\w+)?\s*[-+*]?=[^=]|\bdown\(/.test(own)) bad.push(`${id}: vertex shader moves corners`);
    if (/gl_FragCoord/.test(f)) bad.push(`${id}: a pattern of pixels`); if (/xCov/.test(f)) cut++; }
  if (!cut) bad.push('no house gives way to the street'); const tint = [...before.keys()].filter(o => o.name === 'ghosts'); if (tint.length !== 1) bad.push(`${tint.length} tints, not 1`);
  else { const high = tint[0].geometry.attributes.high, L = S.L; for (let i = 0; i < L.buildings.length; i++) if (high.getX(i) < L.buildings[i].h) { bad.push('a tint is lower than its house'); break; } }
  const x = p.x, z = p.z; for (const [dx, dz] of [[60, 0], [0, 60], [-60, 0], [0, -60]]) { p.x = Math.max(-150, Math.min(150, p.x + dx)); p.z = Math.max(-150, Math.min(150, p.z + dz)); __step(1 / 30, 30); }
  // the stage takes tiles off the scene that are out of the picture, and draws a stretch of the rest: only what is there both times is compared, corners and place. What stands in the street (high: XWIRE) may move, cars do
  let same = 0; for (const o of list()) { const s = before.get(o); if (!s || added(o.material).f.includes('XWIRE')) continue; same++; if (print(o) !== s) bad.push(`${o.name || o.material.name || o.type} ${o.id}: written anew while the squad walked`); } if (same < 3) bad.push(`only ${same} parts to compare`);
  p.x = x; p.z = z; __step(1 / 30, 2); return { bad: [...new Set(bad)], parts: same, cut };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { launch } = await import('./weapon-lib.mjs'), dir = resolve(process.argv[2] ?? 'docs/play'), { browser, open } = await launch(); let fail = 0;
  try { for (const city of (process.env.CITIES ?? 'block8,shanghai').split(',')) for (const time of (process.env.TIMES ?? 'night,day').split(',')) { const p = await open(pathToFileURL(`${dir}/index.html`).href, `seed=12&t=60&slot=3&go=1&tier=pad&time=${time}${city === 'block8' ? '' : '&city=' + city}`, { w: 1133, h: 744 }); await p.evaluate(() => { __hold(true); __step(1 / 30, 5); }); const r = await p.evaluate(housesStandStill); fail += r.bad.length + p.errors.length;
    console.log(`${r.bad.length || p.errors.length ? 'FAIL' : 'ok  '} ${city} ${time}: ${r.parts} parts of houses, ${r.cut} kinds give way`); for (const b of [...r.bad.slice(0, 8), ...p.errors]) console.log('       ' + b); await p.context().close(); } } finally { await browser.close(); }
  console.log(fail ? `${fail} FAILED` : 'all good'); process.exitCode = fail ? 1 : 0;
}
