// Which baked models each exhibit needs. Read by the page (models.js) and by tools/portal-build.mjs, so nothing here may touch the screen.
import { SERVED } from '../service.js';
const ours = kind => Object.fromEntries(['cn', 'us', 'ru'].map(s => [`${kind}.${s}`, { files: [`unit.${kind}.${s}`] }]));
export const MODELS = { ...Object.assign({}, ...[...SERVED, 'wick'].map(ours)), walker: { files: [] }, brute: { files: ['foe.brute'] }, spitter: { files: ['foe.spitter'] }, boss: { files: ['foe.boss'] }, 'dog.shanghai': { files: [] }, 'dog.tokyo': { files: [] },
  'charger.shanghai': { files: ['foe.buffalo'] }, 'charger.tokyo': { files: ['foe.boar'] }, 'siege.shanghai': { files: ['foe.elephant'] }, 'siege.tokyo': { files: ['foe.bear'] } };
