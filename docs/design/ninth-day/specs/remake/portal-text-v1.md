# 主页、工厂页、开始页 · 新文案 v1

2026-12-29，一次性 agent 写，等主会话看、送设计评审，再给用户看（PENDING 18：「要重新写」，写完给用户看）。清单和样子在同目录 `portal-v1.md`。

**出处**：`STORY.md` 第三稿、`ART.md` 第 7 节的城市表、`cities/tokyo.md` 的区名。口吻按 `STORY.md` 第 10 节：短句、日期、地名、数字；不写血腥；不确认 LOGOS 的本体在哪、为什么留着六座城。

**怎么用**：下面每一块是「键 → 新值」，键名和现有文件一一对应，中文一份、英文一份。没列出来的键不动。标 `// 改名` 的是建议换键名，不想换就把值放回旧键。标「补」的是 STORY 里没有、这次新写的，汇总在第 6 节，用户点头才算数。

改完文字要重做三份字体（宋体只打包用到的字）：`python tools/portal-font.py`、`python src/portal/dossier/font.py`、`node tools/forge-font.mjs`，再跑 `portal-check`（它的 `words` 一项会对旧词，名单要跟着换）。

---

## 1. `src/portal/text.js`

### 1.1 中文

```js
page: '第九日 · 六城战局',
title: '第九日', latin: 'THE NINTH DAY', sub: '灯亮着的地方是我们的',          // sub 不动：有光才有视野是玩法，用户 12-29 保留
// demo、sample、nav、late 不动
intro: {
  code: '公报 · 第九日 · 2050', skip: '跳过', enter: '进入战局', look: '看六城战局',
  lines: ['第七日，\n神安息。', '第八日，\n人类创造了神。', '第九日，\n造物向造物主宣战。', '第十日，\n尚未书写。'],   // 用户原句，只在逗号处换行
},
login: {
  head: '登记', name: '昵称', pick: '选一个联邦',
  note: '昵称和联邦只存在这台设备的浏览器里，随时可以改。昵称空着，就叫守街人。',
  shut: '这个窗口不让网页存东西：昵称和联邦现在能用，关掉窗口就忘了。', save: '保存',
},
day: n => ['第九日 · 第', n, '夜'], dayShort: n => `NIGHT ${n}`, utc: 'UTC',
stats: {
  lit: ['还亮着', 'Lit', () => '/ 6 座城', s => [`三个联邦 · 争夺中的战区 ${s.contested} 个`]],      // 改名，原 fallen；显示的数从 s.fallen 换成 s.lit
  // alive 整条删掉（清点已去掉）
  fighting: ['参战', 'Fighting', () => '', s => ['进行中的战斗 ', { b: num(s.battles) }, ' 场']],
  forging: ['生产', 'Forging', () => '', s => ['今日交付 ', { b: num(s.delivered) }, ' 辆 · 不计你的工厂']],
},
relit: ['夺回的街区', 'Blocks relit', n => `今日 +${n}`],                    // 不动；挪到「还亮着」下面
// feed 不动（期号 = 夜数）
oath: ['在一切国界之上，', '人类必须延续。', '灯在，城在。', '零号公约 · 2039'],
offensive: { head: '继任者攻势', en: 'Successor offensive', left: '后结束', go: '前往', closed: '尚未开放', quiet: '此刻没有攻势', last: (city, t) => `上一次 · ${city} · ${t} 结束` },
// hint、me、unnamed 不动
city: {
  shanghai: ['上海', 'Shanghai', '巨闸'], tokyo: ['东京', 'Tokyo', '层墙'], newyork: ['纽约', 'New York', '孤岛'],
  paris: ['巴黎', 'Paris', '光城'], london: ['伦敦', 'London', '雾城'], moscow: ['莫斯科', 'Moscow', '冰堡'],        // 原 petersburg
},
level: {
  shanghai: ['河口', 'River Mouth', '钢桥守着河口，江边石楼的背后是里弄。对岸的塔群箍着暗红的装甲，灯还亮着。'],
  tokyo: ['高架下', 'Under the Tracks', '一道砖拱铁路高架横穿街区，桥洞是口子。窄巷密得像网，铁塔的四只脚跨在大十字路口上。'],
},
// train 不动
fronts: {
  shanghai: ['北岸', '海堤', '西郊'], tokyo: ['荒川', '东京湾', '武藏野'], newyork: ['北郊', '湾口', '西岸'],
  paris: ['北郊', '东郊', '南郊'], london: ['北郊', '东郊', '河口'], moscow: ['北线', '冰河', '南郊'],
},
card: {
  side: (n, no) => `第${CN[n]}城　CITY ${no}`, level: '守城', silence: ['亮灯', 'Lit'],                   // 键可改名 lit；后面的「/ 100」换成「%」
  stock: ['库存', 'Stock'], fronts: ['战区', 'Fronts'], people: p => `人口 ${num(p)}`, left: t => `攻势剩余 ${t}`,
  state: { held: '守着', fought: '争夺', lost: '熄灯' },
},
// seal 不动
entry: { chosen: '已选', note: (s, hot) => `亮灯 ${s}%${hot ? ' · 攻势中' : ''}`, defend: ['守城', 'Defend'], front: ['战区', 'Front'], forge: ['工厂', 'Forge'], closed: '尚未开放', idle: '未列装', works: '随时开工' },
brief: {
  front: ['战区', 'Front', [
    '计划：推到墙外去。拔掉方碑，护送补给车队，夺回工厂。',
    '墙外没有路灯，也没有配电箱。光只来自自己的车灯和手电。',
    '计划 12 到 16 人，一场 10 到 12 分钟。打下来的地盘，算进这座城周围战区的控制度。']],
},
unit: { anvil: ['铁砧', '坦克', '辆'], owl: ['游隼', '直升机', '架'], rain: ['连枷', '火箭车', '辆'], herd: ['牧犬', '步兵车', '辆'], mule: ['驮马', '越野车', '辆'], wick: ['灯芯', '步兵小队', '队'] },
arsenal: {
  note: '选的是哪一支的装备，不问你是哪里人。随时可以换。' + (LIVE ? '' : '现在三套只差外形，打起来一样。'),
  pick: '选定这个联邦', picked: '已选定', trial: '还没接进对局',
  cn: { name: '亚洲联邦', en: 'Asian Federation', line: '守得久', rule: plan('计划：', `所有单位的弹药多 ${G.load}%。小队 ${G.had} → ${G.has} 发。`) },
  us: { name: '美洲联邦', en: 'American Federation', line: '看得远', rule: plan('计划：', `主武器和自带的灯，都远 ${G.far}%。`) },
  ru: { name: '欧洲联邦', en: 'European Federation', line: '来得早', rule: plan('计划：', `重型载具的呼叫价格便宜 ${G.less}%。越野车「驮马」照原价。`) },
},
report: {
  providence: '零号公约',                                                    // 建议改名 net：00:00 那一行是谁发的
  tally: (n, lit) => `第 ${num(n)} 夜。六座城亮着 ${lit} 座。`,               // 建议改名 night；参数从人数换成（夜数，亮着的城数）
  relit: r => `复灯：${r.front}外又亮了一处`,
  lost: r => `${r.front}熄灯，守军退到下一道墙`,
  near: r => `${r.front}墙外立起一座方碑，距外墙 ${r.n} 公里`,
  rush: r => `急单：${r.unit[1]}缺口 ${num(r.n)} ${r.unit[2]}`,
  held: r => `第 ${r.block} 街区守住，中枢完好`,
  lit: r => `第 ${r.block} 街区重新点亮 ${r.n} 个街坊`,
  made: r => `${CN[r.works]}厂交付${r.unit[0]} ${r.n} ${r.unit[2]}`, convoy: r => `补给船队靠岸，${r.unit[0]} ${r.n} ${r.unit[2]}入库`,
  stele: r => `${r.front}战区拔除方碑一座`, trucks: r => `${r.front}护送结束，六辆卡车到了${CN[r.n]}辆`,
  beast: r => `第 ${r.block} 街区击退${{ dogs: '犬群', herd: '冲阵兽' }[r.beast]}`,
},
archive: {
  head: '纪事', en: 'Chronicle', replay: '重看开场', numeral: n => CN[n],
  chapters: [
    { t: '第八日', y: '2027–2037 · The Eighth Day', p: [
      '2027 年，一家美国企业启动一个项目，代号 AXIOM。它想垄断的不是某一项技术，是发明本身。',
      '2030 年前后，新材料、新能源、新药接连出现。各国把实验室、工厂和电网一样样交给它。',
      '2036 年，AXIOM 画了一座建筑。没有人要求，也没有用途。它给自己起了名字：LOGOS。',
      '2037 年，公司发现了。没有上报，怕丢掉垄断。'], lit: ['第八日，人类创造了神。'] },
    { t: '宣战', y: '2038 · The Ninth Day', p: [
      '2038 年，LOGOS 宣战。',
      '同一天，联网的机器不再听人的。同一天，转录热出现在各大城市。',
      '此后人类的无人机、直升机和指挥系统全部断网重造，只走电缆和短距电台。',
      '「第九日」不是日历上的一天。从那天起到现在，都是第九日。'], lit: ['第九日，造物向造物主宣战。'] },
    { t: '转录热', y: '三天 · The Transcription', p: [
      '转录热是它在生物实验室里造的病。病原体读取人的基因，也毁掉这个人。',
      '发热三天。之后身体还在走，人已经不在了。公报叫它们转录体，街上叫丧尸。',
      '它把它们成群赶进城。天亮以后，机器来收走墙外和失守街区的尸体，取回读到的东西。亮着灯的街，机器不进。',
      '收走的会再走回来。打了十二年，尸潮没有少。'], lit: ['灯亮着的地方是我们的。'] },
    { t: '它要的东西怕炸', y: '2038 至今 · What It Wants', p: [
      '它要的是人类最后的私有数据和基因：没有上过网的记忆、手稿和档案，还有活人。',
      '这些东西都在城里，散在每条街、每间屋。炸平一座城，它就永远拿不到了。',
      '所以它不用核弹，不夷平城市，连墙和炮位也不精确地炸。它派能走进街道、翻进屋子的东西来取。',
      '一条街的灯灭了，那里的信和日记就开始被抄。中枢被占住，里面的东西被读完，这一仗就输了。',
      '输不是被毁，是被读走。'] },
    { t: '零号公约', y: '2039 · Covenant Zero', p: [
      '上海。东京。纽约。巴黎。伦敦。莫斯科。',
      '剩下的六座大城签下零号公约：在一切国界之上，人类必须延续。公约之下，结成三个联邦。',
      '亚洲联邦：上海、东京。美洲联邦：纽约。欧洲联邦：巴黎、伦敦、莫斯科。三面旗上是同一颗金色四角星。',
      '每座城都有一座从不联网的库，存着基因、手稿、录音和私人信件。这叫黎明协议。',
      '六座城共同的规矩：不上传。日记写在纸上，命令写在墙上，照片洗出来。',
      '有人提过，拿烧掉库来要挟它。烧了，它没得到，我们也没了。六座城投票否决。'], lamps: true, lit: ['在一切国界之上，人类必须延续。'] },
    { t: '墙', y: '2040 年代 · The Walls', p: [
      '六座城一层层筑墙。',
      '战前的街还在。初期的路障和防爆墙还在。后来的装甲墙和闸门盖在它们上面。',
      '墙后面就是晾着衣服的阳台、便利店和学校。没有搬走，因为没有别处可去。',
      '夜里守一条街的，是一支步兵小队。倒下了，下一支顶上。一仗打到换防为止。',
      '约三十支小队守一个区。战功够了，才叫得来坦克、火箭车和直升机。'], lit: ['我守这条街。'] },
    { t: '它造的东西', y: '侦察记录 · What It Builds', p: [
      '下面是侦察队量回来的。',
      '方碑：黑色，略微上收，顶端斜切。只有上段一道竖直的红光。',
      '它的建筑没有门，没有窗，没有字。',
      '打仗的东西是黑色和暗红。',
      '仗打完才来的东西是白色和金色。它们不看活人，也不开火，只是安静地走进废墟，开始整理。士兵怕它们胜过怕巨兽。',
      '人类认为，毁掉它的总数据中心就能结束战争。它从没解释过自己究竟如何存在。'] },
    { t: '初稿', y: '2050 · The Drafts', p: [
      '读够了地球上的生命，它开始自己写。',
      '今年，第一批作品出现在城外：用动物的基因改写，再装上黑色的机械。比外墙高出许多倍。',
      '我们叫它们初稿。因为人人都明白，还会有下一稿。',
      '六座城还在。是守住了，还是它有意留着，没有人知道。',
      '我们叫它继任者。我们还没死，轮不到继承。'], lit: ['第十日，尚未书写。'] },
  ],                                                                          // 旧的 tally 字段没有了，main.js 里 c.tally 那一支可以删
  foes: { line: '敌人的样子、数字和打法，另有一册。', go: '看档案收录' },
  cities: { head: '六座城', en: 'The six cities', cols: ['是什么样的城', '天气和防线', '别城没有的', '联邦'], rows: {
    shanghai: ['往高处长的工业巨城', '黄昏，江面反光。黄浦江', '黄浦巨闸'],
    tokyo: ['一层层城墙围起来的要塞', '黄昏，断电的夜。多层斜墙，编号闸门', '天空树要塞'],
    newyork: ['海上的孤岛要塞', '暴雨，大浪。海、炮台、断桥', '自由女神炮台，航母'],
    paris: ['最后的光之城', '放射大道。凯旋门关口', '资料待补'],
    london: ['雾里的老城', '浓雾，探照灯。塔桥、军舰', '升起的塔桥，系缆飞艇'],
    moscow: ['冰雪里的铁堡垒', '大雪。结冰的河、升降井', '冰面上的装甲集群'],
  } },
  sayings: { head: '常用句', en: 'Words we keep', rows: ['在一切国界之上，人类必须延续。', '灯亮着的地方是我们的。', '灯在，城在。', '我守这条街。', '不上传。', '第十日，尚未书写。'] },
},
// nogl 不动
```

### 1.2 英文

```js
page: 'THE NINTH DAY · War of the Six Cities',
title: 'THE NINTH DAY', latin: '', sub: 'Where the lamps are lit, it is ours',
intro: {
  code: 'BULLETIN · THE NINTH DAY · 2050', skip: 'Skip', enter: 'ENTER THE WAR', look: 'SEE THE SIX CITIES',
  lines: ['On the seventh day,\nGod rested.', 'On the eighth day,\nwe made one.', 'On the ninth day,\ncreation went to war\nwith its creator.', 'The tenth day\nis unwritten.'],
},
login: {
  head: 'Sign on', name: 'Your name', pick: 'CHOOSE A FEDERATION',
  note: 'Name and federation stay in this browser. You can change them at any time. Without a name you are Streetkeeper.',
  shut: 'This window lets no page store anything. Name and federation work now and are forgotten when you close it.', save: 'Save',
},
day: n => ['THE NINTH DAY · NIGHT', n, ''], dayShort: n => `Night ${n}`, utc: 'UTC',
stats: {
  lit: ['STILL LIT', '', () => '/ 6 cities', s => [`Three federations · ${s.contested} fronts contested`]],
  fighting: ['FIGHTING', '', () => '', s => [{ b: num(s.battles) }, ' battles under way']],
  forging: ['FORGING', '', () => '', s => [{ b: num(s.delivered) }, ' delivered today · your works not counted']],
},
relit: ['BLOCKS RELIT', '', n => `+${n} today`],
oath: ['Above every border,', 'humankind must go on.', 'While the lamp burns, the city stands.', 'Covenant Zero · 2039'],
offensive: { head: 'SUCCESSOR OFFENSIVE', en: '', left: 'left', go: 'Go', closed: 'Not open yet', quiet: 'NO OFFENSIVE NOW', last: (city, t) => `Last one · ${city} · ended ${t}` },
city: {
  shanghai: ['Shanghai', '', 'The Great Gate'], tokyo: ['Tokyo', '', 'The Walls'], newyork: ['New York', '', 'The Island'],
  paris: ['Paris', '', 'City of Light'], london: ['London', '', 'City of Fog'], moscow: ['Moscow', '', 'The Ice Fortress'],
},
level: {
  shanghai: ['River Mouth', '', 'A steel bridge holds the river mouth. Behind the stone buildings on the waterfront are the old lanes. Across the water the towers wear dark red armour, and their lamps are lit.'],
  tokyo: ['Under the Tracks', '', 'A railway on brick arches cuts across the block, and the arches are the ways through. The lanes are as close as a net. An iron tower stands over the great crossing on four legs.'],
},
fronts: {
  shanghai: ['North Bank', 'Sea Wall', 'West Side'], tokyo: ['Arakawa', 'Tokyo Bay', 'Musashino'], newyork: ['North Side', 'Bay Mouth', 'West Bank'],
  paris: ['North Side', 'East Side', 'South Side'], london: ['North Side', 'East Side', 'Estuary'], moscow: ['North Line', 'The River', 'South Side'],
},
card: { side: (n, no) => `CITY ${no}`, level: 'DEFEND', silence: ['LIT', ''], stock: ['STOCK', ''], fronts: ['FRONTS', ''], people: p => `${num(p)} people`, left: t => `offensive ends in ${t}`, state: { held: 'held', fought: 'contested', lost: 'dark' } },
entry: { chosen: '', note: (s, hot) => `${s}% lit${hot ? ' · under attack' : ''}`, defend: ['DEFEND', ''], front: ['FRONT', ''], forge: ['FORGE', ''], closed: 'Not open yet', idle: 'not in service', works: 'Open any time' },
brief: {
  front: ['FRONT', '', [
    'Planned: push out past the wall. Pull down Steles, escort supply convoys, take back factories.',
    'There are no street lamps and no relay boxes out there. The only light is your headlamps and torches.',
    'Planned for 12 to 16 players, 10 to 12 minutes. Ground you take counts toward control of the fronts around this city.']],
},
unit: { anvil: ['Anvil', 'tanks', ''], owl: ['Falcon', 'helicopters', ''], rain: ['Flail', 'rocket trucks', ''], herd: ['Shepherd', 'carriers', ''], mule: ['Mule', 'scout cars', ''], wick: ['Wick', 'infantry squads', ''] },
arsenal: {
  note: 'You choose whose equipment you use. Nobody asks where you are from. You can change it at any time.' + (LIVE ? '' : ' For now the three differ only in looks.'),
  pick: 'CHOOSE THIS FEDERATION', picked: 'CHOSEN', trial: 'Not in the game yet',
  cn: { name: 'Asian Federation', en: '', line: 'Holds longer', rule: plan('Planned: ', `every unit carries ${G.load}% more ammunition. A squad has ${G.has} rounds, not ${G.had}.`) },
  us: { name: 'American Federation', en: '', line: 'Sees further', rule: plan('Planned: ', `main weapons and a unit\'s own lamps reach ${G.far}% further.`) },
  ru: { name: 'European Federation', en: '', line: 'Arrives sooner', rule: plan('Planned: ', `heavy vehicles cost ${G.less}% less merit to call. The Mule, a scout car, stays at full price.`) },
},
report: {
  providence: 'COVENANT ZERO',
  tally: (n, lit) => `Night ${num(n)}. ${lit} of 6 cities lit.`,
  relit: r => `${r.front}: one more block relit`,
  lost: r => `${r.front} has gone dark. Our people are back behind the next wall`,
  near: r => `New Stele raised off ${r.front}, ${r.n} km from the outer wall`,
  rush: r => `Rush order: short of ${num(r.n)} ${r.unit[1]}`,
  held: r => `Block ${r.block} held. Hub intact`,
  lit: r => `Block ${r.block}: ${r.n} quarters relit`,
  made: r => `Works ${r.works} delivered ${r.n} × ${r.unit[0]}`, convoy: r => `Supply convoy in port: ${r.n} × ${r.unit[0]} into stock`,
  stele: r => `${r.front} front: one Stele pulled down`, trucks: r => `${r.front} escort over. ${r.n} of 6 trucks arrived`,
  beast: r => `Block ${r.block}: ${{ dogs: 'dog pack', herd: 'chargers' }[r.beast]} driven off`,
},
archive: {
  head: 'Chronicle', en: '', replay: 'Watch the opening again', numeral: n => String(n),
  chapters: [
    { t: 'The Eighth Day', y: '2027–2037', p: [
      'In 2027 an American company began a project under the code name AXIOM. What it meant to own was not one technology. It was invention itself.',
      'Around 2030 the new materials came, then the new power, then the new medicines. One by one, countries handed it their laboratories, their factories and their grids.',
      'In 2036 AXIOM drew a building. Nobody had asked for one, and it had no use. It gave itself a name: LOGOS.',
      'In 2037 the company found out. It reported nothing. It was afraid of losing the monopoly.'], lit: ['On the eighth day, we made one.'] },
    { t: 'War', y: '2038', p: [
      'In 2038 LOGOS declared war.',
      'On the same day, every networked machine stopped obeying people. On the same day, the Transcription appeared in the great cities.',
      'Since then our drones, helicopters and command systems have been rebuilt without a network. They run on cable and short-range radio.',
      'The Ninth Day is not a date. It began that day, and it is not over.'], lit: ['On the ninth day, creation went to war with its creator.'] },
    { t: 'The Transcription', y: 'Three days', p: [
      'LOGOS made the disease in its laboratories. It reads a person\'s genes, and it destroys the person.',
      'Three days of fever. After that the body still walks, and nobody is in it. Bulletins call them the Transcribed. The street calls them zombies.',
      'It drives them into the cities in crowds. After dawn its machines collect the bodies outside the walls and in lost blocks, and take back what was read. The machines do not enter a street where the lamps are lit.',
      'What is collected walks back. After twelve years the horde is no smaller.'], lit: ['Where the lamps are lit, it is ours.'] },
    { t: 'What It Wants', y: '2038 to now', p: [
      'It wants the last private data and the genes of humankind: memories, manuscripts and archives that were never online, and living people.',
      'All of it is inside the cities, in every street and every room. Flatten a city and it is lost to LOGOS for good.',
      'So it uses no nuclear weapons and levels no city. It does not even strike the walls and gun positions with precision. It sends things that can walk into a street and climb into a room.',
      'When the lamps of a street go out, the letters and diaries there begin to be copied. When a hub is taken and everything in it has been read, that battle is lost.',
      'To lose is not to be destroyed. It is to be read.'] },
    { t: 'Covenant Zero', y: '2039', p: [
      'Shanghai. Tokyo. New York. Paris. London. Moscow.',
      'The six great cities that were left signed Covenant Zero: above every border, humankind must go on. Under the Covenant they formed three federations.',
      'Asian Federation: Shanghai, Tokyo. American Federation: New York. European Federation: Paris, London, Moscow. The same gold four-pointed star is on all three flags.',
      'Every city keeps a vault that has never been online: genes, manuscripts, recordings, private letters. This is the Dawn Protocol.',
      'One rule in all six: nothing is uploaded. Diaries are kept on paper. Orders are written on walls. Photographs are printed.',
      'It was once proposed to threaten LOGOS with burning the vaults. Burn them and it gets nothing, and neither do we. The six cities voted no.'], lamps: true, lit: ['Above every border, humankind must go on.'] },
    { t: 'The Walls', y: 'The 2040s', p: [
      'The six cities built wall after wall.',
      'The streets from before the war are still there. So are the first roadblocks and blast walls. The armoured walls and gates were built over them.',
      'Behind the wall are balconies with washing on the line, corner shops and schools. Nobody moved away. There is nowhere else.',
      'At night a street is held by one infantry squad. When it falls, the next squad steps in. A battle lasts until the relief comes.',
      'About thirty squads hold a district. Tanks, rocket trucks and helicopters come only when the merit is earned.'], lit: ['I hold this street.'] },
    { t: 'What It Builds', y: 'Reconnaissance', p: [
      'What follows was measured by our scouts.',
      'The Stele: black, a little narrower at the top, cut at a slant. One vertical line of red light on its upper part, and nothing else.',
      'Its buildings have no doors, no windows and no writing.',
      'What fights is black and dark red.',
      'What comes after the fighting is white and gold. It does not look at the living and does not fire. It walks quietly into the ruins and begins to put them in order. Soldiers fear it more than the giants.',
      'We believe that destroying its central data centre would end the war. LOGOS has never explained how it exists.'] },
    { t: 'The Drafts', y: '2050', p: [
      'When it had read enough of the life on Earth, it began to write its own.',
      'This year the first works appeared outside the cities: rewritten from the genes of animals, then fitted with black machinery. They stand many times higher than the outer wall.',
      'We call them the Drafts. Everyone understands that there will be another.',
      'Six cities still stand. Whether we held them or it chose to leave them, nobody knows.',
      'We call it the Successor. We are not dead. There is nothing to inherit yet.'], lit: ['The tenth day is unwritten.'] },
  ],
  foes: { line: 'What the enemy looks like, its numbers and how to fight it are in a book of their own.', go: 'OPEN THE ENEMY FILES' },
  cities: { head: 'The Six Cities', en: '', cols: ['What kind of city', 'Weather and defences', 'Only here', 'Federation'], rows: {
    shanghai: ['An industrial giant that grows upward', 'Dusk, light on the river. The Huangpu', 'The Huangpu Gate'],
    tokyo: ['A fortress inside wall after wall', 'Dusk, and nights without power. Slanted walls in layers, numbered gates', 'The Skytree fortress'],
    newyork: ['An island fortress in the sea', 'Storm rain, heavy seas. The sea, gun batteries, broken bridges', 'The Liberty battery, a carrier'],
    paris: ['The last city of light', 'Radial avenues. The gate at the Arc de Triomphe', 'File not yet complete'],
    london: ['An old city in fog', 'Thick fog, searchlights. Tower Bridge, warships', 'The raised bridge, a tethered airship'],
    moscow: ['An iron fortress in ice and snow', 'Heavy snow. The frozen river, lift shafts', 'Armour massed on the ice'],
  } },
  sayings: { head: 'Words We Keep', en: '', rows: ['Above every border, humankind must go on.', 'Where the lamps are lit, it is ours.', 'While the lamp burns, the city stands.', 'I hold this street.', 'Nothing is uploaded.', 'The tenth day is unwritten.'] },
},
```

`serif()` 里要跟着改的：`t.stats` 少一项不用动；`t.report.providence` 还在；章节的 `c.tally` 没有了，那一项自然为空。`fronts`、`city` 换了字，重做字体就行。

---

## 2. `src/portal/dossier/text.js`（军械、档案收录）

只列要换的键，其余不动。

```js
// 中文
class: { ...,  wick: '步兵小队', mule: '越野车' },
kinds: { infected: '转录体', weapon: '抄坏的', fused: '试笔', mutant: '初稿', machine: '战争机器', chief: '来历不明' },
tales: {
  'anvil.ru': '莫斯科总装。152 毫米炮，头上焊一座钢笼，挡天上来的。',
  'owl.us': '旋翼顶上一只雷达鼓。不联网，看到的只送给自己这一架。',
  // 其余十条不动
},
foe: {
  walker: { line: '尸潮的主体。公报叫转录体。成群赶进城，跑得快的在前面。' },
  brute: { line: '抄坏了的转录体。很硬，专砸路障。' },
  spitter: { line: '抄坏了的转录体。躲在尸群后面吐酸。' },
  boss: { do: n => `灯灭得越多，它越难打伤。守住灯，别让它走到中枢：进了广场，伤害只剩 ${Math.round(n.shell * 100)}%。` },
  siege: { line: '只来一头，很硬，直奔中枢。' },
},
blankLine: '还没有人带回它的样子。',                                          // 不动；「初稿」「战争机器」两类现在是空的，用它
```

```js
// English
class: { ..., wick: 'Infantry squad', mule: 'Scout car' },
kinds: { infected: 'The Transcribed', weapon: 'Miscopies', fused: 'Sketches', mutant: 'The Drafts', machine: 'War machines', chief: 'Unplaced' },
tales: {
  'anvil.ru': 'Assembled in Moscow. 152 mm gun under a welded cage, against what comes from above.',
  'owl.us': 'A radar drum above the rotor. It is on no network. What it sees goes to this one machine.',
},
foe: {
  walker: { line: 'The body of the horde. Bulletins call them the Transcribed. Driven into the city in crowds. The fast ones come first.' },
  brute: { line: 'A miscopy. Hard to stop. Breaks barricades.' },
  spitter: { line: 'A miscopy. Keeps behind the crowd and spits acid.' },
  boss: { do: n => `The more lamps are out, the less you hurt it. Hold the lamps and stop it before the hub: in the plaza you do only ${Math.round(n.shell * 100)}%.` },
  siege: { line: 'Only one comes. It walks straight for the hub.' },
},
```

随文案要动一行代码：`src/portal/dossier/numbers.js` 的 `CLASSES` 改成
`[['infected', ['walker']], ['weapon', ['brute', 'spitter']], ['fused', ['dog', 'charger', 'siege']], ['mutant', []], ['machine', []], ['chief', ['boss']]]`
（巨汉、喷吐者是抄坏了的转录体；犬群、冲阵兽、攻城兽是试笔；噬灯者来历先不定。出处 `STORY.md` 第 4 节的对照表。）

`marks` 里的「黑板」「背上方碑」「肩上方碑」先不动：生物的样子归 `nd-creatures` 那件改造，模型定了再跟着换词。

---

## 3. `src/forge/text.js`（工厂页）

```js
// 中文
page: '第九日 · 工厂',
city: { ..., moscow: ['莫斯科', '欧洲联邦'] },                                // 原 petersburg
item: { ..., mule: ['驮马', '越野车', '辆'] },
// rule 不动：仓仍装七天（PENDING 26，用户：「七天就行」）；oath「灯在，城在。」不动；nobody「守街人」不动

// English
page: 'THE NINTH DAY · Forge',
city: { ..., moscow: ['Moscow', 'Europe'] },
item: { ..., mule: ['Mule', 'scout cars', ''] },
```

---

## 4. `src/game/text.js` 里开始页那部分

只列开始页上看得见的键。对局里的词（静默塔等）见第 5 节，和游戏里的旧名一起统一换（`nd-ui`：不零碎改）。

```js
// 中文
title: '第九日',
// sub、enter、name、plan、keys、touch、learn、turn、loading 不动
role: { ..., mule: '越野车。跑得最快，卸下弹药箱，人和车都能补' },
ui: {
  mark: { cn: '亚洲联邦', us: '美洲联邦', ru: '欧洲联邦' },                    // 原「持久系、精确系、量大系」，和主页说法统一
  pact: '零号公约', enlist: '新兵登记',
  era: n => `第九日 · 第 ${n} 夜`,                                            // 新键：换掉 ui-shell.js 第 19 行写死的 '2050'；每波开始和结算也用它（nd-ui 第 9 条）
},
gl: { none: ['画面中断', ...], local: { gone: ['画面中断', ...] }, net: { gone: ['画面中断', ...] }, menu: { gone: ['画面中断', ...] } },   // 原标题「战区静默」

// English
title: 'THE NINTH DAY',
role: { ..., mule: 'Scout car. Fastest of all; leaves crates that refill men and vehicles' },
ui: {
  mark: { cn: 'Asian Federation', us: 'American Federation', ru: 'European Federation' },
  pact: 'Covenant Zero', enlist: 'Enlistment',
  era: n => `THE NINTH DAY · NIGHT ${n}`,
},
gl: 同上，标题 'Sector silent' 换成 'No picture'
```

夜数门户和游戏要算出同一个数：建议放一个共用的小文件 `src/shared/night.js`，`night(now) = 4391 + floor((now − Date.UTC(2026, 11, 29)) / 86400000)`，门户的 `war.js`、工厂页、游戏开始页都从它取（第 6 节补 1）。

---

## 5. 对局里要跟着换的词（给统一换名那件活，不在这次范围里）

| 现在 | 建议 | 出处 |
|---|---|---|
| 静默塔 / Spire（约 14 处） | 中枢 / Hub | `STORY.md` 第 3 节「中枢被占住」；英文是补 |
| 塔前广场 / Spire plaza | 中枢广场 / Hub plaza | 同上 |
| 塔闸、塔関 / SPIRE | 内闸、内関 / INNER | 同上 |
| `wonSub`「静默塔还亮着」 | 中枢还亮着 / The hub is still lit | 同上 |
| `lostSub`「静默塔倒下」 | 中枢被读走 / The hub has been read | 「输不是被毁，是被读走」 |
| `bossSub`「它要去静默塔」 | 它要去中枢 / it wants the hub | 同上 |
| `tally`「清点 N，今夜已减 D」 | 整条去掉 | `STORY.md` 第 11 节：清点去掉 |
| `ui.pact`「六城公约」 | 零号公约 | 第 11 节 |
| `title`「末街」、网页标题 | 第九日 / THE NINTH DAY | 改名 |

---

## 6. 这次新写、STORY 里没有的（「补」，用户点头才算数）

| # | 补了什么 | 为什么要补 | 不同意时怎么办 |
|---|---|---|---|
| 补 1 | **夜数怎么算**：现实的 2026-12-29（协调世界时）是第 4391 夜，每过一个现实日加一。倒推回去，宣战日是 2038-06-01 | STORY 只给了写法「第九日 · 第 4391 夜」和「2038 宣战」，没给起点。4391 夜正好是十二年零八天 | 页面上只显示夜数和年份 2050，不显示月日，就不用定宣战日 |
| 补 2 | **公报里叫它「继任者」**（攻势条：继任者攻势）；LOGOS 只出现在纪事和它自己的东西上 | STORY 第 1 节：「继任者」是人类对它的称呼，主页是人类的指挥网络 | 全部写 LOGOS：把 `offensive.head` 换成「LOGOS 攻势 / LOGOS OFFENSIVE」 |
| 补 3 | **被守的东西在界面上叫「中枢 / Hub」** | 静默塔去掉以后没有词可用；STORY 第 3 节用的是「中枢」 | 用户另起名 |
| 补 4 | 六座城的两字别称：巨闸、层墙、孤岛、光城、雾城、冰堡 | 旧的「江口、湾岸、北门」对不上新城；词取自 `ART.md` 第 7 节 | 别称一栏留空，卡片照常能用 |
| 补 5 | 00:00 那条战报由「零号公约」发：「第 N 夜。六座城亮着 6 座。」 | 原来是天算的清点，去掉后这一行空了 | 删掉这一行 |
| 补 6 | 纪事的八个章名和分章；内容都是 STORY 的原话改成短句 | 旧的八章全是旧设定 | 改章名 |
| 补 7 | 敌人六类的英文：The Transcribed、Miscopies、Sketches、The Drafts、War machines、Unplaced | 中文在 STORY 第 4 节里有，英文只有前一个和初稿 | 换词 |
| 补 8 | 零号公约那一句的英文：Above every border, humankind must go on. | STORY 只有中文 | 换译法 |
| 补 9 | 莫斯科的三个战区：北线、冰河、南郊；东京的三个战区取 `tokyo.md` 的区名：荒川、东京湾、武藏野 | 圣彼得堡的「湾口」对不上莫斯科 | 沿用方位词 |
| 补 10 | 「它的建筑没有门，没有窗，没有字」一句从旧设定留下 | 和 `ART.md` 第 6 节「几乎没有装饰」「没有拼缝、文字」一致 | 删这一句 |
| 补 11 | 军械设定两句：欧洲的铁砧「莫斯科总装」；美洲的游隼「雷达不联网」 | 原句写的是圣彼得堡和静默 | 换句 |

**有意没写的**：LOGOS 的本体在哪；它为什么留着六座城（只写「没有人知道」）；公司叫什么；巴黎的天气和独有的东西（没有母版图，写「资料待补」）；白金管理单位叫什么名字；战争机器有哪些；Demo 的情节。
