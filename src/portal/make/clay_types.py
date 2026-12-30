# 三型白模总表（C-216）· 五种装甲单位 × 亚洲型、美洲型、欧洲型，共 15 格。便宜的小样：只给用户定「三个联邦怎么从外形分开」，不是定稿美术。
# 规格单 docs/design/ninth-day/specs/human-units/armour-v1.md：第 1 节（厚重的数）、「三型的家族语言」表、2.1 到 2.5 的「三型」、第 3 节外廓、第 9 节第 10 条（做细节前先交白模总表）。
#   亚洲型 = 楔：直接用现成的精细模型（anvil.py、rain.py、herd.py、mule.py、owl.py）套白模材质，一个数不改。
#   美洲型 = 方：前后一样宽的平顶方块，立面直上直下，后面悬出一截。
#   欧洲型 = 圆加横：主块是八边的、壁往里收，低矮，顶上压一块厚顶甲（下面留一道暗缝），车头是半个八边，车尾横一只比车身宽的圆桶。
#     v2（美术评审 ART-820 到 823）：不用纯圆柱和圆盘（那是 LOGOS 的纯几何体，也像罐头和锅盖），只有横桶、发射管、车轮、炮管是真圆。
# 美洲型、欧洲型只有大形：车体、炮塔或主箱、行走部分、炮或箱、一件招牌大件。没有螺栓、扶手、灯、条、编号、标记。尺寸就是游戏里的米（size = 1），落在规格单第 3 节的外廓里。
# 行走部分用 kit.py 的通用件（k.track、k.wheel），和亚洲型同一个精度，比轻重才公平。
# 不靠颜色分；不照任何现实车型和任何作品里的造型；联邦标记和旗帜由用户自己设计，不放。
#
# 两种用法：
#   1. 出总表的格子（一次一行，免得超过排队的时限）：
#      node tools/heavy.mjs <blender.exe> -b --factory-startup -noaudio -t 4 --python-exit-code 9 -P src/portal/make/clay_types.py -- <任务.json>
#      任务：{'bridge': 颜色表和字形（.tmp/c216/bridge.mjs 从游戏源码里读出来）, 'rows': ['anvil'…], 'cols': ['cn', 'us', 'ru'], 'views': ['hero', 'top'], 'out': 目录, 'log': 文件, 'size': {...}}
#      每格出透明的 png：hero 主页镜头（车头转开 44 度、俯 13 度、80 毫米），top 游戏镜头（俯 55 度），hero0 主页镜头不带地上的影子（做剪影用）。同一行三格用同一个镜头，比例尺相同。拼表在 .tmp/c216/sheet.py。
#   2. 当普通的模型文件：TYPE=herd.us node tools/blender.mjs clay_types --still --try
import json
import math
import os
import sys

from mathutils import Vector

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

META = {'scale': 1.0}
S = (-1, 1)
G = 'green'                                                                      # 白模里所有零件最后换成同一种浅灰（k.clay）
ROWS = ('anvil', 'rain', 'herd', 'mule', 'owl')
REST = {'rain': {'box': (-.5, 0, 0)}}                                            # 连枷静止时发射箱抬起 0.5 弧度（同 rain.py）
# 取景框（游戏坐标：半宽, 顶高, 车尾 z, 车头 z）：同一行三格都按它摆镜头，比例尺才相同
FRAME = {'anvil': (2.6, 2.5, -4.4, 6.7), 'rain': (2.0, 4.6, -4.0, 5.7), 'herd': (2.1, 2.7, -3.8, 4.4), 'mule': (1.6, 2.7, -2.9, 3.0), 'owl': (4.7, 4.0, -8.4, 6.0)}
RUN_T = [(3.25, .58, .40, True), (-3.35, .58, .40, True)] + [(z, .48, .38) for z in (2.35, 1.4, .45, -.5, -1.45, -2.4)]      # 坦克的履带：z 从 -3.81 到 3.71，上沿 1.13
RUN_H = [(2.94, .58, .40, True), (-3.1, .58, .40, True)] + [(z, .50, .38) for z in (2.08, 1.24, .40, -.44, -1.28, -2.12)]    # 步兵车的履带（同 herd.py）：z 从 -3.56 到 3.4
RUN_S = [(2.75, .58, .40, True), (-2.75, .58, .40, True)] + [(z, .50, .38) for z in (1.9, .95, 0, -.95, -1.9)]               # 短一截的履带（z 正负 3.21）：给车尾悬出的美洲型步兵车
RUN_E = [(2.44, .58, .40, True), (-3.16, .58, .40, True)] + [(z, .50, .38) for z in (1.6, .78, -.04, -.86, -1.68, -2.38)]    # 欧洲型步兵车：前端收在 2.9，让给圆车首
HINGE = (0, 1.75, -3.0)                                                          # 发射箱的耳轴（美洲型、欧洲型）


# ---------- 大块 ----------
def bx(k, x, y, z, name='block', bev=.04):
    """一个方块：三个方向各给 (小, 大)。"""
    (x0, x1), (y0, y1), (z0, z1) = sorted(x), sorted(y), sorted(z)
    return k.box(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), G, bev, name=name)


def cyl(k, at, axis, r, h, n=28, name='drum'):
    """一只圆柱：从 at 沿 axis 走 h。"""
    return k.lathe(at, axis, [(r, 0), (r, h)], G, n, name=name)


def drumx(k, y, z, r, half, name='drum'):
    """横着的圆桶，轴沿车宽：欧洲型车尾那一件。"""
    return cyl(k, (-half, y, z), (1, 0, 0), r, 2 * half, 24, name)


def sym(half):
    """俯视轮廓：给右半边（x ≥ 0，从车头到车尾），补成一圈。"""
    return half + [(-x, z) for x, z in reversed(half)]


def half8(rx, rz, cz):
    """俯视的半个八边（右半边，从车头往车侧）：平头加一个斜切角。欧洲型的车首（ART-820）。"""
    return [(rx * math.sin(math.radians(a)), cz + rz * math.cos(math.radians(a))) for a in (22.5, 67.5)] + [(rx, cz)]


def box8(hw, z0, z1, cut):
    """俯视的八边盒（一圈）：半宽 hw，z 从 z0 到 z1，四个角各切 cut 的 45 度角。"""
    return sym([(hw - cut, z1), (hw, z1 - cut), (hw, z0 + cut), (hw - cut, z0)])


def oct8(k, cz, y0, y1, r0, r1=None, cut=None, name='oct'):
    """八边的锥台，平的一面朝前，中心在 (0, cz)：底（y0）外接圆半径 r0，顶（y1）半径 r1（不给就是直壁）；cut：前缘在中心前这么远处切平。"""
    def ring(r, y):
        p = [(r * math.sin(math.radians(22.5 + 45 * i)), cz + r * math.cos(math.radians(22.5 + 45 * i))) for i in range(8)]
        if cut is not None:
            q, zm = [], cz + cut
            for i, a in enumerate(p):
                b = p[(i + 1) % 8]
                if a[1] <= zm:
                    q.append(a)
                if (a[1] - zm) * (b[1] - zm) < 0:
                    q.append((a[0] + (b[0] - a[0]) * (zm - a[1]) / (b[1] - a[1]), zm))
            p = q
        return [(x, y, z) for x, z in p]
    return k.wedge(ring(r0, y0) + ring(r1 or r0, y1), G, .03, name)


def slab(k, ring, y0, y1, name='slab', bev=.04):
    """一块按俯视轮廓切的厚板，从 y0 到 y1。"""
    return k.prism([(x, y1, z) for x, z in ring], (0, y0 - y1, 0), G, bev, name)


def fender(k, x0, x1, zc, top, t, half, y_end, name='fender'):
    """三折的平顶拱（挡泥板）：平顶的下沿高 top、前后各伸 half，两头各一块 45 度斜板落到 y_end；板厚 t。"""
    run, d, e = top - y_end, t * math.sqrt(2), t * (math.sqrt(2) - 1)
    out = [(zc - half - run - d, y_end), (zc - half - e, top + t), (zc + half + e, top + t), (zc + half + run + d, y_end)]
    inn = [(zc - half - run, y_end), (zc - half, top), (zc + half, top), (zc + half + run, y_end)]
    return k.prism([(x0, y, z) for z, y in out + inn[::-1]], (x1 - x0, 0, 0), G, .03, name)


def ram8(k, hw, zf, deep, t, y0, y1, name='ram'):
    """欧洲型的车首件：俯视是半个八边的一道厚板。平头在 zf、半宽 hw - deep，两头各一段 45 度斜板收到 (hw, zf - deep)；t 厚。"""
    d, e = t * math.sqrt(2), t * (math.sqrt(2) - 1)
    out = [(-hw, zf - deep), (deep - hw, zf), (hw - deep, zf), (hw, zf - deep)]
    inn = [(d - hw, zf - deep), (deep - hw + e, zf - t), (hw - deep - e, zf - t), (hw - d, zf - deep)]
    return slab(k, out + inn[::-1], y0, y1, name)


def rings(k, sect, n=16, name='hull'):
    """梭形的圆机身：几道椭圆截面 (半宽, 半高, 中心高, z) 的凸包。"""
    return k.wedge([(rx * math.cos(i / n * math.tau), yc + ry * math.sin(i / n * math.tau), z) for rx, ry, yc, z in sect for i in range(n)], G, .03, name)


def tracks(k, x, w, run):
    k.part('tracks', (0, 0, 0), 'hull')
    for s in S:
        k.track(s * x, s, run, w)
    k.part('hull')


def wheels(k, x, r, w, zs):
    for z in zs:
        for s in S:
            k.wheel((s * x, r, z), s, r, w, nuts=0, lugs=0)


def blades(k, y, length, a0, n=2, chord=.5):
    """旋翼：n 根通长的桨叶在桨毂上交叉。"""
    for i in range(n):
        k.box((0, y, 0), (chord, .1, length), G, .015, a0 + i * math.pi / n, 0, 'blade')


def cradle(k):
    """发射车的转盘和托架：两片 0.3 厚的三角侧板把抬起的箱子下面填实。"""
    k.part('launcher', (0, 1.5, -2.0), 'hull')
    bx(k, (-1.3, 1.3), (1.48, 1.66), (-3.5, 0), 'table')
    for s in S:
        k.prism([(s * 1.42, 1.48, -3.5), (s * 1.42, 1.48, .1), (s * 1.42, 3.1, -.3), (s * 1.42, 1.95, -3.3)], (s * .3, 0, 0), G, .03, 'cradle')
    k.part('box', HINGE, 'launcher')


# ---------- 铁砧（坦克）----------
def anvil_us(k):
    """方：炮塔和车体一样宽，平顶，立面直上直下；弹舱悬出车尾；车头一把直铲；炮口一只方制退器。"""
    k.part('hull')
    tracks(k, 1.47, .95, RUN_T)                                                  # 履带外沿 1.945
    bx(k, (-1.0, 1.0), (.42, 1.14), (-3.7, 3.55), 'tub')
    bx(k, (-2.2, 2.2), (1.14, 1.4), (-3.85, 3.45), 'deck')                       # 等宽的平甲板，板边 0.26
    for s in S:
        bx(k, (s * 1.95, s * 2.2), (.5, 1.14), (-3.85, 3.45), 'skirt')           # 侧裙 0.25 厚，盖上面一半
        bx(k, (s * .55, s * .95), (.5, .9), (3.45, 3.9), 'blade.arm')
    bx(k, (-2.3, 2.3), (.22, 1.02), (3.85, 4.2), 'blade')                        # 直铲 0.35 厚
    k.part('turret', (0, 1.4, -.3), 'hull')
    bx(k, (-1.2, 1.2), (1.4, 1.5), (-1.7, 1.0), 'ring')
    bx(k, (-2.1, 2.1), (1.5, 2.18), (-1.9, 1.3), 'turret')
    bx(k, (-2.1, 2.1), (1.74, 2.18), (-4.15, -2.02), 'bustle')                   # 悬出车尾 0.3，下面是空的
    bx(k, (.55, 1.55), (2.18, 2.42), (-1.3, -.2), 'cupola')
    k.part('gun', (0, 1.85, 1.3), 'turret')
    bx(k, (-.78, .78), (1.54, 2.14), (1.3, 1.9), 'mantlet')
    cyl(k, (0, 1.85, 1.9), (0, 0, 1), .31, .9, name='sleeve')
    cyl(k, (0, 1.85, 2.8), (0, 0, 1), .235, 3.5, name='barrel')                  # 外径 0.47，车宽 4.4 的 1/9.4；炮口 6.45，伸出车首板 3.0
    bx(k, (-.3, .3), (1.56, 2.14), (5.95, 6.45), 'brake')


def anvil_ru(k):
    """圆加横：八边的炮塔，壁往里收，顶上压一块八边的厚顶甲（下面一道暗缝，前缘切平露出炮根）；车头是半个八边，一道三折的铲；车尾横一只比车宽的圆桶。"""
    k.part('hull')
    tracks(k, 1.4, .92, RUN_T)                                                   # 履带外沿 1.86
    bx(k, (-.92, .92), (.42, 1.14), (-3.6, 3.6), 'tub')
    slab(k, sym(half8(1.97, 1.6, 2.3) + [(1.97, -3.6)]), 1.14, 1.38, 'deck')     # 半八边车头的甲板，板边 0.24
    for s in S:
        bx(k, (s * 1.72, s * 1.97), (.5, 1.14), (-3.6, 2.3), 'skirt')
    ram8(k, 2.17, 4.3, .9, .36, .22, .98)                                        # 三折的铲 0.36 厚
    drumx(k, 1.74, -3.75, .36, 2.38, 'tail.drum')                                # 车尾横桶：粗 0.72，宽 4.76（车身 3.94）
    k.part('turret', (0, 1.38, .2), 'hull')
    oct8(k, .2, 1.38, 1.88, 1.6, 1.3, name='turret')                             # 八边锥台：底半径 1.6、顶 1.3、高 0.5，壁内收约 31 度
    oct8(k, .2, 1.88, 1.96, 1.05, name='neck')                                   # 0.08 的暗缝
    oct8(k, .2, 1.96, 2.26, 1.7, cut=1.15, name='roof')                          # 厚顶甲：八边，半径 1.7（对边 3.14，车体的 0.80），0.30 厚；前缘在炮塔中心前 1.15 切平
    k.part('gun', (0, 1.64, 1.5), 'turret')
    bx(k, (-.66, .66), (1.42, 1.86), (1.4, 1.95), 'mantlet')                     # 方炮盾，宽 1.32（炮管的 3.1 倍），从上面看得见
    cyl(k, (0, 1.64, 1.95), (0, 0, 1), .27, .8, name='sleeve')
    cyl(k, (0, 1.64, 2.75), (0, 0, 1), .21, 3.75, name='barrel')                 # 外径 0.42，车宽 3.94 的 1/9.4；炮口 6.5，伸出甲板前端 2.7
    cyl(k, (0, 1.64, 6.0), (0, 0, 1), .27, .5, name='brake')


# ---------- 连枷（火箭车）----------
def rain_us(k):
    """方：方车头，一口近正方的大箱（2×4 八管），箱顶两根吊装梁；车头一把直铲。"""
    k.part('hull')
    wheels(k, 1.94, .61, .6, (3.9, -1.3, -2.8))
    bx(k, (-1.32, 1.32), (.45, 1.3), (-3.9, 5.1), 'beam')                        # 大梁加设备舱，宽 2.64
    bx(k, (-1.94, 1.94), (1.26, 1.5), (-3.9, 2.9), 'deck')                       # 压在轮子上的一整块平板
    bx(k, (-1.94, 1.94), (1.5, 1.95), (.9, 2.9), 'bay')
    for s in S:
        bx(k, (s * 1.34, s * 1.94), (.5, 1.26), (-.55, 3.15), 'side.bay')        # 两轴之间填实，和轮子外侧面齐平：腰不细
    bx(k, (-1.94, 1.94), (1.26, 2.35), (2.9, 5.2), 'cab')                        # 方驾驶室，前脸直立
    bx(k, (-1.94, 1.94), (1.98, 2.35), (5.2, 5.42), 'brow')
    bx(k, (-1.94, 1.94), (.35, 1.26), (5.2, 5.6), 'blade')
    cradle(k)
    bx(k, (-1.72, 1.72), (1.72, 2.8), (-3.4, .2), 'box')                         # 3.44 × 3.6 的大箱
    for z in (-2.9, -.65):
        bx(k, (-1.86, 1.86), (2.8, 3.0), (z, z + .35), 'lift.beam')              # 吊装梁
    for x in (-1.26, -.42, .42, 1.26):
        for y in (1.99, 2.53):
            cyl(k, (x, y, .19), (0, 0, 1), .23, .06, 20, 'tube')


def rain_ru(k):
    """圆加横：平头，八边的矮驾驶室压在前轴上、顶上一块厚顶甲，车头是半个八边；前轮上一道三折的平顶挡泥板；驾驶室后横一只油桶；后面一捆圆管（两排各四根）。"""
    k.part('hull')
    wheels(k, 1.94, .61, .6, (4.1, -1.2, -2.7))
    bx(k, (-1.3, 1.3), (.45, 1.3), (-3.9, 5.3), 'beam')                          # 大梁一直伸到车头，把驾驶室下面填实
    bx(k, (-1.94, 1.94), (1.26, 1.48), (-3.9, 2.6), 'deck')
    slab(k, sym([(1.0, 5.4), (1.7, 4.7), (1.7, 2.6)]), 1.26, 2.04, 'cab')        # 驾驶室在前轴上方：半宽 1.7，45 度斜面收到车头半宽 1.0
    bx(k, (-1.3, 1.3), (2.04, 2.13), (2.9, 4.7), 'neck')
    slab(k, sym([(1.15, 5.6), (1.9, 4.85), (1.9, 2.45)]), 2.13, 2.35, 'cab.roof')      # 厚顶甲 0.22，四周挑出 0.15 到 0.2
    for s in S:
        fender(k, s * 1.3, s * 1.94, 4.1, 1.26, .22, .8, .9)                     # 前轮上方的平板（z 3.3 到 4.9）加前后两块 45 度斜板，落到 0.9
        bx(k, (s * 1.34, s * 1.94), (.5, 1.26), (-.4, 2.6), 'side.bay')          # 两轴之间填实，和轮子外侧面齐平
    ram8(k, 1.94, 5.65, .45, .3, .35, 1.0)                                       # 三折的车首件 0.3 厚，下沿离地 0.35
    drumx(k, 1.9, 2.0, .42, 1.94, 'drum')                                        # 驾驶室后的横桶：和轮子外沿一样宽
    cradle(k)
    for x in (-1.02, -.34, .34, 1.02):
        for y in (2.05, 2.69):
            cyl(k, (x, y, -3.3), (0, 0, 1), .32, 4.2, 20, 'tube')
    for z in (-2.9, -.4):
        bx(k, (-1.5, 1.5), (1.7, 3.03), (z, z + .35), 'band')                    # 捆管子的两道箍


# ---------- 牧犬（步兵车）----------
def herd_us(k):
    """方：前低后高两级的平顶方箱（侧影是一个 L），立面全部直上直下；前板直立；方炮塔在后段的前沿；车尾悬出履带 0.5，下面透空。"""
    k.part('hull')
    tracks(k, 1.52, .9, RUN_S)                                                   # 履带 z 正负 3.21
    bx(k, (-1.05, 1.05), (.42, 1.14), (-3.0, 3.2), 'tub')
    bx(k, (-2.05, 2.05), (1.14, 1.85), (-3.72, 1.0), 'box')                      # 后段：载员舱，顶 1.85
    bx(k, (-2.05, 2.05), (1.14, 1.45), (1.0, 3.24), 'box.front')                 # 前段压到 1.45（ART-823）
    bx(k, (-2.05, 2.05), (.5, 1.45), (3.24, 3.5), 'front')                       # 直立的前板 0.26 厚，落到离地 0.5，和车一样宽
    for s in S:
        bx(k, (s * 1.8, s * 2.05), (.52, 1.14), (-3.21, 3.24), 'skirt')          # 侧裙只到履带尾，车尾悬出的 0.5 下面是空的
    k.part('turret', (0, 1.85, -.2), 'hull')
    bx(k, (-.8, .8), (1.85, 1.95), (-1.0, .6), 'ring')
    bx(k, (-1.08, 1.08), (1.95, 2.6), (-1.3, .9), 'turret')                      # 宽 2.16，车体的 0.53
    bx(k, (-1.08, 1.08), (2.2, 2.6), (-1.9, -1.32), 'bustle')
    bx(k, (-1.9, -1.1), (2.1, 2.45), (-1.0, .4), 'missile')                      # 导弹箱在左侧
    k.part('gun', (0, 2.4, .9), 'turret')
    bx(k, (-.4, .4), (2.12, 2.56), (.9, 1.3), 'mantlet')
    cyl(k, (0, 2.4, 1.3), (0, 0, 1), .12, .6, 16, 'sleeve')
    cyl(k, (0, 2.4, 1.3), (0, 0, 1), .07, 2.5, 12, 'barrel')                     # 炮口 3.8，伸出前板 0.3


def herd_ru(k):
    """圆加横：半八边的船形车首（履带前端收在后面）；八边的小炮塔靠前，壁往里收，顶上一块八边顶甲；后半个车顶压一块前缘是半八边的厚顶甲；车尾横一只比车宽的圆桶。"""
    k.part('hull')
    tracks(k, 1.38, .86, RUN_E)                                                  # 履带外沿 1.81，z 从 -3.62 到 2.9
    bx(k, (-.9, .9), (.42, 1.14), (-3.2, 2.4), 'tub')
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((.86, 1.14, 2.4), (.86, 1.14, 3.0), (.4, 1.14, 3.4), (.86, .45, 2.4), (.5, .45, 2.9))], G, .03, 'keel')     # 船形的尖底
    slab(k, sym(half8(1.85, 1.1, 2.4) + [(1.85, -3.2)]), 1.14, 1.5, 'hull')      # 半八边车首：前端 3.42；车身宽 3.7
    for s in S:
        bx(k, (s * 1.6, s * 1.85), (.52, 1.14), (-3.2, 2.2), 'skirt')
    slab(k, sym(half8(1.92, 1.2, -.9) + [(1.92, -3.3)]), 1.5, 1.72, 'roof')      # 后半个车顶的厚顶甲 0.22；甲板 1.72
    drumx(k, 1.44, -3.36, .36, 2.05, 'tail.drum')                                # 车尾横桶：粗 0.72，宽 4.1（车身 3.7）
    k.part('turret', (0, 1.5, 1.25), 'hull')
    oct8(k, 1.25, 1.5, 2.05, 1.0, .8, name='turret')                             # 八边锥台：底半径 1.0、顶 0.8、高 0.55
    oct8(k, 1.25, 2.05, 2.12, .62, name='neck')
    oct8(k, 1.25, 2.12, 2.37, 1.0, name='turret.roof')                           # 八边顶甲，半径 1.0（对角 2.0，车体的 0.54），0.25 厚；顶 2.37
    bx(k, (-1.72, -.95), (1.76, 2.06), (.55, 1.95), 'missile')
    k.part('gun', (0, 1.82, 2.0), 'turret')
    bx(k, (-.4, .4), (1.6, 2.02), (1.9, 2.3), 'mantlet')
    cyl(k, (0, 1.82, 2.3), (0, 0, 1), .12, .5, 16, 'sleeve')
    cyl(k, (0, 1.82, 2.3), (0, 0, 1), .07, 2.0, 12, 'barrel')                    # 炮口 4.3，伸出车首 0.88


# ---------- 驮马（吉普）----------
def mule_us(k):
    """方：一整块等宽的厚板压在四只轮子上，引擎盖和车身一样宽，方头；车斗悬出后轮，上面一道翻滚架粗梁。"""
    k.part('hull')
    wheels(k, 1.5, .6, .56, (1.8, -1.7))
    bx(k, (-.92, .92), (.42, 1.25), (-2.7, 2.6), 'chassis')
    bx(k, (-1.45, 1.45), (1.25, 1.55), (-2.85, 2.75), 'slab')
    bx(k, (-1.45, 1.45), (.5, 1.25), (-.95, 1.05), 'door')
    bx(k, (-1.45, 1.45), (1.55, 1.72), (1.0, 2.75), 'hood')
    bx(k, (-1.5, 1.5), (.38, .84), (2.55, 2.95), 'bumper')
    bx(k, (-1.45, 1.45), (1.55, 2.08), (-1.0, 1.0), 'cab')
    bx(k, (-1.45, 1.45), (1.55, 1.8), (-2.85, -1.0), 'bed')
    for s in S:
        bx(k, (s * 1.13, s * 1.45), (1.8, 2.3), (-1.8, -1.45), 'roll.post')
        bx(k, (s * .1, s * 1.0), (1.8, 2.06), (-2.7, -1.95), 'crate')
        bx(k, (s * .95, s * 1.45), (.6, 1.25), (-2.85, -2.42), 'corner')         # 四个角上的方轮拱：轮子前后填实
        bx(k, (s * .95, s * 1.45), (.84, 1.25), (2.48, 2.75), 'corner')
    bx(k, (-1.45, 1.45), (2.0, 2.3), (-1.8, -1.45), 'roll.bar')                  # 翻滚架粗梁 0.3 × 0.35
    k.part('turret', (0, 2.08, 0), 'hull')
    bx(k, (-.6, .6), (2.08, 2.38), (-.6, .6), 'tub')
    bx(k, (-.5, .5), (2.38, 2.68), (.3, .42), 'shield')
    k.part('gun', (0, 2.46, .3), 'turret')
    cyl(k, (0, 2.46, .42), (0, 0, 1), .045, 1.2, 10, 'barrel')


def mule_ru(k):
    """圆加横：拉长的八边驾驶室，上半截的壁往里收，顶上压一块同形的厚顶甲；一整块往前收窄的鼻子；四只轮子上四道三折的平顶拱；三折的车首件；车尾横一只和轮距一样宽的圆桶。"""
    k.part('hull')
    wheels(k, 1.5, .6, .56, (1.8, -1.7))
    bx(k, (-.92, .92), (.42, 1.15), (-2.6, 2.5), 'chassis')
    slab(k, sym([(.55, 2.62), (.8, 2.4), (1.15, 1.1)]), .5, 1.45, 'nose')        # 鼻子：贴驾驶室处半宽 1.15，往前收到 0.8，盖顶 1.45，一整块
    for z in (1.8, -1.7):
        for s in S:
            fender(k, s * .95, s * 1.5, z, 1.25, .3, .4, .95)                    # 三折的平顶拱，板厚 0.3
    ram8(k, 1.45, 2.93, .45, .28, .35, .85)                                      # 三折的车首件
    slab(k, box8(1.4, -1.15, 1.15, .45), .55, 1.3, 'cab')                        # 八边的驾驶室：半宽 1.4，长 2.3，四角各切 0.45
    k.wedge([(x, y, z) for y, ring in ((1.3, box8(1.4, -1.15, 1.15, .45)), (1.8, box8(1.28, -1.03, 1.03, .38))) for x, z in ring], G, .03, 'cab.top')      # 1.3 以上的壁内收 0.12
    slab(k, box8(1.1, -.85, .85, .32), 1.8, 1.88, 'neck')
    slab(k, box8(1.5, -1.25, 1.25, .49), 1.88, 2.08, 'roof')                     # 同形的厚顶甲，四周多出 0.1，0.2 厚
    bx(k, (-1.15, 1.15), (1.0, 1.45), (-2.5, -1.0), 'bed')
    drumx(k, 1.36, -2.55, .32, 1.5, 'tail.drum')
    k.part('turret', (0, 2.08, 0), 'hull')
    cyl(k, (0, 2.08, 0), (0, 1, 0), .55, .28, 20, 'tub')
    bx(k, (-.45, .45), (2.36, 2.66), (.3, .42), 'shield')
    k.part('gun', (0, 2.46, .3), 'turret')
    cyl(k, (0, 2.46, .42), (0, 0, 1), .045, 1.2, 10, 'barrel')


# ---------- 游隼（武装直升机）：停在地上，地面是 y = 0 ----------
def owl_us(k):
    """方：宽肩的方机身、平直的厚短翼、方火箭箱、方尾梁；桅顶一只大鼓。"""
    k.part('body')
    bx(k, (-1.45, 1.45), (.62, 2.4), (-2.4, 3.0), 'body')                        # 宽 2.9
    bx(k, (-1.15, 1.15), (.62, 2.62), (3.0, 4.9), 'cockpit')
    bx(k, (-.9, .9), (.62, 1.7), (4.9, 5.9), 'nose')
    bx(k, (-1.25, 1.25), (2.4, 3.0), (-2.2, 1.8), 'engine')
    bx(k, (-3.7, 3.7), (1.45, 1.85), (-.3, 1.7), 'wing')                         # 弦长 2.0，厚 0.4
    for s in S:
        bx(k, (s * 2.35, s * 3.25), (.6, 1.45), (-.7, 1.9), 'pod')               # 0.9 × 0.85 × 2.6
    bx(k, (-.55, .55), (1.5, 2.4), (-7.6, -2.4), 'boom')                         # 方尾梁，宽 1.1
    bx(k, (-.2, .2), (1.3, 3.7), (-8.3, -7.1), 'fin')
    bx(k, (-1.7, 1.7), (2.2, 2.42), (-8.2, -7.3), 'stab')
    bx(k, (-.15, .15), (0, 1.5), (-6.9, -6.1), 'tail.leg')
    wheels(k, 1.5, .46, .42, (1.2,))
    cyl(k, (0, 3.0, 0), (0, 1, 0), .5, .55, 24, 'mast')
    blades(k, 3.42, 9.4, .35)
    cyl(k, (0, 3.55, 0), (0, 1, 0), .95, .6, 28, 'mast.drum')                    # 桅顶大鼓
    bx(k, (-.3, .3), (.24, .62), (4.0, 4.7), 'gun.box')
    cyl(k, (0, .42, 4.7), (0, 0, 1), .09, 1.2, 12, 'barrel')


def owl_ru(k):
    """圆加横：圆胖的梭形机身，背上压一块圆顶甲；上下两层旋翼；尾巴一根比机身宽的横梁，两头各一片圆端板。"""
    k.part('body')
    rings(k, [(.55, .5, 1.45, 5.8), (1.45, 1.05, 1.7, 2.8), (1.45, 1.05, 1.7, -1.6), (.6, .55, 1.95, -3.4)], 16, 'body')       # 宽 2.9、高 2.1
    rings(k, [(.6, .55, 1.95, -3.2), (.33, .33, 2.1, -7.6)], 12, 'boom')
    cyl(k, (0, 2.66, .2), (0, 1, 0), .9, .14, 20, 'neck')
    cyl(k, (0, 2.8, .2), (0, 1, 0), 1.3, .22, 28, 'roof')                        # 圆顶甲
    bx(k, (-2.9, 2.9), (1.5, 1.88), (.1, 1.9), 'wing')
    for s in S:
        cyl(k, (s * 2.45, 1.05, -.4), (0, 0, 1), .46, 2.5, 20, 'pod')            # 圆火箭筒
        cyl(k, (s * 2.2 if s > 0 else -2.42, 2.1, -7.25), (1, 0, 0), 1.05, .22, 28, 'end.plate')      # 圆端板
    bx(k, (-2.3, 2.3), (1.98, 2.22), (-7.9, -6.6), 'stab')                       # 尾巴的横梁：宽 4.6（机身 2.9）
    bx(k, (-.14, .14), (0, 1.9), (-6.8, -6.0), 'tail.leg')
    wheels(k, 1.2, .46, .42, (1.0,))
    cyl(k, (0, 3.02, .2), (0, 1, 0), .38, 1.5, 24, 'mast')
    for y, a in ((3.5, .35), (4.3, .35 + math.pi / 4)):                          # 上下两层旋翼
        k.part('body')
        for i in range(2):
            k.box((0, y, .2), (.5, .1, 9.4), G, .015, a + i * math.pi / 2, 0, 'blade')
    cyl(k, (0, .66, 4.2), (0, -1, 0), .4, .34, 20, 'gun.box')
    cyl(k, (0, .44, 4.3), (0, 0, 1), .09, 1.4, 12, 'barrel')


TYPES = {'anvil': {'us': anvil_us, 'ru': anvil_ru}, 'rain': {'us': rain_us, 'ru': rain_ru}, 'herd': {'us': herd_us, 'ru': herd_ru}, 'mule': {'us': mule_us, 'ru': mule_ru}, 'owl': {'us': owl_us, 'ru': owl_ru}}


def build(k):
    """当普通模型文件用（tools/blender.mjs clay_types --still --try）：环境变量 TYPE=行.列，如 herd.us。"""
    row, col = os.environ.get('TYPE', 'anvil.us').split('.')
    TYPES[row][col](k)
    for part, rot in REST.get(row, {}).items():
        k.parts[part][0].rotation_euler = (rot[0], -rot[2], rot[1])
    k.clay()


# ---------- 出格子 ----------
def make(K, bridge, row, col):
    """搭一格：亚洲型调现成的模型文件，另两型调上面的函数；都套白模。"""
    if col == 'cn':
        import importlib
        mod = importlib.import_module(row)
        meta = mod.META
        k = K.Kit(bridge, fine=meta.get('fine'))
        mod.build(k)
    else:
        meta = {'scale': 1.0, 'rest': REST.get(row, {})}
        k = K.Kit(bridge)
        TYPES[row][col](k)
    k.root.scale = (meta.get('scale', 1),) * 3
    for part, rot in meta.get('rest', {}).items():
        k.parts[part][0].rotation_euler = (rot[0], -rot[2], rot[1])
    k.clay()
    return k


def main():
    import time
    import bpy
    import numpy as np
    import kit as K
    job = json.load(open(sys.argv[sys.argv.index('--') + 1], encoding='utf-8'))
    sc = bpy.context.scene
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    p = bpy.context.preferences.addons['cycles'].preferences
    gpu = []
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
    sc.render.engine = 'CYCLES'
    c = sc.cycles
    c.device, c.samples, c.adaptive_threshold, c.use_denoising, c.denoiser, c.denoising_use_gpu = 'GPU', job.get('samples', 40), .02, True, 'OPENIMAGEDENOISE', True
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.time_limit = 4, 2, 2, 40
    sc.view_settings.view_transform, sc.view_settings.look = 'Standard', 'None'
    sc.render.image_settings.file_format, sc.render.image_settings.color_mode = 'PNG', 'RGBA'
    sc.render.film_transparent, sc.render.resolution_percentage = True, 100
    stage = bpy.data.collections.new('stage')
    sc.collection.children.link(stage)
    w = bpy.data.worlds.new('grey')
    if not w.node_tree:
        w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs['Color'].default_value, bg.inputs['Strength'].default_value = (.5, .52, .56, 1), job.get('sky', .5)
    sc.world = w
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    stage.objects.link(cam)
    sc.camera = cam
    sd = bpy.data.lights.new('sun', 'SUN')
    sd.energy, sd.angle, sd.color = job.get('sun', 3.2), math.radians(1.5), (1, .96, .9)
    sun = bpy.data.objects.new('sun', sd)
    stage.objects.link(sun)
    me = bpy.data.meshes.new('ground')
    me.from_pydata([(-200, -200, 0), (200, -200, 0), (200, 200, 0), (-200, 200, 0)], [], [(0, 1, 2, 3)])
    ground = bpy.data.objects.new('ground', me)
    stage.objects.link(ground)
    ground.is_shadow_catcher = True
    VIEWS = {'hero': {'az': 44, 'el': 13, 'lens': 80, 'margin': 1.04, 'size': (960, 540), 'ground': True}, 'hero0': {'az': 44, 'el': 13, 'lens': 80, 'margin': 1.04, 'size': (720, 405), 'ground': False}, 'top': {'az': 62, 'el': 55, 'lens': 300, 'margin': 1.04, 'size': (720, 480), 'ground': False}}
    for name, v in job.get('view', {}).items():
        VIEWS[name].update(v)

    def aim(view, pts):
        """按角度摆镜头，退到刚好装下取景框（照 stage.py 的 camera()）；太阳跟着镜头走，在画面右前上方。"""
        az, el = math.radians(view['az']), math.radians(view['el'])
        d = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))
        cam.data.lens, cam.data.clip_end = view['lens'], 2000
        q = d.to_track_quat('Z', 'Y')
        R = np.array(q.to_matrix())
        pts = pts @ R
        tx = 18 / view['lens'] / view['margin']
        ty = tx / (view['size'][0] / view['size'][1])
        mid = (pts.min(0) + pts.max(0)) / 2
        for _ in range(12):
            x, y, z = (pts - mid).T
            D = max((np.abs(x) / tx + z).max(), (np.abs(y) / ty + z).max())
            sx, sy = x / (D - z), y / (D - z)
            mid = mid + np.array([(sx.max() + sx.min()) / 2 * D, (sy.max() + sy.min()) / 2 * D, 0]) * .9
        cam.location = Vector(R @ (mid + np.array([0, 0, D])))
        cam.rotation_euler = q.to_euler()
        a, e = az + math.radians(job.get('sun_az', 62)), math.radians(job.get('sun_el', 40))
        to_sun = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
        sun.rotation_euler = to_sun.to_track_quat('Z', 'Y').to_euler()

    os.makedirs(job['out'], exist_ok=True)
    log = {}
    for row in job['rows']:
        hx, hy, z0, z1 = FRAME[row]
        box = np.array([K.P((x, y, z))[:] for x in (-hx, hx) for y in (0, hy) for z in (z0, z1)])
        for col in job['cols']:
            t = time.time()
            k = make(K, job['bridge'], row, col)
            bpy.context.view_layer.update()
            seen = [o for o in k.objs if not o.hide_render and len(o.data.vertices)]
            def span(objs):
                a = np.concatenate([np.array([(o.matrix_world @ v.co)[:] for v in o.data.vertices]) for o in objs])
                lo, hi = a.min(0), a.max(0)                                      # Blender 坐标 (x, -z, y) 换回游戏坐标
                return {'x': [round(float(lo[0]), 2), round(float(hi[0]), 2)], 'y': [round(float(lo[2]), 2), round(float(hi[2]), 2)], 'z': [round(float(-hi[1]), 2), round(float(-lo[1]), 2)]}
            thin = ('barrel', 'sleeve', 'brake', 'blade', 'antenna', 'whip', 'cuff', 'bore', 'gun.band', 'port', 'clamp')
            core = [o for o in seen if not any(o.name.startswith(n) for n in thin) and (o.parent.name.split('.')[0] not in ('gun', 'rotorL', 'rotorR') or row == 'mule')]
            dg = bpy.context.evaluated_depsgraph_get()
            tris = 0
            for o in seen:
                m = o.evaluated_get(dg).to_mesh()
                m.calc_loop_triangles()
                tris += len(m.loop_triangles)
            run = ('track', 'pads', 'wheel', 'tyre', 'rim', 'hub')               # 行走部分的零件另数：big 是大块的个数
            log[f'{row}.{col}'] = {'all': span(seen), 'core': span(core), 'blocks': len(seen), 'big': len([o for o in seen if o.name.split('.')[0] not in run]), 'tris': tris, 'build_s': round(time.time() - t, 1)}
            for name in job.get('views', ['hero', 'top']):
                v = VIEWS[name]
                aim(v, box)
                ground.hide_render = not v['ground']
                sc.render.resolution_x, sc.render.resolution_y = v['size']
                sc.render.filepath = os.path.join(job['out'], f'{row}-{col}-{name}.png')
                bpy.ops.render.render(write_still=True)
            log[f'{row}.{col}']['s'] = round(time.time() - t, 1)
            for o in list(k.col.objects):
                bpy.data.objects.remove(o)
            bpy.data.collections.remove(k.col)
            json.dump(log, open(job['log'], 'w', encoding='utf-8'), indent=1)
    print('DONE')


if __name__ == '__main__':
    main()
