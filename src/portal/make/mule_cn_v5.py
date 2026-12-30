# 驮马（吉普）· 亚洲型 · 主页精细版 v5（C-281）。用户 12-30：亚洲的模型「相对于今天新做的欧美的精细程度已经不够了」。
# 大形全部照 mule.py（v4，用户同意过）：外廓、楔形引擎盖、窗缝、轮拱、车斗、武器站、白斜条、车号都没动，这里只加层次。没改的数和零件（车轮、弹药箱、引擎盖的面）从 mule.py 引用。
# 小件聚在五处，引擎盖前半、顶甲中间、车门的车号那一块留空：
#   1. 车头：引擎盖分三块（缝顺着楔收），盖扣、铰链、一小块散热百叶；格栅外加一圈框和两根竖护条；前灯护框；保险杠上两只拖车点和螺栓。格栅宽度、三道厚百叶照 ART-716 不动
#   2. 车门：两扇之间加外露铰链、第二只把手、板角螺栓；门槛上多一根撑；A 柱外一只摄像头
#   3. 轮拱：顶面和侧面一道分板缝、侧面螺栓、挡泥胶皮
#   4. 车斗：斗墙分板、挂架、一只工具箱、一只油桶、绑带；尾板铰链、把手、拖车环、尾灯护罩
#   5. 武器站：瞄准具、弹箱盖和扣、挡板螺栓、发烟弹筒、枪管散热环；顶甲一道横缝、扶手、雨刷
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Vector                                                     # noqa: E402

import mule as B                                                                 # noqa: E402
from herd_cn_v4 import lean                                                      # noqa: E402
from herd_eu import shackle, smokes                                              # noqa: E402
from rain_eu import bx, camera_pod, grab, latch, tow                             # noqa: E402

META = B.META
NO, S, ROOF, BELT, TOP, OUT, RING, SLASH, hood, side = B.NO, B.S, B.ROOF, B.BELT, B.TOP, B.OUT, B.RING, B.SLASH, B.hood, B.side
HN = Vector((0, 1, .21)).normalized()
DOWN = Vector((0, -.21, 1)).normalized()
hd = lambda x, z, h=0.0: Vector(hood(x, z)) + HN * h
UP = (0, 1, 0)


def front(k):
    k.part('hull')
    # 引擎盖：还是那一整张楔，中间一块能掀的盖，两条边板；缝跟着楔往前收
    top = k.plate([hood(-.8, 2.62), hood(.8, 2.62), hood(1.1, 1.0), hood(-1.1, 1.0)], (0, -.18, 0), 'green', .04, [(hd(s * .8, 1.0), hd(s * .56, 2.62)) for s in S] + [(hd(-2, 1.24), hd(2, 1.24))], .028, name='hood')
    k.bolts([hd(s * x, z, .003) for s in S for x, z in ((.98, 1.12), (.93, 1.36), (.69, 2.52))], HN, .042, .03)
    for s in S:
        k.wedge([hd(s * (.62 + a), z, h) for a in (-.075, .075) for z in (2.24, 2.34) for h in (0, .04)], 'greenDark', .008, 'latch')      # 盖扣，跨在缝上
        k.wedge([hd(s * .5 + a, z, h) for a in (-.1, .1) for z in (1.15, 1.33) for h in (0, .045)], 'greenDark', .01, 'hinge')            # 铰链
    k.grille(hd(-.56, 1.42, .004), (1, 0, 0), DOWN, (.4, .3), HN, 3, 'greyDark')
    k.pipe([hd(.12, 2.5), hd(.12, 2.5, .06), hd(.34, 2.5, .06), hd(.34, 2.5)], .016, 'steel', .03, 8, 'handle')
    # 车鼻：板角螺栓；格栅外一圈框、两根竖护条
    nose = k.plate([(-.8, 1.36, 2.6), (.8, 1.36, 2.6), (.8, .8, 2.7), (-.8, .8, 2.7)], (0, 0, -.2), 'green', .04, [((s * .46, 1.4, 2.593), (s * .46, .8, 2.7)) for s in S], .028, name='nose')
    n = Vector((0, .176, .984))
    k.grille((-.3, 1.23, 2.627), (1, 0, 0), (0, -.56, .1), (.6, .3), n, 3, 'greyDark')
    at = lambda x, y, h=0.0: Vector((x, y, 2.6 + (1.36 - y) * .1786)) + n * h
    for x in (-.1, .1):
        k.wedge([at(x + a, y, h) for a in (-.016, .016) for y in (.9, 1.26) for h in (.045, .075)], 'gun', 0, 'strap')
    k.bolts([at(s * x, y, .003) for s in S for x, y in ((.54, 1.27), (.72, 1.27), (.54, .93))], n, .042, .03)
    # 保险杠：照旧三段；两只拖车点、螺栓、上沿一道深色的防滑条
    k.wedge([(sx * .86, y, z) for sx in S for y in (.38, .86) for z in (2.95, 2.56)], 'iron', .05, 'ram')
    k.bolts([(s * x, y, 2.953) for s in S for x in (.12, .76) for y in (.48, .76)], (0, 0, 1), .046, .032)
    bx(k, (-.7, .7), (.855, .875), (2.72, 2.88), 'gun', 0, 'tread')
    for s in S:
        k.wedge([(s * x, y, z) for y in (.38, .86) for x, z in ((.88, 2.95), (1.49, 2.75), (1.49, 2.53), (.88, 2.56))], 'iron', .05, 'ram.side')
        tow(k, s * .44, .62, 2.952)
        shackle(k, (s * .44, .64, 2.93), .62)
        # 前灯：灯组照旧，外面一只护框
        k.lamps((s * 1.14, 1.04, 2.715), aim=(s * .04, -.2, 1))
        for q in (-.2, .2):
            k.pipe([(s * 1.14 + q, 1.17, 2.66), (s * 1.14 + q, 1.17, 2.81), (s * 1.14 + q, .93, 2.81), (s * 1.14 + q, .93, 2.7)], .017, 'gun', .05, 8, 'lamp.guard')
        k.pipe([(s * 1.14 - .2, 1.155, 2.81), (s * 1.14 + .2, 1.155, 2.81)], .013, 'gun', 0, 8, 'lamp.guard')
    k.slash(top, SLASH, .58)


def flank(k, s):
    k.part('hull')
    # 轮拱：形状照旧；前后各一道分板缝、侧面螺栓、后沿一块胶皮
    x0, x1 = s * .74, s * OUT
    f = [(1.0, .7), (1.0, 1.56), (2.2, 1.49), (2.66, 1.24), (2.72, .84), (2.53, .84), (2.5, .98), (2.16, 1.26), (1.52, 1.26), (1.19, .96), (1.19, .7)]
    r = [(-1.0, .7), (-1.0, 1.55), (-2.52, 1.55), (-2.74, 1.38), (-2.74, .84), (-2.53, .84), (-2.5, .98), (-2.16, 1.26), (-1.52, 1.26), (-1.19, .96), (-1.19, .7)]
    for prof, zs in ((f, ((2.2, 1.49),)), (r, ((-2.2, 1.55),))):
        o = k.prism([(x0, y, z) for z, y in prof], (x1 - x0, 0, 0), 'green', .04, 'arch')
        for z, y in zs:
            k.groove(o, (x1, y + .06, z), (x1, 1.2, z), .026, .05, (s, 0, 0))
            k.groove(o, (s * .7, y, z), (s * 1.56, y, z), .026, .05, UP)
    k.bolts([(x1 + s * .003, y, z) for z, y in ((1.1, 1.44), (1.1, .82), (1.86, 1.4), (2.4, 1.24), (-1.1, 1.44), (-1.1, .82), (-1.86, 1.43), (-2.6, 1.3))], (s, 0, 0), .046, .032)
    for z in (1.02, -2.72):
        bx(k, (s * .96, s * 1.46), (.5, .84), (z - .02, z + .02), 'rubber', 0, 'mudflap')
    # 车门：0.2 厚的一整面，前后两扇
    d = k.plate([side(s, -.95, .5), side(s, .95, .5), side(s, .95, BELT), side(s, -.95, BELT)], (-s * .2, 0, 0), 'green', .04, [(side(s, .12, .5), side(s, .12, BELT)), (side(s, -2, .72), side(s, 2, .72))], .028, 'greyDark', .1, 'door')
    k.number(d, NO, side(s, -.41, 1.12), (0, 0, -s), UP, .42)
    q = lambda z, y, h=.003: Vector(side(s, z, y)) + Vector((s * h, 0, 0))
    k.bolts([q(z, y) for z, y in ((.84, 1.57), (.22, .82), (-.84, 1.57), (.02, .82), (-.84, .6), (.84, .6))], (s, .06, 0), .042, .03)
    for y in (.8, 1.42):                                                        # 前门的铰链，在前沿；后门的在后沿
        for z in (.8, -.84) if y < 1 else (.8,):
            a = q(z, y, 0)
            bx(k, (a.x - s * .02, a.x + s * .035), (y - .045, y + .045), (z - .08, z + .08), 'greyDark', .012, 'hinge')
    for z in (.2, -.12):
        a = q(z, 1.49 if z > 0 else 1.57, -.01)                                  # 后门的把手让开车号
        grab(k, a, a + Vector((0, 0, .22 if z > 0 else -.22)), (s, 0, 0), .07, .02)
    k.box((s * 1.1, .44, 0), (.4, .18, 1.9), 'greyDark', .03, name='sill')
    k.box((s * 1.4, .42, .02), (.2, .07, 1.62), 'gun', .012, name='step')
    for z in (-.66, .02, .7):
        k.box((s * 1.33, .45, z), (.14, .1, .06), 'gun', .008, name='step.arm')
    camera_pod(k, (s * 1.16, 1.79, .8), s)


def cab(k):
    B_cab(k)
    # 雨刷压在前窗缝上；顶甲边上的扶手两侧都有
    for s in S:
        k.pipe([(s * .16, BELT + .0, .955), (s * .62, BELT + .15, .85)], .011, 'gun', 0, 6, 'wiper')
        k.pipe([(s * 1.12, ROOF, .3), (s * 1.12, ROOF + .13, .3), (s * 1.12, ROOF + .13, -.42), (s * 1.12, ROOF, -.42)], .022, 'steel', .06, 8, 'rail')
        k.pipe([(s * .72, ROOF, -.94), (s * .72, ROOF + .07, -.94), (s * .86, ROOF + .07, -.94), (s * .86, ROOF, -.94)], .016, 'steel', .03, 8, 'eye')


def B_cab(k):
    """乘员舱：窗缝、柱子照 mule.py；顶甲加一道横缝，螺栓放在缝的角上。"""
    k.part('hull')
    plate, bolts, pipe = k.plate, k.bolts, k.pipe
    cuts = [((-2, ROOF, .24), (2, ROOF, .24))]
    old = {a: k.__dict__.get(a) for a in ('plate', 'bolts', 'pipe')}
    k.plate = lambda pts, drop, mat='green', bevel=.03, c=(), *a, name='plate', **q: plate(pts, drop, mat, .04, cuts if name == 'roof' else c, .028, name=name)
    k.bolts = lambda pts, *a: bolts([(s * x, ROOF + .003, z) for s in S for x, z in ((1.13, .46), (1.13, .12), (1.13, -.92), (.82, .72))], UP, .042, .03)
    k.pipe = lambda *a, **q: None                                                # 扶手在 cab() 里两侧一起做
    B.cab(k)
    for a, v in old.items():                                                     # 还原（glb 时 bolts 是 lean() 换过的）
        if v is None:
            del k.__dict__[a]
        else:
            setattr(k, a, v)


def bed(k):
    k.part('hull')
    k.box((0, 1.33, -1.85), (2.3, .1, 1.7), 'pitch', 0, name='bed.floor')
    for s in S:
        w = lambda z, y, h=0.0: Vector((s * (1.3 - (y - 1.5) * .107 + h), y, z))
        k.plate([w(-1.04, 1.5), w(-1.04, 1.78), w(-2.7, 1.78), w(-2.7, 1.5)], (-s * .2, 0, 0), 'green', .035, [(w(-1.87, 1.4), w(-1.87, 1.9))], .028, name='bed.wall')
        for z in (-1.12, -2.62):
            latch(k, w(z, 1.7), (s, 0, 0))
        # 轮拱顶上的搁架：前半一只工具箱，后半一只扁油桶（右侧）或一捆帆布（左侧），各一道绑带
        k.box((s * 1.385, 1.645, -1.5), (.16, .17, .5), 'greenDark', .02, name='tool.box')
        k.box((s * 1.385, 1.735, -1.5), (.175, .035, .52), 'green', .01, name='tool.lid')
        for z in (-1.36, -1.64):
            latch(k, (s * 1.468, 1.7, z), (s, 0, 0), s=.75)
        if s > 0:
            k.box((1.385, 1.65, -2.24), (.16, .2, .46), 'greenDark', .035, name='can')
            k.lathe((1.385, 1.74, -2.08), UP, [(.035, 0), (.035, .035), (0, .035)], 'gun', 12, name='can.cap')
        else:
            k.box((-1.385, 1.64, -2.24), (.16, .17, .5), 'canvas', .06, name='roll')
        for z in (-2.12, -2.36):
            k.box((s * 1.385, 1.655, z), (.175, .215, .035), 'gun', 0, name='strap')
        k.pipe([w(-1.96, 1.77, -.1), w(-1.96, 1.86, -.1), w(-2.5, 1.86, -.1), w(-2.5, 1.77, -.1)], .018, 'steel', .04, 8, 'rail')
    gate = k.plate([(-1.28, 1.78, -2.74), (1.28, 1.78, -2.74), (1.28, .86, -2.8), (-1.28, .86, -2.8)], (0, 0, .2), 'green', .045, [((-.62, 1.78, -2.74), (-.62, .86, -2.8)), ((.62, 1.78, -2.74), (.62, .86, -2.8))], .03, 'greyDark', .1, 'gate')
    k.number(gate, NO, (0, 1.34, -2.77), (-1, 0, 0), UP, .42)
    k.box((0, .64, -2.71), (2.9, .4, .32), 'iron', .05, name='rear.beam')
    bz = lambda y: -2.74 - (1.78 - y) * .065
    k.bolts([(s * x, y, bz(y) - .003) for s in S for x in (.5, 1.18) for y in (1.68, .96)], (0, .06, -1), .042, .03)
    for s in S:
        k.box((s * 1.08, 1.2, -2.79), (.26, .15, .05), 'greyDark', .01, name='tail.case')
        k.box((s * 1.08, 1.2, -2.812), (.2, .08, .03), 'amber', 0, name='tail')
        k.box((s * .36, .92, bz(.92) - .02), (.22, .1, .06), 'gun', .01, name='hinge')
        latch(k, (s * .62, 1.68, bz(1.68)), (0, 0, -1))
        grab(k, (s * .82, 1.5, bz(1.5)), (s * 1.04, 1.5, bz(1.5)), (0, 0, -1), .06, .018)
        for q in (-.06, .06):
            k.box((s * .5 + q, .64, -2.9), (.04, .15, .12), 'gun', .008, name='tow.ear')
        k.pipe([(s * .5 - .1, .64, -2.92), (s * .5 + .1, .64, -2.92)], .03, 'steel', 0, 8, 'tow.pin')
        B.crate(k, 'crate' + ('0' if s < 0 else '1'), s * .53, 1.38, -1.88)


def station(k):
    """武器站照旧，往上加：瞄准具、弹箱盖、散热环、发烟弹筒。"""
    B.station(k)
    cx, y0, cz = RING
    k.part('turret', RING, 'hull')
    for s in S:
        k.bolts([(s * x, y, cz + .43 - (y - 2.2) * .3 + .003) for x, y in ((.16, 2.45), (.33, 2.63))], (0, .3, 1), .04, .028)
        smokes(k, (s * .6, y0 + .13, cz + .12), (s * .6, y0 + .13, cz - .1), 3, (s * .8, .45, .35), .036)
        k.box((s * .59, y0 + .07, cz + .01), (.1, .07, .34), 'gun', .01, name='smoke.base')
    k.part('gun', (0, 2.46, cz), 'turret')
    k.box((.2, 2.47, cz + .02), (.17, .2, .34), 'greyDark', .025, name='sight')     # 瞄准具：枪右边一只方盒，镜头朝前
    k.box((.2, 2.49, cz + .195), (.11, .1, .014), 'glass', 0, name='sight.glass')
    k.box((-.24, 2.55, cz - .02), (.28, .03, .48), 'greyDark', .008, name='ammo.lid')
    latch(k, (-.37, 2.5, cz - .02), (-1, 0, 0), s=.8)
    for i in range(3):
        k.lathe((0, 2.48, cz + .6 + i * .12), (0, 0, 1), [(.06, 0), (.072, .008), (.072, .045), (.06, .053)], 'greyDark', 18, name='jacket.fin')
    k.part('hull')


def build(k):
    lean(k)
    k.part('hull')
    k.prism([(-.9, y, z) for z, y in ((-2.62, .56), (-2.3, .42), (2.3, .42), (2.6, .56), (2.6, 1.0), (-2.62, 1.0))], (1.8, 0, 0), 'greyDark', .02, 'tub')
    k.prism([(-.92, y, z) for z, y in ((-2.6, .95), (2.56, .95), (2.56, 1.2), (.95, 1.55), (-2.6, 1.3))], (1.84, 0, 0), 'greenDark', 0, 'core')
    k.box((0, 1.1, -.01), (2.4, 1.14, 1.9), 'greenDark', 0, name='cab.core')
    front(k)
    for s in S:
        flank(k, s)
    cab(k)
    bed(k)
    station(k)
    B.wheels(k)
    if os.environ.get('CLAY'):
        k.clay()
