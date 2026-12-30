# 驮马（吉普）· 美洲型 · 主页精细版（C-264）。白模是用户点过头的 types_us_v3.py 的 mule_us()（图 types-us-v3-sheet.jpg 最下一行）：主尺寸、大形照它；这里把实心块换成厚板、缝、漆、灯和少量小件。
# 标杆是铁砧 v5（anvil-v5-compare-v3.jpg 右列）；规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 2.4 节（美洲型旧写法和白模冲突时听白模）。尺寸就是游戏里的米。x 右、y 上、z 朝前。
# 它是吉普：没有履带、裙板、炮塔；武器站的矮围圈直径 1.2。没有型号名、厂标、国徽、旗帜；条和编号一律白色。
#
# 白模唯一改了大形的地方是轮拱（白模里是四条 0.16 厚的折板，单薄）：
#   每侧是一整块 0.44 厚的侧框 frame()：前拱、门槛、后拱是同一块板切出来的，不是四只贴上去的挡泥板；拱顶 0.22 到 0.26 厚，两头的腿 0.26 厚，车门嵌在两拱中间。
#   外侧面收到 1.34，和车门齐平；轮胎伸出 0.13、轮毂到 1.50：侧面看是整只轮子，俯视也看得见四只轮子凸在外面。全宽还是 3.0。
# 漆：沙黄（用户 12-30 选定），色值在 livery.py：代码里的 green 是沙黄亮的一档（车身、引擎盖、车斗），greenDark 是暗的一档（座舱、武器站、车门；车门压暗是为了白车号看得清，C-276）；格栅、保险杠、轮子是深灰黑。
# 和亚洲型拉开（白模缩到 64 像素时两型分不开），用底色、大块的明暗和条的位置：
#   1. 沙黄对军绿（更亮、偏暖）；腰线以上的整只座舱和武器站再暗一档，俯视是「亮、暗、亮」三段，亚洲型整车一种绿。
#   2. 白斜条在车斗（中线过 (0, -2.05)），引擎盖上是车号；亚洲型反过来，斜条在引擎盖、车号在车顶。
#   3. 四只黑轮子凸在车身外面；亚洲型的轮胎和轮拱齐平。
# 美洲型共用的件（扶手 rail、扣 latch）从 herd_us.py import。白模：环境变量 CLAY=1。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Vector                                                     # noqa: E402

from herd_us import latch, rail                                                  # noqa: E402
from livery import coat                                                          # noqa: E402

META = {'scale': 1.0, 'like': 'unit.mule.us', 'fine': {'dust': (.28, .62)}}
S = (-1, 1)
NO = '547'
R, TYRE, HUB = .6, .56, 1.5                                                      # 轮半径、胎宽、轮毂最外沿
AX = (1.8, -1.7)
X0, X1 = .9, 1.34                                                                # 侧框的里外两面
BELT, ROOF = 1.55, 2.08
SLASH = (0, -2.05)
RING = (0, ROOF, -.15)


def hood(x, z, lift=0.0):
    """引擎盖的面，同白模：中间一道平的鼓包（半宽 0.5 收到 0.42），两边往外落。"""
    t = (z - 1.05) / 1.57
    c, e = .5 - .08 * t, 1.1 - .12 * t
    y = 1.66 - .24 * t
    return Vector((x, y - (0 if abs(x) <= c else (abs(x) - c) / (e - c) * .06) + lift, z))


def frame(k, s):
    """一侧的整块厚板：前拱、门槛、后拱连成一体，轮子的位置是切出来的缺口。"""
    a, b = AX
    out = [(2.72, .84), (2.72, 1.12), (2.24, 1.475), (.99, 1.56), (.99, .8), (-.9, .8), (-.9, 1.5), (-2.14, 1.5), (-2.62, 1.14), (-2.62, .84)]
    cut = lambda c: [(c - .66, .9), (c - .3, 1.265), (c + .3, 1.265), (c + .66, .9)]
    pts = out + [(b - .66, .84)] + cut(b) + [(b + .66, .58), (a - .66, .58)] + cut(a) + [(a + .66, .84)]
    k.prism([(s * X0, y, z) for z, y in pts], (s * (X1 - X0), 0, 0), 'green', .06, 'frame')
    for c in AX:                                                                 # 轮井：缺口里面是暗的
        k.prism([(s * .7, y, z) for z, y in [(c - .66, .5)] + cut(c) + [(c + .66, .5)]], (s * .16, 0, 0), 'pitch', 0, 'well')
    k.bolts([(s * (X1 + .002), y, z) for z, y in ((2.6, 1.0), (1.08, .7), (1.08, 1.44), (-.98, .7), (-.98, 1.4), (-2.5, .96))], (s, 0, 0), .044, .032)
    # 拱顶一条防滑的深色踏面，顺着坡；俯视时是拱和引擎盖的分界
    k.plate([(s * 1.12, 1.552, 1.12), (s * 1.3, 1.552, 1.12), (s * 1.3, 1.484, 2.2), (s * 1.12, 1.484, 2.2)], (0, -.03, 0), 'greenDark', .01, name='tread')
    k.lamps((s * 1.13, .98, 2.735), aim=(s * .04, -.2, 1))


def window(k, q, out, w=.09, t=.085):
    """外挂的厚窗：四条厚框围一块凹进去的玻璃。q 是框的四个外角，out 朝外。"""
    q, n = [Vector(p) for p in q], Vector(out).normalized()
    inn = []
    for i in range(4):
        u, v = (q[i - 1] - q[i]).normalized(), (q[(i + 1) % 4] - q[i]).normalized()
        inn.append(q[i] + (u + v) * (w / u.cross(v).length))
    for i in range(4):
        j = (i + 1) % 4
        k.prism([p - n * .03 for p in (q[i], q[j], inn[j], inn[i])], n * (t + .03), 'greenDark', .018, 'window.frame')
    k.prism([p - n * .02 for p in inn], n * .045, 'glass', 0, 'glass')


def body(k):
    k.part('hull')
    # V 形车底和芯，都是深一档的；外面包厚板
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((.9, 1.25, -2.7), (.9, 1.25, 2.58), (.9, .74, 2.5), (.9, .74, -2.6), (.05, .48, 2.2), (.05, .48, -2.3))], 'greyDark', .03, 'belly')
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((1.04, .66, -.88), (1.04, .66, .98), (1.2, 1.0, -.92), (1.2, 1.0, 1.0), (1.2, BELT, -.92), (1.2, BELT, 1.0), (.96, 1.97, -.8), (.96, 1.97, .4))], 'greenDark', 0, 'cab.core')
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((1.04, 1.2, 1.0), (1.04, 1.5, 1.0), (.92, 1.2, 2.56), (.92, 1.3, 2.56))], 'greenDark', 0, 'hood.core')
    for s in S:
        frame(k, s)
    # 引擎盖：三块 0.14 厚的板，中间一道鼓包；前沿露出板厚，压在格栅上
    top = k.plate([hood(-.42, 2.66), hood(.42, 2.66), hood(.5, 1.07), hood(-.5, 1.07)], (0, -.15, 0), 'green', .04, name='hood')
    n = top[0].n
    for s in S:
        k.plate([hood(s * .44, 2.64, -.012), hood(s * .97, 2.64), hood(s * 1.09, 1.07), hood(s * .52, 1.07, -.012)], (0, -.14, 0), 'green', .04, name='hood.side')
        k.bolts([hood(s * x, z, .004) for x, z in ((.38, 2.5), (.44, 1.2))], n, .04, .03)
        k.bolts([hood(s * .9, 2.52, .004)], n, .04, .03)
        k.box(hood(s * .3, 2.6, .012), (.16, .05, .12), 'greyDark', .01, 0, .15, 'hood.latch')
    k.number(top, NO, hood(0, 1.83), (-1, 0, 0), (0, -.15, 1), .46)
    k.grille(hood(-.3, 1.2, .012), (1, 0, 0), (0, -.152, 1), (.6, .2), n, 3, 'greyDark')
    # 车头：一圈厚框，中间一道竖梁，两口装甲百叶；不做成一张脸：灯在两边轮拱的腿上
    k.box((0, 1.27, 2.68), (1.84, .13, .16), 'greyDark', .02, name='grille.top')
    k.box((0, .77, 2.66), (1.84, .1, .14), 'greyDark', .02, name='grille.sill')
    k.box((0, 1.0, 2.69), (.24, .42, .15), 'greyDark', .02, name='grille.bar')
    for s in S:
        k.box((s * .85, 1.0, 2.68), (.14, .42, .14), 'greyDark', .02, name='grille.side')
        k.box((s * .45, 1.0, 2.6), (.68, .42, .04), 'pitch', 0, name='grille.back')
        for i in range(3):
            y = .88 + i * .12
            k.wedge([(s * x, y + dy, z) for x in (.12, .79) for dy, z in ((-.045, 2.735), (-.005, 2.745), (.055, 2.64), (.015, 2.63))], 'greyDark', .012, 'louvre')
    # 保险杠：整梁，中间平、两头往后收；上面两只拖耳
    k.ram(-1.46, 1.46, .46, .82, 2.95, .3, 4, 0, .14, 1.9, body=2.68)
    for s in S:
        for q in (-.06, .06):
            k.box((s * .62 + q, .87, 2.82), (.045, .14, .15), 'gun', .01, name='tow.ear')
        k.lathe((s * .62 - .1, .885, 2.83), (1, 0, 0), [(.026, 0), (.026, .2)], 'steel', 12, name='tow.pin')
        # 车门：两扇 0.15 厚的外挂板，嵌在侧框里；门把手、合页；车号喷在后门
        doors = [k.plate([(s * 1.35, y, z) for y, z in ((.83, a), (.83, b), (1.52, b), (1.52, a))], (-s * .15, 0, 0), 'greenDark', .045, name='door') for a, b in ((-.88, .03), (.07, .97))]
        k.number(doors[0], NO, (s * 1.35, 1.17, -.425), (0, 0, -s), (0, 1, 0), .42)
        k.box((s * 1.34, 1.33, .24), (.03, .13, .24), 'pitch', 0, name='grip.well')
        k.pipe([(s * 1.33, 1.345, .15), (s * 1.375, 1.345, .15), (s * 1.375, 1.345, .33), (s * 1.33, 1.345, .33)], .017, 'steel', .02, 8, 'door.grip')
        for y in (.98, 1.38):
            k.box((s * 1.35, y, .9), (.04, .11, .13), 'gun', .01, name='door.hinge')
        k.box((s * 1.34, .5, .52), (.24, .07, .78), 'gun', .012, name='step')
        for z in (.24, .8):
            k.box((s * 1.24, .56, z), (.16, .1, .07), 'gun', .008, name='step.arm')
        k.box((s * 1.12, .62, 0), (.36, .1, 1.95), 'greyDark', .02, name='sill')
    # 右前翼子板上的进气箱
    k.wedge([(x, y, z) for x in (-1.32, -1.08) for y, z in ((1.44, .98), (1.44, 1.5), (1.6, 1.5), (1.82, 1.2), (1.82, .98))], 'greenDark', .03, 'intake')
    d = Vector((0, .3, .22)).normalized()
    k.grille((-1.28, 1.775, 1.276), (1, 0, 0), (0, -.22, .3), (.16, .2), d, 3, 'greyDark')


def cab(k):
    """座舱：腰线以上整只是暗的一档。风挡和侧窗是外挂的厚窗，顶甲一整块 0.13 厚的板，板边压在窗上沿。"""
    f = lambda t, x: Vector((x, BELT + .53 * t, 1.05 - .55 * t))
    g = lambda s, t, z: Vector((s * (1.28 - .22 * t), BELT + .53 * t, z))
    fn, L = Vector((0, .55, .53)).normalized(), .8
    # 上半截的外壳：前面一整块斜板，两侧各一整块，后面一块，板厚 0.1
    k.wedge([p for s in S for t in (0, L) for x in (1.24 - .2 * t,) for p in (f(t, s * x), f(t, s * x) - fn * .1)], 'greenDark', .03, 'cab.front')
    for s in S:
        n = Vector((s * .53, .22, 0)).normalized()
        q = [g(s, 0, -.94), g(s, 0, 1.03), g(s, L, .63), g(s, L, -.86)]
        k.wedge(q + [p - n * .1 for p in q], 'greenDark', .03, 'cab.side')
        window(k, [f(.1, s * .05), f(.1, s * 1.14), f(.74, s * 1.0), f(.74, s * .05)], fn)
        window(k, [g(s, .1, .8), g(s, .1, .07), g(s, .74, .07), g(s, .74, .47)], n)
        window(k, [g(s, .1, .01), g(s, .1, -.8), g(s, .74, -.75), g(s, .74, .01)], n)
    k.wedge([(s * x, y, z) for s in S for x, y, zz in ((1.24, 1.5, (-.95, -.8)), (1.05, 1.99, (-.87, -.75))) for z in zz], 'greenDark', .03, 'cab.back')
    k.plate([(-.86, ROOF, .62), (.86, ROOF, .62), (1.13, ROOF, .38), (1.13, ROOF, -.9), (-1.13, ROOF, -.9), (-1.13, ROOF, .38)], (0, -.13, 0), 'greenDark', .045, name='roof')
    k.bolts([(s * 1.03, ROOF + .003, z) for s in S for z in (.32, -.8)], (0, 1, 0), .04, .03)
    rail(k, (.99, ROOF, .22), (.99, ROOF, -.4), (0, .11, 0), .02)
    k.beacon((.9, ROOF, -.72), .56)


def bed(k):
    """车斗：两面 0.22 厚的墙、一整块尾板，里面两只弹药箱露出斗沿；白斜条从尾板刷过箱盖到前面的盖板。"""
    k.box((0, 1.38, -1.86), (2.1, .14, 1.8), 'greyDark', 0, name='bed.floor')
    cover = k.plate([(-1.03, 1.77, -1.0), (1.03, 1.77, -1.0), (1.03, 1.77, -1.69), (-1.03, 1.77, -1.69)], (0, -.12, 0), 'green', .03, [((0, 1.77, -.9), (0, 1.77, -1.8))], .03, name='bed.cover')
    k.slash(cover, SLASH, .6)
    for s in S:
        k.wedge([(s * x, y, z) for x, y in ((1.05, 1.42), (1.05, 1.78), (1.22, 1.78), (1.27, 1.73), (1.27, 1.42)) for z in (-2.74, -.97)], 'green', .04, 'bed.wall')
        k.prism([(s * .88, y, z) for z, y in ((-2.0, 1.46), (-2.78, 1.46), (-2.74, .9), (-2.5, .9))], (s * .34, 0, 0), 'greenDark', .03, 'tail.block')      # 斗墙下面填实，后拱和尾板之间不留空
        for z in (-1.35, -2.3):                                                  # 系固环
            k.pipe([(s * 1.265, 1.64, z - .07), (s * 1.31, 1.6, z - .05), (s * 1.31, 1.6, z + .05), (s * 1.265, 1.64, z + .07)], .015, 'steel', .02, 8, 'tie')
    gate = k.plate([(1.27, 1.78, -2.88), (-1.27, 1.78, -2.88), (-1.27, 1.0, -2.8), (1.27, 1.0, -2.8)], (0, 0, .13), 'green', .04, [((s * .78, 1.8, -2.88), (s * .78, .98, -2.8)) for s in S], .03, name='gate')
    k.number(gate, NO, (0, 1.42, -2.84), (-1, 0, 0), (0, 1, 0), .42)
    for s in S:
        latch(k, (s * 1.265, 1.6, -2.8), s)
        k.box((s * 1.02, 1.14, -2.83), (.24, .09, .04), 'amber', .008, name='tail')
        k.box((s * .7, .75, -2.68), (.2, .2, .2), 'gun', .02, name='bumper.arm')
    k.box((0, .735, -2.81), (2.84, .37, .14), 'iron', .04, name='bumper.rear')
    k.lathe((1.16, 1.78, -2.55), (0, 1, 0), [(.055, 0), (.055, .06), (.03, .08), (.03, .2), (.012, .24), (.007, 1.35), (0, 1.35)], 'gun', 12, name='antenna')
    for s in S:
        crate(k, 'crate' + ('0' if s < 0 else '1'), s * .512)


def crate(k, name, x, y=1.45, z=-2.21, w=.98, h=.47, l=.94):
    """弹药箱：暗一档的箱身、亮一档的厚盖、两道箍；箱盖上是白斜条的一截。"""
    k.part(name, (x, y, z), 'hull')
    k.box((x, y + h / 2 - .05, z), (w - .06, h - .1, l - .06), 'greenDark', .03, name='crate')
    lid = k.plate([(x - w / 2, y + h, z + l / 2), (x + w / 2, y + h, z + l / 2), (x + w / 2, y + h, z - l / 2), (x - w / 2, y + h, z - l / 2)], (0, -.13, 0), 'green', .035, name='crate.lid')
    k.slash(lid, SLASH, .6)
    for q in S:
        k.box((x + q * (w / 2 - .12), y + h / 2 - .01, z), (.05, h + .04, l + .02), 'gun', .012, name='crate.strap')
    k.part('hull')


def station(k):
    """武器站：八边矮围圈（对角 1.2），三面折板护盾从圈里起，一挺机枪。顶高 2.68，同白模。"""
    k.part('turret', RING, 'hull')
    cx, y0, cz = RING
    p = lambda i, r, y: (cx + math.sin(math.radians(22.5 + 45 * i)) * r, y, cz + math.cos(math.radians(22.5 + 45 * i)) * r)
    for i in range(8):
        a, b = Vector(p(i, 1, 0)), Vector(p(i + 1, 1, 0))
        g = .012 / (a - b).length
        ring = lambda r, y: [Vector(p(i, r, y)).lerp(Vector(p(i + 1, r, y)), t) for t in (g, 1 - g)]
        k.wedge(ring(.6, y0 - .01) + ring(.54, y0 + .3) + ring(.42, y0 + .3) + ring(.42, y0 - .01), 'greenDark', .025, 'tub')
    k.lathe((cx, y0, cz), (0, 1, 0), [(.44, .02), (0, .02)], 'pitch', 24, name='tub.floor')
    k.lathe((cx, y0, cz), (0, 1, 0), [(.2, 0), (.15, .27), (0, .27)], 'gun', 24, name='pedestal')
    for s in S:                                                                  # 护盾：正面左右两块、两侧各一块，0.11 厚
        k.wedge([(s * x, y, z - d) for x in (.12, .49) for y, z in ((2.39, .37), (2.68, .32)) for d in (0, .11)], 'greenDark', .025, 'shield')
        k.wedge([(s * (x - d), y, z) for d in (0, .1) for x, y, z in ((.57, 2.39, .3), (.57, 2.67, .26), (.63, 2.39, -.3), (.63, 2.6, -.3))], 'greenDark', .025, 'shield.wing')
        k.bolts([(s * .43, 2.61, .334), (s * .43, 2.46, .361)], (0, .17, 1), .036, .026)
    k.part('gun', (0, 2.46, .3), 'turret')
    k.box((0, 2.5, .33), (.2, .28, .2), 'greyDark', .025, name='mantlet')
    k.box((0, 2.465, .02), (.18, .18, .62), 'gun', .02, name='receiver')
    k.box((.25, 2.42, .06), (.26, .24, .38), 'greenDark', .025, name='ammo')
    k.lathe((0, 2.46, .42), (0, 0, 1), [(.062, 0), (.062, .42), (.042, .46), (0, .46)], 'greyDark', 24, name='jacket')
    k.lathe((0, 2.46, .42), (0, 0, 1), [(.027, .42), (.027, 1.03), (.04, 1.04), (.04, 1.18), (.02, 1.182)], 'gun', 20, name='barrel', open_=True)
    k.part('hull')


def wheels(k):
    up = R + .02                                                                 # 花纹高出胎面 2 厘米，刚好踩地
    for i, z in enumerate(AX):
        k.part('hull')
        k.lathe((-1.0, up, z), (1, 0, 0), [(.13, 0), (.13, 2.0)], 'gun', 16, name='axle')
        for s in S:
            k.part(f'wheel{i}' + ('L' if s < 0 else 'R'), (s * (HUB - .03 - TYRE / 2), up, z), 'hull')
            k.wheel((s * (HUB - .03), up, z), s, R, TYRE, 'greyDark', lugs=30, shoulder=True)


def build(k):
    coat(k, 'us')
    k.part('hull')
    body(k)
    cab(k)
    bed(k)
    station(k)
    wheels(k)
    if os.environ.get('CLAY'):
        k.clay()
