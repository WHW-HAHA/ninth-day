# 重火力单位的加件（C-319）· 铁砧、连枷，亚洲和美洲 · 用户 12-30：「最小改动原则，只改必要的部分，现在的设计我已基本满意」。清单照 specs/human-units/skill-design-v1.md 第 5 节，只补现在的车上真的缺的。
# 欧洲先不改（用户 12-30：「欧洲的单位外观设计因此也先不改」）：下面有写好的欧洲件（弹鼓、拿掉常放的支腿），放在 HOLD 里，add() 不调用，没渲染过、没验过。
# 用法：先照旧 build 原来的车（原脚本和 kit.py 一个字不改），再调 add(k, 'anvil_cn_v6')；pose(k, t) 摆架车的姿势，t 从 0（收起）到 1（架好），中间哪一刻都能算。
# 名字：零件一律 addon.heavy.*，会动的部件一律 addon_*。不调 add() 就是原来的车，所以能单独拆下、以后能换。
# 会动的都登记在 k.moves；游戏里的动画照抄 pose() 的两段：前七成放下、触地，后三成车身一沉。
#   驻锄：沿 SPADE 方向直着滑出去，齿尖正好碰地；车身下沉时把它压进土里。
#   支腿：竖直往下，碰地以后留在地上，车身往下坐，杆缩回一点。
#   大弹起竖臂：绕箱尾的轴再抬起 0.30 弧度，撑杆两头各绕自己的销子转。
# 换件（只在内存里拿掉原件）：亚洲连枷的发射筒（8 换 12）、不能动的后支腿、舱顶扶手；美洲连枷两侧储物箱缩短一截给前支腿让位。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Matrix, Vector                                             # noqa: E402

import kit as K                                                                  # noqa: E402
from rain_cn_v6 import Face, clasp, drop, handle, nuts, pad, studs               # noqa: E402

S = (-1, 1)
UP = Vector((0, 1, 0))
PRE = 'addon.heavy.'
SPADE = Vector((0, -.93, -math.sqrt(1 - .93 ** 2)))                              # 驻锄滑出的方向：往下，略往后（21.6 度）
SINK = {'anvil': .07, 'rain': .05}                                               # 架好时车身下沉多少（游戏里的米）
TOUCH = .7                                                                       # 放下占整段时间的几成；剩下的是下沉
ERECT = .30                                                                      # 大弹起竖臂架好时再抬起多少（弧度）


def blk(k, x, y, z, mat='greyDark', bev=.025, name='block'):
    """一个方块：三个方向各给 (小, 大)，顺序不限。"""
    (x0, x1), (y0, y1), (z0, z1) = sorted(x), sorted(y), sorted(z)
    return k.box(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), mat, bev, name=name)


def side_name(s):
    return 'R' if s < 0 else 'L'                                                 # 行车方向的右侧是负 x


# ---------- 会动的 ----------
def spade(k, s, x, case, guide, y, z, beam, clear=.46):
    """一只驻锄。x (里, 外)：锄板多宽；case、guide：油缸和导杆在哪个 x；(y, z)：油缸上端；beam (里, 外, 低, 高, 前, 后)：固定在车尾的横座；clear：收起时齿尖离地。"""
    n = Vector((0, -SPADE.z, SPADE.y))                                           # 朝车尾外面、略朝上
    n = n if n.z < 0 else -n
    at = lambda px, a, b: Vector((s * px, y, z)) + SPADE * a + n * b
    slab = lambda px, a, b, mat, bev, name: k.wedge([at(u, v, w) for u in px for v in a for w in b], mat, bev, name)
    toe = (y + n.y * .13 - clear) / -SPADE.y                                     # 齿尖沿滑动方向在哪里
    L = toe - .26                                                                # 油缸长
    k.part('hull')
    blk(k, (s * beam[0], s * beam[1]), beam[2:4], beam[4:6], 'greyDark', .025, 'spade.beam')
    slab((case - .12, case + .12), (0, L), (-.1, .1), 'greyDark', .025, 'spade.case')
    slab((case - .145, case + .145), (L - .1, L - .01), (-.12, .115), 'gun', .015, 'spade.collar')
    slab((case - .145, case + .145), (.05, .13), (-.12, .115), 'gun', .015, 'spade.collar')
    slab((guide - .07, guide + .07), (.02, L), (-.08, .08), 'greyDark', .02, 'spade.guide')
    nuts(k, [at(case + q, a, .117) for q in (-.1, .1) for a in (.09, L - .055)], n, .045)
    k.part('addon_spade_' + side_name(s), (0, 0, 0), 'hull')
    for px, r in ((case, .068), (guide, .042)):
        k.lathe(at(px, .005, 0), SPADE, [(r, 0), (r, L + .115)], 'steel', 20, name='spade.rod')      # 全放下时杆头还留 5 厘米在筒里
        slab((px - .09, px + .09), (L + .02, L + .14), (-.075, .16), 'gun', .015, 'spade.foot')
    # 锄板：一整块厚板，两道竖筋，下面一条磨亮的刃，刃下三只齿
    slab(x, (L - .30, L + .16), (.13, .23), 'greenDark', .03, 'spade.blade')
    slab((x[0] + .02, x[1] - .02), (L + .13, L + .205), (.135, .215), 'steel', .012, 'spade.edge')
    w = x[1] - x[0]
    for q in (.16, .5, .84):
        c = x[0] + w * q
        k.wedge([at(c + u, v, b) for u, v, b in ((-.085, L + .19, .14), (.085, L + .19, .14), (-.085, L + .19, .205), (.085, L + .19, .205), (-.045, toe, .13), (.045, toe, .13), (-.045, toe, .15), (.045, toe, .15))], 'steel', .008, 'spade.tooth')
    for q in (.33, .67):
        c = x[0] + w * q
        k.wedge([at(c + u, v, b) for u in (-.035, .035) for v, b in ((L - .26, .22), (L + .12, .22), (L - .14, .30), (L + .04, .30))], 'greyDark', .015, 'spade.rib')
    nuts(k, [at(x[0] + w * q, v, .231) for q in (.09, .91) for v in (L - .22, L + .06)], n, .055)
    k.moves['addon_spade_' + side_name(s)] = ('slide', tuple(SPADE), clear / -SPADE.y, 'dig')


def leg(k, key, s, x, z, top, low, size, foot, clear, mount=(), cx=None, r=.1):
    """一条液压支腿。(x, z)：外筒正中；top、low：外筒上下沿；size (宽, 深)；foot (宽, 深, 厚)：脚板；clear：收起时脚板离地；mount：连到车身的座 [(x, y, z)…]；cx：脚板的正中（默认同外筒）。"""
    (w, d), (fw, fd, ft), cx = size, foot, cx or x
    k.part('hull')
    blk(k, (s * (x - w / 2), s * (x + w / 2)), (low, top), (z - d / 2, z + d / 2), 'greyDark', .03, 'leg.case')
    blk(k, (s * (x - w / 2 - .025), s * (x + w / 2 + .025)), (low - .01, low + .1), (z - d / 2 - .025, z + d / 2 + .025), 'gun', .015, 'leg.collar')
    for m in mount:
        blk(k, (s * m[0][0], s * m[0][1]), m[1], m[2], 'greyDark', .025, 'leg.mount')
    f = Face((s * (x + w / 2), (top + low) / 2 + .05, z), (0, 0, -1), UP, (s, 0, 0))
    h = (top - low) / 2
    pad(k, f, (-d * .34, d * .34), (-h * .62, h * .66), .03, 'greenDark', .025, 'leg.pad')
    studs(k, f, (-d * .25, d * .25), (-h * .44, h * .48), .045, .032)
    name = f'addon_leg_{key}{side_name(s)}'
    k.part(name, (0, 0, 0), 'hull')
    y = clear + ft
    k.lathe((s * x, y - .02, z), UP, [(r, 0), (r, low + clear + .06 - y)], 'steel', 24, name='leg.rod')
    k.lathe((s * x, y - .01, z), UP, [(r * 1.75, 0), (r * 1.75, .035), (r * 1.2, .06), (0, .06)], 'gun', 24, name='leg.cup')
    k.wedge([(s * (cx + a * q), h_, z + b * q) for a in (-fw / 2, fw / 2) for b in (-fd / 2, fd / 2) for q, h_ in ((1, clear), (1, clear + ft * .55), (.8, y))], 'gun', .02, 'leg.foot')
    k.moves[name] = ('slide', (0, -1, 0), clear, 'stay')


# ---------- 弹药 ----------
def ammo_box(k, s, x, y, z):
    """挂在侧裙外面的弹药箱：厚盖、两道绑带、两只扣、一只提把，下面一条托板。x (里, 外)，y (低, 高)，z (后, 前)。"""
    x0, x1 = x
    k.wedge([(s * a, b, c) for c in z for a, b in ((x0 - .02, y[0]), (x1 - .07, y[0]), (x1, y[0] + .08), (x1, y[1] - .06), (x0 - .02, y[1] - .06))], 'greenDark', .025, 'ammo.box')
    blk(k, (s * (x0 - .02), s * (x1 + .025)), (y[1] - .085, y[1]), (z[0] - .02, z[1] + .02), 'green', .025, 'ammo.lid')
    blk(k, (s * (x0 - .02), s * (x1 - .05)), (y[0] - .06, y[0] + .01), (z[0] + .03, z[1] - .03), 'greyDark', .015, 'ammo.shelf')
    f = Face((s * x1, sum(y) / 2, sum(z) / 2), (0, 0, -1), UP, (s, 0, 0))
    l, h = (z[1] - z[0]) / 2, (y[1] - y[0]) / 2
    for a in (-l * .62, l * .62):
        pad(k, f, (a - .035, a + .035), (-h + .09, h - .08), .022, 'gun', 0, 'ammo.strap')
        clasp(k, f, a, h - .1, .05)
    handle(k, f, (-.11, .11), .03, .06, .016)


def rack(k):
    """亚洲连枷的备弹架：六枚备用火箭横着放在驾驶室和发射箱之间，两层三列，两头各一块厚端板，筒头露在外面，数得出来。"""
    k.part('hull')
    drop(k, 'rail')                                                              # 舱顶那道扶手正好在架子的位置上
    r, ys, zs = .15, (2.09, 2.43), (1.22, 1.56, 1.90)
    for s in S:
        k.prism([(s * 1.34, y, z) for y, z in ((1.42, 1.0), (1.42, 2.12), (2.56, 2.12), (2.66, 2.02), (2.66, 1.1), (2.56, 1.0))], (s * .12, 0, 0), 'green', .03, 'rack.end')
        f = Face((s * 1.46, 1.68, 1.56), (0, 0, -1), UP, (s, 0, 0))
        pad(k, f, (-.42, .42), (-.17, .15), .03, 'greenDark', .03, 'rack.door')
        for a in (-.28, .28):
            clasp(k, f, a, .13)
        handle(k, f, (-.1, .1), -.02, .07, .015)
        nuts(k, [(s * 1.463, y, z) for y in (1.5, 2.58) for z in (1.08, 2.04)], (s, 0, 0), .05)
        for z in (1.39, 1.73):
            blk(k, (s * 1.44, s * 1.5), (1.94, 2.58), (z - .025, z + .025), 'greyDark', .01, 'rack.bar')
        for y in ys:
            for z in zs:
                k.lathe((s * 1.4, y, z), (s, 0, 0), [(r, 0), (r, .22), (r + .014, .23), (r + .014, .29), (r - .02, .29), (r - .03, .25), (r * .5, .265), (0, .27)], 'gun', 26, name='rack.cap')
    for y in ys:
        for z in zs:
            k.lathe((-1.36, y, z), (1, 0, 0), [(r, 0), (r, 2.72)], 'greyDark', 26, name='rack.tube')
    for x in (-.62, .62):
        blk(k, (x - .06, x + .06), (1.9, 2.63), (1.03, 2.09), 'gun', .02, 'rack.clamp')
    for z in (1.12, 2.0):
        blk(k, (-1.36, 1.36), (2.585, 2.665), (z - .06, z + .06), 'greyDark', .02, 'rack.beam')
    blk(k, (-1.36, 1.36), (1.89, 1.945), (1.05, 2.07), 'gun', .015, 'rack.floor')


def tubes(k):
    """亚洲连枷的发射筒：每只箱子四管换成六管，一共 12（规则里亚洲的弹药是 8 × 1.35）。箱子不动，只换筒、易碎盖、喷口。"""
    drop(k, 'tube', 'vent', 'tube.lip', 'cap.score')
    k.part('box')
    z0, z1, r = -4.2, .75, .172
    for s in S:
        blk(k, (s * .3, s * 1.56), (1.68, 2.76), (z1 - .23, z1 - .185), 'greyDark', 0, 'tube.plate')
        blk(k, (s * .3, s * 1.56), (1.68, 2.76), (z0 + .185, z0 + .23), 'greyDark', 0, 'tube.plate')
        for x in (.525, .93, 1.335):
            for y in (1.965, 2.475):
                k.lathe((s * x, y, z1 - .2), (0, 0, 1), [(r + .028, 0), (r + .028, .13), (r + .004, .13), (r, .07), (r * .5, .08), (0, .085)], 'gun', 30, name='tube')
                k.lathe((s * x, y, z1 - .2), (0, 0, 1), [(r + .03, .11), (r + .03, .142), (r + .006, .142), (r + .006, .06)], 'steel', 26, name='tube.lip', open_=True)
                for w, h in ((.22, .018), (.018, .22)):
                    k.box((s * x, y, z1 - .114), (w, h, .012), 'pitch', 0, name='tube.score')
                k.lathe((s * x, y, z0 + .2), (0, 0, -1), [(r + .02, 0), (r + .02, .1), (r - .03, .1), (r - .05, -.02), (0, -.02)], 'gun', 22, name='tube.vent')


def big_round(k):
    """美洲连枷的重型单弹：发射箱顶上、两根吊装梁中间一只八角的大发射筒，自己有起竖臂：箱尾一根横轴，下面一根油缸。"""
    H = Vector((0, 3.03, -3.05))
    y, r, z0, z1 = 3.47, .42, -3.3, 1.42
    k.part('box')
    for s in S:
        k.wedge([(s * x, v, z) for x in (.40, .67) for v, z in ((2.93, -3.32), (2.93, -2.72), (3.16, -3.18), (3.16, -2.92))], 'greyDark', .025, 'arm.hinge')
        k.wedge([(s * x, v, z) for x in (.44, .67) for v, z in ((2.93, .78), (2.93, 1.18), (3.12, .84), (3.12, 1.12))], 'greyDark', .025, 'arm.rest')      # 收起时前面搁在两只座上
        nuts(k, [(s * .672, 3.0, z) for z in (-3.2, -2.84, .88, 1.08)], (s, 0, 0), .05)
    blk(k, (-.36, .36), (2.79, 2.88), (-2.36, -2.12), 'gun', .015, 'arm.base')
    k.part('addon_erector', tuple(H), 'box')
    k.lathe((-.72, H.y, H.z), (1, 0, 0), [(0, 0), (.1, 0), (.1, 1.44), (0, 1.44)], 'steel', 22, name='arm.axle')
    for s in S:                                                                  # 臂：两根厚梁，几道横档，托着筒
        k.wedge([(s * x, v, z) for x in (.2, .36) for v, z in ((2.98, -3.18), (3.12, -3.24), (2.98, 1.12), (3.12, 1.12))], 'greyDark', .02, 'arm.beam')
    for z in (-2.9, -1.5, -.05, .98):
        k.wedge([(x, v, z + w) for w in (-.09, .09) for x, v in ((-.36, 3.0), (.36, 3.0), (-.47, 3.2), (.47, 3.2), (-.47, 3.38), (.47, 3.38))], 'gun', .02, 'arm.saddle')
    tube = lambda prof, mat, name, **q: k.lathe((0, y, 0), (0, 0, 1), prof, mat, 8, 20, name, .5, **q)
    tube([(r, z0 + .1), (r, z1 - .1)], 'green', 'big.tube')
    for z in (-2.9, -1.5, -.05, .98):
        tube([(r + .035, z - .07), (r + .035, z + .07)], 'greyDark', 'big.band')
    tube([(r + .045, z1 - .22), (r + .045, z1), (r - .06, z1), (r - .07, z1 - .07)], 'greyDark', 'big.mouth', open_=True)
    tube([(r - .05, z1 - .09), (r - .055, z1 - .07), (r * .4, z1 - .03), (0, z1 - .03)], 'gun', 'big.cap')
    tube([(r + .03, z0), (r + .03, z0 + .16)], 'greyDark', 'big.tail')
    k.lathe((0, y, z0 + .01), (0, 0, -1), [(.27, 0), (.27, .07), (.2, .07), (.12, -.02), (0, -.02)], 'gun', 28, name='big.vent')
    for w, h in ((.3, .022), (.022, .3)):
        k.box((0, y, z1 - .027), (w, h, .014), 'pitch', 0, name='big.score')
    e = r * math.cos(math.pi / 8)                                                # 八角筒的平面离中心多远
    for s in S:                                                                  # 侧面：一只检修口
        f = Face((s * e, y, -.78), (0, 0, -1), UP, (s, 0, 0))
        pad(k, f, (-.24, .24), (-.11, .11), .03, 'greenDark', .02, 'big.door')
        clasp(k, f, 0, .08, .045)
    tops = [K.Panel([Vector((x, y + e, z)) for x, z in ((-.15, a), (.15, a), (.15, b), (-.15, b))], UP) for a, b in ((-2.82, -1.58), (-1.42, -.13))]
    k.slash(tops, (0, -.9), .78)                                                 # 箱顶那道白斜条被筒挡住一截，接到筒顶上
    # 油缸：两头各绕自己的销子
    a, b = Vector((0, 2.89, -2.24)), Vector((0, 3.06, .1))
    k.part('addon_ram_low', tuple(a), 'box')
    k.lathe(a - Vector((.13, 0, 0)), (1, 0, 0), [(0, 0), (.08, 0), (.08, .26), (0, .26)], 'gun', 18, name='ram.eye')
    k.lathe(a, b - a, [(.075, 0), (.075, 1.5)], 'greyDark', 20, name='ram.case')
    k.part('addon_ram_rod', tuple(b), 'addon_erector')
    k.lathe(b - Vector((.22, 0, 0)), (1, 0, 0), [(0, 0), (.065, 0), (.065, .44), (0, .44)], 'gun', 18, name='ram.eye')
    k.lathe(b, a - b, [(.048, 0), (.048, 1.3)], 'steel', 18, name='ram.rod')
    k.moves['addon_erector'] = ('turn', tuple(H), ERECT, (tuple(a), tuple(b)))


def brake(k):
    """美洲铁砧的炮口制退器：套在原来的炮口外面，三片挡板、两道侧开口，把炮加长 0.62 米，成为三家里最长的一根。外径不超过炮管的 1.3 倍。"""
    k.part('gun')
    c, z = (0, 1.86, 6.36), (0, 0, 1)
    k.lathe(c, z, [(.278, 0), (.292, .02), (.292, .16), (.2, .17), (.2, .27), (.297, .28), (.297, .38), (.2, .39), (.2, .49), (.297, .5), (.297, .68), (.28, .71), (.186, .71), (.186, .19)], 'greyDark', 40, name='brake.body', open_=True)
    k.lathe(c, z, [(.184, .69), (.176, .21), (0, .21)], 'steel', 36, name='brake.bore', open_=True)
    for s in S:                                                                  # 上下两道梁把挡板连起来，气从左右出去
        blk(k, (-.13, .13), (1.86 + s * .18, 1.86 + s * .275), (6.46, 6.9), 'greyDark', .012, 'brake.web')
    k.lathe(c, z, [(.294, .06), (.301, .065), (.301, .1), (.294, .105)], 'steel', 40, name='brake.nut')


def drum(k, s):
    """（欧洲，暂不用）铁砧的自动装弹鼓：挂在炮塔尾舱外侧，六发一圈，弹头朝前露在外面；上面一块斜的厚甲盖着。打一发绕自己的轴转 60 度。"""
    x, y, a, b = 1.79, 1.93, -3.62, -2.66
    k.part('turret')
    for z in (a + .06, b - .06):
        k.wedge([(s * u, v, z + w) for w in (-.05, .05) for u, v in ((1.3, 1.9), (1.3, 2.08), (1.79, 2.02), (1.79, 1.84))], 'greyDark', .015, 'drum.arm')
    k.wedge([(s * u, v, z) for z in (a - .06, b + .06) for u, v in ((1.36, 2.21), (1.36, 2.29), (1.98, 2.29), (1.98, 2.24), (2.15, 2.12), (2.15, 2.05), (2.10, 2.05))], 'green', .025, 'drum.hood')
    k.wedge([(s * u, v, z) for z in (-3.36, -2.94) for u, v in ((1.3, 1.92), (1.3, 2.1), (1.56, 1.98), (1.56, 2.1))], 'gun', .015, 'drum.feed')
    k.part('addon_drum_' + side_name(s), (s * x, y, 0), 'turret')
    ax = (0, 0, 1)
    k.lathe((s * x, y, a), ax, [(.09, 0), (.09, b - a)], 'gun', 18, name='drum.axle')
    for z, t in ((a, .1), ((a + b) / 2 - .09, .06), (b - .2, .1)):
        k.lathe((s * x, y, z), ax, [(.27, 0), (.3, .015), (.3, t - .015), (.27, t)], 'greyDark', 30, name='drum.disc')
    for i in range(6):
        c = Vector((s * x + math.cos(i / 6 * math.tau) * .195, y + math.sin(i / 6 * math.tau) * .195, a + .03))
        k.lathe(c, ax, [(.084, 0), (.092, .02), (.092, .74), (.078, .80), (.078, .84)], 'brass', 16, name='drum.round')
        k.lathe(c, ax, [(.076, .82), (.07, .95), (.046, 1.05), (0, 1.1)], 'tip', 16, name='drum.nose')
    k.moves['addon_drum_' + side_name(s)] = ('spin', (0, 0, 1), math.tau / 6, 'shot')


# ---------- 每辆车加什么 ----------
def anvil_cn(k):
    for s in S:
        k.part('hull')
        for z in ((-.29, .45), (-1.62, -.83)):
            ammo_box(k, s, (2.22, 2.52), (.68, 1.24), z)
        spade(k, s, (1.24, 2.16), 1.90, 1.64, 1.19, -4.27, (.8, 2.06, .86, 1.04, -3.96, -4.2))


def anvil_us(k):
    brake(k)
    for s in S:
        spade(k, s, (1.06, 2.08), 1.90, 1.28, 1.17, -4.2, (1.0, 2.04, .80, .95, -3.98, -4.13))


def rain_cn(k):
    drop(k, 'leg.case', 'leg.rod', 'leg.foot')
    tubes(k)
    rack(k)
    for s in S:
        leg(k, 'front_', s, 1.71, .055, 1.36, .68, (.46, .42), (.62, .62, .15), .46, cx=1.82, mount=[((1.42, 1.52), (.72, 1.34), (-.2, .31))])
        leg(k, 'rear_', s, 1.79, -4.1, 1.03, .57, (.6, .5), (.7, .74, .16), .37, cx=1.84, r=.12)


def rain_us(k):
    # 前轮后面的储物箱缩短一截（1.65 米变 1.0 米），让出前支腿的位置
    fit = lambda z: 1.25 + (z - 1.25) * .61
    for o in k.objs:
        n = o.name.split('.0')[0]
        z = [-v.co.y for v in o.data.vertices]
        if n in ('locker', 'locker.core') or (n == 'latch' and 1.3 < min(z) and max(z) < 2.8 and max(v.co.z for v in o.data.vertices) < 1.4):
            for v in o.data.vertices:
                v.co.y = -fit(-v.co.y)
    big_round(k)
    for s in S:
        leg(k, 'front_', s, 1.62, 2.60, 1.31, .70, (.5, .5), (.68, .58, .16), .46, cx=1.60, mount=[((.9, 1.42), (.88, 1.24), (2.42, 2.78))])
        leg(k, 'rear_', s, 1.08, -4.13, 1.30, .70, (.52, .40), (.76, .52, .16), .46, mount=[((.86, 1.30), (.84, 1.26), (-3.96, -3.85))])


KITS = {'anvil_cn_v6': anvil_cn, 'anvil_us_v8': anvil_us, 'rain_cn_v6': rain_cn, 'rain_us': rain_us}
HOLD = {'anvil_eu': lambda k: [drum(k, s) for s in S], 'rain_eu': lambda k: drop(k, 'leg.case', 'leg.rod', 'leg.foot')}      # 欧洲：等技能在关卡里测过、用户定了再说


def add(k, name, scale=1.0):
    """往搭好的车上加件，返回加上去的零件。scale：这辆车的 META['scale']，下沉量按它换算。欧洲的车原样返回。"""
    k.moves, k.sink = {}, SINK[name.split('_')[0]] / scale
    if name in HOLD:
        return []
    own = k._obj
    k._obj = lambda nm, *a, **q: own(PRE + nm, *a, **q)
    try:
        KITS[name](k)
    finally:
        del k._obj
    return [o for o in k.objs if o.name.startswith(PRE)]


def pose(k, t):
    """架车走到哪里：t = 0 收起，1 架好。前 TOUCH 放下，之后车身下沉。没有驻锄和支腿的车不下沉。"""
    u, v = min(t / TOUCH, 1), max(0, (t - TOUCH) / (1 - TOUCH))
    u = u * u * (3 - 2 * u)
    down = k.sink * v if any(m[0] == 'slide' for m in k.moves.values()) else 0

    def put(name, d):
        e = k.parts[name][0]
        if 'home' not in e:
            e['home'] = list(e.location)
        e.location = Vector(e['home']) + K.P(d)
    put('hull', (0, -down, 0))
    for name in ('tracks', 'wheels'):                                            # 履带和轮子留在地上
        if name in k.parts and k.parts[name][0].parent == k.parts['hull'][0]:
            put(name, (0, down, 0))
    for name, m in k.moves.items():
        if m[0] == 'slide':
            put(name, Vector(m[1]) * (m[2] * u) + Vector((0, down if m[3] == 'stay' else 0, 0)))
        elif m[0] == 'turn':
            h, (a, b), w = Vector(m[1]), [Vector(q) for q in m[3]], m[2] * u
            k.parts[name][0].rotation_euler = (-w, 0, 0)
            b2 = h + Matrix.Rotation(-w, 3, 'X') @ (b - h)
            g = lambda q: math.atan2(q.y, q.z)
            w2 = g(b2 - a) - g(b - a)
            k.parts['addon_ram_low'][0].rotation_euler = (-w2, 0, 0)
            k.parts['addon_ram_rod'][0].rotation_euler = (w - w2, 0, 0)
