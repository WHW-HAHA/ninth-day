# 牧犬（步兵车）· 亚洲型 · 主页精细版 v4（C-281）。用户 12-30：亚洲的模型「相对于今天新做的欧美的精细程度已经不够了」。
# 大形全部照 herd.py（v3，用户同意过）：外廓、体块、炮塔、炮、车首件、白斜条、车号都没动，这里只加层次。没改的数和零件直接从 herd.py 引用。
# 亚洲型的气质是干净的长楔形：缝顺着楔走，车头最前面一整条和车号那一块留空；小件只聚在五处：
#   1. 首上后半：动力舱两道横百叶（-x），驾驶员舱盖和三只潜望镜（+x），外沿一根顺坡而下的拖缆
#   2. 侧面：侧墙分五块、裙板分六块，缝上下对齐；裙板由一排挂座吊在侧墙下面；前段排气百叶（-x），后段通风百叶和踏脚
#   3. 载员舱顶：圆舱门、朝外的观察窗、把手、扶手
#   4. 炮塔：前脸两块厚楔板、发烟弹筒、炮长镜、周视镜、尾框
#   5. 车尾：两只工具箱、跳板上的门和观察窗、拖车环、挡泥板
# 小件函数（潜望镜、拖车环、扶手、扣、发烟弹筒）用欧洲型 herd_eu.py 的，不重写。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Vector                                                     # noqa: E402

import herd as B                                                                 # noqa: E402
import kit as K                                                                  # noqa: E402
from herd_eu import latch, rail, scope, shackle, slab, slope, smokes             # noqa: E402

META = B.META
NO, S, W, DECK, BOX, SLASH, RAM, gl = B.NO, B.S, B.W, B.DECK, B.BOX, B.SLASH, B.RAM, B.gl
A = math.atan(.25)                                                               # 首上的坡
GN = Vector((0, math.cos(A), math.sin(A)))
DOWN = (0, -math.sin(A), math.cos(A))
CUT = (-2.7, -1.3, 1.0, 2.16)                                                    # 侧面的竖缝：侧墙、裙板、甲板共用
on = lambda x, z, h=0.0: Vector(gl(x, z)) + GN * h


SMALL = ('hanger', 'latch', 'clip', 'eye', 'tow.ear', 'periscope', 'grille', 'lamps', 'lid.', 'hatch.hinge', 'hinge', 'door.', 'step', 'smoke.base', 'tail', 'ramp.lock', 'mudflap', 'sight.brow', 'crate.strap', 'ram.arm', 'strap', 'tie', 'wiper', 'can.')


def lean(k):
    """只在导出 glb 时（flat）起作用：小件不倒角、小圆件少分几段、螺栓头不做第二道棱，屏幕上都不到一个像素。做法同 export_fine.py，出图不变。"""
    if not k.flat:
        return
    import bmesh
    own = type(k)._obj
    k._obj = lambda name, bm, mat, bevel=0, limit=25, smooth=None, **q: own(k, name, bm, mat, 0 if name.startswith(SMALL) else bevel, limit, smooth, **q)

    def bolts(pts, n, r=.032, h=.022, mat='steel'):
        n, r, h = Vector(n).normalized(), r * k.fine['bolt'], h * k.fine['bolt']
        u = n.orthogonal().normalized()
        w = n.cross(u)
        bm = bmesh.new()
        for p in pts:
            a, c = ([bm.verts.new(Vector(p) + n * hh + (u * math.cos(t) + w * math.sin(t)) * rr) for t in (i / 6 * math.tau for i in range(6))] for rr, hh in ((r, -.004), (r * .87, h)))
            for i in range(6):
                bm.faces.new((a[i], a[(i + 1) % 6], c[(i + 1) % 6], c[i]))
            bm.faces.new(c)
        return k._obj('bolts', bm, mat, 0, smooth=100)                            # 棱边共用顶点，字节少一半多
    k.bolts = bolts
    turn = {'ring': 40, 'tube': 17, 'tube.vent': 17, 'jacket.fin': 17, 'sight.base': 17, 'smoke': 13, 'cap': 13, 'can.cap': 13, 'hatch.ring': 27, 'hatch.lid': 27}      # 小圆件少分几段
    lathe = type(k).lathe
    k.lathe = lambda at, axis, prof, mat='gun', n=32, smooth=35, name='lathe', phase=0, open_=False, **q: lathe(k, at, axis, prof, mat, min(n, turn.get(name, n)), smooth, name, phase, open_, **q)


def look(k, x, y, z, s, w=.22):
    """朝外（x 朝 s）的一只观察窗：厚罩、暗玻璃。"""
    k.wedge([(x + s * a, y + b, z + c) for a, b in ((-.09, 0), (.07, 0), (.05, .1), (-.06, .1)) for c in (-w / 2, w / 2)], 'greenDark', .012, 'periscope')
    k.wedge([(x + s * a, y + b, z + c) for a, b in ((.068, .025), (.074, .025), (.056, .085), (.062, .085)) for c in (-w / 2 + .03, w / 2 - .03)], 'glass', 0, 'periscope.glass')


def glacis(k):
    """首上：还是那一张长斜板，顺着楔分成三块。最前面一整条不放东西。"""
    k.part('hull')
    q = lambda z0, z1, cuts=(), name='glacis': k.plate([gl(-1.64, z1), gl(1.64, z1), gl(1.64, z0), gl(-1.64, z0)], (0, -.22, 0), 'green', .04, cuts, .03, name=name)
    tops = q(2.75, 3.3) + q(1.3, 2.72, [(gl(-.46, 1.3), gl(-.46, 2.72))])
    k.bolts([on(s * 1.5, z, .003) for s in S for z in (1.42, 2.6, 2.86, 3.17)], GN, .042, .03)
    # 动力舱：两道横的百叶，跟着坡
    for z in (1.5, 1.96):
        k.grille(on(-1.4, z, .004), (1, 0, 0), DOWN, (.78, .34), GN, 4, 'greyDark')
    # 驾驶员：厚盖、两只铰链、把手、三只潜望镜
    f = slope(gl(1.0, 2.16), A)
    slab(k, f, (-.35, .35), (-.02, .06), (-.34, .26), 'green', .02, 'hatch.driver', .02)
    lid = [K.Panel([f(x, .06, z) for x, z in ((-.32, -.31), (.32, -.31), (.32, .23), (-.32, .23))], GN)]
    for x in (-.22, 0, .22):
        scope(k, f, x, .18, .38)
    for x in (-.2, .2):
        slab(k, f, (x - .06, x + .06), (0, .09), (-.43, -.31), 'greenDark', .012, 'hatch.hinge')
    k.pipe([f(-.1, .06, .14), f(-.1, .12, .14), f(.1, .12, .14), f(.1, .06, .14)], .015, 'steel', .03, 8, 'handle')
    # 拖缆：顺着楔的外沿下来，三只卡子
    k.pipe([(1.52, DECK + .035, -.8), (1.52, DECK + .035, 1.28), on(1.5, 1.42, .035), on(1.5, 2.5, .035)], .03, 'rubber', .1, 8, 'tow')
    for z in (-.6, .4):
        k.box((1.52, DECK + .035, z), (.13, .08, .07), 'gun', .01, name='clip')
    for z in (1.62, 2.4):
        slab(k, slope(gl(1.5, z), A), (-.065, .065), (0, .075), (-.035, .035), 'gun', .01, 'clip')
    return tops, lid


def flank(k, s):
    """一侧：侧墙五块、裙板六块，中间露一道暗缝，挂座跨在缝上。"""
    k.part('hull')
    wx = lambda y: s * (2.05 - (y - 1.0) * .1)
    w = lambda z, y, h=0.0: Vector((wx(y) + s * h, y, z))
    wall = k.plate([w(-3.62, 1.0), w(3.3, 1.0), w(3.3, 1.35), w(1.3, 1.86), w(-3.62, 1.86)], (-s * .3, 0, 0), 'green', .04, [(w(z, 1.0), w(z, 1.86)) for z in CUT], .03, 'greyDark', .1, 'wall')
    k.number(wall, NO, w(-.15, 1.43), (0, 0, -s), (0, 1, 0), .56)
    top = lambda z: 1.86 - max(0, z - 1.3) * .255                                # 侧墙顶沿的高
    ends = (-3.62,) + CUT + (3.3,)
    k.bolts([w(z, y, .003) for a, b in zip(ends, ends[1:]) for z in (a + .13, b - .13) for y in (1.12, top(z) - .13) if y == 1.12 or top(z) > 1.5], (s, .1, 0), .042, .03)
    # 裙板
    x = s * 2.02
    k.plate([(x, .93, -3.56), (x, .93, 3.3), (x, .78, 3.3), (x, .45, 2.52), (x, .45, -3.2), (x, .72, -3.56)], (-s * .25, 0, 0), 'green', .035, [((x, .93, z), (x, .45, z)) for z in CUT + (-.15,)], .03, 'greyDark', .1, 'skirt')
    k.bolts([(x + s * .003, .54, z) for z in (-2.82, -1.42, -.27, .88, 2.04)], (s, 0, 0), .042, .03)
    for z in (-3.2, -1.75, -.95, .42, 1.55, 2.75):                               # 挂座：一块座板、一根销
        k.box((s * 2.015, .965, z), (.05, .17, .13), 'gun', .012, name='hanger')
    k.box((s * 1.93, .43, -.35), (.05, .1, 5.6), 'rubber', 0, name='flap')
    for z in (.7,):                                                         # 侧墙顶上的吊环
        k.pipe([(s * 1.84, 1.85, z - .07), (s * 1.84, 1.95, z - .07), (s * 1.84, 1.95, z + .07), (s * 1.84, 1.85, z + .07)], .018, 'steel', .04, 8, 'eye')
    # 通风百叶（后段，只在 +x）；排气百叶（前段，只在 -x），后面一道烟黑
    n, down = Vector((s, .1, 0)).normalized(), (s * .1, -1, 0)
    if s > 0:
        k.grille(w(-3.16 + s * .27, 1.66, .002), (0, 0, -s), down, (.54, .4), n, 4, 'greyDark')
    else:
        k.grille(w(1.3, 1.52, .002), (0, 0, 1), down, (.6, .3), n, 3, 'greyDark')
        k.stain(wall, w(.98, 1.42), (0, 0, 1), (0, 1, 0), (.9, .6), w(1.25, 1.4), [(0, 0, -.7), (0, .3, 0)], 'soot', .5, .6, 'soot')
    # 上下车：侧墙和裙板各一只脚窝
    for xx, y in ((wx(1.36) - s * .012, 1.36), (s * 2.005, .69)):
        k.box((xx, y, -2.0), (.05, .2, .5), 'pitch', 0, name='step')
        k.pipe([(xx + s * .025, y - .07, -2.23), (xx + s * .025, y - .07, -1.77)], .02, 'steel', 0, 8, 'step.bar')
    # 前灯和护框：两道竖弯、一道横档
    k.lamps((s * 1.25, 1.24, 3.34), aim=(s * .04, -.2, 1))
    for q in (-.21, .21):
        k.pipe([(s * 1.25 + q, 1.37, 3.24), (s * 1.25 + q, 1.38, 3.47), (s * 1.25 + q, 1.12, 3.47), (s * 1.25 + q, 1.1, 3.3)], .018, 'gun', .06, 8, 'lamp.guard')
    k.pipe([(s * 1.25 - .21, 1.355, 3.47), (s * 1.25 + .21, 1.355, 3.47)], .014, 'gun', 0, 8, 'lamp.guard')


def roof(k):
    """炮塔旁的甲板和载员舱顶。"""
    k.part('hull')
    tops = k.plate([(-1.64, DECK, 1.27), (1.64, DECK, 1.27), (1.64, DECK, -1.0), (-1.64, DECK, -1.0)], (0, -.12, 0), 'green', .035, name='deck')
    for s in S:
        k.plate([(s * .08, DECK, -1.08), (s * 1.64, DECK, -1.08), (s * 1.64, DECK, -3.5), (s * .08, DECK, -3.5)], (0, -.12, 0), 'green', .035, [((0, DECK, -2.7), (s * 2, DECK, -2.7))], .03, name='lid')
        for z in (-1.4, -3.1):
            k.box((s * 1.6, DECK + .03, z), (.12, .06, .26), 'gun', .01, name='lid.hinge')
        k.bolts([(s * x, DECK + .003, z) for x in (.2, 1.5) for z in (-1.2, -2.58, -3.38)], (0, 1, 0), .04, .028)
        for z in (-1.7, -2.12):
            look(k, s * 1.42, DECK, z, s)
        k.box((s * .16, DECK + .03, -2.2), (.1, .06, .3), 'gun', .01, name='lid.lock')
    k.hatch((-.78, DECK + .01, -1.75), r=.3, hinge=math.pi, bolts=6)
    for z in (-1.5, -2.2):
        k.pipe([(.8, DECK, z - .16), (.8, DECK + .09, z - .16), (.8, DECK + .09, z + .16), (.8, DECK, z + .16)], .02, 'steel', .04, 8, 'lid.grip')
    k.pipe([(1.82, 1.86, -1.6), (1.82, 2.08, -1.6), (1.82, 2.08, -2.7), (1.82, 1.86, -2.7)], .022, 'steel', .08, 8, 'rail')
    k.box((.78, DECK + .05, -3.1), (.7, .1, .36), 'greyDark', .025, name='vent')      # 三防通风罩：一只矮盒，顶上百叶
    k.grille((.5, DECK + .102, -3.22), (1, 0, 0), (0, 0, 1), (.56, .24), (0, 1, 0), 3, 'greyDark')
    for z in (.75,):                                                        # 加油口
        k.lathe((-1.45, DECK, z), (0, 1, 0), [(.12, 0), (.12, .035), (.085, .05), (0, .05)], 'greyDark', 20, name='cap')
    k.beacon((1.81, 1.86, -3.2), .8)
    k.lathe((0, DECK, 0), (0, 1, 0), [(1.03, 0), (1.03, .08), (.98, .1), (.98, .14)], 'gun', 64, name='ring')
    return tops


def rear(k):
    k.part('hull')
    k.plate([(-1.3, 1.74, -3.54), (1.3, 1.74, -3.54), (1.3, .56, -3.7), (-1.3, .56, -3.7)], (0, 0, .18), 'green', .045, [((x, 1.74, -3.54), (x, .56, -3.7)) for x in (-.1, .9)], .03, 'greyDark', .08, 'ramp')
    back = lambda x, y, h=0.0: Vector((x, y, -3.54 - (1.74 - y) * .1356 - h))
    k.bolts([back(x, y, .003) for x in (-1.18, -.22, 1.18) for y in (1.62, .7)], (0, .13, -1), .042, .03)
    k.pipe([(.72, 1.2, -3.61), (.72, 1.2, -3.68), (.72, .95, -3.715), (.72, .95, -3.645)], .02, 'steel', .04, 8, 'door.grip')
    k.box(back(.4, 1.5, .02), (.34, .16, .06), 'greenDark', .012, name='door.window')
    k.box(back(.4, 1.5, .052), (.26, .08, .01), 'glass', 0, name='door.glass')
    for y in (1.45, .85):
        k.box(back(.0, y, .015), (.2, .09, .05), 'gun', .01, name='door.hinge')
    for s in S:
        k.lathe((s * .9 - .2, .56, -3.61), (1, 0, 0), [(.1, 0), (.1, .4)], 'gun', 20, name='ramp.hinge')
        k.box((s * 1.36, 1.6, -3.56), (.14, .2, .14), 'greyDark', .02, name='ramp.lock')
        # 工具箱：跳板两边，和跳板下沿齐平；盖、两只扣
        k.box((s * 1.66, 1.2, -3.6), (.58, .42, .2), 'green', .03, name='tail.box')
        k.box((s * 1.66, 1.38, -3.61), (.6, .1, .22), 'greenDark', .015, name='tail.box.lid')
        for x in (1.52, 1.8):
            k.box((s * x, 1.31, -3.715), (.06, .12, .025), 'gun', .006, name='latch')
        k.box((s * 1.66, 1.6, -3.62), (.3, .13, .06), 'greyDark', .012, name='tail.case')
        k.box((s * 1.66, 1.6, -3.652), (.22, .07, .015), 'amber', 0, name='tail')
        k.box((s * B.TRACK, .74, -3.63), (.8, .42, .04), 'rubber', .01, name='mudflap')
        for q in (-.06, .06):                                                    # 车尾的拖车环
            k.box((s * .45 + q, .46, -3.56), (.04, .15, .16), 'gun', .008, name='tow.ear')
        k.pipe([(s * .45 - .1, .46, -3.6), (s * .45 + .1, .46, -3.6)], .03, 'steel', 0, 8, 'tow.pin')


def hull(k):
    k.part('hull')
    k.prism([(-.86, y, z) for z, y in ((-3.5, .5), (2.85, .45), (3.25, .8), (3.25, 1.14), (-3.5, 1.14))], (1.72, 0, 0), 'greenDark', .03, 'tub')
    k.prism([(-1.74, y, z) for z, y in ((-3.5, 1.14), (3.26, 1.14), (3.26, 1.24), (1.3, 1.73), (-3.5, 1.73))], (3.48, 0, 0), 'greenDark', 0, 'core')
    tops, lid = glacis(k)
    tops += roof(k)
    for s in S:
        flank(k, s)
    k.slash(tops + lid, SLASH, .7)
    rear(k)
    # 车首件照旧；加两只撑臂、两只拖车环、上沿的螺栓
    k.box((0, .7, 3.4), (1.64, .52, .4), 'gun', .03, name='ram.mount')
    k.ram(-W / 2, W / 2, .3, .96, RAM, t=.32, segs=5, lean=.06, body=W)
    for s in S:
        k.box((s * 1.25, .86, 3.42), (.24, .2, .34), 'gun', .02, name='ram.arm')
        shackle(k, (s * .82, .7, RAM + .02), .9)
    k.bolts([(-W / 2 + W / 5 * i + q, .963, RAM - .16) for i in range(5) for q in (W / 10,)], (0, 1, 0), .042, .03)


def turret(k):
    k.part('turret', (0, DECK, 0), 'hull')
    half = [(.46, 1.12), (1.0, .5), (1.0, -.8), (.66, -1.18)]
    ring = lambda d, y: [(sx * (x - d), y, z) for sx in S for x, z in half]
    k.wedge(ring(0, 1.95) + ring(.08, 2.44), 'greenDark', .03, 'core')
    top = k.plate([(-.38, 2.5, 1.1), (.38, 2.5, 1.1), (.92, 2.5, .48), (.92, 2.5, -.78), (.58, 2.5, -1.16), (-.58, 2.5, -1.16), (-.92, 2.5, -.78), (-.92, 2.5, .48)], (0, -.08, 0), 'green', .022, [((-2, 2.5, .04), (2, 2.5, .04))], .026, name='roof')
    k.number(top, NO, (0, 2.5, -.38), (-1, 0, 0), (0, 0, 1), .62)
    k.bolts([(sx * x, 2.503, z) for sx in S for x, z in ((.84, .42), (.84, .14), (.84, -.72), (.56, -1.06))], (0, 1, 0), .04, .028)
    for s in S:
        # 前脸：两块厚楔板，压在顶板下面；侧面的附加甲分两块
        q = [(s * .5, 2.0, 1.17), (s * 1.05, 2.0, .53), (s * .95, 2.41, .5), (s * .42, 2.41, 1.11)]
        k.plate(q, (-s * .06, 0, -.055), 'green', .022, name='brow')
        k.plate([(s * 1.12, 2.0, .44), (s * 1.12, 2.0, -.74), (s * 1.04, 2.46, -.74), (s * 1.04, 2.46, .44)], (-s * .12, 0, 0), 'green', .03, [((s * 1.12, 2.0, -.15), (s * 1.04, 2.46, -.15))], .026, name='cheek')
        k.bolts([Vector((s * (1.12 - (y - 2.0) * .174 + .003), y, z)) for y in (2.07, 2.38) for z in (.35, -.65)], (s, .17, 0), .036, .026)
        # 发烟弹筒：一排四只，装在前脸的座子上
        a, b, d = Vector((s * .97, 2.17, .67)), Vector((s * .71, 2.17, .97)), Vector((s * .72, .38, .62))
        smokes(k, a, b, 4, d, .043)
        k.wedge([p + Vector((0, y, 0)) + Vector((s * .75, 0, .65)) * h for p in (a, b) for y in (-.09, -.04) for h in (-.03, .1)], 'gun', .008, 'smoke.base')
        k.pipe([(s * .72, 2.5, -.98), (s * .72, 2.58, -.98), (s * .82, 2.58, -.87), (s * .82, 2.5, -.87)], .016, 'steel', .03, 8, 'eye')
    # 尾部弹箱和杂物框
    k.box((0, 2.2, -1.27), (1.3, .44, .34), 'greyDark', .03, name='bustle')
    for y in (2.08, 2.32):
        k.pipe([(-.62, y, -1.42), (-.62, y, -1.6), (.62, y, -1.6), (.62, y, -1.42)], .017, 'gun', .05, 8, 'rack')
    for x in (0,):
        k.pipe([(x, 2.08, -1.6), (x, 2.32, -1.6)], .014, 'gun', 0, 8, 'rack')
    k.box((.2, 2.2, -1.51), (.66, .2, .14), 'canvas', .04, name='roll')
    # 周视镜：转座、方头、短檐，顶还是 2.70；炮长镜在另一侧，矮一截
    k.lathe((.5, 2.5, .28), (0, 1, 0), [(.21, 0), (.21, .035), (.17, .05), (.17, .06)], 'gun', 28, name='sight.base')
    k.wedge([(.5 + x, y, .28 + z) for x, z in ((-.18, -.2), (.18, -.2), (.18, .13), (.12, .2), (-.12, .2), (-.18, .13)) for y in (2.555, 2.7)], 'greenDark', .02, 'sight')
    k.box((.5, 2.628, .484), (.2, .085, .014), 'glass', 0, name='sight.glass')
    k.wedge([(x, y, z) for x in (-.7, -.34) for y, z in ((2.5, .18), (2.5, .62), (2.61, .22), (2.61, .58))], 'greenDark', .02, 'sight.gunner')
    k.box((-.52, 2.56, .605), (.25, .07, .02), 'glass', 0, name='sight.glass')
    k.box((-.52, 2.62, .54), (.4, .025, .22), 'greenDark', .008, name='sight.brow')
    k.lathe((-.52, 2.5, -.92), (0, 1, 0), [(.06, 0), (.06, .05), (.035, .07), (.035, .2), (.012, .24), (.007, 1.5), (0, 1.5)], 'gun', 12, name='antenna')
    # 三联导弹箱：位置、尺寸照旧；顶上一道缝，四角螺栓，两侧扣，托架加一道转轴
    s = BOX
    a, b = sorted((s * 1.16, s * 1.98))
    m = -.05
    k.case((a, 2.07, -.75), (b, 2.43, .65), .08, 'green', 'greenDark', None, {'u': [((a, 2.43, m), (b, 2.43, m))], 'r': [((b, 2.07, m), (b, 2.43, m))], 'l': [((a, 2.07, m), (a, 2.43, m))]})
    k.bolts([(x, 2.433, z) for x in (a + .1, b - .1) for z in (-.63, .53)], (0, 1, 0), .036, .026)
    for z in (-.45, .35):
        latch(k, (s * 1.98, 2.32, z), s)
    for i in (-1, 0, 1):
        x, r = s * 1.57 + i * .215, .078
        k.lathe((x, 2.25, .65 - .075), (0, 0, 1), [(r + .02, 0), (r + .02, .06), (r + .004, .06), (r, .035), (r * .5, .04), (0, .045)], 'gun', 28, name='tube')
        k.lathe((x, 2.25, -.75 + .075), (0, 0, -1), [(r + .015, 0), (r + .015, .05), (r - .02, .05), (r - .03, -.1), (0, -.1)], 'gun', 20, name='tube.vent')
    k.box((s * 1.13, 2.25, -.05), (.12, .26, .8), 'greyDark', .02, name='box.arm')
    B.gun(k)
    # 炮：散热套上四道环，炮盾上并列机枪的射孔
    k.part('gun', (0, 2.4, .98), 'turret')
    for i in range(3):
        z = 2.13 + i * .12
        k.lathe((0, 2.4, z), (0, 0, 1), [(.057, 0), (.074, .006), (.074, .046), (.057, .052)], 'gun', 24, name='jacket.fin')
    k.lathe((.22, 2.36, 1.54), (0, 0, 1), [(.05, 0), (.05, .05), (.03, .05), (.03, .0), (0, .0)], 'gun', 16, name='coax')
    k.bolts([(sx * x, y, 1.565) for sx in S for x, y in ((.3, 2.45), (.3, 2.28))], (0, 0, 1), .036, .026)


def build(k):
    lean(k)
    k.part('hull')
    k.part('tracks', (0, 0, 0), 'hull')
    for s in S:
        k.track(s * B.TRACK, s, B.RUN, B.TW, top=1.14)
    hull(k)
    turret(k)
    if os.environ.get('CLAY'):
        k.clay()
