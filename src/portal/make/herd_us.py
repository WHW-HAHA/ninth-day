# 牧犬（步兵车）· 美洲型 · 主页精细版（C-260）。白模是用户点过头的 types_us_v3.py 的 herd_us()（图 types-us-v3-sheet.jpg 第二行）：主尺寸、大形、部件名照它，外沿一个数不改；这里只把实心块换成厚板、缝、漆、灯和少量小件。
# 标杆是铁砧 v5（anvil-v5-compare-v3.jpg 右列）；规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 1.2 节、2.3 节。尺寸就是游戏里的米。x 右、y 上、z 朝前；行车方向的右侧是负 x。
# 一眼是这一家：高箱子、钝车头（没有铲，两条履带从车头两角伸出来）、侧面上下两排一格一格的厚装甲块、车尾两只伸出去的储物箱夹着跳板。
# 没有型号名、厂标、国徽、旗帜；条和编号一律白色。
#
# 和亚洲型拉开（白模缩到 64 像素、俯 55 度时最弱的一辆），主尺寸不动，只用上色：
#   1. 底色：沙黄（用户 12-30 选定），色值只在 livery.py。
#   2. 白斜条刷在车尾盖板上（中线过 (0, -2.3)，和游戏里现在的位置一样），亚洲型的在首上板；盖板、灯箱、尾箱是暗一档的底色。
#   3. 首上板右半是一整块深色百叶（动力舱）。
# 漆：主色写 green、暗块写 greenDark，coat(k, 'us') 换成沙黄的两档；下排侧裙整排用暗的一档（C-276：沙黄侧面整片发平，白车号也不够跳）；炮盾、瞄准镜、百叶是深灰黑，履带和轮子不变。第一稿是军绿车体加深灰炮塔，留底在 .tmp/c260/green/。
# 文件前半是美洲型几辆车共用的件（slope、slab、scope、shackle、rail、latch），rain_us.py、mule_us.py 直接 import。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Matrix, Vector                                             # noqa: E402

import kit as K                                                                  # noqa: E402
from livery import coat                                                          # noqa: E402  三个联邦的底色只写在那里

META = {'scale': 1.0, 'like': 'unit.herd.us', 'fine': {'dust': (.3, .66)}}
S = (-1, 1)
NO = '538'


# ---------- 美洲型共用 ----------
def slope(at, a=0.0):
    """斜板上的局部坐标：x 右、y 垂直板面朝外、z 顺着板往前下。返回把 (x, y, z) 换成整车坐标的函数；a 是坡度（弧度）。"""
    m = Matrix.Translation(at) @ Matrix.Rotation(a, 4, 'X')
    return lambda x, y, z: m @ Vector((x, y, z))


def slab(k, f, x, y, z, mat='green', bev=.02, name='slab', cut=0):
    """局部坐标里的一个方块，x、y、z 各给 (小, 大)；cut：朝外那一面的四边切掉一道 45 度的角（看得见板厚）。返回朝外那一面的 Panel，交给 slash / number。"""
    top = [f(q + (cut if i == 0 else -cut), y[1], w + (cut if j == 0 else -cut)) for i, q in enumerate(x) for j, w in enumerate(z)]
    pts = [f(q, y[0], w) for q in x for w in z] + top + ([f(q, y[1] - cut, w) for q in x for w in z] if cut else [])
    k.wedge(pts, mat, bev, name)
    e = cut + .012
    n = f(0, 1, 0) - f(0, 0, 0)
    return K.Panel([f(q, y[1], w) for q, w in ((x[0] + e, z[0] + e), (x[1] - e, z[0] + e), (x[1] - e, z[1] - e), (x[0] + e, z[1] - e))], n)


def scope(k, f, x, w=.2, z=0.0):
    """一只潜望镜：f 是 slope() 给的局部坐标，朝 +z。"""
    slab(k, f, (x - w / 2, x + w / 2), (-.01, .12), (z - .07, z + .05), 'greenDark', .015, 'periscope')
    slab(k, f, (x - w / 2 + .025, x + w / 2 - .025), (.035, .098), (z + .045, z + .058), 'glass', 0, 'periscope.glass')


def shackle(k, at, s=1.0):
    """拖车环：两片耳板夹一只粗环，朝 +z。"""
    x, y, z = at
    for q in S:
        k.box((x + q * .075 * s, y, z + .05 * s), (.045 * s, .16 * s, .14 * s), 'gun', .008, name='tow.ear')
    c = [(-.04, 0, .08), (-.08, -.13, .11), (-.04, -.21, .12), (.04, -.21, .12), (.08, -.13, .11), (.04, 0, .08)]
    k.pipe([(x + a * s, y + b * s, z + d * s) for a, b, d in c], .026 * s, 'steel', .05 * s, 10, 'tow.ring')


def rail(k, a, b, up, r=.02):
    """一根扶手：两头弯下去接在板上。"""
    a, b, up = Vector(a), Vector(b), Vector(up)
    k.pipe([a, a + up, b + up, b], r, 'steel', .05, 8, 'rail')


def latch(k, at, s):
    """箱盖上的扣：侧面（x 朝 s）的一只小方扣。"""
    x, y, z = at
    k.box((x + s * .012, y, z), (.03, .13, .09), 'gun', .006, name='latch')


def row(z0, z1, n, gap=.04):
    """从 z0（车尾）到 z1（车头）等分 n 块，中间留缝。同白模的 panels()。"""
    step = (z1 - z0) / n
    return [(z0 + i * step + gap / 2, z0 + (i + 1) * step - gap / 2) for i in range(n)]


# ---------- 车体 ----------
RUN = [(2.9, .68, .36, True), (-3.1, .56, .38, True)] + [(2.0 - i * .84, .50, .38) for i in range(6)]          # 同白模 RUN_B：主动轮在前、抬高
TX, TW = 1.36, .88
DECK, SL = 1.85, .53 / 1.22                                                      # 甲板高；首上板从 z 2.0 起每米落 0.434
A = math.atan(SL)
UP = Vector((0, math.cos(A), math.sin(A)))
on = lambda x, z, lift=0.0: Vector((x, DECK - SL * (z - 2.0), z)) + UP * lift
SKIRT, TILE = row(-3.55, 3.0, 6), row(-3.55, 2.9, 5)
SLASH = (0, -2.3)                                                                # 白斜条中线过的一点：车尾盖板正中，同游戏现在的位置


def hull(k):
    k.part('hull')
    k.prism([(-.9, y, z) for z, y in ((-3.38, 1.2), (-3.3, .46), (2.42, .46), (3.2, .93), (3.2, 1.2))], (1.8, 0, 0), 'greenDark', .03, 'tub')
    # 深一档的芯，外面包厚板；外沿就是白模的外沿
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((1.78, 1.2, -3.3), (1.78, 1.66, -3.3), (1.62, 1.75, -3.3), (1.62, 1.75, 1.95), (1.78, 1.64, 2.1), (1.845, 1.27, 3.09), (1.78, 1.2, 2.85), (1.845, 1.02, 3.13))], 'greenDark', 0, 'core')
    # 首上板：左半（驾驶员）是底色的整板，右半是动力舱的深色百叶；中间一道缝
    k.plate([on(-1.72, 2.02), on(1.72, 2.02), on(1.86, 2.26), on(1.86, 3.2), on(-1.86, 3.2), on(-1.86, 2.26)], tuple(-UP * .15), 'green', .035, [(on(0, 2.0), on(0, 3.3))], .03, name='glacis')
    k.bolts([on(s * x, z, .003) for s in S for x, z in ((1.6, 2.14), (.14, 3.08), (.14, 2.14))], UP, .04, .03)
    for x0 in (-1.5, -.82):
        k.grille(on(x0, 2.2, .012), (1, 0, 0), (0, -math.sin(A), math.cos(A)), (.6, .9), UP, 7, 'greyDark')
    f = slope(on(.8, 2.55), A)
    slab(k, f, (-.42, .42), (-.02, .1), (-.42, .3), 'green', .02, 'hatch.driver', .035)
    for x, w in ((-.26, .22), (0, .24), (.26, .22)):
        scope(k, f, x, w, .42)
    for x in (-.24, .24):
        slab(k, f, (x - .07, x + .07), (0, .12), (-.5, -.4), 'gun', .012, 'hatch.hinge')
    k.pipe([f(-.12, .1, .12), f(-.12, .16, .12), f(.12, .16, .12), f(.12, .1, .12)], .015, 'steel', .03, 8, 'handle')
    # 车头：近乎直立的一整块前板，0.2 厚，端头露在两角；下面一块往后收的首下板，两只拖车环
    fr = Vector((0, .08, .32)).normalized()
    k.plate([(-1.86, 1.315, 3.225), (1.86, 1.315, 3.225), (1.86, .98, 3.305), (-1.86, .98, 3.305)], tuple(-fr * .2), 'green', .04, [((s * .92, 1.4, 3.2), (s * .92, .9, 3.33)) for s in S], .03, name='nose')
    k.bolts([Vector((s * x, y, 3.225 + (1.315 - y) * .24)) + fr * .003 for s in S for x in (1.02, 1.76) for y in (1.06, 1.25)], fr, .04, .03)
    lo = Vector((0, -.8, .46)).normalized()
    k.plate([(-.88, .92, 3.29), (.88, .92, 3.29), (.88, .42, 2.44), (-.88, .42, 2.44)], tuple(-lo * .14), 'greenDark', .03, name='nose.low')
    for s in S:
        shackle(k, (s * .62, .84, 3.2), 1.05)
        # 前灯：车头两角各一只厚灯箱，灯埋在里面，上面一道短檐
        k.wedge([(s * x, y, z) for x, a in ((1.24, 0), (1.8, 0)) for y, z in ((1.32, 2.96), (1.32, 3.25), (1.5, 2.9), (1.5, 3.25))], 'greenDark', .025, 'lamp.box')
        k.box((s * 1.52, 1.515, 3.12), (.58, .035, .4), 'greenDark', .01, name='lamp.brow')
        k.lamps((s * 1.52, 1.41, 3.262), aim=(s * .04, -.2, 1))
    # 甲板和两边的切角板；车尾盖板单独一层
    deck = k.plate([(-1.7, DECK, 1.98), (1.7, DECK, 1.98), (1.7, DECK, -3.38), (-1.7, DECK, -3.38)], (0, -.13, 0), 'green', .035, [((-2, DECK, -1.34), (2, DECK, -1.34))], .03, name='deck')
    for s in S:
        c = k.plate([(s * 1.72, DECK - .005, 1.98), (s * 1.72, DECK - .005, -3.38), (s * 1.86, 1.72, -3.38), (s * 1.86, 1.72, 2.2)], (-s * .1, -.1, 0), 'green', .02, [((s * 1.6, 2.0, z), (s * 1.9, 1.6, z)) for z in (-1.34,)], .03, name='cham')
        deck += c
        lid = slab(k, slope((0, DECK, 0)), tuple(sorted((s * .05, s * 1.25))), (0, .12), (-3.2, -1.45), 'greenDark', .025, 'roof.lid', .04)
        deck.append(lid)
        for z in (-1.8, -2.85):
            k.box((s * 1.31, DECK + .05, z), (.16, .1, .26), 'gun', .012, name='lid.hinge')
        rail(k, (s * .18, DECK + .12, -1.62), (s * .18, DECK + .12, -1.92), (0, .08, 0), .018)
    k.slash(deck, SLASH, .74)
    # 侧面：下面一排六块侧裙（0.25 厚），上面一排五块附加装甲（0.19 厚），同白模的分格；每块下沿或上沿切一道角，块和块之间是看得见底的缝
    for s in S:
        k.box((s * 1.8, 1.215, -.28), (.1, .1, 6.3), 'pitch', 0, name='seam')
        for i, (a, b) in enumerate(SKIRT):
            prof = [(1.8, .52), (1.99, .52), (2.05, .6), (2.05, 1.2), (1.8, 1.2)]
            if i == 5:                                                           # 头一块前下角切掉，露出抬高的主动轮；末一块切后下角
                pts = [(s * x, y, a) for x, y in prof] + [(s * x, max(y, .82), b) for x, y in prof] + [(s * x, y, b - .3) for x, y in prof]
            elif i == 0:
                pts = [(s * x, y, b) for x, y in prof] + [(s * x, max(y, .74), a) for x, y in prof] + [(s * x, y, a + .22) for x, y in prof]
            else:
                pts = [(s * x, y, z) for x, y in prof for z in (a, b)]
            k.wedge(pts, 'greenDark', .04, 'skirt')
            if i != 3 and not k.flat:                                            # 喷车号的那一块不放螺栓；导出 glb 时侧裙的都省掉
                k.bolts([(s * 2.052, 1.1, z) for z in (a + .11, b - .11)], (s, 0, 0), .044, .016)
        for a, b in TILE:
            k.wedge([(s * x, y, z) for x, y in ((1.86, 1.23), (2.05, 1.23), (2.05, 1.61), (1.97, 1.7), (1.86, 1.7)) for z in (a, b)], TILES, .04, 'tile')
            for z in (a + .3, b - .3):                                           # 吊耳：整块吊着换的
                k.box((s * 1.915, 1.715, z), (.05, .05, .1), 'gun', 0, name='eye')
        a, b = SKIRT[3]
        k.number([K.Panel([Vector((s * 2.05, y, z)) for y, z in ((.61, a + .02), (.61, b - .02), (1.19, b - .02), (1.19, a + .02))], Vector((s, 0, 0)))], NO, (s * 2.05, .88, (a + b) / 2), (0, 0, -s), (0, 1, 0), .43)
        # 车尾两角的储物箱：门、扣、尾灯
        k.wedge([(s * x, y, z) for x, y in ((1.22, 1.05), (1.86, 1.05), (1.86, 1.68), (1.76, 1.78), (1.22, 1.78)) for z in (-3.69, -3.36)], 'greenDark', .03, 'tail.box')
        k.plate([(s * 1.28, 1.12, -3.71), (s * 1.8, 1.12, -3.71), (s * 1.8, 1.56, -3.71), (s * 1.28, 1.56, -3.71)], (0, 0, .05), 'greenDark', .02, name='tail.door')
        k.box((s * 1.36, 1.34, -3.715), (.05, .13, .03), 'gun', .006, name='latch')
        k.box((s * 1.6, 1.665, -3.695), (.22, .08, .03), 'amber', 0, name='tail')
        k.box((s * TX, .84, -3.62), (.86, .5, .05), 'rubber', .01, name='mudflap')
    # 跳板：0.15 厚的一整块，右半一扇小门；门把手、铰链、两根撑杆
    k.plate([(-1.18, 1.74, -3.52), (1.18, 1.74, -3.52), (1.18, .62, -3.52), (-1.18, .62, -3.52)], (0, 0, .15), 'green', .04, name='ramp')
    k.plate([(-.95, 1.6, -3.565), (-.25, 1.6, -3.565), (-.25, .8, -3.565), (-.95, .8, -3.565)], (0, 0, .05), 'green', .025, name='ramp.door')
    rail(k, (-.36, 1.28, -3.565), (-.36, 1.04, -3.565), (0, 0, -.07), .018)
    k.grille((.15, 1.5, -3.525), (1, 0, 0), (0, -1, 0), (.8, .3), (0, 0, -1), 5, 'greyDark')
    for s in S:
        k.lathe((s * .8 - .17, .6, -3.47), (1, 0, 0), [(.085, 0), (.085, .34)], 'gun', 18, name='ramp.hinge')
    # 上下车的一处（给人尺度）：左后，裙板上两级脚窝、甲板边一根扶手、警戒灯
    for y in (.72, 1.0):
        k.box((2.036, y, -1.91), (.05, .15, .4), 'pitch', 0, name='step')
        k.pipe([(2.056, y - .055, -2.11), (2.056, y - .055, -1.71)], .018, 'steel', 0, 8, 'step.bar')
    rail(k, (1.62, DECK, -1.75), (1.62, DECK, -2.7), (0, .2, 0), .022)
    k.beacon((1.53, DECK, -3.14), .72)
    k.lathe((-1.5, DECK, -3.1), (0, 1, 0), [(.07, 0), (.07, .05), (.04, .07), (.04, .2), (.012, .24), (.007, 1.5), (0, 1.5)], 'gun', 12, name='antenna')
    # 排气口：右前甲板一只矮罩，后面一块烟黑
    k.box((-1.42, DECK + .05, 1.42), (.44, .1, .9), 'greyDark', .02, name='exhaust')
    k.grille((-1.6, DECK + .105, 1.04), (1, 0, 0), (0, 0, 1), (.36, .74), (0, 1, 0), 6)
    k.stain(deck, (-1.42, DECK, .6), (1, 0, 0), (0, 0, 1), (.6, 1.0), (-1.42, DECK, .98), [(0, 0, -.7), (.4, 0, 0)], 'soot', .5, .6, 'soot')
    k.lathe((0, DECK, .1), (0, 1, 0), [(.98, 0), (.98, .06), (.94, .08), (.94, .13)], 'gun', 64, name='ring')


# ---------- 炮塔 ----------
def turret(k):
    k.part('turret', (0, DECK, .1), 'hull')
    k.wedge([(s * x, y, z) for s in S for x, z in ((.36, .98), (.9, .55), (.9, -.85), (.74, -1.14)) for y in (1.96, 2.46)], 'greyDark', .02, 'core')
    top = lambda x, y, z: Vector((x, y, z))
    for s in S:
        # 前颊板：0.2 厚，俯视往后收成箭头；侧板两块、后角一块，中间留缝。上沿比炮塔顶高 4 厘米，看得见板边
        o = [top(s * .44, 1.95, 1.19), top(s * 1.08, 1.95, .7), top(s * .44, 2.52, 1.0), top(s * 1.005, 2.55, .57)]
        n = Vector((-s * .6, 0, -.8)) * .2
        k.wedge(o + [p + n for p in o], TURRET, .035, 'cheek')
        for za, zb in ((-.13, .54), (-.86, -.16)):
            k.wedge([top(s * (x - d), y, z) for x, y in ((1.08, 1.95), (1.0, 2.55)) for z in (za, zb) for d in (0, .16)], TURRET, .035, 'side')
        r = [top(s * 1.075, 1.95, -.895), top(s * .9, 1.95, -1.3), top(s * .995, 2.55, -.88), top(s * .84, 2.55, -1.2)]
        k.wedge(r + [p + Vector((-s * .17, 0, .05)) for p in r], TURRET, .035, 'corner')
        k.bolts([Vector((s * 1.066, 2.07, z)) for z in (.42, -.74)], (s, .13, 0), .04, .03)
    k.wedge([(s * .72, y, z) for s in S for y, z in ((1.98, -1.29), (2.52, -1.2), (1.98, -1.1), (2.52, -1.05))], TURRET, .03, 'back')
    roof = k.plate([(-.4, 2.515, .82), (.4, 2.515, .82), (.84, 2.515, .48), (.84, 2.515, -.86), (.7, 2.515, -1.04), (-.7, 2.515, -1.04), (-.84, 2.515, -.86), (-.84, 2.515, .48)], (0, -.09, 0), TURRET, .025, [((-1, 2.515, -.5), (1, 2.515, -.5))], .026, name='roof')
    k.number(roof, NO, (0, 2.515, -.77), (-1, 0, 0), (0, 0, 1), .42)
    # 车长周视镜（能转的方头，顶 2.70）和炮长镜（带短檐的装甲罩）
    k.lathe((.55, 2.51, -.26), (0, 1, 0), [(.22, 0), (.22, .04), (.18, .05), (.18, .075)], 'gun', 32, name='sight.base')
    k.wedge([(.55 + x, y, -.26 + z) for x, z in ((-.2, -.2), (.2, -.2), (.2, .13), (.13, .21), (-.13, .21), (-.2, .13)) for y in (2.58, 2.7)], 'greyDark', .02, 'sight.commander')
    k.box((.55, 2.64, -.045), (.22, .07, .02), 'glass', .004, name='sight.glass')
    k.wedge([(x, y, z) for x in (-.88, -.44) for y, z in ((2.5, .0), (2.5, .5), (2.67, .06), (2.67, .46))], 'greyDark', .02, 'sight.gunner')
    k.box((-.66, 2.59, .492), (.3, .1, .02), 'glass', .004, name='sight.glass')
    k.box((-.66, 2.68, .43), (.46, .03, .24), 'greyDark', .008, name='sight.brow')
    k.lathe((-.6, 2.51, -.98), (0, 1, 0), [(.055, 0), (.055, .05), (.03, .07), (.03, .18), (.011, .22), (.007, 1.15), (0, 1.15)], 'gun', 12, name='antenna')
    # 左侧的拦截弹箱：四只短筒朝外；右侧挂三联导弹箱（0.78 × 0.30 × 1.4，箱口横排三管）
    k.wedge([(x, y, z) for x, y in ((1.0, 2.08), (1.13, 2.1), (1.1, 2.45), (.98, 2.47)) for z in (-.76, -.24)], 'greyDark', .02, 'aps')
    for z in (-.61, -.39):
        for y in (2.19, 2.35):
            k.lathe((1.1, y, z), (1, .1, 0), [(.06, 0), (.06, .045), (.046, .045), (.046, -.01), (0, -.01)], 'gun', 12, name='aps.tube')
    x0, x1, y0, y1, z0, z1 = -1.9, -1.12, 2.1, 2.4, -.9, .5
    k.case((x0, y0, z0), (x1, y1, z1), .07, TURRET, 'greyDark', None, {'u': [((x0, y1, -.2), (x1, y1, -.2))]})
    for x in (-1.725, -1.51, -1.295):
        r = .072
        k.lathe((x, 2.25, z1 - .07), (0, 0, 1), [(r + .018, 0), (r + .018, .06), (r + .004, .06), (r, .035), (r * .5, .04), (0, .045)], 'gun', 28, name='tube')
        k.lathe((x, 2.25, z0 + .07), (0, 0, -1), [(r + .013, 0), (r + .013, .05), (r - .02, .05), (r - .03, -.1), (0, -.1)], 'gun', 20, name='tube.vent')
    k.box((-1.09, 2.25, -.2), (.1, .22, .8), 'gun', .02, name='missile.arm')
    gun(k)


def gun(k):
    y, zt = 2.4, 1.5
    k.part('gun', (0, y, 1.0), 'turret')
    k.wedge([(s * x, q, z) for s in S for x, q, z in ((.36, 2.12, .95), (.36, 2.56, .95), (.36, 2.16, 1.4), (.36, 2.54, 1.4), (.22, 2.24, 1.55), (.22, 2.5, 1.55))], 'greyDark', .035, 'mantlet')
    for s in S:
        k.bolts([(s * .362, q, z) for q, z in ((2.46, 1.1), (2.24, 1.3))], (s, 0, 0), .04, .03)
    k.box((.13, 2.3, 1.535), (.07, .07, .04), 'pitch', .01, name='coax')
    c = (0, y, zt)
    k.lathe(c, (0, 0, 1), [(.15, 0), (.15, .1), (.12, .14), (.12, .84), (.09, .9), (0, .9)], 'greyDark', 32, name='sleeve')
    k.lathe(c, (0, 0, 1), [(.06, .86), (.057, 2.38), (.075, 2.4), (.085, 2.44), (.085, 2.7), (.044, 2.7)], 'gun', 32, name='barrel', open_=True)
    k.lathe((0, y, zt + 2.7), (0, 0, 1), [(.05, -.006), (.05, .003), (.04, .003), (.036, -.2), (0, -.2)], 'steel', 28, name='bore', open_=True)
    for i in range(2):
        for s in S:
            k.box((s * .078, y, zt + 2.49 + i * .1), (.03, .08, .055), 'pitch', 0, name='port')


TURRET = TILES = 'green'                                                         # 炮塔用主色：暗的一档在夜里板缝看不清


def build(k):
    coat(k, 'us')
    k.part('hull')
    k.part('tracks', (0, 0, 0), 'hull')
    for s in S:
        k.track(s * TX, s, RUN, TW, top=1.2)
    hull(k)
    turret(k)
    if os.environ.get('CLAY'):
        k.clay()
