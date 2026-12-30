# 铁砧（坦克）欧洲型、美洲型的炮塔装甲 v4 白模（C-259）。只重做炮塔和炮；车体、履带、侧裙原样调 types_eu_v3.py、types_us_v3.py 的（先搭 v3 整车，再把炮塔和炮拆掉重搭）。
# 用户 12-30 看过三联邦并排图（types-v3-three-sides.jpg）：「欧美的坦克 炮台装甲都要更夸张一点 参考亚洲的 其他可以」。
#
# 亚洲型（anvil.py，整车缩放 0.866）为什么夸张又有力，量出来的：
#   1. 炮塔的装甲比车还宽：两片后刃外沿 5.10 米，车体连侧裙 3.85 米（连裙板上的扣带 3.98），是 1.28 到 1.32 倍；每边探出侧裙 0.62 米，盖在履带外面。
#   2. 板厚看得见：每片刃是一整块 0.54 米厚的板，四周的板边都露着；一边只有前刃、后刃两块，中间一道 0.07 的缝，大块上只有一两道 0.03 宽、0.09 深的切缝。
#   3. 斜面：顶面往车头斜 8.5 度、往两侧斜 12.7 度，从脊线一直落到板边，整只炮塔是一只压扁的四棱锥；刃的下沿只比翼子板高 0.05，座圈完全看不见。
#   4. 往前刺：前刃的尖在炮塔中心前 2.64 米，比炮盾还靠前；炮塔俯视长 5.2 米（车体的 0.74），连尾筐的弹筒 6.6 米。
#   5. 炮细、炮根粗：炮管外径 0.40（车宽的 1/9.5），制退器 0.52；炮盾是 0.80 宽、0.69 高、1.14 长的一整块。顶上的小件（周视镜、舱门、两只拦截弹箱、烟幕弹、尾筐五只弹筒）都压在大板后面，不抢轮廓。
#
# v4 让另两型到同样的程度（量出来：炮塔宽 ÷ 车宽，美洲型 1.00 → 1.14，欧洲型 0.78 → 1.16；炮塔长 5.55 → 6.79、5.64 → 7.22），但各守各的母题，不做成亚洲型的翻版（亚洲型是斜面的三角翼，最宽处在后面）：
#   欧洲型 = 箭头。立面直上直下、只有顶上一道切角（v3 的家族语言不变）。两块主颊甲从炮盾两侧的尖一直斜到肩，外面再挂一层矮一级的厚模块（前楔一块、肩块一块，中间留缝），
#           肩宽 5.1；肩后一刀切回细颈，后面拖一只窄长的尾舱，底面往后抬、悬在动力舱上面、伸到车尾外。俯视是「箭头加箭杆」。
#   美洲型 = 盾和箱。长而平的大炮塔：正面两块巨大的厚盾（每块 1.7 宽、0.7 高、1.2 到 1.5 厚；上半截后仰、腰线最靠前、下沿一道下巴；上沿比炮塔顶高 0.14），炮盾缩在两盾中间；两侧各一整排四只厚附加装甲箱，从盾后一直排到尾舱；
#           尾舱和炮塔一样宽，后面一只储物篮。俯视是一块长矩形，前沿几乎是平的。
#   炮：欧洲型细长的圆管、中段抽烟筒、炮口一道细箍；美洲型后半截是八边的隔热套、前半截圆管、炮口一只厚箍。两型炮口都开孔（膛深 0.5），和亚洲型的开槽制退器分开。
# 只有白模：没有螺栓、灯、条、编号、标记；不出现型号名、厂标、国徽。尺寸是游戏里的米（size = 1）。
# 外廓：欧洲型、美洲型炮塔半宽 2.55、2.50（规格单 armour-v1.md 第 3 节的上限 2.41，超 0.14、0.09；亚洲型精细版本身是 2.55）；车尾 -4.17、车头不变，都在线内。
# 炮塔转一圈不碰车体：measure() 逐件量（偏保守：按每件的俯视外接框算它扫过的环），最近处欧洲型 0.05、美洲型 0.04；结果写在出图日志旁边的 *-measure.json。
# 两型的耳轴各抬高 0.08、0.06（1.92、1.86），炮根转到车尾时不蹭动力舱盖；炮口的位置不变（6.8、6.45）。
#
# 用法（出图的流程是 clay_types.py 的 main()，这里只换掉铁砧的美洲型、欧洲型，再把 v3 的两辆挂成 us3、ru3 两列做改前改后）：
#   node tools/heavy.mjs <blender.exe> -b --factory-startup -noaudio -t 4 --python-exit-code 9 -P src/portal/make/anvil_types_v4.py -- <任务.json>
#   任务的格式同 clay_types.py（rows 只有 anvil，cols 从 cn、us、ru、us3、ru3 里取）；跑的脚本在 .tmp/c259/run.mjs，拼图在 .tmp/c259/sheet.py。
import json
import math
import os
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import clay_types as CT                                                          # noqa: E402  只读：方块、圆柱、出图的 main()
import types_us_v3 as US                                                         # noqa: E402  只读：美洲型 v3 的车体
import types_eu_v3 as EU                                                         # noqa: E402  只读：欧洲型 v3 的车体和通用件

META = {'scale': 1.0}
S, G = (-1, 1), 'green'
bx, cyl = CT.bx, CT.cyl
FRAME = (2.6, 2.6, -4.4, 6.9)                                                    # 取景框：三型同一个，比例尺才相同


def strip(k, names=('gun', 'turret')):
    """把 v3 的炮塔和炮连部件一起拆掉，车体和行走部分原样留下。"""
    import bpy
    for n in names:
        if n not in k.parts:
            continue
        e = k.parts.pop(n)[0]
        for o in [o for o in k.objs if o.parent == e]:
            k.objs.remove(o)
            bpy.data.objects.remove(o)
        bpy.data.objects.remove(e)
    k.part('hull')


def block(k, rings, name, s=1):
    """几圈俯视轮廓 [(高, [(x, z)…])…] 的凸包：一块多面体的装甲。s = -1 镜到另一边。"""
    return k.wedge([(s * x, y, z) for y, ring in rings for x, z in ring], G, .03, name)


def bore(k, at, prof, r, depth=.5, n=32, name='barrel', phase=0):
    """一段炮管，末端开孔：prof 是 [(半径, 走多远)…]，最后一点是炮口；r 膛的半径，depth 膛看得见多深。"""
    end = prof[-1][1]
    return k.lathe(at, (0, 0, 1), prof + [(r, end), (r * .94, end - depth), (0, end - depth)], G, n, name=name, phase=phase)


# ---------- 欧洲型 ----------
def anvil_eu(k):
    """箭头炮塔：两块主颊甲加一层外挂的厚模块，肩宽 5.1；细颈；窄长的尾舱悬到车尾外。"""
    EU.anvil_eu(k)
    strip(k)
    Y0, Y1 = 1.62, 2.2                                                           # 颊甲的底和顶：动力舱百叶顶在 1.57，转过去不碰
    k.part('turret', (0, 1.4, 0), 'hull')
    EU.octa(k, (0, 1.4, 0), 1.3, .16, 'ring')
    bx(k, (-.7, .7), (1.56, Y1), (-1.3, 1.2), 'turret.core')                     # 和两块颊甲之间各留一道 0.06 的缝
    tip, sh = (1.0, 3.05), (1.95, .25)                                           # 主颊甲的斜面：从尖（炮盾前 0.6）到肩
    L = math.hypot(sh[0] - tip[0], sh[1] - tip[1])
    d = ((sh[0] - tip[0]) / L, (sh[1] - tip[1]) / L)
    n = (-d[1], d[0])                                                            # 斜面朝外的法线
    on = lambda t, off: (tip[0] + d[0] * t + n[0] * off, tip[1] + d[1] * t + n[1] * off)
    for s in S:
        # 主颊甲：一整块楔子。尖只有 0.26 高，往后长到 0.58；顶是平的，外沿不切角（切角留给外面那一层）
        k.wedge([(s * x, y, z) for x, y, z in ((.76, 1.76, 3.05), (1.0, 1.76, 3.05), (.76, 2.02, 3.05), (1.0, 2.02, 3.05), (1.95, Y0, .25), (1.95, Y1, .25), (1.95, Y0, -1.3), (1.95, Y1, -1.3),
                                               (.76, Y0, -1.3), (.76, Y1, -1.3), (.76, Y1, 1.3), (.76, Y0, 1.5))], G, .03, 'cheek')
        # 外挂的一层：比主颊甲矮 0.12、厚 0.52、高 0.46，贴着斜面留 0.06 的缝；前楔的尖在主颊甲的尖后 0.45，斜着长到全厚，一直到肩外 2.55：俯视是两层套着的箭头
        g, T, c, y0, y1 = .06, .584, .2, Y0, 2.08
        lo = [on(.45, g), on(1.15, T), (2.55, .30), on(L, g)]
        hi = [on(.45, g), on(1.15, T - c), (2.55 - c, .30 + c * .34), on(L, g)]
        block(k, [(y0, lo), (y1 - c, lo), (y1, hi)], 'cheek.outer', s)
        lo = [(2.007, .21), (2.55, .21), (2.55, -.7), (2.25, -1.05), (2.007, -1.05)]             # 肩块：外沿直上直下，后角切掉；和前楔之间一道 0.06 的缝
        hi = [(2.007, .21), (2.55 - c, .21), (2.55 - c, -.66), (2.2, -.95), (2.007, -.95)]
        block(k, [(y0, lo), (y1 - c, lo), (y1, hi)], 'cheek.shoulder', s)
        bx(k, (s * .16, s * 1.22), (Y1, Y1 + .05), (-3.7, -1.75), 'blowoff')     # 尾舱顶的泄压盖板
        k.box((s * 1.56, Y1 + .1, -.86), (.3, .2, .46), G, .012, s * 2.6, 0, 'aps')              # 拦截弹盒：只留肩后两只
    bx(k, (-1.1, 1.1), (1.74, 2.14), (-1.5, -1.28), 'neck')                      # 细颈：肩后一刀切回来
    k.wedge([(s * x, y, z) for s in S for z, yb in ((-1.5, 1.74), (-4.0, 1.92)) for x, y in ((1.4, yb), (1.4, 2.0), (1.2, Y1))], G, .03, 'bustle')      # 尾舱：长 2.5，底面往后抬（离动力舱盖 0.27 到 0.45），伸出车尾甲板 0.25
    bx(k, (-1.32, 1.32), (1.98, 2.14), (-4.17, -4.02), 'bustle.rack')
    k.wedge([(x, y, z) for x in (.92, 1.52) for y, z in ((Y1, .2), (Y1, 1.1), (Y1 + .22, .24), (Y1 + .22, .96))], G, .03, 'sight.gunner')                 # 炮长镜的装甲罩
    EU.sight(k, -.62, Y1, -.5)                                                   # 车长周视镜
    EU.octa(k, (-1.2, Y1, .2), .36, .07, 'hatch')
    EU.octa(k, (.62, Y1, -.55), .36, .07, 'hatch')
    EU.rws(k, .2, Y1 + .05, -2.75, .9, False)
    cyl(k, (.2, Y1 + .16, -2.48), (0, 0, 1), .03, .75, 10, 'barrel.rws')
    for x in (-1.2, 1.2):
        cyl(k, (x, Y1, -3.85), (0, 1, 0), .05, .12, 10, 'antenna.base')
        cyl(k, (x, Y1 + .12, -3.85), (0, 1, 0), .012, 1.1, 6, 'antenna')
    # 炮：耳轴比 v3 高 0.08（1.92），套筒转到车尾时不蹭动力舱的百叶
    k.part('gun', (0, 1.92, 1.25), 'turret')
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((.64, Y0, 1.2), (.64, Y1, 1.2), (.64, 1.64, 2.0), (.64, 2.18, 2.0), (.46, 1.7, 2.45), (.46, 2.14, 2.45))], G, .03, 'mantlet')     # 炮盾宽 1.28、高 0.56、长 1.25，夹在两块颊甲中间
    A = (0, 1.92, 2.4)
    k.lathe(A, (0, 0, 1), [(.30, 0), (.30, .55), (.27, .62), (.27, 1.0), (.235, 1.06)], G, 32, name='sleeve')                 # 两级的炮根套筒
    bore(k, A, [(.23, 1.0), (.23, 2.05), (.29, 2.17), (.29, 3.1), (.23, 3.22), (.225, 4.02), (.255, 4.06), (.255, 4.4)], .165)  # 外径 0.46（车宽 4.4 的 1/9.6）；抽烟筒在中段；炮口一道细箍，6.8
    k.lathe(A, (0, 0, 1), [(.245, 3.56), (.245, 3.66)], G, 32, name='cuff')
    bx(k, (-.06, .06), (2.17, 2.25), (6.5, 6.72), 'port.mrs')


# ---------- 美洲型 ----------
def anvil_us(k):
    """长而平的大炮塔：正面两块厚盾，两侧各一排四只附加装甲箱，尾舱和炮塔一样宽。"""
    US.anvil_us(k)
    strip(k)
    R = 2.06                                                                     # 炮塔顶：比两块盾的上沿低 0.14，盾像两道胸墙立在前面
    k.part('turret', (0, 1.36, .1), 'hull')
    cyl(k, (0, 1.36, .1), (0, 1, 0), 1.3, .2, 32, 'ring')
    sect = lambda yb: ((2.02, yb), (2.02, 1.9), (1.9, R))                        # 炮塔和尾舱的横截面：1.9 以上内收
    k.wedge([(s * x, y, z) for s in S for z in (-1.25, 1.05) for x, y in sect(1.52)], G, .03, 'turret.core')
    bx(k, (-.76, .76), (1.52, R + .06), (1.0, 1.72), 'turret.nose')              # 两块盾中间：炮盾后面的一块
    for s in S:
        # 盾：1.7 宽、0.7 高、1.2 到 1.5 厚的一整块；腰线（1.76）最靠前，上半截后仰 34 度，下沿收一道下巴；外端比侧面的箱子再探出 0.1
        k.wedge([(s * x, y, z) for x, zf in ((.8, 2.62), (2.5, 2.3)) for y, z in ((1.5, zf - .16), (1.76, zf), (2.2, zf - .3), (1.5, 1.1), (2.2, 1.1))], G, .03, 'cheek')
        n, z0, z1 = 4, -3.85, 1.04                                               # 侧面一整排附加装甲箱：0.33 厚、0.48 高，每只长 1.16，中间留 0.06 的缝；下沿收一道下巴
        step = (z1 - z0) / n
        for i in range(n):
            a = z0 + i * step
            k.wedge([(s * x, y, z) for z in (a + .03, a + step - .03) for x, y in ((2.07, 1.56), (2.3, 1.56), (2.4, 1.7), (2.4, 2.04), (2.07, 2.04))], G, .03, 'armour.box')
        bx(k, (s * .2, s * 1.7), (R, R + .05), (-3.6, -1.6), 'blowoff')          # 尾舱顶的泄压板
        bx(k, (s * 1.83, s * 1.97), (1.88, 2.06), (-4.17, -3.9), 'basket.rail')
    k.wedge([(s * x, y, z) for s in S for z, yb in ((-1.3, 1.6), (-3.85, 1.76)) for x, y in sect(yb)], G, .03, 'bustle')      # 尾舱：和炮塔一样宽，长 2.55，底面往后抬；和炮塔之间一道 0.05 的缝
    bx(k, (-1.97, 1.97), (1.8, 1.88), (-4.17, -3.88), 'basket.floor')            # 储物篮
    bx(k, (-1.97, 1.97), (1.88, 2.06), (-4.17, -4.05), 'basket.rail')
    bx(k, (.72, 1.36), (R, R + .28), (.2, .95), 'sight.house')                   # 炮长镜的装甲罩
    cyl(k, (.95, R, -.55), (0, 1, 0), .24, .14, 20, 'cmd.post')
    bx(k, (.68, 1.22), (R + .08, R + .4), (-.78, -.32), 'cmd.sight')             # 周视镜
    bx(k, (-1.3, -.42), (R, R + .08), (-1.0, -.1), 'rws.base')                   # 遥控武器站
    bx(k, (-1.0, -.62), (R + .08, R + .42), (-.8, -.2), 'rws.cradle')
    bx(k, (-1.36, -1.04), (R + .08, R + .36), (-.75, -.3), 'rws.ammo')
    cyl(k, (-.81, R + .28, -.2), (0, 0, 1), .05, 1.5, 12, 'barrel.rws')
    # 炮：耳轴比 v3 高 0.06（1.86）
    k.part('gun', (0, 1.86, 1.7), 'turret')
    k.wedge([(s * x, y, z) for s in S for x, y, z in ((.72, 1.58, 1.65), (.72, 2.16, 1.65), (.72, 1.62, 2.2), (.72, 2.12, 2.2), (.5, 1.7, 2.42), (.5, 2.04, 2.42))], G, .03, 'mantlet')    # 炮盾宽 1.44，缩在两块盾中间 0.2
    A = (0, 1.86, 2.36)
    k.lathe(A, (0, 0, 1), [(.298, 0), (.298, .5)], G, 8, name='sleeve', phase=.5)                                            # 八边的炮根：对角 0.60，炮管的 1.3 倍
    k.lathe(A, (0, 0, 1), [(.275, .5), (.275, 2.25), (.25, 2.36)], G, 8, name='barrel.shroud', phase=.5)                     # 后半截：八边的隔热套
    bore(k, A, [(.23, 2.36), (.23, 3.66), (.275, 3.7), (.275, 4.09)], .18)       # 前半截圆管，外径 0.46；炮口一只厚箍，6.45
    k.lathe(A, (0, 0, 1), [(.25, 3.0), (.25, 3.1)], G, 32, name='cuff')
    bx(k, (-.07, .07), (2.13, 2.22), (6.12, 6.36), 'port.mrs')


V4 = {'us': anvil_us, 'ru': anvil_eu}


# ---------- 量：炮塔多宽多长，转一圈碰不碰车体 ----------
def measure(k):
    """返回这辆车的数：车体宽、炮塔的宽长高、炮盾，和炮塔转一圈离车体最近的一处（负数就是穿插）。坐标换回游戏里的米（含整车缩放）。"""
    import numpy as np
    def pts(o):
        a = np.array([(o.matrix_world @ v.co)[:] for v in o.data.vertices])
        return np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1)                         # Blender (x, -z, y) → 游戏 (x, y, z)
    who = lambda o: o.parent.name.split('.')[0] if o.parent else ''
    objs = [o for o in k.objs if not o.hide_render and len(o.data.vertices)]
    thin = ('antenna', 'rail', 'eye', 'whip', 'barrel', 'beacon', 'cuff', 'port', 'bore', 'brake', 'gun.band', 'clamp', 'bolt', 'sleeve')
    fat = lambda o: not any(o.name.startswith(t) for t in thin)
    def span(group):
        a = np.concatenate([pts(o) for o in group])
        return [[round(float(a[:, i].min()), 2), round(float(a[:, i].max()), 2)] for i in range(3)]
    hull = [o for o in objs if who(o) in ('hull', 'tracks', 'body')]
    tur = [o for o in objs if who(o) == 'turret']
    gun = [o for o in objs if who(o) == 'gun']
    e = k.parts['turret'][0].matrix_world.translation
    px, pz = e.x, -e.y
    H, T = span(hull), span([o for o in tur if fat(o)])
    out = {'hull_x': H[0], 'hull_z': H[2], 'turret_x': T[0], 'turret_y': T[1], 'turret_z': T[2], 'pivot_z': round(pz, 2)}
    out['turret_w'], out['hull_w'] = round(T[0][1] - T[0][0], 2), round(H[0][1] - H[0][0], 2)
    out['w_ratio'] = round(out['turret_w'] / out['hull_w'], 2)
    out['turret_len'] = round(T[2][1] - T[2][0], 2)
    out['len_ratio'] = round(out['turret_len'] / (H[2][1] - H[2][0]), 2)
    m = [o for o in gun if o.name.startswith('mantlet')]
    if m:
        M = span(m)
        out['mantlet_whl'] = [round(M[i][1] - M[i][0], 2) for i in (0, 1, 2)]
    b = [o for o in gun if o.name.startswith(('barrel', 'brake', 'sleeve'))]
    if b:
        B = span(b)
        out['muzzle_z'], out['gun_fattest'] = B[2][1], round(B[0][1] - B[0][0], 2)
    # 转一圈：每件按它离转轴的远近（俯视外接框到转轴的最近、最远）成一个环；环有重叠的一对，比炮塔件的最低点和车体件的最高点
    def ring(o):
        a = pts(o)
        dx = max(a[:, 0].min() - px, 0, px - a[:, 0].max())
        dz = max(a[:, 2].min() - pz, 0, pz - a[:, 2].max())
        r = np.hypot(a[:, 0] - px, a[:, 2] - pz)
        return math.hypot(dx, dz), float(r.max()), float(a[:, 1].min()), float(a[:, 1].max())
    hs = [(o.name, ring(o)) for o in hull]
    worst, hits = None, []
    for o in tur + gun:
        if o.name.startswith(('ring', 'antenna')):
            continue
        r0, r1, lo, _ = ring(o)
        for name, (h0, h1, _, hi) in hs:
            if r0 < h1 and h0 < r1:
                gap = round(lo - hi, 3)
                if worst is None or gap < worst[0]:
                    worst = (gap, o.name, name)
                if gap < 0:
                    hits.append((gap, o.name, name))
    out['clear'] = {'least': worst, 'hits': sorted(set(hits))[:12]}
    return out


def main():
    T = CT.TYPES['anvil']
    T['us3'], T['ru3'] = US.anvil_us, EU.anvil_eu                                # v3 的两辆留作改前
    T.update(V4)
    CT.FRAME['anvil'] = FRAME
    if os.environ.get('TURN'):                                                   # 检查用：炮塔转过这么多度再出图（只管美洲型、欧洲型）
        CT.REST['anvil'] = {'turret': (0, math.radians(float(os.environ['TURN'])), 0)}
    job = json.load(open(sys.argv[sys.argv.index('--') + 1], encoding='utf-8'))
    log, make = {}, CT.make
    def made(K, bridge, row, col):
        import bpy
        k = make(K, bridge, row, col)
        bpy.context.view_layer.update()
        log[col] = measure(k)
        json.dump(log, open(job['log'].replace('.json', '-measure.json'), 'w', encoding='utf-8'), indent=1)
        return k
    CT.make = made
    CT.main()


def build(k):
    """当普通模型文件用：环境变量 TYPE=us 或 ru。"""
    V4[os.environ.get('TYPE', 'us').split('.')[-1]](k)
    k.clay()


if __name__ == '__main__':
    main()
