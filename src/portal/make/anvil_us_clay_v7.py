# 铁砧（坦克）· 美洲型 · 炮塔白模 v7，两种前脸（C-291）。只看大形，不精做；车体、履带、推土铲取自 anvil_us.py，炮塔的通用件取自 anvil_us_clay_v6.py，两个文件都不改。
# 用户 12-30 看 v6 三个小样：「选丙 尾舱重：前低后高 但还是太厚了 前装甲太厚 像两个肿块」。
# 所以这一版在 v6 丙上只改两件事：
#   一、整体变薄：后舱顶 2.56 → R1，前半顶 2.34 → R0（原版一张平板 2.06）；平面不动（前低后高、平顶、直边、侧面一整排箱、后角切掉）。
#   二、两块前装甲不再是鼓在炮两侧的独立方块：顶面和炮塔顶接平（中间只留一道 SEAM 宽的板缝），外端和侧面装甲箱的外面齐平（X1），不高出、不鼓出、没有挂臂；
#       炮盾的正面和两块前脸走同一条折线，只往前凸一小截。厚装甲靠板缝、端面和板沿的厚度看出来，不靠体积。
#   甲 build_a「楔面」：顶从一条折线往前下斜成楔，前沿是一道 0.24 高的直立板沿，板沿下面的下巴缩进去、暗一档。
#   乙 build_b「斜面」：顶一直平到前沿，正面是一整块后仰的斜板，俯视往两边后掠，下面一道短下巴。
# 两种的整体高度、平面、箱子完全一样，只有前脸和炮盾不同。零件名照旧：本体 body.*、外挂 addon.*。没有型号名、厂标、国徽、旗帜。x 右、y 上、z 朝前，单位米。
# 选方案：build(k) 读环境变量 US_CLAY（a、b，默认 a）；也可以直接调 build_a(k)、build_b(k)。
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Vector                                                     # noqa: E402

import anvil_us_clay_v6 as V6                                                    # noqa: E402

META = {'scale': 1.0, 'like': 'unit.anvil.us'}
S = (-1, 1)
DECK, GAP, Y0, HULL = V6.DECK, V6.GAP, V6.Y0, V6.HULL                            # 甲板 1.36；本体和侧箱之间的空当 0.13；炮塔下沿 1.52；车体 4.40 × 7.98
R0, R1 = 2.14, 2.34                                                              # 前半的顶、后舱的顶：高出甲板 0.78、0.98（原版 0.70；v6 丙 0.98、1.20）
BX, TX = 1.70, 1.00                                                              # 本体半宽、后舱切角以后的半宽（同 v6 丙）
ZC, ZS, ZK, ZE = 1.00, -.45, -2.15, -3.10                                        # 本体前沿、台阶、后角从哪里切、后沿（同 v6 丙）
TH = .34                                                                         # 侧箱的厚度
X0, X1 = .78, BX + GAP + TH                                                      # 前脸的里端（炮盾的槽边）、外端（和侧箱的外面齐平，2.17）
SEAM = .04                                                                       # 前脸和本体之间的板缝
ZB = ZC + SEAM
TRUN = 1.86                                                                      # 炮耳轴的高（不动）


def shell(k):
    """除了前脸和炮以外的全部：v6 丙压低以后的样子。"""
    V6.base(k)
    V6.block(k, BX, ZS - .05, ZC, R0)
    V6.roof(k, BX, ZS + .03, ZC, R0)
    plan = ((BX, ZS), (BX, ZK), (TX, ZE))
    k.wedge([(s * x, y, z) for s in S for x, z in plan for y in (Y0, R1 - .16)] + [(s * (x - .06), R1 - .05, z + (.03 if i else 0)) for s in S for i, (x, z) in enumerate(plan)], 'greenDark', .03, 'body.cabin')
    r, rt = BX - .08, TX - .06
    k.plate([(-r, R1, ZS - .03), (r, R1, ZS - .03), (r, R1, ZK + .02), (rt, R1, ZE + .07), (-rt, R1, ZE + .07), (-r, R1, ZK + .02)], (0, -.1, 0), 'green', .03, name='body.roof')
    V6.blowoff(k, R1, -2.0, (-.92, 0, .92), .42, .44)
    # 两块前脸之间、炮盾后面的一段：顶和炮塔顶接平，板缝和前脸的板缝连成一条横线
    k.wedge([(s * .74, y, z) for s in S for y in (Y0, R0 - .03) for z in (ZC - .05, 1.72)], 'greenDark', .03, 'body.nose')
    k.plate([(-.72, R0, ZB), (.72, R0, ZB), (.72, R0, 1.70), (-.72, R0, 1.70)], (0, -.08, 0), 'green', .025, name='body.nose.top')
    for s in S:
        V6.boxes(k, s, BX, ZK, ZC + .03, 3, TH, 1.50, R0 + .01)
    V6.tops(k, rws=(-.78, R1, -1.0), sight=(.95, R0, .3), cmd=(.82, R1, -1.12), masts=((-.8, R1, ZE + .25), (.8, R1, ZE + .25)))


def face(k, s, prof, chin=None):
    """一侧的前脸（外挂）：prof(x, d) 给这一处的断面 [(y, z)…]（凸），d 是往里缩多少。从 X0 到 X1 分成两块，中间一道竖缝，缝底是深色的芯；
    chin(x) 给板沿下面缩进去的一段（暗一档），没有就不做。外端面钉四只螺栓。"""
    P = lambda x, yz: Vector((s * x, yz[0], yz[1]))
    xm = (X0 + X1) / 2
    k.wedge([P(x, q) for x in (xm - .1, xm + .1) for q in prof(x, .05)], 'greyDark', 0, 'addon.core')
    for a, b in ((X0, xm - .018), (xm + .018, X1)):
        k.wedge([P(x, q) for x in (a, b) for q in prof(x, 0)], 'green', .028, 'addon.shield')
    if chin:
        k.wedge([P(x, q) for x in (X0 + .03, X1 - .05) for q in chin(x)], 'greenDark', .02, 'addon.chin')
    e = prof(X1, 0)
    ys, zs = [q[0] for q in e], [q[1] for q in e]
    k.bolts([P(X1 + .003, (y, z)) for y in (min(ys) + .12, max(ys) - .12) for z in (ZB + .12, ZB + .46)], (s, 0, 0), .05, .03)


def gun(k, prof, hw=.70, mat='green'):
    """炮：管、套、口都照 anvil_us.py 的 gun()（尺寸一个不改），只把炮盾换成和前脸同一条折线的一块，炮管套往后接一段埋进炮盾。prof 是炮盾的断面 [(y, z)…]。
    炮盾和前脸同一种漆（第一稿照原版用深灰，两块前脸之间像一个黑洞，正面断成三截）。"""
    k.part('gun', (0, TRUN, 1.7), 'turret')
    k.wedge([(s * hw, y, z) for s in S for y, z in prof], mat, .035, 'mantlet')
    c = (0, TRUN, 2.36)
    k.lathe(c, (0, 0, 1), [(.2, -.56), (.298, -.40), (.298, .5)], 'greyDark', 8, 30, 'sleeve', .5)
    k.lathe(c, (0, 0, 1), [(.262, .5), (.262, 2.36)], 'gun', 8, 30, 'barrel.shroud', .5)
    for z in (.92, 1.5, 2.08):
        k.lathe(c, (0, 0, 1), [(.262, z), (.28, z + .008), (.28, z + .062), (.262, z + .07)], 'greyDark', 8, 30, 'gun.strap', .5)
    k.lathe(c, (0, 0, 1), [(.23, 2.3), (.23, 3.68)], 'gun', 40, name='barrel')
    k.lathe(c, (0, 0, 1), [(.25, 3.0), (.25, 3.1)], 'greyDark', 40, name='cuff')
    k.lathe(c, (0, 0, 1), [(.23, 3.66), (.275, 3.7), (.275, 4.07), (.262, 4.09), (.185, 4.09), (.18, 3.95)], 'greyDark', 40, name='brake', open_=True)
    k.lathe(c, (0, 0, 1), [(.183, 4.0), (.176, 3.55), (0, 3.55)], 'steel', 40, name='bore', open_=True)
    k.box((0, 2.15, 6.24), (.13, .09, .24), 'gun', .012, name='port.mrs')


# ---------- 甲：楔面。顶从折线往前下斜，前沿一道直立的板沿，下巴缩进去 ----------
A_NOSE, A_SWEEP, A_RUN = 2.32, .16, .62                                          # 里端的前沿、到外端后掠多少、斜面顺车长走多远
A_YN, A_YL = 1.94, 1.70                                                          # 板沿的上沿、下沿：板沿高 0.24（第一稿 0.18，正面看成了一片薄刃，像亚洲型的楔）


def build_a(k):
    shell(k)
    zn = lambda x: A_NOSE - (x - X0) / (X1 - X0) * A_SWEEP
    prof = lambda x, d: [(R0 - d, ZB), (R0 - d, zn(x) - A_RUN), (A_YN - d, zn(x) - d), (A_YL, zn(x) - d), (A_YL, ZB)]
    chin = lambda x: [(A_YL + .02, ZB), (A_YL + .02, zn(x) - .10), (Y0, zn(x) - .40), (Y0, ZB)]
    for s in S:
        face(k, s, prof, chin)
    gun(k, [(1.56, 1.72), (R0 - .02, 1.72), (R0 - .02, 1.76), (A_YN + .02, 2.40), (A_YL, 2.40), (1.56, 2.14)])


# ---------- 乙：斜面。顶平到前沿，正面一整块后仰的斜板，往两边后掠，下面一道短下巴 ----------
B_TOP, B_SWEEP = 2.16, .40                                                       # 里端的顶前沿、到外端后掠多少
B_YW, B_LEAN, B_CHIN = 1.68, .21, .22                                            # 斜板的下沿；斜板从上到下往前探多少（后仰约 25 度）；下巴往回收多少


def build_b(k):
    shell(k)
    zt = lambda x: B_TOP - (x - X0) / (X1 - X0) * B_SWEEP
    prof = lambda x, d: [(Y0, ZB), (R0 - d, ZB), (R0 - d, zt(x) - d), (B_YW, zt(x) + B_LEAN - d), (Y0, zt(x) + B_LEAN - B_CHIN - d)]
    for s in S:
        face(k, s, prof)
    gun(k, [(1.56, 1.72), (R0 - .02, 1.72), (R0 - .02, 2.24), (B_YW, 2.24 + B_LEAN), (1.56, 2.26)])


BUILD = {'a': build_a, 'b': build_b}


def build(k):
    BUILD[os.environ.get('US_CLAY', 'a')](k)
    if os.environ.get('CLAY'):
        k.clay()
