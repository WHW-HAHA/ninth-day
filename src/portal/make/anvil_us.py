# 铁砧（坦克）· 美洲型 · 主页精细版（C-270）。白模是用户 12-30 点过头的 anvil_types_v4.py 的 anvil_us()（图 anvil-types-v4-three-sides-b.jpg 中列），大形和外沿照它。
# 标杆是铁砧 v5（anvil.py）；规格单 specs/human-units/armour-v1.md。尺寸就是游戏里的米。x 右、y 上、z 朝前；车辆行进方向的右侧是负 x。
# 用户 12-30：「添加了外挂装甲之后 现在炮塔比车身还宽不符合实际 展示也要标注 这只是外装甲。这些装甲之后要有可替换的空间，现在先不用管」。所以炮塔分两层：
#   本体（零件名 body.*）：炮塔加尾舱，宽 BW，窄于车体 4.40；侧壁是暗一档的漆。
#   外挂（零件名 addon.*）：正面两块厚盾、两侧各四只装甲箱，外沿到 5.00。和本体之间一道 GAP 宽的空当，靠深色挂臂、挂轨、垫座连着。替换的机制没有做。
# 没有型号名、厂标、国徽、旗帜；条和编号一律白色。通用小件（slope、slab、scope、shackle、rail、latch、row）取自 herd_us.py。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Vector                                                     # noqa: E402

import kit as K                                                                  # noqa: E402
from herd_us import latch, rail, row, scope, shackle, slab, slope                # noqa: E402
from livery import coat                                                          # noqa: E402

META = {'scale': 1.0, 'like': 'unit.anvil.us', 'fine': {'dust': (.28, .62)}}
S = (-1, 1)
NO = '746'
RUN = [(3.28, .56, .38, True), (-3.4, .60, .40, True)] + [(2.42 - i * .85, .49, .40) for i in range(7)]      # 白模的 RUN_A；前轮小 0.02，履带不蹭首上板
DECK, SL = 1.36, .30 / 1.62                                                      # 甲板高；首上板从 z 2.1 起每米落 0.185
A = math.atan(SL)
UP = Vector((0, math.cos(A), math.sin(A)))
on = lambda x, z, d=0.0: Vector((x, DECK - SL * (z - 2.1), z)) + UP * d
R, BX, GAP = 2.06, 1.98, .13                                                     # 炮塔顶高；本体半宽（全宽 3.96，车体 4.40）；本体和外挂之间的空当
SLASH = (0, .2)
SKIRT = row(-3.9, 3.7, 7, .045)


# ---------- 车体 ----------
def hull(k):
    k.part('hull')
    k.prism([(-1.03, y, z) for z, y in ((-3.9, 1.2), (-3.72, .45), (3.1, .42), (3.92, .98), (3.6, 1.08), (2.1, 1.2))], (2.06, 0, 0), 'greenDark', .03, 'tub')
    # 首上板：中间一整块厚板，两边盖住履带的翼板
    k.plate([on(-1.02, 2.12), on(1.02, 2.12), on(1.02, 3.76), on(-1.02, 3.76)], tuple(-UP * .14), 'green', .035, [(on(-2, 2.98), on(2, 2.98))], .03, name='glacis')
    k.bolts([on(s * .9, z, .003) for s in S for z in (2.24, 2.88, 3.62)], UP, .042, .03)
    for s in S:
        k.plate([on(s * 1.05, 2.12), on(s * 1.93, 2.12), on(s * 1.93, 3.72), on(s * 1.05, 3.72)], tuple(-UP * .045), 'green', .02, name='wing')
        k.lamps((s * 1.56, 1.265, 3.52), aim=(s * .04, -.2, 1), box='greenDark')
        # 拖缆卡在翼板上，两头的环朝前
        k.pipe([on(s * 1.72, 3.1, .05), on(s * 1.72, 2.2, .05), (s * 1.72, DECK + .045, 1.9), (s * 1.72, DECK + .045, .9)], .034, 'steel', .15, 10, 'tow')
        for z in (3.0, 2.35):
            k.box(on(s * 1.72, z, .035), (.17, .075, .07), 'gun', .01, 0, A, 'clip')
        shackle(k, (s * .72, .93, 3.8), 1.1)
    f = slope(on(0, 2.5), A)                                                     # 驾驶员舱盖：炮管正下面，三只潜望镜
    slab(k, f, (-.42, .42), (-.02, .075), (-.3, .28), 'greenDark', .02, 'hatch.driver', .03)
    for x in (-.27, 0, .27):
        scope(k, f, x, .22, .39)
    k.pipe([f(-.12, .07, .1), f(-.12, .12, .1), f(.12, .12, .1), f(.12, .07, .1)], .014, 'steel', .03, 8, 'handle')
    lo = Vector((0, -.8, .9)).normalized()
    k.plate([(-1.0, .95, 3.93), (1.0, .95, 3.93), (1.0, .46, 3.2), (-1.0, .46, 3.2)], tuple(-Vector((0, -.83, .557)) * .12), 'greenDark', .03, name='nose.low')
    # 甲板：炮塔压在上面，只露出前沿、两侧和车尾
    deck = k.plate([(-1.93, DECK, 2.08), (1.93, DECK, 2.08), (1.93, DECK, -3.93), (-1.93, DECK, -3.93)], (0, -.16, 0), 'green', .03, [((-2, DECK, z), (2, DECK, z)) for z in (1.3, -1.7)], .03, name='deck')
    for s in S:
        k.box((s * 1.15, DECK + .025, -3.05), (1.3, .05, 1.56), 'greenDark', .015, name='grille.frame')
        k.grille((s * 1.15 - .56, DECK + .055, -3.73), (1, 0, 0), (0, 0, 1), (1.12, 1.36), (0, 1, 0), 11, 'greyDark')
    k.stain(deck, (0, DECK, -3.75), (1, 0, 0), (0, 0, 1), (3.6, .9), (0, DECK, -3.93), [(0, 0, .5)], 'soot', .5, .6, 'soot')
    # 侧裙：每边七块 0.25 厚的整板，上沿切一道角，头一块切掉前下角、末一块抬起来露出主动轮
    for s in S:
        k.box((s * 1.95, 1.0, -.1), (.06, .5, 7.3), 'pitch', 0, name='seam')
        prof = [(1.97, .5), (2.14, .5), (2.2, .58), (2.2, 1.27), (2.12, 1.36), (1.97, 1.36)]
        for i, (a, b) in enumerate(SKIRT):
            if i == 0:
                pts = [(s * x, max(y, .86), a) for x, y in prof] + [(s * x, max(y, .86), b - .3) for x, y in prof] + [(s * x, y if y > .6 else y + .16, b) for x, y in prof]
            elif i == 6:
                pts = [(s * x, y, a) for x, y in prof] + [(s * x, y, b - .5) for x, y in prof] + [(s * x, max(y, .88), b) for x, y in prof]
            else:
                pts = [(s * x, y, z) for x, y in prof for z in (a, b)]
            k.wedge(pts, 'green', .04, 'skirt')
            if i != 6:                                                           # 头一块喷车号，不放螺栓
                k.bolts([(s * 2.202, 1.18, z) for z in (a + .12, b - .12)], (s, 0, 0), .046, .02)
        a, b = SKIRT[6]                                                          # 车号在头一块：再往后就被外挂装甲的影子盖住了
        k.number([K.Panel([Vector((s * 2.2, y, z)) for y, z in ((.6, a + .02), (.6, b - .42), (.86, b - .03), (1.25, b - .03), (1.25, a + .02))], Vector((s, 0, 0)))], NO, (s * 2.2, 1.02, a + .5), (0, 0, -s), (0, 1, 0), .43)
        for y in (.68, .98):                                                     # 上车的两级脚窝，左右各一处
            k.box((s * 2.187, y, SKIRT[3][0] + .5), (.05, .13, .38), 'pitch', 0, name='step')
            k.pipe([(s * 2.205, y - .05, SKIRT[3][0] + .31), (s * 2.205, y - .05, SKIRT[3][0] + .69)], .017, 'steel', 0, 8, 'step.bar')
        k.wedge([(s * x, y, z) for x in (.48, .92) for y, z in ((.8, 3.3), (.45, 3.3), (.78, 4.14), (.42, 4.16))], 'gun', .02, 'blade.arm')
    k.ram(-2.2, 2.2, .24, .86, 4.4, t=.34, segs=5, lean=.09, sweep=.42, flat=2.5, body=4.4)
    # 铲和车体之间的护板：不然从上面看漏出地面，64 像素剪影里有白洞
    k.box((0, .55, 3.95), (2.4, .07, .34), 'greenDark', .01, name='guard')
    for s in S:
        k.wedge([(s * x, y, z) for x, z in ((1.21, 4.12), (1.21, 3.8), (2.0, 3.8)) for y in (.52, .58)], 'greenDark', .01, 'guard')
    # 车尾：直立的厚板，三格百叶，尾灯，两只拖钩
    k.plate([(-1.85, 1.2, -4.05), (1.85, 1.2, -4.05), (1.85, .62, -4.05), (-1.85, .62, -4.05)], (0, 0, .15), 'green', .03, name='rear')
    for x in (-1.0, 0, 1.0):
        k.grille((x + .42, 1.12, -4.055), (-1, 0, 0), (0, -1, 0), (.84, .4), (0, 0, -1), 6, 'greyDark')
    for s in S:
        k.box((s * 1.62, 1.06, -4.07), (.26, .16, .06), 'gun', .01, name='tail.box')
        k.box((s * 1.62, 1.065, -4.105), (.18, .07, .02), 'amber', 0, name='tail')
        k.pipe([(s * .5 - .08, .7, -4.04), (s * .5 - .08, .66, -4.15), (s * .5 + .08, .66, -4.15), (s * .5 + .08, .7, -4.04)], .028, 'steel', .05, 10, 'tow.ring')
        k.box((s * 1.5, .78, -3.98), (.86, .42, .05), 'rubber', .01, name='mudflap')


# ---------- 炮塔本体 ----------
def body(k):
    k.part('turret', (0, DECK, .1), 'hull')
    k.lathe((0, DECK - .02, .1), (0, 1, 0), [(1.36, 0), (1.36, .07), (1.3, .09), (1.3, .2)], 'gun', 64, name='ring')
    sect = lambda yb: ((BX, yb), (BX, 1.88), (BX - .06, R - .06))
    k.wedge([(s * x, y, z) for s in S for z in (-1.27, 1.0) for x, y in sect(1.54)], 'greenDark', .03, 'body.core')
    k.wedge([(s * x, y, z) for s in S for z, yb in ((-1.33, 1.6), (-3.85, 1.76)) for x, y in sect(yb)], 'greenDark', .03, 'body.bustle')
    k.box((0, 1.8, 1.32), (1.5, .56, .8), 'greenDark', .03, name='body.nose')
    r = BX - .08
    roof = k.plate([(-r, R, 1.0), (r, R, 1.0), (r, R, -1.27), (-r, R, -1.27)], (0, -.1, 0), 'green', .03, [((-2, R, .1), (2, R, .1))], .03, name='body.roof')
    roof += k.plate([(-r, R, -1.33), (r, R, -1.33), (r, R, -3.83), (-r, R, -3.83)], (0, -.1, 0), 'green', .03, name='body.roof')
    roof += k.plate([(-.74, R + .06, 1.0), (.74, R + .06, 1.0), (.74, R + .06, 1.7), (-.74, R + .06, 1.7)], (0, -.1, 0), 'green', .025, name='body.nose.top')
    k.bolts([(s * (r - .1), R + .003, z) for s in S for z in (-1.17, -1.43, -3.72, .9)], (0, 1, 0), .042, .03)
    # 尾舱顶三块泄压板，一块上面一个数字
    lids = []
    for x in (-1.15, 0, 1.15):
        lids.append(slab(k, slope((x, R, -2.6)), (-.54, .54), (0, .06), (-.98, .98), 'green', .02, 'body.blowoff', .03))
    k.number(lids, NO, (0, R + .06, -2.6), (-1, 0, 0), (0, 0, 1), 1.3, gap=1.15 / 1.3 - .56)
    for s in S:
        k.box((s * (BX + .02), 1.79, -1.42), (.05, .1, 4.7), 'gun', .01, name='body.rail')               # 挂轨：钉在本体侧壁上，装甲箱的垫座顶着它
    # 储物篮：底板、围栏、两只箱子、一卷篷布
    k.box((0, 1.83, -4.02), (3.8, .07, .32), 'gun', .012, name='body.basket')
    for y in (1.95, 2.07):
        k.pipe([(-1.88, y, -3.85), (-1.88, y, -4.15), (1.88, y, -4.15), (1.88, y, -3.85)], .024, 'gun', .06, 8, 'body.basket.rail')
    for x in (-1.88, -.63, .63, 1.88):
        k.pipe([(x, 1.84, -4.15), (x, 2.07, -4.15)], .022, 'gun', 0, 8, 'body.basket.post')
    k.box((-1.15, 1.99, -4.0), (.95, .24, .24), 'greenDark', .02, name='body.case')
    k.lathe((-.45, 1.98, -4.0), (1, 0, 0), [(.0, 0), (.115, .01), (.12, .1), (.12, 1.2), (.115, 1.29), (0, 1.3)], 'canvas', 20, name='body.tarp')
    k.beacon((1.5, 1.86, -4.0), .74)
    # 炮长镜的装甲罩、车长周视镜、遥控武器站
    k.wedge([(x, y, z) for x in (.72, 1.3) for y, z in ((R, .2), (R + .22, .28), (R + .29, .5), (R + .29, .95), (R, .95))], 'greenDark', .025, 'sight.house')
    k.box((1.01, R + .19, .955), (.4, .13, .02), 'glass', .004, name='sight.glass')
    k.box((1.01, R + .3, .92), (.6, .035, .2), 'greenDark', .01, name='sight.brow')
    k.lathe((.95, R, -.55), (0, 1, 0), [(.27, 0), (.27, .05), (.22, .07), (.22, .13)], 'gun', 36, name='cmd.post')
    k.wedge([(.95 + x, y, -.55 + z) for x, z in ((-.25, -.22), (.25, -.22), (.25, .15), (.17, .23), (-.17, .23), (-.25, .15)) for y in (R + .13, R + .4)], 'greyDark', .025, 'cmd.sight')
    k.box((.95, R + .29, -.312), (.28, .12, .02), 'glass', .004, name='sight.glass')
    k.box((-.86, R + .04, -.55), (.86, .08, .88), 'greyDark', .02, name='rws.base')
    for x in (-1.0, -.62):
        k.wedge([(x + q, y, z) for q in (-.04, .04) for y, z in ((R + .08, -.85), (R + .08, -.2), (R + .4, -.68), (R + .4, -.4))], 'greyDark', .015, 'rws.cheek')
    k.box((-.81, R + .29, -.52), (.27, .2, .72), 'gun', .02, name='rws.gun')
    k.box((-1.2, R + .22, -.52), (.3, .28, .46), 'greenDark', .02, name='rws.ammo')
    c = (-.81, R + .29, -.18)
    k.lathe(c, (0, 0, 1), [(.05, 0), (.05, .34), (.027, .37), (.025, 1.1), (.038, 1.12), (.038, 1.28), (.018, 1.28)], 'gun', 20, name='rws.barrel', open_=True)
    k.lathe((-.81, R + .29, 1.1), (0, 0, 1), [(.018, 0), (.016, -.08), (0, -.08)], 'pitch', 14, name='rws.bore', open_=True)
    rail(k, (1.6, R, -.3), (1.6, R, -1.02), (0, .16, 0), .02)
    for x, h in ((-1.72, 1.5), (1.72, 1.1)):
        k.lathe((x, R, -3.62), (0, 1, 0), [(.06, 0), (.06, .05), (.035, .07), (.035, .2), (.012, .24), (.007, h), (0, h)], 'gun', 12, name='antenna')
    return roof


# ---------- 外挂装甲 ----------
def shield(k, s):
    """正面的一块厚盾：上斜板、下巴、顶板、外端板四块厚板包一只深色的芯，后面一块背板；整块悬在本体前面 GAP 远，靠两条挂臂和两只垫座连着。返回朝上的面。"""
    zf = lambda x: 2.62 - (x - .8) / 1.7 * .32
    P = lambda x, y, z: Vector((s * x, y, z))
    x0, x1, zb, xm = .8, 2.38, 1.0 + GAP, 1.62
    k.wedge([P(x, y, z) for x in (.84, 2.42) for y, z in ((1.55, zf(x) - .25), (1.76, zf(x) - .09), (2.13, zf(x) - .36), (1.55, zb + .05), (2.13, zb + .05))], 'greyDark', 0, 'addon.core')
    face = []
    def pl(q, d, cuts=()):
        face.append(k.plate(q, d, 'green', .05, cuts, .035, 'pitch', .1, 'addon.shield'))
        return face[-1]
    n = Vector((s * .32 / 1.7, .3 / .44, 1)).normalized()
    up = pl([P(x0, 1.76, zf(x0)), P(x1, 1.76, zf(x1)), P(x1, 2.2, zf(x1) - .3), P(x0, 2.2, zf(x0) - .3)], tuple(-n * .2), [(P(xm, 1.7, zf(xm) + .04), P(xm, 2.3, zf(xm) - .37))])
    m = Vector((s * .32 / 1.7, -.16 / .26, 1)).normalized()
    pl([P(x0, 1.76, zf(x0)), P(x1, 1.76, zf(x1)), P(x1, 1.5, zf(x1) - .16), P(x0, 1.5, zf(x0) - .16)], tuple(-m * .2), [(P(xm, 1.8, zf(xm) + .02), P(xm, 1.4, zf(xm) - .22))])
    top = pl([P(x0, 2.2, zf(x0) - .3), P(x1, 2.2, zf(x1) - .3), P(x1, 2.2, zb), P(x0, 2.2, zb)], (0, -.16, 0), [(P(xm, 2.2, 3), P(xm, 2.2, 0))])
    pl([P(2.5, 1.76, zf(2.5)), P(2.5, 2.2, zf(2.5) - .3), P(2.5, 2.2, zb), P(2.5, 1.5, zb), P(2.5, 1.5, zf(2.5) - .16)], (-s * .1, 0, 0))
    k.bolts([P(2.503, y, z) for y, z in ((2.08, zb + .12), (1.62, zb + .12), (1.64, 2.0), (2.08, 1.86))], (s, 0, 0), .05, .03)
    k.bolts([P(x, 1.84, zf(x) - .3 / .44 * .08) + n * .003 for x in (.92, 2.27)], n, .05, .03)
    for x in (1.18, 2.08):                                                       # 吊耳
        k.pipe([P(x - .07, 2.2, 1.75), P(x - .07, 2.27, 1.75), P(x + .07, 2.27, 1.75), P(x + .07, 2.2, 1.75)], .02, 'steel', .04, 8, 'addon.eye')
    for x in (1.02, 1.74):                                                       # 挂臂：从本体顶上伸过空当，销子横穿
        for q in (-.075, .075):
            k.wedge([P(x + q + e, y, z) for e in (-.028, .028) for y, z in ((R, .62), (R + .12, .72), (2.27, 1.0), (2.27, zb + .2), (2.19, zb + .24), (2.0, zb), (R, .9))], 'gun', .01, 'addon.arm')
        k.lathe(P(x, 2.18, 1.07) - Vector((.14, 0, 0)), (1, 0, 0), [(.045, 0), (.045, .28)], 'steel', 16, name='addon.pin')
    for x in (.95, 1.8):
        k.box(P(x, 1.62, 1.0 + GAP / 2), (.2, .12, GAP + .1), 'gun', .01, name='addon.seat')
    return up + top


def boxes(k, s):
    """侧面一排四只装甲箱：每只上面两条挂臂跨过空当搭在本体的顶边上，下面两只垫座顶着挂轨。"""
    xi, xo, tops = BX + GAP, 2.42, []
    for a, b in row(-3.85, 1.03, 4, .07):
        k.wedge([(s * x, y, z) for z in (a, b) for x, y in ((xi, 1.56), (2.32, 1.56), (xo, 1.68), (xo, 1.98), (2.36, 2.05), (xi, 2.05))], 'green', .045, 'addon.box')
        tops.append(K.Panel([Vector((s * x, 2.05, z)) for x, z in ((xi + .02, a + .02), (2.34, a + .02), (2.34, b - .02), (xi + .02, b - .02))], Vector((0, 1, 0))))
        k.bolts([(s * (xo + .002), 1.75, z) for z in (a + .1, b - .1)] + [(s * (xo + .002), 1.92, z) for z in (a + .1, b - .1)], (s, 0, 0), .044, .024)
        for z in (a + .26, b - .26):
            k.wedge([(s * x, y, z + q) for q in (-.05, .05) for x, y in ((BX - .2, R), (BX - .2, R + .05), (xi + .12, R + .05), (xi + .15, 2.04), (BX - .06, 2.0))], 'gun', .008, 'addon.arm')
            k.box((s * (BX + GAP / 2 + .02), 1.79, z), (GAP - .02, .14, .16), 'gun', .008, name='addon.seat')
    return tops


# ---------- 炮 ----------
def gun(k):
    k.part('gun', (0, 1.86, 1.7), 'turret')
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((.72, 1.58, 1.72), (.72, 2.12, 1.72), (.72, 1.62, 2.2), (.72, 2.1, 2.2), (.5, 1.7, 2.42), (.5, 2.04, 2.42))], 'greyDark', .04, 'mantlet')
    k.bolts([(s * x, 2.0 - (.0), 2.425) for s in S for x in (.42,)] + [(s * .42, 1.75, 2.425) for s in S], (0, 0, 1), .045, .03)
    k.box((.4, 1.88, 2.43), (.1, .1, .05), 'pitch', .01, name='coax')
    c = (0, 1.86, 2.36)
    k.lathe(c, (0, 0, 1), [(.298, 0), (.298, .5)], 'greyDark', 8, 30, 'sleeve', .5)
    k.lathe(c, (0, 0, 1), [(.262, .5), (.262, 2.36)], 'gun', 8, 30, 'barrel.shroud', .5)       # 八边的隔热套
    for z in (.92, 1.5, 2.08):
        k.lathe(c, (0, 0, 1), [(.262, z), (.28, z + .008), (.28, z + .062), (.262, z + .07)], 'greyDark', 8, 30, 'gun.strap', .5)
    k.lathe(c, (0, 0, 1), [(.23, 2.3), (.23, 3.68)], 'gun', 40, name='barrel')
    k.lathe(c, (0, 0, 1), [(.25, 3.0), (.25, 3.1)], 'greyDark', 40, name='cuff')
    k.lathe(c, (0, 0, 1), [(.23, 3.66), (.275, 3.7), (.275, 4.07), (.262, 4.09), (.185, 4.09), (.18, 3.95)], 'greyDark', 40, name='brake', open_=True)
    k.lathe(c, (0, 0, 1), [(.183, 4.0), (.176, 3.55), (0, 3.55)], 'steel', 40, name='bore', open_=True)
    k.box((0, 2.15, 6.24), (.13, .09, .24), 'gun', .012, name='port.mrs')


def build(k):
    coat(k, 'us')
    k.part('hull')
    k.part('tracks', (0, 0, 0), 'hull')
    for s in S:
        k.track(s * 1.5, s, RUN, .9, top=1.16)
    hull(k)
    top = body(k)
    for s in S:
        top += shield(k, s) + boxes(k, s)
    k.slash(top, SLASH, .66)
    gun(k)
    if os.environ.get('CLAY'):
        k.clay()
