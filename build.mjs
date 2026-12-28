// Bundles to one classic script so docs/style/live.html opens by double click (no server).
import { build } from 'esbuild';
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/style/live.js', loader: { '.glsl': 'text' } });
await build({ entryPoints: ['src/district.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/district/district.js' });
await build({ entryPoints: ['src/game/horde-test.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/horde-test.js' });
await build({ entryPoints: ['src/game/models-page.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/models.js' });
await build({ entryPoints: ['src/net/client.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/net.js' });
await build({ entryPoints: ['src/game/main.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/game.js', metafile: false });
await build({ entryPoints: ['src/audio/page.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/art/sounds.js' });
console.log('built');
