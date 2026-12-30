// Bundles to one classic script so docs/style/live.html opens by double click (no server).
import { build } from 'esbuild'; import { bake } from './tools/bake.mjs'; import { cityPack } from './tools/city-pack.mjs';
await bake({ quiet: true });                                            // models first: src/art → docs/play/assets/models.js, only what changed
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/style/live.js', loader: { '.glsl': 'text' } });
await build({ entryPoints: ['src/district.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/district/district.js' });
await build({ entryPoints: ['src/game/horde-test.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/horde-test.js' });
await build({ entryPoints: ['src/game/models-page.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/models.js' });
await build({ entryPoints: ['src/net/client.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/net.js' });       // for tools/net-test.mjs only: the page has it inside game.js (C-168)
const cities = await cityPack(); cities.write('docs/play/assets');          // Shanghai and Tokyo: assets/city-*.js, from the same build as the two bundles that ask for them, game.js and lab.js (C-178)
await build({ entryPoints: ['src/game/main.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/game.js', metafile: false, ...cities.split });
await build({ entryPoints: ['src/audio/page.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/art/sounds.js' });
await build({ entryPoints: ['src/art/view.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/art/view.js' });
await build({ entryPoints: ['src/lab/lab.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/lab.js', ...cities.split });
{ const { readFileSync, writeFileSync } = await import('node:fs'), { MAP_IDS } = await import('./src/shared/layout.js'), was = readFileSync('docs/play/index.html', 'utf8'), list = /\/\*maps\*\/.*?\/\*maps\*\//, tag = '<script src="game.js"></script>'; if (!was.includes(tag)) throw new Error('index.html: no game.js tag'); if (!list.test(was)) throw new Error('index.html: no list of maps');
  const page = was.replace(list, `/*maps*/${MAP_IDS.filter(m => m !== 'block8').map(m => `'${m}'`).join(', ')}/*maps*/`); if (page !== was) writeFileSync('docs/play/index.html', page);      // the one list of cities is CITIES in src/shared/layout.js (C-168)
  writeFileSync('docs/play/lab.html', page.replace(tag, '<script src="lab.js"></script>' + tag).replace(/<title>[^<]*<\/title>/, '<title>第九日 · 测试空间</title>')); }       // the test ground: the same page with a panel (src/lab)
await import('./tools/portal-build.mjs');                                  // the portal page (src/portal), also on its own: node tools/portal-build.mjs
await import('./src/forge/line-build.mjs');                                // the picture of the line on the works page (C-299): assets/works/three.js and line.js, asked for only by that page
await import('./tools/forge-build.mjs');                                   // the works page (src/forge), also on its own: node tools/forge-build.mjs
await import('./tools/style-build.mjs');                                   // the style kit preview (src/style-test, C-084), also on its own: node tools/style-build.mjs
console.log('built');
