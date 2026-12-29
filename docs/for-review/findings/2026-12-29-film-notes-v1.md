录像和连拍图拍完了。绝大部分动作拍到了，缺的主要是上海的失守光柱和夺回。都在 `E:\last-street\docs\play\draft\film\`，每段录像 1280×720、30 帧，配一张同名 8 格拼图。大多 5 到 6 秒，`line_lost_back` 是 7.5 秒，超了要求。`src/` 和别的工具没改，没提交。

**版本**：拍的是复制到 `.tmp/film/play/` 的那一版（`game.js` 时间 22:40）。`docs/play` 在 23:31 又打过包，之后的美术改动不在录像里。

**文件名**：`nd0_<名字>_<段>_<night|day>[_r2].mp4`，拼图同名 `.jpg`。有 `_r2` 的一律用 `_r2`，原版拍坏了或较差，按规矩保留着。

| 名字 | 段 | 拍到了没有 |
|---|---|---|
| tank、rocket、heli、squad、ifv、jeep | move（夜、昼）、move_near、fire（夜、昼）、fire_near、reload、damaged、down（含重生） | 动作都有。下面三条要注意 |
| walkers | walk、run、pounce、shot、blown（夜、昼） | 拍到；blown 里尸体大多被火球和烟盖住 |
| elites | brute、brute_walk_r2、spitter、spitter_near_r2 | 拍到 |
| dog_pounce_r2、buffalo_charge_r2 | 上海 | 拍到 |
| siege_ram_r2、siege_ram_near_r2 | 上海 | 拍到象撞门 |
| gate_breach、house_collapse、air_jets、air_guns | 夜、昼 | 拍到 |
| flail | launch_r2、salvo（夜、昼） | 拍到 |
| power | dark、relight（第八街区） | 拍到，但变化很弱 |
| line_lost_back_r2 | 上海，额外加的 | **只拍到一部分**：门破、区域变暗；失守光柱和夺回没拍到 |

- 要改用 `_r2` 的单位段：heli 的 move_near、fire、fire_near、reload、damaged（夜），rocket 的 fire（夜、昼）、fire_near、reload。
- heli 的 move、down 和昼间 fire 没重拍，直升机偏在画面上沿，部分被裁。
- tank、ifv、jeep 的开火段（尤其 fire_near）里，目标尸群贴着画面上沿，拼图上只露一点，枪口火光很弱。
- 有些单位段开头约 1 秒有暗褐色小块，是我摆场景清掉的小队，不是游戏毛病。
- `down` 段约 4.3 秒处的画面跳切是我切了镜头。
- 火箭车 76 米远打是我另摆的场景，因为它 60 米内不开火。

**看到的毛病**
- 巨汉走路时四肢几乎不动，像整个模型在滑。
- 普通丧尸在正常距离下肢体动作很小，走和跑不好分；跑的会在画面下方灯柱旁挤成黑团。
- 穿模：丧尸扑人时和四个步兵叠在一起；犬互相叠、也叠进小队；水牛叠进坦克和小队。
- 换弹：越野车、步兵车、火箭车、坦克机枪在对局距离看不出动作，只是停火。步兵换弹看得出，但掉下的弹匣像一根小棍立在旁边。
- 火箭车转弯时发射箱仍朝原方向（瞄向是我脚本固定的），车身转开后像折成两截的 L 形。
- 载具被毁约 3 秒后残骸突然消失，只剩小火再没了；重生是小队直接出现在灯塔处，没看到过渡；步兵倒地的人在重生时消失。
- 单位离开后，黑色折线（看着像架空电缆）在约 4.1 秒突然冒出来。
- 直升机开火几乎看不到曳光和火光。
- 血是大片实心红面。爆炸火球盖满整条街。
- 楼塌后大楼板像立着的平纸片。
- 象耳是两片纯橙色菱形板，背上一个黑盒；附近没有己方单位时，大门楼把象整个挡住。
- 舰炮的落点圈是看得出直边的粗黄多边形，弹道是很长很直的白线；战机是粗黄线；连枷是一堆叠着的细黄圈，然后一个大火球。
- 喷吐者绿光很抢眼，手臂动作小。
- 断电只是窗灯灭、稍微变暗；复电有一圈大波纹，但片段内那块楼的窗灯没亮回来。

**没拍到**
- 上海的失守光柱和夺回来电。重拍把单位放近了，仍没看到光柱，7.5 秒内也没复电。第八街区只有一道防线，没有这个事件，所以用区域断电、复电代替。
- 重生只有「出现在灯塔」这一下。

**重拍命令**：`node tools/heavy.mjs node tools/film.mjs <名字> [段,段]`。
- 名字：tank rocket heli squad ifv jeep walkers elites dog buffalo siege gate house air flail power line。
- 改完单位后加环境变量 `TAG=nd1`，方便前后对比；`KEEP=1` 表示沿用已复制的页面，不重新复制。
- 脚本在 `E:\last-street\tools\film.mjs`。

**制作记录**：最初直接用游戏镜头跟单位拍。结果直升机飞得高、镜头偏向瞄准点，机身出了画；象被门楼整个挡住。后来给直升机加了固定偏移，并在门内放一队人让门楼切开。最能说明变化的两组图：
- `nd0_heli_fire_near_night.jpg` 对 `nd0_heli_fire_near_night_r2.jpg`
- `nd0_siege_ram_night.jpg` 对 `nd0_siege_ram_near_night_r2.jpg`

**留给主会话**：
- `docs/CHANGELOG.md` 记录没写（不在我能改的文件里），`tools/film.mjs` 待提交。
- `node tools/keep-making.mjs` 没跑。
- 没跑项目测试，因为 `src/` 没动；拼图逐张或用汇总图看过，录像只抽查了一个的参数。
- 这次没有新增要用户定的事。
