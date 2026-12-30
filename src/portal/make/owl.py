# 游隼（武装直升机，游戏里叫 owl）· 亚洲型 · 主页精细版。C-205。标杆是铁砧 v5（C-174）；用户 12-30：「装甲单位包含飞机」「装甲单位要突出厚重感」。
# 规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 1.2 节「精细版」、第 2.5 节和第 9 节。尺寸是机上的米（没有 size）。外廓落在第 3 节里：机身半宽 ≤ 1.5，翼尖 2.95，尾 -8.32，头 6.0。
# 这里写的是**停在地上**的样子：地面是 y = 0，比游戏里的坐标（机身中线在 y = 0）整体高 LIFT。比轮廓（--check）时自动降回去。
# 和游戏里现在的低面数版（src/art/make/owl-arsenal.js 的 cn()，细长菱形机身、薄翼、细尾梁）有意不同，低面数版重做时跟上：
#   机身宽 1.6 加到 3.0，深 1.74（不算背甲），平底的装甲浴盆机腹，浴盆和侧甲之间一道深槽；侧甲 0.24 厚，肩上一块斜甲；
#   短翼厚 0.38、弦长 2.1 到 1.8，后掠，翼尖 2.95 不变；每侧一只 0.9 × 0.86 × 2.6 的方火箭箱，箱壁 0.15，每箱 4 管（两侧共 8 枚，同规则的八连发）；
#   浴盆、机头下半是深灰，上面是军绿：越低越暗。
#   尾梁根宽 1.4、尾端 0.66；尾端斜放的大涵道环（半径 1.32、斜 0.46 弧度，同游戏参数）做成一圈厚环；桨毂是一只粗墩，桨叶弦长 0.5；
#   机头下一只方炮座加一门外径 0.17 的炮；座舱全包甲：0.2 厚的整块顶甲像帽檐一样压着一圈 0.25 高的窗缝（和驮马同一个母题），前风挡缝宽 1.6，绕过切角接两侧的窗。
#   发动机背甲是一整块 0.2 厚的板，机号喷在上面；机号另喷在翼前的侧甲上。
# 停机：两只主轮（直径 0.92、宽 0.42）在翼根前，上半埋进浴盆侧面的轮舱、只露下半；一只尾轮（0.5 × 0.25）在尾梁下的厚腹鳍里；机腹离地 0.62，火箭箱离地 0.44，炮座离地 0.2：像压在地上。
# v6（C-207，美术评审 ART-720、721、722）：机头尖上那条发光条换成不发光的深色观察窗（原来是全图最亮的一点，像科幻飞行器的独眼）；着陆灯改成两组小灯（kit.lamps），装在两只主轮舱的前脸上，机头正中不放灯；
#   座舱改成顶甲压窗缝；主轮加大、埋进轮舱；火箭箱口的管收小一成、嵌进近黑的面板，箱背封成一块带泄压板缝的整板。机身、短翼、尾部的大形和尺寸、涂装、机号没动。
# 给人尺度的东西聚在座舱一侧（美术评审 12-30）：两级踏板、舱门缝加把手、肩上一只扶手、一根短天线。
# 机身军绿，条和编号白色（rigWhite）；没有型号名、国别标记和旗徽，不用红色。白模：环境变量 CLAY=1。
import json
import math
import os
import sys

import bmesh
from mathutils import Matrix, Vector

from kit import Panel

META = {'scale': 1.0, 'like': 'unit.owl.cn', 'fine': {'dust': (.12, .5)}}
NO = '426'                                                                       # 机号和现实里的型号无关；游戏参数里现在是 107，由主会话统一换
S = (-1, 1)
LIFT = 1.6                                                                       # 停机坐标比游戏坐标高多少
SIDE = int(os.environ.get('OWL_SIDE', '1'))                                      # 给人尺度的那一组东西放哪一侧（主页镜头看得见的那一侧）
ROTOR = 4.7                                                                      # 旋翼半径，同游戏参数 rotor
DUCT, CANT = 1.32, .46                                                           # 尾涵道半径和倾斜，同游戏参数
W = 2.95                                                                         # 翼尖离中线，同游戏参数 wing
PAIR = float(os.environ.get('OWL_PAIR', '0'))                                    # 不是 0 时把铁砧 v5 也搭进来并排（米：两者中心隔多远），只用来出对比图
GUN = 'owl.gun' if PAIR else 'gun'                                              # 并排时铁砧也有一个叫 gun 的部件，不能撞名
try:
    MODE = json.load(open(sys.argv[-1], encoding='utf-8')).get('mode')
except Exception:
    MODE = None

# 机身主段的外皮截面（半边，x ≥ 0）：浴盆底、浴盆上沿、侧甲上沿、机背
OUT = [(1.12, .62), (1.42, 1.12), (1.5, 1.14), (1.5, 1.9), (1.12, 2.36)]
Z0, Z1 = -2.6, 3.6                                                               # 机身主段


def sect(half, z):
    """半边截面 → 一圈点。"""
    return [(x, y, z) for x, y in half] + [(-x, y, z) for x, y in half[::-1]]


def ring(k, at, axis, prof, mat='green', n=40, name='ring'):
    """一圈空心的环（涵道）：prof 是 [(半径, 沿轴走多远)…] 围成的一圈截面，不封口。kit.lathe 会把两头封成圆盘，环不能用。"""
    ax = Vector(axis).normalized()
    u = ax.orthogonal().normalized()
    w = ax.cross(u)
    bm = bmesh.new()
    rows = [[bm.verts.new(Vector(at) + ax * h + (u * math.cos(a) + w * math.sin(a)) * r) for a in (i / n * math.tau for i in range(n))] for r, h in prof]
    for a, b in zip(rows, rows[1:] + rows[:1]):
        for i in range(n):
            bm.faces.new([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])
    return k._obj(name, bm, mat, 0, smooth=40)


def slash(k, panels, at, w, flip=1):
    """白斜条：同 kit.slash，flip = -1 时换成另一个方向的 45 度（左右两侧对称着刷）。"""
    c, e, far = at[0] * flip + at[1], w / math.sqrt(2), 30
    return k.paint(panels, [[(-far, c - e + far), (far, c - e - far), (far, c + e - far), (-far, c + e + far)]], (0, 0, 0), (flip, 0, 0), (0, 0, 1), 'mark', name='slash')


def body(k):
    k.part('body')
    # 芯：比外皮缩进去一圈，深一档；板缝和深槽露出来的就是它
    k.prism(sect([(1.0, .72), (1.26, 1.15), (1.26, 1.86), (1.0, 2.3)], Z0), (0, 0, Z1 - Z0), 'greyDark', 0, 'core')
    # 装甲浴盆：平底，两边各一块往外斜的厚板；板的前后端头露着
    k.plate([(-1.12, .62, Z0 - .1), (1.12, .62, Z0 - .1), (1.12, .62, Z1), (-1.12, .62, Z1)], (0, .14, 0), 'greyDark', .04, [((-2, .62, z), (2, .62, z)) for z in (-.6, 1.4)], .03, 'gun', name='belly')
    for s in S:
        n = Vector((s * .5, -.3, 0)).normalized()
        k.plate([(s * 1.12, .62, Z0 - .1), (s * 1.12, .62, Z1), (s * 1.42, 1.12, Z1), (s * 1.42, 1.12, Z0 - .1)], tuple(-n * .22), 'greyDark', .045, [((s * 1.12, .62, z), (s * 1.42, 1.12, z)) for z in (-.6, 1.4)], .03, 'gun', .1, 'tub')
        # 侧甲：0.24 厚的一整面，下沿悬在浴盆外面，留一道深槽；两道竖缝，机号喷在后面那块
        wall = k.plate([(s * 1.5, 1.2, Z0), (s * 1.5, 1.2, Z1), (s * 1.5, 1.9, Z1), (s * 1.5, 1.9, Z0)], (-s * .24, 0, 0), 'green', .045, [((s * 1.5, 1.2, z), (s * 1.5, 1.9, z)) for z in (-.6, 1.4)], .03, 'greyDark', .1, 'wall')
        k.number(wall, NO, (s * 1.5, 1.55, 3.02), (0, 0, -s), (0, 1, 0), .5)                   # 喷在翼前那块：后段那块在主页镜头里被短翼和火箭箱挡掉一半（v2）
        k.bolts([(s * 1.504, y, z) for y in (1.32, 1.78) for z in (Z0 + .14, Z1 - .14)], (s, 0, 0), .036, .026)
    # 机背的平顶
    k.plate([(-1.12, 2.36, Z0), (1.12, 2.36, Z0), (1.12, 2.36, Z1), (-1.12, 2.36, Z1)], (0, -.12, 0), 'green', .03, name='roof')


def shoulders(k):
    """肩上的斜甲：0.2 厚，从侧甲上沿斜到机背。返回面板（白斜条刷在座舱旁那一段）。"""
    out = []
    for s in S:
        n = Vector((s * .46, .38, 0)).normalized()
        out += k.plate([(s * 1.5, 1.9, Z0), (s * 1.5, 1.9, Z1), (s * 1.12, 2.36, Z1), (s * 1.12, 2.36, Z0)], tuple(-n * .2), 'green', .045, [((s * 1.5, 1.9, z), (s * 1.12, 2.36, z)) for z in (-.6, 1.4)], .03, 'greyDark', .1, 'shoulder')
    return out


def nose(k):
    """机头：从机身主段收到一只钝头的楔（亚洲型：前尖后宽，顶面往机头斜下去）。上下两块，中间留一道缝接着深槽。返回顶面的面板。"""
    tip = 5.86
    k.wedge(sect([(1.42, 1.2), (1.5, 1.22), (1.5, 1.9), (1.12, 2.36)], Z1 + .03) + sect([(.5, 1.24), (.56, 1.28), (.56, 1.6), (.36, 1.78)], tip), 'green', .045, 'nose')
    k.wedge(sect([(1.12, .62), (1.42, 1.12), (1.3, 1.16)], Z1 + .03) + sect([(.4, .98), (.52, 1.18), (.46, 1.2)], tip - .12), 'greyDark', .045, 'nose.tub')
    k.wedge([(sx * x, y, z) for sx in S for x, z in ((1.24, Z1 + .03), (.4, tip - .2)) for y in (1.1, 1.24)], 'greyDark', 0, 'nose.core')
    k.bolts([(sx * x, y + .012, z) for sx in S for x, y, z in ((.98, 2.325, 3.78), (.42, 1.83, 5.7))], (0, 1, .25), .036, .026)
    # 机头尖上一只深色的观察窗：不发光（v6，ART-720；原来这里是一道长条灯，成了「独眼」）。材质同驮马的车窗
    k.box((0, 1.42, tip - .055), (.7, .17, .12), 'pitch', .01, name='nose.port.frame')
    k.box((0, 1.42, tip + .005), (.6, .09, .03), 'glass', 0, name='nose.port')
    g = lambda x, z: Vector((x, 2.36 - (z - Z1) * .58 / (tip - Z1) + .003, z))
    return [Panel([g(-.52, 4.98), g(.52, 4.98), g(.4, 5.74), g(-.4, 5.74)], Vector((0, 1, .252)).normalized())]


SILL, EAVE, CAB = 2.47, 2.72, 2.92                                                # 座舱：窗下沿、窗上沿（顶甲的底）、顶甲的顶


def cockpit(k):
    """座舱（v6，ART-720）：全包甲的一只矮舱。0.2 厚的整块顶甲像帽檐一样压着一圈 0.25 高的窗缝：前面一条，绕过两个切角接到两侧，前后一共看得见 1.6 宽；
    顶甲比窗多伸出 0.12（前面和切角）、0.06（两侧）。窗后面是整面的厚甲。驾驶员就从前面这条缝往前看。"""
    # 窗下的舱体：底和原来一样（接机背和机头），到窗下沿收成一圈窗台
    k.wedge([(sx * x, y, z) for sx in S for x, y, z in ((.95, 2.3, 1.0), (.95, 2.3, 3.6), (.5, 2.02, 4.9), (.86, SILL, 1.14), (.86, SILL, 2.66), (.6, SILL, 3.02))], 'green', .045, 'cockpit')
    # 窗：一整圈暗缝
    g = [(.54, 2.94), (.8, 2.58), (.8, 1.5)]
    k.wedge([(sx * (x + e), y, z + (e if z > 2.9 else 0)) for sx in S for y, e in ((SILL - .02, .02), (EAVE + .02, 0)) for x, z in g], 'glass', 0, 'slit')
    k.box((0, (SILL + EAVE) / 2, 1.35), (1.72, EAVE - SILL + .04, .42), 'green', .03, name='cockpit.back')
    # 顶甲：前角切掉，前沿压在风挡缝上
    k.plate([(-.6, CAB, 3.06), (.6, CAB, 3.06), (.86, CAB, 2.7), (.86, CAB, 1.16), (-.86, CAB, 1.16), (-.86, CAB, 2.7)], (0, EAVE - CAB, 0), 'green', .045, name='brow')
    k.bolts([(sx * .74, CAB + .004, z) for sx in S for z in (1.3, 2.6)], (0, 1, 0), .034, .024)


def engines(k):
    """两台发动机贴着机背，上面压一整块背甲，机号喷在背甲上；后面各一只朝外偏的排气口。"""
    for s in S:
        k.box((s * .8, 2.56, -.85), (.66, .44, 3.3), 'greenDark', .03, name='engine')
        k.box((s * .8, 2.56, .81), (.5, .3, .04), 'pitch', 0, name='intake')
        k.lathe((s * .84, 2.56, -2.46), (s * .5, 0, -1), [(.2, 0), (.2, .36), (.15, .36), (.15, .05), (0, .05)], 'gun', 20, name='exhaust')
    k.box((0, 2.54, -.85), (.96, .4, 3.3), 'greyDark', 0, name='spine')
    deck = k.plate([(-1.22, 2.94, -2.56), (1.22, 2.94, -2.56), (1.22, 2.94, .9), (-1.22, 2.94, .9)], (0, -.2, 0), 'green', .05, name='deck')
    k.number(deck, NO, (0, 2.94, -1.66), (-1, 0, 0), (0, 0, 1), .92)
    k.bolts([(sx * 1.1, 2.944, z) for sx in S for z in (-2.44, .78)], (0, 1, 0), .04, .03)


def wings(k):
    """厚短翼（后掠、略下垂）、挂架、方火箭箱。返回翼面的面板。"""
    tops = {}
    for s in S:
        y = lambda x: 1.8 - (x - 1.3) * .109
        tops[s] = k.plate([(s * 1.3, y(1.3), 2.3), (s * (W - .04), y(W), .5), (s * (W - .04), y(W), -1.3), (s * 1.3, y(1.3), .2)], (0, -.38, 0), 'green', .05, name='wing')
        k.bolts([(s * x, y(x) + .004, z) for x, z in ((1.64, 1.76), (1.64, .1), (2.8, .46), (2.8, -1.1))], (0, 1, 0), .036, .026)
        # 翼尖一块厚端板，后头一盏琥珀灯
        k.box((s * (W - .09), 1.42, -.4), (.18, .52, 2.0), 'greenDark', .03, name='tip')
        k.box((s * (W - .09), 1.52, -1.42), (.12, .12, .05), 'amber', 0, name='tip.lamp')
        # 挂架和火箭箱：0.9 × 0.86 × 2.6 的方箱，箱壁 0.15；箱口四只带盖的发射筒
        k.box((s * 2.17, 1.3, .15), (.46, .14, 1.7), 'greyDark', .02, name='pylon')
        a, b = sorted((s * 1.72, s * 2.62))
        k.case((a, .44, -1.15), (b, 1.3, 1.45), .15, 'green', 'greenDark', .18, name='pod')
        # 箱口（v6，ART-722）：四只管收小一成（半径 0.135），嵌进一块缩进去 0.05 的近黑面板；箱背封成一块整板，十字的泄压板缝
        k.box((s * 2.17, .87, 1.45 - .07), (.62, .58, .04), 'pitch', 0, name='pod.panel')
        for x in (1.98, 2.36):
            for h in (.68, 1.06):
                k.lathe((s * x, h, 1.45 - .05), (0, 0, 1), [(.135, 0), (.135, .03), (.112, .03), (.108, .004), (0, .004)], 'gun', 24, name='tube')
        k.plate([(a + .14, 1.16, -1.15 + .05), (b - .14, 1.16, -1.15 + .05), (b - .14, .58, -1.15 + .05), (a + .14, .58, -1.15 + .05)], (0, 0, .1), 'greyDark', .025,
                [((s * 2.17, 1.16, -1.1), (s * 2.17, .58, -1.1)), ((a, .87, -1.1), (b, .87, -1.1))], .025, 'pitch', name='pod.back')
        k.box((s * 2.17, .87, .5), (.96, .92, .3), 'green', .03, name='pod.hoop')
    return tops


def tail(k):
    """尾梁根粗尾细；平尾；垂尾顶上一盏灯；尾端斜放的大涵道环；尾梁下一块厚腹鳍，尾轮在它下面。"""
    root, end = [(.5, 1.3), (.7, 1.55), (.7, 2.2), (.5, 2.4)], [(.25, 1.8), (.33, 1.92), (.33, 2.25), (.25, 2.36)]
    k.wedge(sect(OUT[:2] + OUT[3:], Z0 - .13) + sect(root, -3.9), 'green', .045, 'rear')
    k.wedge(sect(root, -3.93) + sect(end, -5.8), 'green', .045, 'boom')
    k.bolts([(sx * .704, y, -4.06) for sx in S for y in (1.68, 2.08)], (1, 0, 0), .036, .026)
    for s in S:
        k.plate([(s * .3, 2.2, -4.3), (s * 1.75, 2.14, -5.05), (s * 1.75, 2.14, -5.55), (s * .3, 2.2, -5.3)], (0, -.16, 0), 'green', .04, name='stab')      # 后缘停在 -5.55：再往后会插进涵道环的前壁（v4 背面图）
    k.prism([(-.11, y, z) for z, y in ((-4.5, 2.3), (-5.85, 3.42), (-6.4, 3.42), (-5.6, 2.3))], (.22, 0, 0), 'green', .04, 'fin')
    k.beacon((0, 3.42, -6.12), .7)
    # 腹鳍和尾轮
    k.prism([(-.2, y, z) for z, y in ((-4.2, 1.6), (-5.62, 1.84), (-5.62, .66), (-5.0, .66))], (.4, 0, 0), 'greenDark', .04, 'keel')
    k.wheel((.125, .25, -5.34), 1, .25, .25, nuts=0, lugs=0)                    # 尾轮 0.5 × 0.25（v6，ART-721），两片叉板接到腹鳍
    for s in S:
        k.box((s * .165, .45, -5.34), (.06, .5, .22), 'gun', .012, name='tail.fork')
    # 涵道环：轴朝天、往一侧斜 CANT
    ax = Vector((math.sin(CANT), math.cos(CANT), 0))
    c = Vector((0, 2.1, -7.0))
    R = DUCT
    ring(k, c, ax, [(R - .32, -.26), (R - .05, -.26), (R, -.12), (R, .16), (R - .1, .26), (R - .32, .2)], 'green', 48, 'duct')
    M = Matrix.Translation(c) @ Matrix.Rotation(-CANT, 4, 'Z')
    for i in range(3):                                                           # 三根撑着桨毂的粗梁，一根朝前接尾梁
        a = -math.pi / 2 + i * math.tau / 3
        rad, tan = Vector((math.cos(a), 0, -math.sin(a))), Vector((math.sin(a), 0, math.cos(a)))
        k.wedge([M @ (rad * r + tan * u + Vector((0, v, 0))) for r in (.2, R - .2) for u in (-.09, .09) for v in (-.24, -.02)], 'greenDark', 0, 'duct.arm')
    k.part('rotorR', tuple(c), 'body')
    k.lathe(c - ax * .26, ax, [(.27, 0), (.27, .4), (.16, .5), (0, .5)], 'gun', 24, name='fan.hub')
    for i in range(7):
        a = i * math.tau / 7 + .2
        rad, tan = Vector((math.cos(a), 0, -math.sin(a))), Vector((math.sin(a), 0, math.cos(a)))
        k.wedge([M @ (rad * r + tan * u + Vector((0, .08 + v + u * .5, 0))) for r in (.24, R - .36) for u in (-.13, .13) for v in (-.035, .035)], 'gun', 0, 'fan')
    k.part('body')


def rotor(k):
    """桨毂是一只粗墩；五片桨叶弦长 0.5、厚 0.09，停着时略往下垂。"""
    k.part('body')
    k.lathe((0, 2.94, 0), (0, 1, 0), [(.66, 0), (.66, .1), (.54, .18), (.44, .36), (0, .36)], 'greenDark', 28, name='mast')
    k.part('rotorL', (0, 3.3, 0), 'body')
    k.lathe((0, 3.26, 0), (0, 1, 0), [(.4, 0), (.4, .24), (.3, .34), (0, .36)], 'gun', 28, name='hub')
    droop = .05
    for i in range(5):
        a = i * math.tau / 5 + .35
        d = Vector((math.sin(a), 0, math.cos(a)))
        k.box(tuple(d * .62 + Vector((0, 3.38, 0))), (.3, .18, .7), 'gun', .02, a, 0, 'cuff')
        k.box(tuple(d * 2.62 + Vector((0, 3.38 - math.sin(droop) * 2.0, 0))), (.5, .09, (ROTOR - 2.62) * 2), 'greyDark', .015, a, droop, 'blade')
    k.part('body')


def gun(k):
    """机头下一只方炮座，一门外径 0.17 的炮；旁边一只弹链箱。"""
    k.part('body')
    k.lathe((0, .66, 3.9), (0, -1, 0), [(.4, 0), (.4, .06), (0, .06)], 'gun', 24, name='gun.ring')
    k.part(GUN, (0, .6, 3.9), 'body')
    k.box((0, .4, 3.9), (.72, .4, .9), 'greyDark', .03, name='gun.box')
    k.box((0, .4, 4.42), (.34, .26, .2), 'gun', .02, name='gun.root')
    k.lathe((0, .4, 4.5), (0, 0, 1), [(.12, 0), (.12, .34), (.085, .38), (.085, 1.1), (.105, 1.12), (.105, 1.36), (.062, 1.36), (.062, 1.2)], 'gun', 20, name='barrel', open_=True)
    k.box((.47, .44, 3.74), (.2, .3, .5), 'gun', .02, name='gun.feed')
    k.part('body')


def gear(k):
    """主起落架（v6，ART-721）：主轮直径 0.92、宽 0.42，上半埋进浴盆侧面的一只轮舱，只露下半；轮舱朝外是一块 0.2 厚的护板，前脸上一组小灯（着陆灯，kit.lamps；ART-720、730）。
    飞机的胎是光的，不要越野花纹（白模里带花纹的小轮像玩具拖拉机）。"""
    r, w, z = .46, .42, 2.75
    for s in S:
        k.box((s * 1.45, .81, z), (.58, .54, 1.1), 'pitch', 0, name='gear.bay')                 # 轮舱里面：一只深色的芯，轮子上半在它里面
        k.lathe((s * 1.2, r, z), (s, 0, 0), [(.1, 0), (.1, .3)], 'gun', 16, name='gear.axle')
        k.wheel((s * 1.7, r, z), s, r, w, nuts=6, lugs=0)
        for d in (-1, 1):                                                        # 前后两堵墙，和浴盆一个颜色
            k.box((s * 1.47, .78, z + d * .61), (.54, .56, .16), 'greyDark', .03, name='gear.wall')
        k.box((s * 1.52, 1.1, z), (.8, .12, 1.38), 'greenDark', .02, name='gear.fender')
        k.plate([(s * 1.92, 1.16, z - .69), (s * 1.92, 1.16, z + .69), (s * 1.92, r, z + .55), (s * 1.92, r, z - .55)], (-s * .2, 0, 0), 'green', .04, name='gear.spat')      # 护板：一块 0.2 厚的板，只盖上半
        k.lamps((s * 1.48, .82, z + .705), aim=(s * .04, .15, 1), box='greyDark')      # 灯装得低（0.82），光轴略往上抬：照别的车朝下 -.2 到 -.3 的话，夜里机头正下方的地上会烧出一大块白斑（v6 第一遍）


def scale(k, s):
    """给人尺度的东西，聚在座舱一侧：两级踏板、舱门缝加把手、肩上一只扶手、一根短天线。"""
    for y in (1.3, 1.66):
        k.box((s * 1.57, y, 2.42), (.14, .05, .26), 'gun', .01, name='step')
    n = Vector((s * .17, .09, 0)).normalized()                                   # 窗下那一截舱体的侧面
    f = lambda t, z: Vector((s * (.95 - .09 * t), 2.3 + .17 * t, z)) + n * .008
    for z in (1.6, 2.6):
        k.prism([f(.04, z), f(.04, z + .025), f(.96, z + .025), f(.96, z)], tuple(-n * .02), 'pitch', 0, 'door.seam')
    k.prism([f(.3, 2.28), f(.3, 2.5), f(.72, 2.5), f(.72, 2.28)], tuple(n * .03), 'gun', 0, 'door.handle')
    k.pipe([(s * 1.36, 2.12, 2.7), (s * 1.44, 2.22, 2.7), (s * 1.44, 2.22, 3.2), (s * 1.36, 2.12, 3.2)], .016, 'gun', .04, 8, 'grab')
    k.pipe([(s * 1.0, 2.36, 1.12), (s * 1.0, 3.02, .96)], .014, 'gun', 0, 6, 'whip')
    k.box((s * 1.0, 2.4, 1.12), (.1, .08, .1), 'gun', .01, name='whip.base')


def build(k):
    body(k)
    sh = shoulders(k)
    top = nose(k)
    cockpit(k)
    engines(k)
    wing = wings(k)
    tail(k)
    rotor(k)
    gun(k)
    gear(k)
    scale(k, SIDE)
    # 白斜条：每片短翼一道（左右对称），再一道刷在座舱后面那块肩甲上（朝主页镜头的那一侧，主页镜头里正对着人）
    for s in S:
        slash(k, wing[s], (2.2, .2), .7, s)
    slash(k, sh, (1.3, .42), .8, SIDE)
    if MODE == 'check':
        k.root.location = (0, 0, -LIFT)
    if PAIR:                                                                     # 和铁砧 v5 摆在同一个场景里比轻重：坦克在原点，直升机挪到镜头的横向上，两者离镜头一样远
        import anvil
        sc = anvil.META['scale']
        META['scale'] = sc
        e = k.parts['body'][0]
        e.scale = (1 / sc,) * 3
        e.location = Vector((PAIR * .72, PAIR * .69, 0)) / sc
        anvil.build(k)
    if os.environ.get('CLAY'):
        k.clay()
