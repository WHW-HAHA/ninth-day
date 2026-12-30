# 铁砧（坦克）· 美洲型 · 炮塔白模 v5，两个方案（C-277）。只看大形，不精做；车体、履带、炮原样取自 anvil_us.py，那个文件不改。
# 用户 12-30 看了精细版（anvil_us.py）点「重建」：「美洲版的主炮塔太扁平了 而且整个炮塔因为是方形 显得太大了 风格可以」。
# 旧的毛病：炮塔顶是一整块平板，从炮根铺到车尾（长 6.8、连外挂宽 5.0，比车体 4.40 还宽），侧面只有 0.5 高的一道矮边，俯视是和车一样大的长方形。
# 两个方案都守：本体窄于车体、外挂和本体留 GAP 的缝并有挂臂、外沿也不出车体、立面不低于 0.8、尾舱比主体窄、尾部露出发动机格栅；厚重靠大块厚板，不堆小件。
#   甲 build_a「盾形」：前宽后窄。正面两块后掠的厚盾当肩，两侧的厚板往车尾收，尾舱矮一级；顶上三级：盾顶、主顶、尾舱顶。
#   乙 build_b「八角墩」：俯视是切掉四个角的八边形，四周的厚板向里倒 28 度（下宽上窄的台形），顶上前低后高，后半一只隆起的舱。
# 零件名照 anvil_us.py：本体 body.*、外挂 addon.*。没有型号名、厂标、国徽、旗帜。x 右、y 上、z 朝前，单位米。
# 选方案：build(k) 读环境变量 US_CLAY（a 或 b，默认 a）；也可以直接调 build_a(k)、build_b(k)。
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Vector                                                     # noqa: E402

import anvil_us as OLD                                                           # noqa: E402
from livery import coat                                                          # noqa: E402

META = {'scale': 1.0, 'like': 'unit.anvil.us'}
S = (-1, 1)
DECK = OLD.DECK                                                                  # 1.36
GAP = .12                                                                        # 本体和外挂之间的空当
Y0 = 1.52                                                                        # 炮塔下沿：和甲板之间一道 0.16 的暗缝，里面是座圈
HULL = (4.40, 7.98)                                                              # 车体连侧裙的宽、长：算炮塔占地百分比用
# 给出图脚本读的数：顶高、最高的一级、侧立面垂直高
DIMS = {'a': {'roof': 2.40, 'low': 2.16, 'face': .88}, 'b': {'roof': 2.52, 'low': 2.30, 'face': .80}, 'old': {'roof': 2.06, 'low': 2.06, 'face': .49}}


def V3(x, y, z):
    return Vector((x, y, z))


def facet(k, b0, b1, t0, t1, th, name='addon.slab', gap=GAP, trim=.035, arms=2, mat='green'):
    """本体的一个面（下边 b0-b1、上边 t0-t1）外面挂一块厚板：顺着面的法线推出 gap，厚 th，两头各让 trim 留板缝；上沿 arms 条挂臂跨过空当搭在本体顶边上。"""
    b0, b1, t0, t1 = (Vector(p) for p in (b0, b1, t0, t1))
    n = (b1 - b0).cross(t0 - b0).normalized()
    mid = (b0 + b1 + t0 + t1) / 4
    if n.dot(V3(mid.x, 0, mid.z - .1)) < 0:                                      # 法线朝外：背着座圈的中心
        n = -n
    e = (b1 - b0).normalized()
    f = (t1 - t0).normalized()
    pts = []
    for p, d in ((b0, e), (b1, -e), (t0, f), (t1, -f)):
        for q in (gap, gap + th):
            pts.append(p + d * trim + n * q)
    k.wedge(pts, mat, .045, name)
    up = V3(0, 1, 0)
    for i in range(arms):
        c = t0.lerp(t1, (i + .5) / arms if arms > 1 else .5)
        k.wedge([c + f * q + v for q in (-.06, .06) for v in (-n * .2 + up * .0, -n * .2 + up * .07, n * (gap + .12) + up * .07, n * (gap + .12) - up * .05, -n * .0 - up * .05)], 'gun', .01, 'addon.arm')
    return n


def shell(k, s, lo, hi, y0, y1, th, arms, gap=GAP, trim=.03, name='addon.slab'):
    """本体侧面一圈外挂厚板：lo、hi 是本体下圈、上圈（右半边的 (x, z)，从前往后），每条边一块板，水平推出 gap、厚 th，转角处斜接，板和板之间只留 2*trim 的缝；
    每块板上沿 arms[i] 条挂臂跨过空当搭在本体顶边上。"""
    def off(ring_, d):
        ns = []
        for a, b in zip(ring_, ring_[1:]):
            e = Vector((b[0] - a[0], b[1] - a[1])).normalized()
            ns.append(Vector((-e.y, e.x)))
        out = []
        for i, q in enumerate(ring_):
            m = ns[0] if i == 0 else ns[-1] if i == len(ring_) - 1 else (ns[i - 1] + ns[i]) / (1 + ns[i - 1].dot(ns[i]))
            out.append(Vector(q) + m * d)
        return out, ns
    rings = [(off(lo, gap)[0], y0), (off(lo, gap + th)[0], y0), (off(hi, gap)[0], y1), (off(hi, gap + th)[0], y1)]
    ns = off(hi, 0)[1]
    for i in range(len(lo) - 1):
        pts = []
        for r, y in rings:
            a, b = r[i], r[i + 1]
            d = (b - a).normalized() * trim
            pts += [(s * (a + d).x, y, (a + d).y), (s * (b - d).x, y, (b - d).y)]
        k.wedge(pts, 'green', .045, name)
        n = ns[i]
        for j in range(arms[i]):
            c = Vector(hi[i]).lerp(Vector(hi[i + 1]), (j + .5) / arms[i])
            f = Vector((n.y, -n.x))
            k.wedge([(s * (c + f * q + n * u).x, y1 + v, (c + f * q + n * u).y) for q in (-.07, .07) for u, v in ((-.12, .02), (-.12, .1), (gap + .14, .1), (gap + .14, -.04), (0, -.04))], 'greenDark', .01, 'addon.arm')


def ring(k):
    k.part('turret', (0, DECK, .1), 'hull')
    k.lathe((0, DECK - .02, .1), (0, 1, 0), [(1.36, 0), (1.36, .07), (1.3, .09), (1.3, .2)], 'gun', 64, name='ring')


def frustum(k, lo, hi, y0, y1, name='body.core'):
    """本体：下面一圈、上面一圈（都只写右半边的 (x, z)），连成一只台形。"""
    k.wedge([(s * x, y, z) for s in S for ring_, y in ((lo, y0), (hi, y1)) for x, z in ring_], 'greenDark', .03, name)
    return k.plate([(s * x, y1, z) for s, r in ((1, hi), (-1, hi[::-1])) for x, z in r], (0, -.08, 0), 'green', .03, name='body.roof')


def tops(k, R, rws, sight, cmd):
    """顶上三件：炮长镜的装甲罩、车长周视镜、遥控机枪站。位置各方案自己给（x, 顶面高, z）。"""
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


def bustle(k, hx, z0, z1, top):
    """尾舱：比主体窄一截、矮一级；后面收一道下巴；顶上两块泄压板。"""
    k.wedge([(s * hx, y, z) for s in S for y, z in ((1.62, z0), (top, z0), (top, z1 + .14), (1.8, z1), (1.62, z1 + .12))], 'greenDark', .03, 'body.bustle')
    k.plate([(-hx + .03, top, z0), (hx - .03, top, z0), (hx - .03, top, z1 + .16), (-hx + .03, top, z1 + .16)], (0, -.06, 0), 'green', .025, [((0, top, 9), (0, top, -9))], .04, name='body.blowoff')


def base(k):
    coat(k, 'us')
    k.part('hull')
    k.part('tracks', (0, 0, 0), 'hull')
    for s in S:
        k.track(s * 1.5, s, OLD.RUN, .9, top=1.16)
    OLD.hull(k)
    ring(k)


# ---------- 甲：盾形，前宽后窄 ----------
def build_a(k):
    base(k)
    R = DIMS['a']['roof']
    lo = [(1.50, 1.12), (1.50, -.50), (1.02, -1.72)]                              # 本体下圈（右半）：肩、腰、尾
    hi = [(1.22, 1.00), (1.22, -.50), (.82, -1.62)]                              # 本体上圈：侧壁向里倒 18 度
    frustum(k, lo, hi, Y0, R)
    # 两块盾之间：炮盾后面的一块，顶面从主顶往炮根斜下去
    k.wedge([(s * .74, y, z) for s in S for y, z in ((1.55, 1.72), (2.18, 1.72), (R, .98), (1.55, .98))], 'greenDark', .03, 'body.nose')
    k.plate([(-.72, 2.18, 1.72), (.72, 2.18, 1.72), (.72, R, .98), (-.72, R, .98)], tuple(Vector((0, -.97, -.23)) * .06), 'green', .025, name='body.nose.top')
    for s in S:
        # 盾：1.0 宽、0.8 高、0.6 到 1.05 厚的一整块；腰线（1.80）最靠前，上半截后仰，下沿一道下巴；外端后掠 0.5，顶面外缘切一道角
        P = lambda x, y, z: V3(s * x, y, z)
        pts = []
        for x, xt, zf in ((.80, .80, 2.30), (1.94, 1.74, 1.80)):
            pts += [P(x, Y0, zf - .2), P(x, 1.80, zf), P(xt, 2.32, zf - .42), P(x, Y0, 1.25), P(xt, 2.32, 1.25)]
        k.wedge(pts, 'green', .05, 'addon.shield')
        for x in (1.08, 1.56):                                                   # 挂臂：从主顶的前沿伸过空当搭在盾顶
            k.wedge([P(x + q, y, z) for q in (-.06, .06) for y, z in ((R - .02, .8), (R + .06, .82), (2.39, 1.42), (2.32, 1.45), (2.3, 1.2))], 'greenDark', .01, 'addon.arm')
        # 侧面两块厚板：前一块直，后一块跟着本体往车尾收
        shell(k, s, lo, hi, Y0, R - .04, .32, (2, 2))
    bustle(k, .90, -1.66, -2.5, DIMS['a']['low'])
    tops(k, R, rws=(-.52, R, -.6), sight=(.8, R, .45), cmd=(.66, R, -.78))
    OLD.gun(k)


# ---------- 乙：八角墩，下宽上窄 ----------
def build_b(k):
    base(k)
    R0, R1 = DIMS['b']['low'], DIMS['b']['roof']
    lo = [(1.30, 1.50), (1.58, .80), (1.58, -.70), (1.05, -1.50)]                # 本体下圈（右半）：正面、前切角、侧、后切角
    hi = [(1.00, 1.28), (1.14, .70), (1.14, -.60), (.80, -1.25)]                 # 本体上圈：四周向里倒 28 度
    frustum(k, lo, hi, Y0, R0)
    k.wedge([(s * .74, y, z) for s in S for y, z in ((1.55, 1.72), (2.14, 1.72), (R0, 1.3), (1.55, 1.3))], 'greenDark', .03, 'body.nose')
    # 后半一只隆起的舱：前脸斜，后面跟着八角收
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((1.08, R0, .12), (1.0, R1, -.1), (1.0, R1, -.58), (.7, R1, -1.18), (1.08, R0, -.6), (.76, R0, -1.23))], 'greenDark', .03, 'body.hump')
    k.plate([(-.98, R1, -.1), (.98, R1, -.1), (.98, R1, -.57), (.69, R1, -1.16), (-.69, R1, -1.16), (-.98, R1, -.57)], (0, -.05, 0), 'green', .025, name='body.hump.top')
    for s in S:
        b = [V3(s * x, Y0, z) for x, z in lo]
        t = [V3(s * x, R0 - .03, z) for x, z in hi]
        facet(k, V3(s * .80, Y0, 1.50), b[0], V3(s * .76, R0 - .03, 1.28), t[0], .52, 'addon.shield', arms=1)       # 正面的厚盾：0.52 厚
        shell(k, s, lo, hi, Y0, R0 - .03, .28, (1, 2, 1))
    bustle(k, .82, -1.44, -2.3, 2.12)
    tops(k, R0, rws=(-.42, R1, -.6), sight=(.72, R0, .55), cmd=(.55, R1, -.62))
    OLD.gun(k)


def build(k):
    (build_b if os.environ.get('US_CLAY', 'a') == 'b' else build_a)(k)
    if os.environ.get('CLAY'):
        k.clay()
