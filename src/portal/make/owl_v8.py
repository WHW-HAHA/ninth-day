# 游隼（武装直升机）· 亚洲型 · v8 白模三案（C-243）。从 owl.py（v7）复制再改；owl.py 不动。
# 用户 12-30 看过 v7：「直升机 太厚了 螺旋桨太小 或者加大螺旋桨 或者 让机身没那么厚重 直升机终究要能飞起来」。同时装甲单位仍要厚重（标杆铁砧 v5）。
# 三案只比大形，同一机位同一光：
#   A 只加大旋翼：机身同 v7（宽 3.0、深 1.74），旋翼半径 4.7 → 6.4
#   B 旋翼加大、机身收窄收浅：宽 2.3、深 1.50，旋翼半径 6.6（半宽 1.15：正好落在 tools/clip-check.mjs 里 unit.owl.cn 现在的机身外廓 1.16 里，游戏版不用改外廓）
#   C 机身明显瘦、旋翼最大：宽 1.9、深 1.32，旋翼半径 7.0
# 不是整体压扁：板厚（侧甲 0.24、肩甲 0.2、顶甲 0.2、短翼 0.38）、火箭箱（0.9 × 0.86 × 2.6）、主轮（0.92）、炮、翼尖（2.95）、全长（尾 -8.3、头 5.86）、涵道环都不变；
#   变的是机身截面（宽、底、背）、座舱和发动机舱跟着收、尾梁根跟着收（尾端不变）、短翼露出的那一截变长、下反角变小（火箭箱不蹭地）。
# 旋翼：五片改四片、弦长 0.5 → 0.6，停放时摆成 X 形：没有一片压在座舱窗缝和背甲的机号上；桨毂往前挪 0.4（在机身主段正上方），桅杆加高，桨盘高过垂尾；
#   垂尾压低到桨尖下垂后的高度以下 0.3。停放下垂 2.6 度；飞行姿态（fly）往上锥 2 度。
# 保留：楔形机头、顶甲压风挡缝、斜放的尾涵道环、平底机腹、厚短翼。涂装、白条、机号这次不管（白模里本来也不渲染）。
#
# 两种用法：
#   1. 出白模的格子（自带镜头和光，照 clay_types.py）：
#      node tools/heavy.mjs <blender.exe> -b --factory-startup -noaudio -t 4 --python-exit-code 9 -P src/portal/make/owl_v8.py -- <任务.json>
#      任务：{'bridge': 颜色表和字形的 json 路径, 'vars': ['v7', 'A', 'B', 'C'], 'views': ['hero', 'side', 'top'], 'fly': false, 'pair': false, 'out': 目录, 'log': 文件, 'k': 分辨率倍数}
#      每格出透明的 png（<案>-<机位>.png）；拼表在 .tmp/c243/sheet.py。
#   2. 当普通的模型文件：OWL_V8=B CLAY=1 node tools/blender.mjs owl_v8 --still --try
import json
import math
import os
import sys

import bmesh
from mathutils import Matrix, Vector

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

META = {'scale': 1.0, 'fine': {'dust': (.12, .5)}}
S = (-1, 1)
W = 2.95                                                                         # 翼尖离中线，同游戏参数 wing
DUCT, CANT = 1.32, .46                                                           # 尾涵道半径和倾斜，同游戏参数
Z0, Z1, TIP = -2.6, 3.6, 5.86                                                    # 机身主段、机头尖
HZ = .4                                                                          # 桨毂在机身中心前面多少
# hw 机身半宽；y0 机腹离地；yt 机背高；eh 发动机舱（连背甲）高出机背多少；R 旋翼半径；chord 弦长；n 桨叶数；mast 桅杆高；wy 翼根顶面高；an 短翼下反（每米降多少）
VAR = {
    'A': dict(hw=1.5, y0=.62, yt=2.36, eh=.58, R=6.4, chord=.6, n=4, mast=.62, wy=1.8, an=.109),
    'B': dict(hw=1.15, y0=.72, yt=2.22, eh=.50, R=6.6, chord=.6, n=4, mast=.66, wy=1.78, an=.09),
    'C': dict(hw=.95, y0=.80, yt=2.12, eh=.46, R=7.0, chord=.58, n=4, mast=.70, wy=1.72, an=.06),
}
DROOP = .045                                                                     # 停放时桨叶下垂（弧度，2.6 度）
PHASE = float(os.environ.get('OWL_PHASE', '70'))                                 # 停放时第一片桨叶离机头方向多少度。70：前左一片在 -20 度，主页机位（az 44）里四片都看得出长度；45 是正 X 形，俯视最干净，但主页机位正对着一片的端头


class Dim:
    """一案的换算：把 v7 的坐标（半宽 1.5、底 0.62、背 2.36）换到这一案。"""
    def __init__(self, v, fly=False):
        self.__dict__.update(v)
        self.fly = fly
        self.fx, self.sy = v['hw'] / 1.5, (v['yt'] - v['y0']) / 1.74
        self.fc = self.fx ** .75                                                 # 座舱收得比机身慢
        self.fn = (1 + self.fx) / 2                                              # 机头尖收得更慢：仍是一只钝楔
        self.fb = max(self.fx, .75)                                              # 尾梁根：宽不小于 1.05
        self.DT = v['yt'] + v['eh']                                              # 背甲顶
        self.PL = self.DT + v['mast'] + .1                                       # 桨盘高
        self.droop = -.035 if fly else DROOP
        self.FT = min(self.Y(3.42), self.PL - math.sin(DROOP) * (v['R'] - 1.0) - .3)      # 垂尾顶：桨尖下垂后还高出它 0.3

    def X(self, x):
        return x * self.fx

    def Y(self, y):
        return y + self.y0 - .62 if y < .62 else self.y0 + (y - .62) * self.sy if y <= 2.36 else self.yt + y - 2.36

    def sec(self, half, z, f=None):
        f = self.fx if f is None else f
        return [(x * f, self.Y(y), z) for x, y in half] + [(-x * f, self.Y(y), z) for x, y in half[::-1]]

    def ntop(self, z):
        """机头顶面在 z 处的高。"""
        return self.yt - (z - Z1) * (self.yt - self.Y(1.78)) / (TIP - Z1)


def ring(k, at, axis, prof, mat='green', n=40, name='ring'):
    """一圈空心的环（涵道），同 owl.py。"""
    ax = Vector(axis).normalized()
    u = ax.orthogonal().normalized()
    w = ax.cross(u)
    bm = bmesh.new()
    rows = [[bm.verts.new(Vector(at) + ax * h + (u * math.cos(a) + w * math.sin(a)) * r) for a in (i / n * math.tau for i in range(n))] for r, h in prof]
    for a, b in zip(rows, rows[1:] + rows[:1]):
        for i in range(n):
            bm.faces.new([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])
    return k._obj(name, bm, mat, 0, smooth=40)


def body(k, d):
    X, Y, hw = d.X, d.Y, d.hw
    k.part('body')
    xb, xt, y0, yl, yw0, yw1, yt = X(1.12), X(1.42), d.y0, Y(1.12), Y(1.2), Y(1.9), d.yt
    k.prism([(x, y, Z0) for x, y in ((hw - .5, Y(.72)), (hw - .24, Y(1.15)), (hw - .24, Y(1.86)), (hw - .5, Y(2.3)), (.5 - hw, Y(2.3)), (.24 - hw, Y(1.86)), (.24 - hw, Y(1.15)), (.5 - hw, Y(.72)))], (0, 0, Z1 - Z0), 'greyDark', 0, 'core')
    k.plate([(-xb, y0, Z0 - .1), (xb, y0, Z0 - .1), (xb, y0, Z1), (-xb, y0, Z1)], (0, .14, 0), 'greyDark', .04, [((-2, y0, z), (2, y0, z)) for z in (-.6, 1.4)], .03, 'gun', name='belly')
    for s in S:
        n = Vector((s * (yl - y0), -(xt - xb), 0)).normalized()
        k.plate([(s * xb, y0, Z0 - .1), (s * xb, y0, Z1), (s * xt, yl, Z1), (s * xt, yl, Z0 - .1)], tuple(-n * .22), 'greyDark', .045, [((s * xb, y0, z), (s * xt, yl, z)) for z in (-.6, 1.4)], .03, 'gun', .1, 'tub')
        k.plate([(s * hw, yw0, Z0), (s * hw, yw0, Z1), (s * hw, yw1, Z1), (s * hw, yw1, Z0)], (-s * .24, 0, 0), 'green', .045, [((s * hw, yw0, z), (s * hw, yw1, z)) for z in (-.6, 1.4)], .03, 'greyDark', .1, 'wall')      # 机号喷在翼前那一块（z 2.5 到 3.5）
        k.bolts([(s * (hw + .004), y, z) for y in (yw0 + .12, yw1 - .12) for z in (Z0 + .14, Z1 - .14)], (s, 0, 0), .036, .026)
        n = Vector((s * (yt - yw1), hw - xb, 0)).normalized()                    # 肩上的斜甲
        k.plate([(s * hw, yw1, Z0), (s * hw, yw1, Z1), (s * xb, yt, Z1), (s * xb, yt, Z0)], tuple(-n * .2), 'green', .045, [((s * hw, yw1, z), (s * xb, yt, z)) for z in (-.6, 1.4)], .03, 'greyDark', .1, 'shoulder')
    k.plate([(-xb, yt, Z0), (xb, yt, Z0), (xb, yt, Z1), (-xb, yt, Z1)], (0, -.12, 0), 'green', .03, name='roof')


def nose(k, d):
    """机头：钝头的楔，上下两块，中间一道缝接着深槽。"""
    Y, fn = d.Y, d.fn
    k.wedge(d.sec([(1.42, 1.2), (1.5, 1.22), (1.5, 1.9), (1.12, 2.36)], Z1 + .03) + d.sec([(.5, 1.24), (.56, 1.28), (.56, 1.6), (.36, 1.78)], TIP, fn), 'green', .045, 'nose')
    k.wedge(d.sec([(1.12, .62), (1.42, 1.12), (1.3, 1.16)], Z1 + .03) + d.sec([(.4, .98), (.52, 1.18), (.46, 1.2)], TIP - .12, fn), 'greyDark', .045, 'nose.tub')
    k.wedge([(sx * x, y, z) for sx in S for x, z in ((d.hw - .26, Z1 + .03), (.4 * fn, TIP - .2)) for y in (Y(1.1), Y(1.24))], 'greyDark', 0, 'nose.core')
    k.box((0, Y(1.42), TIP - .055), (.7 * fn, .17, .12), 'pitch', .01, name='nose.port.frame')
    k.box((0, Y(1.42), TIP + .005), (.6 * fn, .09, .03), 'glass', 0, name='nose.port')


def cockpit(k, d):
    """座舱：0.2 厚的整块顶甲压着一圈 0.25 高的窗缝（同 v7），宽跟着机身收。"""
    c, yt = d.fc, d.yt
    SILL, EAVE, CAB = yt + .11, yt + .36, yt + .56
    k.wedge([(sx * x * c, y, z) for sx in S for x, y, z in ((.95, yt - .06, 1.0), (.95, yt - .06, 3.6), (.5, d.ntop(4.9) - .01, 4.9), (.86, SILL, 1.14), (.86, SILL, 2.66), (.6, SILL, 3.02))], 'green', .045, 'cockpit')
    g = [(.54, 2.94), (.8, 2.58), (.8, 1.5)]
    k.wedge([(sx * (x * c + e), y, z + (e if z > 2.9 else 0)) for sx in S for y, e in ((SILL - .02, .02), (EAVE + .02, 0)) for x, z in g], 'glass', 0, 'slit')
    k.box((0, (SILL + EAVE) / 2, 1.35), (1.72 * c, EAVE - SILL + .04, .42), 'green', .03, name='cockpit.back')
    k.plate([(-.6 * c, CAB, 3.06), (.6 * c, CAB, 3.06), (.86 * c, CAB, 2.7), (.86 * c, CAB, 1.16), (-.86 * c, CAB, 1.16), (-.86 * c, CAB, 2.7)], (0, EAVE - CAB, 0), 'green', .045, name='brow')
    k.bolts([(sx * .74 * c, CAB + .004, z) for sx in S for z in (1.3, 2.6)], (0, 1, 0), .034, .024)


def engines(k, d):
    """两台发动机贴着机背，上面压一整块 0.2 厚的背甲（机号喷在背甲后半，z -2.1 到 -1.2）；桅杆往前挪了，背甲前沿伸到 1.0。"""
    f, yt, DT = d.fx, d.yt, d.DT
    ey, eh = (yt - .02 + DT - .18) / 2, DT - .18 - yt + .02
    for s in S:
        k.box((s * .8 * f, ey, -.85), (.66 * f, eh, 3.3), 'greenDark', .03, name='engine')
        k.box((s * .8 * f, ey, .81), (.5 * f, eh * .68, .04), 'pitch', 0, name='intake')
        r = .2 * max(f, .8)
        k.lathe((s * .84 * f, ey, -2.46), (s * .5, 0, -1), [(r, 0), (r, .36), (r - .05, .36), (r - .05, .05), (0, .05)], 'gun', 20, name='exhaust')
    k.box((0, ey - .02, -.85), (.96 * f, eh - .04, 3.3), 'greyDark', 0, name='spine')
    k.plate([(-1.22 * f, DT, -2.56), (1.22 * f, DT, -2.56), (1.22 * f, DT, 1.0), (-1.22 * f, DT, 1.0)], (0, -.2, 0), 'green', .05, name='deck')
    k.bolts([(sx * (1.22 * f - .12), DT + .004, z) for sx in S for z in (-2.44, .88)], (0, 1, 0), .04, .03)


def wings(k, d):
    """厚短翼（后掠、略下垂）、挂架、方火箭箱：翼尖、翼厚、箱子同 v7；机身窄了，露出的翼更长，下反小一点让箱子离地不小于 0.4。"""
    x0 = d.hw - .2
    y = lambda x: d.wy - (x - x0) * d.an
    for s in S:
        k.plate([(s * x0, y(x0), 2.3), (s * (W - .04), y(W), .5), (s * (W - .04), y(W), -1.3), (s * x0, y(x0), .2)], (0, -.38, 0), 'green', .05, name='wing')
        k.bolts([(s * x, y(x) + .004, z) for x, z in ((2.8, .46), (2.8, -1.1))], (0, 1, 0), .036, .026)
        yt_ = y(W)
        k.box((s * (W - .09), yt_ - .2, -.4), (.18, .52, 2.0), 'greenDark', .03, name='tip')
        k.box((s * (W - .09), yt_ - .1, -1.42), (.12, .12, .05), 'amber', 0, name='tip.lamp')
        pt = y(2.17) - .38 - .025                                                # 火箭箱顶
        k.box((s * 2.17, pt, .15), (.46, .14, 1.7), 'greyDark', .02, name='pylon')
        a, b = sorted((s * 1.72, s * 2.62))
        k.case((a, pt - .86, -1.15), (b, pt, 1.45), .15, 'green', 'greenDark', .18, name='pod')
        k.box((s * 2.17, pt - .43, 1.45 - .07), (.62, .58, .04), 'pitch', 0, name='pod.panel')
        for x in (1.98, 2.36):
            for h in (pt - .62, pt - .24):
                k.lathe((s * x, h, 1.45 - .05), (0, 0, 1), [(.135, 0), (.135, .03), (.112, .03), (.108, .004), (0, .004)], 'gun', 24, name='tube')
        k.plate([(a + .14, pt - .14, -1.1), (b - .14, pt - .14, -1.1), (b - .14, pt - .72, -1.1), (a + .14, pt - .72, -1.1)], (0, 0, .1), 'greyDark', .025,
                [((s * 2.17, pt - .14, -1.1), (s * 2.17, pt - .72, -1.1)), ((a, pt - .43, -1.1), (b, pt - .43, -1.1))], .025, 'pitch', name='pod.back')
        k.box((s * 2.17, pt - .43, .5), (.96, .92, .3), 'green', .03, name='pod.hoop')


def tail(k, d):
    """尾梁根粗尾细；平尾；垂尾压低（桨盘从它上面过）；尾端斜放的大涵道环；尾梁下一块厚腹鳍，尾轮在它下面。"""
    Y, fb = d.Y, d.fb
    root, end = [(.5, 1.3), (.7, 1.55), (.7, 2.2), (.5, 2.4)], [(.25, 1.8), (.33, 1.92), (.33, 2.25), (.25, 2.36)]
    out = [(1.12, .62), (1.42, 1.12), (1.5, 1.9), (1.12, 2.36)]
    k.wedge(d.sec(out, Z0 - .13) + d.sec(root, -3.9, fb), 'green', .045, 'rear')
    k.wedge(d.sec(root, -3.93, fb) + d.sec(end, -5.8, 1), 'green', .045, 'boom')
    for s in S:
        k.plate([(s * .3, Y(2.2), -4.3), (s * 1.75, Y(2.14), -5.05), (s * 1.75, Y(2.14), -5.55), (s * .3, Y(2.2), -5.3)], (0, -.16, 0), 'green', .04, name='stab')
    fb_, ft = Y(2.3), d.FT
    k.prism([(-.11, y, z) for z, y in ((-4.5, fb_), (-5.85, ft), (-6.4, ft), (-5.6, fb_))], (.22, 0, 0), 'green', .04, 'fin')
    k.beacon((0, ft, -6.12), .7)
    k.prism([(-.2, y, z) for z, y in ((-4.2, Y(1.6)), (-5.62, Y(1.84)), (-5.62, .66), (-5.0, .66))], (.4, 0, 0), 'greenDark', .04, 'keel')
    k.wheel((.125, .25, -5.34), 1, .25, .25, nuts=0, lugs=0)
    for s in S:
        k.box((s * .165, .45, -5.34), (.06, .5, .22), 'gun', .012, name='tail.fork')
    ax = Vector((math.sin(CANT), math.cos(CANT), 0))
    c = Vector((0, Y(2.1), -7.0))
    R = DUCT
    ring(k, c, ax, [(R - .32, -.26), (R - .05, -.26), (R, -.12), (R, .16), (R - .1, .26), (R - .32, .2)], 'green', 48, 'duct')
    M = Matrix.Translation(c) @ Matrix.Rotation(-CANT, 4, 'Z')
    for i in range(3):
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


def rotor(k, d):
    """桅杆：粗墩上接一截高颈（桨盘要高过垂尾）；桨毂粗；四片桨叶弦长 0.6、厚 0.09，停着摆成 X 形、下垂 2.6 度，飞行时往上锥 2 度。"""
    k.part('body')
    m = d.mast
    k.lathe((0, d.DT, HZ), (0, 1, 0), [(.62, 0), (.62, .1), (.5, .2), (.4, .32), (.36, m), (0, m)], 'greenDark', 28, name='mast')
    k.lathe((0, d.DT + .34, HZ), (0, 1, 0), [(.48, 0), (.48, .06), (0, .06)], 'gun', 28, name='swash')
    k.part('rotorL', (0, d.PL, HZ), 'body')
    k.lathe((0, d.PL - .14, HZ), (0, 1, 0), [(.5, 0), (.5, .26), (.38, .36), (0, .38)], 'gun', 28, name='hub')
    r0, R = 1.0, d.R
    half = (R - r0) / 2
    for i in range(d.n):
        a = i * math.tau / d.n + math.radians(PHASE)
        u = Vector((math.sin(a), 0, math.cos(a)))
        k.box(tuple(u * .72 + Vector((0, d.PL, HZ))), (.34, .2, .8), 'gun', .02, a, 0, 'cuff')
        k.box(tuple(u * (r0 + half) + Vector((0, d.PL - math.sin(d.droop) * half, HZ))), (d.chord, .09, half * 2), 'greyDark', .015, a, d.droop, 'blade')
    k.part('body')


def gun(k, d):
    """机头下一只方炮座，一门外径 0.17 的炮：同 v7，跟着机腹抬高。"""
    h = d.y0 - .62
    k.part('body')
    k.lathe((0, .66 + h, 3.9), (0, -1, 0), [(.4, 0), (.4, .06), (0, .06)], 'gun', 24, name='gun.ring')
    k.part('gun', (0, .6 + h, 3.9), 'body')
    k.box((0, .4 + h, 3.9), (.72, .4, .9), 'greyDark', .03, name='gun.box')
    k.box((0, .4 + h, 4.42), (.34, .26, .2), 'gun', .02, name='gun.root')
    k.lathe((0, .4 + h, 4.5), (0, 0, 1), [(.12, 0), (.12, .34), (.085, .38), (.085, 1.1), (.105, 1.12), (.105, 1.36), (.062, 1.36), (.062, 1.2)], 'gun', 20, name='barrel', open_=True)
    k.box((.47, .44 + h, 3.74), (.2, .3, .5), 'gun', .02, name='gun.feed')
    k.part('body')


def gear(k, d):
    """主起落架同 v7（主轮 0.92 × 0.42，上半埋进轮舱，朝外一块 0.2 厚的护板），贴着收窄后的浴盆；机腹抬高后轮子多露出一点。"""
    r, w, z, hx = .46, .42, 2.75, d.X(1.42)
    top = d.Y(1.2)                                                               # 护板和挡泥板顶到侧甲下沿：不在轮舱上面留一条黑缝
    lo = min(.54, d.y0 - .08)                                                    # 轮舱的底跟着机腹抬高，不从机腹下面露出一只盒子
    for s in S:
        k.box((s * (hx + .03), (lo + 1.08) / 2, z), (.58, 1.08 - lo, 1.1), 'pitch', 0, name='gear.bay')
        k.lathe((s * (hx - .22), r, z), (s, 0, 0), [(.1, 0), (.1, .3)], 'gun', 16, name='gear.axle')
        k.wheel((s * (hx + .28), r, z), s, r, w, nuts=6, lugs=0)
        for e in (-1, 1):
            k.box((s * (hx + .05), (lo - .04 + 1.06) / 2, z + e * .61), (.54, 1.06 - lo + .04, .16), 'greyDark', .03, name='gear.wall')
        k.box((s * (hx + .1), top - .06, z), (.8, .12, 1.38), 'greenDark', .02, name='gear.fender')
        k.plate([(s * (hx + .5), top, z - .69), (s * (hx + .5), top, z + .69), (s * (hx + .5), r, z + .55), (s * (hx + .5), r, z - .55)], (-s * .2, 0, 0), 'green', .04, name='gear.spat')
        k.lamps((s * (hx + .06), .82, z + .705), aim=(s * .04, .15, 1), box='greyDark')


def scale(k, d, s):
    """给人尺度的东西，聚在座舱一侧：两级踏板、肩上一只扶手、一根短天线。"""
    Y = d.Y
    for y in (Y(1.3), Y(1.66)):
        k.box((s * (d.hw + .07), y, 2.42), (.14, .05, .26), 'gun', .01, name='step')
    n = Vector((s * (d.yt - Y(1.9)), d.hw - d.X(1.12), 0)).normalized()
    p = Vector((s * (d.hw - .3 * (d.hw - d.X(1.12))), Y(1.9) + .3 * (d.yt - Y(1.9)), 0))
    k.pipe([tuple(p + Vector((0, 0, 2.7))), tuple(p + n * .1 + Vector((0, 0, 2.7))), tuple(p + n * .1 + Vector((0, 0, 3.2))), tuple(p + Vector((0, 0, 3.2)))], .016, 'gun', .04, 8, 'grab')
    k.pipe([(s * d.X(1.0), d.yt, 1.12), (s * d.X(1.0), d.yt + .66, .96)], .014, 'gun', 0, 6, 'whip')
    k.box((s * d.X(1.0), d.yt + .04, 1.12), (.1, .08, .1), 'gun', .01, name='whip.base')


def build_var(k, name, fly=False):
    d = Dim(VAR[name], fly)
    body(k, d)
    nose(k, d)
    cockpit(k, d)
    engines(k, d)
    wings(k, d)
    tail(k, d)
    rotor(k, d)
    gun(k, d)
    gear(k, d)
    scale(k, d, 1)
    return d


def build(k):
    """给 tools/blender.mjs 用：OWL_V8 选哪一案（默认 B）。"""
    build_var(k, os.environ.get('OWL_V8', 'B'))
    if os.environ.get('CLAY'):
        k.clay()


# ---------- 白模的镜头和光（照 clay_types.py 的 main） ----------
FRAME = (3.0, 3.9, -8.4, 5.9)                                                    # 机身的取景框（半宽, 顶高, 尾 z, 头 z）；桨盘另加一圈半径 7.05 的点。四案用同一个，比例尺相同
VIEWS = {
    'hero': {'az': 44, 'el': 13, 'lens': 80, 'size': (960, 500), 'ground': True},                # 停机，前侧面（主页机位）
    'side': {'az': 90, 'el': 1.5, 'lens': 400, 'size': (960, 330), 'ground': True},              # 停机，正侧面
    'top': {'az': 90, 'el': 89.5, 'lens': 400, 'size': (960, 830), 'ground': False},              # 正俯视，机头朝左
    'fly': {'az': 58, 'el': 55, 'lens': 300, 'size': (960, 860), 'ground': True, 'sun_el': 62},  # 飞行姿态：悬在 LIFT 高、低头 NOSE 度，俯 55 度（接近游戏镜头）
    'flyside': {'az': 90, 'el': 4, 'lens': 400, 'size': (960, 420), 'ground': True, 'sun_el': 62},
    'pair': {'az': 44, 'el': 13, 'lens': 80, 'size': (1920, 800), 'ground': True, 'margin': 1.1},               # 和铁砧 v5 并排
}
LIFT, NOSE = 4.0, 6.0


def main():
    import time
    import bpy
    import numpy as np
    import kit as K
    job = json.load(open(sys.argv[sys.argv.index('--') + 1], encoding='utf-8'))
    bridge = json.load(open(job['bridge'], encoding='utf-8'))
    fly, kk = job.get('fly', False), job.get('k', 1)
    sc = bpy.context.scene
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    p = bpy.context.preferences.addons['cycles'].preferences
    gpu = []
    for t in ('OPTIX', 'CUDA'):
        p.compute_device_type = t
        p.get_devices()
        gpu = [q for q in p.devices if q.type == t]
        if gpu:
            break
    if not gpu:
        raise SystemExit('没有找到能用的显卡，不用处理器硬算')
    for q in p.devices:
        q.use = q.type == t
    sc.render.engine = 'CYCLES'
    c = sc.cycles
    c.device, c.samples, c.adaptive_threshold, c.use_denoising, c.denoiser, c.denoising_use_gpu = 'GPU', job.get('samples', 40), .02, True, 'OPENIMAGEDENOISE', True
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.time_limit = 4, 2, 2, 40
    sc.view_settings.view_transform, sc.view_settings.look = 'Standard', 'None'
    sc.render.image_settings.file_format, sc.render.image_settings.color_mode = 'PNG', 'RGBA'
    sc.render.film_transparent, sc.render.resolution_percentage = True, 100
    stage = bpy.data.collections.new('stage')
    sc.collection.children.link(stage)
    w = bpy.data.worlds.new('grey')
    if not w.node_tree:
        w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs['Color'].default_value, bg.inputs['Strength'].default_value = (.5, .52, .56, 1), job.get('sky', .5)
    sc.world = w
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    stage.objects.link(cam)
    sc.camera = cam
    sd = bpy.data.lights.new('sun', 'SUN')
    sd.energy, sd.angle, sd.color = job.get('sun', 3.2), math.radians(1.5), (1, .96, .9)
    sun = bpy.data.objects.new('sun', sd)
    stage.objects.link(sun)
    me = bpy.data.meshes.new('ground')
    me.from_pydata([(-200, -200, 0), (200, -200, 0), (200, 200, 0), (-200, 200, 0)], [], [(0, 1, 2, 3)])
    ground = bpy.data.objects.new('ground', me)
    stage.objects.link(ground)
    ground.is_shadow_catcher = True

    def aim(view, pts):
        """按角度摆镜头，退到刚好装下取景框；太阳跟着镜头走，在画面右前上方。"""
        az, el = math.radians(view['az']), math.radians(view['el'])
        d = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))
        cam.data.lens, cam.data.clip_end = view['lens'], 4000
        q = d.to_track_quat('Z', 'Y')
        R = np.array(q.to_matrix())
        pts = pts @ R
        tx = 18 / view['lens'] / view.get('margin', 1.03)
        ty = tx / (view['size'][0] / view['size'][1])
        mid = (pts.min(0) + pts.max(0)) / 2
        for _ in range(12):
            x, y, z = (pts - mid).T
            D = max((np.abs(x) / tx + z).max(), (np.abs(y) / ty + z).max())
            sx, sy = x / (D - z), y / (D - z)
            mid = mid + np.array([(sx.max() + sx.min()) / 2 * D, (sy.max() + sy.min()) / 2 * D, 0]) * .9
        cam.location = Vector(R @ (mid + np.array([0, 0, D])))
        cam.rotation_euler = q.to_euler()
        a, e = math.radians(view['az'] + view.get('sun_az', 62)), math.radians(view.get('sun_el', 40))
        to_sun = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
        sun.rotation_euler = to_sun.to_track_quat('Z', 'Y').to_euler()

    def span(objs):
        a = np.concatenate([np.array([(o.matrix_world @ v.co)[:] for v in o.data.vertices]) for o in objs])
        lo, hi = a.min(0), a.max(0)
        return {'x': [round(float(lo[0]), 2), round(float(hi[0]), 2)], 'y': [round(float(lo[2]), 2), round(float(hi[2]), 2)], 'z': [round(float(-hi[1]), 2), round(float(-lo[1]), 2)]}

    blur = bpy.data.materials.new('blur')
    if not blur.node_tree:
        blur.use_nodes = True
    b = next(n for n in blur.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value, b.inputs['Alpha'].default_value = (.03, .03, .035, 1), .9, job.get('blur', .22)
    os.makedirs(job['out'], exist_ok=True)
    log = {}
    hx, hy, z0, z1 = FRAME                                                       # 取景：机身的盒子加一圈最大的桨盘（比整只大盒子贴身，四案仍用同一个）
    up = LIFT + .6 if fly else 0
    box = np.array([K.P((x, y, z))[:] for x in (-hx, hx) for y in (0, hy + up) for z in (z0, z1)] + [K.P((math.sin(a) * 7.05, 3.7 + up + e, HZ + math.cos(a) * 7.05))[:] for a in (i / 36 * math.tau for i in range(36)) for e in (-.5, .7 if fly else .2)])
    for name in job['vars']:
        t = time.time()
        if name == 'v7':
            import owl
            k = K.Kit(bridge, fine=owl.META.get('fine'))
            owl.build(k)
            info = {'R': owl.ROTOR}
        else:
            k = K.Kit(bridge, fine=META.get('fine'))
            d = build_var(k, name, fly)
            info = {'R': d.R, 'PL': round(d.PL, 2), 'DT': round(d.DT, 2), 'FT': round(d.FT, 2), 'wide': d.hw * 2, 'deep': round(d.yt - d.y0, 2)}
        k.clay()
        if fly:                                                                  # 飞行：加一片半透明的桨盘虚影（旋翼在转），桨叶照旧留着
            R_, pl, hz = (owl.ROTOR, 3.38, 0) if name == 'v7' else (d.R, d.PL, HZ)
            bm = bmesh.new()
            vs = [bm.verts.new(K.P((math.sin(a) * R_, pl + .06, hz + math.cos(a) * R_))) for a in (i / 72 * math.tau for i in range(72))]
            bm.faces.new(vs)
            dm = bpy.data.meshes.new('disc')
            bm.to_mesh(dm)
            bm.free()
            dm.materials.append(blur)
            disc = bpy.data.objects.new('disc', dm)
            k.col.objects.link(disc)
            disc.parent = k.root
            k.root.rotation_euler = (math.radians(NOSE), 0, 0)
            k.root.location = (0, 0, LIFT)
        models = [k]
        pts = box
        if job.get('pair'):                                                      # 铁砧 v5 的白模摆在画面左边，离镜头一样远
            import anvil
            k2 = K.Kit(bridge, fine=anvil.META.get('fine'))
            anvil.build(k2)
            k2.clay()
            k2.root.scale = (anvil.META['scale'],) * 3
            off = Vector((-.72, -.69, 0)) * job.get('gap', 11.5)
            k2.root.location = off
            models.append(k2)
            bpy.context.view_layer.update()
            ob = [o for o in k.objs + k2.objs if not o.hide_render and len(o.data.vertices)]
            pts = np.concatenate([np.array([(o.matrix_world @ v.co)[:] for v in o.data.vertices]) for o in ob])
        bpy.context.view_layer.update()
        seen = [o for o in k.objs if not o.hide_render and len(o.data.vertices)]
        core = [o for o in seen if not any(o.name.startswith(n) for n in ('blade', 'cuff', 'whip', 'barrel'))]
        hull = [o for o in seen if any(o.name.startswith(n) for n in ('core', 'belly', 'tub', 'wall', 'shoulder', 'roof'))]
        log[name] = {**info, 'all': span(seen), 'core': span(core), 'hull': span(hull) if hull and not fly else None, 'build_s': round(time.time() - t, 1)}
        for vn in job['views']:
            v = VIEWS[vn]
            aim(v, pts)
            ground.hide_render = not v['ground']
            sc.render.resolution_x, sc.render.resolution_y = int(v['size'][0] * kk), int(v['size'][1] * kk)
            sc.render.filepath = os.path.join(job['out'], f'{name}-{vn}.png')
            bpy.ops.render.render(write_still=True)
        log[name]['s'] = round(time.time() - t, 1)
        for m in models:
            for o in list(m.col.objects):
                bpy.data.objects.remove(o)
            bpy.data.collections.remove(m.col)
        json.dump(log, open(job['log'], 'w', encoding='utf-8'), indent=1)
    print('DONE')


if __name__ == '__main__':
    main()
