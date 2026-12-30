# 战机 · 亚洲型 · 白模第三版（只到大形，不上色）。C-215，照美术评审 ART-773 到 775 的数改：docs/for-review/findings/2026-12-30-art-cover-jet-armour-v1.md 第 2 节。
# 第三版改了什么：座舱盒顶升到 2.9、背降到 2.4（侧影里座舱是一只独立的盒子）；进气口退到座舱后面、口面前倾；侧墙分成 5.0 宽的下机身和内收的背包两层，中间露一道台肩；机头端面高 1.0，下面挂传感器块；前轮加叉板；航弹弹头伸出前缘 1.0。
# 第二版存在 E:\ninth-day\archive\making\blender\jet-v2.py。底子的尺寸照 ART-725 到 728 的表（C-208）：docs/for-review/findings/2026-12-30-art-c202-c204-c205-v1.md 第 4 节。
# 第一版（三个比例，存在 E:\ninth-day\archive\making\blender\jet-v1.py）被打回：尖长机头、翼根方进气道、带平尾的三角翼、外倾双垂尾凑齐了现实双垂尾战机的轮廓；起落架把机身架空。
# 它在游戏里干的是投弹支援，所以按重型攻击机做：平切的楔形机头、座舱装甲盒（厚顶甲压一圈窗缝）、座舱后面两只进气口接两条发动机背包、厚板直翼、单垂尾、方尾喷口、机腹贴近地面、翼下六枚看得见的航弹。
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
DECK, PACK, ROOF = 1.4, 2.4, 2.9                                                 # 下机身甲板、背包和平脊的顶、座舱顶（都从机腹量）：三层
NOSE_H = 1.1                                                                     # 机头端面上沿（下沿 0.1，端面高 1.0）
CAB = {'t0': 3.3, 't1': 6.3, 'hw': .8, 'sill': 2.27, 'roof': .2}                 # 座舱盒前后、半宽、窗台高、顶甲厚；窗缝高 = 2.9 - 0.2 - 2.27 = 0.43
PACK_X, LEAN = (.86, 2.05), 11                                                   # 背包内侧、外侧（根部）离中线；外侧面内倾几度。下机身半宽 2.5，露出 0.45 的台肩
MOUTH = {'t': 6.6, 'lean': 12, 'lip': .28, 'deep': 1.3}                          # 进气口：口面中点的 t、前倾几度（上唇在前）、唇厚、里面多深
AFT = 1.95                                                                       # 下机身尾端半宽（第二版 1.7；放宽 0.25，台肩一直留到尾）
TUB = .6                                                                         # 机腹深灰浴盆的高
WING = {'t0': 6.9, 't1': 12.1, 'out': 3.6, 'sweep': 25, 'thick': (.6, .5, .3)}   # 翼根前缘、后缘；每侧伸出；前缘后掠；翼根、三分之二处、翼尖的厚
FIN = {'t0': 11.6, 'root': 4.0, 'h': 1.85, 'tip': 1.8, 'thick': (.35, .22)}       # 垂尾：背降了 0.1，垂尾加 0.1，全机高不变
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
    tan_w = math.tan(math.radians(WING['sweep']))
    i = .07                                                                      # 浴盆比上面的装甲缩进去多少：留一道影子线
    # 机身：平切的楔。端面宽 1.76、高 1.0（连浴盆，下沿切掉 0.1 的下巴）；上沿削一道 0.22 的斜角（不削像船头）；顶面从 1.1 直线升到 t 5.0 处的 1.4；之后是 5.0 宽的平板，t 12.1 往后收到 3.9 宽，机腹上翘 0.5
    k.wedge([q(sx * NOSE_W, h, t) for sx in S for h, t in ((.3, 0), (NOSE_H - .22, 0), (NOSE_H, .3))] + [q(sx * HW, h, NOSE_T) for sx in S for h in (TUB, DECK)], m, .03, 'hull.nose')
    k.wedge(slab((-HW, HW), (TUB, DECK), (NOSE_T, WING['t1'])), m, .03, 'hull.mid')
    k.wedge([q(sx * HW, h, WING['t1']) for sx in S for h in (TUB, DECK)] + [q(sx * AFT, h, 15.9) for sx in S for h in (.95, DECK)], m, .03, 'hull.aft')
    k.wedge([q(sx * (hw(i) - i), h, i) for sx in S for h in (.1, .32)] + [q(sx * (hw(1.0) - i), 0, 1.0) for sx in S] + [q(sx * (HW - i), h, NOSE_T) for sx in S for h in (0, TUB + .02)], d, .03, 'tub.nose')
    k.wedge(slab((i - HW, HW - i), (0, TUB + .02), (NOSE_T, WING['t1'])), d, .03, 'tub.mid')
    k.wedge([q(sx * (HW - i), h, WING['t1']) for sx in S for h in (0, TUB + .02)] + [q(sx * (AFT - i), h, 15.9 - i) for sx in S for h in (.5, .97)], d, .03, 'tub.aft')
    # 座舱：一只独立的装甲盒，t 3.3 到 6.3，宽 1.6，顶高 2.9。下半截是实的；窗台以上是四根角柱夹着缩进去的窗，0.2 厚的顶甲压在上面、往前挑出 0.3 的眉檐。
    # 第一稿的盒子直上直下立在平甲板上，像船的驾驶台；所以根部放宽到 2.1、前面加一道接到机头的装甲斜坡、后面一道短坡落到平脊
    c0, c1, cw, sill, under = CAB['t0'], CAB['t1'], CAB['hw'], CAB['sill'], ROOF - CAB['roof']
    face = lambda h: c0 + .5 * (h - 1.0) / (sill - 1.0)                          # noqa: E731  前脸往后倒，窗接着同一个斜面
    k.wedge([q(sx * x, h, t) for sx in S for x, h, t in ((cw + .25, 1.0, c0), (cw, sill, face(sill)), (cw + .25, 1.0, c1), (cw, sill, c1))], m, .03, 'cab')
    k.wedge([q(sx * x, h, t) for sx in S for x, h, t in ((.72, 1.1, 1.9), (cw + .25, 1.0, c0 + .02), (cw + .01, sill - .05, face(sill) - .01), (cw - .1, 1.0, face(sill) + .1))], m, .03, 'cab.glacis')
    k.wedge([q(sx * x, h, t) for sx in S for x, h, t in ((cw - .06, ROOF - .06, c1 - .1), (cw - .06, PACK - .1, c1 - .1), (.6, PACK - .1, c1 + .95), (cw - .06, ROOF - .06, c1 + .06))], m, .03, 'cab.back')
    k.wedge([q(sx * (cw - .24), h, t) for sx in S for h in (sill - .05, under + .05) for t in (face(h) + .26, c1 - .1)], 'pitch', 0, 'cab.glass')
    for s in S:                                                                  # 前柱、后柱：前窗净宽 1.38，侧窗净长 2.0
        k.wedge([q(s * x, h, t) for x in (cw - .11, cw) for h in (sill - .02, under + .02) for t in (face(h), face(h) + .16)], m, .01, 'cab.post')
        k.wedge([q(s * x, h, t) for x in (cw - .3, cw) for h in (sill - .02, under + .02) for t in (face(h) + 2.16, c1)], m, .01, 'cab.post.b')
    k.wedge([q(sx * x, h, t) for sx in S for x, h, t in ((cw + .05, under, face(under) - .3), (cw - .05, ROOF, face(under) - .2), (cw + .05, under, c1 + .06), (cw - .05, ROOF, c1 + .06))], m, .03, 'cab.roof')
    # 背上：两条背包中间一道平脊（以后写机号），和背包顶齐平、比座舱低 0.5，两边各一道浅沟；往后降到垂尾根
    k.wedge(slab((-.92, .92), (1.3, PACK - .14), (c1 - .1, WING['t1'])), m, .03, 'spine.bed')
    k.wedge([q(sx * .92, h, WING['t1']) for sx in S for h in (1.3, PACK - .14)] + [q(sx * .3, h, 15.9) for sx in S for h in (1.3, 2.2)], m, .03, 'spine.bed.aft')
    k.wedge(slab((-.74, .74), (2.1, PACK), (c1 - .1, FIN['t0'])) + [q(sx * .3, h, 15.9) for sx in S for h in (2.1, 2.3)], m, .03, 'spine')
    # 单垂尾：根弦 4.0，顶弦 1.8 平切，前缘后掠 45 度，根厚 0.35；顶上一只琥珀灯
    f0, fh, (fa, fb) = FIN['t0'], FIN['h'], FIN['thick']
    k.wedge([q(sx * w / 2, h, t) for w, h, ts in ((fa, 2.1, (f0, f0 + FIN['root'])), (fa, PACK, (f0, f0 + FIN['root'])), (fb, PACK + fh, (f0 + fh, f0 + fh + FIN['tip']))) for t in ts for sx in S], m, .03, 'fin')
    k.beacon((0, Y0 + PACK + fh, ZN - f0 - fh - FIN['tip'] / 2), .55)
    le = lambda x: WING['t0'] + (x - HW) * tan_w                                 # noqa: E731  机翼前缘在离中线 x 处的 t
    tip = HW + WING['out']
    for s in S:
        # 进气口：在座舱盒后脸之后 0.3，口面前倾 12 度（上唇在前）；四边是厚唇，里面 1.3 深。外侧面跟背包一起内倾，坐在下机身的台肩上
        (xi, xo), lp = PACK_X, MOUTH['lip']
        mouth = lambda h: MOUTH['t'] - (h - (DECK + PACK) / 2) * math.tan(math.radians(MOUTH['lean']))      # noqa: E731
        side = lambda h: xo - (h - DECK) * math.tan(math.radians(LEAN))                                   # noqa: E731  背包外侧面在高 h 处离中线多远
        back = MOUTH['t'] + MOUTH['deep']

        def lip(xa, xb, ha, hb, nm):
            k.wedge([q(s * x(h), h, t) for x in (xa, xb) for h in (ha, hb) for t in (mouth(h), back)], m, .03, nm)
        inner = lambda h: xi                                                     # noqa: E731
        # 左右两片是整高的，上下两片夹在中间，外面不重叠（同一个平面上叠两层会渲出黑框）
        lip(lambda h: xi + lp - .08, lambda h: side(h) - lp + .02, DECK - .05, DECK + .14, 'intake.d')
        lip(lambda h: xi + lp - .08, lambda h: side(h) - lp + .02, PACK - lp, PACK, 'intake.u')
        lip(inner, lambda h: xi + lp - .06, DECK - .1, PACK, 'intake.i')
        lip(lambda h: side(h) - lp, side, DECK - .1, PACK, 'intake.o')
        # 发动机背包：一直到尾，t 12.1 往后跟着机身收向中线，接方喷口
        k.wedge([q(s * x, h, t) for h in (DECK - .1, PACK) for x in (xi, side(h)) for t in (back, WING['t1'])], m, .03, 'pack')
        k.wedge([q(s * x, h, WING['t1']) for h in (DECK - .1, PACK) for x in (xi, side(h))] + [q(s * x, h, 15.9) for x, h in ((.2, 1.3), (.2, PACK - .05), (1.72, 1.3), (1.6, PACK - .05))], m, .03, 'pack.aft')
        # 方尾喷口：口 1.0 × 0.9，护罩壁厚 0.2，伸出机身尾端 0.6，两口相距 0.4，深灰
        a, b = sorted((s * .2, s * 1.6))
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
        # 翼下三枚大航弹：长 2.2、径 0.45，钝头，尾部一圈方环翼；弹头伸出机翼前缘 1.0；挂架在翼下露出 0.19，前端探出前缘 0.12；弹体下沿离地 0.26
        yb = Y0 + .05 - .19 - .225
        for x in BOMB_X:
            z = ZN - (le(x) - 1.0)
            k.box((s * x, Y0 - .035, z - 1.44), (.2, .27, 1.12), d, .02, name='pylon')
            k.lathe((s * x, yb, z), (0, 0, -1), [(0, 0), (.16, .04), (.225, .3), (.225, 1.6), (.12, 2.2), (0, 2.2)], 'gun', 20, name='bomb')
            k.box((s * x, yb, z - 2.02), (.46, .46, .32), 'gun', .01, name='bomb.fin')
        # 主轮：直径 1.0、宽 0.4，每腿并排两只，轮距 4.2；腿露出 0.35；外侧一块 0.1 厚的舱门板，盖住轮子上半
        zg = ZN - 10.2
        k.wheel((s * 2.6, .5, zg), s, .5, .4, nuts=6, lugs=0)
        k.wheel((s * 1.6, .5, zg), -s, .5, .4, nuts=6, lugs=0)
        k.box((s * 2.1, .68, zg), (.2, .5, .34), d, .02, name='leg')
        k.box((s * 2.7, Y0 - .24, zg), (.1, .52, 1.3), m, .02, name='gear.door')
        # 前轮：直径 0.7，并排两只；两侧各一片 0.1 厚的叉板，上宽下窄，盖住轮子上半
        zf = ZN - 2.5
        k.wheel((s * .4, .35, zf), s, .35, .3, nuts=0, lugs=0)
        k.wedge([(s * x, y, zf + z) for x in (.42, .52) for y, w in ((Y0 + .05, .5), (.5, .44), (.24, .16)) for z in (-w, w)], m, .02, 'fork')
    k.box((0, .6, ZN - 2.5), (.2, .55, .26), d, .02, name='leg.nose')
    k.box((0, .68, ZN - 2.09), (.84, .38, .1), m, .02, name='fork.front')            # 叉板前面的横板：从正前方看，轮子上半也是盖住的
    # 机头下的传感器块：t 0.6 到 1.8，0.9 宽、0.35 高；前脸是一圈框，窗缩进去 0.14
    k.wedge(slab((-.45, .45), (-.26, .12), (.74, 1.62)) + [q(sx * .45, .12, 1.8) for sx in S], d, .02, 'sensor')
    for x, h, w, hh in ((-.41, -.07, .08, .38), (.41, -.07, .08, .38), (0, -.22, .9, .08), (0, .06, .9, .12)):
        k.box((x, Y0 + h, ZN - .68), (w, hh, .16), d, .01, name='sensor.rim')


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
