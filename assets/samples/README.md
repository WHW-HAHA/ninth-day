# 录音素材

| 文件 | 内容 | 来源 | 授权 |
|---|---|---|---|
| `rifle-0..3.wav` | AR-15 半自动步枪单发，近处麦克风（脆响）和中距离麦克风（枪身、回声）叠在一起，压缩过 | The Free Firearm Sound Library，Ben Jaszczak、Brian Nelson、Kevin Heras、Matthew Nanney 录制，<https://opengameart.org/content/the-free-firearm-sound-library>，用的是 `AR-15/D_32P.wav`、`D_24P.wav` | CC0（可商用，不要求署名），2026-12-28 核对过页面 |
| `mg-0..3.wav` | 铁砧同轴机枪：SKS 步枪单发，近处的脆响压在远处麦克风的枪身上，放慢一成，再垫一层半速的低频 | 同上，`SKS/U_14P.wav`、`U_19P.wav` | 同上，CC0 |
| `pistol-0..3.wav` | 手枪：柯尔特 1911（.45）单发，近处的脆响后面紧跟着远处麦克风的枪身和回声，不切低频 | 同上，`1911/A_42P.wav`、`A_34P.wav` | 同上，CC0 |
| `gun-0..3.wav` | 游隼机炮：莫辛纳甘步枪单发，放慢到三分之二，再垫一层三分之一速度的低频 | 同上，`Mosin Nagant/M_21P.wav`、`M_26P.wav` | 同上，CC0 |
| `gatling-0.wav` | 加特林：1.6 秒的循环，80 发，每发从 22 个近处单发和 10 个远处单发里挑，音高、轻重、间隔各不相同 | 同上，`AK-47/C_28P.wav`、`C_31P.wav`，`SKS/U_14P.wav`、`U_19P.wav`，`AR-15/D_32P.wav` | 同上，CC0 |
| `hmg-0..3.wav` | 驮马车顶重机枪：M2 重机枪（.50）四次点射各自的第一发，放慢到 0.74，再垫一层半速的低频 | 美国国防部影像 DVIDS 914247，Markus Rauchenberger 摄，U.S. Army，经 <https://commons.wikimedia.org/wiki/File:M2_browning.webm>；剪出的片段在 `source/m2-a..d.flac` | 公有领域（美国联邦政府作品），2026-12-29 核对过页面 |
| `chain-0..2.wav` | 牧犬机关炮：LAV-25 上的 25 毫米机关炮，同一次点射里的三发，叠上更近两发的头 20 毫秒让它更脆，放慢到 0.82，再垫一层低频 | DVIDS 450583，Lucas Hopkins 摄，U.S. Marine Corps，<https://www.dvidshub.net/video/450583>；片段在 `source/lav25-a..d.flac` | 公有领域（页面标明 PUBLIC DOMAIN），2026-12-29 核对过页面 |
| `mule-0.wav` | 驮马的发动机：M1301 步兵班组车在土路上开，2.172 秒的循环 | DVIDS 963537，Sgt. Kelvin Johnson Jr. 摄，U.S. Army，经 <https://commons.wikimedia.org/wiki/File:M1301_ISV.webm>；片段在 `source/isv-engine.flac` | 公有领域，2026-12-29 核对过页面 |
| `carrier-0.wav` | 牧犬的发动机：M2 布雷德利战车开过，2.316 秒的循环 | DVIDS 795849，Sgt. Alexandra Shea 摄，U.S. Army，<https://www.dvidshub.net/video/795849>（文件经 Wikimedia Commons 取得）；片段在 `source/bradley-engine.flac` | 公有领域，2026-12-29 核对过页面 |
| `tower-0.wav` | 静默塔的塔声：小变电站的嗡嗡声，380 赫兹以下全部去掉，盖一层很轻的高压线噼啪声，2.741 秒的循环 | 变电站：AGC66，<https://freesound.org/people/AGC66/sounds/395223/>；765 千伏输电线：johnaudiotech，<https://freesound.org/people/johnaudiotech/sounds/347046/>。用的是两个页面上不用登录就能听的试听文件（ogg），不是要登录才能下的原始文件；片段在 `source/substation.flac`、`source/line-765kv.flac` | 都是 CC0，2026-12-29 核对过页面 |

剪哪一段、怎么叠，都写在 `tools/make-samples.py` 里，每种枪一个函数。

- 重新剪旧的五种：`python -I tools/make-samples.py <解开的素材库> mg`，再 `node build.mjs`。
- 重新剪新的五种：`python -I tools/make-samples.py assets/samples/source hmg chain mule carrier tower`，再 `node build.mjs`。
- 换素材：替换同名 wav，跑 `python -I tools/make-samples.py --pack`，再 `node build.mjs`。
- `gatling-0.wav`、`mule-0.wav`、`carrier-0.wav`、`tower-0.wav` 首尾相接，换了长度要同时改对应参数文件（`sound.gatling_fire`、`sound.engine_mule`、`sound.engine_herd`、`sound.tower_hum`）的 `length`。
- 步枪（`rifle-*`）用户已经通过，不要重剪。
- 打包：8 位录音先做无损压缩再写成文字，解出来和压缩前一模一样，`sums.json` 是每一条的校验和，`tools/audio-check.mjs` 会核对。
- 全部录音打包后 302 KB（`docs/play/assets/recordings.js`），上限约 320 KB。它不在 `game.js` 里，开始页出来之后才下载；`src/audio/stamp.js` 记着配套的是哪一份，两个文件由 `make-samples.py` 一起写，要一起提交，写完要重新 `node build.mjs`，否则游戏不认新包、一直用合成的替身。

## 署名和声明

公有领域的影像不要求署名，做视频或写鸣谢时可以照这样写：

- M2 重机枪：U.S. Army video by Markus Rauchenberger（DVIDS 914247）
- LAV-25：U.S. Marine Corps video by Lucas Hopkins（DVIDS 450583）
- M1301 步兵班组车：U.S. Army video by Sgt. Kelvin Johnson Jr.（DVIDS 963537）
- M2 布雷德利战车：U.S. Army video by Sgt. Alexandra Shea（DVIDS 795849）

DVIDS 要求不得暗示美国军方为作品背书，商业使用时请附上这句：The appearance of U.S. Department of War (DoW) visual information does not imply or constitute DoW endorsement.

下载过、没有用的（原件和来源页在本机 `.tmp/c107/dl/`）：DVIDS 830339（两栖战车）、895185（斯特瑞克）、554183 和 781856（这两段带配乐，不能用）。
