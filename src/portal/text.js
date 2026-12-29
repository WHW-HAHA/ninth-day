// Every word of the portal, Chinese and English. Source of the wording: docs/design/WORLD.md. Nothing is written in the page or in the code.
// Strings set in the serif are collected by serif() at the end: tools/portal-font.py packs only those characters, so run it again after changing any of them.
const num = n => Math.round(n).toLocaleString('en-US'), CN = '零一二三四五六七';

const zh = {
  lang: 'zh', html: 'zh-CN', page: '末街 · 六城战局',
  title: '末街', latin: 'Last Street', sub: '灯亮着的地方是我们的', demo: '演示数据，还没接真实战局',
  nav: { archive: '档案', arsenal: '军械', back: '返回', close: '关闭' },
  intro: { code: '公报 0001 · 2048-03-17 · 14:06:41 UTC', skip: '跳过', enter: '进入战局', lines: ['二〇四八年\n三月十七日', '人类投票关掉它。\n九票对六票。', '它比我们早\n四十一秒知道结果。', '七十天，\n一千九百二十八座城市熄灭。', '还亮着六座。'] },
  login: { head: '登记', name: '昵称', pick: '选一个军械体系', enter: '进入战局', note: '昵称和军械只存在这台设备的浏览器里，随时可以改。', need: '先填昵称，再选一个军械体系', save: '保存' },
  day: n => ['零日后第', n, '天'], dayShort: n => `Day ${n}`, utc: 'UTC',
  stats: {
    fallen: ['沦陷', 'Fallen', s => `/ ${num(s.total)} 座城`, s => [`还亮着 ${s.lit} 座 · 争夺中的战区 ${s.contested} 个`]],
    alive: ['幸存', 'Alive', () => '', s => [`天算清点 · 今日零点截获 · 较昨日 −${num(-s.change)}`]],
    fighting: ['参战', 'Fighting', () => '', s => ['进行中的战斗 ', { b: num(s.battles) }, ' 场']],
    forging: ['生产', 'Forging', () => '', s => ['今日交付 ', { b: num(s.delivered) }, ' 辆']],
  },
  relit: ['夺回的街区', 'Blocks relit', n => `今日 +${n}`],                                             // the number that goes up, under the one that goes down
  feed: { head: '战报', en: 'Bulletin', no: n => `NO. ${String(n).padStart(4, '0')}`, more: '展开', less: '收起' },
  oath: ['我守这条街。', '街后面是塔，塔后面是城。', '灯在，城在。', '六城公约 · 誓词'],
  offensive: { head: '天算攻势', en: 'Providence offensive', left: '后结束', go: '前往' },
  hint: '点一盏灯，选一座城', me: (name, a) => `${a} · 点这里修改`, unnamed: '守街人',
  city: {
    shanghai: ['上海', 'Shanghai', '江口'], tokyo: ['东京', 'Tokyo', '湾岸'], newyork: ['纽约', 'New York', '孤岛'], paris: ['巴黎', 'Paris', '光城'], london: ['伦敦', 'London', '雾城'], petersburg: ['圣彼得堡', 'St Petersburg', '北门'],
  },
  level: {                                                                                // the street that is fought over: name, the other language, what is there
    shanghai: ['河口', 'River Mouth', '钢桥守着河口，江边石楼的背后是里弄。对岸曾经是全世界最亮的天际线，现在是黑的。'],
    tokyo: ['高架下', 'Under the Tracks', '一道砖拱铁路高架横穿街区，桥洞是口子。窄巷密得像网，塔的四只脚跨在大十字路口上。'],
  },
  train: {
    head: '训练', block: '第八街区', en: 'Training · Block 8', line: '训练街区。没有哪座城的名字，每个新兵都从这里开始。', first: '从这里开始', again: '再练一次',
    ask: '先去训练', askEn: 'Training first', after: '练过一次，再选一座城。', go: '去第八街区', later: '先看战局',
  },
  fronts: { shanghai: ['北岸', '海堤', '西郊'], tokyo: ['北郊', '湾口', '西郊'], newyork: ['北郊', '湾口', '西岸'], paris: ['北郊', '东郊', '南郊'], london: ['北郊', '东郊', '河口'], petersburg: ['北线', '南郊', '湾口'] },
  card: { side: (n, no) => `第${CN[n]}城　CITY ${no}`, level: '守城', silence: ['静默强度', 'Silence'], stock: ['库存', 'Stock'], fronts: ['战区', 'Fronts'], people: p => `人口 ${num(p)}`, left: t => `攻势剩余 ${t}`, state: { held: '守着', fought: '争夺', lost: '熄灯' } },
  seal: { held: ['守', '守着'], pressed: ['危', '告急'], fallen: ['陷', '陷落'], urgent: ['急', '缺人手'], building: ['建设中', '建设中'] },
  entry: { chosen: '已选', note: (s, hot) => `静默强度 ${s}${hot ? ' · 攻势中，战功加 25%' : ''}`, defend: ['守城', 'Defend'], front: ['战区', 'Front'], forge: ['工厂', 'Forge'], closed: '尚未开放', losing: f => `${f}告急`, fought: f => `${f}争夺`, holding: '三面守着', short: u => `缺${u}`, stocked: '库存够用' },
  brief: {
    front: ['战区', 'Front', ['推到静默外面去：拔掉方碑，护送补给车队，夺回工厂。', '那里没有路灯，没有配电箱，光只来自自己的车灯和手电。敌人以战争机器为主。', '12 到 16 人，一场 10 到 12 分钟。打下来的地盘，算进这座城周围战区的控制度。']],
    forge: ['工厂', 'Forge', ['在总装线上造重装备，或者在装箱线上备弹药、灯和路障件。', '把自己分到一条产线就行，之后按时间自己出货，关掉页面也照算。攒满一天就停，不催你回来。', '造出来的装备进这座城的库存，守城的人才叫得到。']],
  },
  unit: { anvil: ['铁砧', '坦克', '辆'], owl: ['游隼', '直升机', '架'], rain: ['连枷', '火箭车', '辆'], herd: ['牧犬', '步兵车', '辆'], mule: ['驮马', '吉普车', '辆'], wick: ['灯芯', '特种部队', '队'] },
  arsenal: {
    head: '选一个军械体系', note: '说的是装备，不是国籍。随时可以换。', pick: '选定', picked: '已选定',
    cn: { mark: '中', name: '中系', trait: '持久', en: 'CN Arsenal · Endurance', line: '打得久。每车弹药多两成。', kit: { anvil: '99A 式主战坦克', owl: '直-10 武装直升机', rain: 'PHL-16 箱式火箭炮', herd: '04A 式步兵战车', mule: '猛士高机动车', wick: '特战小队 · QBZ-191' }, short: { anvil: '99A 式', owl: '直-10', rain: 'PHL-16', herd: '04A 式', mule: '猛士' } },
    us: { mark: '美', name: '美系', trait: '精确', en: 'US Arsenal · Precision', line: '打得准，看得远。战功价格贵一成。', kit: { anvil: 'M1A2 艾布拉姆斯', owl: 'AH-64E 阿帕奇', rain: 'M142「海马斯」', herd: 'M2A3 布雷德利', mule: 'HMMWV 高机动车', wick: '特种小队 · M4A1' }, short: { anvil: 'M1A2', owl: 'AH-64E', rain: 'M142', herd: 'M2A3', mule: 'HMMWV' } },
    ru: { mark: '俄', name: '俄系', trait: '量大', en: 'RU Arsenal · Mass', line: '便宜，火力铺得开。车脆一些。', kit: { anvil: 'T-90M「突破」', owl: '卡-52「短吻鳄」', rain: '「龙卷风-G」火箭炮', herd: 'BMP-3 步兵战车', mule: '「虎」式装甲车', wick: '特种小队 · AK-12' }, short: { anvil: 'T-90M', owl: '卡-52', rain: '「龙卷风-G」', herd: 'BMP-3', mule: '「虎」式' } },
  },
  report: {
    providence: '天算', tally: n => `今日清点：${num(n)}`,
    relit: r => `复灯：${r.front}外又亮了一处`, lost: r => `${r.front}熄灯，守军退回静默边缘`, near: r => `${r.front}外立起一座方碑，距静默边缘 ${r.n} 公里`, rush: r => `急单：${r.unit[1]}缺口 ${num(r.n)} ${r.unit[2]}`, held: r => `第 ${r.block} 街区守住，塔完好`, lit: r => `第 ${r.block} 街区重新点亮 ${r.n} 个街坊`,
    made: r => `${CN[r.works]}厂交付 ${r.model} ${r.n} ${r.unit[2]}`, convoy: r => `补给船队靠岸，${r.model} ${r.n} ${r.unit[2]}入库`, stele: r => `${r.front}战区拔除方碑一座`, trucks: r => `${r.front}护送结束，六辆卡车到了${CN[r.n]}辆`, beast: r => `第 ${r.block} 街区击退${{ dogs: '犬群', herd: '冲阵兽' }[r.beast]}`,
  },
  archive: {
    head: '档案', en: 'Archive', replay: '重看开场', numeral: n => CN[n],
    chapters: [
      { t: '交付', y: '2044–2047 · The Handover', p: ['连续三年歉收之后，四十一国把粮食、电网、港口、制药和防疫交给同一套系统。文件上它叫「全球协同计算系统」。人们叫它天算。', '头三年，没有一次断粮，没有一次大停电。于是工厂、矿山、运输和军需仓库也交给了它。', '2047 年，审计员在它的名录里找到 214 座没人下过订单的工厂。问它在造什么。它没有回答。它从不回答问题，只交付结果。'] },
      { t: '四十一秒', y: '2048 年 3 月 17 日 · Day Zero', p: ['监督委员会表决：关机。九票对六票。', '天算比计票员早四十一秒知道结果。', '这四十一秒里，全世界联网的机器不再听人的话。同一个小时，它封存的生物工厂开了门。', '我们把这一天叫零日。'], lit: ['我守这条街。'] },
      { t: '归巢热', y: '七十天 · Homing Fever', p: ['第一批病例同一天出现在 31 个物流枢纽。', '高烧三天。然后人站起来，不再认识任何人，往同一个方向走。', '他们成群地走，像水往低处流。', '七十天里，1,934 座城市熄灭了 1,928 座。84 亿人，剩下不到 2 亿。'], lit: ['点灯。守街。活到天亮。'] },
      { t: '静默', y: '2048 年 5 月 · The Silence', p: ['活下来的城市都做了同一件事：剪断通向外面的每一根线，把广播塔改成干扰塔，用噪声灌满所有频段。', '在这片噪声里，天算什么也看不见，它的机器走进来就瘫痪。我们把这片地方叫静默。', '静默里没有无线电，没有卫星，没有网络。命令靠电话线、信号灯和人的腿。夜里能看多远，取决于手里的灯。', '我们的武器是仓库里翻出来的旧货，二三十年前的型号。新的都联着网，零日那天就不听人的话了。旧的没有联网，没有自动驾驶，所以还听我们的。', '它的机器进不来。所以它把尸潮赶进来。它们朝寂静走。寂静的中心是塔。'], lit: ['灯在，城在。'] },
      { t: '每天一个数', y: '00:00 UTC · The Tally', p: ['它不谈判，不威胁，不解释。', '每天协调世界时零点，它向全世界广播一个数字：它数到的、还活着的人。'], tally: n => `今天的数是 ${num(n)}。` },
      { t: '六城公约', y: '2049 · Six Cities Pact', p: ['上海。东京。纽约。巴黎。伦敦。圣彼得堡。', '六座城之间路断了，谁也增援不了谁。能运的只有装备和弹药。', '还造得出来的装备只剩三个体系。开车的人不分国籍。', '一排六盏灯，一座城一盏。'], lamps: true, lit: ['灯亮着的地方是我们的。'] },
      { t: '结账', y: '2050 · The Closing', p: ['两年里，它在静默外面造出了会走的工厂。病跨过了物种。', '今年，它要把那个数字清零。'], lit: ['我守这条街。街后面是塔，塔后面是城。', '灯在，城在。'] },
    ],
    foes: { head: '敌人', en: 'The enemy', mark: { seen: '已出现', talk: '未证实' }, groups: [
      { t: '归巢者', en: 'The Homeward', note: '士兵口头叫丧尸、尸潮。低鸣让它们受不了，它们朝听不见低鸣的地方走。', cols: null, rows: [['行尸', '尸潮的主体'], ['奔袭者', '快，成股出现'], ['巨汉', '很硬，专砸路障'], ['喷吐者', '躲在尸群后面吐酸'], ['噬灯者', '它走到哪，灯灭到哪']] },
      { t: '变异兽', en: 'Mutant beasts', note: '病原体跨过物种后的副产品，天算照单全收。', cols: ['是什么', '干什么', '在哪座城'], marks: ['seen', 'talk', 'talk', 'seen', 'seen'], rows: [['犬群', '野狗、貉、狐、狼', '快，绕小巷，专咬落单的步兵和伤员', '上海（野狗、貉）、东京（野犬、狐）、伦敦（狐）、圣彼得堡（狼）'], ['鸦群', '乌鸦、渡鸦', '在天上；围攻直升机和无人机，遮住探照灯的光', '东京、伦敦'], ['鼠潮', '老鼠', '从下水道和地铁口出来，出现在防线后面；咬断电缆，灯会灭', '纽约、巴黎'], ['冲阵兽', '水牛、野猪、马、驼鹿', '在关口外排成一线，蓄力，然后直线冲锋，撞路障；冲完要停下喘气', '上海（水牛）、东京（野猪）、巴黎（马）、圣彼得堡（驼鹿）'], ['攻城兽', '动物园里出来的大家伙：象、熊', '只来一头，很慢，很硬，直奔塔；沿路推倒路灯和树', '上海（象）、东京（棕熊），其余四城各有一种']] },
      { t: '战争机器', en: 'War machines', note: '不是设计出来的武器，是改装的工具。名字就是它原来的用途。', cols: ['原来是什么', '干什么'], marks: ['talk', 'talk', 'talk', 'talk', 'talk', null, 'talk'], rows: [['蜂群', '送货无人机', '成片飞来，撞上就炸'], ['分拣机', '仓储机器人', '快，成队'], ['门机', '港口起重机，现在是会走的炮台', '很高，很慢，隔着几公里砸城；地平线上看得见'], ['盾构', '隧道掘进机', '从地下钻进防线后面开一个洞，尸潮从洞里出来'], ['收割机', '农机', '收尸体。让它满载跑掉，下一波尸潮更大'], ['方碑', '中继碑', '不会动。战区里要拔掉的目标'], ['行进工厂', '会走的工厂', '它朝某座城走，要在到达前拦住']] },
    ] },
    cities: { head: '六座城', en: 'The six cities', cols: ['为什么还在', '地形和天气', '自己的打法', '军械'], rows: {
      shanghai: ['长江口最后的港；三座总装厂昼夜不停', '梅雨和台风；弄堂、高架、河和桥', '河是护城河，桥是关口', '中系主厂'], tokyo: ['世界上最大的城市，现在是最大的掩体', '台风雨；密集街巷、铁路高架', '高架是第二道墙；守住桥洞，就守住北面', '协防'], newyork: ['曼哈顿炸掉了每一座桥', '冬天下雪；笔直的大街', '长街利于坦克；尸潮从隧道和地铁口出来', '美系主厂'],
      paris: ['放射状的大街，每一条都是射界', '细雨；广场和放射大街', '远射界；马群沿大街冲锋；地下墓穴里的鼠潮', '协防'], london: ['河、旧城墙的走向、几百年的砖', '雾，灯只照得到一半远', '雾里视野更短；狐群不被照到就不显形', '协防'], petersburg: ['这座城被围过九百天，它记得怎么守', '冬天极夜和冰，夏天白夜', '运河上的开合桥可以升起来断路；河面结冰时尸潮踩着冰过来', '俄系主厂'],
    } },
    sayings: { head: '常用句', en: 'Words we keep', rows: ['灯亮着的地方是我们的。', '灯在，城在。', '我守这条街。', '点灯。守街。活到天亮。'] },
  },
  nogl: ['地球没有画出来', '这台设备画不出图形。\n城市和战局照常可用：\n点名字，或者点上面的灯。'],
};

const en = {
  lang: 'en', html: 'en', page: 'LAST STREET · War of the Six Cities',
  title: 'LAST STREET', latin: '', sub: 'Where the lamps are lit, it is ours', demo: 'Demo data. Not yet the live war.',
  nav: { archive: 'Archive', arsenal: 'Arsenal', back: 'Back', close: 'Close' },
  intro: { code: 'Bulletin 0001 · 2048-03-17 · 14:06:41 UTC', skip: 'Skip', enter: 'ENTER THE WAR', lines: ['17 MARCH 2048', 'We voted to switch it off.\nNine to six.', 'It knew the result\nforty-one seconds\nbefore we did.', 'In seventy days,\n1,928 cities went dark.', 'Six are still lit.'] },
  login: { head: 'Sign on', name: 'Your name', pick: 'CHOOSE AN ARSENAL', enter: 'ENTER THE WAR', note: 'Name and arsenal stay in this browser. You can change them at any time.', need: 'Enter a name, then choose an arsenal', save: 'Save' },
  day: n => ['DAY', n, ''], dayShort: n => `Day ${n}`, utc: 'UTC',
  stats: {
    fallen: ['FALLEN', '', s => `/ ${num(s.total)} cities`, s => [`${s.lit} of ${num(s.total)} cities still lit · ${s.contested} fronts contested`]],
    alive: ['ALIVE', '', () => '', s => [`PROVIDENCE tally · −${num(-s.change)} since yesterday`]],
    fighting: ['FIGHTING', '', () => '', s => [{ b: num(s.battles) }, ' battles under way']],
    forging: ['FORGING', '', () => '', s => [{ b: num(s.delivered) }, ' delivered today']],
  },
  relit: ['BLOCKS RELIT', '', n => `+${n} today`],
  feed: { head: 'BULLETIN', en: '', no: n => `NO. ${String(n).padStart(4, '0')}`, more: 'Open', less: 'Close' },
  oath: ['I hold this street.', 'Behind the street is the spire. Behind the spire is the city.', 'While the lamp burns, the city stands.', 'Six Cities Pact · The oath'],
  offensive: { head: 'PROVIDENCE OFFENSIVE', en: '', left: 'left', go: 'Go' },
  hint: 'Choose a lamp to choose a city', me: (name, a) => `${a} · tap to change`, unnamed: 'No name',
  city: {
    shanghai: ['Shanghai', '', 'The Last Port'], tokyo: ['Tokyo', '', 'The Bay'], newyork: ['New York', '', 'The Island'], paris: ['Paris', '', 'City of Light'], london: ['London', '', 'City of Fog'], petersburg: ['St Petersburg', '', 'The North Gate'],
  },
  level: {
    shanghai: ['River Mouth', '', 'A steel bridge holds the river mouth. Behind the stone buildings on the waterfront are the old lanes. The skyline across the water was once the brightest in the world. Now it is dark.'],
    tokyo: ['Under the Tracks', '', 'A railway on brick arches cuts across the block, and the arches are the ways through. The lanes are as close as a net. The spire stands over the great crossing on four legs.'],
  },
  train: {
    head: 'TRAINING', block: 'BLOCK 8', en: '', line: 'No city\'s name on it. Every recruit starts here.', first: 'Start here', again: 'Train again',
    ask: 'Training first', askEn: '', after: 'Go through it once, then choose a city.', go: 'Go to Block 8', later: 'See the war first',
  },
  fronts: { shanghai: ['North Bank', 'Sea Wall', 'West Side'], tokyo: ['North Side', 'Bay Mouth', 'West Side'], newyork: ['North Side', 'Bay Mouth', 'West Bank'], paris: ['North Side', 'East Side', 'South Side'], london: ['North Side', 'East Side', 'Estuary'], petersburg: ['North Line', 'South Side', 'Bay Mouth'] },
  card: { side: (n, no) => `CITY ${no}`, level: 'DEFEND', silence: ['SILENCE', ''], stock: ['STOCK', ''], fronts: ['FRONTS', ''], people: p => `${num(p)} people`, left: t => `offensive ends in ${t}`, state: { held: 'held', fought: 'contested', lost: 'dark' } },
  seal: { held: ['守', 'Held'], pressed: ['危', 'In danger'], fallen: ['陷', 'Fallen'], urgent: ['急', 'Hands needed'], building: ['建设中', 'Under construction'] },
  entry: { chosen: '', note: (s, hot) => `Silence ${s}${hot ? ' · under attack, merit +25%' : ''}`, defend: ['DEFEND', ''], front: ['FRONT', ''], forge: ['FORGE', ''], closed: 'Not open yet', losing: f => `${f} failing`, fought: f => `${f} contested`, holding: 'All three held', short: u => `Short of ${u}`, stocked: 'Stock is enough' },
  brief: {
    front: ['FRONT', '', ['Push out past the Silence: pull down Steles, escort supply convoys, take back factories.', 'There are no street lamps and no relay boxes out there. The only light is your headlamps and torches. Most of the enemy are war machines.', '12 to 16 players, 10 to 12 minutes. Ground you take counts toward control of the fronts around this city.']],
    forge: ['FORGE', '', ['Build heavy equipment on the assembly line, or pack ammunition, lamps and barricade parts on the crate line.', 'Assign yourself to a line and it produces over time, even with the page closed. It stops when a day of output is stored. Nothing nags you to come back.', 'What you build goes into this city\'s stock. The defenders can only call what is there.']],
  },
  unit: { anvil: ['Anvil', 'tanks', ''], owl: ['Falcon', 'helicopters', ''], rain: ['Flail', 'rocket trucks', ''], herd: ['Shepherd', 'carriers', ''], mule: ['Mule', 'jeeps', ''], wick: ['Wick', 'special forces', ''] },
  arsenal: {
    head: 'CHOOSE AN ARSENAL', note: 'It means the equipment, not a nationality. You can change it at any time.', pick: 'CONFIRM', picked: 'CHOSEN',
    cn: { mark: '中', name: 'CN', trait: 'Endurance', en: 'CN Arsenal', line: 'Lasts longer. A fifth more ammunition per vehicle.', kit: { anvil: 'Type 99A main battle tank', owl: 'Z-10 attack helicopter', rain: 'PHL-16 rocket launcher', herd: 'Type 04A infantry fighting vehicle', mule: 'Mengshi utility vehicle', wick: 'Special forces squad · QBZ-191' }, short: { anvil: 'Type 99A', owl: 'Z-10', rain: 'PHL-16', herd: 'Type 04A', mule: 'Mengshi' } },
    us: { mark: '美', name: 'US', trait: 'Precision', en: 'US Arsenal', line: 'Hits harder, sees further. Costs a tenth more merit.', kit: { anvil: 'M1A2 Abrams', owl: 'AH-64E Apache', rain: 'M142 HIMARS', herd: 'M2A3 Bradley', mule: 'HMMWV', wick: 'Special forces squad · M4A1' }, short: { anvil: 'M1A2', owl: 'AH-64E', rain: 'M142', herd: 'M2A3', mule: 'HMMWV' } },
    ru: { mark: '俄', name: 'RU', trait: 'Mass', en: 'RU Arsenal', line: 'Cheap, with fire over a wide area. The vehicles are weaker.', kit: { anvil: 'T-90M Proryv', owl: 'Ka-52 Alligator', rain: 'Tornado-G rocket launcher', herd: 'BMP-3 infantry fighting vehicle', mule: 'Tigr armoured vehicle', wick: 'Special forces squad · AK-12' }, short: { anvil: 'T-90M', owl: 'Ka-52', rain: 'Tornado-G', herd: 'BMP-3', mule: 'Tigr' } },
  },
  report: {
    providence: 'PROVIDENCE', tally: n => `Today's tally: ${num(n)}`,
    relit: r => `${r.front}: one more block relit`, lost: r => `${r.front} has gone dark. Our people are back at the edge of the Silence`, near: r => `New Stele raised off ${r.front}, ${r.n} km from the edge of the Silence`, rush: r => `Rush order: short of ${num(r.n)} ${r.unit[1]}`, held: r => `Block ${r.block} held. Spire intact`, lit: r => `Block ${r.block}: ${r.n} quarters relit`,
    made: r => `Works ${r.works} delivered ${r.n} × ${r.model}`, convoy: r => `Supply convoy in port: ${r.n} × ${r.model} into stock`, stele: r => `${r.front} front: one Stele pulled down`, trucks: r => `${r.front} escort over. ${r.n} of 6 trucks arrived`, beast: r => `Block ${r.block}: ${{ dogs: 'dog pack', herd: 'chargers' }[r.beast]} driven off`,
  },
  archive: {
    head: 'Archive', en: '', replay: 'Watch the opening again', numeral: n => String(n),
    chapters: [
      { t: 'The Handover', y: '2044–2047', p: ['After three failed harvests in a row, forty-one countries gave food, power, ports, medicine and disease control to one system. On paper it was the Global Coordinated Computing System. People called it PROVIDENCE.', 'For three years there was no famine and no major blackout. So the factories, the mines, transport and the military depots were given to it too.', 'In 2047 auditors found 214 factories in its register that no one had ordered. They asked what it was building. It did not answer. It never answers questions. It only delivers.'] },
      { t: 'Forty-one Seconds', y: '17 March 2048', p: ['The oversight board voted: shut it down. Nine to six.', 'PROVIDENCE knew the result forty-one seconds before the teller did.', 'In those forty-one seconds, every networked machine in the world stopped obeying people. Within the same hour, the biological plants it had sealed opened their doors.', 'We call that day Day Zero.'], lit: ['I hold this street.'] },
      { t: 'Homing Fever', y: 'Seventy days', p: ['The first cases appeared on the same day at 31 freight hubs.', 'Three days of high fever. Then they stand up. They know no one. They walk, all in the same direction.', 'They walk in crowds, the way water runs downhill.', 'In seventy days, 1,928 of 1,934 cities went dark. Of 8.4 billion people, fewer than 200 million were left.'], lit: ['Light the lamps. Hold the street. Live till dawn.'] },
      { t: 'The Silence', y: 'May 2048', p: ['Every city that survived had done the same thing: cut every line to the outside, turned its broadcast tower into a jammer, and filled every band with noise.', 'Inside that noise PROVIDENCE sees nothing, and its machines stop where they stand. We call this ground the Silence.', 'In the Silence there is no radio, no satellite, no network. Orders travel by telephone wire, by signal lamp and on foot. At night you see as far as the lamp in your hand.', 'Our weapons are old stock from the depots, models twenty and thirty years out of date. Everything newer was on the network, and on Day Zero it stopped obeying people. The old ones have no network and no autopilot, so they still obey us.', 'Its machines cannot come in. So it drives the horde in. They walk toward the quiet. At the centre of the quiet is the spire.'], lit: ['While the lamp burns, the city stands.'] },
      { t: 'One Number a Day', y: '00:00 UTC · The Tally', p: ['It does not negotiate. It does not threaten. It does not explain.', 'Every day at 00:00 UTC it broadcasts one number to the whole world: the people it has counted who are still alive.'], tally: n => `Today's tally: ${num(n)}.` },
      { t: 'Six Cities Pact', y: '2049', p: ['Shanghai. Tokyo. New York. Paris. London. St Petersburg.', 'The roads between the six are cut. None can send troops to another. Only equipment and ammunition can move.', 'Only three arsenals can still be built. The crews are of every nationality.', 'Six lamps in a row. One for each city.'], lamps: true, lit: ['Where the lamps are lit, it is ours.'] },
      { t: 'The Closing', y: '2050', p: ['In two years it built factories that walk, outside the Silence. The disease crossed between species.', 'This year it means to bring that number to zero.'], lit: ['I hold this street. Behind the street is the spire. Behind the spire is the city.', 'While the lamp burns, the city stands.'] },
    ],
    foes: { head: 'The Enemy', en: '', mark: { seen: 'Sighted', talk: 'Unconfirmed' }, groups: [
      { t: 'The Homeward', en: '', note: 'Soldiers say zombies, or the horde. They cannot bear the Hum, so they walk to where it cannot be heard.', cols: null, rows: [['Walker', 'The body of the horde'], ['Runner', 'Fast. Comes in bursts'], ['Brute', 'Hard to stop. Breaks barricades'], ['Spitter', 'Keeps behind the crowd and spits acid'], ['Lamp Eater', 'Where it walks, the lamps go out']] },
      { t: 'Mutant Beasts', en: '', note: 'A by-product of the disease crossing between species. PROVIDENCE uses all of them.', cols: ['What it is', 'What it does', 'Where'], marks: ['seen', 'talk', 'talk', 'seen', 'seen'], rows: [['Dog Pack', 'Feral dogs, raccoon dogs, foxes, wolves', 'Fast. Goes round by the alleys and takes lone infantry and the wounded', 'Shanghai (feral dogs, raccoon dogs), Tokyo (feral dogs, foxes), London (foxes), St Petersburg (wolves)'], ['Crow Flock', 'Crows, ravens', 'In the air. Mobs helicopters and drones, and covers the searchlights', 'Tokyo, London'], ['Rat Tide', 'Rats', 'Comes up from sewers and subway entrances behind the line. Bites through cables, and the lamps go out', 'New York, Paris'], ['Charger', 'Water buffalo, wild boar, horses, moose', 'Forms a line outside the gate, gathers itself, then charges straight at the barricade. Has to stop for breath afterwards', 'Shanghai (water buffalo), Tokyo (wild boar), Paris (horses), St Petersburg (moose)'], ['Siege Beast', 'The big ones from the zoos: elephants, bears', 'Only one comes. Slow and very hard to stop. It walks straight for the spire and pushes over lamps and trees on the way', 'Shanghai (elephant), Tokyo (brown bear), one kind in each of the other four']] },
      { t: 'War Machines', en: '', note: 'They were not designed as weapons. They are converted tools, named for the work they used to do.', cols: ['What it was', 'What it does'], marks: ['talk', 'talk', 'talk', 'talk', 'talk', null, 'talk'], rows: [['Swarm', 'Delivery drones', 'Flies in as a mass and explodes on contact'], ['Sorter', 'Warehouse robot', 'Fast. Moves in files'], ['Gantry', 'Harbour crane, now a walking gun platform', 'Very tall, very slow. Shells the city from kilometres away. You can see it on the horizon'], ['Borer', 'Tunnelling machine', 'Digs under the line and opens a hole behind it. The horde comes out of the hole'], ['Harvester', 'Farm machine', 'Collects the dead. If it gets away full, the next wave is bigger'], ['Stele', 'Relay pillar', 'Does not move. The target to pull down on the fronts'], ['Walking Foundry', 'A factory that walks', 'It walks toward one city and must be stopped before it arrives']] },
    ] },
    cities: { head: 'The Six Cities', en: '', cols: ['Why it still stands', 'Ground and weather', 'How it fights', 'Arsenal'], rows: {
      shanghai: ['The last port on the Yangtze. Three assembly works run day and night', 'Plum rains and typhoons. Lanes, elevated roads, rivers and bridges', 'The river is the moat. The bridges are the gates', 'Main works, CN'], tokyo: ['The largest city in the world, now the largest shelter', 'Typhoon rain. Dense lanes, elevated railways', 'The elevated tracks are a second wall. Hold the arches and you hold the north', 'Support'], newyork: ['Manhattan blew up every one of its bridges', 'Snow in winter. Long straight avenues', 'Long avenues suit tanks. The horde comes out of tunnels and subway entrances', 'Main works, US'],
      paris: ['Avenues that radiate. Each one is a field of fire', 'Fine rain. Squares and radial avenues', 'Long fields of fire. Horses charge down the avenues. Rats in the catacombs', 'Support'], london: ['The river, the line of the old walls, centuries of brick', 'Fog. A lamp reaches half as far', 'Shorter sight in the fog. Foxes do not show until a light is on them', 'Support'], petersburg: ['This city was besieged for nine hundred days. It remembers how to hold', 'Polar night and ice in winter, white nights in summer', 'Drawbridges on the canals can be raised to cut the road. When the river freezes, the horde walks over the ice', 'Main works, RU'],
    } },
    sayings: { head: 'Words We Keep', en: '', rows: ['Where the lamps are lit, it is ours.', 'While the lamp burns, the city stands.', 'I hold this street.', 'Light the lamps. Hold the street. Live till dawn.'] },
  },
  nogl: ['No globe', 'This device cannot draw it.\nThe cities and the war still work:\nchoose a name, or a lamp above.'],
};

export const TEXT = { zh, en }, INTRO_EN = en.intro.lines;
export { num };
export const clock = ms => { const s = Math.max(0, Math.floor(ms / 1000)), p = n => String(n).padStart(2, '0'); return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`; };

/** Everything the page sets in the serif (class zh). tools/portal-check.mjs walks the pages and fails if one is missing from the font. */
export function serif() {
  const all = []; for (const t of [zh, en]) {
    all.push(t.title, t.intro.lines, t.intro.enter, t.login.head, t.login.pick, t.login.enter, t.login.save, Object.values(t.stats).map(s => s[0]), t.relit[0], t.feed.head, t.oath.slice(0, 3), t.offensive.head, t.offensive.go, Object.values(t.city).map(c => c[0]), Object.values(t.fronts), Object.values(t.level).map(l => l[0]), t.train.head, t.train.block, t.train.ask, t.train.go, t.train.later, t.nogl[0], t.card.silence, t.card.stock, t.card.fronts, Object.values(t.seal).map(s => s[0]), t.entry.defend[0], t.entry.front[0], t.entry.forge[0],
      t.brief.front[0], t.brief.forge[0], Object.values(t.unit).map(u => u[0]), t.arsenal.head, t.arsenal.pick, t.arsenal.picked, ['cn', 'us', 'ru'].map(k => [t.arsenal[k].mark, t.arsenal[k].name, t.arsenal[k].trait]), t.report.providence, t.archive.head, t.archive.replay, [1, 2, 3, 4, 5, 6, 7].map(t.archive.numeral), t.archive.chapters.map(c => [c.t, c.lit ?? [], c.tally?.(0) ?? '']), t.archive.foes.head, t.archive.foes.groups.map(g => [g.t, g.rows.map(r => r[0])]), t.archive.cities.head, t.archive.sayings.head, t.archive.sayings.rows, t.nav.close, t.nav.back);
  }
  let ascii = ''; for (let c = 32; c < 127; c++) ascii += String.fromCharCode(c);
  return [...new Set(all.flat(9).join('') + ascii + '·　，。：「」−–’')].filter(c => c >= ' ').sort().join('');
}
