# 第九日 · 主页档案的精细奔袭者（C-327）：做到和三只行尸（husk_v2.py）同一档。用户 12-30 选的「奔袭者也重做到同样精细」。
# 不变的：姿势、体型、四肢长短、哪里破，全部照用户同意过的 runner_v3.py（骨头用它的数字现算，连腾空和前后的位置都一样，两版叠得上）。
# 变的：脸、手臂、爪、腿、衣服不再是放样拼的大块，改用 clay.py 捏：眉骨下两个黑窝、张开的下颌、绷着的筋、指节、肋骨、裤子的褶、撕开的袖子和下摆；布有厚度和里子。
# 颜色、材质、减面、导出都是 husk_v2.py 的那一套（同一种材质），这里只写它自己的骨头、躯干截面、爪子和飘着的东西。
# 用法和 husk_v2.py 一样，名字写 runner：
#   blender -b -P runner_v4.py -- make <输出.blend> runner
#   blender -b -P runner_v4.py -- gray|near|low|lite <输出.jpg> <宽> <采样> <blend,…>
#   blender -b -P ../stage.py -- 任务.json（name 写 horde.runner_v4）   夜景；环境变量 C310：only:runner、only:old（上一版，对比用）、crowd
# 坐标：z 朝上，人面朝 -Y，x 是人的左手边。
import bpy, math, sys, os, tempfile
from types import SimpleNamespace as NS
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
sys.dont_write_bytecode = True
sys.path.insert(0, HERE)
import husk_v2 as H                                                                           # noqa: E402
import clay as K                                                                              # noqa: E402
from clay import noise, pleat, bump, ramp, TAU                                                # noqa: E402

h, r3, U, F, R, hh, np = H.h, H.r3, H.U, H.F, H.R, H.hh, H.np
BACK = -F
O = r3.FIG3                                                                                   # 上一版的数字
KNOBS = (1.5, 1.85, 2.2, 2.6, 3., 3.4, 3.8, 4.25)                                             # 脊椎顶出来的几节


def claw(f, q, W, kn, along, wide, nrm):
    """爪：掌窄而薄；四指各三节，关节是疙瘩、指腹细、指尖是尖的；第一节往手背翘，后两节往掌心勾。长短、弯多少照 runner_v3.claw()。"""
    a, s, k = q.a, q.s, 1.3
    curl, splay = a['curl'], a['splay']
    q.fingers = []
    for i in range(4):
        o = (i - 1.5) / 1.5                                                                   # i = 0 食指，挨着拇指
        j = i if s < 0 else 3 - i
        side = -o * s
        p = kn + wide * side * .0335 - along * (.004 + .008 * max(o, 0) ** 2)
        d = (along + wide * side * .30 * splay - nrm * .24).normalized()
        ln = (.100, .113, .103, .082)[i] * k
        c1 = curl * (.8 + .4 * hh(j, 41, s))
        q.fingers.append([p])
        f.cap(W + along * .015 + wide * side * .015 - nrm * .013, p - nrm * .009, .0042, .0058, .007)      # 手背的筋，一根根绷着
        f.ell(p - nrm * .002, K.frame(d, nrm), (.0112, .0112, .0120), .005)
        for l, bn, r0, r1, r2 in ((.45, .95, .0102, .0074, .0092), (.30, .85, .0086, .0062, .0074), (.25, 0., .0068, .0046, .0014)):
            e = p + d * ln * l
            m = p.lerp(e, .5) - nrm * .001
            f.cap(p, m, r0, r1, .003)
            f.cap(m, e, r1, r2, .003)
            if bn:
                d = r3.bend(d, nrm, c1 * bn)
                f.ell(e - nrm * .001, K.frame(d, nrm), (r2 * 1.12, r2 * 1.12, r2 * 1.2), .003)
            p = e
            q.fingers[-1].append(e)
    p = W + along * .026 + wide * s * .031 + nrm * .008                                       # 拇指
    d = (along * .6 + wide * s * .7 + nrm * .3).normalized()
    f.ell(p + d * .014, K.frame(d, nrm), (.014, .012, .028), .014)
    for ln, bn, r0, r1, r2 in ((.065, .6, .0118, .0080, .0098), (.052, 0., .0090, .0060, .0014)):
        e = p + d * ln
        m = p.lerp(e, .5)
        f.cap(p, m, r0, r1, .004)
        f.cap(m, e, r1, r2, .003)
        p, d = e, r3.bend(d, (nrm + along).normalized(), curl * bn) if bn else d


ARM = dict(claw=claw, wide=-R, k=.84, hk=1.04, reach=.27, elbow=.012, knob=1.15)
P = dict(seed=41, sh=O['sh'], hipw=O['hipw'], tl=O['tl'], al=O['al'], tilt=0., twist=(O['yaw'] * .2, O['yaw'] * .8), dp=1., hump=1., nk=.94, nlen=O['nlen'], air=O['air'], lite=2500, grain=.0058,
         jaw=.62, lop=.03, socket=1.22, instep=True, blind=True, scalp=False, hairseg=6, cling=.5, ridge=.36, seat=.80, ankle=.034, wind=BACK * .62 - U * .16,
         arms={1: dict(ARM, up=(1.15, .14), fo=(1.52, -.2), wr=.25, curl=.95, splay=1.8, sleeve=1.55, rag=.045),
               -1: dict(ARM, up=(1.0, .95), fo=(2.5, -.4), wr=-1.2, curl=1., splay=1.3, sleeve=2.35, rag=.05)},
         legs={1: dict(cut=1.47, rag=.05, k=.92, bare=True, yaw=.15, pitch=-.12 + .45), -1: dict(cut=1.72, rag=.04, k=.92, yaw=.4, pitch=1.72 + .35)})
_at = []


def shift():
    """上一版最后往前后、上下挪了多少：照样挪，两版叠得上。"""
    if not _at:
        r3.build3('runner', O)
        _at.extend(r3.MEAS['runner']['shift'])
    return _at


def bones(P):
    b = NS(P=P)
    lean, hunch, tl, al, sh = O['lean'], O['hunch'], O['tl'], O['al'], O['sh']
    dy, dz = shift()
    rot = lambda k: Matrix.Rotation(O['yaw'] * k, 3, U) @ F
    b.S0 = Vector((0, dy, 1. + dz))
    b.d = [h.up(lean), h.up(lean + hunch * .4), h.up(lean + hunch), h.up(lean + hunch * 1.3)]
    b.S1 = b.S0 + b.d[0] * .15 * tl
    b.S2 = b.S1 + b.d[1] * .17 * tl
    b.S3 = b.S2 + b.d[2] * .19 * tl
    b.S4 = b.S3 + b.d[3] * .06
    b.spine = [b.S0 - b.d[0] * .2, b.S0, b.S1, b.S2, b.S3, b.S4]
    b.ref = lambda u: rot(u / 5)
    b.t3 = b.d[2].normalized()
    b.f3 = (rot(.8) - b.t3 * rot(.8).dot(b.t3)).normalized()
    b.r3 = b.t3.cross(b.f3)
    fp = F * math.cos(lean) - U * math.sin(lean)
    b.pelvis = Matrix((R, -fp, b.d[0])).transposed()
    b.arm = {}
    for s in (-1, 1):
        a, g = P['arms'][s], O['arms'][s]
        q = NS(a=a, s=s)
        q.J0 = b.S3 + b.r3 * s * sh * .9 - b.t3 * .045 - b.f3 * .01 + b.t3 * O['shrug'] + U * O['lift']
        q.Jp = q.J0 - b.r3 * s * sh * .45 + b.t3 * .04
        q.ud, q.fd = h.dn(g['up'][0], g['up'][1], s), h.dn(g['fo'][0], g['fo'][1], s)
        q.J1 = q.J0 + q.ud * .30 * al
        q.J2 = q.J1 + q.fd * .27 * al
        q.hd = h.dn(g['fo'][0] + g.get('wr', 0.), g['fo'][1] + g.get('wa', 0.), s)
        b.arm[s] = q
    b.leg = {}
    for s in (-1, 1):
        g, o = P['legs'][s], O['legs'][s]
        q = NS(g=g, s=s)
        td, q.sd = h.dn(o['th'][0], o['th'][1], s), h.dn(o['sk'][0], o['sk'][1], s)
        q.H = b.S0 + R * s * .085 * O['hipw'] - U * .03
        q.K = q.H + td * .43
        q.A = q.K + q.sd * .41
        q.kf = (q.K - (q.H + q.A) / 2).normalized()
        yaw, p = g['yaw'], g['pitch']
        q.fd = (F * math.cos(yaw) + R * s * math.sin(yaw)).normalized()
        q.fw, q.up = q.fd * math.cos(p) - U * math.sin(p), U * math.cos(p) + q.fd * math.sin(p)
        q.side = q.fw.cross(q.up).normalized() * -1
        b.leg[s] = q
    look, roll, hyaw = O['head']
    Hf, Hu = F * math.cos(look) - U * math.sin(look), U * math.cos(look) + F * math.sin(look)
    M = Matrix.Rotation(hyaw, 3, U) @ Matrix.Rotation(roll, 3, Hf)
    b.nd = (F * O['neck'][0] + U * O['neck'][1]).normalized()
    b.hb = b.S4 + b.nd * .085 * O['nlen']
    b.Z, b.Y = M @ Hu, M @ Hf
    b.X = b.Z.cross(b.Y)
    b.hk = 1.
    b.hp = lambda x, y, z: b.hb + b.X * x + b.Y * (y + .012) + b.Z * z
    b.sn = b.S3.lerp(b.S4, .45) + b.f3 * .062
    b.stain = b.S2 + F * .1
    b.torso = lambda f, g: torso(b, f, g)
    return b


# 躯干的截面照上一版：胯骨宽、腰收到脊柱那么窄、肋骨下沿一道台阶。(u, 半宽, 前半厚, 后半厚)
BODY = [(0, .095, .075, .085), (.9, .1425, .085, .095), (1.25, .139, .078, .090), (1.72, .076, .052, .064), (2.2, .080, .054, .068), (2.52, .136, .110, .098), (3.2, .149, .112, .114), (3.75, .156, .094, .120), (4., .150, .072, .102), (4.6, .085, .058, .084), (5., .056, .050, .060)]
COAT = [(1.6, .158, .156, .120), (2.2, .156, .146, .118), (2.6, .154, .132, .114), (3.2, .161, .124, .126), (3.75, .168, .106, .132), (4., .160, .082, .112), (4.6, .094, .066, .093), (5., .066, .060, .068)]


def torso(b, f, g, spec=BODY):
    return f.sweep(b.spine, [(q[0],) + tuple(v + g for v in q[1:]) for q in spec], b.ref, soft=.4, e=2.25, step=.010, m=.045)


def back(b, u, spec, out=0.):
    """后背正中 u 处，皮肤（或衣服）表面外 out 米的点，和那里的轴。"""
    t = h.tan(b.spine, u)
    n = (b.ref(u) - t * b.ref(u).dot(t)).normalized()
    return h.at(b.spine, u) - n * (h.lerp_spec(spec, u)[3] + out), K.frame(t, n)


def stream(bd, Fs, p, d, ln, hw, mat, seed, n=6):
    """撕成条的布，根上还连着衣服，往后飘：根部埋进布里，越到梢越窄，边上不齐，中间翻一下。"""
    pts = K.fall(Fs, p, d, ln, n, pull=BACK * .35 - U * .10, off=.004, jit=.34, seed=seed)
    q, nn = pts[0]
    pts[0] = (q - nn * .012, nn)
    v0 = (pts[1][0] - pts[0][0]).normalized()
    sd = v0.cross(nn).normalized()
    H.ribbon(bd, pts, lambda t: hw * (1 - .72 * t ** 1.6) * (1 + .30 * (hh(round(t * n), seed) - .5)), .0022, mat, wide=sd + nn * (.5 * (hh(seed, 3) - .5)))


def runner(b, bd):
    P, A = b.P, b.arm
    head = H.skull(b)
    # 皮：露着的是肚子、腰、肋骨下沿
    skin = H.box(b, b.spine + [A[1].J0, A[-1].J0], .15, .0052)
    o = torso(b, skin, 0.)
    n2 = noise(o.p * 6, 3)
    o.bulk((pleat(o.u * 5.4 - np.abs(o.phi) * .55 + n2 * .2, 1.6) - .55) * .013 * bump(o.u, 2.85, .55) * (.35 + np.sin(o.phi) ** 2)      # 肋骨一根根的
           - .012 * bump(o.u, 1.95, .35) * np.cos(o.phi / 2) ** 2 + n2 * .003)
    skin.lay(o)
    H.girdle(b, skin, -.014)
    for u in KNOBS[:4]:
        c, ax = back(b, u, BODY, -.004)
        skin.ell(c, ax, (.012, .016, .017), .012)
    for s in (-1, 1):                                                                         # 胯骨尖顶着裤腰
        t = h.tan(b.spine, 1.3)
        n = (b.ref(1.3) - t * b.ref(1.3).dot(t)).normalized()
        skin.cap(h.at(b.spine, 1.33) + t.cross(n) * s * .105 + n * .050, h.at(b.spine, 1.2) + t.cross(n) * s * .128, .020, .024, .025)
    tr = H.trousers(b, g=.010, seed=5, waist=1.30, rag=.012)
    # 上衣：盖到肋下，下摆离开肚子垂着、往后飘
    f = H.box(b, b.spine[1:] + [A[-1].J0, A[-1].J1, A[-1].J1.lerp(A[-1].J2, .5), A[1].J0, A[1].J1, h.at(b.spine, 2.) + b.f3 * .1], .105, .0046)
    C = f.like(-9.)
    o = torso(b, f, .004, COAT)
    H.drape(o, 21, hem=.012, crunch=.016, N=8, mid=3.2, pull=.020)
    n1 = noise(o.p * np.array([5, 5, 5]), 77)
    o.bulk((pleat(o.phi / TAU * 9 + n1 * .9, 1.7) - .5) * .024 * ramp(o.u, 3.1, 2.2))         # 下摆竖着的波浪
    hem = 2.26 + .16 * np.cos(o.phi) + .10 * np.sin(o.phi * 2 + 1.)                          # 前面短一点，看得见肋骨下沿
    H.snip(C, o, (hem - o.u) * o.len + H.jag(o, 31, .034), .06)
    f.lay(o)
    H.girdle(b, f, .008)
    for s in (-1, 1):                                                                         # 两块肩胛隔着布翘着
        c = h.at(b.spine, 3.5) + b.r3 * s * .082 - b.f3 * .112
        f.cap(c + b.t3 * .075 + b.r3 * s * .035, c - b.t3 * .08 - b.r3 * s * .006, .026, .018, .035)
    for u in KNOBS[3:]:
        c, ax = back(b, u, COAT, -.006)
        f.ell(c, ax, (.013, .017, .020), .016)
    H.neckhole(b, f, C, .060, .03)
    H.sleeve(b, f, C, -1, .012, 1.02, 41, A=.015, twist=.012)
    H.sleeve(b, f, C, 1, .012, 1.02, 43, A=.012, twist=.012)
    f.shell(.0085, C)
    parts = [(head, H.head_mat(b), 2050), (skin, 'skin', 480), (H.arm(b, -1), 'arm-1', 1350), (H.arm(b, 1), 'arm1', 1350), (f, 'topD', 2400), (tr, 'legs', 1750), (H.shoe(b, -1), 'shoe-1', 340), (H.shoe(b, 1), 'skin', 600)]
    bd.strands = [(g, .0082) for s in (-1, 1) for g in A[s].fingers]                         # 减面版的手指加粗一点，不然减没了
    # 肋上、胯上、袖口撕成条的布，往后飘。位置照上一版
    for i, (u, x, ln, hw) in enumerate(O['rags']):
        u = max(u, 2.75) if u > 2 else 1.12
        c, ax = back(b, u, COAT if u > 2 else BODY, .02)
        stream(bd, [f] if u > 2 else [tr], c + ax[0] * x, BACK - U * .1 + R * x, ln, hw * .8, 'topD' if u > 2 else 'legs', 11 + i * 3)
    for s in (-1, 1):
        q = A[s]
        for i in range(O['arms'][s]['strips']):
            u = P['arms'][s]['sleeve'] - .28 - .22 * i
            stream(bd, [f], h.at([q.Jp, q.J0, q.J1, q.J2], u) + (BACK * .6 + U * (.5 - i)).normalized() * .06, BACK + U * (.12 - .1 * i), .2 + .12 * hh(i, s, 41), .024, 'topD', 31 + i * 5 + s)
    # 头发：湿的，一绺一绺贴着头皮往后梳，到后脑离开头皮飘出去；绺和绺之间露头皮
    L = []
    for i, (x, y, z, d) in enumerate(H.scalp(5, 88, front=.44)):
        far = .13 + .27 * hh(i, 8) ** 1.4 if y < .03 else .15 + .12 * hh(i, 8)
        L.append((x, y, z, (d[0] * .35 + (hh(i, 4) - .5) * .25, -1., .35 if y > .02 else 0. if y > -.04 else -.25), far, .0074 + .0040 * hh(i, 6)))
    H.locks(b, bd, [head, f], [q for i, q in enumerate(L) if q[2] > .10 or i % 2])
    return parts


P['bones'] = bones
H.FIG = {'runner': P, **H.FIG}
H.PARTS['runner'] = runner
FIG = H.FIG


def r_views(mode, b):
    c = Vector((0, 0, .84))
    if mode in ('gray', 'lite'):
        return [(-6, c, 2.0, 3), (40, c, 2.1, 5), (90, c, 2.3, 2), (215, c, 2.2, 10)]
    if mode == 'near':
        return [(8, b.hp(0, .03, .12), .42, -2), (64, b.hp(0, .02, .11), .46, 4), (28, b.arm[1].J2 + b.arm[1].hd * .10, .46, 14), (-24, b.arm[-1].J2 + b.arm[-1].hd * .06, .52, 4),
                (90, b.S2, 1.0, 0), (24, b.leg[1].A - U * .05, .75, 4)]
    return [(20, c, 2.1, -20), (160, c, 2.2, -16), (60, b.S1, 1.0, -22), (300, b.S2, 1.0, -8)]


H.r_views = r_views
H.AIMS.update(face=lambda: bones(P).hp(0, .03, .10), left=lambda: bones(P).arm[1].J2 + bones(P).arm[1].hd * .08, right=lambda: bones(P).arm[-1].J2 + bones(P).arm[-1].hd * .05)


# ---------- 灯光台、export_fine.py 用 ----------
META, FIG3, MEAS, build = {}, r3.FIG3, H.MEAS, H.build


def build3(name, P_):
    """给 export_fine.py：站直了多高。照上一版量，骨头是一样的。"""
    r3.build3(name, P_)
    H.MEAS['tall'], H.MEAS['runner'] = r3.MEAS[name], 'runner_v4'


if not H.STAGE and __name__ == '__main__':
    H.run()
