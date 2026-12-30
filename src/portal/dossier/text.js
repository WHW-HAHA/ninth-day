// Words of the two showrooms (军械, 档案收录). Numbers come in from numbers.js; whatever is not in the rules stands under "tale" (设定) and the page prints it in a box of its own.
// Names, models and arsenals that the rest of the portal uses too are in ../text.js. New characters in the serif face: python src/portal/dossier/font.py.
const zh = {
  sys: '联邦', pattern: { cn: '亚洲型', us: '美洲型', ru: '欧洲型' },                       // the one way to name a class of one federation: 铁砧 · 亚洲型 (units-v1.md, question 1)
  bars: { fire: '火力', guard: '防护', move: '机动', harm: '威胁', tough: '耐打', speed: '速度' }, per: '以最强的一种为满格',
  said: {
    fire: b => (b.line ? `每秒伤害 ${b.a} · 穿过 ${b.line} 米` : `每秒伤害 ${b.a} · 半径 ${b.b} 米`), guard: b => `顶得住 ${b.a.toLocaleString('en-US')} 伤害`, move: b => `每小时 ${b.a} 公里`,
    harm: (b, kind) => (b.wall ? (b.a === 100 ? '一下砸开路障' : `一下砸掉路障的 ${b.a}%`) : kind === 'walker' ? `围住小队，每秒掉 ${b.a}%` : kind === 'dog' ? `一群各咬一口，小队掉 ${b.a}%` : `一下打掉小队的 ${b.a}%`),
    tough: b => (b.a === 1 ? '铁砧主炮一发就倒' : `铁砧主炮 ${b.a} 发`), speed: b => `每小时 ${b.a} 公里`,
  },
  num: { range: ['射程', '米'], ammo: ['弹药', '发'], crew: ['乘员', '人'], men: ['人数', '人'], price: ['呼叫战功', ''], n: ['成群数量', ''], speed: ['速度', '公里/时'], wave: ['首见', '波'], where: ['哪座城', ''] },
  sub: { least: n => `${n} 米以内打不到`, clear: n => `一炮穿过 ${n} 米`, shot: s => (s >= 1 ? `每 ${s} 秒一发` : `每秒 ${Math.round(1 / s * 10) / 10} 发`), rifle: '全队合计', board: '叫它来的小队自己上车', most: (n, u) => `全场最多 ${n} ${u}`, free: '开局就是，不用叫' },
  nth: n => `第 ${n}`, after: '波之后', every: '每条街', towns: { shanghai: '上海', tokyo: '东京', block8: '第八街区' },
  trait: '关键特性', counter: '对付它', tale: '设定', taleNote: '写在档案里，不进规则。', name: '代号',
  empty: '未列装', emptyLine: '外形还在设计，这里先空着。', emptyNote: '造好以后，数字补在这里。',
  class: { anvil: '主战坦克', owl: '武装直升机', rain: '火箭炮', wick: '步兵小队', herd: '步兵战车', mule: '越野车' },
  line: { anvil: '堵住路口。一炮打穿一条街。', owl: '哪里危急，飞去哪里。', rain: '停在后方，把远处的尸潮削薄。', wick: '四个人。修路障，点灯，叫来重装备。', herd: '把步兵送上街。', mule: '跑得最快的那一辆。' },
  does: {
    anvil: u => ['霰弹', `正前方 ${u.ability.range} 米扫出一扇弹丸，最前面 ${u.ability.rows} 排倒下。带 ${u.charges} 次。`], rain: u => ['齐射', `箱里剩下的火箭一口气打光，落点散开到 ${u.ability.wide} 倍宽。`],
    wick: u => ['全队火力', `转管机枪架起来连射 ${u.ability.time} 秒，发射筒和无人机一起上。带 ${u.charges} 次。`], owl: u => ['火箭巢', `${u.ability.count} 发火箭依次砸向同一处，最远 ${u.ability.range} 米。带 ${u.charges} 次。`],
    herd: u => ['导弹', `追着你指的大家伙飞，最远 ${u.ability.range} 米。带 ${u.charges} 次。`], mule: u => ['弹药箱', `卸下一只箱子，留 ${u.crate.last} 秒，够 ${u.crate.portions} 支打空的小队补满。带 ${u.charges} 只。`],
  },
  weak: { anvil: u => `一发要装 ${u.period} 秒，转身也慢。`, rain: u => `${u.least} 米以内是空档，要有人替它看着脚下。`, wick: () => '重装备打光弹药就开走，人还在，又是一支小队。', owl: () => '皮薄。不能修路障，也不能点灯。', herd: u => `一匣 ${u.mag} 发，换一次 ${u.change} 秒。离它 ${u.guard.r} 米以内的小队，少挨 ${Math.round((1 - u.guard.k) * 100)}% 的伤害。`, mule: () => '皮薄，机枪打不动大家伙。' },
  marks: {
    'anvil.cn': ['无人炮塔', '可换刃甲', '船艏铲'], 'anvil.us': ['泄压弹舱', '外挂装甲', '直推铲'], 'anvil.ru': ['外挂装甲', '长身管主炮', '车首厚梁'],
    'rain.cn': ['四联发射箱', '装甲驾驶室', '弹药舱段'], 'rain.us': ['八管方箱', '吊装梁', '观察缝'], 'rain.ru': ['发射箱', '装甲驾驶室', '油箱'],
    'owl.cn': ['后掠短翼', '涵道尾桨', '机头炮'], 'owl.us': ['双尾翼', '方形弹巢', '下置机炮'], 'owl.ru': ['上下双旋翼', '翼尖长筒', '侧置机炮'],
    'wick.cn': ['转管机枪', '无人机', '发射筒'], 'wick.us': ['转管机枪', '无人机', '发射筒'], 'wick.ru': ['转管机枪', '无人机', '发射筒'],
    ...Object.fromEntries(['cn', 'us', 'ru'].flatMap(s => [[`herd.${s}`, ['导弹箱', '机炮', '侧甲']], [`mule.${s}`, ['车顶机枪', '弹药箱', '侧甲']]])),
    walker: ['奔袭者', '行尸'], brute: ['砸路障的前臂', '厚皮'], spitter: ['酸囊', '喷口'], boss: ['胸口炉膛', '拔走的路灯'], 'dog.shanghai': ['黑板', '断尾'], 'dog.tokyo': ['黑板', '断尾'],
    'charger.shanghai': ['三块黑板', '额前撞板'], 'charger.tokyo': ['三块黑板', '獠牙'], 'siege.shanghai': ['背上方碑', '补上的牙'], 'siege.tokyo': ['肩上方碑', '方柱前肢'],
  },
  tales: {                                                                                // no model name of any real machine, here or anywhere (the owner's rule; tools/portal-check.mjs looks for them)
    'anvil.cn': '上海总装。140 毫米炮，炮塔里没有人，乘员都坐在车体里。', 'anvil.us': '纽约总装。弹药全在车尾，被打中时朝外泄压。', 'anvil.ru': '莫斯科总装。152 毫米炮，炮塔外面再挂一层装甲，中间隔一道缝。',
    'rain.cn': '四轴八轮，两只四联箱，驾驶室也包了装甲。', 'rain.us': '一口八管方箱，打空了自己吊装，不等吊车。', 'rain.ru': '四轴八轮，八根粗管装在一只厚钢箱里，外面两道铁箍。',
    'owl.cn': '尾桨收进一只大环里，贴着楼飞也不怕刮。', 'owl.us': '没有尾桨，两片斜尾板里嵌着四只风扇。不联网，看到的只送给自己这一架。', 'owl.ru': '两层旋翼，没有尾桨，窄街里也转得开。',
    'wick.cn': '机枪手背一挺转管机枪。无人机拖着光纤飞，离小队不出 30 米。', 'wick.us': '机枪手背一挺转管机枪。每顶头盔上都有一盏灯。', 'wick.ru': '机枪手背一挺转管机枪。命令靠哨子和信号灯。',
  },

  no: (n, all) => `${n} / ${all}`, kinds: { infected: '转录体', weapon: '抄坏的', fused: '试笔', mutant: '初稿', machine: '战争机器', chief: '来历不明' }, unseen: '未证实', pickKind: '敌人的六个类别', blank: '未收录', blankLine: '还没有人带回它的样子。', unknown: '未知',
  // the record in two levels (seen.js): not met, lit once, helped to bring down. where: the names of the places, or null for everywhere
  rumour: where => (where ? `传闻在${where}` : '传闻每条街都有'), rumoured: '传闻', toLit: '在街上照到它一次，剪影就收进来。', half: '剪影', next: '还差一步', toFull: '亲手参与打倒它一次，全部档案就打开。',
  found: (classes, all, n, full) => [`已证实 ${classes} 类，共 ${all} 类`, full === undefined ? `${n} 种` : `收录 ${n} 种，全档 ${full} 种`], open: '对局还没开始记录，先全部开放。', broken: '收录记录读不出来，先全部开放。',
  foe: {
    walker: { name: '行尸', also: '奔袭者', line: '尸潮的主体。公报叫转录体。成群赶进城，跑得快的在前面。', unit: '同屏最多', do: n => `别让它们贴身。远处先削，路障挡住，漏进来的交给步枪。第 ${n.runners} 波起有奔袭者。` },
    brute: { name: '巨汉', line: '抄坏了的转录体。很硬，专砸路障。', unit: '一波最多', do: n => `子弹打在它身上只算 ${Math.round(n.hide * 100)}%。用铁砧的主炮，${n.bars.tough.a} 发放倒。` },
    spitter: { name: '喷吐者', line: '抄坏了的转录体。躲在尸群后面吐酸。', unit: '一波最多', do: n => `它够得着 ${n.reach} 米，自己很脆。先打它，再打尸群。` },
    boss: { name: '噬灯者', line: '它走到哪，灯灭到哪。', unit: '只有一个', do: n => `灯灭得越多，它越难打伤。守住灯，别让它走到中枢：进了广场，伤害只剩 ${Math.round(n.shell * 100)}%。` },
    dog: { name: '犬群', also: { shanghai: '野狗、貉', tokyo: '野犬、狐' }, line: '快，绕小巷，专咬落单的人和伤员。', unit: n => `一群，一波最多 ${n.packs} 群`, do: () => '单只很脆，一群就要命。别落单，巷口留人。' },
    charger: { name: '冲阵兽', also: { shanghai: '水牛', tokyo: '野猪' }, line: '在关口外排成一线，蓄力，直线冲锋。', unit: '一排', do: n => `它刨地的时候，让开正前方。冲完要停 ${n.halt} 秒喘气，这时打它，伤害多 ${Math.round((n.weak - 1) * 100)}%。` },
    siege: { name: '攻城兽', also: { shanghai: '象', tokyo: '棕熊' }, line: '只来一头，很硬，直奔中枢。', unit: '只来一头', do: n => `受创会发狂，朝前猛冲，避开它的路。进了广场，伤害只剩 ${Math.round(n.shell * 100)}%，要在街上打倒它。` },
  },
  lost: '画不出模型', lostLine: '这台设备画不出图形。数字和说明照常可用。', drag: '拖动，转着看', model: n => `${n} 的三维模型，左右方向键转动`, pickClass: '选一类装备', family: '全家福', familyLine: '六样装备，同一道墙下。', familyOf: n => `${n}的全家福：坦克、直升机、火箭车、步兵小队、步兵车和越野车`, pickFoe: '选一种敌人', pickTown: '哪座城的',
};

const en = {
  sys: 'Federation', pattern: { cn: 'Asia pattern', us: 'Americas pattern', ru: 'Europe pattern' },
  bars: { fire: 'Fire', guard: 'Protection', move: 'Mobility', harm: 'Threat', tough: 'Toughness', speed: 'Speed' }, per: 'Full bar: the strongest of its kind',
  said: {
    fire: b => (b.line ? `${b.a} damage/s · through ${b.line} m` : `${b.a} damage/s · ${b.b} m radius`), guard: b => `withstands ${b.a.toLocaleString('en-US')} damage`, move: b => `${b.a} km/h`,
    harm: (b, kind) => (b.wall ? (b.a === 100 ? 'one blow opens a barricade' : `one blow: ${b.a}% of a barricade`) : kind === 'walker' ? `surrounded: ${b.a}% of a squad a second` : kind === 'dog' ? `one bite each: ${b.a}% of a squad` : `one hit: ${b.a}% of a squad`),
    tough: b => (b.a === 1 ? 'falls to one Anvil shell' : `${b.a} Anvil shells`), speed: b => `${b.a} km/h`,
  },
  num: { range: ['Range', 'm'], ammo: ['Ammunition', 'rounds'], crew: ['Crew', ''], men: ['Soldiers', ''], price: ['Merit to call', ''], n: ['Numbers', ''], speed: ['Speed', 'km/h'], wave: ['First seen', ''], where: ['Where', ''] },
  sub: { least: n => `cannot hit within ${n} m`, clear: n => `one shell goes through ${n} m`, shot: s => (s >= 1 ? `one every ${s} seconds` : `${Math.round(1 / s * 10) / 10} a second`), rifle: 'for the whole squad', board: 'the squad that calls it gets in', most: n => `${n} at most on the field`, free: 'you start as one' },
  nth: n => `Wave ${n}`, after: 'and after', every: 'Every street', towns: { shanghai: 'Shanghai', tokyo: 'Tokyo', block8: 'Block 8' },
  trait: 'Key feature', counter: 'Against it', tale: 'Background', taleNote: 'On file only. Not in the rules.', name: 'Code name',
  empty: 'NOT YET IN SERVICE', emptyLine: 'Its shape is still being designed, so the floor is empty.', emptyNote: 'Its numbers go here once it is built.',
  class: { anvil: 'Main battle tank', owl: 'Attack helicopter', rain: 'Rocket artillery', wick: 'Infantry squad', herd: 'Infantry fighting vehicle', mule: 'Scout car' },
  line: { anvil: 'Plugs the street. One shell goes the length of a block.', owl: 'Goes where it burns.', rain: 'Stands well back and thins them far out.', wick: 'Four soldiers. They repair, relight and call in the heavy units.', herd: 'Brings the infantry in.', mule: 'The fastest thing on wheels.' },
  does: {
    anvil: u => ['Canister', `A fan of shot ${u.ability.range} m to the front. The first ${u.ability.rows} rows go down. ${u.charges} charges.`], rain: u => ['Salvo', `Every rocket left in the pod at once, spread ${u.ability.wide} times as wide.`],
    wick: u => ['Squad Fire', `The rotary gun fires for ${u.ability.time} seconds, with the launcher and the drone. ${u.charges} charges.`], owl: u => ['Rocket Pods', `${u.ability.count} rockets, one after another, into one place up to ${u.ability.range} m away. ${u.charges} charges.`],
    herd: u => ['Missile', `It follows the big one you point at, up to ${u.ability.range} m. ${u.charges} charges.`], mule: u => ['Ammunition Crate', `Sets down a crate that stays ${u.crate.last} seconds and refills ${u.crate.portions} empty squads. ${u.charges} crates.`],
  },
  weak: { anvil: u => `${u.period} seconds to load, and slow to turn.`, rain: u => `Nothing it can do within ${u.least} m. Somebody has to watch its feet.`, wick: () => 'A heavy unit leaves when it runs dry. Its crew stays, a squad again.', owl: () => 'Thin skin. Cannot repair or relight.', herd: u => `${u.mag} rounds a magazine, ${u.change} seconds to change it. Squads within ${u.guard.r} m of it take ${Math.round((1 - u.guard.k) * 100)}% less damage.`, mule: () => 'Thin skin, and its gun is too light for the big ones.' },
  marks: {
    'anvil.cn': ['Unmanned turret', 'Blade armour', 'Bow plough'], 'anvil.us': ['Blow-out magazine', 'Add-on armour', 'Straight blade'], 'anvil.ru': ['Add-on armour', 'Long gun', 'Bow beam'],
    'rain.cn': ['Four-round pods', 'Armoured cab', 'Magazine section'], 'rain.us': ['Eight-tube pod', 'Loading beams', 'Vision slit'], 'rain.ru': ['Launch box', 'Armoured cab', 'Fuel tank'],
    'owl.cn': ['Swept stub wing', 'Ducted tail rotor', 'Nose gun'], 'owl.us': ['Twin tail', 'Square pods', 'Belly gun'], 'owl.ru': ['Two rotors', 'Wingtip tubes', 'Side gun'],
    'wick.cn': ['Rotary gun', 'Drone', 'Launcher'], 'wick.us': ['Rotary gun', 'Drone', 'Launcher'], 'wick.ru': ['Rotary gun', 'Drone', 'Launcher'],
    ...Object.fromEntries(['cn', 'us', 'ru'].flatMap(s => [[`herd.${s}`, ['Missile box', 'Autocannon', 'Side armour']], [`mule.${s}`, ['Roof gun', 'Ammunition crates', 'Side armour']]])),
    walker: ['Runner', 'Walker'], brute: ['Forearms', 'Thick hide'], spitter: ['Acid sac', 'Spout'], boss: ['Furnace', 'Street lamps it took'], 'dog.shanghai': ['Black slab', 'Cut tail'], 'dog.tokyo': ['Black slab', 'Cut tail'],
    'charger.shanghai': ['Three slabs', 'Ram plate'], 'charger.tokyo': ['Three slabs', 'Tusks'], 'siege.shanghai': ['Stele', 'Replaced tusk'], 'siege.tokyo': ['Stele', 'Square forelimb'],
  },
  tales: {
    'anvil.cn': 'Assembled in Shanghai. 140 mm gun, nobody in the turret. The crew sits in the hull.', 'anvil.us': 'Assembled in New York. All ammunition in the tail, vented outward when it is hit.', 'anvil.ru': 'Assembled in Moscow. 152 mm gun. A second layer of armour hangs outside the turret, with a gap between.',
    'rain.cn': 'Eight wheels, two four-round pods, armour round the cab.', 'rain.us': 'One eight-tube pod. It lifts its own reloads and waits for no crane.', 'rain.ru': 'Eight wheels, eight wide tubes in one thick steel box, two iron hoops round it.',
    'owl.cn': 'The tail rotor sits inside a ring, so it can fly close to walls.', 'owl.us': 'No tail rotor: four fans sit in two slanted tail plates. It is on no network. What it sees goes to this one machine.', 'owl.ru': 'Two rotors and no tail rotor. It can turn in a narrow street.',
    'wick.cn': 'The gunner carries a rotary gun. The drone trails a fibre and stays within 30 m.', 'wick.us': 'The gunner carries a rotary gun. There is a lamp on every helmet.', 'wick.ru': 'The gunner carries a rotary gun. Orders go by whistle and signal lamp.',
  },

  no: (n, all) => `${n} / ${all}`, kinds: { infected: 'The Transcribed', weapon: 'Miscopies', fused: 'Sketches', mutant: 'The Drafts', machine: 'War machines', chief: 'Unplaced' }, unseen: 'Unconfirmed', pickKind: 'The six classes of the enemy', blank: 'Not on File', blankLine: 'Nobody has brought back a picture.', unknown: 'Unknown',
  rumour: where => (where ? `Rumoured in ${where}` : 'Rumoured everywhere'), rumoured: 'Rumoured', toLit: 'Get a light on it once and its outline is filed here.', half: 'Outline', next: 'One step left', toFull: 'Take part in bringing one down and the whole file opens.',
  found: (classes, all, n, full) => [`${classes} of ${all} classes confirmed`, full === undefined ? `${n} kinds` : `${n} on file, ${full} in full`], open: 'Battles do not write this record yet, so every file is open.', broken: 'The record could not be read, so every file is open.',
  foe: {
    walker: { name: 'Walker', also: 'Runner', line: 'The body of the horde. Bulletins call them the Transcribed. Driven into the city in crowds. The fast ones come first.', unit: 'on screen at most', do: n => `Keep them off you. Thin them far out, hold the barricade, leave the rest to rifles. Runners from wave ${n.runners}.` },
    brute: { name: 'Brute', line: 'A miscopy. Hard to stop. Breaks barricades.', unit: 'in one wave at most', do: n => `Bullets do ${Math.round(n.hide * 100)}% to it. Use the Anvil's gun: ${n.bars.tough.a} shells.` },
    spitter: { name: 'Spitter', line: 'A miscopy. Keeps behind the crowd and spits acid.', unit: 'in one wave at most', do: n => `It reaches ${n.reach} m and is soft itself. Shoot it first, then the crowd.` },
    boss: { name: 'Lamp Eater', line: 'Where it walks, the lamps go out.', unit: 'only one', do: n => `The more lamps are out, the less you hurt it. Hold the lamps and stop it before the hub: in the plaza you do only ${Math.round(n.shell * 100)}%.` },
    dog: { name: 'Dog Pack', also: { shanghai: 'Feral dogs, raccoon dogs', tokyo: 'Feral dogs, foxes' }, line: 'Fast. Goes round by the alleys and takes the lone and the wounded.', unit: n => `in a pack, ${n.packs} packs a wave at most`, do: () => 'One is nothing, a pack is death. Stay together and watch the alleys.' },
    charger: { name: 'Charger', also: { shanghai: 'Water buffalo', tokyo: 'Wild boar' }, line: 'Forms a line outside the gate, gathers itself and charges straight.', unit: 'in a line', do: n => `When it paws the ground, clear its path. After the charge it stands for ${n.halt} seconds and takes ${Math.round((n.weak - 1) * 100)}% more.` },
    siege: { name: 'Siege Beast', also: { shanghai: 'Elephant', tokyo: 'Brown bear' }, line: 'Only one comes. It walks straight for the hub.', unit: 'only one', do: n => `Hurt, it runs wild straight ahead: get out of its way. In the plaza you do only ${Math.round(n.shell * 100)}%. Bring it down in the street.` },
  },
  lost: 'NO PICTURE', lostLine: 'This device cannot draw the models. Numbers and words work as usual.', drag: 'Drag to turn', model: n => `Model of ${n}. Left and right arrow keys turn it`, pickClass: 'Choose a class', family: 'Family picture', familyLine: 'All six, under one wall.', familyOf: n => `${n}, all together: tank, helicopter, rocket truck, infantry squad, infantry vehicle and scout car`, pickFoe: 'Choose an enemy', pickTown: 'From which city',
};
export const WORDS = { zh, en };

/** Every character set in the serif face, beyond those the portal has already (src/portal/fonts.json). */
export function serif() {
  const all = []; for (const t of [zh, en]) all.push(Object.values(t.class), Object.values(t.pattern), Object.values(t.kinds), Object.values(t.bars), Object.values(t.num).map(n => n[0]), Object.values(t.towns), t.every, t.trait, t.counter, t.empty, Object.values(t.does).map(f => f({ ability: {}, crate: {}, charges: 0 })[0]), Object.values(t.marks), t.blank, t.unknown, t.next, t.rumour(null), t.rumour(Object.values(t.towns).join('')), t.lost, t.family, t.nth(0), Object.values(t.foe).map(f => [f.name, typeof f.also === 'object' ? Object.values(f.also) : f.also ?? '']));
  return [...new Set(all.flat(9).join(''))].sort().join('');
}
