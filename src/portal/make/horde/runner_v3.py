# 第九日 · 主页档案的精细版奔袭者，甲「扑」精做（C-254）。用户在 C-248 的两个白模里选了甲；侧面的大形和姿势照 runner_v2.py 的甲，不换。
# 这一版改的（主会话看图定的五条）：
#   1. 正面要像冲着你来：头压低、夹在两个耸起来的肩头之间；左爪探在最前面（几乎伸直，贴着中线），右爪收在头边举着，两只爪前后差三十厘米上下，靠镜头的透视分出大小，手本身不放大。
#   2. 手收小收薄（×1.55 → ×1.3，掌宽从 13.6 厘米收到 8.6 厘米，掌厚减半）：掌窄而薄，四指各三节，指节是疙瘩、指腹细、指尖收成尖，第一节往手背翘、后两节往掌心勾。
#   3. 头不再像戴帽子：去掉那块带檐的头发壳和脑后那块平板。头发是湿的，九缕各自贴着头皮从发际线翻过头顶（缕和缕之间露头皮，发根埋进头皮），到后脑离开头皮往后飘；发际线中间低、两鬓往后退。
#      眉骨不再整圈外挑（那是帽檐的来处）。眉骨下两个黑窝（眼那一圈往里收，各垫一块最黑的面，中间一道够宽的鼻梁隔开）；下颌张开约三十度，嘴里是黑的。
#   4. 光：主页一律用夜（用户 12-30 定，标准图 docs/play/draft/blender/squad-v3-with-anvil.jpg 最下一格）。不自己打灯：把本文件当成灯光台 stage.py 的模型文件引入（stage.py 只读），夜和黄昏的光、墙、街灯、透明和带背景两种输出都是它的。
#      只在渲染前挪一下它的街灯（_pre()，选项 pool=米数）：光圈顺着它跑的方向往前平移，身子留在黑里，头和前爪先进光；近黑的身子吃光只有士兵的五分之一，冷的补光和边光按选项 fill=、rim= 加倍。
#   5. 质感和 horde.py 那三只同一套：同一张颜色表、同样的大切面、破下摆和布条；不再是短裤光膀子（后腿的裤子到脚踝、裤脚撕烂，上衣盖到肋下、下摆垂着往后飘）。
# 仍然不做：金属骷髅、发光、红眼、四足。
# 两种跑法（启动器 .tmp/c254/run.mjs）：
#   blender -b -P runner_v3.py -- <cmp|persp|sil|join|thumb> <输出文件> <宽> <采样> [别的…]        自己的模式：灰模并排、透视灰模、剪影、拼图、缩图
#   blender -b -P ../stage.py -- 任务.json（任务里 name 写 horde.runner_v3）                      灯光台：环境变量 C254 里写选项（crowd 三只普通转录体同框，tank 和铁砧同框）
# 坐标：z 朝上，人面朝 -Y，x 是人的左手边。
import bpy, bmesh, math, sys, os, json, importlib.util
import numpy as np
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
ARG = sys.argv[sys.argv.index('--') + 1:]
STAGE = ARG[0].lower().endswith('.json')                                                    # 被 stage.py 引入
OPT = [o for o in os.environ.get('C254', '').split(',') if o]
sys.dont_write_bytecode = True
_av = sys.argv
sys.argv = ['x', '--', 'none', os.path.join(HERE, '~none~'), '1', '1']
_sp = importlib.util.spec_from_file_location('runner_v2', os.path.join(HERE, 'runner_v2.py'))
v2 = importlib.util.module_from_spec(_sp)
_sp.loader.exec_module(v2)
sys.argv = _av
h = v2.h                                                                                    # horde.py（v2 已经引过一份，共用）
S = bpy.context.scene
U, F, R = h.U, h.F, h.R
BACK = -F
TMP = os.environ.get('TEMP', HERE)
MEAS = {}


def bend(d, n, a):
    """把方向 d 朝 n 那边掰 a 弧度。"""
    p = n - d * n.dot(d)
    return (d * math.cos(a) + p.normalized() * math.sin(a)).normalized() if p.length > 1e-6 else d


def claw(b, W, along, wide, s, k=1.12, curl=.85, splay=1., mat='skin'):
    """爪：掌窄而薄；四指各三节，关节是疙瘩、指腹细、指尖是尖的；第一节往手背翘，后两节往掌心勾。s 是哪只手（拇指在 wide*s 那一侧）。"""
    along = along.normalized()
    wide = (wide - along * wide.dot(along)).normalized()
    nrm = along.cross(wide)                                                                  # 掌心朝哪

    def rect(c, d, hw, ht):
        sd = (wide - d * wide.dot(d)).normalized()
        th = d.cross(sd)
        return [c + sd * hw + th * ht, c - sd * hw + th * ht, c - sd * hw - th * ht, c + sd * hw - th * ht]

    pw, pl = .033 * k, .072 * k
    kn = W + along * pl - nrm * .005 * k                                                     # 掌指关节那一排，往手背拱一点
    b.loft([rect(W - along * .018, along, .019 * k, .0135 * k), rect(W + along * pl * .45, along, .028 * k, .0105 * k), rect(kn, along, pw, .0085 * k)], mat, cap1=True, amp=.0005)
    LEN = (.100, .113, .103, .082)                                                           # 食指到小指
    mid, knob = (.0054, .0046, .0034), (.0076, .0062, .0013)
    for i in range(4):
        o = (i - 1.5) / 1.5
        fi = i if s < 0 else 3 - i                                                           # 靠拇指的是食指
        ln = LEN[fi] * k
        p = kn + wide * o * (pw - .007 * k) - along * .004
        d = (along + wide * o * .30 * splay - nrm * .24).normalized()
        c1 = curl * (.8 + .4 * h.hh(i, b.seed, s))
        rings = [rect(p, d, .0086 * k, .0078 * k)]
        for j, (f, a) in enumerate(((.45, c1 * .95), (.30, c1 * .85), (.25, 0.))):
            q = p + d * ln * f
            rings.append(rect(p.lerp(q, .5), d, mid[j] * k, mid[j] * k * .9))
            d2 = bend(d, nrm, a) if a else d
            rings.append(rect(q, (d + d2).normalized(), knob[j] * k, knob[j] * k * .92))
            p, d = q, d2
        b.loft(rings, mat, cap1=True, amp=.0003)
    p = W + along * .02 * k + wide * s * .024 * k + nrm * .006 * k                           # 拇指
    d = (along * .6 + wide * s * .7 + nrm * .3).normalized()
    rings = [rect(p, d, .0095 * k, .009 * k)]
    for j, (ln, a) in enumerate(((.05 * k, curl * .6), (.04 * k, 0.))):
        q = p + d * ln
        rings.append(rect(p.lerp(q, .5), d, (.006, .0042)[j] * k, (.0055, .004)[j] * k))
        d2 = bend(d, (nrm + along).normalized(), a) if a else d
        rings.append(rect(q, (d + d2).normalized(), (.0074, .0013)[j] * k, (.007, .0013)[j] * k))
        p, d = q, d2
    b.loft(rings, mat, cap1=True, amp=.0003)


def head3(b, hb, Hu, Hf, Hr, P):
    """头：像一颗蒙着皮的颅骨。眉骨和颧骨一样突，中间眼那一圈收进去，垫两块最黑的面；额头往后斜；下颌张开，嘴里是黑的；头发一缕一缕贴着头皮，到脑后往后飘。"""
    hc = hb + Hf * .012

    def hr(z, w, df, db, sf=0., adj=None):
        r = h.ring(hc + Hu * z, Hu, Hf, 8, w, df, db, e=.86, off=0, sh=sf)                    # 第 2 个点是正前，1、3 是斜前
        for i, (f_, u_) in (adj or {}).items():
            r[i] = r[i] + Hf * f_ + Hu * u_
        return r

    b.loft([hr(.064, .050, .084, .058, .006), hr(.092, .070, .086, .078, 0, {1: (.008, 0), 3: (.008, 0)}), hr(.118, .063, .054, .092), hr(.142, .072, .084, .098, 0, {1: (.002, -.008), 3: (.002, -.008), 2: (0, -.003)}),
            hr(.172, .070, .078, .100), hr(.205, .062, .058, .090, -.006), hr(.236, .034, .034, .052, -.012)], 'skin', cap0=True, cap1=True, amp=.0012)
    nb = lambda z, dp, hw, hd: [hc + Hu * z + Hf * (dp + hd) + Hr * hw, hc + Hu * z + Hf * (dp + hd) - Hr * hw, hc + Hu * z + Hf * (dp - hd) - Hr * hw, hc + Hu * z + Hf * (dp - hd) + Hr * hw]
    b.loft([nb(.138, .074, .011, .012), nb(.108, .084, .014, .017), nb(.096, .08, .012, .012)], 'skin', cap0=True, cap1=True, amp=.0005)      # 鼻梁：够宽，把眼那一圈隔成两个窝（窄了两个窝会连成一条黑杠，像戴墨镜）
    for s in (-1, 1):
        e0 = hc + Hr * s * .066 + Hu * .11 - Hf * .012                                       # 耳朵
        b.tetra(e0 + Hu * .026, e0 - Hu * .028 + Hf * .008, e0 + Hr * s * .018 - Hf * .022 + Hu * .012, e0 - Hf * .02, 'skin')
        c = hc + Hu * .119 + Hr * s * .035 + Hf * .047                                       # 眼窝里垫一块最黑的面：靠鼻梁那头矮、外头高
        v = [b.bm.verts.new(q) for q in (c + Hr * s * .017 - Hu * .016 - Hf * .006, c - Hr * s * .015 - Hu * .012, c - Hr * s * .015 + Hu * .006, c + Hr * s * .017 + Hu * .017 - Hf * .006)]
        b.bm.faces.new(v).material_index = b.mi('shoe')
    ga = P.get('jaw', 1.2)                                                                   # 下颌：绕耳朵下面的轴往下张；0.6 是合着的
    jd, jn = Hf * math.cos(ga) - Hu * math.sin(ga), Hu * math.cos(ga) + Hf * math.sin(ga)
    jc = hc + Hu * .084 - Hf * .012
    jr = lambda x, w, t: [jc + jd * x + Hr * w + jn * t, jc + jd * x - Hr * w + jn * t, jc + jd * x - Hr * w - jn * t, jc + jd * x + Hr * w - jn * t]
    b.loft([jr(-.008, .060, .022), jr(.06, .053, .019), jr(.108, .039, .017), jr(.13, .025, .011)], 'skin', cap0=True, cap1=True, amp=.001)
    t0, t1, j0, j1 = hc + Hu * .067 + Hf * .050, hc + Hu * .07 - Hf * .01, jc + jd * .075 + jn * .013, jc + jd * .005 + jn * .01              # 嘴里：一块最黑的楔子，嘴角比门牙靠后
    b.loft([[t0 + Hr * .037, t0 - Hr * .037, j0 - Hr * .034, j0 + Hr * .034], [t1 + Hr * .04, t1 - Hr * .04, j1 - Hr * .04, j1 + Hr * .04]], 'shoe', cap0=True, cap1=True, amp=.0005)
    # 头发：湿的，一缕一缕贴着头皮往后梳（不是一整块壳，所以没有帽檐）：每缕从发际线起、顺着头骨翻过头顶，到后脑离开头皮往后飘。发际线中间低、两鬓往后退；缕和缕之间露头皮
    C = hc + Hu * .142 - Hf * .004
    n = P.get('locks', 9)
    for i in range(n):
        o = (i - (n - 1) / 2) / ((n - 1) / 2)
        ph = o * 1.15 + (h.hh(i, b.seed, 4) - .5) * .08
        t0 = math.radians(54 + 22 * abs(o) + 12 * h.hh(i, b.seed, 5))
        te = 2.2 if i % 2 == 0 else 2.8                                                      # 一半从头顶后面飘出去，一半贴到后脑勺底下才离开
        hw = .0135 - .0035 * abs(o)
        on = lambda t: (Hf * (.093 * math.cos(t)) + Hu * (.1 * math.sin(t))) * math.cos(ph) + Hr * (.076 * math.sin(ph))
        tm = (t0 + te) / 2
        sd = (-(Hf * (.093 * math.cos(tm)) + Hu * (.1 * math.sin(tm))) * math.sin(ph) + Hr * (.076 * math.cos(ph))).normalized()
        rs = []
        for j in range(4):
            q = on(t0 + (te - t0) * j / 3)
            nn, k_ = q.normalized(), (.45 if j == 0 else 1.)
            up_ = -.004 if j == 0 else .006                                                  # 发根埋进头皮里，不翘起来
            rs.append([C + q + sd * hw * k_ + nn * up_, C + q - sd * hw * k_ + nn * up_, C + q - sd * hw * k_ - nn * .003, C + q + sd * hw * k_ - nn * .003])
        p0 = C + on(te)
        low = te > 2.5
        d = (BACK + R * math.sin(ph) * .1 + U * ((-.45 if low else -.04) - .2 * h.hh(i, b.seed, 7))).normalized()
        ln = (.14 if low else .2) + .22 * h.hh(i, b.seed, 8)
        nn = sd.cross(d).normalized()
        for f_, k_ in ((.4, .8), (.75, .5), (1., .12)):
            c = p0 + d * ln * f_ + (sd * (h.hh(i, f_, 2) - .5) + nn * (h.hh(i, f_, 3) - .5)) * .03 - U * ln * .1 * f_ * f_
            rs.append([c + sd * hw * k_ + nn * .004 * k_, c - sd * hw * k_ + nn * .004 * k_, c - sd * hw * k_ - nn * .004 * k_, c + sd * hw * k_ - nn * .004 * k_])
        b.loft(rs, 'hair', cap1=True, amp=.0006)


def build3(name, P):
    b = h.Body(name, P['seed'])
    lean, hunch, tl, al, sh = P['lean'], P['hunch'], P.get('tl', 1.), P.get('al', 1.), P['sh']
    yaw, top, legsM = P.get('yaw', 0.), P.get('top', 'topD'), P.get('legsM', 'legs')
    rot = lambda k: Matrix.Rotation(yaw * k, 3, U) @ F
    S0 = Vector((0, 0, 1.))
    d0, d1, d2, d3 = h.up(lean), h.up(lean + hunch * .4), h.up(lean + hunch), h.up(lean + hunch * 1.3)
    S1 = S0 + d0 * .15 * tl
    S2 = S1 + d1 * .17 * tl
    S3 = S2 + d2 * .19 * tl
    S4 = S3 + d3 * .06
    SP = [S0 - d0 * .09, S0, S1, S2, S3, S4]
    hipw, wk, rk, hump = P.get('hipw', 1.), P.get('waist', 1.), P.get('rib', 1.), P.get('hump', 1.)
    # 躯干和 v2 的甲一样：胯骨宽、腰收到脊柱那么窄、肋骨下沿一道台阶
    T = [(0, .1, .075, .085), (.9, .15 * hipw, .085, .095), (1.25, .148 * hipw, .078, .09), (1.72, .078 * wk, .05, .062), (2.3, .082 * wk, .05, .07),
         (2.5, .146 * rk, .12 * rk, .1), (3.2, .155 * rk, .116 * rk, .115 * hump), (3.75, sh * .94, .095, .122 * hump), (4., sh, .07, .1 * hump), (4.6, sh * .5, .058, .085), (5., .056, .05, .06)]
    rg = lambda u, k=1., add=0.: h.ring(h.at(SP, u), h.tan(SP, u), rot(u / 5), 8, h.lerp_spec(T, u)[1] * k + add, h.lerp_spec(T, u)[2] * k + add, h.lerp_spec(T, u)[3] * k + add, e=.85)
    b.loft([rg(q[0]) for q in T], 'skin', cap0=True, amp=.002)
    b.loft([rg(0, 1.04), rg(.9, 1.05), rg(1.3, 1.06, .004)], legsM, cap0=True, rag=.03, amp=.003)                      # 裤腰挂在胯骨上
    # 上衣：盖到肋下；人是栽着的，下摆离开肚子往下垂、往后飘，撕烂
    tu = P.get('topu', (4.8, 4.6, 4., 3.75, 3.3, 2.85, 2.5))
    hang = lambda r_, dv: [p + dv for p in r_]
    b.loft([rg(u, 1.06, .007) for u in tu[:-2]] + [hang(rg(tu[-2], 1.1, .01), -U * .012), hang(rg(tu[-1], 1.13, .012), -U * .035 + BACK * .02)], top, rag=P.get('toprag', .08), amp=.004)
    for u in P.get('knobs', (1.5, 1.85, 2.2, 2.6, 3., 3.4, 3.8, 4.25)):                      # 脊椎一节一节顶出来
        c, t = h.at(SP, u), h.tan(SP, u)
        f = (rot(u / 5) - t * rot(u / 5).dot(t)).normalized()
        r = t.cross(f)
        base = c - f * (h.lerp_spec(T, u)[3] * (1.06 if u > 2.5 else 1.) - .006)
        b.tetra(base + t * .03, base - t * .028 + r * .016, base - f * .03 - t * .008, base - t * .028 - r * .016, 'skin' if u < 2.5 else top)
    t3 = d2.normalized()
    f3 = (rot(.8) - t3 * rot(.8).dot(t3)).normalized()
    r3 = t3.cross(f3)
    for s in (-1, 1):                                                                        # 两块肩胛翘着
        c = h.at(SP, 3.55) + r3 * s * .075 - f3 * .11 * hump
        b.tetra(c + t3 * .085 + r3 * s * .05, c - t3 * .09 + r3 * s * .01, c - f3 * .05 - t3 * .03 + r3 * s * .05, c + t3 * .02 - r3 * s * .04, top)
    # 胳膊：肩头耸起来夹着头；肩头和肘是疙瘩，中段细
    J0s = {}
    for s in (-1, 1):
        a = P['arms'][s]
        J0 = S3 + r3 * s * sh * .9 - t3 * .045 - f3 * .01 + f3 * a.get('fwd', 0.) + t3 * a.get('shrug', P.get('shrug', 0.)) + U * a.get('lift', P.get('lift', 0.))
        Jp = J0 - r3 * s * sh * .45 + t3 * .04
        ud, fd = h.dn(a['up'][0], a['up'][1], s), h.dn(a['fo'][0], a['fo'][1], s)
        J1 = J0 + ud * .30 * al
        J2 = J1 + fd * .27 * al
        J = [Jp, J0, J1, J2]
        J0s[s] = J0
        ak = a.get('k', 1.)
        q = lambda u, w: (u, w * ak, w * ak, w * ak)
        ref = v2.fref(ud, fd, a.get('ref', U))
        b.limb(J, [q(.5, .036), q(1., .06), q(1.16, .04), q(1.55, .027), q(1.87, .03), q(2., .048), q(2.12, .034), q(2.45, .029), q(2.8, .02), q(2.94, .026), q(3., .021)], ref, 'skin', amp=.0015)
        sl = a.get('sleeve', 1.3)                                                             # 袖子到哪（1 是肩头，2 是肘，3 是腕）；撕口参差
        us = [u for u in (.5, 1., 1.2, 1.55, 1.86, 2., 2.13, 2.45, 2.8) if u < sl - .12] + [sl]
        b.limb(J, [q(u, (.063 if 1.9 < u < 2.1 or u == 1. else .05) * a.get('loose', 1.)) for u in us], ref, top, rag=a.get('rag', .05), amp=.003)
        for i in range(a.get('strips', 0)):                                                   # 袖子撕成条，往后飘
            u = sl - .25 * i - .05
            v2.strip(b, h.at(J, u) - U * .02, BACK + U * (.12 - .1 * i), .2 + .12 * h.hh(i, s, b.seed), .03, top, i + s * 7 + b.seed)
        hd_ = h.dn(a['fo'][0] + a.get('wr', 0.), a['fo'][1] + a.get('wa', 0.), s)
        claw(b, J2, hd_, a.get('wide', -R), s, k=a.get('hk', 1.12), curl=a.get('curl', .85), splay=a.get('splay', 1.))
        MEAS.setdefault(name, {})['wrist%+d' % s] = [round(v, 2) for v in J2]
        MEAS[name]['shoulder%+d' % s] = [round(v, 2) for v in J0]
    # 腿：姿势照 v2 的甲；裤子一条到脚踝、一条到小腿，裤脚撕烂，膝上一道褶
    for s in (-1, 1):
        g = P['legs'][s]
        H = S0 + R * s * .085 * hipw - U * .03
        td, sd = h.dn(g['th'][0], g['th'][1], s), h.dn(g['sk'][0], g['sk'][1], s)
        K = H + td * .43
        A = K + sd * .41
        J = [H, K, A]
        ref = v2.fref(td, sd, F)
        lk = g.get('k', 1.)
        b.limb(J, [(0, .072 * lk, .075 * lk, .082 * lk), (.5, .046 * lk, .05 * lk, .046 * lk), (.88, .038, .04, .04), (1., .054, .07, .046), (1.12, .038, .04, .04), (1.35, .037, .034, .052 * lk), (1.75, .025, .026, .029), (2., .031, .031, .034)], ref, 'skin', amp=.0015)
        cut = g.get('cut', .8)
        base = [(0, .072 * lk, .075 * lk, .082 * lk), (.5, .05 * lk, .054 * lk, .05 * lk), (1., .052, .062, .046), (1.35, .04, .036, .056), (1.75, .034, .034, .038), (2., .034, .034, .036)]
        us = [u for u in (0, .2, .5, .88, 1., 1.12, 1.35, 1.6) if u < cut - .1] + [cut]
        b.limb(J, [(u,) + tuple(v * 1.16 + .006 + (.004 if abs(u - 1.) < .15 and u != 1. else 0) for v in h.lerp_spec(base, u)[1:]) for u in us], ref, legsM, rag=g.get('rag', .07), amp=.003)
        b.foot(A, s, g.get('yaw', .15), -g['sk'][0] + g.get('flex', .3), g.get('shoe', 'shoe'), k=g.get('fk', 1.))
    # 脖子和头：脖子几乎平着往前探，后脑勺压在背上；脸略往下，从眉骨底下盯着你
    look, roll, hyaw = P['head']
    Hf, Hu = F * math.cos(look) - U * math.sin(look), U * math.cos(look) + F * math.sin(look)
    M = Matrix.Rotation(hyaw, 3, U) @ Matrix.Rotation(roll, 3, Hf)
    Hu, Hf = M @ Hu, M @ Hf
    Hr = Hu.cross(Hf)
    nf, nu = P.get('neck', (1., 0.))
    nd = (F * nf + U * nu).normalized()
    hb = S4 + nd * .085 * P.get('nlen', 1.)
    nk = P.get('nk', 1.)
    b.limb([S4 - d3 * .04, hb, hb + Hu * .07], [(0, .058 * nk, .05 * nk, .06 * nk), (.5, .046 * nk, .046 * nk, .05 * nk), (1.6, .044 * nk, .046 * nk, .05 * nk)], -Hu if abs(nd.dot(Hf)) > .8 else Hf, 'skin', n=6, amp=.002)
    for s in (-1, 1):                                                                        # 斜方肌：从后脑到耸起来的肩头绷着一片，头就夹在里面了
        b.tetra(hb + Hu * .12 - Hf * .07 + Hr * s * .03, J0s[s] + U * .045 - r3 * s * .02, J0s[s] - t3 * .09 + U * .03 - r3 * s * .05, S4 - f3 * .07, top)
        b.tetra(S4 + Hr * s * .05 + F * .03, hb + Hu * .05 + Hr * s * .05 - Hf * .01, S4.lerp(hb, .5) + Hr * s * .03 + Hf * .05, S4 + Hr * s * .09, 'skin')      # 脖子两侧的筋
    head3(b, hb, Hu, Hf, Hr, P)
    for u, x, ln, hw in P.get('rags', ()):                                                  # 肋上、胯上挂着的布条，往后飘
        c, t = h.at(SP, u), h.tan(SP, u)
        f = (F - t * F.dot(t)).normalized()
        v2.strip(b, c + t.cross(f) * x - f * h.lerp_spec(T, u)[3] * .6, BACK - U * .1 + R * x, ln, hw, top if u > 2 else legsM, u * 10 + b.seed)
    bm = b.bm
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    ti, bi = b.mi(top), b.mi('blood')
    for f in bm.faces:                                                                       # 胸口几块近黑的褐（和 horde.py 一样）
        c = f.calc_center_median()
        if f.material_index == ti and (c - S2 - F * .1).length < .2 and h.hh(c.x * 9, c.z * 7, b.seed) < .3:
            f.material_index = bi
    lo = min(v.co.z for v in bm.verts)
    ys = [v.co.y for v in bm.verts]
    my = (min(ys) + max(ys)) / 2
    for v in bm.verts:
        v.co.z += P.get('air', 0.) - lo
        v.co.y -= my
    zs, xs = [v.co.z for v in bm.verts], [v.co.x for v in bm.verts]
    dz, dy = P.get('air', 0.) - lo, -my
    MEAS.setdefault(name, {}).update(side_len=round(max(ys) - min(ys), 2), height=round(max(zs), 2), width=round(max(xs) - min(xs), 2), torso_deg_from_upright=round(math.degrees(math.atan2(-(S3 - S0).y, (S3 - S0).z)), 1),
                                     face_below_level_deg=round(math.degrees(math.asin(-Hf.z)), 1), eye_z=round((hb + Hu * .118).z + dz, 2), head_top_z=round((hb + Hu * .236).z + dz, 2), shift=[round(dy, 2), round(dz, 2)])
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for m in b.mats:
        me.materials.append(h.mat(m))
    return me


# 甲「扑」精做。躯干、腿、腾空照 v2 的甲；改的是肩（耸起来）、脖子和头（压低）、两臂（左爪探到最前、右爪举在头边）、手、头发、衣服
FIG3 = dict(seed=41, lean=.8, hunch=.3, tl=1.08, al=1.32, sh=.17, yaw=-.2, waist=.95, rib=.96, hipw=.95, top='topD', air=.09,
            head=(.1, .14, .0), neck=(1., -.05), nlen=1.2, jaw=1.2, locks=9, shrug=.07, lift=.07,
            rags=[(2.6, .1, .3, .045), (2.9, -.09, .24, .04), (2.45, -.02, .3, .05), (1.1, .12, .2, .03)],
            arms={1: dict(up=(1.15, .14), fo=(1.52, -.2), wr=.25, sleeve=1.5, strips=2, curl=.95, splay=1.8, hk=1.3, rag=.07),
                  -1: dict(up=(1.0, .95), fo=(2.5, -.4), wr=-1.2, sleeve=2.3, strips=1, curl=1., splay=1.3, hk=1.3, rag=.08)},
            legs={1: dict(th=(1.22, -.1), sk=(.12, .2), cut=1.45, flex=.45, shoe='skin', rag=.09), -1: dict(th=(-.72, .06), sk=(-1.72, .28), cut=1.72, flex=.35, yaw=.4, rag=.07)})


# ---------- 灯光台（stage.py）用：build(k) ----------
META = {}
if STAGE and 'tank' in OPT:
    import anvil                                                                             # 铁砧 v5：同一个舞台、同一套光（stage.py 已经把上一级目录放进了搜索路径）
    META = dict(anvil.META)


def optf(name, d=0.):
    return next((float(o.split('=')[1]) for o in OPT if o.startswith(name + '=')), d)


def _pre(scene, *a):
    """渲染前挪一下灯光台的街灯（灯光台本身不改）：pool=米数，街灯连同它那圈光顺着奔袭者跑的方向往前平移，它就是从黑处冲进光圈、头和前爪先进光；rim=倍数，冷边光对近黑的身子加几倍（士兵的反照率是它的五倍上下）。"""
    for o in bpy.data.objects:
        if o.type == 'LIGHT' and not o.get('c254'):
            o['c254'] = 1
            if o.name.startswith('street'):
                o.location.y -= optf('pool')
                o.location.x += optf('poolx')
            if o.name.startswith('rim'):
                o.data.energy *= optf('rim', 1.)
            if o.name.startswith('fill'):
                o.data.energy *= optf('fill', 1.)


def build(k):
    """stage.py 调它。身子不用零件库，直接把网格挂到模型根下；光、镜头、墙、输出都是灯光台的。"""
    bpy.app.handlers.render_pre.append(_pre)
    if optf('room'):                                                                          # 画面里在它前面留出几米：一个不渲染的点，只用来撑大取景的范围
        m = bpy.data.meshes.new('room')
        m.from_pydata([(0, -1.1 - optf('room'), 0), (0, -1.1 - optf('room'), .01), (.01, -1.1 - optf('room'), 0)], [], [])
        o = bpy.data.objects.new('room', m)
        k.col.objects.link(o)
        o.parent = k.root
        k.objs.append(o)
    figs = [('runner', build3('runner', FIG3), (0, 0, 0), 0.)]
    if 'crowd' in OPT:                                                                       # 三只普通转录体在后面，它从它们中间冲出来
        for nm, x, y, rz in (('thin', -.95, 2.3, .1), ('broad', .85, 2.9, -.12), ('fat', -.15, 4.1, .05)):
            figs.append((nm, h.figure(nm, h.FIG[nm]), (x, y, 0), rz))
    if 'tank' in OPT:
        anvil.build(k)
        sc = META.get('scale', 1) or 1
        figs = [(nm, me, (3.6 / sc, 3.0 / sc, 0), .3) for nm, me, _, _ in figs]                    # 车的左后方、靠镜头这一侧（标准图里小队站的位置）
    grp = bpy.data.collections.new('c254figs')                                               # 只照身子的灯用它（灯光链接）
    for nm, me, loc, rz in figs:
        o = bpy.data.objects.new(nm, me)
        grp.objects.link(o)
        o.location, o.rotation_euler = loc, (0, 0, rz)
        if 'tank' in OPT:
            o.scale = (1 / (META.get('scale', 1) or 1),) * 3
        k.col.objects.link(o)
        o.parent = k.root
        k.objs.append(o)
    # C-254 返工：只照身子的三盏冷灯（太阳灯，灯光链接到身子，也只有身子挡它；墙和地一点不受影响，亮度和标准图一样）。近黑的身子反照率约 0.02，灯光台的补光和边光在它身上读不出面。
    #   key=正面补光的强度（镜头左侧 keyaz 度、抬高 25 度）：读出眉骨、鼻梁、嘴、肩、指节、衣服切面的转折；edge=两盏边光的强度（左后 150 度抬高 35 度；右后 -135 度抬高 30 度，乘 edger）：勾头、肩、背、后腿的轮廓
    az = math.radians(json.load(open(ARG[0], encoding='utf-8')).get('view', {}).get('az', 44))
    dirn = lambda a_, e_: Vector((math.sin(az - math.radians(a_)) * math.cos(math.radians(e_)), -math.cos(az - math.radians(a_)) * math.cos(math.radians(e_)), math.sin(math.radians(e_))))
    for nm, col, power, a_, e_, soft in (('c254key', (.42, .58, .85), optf('key'), optf('keyaz', 35), 25, 6), ('c254edgeL', (.5, .68, 1.), optf('edge'), 150, 35, 2), ('c254edgeR', (.5, .68, 1.), optf('edge') * optf('edger', .8), -135, 30, 2)):
        if power:
            d = bpy.data.lights.new(nm, 'SUN')
            d.color, d.energy, d.angle = col, power, math.radians(soft)
            o = bpy.data.objects.new(nm, d)
            o.location = Vector((0, 0, .8)) + dirn(a_, e_) * 40
            o.rotation_euler = (Vector((0, 0, .8)) - o.location).to_track_quat('-Z', 'Y').to_euler()
            k.col.objects.link(o)
            o.light_linking.receiver_collection, o.light_linking.blocker_collection = grp, grp
    print('C254 TRIS ' + json.dumps({nm: h.tris(me) for nm, me, _, _ in figs}))
    print('C254 MEAS ' + json.dumps(MEAS))


# ---------- 自己的模式 ----------
if not STAGE:
    MODE, OUT, WIDE, SAMPLES = ARG[0], ARG[1], int(ARG[2]), int(ARG[3])
    h.SAMPLES = SAMPLES
    if os.path.exists(OUT):
        raise SystemExit('已经有这个文件，换个名字：' + OUT)
    SHOT = os.path.join(TMP, f'c254-{os.getpid()}.png')

    if MODE == 'cmp':                                                                        # 灰模：C-248 的甲和这一版并排，三行是侧面、正面、四分之三
        h.clear()
        h.gpu()
        M = {'a': v2.get('a'), 'c': build3('c', FIG3)}
        n = {k: h.tris(m) for k, m in M.items()}
        print('TRIS ' + json.dumps(n))
        print('MEAS ' + json.dumps({**v2.MEAS, **MEAS}))
        cols, names = ['a', 'c'], {'a': 'C-248 甲「扑」白模', 'c': 'C-254 精做'}
        dx, dz = 2.7, 2.15
        x0 = -dx / 2
        for j, (rot, nm) in enumerate(v2.VIEWS):
            z = (2 - j) * dz
            for i, k in enumerate(cols):
                h.put(M[k], x0 + i * dx, 0, z, rot)
            h.text(nm, x0 - 1.75, 0, z + 1.0, .13, align='LEFT')
        for i, k in enumerate(cols):
            h.text(names[k], x0 + i * dx, 0, -.28, .13)
            h.text(f'{n[k]} 个三角形', x0 + i * dx, 0, -.48, .1, col=(.55, .55, .55))
        wide = dx * 2 + 1.2
        h.text('C-254 奔袭者 · 甲「扑」精做 · 灰模 · 和 C-248 并排', x0 - 1.75, 0, 3 * dz + .1, .14, align='LEFT')
        h.cam((0, -30, 3 * dz / 2 - .1), (0, 0, 3 * dz / 2 - .1), ortho=max(wide, 3 * dz + 1.1))
        v2.clay_lights(3)
        h.render(WIDE, round(WIDE * (3 * dz + 1.1) / wide), SHOT)
        h.final(SHOT, OUT)

    elif MODE == 'persp':                                                                    # 透视灰模：迎面（短焦、贴近）和四分之三，看正面立不立得住。参数：迎面 az 焦距 距离 镜头高
        h.clear()
        h.gpu()
        me = build3('c', FIG3)
        print('TRIS ' + json.dumps({'c': h.tris(me)}))
        print('MEAS ' + json.dumps(MEAS))
        h.put(me, 0, 0, 0, 0)
        g = bpy.data.meshes.new('ground')
        g.from_pydata([(-60, -60, 0), (60, -60, 0), (60, 60, 0), (-60, 60, 0)], [], [(0, 1, 2, 3)])
        S.collection.objects.link(bpy.data.objects.new('ground', g))
        v2.clay_lights(1)
        e = [float(v) for v in ARG[4:8]] if len(ARG) > 7 else [-2, 30, 2.6, 1.1]
        shots, side = [], WIDE // 2
        for az, lens, dist, cz, tgt in ((e[0], e[1], e[2], e[3], Vector((0, -.2, .8))), (38, 60, 4.2, 1.1, Vector((0, -.1, .75))), (28, 180, 3.2, 1.3, Vector((0, -.42, 1.24))), (62, 180, 3.2, 1.2, Vector((.14, -1.06, 1.1)))):
            a = math.radians(az)
            c = tgt + Vector((math.sin(a), -math.cos(a), 0)) * dist
            c.z = cz
            h.cam(c, tgt, lens=lens)
            h.render(side, side, SHOT)
            shots.append(h.load(SHOT))
            os.remove(SHOT)
        h.save(np.concatenate([np.concatenate(shots[:2], 1), np.concatenate(shots[2:], 1)], 0), OUT)

    elif MODE == 'sil':                                                                      # 纯黑剪影：三只普通转录体、C-248 的甲、这一版；上行侧面、下行正面
        h.clear()
        h.gpu()
        order = ['thin', 'broad', 'fat', 'a', 'c']
        M = {k: (build3('c', FIG3) if k == 'c' else v2.get(k)) for k in order}
        S.view_layers[0].material_override = h.flat('black', (0, 0, 0), emit=True)
        h.plain_world((.815, .79, .745))
        xs = [-4.9, -3.4, -1.8, .6, 3.4]
        for j, rot in enumerate((math.pi / 2, 0)):
            for k, x in zip(order, xs):
                h.put(M[k], x, 0, (1 - j) * 2.25, rot)
        for k, x in zip(order, xs):
            h.text({**v2.NAMES, 'a': 'C-248 甲', 'c': 'C-254 精做'}[k], x, 0, -.25, .1, col=(.12, .12, .12))
        h.text('C-254 · 纯黑剪影 · 同一比例尺 · 上行侧面、下行正面', -5.7, 0, 4.4, .11, col=(.12, .12, .12), align='LEFT')
        S.view_settings.exposure = 0
        h.cam((-.6, -30, 2.1), (-.6, 0, 2.1), ortho=11.6)
        h.render(WIDE, round(WIDE * 5.1 / 11.6), SHOT)
        h.final(SHOT, OUT)

    elif MODE == 'join':                                                                     # 几张图左右拼成一张，等高（一张就是转成 jpg）；透明的垫上深色底
        hgt, parts = int(ARG[4]), []
        for p in ARG[5:]:
            if parts:
                parts.append(np.full((hgt, 8, 3), .25, np.float32))
            parts.append(h.fit(h.load(p), h=hgt))
        h.save(np.concatenate(parts, 1), OUT)

    elif MODE == 'stack':                                                                    # 几张图上下拼，等宽
        parts = []
        for p in ARG[4:]:
            if parts:
                parts.append(np.full((8, WIDE, 3), .25, np.float32))
            parts.append(h.fit(h.load(p), w=WIDE))
        h.save(np.concatenate(parts, 0), OUT)

    elif MODE == 'thumb':                                                                    # 缩到 WIDE 宽
        h.save(h.fit(h.load(ARG[4]), w=WIDE), OUT)
