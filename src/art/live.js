// 会活动的模型：编号 → [生成函数, 参数文件]。游戏在没有烘焙结果时用它现场生成；烘焙、素材台、检查都从这里取。
import anvil from './make/anvil.js'; import rain from './make/rain.js'; import wick from './make/wick.js'; import owl from './make/owl.js'; import drone from './make/drone.js';
import brute from './make/brute.js'; import spitter from './make/spitter.js'; import boss from './make/boss.js';
import barricade from './make/barricade.js'; import roadblock from './make/roadblock.js'; import relay from './make/relay.js'; import respawn from './make/respawn.js';
import pAnvil from '../../assets/params/unit.anvil.json'; import pRain from '../../assets/params/unit.rain.json'; import pWick from '../../assets/params/unit.wick.json'; import pOwl from '../../assets/params/unit.owl.json'; import pDrone from '../../assets/params/unit.drone.json'; import pBoss from '../../assets/params/foe.boss.json';
import buffalo from './make/beast-buffalo.js'; import boar from './make/beast-boar.js'; import elephant from './make/beast-elephant.js'; import bear from './make/beast-bear.js'; import pBuffalo from '../../assets/params/foe.buffalo.json'; import pBoar from '../../assets/params/foe.boar.json'; import pElephant from '../../assets/params/foe.elephant.json'; import pBear from '../../assets/params/foe.bear.json';
import anvilCn from './make/anvil-cn.js'; import pAnvilCn from '../../assets/params/unit.anvil.cn.json'; import anvilUs from './make/anvil-us.js'; import pAnvilUs from '../../assets/params/unit.anvil.us.json'; import anvilRu from './make/anvil-ru.js'; import pAnvilRu from '../../assets/params/unit.anvil.ru.json';
import rainCn from './make/rain-cn.js'; import pRainCn from '../../assets/params/unit.rain.cn.json'; import rainUs from './make/rain-us.js'; import pRainUs from '../../assets/params/unit.rain.us.json'; import rainRu from './make/rain-ru.js'; import pRainRu from '../../assets/params/unit.rain.ru.json';      // 军械体系（C-085）
import { OWL } from './make/owl-arsenal.js'; import pOwlCn from '../../assets/params/unit.owl.cn.json'; import pOwlUs from '../../assets/params/unit.owl.us.json'; import pOwlRu from '../../assets/params/unit.owl.ru.json'; import { WICK } from './make/wick-arsenal.js'; import pWickCn from '../../assets/params/unit.wick.cn.json'; import pWickUs from '../../assets/params/unit.wick.us.json'; import pWickRu from '../../assets/params/unit.wick.ru.json';      // 军械体系（C-086）
import { makeHerd, makeMule } from './make/cars.js'; import pMuleCn from '../../assets/params/unit.mule.cn.json'; import pMuleUs from '../../assets/params/unit.mule.us.json'; import pMuleRu from '../../assets/params/unit.mule.ru.json'; import pHerdCn from '../../assets/params/unit.herd.cn.json'; import pHerdUs from '../../assets/params/unit.herd.us.json'; import pHerdRu from '../../assets/params/unit.herd.ru.json';      // 驮马、牧犬（C-099，临时模型）
import { TROOP } from './make/wick-troop.js'; import pWick2Cn from '../../assets/params/unit.wick.v2cn.json'; import pWick2Us from '../../assets/params/unit.wick.v2us.json'; import pWick2Ru from '../../assets/params/unit.wick.v2ru.json';      // 灯芯小队：TROOP 是现在的（C-218），WICK 是第二版，已退役
import { resolve } from './tokens.js';

export const LIVE = {
  'unit.anvil': [anvil, pAnvil], 'unit.rain': [rain, pRain], 'unit.wick': [wick, pWick], 'unit.owl': [owl, pOwl], 'unit.drone': [drone, pDrone],
  'foe.brute': [brute], 'foe.spitter': [spitter], 'foe.boss': [boss, pBoss],
  'prop.barricade': [barricade], 'prop.roadblock': [roadblock], 'prop.relay': [relay], 'landmark.respawn': [respawn],
  'foe.buffalo': [buffalo, pBuffalo], 'foe.boar': [boar, pBoar], 'foe.elephant': [elephant, pElephant], 'foe.bear': [bear, pBear],
  'unit.anvil.cn': [anvilCn, pAnvilCn], 'unit.anvil.us': [anvilUs, pAnvilUs], 'unit.anvil.ru': [anvilRu, pAnvilRu], 'unit.rain.cn': [rainCn, pRainCn], 'unit.rain.us': [rainUs, pRainUs], 'unit.rain.ru': [rainRu, pRainRu],
  'unit.owl.cn': [OWL.cn, pOwlCn], 'unit.owl.us': [OWL.us, pOwlUs], 'unit.owl.ru': [OWL.ru, pOwlRu], 'unit.wick.cn': [TROOP.cn, pWickCn], 'unit.wick.us': [TROOP.us, pWickUs], 'unit.wick.ru': [TROOP.ru, pWickRu],
  'unit.wick.v2cn': [WICK.cn, pWick2Cn], 'unit.wick.v2us': [WICK.us, pWick2Us], 'unit.wick.v2ru': [WICK.ru, pWick2Ru],
  'unit.mule.cn': [makeMule, pMuleCn], 'unit.mule.us': [makeMule, pMuleUs], 'unit.mule.ru': [makeMule, pMuleRu], 'unit.herd.cn': [makeHerd, pHerdCn], 'unit.herd.us': [makeHerd, pHerdUs], 'unit.herd.ru': [makeHerd, pHerdRu],
};
/** 现场生成一份。v：变体（队伍色、路宽、状态……）；patch：临时改的参数。 */
export function generate(id, v = {}, patch) { const [make, file] = LIVE[id]; return make(resolve(file, patch), v); }
