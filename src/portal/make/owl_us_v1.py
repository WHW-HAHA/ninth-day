# 游隼（武装直升机）· 美洲型 · 主页精细版 v1（C-256）。白模是 owl_types_v3.py 的 build_us（用户 12-30 同意；一度说和欧洲型对换，当天收回，这架仍是美洲型）。
# 大形和尺寸照白模不动（owl_types_v3.US）：串列两级座舱、机身宽 1.44（连侧甲 2.0）、外挂发动机短舱、细长尾梁、平直厚短翼、固定主起落架、机腹机炮；旋翼半径 6.9（直径 13.8 = 全长 97%）。
# 用户同意时要改的三处（白模太像参考的那一款现实机型），都换成自己的设计，也不撞另外两型（亚洲型：尾端一只大斜环；欧洲型：两层旋翼加两块端板）：
#   1. 机头横圆筒观瞄塔加上面的小方塔 → 凿形机头：一块往前收尖的装甲鼻盖，下面压一只三面拼成的固定多面窗（不转，没有圆筒）。
#   2. 桅顶的圆鼓和它的细脖子 → 贴着桨毂的一块八边扁盖（桨毂整流盖，没有脖子，侧影里旋翼上面不再顶着东西）。
#   3. 后掠垂尾、侧置四片剪刀形尾桨、尾端低置大平尾 → 燕尾：两片往外倒 44 度、后掠的厚板，每片里嵌两只电动小风扇（共四只）代替尾桨；没有平尾。俯视尾端是一个「V」。
# 另外一处为了和亚洲型在 64 像素下分得开：桨叶四片改五片（弦 0.56 → 0.50，实度不变）。环境变量 OWL_US_BLADES=4 改回四片。
# 漆：机身沙黄（用户 12-30 选定，比亚洲型的军绿亮、偏暖；短舱外侧的甲板用暗的一档，白机号才看得清（C-276）；色值只在 livery.py，这里主色写 green、暗块写 greenDark，build 第一行 coat(k, 'us') 换色），机腹、设备、钢件深灰黑；条和编号一律哑光白（rigWhite）；两片短翼和后座舱顶甲各一道白斜条，三道同向；机号在短舱外侧和背甲上；不放旗徽，没有型号名。
# 漆、窗缝、灯、挂架的做法照亚洲型精细版 owl_v8.py（只读参考，没有 import 它：那份文件别人还在改）；从它抄来的通用件见下面「建议挪进 kit.py」。
# 用法（和 owl_v8.py 一样交给 stage.py）：任务里 name 写 owl_us_v1。环境变量：CLAY=1 灰模，OWL_FLY=1 飞行姿态，OWL_PAIR=米 和铁砧 v5 同框，OWL_PHASE 停放时第一片桨叶的角度。
# 直接运行（-P owl_us_v1.py -- 任务.json）：借 owl_types_v3.main 的白模镜头和光出同比例的格子；任务里 'paint': true 就不刷成灰模。
import json
import math
import os
import sys

import bmesh
from mathutils import Matrix, Vector

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)
import kit as K                                                                  # noqa: E402
import owl_types_v3 as T                                                         # noqa: E402

META = {'scale': 1.0, 'fine': {'dust': (.12, .5)}}
NO = '731'                                                                       # 机号（不用 099、191；铁砧 208，亚洲型游隼 426）
S = (-1, 1)
SIDE = int(os.environ.get('OWL_SIDE', '1'))                                      # 给人尺度的那一组东西放哪一侧（主页镜头看到的是 +x）
PAIR = float(os.environ.get('OWL_PAIR', '0'))
FLY = bool(os.environ.get('OWL_FLY'))
LIFT, NOSE_DOWN = float(os.environ.get('OWL_LIFT', '3.6')), 6.0                  # 夜里的墙只有 4.8 高：悬停 3.6，整机和旋翼都落在亮的墙前面，轮廓才看得清（亚洲型黄昏图是 6.5）
N = int(os.environ.get('OWL_US_BLADES', '5'))
U = T.US
CHORD = .5 if N == 5 else U['chord']
DROOP, CONE = .04, -.035
PHASE = float(os.environ.get('OWL_PHASE', '60' if FLY else '74'))
CANT = math.radians(44)                                                          # 燕尾每片往外倒多少
G, GD = 'green', 'greenDark'                                                    # 主色、暗块：由 livery.coat(k, 'us') 换成美洲的沙黄两档

# ---------- 建议挪进 kit.py 的通用件（先写在这里，不改 kit.py） ----------

def ring(k, at, axis, prof, mat='gun', n=40, name='ring'):
    """1. 一圈空心的环（涵道、风扇的内衬）：prof 是 [(半径, 沿轴多远)…] 绕一圈。抄自 owl_v8.py。"""
    ax = Vector(axis).normalized()
    u = ax.orthogonal().normalized()
    w = ax.cross(u)
    bm = bmesh.new()
    rows = [[bm.verts.new(Vector(at) + ax * h + (u * math.cos(a) + w * math.sin(a)) * r) for a in (i / n * math.tau for i in range(n))] for r, h in prof]
    for a, b in zip(rows, rows[1:] + rows[:1]):
        for i in range(n):
            bm.faces.new([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])
    return k._obj(name, bm, mat, 0, smooth=40)


def line(k, a, b, n, w=.018, mat='pitch', name='seam'):
    """2. 面上一道细缝（舱门边）：贴在面上的薄条，不切板。抄自 owl_v8.py。"""
    a, b, n = Vector(a), Vector(b), Vector(n).normalized()
    s = (b - a).normalized().cross(n) * w / 2
    return k.prism([a - s + n * .007, a + s + n * .007, b + s + n * .007, b - s + n * .007], tuple(-n * .03), mat, 0, name)


def door(k, o, u, v, n, latch=2, name='door'):
    """3. 一块检修口盖：四道细缝加按扣。抄自 owl_v8.py。"""
    o, u, v, n = Vector(o), Vector(u), Vector(v), Vector(n).normalized()
    q = [o, o + u, o + u + v, o + v]
    for i in range(4):
        line(k, q[i], q[(i + 1) % 4], n, .016, name=name)
    uu, vv = u.normalized(), v.normalized()
    for i in range(latch):
        c = o + v - vv * .05 + u * ((i + .5) / latch if latch > 1 else .5)
        k.wedge([c + uu * x + vv * y + n * z for x in (-.035, .035) for y in (-.014, .014) for z in (-.01, .012)], 'gun', 0, name + '.latch')


def loft(k, rows, foil, at, mat, name):
    """4. 沿桨叶一站一站放样（有厚薄的翼型）。抄自 owl_v8.py。"""
    bm = bmesh.new()
    vs = [[bm.verts.new(at(q, c * q[1], h * q[2])) for c, h in foil] for q in rows]
    n = len(foil)
    for a, b in zip(vs, vs[1:]):
        for i in range(n):
            bm.faces.new([a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]])
    bm.faces.new(vs[0][::-1])
    bm.faces.new(vs[-1])
    return k._obj(name, bm, mat, 0, smooth=32)


def bore(k, obj, at, axis, r, depth):
    """5. 在做好的件上打一个圆孔（布尔，排在倒角前面）。kit.groove 只会铣直槽。"""
    ax = Vector(axis).normalized()
    n = len(k.objs)
    c = k.lathe(Vector(at) - ax * depth / 2, ax, [(r, 0), (r, depth)], 'pitch', 36, name='cutter')
    del k.objs[n:]
    c.hide_render = c.hide_viewport = True
    m = obj.modifiers.new('bore', 'BOOLEAN')
    m.object, m.operation, m.solver = c, 'DIFFERENCE', 'EXACT'
    if 'edge' in obj.modifiers:
        obj.modifiers.move(len(obj.modifiers) - 1, obj.modifiers.find('edge'))


FOIL = [(.5, 0), (.43, .3), (.25, .5), (-.1, .42), (-.5, .07), (-.5, -.07), (-.1, -.34), (.25, -.42), (.43, -.28)]
EDGE = [(.507, 0), (.435, .34), (.34, .49), (.34, -.42), (.435, -.32)]


# ---------- 机身 ----------
def fuselage(k):
    y0, yt, hw = U['y0'], U['yt'], U['hw']
    core = [(hw - .27, y0), (hw, y0 + .28), (hw, yt)]
    lo, hi = core[:2], core[1:]
    tip = [(.3, 1.05), (.42, 1.18), (.42, 1.62), (.3, 1.72)]
    k.part('body')
    k.wedge(T.sec(lo, -2.6) + T.sec(lo, 4.4), 'greyDark', .045, 'hull.tub')       # 机腹：深灰
    k.wedge(T.sec(hi, -2.6) + T.sec(hi, 4.4), G, .045, 'hull')
    k.wedge(T.sec(core, 4.42) + T.sec(tip, 5.3), G, .045, 'nose')
    for s in S:
        k.wedge([(s * x, y, z) for x in (hw - .05, hw + .3) for y in (.95, 1.52) for z in (-.5, 4.2)] + [(s * x, y, 5.0) for x in (.4, .56) for y in (1.1, 1.42)] + [(s * (hw + .02), y, -1.1) for y in (1.05, 1.45)], G, .045, 'cheek')
        xc = s * (hw + .3)
        for z in (.55, 2.5):
            line(k, (xc, .98, z), (xc, 1.49, z), (s, 0, 0), .026)
        door(k, (xc, 1.06, 2.72), (0, 0, .74), (0, .34, 0), (s, 0, 0))
        k.bolts([(xc + .004 * s, y, z) for y in (1.03, 1.44) for z in (-.38, 4.08)], (s, 0, 0), .036, .026)
        x = s * (hw + .06)
        k.plate([(x, 1.56, 1.4), (x, 1.56, 4.3), (x, yt, 4.3), (x, yt, 1.4)], (-s * .18, 0, 0), G, .04, [((x, 1.5, 3.0), (x, 2.0, 3.0))], .03, 'greyDark', .1, 'hull.wall')
        k.bolts([(x + .004 * s, y, z) for y in (1.62, 1.89) for z in (1.5, 4.2)], (s, 0, 0), .034, .024)


def nose(k):
    """第 1 处：凿形机头。装甲鼻盖往前收尖，下面压一只固定的多面窗（三块平面拼成，像切过的宝石），代替横圆筒和小方塔。"""
    k.wedge([(sx * x, y, z) for sx in S for x, y, z in ((.42, 1.72, 5.31), (.42, 1.47, 5.31), (.2, 1.575, 5.86), (.2, 1.44, 5.86))], G, .03, 'beak')
    k.wedge([(sx * x, y, z) for sx in S for x, y, z in ((.385, 1.465, 5.315), (.385, 1.1, 5.315), (.17, 1.43, 5.8))] + [(0, 1.13, 5.64)], 'glass', 0, 'beak.eye')
    k.box((0, 1.275, 5.3), (.9, .47, .06), 'greyDark', .012, name='beak.frame')
    k.box((0, 1.075, 5.42), (.5, .05, .26), 'gun', .01, name='beak.chin')
    k.bolts([(sx * .34, 1.7 - .26 * .1 + .004, 5.41) for sx in S] + [(sx * .15, 1.585, 5.78) for sx in S], (0, 1, .25), .034, .024)


def cockpit(k):
    """串列两级座舱：大形同白模（前低后高，各一圈窗缝、各压一块顶甲）。加窗柱、压条、雨刷、逃生口。"""
    yt = U['yt']
    k.wedge([(sx * x, y, z) for sx in S for x, y, z in ((.64, yt - .04, 3.05), (.64, 2.32, 3.05), (.64, yt - .04, 4.45), (.64, 2.32, 4.45), (.4, 1.76, 5.2))], 'glass', 0, 'slit')
    k.plate([(-.72, 2.48, 3.0), (.72, 2.48, 3.0), (.72, 2.48, 4.5), (.5, 2.48, 4.7), (-.5, 2.48, 4.7), (-.72, 2.48, 4.5)], (0, -.16, 0), G, .04, name='brow')
    k.box((0, 2.3, 2.2), (1.28, .76, 1.7), 'glass', 0, name='slit.rear')
    roof = k.plate([(-.72, 2.84, 1.25), (.72, 2.84, 1.25), (.72, 2.84, 3.22), (-.72, 2.84, 3.22)], (0, -.18, 0), G, .04, name='brow.rear')
    k.slash(roof, (0, 2.3), .75)                                                 # 后座舱顶甲上再一道同向的白斜条：只有两翼那两道 0.74 宽时，白只占俯视轮廓约 5%；三道 0.62 到 0.74 宽是 7%（规矩 8% 到 15%），所以放宽到 0.75 和 0.84
    for s in S:
        k.box((s * .66, 2.3, 3.05), (.12, .76, .14), G, .02, name='post')
        k.box((s * .655, 2.13, 3.78), (.05, .4, .06), GD, 0, name='post.mid')
        k.box((s * .655, 2.29, 2.2), (.05, .78, .06), GD, 0, name='post.mid')
        k.pipe([(s * .652, yt + .012, 3.12), (s * .652, yt + .012, 4.46), (s * .41, 1.775, 5.2)], .016, 'gun', .05, 6, 'sill')
    k.box((0, 2.04, 4.84), (.05, .06, .82), GD, 0, 0, .64, 'post.front')
    k.pipe([(.2, 1.8, 5.17), (.19, 1.85, 5.12), (.06, 2.2, 4.66)], .009, 'gun', 0, 6, 'wiper')
    k.box((0, 2.36, 1.28), (1.44, .9, .24), G, .03, name='cab.back')
    door(k, (-.3, 2.84, 1.6), (.6, 0, 0), (0, 0, .7), (0, 1, 0), 2, 'escape')
    k.bolts([(sx * .62, 2.844, z) for sx in S for z in (1.35, 3.12)] + [(sx * .62, 2.484, z) for sx in S for z in (3.34, 4.42)], (0, 1, 0), .034, .024)


def engines(k):
    """减速器的脊和背甲（喷机号）；两台发动机挂在机身外两侧，各一只八边短舱，外侧贴一块甲板：同白模。加进气口的唇和黑、排气管里的烟黑、百叶、螺栓。"""
    yt, DT = U['yt'], U['dt']
    k.box((0, 2.34, -.66), (1.0, .82, 3.9), 'greyDark', .03, name='spine')
    deck = k.plate([(-.62, DT, -2.7), (.62, DT, -2.7), (.62, DT, 1.25), (-.62, DT, 1.25)], (0, -.14, 0), G, .05, [((-2, DT, -.86), (2, DT, -.86))], .03, 'greyDark', .08, 'deck')
    k.number(deck, NO, (0, DT, -1.78), (-1, 0, 0), (0, 0, 1), .56)
    k.bolts([(sx * .54, DT + .004, z) for sx in S for z in (-2.6, -.98, -.74, 1.15)], (0, 1, 0), .04, .03)
    k.wedge([(sx * x, y, z) for sx in S for x, y, z in ((.5, yt, -2.58), (.5, 2.7, -2.58), (.3, 2.02, -3.9), (.3, 2.2, -3.9))], 'greyDark', .03, 'spine.rear')
    for s in S:
        T.octa(k, (s * 1.14, 2.12, -2.5), .4, 3.5, GD)
        k.box((s * .76, 2.1, -.7), (.5, .4, 2.4), 'greyDark', .02, name='nacelle.arm')
        k.lathe((s * 1.14, 2.12, .985), (0, 0, 1), [(.285, 0), (.285, .02), (0, .02)], 'pitch', 8, 35, 'intake.dark', .5)
        k.lathe((s * 1.14, 2.12, .96), (0, 0, 1), [(.16, 0), (.16, .1), (0, .34)], 'gun', 16, name='intake')
        ax, at = Vector((s * .75, .25, -1)).normalized(), Vector((s * 1.2, 2.14, -2.4))
        k.lathe(at, ax, [(.29, 0), (.29, .6), (.22, .6), (.22, .12), (0, .12)], 'gun', 20, name='exhaust')
        k.lathe(at + ax * .13, ax, [(.215, 0), (.215, .012), (0, .012)], 'soot', 16, name='exhaust.dark')
        x = s * 1.6
        wall = k.plate([(x, 1.84, -2.1), (x, 1.84, .6), (x, 2.4, .6), (x, 2.4, -2.1)], (-s * .12, 0, 0), GD, .04, [((x, 1.8, -.72), (x, 2.5, -.72))], .028, 'greyDark', .07, 'nacelle.wall')
        k.number(wall, NO, (x, 2.12, -.06), (0, 0, -s), (0, 1, 0), .36)                # 机号喷在短舱外侧的甲板上：侧甲上那一处从主页镜头看会被起落架的减震柱和挂架挡住
        k.grille((x + .004 * s, 2.28, -1.12 if s > 0 else -1.74), (0, 0, -s), (0, -1, 0), (.62, .3), (s, 0, 0), 5, 'gun')
        k.bolts([(x + .004 * s, y, z) for y in (1.9, 2.34) for z in (-2.0, -.84, -.6, .5)], (s, 0, 0), .034, .024)


def tail(k):
    """细长尾梁照白模。第 3 处：尾端改成燕尾，两片往外倒的厚板，每片里嵌两只小风扇（电动，代替尾桨），没有垂尾、平尾和外露的尾桨。"""
    y0, yt, hw = U['y0'], U['yt'], U['hw']
    core = [(hw - .27, y0), (hw, y0 + .28), (hw, yt)]
    b0 = [(.36, 1.3), (.5, 1.45), (.5, 2.05), (.36, 2.2)]
    b1 = [(.15, 1.72), (.22, 1.82), (.22, 2.12), (.15, 2.22)]
    b2 = [(.13, 1.8), (.19, 1.88), (.19, 2.1), (.13, 2.18)]
    k.wedge(T.sec(core, -2.62) + T.sec(b0, -3.6), G, .045, 'rear')
    k.wedge(T.sec(b0, -3.62) + T.sec(b1, -7.3), G, .045, 'boom')
    k.wedge(T.sec(b1, -7.32) + T.sec(b2, -7.9), G, .045, 'boom.end')
    for s in S:
        door(k, (s * .47, 1.62, -4.5), (0, 0, .7), (-s * .035, .3, 0), (s, 0, 0), 2, 'boom.door')
    k.wedge([(sx * x, y, z) for sx in S for x, y in ((.2, 1.9), (.4, 2.28), (.2, 2.36)) for z in (-6.8, -7.9)] + [(sx * .2, 2.04, -6.4) for sx in S], 'greyDark', .03, 'tail.saddle')
    out = [(0, -6.55), (1.4, -7.5), (1.75, -7.72), (1.75, -8.14), (1.6, -8.3), (0, -7.75)]      # 沿板往上多远、z：前后缘都后掠，俯视两片之间留一个燕尾的缺口
    fans = [(.66, -7.49, .3), (1.3, -7.82, .22)]
    th = .22
    for s in S:
        d, n = Vector((s * math.sin(CANT), math.cos(CANT), 0)), Vector((s * math.cos(CANT), -math.sin(CANT), 0))      # d 沿板往上，n 朝外朝下
        o = Vector((s * .14, 2.06, 0))
        at = lambda u, z: o + d * u + Vector((0, 0, z))
        fin = k.prism([at(u, z) + n * th / 2 for u, z in out], tuple(-n * th), G, .04, 'fin')
        for u, z, r in fans:
            c = at(u, z)
            bore(k, fin, c, n, r + .035, th + .3)
            ring(k, c, n, [(r, -th / 2 - .025), (r + .055, -th / 2 - .025), (r + .055, th / 2 + .025), (r, th / 2 + .025)], 'gun', 40, 'fan.liner')
            k.lathe(c - n * .1, n, [(.06, 0), (.085, .03), (.085, .17), (.06, .2), (0, .2)], 'gun', 16, name='fan.hub')
            zz = Vector((0, 0, 1))
            for i in range(3):
                a = i * math.tau / 3 + .5
                rad, tan = d * math.cos(a) + zz * math.sin(a), -d * math.sin(a) + zz * math.cos(a)
                k.wedge([c + rad * q + tan * e + n * v for q in (.06, r + .01) for e in (-.022, .022) for v in (-.1, -.05)], 'greyDark', 0, 'fan.arm')
            for i in range(7):
                a = i * math.tau / 7 + .2
                rad, tan = d * math.cos(a) + zz * math.sin(a), -d * math.sin(a) + zz * math.cos(a)
                k.wedge([c + rad * q + tan * e + n * (.03 + v + e * .55) for q in (.08, r - .012) for e in (-.055, .055) for v in (-.012, .012)], 'gun', 0, 'fan')
        k.bolts([at(u, z) + n * (th / 2 + .003) for u, z in ((.2, -6.86), (.2, -7.7), (1.62, -7.78), (1.62, -8.1))], n, .034, .024)
        line(k, at(.1, -7.63), at(1.56, -8.13), n, .018)                         # 后缘的舵面铰链线（朝外那一面）
    k.beacon((0, 2.36, -7.55), .4)
    k.wedge([(sx * .09, y, z) for sx in S for y, z in ((1.6, -6.95), (1.6, -7.55), (.5, -7.45), (.5, -7.67))], 'greyDark', .03, 'tail.leg')
    for s in S:
        k.box((s * .15, .4, -7.6), (.06, .44, .2), 'gun', .012, name='tail.fork')
    k.wheel((.11, .22, -7.6), 1, .22, .22, nuts=0, lugs=0)
    k.pipe([(0, 2.2, -5.0), (0, 2.8, -5.14)], .014, 'gun', 0, 6, 'whip')
    k.box((0, 2.22, -5.0), (.1, .08, .1), 'gun', .01, name='whip.base')


def rotor(k, fly):
    """桅杆和桨毂照白模的高度（桨盘 3.42）。第 2 处：桅顶不要圆鼓和脖子，桨毂上直接盖一块八边扁盖。桨叶是有厚薄的翼型，桨尖后掠，五片；倾斜盘、变距拉杆、减摆器看得出怎么转。"""
    DT, PL, hz, R = U['dt'], U['pl'], U['hz'], U['R']
    up, o = Vector((0, 1, 0)), Vector((0, 0, hz))
    k.part('body')
    k.wedge([(sx * x, DT + h, hz + z) for sx in S for x, h, z in ((.6, -.02, .62), (.6, -.02, -.72), (.44, .12, .5), (.44, .12, -.5))], G, .04, 'mast.base')
    k.lathe((0, DT + .08, hz), up, [(.5, 0), (.5, .1), (.3, .22), (.24, PL - DT - .18), (0, PL - DT - .18)], GD, 28, name='mast')
    k.lathe((0, DT + .3, hz), up, [(.25, 0), (.42, 0), (.42, .06), (.25, .06)], 'greyDark', 28, name='swash.fixed')
    for i in range(3):
        a = math.radians(PHASE + 40 + i * 120)
        u = Vector((math.sin(a), 0, math.cos(a)))
        k.pipe([o + u * .52 + up * (DT + .1), o + u * .46 + up * (DT + .22)], .045, 'greyDark', 0, 10, 'servo')
        k.pipe([o + u * .46 + up * (DT + .21), o + u * .4 + up * (DT + .32)], .025, 'steel', 0, 8, 'servo.rod')
    k.part('rotorL', (0, PL, hz), 'body')
    k.lathe((0, DT + .375, hz), up, [(.25, 0), (.45, 0), (.45, .06), (.25, .06)], 'gun', 28, name='swash.turn')
    k.lathe((0, PL - .13, hz), up, [(.44, 0), (.44, .26), (0, .26)], 'gun', 28, name='hub')
    k.lathe((0, PL + .13, hz), up, [(.46, 0), (.56, .05), (.56, .17), (.4, .27), (0, .29)], G, 8, 35, 'hub.cap', .5)
    k.bolts([o + up * (PL + .404) + Vector((math.sin(a), 0, math.cos(a))) * .3 for a in (i / 8 * math.tau + .39 for i in range(8))], up, .05, .034)
    rise, bend = (math.sin(-CONE) * (R - 1), 1.15) if fly else (-math.sin(DROOP) * (R - 1), 1.5)
    dy = lambda r: rise * max(0, (r - 1) / (R - 1)) ** bend
    rows = [(1.02, .5, .11, 0, 0), (1.25, .56, .11, 0, 0), (1.7, 1, .1, 0, 0), (2.6, 1, .096, 0, 0), (3.5, 1, .09, 0, 0), (4.4, 1, .084, 0, 0), (5.3, 1, .076, 0, 0),
            (R - 1.0, 1, .07, 0, 0), (R - .62, .96, .062, .07, 0), (R - .26, .82, .054, .19, .015), (R, .52, .045, .33, .04)]      # 离桨毂多远、弦 ÷ CHORD、厚、往后掠、往下折
    for i in range(0 if os.environ.get('OWL_NO_BLADES') else N):                 # OWL_NO_BLADES=1 只在量俯视白漆占比时用
        a = i * math.tau / N + math.radians(PHASE)
        u, t = Vector((math.sin(a), 0, math.cos(a))), Vector((math.cos(a), 0, -math.sin(a)))      # u 朝桨尖，t 朝前缘
        p = lambda r, c, h: o + u * r + t * c + up * (PL + h)
        for h in (-.085, .085):
            k.wedge([p(r, c * w, h + e) for r, w in ((.34, .17), (.95, .12), (1.14, .095)) for c in S for e in (-.024, .024)], 'gun', .012, 'fork')
        k.wedge([p(r, c * w, h) for r, w in ((.54, .1), (1.2, .125)) for c in S for h in (-.055, .055)], 'greyDark', .012, 'grip')
        k.bolts([p(r, c, .108) for r, c in ((.86, -.055), (.86, .055), (1.04, 0))], up, .075, .06)
        k.wedge([p(r, c, h) for r, c in ((.58, .06), (.76, .06), (.56, .3), (.64, .3)) for h in (-.05, .02)], 'gun', .01, 'horn')
        lo = o + u * .36 + t * .25 + up * (DT + .42)
        k.pipe([lo, p(.6, .27, -.03)], .024, 'steel', 0, 10, 'link')
        k.pipe([p(.36, -.22, 0), p(.62, -.19, 0)], .042, 'greyDark', 0, 10, 'damper')
        k.pipe([p(.6, -.19, 0), p(.9, -.11, 0)], .024, 'steel', 0, 8, 'damper.rod')
        f = lambda q, c, h: p(q[0], c * CHORD - q[3], dy(q[0]) + h - q[4])
        loft(k, rows, FOIL, f, 'greyDark', 'blade')
        loft(k, [q for q in rows if 2 < q[0] < R - .3], EDGE, f, 'gun', 'blade.edge')
        loft(k, [(r, 1.004, .074, 0, 0) for r in (R - 1.0, R - .82)], FOIL, f, 'tip', 'blade.band')      # 桨尖一道窄白环：夜景里靠它看出旋翼有多大（同亚洲型）
    k.part('body')
    return R, PL, hz


def wings(k):
    """平直的厚短翼、翼尖挂轨和弹、里面四联方管、外面一只火箭筒：同白模。加襟翼缝、挂架整流块、电缆、翼尖琥珀灯；白斜条两片同向。"""
    hw = U['hw']
    x0, xt, wy = hw - .05, 2.7, 1.72
    for s in S:
        top = k.plate([(s * x0, wy, .8), (s * xt, wy, .65), (s * xt, wy, -.4), (s * x0, wy, -.55)], (0, -.3, 0), G, .05, [((s * x0, wy, -.2), (s * xt, wy, -.13))], .024, 'greyDark', .06, 'wing')
        k.slash(top, (s * 1.72, .1), .84)
        k.bolts([(s * x, wy + .004, z) for x, z in ((2.58, .56), (2.58, -.3), (.82, .68), (.82, -.44))], (0, 1, 0), .036, .026)
        k.box((s * (xt + .07), wy - .15, .12), (.16, .26, 1.5), GD, .02, name='tip')
        k.box((s * (xt + .07), wy - .1, -.655), (.1, .1, .05), 'amber', 0, name='tip.lamp')
        k.lathe((s * (xt + .21), wy - .15, -.7), (0, 0, 1), [(.08, 0), (.08, 1.5), (0, 1.76)], GD, 12, name='tip.round')
        k.lathe((s * (xt + .21), wy - .15, .46), (0, 0, 1), [(.082, 0), (.082, .12)], 'tip', 12, name='tip.round.band')
        k.box((s * 1.45, wy - .42, .12), (.3, .26, 1.2), 'greyDark', .02, name='pylon')
        k.wedge([(s * (1.45 + x), wy - .3 + h, z) for x in (-.13, .13) for h, z in ((-.02, .72), (.0, .72), (-.02, 1.02))], 'greyDark', .015, 'pylon.nose')
        k.box((s * 1.45, wy - .6, .12), (.74, .12, 1.3), 'greyDark', .02, name='rack')
        for dx in (-.2, .2):
            for dy_ in (0, -.33):
                k.box((s * (1.45 + dx), wy - .82 + dy_, .12), (.27, .27, 1.7), G, .025, name='tube')
                k.box((s * (1.45 + dx), wy - .82 + dy_, .972), (.2, .2, .012), 'pitch', 0, name='tube.mouth')
        k.box((s * 1.45, wy - .985, -.5), (.6, .64, .06), 'gun', .008, name='tube.strap')
        k.pipe([(s * 1.45, wy - .3, -.5), (s * 1.45, wy - .5, -.74), (s * 1.45, wy - .66, -.74)], .022, 'rubber', .08, 8, 'cable')
        k.box((s * 2.2, wy - .42, .12), (.26, .26, 1.0), 'greyDark', .02, name='pylon')
        k.lathe((s * 2.2, wy - .82, -.85), (0, 0, 1), [(.18, 0), (.27, .1), (.27, 1.75), (.2, 1.95)], G, 20, name='pod')
        k.lathe((s * 2.2, wy - .82, 1.06), (0, 0, 1), [(.16, 0), (.16, .06), (0, .06)], 'pitch', 20, name='pod.face')
        k.lathe((s * 2.2, wy - .82, -.2), (0, 0, 1), [(.276, 0), (.276, .07)], 'gun', 20, name='pod.strap')


def gear(k):
    """固定的主起落架（宽轮距、粗拖臂、减震柱）同白模；拖臂根上各一组前灯（通用件）。"""
    for s in S:
        k.wheel((s * 1.5, .44, 2.9), s, .44, .34, nuts=6, lugs=0)
        k.wedge([(s * x, y, z) for x in (.9, 1.08) for y in (1.02, 1.26) for z in (3.72, 3.96)] + [(s * x, y, z) for x in (.98, 1.16) for y in (.35, .53) for z in (2.8, 3.0)], 'greyDark', .03, 'gear.arm')
        k.pipe([(s * 1.08, .5, 2.9), (s * .92, 1.5, 2.62)], .07, 'steel', 0, 12, 'gear.shock')
        k.lamps((s * 1.0, .9, 4.12), aim=(s * .3, .08, 1), box='greyDark')      # 往外偏、略抬头（同亚洲型）：夜景里不在机头前的地上烧出两块白


def gun(k):
    k.box((0, .64, 2.2), (.5, .44, .9), 'greyDark', .03, name='gun.box')
    k.box((.32, .66, 1.95), (.16, .34, .5), 'gun', .02, name='gun.feed')
    k.lathe((0, .56, 2.6), (0, 0, 1), [(.11, 0), (.11, .3), (.085, .34), (.085, 1.9), (.1, 1.92), (.1, 2.12), (.06, 2.12), (.06, 1.96)], 'gun', 20, name='barrel', open_=True)
    for s in S:
        k.bolts([(s * .254, .64 + y, 2.2 + z) for y in (-.14, .14) for z in (-.36, .36)], (s, 0, 0), .034, .024)


def scale(k, s):
    """给人尺度的东西，聚在后座舱一侧：两级踏板、扶手、舱门缝和把手、一根短天线。"""
    x = s * (U['hw'] + .06)
    k.box((x + s * .31, 1.25, 2.3), (.14, .05, .26), 'gun', .01, name='step')        # 下一级在侧甲上，上一级在座舱侧板上
    k.box((x + s * .07, 1.68, 2.3), (.14, .05, .26), 'gun', .01, name='step')
    door(k, (x + .002 * s, 1.6, 1.52), (0, 0, 1.3), (0, .32, 0), (s, 0, 0), 0, 'door.seam')
    k.pipe([(x, 1.8, 2.1), (x + s * .05, 1.8, 2.1), (x + s * .05, 1.8, 2.34), (x, 1.8, 2.34)], .014, 'gun', .02, 8, 'door.handle')
    k.pipe([(s * .73, 2.7, 1.5), (s * .8, 2.7, 1.5), (s * .8, 2.7, 2.0), (s * .73, 2.7, 2.0)], .016, 'gun', .04, 8, 'grab')
    k.pipe([(s * .5, 2.84, 1.4), (s * .5, 3.36, 1.26)], .014, 'gun', 0, 6, 'whip')
    k.box((s * .5, 2.87, 1.4), (.1, .08, .1), 'gun', .01, name='whip.base')


def build_us(k, fly=False):
    """整机。返回的数和 owl_types_v3.build_us 一样（它的 main 要用）。"""
    fuselage(k)
    nose(k)
    cockpit(k)
    engines(k)
    tail(k)
    R, PL, hz = rotor(k, fly)
    wings(k)
    gear(k)
    gun(k)
    scale(k, SIDE)
    return {'discs': [(R, PL, hz)], 'R': R, 'long': round(U['nose'] - U['tail'], 2), 'wide': U['hw'] * 2, 'deep': round(U['yt'] - U['y0'], 2), 'PL': PL, 'top': round(PL + .42, 2)}


def build(k):
    """给 stage.py 用。"""
    from livery import coat; coat(k, 'us')                                       # 第一行：之后的 green、greenDark 都是美洲的沙黄
    import bpy
    for tier in ('top', 'dark'):                                                 # 只为给 livery.py 提建议出对比图用（OWL_TRY_TOP、OWL_TRY_DARK 给色值）；成品不设，色值仍只在 livery.py
        if os.environ.get('OWL_TRY_' + tier.upper()):
            K.MAT['us.' + tier] = (os.environ['OWL_TRY_' + tier.upper()],) + tuple(K.MAT['us.' + tier][1:])
    info = build_us(k, FLY)
    if FLY:
        R, PL, hz = info['discs'][0]
        bm = bmesh.new()
        bm.faces.new([bm.verts.new((math.sin(a) * R, PL + .1, hz + math.cos(a) * R)) for a in (i / 72 * math.tau for i in range(72))])
        m = bpy.data.materials.new('disc')
        if not m.node_tree:
            m.use_nodes = True
        b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value, b.inputs['Alpha'].default_value = (.05, .055, .065, 1), .95, float(os.environ.get('OWL_DISC', '.03'))
        k._obj('disc', bm, m)
        k.root.rotation_euler, k.root.location = (math.radians(NOSE_DOWN), 0, 0), (0, 0, LIFT)
    if PAIR:                                                                     # 和铁砧 v5 摆在同一个场景里比轻重（做法同 owl_v8.py）：坦克在原点，直升机挪到镜头的横向上
        import anvil
        sc = anvil.META['scale']
        META['scale'] = sc
        e = k.parts['body'][0]
        e.scale = (1 / sc,) * 3
        e.location = Vector((PAIR * .72, PAIR * .69, 0)) / sc
        k.__dict__.pop('mat', None)                                              # 坦克是亚洲型：把 coat() 换掉的取材质函数还回去，它的 green 仍是军绿
        anvil.build(k)
    if os.environ.get('CLAY'):
        k.clay()
    print('OWL_US', json.dumps({'materials': sorted(k.mats), 'objects': len(k.objs), 'blades': N}))


def main():
    """白模的镜头和光（owl_types_v3.main），把里面的美洲型换成这一架：格子和 C-247 的白模同机位、同比例尺。任务里 'paint': true 留着漆。"""
    job = json.load(open(sys.argv[sys.argv.index('--') + 1], encoding='utf-8'))

    def mine(k, fly=False):
        from livery import coat; coat(k, 'us')
        info = build_us(k, fly)
        if job.get('paint'):
            k.clay = lambda *a, **kw: None
        print('OWL_US', json.dumps({'materials': sorted(k.mats), 'objects': len(k.objs), 'blades': N}))
        return info
    T.build_us = mine
    T.main()


if __name__ == '__main__':
    main()
