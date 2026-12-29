// What a house is made of, by its kind: decides what its pieces, its stumps and its rubble look like. One line per kind of house; a new city adds its kinds here and nothing else.
// brick: share of brick in the broken faces and in the rubble (0 all concrete, 1 all brick). core: tint of what is not brick. wall: colour of the outside, linear, by night; used only when none can be read off the walls of the city (view.js, readColours).
import { look } from '../game/look.js';
const T = { house: { brick: 0.22, core: [1, 1, 1], wall: [0.20, 0.18, 0.15] },
  lilong: { brick: 0.85, core: [0.95, 0.92, 0.88], wall: [0.17, 0.075, 0.055] }, bund: { brick: 0.12, core: [1.16, 1.10, 0.98], wall: [0.24, 0.22, 0.18] }, deco: { brick: 0.45, core: [1.05, 0.96, 0.84], wall: [0.19, 0.13, 0.09] }, godown: { brick: 0.8, core: [0.9, 0.88, 0.86], wall: [0.15, 0.07, 0.05] },
  pencil: { brick: 0.06, core: [0.96, 1.0, 1.05], wall: [0.19, 0.19, 0.19] }, mansion: { brick: 0.12, core: [1.04, 1.0, 0.94], wall: [0.21, 0.17, 0.13] }, crossing: { brick: 0.05, core: [0.92, 0.97, 1.04], wall: [0.13, 0.14, 0.16] }, shotengai: { brick: 0.2, core: [1.02, 0.94, 0.82], wall: [0.17, 0.13, 0.09] },
  slab: { brick: 0.08, core: [0.96, 1.0, 1.05], wall: [0.22, 0.23, 0.25] }, station: { brick: 0.3, core: [1, 0.98, 0.95], wall: [0.20, 0.19, 0.18] }, shrine: { brick: 0.1, core: [1.0, 0.92, 0.80], wall: [0.15, 0.09, 0.06] } };
const DAY = look.time === 'day';
/** { brick, core, wall } of a building of the layout. A building can bring its own as `matter`. */
export function matterOf(b) { const m = { ...T.house, ...T[b.kind], ...b.matter }; return DAY && !b.matter?.wall ? { ...m, wall: m.wall.map(v => v * 2) } : m; }
