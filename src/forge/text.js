// Every word of the works, Chinese and English. Names of cities and equipment are the portal's (tools/forge-test.mjs compares them with src/portal/text.js).
// Tone (ls-portal): a bulletin. Short, facts and times. Nothing here may hurry anybody: no "come back", no "you missed", no time left.
// Strings set in the serif are collected by serif() at the end; after changing one run  node tools/forge-font.mjs .
const zh = {
  html: 'zh-CN', page: '第九日 · 工厂', back: '返回', head: '工厂', latin: 'Forge',
  now: { idle: ['还没开工', 'Idle'], on: ['正在造', 'Now making'], full: ['仓满，线停了', 'Store full'], to: '送往', none: '选一样东西、一座城，然后开工。之后不用看着。' },
  count: (n, u) => `${n} ${u}`, store: u => `${u} · 这一仓`, also: '仓里还有', each: (n, u) => `${n} ${u}`,
  times: { next: '下一件', full: '仓满' }, now2: '现在', full: '满', any: '什么时候交付都行，不扣东西。',
  rule: '关掉页面照样造。最多攒七天，满了就停。晚来不扣东西。', block: (s, n, u) => `${s}一格 ${n} ${u}。`,
  go: '开工', deliver: '交付', whole: '交付全部', nothing: '还没有成品', gave: '已送出',
  line: { assembly: ['总装线', 'Assembly'], crates: ['装箱线', 'Crates'] }, dest: ['送哪座城', 'Destination'], stock: '库存 · 演示', supply: '后勤 · 演示', per: '一仓能造', shelf: '架上有半件',
  build: ['工段', 'Stations'], station: ['备料', '成形', '装配', '调试', '检验'], gain: '每建一段，产量加一成，一直有效。', bay: s => `${s}工段`, stands: (n, have) => `满 ${n} 工时建成 · 现有 ${have}`, all: '五段都建好了。', pace: p => `产量 ${p}%`, hour: '线开一小时记一工时，工时到了自己建，人不用在场。',
  count2: ['', '一', '两', '三', '四', '五'], built: n => `建成${n}段`, seen: '看过了', raised: (s, n, p) => (s.length > 1 ? [`连建${n}段：${s.join('、')}。`, `产量 ${p}%。`] : [`${s[0]}工段建成。`, `产量 ${p}%。`]),
  floor: { name: ['产线', 'The line'], hint: '坦克产线。左右拖动，滚轮或双指缩放，方向键走一格。', wait: '产线画面载入中', failed: '产线画面没载入。不影响开工和交付。', reset: '复位', into: '放大', out: '缩小', at: (n, s) => `${n} 工位 · ${s}`, mine: n => `你的车在 ${n} 工位`,
    note: { on: '线一直转。地上亮着的编号，是你的车装到哪一步。', idle: '线一直转。开工以后，你的车装到哪一步，哪个编号就亮。', full: '仓满，线上没有你的车。编号都不亮。' } },
  unseen: s => `${s}的产线画面还没装好。不影响开工和交付。`,
  log: ['记录', 'Record'], crew: n => `${n}班组`, nobody: '守街人', sum: n => `累计送出 ${n} 件`, empty: '还没有交付过。', honest: '产出只进库存和记录。不换战功，不影响对局强弱。',
  demo: ['库存是演示数据，还没接真实战局', '库存是演示数据'], oath: '灯在，城在。',
  found: { mended: '存档有几处读不出来，能留的都留下了。', broken: '存档读不出来，从头开始。原来那份还在浏览器里。', newer: '存档来自更新的版本，只读了认得的部分。原来那份还在浏览器里。' }, unkept: '这个窗口存不了档，关掉就没有了。',
  day: ['昨天', '', '明天'], nth: n => `第${'一二三四五六七'[n]}天`, dayNo: d => `${d.getDate()}日`, date: d => `${d.getMonth() + 1}月${d.getDate()}日`,
  city: { shanghai: ['上海', '亚洲联邦'], tokyo: ['东京', '亚洲联邦'], newyork: ['纽约', '美洲联邦'], paris: ['巴黎', '欧洲联邦'], london: ['伦敦', '欧洲联邦'], moscow: ['莫斯科', '欧洲联邦'] },
  item: { anvil: ['铁砧', '坦克', '辆'], owl: ['游隼', '直升机', '架'], rain: ['连枷', '火箭车', '辆'], herd: ['牧犬', '步兵车', '辆'], mule: ['驮马', '越野车', '辆'], ammo: ['弹药', '弹药箱', '箱'], lamps: ['灯火', '灯和发电机', '套'], barrier: ['路障', '路障件', '组'], medic: ['医疗', '医疗包', '箱'] },
};
const en = {
  html: 'en', page: 'THE NINTH DAY · Forge', back: 'Back', head: 'FORGE', latin: '',
  now: { idle: ['IDLE', ''], on: ['NOW MAKING', ''], full: ['STORE FULL', ''], to: 'to', none: 'Choose what to make and a city, then start. It needs no watching.' },
  count: n => `${n}`, store: () => 'in this store', also: 'Also in store', each: n => `× ${n}`,
  times: { next: 'Next one', full: 'Store full' }, now2: 'now', full: 'FULL', any: 'Deliver whenever you like. Nothing is lost.',
  rule: 'It keeps working with the page closed. It holds seven days of output, then stops. Coming late costs nothing.', block: (s, n) => `${s}: ${n} to a block.`,
  go: 'START', deliver: 'DELIVER', whole: 'DELIVER ALL', nothing: 'NOTHING FINISHED YET', gave: 'Sent',
  line: { assembly: ['ASSEMBLY LINE', ''], crates: ['CRATE LINE', ''] }, dest: ['DESTINATION', ''], stock: 'Stock · demo', supply: 'Supply · demo', per: 'a store holds', shelf: 'one begun',
  build: ['STATIONS', ''], station: ['Cutting', 'Forming', 'Fitting', 'Tuning', 'Checks'], gain: 'Each station adds a tenth to output, for good.', bay: s => `${s.toUpperCase()} STATION`, stands: (n, have) => `Stands at ${n} hours · now ${have}`, all: 'All five are built.', pace: p => `Output ${p}%`, hour: 'The line counts its own hours; when they are full the station stands, with or without you.',
  count2: ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE'], built: n => `${n} BUILT`, seen: 'Noted', raised: (s, n, p) => (s.length > 1 ? [`${n[0]}${n.slice(1).toLowerCase()} stations built: ${s.join(', ')}.`, ` Output ${p}%.`] : [`${s[0]} station built.`, ` Output ${p}%.`]),
  floor: { name: ['THE LINE', ''], hint: 'The tank line. Drag sideways, zoom with the wheel or two fingers, arrow keys go one bay.', wait: 'Opening the line', failed: 'The view did not load. Work and deliveries go on as usual.', reset: 'Reset', into: 'Closer', out: 'Further', at: (n, s) => `Bay ${n} · ${s}`, mine: n => `Your tank: bay ${n}`,
    note: { on: 'The line goes round and round. The number lit on the floor is where your tank stands.', idle: 'The line goes round and round. Once you start, the number of the bay your tank has reached is lit.', full: 'Store full. No tank of yours is on the line, so no number is lit.' } },
  unseen: s => `${s}: the view of this line is not up yet. Work and deliveries go on as usual.`,
  log: ['RECORD', ''], crew: n => `Crew: ${n}`, nobody: 'no name', sum: n => `${n} sent in all`, empty: 'Nothing delivered yet.', honest: 'Output goes into stock and into the record. It earns no merit and changes nothing in a battle.',
  demo: ['Stock is demo data. Not yet the live war.', 'Stock: demo data'], oath: 'While the lamp burns, the city stands.',
  found: { mended: 'Parts of the save could not be read. Everything else was kept.', broken: 'The save could not be read. This is a new start. The old text is still in the browser.', newer: 'This save is from a later version. Only the parts known here were read. The original is still in the browser.' }, unkept: 'This window cannot save. Closing it clears the works.',
  day: ['yesterday', '', 'tomorrow'], nth: n => `Day ${n + 1}`, dayNo: d => `${d.getDate()}`, date: d => `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`,
  city: { shanghai: ['Shanghai', 'Asia'], tokyo: ['Tokyo', 'Asia'], newyork: ['New York', 'Americas'], paris: ['Paris', 'Europe'], london: ['London', 'Europe'], moscow: ['Moscow', 'Europe'] },
  item: { anvil: ['Anvil', 'tanks', ''], owl: ['Falcon', 'helicopters', ''], rain: ['Flail', 'rocket trucks', ''], herd: ['Shepherd', 'carriers', ''], mule: ['Mule', 'scout cars', ''], ammo: ['Ammunition', 'crates', ''], lamps: ['Lamps', 'with generators', ''], barrier: ['Barricades', 'sets of parts', ''], medic: ['Medicine', 'crates', ''] },
};
export const TEXT = { zh, en };
/** Everything set in the serif. tools/forge-check.mjs fails if a character is missing from the font. */
export function serif() {
  const all = [zh, en].flatMap(t => [t.head, Object.values(t.now).slice(0, 3).map(a => a[0]), t.full, t.go, t.deliver, t.whole, t.nothing, Object.values(t.line).map(a => a[0]), t.dest[0], t.build[0], t.station, t.station.map(t.bay), t.count2.map(t.built), t.log[0], t.floor.name[0], t.oath, Object.values(t.city).map(a => a[0]), Object.values(t.item).map(a => a[0])]).flat(9).join('');
  let ascii = ''; for (let c = 32; c < 127; c++) ascii += String.fromCharCode(c); return [...new Set(all + ascii)].sort().join('');
}
