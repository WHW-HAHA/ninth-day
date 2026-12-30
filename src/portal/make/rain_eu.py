# 连枷（火箭车）· 欧洲型 · 主页精细版（C-258）。大形、主尺寸、部件名照用户 12-30 点过头的白模 v3（types_eu_v3.py 的 rain_eu，图 types-eu-v3-sheet.jpg 第三行）；这里换成能看近景的板、缝、漆、灯。
# 标杆是铁砧 v5（anvil-v5-compare-v3.jpg 右列）；规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 1.2、2.2 节。尺寸就是游戏里的米（size = 1）。x 右、y 上、z 朝前。
# 细节只花在看得见板厚的地方：
#   驾驶室：整只壳切一道横贯的模块缝；前脸两块 0.12 厚的附加装甲、侧面一扇挂在外面的厚门板，块间留缝；窗是压在厚框里的窄缝；后视镜换成两只小摄像头。
#   发射箱：四块 0.15 厚的板包成，板的端头露在箱口；箱口中间一道竖隔板（两只四联弹箱并在一个壳里），8 管，每管一只十字缝的易碎盖；两道箍从箱顶包到两侧。
#   底盘：每两只轮子一道 0.2 厚的三折拱；两轴组之间是齐平的油箱和工具箱，近侧的一只上凹进去三级踏步。
#   托架、转盘、撑杆、支腿是深灰，箱子和车身是浅一档的蓝灰：一眼分得出「扛的」和「被扛的」。
# 白斜条 45 度，一道，从左后往右前斜过驾驶室顶和两边切角；车号在箱侧和箱顶（箱顶那个给俯视看），两道箍之间垫一块暗漆。没有型号名、厂标、国别标记、旗帜和徽章。使用痕迹只有浮土和车首件下沿的一道灰。
# 文件前半是欧洲型轮式车共用的件（ext、faces、latch、grab、window、camera_pod、tow、beside），mule_eu.py 直接 import。
# 漆：欧洲型是偏蓝的灰（用户 12-30 给照片定的），色值只在 livery.py；这里主色写 green、暗块写 greenDark，由 coat(k, 'eu') 换。
# 用法：照 owl_v8.py 经 stage.py。环境变量：CLAY=1 套白模漆；OLD=1 搭 v3 白模（同机位对比用）；PAIR=anvil | rain，右边再摆一辆铁砧 v5 或亚洲型同车，GAP=两车中心隔多少米。
import importlib
import math
import os
import sys

from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import kit as K                                                                  # noqa: E402
from livery import coat                                                          # noqa: E402

META = {'scale': 1.0, 'like': 'unit.rain.ru', 'rest': {'box': (-.5, 0, 0)}, 'fine': {'dust': (.28, .68)}}
NO = '617'                                                                       # 车号，和现实里的型号无关
S = (-1, 1)
HINGE = (0, 1.75, -3.0)
AX = (4.25, 2.85, -1.45, -2.85)
ROOF = 2.35
SLASH, SLASH_W = (0, 4.22), .8                                                   # 白斜条中线过的一点 (x, z)、条宽


# ---------- 欧洲型轮式车共用 ----------
def bx(k, x, y, z, mat='green', bev=.03, name='box'):
    """一个方块：三个方向各给 (小, 大)。"""
    (x0, x1), (y0, y1), (z0, z1) = sorted(x), sorted(y), sorted(z)
    return k.box(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), mat, bev, name=name)


def ext(k, prof, z0, z1, mat='green', s=1, bev=.035, name='ext'):
    """一个凸的横截面 [(x, y)…] 从 z0 拉到 z1；s = -1 镜到左边。"""
    return k.wedge([(s * x, y, z) for x, y in prof for z in (z0, z1)], mat, bev, name)


def faces(poly, zs=(), gap=.03):
    """一块朝外的面，按 zs 几道横缝裁开，给刷漆用（漆不架在缝上）。poly 是凸多边形。"""
    n = K.normal_of([Vector(p) for p in poly])
    if n.y < 0:
        n = -n
    def cut(ps, z, keep):
        out = []
        for a, b in zip(ps, ps[1:] + ps[:1]):
            da, db = (a.z - z) * keep, (b.z - z) * keep
            if da >= 0:
                out.append(a)
            if (da > 0 > db) or (da < 0 < db):
                out.append(a.lerp(b, da / (da - db)))
        return out
    c = sum((Vector(p) for p in poly), Vector()) / len(poly)
    left, out = [Vector(p) + (c - Vector(p)).normalized() * .022 for p in poly], []
    for z in sorted(zs):
        out.append(cut(left, z - gap / 2, -1))
        left = cut(left, z + gap / 2, 1)
    return [K.Panel(p, n) for p in out + [left] if len(p) > 2]


def latch(k, at, n, up=(0, 1, 0), s=1.0):
    """一只按扣：板边上一小块深灰，下面一只钩座。"""
    at, n, up = Vector(at), Vector(n).normalized(), Vector(up).normalized()
    w = up.cross(n)
    k.wedge([at + w * a + up * b + n * c for a in (-.04 * s, .04 * s) for b in (-.07 * s, .07 * s) for c in (-.01, .026)], 'gun', .008, 'latch')


def grab(k, a, b, n, d=.08, r=.018):
    """一道扶手：从 a 到 b，离开面 d。"""
    a, b, n = Vector(a), Vector(b), Vector(n).normalized() * d
    k.pipe([a, a + n, b + n, b], r, 'steel', .05, 8, 'grab')


def window(k, c, u, v, n, w, h, t=.09, frame=.055, wiper=0):
    """一块外挂的防弹窗：厚框、陷进去的暗玻璃。c 是面上的中心，u 横、v 竖、n 朝外；wiper：雨刷的轴在哪一边（-1、1，0 不要）。"""
    c, u, v, n = Vector(c), Vector(u).normalized(), Vector(v).normalized(), Vector(n).normalized()
    slab = lambda a0, a1, b0, b1, z0, z1, m, bev, nm: k.wedge([c + u * a + v * b + n * z for a in (a0, a1) for b in (b0, b1) for z in (z0, z1)], m, bev, nm)
    a, b = w / 2, h / 2
    for q in S:
        slab(*sorted((q * a, q * (a - frame))), -b, b, -.03, t, 'greenDark', .02, 'window.side')
        slab(-a + frame, a - frame, *sorted((q * b, q * (b - frame))), -.03, t, 'greenDark', .02, 'window.bar')
    slab(-a + frame, a - frame, -b + frame, b - frame, -.03, t - .05, 'glass', 0, 'window.glass')
    if wiper:
        o = c + u * (wiper * (a - .14)) - v * (b - frame * .6) + n * (t + .012)
        k.pipe([o, o - u * (wiper * w * .52) + v * (h * .42)], .011, 'gun', 0, 6, 'wiper')


def camera_pod(k, at, s):
    """替后视镜的小摄像头：短臂上一只扁盒，镜头朝后。"""
    x, y, z = at
    k.wedge([(x + s * a, y + b, z + c) for a, c in ((0, -.07), (0, .05), (.13, -.05), (.13, .02)) for b in (-.03, .03)], 'greyDark', .012, 'pod.arm')
    bx(k, (x + s * .1, x + s * .2), (y - .09, y + .09), (z - .14, z + .08), 'greenDark', .025, 'pod')
    bx(k, (x + s * .115, x + s * .185), (y - .05, y + .05), (z - .15, z - .13), 'glass', 0, 'pod.glass')


def tow(k, x, y, z):
    """车首梁上的拖车点：一只凹槽，里面一根粗销。"""
    bx(k, (x - .13, x + .13), (y - .075, y + .075), (z - .1, z + .004), 'pitch', 0, 'tow.well')
    k.pipe([(x - .13, y, z - .005), (x + .13, y, z - .005)], .032, 'steel', 0, 10, 'tow.pin')


def beside(k, name, gap):
    """同一个场景里再摆一辆：在画面右边、离镜头一样远。用零件库的一个分身搭（部件名、灯各管各的），共用材质和物件表。"""
    import bpy
    mod = importlib.import_module(name)
    q = K.Kit.__new__(K.Kit)
    q.__dict__.update(k.__dict__)
    q.__dict__.pop('mat', None)                                                  # 它用自己的底色
    q.parts, q.anchors, q.lamp_sets, q.now = {}, {}, 0, None
    q.fine = {**K.FINE, **mod.META.get('fine', {})}
    q.root = bpy.data.objects.new('root2', None)
    q.col.objects.link(q.root)
    sc, off = mod.META.get('scale', 1), Vector((gap * .72, gap * .69, 0))
    q.root.scale, q.root.location = (sc,) * 3, off
    q.part('body')
    mod.build(q)
    for part, rot in mod.META.get('rest', {}).items():
        q.parts[part][0].rotation_euler = (rot[0], -rot[2], rot[1])
    k.anchors.setdefault('headlights', []).extend([((p[0] * sc + off.x, p[1] * sc, p[2] * sc - off.y), d) for p, d in q.anchors.get('headlights', [])])


def finish(k):
    """build 的收尾：并排、白模漆。"""
    if os.environ.get('PAIR'):
        beside(k, os.environ['PAIR'], float(os.environ.get('GAP', '10')))
    if os.environ.get('CLAY'):
        k.clay()


# ---------- 底盘 ----------
def wheels(k):
    R = .61
    k.part('wheels')
    for z in AX:
        k.lathe((-1.45, R + .02, z), (1, 0, 0), [(.12, 0), (.12, 2.9)], 'gun', 14, name='axle')
        if not k.flat:
            k.lathe((-.3, R + .02, z), (1, 0, 0), [(.16, 0), (.27, .12), (.27, .48), (.16, .6)], 'greyDark', 16, name='diff')
        for s in S:
            k.wheel((s * 1.91, R + .02, z), s, R, .58, nuts=0 if k.flat else 8, lugs=14 if k.flat else 28, shoulder=True)
            if not k.flat:                                                       # 轮心的减速器盖：glb 里省掉
                k.lathe((s * 1.795, R + .02, z), (s, 0, 0), [(.17, 0), (.17, .08), (.12, .135), (0, .135)], 'greenDark', 14, name='hub.cap')


def arch(k, s, zc, half):
    """每两只轮子一道三折的平顶拱：0.2 厚，端头看得见板厚；顶上一道缝，后沿挂一块橡胶挡泥板。"""
    x0, x1, top, t, y1 = s * 1.32, s * 1.94, 1.3, .2, .95
    run, d, e = top - y1, t * math.sqrt(2), t * (math.sqrt(2) - 1)
    lo, hi = zc - half, zc + half
    pts = [(lo - run - d, y1), (lo - e, top + t), (hi + e, top + t), (hi + run + d, y1), (hi + run, y1), (hi, top), (lo, top), (lo - run, y1)]
    o = k.prism([(x0, y, z) for z, y in pts], (x1 - x0, 0, 0), 'green', .04, 'arch')
    k.groove(o, (s * 1.3, top + t, zc), (s * 1.97, top + t, zc), .03, .05)
    k.groove(o, (s * 1.94, top - .02, zc), (s * 1.94, top + t + .02, zc), .03, .05, (s, 0, 0))
    z = lo - run - d * .5
    bx(k, (s * 1.4, s * 1.9), (.5, .97), (z - .025, z + .025), 'rubber', 0, 'mudflap')


def chassis(k):
    k.part('hull')
    bx(k, (-.62, .62), (.5, 1.3), (-3.85, 5.2), 'greyDark', .02, 'beam')         # 通长的大梁，两边是深一档的箱形副梁：宽 2.6
    for s in S:
        bx(k, (s * .66, s * 1.3), (.72, 1.3), (-3.8, 5.1), 'greyDark', .02, 'beam.side')
    bx(k, (-1.32, 1.32), (1.28, 1.42), (-3.9, 5.0), 'greenDark', .02, 'deck.core')
    k.plate([(-1.34, 1.5, -3.9), (1.34, 1.5, -3.9), (1.34, 1.5, 3.4), (-1.34, 1.5, 3.4)], (0, -.18, 0), 'green', .035, [((-2, 1.5, z), (2, 1.5, z)) for z in (2.12, .98, -.12)], .03, name='deck')
    for s in S:
        arch(k, s, 3.45, 1.3)
        arch(k, s, -2.05, 1.22)
        lockers(k, s)
        k.leg((s * 1.0, 1.25, -3.6), foot=(.5, .16, .5))
        bx(k, (s * 1.36, s * 1.6), (.8, .9), (-3.95, -3.92), 'amber', 0, 'tail')
    bx(k, (-1.9, 1.9), (.7, 1.0), (-3.93, -3.78), 'greyDark', .03, 'rear.bar')
    k.ram(-1.94, 1.94, .4, .95, 5.66, .3, 5, 0.0, .45, 2.6, 'iron', 3.88)


def lockers(k, s):
    """两轴组之间填实：每边两只和轮子外侧面齐平的箱子，下沿内收。近侧（+x）前一只凹进去三级踏步，别的是带门缝的工具箱和油箱。"""
    prof = [(1.36, .55), (1.78, .55), (1.92, .72), (1.92, 1.42), (1.84, 1.5), (1.36, 1.5)]
    x = s * 1.92
    for i, (a, b) in enumerate(((.68, 1.5), (-.15, .62))):
        o = ext(k, prof, a, b, 'green', s, .04, 'locker')
        if i == 0 and s > 0:
            for y in (.78, 1.02, 1.26):                                          # 踏步：凹进去的深槽，一根横档
                bx(k, (s * 1.86, s * 1.924), (y, y + .15), (a + .2, b - .2), 'pitch', 0, 'foothold')
                k.pipe([(s * 1.925, y + .02, a + .2), (s * 1.925, y + .02, b - .2)], .02, 'steel', 0, 8, 'rung')
        else:
            k.groove(o, (x, 1.36, a - .02), (x, 1.36, b + .02), .022, .04, (s, 0, 0))
            for z in (a + .2, b - .2):
                latch(k, (x, 1.33, z), (s, 0, 0))


# ---------- 驾驶室 ----------
def cab(k):
    k.part('hull')
    shell = k.wedge([(s * x, y, 3.45) for s in S for x, y in ((1.72, 1.5), (1.72, 2.1), (1.5, ROOF))]
                    + [(s * x, y, z) for s in S for x, y, z in ((1.42, 1.5, 5.35), (1.42, 1.92, 5.35), (1.72, 1.5, 5.05), (1.72, 1.92, 5.05), (1.72, 2.1, 4.95), (1.3, ROOF, 5.08), (1.5, ROOF, 4.85))], 'green', .045, 'cab')
    cut = 4.7                                                                    # 一道横贯的模块缝：前面是带风挡的装甲头，后面是乘员舱
    k.groove(shell, (-1.6, ROOF, cut), (1.6, ROOF, cut), .035, .06)
    for s in S:
        n = Vector((s * .25, .22, 0)).normalized()
        k.groove(shell, (s * 1.76, 2.055, cut), (s * 1.46, 2.395, cut), .035, .06, n)
        k.groove(shell, (s * 1.72, 1.45, cut), (s * 1.72, 2.13, cut), .035, .06, (s, 0, 0))
        # 侧面一扇挂在壳外面的厚门板；前面的切角留成干净的整面
        x = s * 1.81
        door = k.plate([(x, 1.55, 3.58), (x, 1.55, 4.66), (x, 1.8, 4.66), (x, 1.8, 3.58)], (-s * .1, 0, 0), 'green', .04, [((x, 1.5, 4.16), (x, 1.9, 4.16))], .026, name='door')
        k.bolts([(x, y, z) for y in (1.6,) for z in (3.64, 4.6)], (s, 0, 0), .036, .026)
        window(k, (s * 1.72, 1.95, 4.42), (0, 0, -s), (0, 1, 0), (s, 0, 0), .5, .24, .07, .045)
        bx(k, (s * 1.7, s * 1.76), (1.86, 2.04), (3.58, 4.08), 'green', .02, 'door.top')
        grab(k, (s * 1.76, 1.95, 3.68), (s * 1.76, 1.95, 3.98), (s, 0, 0), .06)
        # 斜风挡两格，前沿下面两块厚的前脸甲
        window(k, (s * .665, 2.135, 5.215), (1, 0, 0), (0, .43, -.27), (0, .27, .43), 1.14, .37, .08, .06, s)
        front = k.plate([(s * .03, 1.56, 5.45), (s * 1.37, 1.56, 5.45), (s * 1.37, 1.86, 5.45), (s * .03, 1.86, 5.45)], (0, 0, -.12), 'green', .045, name='brow')
        k.bolts([(s * q, 1.62, 5.452) for q in (.12, 1.28)], (0, 0, 1), .036, .026)
        k.lamps((s * 1.18, 1.14, 5.395), aim=(s * .04, -.2, 1))
        camera_pod(k, (s * 1.62, 2.2, 4.88), s)
        # 登车踏板：挂在前轮拱前面
        bx(k, (s * 1.5, s * 1.9), (1.5, 1.545), (3.62, 4.6), 'gun', .01, 'sill')
        tow(k, s * .72, .74, 5.66)
    k.prism([(x, 1.49, z) for x, z in ((1.42, 5.38), (1.72, 5.08), (1.72, 4.9), (-1.72, 4.9), (-1.72, 5.08), (-1.42, 5.38))], (0, -.57, 0), 'green', .04, 'face')
    k.grille((-.72, 1.38, 5.385), (1, 0, 0), (0, -1, 0), (1.44, .36), (0, 0, 1), 4, 'greyDark')
    # 车顶：舱盖、空调机、警戒灯、天线
    k.hatch((.78, ROOF + .03, 4.16), r=.3, hinge=math.pi, bolts=0)
    bx(k, (-1.22, -.24), (ROOF - .02, ROOF + .14), (3.66, 4.58), 'greenDark', .03, 'roof.unit')
    k.grille((-1.1, ROOF + .142, 4.44), (1, 0, 0), (0, 0, -1), (.74, .3), (0, 1, 0), 4, 'greyDark')
    k.beacon((1.12, ROOF, 3.66), .66)
    k.lathe((-1.34, ROOF, 3.6), (0, 1, 0), [(.055, 0), (.055, .07), (.03, .1), (.03, .24), (.012, .28), (.007, 1.5), (0, 1.5)], 'gun', 10, name='antenna')
    roof = faces([(-1.5, ROOF, 3.45), (1.5, ROOF, 3.45), (1.5, ROOF, 4.85), (1.3, ROOF, 5.08), (-1.3, ROOF, 5.08), (-1.5, ROOF, 4.85)], (cut,))
    for s in S:
        roof += faces([(s * 1.72, 2.1, 3.45), (s * 1.5, ROOF, 3.45), (s * 1.5, ROOF, 4.85), (s * 1.72, 2.1, 4.95)], (cut,))
    k.slash(roof, SLASH, SLASH_W)
    k.slash(faces([(-1.22, ROOF + .14, 3.66), (-.24, ROOF + .14, 3.66), (-.24, ROOF + .14, 4.1), (-1.22, ROOF + .14, 4.1)]), SLASH, SLASH_W)


# ---------- 设备舱 ----------
def bay(k):
    """驾驶室后面一段低的设备舱：近侧一只切角的柜子，远侧是散热器和进气筒。"""
    k.part('hull')
    lock = k.wedge([(x, y, z) for x, y in ((.2, 1.5), (1.7, 1.5), (1.7, 1.94), (1.54, 2.1), (.2, 2.1)) for z in (2.18, 3.37)], 'green', .04, 'bay.locker')
    k.groove(lock, (1.7, 1.48, 2.78), (1.7, 1.97, 2.78), .03, .05, (1, 0, 0))
    k.groove(lock, (.18, 2.1, 2.78), (1.56, 2.1, 2.78), .03, .05)
    k.groove(lock, (1.73, 1.91, 2.78), (1.51, 2.13, 2.78), .03, .05, (1, 1, 0))
    for z in (2.48, 3.08):
        bx(k, (1.68, 1.745), (1.57, 1.88), (z - .23, z + .23), 'green', .025, 'bay.door')
        latch(k, (1.745, 1.72, z + .15), (1, 0, 0))
    k.slash(faces([(.2, 2.1, 2.18), (1.54, 2.1, 2.18), (1.54, 2.1, 3.37), (.2, 2.1, 3.37)], (2.78,)) + faces([(1.7, 1.94, 2.18), (1.54, 2.1, 2.18), (1.54, 2.1, 3.37), (1.7, 1.94, 3.37)], (2.78,)), SLASH, SLASH_W)      # 斜条往后接到柜顶和它的切角上
    grab(k, (1.4, 2.1, 2.34), (1.4, 2.1, 3.2), (0, 1, 0), .12, .022)
    cool = k.wedge([(x, y, z) for x, y in ((-.25, 1.5), (-1.7, 1.5), (-1.7, 1.83), (-1.58, 1.95), (-.25, 1.95)) for z in (2.18, 3.37)], 'greenDark', .04, 'bay.cooler')
    k.grille((-1.5, 1.955, 3.0), (1, 0, 0), (0, 0, -1), (1.14, .7), (0, 1, 0), 6, 'greyDark')
    bx(k, (-1.62, -1.28), (1.95, 2.45), (3.04, 3.36), 'greyDark', .03, 'intake')
    k.grille((-1.58, 2.4, 3.035), (1, 0, 0), (0, -1, 0), (.26, .3), (0, 0, -1), 4, 'gun')
    for x in (-.5, -.36):                                                        # 两根液压管从设备舱顺着甲板走到转盘
        k.pipe([(x, 1.62, 2.2), (x, 1.55, 2.0), (x, 1.55, -.3), (x, 1.62, -.7)], .034, 'gun', .1, 8, 'hose')
    for z in (1.6, .5):
        bx(k, (-.6, -.26), (1.49, 1.6), (z - .05, z + .05), 'greyDark', .01, 'hose.clip')


# ---------- 发射架 ----------
def launcher(k):
    """转盘、托盘、两片 0.3 厚的深灰侧板、两根撑杆。"""
    k.part('launcher', (0, 1.5, -2.0), 'hull')
    k.lathe((0, 1.49, -1.9), (0, 1, 0), [(1.25, 0), (1.25, .06), (1.18, .07), (1.18, .12), (0, .12)], 'gun', 40, name='turntable')
    bx(k, (-1.3, 1.3), (1.6, 1.74), (-3.5, -.1), 'greyDark', .03, 'table')
    bx(k, (-1.3, 1.3), (1.6, 1.86), (-.3, -.1), 'greyDark', .03, 'table.front')
    a = META['rest']['box'][0]
    for s in S:
        c = k.prism([(s * 1.58, y, z) for z, y in ((-3.5, 1.52), (-.2, 1.52), (-.75, 2.5), (-3.3, 2.15))], (s * .3, 0, 0), 'greyDark', .045, 'cradle')
        x = s * 1.88
        k.prism([(x, y, z) for z, y in ((-2.55, 1.66), (-.62, 1.66), (-.94, 2.26), (-2.55, 2.06))], (s * .05, 0, 0), 'greyDark', .03, 'cradle.pad')      # 外面再贴一块，看得出一层压一层
        k.bolts([(x + s * .05, y, z) for z, y in ((-2.45, 1.74), (-.76, 1.74), (-1.0, 2.15), (-2.45, 1.99))], (s, 0, 0), .044, .034)
        k.lathe((x - s * .02, HINGE[1], HINGE[2]), (s, 0, 0), [(.23, 0), (.23, .055), (.15, .065), (.15, .08), (0, .08)], 'steel', 28, name='trunnion')
        dy, dz = 1.72 - HINGE[1], 2.09                                           # 箱底上撑杆顶着的那一点，随箱子抬起
        k.strut((s * .8, 1.84, -.5), (s * .8, HINGE[1] + dy * math.cos(a) - dz * math.sin(a) - .06, HINGE[2] + dz * math.cos(a) + dy * math.sin(a)), .13)


def box(k):
    """发射箱：按放平的样子写，绕耳轴抬起由 META['rest'] 摆。"""
    k.part('box', HINGE, 'launcher')
    x1, y0, y1, z0, z1 = 1.56, 1.72, 3.0, -3.4, .75
    side = {f: [((s * x1, y0, z), (s * x1, y1, z)) for z in (-2.55, -.15)] for f, s in (('l', -1), ('r', 1))}
    pod = k.case((-x1, y0, z0), (x1, y1, z1), .15, 'green', 'greenDark', .2, {'u': [((0, y1, z0), (0, y1, z1))], **side}, .045, 'pod')
    ym, h = (y0 + y1) / 2, y1 - y0 - .3
    for z, q in ((z1, 1), (z0, -1)):                                             # 中间一道竖隔板：两只四联的弹箱并在一个壳里
        bx(k, (-.06, .06), (y0 + .14, y1 - .14), (z - q * .2, z - q * .03), 'greenDark', .02, 'web')
    for x in (-1.11, -.37, .37, 1.11):
        for y in (2.115, 2.605):
            k.lathe((x, y, z1 - .19), (0, 0, 1), [(.24, 0), (.24, .13), (.205, .13), (.2, .07)], 'steel', 28, name='tube', open_=True)
            k.lathe((x, y, z1 - .19), (0, 0, 1), [(.203, .02), (.203, .075), (.15, .1), (0, .105)], 'greyDark', 24, name='cap')
            for u in ((.15, .012), (.012, .15)):                                 # 易碎盖上的十字缝
                k.box((x, y, z1 - .086), (2 * u[0], 2 * u[1], .008), 'pitch', 0, name='cap.score')
            k.lathe((x, y, z0 + .19), (0, 0, -1), [(.22, 0), (.22, .1), (.18, .1), (.17, -.1), (0, -.1)], 'gun', 16, name='vent')
    for z in (-2.7, -.3):                                                        # 两道箍：从箱顶包到两侧，0.09 厚
        bx(k, (-1.65, 1.65), (3.0, 3.09), (z, z + .3), 'green', .03, 'band')
        for s in S:
            bx(k, (s * 1.555, s * 1.65), (2.56, 3.05), (z, z + .3), 'green', .03, 'band.side')
            k.bolts([(s * 1.65, y, z + .15) for y in (2.64, 2.9)], (s, 0, 0), .044, .034)
            k.pipe([(s * 1.3, 3.08, z + .07), (s * 1.3, 3.19, z + .07), (s * 1.3, 3.19, z + .23), (s * 1.3, 3.08, z + .23)], .024, 'steel', 0, 8, 'lift.eye')
    for s, f in ((-1, 'l'), (1, 'r')):
        k.paint(pod[f][1:2] if len(pod[f]) == 3 else pod[f], [[(-1.17, -.62), (1.17, -.62), (1.17, .62), (-1.17, .62)]], (s * x1, 2.36, -1.35), (0, 0, -s), (0, 1, 0), 'greenDark', .002, 'field')      # 车号底下一块暗漆：蓝灰和白在夜里只差一档多，垫暗了才读得出
        k.number(pod[f], NO, (s * x1, 2.4, -1.35), (0, 0, -s), (0, 1, 0), .86)
        bx(k, (s * .62, s * .98), (1.62, 1.74), (-1.15, -.66), 'greyDark', .02, 'foot')      # 撑杆的脚座
    k.paint(pod['u'], [[(-1.52, -1.02), (1.52, -1.02), (1.52, 1.02), (-1.52, 1.02)]], (0, y1, -1.35), (-1, 0, 0), (0, 0, 1), 'greenDark', .002, 'field')
    k.number(pod['u'], NO, (0, y1, -1.35), (-1, 0, 0), (0, 0, 1), 1.3)


def build(k):
    coat(k, 'eu')                                                                # 欧洲：偏蓝的灰。色值只在 livery.py
    if os.environ.get('OLD'):                                                    # v3 白模，同一个舞台同一个机位
        import types_eu_v3
        types_eu_v3.rain_eu(k)
        k.clay()
        return
    chassis(k)
    cab(k)
    bay(k)
    launcher(k)
    box(k)
    wheels(k)
    finish(k)
