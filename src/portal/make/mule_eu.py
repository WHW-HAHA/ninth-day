# 驮马（吉普）· 欧洲型 · 主页精细版（C-258）。大形、主尺寸、部件名照用户 12-30 点过头的白模 v3（types_eu_v3.py 的 mule_eu，图 types-eu-v3-sheet.jpg 第四行）；这里换成能看近景的板、缝、漆、灯。
# 标杆是铁砧 v5（anvil-v5-compare-v3.jpg 右列）；规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 1.2、2.4 节。尺寸就是游戏里的米（size = 1）。x 右、y 上、z 朝前。
# 它是吉普：没有履带、裙板、炮塔；四只大轮顶在四角，从侧面全露出来，轮胎外侧面比车身靠外 0.19。
# 重量靠：上半截内收的整壳乘员舱、窗只是压在厚框里的窄缝；0.1 厚的车门板挂在壳外面；0.28 厚的三折轮拱和车身连成一体；一整块凸起的引擎盖板；整根的深色车首梁；底下是深一档的 V 形车底。
# 和白模不同的只有一处：车头的格栅从 1.2 宽收到 0.78（车鼻宽的 38%），两边各一块厚甲。美术评审 ART-716 定过格栅不超过四成，宽了像民用皮卡的脸。
# 白斜条一道，从左后往右前斜过引擎盖；车号在车门；门板、引擎盖板、机枪挡板用暗一档的漆，白字白条和墙前面的挡板在夜里才分得出；弹药箱盖各一道白带。没有型号名、厂标、国别标记、旗帜和徽章。使用痕迹只有浮土和车首梁下沿的一道灰。
# 漆：欧洲型是偏蓝的灰（用户 12-30 给照片定的），色值只在 livery.py，主色写 green、暗块写 greenDark。共用件（窗、扶手、按扣、摄像头、并排摆车）从 rain_eu.py 来。环境变量同 rain_eu.py：CLAY=1、OLD=1、PAIR=anvil | mule、GAP=米。
import math
import os
import sys

from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from livery import coat                                                          # noqa: E402
from rain_eu import bx, camera_pod, ext, faces, finish, grab, latch, tow, window      # noqa: E402

META = {'scale': 1.0, 'like': 'unit.mule.ru', 'fine': {'dust': (.28, .64)}}
NO = '384'                                                                       # 车号，和现实里的型号无关
S = (-1, 1)
ROOF, R, OUT = 2.08, .6, 1.47
AX = (1.8, -1.7)
SLASH, SLASH_W = (0, 1.74), .6                                                   # 白斜条中线过的一点 (x, z)、条宽


def body(k):
    k.part('hull')
    bx(k, (-.9, .9), (.45, .92), (-2.6, 2.5), 'greyDark', .03, 'chassis')
    ext(k, [(-.72, .5), (-1.38, 1.0), (1.38, 1.0), (.72, .5)], -1.05, 1.05, 'greenDark', 1, .03, 'cell.keel')      # V 形车底
    bx(k, (-1.36, 1.36), (.98, 1.46), (-1.05, 1.05), 'greenDark', .02, 'cell.core')
    # 上半截：一只内收的整壳，一道竖的门缝绕过两侧和车顶
    up = k.wedge([(s * 1.4, 1.45, z) for s in S for z in (-1.05, 1.05)] + [(s * 1.22, ROOF, z) for s in S for z in (-.95, .72)], 'green', .045, 'cell.upper')
    lean = Vector((.63, .18, 0)).normalized()                                    # 侧墙的朝向：内收 16 度
    at = lambda s, y, z: Vector((s * (1.4 - (y - 1.45) * .18 / .63), y, z))
    for s in S:
        n = Vector((s * lean.x, lean.y, 0))
        for z in (-.12, -.86):
            k.groove(up, at(s, 1.42, z), at(s, 1.99 if z == -.12 else 2.1, z), .026, .05, n)
        k.groove(up, at(s, 1.99, -.875), at(s, 1.99, .9), .026, .05, n)
        for z in (.27, -.49):
            window(k, at(s, 1.74, z), (0, 0, -s), (-s * .18, .63, 0), n, .56, .28, .056, .05)
        # 车门：两扇 0.1 厚的板挂在壳外面，车号在后一扇
        x = s * 1.45
        d = k.plate([(x, .98, -.98), (x, .98, .98), (x, 1.45, .98), (x, 1.45, -.98)], (-s * .11, 0, 0), 'greenDark', .045, [((x, .9, -.12), (x, 1.5, -.12))], .03, 'greyDark', .1, 'door')
        k.number(d, NO, (x, 1.215, -.52), (0, 0, -s), (0, 1, 0), .35)
        k.bolts([(x, y, z) for y in (1.04, 1.39) for z in (.92, -.92)], (s, 0, 0), .036, .026)
        for z, w in ((.02, .2), (-.24, 0)):
            if w:
                grab(k, (x, 1.33, z), (x, 1.33, z + w), (s, 0, 0), .05, .016)
        for y in (1.1, 1.3):                                                     # 前门的两只外露铰链
            bx(k, (s * 1.43, s * 1.475), (y - .035, y + .035), (.8, 1.0), 'greenDark', .012, 'hinge')
        bx(k, (s * 1.08, s * 1.44), (.56, .64), (-.85, .85), 'gun', .015, 'step')
        for z in (-.7, 0, .7):
            bx(k, (s * .8, s * 1.4), (.6, .72), (z - .05, z + .05), 'greyDark', .015, 'step.arm')
        # 前风挡两格
        window(k, (s * .585, 1.79, .872), (1, 0, 0), (0, .63, -.33), (0, .33, .63), 1.04, .4, .085, .06, s)
        camera_pod(k, (s * 1.25, 1.97, .7), s)
        grab(k, (s * 1.12, ROOF, .28), (s * 1.12, ROOF, -.42), (0, 1, 0), .1, .02)


def nose(k):
    """短鼻子：比两肩高一截，盖板是一整块凸起的厚板，前脸直落。"""
    k.part('hull')
    k.wedge([(s * 1.02, y, z) for s in S for y, z in ((.9, 1.05), (1.6, 1.05), (1.4, 2.4), (.8, 2.55), (1.22, 2.55))], 'green', .045, 'hood')
    hy = lambda z, d=0: 1.6 - (z - 1.05) * .2 / 1.35 + d
    hn = Vector((0, 1, .148)).normalized()
    top = faces([(-1.02, hy(1.08), 1.08), (1.02, hy(1.08), 1.08), (1.02, hy(2.4), 2.4), (-1.02, hy(2.4), 2.4)])
    pan = k.plate([(-.74, hy(1.16, .08), 1.16), (.74, hy(1.16, .08), 1.16), (.74, hy(2.12, .08), 2.12), (.56, hy(2.3, .08), 2.3), (-.56, hy(2.3, .08), 2.3), (-.74, hy(2.12, .08), 2.12)], tuple(-hn * .14), 'greenDark', .045, name='hood.panel')
    k.slash(top + pan, SLASH, SLASH_W)
    k.bolts([Vector((sx * x, hy(z, .082), z)) for sx in S for x, z in ((.66, 1.24), (.66, 2.06))], hn, .036, .026)
    for s in S:
        latch(k, (s * .74, hy(1.65, .05), 1.65), (s, 0, 0), (0, 1, 0), .9)
        # 前脸：格栅两边各一块厚甲，灯井开在它外沿
        k.plate([(s * .42, .92, 2.62), (s * .63, .92, 2.62), (s * .63, 1.19, 2.62), (s * .42, 1.19, 2.62)], (0, 0, -.1), 'green', .035, name='nose.plate')
        k.lamps((s * .82, 1.05, 2.575), aim=(s * .04, -.2, 1))
        # 轮拱：车身上三折的梯形口，0.28 厚，和车身连成一体
        k.prism([(s * 1.0, y, z) for z, y in ((1.07, .95), (1.1, .95), (1.45, 1.3), (2.15, 1.3), (2.5, .95), (2.62, .95), (2.62, 1.12), (2.24, 1.5), (1.07, 1.5))], (s * .28, 0, 0), 'green', .045, 'shoulder')
        k.prism([(s * 1.0, y, z) for z, y in ((-1.12, 1.07), (-1.35, 1.3), (-2.05, 1.3), (-2.4, .95), (-2.8, .95), (-2.8, 1.33), (-1.12, 1.33))], (s * .28, 0, 0), 'green', .045, 'shoulder.rear')
        for z0, z1 in ((1.1, 2.3), (-2.3, -1.15)):                                # 轮井的内壁
            bx(k, (s * .88, s * 1.02), (.7, 1.3), (z0, z1), 'pitch', 0, 'well')
        tow(k, s * .62, .64, 2.93)
    k.grille((-.35, 1.17, 2.565), (1, 0, 0), (0, -1, 0), (.7, .26), (0, 0, 1), 3, 'greyDark')
    bx(k, (-.9, .9), (.45, .9), (2.3, 2.62), 'greyDark', .03, 'skid')
    k.ram(-1.5, 1.5, .42, .82, 2.93, .32, 3, 0.0, .35, 1.9, 'iron', 3.0)


def bed(k):
    """车尾单独的一只短货斗：和乘员舱隔一道缝，两只弹药箱露出斗沿，车尾挂一只备胎。"""
    k.part('hull')
    bx(k, (-1.28, 1.28), (1.33, 1.56), (-2.42, -1.12), 'greenDark', .035, 'bed')
    bx(k, (-1.0, 1.0), (.86, 1.34), (-2.5, -1.14), 'greyDark', .02, 'bed.under')
    for s in S:
        x = s * 1.29
        k.plate([(x, 1.5, -2.42), (x, 1.5, -1.12), (x, 1.87, -1.12), (x, 1.87, -2.42)], (-s * .18, 0, 0), 'green', .045, [((x, 1.4, -1.77), (x, 1.9, -1.77))], .026, name='bed.side')
        for z in (-1.45, -2.1):
            latch(k, (x, 1.52, z), (s, 0, 0))
        crate(k, s * .53)
        bx(k, (s * 1.02, s * 1.28), (1.0, 1.12), (-2.83, -2.8), 'amber', 0, 'tail')
        bx(k, (s * .5, s * .7), (.52, .8), (-2.74, -2.45), 'greyDark', .02, 'bar.arm')
    k.plate([(-1.12, 1.87, -2.42), (1.12, 1.87, -2.42), (1.12, 1.4, -2.42), (-1.12, 1.4, -2.42)], (0, 0, .14), 'green', .04, name='tailgate')
    bx(k, (-1.45, 1.45), (.5, .86), (-2.88, -2.72), 'iron', .04, 'rear.bar')
    # 备胎：轴朝后，挂在尾板上
    o, ax = Vector((.45, 1.6, -2.44)), (0, 0, -1)
    k.lathe(o, ax, [(.3, .39), (.5, .41), (.55, .35), (.55, .25), (.535, .24), (.535, .21), (.55, .2), (.55, .1), (.5, .04), (.3, .04)], 'rubber', 36, name='spare', open_=True, turn=True)
    k.lathe(o, ax, [(.33, .39), (.31, .4), (.31, .37), (.26, .29), (.14, .29), (.13, .36), (0, .36)], 'greyDark', 30, name='spare.rim', open_=True)
    k.bolts([o + Vector((math.cos(a) * .2, math.sin(a) * .2, -.29)) for a in (i / 6 * math.tau for i in range(6))], ax, .044, .034)
    g = math.tau * .55 / 26 * .3
    lug = k.prism([(-g, .53, -.05), (g, .53, -.05), (g, .53, -.19), (-g, .53, -.19)], (0, .035, 0), 'rubber', 0, 'lug')
    from mathutils import Matrix
    k.copies(lug, [Matrix.Translation((o.x, o.y, o.z + dz)) @ Matrix.Rotation((i + ph) / 26 * math.tau, 4, 'Z') for i in range(26) for dz, ph in (((-.21, 0),) if k.flat else ((-.21, 0), (-.01, .5)))], 'spare.lugs')


def crate(k, x):
    """弹药箱：钢箱、0.1 厚的盖、一道白带、两道深色的箍。"""
    z0, z1, w = -2.26, -1.3, .92
    bx(k, (x - w / 2 + .03, x + w / 2 - .03), (1.5, 1.98), (z0 + .03, z1 - .03), 'greenDark', .03, 'crate')
    lid = k.plate([(x - w / 2, 2.06, z0), (x + w / 2, 2.06, z0), (x + w / 2, 2.06, z1), (x - w / 2, 2.06, z1)], (0, -.12, 0), 'green', .04, name='crate.lid')
    k.band(lid, (x, 2.06, (z0 + z1) / 2), (1, 0, 0), (0, 0, 1), w, .2)
    for z in (z0 + .16, z1 - .16):
        bx(k, (x - w / 2 - .015, x + w / 2 + .015), (1.55, 2.078), (z - .04, z + .04), 'gun', .012, 'crate.strap')


def station(k):
    """车顶武器站：0.28 高的八边装甲围圈（八块，块间留缝），里面一座遥控机枪，前面两片成箭头的厚挡板。直径 1.12，不是炮塔。"""
    k.part('turret', (0, ROOF, 0), 'hull')
    p = lambda a, r, y: (math.sin(a) * r, y, math.cos(a) * r)
    for i in range(8):
        a, b = (i - .5) / 8 * math.tau + .014, (i + .5) / 8 * math.tau - .014
        k.wedge([p(t, r / math.cos(math.pi / 8), y) for t in (a, b) for r, y in ((.52, ROOF - .01), (.5, ROOF + .28), (.38, ROOF + .28), (.38, ROOF - .01))], 'green', .03, 'tub')
    k.lathe((0, ROOF, 0), (0, 1, 0), [(.4, .05), (0, .05)], 'pitch', 16, name='tub.floor')
    k.lathe((0, ROOF, 0), (0, 1, 0), [(.24, 0), (.24, .2), (.17, .24), (.17, .32), (0, .32)], 'gun', 24, name='pedestal')
    y = 2.36
    for s in S:
        k.wedge([(s * a, yy, b) for yy in (y, y + .32) for a, b in ((.1, .5), (.1, .4), (.52, .2), (.52, .3))], 'greenDark', .035, 'rws.shield')
        bx(k, (s * .125, s * .165), (y - .06, y + .2), (-.16, .22), 'greyDark', .015, 'rws.yoke')
    bx(k, (.17, .43), (y, y + .26), (-.25, .12), 'greenDark', .03, 'rws.ammo')
    bx(k, (.16, .44), (y + .2, y + .275), (-.26, .13), 'greyDark', .015, 'rws.ammo.lid')
    bx(k, (-.41, -.17), (y + .02, y + .27), (-.12, .14), 'greyDark', .03, 'rws.sight')
    bx(k, (-.37, -.21), (y + .07, y + .22), (.13, .155), 'glass', 0, 'rws.glass')
    k.part('gun', (0, 2.46, .3), 'turret')
    bx(k, (-.105, .105), (y, y + .21), (-.27, .3), 'gun', .025, 'receiver')
    k.lathe((0, 2.46, .28), (0, 0, 1), [(.062, 0), (.062, .46), (.044, .5), (0, .5)], 'greyDark', 18, name='jacket')
    k.lathe((0, 2.46, .3), (0, 0, 1), [(.03, .4), (.03, 1.04), (.046, 1.05), (.046, 1.2), (.022, 1.2), (.022, 1.1)], 'gun', 18, name='barrel', open_=True)
    k.part('hull')
    k.beacon((.84, ROOF, -.7), .56)
    k.lathe((1.08, ROOF, -.86), (0, 1, 0), [(.05, 0), (.05, .06), (.028, .08), (.028, .2), (.012, .24), (.007, 1.1), (0, 1.1)], 'gun', 10, name='antenna')


def wheels(k):
    up = R + .02
    for i, z in enumerate(AX):
        k.part('hull')
        k.lathe((-1.1, up, z), (1, 0, 0), [(.12, 0), (.12, 2.2)], 'gun', 14, name='axle')
        for s in S:
            k.part(f'wheel{i}' + ('L' if s < 0 else 'R'), (s * (OUT - .28), up, z), 'hull')
            k.wheel((s * OUT, up, z), s, R, .56, nuts=0 if k.flat else 8, lugs=22 if k.flat else 30, shoulder=True)
    k.part('hull')


def build(k):
    coat(k, 'eu')                                                                # 欧洲：偏蓝的灰。色值只在 livery.py
    if os.environ.get('OLD'):                                                    # v3 白模，同一个舞台同一个机位
        import types_eu_v3
        types_eu_v3.mule_eu(k)
        k.clay()
        return
    body(k)
    nose(k)
    bed(k)
    station(k)
    wheels(k)
    finish(k)
