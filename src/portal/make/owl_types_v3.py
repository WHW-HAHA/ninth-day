# 游隼（武装直升机）· 欧洲型和美洲型 · v3 白模（C-247）。v2 两架被用户推倒：「照参考用 Blender 重建」。
# 参考的是用户点名的两种现实机型和它们的后继、样机（名字和照片只记在 E:\ninth-day\archive\ref\real\heli\sources.json，不写进这里和图上）。
# 只取结构，不照抄整机；板厚、缝窗、厚短翼沿用亚洲型的家族做法。轻重照亚洲型 C 案（用户选的）：机身明显瘦、旋翼直径约等于全长。
#
# 欧洲型（键 ru）取了：上下两层反转的三片旋翼、没有尾桨、并排两座的宽座舱和扁机头、发动机在肩上两侧各一只短舱、中置的长短翼带翼尖舱、机炮装在机身一侧。
#        改了：桅杆矮一截并包成整流柱（后继的刚性共轴）；尾巴改成一道平尾两头立两块厚端板，不要中间的大垂尾；蒙皮换成折面厚板，座舱顶压一整块顶甲。
# 美洲型（键 us）取了：前低后高的串列两座、平板窗、发动机挂在机身外两侧、细长尾梁、尾端低置的大平尾、垂尾一侧四片剪刀形尾桨、平直短翼带翼尖挂轨、
#        固定的宽轮距主起落架、机腹下外露的机炮、机头一只横鼓形的观瞄塔、桅顶一只扁鼓。
#        改了：座舱两级各压一块顶甲，窗是缝；机身两侧的设备舱做成整块厚甲板；短舱外侧加一块甲板；桨尖后掠。
# 俯视怎么分：亚洲型四片直桨、后掠翼两只方箱、尾端一只斜环；美洲型四片后掠桨、中心一只鼓、细尾梁、尾端一横；欧洲型六片桨、大头收腰的机身、尾端两块端板。
#
# 用法（照 owl_v8.py）：
#   node tools/heavy.mjs <blender.exe> -b --factory-startup -noaudio -t 4 --python-exit-code 9 -P src/portal/make/owl_types_v3.py -- <任务.json>
#   任务：{'bridge': 颜色表, 'asia': owl_v8.py（或它的副本）的路径, 'types': ['cn', 'us', 'ru'], 'views': [...], 'fly': false, 'out': 目录, 'log': 文件, 'k': 1}
import importlib.util
import json
import math
import os
import sys

import bmesh
from mathutils import Vector

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

META = {'scale': 1.0, 'fine': {'dust': (.12, .5)}}
S = (-1, 1)
PHASE = float(os.environ.get('OWL_PHASE', '70'))                                 # 停放时第一片桨叶离机头方向多少度，同 owl_v8.py
DROOP, CONE = .04, -.035                                                         # 停放下垂、飞行上锥（弧度）

# 关键尺寸（游戏里的米）。hz 桨毂在 z 哪里；R 旋翼半径；pl 桨盘高；dt 背甲顶；nose、tail 机身两头
EU = dict(hz=.3, R=6.6, chord=.54, n=3, y0=.80, yt=2.15, hw=1.05, hm=.68, dt=2.8, pl=3.42, gap=1.0, nose=5.5, tail=-7.1)
US = dict(hz=.5, R=6.9, chord=.56, n=4, y0=.85, yt=1.95, hw=.72, dt=2.8, pl=3.42, nose=5.85, tail=-8.3)


def sec(half, z):
    """一个左右对称的截面：half 是 +x 那一半的 (x, y)，从下往上。"""
    return [(x, y, z) for x, y in half] + [(-x, y, z) for x, y in half[::-1]]


def blades(k, c, n, R, chord, phase, droop, r0=.9, sweep=.3, tip=1.0, spin=1):
    """n 片桨叶：c 桨毂中心；根 r0 到 R，最后 tip 米往后掠 sweep；spin 转向（上下两层相反）。厚 0.09。"""
    c = Vector(c)
    for i in range(n):
        a = i * math.tau / n + math.radians(phase)
        u = Vector((math.sin(a), 0, math.cos(a)))
        t = Vector((math.cos(a), 0, -math.sin(a))) * spin
        h = chord / 2
        p = lambda r, e: c + u * r + t * e + Vector((0, .045 - math.sin(droop) * (r - r0), 0))
        k.prism([p(r0, -h), p(R - tip, -h), p(R, -h - sweep), p(R, h * .1 - sweep), p(R - tip, h), p(r0, h)], (0, -.09, 0), 'greyDark', .012, 'blade')
        k.box(tuple(c + u * (r0 - .22)), (.3, .18, .7), 'gun', .02, a, 0, 'cuff')


def octa(k, at, r, length, mat='greenDark', name='nacelle', nose=.14, tail=.2):
    """八边的短舱：at 是后端圆心，往 +z 伸 length；平面朝上。"""
    k.lathe(at, (0, 0, 1), [(r * .76, 0), (r, tail), (r, length - nose), (r * .8, length)], mat, 8, 35, name, .5)


# ---------- 欧洲型 ----------
def build_eu(k, fly=False):
    e = EU
    y0, yt, hw, hm, hz, DT, PL, GAP, R = e['y0'], e['yt'], e['hw'], e['hm'], e['hz'], e['dt'], e['pl'], e['gap'], e['R']
    droop = CONE if fly else DROOP
    C0, C1, NOSE = 1.2, 3.9, e['nose']
    cab = [(hw - .35, y0), (hw, y0 + .38), (hw, yt - .22), (hw - .25, yt)]
    mid = [(hm - .3, y0), (hm, y0 + .35), (hm, yt - .25), (hm - .2, yt)]
    end = [(.2, 1.72), (.28, 1.82), (.28, 2.16), (.2, 2.26)]
    tip = [(.42, 1.02), (.6, 1.14), (.6, 1.46), (.46, 1.58)]
    ntop = lambda z: yt - (z - C1) * (yt - 1.58) / (NOSE - C1)
    k.part('body')
    # 机身：并排座舱是最宽的一段，后面收腰，再一路收到尾（没有尾桨，不要细尾梁）
    k.wedge(sec(cab, C0) + sec(cab, C1), 'green', .045, 'hull')
    k.wedge(sec(cab, C0 - .02) + sec(mid, C0 - .7), 'green', .045, 'waist')
    k.wedge(sec(mid, C0 - .72) + sec(mid, -1.4), 'green', .045, 'mid')
    k.wedge(sec(mid, -1.42) + sec(end, -6.8), 'green', .045, 'rear')
    k.wedge(sec(cab, C1 + .02) + sec(tip, NOSE), 'green', .045, 'nose')            # 扁的鸭嘴机头
    k.lathe((0, .6, 4.7), (0, 1, 0), [(0, 0), (.22, .05), (.3, .18), (.3, .34), (.18, .48)], 'gun', 24, name='eye')      # 机头下的观瞄球
    for s in S:                                                                  # 座舱两侧的厚甲板，各切一道缝
        x = s * (hw + .07)
        k.plate([(x, y0 + .38, C0 + .06), (x, y0 + .38, C1 - .06), (x, yt - .22, C1 - .06), (x, yt - .22, C0 + .06)], (-s * .2, 0, 0), 'green', .045,
                [((x, y0, 2.55), (x, yt, 2.55))], .03, 'greyDark', .1, 'hull.wall')
    # 座舱：一圈窗缝，上面压一整块 0.2 厚的顶甲；风挡是一整面斜板，中间一根立柱
    k.wedge([(sx * x, y, z) for sx in S for x, y, z in ((.92, yt - .05, 1.35), (.92, 2.52, 1.35), (.92, yt - .05, 3.75), (.92, 2.52, 3.75), (.62, ntop(4.8) - .02, 4.8))], 'glass', 0, 'slit')
    k.plate([(-1.0, 2.72, C0), (1.0, 2.72, C0), (1.0, 2.72, 3.6), (.72, 2.72, 3.95), (-.72, 2.72, 3.95), (-1.0, 2.72, 3.6)], (0, -.2, 0), 'green', .045, name='brow')
    k.wedge([(sx * .07, y, z) for sx in S for y, z in ((2.56, 3.76), (2.4, 3.62), (ntop(4.84) + .05, 4.84), (ntop(4.74) - .06, 4.74))], 'green', .02, 'post')
    k.box((0, 2.32, C0 + .1), (1.92, .5, .24), 'green', .03, name='cab.back')
    # 两台发动机在肩上两侧，各一只八边短舱；中间是减速器的脊，上面一块背甲
    for s in S:
        octa(k, (s * .9, 2.3, -2.3), .38, 3.2)
        k.lathe((s * .9, 2.3, .86), (0, 0, 1), [(.17, 0), (.17, .1), (0, .32)], 'gun', 16, name='intake')
        k.lathe((s * .98, 2.3, -2.2), (s * .7, .12, -1), [(.27, 0), (.27, .56), (.2, .56), (.2, .1), (0, .1)], 'gun', 16, name='exhaust')
    k.box((0, 2.4, -.72), (1.1, .64, 3.56), 'greyDark', .03, name='spine')
    k.plate([(-.72, DT, -2.6), (.72, DT, -2.6), (.72, DT, 1.12), (-.72, DT, 1.12)], (0, -.16, 0), 'green', .05, name='deck')
    # 共轴旋翼：矮粗的桅杆，两层之间一根整流柱和一只变距环
    k.lathe((0, DT, hz), (0, 1, 0), [(.6, 0), (.6, .1), (.42, .24), (.34, PL - DT - .12), (0, PL - DT - .12)], 'greenDark', 28, name='mast')
    k.lathe((0, PL - .14, hz), (0, 1, 0), [(.46, 0), (.46, .28), (0, .28)], 'gun', 28, name='hub')
    k.lathe((0, PL + .14, hz), (0, 1, 0), [(.26, 0), (.2, GAP - .28), (0, GAP - .28)], 'greenDark', 24, name='mast.up')
    k.lathe((0, PL + GAP / 2 - .08, hz), (0, 1, 0), [(.36, 0), (.36, .16), (0, .16)], 'gun', 24, name='swash')
    k.lathe((0, PL + GAP - .14, hz), (0, 1, 0), [(.42, 0), (.42, .26), (.3, .34), (0, .36)], 'gun', 28, name='hub.up')
    blades(k, (0, PL, hz), 3, R, e['chord'], PHASE, droop)
    blades(k, (0, PL + GAP, hz), 3, R, e['chord'], PHASE + 60, droop, spin=-1)
    # 中置的长短翼：厚 0.34，略下反；翼尖一只长舱；里面挂火箭筒，外面挂两排三根的导弹管
    x0, xt = hm - .1, 3.15
    wy = lambda x: 1.78 - (x - x0) * .07
    for s in S:
        k.plate([(s * x0, wy(x0), .7), (s * xt, wy(xt), .25), (s * xt, wy(xt), -.85), (s * x0, wy(x0), -1.0)], (0, -.34, 0), 'green', .05, name='wing')
        yt_ = wy(xt)
        k.wedge([(s * x, y, z) for x in (xt - .04, xt + .34) for y in (yt_ - .44, yt_ + .06) for z in (-1.25, .45)] + [(s * (xt + .15 + dx), yt_ - .19 + dy, 1.0) for dx in (-.08, .08) for dy in (-.1, .1)], 'greenDark', .03, 'tip')
        py = wy(1.7) - .34
        k.box((s * 1.7, py - .1, -.15), (.36, .26, 1.2), 'greyDark', .02, name='pylon')
        k.lathe((s * 1.7, py - .52, -1.2), (0, 0, 1), [(.2, 0), (.32, .12), (.32, 2.0), (.24, 2.25)], 'green', 20, name='pod')
        k.lathe((s * 1.7, py - .52, 1.0), (0, 0, 1), [(.2, 0), (.2, .07), (0, .07)], 'pitch', 20, name='pod.face')
        py = wy(2.45) - .34
        k.box((s * 2.45, py - .1, -.2), (.34, .26, 1.0), 'greyDark', .02, name='pylon')
        k.box((s * 2.45, py - .2, -.2), (.74, .1, 1.1), 'greyDark', .02, name='rack')
        for i in (-1, 0, 1):
            for j in (0, 1):
                k.lathe((s * (2.45 + i * .23), py - .36 - j * .23, -1.05), (0, 0, 1), [(.1, 0), (.1, 1.7), (.07, 1.7), (.07, 1.6)], 'green', 12, name='tube')
    # 尾：一道平尾，两头各立一块厚端板，都在下层桨盘下面
    k.plate([(-1.75, 2.14, -5.6), (1.75, 2.14, -5.6), (1.75, 2.14, -6.75), (-1.75, 2.14, -6.75)], (0, -.16, 0), 'green', .04, name='stab')
    for s in S:
        k.prism([(s * 1.75 - .1, y, z) for z, y in ((-5.35, 1.45), (-5.95, 2.9), (-6.85, 2.9), (e['tail'], 1.45))], (.2, 0, 0), 'green', .04, 'fin')
    k.beacon((0, 2.24, -6.3), .6)
    k.box((0, 1.6, -6.5), (.2, .3, .5), 'gun', .02, name='skid')
    # 起落架：前面一对小轮，主轮在翼下，腿从机身侧面斜出来，外面一块护板
    k.box((0, .64, 3.7), (.16, .7, .2), 'gun', .02, name='gear.nose')
    for s in S:
        k.wheel((s * .3, .3, 3.7), s, .3, .2, nuts=0, lugs=0)
        k.wedge([(s * .5, y, z) for y in (.9, 1.3) for z in (-.9, -.1)] + [(s * .98, y, z) for y in (.34, .5) for z in (-.62, -.38)], 'greyDark', .03, 'gear.leg')
        k.wheel((s * 1.3, .42, -.5), s, .42, .34, nuts=6, lugs=0)
        k.box((s * 1.04, 1.0, -.5), (.72, .12, 1.14), 'greenDark', .02, name='gear.fender')
        k.plate([(s * 1.4, 1.06, -1.07), (s * 1.4, 1.06, .07), (s * 1.4, .5, -.08), (s * 1.4, .5, -.92)], (-s * .14, 0, 0), 'green', .04, name='gear.spat')
    # 机炮装在机身一侧（朝主页镜头那一侧），不在机头下面
    k.box((1.1, 1.0, 1.55), (.36, .44, 1.3), 'greyDark', .03, name='gun.box')
    k.box((1.1, 1.0, .75), (.3, .34, .4), 'gun', .02, name='gun.feed')
    k.lathe((1.1, 1.0, 2.2), (0, 0, 1), [(.12, 0), (.12, .34), (.085, .38), (.085, 1.9), (.105, 1.92), (.105, 2.16), (.062, 2.16), (.062, 2.0)], 'gun', 20, name='barrel', open_=True)
    k.pipe([(.8, 2.72, 1.5), (.8, 3.3, 1.36)], .014, 'gun', 0, 6, 'whip')
    return {'discs': [(R, PL, hz), (R, PL + GAP, hz)], 'R': R, 'long': round(NOSE - e['tail'], 2), 'wide': hw * 2, 'deep': round(yt - y0, 2), 'PL': PL, 'top': round(PL + GAP + .22, 2)}


# ---------- 美洲型 ----------
def build_us(k, fly=False):
    u = US
    y0, yt, hw, hz, DT, PL, R = u['y0'], u['yt'], u['hw'], u['hz'], u['dt'], u['pl'], u['R']
    droop = CONE if fly else DROOP
    core = [(hw - .27, y0), (hw, y0 + .28), (hw, yt)]
    tip = [(.3, 1.05), (.42, 1.18), (.42, 1.62), (.3, 1.72)]
    b0 = [(.36, 1.3), (.5, 1.45), (.5, 2.05), (.36, 2.2)]
    b1 = [(.15, 1.72), (.22, 1.82), (.22, 2.12), (.15, 2.22)]
    k.part('body')
    # 机身：窄的主段（串列座舱），两侧下半各贴一条设备舱做成的厚甲板
    k.wedge(sec(core, -2.6) + sec(core, 4.4), 'green', .045, 'hull')
    k.wedge(sec(core, 4.42) + sec(tip, 5.3), 'green', .045, 'nose')
    for s in S:
        k.wedge([(s * x, y, z) for x in (hw - .05, hw + .3) for y in (.95, 1.52) for z in (-.5, 4.2)] + [(s * x, y, 5.0) for x in (.4, .56) for y in (1.1, 1.42)] + [(s * (hw + .02), y, -1.1) for y in (1.05, 1.45)], 'green', .045, 'cheek')
        x = s * (hw + .06)
        k.plate([(x, 1.56, 1.4), (x, 1.56, 4.3), (x, yt, 4.3), (x, yt, 1.4)], (-s * .18, 0, 0), 'green', .04, [((x, 1.5, 3.0), (x, 2.0, 3.0))], .03, 'greyDark', .1, 'hull.wall')
    # 座舱：前低后高两级，各一圈平板窗缝、各压一块顶甲
    k.wedge([(sx * x, y, z) for sx in S for x, y, z in ((.64, yt - .04, 3.05), (.64, 2.32, 3.05), (.64, yt - .04, 4.45), (.64, 2.32, 4.45), (.4, 1.76, 5.2))], 'glass', 0, 'slit')
    k.plate([(-.72, 2.48, 3.0), (.72, 2.48, 3.0), (.72, 2.48, 4.5), (.5, 2.48, 4.7), (-.5, 2.48, 4.7), (-.72, 2.48, 4.5)], (0, -.16, 0), 'green', .04, name='brow')
    k.box((0, 2.3, 2.2), (1.28, .76, 1.7), 'glass', 0, name='slit.rear')
    k.plate([(-.72, 2.84, 1.25), (.72, 2.84, 1.25), (.72, 2.84, 3.22), (-.72, 2.84, 3.22)], (0, -.18, 0), 'green', .04, name='brow.rear')
    for s in S:
        k.box((s * .66, 2.3, 3.05), (.12, .76, .14), 'green', .02, name='post')
    k.box((0, 2.36, 1.28), (1.44, .9, .24), 'green', .03, name='cab.back')
    # 减速器的脊和背甲；两台发动机挂在机身外两侧，各一只八边短舱，外侧贴一块甲板
    k.box((0, 2.34, -.66), (1.0, .82, 3.9), 'greyDark', .03, name='spine')
    k.plate([(-.62, DT, -2.7), (.62, DT, -2.7), (.62, DT, 1.25), (-.62, DT, 1.25)], (0, -.14, 0), 'green', .05, name='deck')
    k.wedge([(sx * x, y, z) for sx in S for x, y, z in ((.5, yt, -2.58), (.5, 2.7, -2.58), (.3, 2.02, -3.9), (.3, 2.2, -3.9))], 'greyDark', .03, 'spine.rear')
    for s in S:
        octa(k, (s * 1.14, 2.12, -2.5), .4, 3.5)
        k.box((s * .76, 2.1, -.7), (.5, .4, 2.4), 'greyDark', .02, name='nacelle.arm')
        k.lathe((s * 1.14, 2.12, .96), (0, 0, 1), [(.18, 0), (.18, .1), (0, .34)], 'gun', 16, name='intake')
        k.lathe((s * 1.2, 2.14, -2.4), (s * .75, .25, -1), [(.29, 0), (.29, .6), (.22, .6), (.22, .12), (0, .12)], 'gun', 16, name='exhaust')
        x = s * 1.6
        k.plate([(x, 1.84, -2.1), (x, 1.84, .6), (x, 2.4, .6), (x, 2.4, -2.1)], (-s * .12, 0, 0), 'green', .04, name='nacelle.wall')
    # 细长的尾梁；后掠的垂尾；尾端低置的一道大平尾；尾轮
    k.wedge(sec(core, -2.62) + sec(b0, -3.6), 'green', .045, 'rear')
    k.wedge(sec(b0, -3.62) + sec(b1, -7.3), 'green', .045, 'boom')
    k.prism([(-.1, y, z) for z, y in ((-6.4, 2.15), (-7.35, 3.5), (-8.0, 3.5), (-7.75, 2.15), (-7.95, 1.56), (-7.2, 1.74))], (.2, 0, 0), 'green', .04, 'fin')
    k.plate([(-1.55, 1.72, -7.25), (1.55, 1.72, -7.25), (1.55, 1.72, -8.25), (-1.55, 1.72, -8.25)], (0, -.14, 0), 'green', .04, name='stab')
    k.wedge([(sx * .09, y, z) for sx in S for y, z in ((1.6, -7.3), (1.6, -7.9), (.5, -7.8), (.5, -8.02))], 'greyDark', .03, 'tail.leg')      # 尾轮的腿：一块往后斜的厚板，不用细杆
    for s in S:
        k.box((s * .15, .4, -7.95), (.06, .44, .2), 'gun', .012, name='tail.fork')
    k.wheel((.11, .22, -7.95), 1, .22, .22, nuts=0, lugs=0)
    # 尾桨在垂尾朝镜头的一侧：四片，摆成扁的剪刀形
    tc = Vector((.36, 2.85, -7.6))
    k.lathe((.08, 2.85, -7.6), (1, 0, 0), [(.2, 0), (.2, .22), (.14, .38), (0, .4)], 'gun', 20, name='fan.hub')
    for b in (30, 150, 210, 330):
        r = math.radians(b)
        d = Vector((0, math.sin(r), math.cos(r)))
        k.box(tuple(tc + d * .52), (.05, .2, .86), 'greyDark', .01, 0, -r, 'fan')
    # 桅杆矮，桨毂上再顶一只扁鼓
    k.lathe((0, DT, hz), (0, 1, 0), [(.5, 0), (.5, .1), (.3, .22), (.24, PL - DT - .1), (0, PL - DT - .1)], 'greenDark', 28, name='mast')
    k.lathe((0, PL - .13, hz), (0, 1, 0), [(.44, 0), (.44, .26), (0, .26)], 'gun', 28, name='hub')
    k.lathe((0, PL + .12, hz), (0, 1, 0), [(.15, 0), (.15, .3), (0, .3)], 'gun', 16, name='drum.neck')
    k.lathe((0, PL + .38, hz), (0, 1, 0), [(.38, 0), (.62, .1), (.62, .36), (.42, .48), (0, .5)], 'green', 32, name='drum')
    blades(k, (0, PL, hz), 4, R, u['chord'], PHASE, droop)
    # 平直的厚短翼：翼尖一根挂轨和一枚弹；里面四联的方管导弹，外面一只细长的火箭筒
    x0, xt, wy = hw - .05, 2.7, 1.72
    for s in S:
        k.plate([(s * x0, wy, .8), (s * xt, wy, .65), (s * xt, wy, -.4), (s * x0, wy, -.55)], (0, -.3, 0), 'green', .05, name='wing')
        k.box((s * (xt + .07), wy - .15, .12), (.16, .26, 1.5), 'greenDark', .02, name='tip')
        k.lathe((s * (xt + .21), wy - .15, -.7), (0, 0, 1), [(.08, 0), (.08, 1.5), (0, 1.76)], 'green', 12, name='tip.round')
        k.box((s * 1.45, wy - .42, .12), (.3, .26, 1.2), 'greyDark', .02, name='pylon')
        k.box((s * 1.45, wy - .6, .12), (.74, .12, 1.3), 'greyDark', .02, name='rack')
        for dx in (-.2, .2):
            for dy in (0, -.33):
                k.box((s * (1.45 + dx), wy - .82 + dy, .12), (.27, .27, 1.7), 'green', .025, name='tube')
        k.box((s * 2.2, wy - .42, .12), (.26, .26, 1.0), 'greyDark', .02, name='pylon')
        k.lathe((s * 2.2, wy - .82, -.85), (0, 0, 1), [(.18, 0), (.27, .1), (.27, 1.75), (.2, 1.95)], 'green', 20, name='pod')
        k.lathe((s * 2.2, wy - .82, 1.06), (0, 0, 1), [(.16, 0), (.16, .06), (0, .06)], 'pitch', 20, name='pod.face')
    # 固定的主起落架：宽轮距，一根粗的拖臂加一根减震柱
    for s in S:
        k.wheel((s * 1.5, .44, 2.9), s, .44, .34, nuts=6, lugs=0)
        k.wedge([(s * x, y, z) for x in (.9, 1.08) for y in (1.02, 1.26) for z in (3.72, 3.96)] + [(s * x, y, z) for x in (.98, 1.16) for y in (.35, .53) for z in (2.8, 3.0)], 'greyDark', .03, 'gear.arm')
        k.pipe([(s * 1.08, .5, 2.9), (s * .92, 1.5, 2.62)], .07, 'steel', 0, 12, 'gear.shock')
    # 机腹下外露的机炮
    k.box((0, .64, 2.2), (.5, .44, .9), 'greyDark', .03, name='gun.box')
    k.box((.32, .66, 1.95), (.16, .34, .5), 'gun', .02, name='gun.feed')
    k.lathe((0, .56, 2.6), (0, 0, 1), [(.11, 0), (.11, .3), (.085, .34), (.085, 1.9), (.1, 1.92), (.1, 2.12), (.06, 2.12), (.06, 1.96)], 'gun', 20, name='barrel', open_=True)
    # 机头：一只横放的鼓形观瞄塔，上面一只小方塔
    k.lathe((-.5, 1.34, 5.5), (1, 0, 0), [(.3, 0), (.33, .06), (.33, .94), (.3, 1.0)], 'greyDark', 24, name='eye')
    k.box((0, 1.34, 5.3), (.5, .5, .3), 'gun', .02, name='eye.yoke')
    k.box((0, 1.9, 5.22), (.36, .34, .4), 'greyDark', .03, name='eye.top')
    k.pipe([(0, 2.2, -5.0), (0, 2.8, -5.14)], .014, 'gun', 0, 6, 'whip')
    return {'discs': [(R, PL, hz)], 'R': R, 'long': round(u['nose'] - u['tail'], 2), 'wide': hw * 2, 'deep': round(yt - y0, 2), 'PL': PL, 'top': round(PL + .88, 2)}


def build(k):
    """给 tools/blender.mjs 用：OWL_TYPE 选 us 或 ru（默认 us）。"""
    (build_eu if os.environ.get('OWL_TYPE', 'us') == 'ru' else build_us)(k)
    if os.environ.get('CLAY'):
        k.clay()


# ---------- 白模的镜头和光（照 owl_v8.py 的 main；三型用同一个取景框，比例尺相同） ----------
FRAME = (3.5, 4.9, -8.7, 6.0)
VIEWS = {
    'hero': {'az': 44, 'el': 13, 'lens': 80, 'size': (960, 520), 'ground': True},
    'side': {'az': 90, 'el': 1.5, 'lens': 400, 'size': (960, 360), 'ground': True},
    'top': {'az': 90, 'el': 89.5, 'lens': 400, 'size': (960, 830), 'ground': False},
    'fly': {'az': 58, 'el': 55, 'lens': 300, 'size': (960, 860), 'ground': True, 'sun_el': 62},
    'flysil': {'az': 58, 'el': 55, 'lens': 300, 'size': (960, 860), 'ground': False, 'sun_el': 62},      # 同 fly，不要地面：给剪影用
    'flyside': {'az': 90, 'el': 4, 'lens': 400, 'size': (960, 440), 'ground': True, 'sun_el': 62},
}
LIFT, NOSE_DOWN = 4.0, 6.0


def main():
    import time
    import bpy
    import numpy as np
    import kit as K
    job = json.load(open(sys.argv[sys.argv.index('--') + 1], encoding='utf-8'))
    bridge = json.load(open(job['bridge'], encoding='utf-8'))
    fly, kk = job.get('fly', False), job.get('k', 1)
    sp = importlib.util.spec_from_file_location('owl_asia', job['asia'])
    asia = importlib.util.module_from_spec(sp)
    sp.loader.exec_module(asia)
    sc = bpy.context.scene
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    p = bpy.context.preferences.addons['cycles'].preferences
    gpu = []
    for t in ('OPTIX', 'CUDA'):
        p.compute_device_type = t
        p.get_devices()
        gpu = [q for q in p.devices if q.type == t]
        if gpu:
            break
    if not gpu:
        raise SystemExit('没有找到能用的显卡，不用处理器硬算')
    for q in p.devices:
        q.use = q.type == t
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

    def aim(view, pts):
        az, el = math.radians(view['az']), math.radians(view['el'])
        d = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))
        cam.data.lens, cam.data.clip_end = view['lens'], 4000
        q = d.to_track_quat('Z', 'Y')
        R = np.array(q.to_matrix())
        pts = pts @ R
        tx = 18 / view['lens'] / view.get('margin', 1.03)
        ty = tx / (view['size'][0] / view['size'][1])
        mid = (pts.min(0) + pts.max(0)) / 2
        for _ in range(12):
            x, y, z = (pts - mid).T
            D = max((np.abs(x) / tx + z).max(), (np.abs(y) / ty + z).max())
            sx, sy = x / (D - z), y / (D - z)
            mid = mid + np.array([(sx.max() + sx.min()) / 2 * D, (sy.max() + sy.min()) / 2 * D, 0]) * .9
        cam.location = Vector(R @ (mid + np.array([0, 0, D])))
        cam.rotation_euler = q.to_euler()
        a, e = math.radians(view['az'] + view.get('sun_az', 62)), math.radians(view.get('sun_el', 40))
        to_sun = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
        sun.rotation_euler = to_sun.to_track_quat('Z', 'Y').to_euler()

    def span(objs):
        a = np.concatenate([np.array([(o.matrix_world @ v.co)[:] for v in o.data.vertices]) for o in objs])
        lo, hi = a.min(0), a.max(0)
        return {'x': [round(float(lo[0]), 2), round(float(hi[0]), 2)], 'y': [round(float(lo[2]), 2), round(float(hi[2]), 2)], 'z': [round(float(-hi[1]), 2), round(float(-lo[1]), 2)]}

    blur = bpy.data.materials.new('blur')
    if not blur.node_tree:
        blur.use_nodes = True
    b = next(n for n in blur.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value, b.inputs['Alpha'].default_value = (.03, .03, .035, 1), .9, job.get('blur', .2)
    os.makedirs(job['out'], exist_ok=True)
    log = {}
    hx, hy, z0, z1 = FRAME
    up = LIFT + .6 if fly else 0
    box = np.array([K.P((x, y, z))[:] for x in (-hx, hx) for y in (0, hy + up) for z in (z0, z1)] + [K.P((math.sin(a) * 7.05, 3.8 + up + e, .4 + math.cos(a) * 7.05))[:] for a in (i / 36 * math.tau for i in range(36)) for e in (-.5, .9 if fly else .7)])
    for name in job['types']:
        t = time.time()
        k = K.Kit(bridge, fine=META.get('fine'))
        if name == 'cn':
            d = asia.build_var(k, job.get('asia_var', 'C'), fly)
            info = {'discs': [(d.R, d.PL, asia.HZ)], 'R': d.R, 'long': 14.2, 'wide': d.hw * 2, 'deep': round(d.yt - d.y0, 2), 'PL': round(d.PL, 2)}
        else:
            info = (build_eu if name == 'ru' else build_us)(k, fly)
        k.clay()
        if fly:                                                                  # 飞行：每层桨盘加一片半透明的虚影，整机悬在 LIFT 高、低头
            for R_, pl, hz in info['discs']:
                bm = bmesh.new()
                bm.faces.new([bm.verts.new(K.P((math.sin(a) * R_, pl + .06, hz + math.cos(a) * R_))) for a in (i / 72 * math.tau for i in range(72))])
                dm = bpy.data.meshes.new('disc')
                bm.to_mesh(dm)
                bm.free()
                dm.materials.append(blur)
                disc = bpy.data.objects.new('disc', dm)
                k.col.objects.link(disc)
                disc.parent = k.root
            k.root.rotation_euler = (math.radians(NOSE_DOWN), 0, 0)
            k.root.location = (0, 0, LIFT)
        bpy.context.view_layer.update()
        seen = [o for o in k.objs if not o.hide_render and len(o.data.vertices)]
        core = [o for o in seen if not any(o.name.startswith(n) for n in ('blade', 'cuff', 'whip', 'barrel', 'fan'))]
        hull = [o for o in seen if o.name.startswith('hull') or o.name.startswith('core')]
        log[name] = {**info, 'all': span(seen), 'core': span(core), 'hull': span(hull) if hull and not fly else None}
        for vn in job['views']:
            v = VIEWS[vn]
            aim(v, box)
            ground.hide_render = not v['ground']
            sc.render.resolution_x, sc.render.resolution_y = int(v['size'][0] * kk), int(v['size'][1] * kk)
            sc.render.filepath = os.path.join(job['out'], f'{name}-{vn}.png')
            bpy.ops.render.render(write_still=True)
        log[name]['s'] = round(time.time() - t, 1)
        for o in list(k.col.objects):
            bpy.data.objects.remove(o)
        bpy.data.collections.remove(k.col)
        json.dump(log, open(job['log'], 'w', encoding='utf-8'), indent=1)
    print('DONE')


if __name__ == '__main__':
    main()
