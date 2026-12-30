# 游隼（武装直升机）· 欧洲型 · 主页精细版（C-255）。
# 大形、比例、两层三片旋翼、尾部两块端板照用户 12-30 点过头的 v3 白模（owl_types_v3.py 的 build_eu），尺寸直接读那边的 EU 表，不另抄。
# 精细版加的：
#   机身分上下两色：下沿一圈深灰的浴盆，上面军绿，分界线从机头一路往尾巴上收；整块板按维护分段切开，缝底是深色的芯。
#   座舱：并排两座，一圈窗缝压在 0.2 厚的整块顶甲底下；风挡加厚框、中柱、下沿一条防弹板，两只雨刷；侧面舱门缝、把手、踏板。机头尖是一道不发光的观察窗（和亚洲型同一家）。
#   旋翼：桨叶是有厚薄的翼型，前缘包边，桨尖后掠；下层靠桅杆根上的一对倾斜盘和三根作动筒变距，上层靠两层之间的滑环和三根长拉杆变距：看得出两层各自怎么转、怎么变距。桨尖一道窄白环，夜里靠它看出旋翼有多大。
#   发动机短舱三段壳、进气唇口和整流锥、双层排气管；挂架、箍带、十九孔火箭筒、六管导弹；侧置机炮有炮架、供弹槽、前托架。
# 白斜条照规格单 1.2 节：两片短翼各一道，同向，不左右对称；机号在座舱侧甲和背甲。没有型号名、国别标记、旗帜和徽章，不用红色。
# 用法（照 owl_v8.py，经 stage.py）：环境变量 CLAY=1 换成白模漆，OWL_OLD=1 搭 v3 白模（同机位对比用），OWL_FLY=1 飞行姿态，OWL_PAIR=米 和铁砧 v5 并排，OWL_PHASE 停放时下层第一片桨叶的角度。
# 建议以后挪进 kit.py 的通用件（现在 owl_v8.py 里也各有一份）：seam、door、loft（翼型桨叶放样）、bar（贴面的框条）、shell（按截面分段、上下两色的机身壳）。
import math
import os

import bmesh
from mathutils import Vector

import livery
import owl_types_v3 as T

META = {'scale': 1.0, 'fine': {'dust': (.12, .5)}}
NO = '692'                                                                       # 机号
S = (-1, 1)
E = T.EU
FLY, PAIR = bool(os.environ.get('OWL_FLY')), float(os.environ.get('OWL_PAIR', '0'))
PHASE = float(os.environ.get('OWL_PHASE', '70'))
LIFT, NOSE_DOWN = 6.5, 6.0
UP = Vector((0, 1, 0))
C0, C1 = 1.2, 3.9                                                                # 座舱段的后端和前端
CAB = [(E['hw'] - .35, E['y0']), (E['hw'], E['y0'] + .38), (E['hw'], E['yt'] - .22), (E['hw'] - .25, E['yt'])]
MID = [(E['hm'] - .3, E['y0']), (E['hm'], E['y0'] + .35), (E['hm'], E['yt'] - .25), (E['hm'] - .2, E['yt'])]
END = [(.2, 1.72), (.28, 1.82), (.28, 2.16), (.2, 2.26)]
TIP = [(.42, 1.02), (.6, 1.14), (.6, 1.46), (.46, 1.58)]


# ---------- 通用小工具 ----------
def seam(k, a, b, n, w=.016, name='seam'):
    """面上一道细缝：贴在面上的薄条，不切板。"""
    a, b, n = Vector(a), Vector(b), Vector(n).normalized()
    s = (b - a).normalized().cross(n) * w / 2
    return k.prism([a - s + n * .006, a + s + n * .006, b + s + n * .006, b - s + n * .006], tuple(-n * .03), 'pitch', 0, name)


def door(k, o, u, v, n, latch=2, name='door'):
    """一块检修口盖：四道细缝加几只按扣。o 一只角，u、v 两条边。"""
    o, u, v, n = Vector(o), Vector(u), Vector(v), Vector(n).normalized()
    q = [o, o + u, o + u + v, o + v]
    for i in range(4):
        seam(k, q[i], q[(i + 1) % 4], n)
    uu, vv = u.normalized(), v.normalized()
    for i in range(latch):
        c = o + v - vv * .05 + u * ((i + .5) / latch)
        k.wedge([c + uu * x + vv * y + n * z for x in (-.035, .035) for y in (-.014, .014) for z in (-.01, .012)], 'gun', 0, name + '.latch')


def bar(k, a, b, n, w, t=.03, mat='greenDark', bevel=.02, name='bar'):
    """贴在面上的一根框条：从 a 到 b，宽 w，高出面 t。"""
    a, b, n = Vector(a), Vector(b), Vector(n).normalized()
    s = (b - a).normalized().cross(n).normalized() * w / 2
    return k.prism([a - s + n * t, a + s + n * t, b + s + n * t, b - s + n * t], tuple(-n * (t + .03)), mat, bevel, name)


def at(A, za, B, zb, t):
    """两个半截面之间 t 处的半截面和它的 z。"""
    return [(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t) for p, q in zip(A, B)], za + (zb - za) * t


def shell(k, A, za, B, zb, breaks=(), gap=.026, name='hull'):
    """按截面放样的一段机身壳：在 breaks（0 到 1）处切开，每段上面军绿、下面深灰，缝底是深色的芯。"""
    inner = []
    for t in (0, 1):
        h, z = at(A, za, B, zb, t)
        m = (h[0][1] + h[3][1]) / 2
        inner += T.sec([(x * .955, m + (y - m) * .955) for x, y in h], z)
    k.wedge(inner, 'gun', 0, name + '.core')
    ts, g = [0, *breaks, 1], gap / abs(zb - za) / 2
    for i, (t0, t1) in enumerate(zip(ts, ts[1:])):
        t0, t1 = t0 + (g if i else 0), t1 - (g if t1 < 1 else 0)
        up, lo = [], []
        for t in (t0, t1):
            h, z = at(A, za, B, zb, t)
            up += T.sec(h[1:], z)
            a, b = Vector(h[0]), Vector(h[1])
            lo += T.sec([tuple(a), tuple(b + (a - b).normalized() * .024)], z)
        k.wedge(up, 'green', .045, name)
        k.wedge(lo, 'greyDark', .04, name + '.tub')


def face(A, za, B, zb, i, t, h, s=1):
    """机身壳第 i 条边（1 = 侧面，2 = 肩上的斜面）上的一点：t 沿机身，h 沿边从下往上。"""
    q, z = at(A, za, B, zb, t)
    return Vector((s * (q[i][0] + (q[i + 1][0] - q[i][0]) * h), q[i][1] + (q[i + 1][1] - q[i][1]) * h, z))


def hatchway(k, seg, i, t0, t1, h0, h1, s, latch=2):
    """在机身壳上开一块口盖（角都落在面上）。"""
    a, b, c = (face(*seg, i, t, h, s) for t, h in ((t0, h0), (t1, h0), (t0, h1)))
    n = (b - a).cross(c - a)
    door(k, a, b - a, c - a, n if n.x * s > 0 else -n, latch)


# ---------- 机身 ----------
NOSE = (CAB, C1 + .02, TIP, E['nose'])
REAR = (MID, -1.42, END, -6.8)


def body(k):
    hw, y0, yt = E['hw'], E['y0'], E['yt']
    k.part('body')
    shell(k, CAB, C0, CAB, C1, (.5,), name='hull')
    shell(k, CAB, C0 - .025, MID, C0 - .7, name='waist')
    shell(k, MID, C0 - .725, MID, -1.4, (.5,), name='mid')
    shell(k, *REAR, (.27, .58, .86), name='rear')
    shell(k, *NOSE, (.62,), name='nose')
    for s in S:
        x = s * (hw + .07)
        wall = k.plate([(x, y0 + .38, C0 + .06), (x, y0 + .38, C1 - .06), (x, yt - .22, C1 - .06), (x, yt - .22, C0 + .06)], (-s * .2, 0, 0), 'green', .045,
                       [((x, y0, 2.55), (x, yt, 2.55))], .03, 'greyDark', .1, 'hull.wall')
        k.number(wall, NO, (x, 1.55, 3.2), (0, 0, -s), (0, 1, 0), .44)
        k.bolts([(x + s * .003, y, z) for y in (y0 + .47, yt - .31) for z in (1.35, 2.45, 2.65, 3.75)], (s, 0, 0), .036, .026)
        # 舱门：后半块侧甲就是门，缝、铰链、把手；下面的炮箱顶是踏板
        door(k, (x, 1.27, 1.45), (0, 0, .92), (0, .57, 0), (s, 0, 0), 0)
        for z in (1.6, 2.2):
            k.box((x + s * .012, 1.84, z), (.05, .07, .13), 'greenDark', .008, name='door.hinge')
        k.pipe([(x, 1.42, 1.62), (x + s * .05, 1.42, 1.62), (x + s * .05, 1.42, 1.86), (x, 1.42, 1.86)], .014, 'steel', .02, 8, 'door.handle')
        # 机头两侧各一只设备舱口盖；后机身两只，中间一片百叶
        hatchway(k, NOSE, 1, .08, .5, .2, .82, s)
        hatchway(k, REAR, 1, .05, .22, .25, .8, s)
        hatchway(k, REAR, 1, .31, .45, .2, .8, s, 1)
        a, b, c = face(*REAR, 1, .47, .78, s), face(*REAR, 1, .555, .78, s), face(*REAR, 1, .47, .3, s)
        n = (b - a).cross(c - a).normalized()
        n = n if n.x * s > 0 else -n
        k.grille(a + n * .004, b - a, c - a, ((b - a).length, (c - a).length), n, 5, 'gun')
        for t in (.02, .245, .29, .6, .84):
            k.bolts([face(*REAR, 1, t, h, s) for h in (.12, .9)], (s, 0, 0), .034, .024)
        k.bolts([face(*NOSE, 1, t, h, s) for t in (.58, .66) for h in (.12, .88)], (s, 0, .2), .034, .024)
        # 中段：加油口
        k.box((s * (E['hm'] + .006), 1.36, .1), (.02, .26, .3), 'greenDark', .008, name='filler')
        k.lathe((s * E['hm'], 1.36, .1), (s, 0, 0), [(.08, 0), (.08, .03), (0, .034)], 'gun', 16, name='filler.cap')
    # 机头尖：一道埋进去的深色观察窗，和亚洲型同一家
    z = E['nose']
    k.box((0, 1.33, z - .02), (.84, .17, .08), 'pitch', .01, name='nose.port.frame')
    k.box((0, 1.33, z + .016), (.74, .085, .03), 'glass', 0, name='nose.port')
    # 机头下的观瞄球：上面一圈座，朝前一大一小两只镜面
    k.lathe((0, 1.08, 4.7), (0, -1, 0), [(.36, 0), (.36, .12), (.32, .16)], 'greyDark', 32, name='eye.ring')
    k.lathe((0, .57, 4.7), UP, [(0, 0), (.17, .02), (.26, .1), (.3, .22), (.3, .4)], 'gun', 32, name='eye')
    k.box((-.05, .83, 4.98), (.27, .2, .06), 'greyDark', .015, name='eye.frame')
    k.box((-.05, .83, 5.014), (.2, .14, .01), 'glass', 0, name='eye.glass')
    k.lathe((.17, .83, 4.93), (.3, 0, 1), [(.055, 0), (.055, .06), (.042, .06), (.042, .04), (0, .04)], 'greyDark', 16, name='eye.lens')
    # 前灯：机头下颌两侧各一组；上面各一根空速管
    for s in S:
        k.lamps((s * .74, 1.0, 5.2), aim=(s * .14, -.16, 1), box='greyDark')
        k.pipe([(s * .5, 1.55, 5.2), (s * .5, 1.63, 5.26), (s * .5, 1.63, 5.62)], .013, 'steel', .03, 8, 'probe')
    # 尾端：琥珀尾灯、弹簧尾橇
    k.box((0, 1.99, -6.815), (.3, .2, .05), 'gun', .01, name='tail.box')
    k.box((0, 1.99, -6.845), (.2, .08, .02), 'amber', 0, name='tail.lamp')
    k.box((0, 1.6, -6.5), (.2, .3, .5), 'gun', .02, name='skid')
    k.pipe([(0, 1.5, -6.35), (0, 1.36, -6.6), (0, 1.38, -6.85)], .04, 'steel', .1, 10, 'skid.shoe')
    # 刀形天线：机背一片，机腹一片
    for y, y1, z in ((2.2, 2.46, -4.5), (1.24, .98, -3.0)):
        k.wedge([(x, y, z + e) for x in (-.03, .03) for e in (-.14, .16)] + [(x, y1, z + e) for x in (-.015, .015) for e in (-.18, -.02)], 'greyDark', .01, 'blade.antenna')


def cockpit(k):
    yt = E['yt']
    ntop = lambda z: yt - (z - C1) * (yt - 1.58) / (E['nose'] - C1)
    k.wedge([(sx * x, y, z) for sx in S for x, y, z in ((.92, yt - .05, 1.35), (.92, 2.52, 1.35), (.92, yt - .05, 3.75), (.92, 2.52, 3.75), (.62, ntop(4.8) - .02, 4.8))], 'glass', 0, 'slit')
    k.plate([(-1.0, 2.72, C0), (1.0, 2.72, C0), (1.0, 2.72, 3.6), (.72, 2.72, 3.95), (-.72, 2.72, 3.95), (-1.0, 2.72, 3.6)], (0, -.2, 0), 'green', .045, name='brow')
    k.box((0, 2.32, C0 + .1), (1.92, .5, .24), 'green', .03, name='cab.back')
    k.bolts([(sx * x, 2.724, z) for sx in S for x, z in ((.9, 1.32), (.9, 3.5), (.64, 3.84))], UP, .036, .026)
    for s in S:                                                                  # 顶甲上两只并排的逃生口
        door(k, (.1 if s > 0 else -.74, 2.72, 1.72), (.64, 0, 0), (0, 0, 1.0), UP, 2, 'escape')
        k.pipe([(s * .9, 2.72, 2.0), (s * .9, 2.79, 2.0), (s * .9, 2.79, 2.6), (s * .9, 2.72, 2.6)], .016, 'gun', .04, 8, 'grab')
    # 风挡：中柱（同白模）、两边厚框、下沿一条防弹板、两只雨刷
    k.wedge([(sx * .07, y, z) for sx in S for y, z in ((2.56, 3.76), (2.4, 3.62), (ntop(4.84) + .05, 4.84), (ntop(4.74) - .06, 4.74))], 'green', .02, 'post')
    a, b = Vector((.92, 2.52, 3.75)), Vector((.62, ntop(4.8) - .02, 4.8))
    d = b - a
    n = Vector((0, 1.05, .711)).normalized()
    p = lambda x, t: Vector((x * (a.x + d.x * t), a.y + d.y * t, a.z + d.z * t))
    k.prism([p(-1, .8) + n * .035, p(1, .8) + n * .035, p(1, 1.03) + n * .035, p(-1, 1.03) + n * .035], tuple(-n * .09), 'green', .03, 'screen.guard')
    k.bolts([p(x, .92) + n * .037 for x in (-.9, -.2, .2, .9)], n, .034, .024)
    for s in S:
        bar(k, p(s * .95, 0), p(s * .95, .84), n, .085, .03, 'green', .02, 'screen.rail')
        bar(k, p(s, .02) - UP * .02, p(s, 1) - UP * .02, (s * 1.05, .1, .3), .06, .02, 'green', .015, 'screen.side')
        k.pipe([p(s * .3, .8) + n * .05, p(s * .3, .76) + n * .055, p(s * .62, .3) + n * .02], .011, 'gun', 0, 6, 'wiper')
        k.pipe([p(s * .52, .2) + n * .014, p(s * .74, .42) + n * .014], .012, 'rubber', 0, 6, 'wiper.blade')
        # 侧窗缝：下面一条压边，三根立柱
        k.box((s * .92, 2.145, 2.55), (.12, .1, 2.44), 'green', .02, name='sill')
        for z, w in ((3.73, .1), (2.55, .09), (1.45, .1)):
            k.box((s * .925, 2.35, z), (.05, .36, w), 'greenDark', .012, name='slit.post')
    k.box((.8, 2.74, 1.5), (.1, .06, .1), 'gun', .01, name='whip.base')
    k.pipe([(.8, 2.72, 1.5), (.8, 3.3, 1.36)], .014, 'gun', 0, 6, 'whip')


def engines(k):
    DT = E['dt']
    r, x0, y = .38, .9, 2.3
    flat, tall = r * math.cos(math.pi / 8), r * math.sin(math.pi / 8)            # 八边短舱朝外那一面：离轴多远，半高
    for s in S:
        c = lambda z: (s * x0, y, z)
        k.lathe(c(-2.24), (0, 0, 1), [(r * .7, 0), (r * .93, .22), (r * .93, 2.96)], 'gun', 8, 35, 'nacelle.core', .5)
        k.lathe(c(-2.3), (0, 0, 1), [(r * .76, 0), (r, .2), (r, .86)], 'green', 8, 35, 'nacelle', .5)
        k.lathe(c(-1.415), (0, 0, 1), [(r, 0), (r, 1.4)], 'green', 8, 35, 'nacelle', .5)
        k.lathe(c(.01), (0, 0, 1), [(r, 0), (r, .75), (r * .8, .89), (r * .66, .89), (r * .6, .6)], 'green', 8, 35, 'nacelle', .5, True)
        # 进气口：唇口里一圈暗腔，正中一只整流锥，四片支板
        k.lathe(c(.73), (0, 0, 1), [(r * .68, 0), (0, .01)], 'pitch', 24, name='intake.dark')
        k.lathe(c(.72), (0, 0, 1), [(.15, 0), (.15, .22), (.1, .38), (0, .47)], 'gun', 24, name='intake')
        for i in range(4):
            a = math.pi / 4 + i * math.pi / 2
            k.wedge([(s * x0 + math.cos(a) * q - math.sin(a) * e, y + math.sin(a) * q + math.cos(a) * e, z) for q in (.12, .25) for e in (-.01, .01) for z in (.78, .87)], 'steel', 0, 'intake.vane')
        # 排气管：外罩、内管、烟黑、锥
        ax, o = Vector((s * .7, .12, -1)).normalized(), Vector((s * .98, 2.3, -2.2))
        k.lathe(o, ax, [(.31, 0), (.31, .34), (.285, .36), (.285, .1)], 'greenDark', 24, name='exhaust.shroud', open_=True)
        k.lathe(o, ax, [(.27, 0), (.27, .56), (.235, .56), (.225, .16), (0, .16)], 'gun', 28, name='exhaust')
        k.lathe(o + ax * .2, ax, [(.226, 0), (.226, .01), (0, .01)], 'soot', 24, name='exhaust.dark')
        k.lathe(o + ax * .2, ax, [(.09, 0), (.07, .16), (.02, .27), (0, .275)], 'gun', 16, name='exhaust.cone')
        # 短舱朝外的面：一块维护口盖、一片百叶、螺栓、两圈箍
        X = s * (x0 + flat)
        door(k, (X, y - tall + .03, -1.3), (0, 0, .8), (0, 2 * tall - .06, 0), (s, 0, 0), 2, 'nacelle.door')
        k.grille((X + s * .004, y + tall - .05, -.34), (0, 0, 1), (0, -1, 0), (.3, 2 * tall - .1), (s, 0, 0), 4, 'gun')
        k.bolts([(X + s * .002, y + e, z) for e in (-.09, .09) for z in (-2.0, -1.53, .1, .66)], (s, 0, 0), .034, .024)
        for z in (-1.43, 0):
            k.lathe(c(z - .035), (0, 0, 1), [(r * .98, 0), (r + .012, .01), (r + .012, .06), (r * .98, .07)], 'greenDark', 8, 35, 'nacelle.band', .5)
        k.wedge([(s * x, yy, z) for x, yy in ((.5, 1.98), (.86, 1.98), (.5, 2.2), (1.02, 2.08)) for z in (-1.7, .3)], 'greyDark', .03, 'nacelle.arm')
    k.box((0, 2.4, -.72), (1.1, .64, 3.56), 'greyDark', .03, name='spine')
    deck = k.plate([(-.72, DT, -2.6), (.72, DT, -2.6), (.72, DT, 1.12), (-.72, DT, 1.12)], (0, -.16, 0), 'green', .05, [((-2, DT, -.72), (2, DT, -.72))], .03, 'greyDark', .08, 'deck')
    k.number(deck, NO, (0, DT, -1.66), (-1, 0, 0), (0, 0, 1), .66)
    k.bolts([(sx * .62, DT + .004, z) for sx in S for z in (-2.48, -.86, -.58, 1.0)], UP, .04, .03)
    # 背甲后面一段斜下去的整流块，上面一片散热百叶
    a, b = Vector((0, 2.66, -2.48)), Vector((0, 2.2, -3.5))
    k.wedge([(sx * x, yy, z) for sx in S for x, yy, z in ((.52, 2.1, a.z), (.52, a.y, a.z), (.3, 2.14, b.z), (.3, b.y, b.z))], 'greyDark', .03, 'spine.rear')
    dn = (b - a).normalized()
    k.grille(a + dn * .3 - Vector((.24, 0, 0)), (1, 0, 0), dn, (.48, .4), (0, -dn.z, dn.y), 6, 'gun')


def wings(k):
    """中置长短翼：翼、翼尖舱、挂架和弹药的位置照白模。"""
    x0, xt = E['hm'] - .1, 3.15
    wy = lambda x: 1.78 - (x - x0) * .07
    tops = []
    for s in S:
        tops += k.plate([(s * x0, wy(x0), .7), (s * xt, wy(xt), .25), (s * xt, wy(xt), -.85), (s * x0, wy(x0), -1.0)], (0, -.34, 0), 'green', .05,
                        [((s * x0, wy(x0), -.66), (s * xt, wy(xt), -.55))], .026, 'greyDark', .07, 'wing')      # 一道缝：后缘的襟翼
        k.bolts([(s * x, wy(x) + .003, z) for x, z in ((1.42, .44), (1.42, -.5), (3.02, .16), (3.02, -.44))], (s * .07, 1, 0), .036, .026)
        k.wedge([(s * x, y, z) for x, y in ((E['hm'] - .04, 1.36), (E['hm'] - .04, 1.9), (E['hm'] + .24, 1.8), (E['hm'] + .1, 1.4)) for z in (-1.1, .84)], 'greenDark', .03, 'wing.root')
        # 翼尖长舱：同白模的外形，后段外侧是一格格的干扰弹，前端一只告警镜
        yt = wy(xt)
        tip = lambda z0, z1, mat='greenDark', e=0: k.wedge([(s * x, y, z) for x in (xt - .04 + e, xt + .34 - e) for y in (yt - .44 + e, yt + .06 - e) for z in (z0, z1)], mat, .03, 'tip')
        tip(-1.25, -.42)
        tip(-.395, .45)
        tip(-.5, -.3, 'gun', .025)
        k.wedge([(s * x, y, .47) for x in (xt - .04, xt + .34) for y in (yt - .44, yt + .06)] + [(s * (xt + .15 + dx), yt - .19 + dy, 1.0) for dx in (-.08, .08) for dy in (-.1, .1)], 'greenDark', .03, 'tip.nose')
        k.box((s * (xt + .15), yt - .19, 1.005), (.12, .15, .03), 'glass', .006, name='tip.glass')
        X = s * (xt + .34)
        k.box((X, yt - .19, -.84), (.02, .34, .56), 'gun', .006, name='flare.tray')
        for i in range(5):
            for j in range(3):
                k.box((X + s * .009, yt - .19 + (j - 1) * .1, -.84 + (i - 2) * .1), (.012, .072, .072), 'pitch', 0, name='flare')
        k.bolts([(X + s * .002, yt - .19 + e, z) for e in (-.17, .17) for z in (-.32, .36)], (s, 0, 0), .034, .024)
        k.box((s * (xt + .15), yt - .1, -1.262), (.14, .12, .04), 'amber', 0, name='tip.lamp')
        # 里侧挂架：十九孔的火箭筒
        px = 1.7
        py = wy(px) - .34
        k.box((s * px, py - .1, -.15), (.36, .26, 1.2), 'greyDark', .02, name='pylon')
        k.wedge([(s * (px + e), py + h, z) for e in (-.14, .14) for h, z in ((.02, .44), (-.22, .44), (-.02, .72), (-.22, .84))], 'greyDark', .02, 'pylon.nose')
        o = Vector((s * px, py - .52, -1.2))
        q = lambda z: o + Vector((0, 0, z))
        k.lathe(o, (0, 0, 1), [(.2, 0), (.32, .12), (.32, .7)], 'green', 32, name='pod')
        k.lathe(q(.72), (0, 0, 1), [(.32, 0), (.32, 1.28), (.31, 1.31)], 'green', 32, name='pod')
        k.lathe(q(.5), (0, 0, 1), [(.3, 0), (.3, .5)], 'gun', 32, name='pod.core')
        k.lathe(q(2.02), (0, 0, 1), [(.31, 0), (.3, .03), (.25, .2), (0, .2)], 'greyDark', 32, name='pod.nose')
        for i in range(19):                                                      # 筒口：中间一根、里圈六根、外圈十二根
            rr, a = (0, 0) if not i else (.098, i / 6 * math.tau) if i < 7 else (.19, (i - 7) / 12 * math.tau)
            e = q(2.215) + Vector((math.cos(a) * rr, math.sin(a) * rr, 0))
            k.lathe(e, (0, 0, 1), [(.04, 0), (.04, .022), (.031, .022), (.031, .008)][:3 if k.flat else 4], 'steel', 12, name='rocket.tube', open_=True)      # flat：网页上一个筒口只有几个像素，省掉孔壁，孔底只留一片
            k.lathe(e, (0, 0, 1), [(.032, .01), (0, .011)] if k.flat else [(.032, 0), (.032, .01), (0, .011)], 'pitch', 10, name='rocket.hole', open_=k.flat)
        for z in (.34, 1.5):
            k.lathe(q(z), (0, 0, 1), [(.32, 0), (.332, .008), (.332, .06), (.32, .068)], 'gun', 32, name='pod.strap')
        # 外侧挂架：两排三根的导弹筒
        px = 2.45
        py = wy(px) - .34
        k.box((s * px, py - .1, -.2), (.34, .26, 1.0), 'greyDark', .02, name='pylon')
        k.wedge([(s * (px + e), py + h, z) for e in (-.13, .13) for h, z in ((.02, .29), (-.18, .29), (-.02, .52), (-.18, .6))], 'greyDark', .02, 'pylon.nose')
        k.box((s * px, py - .2, -.2), (.74, .1, 1.1), 'greyDark', .02, name='rack')
        for i in (-1, 0, 1):
            for j in (0, 1):
                o = Vector((s * (px + i * .23), py - .36 - j * .23, -1.05))
                k.lathe(o, (0, 0, 1), [(.085, 0), (.1, .03), (.1, 1.7), (.078, 1.7), (.078, 1.62)], 'green', 20, name='tube')
                k.lathe(q(1.6), (0, 0, 1), [(.08, 0), (.05, .06), (0, .08)], 'greyDark', 16, name='tube.nose')
                k.lathe(q(1.64), (0, 0, 1), [(.1, 0), (.108, .006), (.108, .062), (.078, .062)], 'steel', 20, name='tube.ring', open_=True)
                k.lathe(q(.02), (0, 0, -1), [(.07, 0), (.07, .05), (0, .05)], 'gun', 14, name='tube.back')
        for z in (-.75, .32):                                                    # 箍住六根筒的两只夹框
            k.box((s * px, py - .475, z), (.74, .5, .09), 'greyDark', .015, name='rack.clamp')
        k.pipe([(s * (px - .12), py - .02, -.66), (s * (px - .12), py - .16, -.86), (s * (px - .12), py - .3, -.98)], .02, 'rubber', .06, 8, 'cable')
    k.slash(tops, (2.0, -.2), .66)                                               # 两片翼各一道，同向（规格单 1.2 节：不左右对称）
    k.slash(tops, (-2.0, -.2), .66)


def tail(k):
    """一道平尾、两块厚端板：外形同白模；平尾带升降舵缝，端板带方向舵缝。"""
    k.plate([(-1.75, 2.14, -5.6), (1.75, 2.14, -5.6), (1.75, 2.14, -6.75), (-1.75, 2.14, -6.75)], (0, -.16, 0), 'green', .04, [((-2, 2.14, -6.4), (2, 2.14, -6.4))], .026, 'greyDark', .05, 'stab')
    for s in S:
        x = s * 1.85
        k.plate([(x, y, z) for z, y in ((-5.35, 1.45), (-5.95, 2.9), (-6.85, 2.9), (E['tail'], 1.45))], (-s * .2, 0, 0), 'green', .04, [((x, 1.45, -6.62), (x, 2.9, -6.52))], .028, 'greyDark', .07, 'fin')
        for y in (1.75, 2.6):                                                    # 舵的铰链
            k.box((x + s * .012, y, -6.62 + (y - 1.45) * .07), (.04, .08, .2), 'greenDark', .01, name='fin.hinge')
        k.bolts([(x + s * .003, y, z) for y, z in ((1.6, -5.56), (1.6, -6.48), (2.76, -6.04), (2.76, -6.42))], (s, 0, 0), .036, .026)
        k.wedge([(s * xx, y, z) for xx, y in ((1.28, 2.14), (1.66, 2.14), (1.66, 2.42)) for z in (-6.3, -5.75)], 'greenDark', .02, 'fin.gusset')
        k.bolts([(s * xx, 2.143, z) for xx, z in ((.5, -5.7), (1.5, -5.7), (.5, -6.28))], UP, .034, .024)
    k.beacon((0, 2.24, -6.3), .6)


# ---------- 旋翼 ----------
FOIL = [(.5, 0), (.43, .3), (.25, .5), (-.1, .42), (-.5, .07), (-.5, -.07), (-.1, -.34), (.25, -.42), (.43, -.28)]      # 翼型：前缘（+）厚而圆，后缘薄
EDGE = [(.507, 0), (.435, .34), (.34, .49), (.34, -.42), (.435, -.32)]           # 前缘包边
R, CH = E['R'], E['chord']
# 站位：离桨毂中心多远、弦长 ÷ CH、厚、往后移多少、往下折多少。桨尖最后一米后掠 0.3，梢弦 0.55，同白模；厚也接近白模的 0.09：第一版梢厚 0.045，夜里侧着看细得像铁丝
BLADE = [(.98, .5, .11, 0, 0), (1.12, .56, .11, 0, 0), (1.5, 1, .1, 0, 0), (2.6, 1, .1, 0, 0), (3.7, 1, .1, 0, 0), (4.8, 1, .1, 0, 0), (R - 1.0, 1, .096, 0, 0),
         (R - .55, .83, .086, .165, .012), (R - .1, .6, .074, .375, .035), (R, .5, .062, .425, .045)]


def loft(k, rows, foil, at_, mat, name):
    """沿桨叶一站一站放样：at_(站, 弦向, 高) 给出点。"""
    bm = bmesh.new()
    vs = [[bm.verts.new(at_(q, c * q[1], h * q[2])) for c, h in foil] for q in rows]
    n = len(foil)
    for a, b in zip(vs, vs[1:]):
        for i in range(n):
            bm.faces.new([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])
    bm.faces.new(vs[0][::-1])
    bm.faces.new(vs[-1])
    return k._obj(name, bm, mat, 0, smooth=32)


def layer(k, y, phase, spin, ring_y, ring_r):
    """一层三片：夹板、变距套、桨叶，加上从 ring_y 高的环上伸来的变距拉杆。spin 转向，上下两层相反。桨尖的高低同白模，中间是弯的，不是直杆。"""
    o = Vector((0, 0, E['hz']))
    rise, bend = -math.sin(T.CONE if FLY else T.DROOP) * (R - .9), 1.15 if FLY else 1.5
    dy = lambda r: rise * (max(0, r - .9) / (R - .9)) ** bend
    for i in range(E['n']):
        a = i * math.tau / E['n'] + math.radians(phase)
        u, t = Vector((math.sin(a), 0, math.cos(a))), Vector((math.cos(a), 0, -math.sin(a))) * spin
        p = lambda r, c, h: o + u * r + t * c + UP * (y + h)
        for h in (-.085, .085):
            k.wedge([p(r, c * w, h + e) for r, w in ((.34, .19), (.92, .14), (1.1, .11)) for c in S for e in (-.026, .026)], 'gun', .012, 'fork')
        k.lathe(p(.4, 0, 0), u, [(.1, 0), (.1, .05), (.06, .06), (.06, .1), (.1, .11), (.1, .16)], 'rubber', 16, name='bearing')
        k.wedge([p(r, c * w, h) for r, w in ((.52, .1), (1.16, .135)) for c in S for h in (-.055, .055)], 'greyDark', .012, 'grip')
        k.bolts([p(r, c, .111) for r, c in ((.82, -.06), (.82, .06), (1.0, 0))], UP, .075, .06)
        k.wedge([p(r, c, h) for r, c in ((.56, .06), (.74, .06), (.54, .32), (.62, .32)) for h in (-.05, .02)], 'gun', .01, 'horn')
        lo, hi = o + (u * ring_r + t * .24).normalized() * ring_r + UP * ring_y, p(.58, .29, -.03)
        k.pipe([lo, hi], .024, 'steel', 0, 10, 'link')
        for q in (lo, hi - UP * .03):
            k.lathe(q - UP * .035, UP, [(.044, 0), (.044, .07)], 'gun', 12, name='link.end')
        k.pipe([p(.36, -.22, 0), p(.6, -.19, 0)], .042, 'greyDark', 0, 10, 'damper')
        k.pipe([p(.58, -.19, 0), p(.88, -.12, 0)], .024, 'steel', 0, 8, 'damper.rod')
        f = lambda q, c, h: p(q[0], c * CH - q[3], dy(q[0]) + h - q[4])
        loft(k, BLADE, FOIL, f, 'greyDark', 'blade')
        loft(k, [q for q in BLADE if 1.4 < q[0] < R - .5], EDGE, f, 'gun', 'blade.edge')
        loft(k, [(r, 1.004, h, 0, 0) for r, h in ((R - 1.26, .1), (R - 1.02, .099))], FOIL, f, 'tip', 'blade.band')      # 窄白环
        k.wedge([f((r, 1, .08, 0, 0), c, h) for r in (4.2, 4.75) for c in (-.49, -.6) for h in (-.006, .006)], 'gun', 0, 'blade.tab')


def rotor(k):
    DT, PL, GAP, hz = E['dt'], E['pl'], E['gap'], E['hz']
    o = Vector((0, 0, hz))
    ring = lambda y, r0, r1, h, mat, name: k.lathe((0, y, hz), UP, [(r0, 0), (r1, 0), (r1, h), (r0, h)], mat, 36, name=name)
    turn = lambda n, r, a0=0: [Vector((math.sin(a) * r, 0, math.cos(a) * r)) for a in (i / n * math.tau + a0 for i in range(n))]
    k.part('body')
    k.lathe((0, DT, hz), UP, [(.6, 0), (.6, .08), (.44, .16), (.32, .26), (.29, PL - DT - .12), (0, PL - DT - .12)], 'greenDark', 36, name='mast')
    k.bolts([o + UP * (DT + .08) + q for q in turn(8, .53, .2)], UP, .05, .04)
    ring(DT + .27, .3, .5, .06, 'greyDark', 'swash.fixed')
    for u in turn(3, 1, math.radians(PHASE + 60)):                               # 三根作动筒从背甲顶上来，推下面那只不转的盘
        k.pipe([o + u * .64 + UP * (DT + .02), o + u * .57 + UP * (DT + .17)], .05, 'greyDark', 0, 12, 'servo')
        k.pipe([o + u * .57 + UP * (DT + .16), o + u * .48 + UP * (DT + .29)], .028, 'steel', 0, 8, 'servo.rod')
    k.part('rotorL', (0, PL, hz), 'body')
    ring(DT + .345, .3, .52, .06, 'gun', 'swash.turn')
    k.lathe((0, PL - .14, hz), UP, [(.3, -.05), (.46, 0), (.46, .28), (.38, .33), (.24, .35)], 'gun', 36, name='hub')
    k.bolts([o + UP * (PL + .198) + q for q in turn(9, .31)], UP, .06, .04)
    layer(k, PL, PHASE, 1, DT + .39, .47)
    k.part('rotorR', (0, PL + GAP, hz), 'body')
    k.lathe((0, PL + .14, hz), UP, [(.26, 0), (.2, GAP - .28), (0, GAP - .28)], 'greenDark', 28, name='mast.up')
    ym = PL + GAP / 2 - .1
    ring(ym, .2, .36, .07, 'greyDark', 'swash.slide')                            # 两层之间的滑环：下面一圈跟着下层，上面一圈跟着上层
    ring(ym + .085, .2, .36, .07, 'gun', 'swash.up')
    for u in turn(3, 1, math.radians(PHASE + 60)):                               # 长拉杆：贴着桅杆把下面的变距动作送到滑环
        k.pipe([o + u * .32 + UP * (PL + .18), o + u * .3 + UP * (ym + .02)], .024, 'steel', 0, 10, 'long.rod')
        k.lathe(o + u * .32 + UP * (PL + .18), UP, [(.05, 0), (.05, .06), (.03, .08)], 'gun', 12, name='rod.foot')
    k.lathe((0, PL + GAP - .14, hz), UP, [(.24, -.05), (.42, 0), (.42, .26), (.33, .32), (.17, .345), (.17, .37), (0, .375)], 'gun', 36, name='hub.up')
    k.bolts([o + UP * (PL + GAP + .183) + q for q in turn(9, .25)], UP, .06, .04)
    layer(k, PL + GAP, PHASE + 60, -1, ym + .14, .32)
    k.part('body')


# ---------- 炮、起落架 ----------
def gun(k):
    """侧置机炮（白模的位置）：炮箱、供弹槽、缓冲簧、前托架、制退器。"""
    x, y = 1.1, 1.0
    k.part('body')
    k.wedge([(x + e, yy, z) for e in (-.3, -.1) for yy in (.86, 1.14) for z in (1.0, 2.05)], 'greyDark', .02, 'gun.mount')
    k.wedge([(xx, yy, z) for xx, yy in ((.86, 1.0), (.94, 1.16), (1.02, .9), (1.02, 1.1)) for z in (3.1, 3.3)], 'greyDark', .015, 'gun.bracket')
    k.lathe((x, y, 3.12), (0, 0, 1), [(.087, 0), (.125, 0), (.125, .16), (.087, .16)], 'greyDark', 24, name='gun.sleeve')
    k.part('owl.gun', (x, y, 1.55), 'body')
    k.box((x, y, 1.55), (.36, .44, 1.3), 'greyDark', .03, name='gun.box')
    k.box((x, y + .225, 1.55), (.28, .03, 1.1), 'gun', .008, name='gun.tread')     # 炮箱顶上一块防滑踏板：上下机踩这里
    for i in range(6):
        k.box((x, y + .246, 1.1 + i * .18), (.24, .014, .03), 'steel', 0, name='gun.rib')
    door(k, (x + .18, y - .13, 1.12), (0, 0, .7), (0, .26, 0), (1, 0, 0), 2, 'gun.cover')
    k.bolts([(x + .182, y + e, z) for e in (-.16, .16) for z in (.98, 2.12)], (1, 0, 0), .034, .024)
    k.box((x, y, .75), (.3, .34, .4), 'gun', .02, name='gun.feed')
    for i in range(7):                                                           # 软供弹槽：一节一节弯进机身
        a = i / 6 * 1.35
        k.box((x - .06 - .34 * (1 - math.cos(a)), y - .02, .56 - .3 * math.sin(a)), (.2, .17, .05), 'gun', .008, -a, 0, 'gun.chute')
    k.lathe((x, y, 2.18), (0, 0, 1), [(.15, 0), (.15, .1), (.12, .13), (.12, .36), (.085, .4), (.085, 1.92)], 'gun', 28, name='barrel')
    k.lathe((x, y, 2.34), (0, 0, 1), [(.122 + .014 * (i % 2), i * .022) for i in range(10)], 'steel', 24, name='gun.spring')
    k.lathe((x, y, 4.1), (0, 0, 1), [(.085, 0), (.105, .02), (.105, .26), (.062, .26), (.06, .06), (0, .06)], 'greyDark', 28, name='brake')
    for z in (4.17, 4.26):
        for e in S:
            k.box((x + e * .1, y, z), (.02, .1, .04), 'pitch', 0, name='brake.slot')
    k.part('body')


def gear(k):
    # 前起落架：一根油气柱、扭力臂、一根横轴、一对小轮；两边开着的舱门
    k.lathe((0, 1.0, 3.7), (0, -1, 0), [(.1, 0), (.1, .4), (.115, .4), (.115, .46), (.06, .47)], 'greyDark', 20, name='gear.nose')
    k.lathe((0, .56, 3.7), (0, -1, 0), [(.055, 0), (.055, .22)], 'steel', 16, name='gear.nose.rod')
    k.pipe([(-.24, .3, 3.7), (.24, .3, 3.7)], .055, 'gun', 0, 12, 'gear.nose.axle')
    k.pipe([(0, .6, 3.6), (0, .47, 3.44), (0, .34, 3.63)], .024, 'gun', .02, 8, 'gear.nose.link')
    k.pipe([(0, .78, 3.7), (0, .86, 3.2)], .035, 'steel', 0, 10, 'gear.nose.drag')
    k.box((0, .81, 3.62), (.46, .06, .84), 'pitch', 0, name='gear.nose.bay')
    for s in S:
        k.wheel((s * .3, .3, 3.7), s, .3, .2, 'bare', nuts=5, lugs=0)      # 轮辋用磨出来的金属色：夜里机腹下面不会黑成一只圆饼
        k.plate([(s * .26, .8, 3.2), (s * .26, .8, 4.04), (s * .33, .54, 4.0), (s * .33, .54, 3.24)], (-s * .04, 0, 0), 'greyDark', .02, name='gear.nose.door')
        # 主起落架：斜腿、减震柱、轮、挡泥板、护板，位置同白模
        k.wedge([(s * .5, y, z) for y in (.9, 1.3) for z in (-.9, -.1)] + [(s * .98, y, z) for y in (.34, .5) for z in (-.62, -.38)], 'greyDark', .03, 'gear.leg')
        k.pipe([(s * .72, 1.24, .02), (s * .98, .5, -.26)], .05, 'steel', 0, 12, 'gear.shock')
        k.lathe((s * .94, .42, -.5), (s, 0, 0), [(.09, 0), (.09, .16)], 'gun', 16, name='gear.axle')
        k.wheel((s * 1.3, .42, -.5), s, .42, .34, 'bare', nuts=6, lugs=0)
        k.box((s * 1.04, 1.0, -.5), (.72, .12, 1.14), 'greenDark', .02, name='gear.fender')
        k.plate([(s * 1.4, 1.06, -1.07), (s * 1.4, 1.06, .07), (s * 1.4, .5, -.08), (s * 1.4, .5, -.92)], (-s * .14, 0, 0), 'green', .04, name='gear.spat')
        k.bolts([(s * 1.404, y, z) for y, z in ((.98, -.96), (.98, -.04), (.58, -.84), (.58, -.16))], (s, 0, 0), .034, .024)


def build(k):
    if os.environ.get('OWL_OLD'):                                                # v3 白模，同一个舞台同一个机位：只给并排图用
        T.build_eu(k, FLY)
        k.clay()
    else:
        livery.coat(k, 'eu')                                                     # 蓝灰，色值只在 livery.py；下面写的 green、greenDark 都换成它
        for f in (body, cockpit, engines, wings, tail, rotor, gun, gear):
            f(k)
    if FLY:
        import bpy
        m = bpy.data.materials.new('disc')
        if not m.node_tree:
            m.use_nodes = True
        b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value, b.inputs['Alpha'].default_value = (.05, .055, .065, 1), .95, float(os.environ.get('OWL_DISC', '.08'))
        for y in (E['pl'], E['pl'] + E['gap']):                                  # 每层一片很淡的桨盘
            bm = bmesh.new()
            bm.faces.new([bm.verts.new((math.sin(a) * R, y + .1, E['hz'] + math.cos(a) * R)) for a in (i / 72 * math.tau for i in range(72))])
            k._obj('disc', bm, m)
        k.root.rotation_euler, k.root.location = (math.radians(NOSE_DOWN), 0, 0), (0, 0, LIFT)
    if PAIR:                                                                     # 和铁砧 v5 同框：坦克在原点，直升机挪到镜头的横向上，两者离镜头一样远（同 owl_v8.py）
        import anvil
        sc = anvil.META['scale']
        META['scale'] = sc
        e = k.parts['body'][0]
        off = Vector((PAIR * .72, PAIR * .69, 0)) / sc
        e.scale, e.location = (1 / sc,) * 3, off
        mine = [((p[0] / sc + off.x, p[1] / sc, p[2] / sc - off.y), d) for p, d in k.anchors.pop('headlights', [])]
        anvil.build(k)
        k.anchors['headlights'] = k.anchors.get('headlights', []) + mine
    if os.environ.get('CLAY'):
        k.clay()
