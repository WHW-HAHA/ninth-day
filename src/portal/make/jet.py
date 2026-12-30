# 战机 · 亚洲型 · 白模第二版（只到大形，不上色）。C-208。尺寸照美术评审 ART-725 到 728 的表：docs/for-review/findings/2026-12-30-art-c202-c204-c205-v1.md 第 4 节。
# 第一版（三个比例，存在 E:\last-street-making\blender\jet-v1.py）被打回：尖长机头、翼根方进气道、带平尾的三角翼、外倾双垂尾凑齐了现实双垂尾战机的轮廓；起落架把机身架空。
# 它在游戏里干的是投弹支援，所以按重型攻击机做：平切的楔形机头、座舱装甲盒（厚顶甲压一圈窗缝）、肩上进气道接两条发动机背包、厚板直翼、单垂尾、方尾喷口、机腹贴近地面、翼下六枚看得见的航弹。
# 坐标：机上的米。t 从机头端面往后量（表里的 z），h 从机腹平面往上量；机腹离地 Y0。不照任何现实型号，没有型号名、国别字、旗徽。
# 同一个场景里摆两样：铁砧 v5 的白模在原点，战机沿镜头的横向排在右边，离镜头一样远，大小可以直接比。环境变量 JET=alone 只出战机（量剪影用）。
import math
import os

from mathutils import Vector

import anvil

META = {'scale': anvil.META['scale'], 'fine': anvil.META.get('fine', {})}
S = (-1, 1)
ALONE = os.environ.get('JET', '') == 'alone'
GAP = 15.5                                                                       # 战机中心离坦克多远（米，沿镜头横向）
LEN, HW = 16.5, 2.5                                                              # 全长（含喷口护罩）、机身半宽
ZN, Y0 = LEN / 2, .85                                                            # 机头端面的 z；机腹离地（表：0.95 以内）
NOSE_W, NOSE_T = .88, 5.0                                                        # 机头端面半宽（表里端面宽 1.6，这里 1.76，多一成：64 像素剪影里平切的头才不读成尖的）；机头楔到哪里放到全宽
DECK, PACK, ROOF = 1.4, 2.4, 2.5                                                 # 机身甲板、发动机背包顶、座舱顶（都从机腹量）
TUB = .6                                                                         # 机腹深灰浴盆的高
WING = {'t0': 6.9, 't1': 12.1, 'out': 3.6, 'sweep': 25, 'thick': (.6, .5, .3)}   # 翼根前缘、后缘；每侧伸出；前缘后掠；翼根、三分之二处、翼尖的厚
FIN = {'t0': 11.6, 'root': 4.0, 'h': 1.75, 'tip': 1.8, 'thick': (.35, .22)}       # 垂尾：表里高 1.9，这里 1.75（少 8%，全机更矮）
TAIL = {'t0': 13.9, 'chord': 2.4, 'out': 1.8, 'thick': .3, 'h': 1.55}            # 平尾
BOMB_X = (3.0, 4.0, 5.0)                                                         # 挂点离中线


def q(x, h, t):
    return (x, Y0 + h, ZN - t)


def slab(xs, hs, ts):
    return [q(x, h, t) for x in xs for h in hs for t in ts]


def jet(k, name):
    k.part(name)
    m, d = 'green', 'greyDark'
    hw = lambda t: NOSE_W + (HW - NOSE_W) * min(t, NOSE_T) / NOSE_T              # noqa: E731  俯视半宽：机头两侧直线放宽（半角约 19 度）
    tan_w, tan30 = math.tan(math.radians(WING['sweep'])), math.tan(math.radians(30))
    i = .07                                                                      # 浴盆比上面的装甲缩进去多少：留一道影子线
    # 机身：平切的楔。端面宽 1.76、高 0.7（下沿切掉 0.1 的下巴）；顶面从 0.7 直线升到 t 5.0 处的 1.4；之后是 5.0 宽的平板，t 12.1 往后收到 3.4 宽，机腹上翘 0.5
    k.wedge([q(sx * NOSE_W, h, 0) for sx in S for h in (.3, .7)] + [q(sx * HW, h, NOSE_T) for sx in S for h in (TUB, DECK)], m, .03, 'hull.nose')
    k.wedge(slab((-HW, HW), (TUB, DECK), (NOSE_T, WING['t1'])), m, .03, 'hull.mid')
    k.wedge([q(sx * HW, h, WING['t1']) for sx in S for h in (TUB, DECK)] + [q(sx * 1.7, h, 15.9) for sx in S for h in (.95, DECK)], m, .03, 'hull.aft')
    k.wedge([q(sx * (hw(i) - i), h, i) for sx in S for h in (.1, .32)] + [q(sx * (hw(1.0) - i), 0, 1.0) for sx in S] + [q(sx * (HW - i), h, NOSE_T) for sx in S for h in (0, TUB + .02)], d, .03, 'tub.nose')
    k.wedge(slab((i - HW, HW - i), (0, TUB + .02), (NOSE_T, WING['t1'])), d, .03, 'tub.mid')
    k.wedge([q(sx * (HW - i), h, WING['t1']) for sx in S for h in (0, TUB + .02)] + [q(sx * (1.7 - i), h, 15.9 - i) for sx in S for h in (.5, .97)], d, .03, 'tub.aft')
    # 座舱：一只装甲盒，t 3.3 到 6.3，宽 1.6，顶高 2.5；0.2 厚的顶甲压一圈 0.25 高的窗缝（同驮马）
    k.wedge([q(sx * .8, h, t) for sx in S for h, t in ((1.0, 3.3), (2.05, 3.75), (1.0, 6.3), (2.05, 6.3))], m, .03, 'cab')
    k.wedge(slab((-.62, .62), (2.0, 2.34), (3.98, 6.12)), 'pitch', 0, 'cab.slit')
    k.wedge([q(sx * .87, h, t) for sx in S for h, t in ((ROOF - .2, 3.6), (ROOF, 3.82), (ROOF - .2, 6.38), (ROOF, 6.38))], m, .03, 'cab.roof')
    # 背上：两条背包中间一道平脊（以后写机号），和座舱顶齐平，往后降到垂尾根
    k.wedge(slab((-1.02, 1.02), (1.3, 2.25), (6.2, WING['t1'])), m, .03, 'spine.bed')
    k.wedge([q(sx * 1.02, h, WING['t1']) for sx in S for h in (1.3, 2.25)] + [q(sx * .3, h, 15.9) for sx in S for h in (1.3, 2.2)], m, .03, 'spine.bed.aft')
    k.wedge([q(sx * .8, h, t) for sx in S for h, t in ((2.2, 6.3), (ROOF, 6.3), (2.2, FIN['t0']), (ROOF, FIN['t0']))] + [q(sx * .3, h, 15.9) for sx in S for h in (2.1, 2.3)], m, .03, 'spine')
    # 单垂尾：根弦 4.0，顶弦 1.8 平切，前缘后掠 45 度，根厚 0.35；顶上一只琥珀灯
    f0, fh, (fa, fb) = FIN['t0'], FIN['h'], FIN['thick']
    k.wedge([q(sx * w / 2, h, t) for w, h, ts in ((fa, 2.1, (f0, f0 + FIN['root'])), (fa, ROOF, (f0, f0 + FIN['root'])), (fb, ROOF + fh, (f0 + fh, f0 + fh + FIN['tip']))) for t in ts for sx in S], m, .03, 'fin')
    k.beacon((0, Y0 + ROOF + fh, ZN - f0 - fh - FIN['tip'] / 2), .55)
    le = lambda x: WING['t0'] + (x - HW) * tan_w                                 # noqa: E731  机翼前缘在离中线 x 处的 t
    tip = HW + WING['out']
    for s in S:
        # 肩上进气道：座舱盒两侧各一只，口面在 t 5.0、后倾 30 度；外廓 1.5 宽、1.0 高，唇厚 0.2，外侧和机身侧面齐平；里面缩进去一截深色的喉
        mouth = lambda h: NOSE_T + (h - DECK) * tan30                            # noqa: E731

        def lip(xa, xb, ha, hb, nm):
            k.wedge([q(s * x, h, t) for x in (xa, xb) for h in (ha, hb) for t in (mouth(h), 7.2)], m, .03, nm)
        lip(1.0, HW, DECK, DECK + .2, 'intake.d')
        lip(1.0, HW, PACK - .2, PACK, 'intake.u')
        lip(1.0, 1.2, DECK, PACK, 'intake.i')
        lip(HW - .2, HW, DECK, PACK, 'intake.o')
        k.wedge(slab((s * 1.1, s * (HW - .1)), (DECK + .1, PACK - .1), (6.3, 7.2)), 'pitch', 0, 'intake.throat')
        # 发动机背包：一直到尾，t 12.1 往后跟着机身收向中线，接方喷口
        k.wedge(slab((s * 1.0, s * HW), (1.3, PACK), (7.1, WING['t1'])), m, .03, 'pack')
        k.wedge([q(s * x, h, WING['t1']) for x in (1.0, HW) for h in (1.3, PACK)] + [q(s * x, h, 15.9) for x in (.2, 1.7) for h in (1.3, PACK - .05)], m, .03, 'pack.aft')
        # 方尾喷口：口 1.1 × 0.9，护罩壁厚 0.2，伸出机身尾端 0.6，两口相距 0.4，深灰
        a, b = sorted((s * .2, s * 1.7))
        k.case((a, Y0 + 1.05, ZN - LEN), (b, Y0 + 2.35, ZN - 15.3), .2, d, 'gun', .45, name='nozzle')
        # 厚板直翼，低翼：前缘后掠 25 度，后缘和机身垂直；翼根厚 0.6，三分之二处 0.5，翼尖 0.3；翼尖平切带一只方舱
        w0, w1, w2 = WING['thick']
        mid = HW + WING['out'] * .667

        def rib(x, th):
            return [q(s * x, h, t) for h in (.05, .05 + th) for t in (le(x), WING['t1'])]
        k.wedge(rib(HW - .2, w0 + .008) + rib(mid, w1), m, .03, 'wing.in')
        k.wedge(rib(mid, w1) + rib(tip, w2), m, .03, 'wing.out')
        k.wedge(slab((s * (tip - .12), s * (tip + .38)), (-.03, .42), (le(tip) + .1, le(tip) + 3.6)), m, .03, 'wing.pod')
        # 平尾：装在喷口护罩外侧，不上反不下反。一块不后掠的长方厚板（表里没给后掠；第一稿跟机翼一样后掠 25 度，俯视太像现实里带翼尖舱的直翼攻击机，改成长方）
        k.wedge(slab((s * 1.5, s * (1.7 + TAIL['out'])), (TAIL['h'], TAIL['h'] + TAIL['thick']), (TAIL['t0'], TAIL['t0'] + TAIL['chord'])), m, .03, 'tailplane')
        # 翼下三枚大航弹：长 2.2、径 0.45，钝头，尾部一圈方环翼；弹头伸出机翼前缘 0.5
        yb = Y0 + .05 - .16 - .225
        for x in BOMB_X:
            z = ZN - (le(x) - .5)
            k.box((s * x, Y0 - .04, z - 1.1), (.16, .22, 1.1), d, .02, name='pylon')
            k.lathe((s * x, yb, z), (0, 0, -1), [(0, 0), (.16, .04), (.225, .3), (.225, 1.6), (.12, 2.2), (0, 2.2)], 'gun', 20, name='bomb')
            k.box((s * x, yb, z - 2.02), (.5, .5, .32), 'gun', .01, name='bomb.fin')
        # 主轮：直径 1.0、宽 0.4，每腿并排两只，轮距 4.2；腿露出 0.35；外侧一块 0.1 厚的舱门板，盖住轮子上半
        zg = ZN - 10.2
        k.wheel((s * 2.6, .5, zg), s, .5, .4, nuts=6, lugs=0)
        k.wheel((s * 1.6, .5, zg), -s, .5, .4, nuts=6, lugs=0)
        k.box((s * 2.1, .68, zg), (.2, .5, .34), d, .02, name='leg')
        k.box((s * 2.7, Y0 - .24, zg), (.1, .52, 1.3), m, .02, name='gear.door')
        # 前轮：直径 0.7，并排两只
        zf = ZN - 2.5
        k.wheel((s * .4, .35, zf), s, .35, .3, nuts=0, lugs=0)
        k.box((s * .52, Y0 - .24, zf), (.1, .52, .9), m, .02, name='gear.door.nose')
    k.box((0, .6, ZN - 2.5), (.2, .55, .26), d, .02, name='leg.nose')


def build(k):
    sc = META['scale']
    jet(k, 'jet')
    e = k.parts['jet'][0]
    t = 0 if ALONE else GAP
    e.scale = (1 / sc,) * 3
    e.location = Vector((t * .72, t * .69, 0)) / sc                               # 镜头的横向（主页镜头 az = 44）：两样东西离镜头一样远
    if not ALONE:
        anvil.build(k)
    k.clay()
