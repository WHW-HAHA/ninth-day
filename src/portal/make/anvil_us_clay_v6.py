# 铁砧（坦克）· 美洲型 · 炮塔白模 v6，三个小样（C-280）。只看大形，不精做；车体、履带、推土铲、炮原样取自 anvil_us.py，那个文件不改。
# 用户 12-30 对原版（anvil_us.py）：「美洲版的主炮塔太扁平了 而且整个炮塔因为是方形 显得太大了 风格可以」；
# 对白模 v5（anvil_us_clay_v5.py）：「原版的风格好 现在的像一个面包 但原版的炮塔太大太扁了了 新版的又太小了」，点了「换方向，先出三个小样」。
# 所以这一版：风格回到原版（平顶、直边、硬棱、大块面；正面两块厚盾；两侧一排独立的装甲箱吊在挂臂上、和本体之间留缝；粗炮管套从两盾之间出来），
# 侧立面全部竖直（v5 的毛病是四周板都往里倒，顶和侧连成一团），顶和侧之间只切一道 0.06 的小角；大小取原版（占车体 84%）和 v5（约 40%）的中间；
# 侧立面高 0.85 以上（原版 0.49）；俯视靠前盾、箱子之间的缝、尾舱收窄、顶上的高低两级来破掉长方形，不靠把板倒斜。
#   甲 build_a：最忠实原版。等比收小、加高；主体每侧三只箱；尾舱窄一大截、矮一级，每侧再一只箱，后面一只储物篮。
#   乙 build_b：正面重。两块前盾更大更厚，探到炮盾前面，比主顶高一级；主体每侧两只大箱；尾舱短、窄、再矮一级，不挂箱。
#   丙 build_c：尾舱重。前半低，后半一只高一级的平顶大舱，后角切掉一大块；侧面三只箱排成一整排。
# 零件名照 anvil_us.py：本体 body.*、外挂 addon.*（出图脚本靠这两个前缀量长、宽、占地）。没有型号名、厂标、国徽、旗帜。x 右、y 上、z 朝前，单位米。
# 选方案：build(k) 读环境变量 US_CLAY（a、b、c，默认 a）；也可以直接调 build_a(k)、build_b(k)、build_c(k)。
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Vector                                                     # noqa: E402

import anvil_us as OLD                                                           # noqa: E402
from herd_us import row, slab, slope                                             # noqa: E402
from livery import coat                                                          # noqa: E402

META = {'scale': 1.0, 'like': 'unit.anvil.us'}
S = (-1, 1)
DECK = OLD.DECK                                                                  # 1.36
GAP = .13                                                                        # 本体和外挂之间的空当（同原版）
Y0 = 1.52                                                                        # 炮塔下沿：和甲板之间一道 0.16 的暗缝，里面是座圈
HULL = (4.40, 7.98)                                                              # 车体连侧裙的宽、长：算炮塔占地百分比用


def base(k):
    coat(k, 'us')
    k.part('hull')
    k.part('tracks', (0, 0, 0), 'hull')
    for s in S:
        k.track(s * 1.5, s, OLD.RUN, .9, top=1.16)
    OLD.hull(k)
    k.part('turret', (0, DECK, .1), 'hull')
    k.lathe((0, DECK - .02, .1), (0, 1, 0), [(1.36, 0), (1.36, .07), (1.3, .09), (1.3, .2)], 'gun', 64, name='ring')


def block(k, hx, z0, z1, y1, name='body.core', lift=0.0):
    """本体的一段：侧壁竖直，顶边只切一道 0.06 的小角（同原版的 sect）。lift：后端的下沿抬高多少（尾舱的下巴）。"""
    sect = lambda yb: ((hx, yb), (hx, y1 - .16), (hx - .06, y1 - .05))
    k.wedge([(s * x, y, z) for s in S for z, yb in ((z0, Y0 + lift), (z1, Y0)) for x, y in sect(yb)], 'greenDark', .03, name)


def roof(k, hx, z0, z1, y, cuts=()):
    """平顶：一整块厚板压在本体上。"""
    r = hx - .08
    return k.plate([(-r, y, z1), (r, y, z1), (r, y, z0), (-r, y, z0)], (0, -.1, 0), 'green', .03, cuts, .03, name='body.roof')


def nose(k, zc, top):
    """两块盾之间、炮盾后面的一块：上半截和盾一样往后仰，顶是平的。"""
    zt = 1.72 - (top - 2.16) * .58
    k.wedge([(s * .75, y, z) for s in S for y, z in ((Y0, zc - .05), (Y0, 1.72), (2.16, 1.72), (top - .02, zt), (top - .02, zc - .05))], 'greenDark', .03, 'body.nose')
    k.plate([(-.72, top, zc), (.72, top, zc), (.72, top, zt - .03), (-.72, top, zt - .03)], (0, -.06, 0), 'green', .025, name='body.nose.top')


def shield(k, s, x1, zb, zf, sweep, y0, yw, yt, back, chin, R, x0=.80):
    """正面的一块厚盾（外挂）：腰线 yw 最靠前，上半截后仰 back，下巴收 chin；外端后掠 sweep，端面竖直，顶是平的。中间一道竖缝分成两块，缝底是深色的芯。
    整块悬在本体前面 GAP 远，上面两条挂臂从本体顶上伸过空当，下面两只垫座。"""
    f = lambda x: zf - (x - x0) / (x1 - x0) * sweep
    P = lambda x, y, z: Vector((s * x, y, z))
    prof = lambda x, d=0.0: [P(x, y0 + d, f(x) - chin - d), P(x, yw, f(x) - d), P(x, yt - d, f(x) - back - d), P(x, y0 + d, zb + d), P(x, yt - d, zb + d)]
    xm = (x0 + x1) / 2
    k.wedge(prof(xm - .1, .06) + prof(xm + .1, .06), 'greyDark', 0, 'addon.core')
    for a, b in ((x0, xm - .02), (xm + .02, x1)):
        k.wedge(prof(a) + prof(b), 'green', .05, 'addon.shield')
    k.bolts([P(x1 + .003, y, z) for y in (y0 + .16, yt - .14) for z in (zb + .14, f(x1) - back - .16)], (s, 0, 0), .05, .03)
    top = max(R, yt)
    for x in (1.02, 1.46):
        k.wedge([P(x + q, y, z) for q in (-.07, .07) for y, z in ((R, zb - GAP - .34), (top + .07, zb - GAP - .26), (top + .07, zb + .24), (yt, zb + .30), (yt, zb), (R, zb - GAP))], 'greenDark', .01, 'addon.arm')
        k.box(P(x, y0 + .2, zb - GAP / 2), (.2, .12, GAP + .1), 'gun', .01, name='addon.seat')


def boxes(k, s, bx, z0, z1, n, th, y0, y1, gap=.07):
    """侧面一排独立的装甲箱（外挂）：立面竖直，上下沿各切一道小角；箱和箱之间留 gap 的缝，和本体之间留 GAP 的空当；
    每只两条挂臂跨过空当搭在本体上，下面两只垫座。bx 是本体的半宽，th 是箱的厚度。"""
    xi, xo = bx + GAP, bx + GAP + th
    for a, b in row(z0, z1, n, gap):
        k.wedge([(s * x, y, z) for z in (a, b) for x, y in ((xi, y0), (xo - .10, y0), (xo, y0 + .12), (xo, y1 - .07), (xo - .06, y1), (xi, y1))], 'green', .045, 'addon.box')
        k.bolts([(s * (xo + .002), y, z) for y in (y0 + .24, y1 - .18) for z in (a + .1, b - .1)], (s, 0, 0), .044, .024)
        for z in ((a + .24, b - .24) if b - a > .8 else ((a + b) / 2,)):
            k.wedge([(s * x, y, z + q) for q in (-.055, .055) for x, y in ((bx - .22, y1 + .005), (bx - .22, y1 + .07), (xi + .13, y1 + .07), (xi + .16, y1 + .005), (bx - .06, y1 - .04))], 'greenDark', .008, 'addon.arm')
            k.box((s * (bx + GAP / 2), y0 + .26, z), (GAP + .04, .14, .16), 'gun', .008, name='addon.seat')


def blowoff(k, y, z, xs, w, d):
    """尾舱顶的泄压板：每块高出顶面 0.05，四边切角。"""
    for x in xs:
        slab(k, slope((x, y, z)), (-w, w), (0, .05), (-d, d), 'green', .02, 'body.blowoff', .03)


def basket(k, hx, z, y, d=.26):
    """尾舱后面的储物篮：底板、两道围栏、一只箱子、一卷篷布。z 是尾舱的后沿。"""
    k.box((0, y, z - d / 2), (hx * 2, .07, d), 'gun', .012, name='body.basket')
    for h in (.14, .27):
        k.pipe([(-hx, y + h, z + .02), (-hx, y + h, z - d), (hx, y + h, z - d), (hx, y + h, z + .02)], .024, 'gun', .06, 8, 'body.basket.rail')
    k.box((-hx * .52, y + .16, z - d / 2), (.9, .24, d - .06), 'greenDark', .02, name='body.case')
    k.lathe((hx * .02, y + .15, z - d / 2), (1, 0, 0), [(0, 0), (.1, .01), (.105, .1), (.105, hx * .82), (.1, hx * .82 + .09), (0, hx * .82 + .1)], 'canvas', 20, name='body.tarp')


def tops(k, rws, sight, cmd, masts=()):
    """顶上三件：炮长镜的装甲罩、车长周视镜、遥控机枪站；位置各方案自己给（x, 顶面高, z）。masts：天线根的位置。形同原版，尺寸照 v5 白模。"""
    x, y, z = sight
    k.wedge([(q, v, w) for q in (x - .27, x + .27) for v, w in ((y, z - .4), (y + .2, z - .32), (y + .27, z - .1), (y + .27, z + .34), (y, z + .34))], 'greenDark', .025, 'sight.house')
    k.box((x, y + .17, z + .345), (.38, .12, .02), 'glass', .004, name='sight.glass')
    x, y, z = cmd
    k.lathe((x, y, z), (0, 1, 0), [(.26, 0), (.26, .05), (.21, .07), (.21, .12)], 'gun', 24, name='cmd.post')
    k.wedge([(x + a, v, z + b) for a, b in ((-.24, -.2), (.24, -.2), (.24, .14), (.16, .22), (-.16, .22), (-.24, .14)) for v in (y + .12, y + .38)], 'greyDark', .025, 'cmd.sight')
    x, y, z = rws
    k.box((x, y + .04, z), (.84, .08, .86), 'greyDark', .02, name='rws.base')
    for a in (-.19, .19):
        k.wedge([(x + .05 + a + q, v, w) for q in (-.04, .04) for v, w in ((y + .08, z - .32), (y + .08, z + .33), (y + .4, z - .15), (y + .4, z + .13))], 'greyDark', .015, 'rws.cheek')
    k.box((x + .05, y + .29, z + .03), (.27, .2, .72), 'gun', .02, name='rws.gun')
    k.box((x - .34, y + .22, z + .03), (.3, .28, .46), 'greenDark', .02, name='rws.ammo')
    k.lathe((x + .05, y + .29, z + .37), (0, 0, 1), [(.05, 0), (.05, .34), (.027, .37), (.025, 1.1), (.038, 1.12), (.038, 1.28), (.018, 1.28)], 'gun', 16, name='rws.barrel', open_=True)
    for (x, y, z), h in zip(masts, (1.5, 1.1)):
        k.lathe((x, y, z), (0, 1, 0), [(.06, 0), (.06, .05), (.035, .07), (.035, .2), (.012, .24), (.007, h), (0, h)], 'gun', 12, name='antenna')


# ---------- 甲：最忠实原版，收小、加高，尾舱窄一截矮一级 ----------
def build_a(k):
    base(k)
    R, RT = 2.44, 2.26                                                           # 主顶、尾舱顶（原版 2.06 一张平板）
    BX, TX = 1.70, 1.10                                                          # 主体、尾舱的半宽（原版 1.98）。第一稿尾舱 1.28，俯视还是一块长方形，收到 1.10
    ZC, ZT, ZE = 1.00, -1.80, -2.88                                              # 本体前沿、主体和尾舱的交界、尾舱后沿（原版尾舱到 -3.85）
    block(k, BX, ZT, ZC, R)
    roof(k, BX, ZT, ZC, R, [((-2, R, -.3), (2, R, -.3))])
    block(k, TX, ZE, ZT - .06, RT, 'body.bustle', .14)
    roof(k, TX, ZE, ZT - .06, RT)
    blowoff(k, RT, (ZE + ZT) / 2 - .03, (-.66, 0, .66), .29, .40)
    nose(k, ZC, R + .06)
    for s in S:
        shield(k, s, 2.17, ZC + GAP, 2.62, .26, 1.50, 1.86, R + .06, .36, .20, R)
        boxes(k, s, BX, ZT, ZC + .03, 3, .34, 1.50, R - .02)
        boxes(k, s, TX, ZE + .03, ZT - .1, 1, .30, 1.64, RT - .02)
    basket(k, 1.0, ZE, 1.84)
    tops(k, rws=(-.8, R, -.7), sight=(.95, R, .48), cmd=(.85, R, -.85), masts=((-.88, RT, ZE + .14), (.88, RT, ZE + .14)))
    OLD.gun(k)


# ---------- 乙：正面重，两块大盾往前探，后面箱子少而大 ----------
def build_b(k):
    base(k)
    R, RT, RS = 2.40, 2.24, 2.54                                                 # 主顶、尾舱顶、盾顶（盾比主顶高 0.14，同原版的关系）
    BX, TX = 1.68, 1.36
    ZC, ZT, ZE = .90, -1.62, -2.86
    block(k, BX, ZT, ZC, R)
    roof(k, BX, ZT, ZC, R, [((-2, R, -.36), (2, R, -.36))])
    block(k, TX, ZE, ZT - .06, RT, 'body.bustle', .14)
    roof(k, TX, ZE, ZT - .06, RT)
    blowoff(k, RT, (ZE + ZT) / 2 - .03, (-.63, .63), .52, .48)
    nose(k, ZC, R + .06)
    for s in S:
        shield(k, s, 2.18, ZC + GAP, 2.96, .34, 1.48, 1.86, RS, .42, .24, R)
        boxes(k, s, BX, ZT, ZC + .03, 2, .38, 1.50, R - .02)
    tops(k, rws=(-.78, R, -.66), sight=(.92, R, .38), cmd=(.82, R, -.82), masts=((-1.12, RT, ZE + .16), (1.12, RT, ZE + .16)))
    OLD.gun(k)


# ---------- 丙：尾舱重，前低后高，侧面箱子整排 ----------
def build_c(k):
    base(k)
    R0, R1 = 2.34, 2.56                                                          # 前半的顶、后舱的顶
    BX, TX = 1.70, 1.00                                                          # 本体半宽、后舱切角以后的半宽。第一稿只切 0.48 × 0.50 的小角，俯视还是长方形；切大到 0.70 × 0.95
    ZC, ZS, ZK, ZE = 1.00, -.45, -2.15, -3.10                                    # 本体前沿、台阶、后角从哪里切、后沿
    block(k, BX, ZS - .05, ZC, R0)
    roof(k, BX, ZS + .03, ZC, R0)
    plan = ((BX, ZS), (BX, ZK), (TX, ZE))
    k.wedge([(s * x, y, z) for s in S for x, z in plan for y in (Y0, R1 - .16)] + [(s * (x - .06), R1 - .05, z + (.03 if i else 0)) for s in S for i, (x, z) in enumerate(plan)], 'greenDark', .03, 'body.cabin')
    r, rt = BX - .08, TX - .06
    k.plate([(-r, R1, ZS - .03), (r, R1, ZS - .03), (r, R1, ZK + .02), (rt, R1, ZE + .07), (-rt, R1, ZE + .07), (-r, R1, ZK + .02)], (0, -.1, 0), 'green', .03, name='body.roof')
    blowoff(k, R1, -2.0, (-.92, 0, .92), .42, .44)
    nose(k, ZC, R0 + .06)
    for s in S:
        shield(k, s, 2.17, ZC + GAP, 2.55, .24, 1.50, 1.84, R0 + .06, .32, .20, R0)
        boxes(k, s, BX, ZK, ZC + .03, 3, .34, 1.50, R0 + .01)
    tops(k, rws=(-.78, R1, -1.0), sight=(.95, R0, .3), cmd=(.82, R1, -1.12), masts=((-.8, R1, ZE + .25), (.8, R1, ZE + .25)))
    OLD.gun(k)


BUILD = {'a': build_a, 'b': build_b, 'c': build_c}


def build(k):
    BUILD[os.environ.get('US_CLAY', 'a')](k)
    if os.environ.get('CLAY'):
        k.clay()
