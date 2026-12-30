# 游隼（武装直升机，游戏里叫 owl）· 亚洲型 · 主页精细版 v8（C-250）。用户 12-30 从三只白模里选了 C 案；白模三案和它的镜头留在 owl_v8_clay.py。
# 大形和尺寸照 C 案一字不动（规格单 armour-v1.md 第 2.5 节「亚洲型定稿 C」）：机身宽 1.9、底到背 0.80 到 2.12、背甲顶 2.58；旋翼半径 7.0、四片、弦 0.58；桨盘高 3.38、垂尾顶 2.81；桨毂前移 0.4；翼尖 2.95；全长 14.2。
# 从 v7（owl.py，不动）搬来：漆面（军绿、下半深灰、白色机号和白条）、板缝、螺栓、把手、踏板、天线、灯、观察窗。机号按窄机身缩：侧甲 0.5 → 0.38，背甲 0.92 → 0.62。
# 精细版加的：
#   旋翼：桨叶是有厚薄的翼型（根 0.11、梢 0.045），根部收成窄颈接进夹板，前缘一条防蚀包边，桨尖后掠、收窄、略下折；停放时往下弯而不是一根直杆。
#     桅杆收成细颈，外面套两只倾斜盘环（下环不转、三根作动筒从机背顶上来；上环跟着转），四根变距拉杆接到桨叶根的摇臂，再加减摆器和扭力臂：看得出每片桨怎么变距、哪些跟着转。
#   座舱窗缝：角柱、中梁、下沿压条、一只雨刷；顶甲上一只逃生口。发动机：带唇口和竖叶片的进气口，双层排气管。挂架：前后整流块、箍带、电缆。
#   连成一体（C 案俯视像「一根杆挂两只箱子」）：不加宽机身，靠三级往外退的台阶——背甲 → 发动机侧罩→ 肩甲 → 翼根整流板。翼根板从肩甲的坡面一路铺到短翼中段，后缘往后收成一块三角，俯视是一整块三角翼长在机身上；
#     白斜条在肩甲、翼根板、短翼上是同一道 45 度线，左右各一道，把三块串起来。
# 给人尺度的东西聚在座舱一侧（SIDE）：舱门缝和把手、两级踏板、肩上扶手、短天线。没有型号名、国别标记和旗徽，不用红色。
# 用法：node tools/blender.mjs owl_v8 --still …；环境变量：CLAY=1 白模，OWL_FLY=1 飞行姿态，OWL_PAIR=米 和铁砧 v5 并排，OWL_PHASE 停放时第一片桨叶的角度。
import json
import math
import os
import sys

import bmesh
from mathutils import Matrix, Vector

from kit import P, Panel

META = {'scale': 1.0, 'like': 'unit.owl.cn', 'fine': {'dust': (.12, .5)}}
NO = '426'                                                                       # 机号，同 v7
S = (-1, 1)
SIDE = int(os.environ.get('OWL_SIDE', '1'))                                      # 给人尺度的那一组东西放哪一侧
GAME = 1.6                                                                       # 停机坐标比游戏坐标高多少（只在 --check 比轮廓时用）
PAIR = float(os.environ.get('OWL_PAIR', '0'))                                    # 不是 0 时把铁砧 v5 也搭进来并排（两者中心隔多少米）
FLY = bool(os.environ.get('OWL_FLY'))                                            # 飞行姿态：悬在 LIFT 高、低头 NOSE 度、桨叶上锥、加一片很淡的桨盘
LIFT, NOSE = 6.5, 6.0
GUN = 'owl.gun' if PAIR else 'gun'                                               # 并排时铁砧也有一个叫 gun 的部件
W = 2.95                                                                         # 翼尖离中线，同游戏参数 wing
DUCT, CANT = 1.32, .46                                                           # 尾涵道半径和倾斜，同游戏参数
Z0, Z1, TIP = -2.6, 3.6, 5.86                                                    # 机身主段、机头尖
HZ = .4                                                                          # 桨毂在机身中心前面多少
# hw 机身半宽；y0 机腹离地；yt 机背高；eh 发动机舱（连背甲）高出机背多少；R 旋翼半径；chord 弦长；n 桨叶数；mast 桅杆高；wy 翼根顶面高；an 短翼下反（每米降多少）
C = dict(hw=.95, y0=.80, yt=2.12, eh=.46, R=7.0, chord=.58, n=4, mast=.70, wy=1.72, an=.06)
DROOP = .045                                                                     # 停放时桨尖下垂（弧度，2.6 度）
PHASE = float(os.environ.get('OWL_PHASE', '66' if FLY else '82'))                # 停放时第一片桨叶离机头方向多少度。82：主页的夜景里没有一片挡住机身，桨影不压机号；飞行图用 66，俯视时后面那片让开背甲上的机号（白模是 70）
SLASH, SLASH_W = 2.2, .58                                                        # 白斜条：中线是 |x| + z = SLASH，宽 SLASH_W
TIPS = os.environ.get('OWL_TIPS', '1') == '1'
try:
    MODE = json.load(open(sys.argv[-1], encoding='utf-8')).get('mode')
except Exception:
    MODE = None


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


def slash(k, panels, flip):
    """白斜条：|x| + z = SLASH 的一道 45 度线，左右对称。肩甲、翼根板、短翼都用这一条，接得上。"""
    e, far = SLASH_W / math.sqrt(2), 30
    return k.paint(panels, [[(-far, SLASH - e + far), (far, SLASH - e - far), (far, SLASH + e - far), (-far, SLASH + e + far)]], (0, 0, 0), (flip, 0, 0), (0, 0, 1), 'mark', name='slash')


def line(k, a, b, n, w=.018, mat='pitch', name='seam'):
    """面上一道细缝（舱门边、舵面的铰链线）：贴在面上的薄条，不切板。"""
    a, b, n = Vector(a), Vector(b), Vector(n).normalized()
    s = (b - a).normalized().cross(n) * w / 2
    return k.prism([a - s + n * .007, a + s + n * .007, b + s + n * .007, b - s + n * .007], tuple(-n * .03), mat, 0, name)


def door(k, o, u, v, n, latch=2, name='door'):
    """一块检修口盖：四道细缝加两只按扣。o 一只角，u、v 两条边。"""
    o, u, v, n = Vector(o), Vector(u), Vector(v), Vector(n).normalized()
    q = [o, o + u, o + u + v, o + v]
    for i in range(4):
        line(k, q[i], q[(i + 1) % 4], n, .016, name=name)
    uu, vv = u.normalized(), v.normalized()
    for i in range(latch):
        c = o + v - vv * .05 + u * ((i + .5) / latch if latch > 1 else .5)
        k.wedge([c + uu * x + vv * y + n * z for x in (-.035, .035) for y in (-.014, .014) for z in (-.01, .012)], 'gun', 0, name + '.latch')


def body(k, d):
    """机身主段：同 C 案；侧甲喷机号，后段加一只检修口。返回肩甲的面板 {-1: …, 1: …}。"""
    X, Y, hw = d.X, d.Y, d.hw
    k.part('body')
    xb, xt, y0, yl, yw0, yw1, yt = X(1.12), X(1.42), d.y0, Y(1.12), Y(1.2), Y(1.9), d.yt
    sh = {}
    k.prism([(x, y, Z0 - .2) for x, y in ((hw - .5, Y(.72)), (hw - .24, Y(1.15)), (hw - .24, Y(1.86)), (hw - .5, Y(2.3)), (.5 - hw, Y(2.3)), (.24 - hw, Y(1.86)), (.24 - hw, Y(1.15)), (.5 - hw, Y(.72)))], (0, 0, Z1 - Z0 + .2), 'greyDark', 0, 'core')
    k.plate([(-xb, y0, Z0 - .1), (xb, y0, Z0 - .1), (xb, y0, Z1), (-xb, y0, Z1)], (0, .14, 0), 'greyDark', .04, [((-2, y0, z), (2, y0, z)) for z in (-.6, 1.4)], .03, 'gun', name='belly')
    for s in S:
        n = Vector((s * (yl - y0), -(xt - xb), 0)).normalized()
        k.plate([(s * xb, y0, Z0 - .1), (s * xb, y0, Z1), (s * xt, yl, Z1), (s * xt, yl, Z0 - .1)], tuple(-n * .22), 'greyDark', .045, [((s * xb, y0, z), (s * xt, yl, z)) for z in (-.6, 1.4)], .03, 'gun', .1, 'tub')
        wall = k.plate([(s * hw, yw0, Z0), (s * hw, yw0, Z1), (s * hw, yw1, Z1), (s * hw, yw1, Z0)], (-s * .24, 0, 0), 'green', .045, [((s * hw, yw0, z), (s * hw, yw1, z)) for z in (-.6, 1.4)], .03, 'greyDark', .1, 'wall')
        k.number(wall, NO, (s * hw, (yw0 + yw1) / 2, 3.03), (0, 0, -s), (0, 1, 0), .38)      # 翼前那块，和 v7 同一处
        k.bolts([(s * (hw + .004), y, z) for y in (yw0 + .1, yw1 - .1) for z in (Z0 + .14, Z1 - .1)], (s, 0, 0), .036, .026)
        n = Vector((s * (yt - yw1), hw - xb, 0)).normalized()                    # 肩上的斜甲
        sh[s] = k.plate([(s * hw, yw1, Z0), (s * hw, yw1, Z1), (s * xb, yt, Z1), (s * xb, yt, Z0)], tuple(-n * .2), 'green', .045, [((s * hw, yw1, z), (s * xb, yt, z)) for z in (-.6, 1.4)], .03, 'greyDark', .1, 'shoulder')
    k.plate([(-xb, yt, Z0), (xb, yt, Z0), (xb, yt, Z1), (-xb, yt, Z1)], (0, -.12, 0), 'green', .03, name='roof')
    return sh


def nose(k, d):
    """机头：钝头的楔，同 C 案；两侧各一只设备舱口盖。机头尖是不发光的深色观察窗（ART-720）。"""
    Y, fn = d.Y, d.fn
    k.wedge(d.sec([(1.42, 1.2), (1.5, 1.22), (1.5, 1.9), (1.12, 2.36)], Z1 + .03) + d.sec([(.5, 1.24), (.56, 1.28), (.56, 1.6), (.36, 1.78)], TIP, fn), 'green', .045, 'nose')
    k.wedge(d.sec([(1.12, .62), (1.42, 1.12), (1.3, 1.16)], Z1 + .03) + d.sec([(.4, .98), (.52, 1.18), (.46, 1.2)], TIP - .12, fn), 'greyDark', .045, 'nose.tub')
    k.wedge([(sx * x, y, z) for sx in S for x, z in ((d.hw - .26, Z1 + .03), (.4 * fn, TIP - .2)) for y in (Y(1.1), Y(1.24))], 'greyDark', 0, 'nose.core')
    k.box((0, Y(1.42), TIP - .055), (.7 * fn, .17, .12), 'pitch', .01, name='nose.port.frame')
    k.box((0, Y(1.42), TIP + .005), (.6 * fn, .09, .03), 'glass', 0, name='nose.port')
    lo = lambda t: Vector((d.hw + (.56 * fn - d.hw) * t, Y(1.22) + (Y(1.28) - Y(1.22)) * t, Z1 + .03 + (TIP - Z1 - .03) * t))
    hi = lambda t: Vector((d.hw + (.56 * fn - d.hw) * t, Y(1.9) + (Y(1.6) - Y(1.9)) * t, Z1 + .03 + (TIP - Z1 - .03) * t))
    q = lambda t, h: lo(t).lerp(hi(t), h)
    for s in S:
        f = lambda p: Vector((s * p.x, p.y, p.z))
        a, b, c = f(q(.1, .16)), f(q(.42, .16)), f(q(.1, .84))
        n = (b - a).cross(c - a)
        door(k, a, b - a, c - a, n if n.x * s > 0 else -n)
    k.bolts([(sx * x, d.ntop(z) + .004, z) for sx in S for x, z in ((.56, 3.78), (.3, 5.7))], (0, 1, .25), .036, .026)


def cockpit(k, d):
    """座舱：0.2 厚的整块顶甲压着一圈 0.25 高的窗缝（大形同 C 案）；窗缝加角柱、中梁、压条和一只雨刷，顶甲上一只逃生口。"""
    c, yt = d.fc, d.yt
    SILL, EAVE, CAB = yt + .11, yt + .36, yt + .56
    k.wedge([(sx * x * c, y, z) for sx in S for x, y, z in ((.95, yt - .06, 1.0), (.95, yt - .06, 3.6), (.5, d.ntop(4.9) - .01, 4.9), (.86, SILL, 1.14), (.86, SILL, 2.66), (.6, SILL, 3.02))], 'green', .045, 'cockpit')
    g = [(.54, 2.94), (.8, 2.58), (.8, 1.5)]
    k.wedge([(sx * (x * c + e), y, z + (e if z > 2.9 else 0)) for sx in S for y, e in ((SILL - .02, .02), (EAVE + .02, 0)) for x, z in g], 'glass', 0, 'slit')
    k.box((0, (SILL + EAVE) / 2, 1.35), (1.72 * c, EAVE - SILL + .04, .42), 'green', .03, name='cockpit.back')
    k.plate([(-.6 * c, CAB, 3.06), (.6 * c, CAB, 3.06), (.86 * c, CAB, 2.7), (.86 * c, CAB, 1.16), (-.86 * c, CAB, 1.16), (-.86 * c, CAB, 2.7)], (0, EAVE - CAB, 0), 'green', .045, name='brow')
    k.bolts([(sx * .74 * c, CAB + .004, z) for sx in S for z in (1.3, 2.6)], (0, 1, 0), .034, .024)
    ym, h = (SILL + EAVE) / 2, EAVE - SILL
    for x, z, yaw, w in [(0, 2.955, 0, .05)] + [(sx * (.54 * c + .008), 2.945, sx * .5, .06) for sx in S] + [(sx * (.8 * c + .008), 2.58, sx * 1.2, .06) for sx in S] + [(sx * (.8 * c + .01), 2.04, math.pi / 2, .05) for sx in S]:
        k.box((x, ym, z), (w, h + .02, .05), 'greenDark', 0, yaw, 0, 'post')
    k.pipe([(sx * (x * c + .035), SILL + .012, z + (.035 if z > 2.9 else 0)) for sx, pts in ((1, g[::-1]), (-1, g)) for x, z in pts], .016, 'gun', 0, 6, 'sill')
    k.pipe([(.2, SILL + .02, 3.0), (.19, SILL + .05, 3.0), (.07, EAVE - .045, 2.985)], .009, 'gun', 0, 6, 'wiper')
    door(k, (-.34, CAB, 1.42), (.68, 0, 0), (0, 0, .72), (0, 1, 0), 2, 'escape')


def engines(k, d):
    """发动机舱。C 案的两只箱子不动，外面各罩一块斜的侧罩：上沿藏在背甲底下，下沿落在肩甲上，俯视是背甲和肩甲之间的一级台阶。进气口在前，双层排气管在后。背甲上喷机号。返回侧罩面板。"""
    f, yt, DT = d.fx, d.yt, d.DT
    ey, eh = (yt - .02 + DT - .18) / 2, DT - .18 - yt + .02
    out = {}
    for s in S:
        k.box((s * .8 * f, ey, -.85), (.66 * f, eh, 3.3), 'greenDark', .03, name='engine')
        # 进气口：一圈唇口，里面黑的，三片竖叶
        x0, x1, y0, y1, z = .27, .75, yt + .015, DT - .2, .8
        for c, q in (((x0 + x1) / 2, y0 + .02, .04, x1 - x0), ((x0 + x1) / 2, y1 - .02, .04, x1 - x0)), ((x0 + .025, ey, y1 - y0, .05), (x1 - .025, ey, y1 - y0, .05)):
            for cx, cy, hh, ww in (c, q):
                k.box((s * cx, cy, z + .08), (ww, hh, .2), 'green', .012, name='intake.lip')
        k.box((s * (x0 + x1) / 2, ey, z + .02), (x1 - x0 - .08, y1 - y0 - .06, .04), 'pitch', 0, name='intake')
        for i in (1, 2, 3):
            k.box((s * (x0 + (x1 - x0) * i / 4), ey, z + .1), (.018, y1 - y0 - .07, .1), 'gun', 0, s * .35, 0, 'intake.vane')
        # 排气管：外面一截短罩，里面一根管，管里黑的，中间一只锥
        r, ax, at = .2 * max(f, .8), Vector((s * .5, 0, -1)).normalized(), Vector((s * .84 * f, ey, -2.44))
        k.lathe(at, ax, [(r + .035, 0), (r + .035, .17), (r + .012, .19), (r + .012, .02)], 'greenDark', 24, name='exhaust.shroud', open_=True)
        k.lathe(at, ax, [(r, 0), (r, .38), (r - .022, .38), (r - .03, .06), (0, .06)], 'gun', 24, name='exhaust')
        k.lathe(at + ax * .07, ax, [(r - .032, 0), (r - .032, .01), (0, .01)], 'soot', 20, name='exhaust.dark')
        k.lathe(at + ax * .06, ax, [(.07, 0), (.055, .14), (.015, .24), (0, .245)], 'gun', 16, name='exhaust.cone')
        # 侧罩
        xb, yb = d.hw - .02, d.Y(1.9) + .035
        a, b, c, e = Vector((s * .765, DT - .235, -2.3)), Vector((s * .765, DT - .235, .3)), Vector((s * xb, yb, .62)), Vector((s * xb, yb, -2.5))
        n = Vector((s * (a.y - e.y), xb - .765, 0)).normalized()
        at_ = lambda t, z: Vector((s * (.765 + (xb - .765) * t), a.y + (yb - a.y) * t, z))
        out[s] = k.plate([a, b, c, e], tuple(-n * .16), 'green', .04, [(at_(0, z), at_(1, z)) for z in (-.6, -1.55)], .028, 'greyDark', .08, 'cowl')
        k.grille(at_(.2, -1.7 if s > 0 else -2.24) + n * .004, (0, 0, -s), at_(1, 0) - at_(0, 0), (.54, .33), n, 5, 'gun')
        door(k, at_(.2, -1.4) + n * .002, (0, 0, .64), (at_(1, 0) - at_(0, 0)) * .6, n, 2, 'cowl.door')
        k.bolts([at_(t, z) + n * .003 for t in (.16, .84) for z in (-.44, .16)], n, .034, .024)
    k.box((0, ey - .02, -.85), (.96 * f, eh - .04, 3.3), 'greyDark', 0, name='spine')
    deck = k.plate([(-1.22 * f, DT, -2.56), (1.22 * f, DT, -2.56), (1.22 * f, DT, 1.0), (-1.22 * f, DT, 1.0)], (0, -.2, 0), 'green', .05, [((-2, DT, -.6), (2, DT, -.6))], .03, 'greyDark', .08, 'deck')
    k.number(deck, NO, (0, DT, -1.72), (-1, 0, 0), (0, 0, 1), .62)
    k.bolts([(sx * (1.22 * f - .1), DT + .004, z) for sx in S for z in (-2.44, -.74, -.46, .88)], (0, 1, 0), .04, .03)
    return out


def wings(k, d):
    """厚短翼、挂架、方火箭箱：大形同 C 案。翼根整流板从肩甲的坡面接到短翼中段，后缘往后收成三角，把翼和机身长成一块。返回 {侧: 面板}（翼面和翼根板）。"""
    x0 = d.hw - .2
    y = lambda x: d.wy - (x - x0) * d.an
    tops = {}
    for s in S:
        tops[s] = k.plate([(s * x0, y(x0), 2.3), (s * (W - .04), y(W), .5), (s * (W - .04), y(W), -1.3), (s * x0, y(x0), .2)], (0, -.38, 0), 'green', .05, [((s * x0, y(x0), .68), (s * (W - .04), y(W), -.82))], .024, 'greyDark', .06, 'wing')      # 一道缝：后缘的襟翼
        k.bolts([(s * x, y(x) + .004, z) for x, z in ((2.8, .46), (2.8, -1.1), (1.95, 1.18))], (0, 1, 0), .036, .026)
        # 翼根整流板
        xi, xo = d.hw - .045, 1.74
        yi, yo = d.Y(1.9) + .07, y(xo) + .03
        root = k.plate([(s * xi, yi, 2.02), (s * xo, yo, 1.32), (s * xo, yo, -.6), (s * xi, yi, -2.3)], (0, -.34, 0), 'green', .05, [((s * xi, yi, -.6), (s * xo, yo, -.6))], .03, 'greyDark', .08, 'root')
        tops[s] = tops[s] + root
        up = Vector((s * (yi - yo), xo - xi, 0)).normalized()
        r = lambda x, z: Vector((s * x, yi + (yo - yi) * (x - xi) / (xo - xi) + .004, z))
        k.bolts([r(x, z) for x, z in ((1.64, 1.28), (1.64, -.46), (1.04, 1.78), (1.04, -1.9))], up, .04, .03)
        # 翼尖端板和琥珀灯
        yt_ = y(W)
        k.box((s * (W - .09), yt_ - .2, -.4), (.18, .52, 2.0), 'greenDark', .03, name='tip')
        k.box((s * (W - .09), yt_ - .1, -1.42), (.12, .12, .05), 'amber', 0, name='tip.lamp')
        k.box((s * W, yt_ - .2, -.4), (.02, .05, 1.7), 'gun', 0, name='tip.rail')
        # 挂架：前后各一块整流块压在火箭箱顶上，夹着翼；两只锁块、一根电缆
        pt = y(2.17) - .38 - .025                                                # 火箭箱顶
        k.box((s * 2.17, pt, .15), (.46, .14, 1.7), 'greyDark', .02, name='pylon')
        k.wedge([(s * (2.17 + x), pt + h, z) for x in (-.15, .15) for h, z in ((-.02, .95), (.32, .95), (.24, 1.2), (-.02, 1.4))], 'greyDark', .02, 'pylon.nose')
        k.wedge([(s * (2.17 + x), pt + h, z) for x in (-.15, .15) for h, z in ((-.02, -.6), (.3, -.6), (.2, -.95), (-.02, -1.08))], 'greyDark', .02, 'pylon.tail')
        for z in (.82, -.42):
            for x in (-.27, .27):
                k.box((s * (2.17 + x), pt + .01, z), (.09, .1, .16), 'gun', .01, name='brace')
        k.pipe([(s * 2.02, y(2.02) - .2, -.62), (s * 2.0, pt + .16, -.88), (s * 2.0, pt - .02, -.96)], .022, 'rubber', .08, 8, 'cable')
        a, b = sorted((s * 1.72, s * 2.62))
        k.case((a, pt - .86, -1.15), (b, pt, 1.45), .15, 'green', 'greenDark', .18, name='pod')
        k.box((s * 2.17, pt - .43, 1.45 - .07), (.62, .58, .04), 'pitch', 0, name='pod.panel')
        for x in (1.98, 2.36):
            for h in (pt - .62, pt - .24):
                k.lathe((s * x, h, 1.45 - .05), (0, 0, 1), [(.135, 0), (.135, .035), (.116, .035), (.116, .004)], 'steel', 24, name='tube', open_=True)      # 只有一圈细口是裸钢，管里是黑的：整只圆盖都亮的话，四只之间的暗缝会拼成一个十字
        k.plate([(a + .14, pt - .14, -1.1), (b - .14, pt - .14, -1.1), (b - .14, pt - .72, -1.1), (a + .14, pt - .72, -1.1)], (0, 0, .1), 'greyDark', .025,
                [((s * 2.17, pt - .14, -1.1), (s * 2.17, pt - .72, -1.1)), ((a, pt - .43, -1.1), (b, pt - .43, -1.1))], .025, 'pitch', name='pod.back')
        k.box((s * 2.17, pt - .43, .5), (.96, .92, .3), 'green', .03, name='pod.hoop')
        k.box((s * 2.17, pt - .43, -.62), (.93, .89, .07), 'gun', .008, name='pod.strap')
        k.bolts([(s * 2.654, pt - h, z) for h in (.14, .72) for z in (.4, .6)], (s, 0, 0), .034, .024)
    return tops


def tail(k, d):
    """尾梁、平尾、垂尾、涵道环、腹鳍和尾轮：同 C 案；加舵面的铰链线、尾梁的口盖、涵道内唇一圈。"""
    Y, fb = d.Y, d.fb
    root, end = [(.5, 1.3), (.7, 1.55), (.7, 2.2), (.5, 2.4)], [(.25, 1.8), (.33, 1.92), (.33, 2.25), (.25, 2.36)]
    out = [(1.12, .62), (1.42, 1.12), (1.5, 1.9), (1.12, 2.36)]
    k.wedge(d.sec(out, Z0 - .13) + d.sec(root, -3.9, fb), 'green', .045, 'rear')
    k.wedge(d.sec(root, -3.93, fb) + d.sec(end, -5.8, 1), 'green', .045, 'boom')
    for s in S:
        # 检修口（D-098，C-265）：原来在侧甲后段，被翼根板切掉一角；挪到后面这段收窄的侧面上，那里是一整块平面，什么都不压着它
        A, B0, B1 = (Vector((s * x * f, Y(y), z)) for x, y, z, f in ((1.5, 1.9, Z0 - .13, d.fx), (.7, 1.55, -3.9, fb), (.7, 2.2, -3.9, fb)))
        q, n = (lambda t, h: A.lerp((B0 + B1) / 2, t) + Vector((0, h, 0))), (B1 - A).cross(B0 - A)
        door(k, q(.88, -.1), q(.5, -.1) - q(.88, -.1), (0, .2, 0), n if n.x * s > 0 else -n, name='rear.door')
        k.bolts([(s * (.7 * fb + .002), y, -4.02) for y in (Y(1.7), Y(2.08))], (s, 0, 0), .036, .026)
        k.plate([(s * .3, Y(2.2), -4.3), (s * 1.75, Y(2.14), -5.05), (s * 1.75, Y(2.14), -5.55), (s * .3, Y(2.2), -5.3)], (0, -.16, 0), 'green', .04, [((s * .3, Y(2.2), -5.02), (s * 1.75, Y(2.14), -5.36))], .022, 'greyDark', .05, 'stab')
    fb_, ft = Y(2.3), d.FT
    k.prism([(-.11, y, z) for z, y in ((-4.5, fb_), (-5.85, ft), (-6.4, ft), (-5.6, fb_))], (.22, 0, 0), 'green', .04, 'fin')
    for s in S:
        line(k, (s * .11, fb_ + .06, -5.36), (s * .11, ft - .02, -6.13), (s, 0, 0))
    k.beacon((0, ft, -6.16), .4)                                                 # 白模里是 0.7，灯顶 3.15 正好在桨尖扫过的高度（3.10 到 3.14），会被打到；收到 0.4，灯顶 3.00
    k.prism([(-.2, y, z) for z, y in ((-4.2, Y(1.6)), (-5.62, Y(1.84)), (-5.62, .66), (-5.0, .66))], (.4, 0, 0), 'greenDark', .04, 'keel')
    k.wheel((.125, .25, -5.34), 1, .25, .25, nuts=0, lugs=0)
    for s in S:
        k.box((s * .165, .45, -5.34), (.06, .5, .22), 'gun', .012, name='tail.fork')
    ax = Vector((math.sin(CANT), math.cos(CANT), 0))
    c = Vector((0, Y(2.1), -7.0))
    R = DUCT
    ring(k, c, ax, [(R - .32, -.26), (R - .05, -.26), (R, -.12), (R, .16), (R - .1, .26), (R - .32, .2)], 'green', 48, 'duct')
    ring(k, c, ax, [(R - .335, -.1), (R - .3, -.1), (R - .3, .12), (R - .335, .12)], 'gun', 48, 'duct.lip')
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


FOIL = [(.5, 0), (.43, .3), (.25, .5), (-.1, .42), (-.5, .07), (-.5, -.07), (-.1, -.34), (.25, -.42), (.43, -.28)]      # 翼型：前缘（+）厚而圆，后缘薄
EDGE = [(.507, 0), (.435, .34), (.34, .49), (.34, -.42), (.435, -.32)]           # 前缘包边：套在翼型前面一截外
# 桨叶的站位：离桨毂中心多远、弦长 ÷ 0.58、厚、往后掠多少、往下折多少
BLADE = [(1.02, .5, .11, 0, 0), (1.25, .54, .11, 0, 0), (1.7, 1, .1, 0, 0), (4.0, 1, .085, 0, 0), (6.2, 1, .07, 0, 0), (6.55, .92, .062, .06, 0), (6.82, .72, .054, .16, .015), (7.0, .46, .045, .27, .04)]


def loft(k, rows, foil, at, mat, name):
    """沿桨叶一站一站放样。at(站, 弦向, 高) 给出点。"""
    bm = bmesh.new()
    vs = [[bm.verts.new(at(q, c * q[1], h * q[2])) for c, h in foil] for q in rows]
    n = len(foil)
    for a, b in zip(vs, vs[1:]):
        for i in range(n):
            bm.faces.new([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])
    bm.faces.new(vs[0][::-1])
    bm.faces.new(vs[-1])
    return k._obj(name, bm, mat, 0, smooth=32)


def rotor(k, d):
    """主旋翼。不转的：桅座、细颈、下倾斜盘和三根作动筒。转的（rotorL）：上倾斜盘、四根变距拉杆、扭力臂、桨毂、夹板、减摆器、桨叶。桨盘高、半径、弦长、下垂和 C 案一样。"""
    k.part('body')
    DT, m, up = d.DT, d.mast, Vector((0, 1, 0))
    o = Vector((0, 0, HZ))
    k.wedge([(sx * x, DT + h, HZ + z) for sx in S for x, h, z in ((.68, -.02, .56), (.68, -.02, -.8), (.5, .13, .44), (.5, .13, -.5))], 'green', .04, 'mast.base')
    k.lathe((0, DT + .1, HZ), up, [(.52, 0), (.52, .07), (.4, .13), (.25, .22), (.23, m - .1), (0, m - .1)], 'greenDark', 32, name='mast')
    k.lathe((0, DT + .32, HZ), up, [(.25, 0), (.44, 0), (.44, .06), (.25, .06)], 'greyDark', 32, name='swash.fixed')
    for i in range(3):
        a = math.radians(PHASE + 45 + i * 120)
        u = Vector((math.sin(a), 0, math.cos(a)))
        k.pipe([o + u * .56 + up * (DT + .1), o + u * .5 + up * (DT + .23)], .045, 'greyDark', 0, 10, 'servo')
        k.pipe([o + u * .5 + up * (DT + .22), o + u * .42 + up * (DT + .35)], .025, 'steel', 0, 8, 'servo.rod')
    k.part('rotorL', (0, d.PL, HZ), 'body')
    k.lathe((0, DT + .395, HZ), up, [(.25, 0), (.47, 0), (.47, .06), (.25, .06)], 'gun', 32, name='swash.turn')
    k.lathe((0, d.PL - .15, HZ), up, [(.24, -.06), (.42, 0), (.42, .3), (.33, .36), (.16, .38), (.16, .42), (0, .42)], 'gun', 32, name='hub')
    k.bolts([o + up * (d.PL + .212) + Vector((math.sin(a), 0, math.cos(a))) * .24 for a in (i / 8 * math.tau for i in range(8))], up, .06, .04)
    rise, bend = (math.sin(.035) * (d.R - 1), 1.15) if d.fly else (-math.sin(DROOP) * (d.R - 1), 1.5)
    dy = lambda r: rise * max(0, (r - 1) / (d.R - 1)) ** bend
    for i in range(d.n):
        a = i * math.tau / d.n + math.radians(PHASE)
        u, t = Vector((math.sin(a), 0, math.cos(a))), Vector((math.cos(a), 0, -math.sin(a)))      # u 朝桨尖，t 朝前缘（转的方向）
        p = lambda r, c, h: o + u * r + t * c + up * (d.PL + h)
        for h in (-.085, .085):                                                  # 上下两块夹板
            k.wedge([p(r, c * w, h + e) for r, w in ((.34, .19), (.95, .13), (1.14, .1)) for c in S for e in (-.024, .024)], 'gun', .012, 'fork')
        k.lathe(p(.4, 0, 0), u, [(.1, 0), (.1, .05), (.06, .06), (.06, .1), (.1, .11), (.1, .16)], 'rubber', 16, name='bearing')
        k.wedge([p(r, c * w, h) for r, w in ((.54, .1), (1.2, .13)) for c in S for h in (-.055, .055)], 'greyDark', .012, 'grip')
        k.bolts([p(r, c, .108) for r, c in ((.86, -.06), (.86, .06), (1.04, 0))], up, .075, .06)
        k.wedge([p(r, c, h) for r, c in ((.58, .06), (.76, .06), (.56, .34), (.64, .34)) for h in (-.05, .02)], 'gun', .01, 'horn')      # 变距摇臂：从桨叶根伸到前缘外侧
        lo = o + u * .36 + t * .27 + up * (DT + .44)
        k.pipe([lo, p(.6, .3, -.03)], .024, 'steel', 0, 10, 'link')
        for q in (lo, p(.6, .3, -.06)):
            k.lathe(q - up * .035, up, [(.044, 0), (.044, .07)], 'gun', 12, name='link.end')
        k.pipe([p(.36, -.24, 0), p(.62, -.2, 0)], .042, 'greyDark', 0, 10, 'damper')
        k.pipe([p(.6, -.2, 0), p(.9, -.12, 0)], .024, 'steel', 0, 8, 'damper.rod')
        f = lambda q, c, h: p(q[0], c * d.chord - q[3], dy(q[0]) + h - q[4])
        rows = [q for q in BLADE[:3]] + [(r, 1, .1 + (.07 - .1) * (r - 1.7) / 4.5, 0, 0) for r in (2.6, 3.5, 4.4, 5.3)] + BLADE[4:]
        loft(k, rows, FOIL, f, 'greyDark', 'blade')
        loft(k, [q for q in rows if 2 < q[0] < 6.6], EDGE, f, 'gun', 'blade.edge')
        if TIPS:
            loft(k, [(r, 1.004, .1 + (.07 - .1) * (r - 1.7) / 4.5 + .003, 0, 0) for r in (6.0, 6.18)], FOIL, f, 'tip', 'blade.band')      # 桨尖一道窄白环：夜景里靠它看出旋翼有多大
        k.wedge([f((r, 1, .08, 0, 0), c, h) for r in (4.7, 5.25) for c in (-.49, -.6) for h in (-.006, .006)], 'gun', 0, 'blade.tab')
    a = math.radians(PHASE + 45)                                                 # 扭力臂：上环靠它跟着桨毂转
    u = Vector((math.sin(a), 0, math.cos(a)))
    k.pipe([o + u * .46 + up * (DT + .43), o + u * .58 + up * (DT + .55), o + u * .38 + up * (d.PL - .1)], .03, 'gun', .02, 8, 'scissor')
    k.part('body')


def gun(k, d):
    """机头下一只方炮座，一门外径 0.17 的炮：同 C 案。"""
    h = d.y0 - .62
    k.part('body')
    k.lathe((0, .66 + h, 3.9), (0, -1, 0), [(.4, 0), (.4, .06), (0, .06)], 'gun', 24, name='gun.ring')
    k.part(GUN, (0, .6 + h, 3.9), 'body')
    k.box((0, .4 + h, 3.9), (.72, .4, .9), 'greyDark', .03, name='gun.box')
    for s in S:
        k.bolts([(s * .364, .4 + h + y, 3.9 + z) for y in (-.13, .13) for z in (-.36, .36)], (s, 0, 0), .034, .024)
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
        k.lamps((s * (hx + .1), .82, z + .705), aim=(s * .3, .08, 1), box='greyDark')      # 灯往外偏 17 度：机身窄了，照正前方会把机头下侧烧出一块白（夜景）

def scale(k, d, s):
    """给人尺度的东西，聚在座舱一侧：肩甲上的舱门缝加把手、两级踏板、扶手、一根短天线。"""
    Y = d.Y
    for y in (Y(1.3), Y(1.66)):
        k.box((s * (d.hw + .07), y, 2.42), (.14, .05, .26), 'gun', .01, name='step')
    lo, hi = Vector((s * d.hw, Y(1.9), 0)), Vector((s * d.X(1.12), d.yt, 0))
    n = Vector((s * (hi.y - lo.y), abs(lo.x - hi.x), 0)).normalized()
    q = lambda t, z: lo.lerp(hi, t) + Vector((0, 0, z))
    door(k, q(.1, 1.62), (0, 0, .96), q(.86, 0) - q(.1, 0), n, 0, 'door.seam')
    for z in (1.78, 2.42):                                                       # 铰链
        k.wedge([q(t, z + e) + n * h for t in (.82, .94) for e in (-.05, .05) for h in (-.01, .022)], 'greenDark', .006, 'door.hinge')
    k.pipe([q(.3, 2.2), q(.3, 2.2) + n * .045, q(.3, 2.42) + n * .045, q(.3, 2.42)], .014, 'gun', .02, 8, 'door.handle')
    k.pipe([q(.3, 2.74), q(.3, 2.74) + n * .1, q(.3, 3.24) + n * .1, q(.3, 3.24)], .016, 'gun', .04, 8, 'grab')
    x = s * d.X(1.0)
    k.pipe([(x, d.yt, 1.12), (x, d.yt + .66, .96)], .014, 'gun', 0, 6, 'whip')
    k.box((x, d.yt + .04, 1.12), (.1, .08, .1), 'gun', .01, name='whip.base')


def build(k):
    d = Dim(C, FLY)
    sh = body(k, d)
    nose(k, d)
    cockpit(k, d)
    engines(k, d)
    wing = wings(k, d)
    tail(k, d)
    rotor(k, d)
    gun(k, d)
    gear(k, d)
    scale(k, d, SIDE)
    for s in S:
        slash(k, sh[s] + wing[s], s)
    if MODE == 'check':
        k.root.location = (0, 0, -GAME)
    if FLY:
        bm = bmesh.new()
        bm.faces.new([bm.verts.new((math.sin(a) * d.R, d.PL + .1, HZ + math.cos(a) * d.R)) for a in (i / 72 * math.tau for i in range(72))])
        import bpy
        m = bpy.data.materials.new('disc')
        if not m.node_tree:
            m.use_nodes = True
        b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value, b.inputs['Alpha'].default_value = (.05, .055, .065, 1), .95, float(os.environ.get('OWL_DISC', '.03'))
        k._obj('disc', bm, m)
        k.root.rotation_euler, k.root.location = (math.radians(NOSE), 0, 0), (0, 0, LIFT)
    if PAIR:                                                                     # 和铁砧 v5 摆在同一个场景里比轻重：坦克在原点，直升机挪到镜头的横向上，两者离镜头一样远（同 owl.py）
        import anvil
        sc = anvil.META['scale']
        META['scale'] = sc
        e = k.parts['body'][0]
        e.scale = (1 / sc,) * 3
        e.location = Vector((PAIR * .72, PAIR * .69, 0)) / sc
        anvil.build(k)
    if os.environ.get('CLAY'):
        k.clay()
