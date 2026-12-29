# 末街 · 声音接口

给接线的人看。声音听起来该是什么样，见 `.claude/skills/ls-fx-audio/SKILL.md` 的「音效」一节；这里只写**什么时候调哪个方法**。

## 1. 东西在哪

| 要做什么 | 改哪里 |
|---|---|
| 调一个声音（音高、长短、哪层多响） | `assets/params/sound.<编号>.json`，不碰代码 |
| 调混音（各类音量、同时发声数、远近、压低、限幅） | `assets/params/sound.mix.json` |
| 听、现场调、导出参数 | 双击 `docs/art/sounds.html` |
| 量数字、出总览图 | `node tools/audio-check.mjs v2`（版本名自己给，旧图不覆盖） |
| 加一个新声音 | 新建参数文件 → `src/audio/bank.js` 加一行 → `src/audio/director.js` 里写什么时候放 → `src/game/audio.js` 的 `EVENTS` 加名字 → 跑检查 → 写进本文 |

代码：`src/audio/synth.js`（按参数把分层声音**预先合成**好）、`mixer.js`（播放：远近、晚到、左右、发声上限、压低、限幅）、`director.js`（游戏里发生的事 → 放哪个声音）、`src/game/audio.js`（浏览器里的外壳：启动、静音、音量、后台）。

运行时一个声音只是「一段现成的录音 + 一个低通 + 一个音量 + 一个左右」，层数再多也不影响打仗时的开销。回声也是预先合成进去的，**游戏进行中任何档位都没有卷积混响**。

## 2. 方法

`const audio = createAudio();` 之后随时可以调；声音没启动、静音、页面在后台时，调用什么都不做，也不会攒着以后一起响。

- `d`：离**自己单位**多少米。
- `mine`：是不是自己打的。自己的不衰减、不晚到、不占别人的名额。
- `pan`：左右，-1（最左）到 1（最右），0 是正中。按**屏幕位置**算：`clamp((屏幕x / 屏幕宽) * 2 - 1, -1, 1)`；屏幕外的也这样算，会夹到边上。自己的武器传 0。

### 已有的（现在的调用不用改）

| 方法 | 什么时候调 |
|---|---|
| `start()` | 第一次点击或按键。`audio.js` 自己也会听触摸和点击 |
| `shot(w, d, mine, pan = 0)` | 每个 `shot` 事件。`w` = `cannon mg canister rocket rifle pistol gun strike acid`。步枪、机枪、机炮、`strike` 一个事件会自己响成一串，**不要逐发调**。`gatling`、`crush`、`stomp` 传进来没有声音 |
| `shot('blast', d)` | 旧写法，当作中等爆炸。**请换成 `blast()`** |
| `alarm()`、`crash(d, pan)`、`lightOn()`、`lightOff()`、`click()`、`ping(1..4)`、`roar()` | 和以前一样。`crash` 现在可以带距离，不带就是贴脸的响度 |
| `ruin(part, d, pan, k)` | 楼塌三段（C-083）：`crack` 开裂、`fall` 垮塌、`land` 落地。`k` 0–1 是塌了多少，决定多响。同一栋楼 1 秒内只响一次，由 `src/game/ruin.js` 管 |
| `dawn()`、`lost()`、`reset()` | 和以前一样。`dawn` 会让雨慢慢停；`reset` 会关掉所有循环的声音并让雨重新开始 |
| `toggle()`、`muted` | 静音开关，记在浏览器里 |

### 新的

| 方法 | 什么时候调 | 参数 |
|---|---|---|
| `blast(size, d, pan)` | 每个 `blast` 事件 | `size`：`'s'` 步枪榴弹、机炮弹；`'m'` 坦克炮末端、`strike`；`'l'` 连枷火箭、`stomp`；`'acid'` 酸液落地。大的和中的会把氛围和别人的武器压低一下 |
| `incoming(d, pan)` | 火箭**落地前 0.65 秒**，只对落点离自己 70 米内的调（更远的会被忽略） | `d` 是落点到自己的距离 |
| `gatling(on, d, mine, pan, id)` | `gatling` 事件的开始和停止；别人的在开着时**每隔约 0.2 秒再调一次** `on = true` 来更新位置（可以每帧调，只有变化明显才会动） | `id` 传 `slot`，用来区分几个班同时开火；不传就当成同一个。中途加入时看到 `gat > 0` 也直接调。**停止事件一定要传到** |
| `reload(kind)` | 见下 | `'wick'`、`'rain'`、`'rain_done'`、`'anvil'`、`'owl'`；只给自己放 |
| `empty()` | 自己想开火但弹药是 0 的时候。自带 0.3 秒间隔，按住时每帧调也行 | |
| `supply('tick', full)` | 自己 `supply === 1` 期间，每涨约 5% 弹药一次（6 秒补满就是约 20 下） | `full` 0..1，当前补到多少；越满音越高 |
| `supply('done')` | 从没满到补满的那一刻，一次 | |
| `rotor(on, near)` | 自己是游隼：`rotor(true, 1)`。不是：附近 25 米内有游隼时 `rotor(true, 0.35 * (1 - d / 25))`，否则 `rotor(false)`。可以每帧调 | `near` 0..1 |
| `sprint(on, kind)` | 自己 `run` 变成真或假时。可以每帧调 | `kind` = 单位种类。`wick` 是脚步，`anvil`、`rain` 是引擎，`owl` 是旋翼转快（要先有 `rotor(true)`） |
| `hordeBed(amount)` | **每帧或每 0.1 秒**调一次 | 0..1，附近尸群有多厚。建议：自己 60 米内的数量 ÷ 一个「很多」的数（从 400 起试），再做一次平滑。大于 0.25 时会自己夹杂零星嘶叫 |
| `bossStep(d, pan)` | Boss 每一次落脚（跟动画走，不要按固定时间） | |
| `towerHit(d, pan)` | Boss 砸灯塔 | 传得很远，全场听得见 |
| `volume(v)` | 音量滑条，`v` 0..1，记在浏览器里；不带参数返回当前值 | |
| `tier(name)` | 画质档变了时调一次。`'low'`、`'pad'` 用小的发声上限 | 不调时：地址里的 `tier`，没有就看是不是触屏 |
| `stats()` | 给工具用：节点数、发声数、脚本耗时。也可以从 `window.__sound.stats()` 看 | |

### `reload` 放在哪一刻

| 单位 | 时机 |
|---|---|
| 灯芯 | `changing` 里有一位从 0 变 1（三人小队最多响三下，不必每位都响） |
| 铁砧 | `reload` 倒数到约 0.9 秒时，一次。炮闩合上正好能开炮。升级后的装填更快也照这个倒数来 |
| 连枷 | `reload` 从 0 变成正数时 `reload('rain')`；回到 0 时 `reload('rain_done')` |
| 游隼 | 可选：过热恢复的那一刻 `reload('owl')` |

### 引擎、塔声、城市底噪

| 方法 | 谁调、什么时候 | 参数 | 什么时候停 |
|---|---|---|---|
| `engine(kind, v)` | `src/game/cues.js` 每帧 | `kind`：自己开的兵种；只有 `mule`、`herd` 有这条引擎声。`v`：车速除以该兵种正常速度，超出 0..1 会夹住；每次调用只向目标靠近 12%，所以要一直调。自己倒地或在观看时传 `null` | `kind` 传 `null` 或没有引擎声的兵种（0.4 秒淡出）；`dawn()`、`reset()`。加速时的高转速由 `sprint(on, kind)` 给 |
| `tower(hp, d)` | `src/game/cues.js` 每帧（每秒十次就够）。静默塔的声音，叫「**塔声**」 | `hp`：塔剩的耐久 0..1（默认 1）。`d`：自己到塔几米。耐久好时低而平；大约 78% 以下开始时断时续，越少断得越多、越长，音高往下掉，高频变少 | `hp` 到 0：半秒内停。`lost()` 里会调 `tower(0)`。`hush()` 不停它 |
| `place(id, day, on, fade)` | 不在 `audio.*` 里。`src/game/audio.js` 自己调：声音启动时、底噪备好时、`reset()` 时放；`dawn()` 时停 | `id`：城市（`shanghai`、`tokyo`、`block8`）。`day`：白天版。`on`：默认 `true`。`fade`：淡入淡出秒数，默认 4 | `on = false` 或 `id` 为空。放着的时候 `hordeBed()` 顺带每 24–58 秒放一声远处的动静（第一声 6–14 秒后） |
| `mix.clear(s)` | 在 `mixer.js` 里，`director.js` 内部调，页面不直接调 | `s`：让几秒 | 到时间自己恢复 |

- **叫法**：静默塔的声音叫「塔声」，不叫「低鸣」。`WORLD.md` 里「低鸣」专指方碑的声音。
- **通用规则：预警一响，别的声音让开约一秒。** 别人的武器和氛围压到四成，爆炸压到六成；自己的武器和警报不压（`sound.mix.json` 的 `clear`）。现在的触发：`alarm()` 1.1 秒、`jets('warn')` 1 秒、`lightOff()` 1 秒、25 米内的 `incoming()` 0.65 秒。以后新加的预警照办。

### 事件对照（接 TECH.md §8.4）

```js
case 'shot':  audio.shot(e.w, dist(e.x, e.z), e.slot === me, e.slot === me ? 0 : pan(e.x, e.z));
              if (e.w === 'rocket' && dist(e.tx, e.tz) < 70) fx.later(e.ft - 0.65, () => audio.incoming(dist(e.tx, e.tz), pan(e.tx, e.tz)));
case 'blast': audio.blast({ rocket: 'l', stomp: 'l', acid: 'acid', gun: 's' }[e.w] ?? 'm', dist(e.x, e.z), pan(e.x, e.z));
case 'gatling': audio.gatling(e.on, dist(p.x, p.z), e.slot === me, pan(p.x, p.z), e.slot);
```

现在 `main.js` 给坦克炮末端的距离乘了 1.3（因为以前听起来太响），换成 `blast()` 后去掉。

### 战机和舰炮（C-094，`src/game/support-view.js` 调）

`audio.jets(what, d, pan)`，加上 `audio.blast('bomb' | 'xl', d, pan)`。

| `what` | 什么时候 | 声音 | 来源 |
|---|---|---|---|
| `flare` | 信号弹出手 | `sound.flare` | 项目里的手枪真录音（CC0）放慢一半多，加合成的嘶嘶声。**待换** |
| `warn` | 自己站在落弹范围（黑黄警示条）里 | 现有的警报 | |
| `pass` | 两架过顶前约 1 秒 | `sound.jet_pass` | 合成。**待换** |
| `gun` | 通场扫射 | `sound.jet_gun` | 项目里的加特林真录音（CC0）放快一半，垫一层慢的 |
| `shell` | 每发炮弹落地前 1.3 秒 | `sound.shell_in` | 合成。**待换** |
| `blast('bomb')` | 炸弹落地 | 现有的 `blast_l` | 原来就是合成的 |
| `blast('xl')` | 舰炮落地 | `sound.blast_xl` | 合成。**待换** |

找过真录音：Freesound 上有战机低空通场和炮弹来袭，但下载要登录，授权也没逐个核对过；OpenGameArt 的一条通场是 CC-BY，不是 CC0。都没有用。拿到 CC0 录音后放进 `assets/samples/`，在 README 记来源和授权，再把上面几个参数文件里的 `noise`、`tone` 层换成 `sample`。录音总量上限约 320 KB，现在 292 KB，换真录音前要先腾地方或放宽上限。

## 3. 混音规则（数字在 `sound.mix.json`）

- 远近：响度 = 1 ÷ (1 + (距离 ÷ 这个声音能传多远)^1.6)；越远低通越低（100 米约 3300 赫兹，300 米约 690 赫兹）；按每秒 340 米晚到，最多 0.6 秒。画面不用等声音，晚到由声音这边做。
- 同时发声上限：警报和界面 4、爆炸 8（省电 6）、别人的武器 10（省电 6）、别人的加特林 2（省电 1）、自己的不限。满了以后，明显更响的（1.6 倍以上）顶掉最轻的，否则不放。
- 自己开炮、大爆炸、Boss 低吼、灯塔挨砸时，氛围和别人的武器压到约三成，半秒内恢复。
- 最后过一个限幅器，再过一道硬上限（0.97），所以不会削波；很多大爆炸叠在一起时会被压扁，不会破音。

## 4. 参数文件怎么读

每个声音：`level` 音量（0..1，合成后最高的那个采样就是它）、`length` 总长、`variants` 预先做几份不同的（播放时随机挑）、`pitch` 每次音高随机多少、`carry` 能传多远（米，到这里音量降一半）、`drive` 压得多狠、`burst` 一个事件响几发、`tail` 街道回声、`loop` 是否循环、`demo` 只给试听页用。

每一层 `type`：`tone` 纯音（可滑音）、`noise` 滤过的噪声、`metal` 敲金属、`grains` 一片碎屑、`pulses` 均匀的一串（只用于循环）、`hum` 机器嗡鸣（只用于循环）、`moans` 喉音。频率单位赫兹，时间单位秒。

## 5. iPad 和 Safari

- 第一次触摸之后才会有声音（系统规定）。接电话、切到别的 App 回来以后，再碰一下屏幕就恢复。
- 切到后台自动停（整个声音系统暂停，不耗电），回来自动恢复。
- 兼容只有 `webkitAudioContext` 的旧版；没有左右声像节点时自动变成单声道。
- iPad 设成静音模式时，网页声音可能会被系统一起静音，这是系统行为。
