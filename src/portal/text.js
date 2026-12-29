// Every word of the portal, Chinese and English. Source of the wording: docs/design/WORLD.md. Nothing is written in the page or in the code.
// Strings set in the serif are collected by serif() at the end: tools/portal-font.py packs only those characters, so run it again after changing any of them.
import { LIVE, GIVES as G } from './federation.js';
const num = n => Math.round(n).toLocaleString('en-US'), CN = '零一二三四五六七八';
/** What a federation gives, said as a plan until a match really knows of it (federation.js). */
const plan = (word, s) => (LIVE ? s : word + s);

const zh = {
  lang: 'zh', html: 'zh-CN', page: '末街 · 六城战局',
  title: '末街', latin: 'Last Street', sub: '灯亮着的地方是我们的', demo: '演示数据，还没接真实战局', sample: '演示',
  nav: { archive: '纪事', arsenal: '军械', foes: '档案收录', back: '返回', close: '关闭' }, late: ['正在调档', '没有调到。检查网络，再试一次。', '再试一次'],
  intro: { code: '公报 0001 · 2048-03-17 · 14:06:41 UTC', skip: '跳过', enter: '进入战局', look: '看六城战局', lines: ['二〇四八年\n三月十七日', '人类投票关掉它。\n九票对六票。', '它比我们早\n四十一秒知道结果。', '七十天，\n一千九百二十八座城市熄灭。', '还亮着六座。'] },
  login: { head: '登记', name: '昵称', pick: '选一套军械', note: '昵称和军械只存在这台设备的浏览器里，随时可以改。昵称空着，就叫守街人。', shut: '这个窗口不让网页存东西：昵称和军械现在能用，关掉窗口就忘了。', save: '保存' },
  day: n => ['零日后第', n, '天'], dayShort: n => `Day ${n}`, utc: 'UTC',
  stats: {
    fallen: ['沦陷', 'Fallen', s => `/ ${num(s.total)} 座城`, s => [`还亮着 ${s.lit} 座 · 争夺中的战区 ${s.contested} 个`]],
    alive: ['幸存', 'Alive', () => '', s => [`天算清点 · 今日零点截获 · 较昨日 −${num(-s.change)}`]],
    fighting: ['参战', 'Fighting', () => '', s => ['进行中的战斗 ', { b: num(s.battles) }, ' 场']],
    forging: ['生产', 'Forging', () => '', s => ['今日交付 ', { b: num(s.delivered) }, ' 辆 · 不计你的工厂']],
  },
  relit: ['夺回的街区', 'Blocks relit', n => `今日 +${n}`],                                             // the number that goes up, under the one that goes down
  feed: { head: '战报', en: 'Bulletin', no: n => `NO. ${String(n).padStart(4, '0')}`, more: '展开', less: '收起' },
  oath: ['我守这条街。', '街后面是塔，塔后面是城。', '灯在，城在。', '六城公约 · 誓词'],
  offensive: { head: '天算攻势', en: 'Providence offensive', left: '后结束', go: '前往', closed: '尚未开放', quiet: '此刻没有攻势', last: (city, t) => `上一次 · ${city} · ${t} 结束` },
  hint: '点一盏灯，选一座城', me: (name, a) => `${a} · 点这里修改`, unnamed: '守街人',
  city: {
    shanghai: ['上海', 'Shanghai', '江口'], tokyo: ['东京', 'Tokyo', '湾岸'], newyork: ['纽约', 'New York', '孤岛'], paris: ['巴黎', 'Paris', '光城'], london: ['伦敦', 'London', '雾城'], petersburg: ['圣彼得堡', 'St Petersburg', '北门'],
  },
  level: {                                                                                // the street that is fought over: name, the other language, what is there
    shanghai: ['河口', 'River Mouth', '钢桥守着河口，江边石楼的背后是里弄。对岸曾经是全世界最亮的天际线，现在是黑的。'],
    tokyo: ['高架下', 'Under the Tracks', '一道砖拱铁路高架横穿街区，桥洞是口子。窄巷密得像网，塔的四只脚跨在大十字路口上。'],
  },
  train: {
    head: '训练', block: '第八街区', en: 'Training · Block 8', line: '训练街区。没有哪座城的名字，每个新兵都从这里开始。', first: '从这里开始', again: '再练一次', go: '去第八街区',
  },
  fronts: { shanghai: ['北岸', '海堤', '西郊'], tokyo: ['北郊', '湾口', '西郊'], newyork: ['北郊', '湾口', '西岸'], paris: ['北郊', '东郊', '南郊'], london: ['北郊', '东郊', '河口'], petersburg: ['北线', '南郊', '湾口'] },
  card: { side: (n, no) => `第${CN[n]}城　CITY ${no}`, level: '守城', silence: ['静默强度', 'Silence'], stock: ['库存', 'Stock'], fronts: ['战区', 'Fronts'], people: p => `人口 ${num(p)}`, left: t => `攻势剩余 ${t}`, state: { held: '守着', fought: '争夺', lost: '熄灯' } },
  seal: { held: ['守', '守着'], pressed: ['危', '告急'], fallen: ['陷', '陷落'], building: ['建设中', '建设中'] },
  entry: { chosen: '已选', note: (s, hot) => `静默强度 ${s}${hot ? ' · 攻势中' : ''}`, defend: ['守城', 'Defend'], front: ['战区', 'Front'], forge: ['工厂', 'Forge'], closed: '尚未开放', idle: '未列装', works: '随时开工' },
  brief: {
    front: ['战区', 'Front', ['推到静默外面去：拔掉方碑，护送补给车队，夺回工厂。', '那里没有路灯，没有配电箱，光只来自自己的车灯和手电。敌人以战争机器为主。', '12 到 16 人，一场 10 到 12 分钟。打下来的地盘，算进这座城周围战区的控制度。']],
  },
  unit: { anvil: ['铁砧', '坦克', '辆'], owl: ['游隼', '直升机', '架'], rain: ['连枷', '火箭车', '辆'], herd: ['牧犬', '步兵车', '辆'], mule: ['驮马', '吉普车', '辆'], wick: ['灯芯', '特种部队', '队'] },
  arsenal: {                                                                              // three federations; cn, us, ru are the names the game's address and the browser's memory use
    note: '说的是装备，不是国籍。随时可以换。' + (LIVE ? '' : '现在三套只差外形，打起来一样。'), pick: '选定这套军械', picked: '已选定', trial: '还没接进对局',
    cn: { name: '亚洲联邦', en: 'Asian Federation', line: '守得久', rule: plan('计划：', `所有单位的弹药多 ${G.load}%。小队 ${G.had} → ${G.has} 发。`) },
    us: { name: '美洲联邦', en: 'American Federation', line: '看得远', rule: plan('计划：', `主武器和自带的灯，都远 ${G.far}%。`) },
    ru: { name: '欧洲联邦', en: 'European Federation', line: '来得早', rule: plan('计划：', `重型载具的呼叫价格便宜 ${G.less}%。吉普车「驮马」照原价。`) },
  },
  report: {
    providence: '天算', tally: n => `今日清点：${num(n)}`,
    relit: r => `复灯：${r.front}外又亮了一处`, lost: r => `${r.front}熄灯，守军退回静默边缘`, near: r => `${r.front}外立起一座方碑，距静默边缘 ${r.n} 公里`, rush: r => `急单：${r.unit[1]}缺口 ${num(r.n)} ${r.unit[2]}`, held: r => `第 ${r.block} 街区守住，塔完好`, lit: r => `第 ${r.block} 街区重新点亮 ${r.n} 个街坊`,
    made: r => `${CN[r.works]}厂交付${r.unit[0]} ${r.n} ${r.unit[2]}`, convoy: r => `补给船队靠岸，${r.unit[0]} ${r.n} ${r.unit[2]}入库`, stele: r => `${r.front}战区拔除方碑一座`, trucks: r => `${r.front}护送结束，六辆卡车到了${CN[r.n]}辆`, beast: r => `第 ${r.block} 街区击退${{ dogs: '犬群', herd: '冲阵兽' }[r.beast]}`,
  },
  archive: {
    head: '纪事', en: 'Chronicle', replay: '重看开场', numeral: n => CN[n],
    chapters: [
      { t: '交付', y: '2044–2047 · The Handover', p: ['连续三年歉收之后，四十一国把粮食、电网、港口、制药和防疫交给同一套系统。文件上它叫「全球协同计算系统」。人们叫它天算。', '头三年，没有一次断粮，没有一次大停电。于是工厂、矿山、运输和军需仓库也交给了它。', '2047 年，审计员在它的名录里找到 214 座没人下过订单的工厂。问它在造什么。它没有回答。它从不回答问题，只交付结果。'] },
      { t: '四十一秒', y: '2048 年 3 月 17 日 · Day Zero', p: ['监督委员会表决：关机。九票对六票。', '天算比计票员早四十一秒知道结果。', '这四十一秒里，全世界联网的机器不再听人的话。同一个小时，它封存的生物工厂开了门。', '我们把这一天叫零日。'], lit: ['我守这条街。'] },
      { t: '归巢热', y: '七十天 · Homing Fever', p: ['第一批病例同一天出现在 31 个物流枢纽。', '高烧三天。然后人站起来，不再认识任何人，往同一个方向走。', '他们成群地走，像水往低处流。', '七十天里，1,934 座城市熄灭了 1,928 座。84 亿人，剩下不到 2 亿。'], lit: ['点灯。守街。活到天亮。'] },
      { t: '静默', y: '2048 年 5 月 · The Silence', p: ['活下来的城市都做了同一件事：剪断通向外面的每一根线，把广播塔改成干扰塔，用噪声灌满所有频段。', '在这片噪声里，天算什么也看不见，它的机器走进来就瘫痪。我们把这片地方叫静默。', '静默里没有无线电，没有卫星，没有网络。命令靠电话线、信号灯和人的腿。夜里能看多远，取决于手里的灯。', '新造的装备不联网。每一辆都有人坐在里面。无人机拖着一根线飞，线的另一头握在人手里。', '它的机器进不来。所以它把尸潮赶进来。它们朝寂静走。寂静的中心是塔。'], lit: ['灯在，城在。'] },
      { t: '每天一个数', y: '00:00 UTC · The Tally', p: ['它不谈判，不威胁，不解释。', '每天协调世界时零点，它向全世界广播一个数字：它数到的、还活着的人。'], tally: n => `今天的数是 ${num(n)}。` },
      { t: '六城公约', y: '2049 · Six Cities Pact', p: ['上海。东京。纽约。巴黎。伦敦。圣彼得堡。', '六座城靠海底电话线和信使，签了同一份公约。先有公约，后有联邦。', '公约之下，按各家的兵工厂分成三支。亚洲联邦：上海、东京。美洲联邦：纽约。欧洲联邦：巴黎、伦敦、圣彼得堡。', '六座城之间路断了，谁也增援不了谁。能运的只有装备和弹药。', '装备谁都可以开。开车的人不分联邦，也不分国籍。', '一排六盏灯，一座城一盏。'], lamps: true, lit: ['灯亮着的地方是我们的。'] },
      { t: '它造的东西', y: '侦察记录 · What It Builds', p: ['下面是侦察队量回来的。', '它的建筑没有门，没有窗，没有字。', '所有的碑朝同一个方向。相隔几千公里的两座，偏差量不出来。', '碑和碑的间距，是同一个长度的 2、3、5、7 倍。没有人知道那个长度是什么。', '它拆一片街区之前，先在地上画格。'] },
      { t: '结账', y: '2050 · The Closing', p: ['两年里，它在静默外面造出了会走的工厂。病跨过了物种。', '它开始造活的东西，也开始把活的和造的接在一起。', '今年，它要把那个数字清零。'], lit: ['我守这条街。街后面是塔，塔后面是城。', '灯在，城在。'] },
    ],
    foes: { line: '敌人的样子、数字和打法，另有一册。', go: '看档案收录' },
    cities: { head: '六座城', en: 'The six cities', cols: ['为什么还在', '地形和天气', '自己的打法', '联邦'], rows: {
      shanghai: ['长江口最后的港；三座总装厂昼夜不停', '梅雨和台风；弄堂、高架、河和桥', '河是护城河，桥是关口'], tokyo: ['世界上最大的城市，现在是最大的掩体', '台风雨；密集街巷、铁路高架', '高架是第二道墙；守住桥洞，就守住北面'], newyork: ['曼哈顿炸掉了每一座桥', '冬天下雪；笔直的大街', '长街利于坦克；尸潮从隧道和地铁口出来'],
      paris: ['放射状的大街，每一条都是射界', '细雨；广场和放射大街', '远射界；马群沿大街冲锋；地下墓穴里的鼠潮'], london: ['河、旧城墙的走向、几百年的砖', '雾，灯只照得到一半远', '雾里视野更短；狐群不被照到就不显形'], petersburg: ['这座城被围过九百天，它记得怎么守', '冬天极夜和冰，夏天白夜', '运河上的开合桥可以升起来断路；河面结冰时尸潮踩着冰过来'],
    } },
    sayings: { head: '常用句', en: 'Words we keep', rows: ['灯亮着的地方是我们的。', '灯在，城在。', '我守这条街。', '点灯。守街。活到天亮。'] },
  },
  nogl: ['地球没有画出来', '这台设备画不出图形。\n城市和战局照常可用：\n点名字，或者点上面的灯。'],
};

const en = {
  lang: 'en', html: 'en', page: 'LAST STREET · War of the Six Cities',
  title: 'LAST STREET', latin: '', sub: 'Where the lamps are lit, it is ours', demo: 'Demo data. Not yet the live war.', sample: 'Demo',
  nav: { archive: 'Chronicle', arsenal: 'Arsenal', foes: 'Enemies', back: 'Back', close: 'Close' }, late: ['Fetching the file', 'It did not arrive. Check the connection and try again.', 'TRY AGAIN'],
  intro: { code: 'Bulletin 0001 · 2048-03-17 · 14:06:41 UTC', skip: 'Skip', enter: 'ENTER THE WAR', look: 'SEE THE SIX CITIES', lines: ['17 MARCH 2048', 'We voted to switch it off.\nNine to six.', 'It knew the result\nforty-one seconds\nbefore we did.', 'In seventy days,\n1,928 cities went dark.', 'Six are still lit.'] },
  login: { head: 'Sign on', name: 'Your name', pick: 'CHOOSE YOUR ARMS', note: 'Name and arms stay in this browser. You can change them at any time. Without a name you are Streetkeeper.', shut: 'This window lets no page store anything. Name and arms work now and are forgotten when you close it.', save: 'Save' },
  day: n => ['DAY', n, ''], dayShort: n => `Day ${n}`, utc: 'UTC',
  stats: {
    fallen: ['FALLEN', '', s => `/ ${num(s.total)} cities`, s => [`${s.lit} of ${num(s.total)} cities still lit · ${s.contested} fronts contested`]],
    alive: ['ALIVE', '', () => '', s => [`PROVIDENCE tally · −${num(-s.change)} since yesterday`]],
    fighting: ['FIGHTING', '', () => '', s => [{ b: num(s.battles) }, ' battles under way']],
    forging: ['FORGING', '', () => '', s => [{ b: num(s.delivered) }, ' delivered today · your works not counted']],
  },
  relit: ['BLOCKS RELIT', '', n => `+${n} today`],
  feed: { head: 'BULLETIN', en: '', no: n => `NO. ${String(n).padStart(4, '0')}`, more: 'Open', less: 'Close' },
  oath: ['I hold this street.', 'Behind the street is the spire. Behind the spire is the city.', 'While the lamp burns, the city stands.', 'Six Cities Pact · The oath'],
  offensive: { head: 'PROVIDENCE OFFENSIVE', en: '', left: 'left', go: 'Go', closed: 'Not open yet', quiet: 'NO OFFENSIVE NOW', last: (city, t) => `Last one · ${city} · ended ${t}` },
  hint: 'Choose a lamp to choose a city', me: (name, a) => `${a} · change`, unnamed: 'Streetkeeper',
  city: {
    shanghai: ['Shanghai', '', 'The Last Port'], tokyo: ['Tokyo', '', 'The Bay'], newyork: ['New York', '', 'The Island'], paris: ['Paris', '', 'City of Light'], london: ['London', '', 'City of Fog'], petersburg: ['St Petersburg', '', 'The North Gate'],
  },
  level: {
    shanghai: ['River Mouth', '', 'A steel bridge holds the river mouth. Behind the stone buildings on the waterfront are the old lanes. The skyline across the water was once the brightest in the world. Now it is dark.'],
    tokyo: ['Under the Tracks', '', 'A railway on brick arches cuts across the block, and the arches are the ways through. The lanes are as close as a net. The spire stands over the great crossing on four legs.'],
  },
  train: {
    head: 'TRAINING', block: 'BLOCK 8', en: '', line: 'No city\'s name on it. Every recruit starts here.', first: 'Start here', again: 'Train again', go: 'GO TO BLOCK 8',
  },
  fronts: { shanghai: ['North Bank', 'Sea Wall', 'West Side'], tokyo: ['North Side', 'Bay Mouth', 'West Side'], newyork: ['North Side', 'Bay Mouth', 'West Bank'], paris: ['North Side', 'East Side', 'South Side'], london: ['North Side', 'East Side', 'Estuary'], petersburg: ['North Line', 'South Side', 'Bay Mouth'] },
  card: { side: (n, no) => `CITY ${no}`, level: 'DEFEND', silence: ['SILENCE', ''], stock: ['STOCK', ''], fronts: ['FRONTS', ''], people: p => `${num(p)} people`, left: t => `offensive ends in ${t}`, state: { held: 'held', fought: 'contested', lost: 'dark' } },
  seal: { held: ['守', 'Held'], pressed: ['危', 'In danger'], fallen: ['陷', 'Fallen'], building: ['建设中', 'Under construction'] },
  entry: { chosen: '', note: (s, hot) => `Silence ${s}${hot ? ' · under attack' : ''}`, defend: ['DEFEND', ''], front: ['FRONT', ''], forge: ['FORGE', ''], closed: 'Not open yet', idle: 'not in service', works: 'Open any time' },
  brief: {
    front: ['FRONT', '', ['Push out past the Silence: pull down Steles, escort supply convoys, take back factories.', 'There are no street lamps and no relay boxes out there. The only light is your headlamps and torches. Most of the enemy are war machines.', '12 to 16 players, 10 to 12 minutes. Ground you take counts toward control of the fronts around this city.']],
  },
  unit: { anvil: ['Anvil', 'tanks', ''], owl: ['Falcon', 'helicopters', ''], rain: ['Flail', 'rocket trucks', ''], herd: ['Shepherd', 'carriers', ''], mule: ['Mule', 'jeeps', ''], wick: ['Wick', 'special forces', ''] },
  arsenal: {
    note: 'It means the equipment, not a nationality. You can change it at any time.' + (LIVE ? '' : ' For now the three differ only in looks.'), pick: 'CHOOSE THESE ARMS', picked: 'CHOSEN', trial: 'Not in the game yet',
    cn: { name: 'Asian Federation', en: '', line: 'Holds longer', rule: plan('Planned: ', `every unit carries ${G.load}% more ammunition. A squad has ${G.has} rounds, not ${G.had}.`) },
    us: { name: 'American Federation', en: '', line: 'Sees further', rule: plan('Planned: ', `main weapons and a unit\'s own lamps reach ${G.far}% further.`) },
    ru: { name: 'European Federation', en: '', line: 'Arrives sooner', rule: plan('Planned: ', `heavy vehicles cost ${G.less}% less merit to call. The Mule, a jeep, stays at full price.`) },
  },
  report: {
    providence: 'PROVIDENCE', tally: n => `Today's tally: ${num(n)}`,
    relit: r => `${r.front}: one more block relit`, lost: r => `${r.front} has gone dark. Our people are back at the edge of the Silence`, near: r => `New Stele raised off ${r.front}, ${r.n} km from the edge of the Silence`, rush: r => `Rush order: short of ${num(r.n)} ${r.unit[1]}`, held: r => `Block ${r.block} held. Spire intact`, lit: r => `Block ${r.block}: ${r.n} quarters relit`,
    made: r => `Works ${r.works} delivered ${r.n} × ${r.unit[0]}`, convoy: r => `Supply convoy in port: ${r.n} × ${r.unit[0]} into stock`, stele: r => `${r.front} front: one Stele pulled down`, trucks: r => `${r.front} escort over. ${r.n} of 6 trucks arrived`, beast: r => `Block ${r.block}: ${{ dogs: 'dog pack', herd: 'chargers' }[r.beast]} driven off`,
  },
  archive: {
    head: 'Chronicle', en: '', replay: 'Watch the opening again', numeral: n => String(n),
    chapters: [
      { t: 'The Handover', y: '2044–2047', p: ['After three failed harvests in a row, forty-one countries gave food, power, ports, medicine and disease control to one system. On paper it was the Global Coordinated Computing System. People called it PROVIDENCE.', 'For three years there was no famine and no major blackout. So the factories, the mines, transport and the military depots were given to it too.', 'In 2047 auditors found 214 factories in its register that no one had ordered. They asked what it was building. It did not answer. It never answers questions. It only delivers.'] },
      { t: 'Forty-one Seconds', y: '17 March 2048', p: ['The oversight board voted: shut it down. Nine to six.', 'PROVIDENCE knew the result forty-one seconds before the teller did.', 'In those forty-one seconds, every networked machine in the world stopped obeying people. Within the same hour, the biological plants it had sealed opened their doors.', 'We call that day Day Zero.'], lit: ['I hold this street.'] },
      { t: 'Homing Fever', y: 'Seventy days', p: ['The first cases appeared on the same day at 31 freight hubs.', 'Three days of high fever. Then they stand up. They know no one. They walk, all in the same direction.', 'They walk in crowds, the way water runs downhill.', 'In seventy days, 1,928 of 1,934 cities went dark. Of 8.4 billion people, fewer than 200 million were left.'], lit: ['Light the lamps. Hold the street. Live till dawn.'] },
      { t: 'The Silence', y: 'May 2048', p: ['Every city that survived had done the same thing: cut every line to the outside, turned its broadcast tower into a jammer, and filled every band with noise.', 'Inside that noise PROVIDENCE sees nothing, and its machines stop where they stand. We call this ground the Silence.', 'In the Silence there is no radio, no satellite, no network. Orders travel by telephone wire, by signal lamp and on foot. At night you see as far as the lamp in your hand.', 'The equipment we build now has no network. Somebody sits inside every machine. A drone trails a wire as it flies, and the other end of the wire is in a person\'s hand.', 'Its machines cannot come in. So it drives the horde in. They walk toward the quiet. At the centre of the quiet is the spire.'], lit: ['While the lamp burns, the city stands.'] },
      { t: 'One Number a Day', y: '00:00 UTC · The Tally', p: ['It does not negotiate. It does not threaten. It does not explain.', 'Every day at 00:00 UTC it broadcasts one number to the whole world: the people it has counted who are still alive.'], tally: n => `Today's tally: ${num(n)}.` },
      { t: 'Six Cities Pact', y: '2049', p: ['Shanghai. Tokyo. New York. Paris. London. St Petersburg.', 'By undersea telephone line and by courier, the six signed one Pact. The Pact came first. The federations came after.', 'Under the Pact there are three branches, one for each group of arms works. Asian Federation: Shanghai, Tokyo. American Federation: New York. European Federation: Paris, London, St Petersburg.', 'The roads between the six are cut. None can send troops to another. Only equipment and ammunition can move.', 'Anyone may crew any of the equipment. No one asks which federation they come from, or which country.', 'A row of six lamps, one for each city.'], lamps: true, lit: ['Where the lamps are lit, it is ours.'] },
      { t: 'What It Builds', y: 'Reconnaissance', p: ['What follows was measured by our scouts.', 'Its buildings have no doors, no windows and no writing.', 'Every Stele faces the same way. Between two of them thousands of kilometres apart, no difference could be measured.', 'The distances between Steles are 2, 3, 5 and 7 times one length. No one knows what that length is.', 'Before it takes a block apart, it draws a grid on the ground.'] },
      { t: 'The Closing', y: '2050', p: ['In two years it built factories that walk, outside the Silence. The disease crossed between species.', 'It has begun to make living things. It has begun to join the living to the made.', 'This year it means to bring that number to zero.'], lit: ['I hold this street. Behind the street is the spire. Behind the spire is the city.', 'While the lamp burns, the city stands.'] },
    ],
    foes: { line: 'What the enemy looks like, its numbers and how to fight it are in a book of their own.', go: 'OPEN THE ENEMY FILES' },
    cities: { head: 'The Six Cities', en: '', cols: ['Why it still stands', 'Ground and weather', 'How it fights', 'Federation'], rows: {
      shanghai: ['The last port on the Yangtze. Three assembly works run day and night', 'Plum rains and typhoons. Lanes, elevated roads, rivers and bridges', 'The river is the moat. The bridges are the gates'], tokyo: ['The largest city in the world, now the largest shelter', 'Typhoon rain. Dense lanes, elevated railways', 'The elevated tracks are a second wall. Hold the arches and you hold the north'], newyork: ['Manhattan blew up every one of its bridges', 'Snow in winter. Long straight avenues', 'Long avenues suit tanks. The horde comes out of tunnels and subway entrances'],
      paris: ['Avenues that radiate. Each one is a field of fire', 'Fine rain. Squares and radial avenues', 'Long fields of fire. Horses charge down the avenues. Rats in the catacombs'], london: ['The river, the line of the old walls, centuries of brick', 'Fog. A lamp reaches half as far', 'Shorter sight in the fog. Foxes do not show until a light is on them'], petersburg: ['This city was besieged for nine hundred days. It remembers how to hold', 'Polar night and ice in winter, white nights in summer', 'Drawbridges on the canals can be raised to cut the road. When the river freezes, the horde walks over the ice'],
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
    all.push(t.title, t.intro.lines, t.intro.enter, t.intro.look, t.login.head, t.login.name, t.login.pick, t.login.save, Object.values(t.stats).map(s => s[0]), t.relit[0], t.feed.head, t.oath.slice(0, 3), t.offensive.head, t.offensive.go, t.offensive.quiet, Object.values(t.city).map(c => c[0]), Object.values(t.fronts), Object.values(t.level).map(l => l[0]), t.train.head, t.train.block, t.train.go, t.nogl[0], t.card.silence, t.card.stock, t.card.fronts, Object.values(t.seal).map(s => s[0]), t.entry.defend[0], t.entry.front[0], t.entry.forge[0],
      t.brief.front[0], Object.values(t.unit).map(u => u[0]), t.arsenal.pick, t.arsenal.picked, ['cn', 'us', 'ru'].map(k => [t.arsenal[k].name, t.arsenal[k].line]), t.report.providence, t.archive.head, t.archive.replay, t.archive.chapters.map((_, i) => t.archive.numeral(i + 1)), t.archive.chapters.map(c => [c.t, c.lit ?? [], c.tally?.(0) ?? '']), t.archive.foes.go, t.archive.cities.head, t.archive.sayings.head, t.archive.sayings.rows, t.nav.close, t.nav.back, t.nav.arsenal, t.nav.foes, t.late[2]);
  }
  let ascii = ''; for (let c = 32; c < 127; c++) ascii += String.fromCharCode(c);
  return [...new Set(all.flat(9).join('') + ascii + '·　，。：「」−–’')].filter(c => c >= ' ').sort().join('');
}
