# 连枷（火箭车）· 亚洲型 · 主页精细版第六版（C-282）：rain.py（v5）的大形、比例、漆、斜条、编号一个不动，只往上加一层有用处的小件，追平欧洲型 rain_eu.py、美洲型 rain_us.py。
# 用户 12-30：「亚洲的地面武装的模型相对于今天新做的欧美的精细程度已经不够了」。
# 做法：build() 先原样搭 v5（几块大板用 seams() 多切一道缝），再按部位往板面上加：Face 是一块板面上的坐标（a 往车尾、b 往上、d 离开板面），所有小件都写在它上面，斜板也不用另算。
# 小件只归成几处，大面留着：驾驶室（舱盖、观察窗、肩板和前刃的把手吊环）、设备舱侧面（柜门、百叶、踏步）、托架（垫板、液压管）、发射箱（加强筋、柜门、锁扣、吊环）。
# 尺寸上的规矩：发射箱放平时，外侧离托架只有 4 厘米、箱底离甲板 6 厘米，所以箱侧后段的件不厚过 3.6 厘米，甲板上 z < 0.8 的件不高过 1.49。
# 文件前半（Face、pad、nuts、studs、bar、handle、clasp、eye、step、hatch、drop、seams）是亚洲型共用的，anvil_cn_v6.py 直接 import。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bmesh                                                                     # noqa: E402
from mathutils import Vector                                                     # noqa: E402

import rain as V5                                                                # noqa: E402  只读：大形
from herd_us import scope, slope                                                 # noqa: E402
import kit as K                                                                  # noqa: E402

META = V5.META
S = (-1, 1)


# ---------- 亚洲型共用 ----------
class Face:
    """一块板面：c 面上的原点，r 往车尾（或往外端）的方向，v 往上，out 大致朝外。f(a, b, d) 换成整车坐标。r、v 不必垂直：斜边的板上，件跟着板边走。"""
    def __init__(self, c, r, v, out):
        self.c, self.r, self.v = Vector(c), Vector(r).normalized(), Vector(v).normalized()
        n = self.r.cross(self.v).normalized()
        self.n = n if n.dot(Vector(out)) > 0 else -n

    def __call__(self, a, b, d=0.0):
        return self.c + self.r * a + self.v * b + self.n * d


def pad(k, f, a, b, t=.03, mat='green', bev=.03, name='pad'):
    """贴在板面上的一块薄板（柜门、垫板、加强筋）：a、b 各给 (小, 大)，t 厚。贴着板的那一面看不见，不留。"""
    o = k.wedge([f(x, y, z) for x in a for y in b for z in (-.01, t)], mat, bev, name)
    bm, n = bmesh.new(), -K.P(f.n)
    bm.from_mesh(o.data)
    bmesh.ops.delete(bm, geom=[q for q in bm.faces if q.normal.dot(n) > .99], context='FACES_ONLY')
    bm.to_mesh(o.data)
    bm.free()
    return o


def nuts(k, pts, n, r=.05):
    """板角的螺栓：六角，头收一点。比 k.bolts() 省一圈面，一辆车上百颗时差得多；大小同 FINE['bolt']。"""
    n, r = Vector(n).normalized(), r * k.fine['bolt']
    u = n.orthogonal().normalized()
    w = n.cross(u)
    bm = bmesh.new()
    for p in pts:
        a, b = ([bm.verts.new(Vector(p) + n * h + (u * math.cos(t) + w * math.sin(t)) * q) for t in (i / 6 * math.tau for i in range(6))] for q, h in ((r, -.004), (r * .84, r * .7)))
        for i in range(6):
            bm.faces.new((a[i], a[(i + 1) % 6], b[(i + 1) % 6], b[i]))
        bm.faces.new(b)
    return k._obj('bolts', bm, 'steel')


def studs(k, f, a, b, r=.05, d=.002):
    """四角的螺栓。"""
    nuts(k, [f(x, y, d) for x in a for y in b], f.n, r)


def bar(k, pts, r=.016, mat='steel', name='bar', fillet=.05):
    """细的弯杆（把手、吊环、护栅）。导出 glb 时每一段是一根方条：不到两个像素粗，圆的看不出，三角形少六成。"""
    if not k.flat:
        return k.pipe(pts, r, mat, fillet, 8, name)
    for p, q in zip(pts, pts[1:]):
        p, q = Vector(p), Vector(q)
        e = (q - p).normalized()
        u = e.orthogonal().normalized()
        w = e.cross(u)
        k.wedge([c + (u * x + w * y) * r * .9 for c in (p - e * r * .8, q + e * r * .8) for x in S for y in S], mat, 0, name)


def handle(k, f, a, b, d=.07, r=.016):
    bar(k, [f(a[0], b), f(a[0], b, d), f(a[1], b, d), f(a[1], b)], r)


def clasp(k, f, a, b, t=.05):
    """柜门上的扣。"""
    pad(k, f, (a - .04, a + .04), (b - .07, b + .07), t, 'gun', 0, 'latch')


def eye(k, p, along, up, w=.07, h=.08):
    """吊环。"""
    p, e, u = Vector(p), Vector(along).normalized() * w, Vector(up).normalized()
    bar(k, [p - e - u * .01, p - e + u * h, p + e + u * h, p + e - u * .01], .018, 'steel', 'eye', .04)


def step(k, f, a, b, w=.38, h=.14):
    """凹进去的脚窝，下沿一根横档。拖车点也用它。"""
    pad(k, f, (a - w / 2, a + w / 2), (b - h / 2, b + h / 2), .004, 'pitch', 0, 'step')
    k.pipe([f(a - w / 2, b - h * .3, .012), f(a + w / 2, b - h * .3, .012)], .019, 'steel', 0, 8, 'step.bar')


def hatch(k, f, r=.27):
    """圆舱盖：座圈和盖是一个车削件，两只铰链、一只把手。比 k.hatch() 省三分之二的三角形。f 的 a 朝铰链那一边。"""
    k.lathe(f(0, 0, -.02), f.n, [(r * 1.2, 0), (r * 1.2, .06), (r * 1.06, .075), (r * 1.06, .05), (r, .05), (r, .1), (r * .8, .125), (0, .13)], 'green', 32, name='hatch.lid')
    for b in (-r * .36, r * .36):
        pad(k, f, (r * .82, r * 1.4), (b - .045, b + .045), .13, 'greenDark', .01, 'hinge')
    bar(k, [f(-r * .4, -.1, .1), f(-r * .4, -.1, .17), f(-r * .4, .1, .17), f(-r * .4, .1, .1)], .014)


def drop(k, *names):
    """拿掉 v5 里点名的件（被新件整个挡住的）。"""
    for o in [o for o in k.objs if o.name.split('.0')[0] in names]:
        k.objs.remove(o)
        K.bpy.data.objects.remove(o)


def seams(k, extra, build):
    """搭 v5 的时候给点名的大板多切几道缝：extra = {板名: [板缝…] 或 (板的四角) → [板缝…]}。"""
    own = k.plate

    def plate(pts, drop, mat='green', bevel=.03, cuts=(), gap=.03, core='greenDark', depth=.07, name='plate'):
        e = extra.get(name, ())
        return own(pts, drop, mat, bevel, list(cuts) + list(e(pts) if callable(e) else e), gap, core, depth, name)
    k.plate = plate
    try:
        build(k)
    finally:
        del k.plate


# ---------- 驾驶室 ----------
gy = lambda z: 1.78 + (5.6 - z) * .4                                             # 首上板、前刃、肩板的面：数字抄 rain.py
gl = lambda x, z: 2.463 - .38 * (x - .78) - .338 * (z - 3.64)
sh = lambda x, z: 3.444 - .341 * x - .21 * z


def cab(k):
    k.part('hull')
    up = Vector((0, 1, .4)).normalized()
    # 首上板左半：驾驶员舱盖和三只潜望镜，避开白斜条
    hatch(k, Face((-.52, gy(4.36), 4.36), (0, .4, -1), (1, 0, 0), up), .25)
    f = slope((-.52, gy(4.7), 4.7), math.atan(.4))
    for x in (-.22, 0, .22):
        scope(k, f, x, .18, 0)
    f = Face((.44, gy(5.22), 5.22), (0, .4, -1), (1, 0, 0), up)                  # 右前一只检修口盖
    pad(k, f, (-.15, .15), (-.12, .12), .03, 'greenDark', .03, 'cover')
    # 观察缝里的竖档：一条缝分成四块防弹玻璃
    for x in (-.54, 0, .54):
        k.box((x, 2.49, 3.52), (.07, .13, .06), 'greenDark', 0, name='slit.bar')
    # 顶板：车长舱盖、天线座
    hatch(k, Face((-.42, 2.6, 2.96), (0, 0, -1), (1, 0, 0), (0, 1, 0)))
    k.box((-.95, 2.625, 2.62), (.2, .06, .2), 'greyDark', .015, name='antenna.base')
    k.lathe((-.95, 2.65, 2.62), (0, 1, 0), [(.05, 0), (.05, .06), (.03, .09), (.03, .22), (.012, .26), (.007, 1.4), (0, 1.4)], 'gun', 10, name='antenna')
    nuts(k, [(x, 2.603, z) for x in (.32, 1.04) for z in (3.4,)] + [(-1.04, 2.603, 3.4)], (0, 1, 0), .046)
    k.grille((-.52, 1.42, 5.51), (1, 0, 0), (0, -1, 0), (1.04, .3), (0, 0, 1), 4, 'greyDark')
    for s in S:
        # 前刃：外侧面一块垫板、一只把手，顶面吊环和板角螺栓
        p, q = Vector((s * 1.2, gl(1.2, 5.68), 5.68)), Vector((s * 2.0, gl(2.0, 3.64), 3.64))
        f = Face(p.lerp(q, .5) - Vector((0, .23, 0)), q - p, (0, 1, 0), (s, 0, 0))
        studs(k, f, (-1.0, -.08), (-.14, .14))
        handle(k, f, (-.72, -.4), .0)
        pad(k, f, (.17, .98), (-.15, .15), .035, 'green', .04)
        studs(k, f, (.25, .9), (-.09, .09), .044, .037)
        n = Vector((s * .38, 1, .338)).normalized()
        top = lambda x, z: Vector((s * x, gl(x, z), z))
        nuts(k, [top(x, z) + n * .003 for x, z in ((.9, 5.54), (1.14, 5.54), (1.58, 3.78), (1.84, 3.78))], n, .046)
        for x, z in ((1.12, 5.0), (1.5, 4.12)):
            eye(k, top(x, z), (0, -.338, 1), n)
        # 肩板：侧面一只小观察窗，顶面螺栓
        f = Face((s * 2.15, sh(2.15, 3.16) - .27, 3.16), (0, .21, -1), (0, 1, 0), (s, 0, 0))
        pad(k, f, (-.17, .17), (-.11, .11), .06, 'greenDark', .03, 'window')
        pad(k, f, (-.115, .115), (-.055, .055), .064, 'glass', 0, 'window.glass')
        n = Vector((s * .341, 1, .21)).normalized()
        nuts(k, [Vector((s * x, sh(x, z), z)) + n * .003 for x, z in ((2.04, 2.48), (2.0, 3.36))], n, .046)
        # 前轮外的厚裙：脚窝、把手、螺栓
        f = Face((s * 1.7, 1.31, 3.3), (0, 0, -1), (-s * .08, .62, 0), (s, 0, 0))
        studs(k, f, (-.2, 1.06), (-.22, .22))
        nuts(k, [f(a, b, .002) for a, b in ((-1.12, .22), (-1.0, -.22), (-.4, .22), (-.4, -.22))], f.n, .05)
        step(k, f, .55, -.08)
        handle(k, f, (-.84, -.56), .02)
        # 车灯外的护栅；铲正面的拖车点、板角螺栓
        for q in (-.2, .2):
            bar(k, [(s * .9 + q, 1.0, 5.66), (s * .9 + q, 1.21, 5.68), (s * .9 + q, 1.21, 5.4)], .014, 'gun', 'lamp.guard')
        f = Face((s * .5, .72, 6.048), (-s, 0, 0), (0, 1, -.158), (0, 0, 1))
        step(k, f, 0, 0, .28, .16)
        f = Face((s * 1.33, .64, 5.71), (s * 1.06, 0, -.7), (0, 1, -.158), (s * .55, 0, .83))
        studs(k, f, (-.5, .5), (-.24, .26), .056)


# ---------- 设备舱 ----------
def door(k, f, w=.78, h=.54):
    """柜门：外挂的一块板，上沿两只扣，下沿两只铰链，中间一只把手。"""
    pad(k, f, (-w / 2, w / 2), (-h / 2, h / 2), .035, 'green', .04, 'door')
    for a in (-w * .32, w * .32):
        clasp(k, f, a, h / 2 + .01)
        pad(k, f, (a - .07, a + .07), (-h / 2 - .05, -h / 2 + .03), .05, 'gun', 0, 'hinge')
    handle(k, f, (-.1, .1), .02, .09, .014)


def bay(k):
    k.part('hull')
    for s in S:
        f = lambda z: Face((s * 1.46, .8, z), (0, 0, -1), (0, 1, 0), (s, 0, 0))
        door(k, f(-.47))
        g = f(.55 if s > 0 else 1.57)                                            # 散热百叶：近侧在梯子后面，远侧在最前
        k.grille(g(-.36 * s, .24, .002), g.r * s, (0, -1, 0), (.72, .46), g.n, 6, 'greyDark')
        studs(k, g, (-.45, .45), (-.33, .33), .046)
        if s < 0:
            door(k, f(.55))
        else:
            studs(k, f(1.57), (-.45, .45), (.33,), .046)
    # 舱顶：远侧一只随车工具箱，近侧一块百叶，两根液压管顺着甲板走到转盘
    k.box((-.8, 1.64, 1.44), (1.1, .42, .9), 'greenDark', .03, name='locker')
    k.plate([(-1.38, 1.9, .96), (-.22, 1.9, .96), (-.22, 1.9, 1.92), (-1.38, 1.9, 1.92)], (0, -.07, 0), 'green', .035, name='locker.lid')
    for z in (1.18, 1.7):
        k.box((-.24, 1.78, z), (.04, .13, .09), 'gun', 0, name='latch')
    k.grille((.12, 1.45, 1.78), (1, 0, 0), (0, 0, -1), (.8, .62), (0, 1, 0), 6, 'greyDark')
    nuts(k, [(s * 1.34, 1.443, z) for s in S for z in (.42, -.84)], (0, 1, 0), .05)
    for x in (-.1, .02):
        k.pipe([(x, 1.462, 1.0), (x, 1.462, -.7)], .022, 'rubber', 0, 8, 'hose')
    for z in (.7, -.3):
        k.box((-.04, 1.455, z), (.24, .05, .06), 'gun', 0, name='clip')
    # 车尾：横梁上两只拖环，立墩的螺栓
    for s in S:
        bar(k, [(s * .5 - .08, .78, -4.24), (s * .5 - .08, .74, -4.37), (s * .5 + .08, .74, -4.37), (s * .5 + .08, .78, -4.24)], .028, 'steel', 'tow.ring')
        studs(k, Face((s * 1.95, 1.11, -4.25), (s, 0, 0), (0, 1, 0), (0, 0, -1)), (-.11, .11), (.22,))
        bar(k, [(s * 1.45, .98, -4.27), (s * 1.45, .5, -4.27), (s * 1.6, .5, -4.27)], .022, 'rubber', 'hose', .08)       # 支腿的油管
    k.part('wheels')
    for z in V5.AX:                                                              # 轮心的减速器盖
        for s in S:
            k.lathe((s * 1.35, .68, z), (s, 0, 0), [(.19, 0), (.19, .07), (.13, .12), (0, .12)], 'greenDark', 14, name='hub.cap')
    if k.flat:                                                                   # glb：被减速器盖挡住的轮毂不要
        drop(k, 'hub', 'axle')
        for o in k.objs:                                                         # 看不见的面不要：轮胎朝车底里侧的那一面、减速器盖后面的轮辋、花纹块贴着胎的底面
            what = o.name.split('.')[0]
            if what not in ('tyre', 'rim', 'lugs'):
                continue
            bm = bmesh.new()
            bm.from_mesh(o.data)
            vs = [v.co for v in bm.verts]
            c = sum(vs, Vector()) / len(vs)
            near = min(V5.AX, key=lambda z: abs(-z - c.y))
            axle = Vector((0, -near, .68)) - K.P(k.parts['wheels'][1])
            def gone(q):
                m = q.calc_center_median()
                out = Vector((0, m.y - axle.y, m.z - axle.z))
                if what == 'tyre':
                    return q.normal.x * c.x < 0 and abs(q.normal.x) > .5 and (m.x - c.x) * c.x < 0
                return out.length < .17 if what == 'rim' else q.normal.dot(out.normalized()) < -.9
            bmesh.ops.delete(bm, geom=[q for q in bm.faces if gone(q)], context='FACES')
            bm.to_mesh(o.data)
            bm.free()


# ---------- 托架和发射箱 ----------
def launcher(k):
    k.part('launcher')
    a = META['rest']['box'][0]
    H = V5.HINGE
    for s in S:
        # 托架外面再贴一块板，看得出一层压一层；上沿一根液压管
        k.prism([(s * 2.12, y, z) for z, y in ((-2.86, 1.2), (-1.0, 1.2), (-1.0, 1.4), (-2.86, 1.91))], (s * .04, 0, 0), 'greyDark', .035, 'cheek.pad')
        nuts(k, [(s * 2.161, y, z) for z, y in ((-2.76, 1.29), (-1.1, 1.27), (-2.76, 1.8), (-1.9, 1.29))], (s, 0, 0), .056)
        top = lambda z: 1.44 + (-.74 - z) * .2743 + .035
        k.pipe([(s * 1.95, top(z), z) for z in (-.8, -2.85)], .026, 'gun', 0, 8, 'hose')
        for z in (-1.1, -1.8, -2.5):
            k.box((s * 1.95, top(z), z), (.12, .08, .07), 'greyDark', 0, name='clip')
        nuts(k, [(s * 1.5, y, -.737) for y in (1.18, 1.36)], (0, 0, 1), .05)
        # 顶箱子的撑杆：缸筒旁一根油管
        p = Vector((s * .5, 1.5, -1.3))
        q = Vector((s * .5, H[1] - .3 * math.cos(a) - 3 * math.sin(a) + .04, H[2] + 3 * math.cos(a) - .3 * math.sin(a)))
        o = Vector((s * .24, 0, .06))
        k.pipe([p.lerp(q, .02) + o, p.lerp(q, .56) + o, p.lerp(q, .6) + o * .7], .022, 'rubber', .04, 8, 'hose')


def box(k):
    k.part('box')
    z1, top = .75, 3.14
    for s in S:
        side = lambda z, y=2.22, x=1.74: Face((s * x, y, z), (0, 0, -1), (0, 1, 0), (s, 0, 0))
        # 后段：两道竖筋夹一扇检修门（都不厚过 3.6 厘米，放平时不碰托架）
        f = side(-3.48)
        for a in (-.6, .6):
            pad(k, f, (a - .05, a + .05), (-.6, .66), .03, 'green', .03, 'rib')
        pad(k, f, (-.42, .42), (-.44, .5), .028, 'green', .04, 'door')
        for b in (-.24, .3):
            clasp(k, f, .36, b, .036)
        handle(k, f, (-.14, .14), .3, .06, .015)
        # 箱口：侧面两只锁扣，正面每个板角一颗螺栓，上下各一只锁块；筒口一圈亮边
        f = side(.53)
        for b in (-.42, .42):
            pad(k, f, (-.1, .12), (b - .055, b + .055), .05, 'gun', 0, 'lock')
        f = side(.1, 2.24, 1.87)
        studs(k, f, (-.12, .12), (-.62, .6), .056)
        handle(k, f, (-.1, .1), -.1, .06, .015)
        g = Face((s * .93, 2.22, z1), (s, 0, 0), (0, 1, 0), (0, 0, 1))
        studs(k, g, (-.71, .71), (-.62, .62), .056)
        for b in (-.62, .62):
            pad(k, g, (-.13, .13), (b - .05, b + .05), .04, 'gun', 0, 'lock')
        for x in (.64, 1.22):
            for y in (1.965, 2.475):
                k.lathe((s * x, y, z1 - .19), (0, 0, 1), [(.264, .134), (.236, .134), (.236, .06)], 'steel', 26 if not k.flat else 20, name='tube.lip', open_=True)
                for w, h in ((.3, .02), (.02, .3)):                              # 易碎盖上的十字缝
                    k.box((s * x, y, z1 - .1), (w, h, .012), 'pitch', 0, name='cap.score')
        # 箱底的加强筋：只到转盘前面
        k.box((s * 1.45, 1.48, -.4), (.12, .05, 1.9), 'greyDark', 0, name='rib.low')
        k.box((s * .3, 1.48, -.4), (.12, .05, 1.9), 'greyDark', 0, name='rib.low')
        for z in (-.9, .4):
            k.box((s * .87, 1.483, z), (1.04, .044, .12), 'greyDark', 0, name='rib.low')
        # 鞍箍侧面：一块垫板、把手、四角螺栓
        f = side(-1.76, 2.83, 1.92)
        pad(k, f, (-.46, .46), (-.17, .17), .035, 'green', .04)
        handle(k, f, (-.16, .16), 0, .1, .017)
        studs(k, f, (-.62, .62), (-.21, .21), .056)
        # 箱顶：吊环、螺栓
        for z in (.3, -.62):
            eye(k, (s * 1.5, top, z), (0, 0, 1), (0, 1, 0), .08, .1)
        nuts(k, [(s * x, top + .003, z) for x in (.14, 1.72) for z in (.58, -.86)], (0, 1, 0), .05)
    for y in (1.72, 2.72):                                                       # 两只箱子之间的连接块
        k.box((0, y, .6), (.26, .14, .12), 'greyDark', 0, name='tie')


def build(k):
    seams(k, {'roof': [((.2, 2.6, 2.3), (.2, 2.6, 3.6))],
              'shoulder': lambda p: [((p[0][0] * .8, sh(abs(p[0][0]) * .8, 2.97), 2.97), (p[2][0] * 1.1, sh(abs(p[2][0]) * 1.1, 2.97), 2.97))],
              'lid': [((0, 3.14, -1.1), (0, 3.14, .8)), ((-2, 3.14, -.16), (2, 3.14, -.16))],
              'saddle': [((x, 3.14, -.9), (x, 3.14, -2.6)) for x in (-1.46, 1.46)]}, V5.build)
    cab(k)
    bay(k)
    launcher(k)
    box(k)
