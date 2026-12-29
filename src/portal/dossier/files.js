// Which baked models each exhibit needs. Read by the page (models.js) and by tools/portal-build.mjs, so nothing here may touch the screen.
const ours = kind => Object.fromEntries(['cn', 'us', 'ru'].map(s => [`${kind}.${s}`, { files: [`unit.${kind}.${s}`] }]));
export const MODELS = { ...ours('anvil'), ...ours('rain'), ...ours('owl'), ...ours('wick'), walker: { files: [] }, brute: { files: ['foe.brute'] }, spitter: { files: ['foe.spitter'] }, boss: { files: ['foe.boss'] }, 'dog.shanghai': { files: [] }, 'dog.tokyo': { files: [] },
  'charger.shanghai': { files: ['foe.buffalo'] }, 'charger.tokyo': { files: ['foe.boar'] }, 'siege.shanghai': { files: ['foe.elephant'] }, 'siege.tokyo': { files: ['foe.bear'] } };
