// only the model review page, so a broken file elsewhere cannot block it
import { build } from 'esbuild';
await build({ entryPoints: ['src/game/models-page.js'], bundle: true, minify: true, format: 'iife', outfile: 'docs/play/models.js' });
