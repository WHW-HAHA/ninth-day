# 铁砧（坦克）· 欧洲型 · 主页精细版（C-269）。大形照用户 12-30 点过头的白模 anvil_types_v4.py 的 anvil_eu()（图 anvil-types-v4-three-sides-b.jpg 右列）；精细程度和重量感对着亚洲型 anvil.py，件和切角的语言跟同一家的 herd_eu.py。
# 尺寸就是游戏里的米。x 右、y 上、z 朝前。没有型号名、厂标、国徽、旗帜；条和编号一律哑光白。底色只走 livery.py（欧洲蓝灰）。
#
# 用户 12-30：「添加了外挂装甲之后 现在炮塔比车身还宽不符合实际 展示也要标注 这只是外装甲」。所以这里把炮塔拆成两样东西：
#   本体    宽 2 * BODY = 3.70，比车体（4.40）窄。立面用暗一档的漆，顶是平的，2.20 高。
#   外挂装甲 每边两块（前楔、肩块），宽到 2 * OUT = 5.10。和本体之间空着 GAP = 0.14，由深色挂臂从本体顶上伸过去吊着（每边四只，尖上另有一对托架）（销子、螺栓都看得见）；朝外的面上有沉孔的穿钉。
#            下沿从 1.62 放到 1.48，上沿从 2.08 加到 2.36（高过本体的顶），立面高 0.88（白模 0.46）。
# 下沿能放低，是因为动力舱盖改成和甲板齐平、百叶埋进去（白模高出 0.17），炮塔转一圈仍不碰车体（量法用 anvil_types_v4.measure()）。
# 可替换的机制不做（用户：「现在先不用管」），但每块装甲都是单独的物体，名字以 addon 开头。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Vector                                                     # noqa: E402

import clay_types as CT                                                          # noqa: E402  只读：履带的轮位
import kit as K                                                                  # noqa: E402
from herd_eu import latch, rail, scope, shackle, slab, slope, smokes             # noqa: E402  欧洲型共用的小件
from livery import coat                                                          # noqa: E402

META = {'scale': 1.0, 'like': 'unit.anvil.ru', 'fine': {'dust': (.3, .66)}}
S = (-1, 1)
NO = '361'
W = 4.4                                                                          # 车体宽
BODY, OUT, GAP = 1.85, 2.55, .14                                                 # 炮塔本体半宽、外挂装甲外沿、两者之间的缝
LOW, TOP, ROOF = 1.48, 2.36, 2.2                                                 # 外挂装甲的下沿、上沿；本体的顶
UP = Vector((0, 1, 0))

# ---------- 车体 ----------
DECK, HW, C = 1.4, 1.85, .12                                                     # 甲板高、顶面半宽、切角
SL = .26 / 1.85                                                                  # 首上板：每米落 0.14（8 度）
A = math.atan(SL)
N = Vector((0, math.cos(A), math.sin(A)))
on = lambda x, z, lift=0.0: Vector((x, DECK - SL * (z - 2.2), z)) + N * lift


def hull(k):
    k.part('hull')
    k.prism([(-.95, y, z) for z, y in ((-3.62, .5), (3.2, .42), (3.95, .84), (3.95, 1.1), (-3.62, 1.2))], (1.9, 0, 0), 'greenDark', .03, 'tub')
    k.wedge([(s * x, y, z) for s in S for z in (-3.7, 2.2) for x, y in ((1.9, 1.15), (1.9, 1.26), (1.8, 1.34))], 'greenDark', 0, 'core')
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((1.9, 1.15, 2.1), (1.9, 1.26, 2.1), (1.8, 1.34, 2.1), (1.9, 1.03, 3.66), (1.9, 1.08, 3.66), (1.1, 1.02, 4.0), (1.1, 1.08, 4.0))], 'greenDark', 0, 'core.front')
    # 首上板：一整块 0.12 厚的平板，前沿是一道横棱，两只角切掉，和车首件平行
    tops = k.plate([on(-HW, 2.22), on(HW, 2.22), on(HW, 3.72), on(1.12, 4.05), on(-1.12, 4.05), on(-HW, 3.72)], tuple(-N * .12), 'green', .035, [(on(-3, 3.62), on(3, 3.62)), (on(0, 2.2), on(0, 3.62))], .028, name='glacis')
    k.bolts([on(s * x, z, .003) for s in S for x, z in ((1.7, 2.36), (1.7, 3.5), (.12, 2.36), (1.0, 3.92))], N, .04, .03)
    # 甲板：炮塔两边和动力舱；缝和侧裙对齐
    tops += k.plate([(-HW, DECK, 2.19), (HW, DECK, 2.19), (HW, DECK, -3.75), (-HW, DECK, -3.75)], (0, -.12, 0), 'green', .03, [((-3, DECK, z), (3, DECK, z)) for z in (-.6, -1.72)], .028, name='deck')
    for s in S:
        k.plate([(s * HW, DECK - .012, 2.19), (s * HW, DECK - .012, -3.75), (s * 1.97, DECK - C, -3.75), (s * 1.97, DECK - C, 2.19)], (-s * .07, -.07, 0), 'green', .02, [((s * 1.7, 1.5, z), (s * 2.1, 1.2, z)) for z in (-.6, -2.12)], .028, name='deck.cham')
        k.plate([on(s * HW, 2.22, -.012), on(s * HW, 3.72, -.012), on(s * 1.97, 3.64, -C), on(s * 1.97, 2.22, -C)], (-s * .07, -.07, 0), 'green', .02, name='glacis.cham')
        k.plate([(s * 1.97, 1.27, 2.2), (s * 1.97, 1.27, -3.75), (s * 1.97, 1.15, -3.75), (s * 1.97, 1.15, 2.2)], (-s * .07, 0, 0), 'greenDark', .012, name='deck.edge')
        # 动力舱：两块大百叶埋在甲板里，框顶只比甲板高 3 厘米
        k.grille((s * .82 - .56, DECK - .012, -3.42), (1, 0, 0), (0, 0, 1), (1.12, 1.42), (0, 1, 0), 13, 'greyDark')
        k.bolts([(s * x, DECK + .002, z) for x in (.14, 1.68) for z in (-3.6, -1.86)], (0, 1, 0), .04, .03)
        # 侧裙：前三分之一是 0.48 厚的外挂模块，后面三块 0.25 厚
        for i, (z0, z1) in enumerate(((.9, 2.16), (2.22, 3.4))):
            prof = [(1.72, .47), (2.2, .47), (2.2, .98), (2.04, 1.14), (1.72, 1.14)]
            pts = [(s * x, y, z) for x, y in prof for z in (z0, z1)]
            if i:
                pts += [(s * x, y, z1 + .26) for x, y in ((1.72, .6), (1.94, .6), (1.94, .98), (1.86, 1.06), (1.72, 1.06))]
            k.wedge(pts, 'green', .04, 'skirt.heavy')
            k.bolts([(s * 2.202, y, z) for y in (.6, .9) for z in (z0 + .14, z1 - .14)], (s, 0, 0), .056, .044)
            for z in (z0 + .3, z1 - .3):                                         # 吊环
                k.pipe([(s * 1.96, 1.13, z - .05), (s * 1.96, 1.21, z - .05), (s * 1.96, 1.21, z + .05), (s * 1.96, 1.13, z + .05)], .014, 'steel', .03, 8, 'eye')
        for i, (z0, z1) in enumerate(((-3.6, -2.14), (-2.1, -.62), (-.58, .86))):
            prof = [(1.85, .5), (2.1, .5), (2.1, 1.04), (2.0, 1.14), (1.85, 1.14)]
            k.wedge([(s * x, y + (.16 if i == 0 and z == z0 and y < 1 else 0), z) for x, y in prof for z in (z0, z1)] + ([(s * x, .5, z0 + .34) for x in (1.85, 2.1)] if i == 0 else []), 'green', .035, 'skirt')
            k.bolts([(s * 2.102, y, z) for y in (.64 if i else .78, .95) for z in (z0 + .12, z1 - .12)], (s, 0, 0), .05, .04)
            k.box((s * 2.03, .47, (max(z0, -3.24) + z1) / 2), (.07, .1, z1 - max(z0, -3.24) - .06), 'rubber', 0, name='flap')
        side = [K.Panel([Vector((s * 2.1, y, z)) for y, z in ((.53, -2.06), (.53, -.66), (1.02, -.66), (1.02, -2.06))], Vector((s, 0, 0)))]
        k.number(side, NO, (s * 2.1, .78, -1.62), (0, 0, -s), (0, 1, 0), .42)
        # 前灯：首上板两只角上，带短檐的灯壳和护圈
        p = on(s * 1.42, 3.62)
        k.lamps((p.x, p.y + .1, p.z + .06), aim=(s * .04, -.2, 1), box='greenDark')
        for q in (-.21, .21):
            k.pipe([(p.x + q, p.y - .02, p.z + .1), (p.x + q, p.y + .24, p.z + .13), (p.x + q, p.y + .24, p.z - .16)], .014, 'gun', .05, 8, 'lamp.guard')
        # 挡水的矮棱：从正中斜着往后
        a, b = on(s * .04, 3.42), on(s * 1.55, 3.02)
        k.wedge([q + v for q in (a, b) for v in (Vector((0, -.01, -.05)), Vector((0, -.01, .03)), Vector((0, .055, -.035)), Vector((0, .055, 0)))], 'greenDark', .012, 'splash')
        k.box((s * .68, .7, 4.02), (.34, .34, .3), 'gun', .02, name='ram.arm')
        k.box((s * 1.42, .92, -3.92), (.9, .44, .06), 'rubber', .012, name='mudflap')
        # 车尾：两只储物箱、尾灯、拖车环
        k.wedge([(s * x, y, z) for x in (.14, .92) for y, z in ((.7, -3.66), (.7, -4.0), (.78, -4.06), (1.2, -4.06), (1.26, -4.0), (1.26, -3.66))], 'greenDark', .03, 'tail.box')
        k.plate([(s * .18, .8, -4.062), (s * .88, .8, -4.062), (s * .88, 1.18, -4.062), (s * .18, 1.18, -4.062)], (0, 0, .04), 'green', .02, name='tail.door')
        for x in (.32, .74):
            k.box((s * x, 1.12, -4.075), (.09, .12, .03), 'gun', .006, name='latch')
        k.box((s * 1.42, 1.22, -3.77), (.34, .13, .08), 'gun', .012, name='tail.lamp')
        k.box((s * 1.42, 1.225, -3.815), (.22, .055, .02), 'amber', 0, name='tail')
        shackle(k, (s * 1.02, .62, 4.35), 1.0)
    # 驾驶员：滑开的厚盖、三只潜望镜
    f = slope(on(-.8, 2.72), A)
    slab(k, f, (-.42, .42), (-.02, .05), (-.36, .3), 'green', .02, 'hatch.driver')
    lid = [K.Panel([f(x, .05, z) for x, z in ((-.41, -.35), (.41, -.35), (.41, .29), (-.41, .29))], N)]
    for x in (-.25, 0, .25):
        scope(k, f, x, .21, .4)
    k.pipe([f(-.12, .05, .16), f(-.12, .1, .16), f(.12, .1, .16), f(.12, .05, .16)], .014, 'steel', .03, 8, 'handle')
    # 拖缆：左翼子板一根，三只卡子；右翼子板随车工具
    k.pipe([(1.72, DECK + .025, 1.95), (1.74, DECK + .025, .9), (1.72, DECK + .025, -.4), (1.6, DECK + .025, -1.4)], .026, 'steel', .2, 10, 'tow')
    for z in (1.6, .5, -.8):
        k.box((1.72 if z > -.5 else 1.67, DECK + .025, z), (.13, .05, .06), 'gun', .01, name='clip')
    k.pipe([(-1.7, DECK + .025, 1.8), (-1.7, DECK + .025, .4)], .02, 'canvas', 0, 8, 'tool')
    for z in (1.6, .6):
        k.box((-1.7, DECK + .022, z), (.12, .044, .06), 'gun', .01, name='clip')
    # 排气口在右后侧裙上方，一块烟黑
    k.grille((-1.972, 1.262, -2.5), (0, 0, -1), (0, -1, 0), (.8, .1), (-1, 0, 0), 3)
    k.stain([K.Panel([Vector((-2.1, y, z)) for y, z in ((.7, -3.56), (.7, -2.18), (1.02, -2.18), (1.02, -3.56))], Vector((-1, 0, 0)))], (-2.1, .86, -2.9), (0, 0, -1), (0, 1, 0), (1.3, .5), (-2.1, 1.04, -2.9), [(0, 0, .7), (0, .4, 0)], 'soot', .5, .6, 'soot')
    k.box((0, .9, -3.64), (1.9, .74, .1), 'greyDark', .02, name='tail')
    # 首下护板把车鼻和车首件之间填实
    k.prism([(-1.9, .9, 3.5), (-1.9, .9, 3.74), (-1.1, .9, 4.12), (1.1, .9, 4.12), (1.9, .9, 3.74), (1.9, .9, 3.5)], (0, -.26, 0), 'greyDark', .02, 'belly.front')
    k.ram(-W / 2, W / 2, .24, .92, 4.44, .34, 5, 0.0, .5, 2.3, 'iron', W)
    k.lathe((0, DECK - .02, 0), (0, 1, 0), [(1.36, 0), (1.36, .07), (1.3, .09), (1.3, .16)], 'gun', 64, name='ring')
    return tops + lid


# ---------- 炮塔本体 ----------
TIP, SH = (1.0, 3.05), (BODY, .25)                                               # 本体的斜面：从尖（炮盾前 0.6）到肩
L = math.hypot(SH[0] - TIP[0], SH[1] - TIP[1])
D = ((SH[0] - TIP[0]) / L, (SH[1] - TIP[1]) / L)
M = (-D[1], D[0])                                                                # 斜面朝外的法线
face = lambda t, off: (TIP[0] + D[0] * t + M[0] * off, TIP[1] + D[1] * t + M[1] * off)


def turret(k):
    k.part('turret', (0, DECK, 0), 'hull')
    k.wedge([(s * x, y, z) for s in S for x, z in ((.7, -1.3), (.7, 1.2)) for y in (1.54, 2.12)], 'greenDark', .02, 'core')
    paint = k.plate([(-.7, ROOF, 1.2), (.7, ROOF, 1.2), (.7, ROOF, -1.3), (-.7, ROOF, -1.3)], (0, -.1, 0), 'green', .025, [((-2, ROOF, .1), (2, ROOF, .1))], .028, name='roof')
    for s in S:
        # 本体的颊：立面暗一档，一眼看得出它是里面那一层；顶上一块平板、一块往尖上斜下去的板
        k.wedge([(s * x, y, z) for x, y, z in ((.76, 1.74, 3.05), (1.0, 1.74, 3.05), (.76, 1.95, 3.05), (1.0, 1.93, 3.05), (BODY, 1.54, .25), (BODY, 2.11, .25), (BODY, 1.54, -1.3), (BODY, 2.11, -1.3),
                                               (.76, 1.54, -1.3), (.76, 2.11, -1.3), (.76, 2.11, 1.3), (.76, 1.54, 1.5))], 'greenDark', .03, 'cheek')
        a, b, c, d = [Vector((s * x, y, z)) for x, y, z in ((.76, ROOF, 1.3), (.76, 2.041, 3.05), (1.0, 2.02, 3.05), (BODY, ROOF, .25))]
        paint += k.plate([a, b, c, d], (0, -.09, 0), 'green', .025, name='cheek.front')
        paint += k.plate([(s * .76, ROOF, 1.27), (s * BODY, ROOF, .22), (s * BODY, ROOF, -1.3), (s * .76, ROOF, -1.3)], (0, -.09, 0), 'green', .025, [((0, ROOF, -.62), (s * 3, ROOF, -.62))], .028, name='cheek.roof')
        k.bolts([(s * x, ROOF + .003, z) for x, z in ((.88, 1.0), (.88, -.5), (.88, -1.18))], (0, 1, 0), .04, .03)
        paint += addon(k, s)
    bustle(k)
    fittings(k)
    k.slash(paint + k.deck, (0, 1.4), 1.04)
    gun(k)


# ---------- 外挂装甲 ----------
def addon(k, s):
    """一边两块：前楔、肩块。都比本体的顶高 0.16；和本体之间空 GAP，靠挂臂吊着。返回顶面，给白斜条。"""
    out = []
    top = lambda z: TOP - max(0, z - .3) * .045                                  # 往尖上略低
    T, c, chin = GAP + .52, .2, .07
    def block(lo, hi, name):
        mid = [(sum(p[0] for p in lo) / len(lo), sum(p[1] for p in lo) / len(lo))] * len(lo)
        inn = [(x + (q[0] - x) * chin, z + (q[1] - z) * chin) for (x, z), q in zip(lo, mid)]          # 下沿收一道下巴
        k.wedge([(s * x, LOW, z) for x, z in inn] + [(s * x, LOW + .1, z) for x, z in lo] + [(s * x, top(z) - c, z) for x, z in lo] + [(s * x, top(z), z) for x, z in hi], 'green', .045, name)
        n = Vector((0, 1, .045 if hi[0][1] > .5 else 0)).normalized()
        cx, cz = sum(p[0] for p in hi) / len(hi), sum(p[1] for p in hi) / len(hi)
        out.append(K.Panel([Vector((s * (x + (cx - x) * .03), top(z + (cz - z) * .03), z + (cz - z) * .03)) for x, z in hi], n))
    p = [face(.4, GAP), face(1.1, T), (OUT, .32), face(L - .02, GAP)]
    h = [face(.46, GAP), face(1.16, T - c), (OUT - c, .32), face(L - .02, GAP)]
    mix = lambda a, b, t: (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
    cut = lambda q, t: (mix(q[0], q[3], t), mix(q[1], q[2], t))                  # 横切一刀：里沿上的点、外沿上的点
    (a, b), (a2, b2) = cut(p, .492), cut(h, .492)                                # 前楔是一块，中间只有一道 3 厘米的切缝
    block([p[0], p[1], b, a], [h[0], h[1], b2, a2], 'addon.wedge')
    (a, b), (a2, b2) = cut(p, .508), cut(h, .508)
    block([a, b, p[2], p[3]], [a2, b2, h[2], h[3]], 'addon.wedge')
    x0 = BODY + GAP
    block([(x0, .23), (OUT, .23), (OUT, -.78), (2.27, -1.12), (x0, -1.12)], [(x0, .23), (OUT - c, .23), (OUT - c, -.74), (2.2, -1.03), (x0, -1.03)], 'addon.block')
    # 朝外的面：沉孔穿钉，前楔四只、肩块四只
    e = Vector((s * (OUT - p[1][0]), 0, .32 - p[1][1]))
    q, nf = Vector((s * p[1][0], 0, p[1][1])), Vector((s * -e.z, 0, abs(e.x))).normalized()
    wells = [(q + e * t + UP * y, nf) for t in (.12, .88) for y in (1.7, 1.98)] + [(Vector((s * OUT, y, z)), Vector((s, 0, 0))) for z in (.08, -.62) for y in (1.7, 2.0)]
    for at, n in wells:
        k.lathe(at - n * .01, n, [(.07, 0), (.07, .022), (.055, .022), (.05, .013), (0, .013)], 'gun', 20, name='addon.well')
        k.bolts([at + n * .004], n, .07, .05)
    # 挂臂：根部用两颗螺栓固定在本体顶上，跨过缝，头上一只销子插进装甲里侧的耳座
    def arm(at, d):
        at, d = Vector((s * at[0], ROOF, at[1])), Vector((s * d[0], 0, d[1])).normalized()
        w = d.cross(UP)
        k.wedge([at + d * a + w * b + UP * h for a, h0, h1 in ((-.36, 0, .05), (-.1, 0, .1), (GAP + .02, -.12, .1)) for b in (-.065, .065) for h in (h0, h1)], 'gun', .01, 'hanger')
        k.lathe(at + d * (GAP * .5) + UP * .09, UP, [(.05, 0), (.05, .035), (.03, .045), (0, .045)], 'steel', 16, name='hanger.pin')
        k.bolts([at - d * r + UP * h for r, h in ((.29, .064), (.19, .083))], UP, .05, .04)
        k.wedge([at + d * a + w * b + UP * h for a in (GAP - .045, GAP + .01) for b in (-.11, .11) for h in (-.3, -.02)], 'gun', .008, 'hanger.ear')
        k.wedge([at + d * a + w * b + UP * h for a in (-.01, GAP + .01) for b in (-.05, .05) for h in (-.58, -.48)], 'gun', .008, 'hanger.low')      # 下面一只顶块：从缝里和车尾方向看得见
    for t in (1.95, 2.6):
        arm(face(t, 0), M)
    for z in (-.02, -.88):
        arm((BODY, z), (1, 0))
    # 尖上的一只：板在这里低，用一块短托架从本体的前脸伸出来
    h = face(.72, 0)
    a = Vector((s * h[0], 1.84, h[1]))
    d = Vector((s * M[0], 0, M[1]))
    w = d.cross(UP)
    for y in (-.05, .1):
        k.wedge([a + d * u + w * b + UP * (y + v) for u in (-.02, GAP + .01) for b in (-.09, .09) for v in (-.025, .025)], 'gun', .008, 'hanger.tip')
    # 吊环：每块顶上两只
    for x, z in ((1.72, 1.98), (2.14, .62), (2.18, -.02), (2.18, -.72)):
        y = top(z)
        k.pipe([(s * x, y - .01, z - .06), (s * x, y + .08, z - .06), (s * x, y + .08, z + .06), (s * x, y - .01, z + .06)], .017, 'steel', .04, 8, 'eye')
    return out


# ---------- 尾舱 ----------
def bustle(k):
    E = -3.74
    k.wedge([(s * x, y, z) for s in S for z in (-1.52, -1.26) for x in (1.08,) for y in (1.72, 2.1)], 'greyDark', .02, 'neck')
    k.wedge([(s * x, y, z) for s in S for z, yb in ((-1.5, 1.72), (E, 1.88)) for x, y in ((1.36, yb), (1.36, 1.98), (1.18, 2.12))], 'greenDark', .03, 'bustle')
    k.deck = k.plate([(-1.2, ROOF, -1.5), (1.2, ROOF, -1.5), (1.2, ROOF, E), (-1.2, ROOF, E)], (0, -.1, 0), 'green', .03, [((-2, ROOF, -1.92), (2, ROOF, -1.92))], .028, name='bustle.roof')
    lids = []
    for s in S:
        k.plate([(s * 1.21, ROOF - .01, -1.5), (s * 1.21, ROOF - .01, E), (s * 1.41, 2.0, E), (s * 1.41, 2.0, -1.5)], (-s * .07, -.07, 0), 'green', .02, name='bustle.cham')
        k.plate([(s * 1.41, 1.985, -1.5), (s * 1.41, 1.985, E), (s * 1.41, 1.86, E), (s * 1.41, 1.71, -1.5)], (-s * .08, 0, 0), 'green', .025, [((s * 1.41, 2.2, -2.6), (s * 1.41, 1.6, -2.6))], .028, name='bustle.side')
        slab(k, slope((0, ROOF, 0), 0), tuple(sorted((s * .02, s * 1.14))), (0, .05), (-3.62, -2.02), 'green', .02, 'blowoff', .02)
        lids.append(K.Panel([Vector((s * x, ROOF + .05, z)) for x, z in ((.045, -2.05), (1.11, -2.05), (1.11, -3.59), (.045, -3.59))], UP))
        k.bolts([(s * x, ROOF + .053, z) for x in (.13, 1.04) for z in (-2.12, -3.52)], (0, 1, 0), .036, .026)
        smokes(k, (s * 1.44, 1.86, -1.72), (s * 1.44, 1.9, -2.38), 5, (s * .85, .45, .3), .05)
        k.box((s * 1.43, 1.84, -2.05), (.06, .14, .86), 'gun', .012, name='smoke.rail')
        rail(k, (s * 1.3, 2.1, -2.75), (s * 1.3, 2.1, -3.6), (0, .24, 0), .02)
        for x, h in ((1.06, 1.7 if s > 0 else 1.25),):
            k.lathe((s * x, ROOF, -1.72), (0, 1, 0), [(.07, 0), (.07, .05), (.04, .07), (.04, .2), (.012, .24), (.007, h), (0, h)], 'gun', 12, name='antenna')
    k.number(lids, NO, (0, ROOF + .05, -2.82), (-1, 0, 0), (0, 0, 1), 1.08)
    # 尾筐：伸出车尾；一卷篷布、两只箱子，琥珀警戒灯
    for y in (1.9, 2.02, 2.16):
        k.pipe([(-1.34, y, E + .02), (-1.34, y, -4.15), (1.34, y, -4.15), (1.34, y, E + .02)], .02, 'gun', .06, 8, 'rack')
    k.box((0, 1.87, -3.95), (2.66, .03, .4), 'gun', .006, name='rack.floor')
    for x in (-1.0, -.35, .35, 1.0):
        k.pipe([(x, 1.88, -4.15), (x, 2.16, -4.15)], .016, 'gun', 0, 8, 'rack.post')
    k.lathe((-1.22, 2.03, -3.95), (1, 0, 0), [(.0, 0), (.13, .01), (.145, .06), (.145, 1.2), (.13, 1.25), (0, 1.26)], 'canvas', 24, name='roll')
    for x in (-.95, -.35):
        k.lathe((x, 2.03, -3.95), (1, 0, 0), [(.15, 0), (.15, .05)], 'gun', 24, name='roll.strap')
    k.box((1.0, 1.95, -3.95), (.36, .14, .34), 'gun', .01, name='beacon.stand')
    k.box((.34, 2.03, -3.95), (.5, .3, .34), 'greenDark', .02, name='bin')
    k.beacon((1.0, 2.02, -3.95), .82)


# ---------- 炮塔顶上的件 ----------
def fittings(k):
    # 炮长镜：带短檐的装甲罩；车长周视镜：一只能转的方头
    k.wedge([(x, y, z) for x in (.9, 1.46) for y, z in ((ROOF, -.4), (ROOF, .5), (ROOF + .26, -.34), (ROOF + .26, .42))], 'greenDark', .025, 'sight.gunner')
    k.box((1.18, ROOF + .15, .475), (.38, .14, .02), 'glass', .004, pitch=.3, name='sight.glass')
    k.box((1.18, ROOF + .275, .38), (.6, .035, .3), 'greenDark', .01, name='sight.brow')
    k.lathe((-.5, ROOF, .45), (0, 1, 0), [(.27, 0), (.27, .05), (.22, .07), (.22, .1)], 'gun', 36, name='sight.base')
    k.wedge([(-.5 + x, y, .45 + z) for x, z in ((-.2, -.22), (.2, -.22), (.2, .13), (.13, .23), (-.13, .23), (-.2, .13)) for y in (ROOF + .11, ROOF + .42)], 'greenDark', .025, 'sight.commander')
    k.box((-.5, ROOF + .27, .685), (.22, .14, .02), 'glass', .004, name='sight.glass')
    k.hatch((-1.3, ROOF, -.3), (0, 1, 0), .3, 'green', math.pi, 4)
    k.hatch((.36, ROOF, -.72), (0, 1, 0), .3, 'green', math.pi, 4)
    # 遥控武器站：座、机匣、弹箱、瞄具，压在尾舱前沿
    x, z, y = -.42, -.92, ROOF
    k.lathe((x, y, z), (0, 1, 0), [(.25, 0), (.25, .06), (.17, .08), (.17, .17)], 'gun', 32, name='rws.base')
    k.box((x, y + .28, z + .05), (.17, .2, .62), 'gun', .015, name='rws.gun')
    k.box((x + .23, y + .28, z - .02), (.24, .26, .42), 'greenDark', .02, name='rws.ammo')
    k.wedge([(x - q, yy, zz) for q in (.12, .32) for yy, zz in ((y + .17, z - .16), (y + .17, z + .24), (y + .42, z - .14), (y + .42, z + .16))], 'greenDark', .018, 'rws.sight')
    k.box((x - .22, y + .3, z + .212), (.13, .11, .02), 'glass', .004, name='sight.glass')
    k.lathe((x, y + .31, z + .34), (0, 0, 1), [(.045, 0), (.045, .22), (.026, .24), (.024, .92), (.036, .94), (.036, 1.06), (.018, 1.06), (.018, .98), (0, .98)], 'gun', 16, name='barrel.rws')
    for s in S:                                                                  # 本体后角的拦截弹盒
        r = slope((s * 1.56, ROOF, -1.02), 0)
        slab(k, r, (-.17, .17), (0, .19), (-.21, .21), 'greenDark', .02, 'aps', .035)
        for i in (-1, 0, 1):
            k.lathe((s * 1.72, ROOF + .1, -1.02 + i * .12), (s, .25, 0), [(.048, 0), (.048, .035), (.037, .035), (.037, -.02), (0, -.02)], 'gun', 14, name='aps.tube')


# ---------- 炮 ----------
def gun(k):
    y = 1.92
    k.part('gun', (0, y, 1.25), 'turret')
    k.wedge([(s * x, q, z) for s in S for x, q, z in ((.62, 1.62, 1.24), (.62, 2.19, 1.24), (.62, 1.64, 2.0), (.62, 2.17, 2.0), (.45, 1.7, 2.45), (.45, 2.14, 2.45))], 'greyDark', .035, 'mantlet')
    for s in S:
        k.bolts([(s * .622, q, z) for q in (1.78, 2.06) for z in (1.42, 1.86)], (s, 0, 0), .04, .03)
    k.bolts([(s * .48, 2.186, z) for s in S for z in (1.4, 1.88)], (0, 1, 0), .04, .03)
    k.box((.36, 2.05, 2.452), (.1, .1, .05), 'pitch', .01, name='coax')
    c, ax = (0, y, 2.4), (0, 0, 1)
    k.lathe(c, ax, [(.3, 0), (.3, .5), (.27, .56), (.27, .98), (.235, 1.04)], 'greyDark', 48, name='sleeve')
    k.bolts([(math.sin(a) * .25, y + math.cos(a) * .25, 2.4 + .53) for a in (i / 6 * math.tau for i in range(6))], ax, .04, .05)
    k.lathe(c, ax, [(.23, 1.0), (.23, 2.05)], 'gun', 48, name='barrel')
    k.lathe(c, ax, [(.23, 2.03), (.29, 2.15), (.29, 3.08), (.23, 3.2)], 'greyDark', 48, name='barrel.evac')     # 抽烟筒：深一档的灰，两头各一道箍
    k.clamps((0, y, 2.4 + 2.12), (0, y, 2.4 + 3.11), .288, 2, 'steel', .045)
    k.lathe(c, ax, [(.23, 3.18), (.225, 4.02)], 'gun', 48, name='barrel')
    k.clamps((0, y, 2.4 + 1.1), (0, y, 2.4 + 2.0), .228, 3, 'steel', .045)
    k.lathe(c, ax, [(.18, 4.4), (.245, 4.4), (.255, 4.38), (.255, 4.04), (.225, 4.0)], 'greyDark', 48, name='barrel.muzzle', open_=True, turn=True)
    k.lathe((0, y, 6.8), ax, [(.19, -.02), (.19, .004), (.165, .004), (.155, -.5), (0, -.5)], 'steel', 48, name='bore', open_=True)
    k.box((0, y + .27, 6.6), (.11, .08, .2), 'gun', .01, name='port.mrs')


def build(k):
    coat(k, 'eu')
    k.part('hull')
    k.part('tracks', (0, 0, 0), 'hull')
    for s in S:
        k.track(s * 1.42, s, CT.RUN_T, .92, top=1.15)
    hull(k)
    turret(k)
    if os.environ.get('CLAY'):
        k.clay()
