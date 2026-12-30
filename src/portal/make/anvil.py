# 铁砧（主战坦克）· 主页精细版样车。比例和轮廓抄 src/art/make/anvil-cn.js 和 arsenal-tank.js（没缩放的尺寸），整体缩放同 assets/params/unit.anvil.cn.json 的 size。
# 用来验证流水线，不是定稿美术。车身军绿和灰，条和编号白色；没有型号名、国别标记和旗徽。炮塔、火炮是单独的部件，能转。
# C-174（ART-280）：轮廓和标识件照游戏，零件比例走 kit.FINE 的精细版参数，不照搬游戏里放大过的炮、螺栓、倒角。游戏里的参数不动。
# 涂装照 C-166：亚洲底色，一道 45 度白斜条从左前刃过炮塔顶到右后刃（数字同 anvil-cn.js），车号在炮塔顶和首块裙板。
# 使用痕迹只三处：下三分之一和履带的浮土（材质里，按离地高度）、船艏铲下沿磨出的金属色、右侧排气口的烟黑。
import math

from mathutils import Matrix, Vector

META = {'scale': .866, 'like': 'unit.anvil.cn', 'fine': {'dust': (.3, .68)}}            # dust：车体顶 1.23 米，下三分之一约到 0.45 到 0.68 米（裙板下沿往上一截）
NO = '208'
S = (-1, 1)
W = 4.44                                                                         # 车体宽（裙板外沿到外沿，缩放前）：炮管外径按它算


def track(k, s):
    """一条履带：轮子的外缘定出一圈路线，等距放履带板。上沿不能高过 1.2 米，不然会穿出翼子板。"""
    R = [(3.26, .66, .41), (-3.44, .66, .41)] + [(z, .5, .38) for z in (2.35, 1.4, .45, -.5, -1.45, -2.4)]
    pts = [Vector((z + math.cos(a) * (r + .06), y + math.sin(a) * (r + .06))) for z, y, r in R for a in (i / 40 * math.tau for i in range(40))]
    pts.sort(key=lambda p: (p.x, p.y))                                           # 凸包：绷直的一圈
    def chain(ps):
        h = []
        for p in ps:
            while len(h) > 1 and (h[-1] - h[-2]).cross(p - h[-2]) <= 1e-9:
                h.pop()
            h.append(p)
        return h[:-1]
    loop = chain(pts) + chain(pts[::-1])
    seg = [(a, b, (b - a).length) for a, b in zip(loop, loop[1:] + loop[:1])]
    total = sum(q[2] for q in seg)
    n, x = round(total / .215), s * 1.41
    at = lambda d: next(((a.lerp(b, (d - t) / l)) for a, b, l, t in table if t <= d <= t + l + 1e-6), loop[0])
    table, t = [], 0
    for a, b, l in seg:
        table.append((a, b, l, t))
        t += l
    ms = []
    for i in range(n):
        d = i / n * total
        c, e = at(d), at((d + .06) % total) - at((d - .06) % total)
        ms.append(Matrix.Translation((x, c.y, c.x)) @ Matrix.Rotation(-math.atan2(e.y, e.x), 4, 'X'))
    shoe = k.prism([(-.5, -.03, -.095), (-.5, -.03, .095), (-.5, .03, .085), (-.5, .03, -.085)], (1, 0, 0), 'gun', .008, 'shoe')
    pads = k.prism([(-.44, -.06, -.045), (-.44, -.06, .045), (-.44, -.02, .065), (-.44, -.02, -.065)], (.88, 0, 0), 'rubber', 0, 'pad')
    k.copies(shoe, ms, 'track')
    k.copies(pads, ms, 'pads')
    k.belt(x, loop, .9)
    for i, (z, y, r) in enumerate(R):
        big = i < 2
        k.lathe((x - s * .36, y, z), (s, 0, 0), [(r, 0), (r, .74), (r * .86, .76), (r * .8, .66), (r * .42, .62), (r * .38, .78), (r * .22, .82), (0, .82)], 'greenDark' if not big else 'gun', 36, name='wheel')
        if not big:
            k.lathe((x - s * .37, y, z), (s, 0, 0), [(r + .02, 0), (r + .02, .72)], 'rubber', 36, name='tyre')
        k.bolts([(x + s * .27, y + math.sin(a) * r * .6, z + math.cos(a) * r * .6) for a in (j / 4 * math.tau + .4 for j in range(4))], (s, 0, 0), .03, .03)


def hull(k):
    k.part('hull')
    k.prism([(-.96, y, z) for z, y in ((-4.0, .52), (3.1, .42), (4.0, .84), (3.9, 1.0), (1.9, 1.4), (-3.9, 1.42), (-4.06, 1.3))], (1.92, 0, 0), 'greenDark', .03, 'tub')
    for s in S:
        g = lambda x, z, n: (s * x, 1.0 + (3.9 - z) * .2 + n, z)
        gl = k.plate([g(.03, 3.98, .22), g(.92, 3.7, .12), g(.92, 1.7, .12), g(.03, 1.7, .22)], (0, -.24, 0), 'green', .03, [(g(.03, 2.75, .22), g(.92, 2.75, .12))], .03)
        k.bolts([g(x, z, .22 - (x - .03) * .1124 + .004) for x, z in ((.82, 1.84), (.82, 3.56))], (s * .11, 1, .2), .034)
        # 翼子板和侧裙
        k.prism([(s * .9, 1.36, -4.02), (s * 1.96, 1.36, -4.02), (s * 1.96, 1.36, 2.75), (s * .9, 1.36, 2.75)], (0, -.16, 0), 'greenDark', .025, 'fender')
        k.wedge([(s * x, y, z) for x in (.94, 1.94) for y, z in ((1.36, 2.72), (1.2, 2.72), (1.3, 3.35), (1.24, 3.35))], 'greenDark', .015, 'mud')
        for i in range(3):
            z1 = 2.85 - i * 2.3
            z0, x, h = z1 - 2.22, s * 2.22, .84
            f = .45 if i == 0 else 0
            c1, c2 = (.5, 1.74) if i == 0 else (.74, 1.48)
            up = k.plate([(x, 1.36 - .13, z0), (x, 1.36 - .13, z1), (x, 1.36 - h * .6, z1), (x, 1.36 - h, z1 - f), (x, 1.36 - h, z0)], (-s * .26, 0, 0), 'green', .03, [((x, 1.0, z0 + c), (x, .4, z0 + c)) for c in (c1, c2)], .028)
            k.wedge([(x, 1.23, z0), (x, 1.23, z1), (x - s * .12, 1.38, z0), (x - s * .12, 1.38, z1), (x - s * .26, 1.38, z0), (x - s * .26, 1.38, z1), (x - s * .26, 1.23, z0), (x - s * .26, 1.23, z1)], 'green', .02, 'skirt.lip')
            k.bolts([(x + s * .002, y, z0 + d) for d in (.12, 2.1) for y in (1.14,)], (s, 0, 0), .034, .026)
            if i == 0:
                k.number(up, NO, (x, .86, z0 + 1.12), (0, 0, -s), (0, 1, 0), .5)
            if i == 2 and s > 0:                                                  # 排气口：右侧末块裙板上一只百叶，后上方一块烟黑（使用痕迹之三）
                k.grille((x + s * .003, 1.09, -3.1), (0, 0, 1), (0, -1, 0), (.46, .2), (s, 0, 0), 5)
                k.stain(up, (x, .9, -3.2), (0, 0, s), (0, 1, 0), (1.9, .9), (x, 1.02, -3.22), [(0, 0, .82), (0, .5, 0)], 'soot', .5, .6, 'soot')
        for z in (-3.45, -1.75, .55):
            k.box((s * 2.25, .93, z + .01), (.1, .62, .15), 'greenDark', .018, name='strap')
        # 动力舱百叶、工具、拖缆
        k.grille((s * .5 - .2, 1.435, -3.72), (1, 0, 0), (0, 0, 1), (.4, .82), (0, 1, 0), 8)
        k.pipe([(s * 1.72, 1.4, 2.5), (s * 1.72, 1.41, .2), (s * 1.6, 1.41, -.4), (s * 1.6, 1.41, -1.3)], .035, 'steel', .2, 10, 'tow')
        for z in (2.2, 1.2, .3):
            k.box((s * 1.72, 1.4, z), (.16, .07, .07), 'gun', .01, name='clip')
        # 前灯：埋在板缝里
        k.wedge([(s * x, y, z) for x in (1.1, 1.62) for y, z in ((1.18, 3.42), (1.5, 3.42), (1.46, 3.8), (1.18, 3.9))], 'greenDark', .02, 'lamp.box')
        k.box((s * 1.36, 1.335, 3.845), (.4, .19, .06), 'pitch', .01, pitch=-.2, name='lamp.well')
        k.box((s * 1.36, 1.325, 3.875), (.32, .095, .03), 'lamp', .008, pitch=-.2, name='lamp')
        for x in (1.16, 1.36, 1.56):
            k.box((s * x, 1.34, 3.905), (.022, .22, .02), 'gun', 0, pitch=-.2, name='lamp.bar')
        k.box((s * 1.4, 1.15, -4.05), (.3, .14, .08), 'gun', .012, name='tail.box')
        k.box((s * 1.4, 1.155, -4.095), (.2, .06, .02), 'amber', 0, name='tail')
        # 车头的实心船艏：两大块厚板在正中拼成锋
        top = [(s * .02, 1.12, 5.02), (s * 2.2, 1.02, 4.12), (s * 2.2, .98, 3.66), (s * .02, 1.08, 3.8)]
        k.plate(top, (0, -.92, .0), 'iron', .05, name='ram')
        n = Vector((s * .9, 0, 2.18)).normalized()
        a, b = Vector((s * .02, .2, 5.02)), Vector((s * 2.2, .1, 4.12))
        side = [Vector((s * 2.2, 1.02, 4.12)), Vector((s * .02, 1.12, 5.02)), Vector(a), Vector(b)]
        face = k.plate([p + n * .05 for p in side], tuple(-n * .08), 'iron', .025, [(side[1].lerp(side[0], t), side[2].lerp(side[3], t)) for t in (.34, .67)], .03, 'pitch', name='ram.face')
        k.bolts([p + n * .054 for t in (.06, .94) for p in (side[1].lerp(side[0], t) - Vector((0, .12, 0)), side[2].lerp(side[3], t) + Vector((0, .2, 0)))], n, .036, .028)
        e = (b - a).normalized()
        up_ = n.cross(e) if n.cross(e).y > 0 else e.cross(n)
        k.stain(face, a.lerp(b, .5) + n * .05, e, up_, ((b - a).length + .2, .5), a + n * .05, [up_ * .17], 'bare', .7, .35, 'worn')
        k.wedge([(s * x, y, z) for x in (.55, .8) for y, z in ((.95, 3.2), (.6, 3.2), (.95, 4.4), (.6, 4.2))], 'gun', .02, 'ram.arm')
    # 驾驶员舱门，三只潜望镜
    k.part('hull').hatch((-.0, 1.5, 1.42), (0, 1, 0), .28, 'green', math.pi, 4)
    # 车尾：供电插座、线盘、粗缆
    k.prism([(-.96, y, z) for y, z in ((.62, -4.02), (1.28, -4.08), (1.28, -4.14), (.62, -4.08))], (1.92, 0, 0), 'green', .015, 'rear')
    k.lathe((-.78, 1.1, -4.05), (0, 0, -1), [(.36, 0), (.36, .08), (.32, .1), (.32, .26), (.26, .28), (.24, .1), (0, .1)], 'gun', name='socket')
    k.lathe((.84 - .33, 1.1, -4.5), (1, 0, 0), [(.42, 0), (.42, .05), (.3, .06), (.3, .6), (.42, .61), (.42, .66)], 'steel', 36, name='spool')
    k.lathe((.84 - .27, 1.1, -4.5), (1, 0, 0), [(.36 + .012 * (i % 2), i * .045) for i in range(13)], 'rubber', 28, name='reel')
    k.pipe([(-.78, 1.1, -4.2), (-.78, 1.1, -4.42), (-.78, 1.62, -4.3), (-.72, 1.52, -3.9), (-.72, 1.5, -2.6)], .06, 'rubber', .16, 12, 'cable')
    k.lathe((0, 1.36, -.1), (0, 1, 0), [(1.36, 0), (1.36, .1), (1.3, .12), (1.3, .26)], 'gun', 64, name='ring')
    k.anchors['headlights'] = [((s * 1.36, 1.33, 3.95), (s * .04, -.2, 1)) for s in S]


def turret(k):
    k.part('turret', (0, 1.44, -.1), 'hull')
    roof = lambda z: 2.5 - (z + .4) * .15 if z > -.4 else 2.5
    half = [(.44, 2.5), (1.2, -.4), (1.44, -1.2), (1.44, -2.75), (1.2, -3.02)]
    ring = lambda d, y: [(sx * (x - d), y(z), z) for sx in S for x, z in half]
    k.wedge(ring(.12, lambda z: 1.56) + ring(0, lambda z: roof(z) - .07), 'greenDark', .03, 'core')
    # 顶板：前坡一块、后面一块平的，板缝是真的
    A = k.plate([(-1.14, roof(-.4), -.4), (1.14, roof(-.4), -.4), (.4, roof(2.42), 2.42), (-.4, roof(2.42), 2.42)], (0, -.08, 0), 'green', .022, [((-2, roof(.95), .95), (2, roof(.95), .95))], .028)
    B = k.plate([(-1.16, 2.5, -.44), (1.16, 2.5, -.44), (1.38, 2.5, -1.2), (1.38, 2.5, -2.74), (1.16, 2.5, -2.96), (-1.16, 2.5, -2.96), (-1.38, 2.5, -2.74), (-1.38, 2.5, -1.2)], (0, -.08, 0), 'green', .022, [((-2, 2.5, -2.28), (2, 2.5, -2.28)), ((-2, 2.5, -.72), (2, 2.5, -.72))], .028)
    k.number(B, NO, (0, 2.5, -1.5), (-1, 0, 0), (0, 0, 1), 1.2)
    slash = list(A)
    k.band(B, (0, 2.5, -2.62), (1, 0, 0), (0, 0, 1), 4, .2)
    k.bolts([(sx * x, 2.504, z) for sx in S for x, z in ((1.28, -1.3), (1.2, -2.82))], (0, 1, 0), .034)
    for s in S:
        side = k.plate([(s * 1.445, 2.42, -1.24), (s * 1.445, 2.42, -2.72), (s * 1.345, 1.62, -2.72), (s * 1.345, 1.62, -1.24)], (-s * .06, 0, 0), 'green', .02, name='side')
        face = lambda x, z: 2.56 - .225 * abs(x) - .15 * z
        g = lambda x, z: (s * x, face(x, z), z)
        # 前刃：两道宽白斜条；后刃：倒钩伸出车体
        F = k.plate([g(.54, 2.95), g(.92, 2.95), g(1.86, 1.08), g(2.01, .78), g(1.13, .78)], (0, -.62, 0), 'green', .045, [(g(1.0, 1.72), g(1.6, 1.72))], .03, 'greyDark', .1, 'blade')
        G = k.plate([g(1.15, .7), g(2.05, .7), g(2.94, -1.06), g(2.6, -2.1), g(1.56, -1.28)], (0, -.64, 0), 'green', .045, [(g(1.3, -.18), g(2.55, -.18)), (g(1.46, -.98), g(2.95, -.98))], .03, 'greyDark', .1, 'barb')
        up = Vector((s * .225, 1, .15)).normalized()
        q = lambda x, z: Vector(g(x, z)) + up * .003
        k.bolts([q(x, z) for x, z in ((1.24, .92), (.72, 2.76), (1.28, .56), (2.52, -1.88), (2.78, -1.12))], up, .036, .026)
        slash += (F if s < 0 else G)                                              # 白斜条压过左前刃和右后刃（同游戏）
        # 刃的侧面：两条维修扣和一只吊环
        for x, z in ((1.42, 1.98), (2.52, -.2)):
            c = q(x - .32, z)
            k.pipe([c, c + up * .09, c + up * .09 + Vector((0, 0, -.2)), c + Vector((0, 0, -.2))], .02, 'steel', .04, 8, 'eye')
        # 拦截弹箱
        r = Matrix.Translation((s * 1.9, 2.3, -.3)) @ Matrix.Rotation(s * .44, 4, 'Y')
        k.wedge([r @ Vector((x, y, z)) for x in (-.25, .25) for y, z in ((-.12, -.35), (.16, -.35), (.16, .2), (-.12, .35), (.04, .35))], 'greenDark', .022, 'aps')
        for i in (-1, 0, 1):
            k.lathe(r @ Vector((i * .15, .02, .3)), r.to_3x3() @ Vector((0, .5, 1)), [(.062, -.02), (.062, .06), (.05, .06), (.05, .01), (0, .01)], 'gun', 16, name='aps.tube')
        # 发烟弹：炮塔侧后一排四只
        for i in range(4):
            c = Vector((s * 1.47, 2.02, -1.45 - i * .2))
            k.lathe(c, (s * .8, .62, .25), [(.062, 0), (.062, .25), (.052, .25), (.052, .12), (0, .12)], 'gun', 16, name='smoke')
        k.box((s * 1.45, 1.96, -1.75), (.1, .16, .86), 'greenDark', .015, name='smoke.rail')
        k.box((s * 1.45, 1.96, -2.5), (.2, .4, .4), 'greyDark', .025, name='bin')
        if s > 0:                                                                 # 右侧拦截弹箱的顶面也在斜条上
            slash.append(type(A[0])([Vector(r @ Vector((x, .163, z))) for x, z in ((-.23, -.33), (.23, -.33), (.23, .18), (-.23, .18))], Vector((0, 1, 0))))
        k.pipe([(s * 1.3, 2.5, -2.86), (s * 1.3, 2.78, -2.86), (s * 1.3, 2.78, -1.9), (s * 1.3, 2.5, -1.9)], .022, 'steel', .08, 8, 'rail')
    k.slash(slash, (0, 1.3), .8)
    # 周视镜、舱门、遥控机枪座
    k.lathe((0, 2.33, .62), (0, 1, 0), [(.4, 0), (.4, .08), (.34, .1), (.34, .2), (.36, .22), (.36, .36), (.3, .42), (0, .43)], 'greenDark', 40, name='sight')
    k.box((0, 2.63, .94), (.34, .13, .12), 'gun', .02, name='sight.hood')
    k.box((0, 2.63, 1.004), (.27, .08, .012), 'glass', 0, name='sight.glass')
    k.bolts([(math.sin(a) * .37, 2.41, .62 + math.cos(a) * .37) for a in (i / 4 * math.tau + .78 for i in range(4))], (0, 1, 0), .03, .02)
    k.hatch((-.62, 2.44, -.12), (0, 1, 0), .27, 'green', math.pi, 4)
    # 尾筐：五只一样的弹筒，伸到车尾外面
    k.prism([(-1.5, 1.74, -2.98), (1.5, 1.74, -2.98), (1.5, 1.74, -4.36), (-1.5, 1.74, -4.36)], (0, -.06, 0), 'gun', .012, 'tray')
    for i in range(-2, 3):
        k.lathe((i * .6, 2.03, -3.0), (0, 0, -1), [(.27, 0), (.27, .1), (.255, .12), (.255, .74), (.275, .76), (.275, .86), (.255, .88), (.255, 1.42), (.28, 1.44), (.28, 1.62), (.25, 1.66), (.12, 1.66), (.1, 1.7), (0, 1.7)], 'green', 32, name='tube')
    for s in S:
        k.box((s * 1.6, 1.98, -3.68), (.12, .4, 1.5), 'greyDark', .02, name='rack.side')
    k.box((0, 1.86, -4.36), (3.32, .2, .14), 'greyDark', .02, name='rack.back')
    k.box((0, 2.31, -3.62), (3.2, .06, .14), 'gun', .012, name='rack.strap')
    # 琥珀警戒灯：游戏里那只灯龛，做成有护栅的工作灯
    k.box((1.76, 2.12, -3.4), (.4, .26, .5), 'greyDark', .025, name='beacon.base')
    k.lathe((1.76, 2.25, -3.4), (0, 1, 0), [(.15, 0), (.15, .03), (.115, .04), (.115, .21), (0, .21)], 'amber', 24, name='beacon')
    k.lathe((1.76, 2.46, -3.4), (0, 1, 0), [(.19, 0), (.19, .05), (.1, .1), (0, .1)], 'gun', 24, name='beacon.cap')
    for a in range(4):
        c = Vector((1.76 + math.cos(a * math.pi / 2 + .78) * .165, 2.24, -3.4 + math.sin(a * math.pi / 2 + .78) * .165))
        k.pipe([c, c + Vector((0, .24, 0))], .012, 'gun', 0, 6, 'beacon.bar')
    for x, z, h in ((-1.2, -2.86, 2.3), (1.02, -2.86, 1.5)):
        k.lathe((x, 2.5, z), (0, 1, 0), [(.06, 0), (.06, .05), (.035, .07), (.035, .2), (.012, .24), (.007, h), (0, h)], 'gun', 12, name='antenna')
    gun(k)


def gun(k):
    k.part('gun', (0, 2.0, 2.15), 'turret')
    k.wedge([(x, y, z) for x in (-.46, .46) for y, z in ((1.6, 1.4), (2.36, 1.4), (2.4, 1.9), (2.28, 2.72), (1.72, 2.72), (1.58, 2.4))], 'greyDark', .04, 'mantlet')
    for s in S:
        k.bolts([(s * .462, y, z) for y, z in ((2.2, 2.5), (1.76, 1.9))], (s, 0, 0), .04, .03)
    k.box((.29, 2.2, 2.74), (.14, .14, .06), 'glass', .01, name='gun.sight')
    # 轮廓照游戏里的写（炮管本身 .31），k.thin() 收成精细版：炮管外径 = 车体宽 × FINE['bore']，制退器和套筒不超过炮管的 FINE['brake'] 倍
    prof, t = k.thin([(.4, 0), (.4, .85), (.33, .93), (.31, 1.3), (.31, 1.95), (.33, 1.97), (.33, 2.2), (.31, 2.22), (.3, 3.2), (.42, 3.26), (.43, 3.3), (.43, 3.92), (.4, 3.95), (.21, 3.95), (.19, 3.6), (0, 3.6)], .31, W)
    rb = max(r for r, _ in prof[8:])                                               # 制退器的外半径
    k.lathe((0, 2.0, 2.65), (0, 0, 1), prof[:3], 'greyDark', 40, name='sleeve')
    k.lathe((0, 2.0, 2.65), (0, 0, 1), prof[2:9], 'gun', 40, name='barrel')
    k.lathe((0, 2.0, 2.65), (0, 0, 1), prof[8:], 'greyDark', 40, name='brake')
    k.lathe((0, 2.0, 2.65), (0, 0, 1), [(.336 * t, 2.0), (.336 * t, 2.17)], 'gun', 40, name='gun.band')      # 这一圈和炮管同色，同游戏（C-185，ART-446）
    k.clamps((0, 2.0, 2.65 + .95), (0, 2.0, 2.65 + 1.9), .325 * t, 3, 'steel', .05)
    k.lathe((0, 2.0, 2.65 + 3.955), (0, 0, 1), [(.23 * t, -.02), (.23 * t, .012), (.2 * t, .012), (.19 * t, -.2), (0, -.2)], 'steel', 40, name='bore', open_=True)
    for s in S:                                                                   # 炮口制退器两侧的开口
        for i in range(3):
            k.box((s * (rb - .01), 2.0, 2.65 + 3.42 + i * .17), (.07, rb * 1.15, .09), 'pitch', .01, name='port')
    k.bolts([(math.sin(a) * .4 * t, 2.0 + math.cos(a) * .4 * t, 2.65 + .3) for a in (i / 4 * math.tau + .78 for i in range(4))], (0, 0, 1), .03, .03)


def build(k):
    k.part('hull')
    k.part('tracks')
    for s in S:
        track(k, s)
    hull(k)
    turret(k)
