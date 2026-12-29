// Words of the two showrooms (军械, 档案收录). Numbers come in from numbers.js; whatever is not in the rules stands under "tale" (设定) and the page prints it in a box of its own.
// Names, models and arsenals that the rest of the portal uses too are in ../text.js. New characters in the serif face: python src/portal/dossier/font.py.
const zh = {
  sys: '联邦', same: '还没接进对局',
  bars: { fire: '火力', guard: '防护', move: '机动', harm: '威胁', tough: '耐打', speed: '速度' }, per: '以最强的一种为满格',
  said: {
    fire: b => `每秒伤害 ${b.a} · 半径 ${b.b} 米`, guard: b => `顶得住 ${b.a.toLocaleString('en-US')} 伤害`, move: b => `每小时 ${b.a} 公里`,
    harm: (b, kind) => (b.wall ? (b.a === 100 ? '一下砸开路障' : `一下砸掉路障的 ${b.a}%`) : kind === 'walker' ? `围住小队，每秒咬掉 ${b.a}%` : kind === 'dog' ? `一群各咬一口，小队掉 ${b.a}%` : `一下打掉小队的 ${b.a}%`),
    tough: b => (b.a === 1 ? '铁砧主炮一发就倒' : `铁砧主炮 ${b.a} 发`), speed: b => `每小时 ${b.a} 公里`,
  },
  num: { range: ['射程', '米'], ammo: ['弹药', '发'], crew: ['乘员', '人'], men: ['人数', '人'], price: ['呼叫战功', ''], n: ['成群数量', ''], speed: ['速度', '公里/时'], wave: ['首见', '波'], where: ['哪座城', ''] },
  sub: { least: n => `${n} 米以内打不到`, clear: n => `一炮穿过 ${n} 米`, shot: s => (s >= 1 ? `每 ${s} 秒一发` : `每秒 ${Math.round(1 / s * 10) / 10} 发`), rifle: '全队合计', board: '叫它来的小队自己上车', most: (n, u) => `全场最多 ${n} ${u}`, free: '开局就是，不用叫' },
  nth: n => `第 ${n}`, after: '波之后', every: '每条街', towns: { shanghai: '上海', tokyo: '东京', block8: '第八街区' },
  trait: '关键特性', counter: '对付它', tale: '设定', now: '现用占位：', taleNote: '写在档案里，不进规则。', name: '代号',
  empty: '未列装', emptyLine: '外形还在设计，这里先空着。', emptyNote: '造好以后，数字补在这里。',
  class: { anvil: '主战坦克', owl: '武装直升机', rain: '火箭炮', wick: '特种部队', herd: '步兵战车', mule: '吉普车' },
  line: { anvil: '堵住路口。一炮打穿一条街。', owl: '哪里危急，飞去哪里。', rain: '停在后方，把远处的尸潮削薄。', wick: '四个人。修路障，点灯，叫来重装备。', herd: '把步兵送上街。', mule: '跑得最快的那一辆。' },
  does: {
    anvil: u => ['霰弹', `正前方 ${u.ability.range} 米扫出一扇弹丸，最前面 ${u.ability.rows} 排倒下。带 ${u.charges} 次。`], rain: u => ['齐射', `箱里剩下的火箭一口气打光，落点散开到 ${u.ability.wide} 倍宽。`],
    wick: u => ['全队火力', `加特林架起来连射 ${u.ability.time} 秒，发射筒和无人机一起上。带 ${u.charges} 次。`], owl: u => ['火箭巢', `${u.ability.count} 发火箭依次砸向同一处，最远 ${u.ability.range} 米。带 ${u.charges} 次。`],
  },
  weak: { anvil: u => `一发要装 ${u.period} 秒，转身也慢。`, rain: u => `${u.least} 米以内是空档，要有人替它看着脚下。`, wick: () => '重装备打光弹药就开走，人还在，又是一支小队。', owl: () => '皮薄。不能修路障，也不能点灯。' },
  marks: {
    'anvil.cn': ['无人炮塔', '可换刃甲', '船艏铲'], 'anvil.us': ['泄压弹舱', '导弹箱架', '直推铲'], 'anvil.ru': ['反无人机顶笼', '长身管主炮', '分离铲'],
    'rain.cn': ['四联发射箱', '装甲驾驶室', '弹药舱段'], 'rain.us': ['六管方箱', '吊装梁', '观察缝'], 'rain.ru': ['三十二管', '车顶钢笼', '横放油桶'],
    'owl.cn': ['后掠短翼', '涵道尾桨', '机头炮'], 'owl.us': ['桅顶雷达', '方形弹巢', '机头炮'], 'owl.ru': ['上下双旋翼', '翼尖长筒', '侧置机炮'],
    'wick.cn': ['加特林', '无人机', '发射筒'], 'wick.us': ['加特林', '无人机', '发射筒'], 'wick.ru': ['加特林', '无人机', '发射筒'],
    walker: ['奔袭者', '行尸'], brute: ['砸路障的前臂', '厚皮'], spitter: ['酸囊', '喷口'], boss: ['胸口炉膛', '拔走的路灯'], 'dog.shanghai': ['黑板', '断尾'], 'dog.tokyo': ['黑板', '断尾'],
    'charger.shanghai': ['三块黑板', '额前撞板'], 'charger.tokyo': ['三块黑板', '獠牙'], 'siege.shanghai': ['背上方碑', '补上的牙'], 'siege.tokyo': ['肩上方碑', '方柱前肢'],
  },
  tales: {
    'anvil.cn': '99A 式 · 五〇改。140 毫米炮，炮塔里没有人。', 'anvil.us': 'M1A2 · 五〇改。弹药全在车尾，殉爆朝外泄。', 'anvil.ru': 'T-90M · 五〇改。152 毫米炮，头上焊一座钢笼。',
    'rain.cn': 'PHL-16 · 五〇改。四轴八轮，两只四联箱。', 'rain.us': 'M142 · 五〇改。一口六管方箱，自己吊装。', 'rain.ru': '「龙卷风-G」· 五〇改。三十二根粗管，两道铁箍。',
    'owl.cn': '直-10 · 五〇改。尾桨收进一只大环里。', 'owl.us': 'AH-64E · 五〇改。旋翼顶上一只雷达鼓。', 'owl.ru': '卡-52 · 五〇改。两层旋翼，没有尾桨。',
    'wick.cn': 'QBZ-191 步枪。机枪手背着六管机枪。', 'wick.us': 'M4A1 步枪。机枪手背着六管机枪。', 'wick.ru': 'AK-12 步枪。机枪手背着六管机枪。',
  },
  no: (n, all) => `${n} / ${all}`, kinds: { infected: '感染者', mutant: '变异兽', weapon: '生物兵器', machine: '机械', fused: '生物机械', chief: '首领' }, unseen: '未证实', pickKind: '敌人的六个类别', blank: '未收录', blankLine: '还没有人带回它的样子。在街上遇到一次，就会收进来。', found: (n, all) => `已收录 ${n} / ${all}`, unknown: '未知',
  foe: {
    walker: { name: '行尸', also: '奔袭者', line: '尸潮的主体。朝听不见低鸣的地方走，跑得快的在前面。', unit: '同屏最多', do: n => `别让它们贴身。远处先削，路障挡住，漏进来的交给步枪。第 ${n.runners} 波起有奔袭者。` },
    brute: { name: '巨汉', line: '很硬，专砸路障。', unit: '一波最多', do: n => `子弹打在它身上只算 ${Math.round(n.hide * 100)}%。用铁砧的主炮，${n.bars.tough.a} 发放倒。` },
    spitter: { name: '喷吐者', line: '躲在尸群后面吐酸。', unit: '一波最多', do: n => `它够得着 ${n.reach} 米，自己很脆。先打它，再打尸群。` },
    boss: { name: '噬灯者', line: '它走到哪，灯灭到哪。', unit: '只有一个', do: n => `灯灭得越多，它越难打伤。守住灯，别让它走到塔下：进了广场，伤害只剩 ${Math.round(n.shell * 100)}%。` },
    dog: { name: '犬群', also: { shanghai: '野狗、貉', tokyo: '野犬、狐' }, line: '快，绕小巷，专咬落单的人和伤员。', unit: n => `一群，一波最多 ${n.packs} 群`, do: () => '单只很脆，一群就要命。别落单，巷口留人。' },
    charger: { name: '冲阵兽', also: { shanghai: '水牛', tokyo: '野猪' }, line: '在关口外排成一线，蓄力，直线冲锋。', unit: '一排', do: n => `它刨地的时候，让开正前方。冲完要停 ${n.halt} 秒喘气，这时打它，伤害多 ${Math.round((n.weak - 1) * 100)}%。` },
    siege: { name: '攻城兽', also: { shanghai: '象', tokyo: '棕熊' }, line: '只来一头，很硬，直奔塔。', unit: '只来一头', do: n => `受创会发狂，朝前猛冲，避开它的路。进了广场，伤害只剩 ${Math.round(n.shell * 100)}%，要在街上打倒它。` },
  },
  lost: '画不出模型', lostLine: '这台设备画不出图形。数字和说明照常可用。', drag: '拖动，转着看', model: n => `${n} 的三维模型，左右方向键转动`, pickClass: '选一类装备', pickFoe: '选一种敌人', pickTown: '哪座城的',
};

const en = {
  sys: 'Federation', same: 'Not in the game yet',
  bars: { fire: 'Fire', guard: 'Protection', move: 'Mobility', harm: 'Threat', tough: 'Toughness', speed: 'Speed' }, per: 'Full bar: the strongest of its kind',
  said: {
    fire: b => `${b.a} damage/s · ${b.b} m radius`, guard: b => `withstands ${b.a.toLocaleString('en-US')} damage`, move: b => `${b.a} km/h`,
    harm: (b, kind) => (b.wall ? (b.a === 100 ? 'one blow opens a barricade' : `one blow: ${b.a}% of a barricade`) : kind === 'walker' ? `surrounded: ${b.a}% of a squad a second` : kind === 'dog' ? `one bite each: ${b.a}% of a squad` : `one hit: ${b.a}% of a squad`),
    tough: b => (b.a === 1 ? 'falls to one Anvil shell' : `${b.a} Anvil shells`), speed: b => `${b.a} km/h`,
  },
  num: { range: ['Range', 'm'], ammo: ['Ammunition', 'rounds'], crew: ['Crew', ''], men: ['Soldiers', ''], price: ['Merit to call', ''], n: ['Numbers', ''], speed: ['Speed', 'km/h'], wave: ['First seen', ''], where: ['Where', ''] },
  sub: { least: n => `cannot hit within ${n} m`, clear: n => `one shell goes through ${n} m`, shot: s => (s >= 1 ? `one every ${s} seconds` : `${Math.round(1 / s * 10) / 10} a second`), rifle: 'for the whole squad', board: 'the squad that calls it gets in', most: n => `${n} at most on the field`, free: 'you start as one' },
  nth: n => `Wave ${n}`, after: 'and after', every: 'Every street', towns: { shanghai: 'Shanghai', tokyo: 'Tokyo', block8: 'Block 8' },
  trait: 'Key feature', counter: 'Against it', tale: 'Background', now: 'Stand-in for now: ', taleNote: 'On file only. Not in the rules.', name: 'Code name',
  empty: 'NOT YET IN SERVICE', emptyLine: 'Its shape is still being designed, so the floor is empty.', emptyNote: 'Its numbers go here once it is built.',
  class: { anvil: 'Main battle tank', owl: 'Attack helicopter', rain: 'Rocket artillery', wick: 'Special forces', herd: 'Infantry fighting vehicle', mule: 'Utility vehicle' },
  line: { anvil: 'Plugs the street. One shell goes the length of a block.', owl: 'Goes where it burns.', rain: 'Stands well back and thins them far out.', wick: 'Four soldiers. They repair, relight and call in the heavy units.', herd: 'Brings the infantry in.', mule: 'The fastest thing on wheels.' },
  does: {
    anvil: u => ['Canister', `A fan of shot ${u.ability.range} m to the front. The first ${u.ability.rows} rows go down. ${u.charges} charges.`], rain: u => ['Salvo', `Every rocket left in the pod at once, spread ${u.ability.wide} times as wide.`],
    wick: u => ['Squad Fire', `The minigun fires for ${u.ability.time} seconds, with the launcher and the drone. ${u.charges} charges.`], owl: u => ['Rocket Pods', `${u.ability.count} rockets, one after another, into one place up to ${u.ability.range} m away. ${u.charges} charges.`],
  },
  weak: { anvil: u => `${u.period} seconds to load, and slow to turn.`, rain: u => `Nothing it can do within ${u.least} m. Somebody has to watch its feet.`, wick: () => 'A heavy unit leaves when it runs dry. Its crew stays, a squad again.', owl: () => 'Thin skin. Cannot repair or relight.' },
  marks: {
    'anvil.cn': ['Unmanned turret', 'Blade armour', 'Bow plough'], 'anvil.us': ['Blow-out magazine', 'Missile racks', 'Straight blade'], 'anvil.ru': ['Drone cage', 'Long gun', 'Split ploughs'],
    'rain.cn': ['Four-round pods', 'Armoured cab', 'Magazine section'], 'rain.us': ['Six-tube pod', 'Loading beams', 'Vision slit'], 'rain.ru': ['Thirty-two tubes', 'Roof cage', 'Fuel drums'],
    'owl.cn': ['Swept stub wing', 'Ducted tail rotor', 'Nose gun'], 'owl.us': ['Mast radar', 'Square pods', 'Nose gun'], 'owl.ru': ['Two rotors', 'Wingtip tubes', 'Side gun'],
    'wick.cn': ['Minigun', 'Drone', 'Launcher'], 'wick.us': ['Minigun', 'Drone', 'Launcher'], 'wick.ru': ['Minigun', 'Drone', 'Launcher'],
    walker: ['Runner', 'Walker'], brute: ['Forearms', 'Thick hide'], spitter: ['Acid sac', 'Spout'], boss: ['Furnace', 'Street lamps it took'], 'dog.shanghai': ['Black slab', 'Cut tail'], 'dog.tokyo': ['Black slab', 'Cut tail'],
    'charger.shanghai': ['Three slabs', 'Ram plate'], 'charger.tokyo': ['Three slabs', 'Tusks'], 'siege.shanghai': ['Stele', 'Replaced tusk'], 'siege.tokyo': ['Stele', 'Square forelimb'],
  },
  tales: {
    'anvil.cn': 'Type 99, 2050 refit. 140 mm gun, nobody in the turret.', 'anvil.us': 'M1A2, 2050 refit. All ammunition in the tail, vented outward.', 'anvil.ru': 'T-90M, 2050 refit. 152 mm gun under a welded cage.',
    'rain.cn': 'PHL-16, 2050 refit. Eight wheels, two four-round pods.', 'rain.us': 'M142, 2050 refit. One six-tube pod. Loads itself.', 'rain.ru': 'Tornado-G, 2050 refit. Thirty-two wide tubes, two iron hoops.',
    'owl.cn': 'Z-10, 2050 refit. The tail rotor sits inside a ring.', 'owl.us': 'AH-64E, 2050 refit. A radar drum above the rotor.', 'owl.ru': 'Ka-52, 2050 refit. Two rotors and no tail rotor.',
    'wick.cn': 'QBZ-191 rifles. The gunner carries a six-barrel gun.', 'wick.us': 'M4A1 rifles. The gunner carries a six-barrel gun.', 'wick.ru': 'AK-12 rifles. The gunner carries a six-barrel gun.',
  },
  no: (n, all) => `${n} / ${all}`, kinds: { infected: 'Infected', mutant: 'Mutants', weapon: 'Bioweapons', machine: 'Machines', fused: 'Biomachines', chief: 'Chiefs' }, unseen: 'Unconfirmed', pickKind: 'The six classes of the enemy', blank: 'NOT ON FILE', blankLine: 'Nobody has brought back a picture. Meet it once on the street and it will be filed here.', found: (n, all) => `${n} of ${all} on file`, unknown: 'Unknown',
  foe: {
    walker: { name: 'Walker', also: 'Runner', line: 'The body of the horde. It walks to where the Hum cannot be heard. The fast ones come first.', unit: 'on screen at most', do: n => `Keep them off you. Thin them far out, hold the barricade, leave the rest to rifles. Runners from wave ${n.runners}.` },
    brute: { name: 'Brute', line: 'Hard to stop. Breaks barricades.', unit: 'in one wave at most', do: n => `Bullets do ${Math.round(n.hide * 100)}% to it. Use the Anvil's gun: ${n.bars.tough.a} shells.` },
    spitter: { name: 'Spitter', line: 'Keeps behind the crowd and spits acid.', unit: 'in one wave at most', do: n => `It reaches ${n.reach} m and is soft itself. Shoot it first, then the crowd.` },
    boss: { name: 'Lamp Eater', line: 'Where it walks, the lamps go out.', unit: 'only one', do: n => `The more lamps are out, the less you hurt it. Hold the lamps and stop it before the spire: in the plaza you do only ${Math.round(n.shell * 100)}%.` },
    dog: { name: 'Dog Pack', also: { shanghai: 'Feral dogs, raccoon dogs', tokyo: 'Feral dogs, foxes' }, line: 'Fast. Goes round by the alleys and takes the lone and the wounded.', unit: n => `in a pack, ${n.packs} packs a wave at most`, do: () => 'One is nothing, a pack is death. Stay together and watch the alleys.' },
    charger: { name: 'Charger', also: { shanghai: 'Water buffalo', tokyo: 'Wild boar' }, line: 'Forms a line outside the gate, gathers itself and charges straight.', unit: 'in a line', do: n => `When it paws the ground, clear its path. After the charge it stands for ${n.halt} seconds and takes ${Math.round((n.weak - 1) * 100)}% more.` },
    siege: { name: 'Siege Beast', also: { shanghai: 'Elephant', tokyo: 'Brown bear' }, line: 'Only one comes. It walks straight for the spire.', unit: 'only one', do: n => `Hurt, it runs wild straight ahead: get out of its way. In the plaza you do only ${Math.round(n.shell * 100)}%. Bring it down in the street.` },
  },
  lost: 'NO PICTURE', lostLine: 'This device cannot draw the models. Numbers and words work as usual.', drag: 'Drag to turn', model: n => `Model of ${n}. Left and right arrow keys turn it`, pickClass: 'Choose a class', pickFoe: 'Choose an enemy', pickTown: 'From which city',
};
export const WORDS = { zh, en };

/** Every character set in the serif face, beyond those the portal has already (src/portal/fonts.json). */
export function serif() {
  const all = []; for (const t of [zh, en]) all.push(Object.values(t.class), Object.values(t.kinds), Object.values(t.bars), Object.values(t.num).map(n => n[0]), Object.values(t.towns), t.every, t.trait, t.counter, t.empty, Object.values(t.does).map(f => f({ ability: {}, charges: 0 })[0]), Object.values(t.marks), t.blank, t.unknown, t.lost, t.nth(0), Object.values(t.foe).map(f => [f.name, typeof f.also === 'object' ? Object.values(f.also) : f.also ?? '']));
  return [...new Set(all.flat(9).join(''))].sort().join('');
}
