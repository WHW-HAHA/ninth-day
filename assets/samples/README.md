# 录音素材

| 文件 | 内容 | 来源 | 授权 |
|---|---|---|---|
| `rifle-0..3.wav` | AR-15 半自动步枪单发，近处麦克风（脆响）和中距离麦克风（枪身、回声）叠在一起，压缩过 | The Free Firearm Sound Library，Ben Jaszczak、Brian Nelson、Kevin Heras、Matthew Nanney 录制，<https://opengameart.org/content/the-free-firearm-sound-library>，用的是 `AR-15/D_32P.wav`、`D_24P.wav` | CC0（可商用，不要求署名），2026-12-28 核对过页面 |
| `mg-0..3.wav` | 铁砧同轴机枪：SKS 步枪单发，近处的脆响压在远处麦克风的枪身上，放慢一成，再垫一层半速的低频 | 同上，`SKS/U_14P.wav`、`U_19P.wav` | 同上，CC0 |
| `pistol-0..3.wav` | 手枪：柯尔特 1911（.45）单发，近处的脆响后面紧跟着远处麦克风的枪身和回声，不切低频 | 同上，`1911/A_42P.wav`、`A_34P.wav` | 同上，CC0 |
| `gun-0..3.wav` | 游隼机炮：莫辛纳甘步枪单发，放慢到三分之二，再垫一层三分之一速度的低频 | 同上，`Mosin Nagant/M_21P.wav`、`M_26P.wav` | 同上，CC0 |
| `gatling-0.wav` | 加特林：1.6 秒的循环，80 发，每发从 22 个近处单发和 10 个远处单发里挑，音高、轻重、间隔各不相同 | 同上，`AK-47/C_28P.wav`、`C_31P.wav`，`SKS/U_14P.wav`、`U_19P.wav`，`AR-15/D_32P.wav` | 同上，CC0 |

剪哪一段、怎么叠，都写在 `tools/make-samples.py` 里，每种枪一个函数。

- 重新剪一种：`python -I tools/make-samples.py <解开的素材库> mg`（不写名字就全部重剪），再 `node build.mjs`。
- 换素材：替换同名 wav，跑 `python -I tools/make-samples.py --pack`，再 `node build.mjs`。
- `gatling-0.wav` 首尾相接，换了长度要同时改 `assets/params/sound.gatling_fire.json` 的 `length`。
- 步枪（`rifle-*`）用户已经通过，不要重剪。
- 全部录音打包后 292 KB，上限约 320 KB。
