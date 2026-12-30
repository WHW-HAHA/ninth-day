# 驮马（吉普，游戏里叫 mule）· 亚洲型 · 主页精细版。C-204。标杆是铁砧 v5（C-174）；用户 12-30：「装甲单位要突出厚重感」。
# 规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 1.2 节「精细版」、第 2.4 节和第 9 节（第 9 节优先）。尺寸就是游戏里的米（size = 1），落在第 3 节的外廓里：半宽 ≤ 1.50，z 从 -2.88 到 2.95。
# 它是吉普：没有履带、裙板、炮塔；四只大轮从侧面全露出来，前面引擎盖、中间驾驶室、后面车斗。
# 重量靠：站得宽（3.0，高宽比 0.69）；窗只留一条 0.18 高的暗缝，压在 0.22 厚的整块顶甲下面；窗下是 1.16 高的整面车门板；引擎盖是一整块往车头斜下去、往前收窄的厚板（亚洲型的楔）；
#   轮拱是四块 0.28 到 0.3 厚的实心拱，伸出车身，轮胎外侧面和它齐平；车头一根 0.46 高、中间平两边往后收的实心保险杠（和坦克、火箭车的铲同一家）。
# 和游戏里现在的低面数版（src/art/make/cars.js 的 makeMule）有意不同，低面数版重做时跟上：加宽、车轮加大、窗压成缝、机枪挡板坐进矮围圈；白斜条从车顶挪到引擎盖（车顶被围圈挡住，主页镜头里也看不见），车号从引擎盖挪到车顶前沿和车门。
# 给人尺度的东西聚在车门一处：门缝、门把手、踏板、车顶边的扶手；另有一根天线、一只警戒灯。
# 车身军绿，条和编号白色（rigWhite）；没有型号名、国别标记和旗徽。使用痕迹只有下面一截和轮子的浮土（kit.FINE）。白模：环境变量 CLAY=1。
# v4（C-207，美术评审 ART-716、730）：车头原来是一口大格栅加两块大白灯，像民用皮卡的「脸」。格栅收到 0.6 宽（车鼻板宽 1.6 的 38%）、三道 0.08 厚的装甲百叶；前灯换成通用的两格小灯（kit.lamps）。
#   胎肩花纹的做法并进了 kit.wheel(shoulder=True)，样子不变。别的没动。
import math
import os

from mathutils import Matrix, Vector

META = {'scale': 1.0, 'like': 'unit.mule.cn', 'fine': {'dust': (.28, .62)}}
NO = '526'                                                                       # 车号和现实里的型号无关；游戏参数里现在是 301，由主会话统一换
S = (-1, 1)
ROOF, BELT, TOP = 2.08, 1.68, .22                                                          # 车顶高、窗下沿、顶甲厚
R, TYRE, OUT = .6, .55, 1.5                                                      # 轮半径（直径是车顶高的 58%）、胎宽、轮胎和轮拱的外侧面
AX = (1.84, -1.84)
RING = (0, ROOF, -.38)                                                           # 武器站围圈的圆心
SLASH = (0, 2.02)                                                                # 白斜条中线过的一点 (x, z)


def hood(x, z):
    """引擎盖的面：风挡下沿（z 1.0，高 1.74）斜到车鼻（z 2.62，高 1.4）。"""
    return (x, 1.74 - (z - 1.0) * .21, z)


def side(s, z, y):
    """车门板的面：略往里收。"""
    return (s * (1.34 - (y - .52) * .06), y, z)


def body(k):
    k.part('hull')
    # 车底的盆、轮子之间的车身：深一档的芯，外面包厚板
    k.prism([(-.9, y, z) for z, y in ((-2.62, .56), (-2.3, .42), (2.3, .42), (2.6, .56), (2.6, 1.0), (-2.62, 1.0))], (1.8, 0, 0), 'greyDark', .02, 'tub')
    k.prism([(-.92, y, z) for z, y in ((-2.6, .95), (2.56, .95), (2.56, 1.2), (.95, 1.55), (-2.6, 1.3))], (1.84, 0, 0), 'greenDark', 0, 'core')
    k.box((0, 1.1, -.01), (2.4, 1.14, 1.9), 'greenDark', 0, name='cab.core')
    # 引擎盖：一整块 0.18 厚的板，往前收窄；前沿直落到保险杠的车鼻板
    top = k.plate([hood(-.8, 2.62), hood(.8, 2.62), hood(1.1, 1.0), hood(-1.1, 1.0)], (0, -.18, 0), 'green', .045, name='hood')
    hn = Vector((0, 1, .21)).normalized()
    k.bolts([Vector(hood(sx * x, z)) + hn * .004 for sx in S for x, z in ((.98, 1.12), (.72, 2.5))], hn, .036, .026)
    k.plate([(-.8, 1.36, 2.6), (.8, 1.36, 2.6), (.8, .8, 2.7), (-.8, .8, 2.7)], (0, 0, -.2), 'green', .045, name='nose')
    k.grille((-.3, 1.23, 2.627), (1, 0, 0), (0, -.56, .1), (.6, .3), (0, .176, .984), 3, 'greyDark')      # 三道 0.08 厚的装甲百叶，宽不到车鼻板的四成（v4，ART-716）
    # 保险杠：0.46 高的实心梁，中间平、两边往后收
    k.wedge([(sx * .86, y, z) for sx in S for y in (.38, .86) for z in (2.95, 2.56)], 'iron', .05, 'ram')
    for s in S:
        k.wedge([(s * x, y, z) for y in (.38, .86) for x, z in ((.88, 2.95), (1.49, 2.75), (1.49, 2.53), (.88, 2.56))], 'iron', .05, 'ram.side')
    for s in S:
        arches(k, s, top)
        # 车门板：0.2 厚的一整面，一道门缝；车号喷在后一半
        d = k.plate([side(s, -.95, .5), side(s, .95, .5), side(s, .95, BELT), side(s, -.95, BELT)], (-s * .2, 0, 0), 'green', .045, [(side(s, .12, .5), side(s, .12, BELT))], .03, 'greyDark', .1, 'door')
        k.number(d, NO, side(s, -.41, 1.12), (0, 0, -s), (0, 1, 0), .42)
        k.box((s * 1.1, .44, 0), (.4, .18, 1.9), 'greyDark', .03, name='sill')
        k.pipe([(s * 1.27, 1.38, .22), (s * 1.345, 1.38, .22), (s * 1.345, 1.38, .46), (s * 1.27, 1.38, .46)], .02, 'steel', .03, 8, 'door.grip')
        k.box((s * 1.4, .42, .54), (.2, .08, .72), 'gun', .012, name='step')
        for z in (.28, .8):
            k.box((s * 1.33, .45, z), (.14, .1, .06), 'gun', .008, name='step.arm')
    k.slash(top, SLASH, .58)


def arches(k, s, top):
    """轮拱：实心的厚拱，前面的顺着引擎盖往下斜，车灯埋在它的前脸上；后面的平顶，上面是车斗的墙。"""
    x0, x1 = s * .74, s * OUT
    f = [(1.0, .7), (1.0, 1.56), (2.2, 1.49), (2.66, 1.24), (2.72, .84), (2.53, .84), (2.5, .98), (2.16, 1.26), (1.52, 1.26), (1.19, .96), (1.19, .7)]
    k.prism([(x0, y, z) for z, y in f], (x1 - x0, 0, 0), 'green', .045, 'arch')
    r = [(-1.0, .7), (-1.0, 1.55), (-2.52, 1.55), (-2.74, 1.38), (-2.74, .84), (-2.53, .84), (-2.5, .98), (-2.16, 1.26), (-1.52, 1.26), (-1.19, .96), (-1.19, .7)]
    k.prism([(x0, y, z) for z, y in r], (x1 - x0, 0, 0), 'green', .045, 'arch')
    k.lamps((s * 1.14, 1.04, 2.715), aim=(s * .04, -.2, 1))


def cab(k):
    # 窗：一整圈暗缝，外面四角是厚柱子，后段是整面的厚板
    z0, z1, h = .92, .74, ROOF - TOP
    glass = lambda d, mat, name: k.wedge([(sx * (x - d), y, z) for sx in S for x, y, zz in ((1.2, BELT - .06, (z0 - d, -.96)), (1.14, h + .02, (z1 - d, -.96))) for z in zz], mat, 0, name)
    glass(.09, 'glass', 'slit')
    q = lambda y: (y - BELT) / (h - BELT)
    fx = lambda y: 1.2 - .06 * q(y)
    fz = lambda y: z0 - (z0 - z1) * q(y)
    for s in S:
        post = lambda xs, zs, name: k.wedge([(s * (fx(y) - dx), y, fz(y) - dz if front else dz) for y in (BELT - .04, h + .02) for dx in xs for dz, front in zs], 'green', .02, name)
        post((0, .26), ((0, True), (.17, True)), 'post')
        post((0, .2), ((.21, False), (.03, False)), 'post')
        post((0, .3), ((-.56, False), (-.98, False)), 'post')
    k.wedge([(x, y, fz(y) - d) for x in (-.07, .07) for y in (BELT - .04, h + .02) for d in (0, .16)], 'green', .02, 'post')
    k.box((0, 1.78, -.9), (2.2, .24, .18), 'green', .02, name='cab.back')
    # 顶甲：一整块 0.22 厚的板，前沿像帽檐一样压在窗缝上，前角切掉
    roof = k.plate([(-.96, ROOF, .86), (.96, ROOF, .86), (1.23, ROOF, .56), (1.23, ROOF, -1.02), (-1.23, ROOF, -1.02), (-1.23, ROOF, .56)], (0, -TOP, 0), 'green', .045, name='roof')
    k.number(roof, NO, (0, ROOF, .53), (-1, 0, 0), (0, 0, 1), .44)
    k.bolts([(sx * 1.13, ROOF + .004, z) for sx in S for z in (.46, -.92)], (0, 1, 0), .036, .026)
    k.pipe([(1.12, ROOF, .3), (1.12, ROOF + .13, .3), (1.12, ROOF + .13, -.42), (1.12, ROOF, -.42)], .022, 'steel', .06, 8, 'rail')


def bed(k):
    # 车斗：两面 0.2 厚的墙和一整块尾板，里面两只弹药箱露出斗沿
    k.box((0, 1.33, -1.85), (2.3, .1, 1.7), 'pitch', 0, name='bed.floor')
    for s in S:
        k.plate([(s * 1.3, 1.5, -1.04), (s * 1.27, 1.78, -1.04), (s * 1.27, 1.78, -2.7), (s * 1.3, 1.5, -2.7)], (-s * .2, 0, 0), 'green', .04, name='bed.wall')
    gate = k.plate([(-1.28, 1.78, -2.74), (1.28, 1.78, -2.74), (1.28, .86, -2.8), (-1.28, .86, -2.8)], (0, 0, .2), 'green', .045, [((-.62, 1.78, -2.74), (-.62, .86, -2.8)), ((.62, 1.78, -2.74), (.62, .86, -2.8))], .03, 'greyDark', .1, 'gate')
    k.number(gate, NO, (0, 1.34, -2.77), (-1, 0, 0), (0, 1, 0), .42)
    k.box((0, .64, -2.71), (2.9, .4, .32), 'iron', .05, name='rear.beam')
    for s in S:
        k.box((s * 1.08, 1.2, -2.79), (.2, .08, .05), 'amber', .01, name='tail')
        crate(k, 'crate' + ('0' if s < 0 else '1'), s * .53, 1.38, -1.88)


def crate(k, name, x, y, z, w=.96, h=.6, l=1.28):
    """弹药箱：钢箱、厚盖、一道白漆带、两道深色的箍、两只搭扣。"""
    k.part(name, (x, y, z), 'hull')
    k.box((x, y + h / 2 - .05, z), (w - .06, h - .1, l - .06), 'greenDark', .03, name='crate')
    lid = k.plate([(x - w / 2, y + h, z + l / 2), (x + w / 2, y + h, z + l / 2), (x + w / 2, y + h, z - l / 2), (x - w / 2, y + h, z - l / 2)], (0, -.14, 0), 'green', .035, name='crate.lid')
    k.band(lid, (x, y + h, z), (1, 0, 0), (0, 0, 1), w, .3)
    for s in S:
        k.box((x, y + h / 2 - .02, z + s * .42), (w + .02, h + .06, .09), 'gun', .012, name='crate.strap')
    k.part('hull')


def station(k):
    """武器站：0.3 高的八边矮围圈，三面挡板从圈里起，一挺机枪。顶高 2.7。"""
    k.part('turret', RING, 'hull')
    cx, y0, cz = RING
    p = lambda a, r, y: (cx + math.sin(a) * r, y, cz + math.cos(a) * r)
    for i in range(8):
        a, b = (i - .5) / 8 * math.tau + .012, (i + .5) / 8 * math.tau - .012
        k.wedge([p(t, r, y) for t in (a, b) for r, y in ((.6, y0 - .01), (.57, y0 + .3), (.45, y0 + .3), (.45, y0 - .01))], 'green', .025, 'tub')
    k.lathe((cx, y0, cz), (0, 1, 0), [(.45, .02), (0, .02)], 'pitch', 24, name='tub.floor')
    k.lathe((cx, y0, cz), (0, 1, 0), [(.2, 0), (.16, .28), (0, .28)], 'gun', 24, name='pedestal')
    for s in S:
        f = lambda x, y: (s * x, y, cz + .43 - (y - 2.2) * .3)
        k.plate([f(.1, 2.39), f(.38, 2.39), f(.36, 2.7), f(.1, 2.7)], (0, 0, -.1), 'green', .025, name='shield')
        k.plate([f(.4, 2.4), (s * .56, 2.4, cz + .04), (s * .53, 2.64, cz - .03), f(.38, 2.7)], (-s * .1, 0, -.03), 'green', .025, name='shield.side')
    k.part('gun', (0, 2.46, cz), 'turret')
    k.box((0, 2.5, cz + .34), (.21, .3, .3), 'greyDark', .03, name='mantlet')
    k.box((0, 2.45, cz - .12), (.17, .2, .8), 'gun', .02, name='receiver')
    k.box((-.24, 2.4, cz - .02), (.26, .28, .46), 'greenDark', .025, name='ammo')
    k.lathe((0, 2.48, cz + .5), (0, 0, 1), [(.06, 0), (.06, .5), (.04, .54), (0, .54)], 'greyDark', 24, name='jacket')
    k.lathe((0, 2.48, cz + .5), (0, 0, 1), [(.025, .5), (.025, 1.2), (.036, 1.21), (.036, 1.36), (.018, 1.362)], 'gun', 20, name='barrel', open_=True)
    k.part('hull')
    k.beacon((.98, ROOF, -.8), .62)
    k.lathe((1.17, 1.78, -2.5), (0, 1, 0), [(.055, 0), (.055, .06), (.03, .08), (.03, .2), (.012, .24), (.007, 1.45), (0, 1.45)], 'gun', 12, name='antenna')


def wheels(k):
    UP = R + .02                                                                 # 轴高：花纹高出胎面 2 厘米，刚好踩在地上；胎外侧面收 3 厘米，凸出来的轮毂正好到 1.5
    for i, z in enumerate(AX):
        k.part('hull')
        k.lathe((-1.1, UP, z), (1, 0, 0), [(.13, 0), (.13, 2.2)], 'gun', 16, name='axle')
        for s in S:
            k.part(f'wheel{i}' + ('L' if s < 0 else 'R'), (s * (OUT - .03 - TYRE / 2), UP, z))
            k.wheel((s * (OUT - .03), UP, z), s, R, TYRE, lugs=30, shoulder=True)      # 顺着胎肩的花纹：原来在这个文件的 lugs()，C-207 并进 kit.wheel


def build(k):
    k.part('hull')
    body(k)
    cab(k)
    bed(k)
    station(k)
    wheels(k)
    if os.environ.get('CLAY'):
        k.clay()
