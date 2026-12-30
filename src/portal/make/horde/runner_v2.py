# 第九日 · 主页档案的精细版奔袭者，推倒重做（C-248，白模两案）。用户看了 c239_dusk_runner_1920_v1.jpg：造型不对，照「终结者」重建。
# 上一版（horde.py 的 runner）像穿大衣的速滑选手、秃头光脸。这一版从终结者取的是手法（看的图在 E:\ninth-day\archive\ref\terminator-dark-fate、terminator-zero；terminator 文件夹是空的）：
#   1. 骨架一样的瘦硬结构：腰收到只剩脊柱宽，肋骨下沿是一道台阶，胳膊和身子之间、肋和胯之间留出空（dark-fate 05）。
#   2. 关节外露：肩、肘、膝、胯骨、脊椎、肩胛是肢体上最宽的地方，中段反而细（dark-fate 05、03）。
#   3. 头锁住目标：身子怎么栽，脸都是水平地正对着你；脸本身看不清，只剩眉骨下的黑窝和张开的下颌，或者整个藏在兜帽里（dark-fate 06、zero 05、07）。
#   4. 一条前伸的长斜线：胳膊像一根探出来的长刺，是全身最长的直线，指着你（dark-fate 01）。
#   5. 破碎的轮廓：烧剩、撕剩的布条从胳膊和肋上挂下来往后飘，轮廓不闭合；左右不对称，坏了也不停（dark-fate 01、06）。
# 不取的：金属骷髅、红眼睛、任何发光。它是人变的转录体：近黑、不发光、两条腿跑，不做四足。
# 身体不用 horde.py 的 figure()，另写 build()；放样、手、脚、灯、天这些工具从 horde.py 引用（只读）。坐标：z 朝上，人面朝 -Y。
#   blender -b -P runner_v2.py -- <sheet|cmp|sil|dusk|join> <输出文件> <宽> <采样> [a|b] [别的图…]
import bpy, bmesh, math, sys, os, json, importlib.util
import numpy as np
from mathutils import Vector, Matrix

ARG = sys.argv[sys.argv.index('--') + 1:]
MODE, OUT, WIDE, SAMPLES = ARG[0], ARG[1], int(ARG[2]), int(ARG[3])
HERE = os.path.dirname(os.path.abspath(__file__))
TMP = os.environ.get('TEMP', HERE)
sys.dont_write_bytecode = True
_av = sys.argv
sys.argv = ['x', '--', 'none', 'x', '1', '1']
_sp = importlib.util.spec_from_file_location('horde', os.path.join(HERE, 'horde.py'))
h = importlib.util.module_from_spec(_sp)
_sp.loader.exec_module(h)
sys.argv = _av
h.SAMPLES = SAMPLES
S = bpy.context.scene
U, F, R = h.U, h.F, h.R
BACK = -F
if os.path.exists(OUT):
    raise SystemExit('已经有这个文件，换个名字：' + OUT)


def fref(t1, t2, fallback):
    """肢体放样时哪边算「前」：关节顶出去的方向；几乎是直的就用 fallback。"""
    v = t1.normalized() - t2.normalized()
    return v.normalized() if v.length > .3 else fallback


def strip(b, base, d, ln, hw, mat, k, wave=.05):
    """一条往 d 方向飘的破布：竖着的薄片，越往后越窄，末端参差。"""
    d = d.normalized()
    wd = U * .8 + R * (.6 if h.hh(k, 1) > .5 else -.6)
    wd = (wd - d * wd.dot(d)).normalized()
    nd = d.cross(wd)
    rr = lambda c, w_: [c + wd * w_ + nd * .004, c - wd * w_ + nd * .004, c - wd * w_ - nd * .004, c + wd * w_ - nd * .004]
    j = lambda i: (wd * (h.hh(k, i, 2) - .5) + nd * (h.hh(k, i, 3) - .5)) * wave
    b.loft([rr(base - d * .02, hw), rr(base + d * ln * .4 + j(1) - U * ln * .05, hw * .85), rr(base + d * ln * .75 + j(2) - U * ln * .12, hw * .6), rr(base + d * ln + j(3) - U * ln * .2, hw * .25)], mat, cap1=True, amp=.003)


MEAS = {}


def build(name, P):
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
    # 躯干：胯骨宽、腰收到脊柱那么窄、肋骨下沿一道台阶、肩是两个骨尖
    T = [(0, .1, .075, .085), (.9, .15 * hipw, .085, .095), (1.25, .148 * hipw, .078, .09), (1.72, .078 * wk, .05, .062), (2.3, .082 * wk, .05, .07),
         (2.5, .146 * rk, .12 * rk, .1), (3.2, .155 * rk, .116 * rk, .115 * hump), (3.75, sh * .94, .095, .122 * hump), (4., sh, .07, .1 * hump), (4.6, sh * .5, .058, .085), (5., .056, .05, .06)]
    rg = lambda u, k=1., add=0.: h.ring(h.at(SP, u), h.tan(SP, u), rot(u / 5), 8, h.lerp_spec(T, u)[1] * k + add, h.lerp_spec(T, u)[2] * k + add, h.lerp_spec(T, u)[3] * k + add, e=.85)
    b.loft([rg(q[0]) for q in T], 'skin', cap0=True, amp=.002)
    b.loft([rg(0, 1.04), rg(.9, 1.05), rg(1.3, 1.06, .004)], legsM, cap0=True, rag=.03, amp=.003)                      # 裤腰挂在胯骨上
    b.loft([rg(u, 1.05, .006) for u in P.get('topu', (4.8, 4.6, 4., 3.75, 3.3))], top, rag=P.get('toprag', .07), amp=.004)   # 上衣只剩肩和胸那一截，下沿撕烂
    # 脊椎一节一节顶出来，两块肩胛翘着
    for u in P.get('knobs', (1.5, 1.85, 2.2, 2.6, 3., 3.4, 3.8, 4.25)):
        c, t = h.at(SP, u), h.tan(SP, u)
        f = (rot(u / 5) - t * rot(u / 5).dot(t)).normalized()
        r = t.cross(f)
        base = c - f * (h.lerp_spec(T, u)[3] * (1.05 if u > 3.25 else 1.) - .006)
        b.tetra(base + t * .03, base - t * .028 + r * .016, base - f * .03 - t * .008, base - t * .028 - r * .016, 'skin' if u < 3.25 else top)
    t3 = d2.normalized()
    f3 = (rot(.8) - t3 * rot(.8).dot(t3)).normalized()
    r3 = t3.cross(f3)
    for s in (-1, 1):
        c = h.at(SP, 3.55) + r3 * s * .075 - f3 * .11 * hump
        b.tetra(c + t3 * .085 + r3 * s * .05, c - t3 * .09 + r3 * s * .01, c - f3 * .05 - t3 * .03 + r3 * s * .05, c + t3 * .02 - r3 * s * .04, top)
    # 胳膊：肩头和肘是疙瘩，中段细
    for s in (-1, 1):
        a = P['arms'][s]
        J0 = S3 + r3 * s * sh * .9 - t3 * .045 - f3 * .01 + f3 * a.get('fwd', 0.)
        Jp = J0 - r3 * s * sh * .45 + t3 * .04
        ud, fd = h.dn(a['up'][0], a['up'][1], s), h.dn(a['fo'][0], a['fo'][1], s)
        J1 = J0 + ud * .30 * al
        J2 = J1 + fd * .27 * al
        J = [Jp, J0, J1, J2]
        ak = a.get('k', 1.)
        q = lambda u, w: (u, w * ak, w * ak, w * ak)
        ref = fref(ud, fd, a.get('ref', U))
        b.limb(J, [q(.5, .036), q(1., .06), q(1.16, .04), q(1.55, .027), q(1.87, .03), q(2., .048), q(2.12, .034), q(2.45, .029), q(2.8, .02), q(2.97, .027)], ref, 'skin', amp=.0015)
        sl = a.get('sleeve', 1.3)                                                             # 袖子到哪（1 是肩头，2 是肘，3 是腕）；撕口参差
        us = [u for u in (.5, 1., 1.2, 1.55, 1.86, 2., 2.13, 2.45, 2.8) if u < sl - .12] + [sl]
        b.limb(J, [q(u, (.062 if 1.9 < u < 2.1 or u == 1. else .05) * a.get('loose', 1.)) for u in us], ref, top, rag=a.get('rag', .05), amp=.003)
        for i in range(a.get('strips', 0)):                                                   # 袖子撕成条，往后飘
            u = sl - .25 * i - .05
            strip(b, h.at(J, u) - U * .02, BACK + U * (.12 - .1 * i), .2 + .12 * h.hh(i, s, b.seed), .03, top, i + s * 7 + b.seed)
        hd_ = h.dn(a['fo'][0] + a.get('wr', 0.), a['fo'][1], s)
        b.hand(J2, hd_, s, 'skin', curl=a.get('curl', .6), k=a.get('hk', 1.25), wide=a.get('wide'), splay=a.get('splay', 2.4))
        MEAS.setdefault(name, {})['hand%+d' % s] = [round(v, 2) for v in (J2 + hd_ * .15)]
    # 腿：直接给大腿和小腿的角度（腾空的姿势没有踩地的脚可以定）；膝盖是疙瘩
    for s in (-1, 1):
        g = P['legs'][s]
        H = S0 + R * s * .085 * hipw - U * .03
        td, sd = h.dn(g['th'][0], g['th'][1], s), h.dn(g['sk'][0], g['sk'][1], s)
        K = H + td * .43
        A = K + sd * .41
        J = [H, K, A]
        ref = fref(td, sd, F)
        lk = g.get('k', 1.)
        b.limb(J, [(0, .072 * lk, .075 * lk, .082 * lk), (.5, .046 * lk, .05 * lk, .046 * lk), (.88, .038, .04, .04), (1., .054, .07, .046), (1.12, .038, .04, .04), (1.35, .037, .034, .052 * lk), (1.75, .025, .026, .029), (2., .031, .031, .034)], ref, 'skin', amp=.0015)
        cut = g.get('cut', .8)
        us = [u for u in (0, .2, .5, .88, 1., 1.12, 1.35, 1.75) if u < cut - .1] + [cut]
        b.limb(J, [(u,) + tuple(v * 1.16 + .006 for v in h.lerp_spec([(0, .072 * lk, .075 * lk, .082 * lk), (.5, .05 * lk, .054 * lk, .05 * lk), (1., .052, .062, .046), (1.35, .04, .036, .056), (2., .031, .031, .034)], u)[1:]) for u in us], ref, legsM, rag=g.get('rag', .07), amp=.003)
        b.foot(A, s, g.get('yaw', .15), -g['sk'][0] + g.get('flex', .3), g.get('shoe', 'shoe'), k=g.get('fk', 1.))
    # 脖子和头：脸是水平的，正对着前面；脖子从栽下去的肩上硬抬起来
    look, roll, hyaw = P['head']
    Hf, Hu = F * math.cos(look) - U * math.sin(look), U * math.cos(look) + F * math.sin(look)
    M = Matrix.Rotation(hyaw, 3, U) @ Matrix.Rotation(roll, 3, Hf)
    Hu, Hf = M @ Hu, M @ Hf
    Hr = Hu.cross(Hf)
    nd = (d3 + Hu * .6 + F * P.get('crane', .6)).normalized()
    hb = S4 + nd * .085 * P.get('nlen', 1.)
    nref = Hf if abs(nd.dot(Hf)) < .8 else -Hu
    nk = P.get('nk', 1.)
    b.limb([S4 - d3 * .04, hb, hb + Hu * .07], [(0, .058 * nk, .05 * nk, .06 * nk), (.5, .044 * nk, .044 * nk, .05 * nk), (1.6, .044 * nk, .046 * nk, .05 * nk)], nref, 'skin', n=6, amp=.002)
    for i, sgn in enumerate((-1, 1)):                                                         # 脖子两侧绷出来的筋
        b.tetra(S4 + Hr * sgn * .05 + F * .03, hb + Hu * .05 + Hr * sgn * .05 - Hf * .01, S4.lerp(hb, .5) + Hr * sgn * .03 + Hf * .05, S4 + Hr * sgn * .09 - F * .0, 'skin')
    hc = hb + Hf * .012
    hr = lambda hh_, w, df, db, sf, k=1.: h.ring(hc + Hu * hh_, Hu, Hf, 8, w * k, df * k, db * k, e=.86, off=0, sh=sf)
    # 头：从上牙那一线往上；眼睛那一圈往里收，眉骨和颧骨突出来，眼窝自己就黑了
    b.loft([hr(.066, .056, .086, .06, .008), hr(.09, .071, .091, .08, 0), hr(.118, .064, .054, .094, 0), hr(.143, .077, .1, .1, 0), hr(.196, .068, .08, .098, 0), hr(.234, .04, .044, .06, -.006)], 'skin', cap0=True, cap1=True, amp=.0015)
    b.tetra(hc + Hu * .142 + Hf * .092, hc + Hu * .088 + Hf * .086 + Hr * .016, hc + Hu * .093 + Hf * .112, hc + Hu * .088 + Hf * .086 - Hr * .016, 'skin')      # 鼻子
    for s in (-1, 1):
        e0 = hc + Hr * s * .068 + Hu * .11 - Hf * .012
        b.tetra(e0 + Hu * .028, e0 - Hu * .03 + Hf * .008, e0 + Hr * s * .02 - Hf * .022 + Hu * .012, e0 - Hf * .02, 'skin')
    ga = .82 + P.get('gape', .4)                                                             # 下颌：一块楔子，绕耳朵下面的轴往下张
    jd, jn = Hf * math.cos(ga) - Hu * math.sin(ga), Hu * math.cos(ga) + Hf * math.sin(ga)
    jc = hc + Hu * .082 - Hf * .018
    jr = lambda x, w, t: [jc + jd * x + Hr * w + jn * t, jc + jd * x - Hr * w + jn * t, jc + jd * x - Hr * w - jn * t, jc + jd * x + Hr * w - jn * t]
    b.loft([jr(-.01, .06, .022), jr(.07, .052, .02), jr(.118, .034, .019), jr(.13, .022, .012)], 'skin', cap0=True, cap1=True, amp=.001)
    if P.get('hood'):                                                                       # 兜帽：帽檐比脸靠前，脸在洞里；帽尖往后拖
        hx = lambda x, w, df, db, dz=0.: h.ring(hc + Hu * (.112 + dz) + Hf * x, -Hf, Hu, 8, w, df, db, e=.9)
        b.loft([hx(.17, .08, .135, .13, -.006), hx(.128, .09, .142, .132), hx(.07, .1, .148, .135), hx(-.03, .1, .142, .125), hx(-.1, .078, .115, .11), hx(-.17, .04, .06, .05, -.02), hx(-.25, .012, .02, .015, -.07)], top, cap1=True, amp=.004)
        b.loft([h.ring(S4 - d3 * .02, d3, F, 8, .1, .09, .1, e=.85), h.ring(hb + Hu * .03 - Hf * .02, Hu, Hf, 8, .095, .1, .1, e=.85)], top, amp=.004)
    else:                                                                                   # 头发：一块罩住头顶和后脑的硬壳，后面甩出几绺
        b.loft([hr(.241, .043, .047, .058, -.008), hr(.2, .0715, .086, .096, -.008), hr(.15, .0775, .066, .078, -.026), hr(.09, .074, .02, .07, -.045)], 'hair', cap0=True, rag=.03, amp=.003)
        for i in range(P.get('locks', 5)):
            o = (i - 2) / 2
            strip(b, hc + Hu * (.17 - .03 * abs(o) - .05 * (i % 2)) - Hf * .075 + Hr * o * .05, BACK - U * (.05 + .22 * (i % 3)) + R * o * .2, .2 + .16 * h.hh(i, b.seed), .04, 'hair', i + b.seed, wave=.03)
    for u, x, ln, hw in P.get('rags', ()):                                                  # 肋上、胯上挂着的布条，往后飘
        c, t = h.at(SP, u), h.tan(SP, u)
        f = (F - t * F.dot(t)).normalized()
        strip(b, c + t.cross(f) * x - f * h.lerp_spec(T, u)[3] * .6, BACK - U * .1 + R * x, ln, hw, top if u > 2 else legsM, u * 10 + b.seed)
    bm = b.bm
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    ti, bi = b.mi(top), b.mi('blood')
    for f in bm.faces:
        c = f.calc_center_median()
        if f.material_index == ti and (c - S2 - F * .1).length < .2 and h.hh(c.x * 9, c.z * 7, b.seed) < .3:
            f.material_index = bi
    lo = min(v.co.z for v in bm.verts)
    ys = [v.co.y for v in bm.verts]
    my = (min(ys) + max(ys)) / 2
    for v in bm.verts:
        v.co.z += P.get('air', 0.) - lo
        v.co.y -= my
    zs = [v.co.z for v in bm.verts]
    MEAS.setdefault(name, {}).update(side_len=round(max(ys) - min(ys), 2), height=round(max(zs), 2), torso_deg_from_upright=round(math.degrees(math.atan2(-(S3 - S0).y, (S3 - S0).z)), 1), face_below_level_deg=round(math.degrees(math.asin(-Hf.z)), 1),
                                     head_ahead_of_front_foot=round(max(-v.co.y for v in bm.verts if v.co.z > max(zs) - .25) - max(-v.co.y for v in bm.verts if v.co.z < min(zs) + .12), 2))
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for m in b.mats:
        me.materials.append(h.mat(m))
    return me


PALM = -R
FIG = {
    # 甲「扑」：瘦长的骨架，上身栽到离竖直约 45 度，两只手一高一低伸到脸前面来抓，整个人腾空。头压在两臂之间，脸是平的
    'a': dict(seed=41, lean=.8, hunch=.3, tl=1.08, al=1.32, sh=.17, yaw=.16, waist=.95, locks=4, rib=.96, hipw=.95, top='topD', air=.09, gape=.5, crane=.7, nlen=1.25,
              head=(.02, .2, .0), rags=[(2.6, .1, .3, .04), (2.9, -.09, .22, .035), (1.1, .12, .2, .03)],
              arms={-1: dict(up=(1.4, .72), fo=(2.05, -.4), sleeve=1.35, curl=.8, splay=3., wide=PALM, wr=-.95, rag=.06, hk=1.55),
                    1: dict(up=(1.0, .82), fo=(1.8, -.3), sleeve=2.25, strips=2, curl=.7, splay=3., wide=PALM, wr=-.75, rag=.08, hk=1.55)},
              legs={1: dict(th=(1.22, -.1), sk=(.12, .2), cut=1.45, flex=.45, shoe='skin', rag=.09), -1: dict(th=(-.72, .06), sk=(-1.72, .28), cut=.8, flex=.35, yaw=.4)}),
    # 乙「追」：中等个头、肩宽一些，戴着兜帽；上身只前倾二十来度，一侧肩和一只手探在最前面，另一只胳膊是坏的，垂着拖在后面；前脚掌刚蹬地，人已经栽过了脚
    'b': dict(seed=53, lean=.46, hunch=.3, tl=1., al=1.12, sh=.2, yaw=-.5, waist=1.05, rib=1.05, hump=1.12, top='topA', hood=True, gape=.3, crane=.9, nlen=1.1, air=0., nk=1.1,
              head=(.0, -.26, .0), topu=(4.8, 4.6, 4., 3.75, 3.2, 2.5, 2.25), toprag=.09, knobs=(1.5, 1.85, 2.2, 3., 3.4, 3.8, 4.25), rags=[(2.3, -.1, .28, .04), (2.4, .08, .2, .035)],
              arms={1: dict(up=(1.22, .06), fo=(1.52, -.05), sleeve=2.4, curl=.75, splay=3., wide=PALM, wr=-.55, rag=.08, fwd=.05, hk=1.5),
                    -1: dict(up=(-.6, .22), fo=(-.95, .14), sleeve=2.9, strips=3, curl=.2, splay=2.2, rag=.1, ref=F, k=.95)},
              legs={-1: dict(th=(-.66, .04), sk=(-1.02, .08), cut=1.5, flex=.6, rag=.08), 1: dict(th=(1.22, -.12), sk=(-.2, .22), cut=1.2, flex=.5, yaw=.35, shoe='skin')}),
}
NAMES = {'a': '甲「扑」', 'b': '乙「追」', 'old': '上一版（C-239）', 'thin': '转录体：瘦高', 'broad': '转录体：宽肩', 'fat': '转录体：胖'}


def get(k):
    if k in FIG:
        return build(k, FIG[k])
    me = h.figure('runner' if k == 'old' else k, h.FIG['runner' if k == 'old' else k])
    if k == 'old':
        ys = [v.co.y for v in me.vertices]
        my = (min(ys) + max(ys)) / 2
        for v in me.vertices:
            v.co.y -= my
    return me


SHOT = os.path.join(TMP, f'c248-{os.getpid()}.png')
VIEWS = ((math.pi / 2, '侧面'), (0, '正面'), (math.radians(38), '四分之三'))


def clay_lights(zc):
    S.view_layers[0].material_override = h.flat('clay', (.42, .42, .42))
    h.plain_world((.035, .037, .042), (.16, .17, .19))
    h.lamp('SUN', (1, .97, .92), 3.2, (-12, -20, 22), (0, 0, zc), 4)
    h.lamp('SUN', (.6, .7, 1), .9, (16, 6, 8), (0, 0, zc), 8)
    for o in S.collection.objects:
        if o.type == 'FONT':
            o.visible_shadow = False
    S.view_settings.exposure = 0


if MODE in ('sheet', 'cmp'):                                                               # 灰模：每列一只，三行是侧面、正面、四分之三
    h.clear()
    h.gpu()
    cols = ['a', 'b'] if MODE == 'sheet' else ['old', 'a', 'b']
    M = {k: get(k) for k in cols}
    n = {k: h.tris(m) for k, m in M.items()}
    print('TRIS ' + json.dumps(n))
    print('MEAS ' + json.dumps(MEAS))
    dx, dz = 2.5, 2.15
    x0 = -dx * (len(cols) - 1) / 2
    for j, (rot, nm) in enumerate(VIEWS):
        z = (2 - j) * dz
        for i, k in enumerate(cols):
            h.put(M[k], x0 + i * dx, 0, z, rot)
        h.text(nm, x0 - 1.75, 0, z + 1.0, .13, align='LEFT')
    for i, k in enumerate(cols):
        h.text(NAMES[k], x0 + i * dx, 0, -.28, .13)
        h.text(f'{n[k]} 个三角形', x0 + i * dx, 0, -.48, .1, col=(.55, .55, .55))
    wide = dx * len(cols) + 1.2
    h.text('C-248 奔袭者推倒重做 · 白模' + ('两案' if MODE == 'sheet' else ' · 和上一版并排'), x0 - 1.75, 0, 3 * dz + .1, .14, align='LEFT')
    h.cam((0, -30, 3 * dz / 2 - .1), (0, 0, 3 * dz / 2 - .1), ortho=max(wide, 3 * dz + 1.1))
    clay_lights(3)
    h.render(WIDE, round(WIDE * (3 * dz + 1.1) / wide), SHOT)
    h.final(SHOT, OUT)

elif MODE == 'sil':                                                                        # 纯黑剪影：上行侧面、下行正面；普通转录体三只、上一版、两案
    h.clear()
    h.gpu()
    order = ['thin', 'broad', 'fat', 'old', 'a', 'b']
    M = {k: get(k) for k in order}
    S.view_layers[0].material_override = h.flat('black', (0, 0, 0), emit=True)
    h.plain_world((.815, .79, .745))
    xs = [-5.6, -4.1, -2.5, -.3, 2.3, 4.9]
    for j, rot in enumerate((math.pi / 2, 0)):
        for k, x in zip(order, xs):
            h.put(M[k], x, 0, (1 - j) * 2.25, rot)
    for k, x in zip(order, xs):
        h.text(NAMES[k], x, 0, -.25, .1, col=(.12, .12, .12))
    h.text('C-248 · 纯黑剪影 · 同一比例尺 · 上行侧面、下行正面', -6.4, 0, 4.4, .11, col=(.12, .12, .12), align='LEFT')
    S.view_settings.exposure = 0
    h.cam((0, -30, 2.1), (0, 0, 2.1), ortho=13.4)
    h.render(WIDE, round(WIDE * 5.1 / 13.4), SHOT)
    h.final(SHOT, OUT)

elif MODE == 'dusk':                                                                       # 黄昏：它朝着镜头冲过来。镜头贴地、偏开正面 az 度
    h.clear()
    h.gpu()
    k = ARG[4]
    az = math.radians(float(ARG[5]) if len(ARG) > 5 else -30)
    me = get(k)
    print('MEAS ' + json.dumps(MEAS))
    fig = h.put(me, 0, 0, 0, 0)
    tgt, wide, lens = Vector((0, -.1, .86)), 3.3, 85
    side, back = Vector((math.cos(az), math.sin(az), 0)), Vector((-math.sin(az), math.cos(az), 0))
    c = tgt - back * (wide / 2 / (18 / lens))
    c.z = .62
    h.cam(c, tgt, lens=lens)
    g = bpy.data.meshes.new('ground')
    g.from_pydata([(-900, -900, 0), (900, -900, 0), (900, 900, 0), (-900, 900, 0)], [], [(0, 1, 2, 3)])
    road = h.flat('road', (.2, .2, .205), rough=1.)
    next(n_ for n_ in road.node_tree.nodes if n_.type == 'BSDF_PRINCIPLED').inputs['Specular IOR Level'].default_value = 0.
    g.materials.append(road)
    S.collection.objects.link(bpy.data.objects.new('ground', g))
    paint, ruin, ruin2 = h.flat('paint', (.5, .49, .46), rough=.8), h.flat('ruin', (.062, .066, .088), emit=True), h.flat('ruin2', (.034, .038, .054), emit=True)
    for i in range(-2, 9):                                                                   # 路中线顺着它跑的方向，一直通到镜头脚下
        a0 = Vector((.9, i * 4.2 - 1., 0))
        m = bpy.data.meshes.new('line')
        m.from_pydata([(a0.x - .07, a0.y - 1.3, .004), (a0.x + .07, a0.y - 1.3, .004), (a0.x + .07, a0.y + 1.3, .004), (a0.x - .07, a0.y + 1.3, .004)], [], [(0, 1, 2, 3)])
        m.materials.append(paint)
        S.collection.objects.link(bpy.data.objects.new('line', m))

    def cutout(base, quads, m_):
        vs, fs = [], []
        for q in quads:
            n_ = len(vs)
            vs += [tuple(base + side * x + U * z) for x, z in q]
            fs.append((n_, n_ + 1, n_ + 2, n_ + 3))
        o = bpy.data.meshes.new('ruin')
        o.from_pydata(vs, [], fs)
        o.materials.append(m_)
        S.collection.objects.link(bpy.data.objects.new('ruin', o))

    def wall(i, x, d_, wd, ht, m_):                                                          # 失守区的断墙：一段一段，顶一高一低，有的斜着塌到地
        qs, cx, hp, j = [], -wd / 2, ht * (.5 + .5 * h.hh(i, 1)), 0
        while cx < wd / 2:
            cw = 1.2 + 1.6 * h.hh(i, j, 2)
            r_ = h.hh(i, j, 3)
            h1 = .4 + .5 * h.hh(i, j, 5) if r_ < .12 else max(1.4, min(ht, hp + 3 * (1 if h.hh(i, j, 4) < .45 else -1))) if r_ < .5 else hp + (h.hh(i, j, 4) - .5) * .5
            qs.append(((cx, 0), (cx + cw, 0), (cx + cw, h1), (cx, hp)))
            cx, hp, j = cx + cw, h1, j + 1
        cutout(tgt * Vector((1, 1, 0)) + back * d_ + side * x, qs, m_)

    def pole(x, d_, ht, tilt_, arm, m_):
        tx = ht * math.tan(tilt_)
        cutout(tgt * Vector((1, 1, 0)) + back * d_ + side * x, [((-.09, 0), (.09, 0), (tx + .06, ht), (tx - .06, ht)), ((tx, ht - .12), (tx, ht + .04), (tx + arm, ht - .3), (tx + arm, ht - .44))], m_)

    for i in range(9):
        wall(i, (i - 4) * 24 + 10 * h.hh(i, 7), 140 + 50 * h.hh(i, 8), 12 + 10 * h.hh(i, 9), 6 + 9 * h.hh(i, 10) ** 1.5, ruin)
    for i, (x, wd, ht) in enumerate(((-21, 9, 4.6), (-10, 5, 2.4), (13, 9, 5.), (25, 6, 2.8))):
        wall(20 + i, x, 55 + 10 * h.hh(i, 11), wd, ht, ruin2)
    for x, d_, ht, tl_, arm in ((-13, 52, 8.5, .2, 1.7), (9.5, 60, 8., -.11, -1.6), (20, 80, 8.5, .06, 1.6)):
        pole(x, d_, ht, tl_, arm, ruin2)
    figs = bpy.data.collections.new('figs')
    figs.objects.link(fig)

    def rim(col, power, th, el, soft):
        d = (back * math.cos(math.radians(th)) + side * math.sin(math.radians(th))) * math.cos(math.radians(el)) + U * math.sin(math.radians(el))
        h.lamp('SUN', col, power, tgt + d * 40, tgt, soft)
        S.collection.objects[-1].light_linking.receiver_collection = figs

    rim((1., .62, .33), 26, 58, 22, 1.5)                                                     # 侧后的琥珀边：勾出肩、肘、膝这些骨尖
    rim((.5, .68, 1.), 9, -70, 40, 4)                                                        # 另一侧偏高的冷边
    low = (back * math.cos(.45) + side * math.sin(.45)).normalized()
    h.lamp('SUN', (1., .66, .4), 2.6, tgt + low * 40 + U * 5.5, tgt, 1.2)                    # 贴地的低太阳：长影子朝镜头拖过来
    h.dusk_world(low)
    S.view_settings.exposure = .25
    h.render(WIDE, round(WIDE * 9 / 16), SHOT)
    h.final(SHOT, OUT)

elif MODE == 'join':                                                                       # 几张图左右拼成一张，等高
    hgt = int(ARG[4])
    parts = []
    for p in ARG[5:]:
        if parts:
            parts.append(np.full((hgt, 8, 3), .25, np.float32))
        parts.append(h.fit(h.load(p), h=hgt))
    h.save(np.concatenate(parts, 1), OUT)
