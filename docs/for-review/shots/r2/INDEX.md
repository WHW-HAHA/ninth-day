# r2 截图索引(2026-12-29)

版本:已发布的测试版 `docs/test/`(提交 12fd6ee,2026-12-29 10:59 发布)。脚本:`node tools/review-shots.mjs portal`、`node tools/review-shots.mjs game`、`node tools/review-shots.mjs game --gray`;`--only=正则` 只重拍一部分。
文件名里的尺寸是 CSS 视口;390x844、844x390、1133x744、1133x700 按 2 倍像素密度、触屏拍。门户时钟停在第 812 天 17:12:44 UTC(另写明的除外)。对局都是电脑对打(bots=1,seed=12),界面里的单位是电脑控制的那一个。失守、落光、复灯、攻城兽几组拍的时候隐藏了升级二选一卡片(#offer),它会挡住画面中间。

## 对局画面 `game/`

| 文件 | 清单项 | 怎么拍的 |
|---|---|---|
| `game/shanghai_day_battle_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=battle |
| `game/shanghai_day_battle_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=battle; all DOM but #view hidden |
| `game/shanghai_day_end_won_zh_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=879.8&slot=3 1920x1080; played to the end (dawn) |
| `game/shanghai_day_end_won_zh_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=879.8&slot=3 1920x1080; played to the end (dawn); all DOM but #view hidden |
| `game/shanghai_day_map_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=map |
| `game/shanghai_day_map_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=map; all DOM but #view hidden |
| `game/shanghai_day_near_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=near |
| `game/shanghai_day_near_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=near; all DOM but #view hidden |
| `game/shanghai_day_start_zh_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&seed=12 1920x1080; start page |
| `game/shanghai_day_start_zh_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&seed=12 1920x1080; start page; all DOM but #view hidden |
| `game/shanghai_day_tactical_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=tactical |
| `game/shanghai_day_tactical_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=tactical; all DOM but #view hidden |
| `game/shanghai_night_battle_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=battle |
| `game/shanghai_night_battle_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=battle; all DOM but #view hidden |
| `game/shanghai_night_end_won_zh_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=879.8&slot=3 1920x1080; played to the end (dawn) |
| `game/shanghai_night_end_won_zh_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=879.8&slot=3 1920x1080; played to the end (dawn); all DOM but #view hidden |
| `game/shanghai_night_map_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=map |
| `game/shanghai_night_map_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=map; all DOM but #view hidden |
| `game/shanghai_night_near_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=near |
| `game/shanghai_night_near_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=near; all DOM but #view hidden |
| `game/shanghai_night_start_zh_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&seed=12 1920x1080; start page |
| `game/shanghai_night_start_zh_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&seed=12 1920x1080; start page; all DOM but #view hidden |
| `game/shanghai_night_tactical_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=tactical |
| `game/shanghai_night_tactical_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=413.7&slot=24 1920x1080; ran 6 s, war frozen, camera zoom=tactical; all DOM but #view hidden |
| `game/tokyo_day_battle_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=battle |
| `game/tokyo_day_battle_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=battle; all DOM but #view hidden |
| `game/tokyo_day_end_lost_zh_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=901.4&slot=3 1920x1080; played to the end (lost) |
| `game/tokyo_day_end_lost_zh_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=901.4&slot=3 1920x1080; played to the end (lost); all DOM but #view hidden |
| `game/tokyo_day_map_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=map |
| `game/tokyo_day_map_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=map; all DOM but #view hidden |
| `game/tokyo_day_near_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=near |
| `game/tokyo_day_near_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=near; all DOM but #view hidden |
| `game/tokyo_day_start_zh_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&seed=12 1920x1080; start page |
| `game/tokyo_day_start_zh_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&seed=12 1920x1080; start page; all DOM but #view hidden |
| `game/tokyo_day_tactical_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=tactical |
| `game/tokyo_day_tactical_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=tactical; all DOM but #view hidden |
| `game/tokyo_night_battle_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=battle |
| `game/tokyo_night_battle_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=battle; all DOM but #view hidden |
| `game/tokyo_night_end_lost_zh_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=901.4&slot=3 1920x1080; played to the end (lost) |
| `game/tokyo_night_end_lost_zh_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=901.4&slot=3 1920x1080; played to the end (lost); all DOM but #view hidden |
| `game/tokyo_night_map_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=map |
| `game/tokyo_night_map_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=map; all DOM but #view hidden |
| `game/tokyo_night_near_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=near |
| `game/tokyo_night_near_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=near; all DOM but #view hidden |
| `game/tokyo_night_start_zh_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&seed=12 1920x1080; start page |
| `game/tokyo_night_start_zh_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&seed=12 1920x1080; start page; all DOM but #view hidden |
| `game/tokyo_night_tactical_1920x1080.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=tactical |
| `game/tokyo_night_tactical_1920x1080_noui.jpg` | 组1 同一时刻五个尺度 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=224.6&slot=19 1920x1080; ran 6 s, war frozen, camera zoom=tactical; all DOM but #view hidden |
| `game/gray320/shanghai_day_battle_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_battle_1920x1080.jpg |
| `game/gray320/shanghai_day_battle_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_battle_1920x1080_noui.jpg |
| `game/gray320/shanghai_day_end_won_zh_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_end_won_zh_1920x1080.jpg |
| `game/gray320/shanghai_day_end_won_zh_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_end_won_zh_1920x1080_noui.jpg |
| `game/gray320/shanghai_day_map_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_map_1920x1080.jpg |
| `game/gray320/shanghai_day_map_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_map_1920x1080_noui.jpg |
| `game/gray320/shanghai_day_near_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_near_1920x1080.jpg |
| `game/gray320/shanghai_day_near_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_near_1920x1080_noui.jpg |
| `game/gray320/shanghai_day_start_zh_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_start_zh_1920x1080.jpg |
| `game/gray320/shanghai_day_start_zh_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_start_zh_1920x1080_noui.jpg |
| `game/gray320/shanghai_day_tactical_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_tactical_1920x1080.jpg |
| `game/gray320/shanghai_day_tactical_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_day_tactical_1920x1080_noui.jpg |
| `game/gray320/shanghai_night_battle_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_battle_1920x1080.jpg |
| `game/gray320/shanghai_night_battle_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_battle_1920x1080_noui.jpg |
| `game/gray320/shanghai_night_end_won_zh_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_end_won_zh_1920x1080.jpg |
| `game/gray320/shanghai_night_end_won_zh_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_end_won_zh_1920x1080_noui.jpg |
| `game/gray320/shanghai_night_map_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_map_1920x1080.jpg |
| `game/gray320/shanghai_night_map_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_map_1920x1080_noui.jpg |
| `game/gray320/shanghai_night_near_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_near_1920x1080.jpg |
| `game/gray320/shanghai_night_near_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_near_1920x1080_noui.jpg |
| `game/gray320/shanghai_night_start_zh_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_start_zh_1920x1080.jpg |
| `game/gray320/shanghai_night_start_zh_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_start_zh_1920x1080_noui.jpg |
| `game/gray320/shanghai_night_tactical_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_tactical_1920x1080.jpg |
| `game/gray320/shanghai_night_tactical_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of shanghai_night_tactical_1920x1080_noui.jpg |
| `game/gray320/tokyo_day_battle_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_battle_1920x1080.jpg |
| `game/gray320/tokyo_day_battle_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_battle_1920x1080_noui.jpg |
| `game/gray320/tokyo_day_end_lost_zh_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_end_lost_zh_1920x1080.jpg |
| `game/gray320/tokyo_day_end_lost_zh_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_end_lost_zh_1920x1080_noui.jpg |
| `game/gray320/tokyo_day_map_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_map_1920x1080.jpg |
| `game/gray320/tokyo_day_map_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_map_1920x1080_noui.jpg |
| `game/gray320/tokyo_day_near_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_near_1920x1080.jpg |
| `game/gray320/tokyo_day_near_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_near_1920x1080_noui.jpg |
| `game/gray320/tokyo_day_start_zh_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_start_zh_1920x1080.jpg |
| `game/gray320/tokyo_day_start_zh_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_start_zh_1920x1080_noui.jpg |
| `game/gray320/tokyo_day_tactical_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_tactical_1920x1080.jpg |
| `game/gray320/tokyo_day_tactical_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_day_tactical_1920x1080_noui.jpg |
| `game/gray320/tokyo_night_battle_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_battle_1920x1080.jpg |
| `game/gray320/tokyo_night_battle_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_battle_1920x1080_noui.jpg |
| `game/gray320/tokyo_night_end_lost_zh_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_end_lost_zh_1920x1080.jpg |
| `game/gray320/tokyo_night_end_lost_zh_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_end_lost_zh_1920x1080_noui.jpg |
| `game/gray320/tokyo_night_map_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_map_1920x1080.jpg |
| `game/gray320/tokyo_night_map_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_map_1920x1080_noui.jpg |
| `game/gray320/tokyo_night_near_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_near_1920x1080.jpg |
| `game/gray320/tokyo_night_near_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_near_1920x1080_noui.jpg |
| `game/gray320/tokyo_night_start_zh_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_start_zh_1920x1080.jpg |
| `game/gray320/tokyo_night_start_zh_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_start_zh_1920x1080_noui.jpg |
| `game/gray320/tokyo_night_tactical_1920x1080_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_tactical_1920x1080.jpg |
| `game/gray320/tokyo_night_tactical_1920x1080_noui_gray320.jpg` | 组2 320 宽灰度 | grey 320px of tokyo_night_tactical_1920x1080_noui.jpg |
| `game/shanghai_day_end_won_zh_1133x744.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=879.8&slot=3 1133x744; played to the end (dawn) |
| `game/shanghai_day_end_won_zh_1133x744_noui.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=879.8&slot=3 1133x744; played to the end (dawn); all DOM but #view hidden |
| `game/shanghai_day_start_zh_1133x744.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=shanghai&time=day&tier=high&seed=12 1133x744; start page |
| `game/shanghai_day_start_zh_1133x744_noui.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=shanghai&time=day&tier=high&seed=12 1133x744; start page; all DOM but #view hidden |
| `game/shanghai_night_end_won_zh_1133x744.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=879.8&slot=3 1133x744; played to the end (dawn) |
| `game/shanghai_night_end_won_zh_1133x744_noui.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=879.8&slot=3 1133x744; played to the end (dawn); all DOM but #view hidden |
| `game/shanghai_night_start_zh_1133x744.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=shanghai&time=night&tier=high&seed=12 1133x744; start page |
| `game/shanghai_night_start_zh_1133x744_noui.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=shanghai&time=night&tier=high&seed=12 1133x744; start page; all DOM but #view hidden |
| `game/tokyo_day_end_lost_zh_1133x744.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=901.4&slot=3 1133x744; played to the end (lost) |
| `game/tokyo_day_end_lost_zh_1133x744_noui.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=901.4&slot=3 1133x744; played to the end (lost); all DOM but #view hidden |
| `game/tokyo_day_start_zh_1133x744.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=tokyo&time=day&tier=high&seed=12 1133x744; start page |
| `game/tokyo_day_start_zh_1133x744_noui.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=tokyo&time=day&tier=high&seed=12 1133x744; start page; all DOM but #view hidden |
| `game/tokyo_night_end_lost_zh_1133x744.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=901.4&slot=3 1133x744; played to the end (lost) |
| `game/tokyo_night_end_lost_zh_1133x744_noui.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=901.4&slot=3 1133x744; played to the end (lost); all DOM but #view hidden |
| `game/tokyo_night_start_zh_1133x744.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=tokyo&time=night&tier=high&seed=12 1133x744; start page |
| `game/tokyo_night_start_zh_1133x744_noui.jpg` | 组3 开始页和结算页 1133x744(改前现状,ART-001 未在测试版里) | index.html?city=tokyo&time=night&tier=high&seed=12 1133x744; start page; all DOM but #view hidden |
| `game/shanghai_day_gaze_tactical_f1.jpg` | 组4 注视光带 三帧 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=184.0&slot=24 1920x1080; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart |
| `game/shanghai_day_gaze_tactical_f2.jpg` | 组4 注视光带 三帧 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=184.0&slot=24 1920x1080; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart |
| `game/shanghai_day_gaze_tactical_f3.jpg` | 组4 注视光带 三帧 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=184.0&slot=24 1920x1080; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart |
| `game/shanghai_night_gaze_tactical_f1.jpg` | 组4 注视光带 三帧 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=184.0&slot=24 1920x1080; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart |
| `game/shanghai_night_gaze_tactical_f2.jpg` | 组4 注视光带 三帧 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=184.0&slot=24 1920x1080; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart |
| `game/shanghai_night_gaze_tactical_f3.jpg` | 组4 注视光带 三帧 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=184.0&slot=24 1920x1080; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart |
| `game/tokyo_night_gaze_tactical_f1.jpg` | 组4 注视光带 三帧 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=184.0&slot=19 1920x1080; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart |
| `game/tokyo_night_gaze_tactical_f2.jpg` | 组4 注视光带 三帧 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=184.0&slot=19 1920x1080; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart |
| `game/tokyo_night_gaze_tactical_f3.jpg` | 组4 注视光带 三帧 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=184.0&slot=19 1920x1080; lull before wave, stepped until the bar is near the unit; frames 0.35 s apart |
| `game/shanghai_day_gaze_map_f1.jpg` | 组4 注视光带 三帧(全图) | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=189.0&slot=24 1920x1080; zoom=map; frames 1.5 s apart |
| `game/shanghai_day_gaze_map_f2.jpg` | 组4 注视光带 三帧(全图) | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=189.0&slot=24 1920x1080; zoom=map; frames 1.5 s apart |
| `game/shanghai_day_gaze_map_f3.jpg` | 组4 注视光带 三帧(全图) | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=189.0&slot=24 1920x1080; zoom=map; frames 1.5 s apart |
| `game/shanghai_night_gaze_map_f1.jpg` | 组4 注视光带 三帧(全图) | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=189.0&slot=24 1920x1080; zoom=map; frames 1.5 s apart |
| `game/shanghai_night_gaze_map_f2.jpg` | 组4 注视光带 三帧(全图) | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=189.0&slot=24 1920x1080; zoom=map; frames 1.5 s apart |
| `game/shanghai_night_gaze_map_f3.jpg` | 组4 注视光带 三帧(全图) | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=189.0&slot=24 1920x1080; zoom=map; frames 1.5 s apart |
| `game/tokyo_night_gaze_map_f1.jpg` | 组4 注视光带 三帧(全图) | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=189.0&slot=19 1920x1080; zoom=map; frames 1.5 s apart |
| `game/tokyo_night_gaze_map_f2.jpg` | 组4 注视光带 三帧(全图) | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=189.0&slot=19 1920x1080; zoom=map; frames 1.5 s apart |
| `game/tokyo_night_gaze_map_f3.jpg` | 组4 注视光带 三帧(全图) | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=189.0&slot=19 1920x1080; zoom=map; frames 1.5 s apart |
| `game/shanghai_day_fall_battle_f1.jpg` | 组4 落光 三帧 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/shanghai_day_fall_battle_f2.jpg` | 组4 落光 三帧 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/shanghai_day_fall_battle_f3.jpg` | 组4 落光 三帧 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/shanghai_night_fall_battle_f1.jpg` | 组4 落光 三帧 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/shanghai_night_fall_battle_f2.jpg` | 组4 落光 三帧 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/shanghai_night_fall_battle_f3.jpg` | 组4 落光 三帧 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/tokyo_day_fall_battle_f1.jpg` | 组4 落光 三帧 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/tokyo_day_fall_battle_f2.jpg` | 组4 落光 三帧 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/tokyo_day_fall_battle_f3.jpg` | 组4 落光 三帧 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/tokyo_night_fall_battle_f1.jpg` | 组4 落光 三帧 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/tokyo_night_fall_battle_f2.jpg` | 组4 落光 三帧 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/tokyo_night_fall_battle_f3.jpg` | 组4 落光 三帧 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; line 0 lost, camera on the column (zoom 2.2); frames 0.7 s apart |
| `game/shanghai_night_siege1_battle.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 1 |
| `game/shanghai_night_siege1_battle_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 1; all DOM but #view hidden |
| `game/shanghai_night_siege1_tactical.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 1 |
| `game/shanghai_night_siege1_tactical_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 1; all DOM but #view hidden |
| `game/shanghai_night_siege1_tactical_wide.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 1 |
| `game/shanghai_night_siege1_tactical_wide_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 1; all DOM but #view hidden |
| `game/shanghai_night_siege2_battle.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 2 |
| `game/shanghai_night_siege2_battle_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 2; all DOM but #view hidden |
| `game/shanghai_night_siege2_tactical.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 2 |
| `game/shanghai_night_siege2_tactical_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 2; all DOM but #view hidden |
| `game/shanghai_night_siege2_tactical_wide.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 2 |
| `game/shanghai_night_siege2_tactical_wide_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 2; all DOM but #view hidden |
| `game/shanghai_night_siege3_battle.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 3 |
| `game/shanghai_night_siege3_battle_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 3; all DOM but #view hidden |
| `game/shanghai_night_siege3_tactical.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 3 |
| `game/shanghai_night_siege3_tactical_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 3; all DOM but #view hidden |
| `game/shanghai_night_siege3_tactical_wide.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 3 |
| `game/shanghai_night_siege3_tactical_wide_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 3; all DOM but #view hidden |
| `game/shanghai_night_siege4_battle.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 4 |
| `game/shanghai_night_siege4_battle_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 4; all DOM but #view hidden |
| `game/shanghai_night_siege4_tactical.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 4 |
| `game/shanghai_night_siege4_tactical_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 4; all DOM but #view hidden |
| `game/shanghai_night_siege4_tactical_wide.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 4 |
| `game/shanghai_night_siege4_tactical_wide_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 4; all DOM but #view hidden |
| `game/shanghai_night_siege5_battle.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 5 |
| `game/shanghai_night_siege5_battle_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 5; all DOM but #view hidden |
| `game/shanghai_night_siege5_tactical.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 5 |
| `game/shanghai_night_siege5_tactical_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 5; all DOM but #view hidden |
| `game/shanghai_night_siege5_tactical_wide.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 5 |
| `game/shanghai_night_siege5_tactical_wide_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 5; all DOM but #view hidden |
| `game/shanghai_night_siege6_battle.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 6 |
| `game/shanghai_night_siege6_battle_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=battle; moment 6; all DOM but #view hidden |
| `game/shanghai_night_siege6_tactical.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 6 |
| `game/shanghai_night_siege6_tactical_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1; moment 6; all DOM but #view hidden |
| `game/shanghai_night_siege6_tactical_wide.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 6 |
| `game/shanghai_night_siege6_tactical_wide_noui.jpg` | 组5 攻城兽进场 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=658.0&slot=24 1920x1080; camera on the siege beast, zoom=1.8; moment 6; all DOM but #view hidden |
| `game/shanghai_day_jets_pass_f1.jpg` | 组6 战机通场 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=414.7&slot=24 1920x1080; as above, during the pass, frames 0.3 s apart |
| `game/shanghai_day_jets_pass_f2.jpg` | 组6 战机通场 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=414.7&slot=24 1920x1080; as above, during the pass, frames 0.3 s apart |
| `game/shanghai_day_jets_pass_f3.jpg` | 组6 战机通场 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=414.7&slot=24 1920x1080; as above, during the pass, frames 0.3 s apart |
| `game/shanghai_day_jets_pass_f4.jpg` | 组6 战机通场 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=414.7&slot=24 1920x1080; as above, during the pass, frames 0.3 s apart |
| `game/tokyo_day_jets_pass_f1.jpg` | 组6 战机通场 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=225.6&slot=19 1920x1080; as above, during the pass, frames 0.3 s apart |
| `game/tokyo_day_jets_pass_f2.jpg` | 组6 战机通场 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=225.6&slot=19 1920x1080; as above, during the pass, frames 0.3 s apart |
| `game/tokyo_day_jets_pass_f3.jpg` | 组6 战机通场 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=225.6&slot=19 1920x1080; as above, during the pass, frames 0.3 s apart |
| `game/tokyo_day_jets_pass_f4.jpg` | 组6 战机通场 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=225.6&slot=19 1920x1080; as above, during the pass, frames 0.3 s apart |
| `game/shanghai_day_guns_circle.jpg` | 组6 白昼落弹圈压在尸群上 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=414.7&slot=24 1920x1080; support.call('guns', free) on the crowd outside gate 8; warning mark shown |
| `game/shanghai_day_guns_circle_noui.jpg` | 组6 白昼落弹圈压在尸群上 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=414.7&slot=24 1920x1080; support.call('guns', free) on the crowd outside gate 8; warning mark shown; all DOM but #view hidden |
| `game/shanghai_day_jets_circle.jpg` | 组6 白昼落弹圈压在尸群上 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=414.7&slot=24 1920x1080; support.call('jets', free) on the crowd outside gate 8; warning mark shown |
| `game/shanghai_day_jets_circle_noui.jpg` | 组6 白昼落弹圈压在尸群上 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=414.7&slot=24 1920x1080; support.call('jets', free) on the crowd outside gate 8; warning mark shown; all DOM but #view hidden |
| `game/tokyo_day_guns_circle.jpg` | 组6 白昼落弹圈压在尸群上 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=225.6&slot=19 1920x1080; support.call('guns', free) on the crowd outside gate 6; warning mark shown |
| `game/tokyo_day_guns_circle_noui.jpg` | 组6 白昼落弹圈压在尸群上 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=225.6&slot=19 1920x1080; support.call('guns', free) on the crowd outside gate 6; warning mark shown; all DOM but #view hidden |
| `game/tokyo_day_jets_circle.jpg` | 组6 白昼落弹圈压在尸群上 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=225.6&slot=19 1920x1080; support.call('jets', free) on the crowd outside gate 6; warning mark shown |
| `game/tokyo_day_jets_circle_noui.jpg` | 组6 白昼落弹圈压在尸群上 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=225.6&slot=19 1920x1080; support.call('jets', free) on the crowd outside gate 6; warning mark shown; all DOM but #view hidden |
| `game/shanghai_day_line_before_map.jpg` | 组7 失守和复灯 全图 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; zoom=map, before the line is lost |
| `game/shanghai_day_line_lost_map.jpg` | 组7 失守和复灯 全图 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; zoom=map, about 11 s after line 0 was lost |
| `game/shanghai_day_relight_map_a.jpg` | 组7 失守和复灯 全图 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; barricades of line 0 put back by test hook (sim.debug), 1.2 s after |
| `game/shanghai_day_relight_map_b.jpg` | 组7 失守和复灯 全图 | index.html?city=shanghai&time=day&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; same, 7 s after |
| `game/shanghai_night_line_before_map.jpg` | 组7 失守和复灯 全图 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; zoom=map, before the line is lost |
| `game/shanghai_night_line_lost_map.jpg` | 组7 失守和复灯 全图 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; zoom=map, about 11 s after line 0 was lost |
| `game/shanghai_night_relight_map_a.jpg` | 组7 失守和复灯 全图 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; barricades of line 0 put back by test hook (sim.debug), 1.2 s after |
| `game/shanghai_night_relight_map_b.jpg` | 组7 失守和复灯 全图 | index.html?city=shanghai&time=night&tier=high&bots=1&seed=12&t=454.3&slot=24 1920x1080; same, 7 s after |
| `game/tokyo_day_line_before_map.jpg` | 组7 失守和复灯 全图 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; zoom=map, before the line is lost |
| `game/tokyo_day_line_lost_map.jpg` | 组7 失守和复灯 全图 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; zoom=map, about 11 s after line 0 was lost |
| `game/tokyo_day_relight_map_a.jpg` | 组7 失守和复灯 全图 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; barricades of line 0 put back by test hook (sim.debug), 1.2 s after |
| `game/tokyo_day_relight_map_b.jpg` | 组7 失守和复灯 全图 | index.html?city=tokyo&time=day&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; same, 7 s after |
| `game/tokyo_night_line_before_map.jpg` | 组7 失守和复灯 全图 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; zoom=map, before the line is lost |
| `game/tokyo_night_line_lost_map.jpg` | 组7 失守和复灯 全图 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; zoom=map, about 11 s after line 0 was lost |
| `game/tokyo_night_relight_map_a.jpg` | 组7 失守和复灯 全图 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; barricades of line 0 put back by test hook (sim.debug), 1.2 s after |
| `game/tokyo_night_relight_map_b.jpg` | 组7 失守和复灯 全图 | index.html?city=tokyo&time=night&tier=high&bots=1&seed=12&t=489.3&slot=19 1920x1080; same, 7 s after |
| `game/block8_day_battle_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=battle |
| `game/block8_day_battle_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=battle; all DOM but #view hidden |
| `game/block8_day_end_lost_zh_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=871.3&slot=3 1920x1080; played to the end (lost) |
| `game/block8_day_end_lost_zh_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=871.3&slot=3 1920x1080; played to the end (lost); all DOM but #view hidden |
| `game/block8_day_map_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=map |
| `game/block8_day_map_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=map; all DOM but #view hidden |
| `game/block8_day_near_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=near |
| `game/block8_day_near_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=near; all DOM but #view hidden |
| `game/block8_day_start_zh_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&seed=12 1920x1080; start page |
| `game/block8_day_start_zh_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&seed=12 1920x1080; start page; all DOM but #view hidden |
| `game/block8_day_tactical_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=tactical |
| `game/block8_day_tactical_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=day&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=tactical; all DOM but #view hidden |
| `game/block8_night_battle_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=battle |
| `game/block8_night_battle_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=battle; all DOM but #view hidden |
| `game/block8_night_end_lost_zh_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=871.3&slot=3 1920x1080; played to the end (lost) |
| `game/block8_night_end_lost_zh_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=871.3&slot=3 1920x1080; played to the end (lost); all DOM but #view hidden |
| `game/block8_night_map_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=map |
| `game/block8_night_map_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=map; all DOM but #view hidden |
| `game/block8_night_near_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=near |
| `game/block8_night_near_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=near; all DOM but #view hidden |
| `game/block8_night_start_zh_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&seed=12 1920x1080; start page |
| `game/block8_night_start_zh_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&seed=12 1920x1080; start page; all DOM but #view hidden |
| `game/block8_night_tactical_1920x1080.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=tactical |
| `game/block8_night_tactical_1920x1080_noui.jpg` | 组8 第八街区现状 | index.html?city=block8&time=night&tier=high&bots=1&seed=12&t=169.1&slot=0 1920x1080; ran 6 s, war frozen, camera zoom=tactical; all DOM but #view hidden |
| `game/audio_overview_v7.jpg` | 组9 声音总览(部分:不含静音两秒和塔受伤环境声) | 不是新拍的:docs/art/sheets/sound/v7-总览.png(12-29 07:30)缩存为 jpg |

## 门户画面 `portal/`

| 文件 | 清单项 | 怎么拍的 |
|---|---|---|
| `portal/arsenal_longpage_picked_zh_390x844.jpg` | 军械 | portal.html 390x844 go('arsenal'); screens of the scrolling box stitched; button [data-key=set] at 1241-1289 css px on screen 1, page height 1342 css px; red lines mark each 844 px screen |
| `portal/arsenal_longpage_unpicked_zh_390x844.jpg` | 军械 | portal.html 390x844 go('arsenal') pick us; screens of the scrolling box stitched; button [data-key=set] at 1241-1289 css px on screen 1, page height 1342 css px; red lines mark each 844 px screen |
| `portal/arsenal_picked_zh_1133x700.jpg` | 军械 | portal.html 1133x700; go('arsenal'), ls.arsenal=cn (already picked) |
| `portal/arsenal_picked_zh_390x844.jpg` | 军械 | portal.html 390x844; go('arsenal'), ls.arsenal=cn (already picked) |
| `portal/arsenal_unpicked_tab_zh_1133x700.jpg` | 军械 | portal.html 1133x700; go('arsenal'), pick sys=us (not yet picked) |
| `portal/arsenal_unpicked_tab_zh_390x844.jpg` | 军械 | portal.html 390x844; go('arsenal'), pick sys=us (not yet picked) |
| `portal/globe_first_order_card_zh_1920x1080.jpg` | 地球 | portal.html 1920x1080; __portal.order() |
| `portal/globe_first_order_card_zh_390x844.jpg` | 地球 | portal.html 390x844; __portal.order() |
| `portal/globe_first_zh_1920x1080.jpg` | 地球 | portal.html 1920x1080; __portal.go('globe') |
| `portal/globe_first_zh_390x844.jpg` | 地球 | portal.html 390x844; __portal.go('globe') |
| `portal/globe_nowebgl_zh_1920x1080.jpg` | 地球 | portal.html 1920x1080; getContext('webgl') forced to null, go('globe') |
| `portal/globe_nowebgl_zh_390x844.jpg` | 地球 | portal.html 390x844; getContext('webgl') forced to null, go('globe') |
| `portal/globe_shanghai_no_offensive_zh_1920x1080.jpg` | 地球 | portal.html 1920x1080; __portal.setTime(1798477964000); __portal.select('shanghai') |
| `portal/globe_shanghai_no_offensive_zh_390x844.jpg` | 地球 | portal.html 390x844; __portal.setTime(1798477964000); __portal.select('shanghai') |
| `portal/globe_shanghai_offensive_zh_1920x1080.jpg` | 地球 | portal.html 1920x1080; __portal.setTime(1798503164000); __portal.select('shanghai') |
| `portal/globe_shanghai_offensive_zh_390x844.jpg` | 地球 | portal.html 390x844; __portal.setTime(1798503164000); __portal.select('shanghai') |
| `portal/late_failed_zh_1600x900.jpg` | 展示页 | portal.html 1600x900; go('arsenal') with portal-dossier.js failing |
| `portal/late_loading_zh_1600x900.jpg` | 展示页 | portal.html 1600x900; go('arsenal') with portal-dossier.js held back |
| `portal/intro_last_zh_1920x1080.jpg` | 开场 | portal.html 1920x1080; __portal.go('intro') + Escape |
| `portal/intro_last_zh_390x844.jpg` | 开场 | portal.html 390x844; __portal.go('intro') + Escape |
| `portal/intro_line1_zh_1920x1080.jpg` | 开场 | portal.html 1920x1080; __portal.go('intro') |
| `portal/intro_line1_zh_390x844.jpg` | 开场 | portal.html 390x844; __portal.go('intro') |
| `portal/intro_line3_en_1920x1080.jpg` | 开场 | portal.html 1920x1080; lang('en'), go('intro') + Space x2 |
| `portal/intro_line3_en_390x844.jpg` | 开场 | portal.html 390x844; lang('en'), go('intro') + Space x2 |
| `portal/intro_line3_zh_1920x1080.jpg` | 开场 | portal.html 1920x1080; __portal.go('intro') + Space x2 |
| `portal/intro_line3_zh_390x844.jpg` | 开场 | portal.html 390x844; __portal.go('intro') + Space x2 |
| `portal/side_arsenal_zh_844x390.jpg` | 手机横拿 | portal.html 844x390; go('arsenal') |
| `portal/side_foes_brute_zh_844x390.jpg` | 手机横拿 | portal.html 844x390; go('foes'), pick brute |
| `portal/side_globe_shanghai_zh_844x390.jpg` | 手机横拿 | portal.html 844x390; __portal.select('shanghai') |
| `portal/side_globe_zh_844x390.jpg` | 手机横拿 | portal.html 844x390; __portal.go('globe') |
| `portal/archive_ch1_index_en_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.lang('en'); __portal.go('archive') |
| `portal/archive_ch1_index_zh_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.go('archive') |
| `portal/archive_ch1_index_zh_390x844.jpg` | 档案 | portal.html 390x844; __portal.go('archive') |
| `portal/archive_ch5_en_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.lang('en'); __portal.go('archive'); document.getElementById('ch5').scrollIntoView() |
| `portal/archive_ch5_zh_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.go('archive'); document.getElementById('ch5').scrollIntoView() |
| `portal/archive_ch5_zh_390x844.jpg` | 档案 | portal.html 390x844; __portal.go('archive'); document.getElementById('ch5').scrollIntoView() |
| `portal/archive_ch6_en_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.lang('en'); __portal.go('archive'); document.getElementById('ch6').scrollIntoView() |
| `portal/archive_ch6_zh_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.go('archive'); document.getElementById('ch6').scrollIntoView() |
| `portal/archive_ch6_zh_390x844.jpg` | 档案 | portal.html 390x844; __portal.go('archive'); document.getElementById('ch6').scrollIntoView() |
| `portal/archive_sayings_en_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.lang('en'); __portal.go('archive'); document.getElementById('words').scrollIntoView() |
| `portal/archive_sayings_zh_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.go('archive'); document.getElementById('words').scrollIntoView() |
| `portal/archive_sayings_zh_390x844.jpg` | 档案 | portal.html 390x844; __portal.go('archive'); document.getElementById('words').scrollIntoView() |
| `portal/archive_six_cities_en_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.lang('en'); __portal.go('archive'); document.getElementById('six').scrollIntoView() |
| `portal/archive_six_cities_zh_1920x1080.jpg` | 档案 | portal.html 1920x1080; __portal.go('archive'); document.getElementById('six').scrollIntoView() |
| `portal/archive_six_cities_zh_390x844.jpg` | 档案 | portal.html 390x844; __portal.go('archive'); document.getElementById('six').scrollIntoView() |
| `portal/foes_3known_brute_zh_1600x900.jpg` | 档案收录 | portal.html?seen=walker,brute,spitter 1600x900; go('foes'), pick brute (one of 3 on file) |
| `portal/foes_3known_brute_zh_390x844.jpg` | 档案收录 | portal.html?seen=walker,brute,spitter 390x844; go('foes'), pick brute (one of 3 on file) |
| `portal/foes_3known_unfiled_dog_zh_1600x900.jpg` | 档案收录 | portal.html?seen=walker,brute,spitter 1600x900; go('foes'), pick dog (not on file, 3 known) |
| `portal/foes_3known_unfiled_dog_zh_390x844.jpg` | 档案收录 | portal.html?seen=walker,brute,spitter 390x844; go('foes'), pick dog (not on file, 3 known) |
| `portal/foes_brute_zh_1600x900.jpg` | 档案收录 | portal.html 1600x900; go('foes'), pick brute |
| `portal/foes_brute_zh_390x844.jpg` | 档案收录 | portal.html 390x844; go('foes'), pick brute |
| `portal/foes_none_known_zh_1600x900.jpg` | 档案收录 | portal.html?seen=none 1600x900; go('foes'), nothing on file |
| `portal/foes_none_known_zh_390x844.jpg` | 档案收录 | portal.html?seen=none 390x844; go('foes'), nothing on file |
| `portal/foes_spitter_zh_1600x900.jpg` | 档案收录 | portal.html 1600x900; go('foes'), pick spitter |
| `portal/foes_spitter_zh_390x844.jpg` | 档案收录 | portal.html 390x844; go('foes'), pick spitter |
| `portal/login_empty_en_1920x1080.jpg` | 登记 | portal.html 1920x1080; __portal.lang('en'); __portal.go('login') |
| `portal/login_empty_zh_1133x744.jpg` | 登记 | portal.html 1133x744; __portal.go('login') |
| `portal/login_empty_zh_1920x1080.jpg` | 登记 | portal.html 1920x1080; __portal.go('login') |
| `portal/login_empty_zh_390x844.jpg` | 登记 | portal.html 390x844; __portal.go('login') |
| `portal/login_error_en_1920x1080.jpg` | 登记 | portal.html 1920x1080; __portal.lang('en'); __portal.go('login'); document.querySelector('.foot .pick').click() |
| `portal/login_error_zh_1133x744.jpg` | 登记 | portal.html 1133x744; __portal.go('login'); document.querySelector('.foot .pick').click() |
| `portal/login_error_zh_1920x1080.jpg` | 登记 | portal.html 1920x1080; __portal.go('login'); document.querySelector('.foot .pick').click() |
| `portal/login_error_zh_390x844.jpg` | 登记 | portal.html 390x844; __portal.go('login'); document.querySelector('.foot .pick').click() |
| `portal/login_picked_en_1920x1080.jpg` | 登记 | portal.html 1920x1080; __portal.lang('en'); __portal.go('login'); document.querySelector('[data-arsenal=cn] .pick').click() |
| `portal/login_picked_zh_1133x744.jpg` | 登记 | portal.html 1133x744; __portal.go('login'); document.querySelector('[data-arsenal=cn] .pick').click() |
| `portal/login_picked_zh_1920x1080.jpg` | 登记 | portal.html 1920x1080; __portal.go('login'); document.querySelector('[data-arsenal=cn] .pick').click() |
| `portal/login_picked_zh_390x844.jpg` | 登记 | portal.html 390x844; __portal.go('login'); document.querySelector('[data-arsenal=cn] .pick').click() |

## 没拍成或只拍了一部分

| 清单项 | 情况和原因 |
|---|---|
| 对局 3:ART-001 改完后的开始页和结算页 | 测试版里没有这项修改。只拍了改前现状(1133x744 和 1920x1080) |
| 对局 9:声音总览要含静音两秒和塔受伤时的环境声 | 现成的总览图只有单个声音和混战十秒,没有这两段;`tools/audio-check.mjs` 不渲染它们,而且它打包的是当前源码、不是测试版,并会改写 `docs/art/`,所以没跑 |
| 对局 7:复灯 | 电脑对打里没有出现整条线夺回。用测试钩子把失守那条线的关口直接立回去(sim.debug),游戏自己的复灯事件和画面照常走;路障没有经过玩家封堵的过程 |
| 对局 6:落弹圈和战机 | 用测试钩子免费呼叫(support.call),位置取关口外尸群中心附近 |
| 对局 5:攻城兽进场 | 拍到了,但前三个时刻它在墙外没有灯的地方,画面里几乎只看得到名牌;第 4 到 6 个时刻是它走进城里以后 |
| 门户:有一座城熄灯 | 做不出来。演示数据里城市的静默强度不会降到熄灭线(war.js 的 state 要 silence < 1),没有参数或钩子能改 |
| 门户:Safari 带标签栏 | 只按 1133x700 的视口拍(Chromium),不是真的 Safari,没有浏览器的标签栏 |
| 门户:画不出地球 | 用脚本让 getContext('webgl') 返回空来模拟 |
| 门户:展示页「正在调档」「调档失败」 | 用脚本拦住 portal-dossier.js(扣住不给 / 发 error 事件)来模拟 |
| 门户:军械手机整页长图 | 是滚动框一屏一屏拼起来的,红线是每 844 像素一屏 |
