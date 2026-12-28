// 会活动的模型：编号 → [生成函数, 参数文件]。游戏在没有烘焙结果时用它现场生成；烘焙、素材台、检查都从这里取。
import anvil from './make/anvil.js'; import rain from './make/rain.js'; import wick from './make/wick.js'; import owl from './make/owl.js'; import drone from './make/drone.js';
import brute from './make/brute.js'; import spitter from './make/spitter.js'; import boss from './make/boss.js';
import barricade from './make/barricade.js'; import relay from './make/relay.js'; import respawn from './make/respawn.js';
import pAnvil from '../../assets/params/unit.anvil.json'; import pRain from '../../assets/params/unit.rain.json'; import pWick from '../../assets/params/unit.wick.json'; import pOwl from '../../assets/params/unit.owl.json'; import pDrone from '../../assets/params/unit.drone.json'; import pBoss from '../../assets/params/foe.boss.json';
import { resolve } from './tokens.js';

export const LIVE = {
  'unit.anvil': [anvil, pAnvil], 'unit.rain': [rain, pRain], 'unit.wick': [wick, pWick], 'unit.owl': [owl, pOwl], 'unit.drone': [drone, pDrone],
  'foe.brute': [brute], 'foe.spitter': [spitter], 'foe.boss': [boss, pBoss],
  'prop.barricade': [barricade], 'prop.relay': [relay], 'landmark.respawn': [respawn],
};
/** 现场生成一份。v：变体（队伍色、路宽、状态……）；patch：临时改的参数。 */
export function generate(id, v = {}, patch) { const [make, file] = LIVE[id]; return make(resolve(file, patch), v); }
