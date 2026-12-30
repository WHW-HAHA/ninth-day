# 牧犬（步兵车）· 欧洲型 · 主页精细版（C-257）。白模是用户点过头的 types_eu_v3.py 的 herd_eu()（图 types-eu-v3-sheet.jpg 第二行），大形、比例、姿态照它；这里换成能看近景的板、缝、漆、灯和小件。
# 标杆是铁砧 v5（anvil-v5-compare-v3.jpg 右列）；规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 1.2 节、2.3 节。尺寸就是游戏里的米。x 右、y 上、z 朝前；行车方向的右侧是负 x。
# 一眼是这一家：平板加一道连成一体的切角（舱顶、侧模块、炮塔都切同一个角度）、挂上去的厚模块、箭头炮塔。没有型号名、厂标、国徽、旗帜；条和编号一律白色。
#
# 和亚洲型拉开（白模在 64 像素、俯 55 度时最弱的一辆），只用真车本来就有的东西，和白模不同的就是这四处：
#   1. 车头：两只角切得更深，首上板的前沿和车首件一起切（原来只有车首件往后收 0.4，现在 0.75），俯视是半个六边形；亚洲型是一把平铲。
#   2. 车尾：跳板往里缩，两只尾箱之间的凹口从 0.46 加深到 0.95，宽 1.96；亚洲型是一条直边。
#   3. 导弹箱：从炮塔正侧面挪到右后角并抬高 0.2（真车是从炮塔后部升起来的），侧面那个凸起不再和亚洲型在同一个位置。
#   4. 顶面大块：首上板右半整块深色百叶，左半是驾驶员舱盖和白斜条。
# 行走部分：主动轮抬高、往后让 0.24，给切掉的车头角；负重轮仍是六对，白模里后两对的胶圈是叠着的，这里排开了。
#
# 漆：欧洲型底色 tokens.rigRu / rigRuDark。kit.MAT 里现在只有亚洲型的两种绿，coat() 在内存里加两种材质并把 green、greenDark 换过去，不改 kit.py。
# 文件前半是欧洲型几辆车共用的件（coat、slope、shackle、scope、smokes、rail、latch），铁砧欧洲型做的时候直接 import，不要再写一份。
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from mathutils import Matrix, Vector                                             # noqa: E402

import kit as K                                                                  # noqa: E402
import types_eu_v3 as E                                                          # noqa: E402  只读：箭头炮塔、切角板这些白模通用件

META = {'scale': 1.0, 'like': 'unit.herd.ru', 'fine': {'dust': (.3, .66)}}
S = (-1, 1)
NO = '425'
W = 4.1


# ---------- 欧洲型共用 ----------
def coat(k):
    """换上欧洲型的底色：之后 build 里写的 green、greenDark 都是深军绿。"""
    for a, tok, hx, r in (('eu.green', 'rigRu', '#4a5038', .78), ('eu.greenDark', 'rigRuDark', '#363b29', .8)):
        K.MAT[a] = (k.tokens.get(tok, hx), r, .0, 'paint', 'tokens.' + tok + '（载具底色·欧洲）')
        if a not in K.DUSTY:
            K.DUSTY = K.DUSTY + (a,)
    own = type(k).mat
    k.mat = lambda n: own(k, {'green': 'eu.green', 'greenDark': 'eu.greenDark'}.get(n, n))
    return k


def slope(at, a):
    """斜板上的局部坐标：x 右、y 垂直板面朝外、z 顺着板往前下。返回把 (x, y, z) 换成整车坐标的函数；a 是坡度（弧度）。"""
    m = Matrix.Translation(at) @ Matrix.Rotation(a, 4, 'X')
    return lambda x, y, z: m @ Vector((x, y, z))


def slab(k, f, x, y, z, mat='green', bev=.02, name='slab', cut=0):
    """局部坐标里的一个方块，x、y、z 各给 (小, 大)；cut：朝外那一面四边收进去多少（切角盖板）。"""
    pts = [f(q, y[0], w) for q in x for w in z] + [f(q + (cut if i == 0 else -cut), y[1], w + (cut if j == 0 else -cut)) for i, q in enumerate(x) for j, w in enumerate(z)]
    if cut:
        pts += [f(q, y[1] - cut, w) for q in x for w in z]
    return k.wedge(pts, mat, bev, name)


def shackle(k, at, s=1.0):
    """拖车环：两片耳板夹一只粗环，挂在车首件或车尾，朝 +z。"""
    x, y, z = at
    for q in S:
        k.box((x + q * .075 * s, y, z + .05 * s), (.045 * s, .16 * s, .14 * s), 'gun', .008, name='tow.ear')
    k.lathe((x - .12 * s, y + .01, z + .075 * s), (1, 0, 0), [(.032 * s, 0), (.032 * s, .24 * s)], 'steel', 14, name='tow.pin')
    k.pipe([(x - .04 * s, y, z + .08 * s), (x - .075 * s, y - .13 * s, z + .11 * s), (x - .04 * s, y - .21 * s, z + .12 * s), (x + .04 * s, y - .21 * s, z + .12 * s), (x + .075 * s, y - .13 * s, z + .11 * s), (x + .04 * s, y, z + .08 * s)], .024 * s, 'steel', .05 * s, 10, 'tow.ring')


def scope(k, f, x, w=.2, z=0.0):
    """一只潜望镜：f 是 slope() 给的局部坐标，朝 +z。"""
    slab(k, f, (x - w / 2, x + w / 2), (-.01, .12), (z - .07, z + .05), 'greenDark', .015, 'periscope')
    slab(k, f, (x - w / 2 + .025, x + w / 2 - .025), (.035, .098), (z + .045, z + .058), 'glass', 0, 'periscope.glass')


def smokes(k, a, b, n, d, r=.05):
    """一斜排发烟弹筒：从 a 到 b 排 n 只，朝 d。"""
    a, b, d = Vector(a), Vector(b), Vector(d).normalized()
    for i in range(n):
        c = a.lerp(b, i / (n - 1))
        k.lathe(c - d * .02, d, [(r, 0), (r, .2), (r * .8, .2), (r * .8, .1), (0, .1)], 'gun', 16, name='smoke')


def rail(k, a, b, up, r=.02):
    """一根扶手：两头弯下去接在板上。"""
    a, b, up = Vector(a), Vector(b), Vector(up)
    k.pipe([a, a + up, b + up, b], r, 'steel', .05, 8, 'rail')


def latch(k, at, s):
    """箱盖上的扣：侧面（x 朝 s）的一只小方扣。"""
    x, y, z = at
    k.box((x + s * .012, y, z), (.03, .13, .09), 'gun', .006, name='latch')


# ---------- 车体 ----------
RUN = [(2.2, .64, .35, True), (-3.18, .62, .36, True)] + [(1.46 - i * .778, .49, .368) for i in range(6)]      # 履带前沿 2.68，后沿 -3.66
TX, TW = 1.46, .88
Z0, SL = 1.1, .346                                                               # 首上板从舱顶前沿开始，每米落 0.346（19 度）
A = math.atan(SL)
DECK, HW, CH = 1.85, 1.75, .23                                                   # 舱顶高、舱半宽、切角
RAMP = -2.75                                                                     # 跳板的外面在哪：两只尾箱伸到 -3.7
on = lambda x, z, lift=0.0: Vector((x, DECK - SL * (z - Z0), z)) + Vector((0, math.cos(A), math.sin(A))) * lift
MODS = [(-3.68, -1.92), (-1.86, -.42), (-.36, 1.08)]


def hull(k):
    k.part('hull')
    k.prism([(-.98, y, z) for z, y in ((RAMP + .16, .44), (2.4, .42), (3.12, .92), (3.12, 1.04), (RAMP + .16, 1.16))], (1.96, 0, 0), 'greenDark', .03, 'tub')
    # 深一档的芯：舱体和首上，外面包厚板
    k.wedge([(s * x, y, RAMP + .12) for s in S for x, y in ((1.68, 1.14), (1.68, 1.56), (1.45, 1.79))] + [(s * x, y, 1.1) for s in S for x, y in ((1.68, 1.14), (1.68, 1.56), (1.45, 1.79))], 'greenDark', 0, 'core')
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((1.68, 1.05, 1.0), (1.68, 1.56, 1.0), (1.45, 1.79, 1.1), (1.68, 1.05, 2.58), (1.68, 1.26, 2.58), (.9, 1.05, 3.08), (.9, 1.09, 3.08))], 'greenDark', 0, 'core.front')
    # 首上板：一整块 0.16 厚，前沿两只角切掉；中间一道竖缝，百叶和驾驶员各占一半，车鼻一条单独的横板
    tops = k.plate([on(-1.52, 1.12), on(1.52, 1.12), on(1.75, 2.6), on(.95, 3.15), on(-.95, 3.15), on(-1.75, 2.6)], tuple(Vector((0, -math.cos(A), -math.sin(A))) * .16), 'green', .035,
                   [(on(0, 1.1), on(0, 2.72)), (on(-2, 2.74), on(2, 2.74))], .028, name='glacis')
    n = Vector((0, math.cos(A), math.sin(A)))
    k.bolts([on(s * x, z, .003) for s in S for x, z in ((1.42, 1.24), (1.52, 2.62), (.12, 2.84), (.82, 3.03))], n, .036, .026)
    for s in S:                                                                  # 首上两边的切角：从舱顶的切角一直收到车头角，和侧面连成一体
        k.plate([(s * 1.75, 1.62, 1.12), (s * 1.54, 1.83, 1.12), (s * 1.75, 1.35, 2.52)], (-s * .1, -.1, 0), 'green', .02, name='glacis.cham')
    # 百叶：右半一整块，动力在前
    for x0 in (-1.33, -.70):
        k.grille(on(x0, 1.38, .01), (1, 0, 0), (0, -math.sin(A), math.cos(A)), (.55, 1.22), n, 9, 'greyDark')
    # 驾驶员：滑开的厚盖、三只潜望镜、一只把手
    f = slope(on(.8, 1.93), A)
    slab(k, f, (-.4, .4), (-.02, .055), (-.4, .3), 'green', .02, 'hatch.driver')      # 只高出 5 厘米：白斜条从首上板连过盖子不断开
    lid = [K.Panel([f(x, .055, z) for x, z in ((-.39, -.39), (.39, -.39), (.39, .29), (-.39, .29))], n)]
    for x, z, w in ((-.24, .42, .2), (0, .45, .22), (.24, .42, .2)):
        scope(k, f, x, w, z)
    for x in (-.22, .22):
        slab(k, f, (x - .07, x + .07), (0, .1), (-.5, -.36), 'greenDark', .012, 'hatch.hinge')
    k.pipe([f(-.12, .055, .2), f(-.12, .12, .2), f(.12, .12, .2), f(.12, .055, .2)], .015, 'steel', .03, 8, 'handle')
    # 舱顶：炮塔周围一块，后面两扇长盖板；两边一道通长的切角板，缝和侧模块对齐
    zc = [(-1.89), (-.39)]
    tops += k.plate([(-1.52, DECK, 1.1), (1.52, DECK, 1.1), (1.52, DECK, RAMP), (-1.52, DECK, RAMP)], (0, -.12, 0), 'green', .03, [((-2, DECK, -1.28), (2, DECK, -1.28))], .028, name='roof')
    lids = []
    for s in S:
        c = k.plate([(s * 1.53, DECK - .01, 1.1), (s * 1.53, DECK - .01, -3.7), (s * 1.75, 1.63, -3.7), (s * 1.75, 1.63, 1.1)], (-s * .09, -.09, 0), 'green', .02, [((s * 1.4, 2.0, z), (s * 1.8, 1.6, z)) for z in zc], .028, name='cham')
        tops += c
        slab(k, slope((0, DECK, 0), 0), tuple(sorted((s * .025, s * 1.08))), (0, .12), (RAMP + .12, -1.4), 'green', .025, 'roof.lid', .03)
        lids.append(K.Panel([Vector((s * x, DECK + .12, z)) for x, z in ((.06, -1.44), (1.04, -1.44), (1.04, RAMP + .16), (.06, RAMP + .16))], Vector((0, 1, 0))))
        for z in (-1.68, -2.36):
            k.box((s * 1.14, DECK + .05, z), (.16, .1, .22), 'gun', .012, name='lid.hinge')
        rail(k, (s * .95, DECK + .12, -1.86), (s * .95, DECK + .12, -2.18), (0, .08, 0), .017)
        # 尾箱：跳板两边各一只，伸出去 0.95，俯视车尾是一个凹口
        k.wedge([(s * x, y, z) for x, y in ((.98, .96), (1.72, .96), (1.72, 1.6), (1.5, 1.82), (.98, 1.82)) for z in (-3.7, RAMP - .02)], 'greenDark', .03, 'tail.box')
        k.plate([(s * .98, DECK, RAMP - .03), (s * 1.51, DECK, RAMP - .03), (s * 1.51, DECK, -3.7), (s * .98, DECK, -3.7)], (0, -.1, 0), 'green', .025, name='tail.lid')
        k.plate([(s * 1.02, 1.0, -3.71), (s * 1.66, 1.0, -3.71), (s * 1.66, 1.56, -3.71), (s * 1.02, 1.56, -3.71)], (0, 0, .06), 'green', .02, name='tail.door')
        k.box((s * 1.5, 1.68, -3.71), (.2, .08, .04), 'amber', 0, name='tail')
        k.box((s * 1.2, 1.3, -3.725), (.05, .12, .03), 'gun', .006, name='latch')
        k.box((s * TX, .72, -3.68), (.86, .5, .06), 'rubber', .01, name='mudflap')
    k.number(lids, NO, (0, DECK + .12, -2.02), (-1, 0, 0), (0, 0, 1), .92)
    # 侧面：四块 0.3 厚的外挂模块。最前一块跟着首上板落下去、往里收
    for s in S:
        prof = [(1.75, .5), (2.05, .5), (2.05, 1.5), (1.89, 1.66), (1.75, 1.66)]
        for i, (a, b) in enumerate(MODS):
            k.wedge([(s * x, y + (.18 if i == 0 and z == a and y < 1 else 0), z) for x, y in prof for z in (a, b)] + ([(s * x, .5, -3.3) for x in (1.75, 2.05)] if i == 0 else []), 'green', .035, 'side.module')
            k.bolts([(s * 2.052, y, z) for y in (.66 if i else .84, 1.4) for z in (a + .12, b - .12)], (s, 0, 0), .05, .04)
            k.box((s * 1.99, .465, (max(a, -3.3) + b) / 2), (.08, .11, b - max(a, -3.3) - .06), 'rubber', 0, name='flap')      # 下沿一条胶皮
        k.wedge([(s * x, y, 1.14) for x, y in prof] + [(s * x, y, 2.4) for x, y in ((1.75, .58), (2.05, .58), (2.05, 1.14), (1.92, 1.31), (1.75, 1.4))] + [(s * x, y, 2.74) for x, y in ((1.75, .93), (1.82, .93), (1.82, 1.14), (1.75, 1.2))], 'green', .035, 'side.module.front')
        k.bolts([(s * 2.052, y, z) for y, z in ((.7, 1.28), (1.38, 1.28), (.74, 2.26), (1.06, 2.26))], (s, 0, 0), .05, .04)
        for z in (-.02, .74, -1.5, -.78):                                        # 模块顶上的吊环：吊着换的
            k.pipe([(s * 1.98, 1.57, z - .05), (s * 2.0, 1.66, z - .05), (s * 2.0, 1.66, z + .05), (s * 1.98, 1.57, z + .05)], .014, 'steel', .03, 8, 'eye')
        side = [K.Panel([Vector((s * 2.05, y, z)) for y, z in ((.54, -1.82), (.54, -.46), (1.48, -.46), (1.48, -1.82))], Vector((s, 0, 0)))]
        k.number(side, NO, (s * 2.05, 1.03, -1.14), (0, 0, -s), (0, 1, 0), .5)
        # 车灯：首上板两只角上各一只带短檐的灯壳
        p = on(s * 1.24, 2.74)
        k.lamps((p.x, p.y + .1, p.z + .06), aim=(s * .04, -.2, 1), box='greenDark')
        for q in (-.2, .2):                                                      # 灯外面一道护圈
            k.pipe([(p.x + q, p.y - .02, p.z + .1), (p.x + q, p.y + .24, p.z + .13), (p.x + q, p.y + .24, p.z - .16)], .014, 'gun', .05, 8, 'lamp.guard')
        k.box((s * .66, .68, 3.2), (.34, .34, .36), 'gun', .02, name='ram.arm')
    k.slash(tops + lid, (0, 2.72), .82)
    # 上下车的一处（给人尺度）：左后侧模块上两级脚窝、舱顶一根扶手
    for y, z in ((.8, -2.95), (1.2, -2.95)):
        k.box((2.038, y, z), (.05, .17, .42), 'pitch', 0, name='step')
        k.pipe([(2.056, y - .06, z - .2), (2.056, y - .06, z + .2)], .018, 'steel', 0, 8, 'step.bar')
    rail(k, (1.45, DECK, -2.35), (1.45, DECK, -3.25), (0, .2, 0), .022)
    # 左边切角上一根拖缆，两只卡子
    k.pipe([(1.34, DECK + .03, .95), (1.36, DECK + .035, .2), (1.34, DECK + .035, -1.1)], .032, 'steel', .2, 10, 'tow')
    for z in (.7, -.2, -.95):
        k.box((1.35, DECK + .035, z), (.13, .07, .06), 'gun', .01, name='clip')
    # 排气口：右侧舱顶一只矮罩，后面一块烟黑
    k.box((-1.25, DECK + .06, -.72), (.42, .12, 1.0), 'greyDark', .02, name='exhaust')
    k.grille((-1.42, DECK + .125, -1.16), (1, 0, 0), (0, 0, 1), (.34, .84), (0, 1, 0), 6)
    k.stain(tops, (-1.25, DECK, -1.7), (1, 0, 0), (0, 0, 1), (.7, 1.1), (-1.25, DECK, -1.25), [(0, 0, -.8), (.45, 0, 0)], 'soot', .5, .6, 'soot')
    # 首下的一块厚护板：把车鼻和车首件之间填实，俯视看不到地面（只到履带前面为止）
    k.prism([(-1.66, .82, 2.74), (-1.66, .82, 2.82), (-.76, .82, 3.33), (.76, .82, 3.33), (1.66, .82, 2.82), (1.66, .82, 2.74)], (0, -.22, 0), 'greyDark', .02, 'belly.front')
    # 车首件：自家的深色厚梁，两头往后收，和首上板的切角平行
    face = k.ram(-W / 2, W / 2, .3, .88, 3.66, .3, 5, 0.0, .75, 1.5, 'iron', W)
    for s in S:
        shackle(k, (s * .5, .66, 3.66), 1.0)
    # 车尾：跳板 0.18 厚，缩在凹口里；一扇小门、把手、铰链
    k.plate([(-.93, 1.72, RAMP), (.93, 1.72, RAMP), (.93, .5, RAMP - .06), (-.93, .5, RAMP - .06)], (0, 0, .18), 'green', .04, [((x, 1.72, RAMP), (x, .5, RAMP - .06)) for x in (-.38, .38)], .03, 'greyDark', .08, 'ramp')
    k.pipe([(.26, 1.2, RAMP - .02), (.26, 1.2, RAMP - .1), (.26, .95, RAMP - .11), (.26, .95, RAMP - .03)], .018, 'steel', .04, 8, 'door.grip')
    for s in S:
        k.lathe((s * .68 - .15, .48, RAMP - .02), (1, 0, 0), [(.085, 0), (.085, .3)], 'gun', 18, name='ramp.hinge')
        k.strut((s * .88, 1.62, RAMP - .06), (s * .88, .95, RAMP - .1), .04)
    # 天线、警戒灯都在尾箱上
    for x, h in ((1.22, 1.7), (-1.22, 1.2)):
        k.lathe((x, DECK, -3.42), (0, 1, 0), [(.07, 0), (.07, .05), (.04, .07), (.04, .2), (.012, .24), (.007, h), (0, h)], 'gun', 12, name='antenna')
    k.beacon((1.24, DECK, -2.98), .72)
    k.lathe((0, DECK, 0), (0, 1, 0), [(1.0, 0), (1.0, .07), (.95, .09), (.95, .13)], 'gun', 64, name='ring')


# ---------- 炮塔 ----------
def turret(k):
    k.part('turret', (0, DECK, 0), 'hull')
    k.wedge([(s * x, y, z) for s in S for x, z in ((.36, 1.0), (.8, .5), (.8, -1.0)) for y in (1.96, 2.46)], 'greenDark', .02, 'core')
    E.arrow(k, .4, 1.05, 1.25, .35, -1.0, 1.97, 2.48, .18, 'cheek', cut=-.12)    # 箭头：前楔和侧板两块，和坦克同一个母题
    roof = k.plate([(-.34, 2.52, .98), (.34, 2.52, .98), (.8, 2.52, .3), (.8, 2.52, -.98), (-.8, 2.52, -.98), (-.8, 2.52, .3)], (0, -.09, 0), 'green', .025, [((-2, 2.52, -.12), (2, 2.52, -.12))], .026, name='roof')
    k.bolts([(s * x, 2.523, z) for s in S for x, z in ((.7, .26), (.7, -.88), (.7, -.24))], (0, 1, 0), .036, .026)
    k.bolts([(1.052, y, z) for y in (2.06,) for z in (.24, -.02)], (1, 0, 0), .036, .026)
    # 尾舱和它后面的杂物框
    k.wedge([(s * x, y, z) for s in S for x, y in ((.74, 2.06), (.74, 2.34), (.64, 2.46)) for z in (-1.4, -1.0)], 'greyDark', .025, 'bustle')
    for y in (2.1, 2.3):
        k.pipe([(-.7, y, -1.38), (-.7, y, -1.62), (.7, y, -1.62), (.7, y, -1.38)], .017, 'gun', .05, 8, 'rack')
    k.wedge([(x, y, z) for x in (-.5, .28) for y, z in ((2.1, -1.42), (2.1, -1.58), (2.28, -1.44), (2.27, -1.56))], 'canvas', .04, 'roll')
    # 炮长镜：带短檐的装甲罩；车长周视镜：一只能转的方头，是顶上最高的一件（2.70）
    k.wedge([(x, y, z) for x in (.28, .68) for y, z in ((2.5, .02), (2.5, .5), (2.68, .06), (2.68, .46))], 'greenDark', .02, 'sight.gunner')
    k.box((.48, 2.6, .492), (.28, .11, .02), 'glass', .004, name='sight.glass')
    k.box((.48, 2.69, .43), (.42, .03, .24), 'greenDark', .008, name='sight.brow')
    k.lathe((-.45, 2.52, -.5), (0, 1, 0), [(.21, 0), (.21, .04), (.17, .05), (.17, .07)], 'gun', 32, name='sight.base')
    k.wedge([(-.45 + x, y, -.5 + z) for x, z in ((-.17, -.18), (.17, -.18), (.17, .12), (.11, .19), (-.11, .19), (-.17, .12)) for y in (2.575, 2.7)], 'greenDark', .02, 'sight.commander')
    k.box((-.45, 2.638, -.305), (.19, .075, .02), 'glass', .004, name='sight.glass')
    # 左侧供弹箱（不对称）：盖、扣、一块脚踏防滑板；前面一斜排发烟弹
    k.wedge([(x, y, z) for x, y in ((1.05, 2.03), (1.36, 2.03), (1.36, 2.33), (1.28, 2.41), (1.05, 2.41)) for z in (-.86, -.18)], 'green', .025, 'feed')
    for z in (-.7, -.34):
        latch(k, (1.36, 2.24, z), 1)
    for s in S:
        smokes(k, (s * 1.07, 2.12, .27), (s * 1.0, 2.36, -.06), 4, (s * .85, .42, .34), .046)
        r = slope((s * .9, 2.47, -.84), 0)                                       # 后角的拦截弹盒
        slab(k, r, (-.13, .13), (0, .13), (-.18, .18), 'greenDark', .015, 'aps', .03)
        for i in (-1, 1):
            k.lathe((s * 1.02, 2.545, -.84 + i * .08), (s, .15, 0), [(.045, 0), (.045, .03), (.035, .03), (.035, -.02), (0, -.02)], 'gun', 14, name='aps.tube')
    # 三联导弹箱：右后角，比炮塔顶高一点；四块厚板包着，箱口横排三管
    x0, x1, y0, y1, z0, z1 = -1.98, -1.14, 2.28, 2.67, -1.62, -.18
    m = -.9
    k.case((x0, y0, z0), (x1, y1, z1), .085, 'green', 'greenDark', None, {'u': [((x0, y1, m), (x1, y1, m))], 'r': [((x1, y0, m), (x1, y1, m))], 'l': [((x0, y0, m), (x0, y1, m))]})
    k.bolts([(x, y1 + .003, z) for x in (x0 + .1, x1 - .1) for z in (z0 + .12, z1 - .12)], (0, 1, 0), .036, .026)
    for z in (-1.3, -.5):                                                        # 顶盖两侧的扣
        latch(k, (x1, 2.56, z), 1)
        latch(k, (x0, 2.56, z), -1)
    for i in (-1, 0, 1):
        x, r = (x0 + x1) / 2 + i * .22, .083
        k.lathe((x, 2.48, z1 - .08), (0, 0, 1), [(r + .02, 0), (r + .02, .065), (r + .004, .065), (r, .035), (r * .5, .04), (0, .045)], 'gun', 28, name='tube')
        k.lathe((x, 2.48, z0 + .08), (0, 0, -1), [(r + .015, 0), (r + .015, .05), (r - .02, .05), (r - .03, -.1), (0, -.1)], 'gun', 20, name='tube.vent')
    k.wedge([(x, y, z) for x, y in ((-.7, 2.02), (-1.2, 2.02), (-1.84, 2.2), (-1.84, 2.29), (-.7, 2.29)) for z in (-1.3, -.55)], 'greyDark', .03, 'box.arm')      # 托架：从炮塔后角伸出来，箱子整个坐在上面
    k.lathe((-1.16, 2.16, -1.36), (0, 0, 1), [(.07, 0), (.07, .87)], 'gun', 20, name='box.hinge')
    gun(k)


def gun(k):
    y, zt = 2.4, 1.5
    k.part('gun', (0, y, .7), 'turret')
    k.wedge([(s * .36, q, .8) for s in S for q in (2.12, 2.54)] + [(s * .25, q, 1.5) for s in S for q in (2.24, 2.51)] + [(s * .3, 2.17, 1.3) for s in S], 'green', .03, 'mantlet')
    for s in S:
        k.bolts([(s * .345, q, .98) for q in (2.24, 2.44)], (s, 0, .16), .036, .026)
    k.box((.19, 2.33, 1.49), (.075, .075, .05), 'pitch', .01, name='coax')       # 并列机枪的射孔
    # 炮：炮根套筒、一段带槽的散热套、细管、多孔制退器；炮口是真的孔，看得见壁厚
    c = (0, y, zt)
    k.lathe(c, (0, 0, 1), [(.15, -.04), (.15, .1), (.125, .14), (.125, .62), (.105, .68), (.105, .74)], 'greyDark', 32, name='sleeve')
    k.lathe(c, (0, 0, 1), [(.085, .7), (.085, 1.22), (.066, 1.26)], 'gun', 32, name='jacket')
    for i in range(5):
        k.lathe(c, (0, 0, 1), [(.085, .78 + i * .095), (.096, .785 + i * .095), (.096, .82 + i * .095), (.085, .825 + i * .095)], 'gun', 28, name='jacket.fin')
    k.lathe(c, (0, 0, 1), [(.056, 1.2), (.053, 2.36), (.068, 2.38), (.078, 2.42), (.078, 2.7), (.044, 2.7)], 'gun', 32, name='barrel', open_=True)
    k.lathe((0, y, zt + 2.7), (0, 0, 1), [(.05, -.006), (.05, .003), (.04, .003), (.036, -.2), (0, -.2)], 'steel', 28, name='bore', open_=True)
    for i in range(3):
        for a in (0, math.pi):
            k.box((math.cos(a) * .072, y, zt + 2.47 + i * .08), (.03, .075, .042), 'pitch', 0, name='port')


def build(k):
    coat(k)
    k.part('hull')
    k.part('tracks', (0, 0, 0), 'hull')
    for s in S:
        k.track(s * TX, s, RUN, TW, top=1.15)
    hull(k)
    turret(k)
    if os.environ.get('CLAY'):
        k.clay()
