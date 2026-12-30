# 连枷（火箭车）· 美洲型 · 主页精细版（C-260）。白模是用户点过头的 types_us_v3.py 的 rain_us()（图 types-us-v3-sheet.jpg 第三行）：主尺寸、大形、部件名照它；这里只换成厚板、缝、漆、灯和少量小件。
# 标杆是铁砧 v5；规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 1.2 节、2.2 节。尺寸就是游戏里的米（size = 1）。x 右、y 上、z 朝前；行车方向的右侧是负 x。
# 一眼是这一家：平头卡车，多面体的装甲驾驶室压在前轴上；三轴大轮露在外面；车尾一只深灰的笼子托着一整只发射箱（2 × 4 八管），笼顶两根吊装梁。
# 漆：车体、驾驶室、发射箱是美洲型的沙黄（用户 12-30 选定，色值只在 livery.py；写 green / greenDark，coat 会换掉），车门用暗的一档，白车号才看得清（C-276）；笼子、吊装梁、托架、尾梁这些承力的件深灰黑。条和编号一律哑光白：白斜条横过箱顶和吊装梁，车号在箱侧和车门。
# 没有型号名、厂标、国徽、旗帜。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Matrix, Vector                                             # noqa: E402

import kit as K                                                                  # noqa: E402
from herd_us import latch, rail, shackle, slab, slope                            # noqa: E402
from livery import coat                                                          # noqa: E402  三个联邦的底色只写在那里

META = {'scale': 1.0, 'like': 'unit.rain.us', 'rest': {'box': (-.5, 0, 0)}, 'fine': {'dust': (.3, .7)}}
S = (-1, 1)
NO = '571'
R = .66                                                                          # 轮径 1.32，驾驶室顶高 2.62 的 50.4%
AX = (3.85, -1.35, -2.85)
OUT = 1.91                                                                       # 轮胎外侧面
HINGE, PIVOT = (0, 1.75, -3.0), (0, 1.5, -2.0)


def plank(k, x, y, z, mat='green', bev=.03, name='plank'):
    """一个方块：三个方向各给 (小, 大)。"""
    (x0, x1), (y0, y1), (z0, z1) = sorted(x), sorted(y), sorted(z)
    return k.box(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), mat, bev, name=name)


def hull(k):
    k.part('wheels')
    for z in AX:
        k.lathe((-1.3, R, z), (1, 0, 0), [(.14, 0), (.14, 2.6)], 'gun', 16, name='axle')
        for s in S:
            k.wheel((s * OUT, R + .02, z), s, R, .6, shoulder=True, **({'nuts': 0, 'lugs': 14} if k.flat else {'lugs': 22}))
    k.part('hull')
    plank(k, (-.95, .95), (.8, 1.3), (-3.8, 5.15), 'greyDark', .02, 'rails')
    plank(k, (-1.1, 1.1), (.55, 1.3), (2.95, 5.3), 'greyDark', .03, 'engine')
    # 平台：前后两块厚板，板边 0.12；盖在后轮上
    deck = k.plate([(-1.9, 1.45, -3.9), (1.9, 1.45, -3.9), (1.9, 1.45, 2.93), (-1.9, 1.45, 2.93)], (0, -.13, 0), 'green', .03, [((-2, 1.45, z), (2, 1.45, z)) for z in (1.35, -.48)], .03, name='deck')
    k.bolts([(s * 1.78, 1.453, z) for s in S for z in (1.22, -.35)], (0, 1, 0), .044, .016)
    for s in S:
        # 两轴之间：一只油箱、一只设备箱，和轮子外侧面齐平，都是外挂的厚板箱
        for z0, z1, y0, x1, n in ((-.45, 1.1, .6, 1.9, 'tank'), (1.25, 2.9, .72, 1.84, 'locker')):
            plank(k, (s * 1.0, s * (x1 - .1)), (y0 + .04, 1.3), (z0 + .05, z1 - .05), 'greenDark', 0, n + '.core')
            k.wedge([(s * x, y, z) for x, y in ((x1 - .16, y0), (x1 - .06, y0), (x1, y0 + .07), (x1, 1.29), (x1 - .16, 1.29)) for z in (z0, z1)], 'green', .035, n)
            for z in (z0 + .3, z1 - .3):
                latch(k, (s * x1, 1.17, z), s)
        plank(k, (s * 1.0, s * 1.88), (.5, .6), (-.36, 1.0), 'greyDark', .02, 'tank.strap')
        # 前轮：折板轮拱的前后两截（轮子上半被驾驶室下沿压着，下半全露）
        plank(k, (s * 1.3, s * 1.9), (.62, 1.3), (2.96, 3.04), 'rubber', .01, 'flap')
        for z in (-3.72, ):
            plank(k, (s * 1.33, s * 1.9), (.42, 1.3), (z, z + .05), 'rubber', .01, 'flap')
        # 驾驶室前角的灯箱
        k.wedge([(s * x, y, z) for x in (1.34, 1.9) for y, z in ((.8, 4.72), (.8, 5.28), (.92, 5.35), (1.3, 5.35), (1.3, 4.62))], 'greenDark', .03, 'corner')
        k.box((s * 1.62, 1.285, 5.3), (.54, .035, .24), 'greenDark', .01, name='corner.brow')
        k.lamps((s * 1.62, 1.16, 5.362), aim=(s * .04, -.2, 1))
    cab(k)
    # 车首件：深色厚梁，压低，和车一样宽；露出灯和格栅。白模的保险杠是竖着的一整块，尺寸不变
    k.ram(-1.94, 1.94, .55, 1.1, 5.62, .3, 5, .05, body=3.88)
    for s in S:
        shackle(k, (s * .78, .92, 5.66), 1.05)
        plank(k, (s * .5, s * .8), (.7, 1.0), (5.2, 5.36), 'gun', .02, 'ram.arm')
    k.grille((-1.0, 1.31, 5.33), (1, 0, 0), (0, -1, 0), (2.0, .32), (0, 0, 1), 4, 'greyDark')
    # 驾驶室后：进气和排气塔（右），液压和电源箱（左）
    plank(k, (-1.75, -1.15), (1.45, 2.3), (2.3, 2.9), 'greenDark', .03, 'stack')
    k.grille((-1.7, 2.2, 2.295), (1, 0, 0), (0, -1, 0), (.5, .5), (0, 0, -1), 6, 'greyDark')
    k.lathe((-1.45, 2.28, 2.6), (0, 1, 0), [(.14, 0), (.14, .12), (.1, .12), (.1, -.05), (0, -.05)], 'gun', 24, name='stack.pipe')
    plank(k, (-.2, 1.7), (1.45, 1.98), (1.52, 2.88), 'greenDark', .02, 'power.core')
    k.plate([(-.22, 2.05, 1.5), (1.72, 2.05, 1.5), (1.72, 2.05, 2.9), (-.22, 2.05, 2.9)], (0, -.1, 0), 'green', .03, [((.9, 2.05, 1.4), (.9, 2.05, 3))], .028, name='power.lid')
    k.plate([(1.72, 1.5, 1.54), (1.72, 1.5, 2.86), (1.72, 1.92, 2.86), (1.72, 1.92, 1.54)], (-.06, 0, 0), 'green', .025, name='power.door')
    for z in (1.85, 2.55):
        latch(k, (1.725, 1.82, z), 1)
    # 车尾横梁、尾灯
    plank(k, (-1.9, 1.9), (.8, 1.3), (-3.92, -3.8), 'greyDark', .03, 'tail')
    for s in S:
        k.box((s * 1.6, 1.06, -3.925), (.3, .1, .03), 'amber', 0, name='tail.lamp')
    # 上车的一处（给人尺度）：左侧驾驶室门下两级踏板、平台边一根扶手
    for y in (.86, 1.16):
        plank(k, (1.84, 1.96), (y, y + .045), (1.35, 1.8), 'steel', .01, 'step')
    rail(k, (1.8, 1.45, .55), (1.8, 1.45, -.3), (0, .32, 0), .024)


def cab(k):
    """多面体驾驶室：白模的八个角一个不动。芯是深绿，外面一面一块厚板；厚窗板鼓出来，窗框深灰。"""
    sec = [(1.7, 1.33, 2.95, 5.12), (1.78, 1.6, 2.95, 5.38), (1.78, 1.98, 2.95, 5.38), (1.54, 2.62, 3.1, 4.85)]                   # (半宽, 高, 后 z, 前 z) 四圈
    k.wedge([(s * (x - .07), y + (.05 if i == 0 else -.05 if i == 3 else 0), z) for i, (x, y, a, b) in enumerate(sec) for s in S for z in (a + .06, b - .08)], 'greenDark', 0, 'cab.core')
    def face(q, mat='green', t=.1, name='cab', cuts=(), bev=.03):
        q = [Vector(p) for p in q]
        c = sum(q, Vector()) / len(q)
        n = K.normal_of(q)
        if n.dot(c - Vector((0, 1.95, 4.1))) < 0:
            n = -n
        q = [p + (c - p).normalized() * .012 for p in q]                         # 每块往里收一线，块和块之间露一道深色的缝
        return k.plate(q, tuple(-n * t), mat, bev, cuts, .028, name=name), n
    for s in S:
        for i in range(3):
            (x0, y0, a0, b0), (x1, y1, a1, b1) = sec[i], sec[i + 1]
            face([(s * x0, y0, a0), (s * x0, y0, b0), (s * x1, y1, b1), (s * x1, y1, a1)], name='cab.side')
        # 车门：外挂的厚板，车号喷在上面；把手
        pn = slab(k, lambda x, y, z: Vector((s * (1.78 + y), x, z)), (1.62, 1.95), (0, .08), (3.45, 4.75), 'greenDark', .02, 'door', .02)
        k.number([K.Panel([Vector((s * 1.86, y, z)) for y, z in ((1.64, 3.47), (1.64, 4.73), (1.93, 4.73), (1.93, 3.47))], Vector((s, 0, 0)))], NO, (s * 1.86, 1.785, 4.3), (0, 0, -s), (0, 1, 0), .24)
        rail(k, (s * 1.86, 1.72, 3.6), (s * 1.86, 1.72, 3.82), (s * .06, 0, 0), .016)
        # 侧窗：窗框厚板，中间一块玻璃
        g = lambda t, z, o=0.0: Vector((s * (1.78 - .24 * t), 1.98 + .64 * t, z)) + Vector((s * .936, .351, 0)) * o
        window(k, [g(.14, 4.85), g(.14, 3.5), g(.84, 3.55), g(.84, 4.45)], Vector((s * .936, .351, 0)))
        # 两块外挂的厚风挡
        f = lambda t, x: Vector((x, 1.98 + .64 * t, 5.38 - .53 * t))
        window(k, [f(.14, s * .1), f(.14, s * 1.5), f(.86, s * 1.28), f(.86, s * .1)], Vector((0, .53, .64)).normalized())
        # 后视镜：短粗的一只，贴着角柱
        k.pipe([(s * 1.74, 2.14, 5.08), (s * 1.98, 2.2, 5.12)], .022, 'gun', 0, 8, 'mirror.arm')
        k.box((s * 2.0, 2.16, 5.12), (.1, .3, .16), 'greenDark', .02, name='mirror')
    for i in range(3):
        (x0, y0, _, b0), (x1, y1, _, b1) = sec[i], sec[i + 1]
        face([(-x0, y0, b0), (x0, y0, b0), (x1, y1, b1), (-x1, y1, b1)], name='cab.front')
    face([(-1.54, 2.62, 3.1), (1.54, 2.62, 3.1), (1.54, 2.62, 4.85), (-1.54, 2.62, 4.85)], name='cab.roof')
    # 风挡上的厚檐；舱盖、警戒灯、天线
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((1.6, 2.62, 4.3), (1.6, 2.74, 4.3), (1.6, 2.62, 4.96), (1.52, 2.68, 5.05), (1.52, 2.74, 5.05))], 'greenDark', .03, 'brow')
    k.hatch((-.6, 2.65, 3.72), (0, 1, 0), .36, 'green', math.pi, 0)
    k.beacon((1.2, 2.62, 3.4), .72)
    k.lathe((-1.32, 2.62, 3.28), (0, 1, 0), [(.06, 0), (.06, .05), (.035, .07), (.035, .2), (.012, .24), (.007, 1.5), (0, 1.5)], 'gun', 12, name='antenna')


def window(k, q, n):
    """一块外挂的厚窗：和车身同色的厚板鼓出（暗一档的话夜里和玻璃糊在一起）， 6 厘米（外沿同白模的窗板），玻璃只占上面一半多一点，是一条观察窗，不是民用车的大风挡。q：板的四个角，前两个在下沿。"""
    q = [Vector(p) for p in q]
    k.prism([p + n * .06 for p in q], tuple(-n * .1), 'green', .02, 'glass.frame')
    q = [q[0].lerp(q[3], .4), q[1].lerp(q[2], .4), q[2], q[3]]
    r = []
    for i, p in enumerate(q):                                                    # 四边各往里收 7 厘米
        a, b = (q[i - 1] - p).normalized(), (q[(i + 1) % 4] - p).normalized()
        r.append(p + (a + b) * (.07 / max(.3, a.cross(b).length)))
    k.prism([p + n * .066 for p in r], tuple(-n * .03), 'glass', 0, 'glass')


def launcher(k):
    k.part('launcher', PIVOT, 'hull')
    k.lathe((0, 1.45, -1.7), (0, 1, 0), [(1.3, 0), (1.3, .09), (1.24, .11), (1.24, .17), (0, .17)], 'greyDark', 64, name='table')
    lift = META['rest']['box'][0]
    for s in S:
        k.prism([(s * 1.5, 1.46, -3.7), (s * 1.5, 1.46, -.4), (s * 1.5, 1.75, -1.0), (s * 1.5, 2.1, -2.6), (s * 1.5, 2.1, -3.4)], (s * .3, 0, 0), 'greyDark', .04, 'cradle')     # 耳轴侧板 0.3 厚
        k.lathe((s * 1.8, HINGE[1], HINGE[2]), (s, 0, 0), [(.2, 0), (.2, .05), (.12, .07), (0, .07)], 'steel', 28, name='trunnion')
        k.bolts([(s * 1.803, y, z) for y, z in ((1.56, -3.5), (1.56, -.9), (1.98, -2.4))], (s, 0, 0), .044, .016)
        dy, dz = 1.76 - HINGE[1], -.35 - HINGE[2]                                # 箱底上撑杆顶着的那一点，随箱子抬起
        k.strut((s * .95, 1.7, -1.35), (s * .95, HINGE[1] + dy * math.cos(lift) - dz * math.sin(lift), HINGE[2] + dz * math.cos(lift) + dy * math.sin(lift)), .15)


def box(k):
    """发射箱：按放平的样子写，绕耳轴抬起 0.5 弧度由 META['rest'] 摆。"""
    k.part('box', HINGE, 'launcher')
    x1, y0, y1, z0, z1 = 1.3, 1.8, 2.8, -3.3, 1.45
    seams = (-2.56, -.86, .84)
    pod = k.case((-x1, y0, z0), (x1, y1, z1), .1, 'green', 'greenDark', .16,
                 {'u': [((-2, y1, z), (2, y1, z)) for z in seams], 'l': [((-x1, y0, z), (-x1, y1, z)) for z in seams], 'r': [((x1, y0, z), (x1, y1, z)) for z in seams]}, name='pod')
    tops = list(pod['u'])                                                      # 白斜条连着吊装梁的顶面一起刷，一道不断开
    for f, s in (('r', 1), ('l', -1)):
        k.number(pod[f], NO, (s * x1, 2.45, -1.71), (0, 0, -s), (0, 1, 0), .6)
        for z in (-.35, .5):                                                     # 箱侧两只吊装用的扣座
            k.box((s * 1.315, 2.66, z), (.05, .12, .2), 'gun', .01, name='lug.lift')
    # 箱口八只带盖的发射筒，箱尾八只喷口。管径按箱口里能放下的取：白模的 0.46 会被 0.1 厚的箱壁切掉一截
    r = .172
    for x in (-.9, -.3, .3, .9):
        for y in (2.1, 2.5):
            k.lathe((x, y, z1 - .16), (0, 0, 1), [(r + .025, 0), (r + .025, .13), (r + .003, .13), (r, .07), (r * .5, .08), (0, .085)], 'gun', 32, name='tube')
            k.lathe((x, y, z0 + .16), (0, 0, -1), [(r + .015, 0), (r + .015, .08), (r - .03, .08), (r - .05, -.15), (0, -.15)], 'gun', 20, name='vent')
    # 笼子：两根底梁、箱口一道门框、箱尾一道框、笼顶两根吊装梁，都是深灰
    for s in S:
        plank(k, (s * 1.3, s * 1.55), (1.7, 2.1), (-3.4, 1.25), 'greyDark', .035, 'cage.beam')
        plank(k, (s * 1.32, s * 1.55), (2.1, 2.95), (1.07, 1.25), 'greyDark', .03, 'cage.post')
        k.wedge([(s * x, y, z) for x in (.35, .72) for y, z in ((2.81, -3.35), (2.95, -3.35), (2.81, 1.5), (2.95, 1.6), (2.88, 1.6))], 'greyDark', .03, 'boom')
        tops.append(K.Panel([Vector((s * x, 2.95, z)) for x, z in ((.365, -3.33), (.705, -3.33), (.705, 1.58), (.365, 1.58))], Vector((0, 1, 0))))
        for z in (-2.9, .55):
            k.box((s * .535, 2.96, z), (.16, .05, .3), 'gun', .012, name='boom.pin')
        k.bolts([(s * 1.553, 1.9, z) for z in (-3.2, -1.2, 1.05)], (s, 0, 0), .044, .016)
    k.slash(tops, (0, -.9), .78)
    plank(k, (-1.55, 1.55), (2.81, 2.945), (1.07, 1.25), 'greyDark', .03, 'cage.bar')
    # 箱尾的框：上下两根横梁加两根立柱，中间让开喷口（抬起后最靠后的角在 -3.92，不出外廓）
    for y in ((1.7, 1.86), (2.72, 2.86)):
        plank(k, (-1.55, 1.55), y, (-3.45, -3.3), 'greyDark', .03, 'cage.back')
    for s in S:
        plank(k, (s * 1.3, s * 1.55), (1.86, 2.72), (-3.45, -3.3), 'greyDark', .03, 'cage.back')


def build(k):
    coat(k, 'us')
    k.part('hull')
    hull(k)
    launcher(k)
    box(k)
    if os.environ.get('CLAY'):
        k.clay()
