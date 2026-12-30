# 铁砧（坦克）· 美洲型 · 主页精细版 v8（C-297）。炮塔的大形是用户 12-30 选定的白模 v7 乙「斜面」（anvil_us_clay_v7.py 的 build_b），车体是 anvil_us.py 的，两个文件只读、原样调用。
# 用户 12-30：「主炮塔太扁平」「方形显得太大」「风格可以」「像一个面包」「太厚了，前装甲太厚，像两个肿块」。所以：
#   高度、平面、前脸的外廓全是白模的数（R0、R1、X1、B_* 从白模 import，不另抄）；侧面全部竖直；前脸上不加任何垫板，只加板角螺栓和一道板缝；
#   件都加在大面的边上和本来就碎的地方（顶上、尾舱、箱子的角），大面中间留空。前半顶、后舱顶、斜板、侧箱立面各是一整块。
# 加的层次：前脸拆成 0.20 厚的斜面板加后面的箱体（外廓不变，端面和顶上看得见板厚）；侧箱的沉孔穿钉、吊环；挂座；两只舱盖和潜望镜；瞄准镜的玻璃和檐；武器站的瞄具、供弹、线缆；
#   尾舱切角上的发烟弹筒和百叶；储物篮、工具、警戒灯；炮盾的并列机枪口、吊环；车体上补侧裙的下排螺栓、灯护栅、注油口。
# 白斜条和车号在最后画，斜条上不压件（clear() 挡住）。车号 746 沿用。零件名照旧：本体 body.*、外挂 addon.*。没有型号名、厂标、国徽、旗帜。x 右、y 上、z 朝前，单位米。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Vector                                                     # noqa: E402

import anvil_us as OLD                                                           # noqa: E402  只读：车体、车号
import anvil_us_clay_v7 as V7                                                    # noqa: E402  只读：炮塔大形
import kit as K                                                                  # noqa: E402
from herd_eu import smokes                                                       # noqa: E402
from herd_us import rail, row, scope, slab, slope                                # noqa: E402
from rain_cn_v6 import Face, clasp, drop, nuts, pad                             # noqa: E402

META = {'scale': 1.0, 'like': 'unit.anvil.us', 'fine': {'dust': (.28, .62)}}
S = (-1, 1)
UP = Vector((0, 1, 0))
NO, DECK = OLD.NO, V7.DECK
R0, R1, BX, TX, X0, X1, ZB, ZC, ZS, ZK, ZE = V7.R0, V7.R1, V7.BX, V7.TX, V7.X0, V7.X1, V7.ZB, V7.ZC, V7.ZS, V7.ZK, V7.ZE
XM = (X0 + X1) / 2
SLASH, SW = (0, .2), .66                                                         # 白斜条：位置和宽同 anvil_us.py
PLATE = .20                                                                      # 斜面板的厚
zt = lambda x: V7.B_TOP - (x - X0) / (X1 - X0) * V7.B_SWEEP                      # 前脸顶的前沿（同 build_b）
clear = lambda x, z, r=.08: abs(x + z - sum(SLASH)) > SW / math.sqrt(2) + r      # 这一点离白斜条够远
level = lambda y, pts: K.Panel([Vector((x, y, z)) for x, z in pts], UP)


def bar(k, pts, r=.016, mat='steel', name='bar'):
    """细的弯杆，一根就是一件（rain_cn_v6.py 的 bar() 导出时一根拆成三件）。"""
    return k.pipe(pts, r, mat, .03, 6, name)


def eye(k, p, along, up, w=.06, h=.06):
    """吊环。"""
    p, e, u = Vector(p), Vector(along).normalized() * w, Vector(up).normalized()
    bar(k, [p - e - u * .01, p - e + u * h, p + e + u * h, p + e - u * .01], .018, 'steel', 'eye')


def wells(k, f, at):
    """一面上的沉孔穿钉（样子同 anvil_cn_v6.py 的 well()，欧洲型外挂装甲也是这种）：一面的钉头合成一件。"""
    for a, b in at:
        k.lathe(f(a, b, -.01), f.n, [(.07, 0), (.07, .024), (.052, .024), (.047, .013), (0, .013)], 'gun', 16, name='well')
    nuts(k, [f(a, b, .004) for a, b in at], f.n, .07)


def clay(k):
    """原样搭白模乙，只在 body.roof 上多切板缝；顶板的面记下来给白斜条用。"""
    own, tops = k.plate, []

    def plate(pts, drop, mat='green', bevel=.03, cuts=(), gap=.03, core='greenDark', depth=.07, name='plate'):
        if name == 'body.roof':
            y = pts[0][1]
            cuts = [((-3, y, z), (3, y, z)) for z in ((.62,) if y == R0 else (-1.47, -2.52))]
        q = own(pts, drop, mat, bevel, cuts, gap, core, depth, name)
        if name.startswith('body'):
            tops.extend(q)
        return q
    k.plate = plate
    try:
        V7.build_b(k)
    finally:
        del k.plate
    return tops


# ---------- 前脸：外廓同白模，拆成斜面板和箱体 ----------
def face(k, s):
    P = lambda x, y, z: Vector((s * x, y, z))
    lean, chin, yw, y0 = V7.B_LEAN, V7.B_CHIN, V7.B_YW, V7.Y0
    front = lambda x, d: [(R0, zt(x) - d), (yw, zt(x) + lean - d), (y0, zt(x) + lean - chin - d)]
    k.wedge([P(x, y, z) for x in (X0 + .05, X1 - .05) for y, z in [(y0 + .05, ZB + .05), (R0 - .05, ZB + .05), (R0 - .05, zt(x) - .05), (y0 + .05, zt(x) - .06)]], 'greyDark', 0, 'addon.core')
    tops = []
    for a, b in ((X0, XM - .018), (XM + .018, X1)):
        k.wedge([P(x, *q) for x in (a, b) for q in front(x, 0) + front(x, PLATE)], 'green', .028, 'addon.shield')
        k.wedge([P(x, y, z) for x in (a, b) for y in (y0, R0) for z in (ZB, zt(x) - PLATE - .022)], 'green', .028, 'addon.shield')
        e = .014
        tops += [level(R0, [(s * (a + e), zt(a) - PLATE + e), (s * (b - e), zt(b) - PLATE + e), (s * (b - e), zt(b) - e), (s * (a + e), zt(a) - e)]),
                 level(R0, [(s * (a + e), ZB + e), (s * (b - e), ZB + e), (s * (b - e), zt(b) - PLATE - .022 - e), (s * (a + e), zt(a) - PLATE - .022 - e)])]
        # 斜面上只有四颗板角螺栓
        m = (a + b) / 2
        f = Face(P(m, (R0 + yw) / 2, zt(m) + lean / 2), (s, 0, -V7.B_SWEEP / (X1 - X0)), (0, R0 - yw, -lean), (0, .4, 1))
        nuts(k, [f(q * ((b - a) / 2 - .09), w * .17, .001) for q in S for w in S], f.n, .062)
    # 外端面：箱体上两只沉孔穿钉，压在白模的螺栓位置上；斜面板的端头两颗
    f = Face(P(X1, 0, 0), (0, 0, -1), (0, 1, 0), (s, 0, 0))
    wells(k, f, [(-(ZB + .12), y) for y in (y0 + .12, R0 - .12)])
    nuts(k, [f(-1.70, R0 - .12, .002), f(-1.80, y0 + .2, .002)], f.n, .056)
    # 挂座：一只宽的铰座跨过前脸和炮塔顶之间的缝，横穿一根销子
    g = slope(P(1.50, R0, ZB))
    slab(k, g, (-.15, .15), (-.01, .05), (-.24, -.06), 'gun', .01, 'addon.arm', .015)
    slab(k, g, (-.15, .15), (-.01, .05), (.05, .22), 'gun', .01, 'addon.arm', .015)
    slab(k, g, (-.07, .07), (.0, .085), (-.14, .13), 'gun', .008, 'addon.arm')
    k.lathe(g(-.17, .05, 0), (1, 0, 0), [(0, 0), (.032, 0), (.032, .34), (0, .34)], 'steel', 14, name='addon.pin')
    nuts(k, [g(q, .05, z) for q in (-.05, .05) for z in (-.19, .17)], UP, .05)
    eye(k, P(.96, R0, 1.80), (1, 0, 0), UP, .06, .06)
    return tops


def boxes(k, s):
    """侧面三只装甲箱：四角的沉孔压在白模的螺栓上，顶上一只吊环，箱和箱之间一只连接座。立面上不再加别的（第一稿有锁扣和把手，一排箱子碎了）。"""
    tops, rows = [], row(ZK, ZC + .03, 3, .07)
    f = Face((s * X1, 0, 0), (0, 0, -1), (0, 1, 0), (s, 0, 0))
    wells(k, f, [(-z, y) for a, b in rows for z in (a + .1, b - .1) for y in (1.74, R0 - .17)])
    for i, (a, b) in enumerate(rows):
        if clear(s * 2.02, (a + b) / 2):
            eye(k, (s * 2.02, R0 + .01, (a + b) / 2), (0, 0, 1), UP, .06, .06)
        tops.append(level(R0 + .01, [(s * x, z) for x, z in ((BX + .15, a + .02), (X1 - .08, a + .02), (X1 - .08, b - .02), (BX + .15, b - .02))]))
        if i:                                                                    # 挂座：从箱缝里看得见的一只深色座子
            k.box((s * (BX + .27), 1.84, a - .035), (.24, .26, .05), 'gun', .006, name='addon.seat')
    return tops


# ---------- 顶上 ----------
def lid(k, x, y, z, r, scopes=True):
    """舱盖加前面三只潜望镜。"""
    k.hatch((x, y, z), UP, r, 'green', math.pi / 2 if x < 0 else -math.pi / 2, 8)
    f = slope((x, y, z + r * 1.2 + .1))
    for q in (-.25, 0, .25) if scopes else ():
        scope(k, f, q, .2, -.02 if q else .03)


def top(k):
    # 装填手舱盖在前半顶的右侧，车长舱盖在后舱顶正中
    lid(k, -1.14, R0, -.03, .28)
    lid(k, .06, R1, -1.0, .26, False)                                            # 它前面的观察用下面矮墙上的玻璃
    nuts(k, [(s * (BX - .18), R0 + .001, z) for s in S for z in (-.3, .52, .72) if clear(s * (BX - .18), z)], UP, .06)
    nuts(k, [(s * x, R1 + .001, z) for s in S for x, z in ((BX - .18, -.6), (BX - .18, -1.36), (BX - .18, -1.58), (BX - .2, -2.1), (TX - .18, -2.98)) if clear(s * x, z)], UP, .06)
    # 两级顶之间的矮墙：四块防弹玻璃，看前面
    for x in (-.55, 0, .55, 1.3):
        k.box((x, R0 + .075, ZS + .012), (.3, .1, .03), 'greenDark', .008, name='body.vision')
        k.box((x, R0 + .075, ZS + .029), (.24, .06, .01), 'glass', 0, name='sight.glass')
    # 泄压板：板角螺栓；提手
    lids = [level(R1 + .05, [(x + q, z) for q, z in ((-.375, -2.4), (.375, -2.4), (.375, -1.6), (-.375, -1.6))]) for x in (-.92, 0, .92)]
    nuts(k, [(x + q, R1 + .051, -2 + w) for x in (-.92, 0, .92) for q in (-.32, .32) for w in (-.35, .35)], UP, .05)
    # 后舱顶后沿：散热百叶，一根风速杆
    k.grille((.44, R1 + .012, -2.62), (-1, 0, 0), (0, 0, -1), (.88, .32), UP, 5, 'greyDark')
    k.lathe((-.62, R1, -2.78), UP, [(.05, 0), (.05, .05), (.022, .08), (.018, .36), (.045, .38), (.045, .44), (.02, .47), (0, .47)], 'gun', 14, name='body.wind')
    for s in S:
        k.box((s * .8, R1 + .02, ZE + .25), (.2, .04, .2), 'greyDark', .01, name='antenna.base')
        nuts(k, [(s * .8 + a, R1 + .04, ZE + .25 + b) for a in (-.075, .075) for b in (-.075, .075)], UP, .035)
    # 炮长镜：檐、打开的护门
    x, y, z = .95, R0, .3
    k.box((x, y + .285, z + .28), (.58, .03, .22), 'greenDark', .01, name='sight.brow')
    for q in S:
        k.wedge([(x + q * a, v, w) for a in (.215, .235) for v, w in ((y + .08, z + .33), (y + .25, z + .33), (y + .08, z + .46), (y + .25, z + .46))], 'greenDark', .004, 'sight.door')
    # 车长周视镜：前面的玻璃、短檐、顶盖
    x, y, z = .82, R1, -1.12
    k.box((x, y + .26, z + .222), (.24, .13, .012), 'glass', .003, name='sight.glass')
    k.box((x, y + .355, z + .25), (.34, .025, .1), 'greyDark', .006, name='sight.brow')
    k.lathe((x, y + .375, z - .02), UP, [(.15, 0), (.15, .025), (.11, .045), (0, .045)], 'greenDark', 28, name='cmd.cap')
    nuts(k, [(x + .235 * math.cos(a), y + .05, z + .235 * math.sin(a)) for a in (i / 6 * math.tau for i in range(6))], UP, .04)
    # 武器站：座圈、瞄具、供弹槽、线缆、膛口
    x, y, z = -.78, R1, -1.0
    k.lathe((x, y - .005, z), UP, [(.47, 0), (.47, .03), (.44, .04), (0, .04)], 'gun', 40, name='rws.ring')
    k.wedge([(x + .29 + a, v, z + w) for a in (0, .2) for v, w in ((y + .1, -.2), (y + .1, .22), (y + .38, -.16), (y + .42, .1), (y + .4, .22))], 'greyDark', .018, 'rws.sight')
    k.box((x + .39, y + .3, z + .226), (.13, .11, .014), 'glass', .003, name='sight.glass')
    k.box((x + .39, y + .425, z + .16), (.2, .02, .2), 'greyDark', .006, name='rws.brow')
    k.pipe([(x - .3, y + .36, z + .03), (x - .24, y + .44, z + .03), (x - .1, y + .42, z + .03), (x, y + .36, z + .03)], .042, 'gun', .05, 8, 'rws.feed')
    clasp(k, Face((x - .49, y + .22, z + .03), (0, 0, -1), UP, (-1, 0, 0)), 0, .06, .025)
    bar(k, [(x - .4, y + v, z + .03 + w) for w, v in ((-.09, .36), (-.09, .41), (.09, .41), (.09, .36))], .012)
    k.pipe([(x + .3, y + .14, z - .16), (x + .34, y + .05, z - .34), (x + .3, y + .025, z - .43)], .02, 'rubber', .06, 8, 'hose')
    k.lathe((x + .05, y + .29, z + 1.65), (0, 0, 1), [(.018, 0), (.016, -.08), (0, -.08)], 'pitch', 14, name='rws.bore', open_=True)
    for q in range(3):                                                           # 机枪护筒上的箍
        k.lathe((x + .05, y + .29, z + .42 + q * .075), (0, 0, 1), [(.05, 0), (.058, .006), (.058, .026), (.05, .032)], 'greyDark', 16, name='rws.band')
    return lids


# ---------- 尾舱：切角上的弹筒和百叶、储物篮、工具 ----------
def rear(k):
    for s in S:
        a, b = Vector((s * BX, 0, ZK)), Vector((s * TX, 0, ZE))
        f = Face((a + b) / 2, b - a, UP, (s, 0, -.7))
        k.grille(f(-.47, 2.06), f.r, -UP, (.4, .4), f.n, 4, 'greyDark')
        pad(k, f, (.03, .5), (1.74, 1.9), .05, 'gun', .008, 'smoke.rail')
        smokes(k, f(.08, 1.86, .06), f(.45, 1.86, .06), 4, f.n * .75 + UP * .62, .046)
        nuts(k, [f(q, 2.12, .002) for q in (.06, .47)] + [f(q, 1.6, .002) for q in (-.5, .06, .47)], f.n, .05)
        rail(k, (s * .72, R1 - .16, ZE - .0), (s * .28, R1 - .16, ZE - .0), (0, 0, -.07), .016)
    # 储物篮：底、三道围栏、立柱；一只箱、一卷篷布、一只警戒灯；外面挂一把铲
    hx, d, y = .94, .30, 1.80
    z = ZE - d
    k.box((0, y, ZE - d / 2), (hx * 2, .05, d), 'gun', .01, name='body.basket')
    for h in (.12, .22, .32):
        k.pipe([(-hx, y + h, ZE + .02), (-hx, y + h, z), (hx, y + h, z), (hx, y + h, ZE + .02)], .018, 'gun', .05, 8, 'body.basket.rail')
    for i in range(5):
        x = -hx + .02 + i * (hx * 2 - .04) / 4
        k.pipe([(x, y, z), (x, y + .32, z)], .014, 'gun', 0, 8, 'body.basket.post')
    for q in (-.7, .7):                                                          # 篮子下面的斜撑
        k.wedge([(q + e, v, w) for e in (-.025, .025) for v, w in ((y - .02, ZE + .02), (y - .2, ZE + .02), (y - .02, z + .04))], 'gun', .006, 'body.basket.stay')
    k.box((-.52, y + .16, ZE - d / 2), (.72, .26, d - .06), 'greenDark', .02, name='body.case')
    k.lathe((-.1, y + .15, ZE - d / 2), (1, 0, 0), [(0, 0), (.105, .01), (.115, .05), (.115, .56), (.105, .6), (0, .61)], 'canvas', 22, name='body.tarp')
    for q in (.02, .36):
        k.lathe((q, y + .15, ZE - d / 2), (1, 0, 0), [(.12, 0), (.12, .045)], 'gun', 22, name='body.tarp.strap')
    k.beacon((.74, y + .03, ZE - d / 2), .66)
    k.pipe([(-.62, y + .27, z - .045), (.5, y + .27, z - .045)], .018, 'canvas', 0, 8, 'tool')
    for q in (-.35, .35):
        k.box((q, y + .27, z - .04), (.045, .07, .06), 'gun', .006, name='clip')
    k.wedge([(x, y + .27 + v, z - .045 + w) for x, h in ((.5, .05), (.56, .1), (.78, .1), (.84, .04)) for v in (-h, h) for w in (-.008, .008)], 'steel', .003, 'tool.head')


# ---------- 炮 ----------
def gun(k):
    k.part('gun')
    yt, yw, z = R0 - .02, V7.B_YW, 2.24
    f = Face((0, (yt + yw) / 2, z + V7.B_LEAN / 2), (1, 0, 0), (0, yt - yw, -V7.B_LEAN), (0, .4, 1))
    nuts(k, [f(x, y, .001) for x in (-.61, .61) for y in (-.16, .16)], f.n, .062)
    c = f(.47, .04)
    k.lathe(c - Vector((0, 0, .06)), (0, 0, 1), [(.085, 0), (.085, .1), (.06, .1), (.055, .02), (0, .02)], 'greyDark', 24, name='coax')
    k.lathe(c - Vector((0, 0, .1)), (0, 0, 1), [(.026, 0), (.026, .2), (.014, .2), (.014, .1)], 'gun', 14, name='coax.barrel', open_=True)
    pad(k, f, (-.52, -.42), (.025, .085), .016, 'glass', 0, 'sight.glass')
    for s in S:
        eye(k, (s * .5, yt, 1.98), (1, 0, 0), UP, .06, .06)
    # 炮管：根部的法兰螺栓、套顶一道走线
    y = V7.TRUN
    k.lathe((0, y, 2.36), (0, 0, 1), [(.3, .4), (.322, .41), (.322, .47), (.3, .48)], 'greyDark', 8, 30, 'gun.flange', .5)
    k.pipe([(.09, y + .295, 2.5), (.09, y + .27, 2.9), (.09, y + .262, 4.6)], .014, 'rubber', .05, 8, 'gun.cable')
    k.lathe((0, y, 2.36), (0, 0, 1), [(.24, 3.4), (.248, 3.41), (.248, 3.46), (.24, 3.47)], 'steel', 40, name='cuff')


# ---------- 车体：anvil_us.py 的原样，只补小件 ----------
def hull(k):
    k.part('hull')
    for s in S:
        f = Face((s * 2.2, 0, 0), (0, 0, -1), UP, (s, 0, 0))
        nuts(k, [f(-z, .68, .002) for i, (a, b) in enumerate(OLD.SKIRT[:6]) for z in ((a + .12, b - .12) if i else (b - .12,))], f.n, .056)
        # 灯的护栅
        for q in (-.24, .24):
            bar(k, [(s * 1.56 + q, 1.1, 3.62), (s * 1.56 + q, 1.38, 3.62), (s * 1.56 + q, 1.38, 3.3), (s * 1.56 + q, 1.16, 3.3)], .016, 'gun', 'lamp.guard')
        # 甲板前角：注油口
        k.lathe((s * 1.42, DECK, 1.72), UP, [(.15, 0), (.15, .03), (.12, .04), (.12, .055), (.03, .06), (0, .06)], 'greenDark', 28, name='filler')
        bar(k, [(s * 1.42 - .06, DECK + .05, 1.72), (s * 1.42 - .06, DECK + .085, 1.72), (s * 1.42 + .06, DECK + .085, 1.72), (s * 1.42 + .06, DECK + .05, 1.72)], .011)
        nuts(k, [(s * 1.8, DECK + .001, z) for z in (1.94, 1.42, -3.8)], UP, .05)
        # 车尾：板角螺栓
        nuts(k, [(s * 1.75, y, -4.051) for y in (1.12, .7)], (0, 0, -1), .06)
        # 翼板的螺栓
        n = OLD.UP
        nuts(k, [OLD.on(s * x, z, .001) for x, z in ((1.15, 2.24), (1.15, 3.6), (1.86, 3.62))], n, .05)


def build(k):
    tops = clay(k)
    drop(k, 'addon.shield', 'addon.core')                                        # 前脸按同一个外廓重搭成两层
    hull(k)
    k.part('turret')
    for s in S:
        tops += face(k, s) + boxes(k, s)
    lids = top(k)
    rear(k)
    k.slash(tops, SLASH, SW)
    k.number(lids, NO, (0, R1 + .05, -2.0), (-1, 0, 0), (0, 0, 1), .72, gap=.92 / .72 - .56)
    gun(k)
    if os.environ.get('CLAY'):
        k.clay()
