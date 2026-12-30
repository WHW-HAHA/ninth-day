# 第九日 · 主页封面大图（C-198）。单独运行：blender -b -t 4 -P cover.py -- 任务.json（走 node tools/heavy.mjs）。
# 第二版（美术评审 ART-680 到 687）：机位和构图照旧，光改成母版 06 的阴天黄昏。亮度的定法：曝光 0，朝上的白面约等于 1；天光给背光面，天顶偏墙内的一道主光给受光面，两样数在 job 的 amb、key。
# 画面一句话（ART 第 1 节）：米白的要塞护着亮灯的日常，墙外是烧黑的废墟，和一座带一道红光的黑色方碑。
# 构图照东京母版 06 的分法（左墙外、右墙内、斜墙从左下切到右上），造型自己搭；不放巨兽、旗帜、徽章。
# 零件库 kit.py 只读（任务里 kit 指到它的一份拷贝），坦克直接用 anvil.py 的 build()。
# 坐标同 kit：x 沿墙往远处，y 上，z 正的一侧是墙内（有灯），负的一侧是墙外。
# 任务.json：{kit, make, bridge, out, size:[w,h], samples, cams:{名字:{loc,at,lens,shift}}, grey, amb, key, tanks:[[x,z]…], lorries, smoke, expo, blend, tmp}；cams 里可写 hide:[名字开头] 去掉某个镜头不要的东西
# 出图分两遍：正片（Cycles）＋ 一遍 4 采样的「距离、离地高」图，用它在后期叠空气和贴地的薄雾（不用体积雾，省时间）。
import json
import math
import os
import random
import sys
import time

import bmesh
import bpy
import numpy as np
from mathutils import Vector

sys.dont_write_bytecode = True
job = json.load(open(sys.argv[sys.argv.index('--') + 1], encoding='utf-8'))
sys.path.insert(0, job['make'])
sys.path.insert(0, job['kit'])
import kit as K                                                                             # noqa: E402
import anvil                                                                                # noqa: E402

S = bpy.context.scene
R = random.Random(198)
GREY = bool(job.get('grey'))                                                                # 整个任务都出灰模；单个镜头写 'grey': true 也行
LAMPS = []                                                                                  # 灰模时关掉的东西：人造的灯、画面外的遮挡
WZ = job.get('winz', 1)                                                                     # 民居亮窗刷在朝哪一侧的墙上（+1 = 背着装甲墙的一面，镜头在墙内时看得见）

# ---------- 墙的断面（米）：两层，下宽上窄，一层层往上收（ART 5 第 1 条） ----------
H1, H2, TH1, TH2, LEDGE, TOP = 15.0, 22.0, .36, .26, 2.0, 12.0
ZI1 = -H1 * TH1
ZI2 = ZI1 - LEDGE
ZI3 = ZI2 - (H2 - H1) * TH2
ZO0 = 2 * ZI3 - TOP                                                                         # 墙外一侧的墙脚（断面左右对称）
X0, X1 = -200, 620
APRON = (4, 146)                                                                          # 闸门前的集结场：这一段不盖房
GATE = (64, 96)                                                                             # 08 号闸门在墙的哪一段
SUN = Vector(job.get('sun', (.707, .1, -.707))).normalized()                                   # 指向太阳：云缝在墙外那一侧，贴着地平线
KEY = Vector(job.get('keydir', (.35, .75, .6))).normalized()                                # 主光：云层最亮的那一块，在墙内的天顶。偏 +x，所以朝镜头的侧面（-x）都是背光面，硬影子往镜头这边落
BAND = job.get('band', -46.5)                                                               # 天边橙光的正中在哪个方位（度，0 = 沿墙往远处，负 = 墙外）
RING = [(612, ZO0 / 2), (1000, -340), (1560, -430), (2600, -250)]                           # 墙到尽头往外拐，围住远处的高楼
SKYOBJ = []                                                                                 # 画在天上的山和橙光：第二遍（距离图）里关掉，不吃空气


FIRES = job.get('smoke', [(455, -350, 92, 6), (830, -400, 100, 7), (205, -270, 0, 5), (330, -345, 0, 6), (590, -300, 0, 6), (640, -640, 0, 9)])      # 火点：x、z、烟高（0 = 没有烟）、火的大小


def ringz(x):
    """远处那圈墙在 x 处的 z：比它大的是城里。"""
    for (a, b), (c, d) in zip(RING, RING[1:]):
        if a <= x <= c:
            return b + (d - b) * (x - a) / (c - a)
    return 0 if x < RING[0][0] else -250


def yaw_of(t):
    """Bulk.box 的 yaw：把盒子的 x 轴转到水平方向 t。"""
    return math.atan2(t.z, t.x)


def Z(s, z):
    """s=+1 墙内那一面，-1 墙外那一面：同一套数字两面用。"""
    return z if s > 0 else ZO0 - z


def M(name, hex_, rough=.85, emit=0.0, flat=False):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    if not m.node_tree:
        m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    c = K.linear(hex_)
    b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value = c, rough
    if emit:
        b.inputs['Emission Color'].default_value, b.inputs['Emission Strength'].default_value = c, emit
    if flat:                                                                                # 平涂的烟：只有形状，没有明暗
        b.inputs['Base Color'].default_value = (0, 0, 0, 1)
        b.inputs['Emission Color'].default_value, b.inputs['Emission Strength'].default_value = c, 1.0
        b.inputs['Specular IOR Level'].default_value = 0
    return m


class Bulk:
    """一大堆方块、薄片合成一个网格：民居、窗、尸潮、废墟。"""
    def __init__(self):
        self.v, self.f = [], []

    def box(self, c, size, yaw=0.0, tops=None):
        x, y, z = (q / 2 for q in size)
        n, cs, sn = len(self.v), math.cos(yaw), math.sin(yaw)
        for j in (-1, 1):
            for a, (i, k) in enumerate(((-1, -1), (1, -1), (1, 1), (-1, 1))):
                yy = c[1] + j * y if (j < 0 or tops is None) else c[1] - y + tops[a]
                self.v.append((c[0] + i * x * cs - k * z * sn, yy, c[2] + i * x * sn + k * z * cs))
        self.f += [(n, n + 1, n + 2, n + 3), (n + 7, n + 6, n + 5, n + 4)] + [(n + a, n + 4 + a, n + 4 + (a + 1) % 4, n + (a + 1) % 4) for a in range(4)]

    def poly(self, pts):
        n = len(self.v)
        self.v += [tuple(p) for p in pts]
        self.f.append(tuple(range(n, n + len(pts))))

    def beam(self, a, b, r):
        """一根方杆，从 a 到 b，半粗 r。"""
        a, b = Vector(a), Vector(b)
        d = (b - a).normalized()
        u = d.cross(Vector((0, 1, 0)) if abs(d.y) < .9 else Vector((1, 0, 0))).normalized() * r
        w = d.cross(u).normalized() * r
        n = len(self.v)
        self.v += [tuple(p + i * u + j * w) for p in (a, b) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        self.f += [(n, n + 1, n + 2, n + 3), (n + 7, n + 6, n + 5, n + 4)] + [(n + i, n + 4 + i, n + 4 + (i + 1) % 4, n + (i + 1) % 4) for i in range(4)]

    def drum(self, c, r, h, n=10):
        b = len(self.v)
        self.v += [(c[0] + r * math.cos(i / n * math.tau), c[1] + y, c[2] + r * math.sin(i / n * math.tau)) for y in (0, h) for i in range(n)]
        self.f += [tuple(range(b + n, b + 2 * n)), tuple(range(b, b + n))] + [(b + i, b + (i + 1) % n, b + n + (i + 1) % n, b + n + i) for i in range(n)]

    def quad(self, pts):
        n = len(self.v)
        self.v += pts
        self.f.append((n, n + 1, n + 2, n + 3))

    def make(self, name, mat):
        if not self.v:
            return None
        me = bpy.data.meshes.new(name)
        me.from_pydata([K.P(p) for p in self.v], [], self.f)
        me.materials.append(mat)
        o = bpy.data.objects.new(name, me)
        stage.objects.link(o)
        return o


def setup():
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    p = bpy.context.preferences.addons['cycles'].preferences
    gpu, t = [], None
    for t in ('OPTIX', 'CUDA'):
        p.compute_device_type = t
        p.get_devices()
        gpu = [d for d in p.devices if d.type == t]
        if gpu:
            break
    if not gpu:
        raise SystemExit('没有找到能用的显卡，不用处理器硬算')
    for d in p.devices:
        d.use = d.type == t
    S.render.engine = 'CYCLES'
    c = S.cycles
    c.device, c.samples, c.adaptive_threshold, c.use_denoising, c.denoiser, c.denoising_use_gpu = 'GPU', job.get('samples', 64), .015, True, 'OPENIMAGEDENOISE', True
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.sample_clamp_indirect, c.time_limit = 5, 3, 2, 6, job.get('limit', 150)
    S.view_settings.view_transform, S.view_settings.look = 'Standard', 'None'               # kit.py 坑 7
    S.render.image_settings.file_format, S.render.image_settings.color_mode, S.render.image_settings.color_depth = 'PNG', 'RGBA', '16'


# ---------- 墙 ----------
def face(q, s, xa, xb, y0, y1, z0, z1, step, off, mid=True):
    """一段墙面：厚板，竖缝每 step 米一道，可加一道腰缝。返回能刷漆的面。"""
    cuts = [((x, y0, Z(s, z0)), (x, y1, Z(s, z1))) for x in range(int(xa // step * step) + off, int(xb), step) if xa + 2 < x < xb - 2]
    if mid:
        cuts.append(((xa - 1, (y0 + y1) / 2, Z(s, (z0 + z1) / 2)), (xb + 1, (y0 + y1) / 2, Z(s, (z0 + z1) / 2))))
    return q.plate([(xa, y0, Z(s, z0)), (xb, y0, Z(s, z0)), (xb, y1, Z(s, z1)), (xa, y1, Z(s, z1))], (0, -.3, -s * 1.0), 'wall', .1, cuts, .28, 'greyDark', .45)


def gate(q, s):
    """08 号闸门：从斜墙里顶出来的门斗（两根下宽上窄的门柱、一道厚门楣），深色门板陷在里面，大编号，一排琥珀灯，底边警示条。"""
    a, b = GATE
    c, front, back, top = (a + b) / 2, 3.2, -9.0, 17.5
    for sx in (-1, 1):                                                                      # 门柱：5 米厚，看得见板厚
        e, i = c + sx * 16, c + sx * 11
        q.wedge([(x, y, Z(s, z)) for y, o in ((0, e + sx * 3.5), (top, e)) for x in (o, i) for z in (front, back)], 'wall', .14, 'jamb')
    q.wedge([(x, y, Z(s, z)) for x in (a, b) for y in (13.5, top) for z in (front + .5, back)], 'wall', .14, 'lintel')
    zf = Z(s, 1.3)
    q.box((c, 6.75, Z(s, 1.0)), (22, 13.5, .6), 'greyDark', .05, name='door')
    for y in (4.5, 9.2):
        q.box((c, y, zf), (22, .22, .12), 'pitch', 0, name='rib')
    q.box((c, 6.75, zf), (.3, 13.5, .14), 'pitch', 0, name='seam')
    zf = Z(s, 1.3) + s * .02
    door = [K.Panel([Vector(p) for p in ((c - 11, 2.2, zf), (c + 11, 2.2, zf), (c + 11, 13.5, zf), (c - 11, 13.5, zf))], Vector((0, 0, s)))]
    q.number(door, '08', (c, 8.2, zf), (s, 0, 0), (0, 1, 0), 6.4, 'line')
    foot = [K.Panel([Vector(p) for p in ((c - 11, .3, zf), (c + 11, .3, zf), (c + 11, 1.9, zf), (c - 11, 1.9, zf))], Vector((0, 0, s)))]
    q.stripes(foot, (c - s * 13, .3, zf), (s, 0, 0), (0, 1, 0), 1.6, 1.1, 1.1, 13, 1.0, 'orange')      # 橙黑警示条只在会动的机械上（ART 5）
    lamps = Bulk()
    for x in (c - 8, c - 4, c, c + 4, c + 8):
        lamps.box((x, 14.9, Z(s, front + .55)), (2.3, .6, .2))
    lamps.make('gate-lamps', M('lampGate', '#ffa53e', .4, 1.35))
    lamp('AREA', 'gate-fill', '#ffa850', 9000 if s > 0 else 3000, (c, 13.2, Z(s, front + 1.2)), (c, 0, Z(s, front + 7)), 18)


def wall(q):
    q.part('wall')
    L = X1 - X0
    q.prism([(X0, 0, -.4), (X0, H1, ZI1 - .4), (X0, H1, ZO0 - ZI1 + .4), (X0, 0, ZO0 + .4)], (L, 0, 0), 'wall', .1, 'tier1')
    q.prism([(X0, H1, ZI2 - .4), (X0, H2, ZI3 - .4), (X0, H2, ZO0 - ZI3 + .4), (X0, H1, ZO0 - ZI2 + .4)], (L, 0, 0), 'wall', .1, 'tier2')
    q.box(((X0 + X1) / 2, H2 + .04, ZO0 / 2), (L, .1, TOP - 2.2), 'wallTop', 0, name='walk')
    for s in (1, -1):
        ps = face(q, s, X0, GATE[0] - 2, 0, H1, 0, ZI1, 16, 4) + face(q, s, GATE[1] + 2, X1, 0, H1, 0, ZI1, 16, 4)
        face(q, s, X0, X1, H1, H2, ZI2, ZI3, 16, 12, False)
        gate(q, s)
        for x in ((108, 236, 364, 492) if s > 0 else (124, 316, 508)):                         # 橙色双斜条：很宽，直接刷在墙面上（ART 5 第 2 条）
            q.stripes(ps, (x, 0, Z(s, 0)), (s, 0, 0), (0, H1, s * ZI1), 16.2, 4.8, 2.6, 2, .5, 'orange')
        for x in range(-188, X1, 64):                                                       # 扶壁：每 64 米一道，墙脚顶出 3.6 米，硬边的影子给墙面节奏
            if GATE[0] - 12 < x < GATE[1] + 12:
                continue
            q.wedge([(x + i * w, y, Z(s, z)) for y, w, zs in ((0, 3.6, (3.6, -1)), (H1, 2.6, (ZI1 + 1.3, ZI1 - 1))) for i in (-1, 1) for z in zs], 'wall', .12, 'rib')
        q.box(((X0 + X1) / 2, H2 + .75, Z(s, ZI3 - .6)), (L, 1.5, 1.2), 'wall', .08, name='parapet')      # 女儿墙 1.2 米厚
    top_kit(q)


def mast(x, z, h, k, name):
    """格构灯架：四根立柱往上收，斜撑，顶上一块琥珀方阵灯（朝墙内、略朝镜头）。k 是放大的倍数。"""
    g, f, m = Bulk(), Bulk(), Bulk()
    n = 4
    at = lambda i, a, b: Vector((x + a * k * (1.5 - .75 * i / n), H2 + 1.2 + h * i / n, z + b * k * (1.5 - .75 * i / n)))
    C = ((-1, -1), (1, -1), (1, 1), (-1, 1))
    f.box((x, H2 + .7, z), (4.4 * k, 1.4, 4.4 * k))
    for i in range(n):
        for c, d in zip(C, C[1:] + C[:1]):
            g.beam(at(i, *c), at(i + 1, *c), .13 * k)
            g.beam(at(i, *c), at(i + 1, *d), .08 * k)
            g.beam(at(i + 1, *c), at(i + 1, *d), .08 * k)
    y, yaw = H2 + 1.2 + h, math.radians(-38)
    t, u = Vector((math.cos(yaw), 0, math.sin(yaw))), Vector((-math.sin(yaw), 0, math.cos(yaw)))      # u 是灯面的横向，-t 朝镜头
    c = Vector((x, y + 1.7 * k, z))
    g.box(c, (.5 * k, 3.4 * k, 5.4 * k), yaw)
    for i in range(3):
        for j in range(5):
            p = c - t * .3 * k + u * (j - 2) * 1.02 * k + Vector((0, (i - 1) * 1.02 * k, 0))
            m.box(p, (.1, .82 * k, .82 * k), yaw)
    for b, nm, mat in ((g, name, q_mat('gun')), (f, name + '-foot', q_mat('greyDark')), (m, name + '-lamp', M('lampFlood', '#ffa53e', .4, 1.35))):
        b.make(nm, mat)


def gun_post(q, x, k, n):
    """炮位：米白的方座，深色的炮塔，长炮管斜指墙外。"""
    z = ZO0 / 2 - 1.0
    q.wedge([(x + i * w * k, y, z + j * w * k) for y, w in ((H2, 4.3), (H2 + 2.2, 3.6)) for i in (-1, 1) for j in (-1, 1)], 'wall', .1, f'gunpost{n}-mount')
    q.wedge([(x + i * w * k, H2 + 2.2 + y * k, z + j * d * k) for y, w, d in ((0, 2.0, 2.6), (1.0, 2.2, 2.6), (2.2, 1.3, 1.2)) for i in (-1, 1) for j in (-1, 1)], 'greyDark', .08, f'gunpost{n}-turret')
    a, d = Vector((x, H2 + 2.2 + 1.5 * k, z)), Vector((-.42, .3, -.84)).normalized()
    q.pipe([a, a + d * 5.2 * k], .48 * k, 'greyDark', 0, 10, f'gunpost{n}-sleeve')
    q.pipe([a + d * 4 * k, a + d * 10.5 * k], .27 * k, 'gun', 0, 10, f'gunpost{n}-barrel')
    q.pipe([a + d * 9.6 * k, a + d * 10.8 * k], .42 * k, 'greyDark', 0, 10, f'gunpost{n}-brake')


def soldier(b, x, z, y=H2 + .1):
    """墙顶的人：只给尺度，几块方料。"""
    b.box((x, y + .45, z), (.42, .9, .4))
    b.box((x, y + 1.2, z), (.62, .68, .46))
    b.box((x + .28, y + 1.25, z), (.3, .55, .44))
    b.box((x, y + 1.72, z), (.36, .36, .36))


def top_kit(q):
    """墙顶：观察塔、炮位、灯架、栏杆、机柜、人；前景墙面上一组粗管。"""
    zc = ZO0 / 2
    x = 150                                                                                 # 观察塔（下宽上窄的塔身，外挑的舱，一圈亮窗）；v1 在 122，挪远一点，手机竖图里躲开标题
    q.wedge([(x + i * w, y, zc + k * w) for y, w in ((H2, 5.6), (H2 + 9, 3.6)) for i in (-1, 1) for k in (-1, 1)], 'wall', .12, 'tower')
    q.wedge([(x + i * w, y, zc + k * w) for y, w in ((H2 + 9, 4.4), (H2 + 10.4, 6.2), (H2 + 13, 6.2), (H2 + 14, 5)) for i in (-1, 1) for k in (-1, 1)], 'wall', .1, 'cabin')
    win, fr = Bulk(), Bulk()
    for i in (-1, 1):
        for j in range(6):
            o = (j - 2.5) * 1.75
            win.box((x + i * 6.22, H2 + 11.7, zc + o), (.06, 1.3, 1.45))
            win.box((x + o, H2 + 11.7, zc + i * 6.22), (1.45, 1.3, .06))
        fr.box((x + i * 6.2, H2 + 11.7, zc), (.06, 1.7, 11))
        fr.box((x, H2 + 11.7, zc + i * 6.2), (11, 1.7, .06))
    win.make('tower-win', M('winTower', '#ffa53e', .4, 1.1))
    fr.make('tower-frame', q.mat('greyDark'))
    q.box((x, H2 + 15.1, zc), (4, 2.2, 4), 'wall', .08, name='roofbox')
    q.pipe([(x + 1.5, H2 + 16, zc), (x + 1.5, H2 + 27, zc)], .16, 'gun', 0, 8, 'mast')
    q.pipe([(x + .1, H2 + 22, zc), (x + 2.9, H2 + 22, zc)], .1, 'gun', 0, 8, 'mast')
    q.pipe([(x - 1.8, H2 + 16, zc + 1), (x - 1.8, H2 + 21.5, zc + 1)], .12, 'gun', 0, 8, 'mast')
    for n, (x, k) in enumerate(((40, 1.15), (212, 1.25), (330, 1.3), (470, 1.3))):
        gun_post(q, x, k, n)
    for n, (x, h, k) in enumerate(((112, 8.5, 1.0), (258, 9, 1.1), (372, 10, 1.25), (540, 11, 1.4))):
        mast(x, zc + 2.5, h, k, f'mast{n}')
    rail, kitb, men = Bulk(), Bulk(), Bulk()                                                # 栏杆：女儿墙上，两道横杆
    for zz in (ZI3 - .6, ZO0 - ZI3 + .6):
        for x in range(-20, 420, 4):
            rail.box((x, H2 + 2.1, zz), (.13, 1.25, .13))
        for y in (H2 + 2.15, H2 + 2.72):
            rail.box((200, y, zz), (440, .13, .13))
    rail.make('rail', q.mat('gun'))
    for x, z, a, b, c in ((76, zc + 1, 4, 2.4, 3), (83, zc + 2, 2.6, 1.6, 2.4), (128, zc + 2.6, 3, 2, 2.4), (176, zc + 1, 5, 2.6, 3), (184, zc + 2.4, 3, 1.8, 2.6), (236, zc + 1, 5, 2.8, 3), (292, zc, 5, 3, 3.4), (405, zc, 7, 4, 4)):
        kitb.box((x, H2 + b / 2, z), (a, b, c))
    kitb.make('top-boxes', q.mat('wall'))
    for x, z in ((88, ZI3 - 2.4), (90.5, ZI3 - 2.2), (100, ZI3 - 2.6), (134, ZI3 - 2.4), (168, ZI3 - 2.2), (171, ZI3 - 2.4), (197, ZI3 - 2.4)):
        soldier(men, x, z, H2 + .9)
    men.make('men', M('men', '#4a4d38'))
    for i in range(3):                                                                      # 粗管：从下层墙面里出来，贴着墙到墙脚，拐进地面的阀箱；卡箍是橙的
        x = 55.6 + i * 1.75
        q.pipe([(x + 1.6, 10.6, -10.6 * TH1 - 1), (x + 1.6, 10.6, 1.1 - 10.6 * TH1), (x, 1.2, 1.1 - .36 * 1.2), (x, 1.2, 4.2)], .62, 'gun', 1.3, 14, 'duct')
    for y in (7.8, 4.0):
        z = -y * TH1 + 1.0
        q.box((57.35 + 1.6 * (y - 1.2) / 9.4, y, z), (6.0, 1.1, 1.7), 'orange', .06, 0, math.atan(TH1) * -1, 'clamp')
    q.box((57.35, 1.1, 4.6), (6.6, 2.2, 2.2), 'greyDark', .08, name='valve')
    for x in (84, 164, 228, 292, 356, 420):                                             # 上层墙面的百叶
        y = H2 - 1.6
        q.grille((x, y, ZI2 - (y - H1) * TH2 + .03), (1, 0, 0), (0, -1, TH2), (6.5, 1.7), (0, TH2, 1), 5, 'greyDark')


def q_mat(name):
    return q.mat(name)


def lamp(kind, name, col, power, loc, at, size=1.0, blend=.5):
    d = bpy.data.lights.new(name, kind)
    d.color, d.energy = K.linear(col)[:3], power * job.get('lampk', .6)                     # 琥珀灯：第一版的一半（ART-680）
    if kind == 'AREA':
        d.size = size
    elif kind == 'SPOT':
        d.spot_size, d.spot_blend, d.shadow_soft_size = math.radians(size), blend, .05
    elif kind == 'POINT':
        d.shadow_soft_size = size
    o = bpy.data.objects.new(name, d)
    o.location = K.P(loc)
    stage.objects.link(o)
    o.rotation_euler = (K.P(at) - o.location).to_track_quat('-Z', 'Y').to_euler()
    LAMPS.append(o)
    return o


# ---------- 墙内：路、高架、民居 ----------
def hw(x):
    """高架的中线：远处贴着墙内侧走，到近处一个弯，从画面右边出去（ART-682：弯要露在画面里）。"""
    return 37 + max(0, 128 - x) ** 2 / 165 + max(0, x - 440) * .25


def inside(q):
    q.part('city')
    g = Bulk()
    g.quad([(-3000, -.02, .5), (6000, -.02, .5), (6000, -.02, 3000), (-3000, -.02, 3000)])
    g.make('city-ground', M('cityGround', '#4b4d57'))
    r = Bulk()
    r.quad([(X0, .03, 3.2), (X1, .03, 3.2), (X1, .03, 22), (X0, .03, 22)])
    r.quad([(APRON[0], .03, 22), (APRON[1], .03, 22), (APRON[1], .03, 41), (APRON[0], .03, 41)])
    r.make('road', q.mat('road'))
    ln, kerb = Bulk(), Bulk()
    for x in range(X0, X1, 14):
        for z in (7.9, 12.6, 17.3):
            ln.box((x, .05, z), (6, .04, .34))
    ln.box(((X0 + X1) / 2, .05, 3.9), (X1 - X0, .04, .3))
    ln.make('lines', q.mat('line'))
    kerb.box(((X0 + X1) / 2, .2, 23.2), (X1 - X0, .4, 2.4))
    kerb.make('kerb', M('kerb', '#7d7c80'))
    # 路灯：一排琥珀，近处几盏真的照地
    poles, heads = Bulk(), Bulk()
    for i, x in enumerate(range(-150, X1, 30)):
        poles.box((x, 4.5, 22.8), (.28, 9, .28))
        poles.box((x, 8.9, 21.6), (.2, .2, 2.6))
        heads.box((x, 8.75, 20.6), (.5, .16, 1.3))
        if -100 < x < 200:
            lamp('SPOT', 'street', '#ffb866', 7000, (x, 8.6, 20.6), (x, 0, 19), 130, .6)
    # 高架：弯的，亮着灯，军车排队（ART 5 第 6 条）
    deck, top, pier, trucks, lights = Bulk(), Bulk(), Bulk(), Bulk(), Bulk()
    DK = 22.2                                                                               # 高架桥面高：比民居高一头
    prof = [(-6.6, DK + 1.1), (-6.1, DK + 1.1), (-6.1, DK), (6.1, DK), (6.1, DK + 1.1), (6.6, DK + 1.1), (6.6, DK - 1.6), (-6.6, DK - 1.6)]
    xs = list(range(X0 - 40, X1 + 200, 8))
    for n, x in enumerate(xs):
        t = Vector((8, 0, hw(x + 4) - hw(x - 4))).normalized()
        nr = Vector((-t.z, 0, t.x))
        c = Vector((x, 0, hw(x)))
        for u, y in prof:
            deck.v.append(tuple(c + nr * u + Vector((0, y, 0))))
        for u in (-5.9, 5.9):
            top.v.append(tuple(c + nr * u + Vector((0, DK + .04, 0))))
        if n:
            b = (n - 1) * 8
            deck.f += [(b + i, b + (i + 1) % 8, b + 8 + (i + 1) % 8, b + 8 + i) for i in range(8)]
            top.f.append((2 * n - 2, 2 * n - 1, 2 * n + 1, 2 * n))
        if n % 4 == 0:
            pier.box((c.x, (DK - 1.6) / 2, c.z), (2.6, DK - 1.6, 3.4), math.atan2(t.z, t.x))
        if n % 3 == 0 and x > 80:
            sd = 1 if n % 6 else -1
            p = c + nr * (sd * 6.3)
            poles.box((p.x, DK + 4.4, p.z), (.22, 6.6, .22))
            heads.box((p.x - nr.x * sd * 1.2, DK + 7.6, p.z - nr.z * sd * 1.2), (.5, .16, 1.2), math.atan2(t.z, t.x))
        if n % 5 == 2 and 125 < x < 520:
            p = c + nr * 2.9
            yaw = -math.atan2(t.z, t.x)
            trucks.box((p.x + t.x * 1.1, DK + 1.75, p.z + t.z * 1.1), (5.0, 3.0, 2.7), -yaw)
            trucks.box((p.x - t.x * 2.6, DK + 1.25, p.z - t.z * 2.6), (2.0, 2.0, 2.4), -yaw)
            lights.box((p.x - t.x * 3.65, DK + .8, p.z - t.z * 3.65), (.1, .3, 2.0), -yaw)
    deck.make('deck', q.mat('wallSun'))
    top.make('deck-road', q.mat('road'))
    pier.make('piers', q.mat('wallSun'))
    trucks.make('trucks', q.mat('green'))
    lights.make('truck-lights', M('lampTruck', '#ffe2b0', .4, 1.5))
    poles.make('poles', M('lampPole', '#4c4f58'))
    heads.make('lamp-heads', M('lampStreet', '#ffa53e', .4, 1.35))
    houses(q)
    street(q)
    skyline(q)
    convoy(q)


def houses(q):
    """民居：2 到 6 层混排，浅灰的墙，阳台横带，屋顶水箱、空调机、楼梯间；两层的一部分是坡屋顶。亮窗三到四成（ART-683）。"""
    walls = [Bulk() for _ in range(3)]
    flat, pitch, tank, ac, w1, w2, dark, rail, wash1, wash2 = (Bulk() for _ in range(10))
    H = random.Random(683)
    for gx in range(-230, 760, 15):
        for gz in range(29, 330, 15):
            if H.random() < .07 or abs(gz - hw(gx)) < 13 or (gz < 42 and APRON[0] < gx < APRON[1]):      # 高架底下不盖房
                continue
            near = gx < 330 and gz < 130
            w, d = H.uniform(9, 12.8), H.uniform(9, 12.8)
            fl = H.choice((2, 2, 3, 3, 4)) if gz < 60 else H.choice((2, 3, 3, 4, 4, 5, 6))
            if gx < 45 and gz < 80:                                                         # 镜头脚下的几栋压低，不挡后面
                fl = min(fl, 3)
            h, cx, cz = fl * 3.0 + .6, gx + H.uniform(-.9, .9), gz + H.uniform(-.9, .9)
            b = H.choice(walls)
            b.box((cx, h / 2, cz), (w, h, d))
            if fl == 2 and H.random() < .7:                                                 # 坡屋顶
                e, r = .7, 2.4
                a = [(cx - w / 2 - e, h - .1, cz - d / 2 - e), (cx + w / 2 + e, h - .1, cz - d / 2 - e), (cx + w / 2 + e, h - .1, cz + d / 2 + e), (cx - w / 2 - e, h - .1, cz + d / 2 + e)]
                p0, p1 = (cx - w / 2 - e, h + r, cz), (cx + w / 2 + e, h + r, cz)
                for f in ((a[0], a[1], p1, p0), (a[3], p0, p1, a[2]), (a[0], p0, a[3]), (a[1], a[2], p1), (a[3], a[2], a[1], a[0])):
                    pitch.poly(f)
            else:
                flat.quad([(cx - w / 2, h + .03, cz - d / 2), (cx - w / 2, h + .03, cz + d / 2), (cx + w / 2, h + .03, cz + d / 2), (cx + w / 2, h + .03, cz - d / 2)])
                for i in (-1, 1):                                                           # 女儿墙
                    b.box((cx + i * (w / 2 - .12), h + .35, cz), (.24, .7, d))
                    b.box((cx, h + .35, cz + i * (d / 2 - .12)), (w, .7, .24))
                tank.box((cx + w * .22, h + 1.4, cz - d * .2), (3.2, 2.8, 3.4))                 # 楼梯间
                if H.random() < .6:
                    c = (cx - w * .24, h + 1.0, cz - d * .22)
                    tank.drum(c, 1.05, 1.9)
                    ac.box((c[0], h + .5, c[2]), (1.5, 1.0, 1.5))
                for k in range(H.choice((1, 2, 3))):
                    ac.box((cx - w * .3 + k * 1.7, h + .55, cz + d * .27), (1.2, 1.1, .8))
            side = H.random() < .75                                                          # 阳台在朝镜头的 -x 面，还是朝南的 +z 面
            for f in range(fl):
                y = f * 3.0 + 1.95
                if near and f and H.random() < .93:
                    if side:
                        b.box((cx - w / 2 - .6, y - 1.35, cz), (1.2, .22, d * .92))
                        rail.box((cx - w / 2 - 1.15, y - .8, cz), (.12, .95, d * .92))
                    else:
                        b.box((cx, y - 1.35, cz + d / 2 + .6), (w * .92, .22, 1.2))
                        rail.box((cx, y - .8, cz + d / 2 + 1.15), (w * .92, .95, .12))
                    if H.random() < .5:                                                     # 晾着的衣服
                        for k in range(H.choice((2, 3))):
                            o = (k - 1) * 1.1 + H.uniform(-1.5, 1.5)
                            (wash1 if k % 2 else wash2).box((cx - w / 2 - 1.0, y + .35, cz + o) if side else (cx + o, y + .35, cz + d / 2 + 1.0), (.06, 1.1, .8) if side else (.8, 1.1, .06))
                for ax, L in ((0, d), (1, w)):
                    n = int((L - 1.2) // 2.9)
                    for k in range(n):
                        o = (k - (n - 1) / 2) * 2.9
                        u = H.random()
                        t = (w1 if u < .2 else w2) if u < .35 else dark
                        c = (cx - w / 2 - .03, y, cz + o) if ax == 0 else (cx + o, y, cz + d / 2 + .03)
                        t.box(c, (.06, 1.45, 1.9) if ax == 0 else (1.9, 1.45, .06))
    for b, nm, c in ((walls[0], 'houses-a', '#d6d1c8'), (walls[1], 'houses-b', '#e2dcd1'), (walls[2], 'houses-c', '#c0bfc2'), (flat, 'roofs', '#696b74'), (pitch, 'roofs-pitched', '#4a4f5c'),
                     (tank, 'tanks', '#a3a19c'), (ac, 'ac', '#8b8d92'), (rail, 'balcony', '#b0aca4'), (wash1, 'wash-a', '#cfcabe'), (wash2, 'wash-b', '#7e90a6')):
        b.make(nm, M(nm, c))
    w1.make('win-a', M('winA', '#ffae4c', .4, 1.0))
    w2.make('win-b', M('winB', '#ffc67e', .4, 1.0))
    dark.make('win-dark', M('winDark', '#2b303c', .35))


def street(q):
    """沿路一排电线杆带线，几丛树（ART-683）。"""
    pole, wire = Bulk(), Bulk()
    z, Y = 25.4, 11.0
    xs = list(range(75, 500, 30))
    for i, x in enumerate(xs):
        pole.box((x, Y / 2, z), (.36, Y, .36))
        pole.box((x, Y - .7, z), (.2, .2, 3.4))
        pole.box((x, Y - 1.8, z), (.2, .2, 2.6))
        if i % 2:
            pole.drum((x + .55, Y - 4.4, z), .45, 1.3, 8)
        if i:
            for dy, dz in ((-.6, -1.6), (-.6, 0), (-.6, 1.6), (-1.7, -1.2), (-1.7, 1.2)):
                pt = [Vector((x - 30 + 30 * t / 6, Y + dy - 4 * .9 * (t / 6) * (1 - t / 6), z + dz)) for t in range(7)]
                for a, b in zip(pt, pt[1:]):
                    wire.beam(a, b, .045)
    pole.make('wire-poles', M('wirePole', '#6d6c70'))
    wire.make('wires', M('wire', '#1d2027'))
    T = random.Random(5)
    for n, mat in enumerate((M('leafA', '#55623f'), M('leafB', '#414f38'))):
        bm = bmesh.new()
        for cx, cz, cnt, rr in ((38, 34, 5, 2.6), (72, 31, 6, 2.6), (104, 32, 6, 2.8), (150, 27.5, 5, 2.2), (196, 28, 6, 2.4), (262, 28, 6, 2.6), (24, 58, 5, 2.8), (92, 70, 5, 2.8), (340, 28, 7, 2.8)):
            for k in range(cnt):
                r = rr * T.uniform(.7, 1.15)
                c = Vector((cx + (k - cnt / 2) * 2.6 + T.uniform(-1, 1), r * .9 + T.uniform(.6, 2.2), cz + T.uniform(-2.2, 2.2)))
                if k % 2 != n:
                    continue
                m = bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1)
                for v in m['verts']:
                    v.co = K.P(Vector((v.co.x * r, v.co.z * r * .95, v.co.y * r)) * T.uniform(.88, 1.1) + c)
        me = bpy.data.meshes.new('trees')
        bm.to_mesh(me)
        bm.free()
        me.materials.append(mat)
        stage.objects.link(bpy.data.objects.new('trees', me))


def skyline(q):
    """墙的尽头往外拐，围住一片远处的高楼和一座红白格构塔（ART-682 b）。"""
    w, st = Bulk(), Bulk()
    prof = [(-15, 0), (-9, H1), (-7, H1), (-5.4, H2 + 1.5), (5.4, H2 + 1.5), (7, H1), (9, H1), (15, 0)]
    for (a, b), (c, d) in zip(RING, RING[1:]):
        A, B = Vector((a, 0, b)), Vector((c, 0, d))
        t = (B - A).normalized()
        nr = Vector((-t.z, 0, t.x))
        n = len(w.v)
        w.v += [tuple(p + nr * u + Vector((0, y, 0))) for p in (A, B) for u, y in prof]
        w.f += [(n + i, n + i + 1, n + 8 + i + 1, n + 8 + i) for i in range(7)]
        for i in range(int((B - A).length // 70)):                                          # 扶壁，和墩子上的亮灯
            p = A + t * (i * 70 + 20)
            w.box((p.x, 10, p.z), (9, 20, 32), yaw_of(t))
            if i % 2:
                w.box((p.x, H2 + 5, p.z), (8, 9, 8), yaw_of(t))
                st.box((p.x, H2 + 10.4, p.z), (6, 1.8, 6), yaw_of(t))
    w.make('ring', q.mat('wall'))
    st.make('ring-lamps', M('winTower', '#ffa53e', .4, 1.1))
    T = random.Random(82)
    a, b, win, roof = Bulk(), Bulk(), Bulk(), Bulk()
    for _ in range(230):
        x = T.uniform(690, 1900)
        z = T.uniform(ringz(x) + 34, 40)
        fl = T.choice((8, 9, 10, 11, 12, 13, 14, 16, 20)) if x > 820 else T.choice((4, 5, 6, 8, 9))
        if abs(math.degrees(math.atan2(z - 70, x + 50)) + 9.1) < 1.5:                       # 塔前面让开
            fl = min(fl, 6)
        ww, d, h = T.uniform(14, 26), T.uniform(14, 26), fl * 3.3
        T.choice((a, b)).box((x, h / 2, z), (ww, h, d))
        roof.box((x + 2, h + 1.6, z), (ww * .4, 3.2, d * .4))
        for f in range(1, fl):
            for k in range(int(d // 4)):
                if T.random() < .16:
                    win.box((x - ww / 2 - .1, f * 3.3 + 1, z - d / 2 + 2 + k * 4), (.1, 1.9, 2.4))
    a.make('far-a', M('farA', '#8f8f97'))
    b.make('far-b', M('farB', '#72747f'))
    roof.make('far-roof', M('farRoof', '#5e606b'))
    win.make('far-win', M('winA', '#ffae4c', .4, 1.0))
    X, Zt, HT = job.get('tower', (1500, -178, 99))                                         # 塔：四条腿往上收成一根杆，红白相间的漆，不发光
    red, wht = Bulk(), Bulk()
    lv = [(0, 15), (.13, 11), (.26, 7.8), (.39, 5.3), (.52, 3.7), (.65, 2.7), (.78, 2.0)]
    C = ((-1, -1), (1, -1), (1, 1), (-1, 1))
    for i, ((t0, r0), (t1, r1)) in enumerate(zip(lv, lv[1:])):
        m = wht if i % 2 else red
        for c, d in zip(C, C[1:] + C[:1]):
            p = lambda c, t, r: Vector((X + c[0] * r, HT * t, Zt + c[1] * r))
            m.beam(p(c, t0, r0), p(c, t1, r1), 1.45)
            m.beam(p(c, t0, r0), p(d, t1, r1), .6)
            m.beam(p(c, t1, r1), p(d, t1, r1), .7)
    wht.box((X, HT * .53, Zt), (13, 5, 13))
    wht.box((X, HT * .79, Zt), (7, 4, 7))
    red.beam((X, HT * .79, Zt), (X, HT * .9, Zt), 1.0)
    wht.beam((X, HT * .9, Zt), (X, HT, Zt), .8)
    red.make('tower-red', M('towerRed', '#d9431f'))
    wht.make('tower-white', M('towerWhite', '#efeadf'))


def convoy(q):
    """车队：坦克是 anvil.py 的实例，卡车是几块方料；间距不等，都迎着镜头开（ART-685）。"""
    for x, z in job.get('tanks', [(54, 14.8), (104, 15.4), (176, 14.4)]):
        e = bpy.data.objects.new('tank', None)
        e.instance_type, e.instance_collection = 'COLLECTION', kit.col
        e.location = K.P((x, 0, z))
        e.rotation_euler = (0, 0, math.radians(-90))
        stage.objects.link(e)
    g, k, gl, li = Bulk(), Bulk(), Bulk(), Bulk()
    for x, z in job.get('lorries', [(80, 9.6), (133, 9.9), (225, 10.0)]):
        g.box((x + 2.6, 2.75, z), (5.6, 2.9, 2.9))                                          # 篷车厢
        g.box((x - 1.9, 2.0, z), (2.2, 2.0, 2.7))                                           # 车头
        g.box((x - 3.2, 1.45, z), (.8, .9, 2.6))
        gl.box((x - 3.02, 2.45, z), (.08, .75, 2.2))
        k.box((x + 1.2, .95, z), (8.6, .5, 2.2))
        for dx in (-2.2, 2.4, 4.0):
            for dz in (-1.2, 1.2):
                k.box((x + dx, .6, z + dz), (1.15, 1.15, .5))
        for dz in (-.95, .95):
            li.box((x - 3.63, 1.4, z + dz), (.06, .34, .5))
    g.make('lorry', q.mat('green'))
    k.make('lorry-gear', M('lorryGear', '#22252b'))
    gl.make('lorry-glass', M('winDark', '#2b303c', .35))
    li.make('lorry-lamps', M('lampTruck', '#ffe2b0', .4, 1.5))


# ---------- 墙外：焦土、废墟、尸潮、烟、方碑 ----------
def outside(q):
    g = Bulk()
    g.quad([(-3000, -.02, .5), (6000, -.02, .5), (6000, -.02, -6000), (-3000, -.02, -6000)])
    g.make('ash', M('ash', job.get('ash', '#5a565c'), .95))
    ruin = Bulk()
    for _ in range(360):
        x, z = R.uniform(-260, 900), ZO0 - 30 - R.uniform(0, 1) ** 1.4 * 560
        w, d, h = R.uniform(6, 17), R.uniform(6, 17), R.uniform(3, 17)
        if any((x - f[0]) ** 2 + (z - f[1]) ** 2 < 900 or ((x - f[0] * .88) ** 2 + (z - f[1] * .88) ** 2 < 900) for f in FIRES):      # 火点前面让开
            continue
        if z > ringz(x) - 40 or (z > ZO0 - 130 and R.random() < .75):                       # 城里没有废墟；墙外近处清空过，让尸潮露出来
            continue
        ruin.box((x, h / 2, z), (w, h, d), R.uniform(-.3, .3), [h * R.uniform(.25, 1) for _ in range(4)])
        if R.random() < .4:                                                                 # 一截残墙
            ruin.box((x + w * .8, h * .3, z + R.uniform(-3, 3)), (R.uniform(3, 8), h * .6, .8), R.uniform(-.5, .5), [h * R.uniform(.1, .6) for _ in range(4)])
    for _ in range(520):                                                                    # 更远的废城：一层矮矮的剪影，接到天边
        x, z = R.uniform(-300, 2600), ZO0 - R.uniform(620, 2700)
        if z > ringz(x) - 60:
            continue
        w, h = R.uniform(14, 46), R.uniform(5, 34) * R.uniform(.5, 1)
        ruin.box((x, h / 2, z), (w, h, w), R.uniform(-.6, .6), [h * R.uniform(.35, 1) for _ in range(4)])
    ruin.make('ruins', M('ruin', '#35363f', .95))
    horde = Bulk()
    for i in range(job.get('horde', 72000)):                                                # 近黑的剪影，可怕在数量（ART 9）
        if i % 3 == 0:
            x, z = R.gauss((GATE[0] + GATE[1]) / 2, 55), ZO0 - 2.5 - R.expovariate(1 / 26)
        else:
            x, z = R.uniform(-160, 700), ZO0 - 2.5 - R.expovariate(1 / 105)
            if z > ringz(x) - 20:
                continue
            z = z - 6 * math.sin(x * .09 + z * .05)                                         # 挤成一股一股的，中间露出浅的地面
            if math.sin(x * .045 + z * .11) + math.sin(z * .06 - x * .02) > .75 and R.random() < .85:
                continue
        h = R.uniform(1.55, 1.9)
        horde.box((x, h / 2, z), (.7, h, .5), R.uniform(0, 3))
    horde.make('horde', M('horde', '#141216', .95))
    # 火点和烟：火是几片尖的平面（橙和浅橙，不用发亮的红）；烟是被风吹斜的带子，硬边平涂，两层深浅，越往上越宽、越淡，末端收尖
    F = random.Random(685)
    f1, f2 = Bulk(), Bulk()
    for fi, (x, z, hh, r0) in enumerate(FIRES):
        to = Vector((-40 - x, 0, 70 - z)).normalized()                                      # 一律正对镜头这一带
        rt = Vector((to.z, 0, -to.x))                                                       # 画面里的右
        c = Vector((x, 0, z)) + to * 14
        for k in range(7):
            o, a, b = (k - 3) * r0 * .55 + F.uniform(-.6, .6), r0 * F.uniform(.4, .7), r0 * F.uniform(.7, 1.7) * (1.25 - abs(k - 3) * .22)
            for bk, sc, y0 in ((f1, 1, 0), (f2, .52, .05)):
                bk.poly([c + to * (.4 if sc < 1 else 0) + rt * (o - a * sc) + Vector((0, y0, 0)), c + to * (.4 if sc < 1 else 0) + rt * (o + a * sc) + Vector((0, y0, 0)), c + to * (.4 if sc < 1 else 0) + rt * (o + a * .5 * sc) + Vector((0, b * .6 * sc, 0)), c + to * (.4 if sc < 1 else 0) + rt * (o + a * .25) + Vector((0, b * sc, 0)), c + to * (.4 if sc < 1 else 0) + rt * (o - a * .7 * sc) + Vector((0, b * .5 * sc, 0))])
        if not hh:
            continue
        for ly, (mat, wide, off, ln) in enumerate(((M('smokeB', '#3f404d', flat=True), 1.0, 0, 1.0), (M('smokeA', '#2f303b', flat=True), .62, -.30, .8))):
            b, N = Bulk(), 90
            ph = [F.uniform(0, 6) for _ in range(6)]
            path = lambda t: Vector((x, 0, z)) + to * (3 * ly) + rt * (hh * 1.75 * t ** 1.25) + Vector((0, 1 + hh * t ** .82 * (1 - .12 * t), 0))
            up, lo = [], []
            for i in range(N + 1):
                t = i / N * ln
                d = (path(min(1, t + .02)) - path(max(0, t - .02))).normalized()
                nr = Vector((0, 1, 0)) * abs(d.dot(rt)) - rt * d.y
                wd = r0 * wide * (.7 + 4.4 * t ** .8) * (1 if t < ln * (.42 + .12 * fi) else max(.0, (ln - t) / (ln * (.58 - .12 * fi))) ** .9)
                lump = lambda q0, q1: 1 + .62 * abs(math.sin(t * 17 + q0 + 1.1 * math.sin(t * 6 + q1))) + .2 * abs(math.sin(t * 37 + q1))
                m = path(t) + nr * (off * wd)
                up.append(m + nr * wd * lump(ph[0], ph[1]))
                lo.append(m - nr * wd * .8 * lump(ph[2], ph[3]))
            for i in range(N):
                b.poly([lo[i], lo[i + 1], up[i + 1], up[i]])
            if not ly:                                                                      # 尾巴外面扯散的两三缕
                for t, dy, L, th in ((.86, 9, 20, 2.6), (1.02, 2, 26, 2.2), (.74, -12, 15, 2.0))[fi:]:
                    m = path(t) + Vector((0, dy, 0))
                    dd = (rt + Vector((0, .3, 0))).normalized()
                    b.poly([m - dd * L, m - dd * L * .2 - Vector((0, th * .8, 0)), m + dd * L, m + dd * L * .1 + Vector((0, th, 0))])
            o = b.make('smoke', mat)
            o.visible_shadow = False
    f1.make('fire', M('fire', '#ef8a34', .4, 1.0))
    f2.make('fire-core', M('fireCore', '#ffc46a', .4, 1.0))
    # 方碑：黑，略微上收，顶端斜切，只有上段一道竖直的红光；落地（ART 6）
    mx, mz, mh, mw = job.get('stele', (624, -447, 170, 8))
    to = Vector((-70 - mx, 0, 10 - mz)).normalized()                                        # 带红光的那一面朝着镜头这一带
    sd = Vector((-to.z, 0, to.x))
    c = Vector((mx, 0, mz))
    pts = []
    for y, w, cut in ((0, mw, 0), (mh, mw * .8, mw * 1.5)):
        for a, b in ((1, 1), (1, -1), (-1, -1), (-1, 1)):
            pts.append(tuple(c + to * a * w + sd * b * w + Vector((0, y - (cut if b > 0 else 0), 0))))
    m = Bulk()
    m.v = pts
    m.f = [(0, 1, 2, 3), (7, 6, 5, 4)] + [(a, 4 + a, 4 + (a + 1) % 4, (a + 1) % 4) for a in range(4)]
    m.make('stele', M('stele', '#0b0c11', .55))
    red = Bulk()
    y0, y1 = mh * .52, mh * .86
    f = lambda y: c + to * (mw * (1 - .2 * y / mh) + .15) + Vector((0, y, 0))
    rw = job.get('redw', .75)
    red.quad([tuple(f(y0) - sd * rw), tuple(f(y0) + sd * rw), tuple(f(y1) + sd * rw), tuple(f(y1) - sd * rw)])
    red.make('stele-red', M('logosRed', '#e54030', .4, 0 if GREY else job.get('redpow', 1.0)))      # 不能太亮：Standard 逐通道截断，到 28 时线芯被冲成粉白，2.2 时偏粉；1.0 时就是表里的红。光晕在 shoot() 里后加


def sky_pt(az, el, d=9500):
    """天上的一点：方位、仰角（度），从镜头那一带看过去。"""
    a = math.radians(az)
    return (-40 + math.cos(a) * d, 38 + math.tan(math.radians(el)) * d, 72 + math.sin(a) * d)


def horizon():
    """天边：贴着地平线的一条窄橙光，尖头，被四条横云切断；光里一座平顶雪山，前面一道低低的远山（ART-681、682 a）。都是画在天上的平面，只给镜头看，不照东西。"""
    T, h = random.Random(681), Bulk
    ob = []
    hw_, top = job.get('bandw', 7.6), job.get('bandh', 1.08)
    tones = ['#f0a060', '#e2965f', '#c98564', '#a87066', '#7a5a6a']
    n = 44
    jag = [[T.uniform(-1, 1) for _ in range(n + 1)] for _ in range(6)]
    prof = lambda u: max(0, 1 - abs(u) ** 1.7)
    for r, tone in enumerate(tones):
        b = h()
        lev = lambda k, i: (-.35 if k == 0 else top * (0, .34, .56, .74, .88, 1)[k] * prof((i / n * 2 - 1) * (1 + .10 * (5 - k) - .15)) * (1 + .10 * jag[k][i]))
        for i in range(n):
            a0, a1 = BAND + (i / n * 2 - 1) * hw_ * 1.12, BAND + ((i + 1) / n * 2 - 1) * hw_ * 1.12
            q4 = [lev(r, i), lev(r, i + 1), lev(r + 1, i + 1), lev(r + 1, i)]
            if q4[2] - q4[1] < .004 and q4[3] - q4[0] < .004:
                continue
            b.poly([sky_pt(a0, q4[0]), sky_pt(a1, q4[1]), sky_pt(a1, q4[2]), sky_pt(a0, q4[3])])
        ob.append(b.make('glow', M('glow%d' % r, tone, flat=True)))
    for tone, bars in (('#5b5367', ((-4.4, .33, 3.4, .06), (3.6, .45, 4.2, .07))), ('#4d4d62', ((-.6, .70, 5.0, .08), (6.4, .26, 2.6, .05)))):      # 横云：两头尖的长条
        b = h()
        for c, e, w, th in bars:
            m = 14
            up = [(c + (i / m * 2 - 1) * w, e + th * (1 - abs(i / m * 2 - 1) ** 1.5) * T.uniform(.55, 1.2)) for i in range(m + 1)]
            lo = [(c + (i / m * 2 - 1) * w, e - th * .55 * (1 - abs(i / m * 2 - 1) ** 1.5) * T.uniform(.4, 1.1)) for i in range(m + 1)]
            for i in range(m):
                b.poly([sky_pt(BAND + p[0], p[1], 9460) for p in (lo[i], lo[i + 1], up[i + 1], up[i])])
        ob.append(b.make('bars', M('bar' + tone[1:], tone, flat=True)))
    c, w, t = BAND + job.get('fuji', -.6), job.get('fujiw', 1.75), job.get('fujih', .80)      # 雪山：半宽、高（度）
    side = lambda k: (.115 + .885 * (1 - k) ** 1.55) * w                                     # 坡脚缓、山肩陡
    lit, shd, snow, snow2 = h(), h(), h(), h()
    ks = [i / 10 for i in range(11)]
    for a, b in zip(ks, ks[1:]):
        for bk, s0, s1 in ((lit, -1, -.12), (shd, -.12, 1)):
            bk.poly([sky_pt(c + s0 * side(a), a * t, 9400), sky_pt(c + s1 * side(a), a * t, 9400), sky_pt(c + s1 * side(b), b * t, 9400), sky_pt(c + s0 * side(b), b * t, 9400)])
    zig = [(-1, .62), (-.72, .74), (-.5, .58), (-.28, .72), (-.12, .6), (.1, .72), (.34, .56), (.58, .72), (.8, .6), (1, .66)]      # 雪线是锯齿
    for (a, ka), (b, kb) in zip(zig, zig[1:]):
        (snow if b <= -.12 else snow2).poly([sky_pt(c + a * side(ka), ka * t, 9380), sky_pt(c + b * side(kb), kb * t, 9380), sky_pt(c + b * side(1), t, 9380), sky_pt(c + a * side(1), t, 9380)])
    for b, nm, col in ((lit, 'fujiA', '#6a5b72'), (shd, 'fujiB', '#57506a'), (snow, 'snowA', '#e6d3cc'), (snow2, 'snowB', '#b3a7b6')):
        ob.append(b.make(nm, M(nm, col, flat=True)))
    for d, base, amp, col in ((9340, .07, .08, '#5b566b'), (9300, .0, .06, '#4f4e62')):     # 远山：两层
        b, a, y = h(), -85.0, base
        while a < 25:
            a1, y1 = a + T.uniform(.7, 1.9), max(.0, base + T.uniform(-1, 1) * amp)
            b.poly([sky_pt(a, -.6, d), sky_pt(a1, -.6, d), sky_pt(a1, y1, d), sky_pt(a, y, d)])
            a, y = a1, y1
        ob.append(b.make('ridge', M('ridge' + col[1:], col, flat=True)))
    SKYOBJ.extend(ob)
    for o in ob:
        o.visible_diffuse = o.visible_glossy = o.visible_shadow = False


def world():
    """阴天的黄昏：镜头看到的是三档平涂、硬边、斜着铺开的云；照东西的是一片均匀的冷灰天光（两样分开，云多暗都不影响墙的亮度）。"""
    w = bpy.data.worlds.new('dusk')
    if not w.node_tree:
        w.use_nodes = True
    S.world = w
    nt = w.node_tree
    N, L = nt.nodes.new, nt.links.new
    bg = next(n for n in nt.nodes if n.type == 'BACKGROUND')

    def op(kind, a, b=0.0, clamp=False):
        n = N('ShaderNodeMath')
        n.operation, n.use_clamp = kind, clamp
        for i, v in enumerate((a, b)):
            if isinstance(v, (int, float)):
                n.inputs[i].default_value = v
            else:
                L(v, n.inputs[i])
        return n.outputs[0]

    def mix(f, a, b):
        n = N('ShaderNodeMix')
        n.data_type = 'RGBA'
        for i, v in ((0, f), (6, a), (7, b)):
            if isinstance(v, (int, float, tuple)):
                n.inputs[i].default_value = v
            else:
                L(v, n.inputs[i])
        return n.outputs[2]
    tc, sp = N('ShaderNodeTexCoord'), N('ShaderNodeSeparateXYZ')
    L(tc.outputs['Generated'], sp.inputs[0])
    x, y, z = sp.outputs
    d = op('ADD', op('MAXIMUM', z, 0.0), job.get('cloudh', .16))                             # 把天当成头顶一块平板来贴云：越近地平线压得越扁
    cb, mp, no, cr = N('ShaderNodeCombineXYZ'), N('ShaderNodeMapping'), N('ShaderNodeTexNoise'), N('ShaderNodeValToRGB')
    L(op('DIVIDE', x, d), cb.inputs[0])
    L(op('DIVIDE', y, d), cb.inputs[1])
    mp.inputs['Rotation'].default_value = (0, 0, math.radians(job.get('cloudrot', 20)))
    mp.inputs['Scale'].default_value = tuple(job.get('cloudscale', (.42, 1.25, 1)))
    mp.inputs['Location'].default_value = tuple(job.get('cloud', (0.3, 0.1, 0)))
    no.inputs['Scale'].default_value, no.inputs['Detail'].default_value, no.inputs['Roughness'].default_value, no.inputs['Distortion'].default_value = job.get('cloudn', 1.0), 5, .52, .35
    L(cb.outputs[0], mp.inputs[0])
    L(mp.outputs[0], no.inputs['Vector'])
    L(no.outputs[0], cr.inputs[0])
    e = cr.color_ramp.elements
    cr.color_ramp.interpolation = 'CONSTANT'                                                # 三档：暗、中（#4A4F63 居中）、亮
    tone, lv = job.get('clouds', ['#3a3f52', '#4a4f63', '#5f6378']), job.get('cloudlv', [.45, .57])
    e[0].position, e[0].color, e[1].position, e[1].color = 0, K.linear(tone[0]), lv[0], K.linear(tone[1])
    t = e.new(lv[1])
    t.color = K.linear(tone[2])
    low = op('MULTIPLY', op('SUBTRACT', 1.0, op('DIVIDE', z, .16), True), .55)                # 越低越往地平线的灰紫靠
    c = mix(low, cr.outputs[0], K.linear('#686579'))
    dt = N('ShaderNodeVectorMath')
    dt.operation, dt.inputs[1].default_value = 'DOT_PRODUCT', tuple(K.P(Vector(sky_pt(BAND, 0, 1)) - Vector(sky_pt(BAND, 0, 0))))
    L(tc.outputs['Generated'], dt.inputs[0])
    warm = op('MULTIPLY', op('SUBTRACT', 1.0, op('DIVIDE', z, .095), True), op('DIVIDE', op('SUBTRACT', dt.outputs['Value'], .95), .05, True))      # 橙光上面的云底带一点紫红
    c = mix(op('MULTIPLY', warm, .75), c, K.linear('#7a5a6a'))
    lp = N('ShaderNodeLightPath')
    amb, tint = job.get('amb', .72), job.get('ambcol', (.94, .97, 1.08))
    L(mix(lp.outputs['Is Camera Ray'], tuple(q * amb for q in tint) + (1,), c), bg.inputs['Color'])
    bg.inputs['Strength'].default_value = 1


def bloom():
    g = bpy.data.node_groups.new('bloom', 'CompositorNodeTree')
    g.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    r, e, o = g.nodes.new('CompositorNodeRLayers'), g.nodes.new('CompositorNodeGlare'), g.nodes.new('NodeGroupOutput')
    e.inputs['Type'].default_value, e.inputs['Threshold'].default_value, e.inputs['Strength'].default_value, e.inputs['Size'].default_value = 'Bloom', 1.02, .35, .35
    g.links.new(r.outputs['Image'], e.inputs['Image'])
    g.links.new(e.outputs[0], o.inputs[0])
    return g


def pixels(png):
    im = bpy.data.images.load(png)
    im.colorspace_settings.name = 'Non-Color'
    w, h = im.size
    a = np.empty(w * h * 4, np.float32)
    im.pixels.foreach_get(a)
    bpy.data.images.remove(im)
    return a.reshape(h, w, 4)


def save(a, path, fmt='PNG', quality=90):
    h, w = a.shape[:2]
    im = bpy.data.images.new('out', w, h, alpha=True)
    im.colorspace_settings.name = 'sRGB'
    im.pixels.foreach_set(np.clip(a, 0, 1).astype(np.float32).ravel())
    im.file_format, im.filepath_raw = fmt, path
    im.save(filepath=path, quality=quality)
    bpy.data.images.remove(im)


def depth_mat():
    m = bpy.data.materials.new('depth')
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    N, L = nt.nodes.new, nt.links.new
    lp, ge, sp, cb, em, out, a, b = N('ShaderNodeLightPath'), N('ShaderNodeNewGeometry'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeCombineXYZ'), N('ShaderNodeEmission'), N('ShaderNodeOutputMaterial'), N('ShaderNodeMath'), N('ShaderNodeMath')
    a.operation, b.operation = 'DIVIDE', 'DIVIDE'
    a.inputs[1].default_value, b.inputs[1].default_value = 12000, 400
    L(lp.outputs['Ray Length'], a.inputs[0])
    L(ge.outputs['Position'], sp.inputs[0])
    L(sp.outputs['Z'], b.inputs[0])
    L(a.outputs[0], cb.inputs[0])
    L(b.outputs[0], cb.inputs[1])
    L(cb.outputs[0], em.inputs['Color'])
    L(em.outputs[0], out.inputs['Surface'])
    return m


def hexa(h):
    return np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)], np.float32)


def shoot(name, c, w, h):
    cam = bpy.data.objects.new('cam-' + name, bpy.data.cameras.new('cam-' + name))
    stage.objects.link(cam)
    cam.location = K.P(c['loc'])
    cam.rotation_euler = (K.P(c['at']) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    cam.data.lens, cam.data.clip_end, cam.data.shift_y, cam.data.shift_x = c['lens'], 30000, c.get('shift', 0), c.get('shiftx', 0)
    S.camera = cam
    S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = w, h, 100
    tmp = os.path.join(job['tmp'], f'cover-{os.getpid()}-{name}')
    layer = S.view_layers[0]
    grey = c.get('grey', GREY)
    for o in LAMPS:
        o.hide_render = grey
    for o in stage.objects:                                                                 # 某个镜头不要的东西
        if o.name.split('.')[0].startswith(tuple(c.get('hide', ['\0']))):
            o.hide_render = True
    # 第一遍：正片
    S.render.film_transparent = False
    S.view_settings.view_transform = 'Standard'
    S.view_settings.exposure = job.get('expo', 0) + (1.0 if grey else 0)
    layer.material_override = M('clay', '#b9b6ae') if grey else None
    S.cycles.samples, S.cycles.use_denoising = c.get('samples', job.get('samples', 64)), True
    S.compositing_node_group = None if grey else glow
    S.render.filepath = tmp + '-a.png'
    t = time.time()
    bpy.ops.render.render(write_still=True)
    sec = time.time() - t
    img = pixels(S.render.filepath)
    # 第二遍：距离和离地高，4 采样
    S.render.film_transparent = True
    S.view_settings.view_transform, S.view_settings.exposure = 'Raw', 0
    layer.material_override = dm
    S.cycles.samples, S.cycles.use_denoising = 16, False
    S.compositing_node_group = None
    S.render.filepath = tmp + '-d.png'
    for o in SKYOBJ:
        o.hide_render = True
    bpy.ops.render.render(write_still=True)
    for o in SKYOBJ:
        o.hide_render = False
    dp = pixels(S.render.filepath)
    al = dp[..., 3:4]
    dist, high = dp[..., 0:1] / np.maximum(al, 1e-4) * 12000, dp[..., 1:2] / np.maximum(al, 1e-4) * 400
    fog = job.get('fog', {})
    near = al
    black = 1 - .65 * np.clip((.15 - img[..., :3].max(-1, keepdims=True)) / .05, 0, 1) * (dist > 550)      # 方碑要黑：最黑的东西少吃空气
    air = black * np.minimum(1 - np.exp(-np.maximum(dist - fog.get('start', 120), 0) / fog.get('air', 1300)), fog.get('max', .62)) * np.exp(-np.maximum(high, 0) / fog.get('airh', 520)) * near
    mist = np.clip((dist - 170) / 700, 0, 1) * np.exp(-np.maximum(high, 0) / fog.get('misth', 9)) * fog.get('mist', .42) * near
    far = np.clip((dist - 1500) / 3500, 0, 1) * near                                        # 再远的地面化进地平线的灰紫
    out = img.copy()
    rgb = out[..., :3]
    rgb = rgb * (1 - air) + hexa(fog.get('aircol', '#5d5f73')) * air
    rgb = rgb * (1 - mist) + hexa(fog.get('mistcol', '#7b7583')) * mist
    rgb = rgb * (1 - far) + hexa(fog.get('farcol', '#5f5e70')) * far
    if grey:
        rgb = img[..., :3] * (1 - air * .6) + .45 * air * .6
    if not grey:                                                                            # 方碑的红是光：不让空气把它洗灰，再给它一圈窄的红晕（只认 500 米外的红，墙上的橙条不算）
        m = ((img[..., 0] > .8) & (img[..., 1] < .45) & (img[..., 2] < .4) & (dist[..., 0] > 500) & (al[..., 0] > .5)).astype(np.float32)
        if m.any():
            ys, xs = np.nonzero(m)
            sg = max(2, w // 500)
            y0, y1, x0, x1 = max(0, ys.min() - 4 * sg), min(h, ys.max() + 4 * sg + 1), max(0, xs.min() - 4 * sg), min(w, xs.max() + 4 * sg + 1)
            sub = m[y0:y1, x0:x1]
            k = np.exp(-np.arange(-3 * sg, 3 * sg + 1) ** 2 / (2. * sg * sg))
            k /= k.sum()
            bl = np.apply_along_axis(lambda v: np.convolve(v, k, 'same'), 0, sub)
            bl = np.apply_along_axis(lambda v: np.convolve(v, k, 'same'), 1, bl)
            reg = rgb[y0:y1, x0:x1]
            reg += bl[..., None] * job.get('halo', .75) * np.array([.9, .1, .08], np.float32)
            reg[sub > 0] = img[y0:y1, x0:x1, :3][sub > 0]
    out[..., :3] = rgb
    out[..., 3] = 1
    f = f"{job['out']}-{name}-{w}.png"
    save(out, f)
    top = out[int(h * .45):]                                                                # 只数地平线以上：红光只在方碑上，墙上的橙条不算进来
    dd = top[..., 0] - np.maximum(top[..., 1], top[..., 2])                                  # 口径同 .tmp/c198/measure.py：红比绿蓝高出 0.08 以上，云缝的暖光（g 大于 0.62 r）不算
    red = float(((dd > .08) & (top[..., 1] < top[..., 0] * .62) & (top[..., 0] > .2)).sum() / (w * h))
    if job.get('raw'):
        save(img, f"{job['out']}-{name}-{w}-nofog.png")
    for p in (tmp + '-a.png', tmp + '-d.png'):
        os.remove(p)
    return {'file': f, 's': round(sec, 1), 'red': round(red * 100, 4)}


t0 = time.time()
setup()
bridge = json.load(open(job['bridge'], encoding='utf-8'))
kit = K.Kit(bridge, flat=False, seg=1, fine=anvil.META.get('fine'))
stage = bpy.data.collections.new('stage')
S.collection.children.link(stage)
tk = job.get('tank', True)
if tk:
    anvil.build(kit)                                                                        # 坦克 v5：给尺度，不抢墙
    kit.root.scale = (anvil.META.get('scale', 1),) * 3
    bpy.context.view_layer.layer_collection.children[kit.col.name].exclude = True               # 原件藏起来，convoy() 里放它的实例
    for m in kit.mats.values():
        if m.name in K.GLOW:
            next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Emission Strength'].default_value = 1.6
q = K.Kit.__new__(K.Kit)                                                                    # 借零件库搭布景（做法同 stage.py 的 floor）
q.__dict__.update(kit.__dict__)
q.parts, q.objs, q.col = {}, [], stage
q.fine = {**kit.fine, 'bevel': 1}
q.root = bpy.data.objects.new('set', None)
stage.objects.link(q.root)
wall(q)
inside(q)
outside(q)
horizon()
world()
sun = bpy.data.lights.new('sun', 'SUN')
sun.color, sun.energy, sun.angle = K.linear('#ffb27e')[:3], job.get('sunpow', .7), math.radians(.3)
so = bpy.data.objects.new('sun', sun)
so.rotation_euler = (-K.P(SUN)).to_track_quat('-Z', 'Y').to_euler()
stage.objects.link(so)
fl = bpy.data.lights.new('key', 'SUN')                                                      # 主光：把墙的受光面托到 #CFC8B8；背光面只有天光，约 #8E8A84
fl.color, fl.energy, fl.angle = tuple(job.get('keycol', (1.02, 1.0, .95))), job.get('key', 1.8), math.radians(.4)
fo = bpy.data.objects.new('key', fl)
fo.rotation_euler = (-K.P(KEY)).to_track_quat('-Z', 'Y').to_euler()
stage.objects.link(fo)
if job.get('shade', True) and not GREY:                                                     # 画面外的一大块遮挡：硬边的影子斜压在左边近处的墙上，给标题留一块暗处；镜头看不见它
    off = KEY * (160 / KEY.y)
    b = Bulk()
    b.poly([Vector(p) + off for p in job.get('shadepts', [(-700, 0, -90), (-26, 0, -90), (46, 0, 0), (52, 0, 70), (-700, 0, 70)])])
    o = b.make('shade', M('shade', '#000000'))
    o.visible_camera = o.visible_diffuse = o.visible_glossy = False
    LAMPS.append(o)
glow, dm = bloom(), depth_mat()
log = {'build_s': round(time.time() - t0, 1), 'shots': []}
print('BUILT', log['build_s'])
W, H = job.get('size', [960, 540])
for name, c in job['cams'].items():
    w, h = c.get('size', [W, H])
    log['shots'].append(shoot(name, c, w, h))
    print('SHOT', log['shots'][-1])
if job.get('blend'):
    bpy.ops.wm.save_as_mainfile(filepath=job['blend'], copy=True, compress=True)
json.dump(log, open(job['out'] + '-log.json', 'w', encoding='utf-8'))
print('DONE')
