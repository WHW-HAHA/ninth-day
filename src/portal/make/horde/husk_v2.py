# 第九日 · 主页档案的精细行尸三只（C-310）：甲 瘦高（衬衫领带，左前臂没了，光着左脚拖地）、乙 宽肩厚背（敞着的工装外套，头垂到肩下）、丙 胖（背带工装裤断了一根背带，头仰着歪过去）。
# 体型、前倾、驼背、缺前臂的数字从 horde.py 的 FIG 来（它照 src/game/walker.js 的 build()），这里只加：侧弯、扭转、头往哪边倒、衣服。
# 捏法在 clay.py（距离场），颜色表和灯光钩子用 horde.py、runner_v3.py 的（都只读）。近黑、没有高光、眼睛不发光、没有红线。
# 每只一张网格，只用一种材质的不同颜色，没有贴图；摆一群靠转向、左右镜像、高矮和 sway()（顺着高度弯一点、拧一点，脚不动）。
# 用法（启动器 .tmp/c310/run.mjs，一律 heavy 排队）：
#   blender -b -P husk_v2.py -- make <输出.blend> <thin,broad,fat>      捏，存网格：fine 近看用，lite 后排用
#   blender -b -P husk_v2.py -- gray|near|low <输出.jpg> <宽> <采样> <blend,…>     白模：四个角度／近看／从低处和背后看有没有漏
#   blender -b -P husk_v2.py -- glb <输出.glb> <blend,…>
#   blender -b -P ../stage.py -- 任务.json（name 写 horde.husk_v2）      夜景；环境变量 C310 写选项（trio、crowd、only=…、runner）
# 坐标：z 朝上，人面朝 -Y，x 是人的左手边。
import bpy, bmesh, math, sys, os, json, tempfile, time, importlib.util
import numpy as np
from types import SimpleNamespace as NS
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.abspath(__file__))
sys.dont_write_bytecode = True
sys.path.insert(0, HERE)
ARG = sys.argv[sys.argv.index('--') + 1:]
STAGE = ARG[0].lower().endswith('.json')
OPT = [o for o in os.environ.get('C310', '').split(',') if o]
os.environ['C254'] = ','.join(o for o in OPT if o.split('=')[0] in ('pool', 'poolx', 'rim', 'fill'))      # 灯光台的街灯怎么挪，用奔袭者那一个钩子
_av = sys.argv
if not STAGE:                                                                                # runner_v3 靠一个 .json 参数知道自己是被引入的
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as _f:
        _f.write('{}')
    sys.argv = ['x', '--', _f.name]
_sp = importlib.util.spec_from_file_location('runner_v3', os.path.join(HERE, 'runner_v3.py'))
r3 = importlib.util.module_from_spec(_sp)
_sp.loader.exec_module(r3)
sys.argv = _av
if not STAGE:
    os.remove(_f.name)
h, v2 = r3.h, r3.v2
import clay as K                                                                              # noqa: E402
from clay import noise, pleat, bump, ramp, wrap, TAU                                          # noqa: E402

U, F, R = h.U, h.F, h.R
hh = h.hh
h.COL.update({'tie': (.013, .010, .011), 'eye': (.036, .036, .034), 'tooth': (.046, .042, .035), 'mouth': (.005, .004, .004), 'sole': (.011, .011, .012), 'topE': (.019, .018, .019), 'strap': (.009, .009, .010)})
OP = lambda n, d=0.: next((float(o.split('=')[1]) for o in OPT if o.startswith(n + '=')), d)
MEAS = {}

FIG = {
    'thin': {**h.FIG['thin'], 'hip': .872, 'sway': -.035, 'side': (-.05, .05, .15), 'twist': (-.1, .16), 'tilt': -.2, 'hunch': .36, 'neckd': (.72, .62, .28), 'look': .3, 'roll': -.62, 'hyaw': .2, 'jaw': .34, 'droop': .02, 'seed': 3,
             'arms': {-1: dict(up=(.02, .13), fo=(.2, .02), wr=.12, curl=.5, pron=.5, sleeve=2.35, rag=.05), 1: dict(up=(-.12, .2), gone=True, sleeve=1.8, rag=.10)},
             'legs': {-1: dict(x=.06, fwd=.17, yaw=.14, knock=.1), 1: dict(x=.12, fwd=-.3, pitch=.72, yaw=-.12, knock=.3, bare=True, rag=.07, cut=1.68)}},
    'broad': {**h.FIG['broad'], 'hip': .85, 'side': (.03, -.03, -.07), 'twist': (.12, -.14), 'nlen': .72, 'nk': 1.15, 'neckd': (1., .12, -.12), 'look': .92, 'roll': .3, 'hyaw': -.2, 'jaw': .22, 'droop': -.012, 'seed': 11,
              'arms': {-1: dict(up=(.30, .16), fo=(.42, .0), wr=.1, curl=.75, pron=.9, sleeve=2.86, rag=.035, k=1.2, hk=1.1), 1: dict(up=(-.06, .2), fo=(.14, .06), wr=.05, curl=.45, pron=.4, sleeve=2.6, rag=.07, k=1.2, hk=1.1)},
              'legs': {-1: dict(x=.12, fwd=-.24, pitch=.42, yaw=.3, knock=.1, k=1.1, boot=True), 1: dict(x=.12, fwd=.17, yaw=.2, knock=.06, k=1.1, boot=True)}},
    'fat': {**h.FIG['fat'], 'hip': .872, 'side': (.03, .03, -.02), 'twist': (.06, -.1), 'nlen': .42, 'nk': 1.28, 'lean': .0, 'hunch': .22, 'tilt': .12, 'neckd': (.45, .85, -.22), 'look': -.34, 'roll': .5, 'hyaw': .1, 'jaw': .62, 'seed': 23,
            'arms': {-1: dict(up=(-.12, .36), fo=(.3, .12), wr=.1, curl=.5, pron=.5, sleeve=1.62, rag=.03, k=1.3, hk=1.05), 1: dict(up=(.12, .42), fo=(.72, .16), wr=.2, curl=.7, pron=1.1, sleeve=1.5, rag=.05, k=1.3, hk=1.05)},
            'legs': {-1: dict(x=.17, fwd=.13, yaw=.42, k=1.2, knock=.1), 1: dict(x=.18, fwd=-.13, yaw=.5, k=1.2, knock=.14, pitch=.12)}},
}
NAMES = {'thin': '甲 瘦高，左前臂没了', 'broad': '乙 宽肩厚背', 'fat': '丙 胖'}


# ---------- 骨头 ----------
def bones(P):
    if 'bones' in P:                                                                          # 奔袭者有自己的骨头（runner_v4.py）
        return P['bones'](P)
    b = NS(P=P)
    L, Hn, tl = P['lean'], P['hunch'], P.get('tl', 1.)
    sd, tw = P['side'], P['twist']
    dr = lambda a, s: (h.up(a) * math.cos(s) + R * math.sin(s)).normalized()
    b.S0 = Vector((P.get('sway', 0), P.get('hipy', 0), P['hip']))
    b.d = [dr(L, sd[0]), dr(L + Hn * .5, sd[1]), dr(L + Hn, sd[2]), dr(L + Hn * 1.3 + .12, sd[2])]
    b.S1 = b.S0 + b.d[0] * .17 * tl
    b.S2 = b.S1 + b.d[1] * .19 * tl
    b.S3 = b.S2 + b.d[2] * .17 * tl
    b.S4 = b.S3 + b.d[3] * .055
    b.spine = [b.S0 - U * .2, b.S0, b.S1, b.S2, b.S3, b.S4]
    b.ref = lambda u: Matrix.Rotation(tw[0] + (tw[1] - tw[0]) * min(max((u - 1) / 3, 0), 1), 3, U) @ F
    b.t3 = b.d[2]
    b.f3 = (b.ref(4) - b.t3 * b.ref(4).dot(b.t3)).normalized()
    b.r3 = b.t3.cross(b.f3)
    sh, al, tilt = P['sh'], P.get('al', 1.), P['tilt']
    b.arm = {}
    for s in (-1, 1):
        a = P['arms'][s]
        q = NS(a=a, s=s)
        q.J0 = b.S3 + b.r3 * s * sh * .86 + b.t3 * (s * sh * .86 * tilt - .04) - b.f3 * .01
        q.Jp = q.J0 - b.r3 * s * sh * .45 + b.t3 * .035
        q.ud = h.dn(a['up'][0], a['up'][1], s)
        q.J1 = q.J0 + q.ud * .29 * al
        q.fd = q.ud if a.get('gone') else h.dn(a['fo'][0], a['fo'][1], s)
        q.J2 = q.J1 + q.fd * (.06 if a.get('gone') else .255 * al)
        q.hd = h.dn(a.get('fo', (0, 0))[0] + a.get('wr', 0.), a.get('fo', (0, 0))[1] - .06, s)
        b.arm[s] = q
    b.leg = {}
    for s in (-1, 1):
        g = P['legs'][s]
        q = NS(g=g, s=s)
        pr = Matrix.Rotation(tw[0], 3, U) @ R
        H = b.S0 + pr * s * .088 * P.get('hipw', 1.) - U * (.03 + s * P.get('droop', 0.))
        p, yaw = g.get('pitch', 0.), g.get('yaw', .12)
        A = Vector((s * g['x'] + P.get('sway', 0) * .3, -g['fwd'], .075 * math.cos(p) + .19 * math.sin(p)))
        kf = F * math.cos(yaw * .5 - g.get('knock', 0.)) + R * s * math.sin(yaw * .5 - g.get('knock', 0.))
        q.H = H
        q.K, q.A = h.ik(H, A, .43, .41, kf)
        q.kf, q.sd = kf, (q.A - q.K).normalized()
        q.fd = (F * math.cos(yaw) + R * s * math.sin(yaw)).normalized()
        q.fw, q.up = q.fd * math.cos(p) - U * math.sin(p), U * math.cos(p) + q.fd * math.sin(p)
        q.side = q.fw.cross(q.up).normalized() * -1
        b.leg[s] = q
    n = P['neckd']
    b.nd = (F * n[0] + U * n[1] + R * n[2]).normalized()
    b.hb = b.S4 + b.nd * .085 * P.get('nlen', 1.)
    lk = P['look']
    Hf, Hu = F * math.cos(lk) - U * math.sin(lk), U * math.cos(lk) + F * math.sin(lk)
    M = Matrix.Rotation(P['hyaw'], 3, U) @ Matrix.Rotation(P['roll'], 3, Hf)
    b.Z, b.Y = M @ Hu, M @ Hf
    b.X = b.Z.cross(b.Y)
    b.hk = P.get('hd', 1.)
    b.hp = lambda x, y, z: b.hb + (b.X * x + b.Y * (y + .012) + b.Z * z) * b.hk
    b.sn = b.S3.lerp(b.S4, .45) + b.f3 * .062                                                 # 胸骨上窝
    return b


# ---------- 头和脖子 ----------
def skull(b):
    P, k_, X, Y, Z, q = b.P, b.hk, b.X, b.Y, b.Z, b.hp
    pts = np.array([q(x, y, z) for x in (-.11, .11) for y in (-.14, .15) for z in (-.08, .26)] + [b.S3 + b.r3 * v + b.t3 * w + b.f3 * y for v in (-.17, .17) for w in (-.12, .06) for y in (-.09, .1)])
    f = K.Field(pts.min(0) - .01, pts.max(0) + .01, .0027)
    ax, S = (X, Y, Z), (-1, 1)
    e = lambda c, r, k=.012, op='+', a=ax: f.ell(q(*c), a, [v * k_ for v in r], k, op)
    c = lambda a, d, r0, r1=None, k=.01, op='+': f.cap(q(*a), q(*d), r0 * k_, None if r1 is None else r1 * k_, k, op)
    fatk = P.get('jowl', 1.)
    e((0, -.018, .150), (.0715, .094, .084), 0)                                               # 颅
    e((0, .036, .160), (.056, .046, .050), .025)
    e((0, .040, .098), (.047 * fatk, .046, .052), .02)                                        # 上颌
    for s in S:
        e((s * .083, .046, .150), (.017, .034, .034), .02, '-')                               # 太阳穴凹
        c((s * .012, .083, .135), (s * .047, .064, .139), .0085, .0085, .012)                 # 眉骨
        c((s * .032, .070, .098), (s * .066, .022, .107), .012, .010, .012)                   # 颧骨
        e((s * .033, .092, .118), [v * P.get('socket', 1.) for v in (.0195, .024, .0155)], .009, '-')      # 眼窝
        if P.get('blind'):                                                                    # 只剩两个窝：没有眼球和眼皮，眼皮留着会像眼镜框
            continue
        e((s * .032, .062, .118), (.0135, .0135, .0125), .003)                                # 眼球，陷在里面
        c((s * .019, .078, .1265), (s * .046, .066, .1255), .0045, .0045, .005)               # 上眼皮耷拉着
        c((s * .020, .075, .1085), (s * .045, .066, .1095), .0035, .0035, .006)               # 眼袋
    c((0, .080, .130), (0, .102, .095), .0068, .0100, .010)                                   # 鼻梁
    for s in S:
        e((s * .0095, .094, .091), (.0085, .011, .0085), .006)
        e((s * .006, .099, .0835), (.0035, .006, .004), .003, '-')
        e((s * .077, -.006, .112), (.0075, .019, .031), .006)                                 # 耳朵
        e((s * .084, .000, .114), (.006, .010, .017), .004, '-')
    c((-.020, .076, .070), (0, .088, .0725), .0062, .0068, .008)                              # 上唇
    c((.020, .076, .070), (0, .088, .0725), .0062, .0068, .008)
    ga = P['jaw']                                                                             # 下颌：绕耳朵下面的轴往下张
    lop = P.get('lop', .05)                                                                   # 往一边歪一点，死人的下巴是挂着的
    ca, sa = math.cos(ga), math.sin(ga)

    def jw(x, y, z):
        y, z = y + .002, z - .088
        return (x + lop * (.1 * y + .1) * ga, -.002 + y * ca + z * sa, .088 - y * sa + z * ca)
    for s in S:
        c(jw(s * .056, .000, .088), jw(s * .051 * fatk, .010, .044), .0105, .0115, .015)
        c(jw(s * .051 * fatk, .010, .044), jw(s * .017, .076, .030), .0115, .0115, .015)
        a, d = Vector((s * .046, .036, .088)), Vector(jw(s * .042, .044, .048))              # 腮：绷在两排牙之间的皮，往里陷
        c(a, d, .010 * fatk, .010 * fatk, .014)
    e(jw(0, .078, .031), (.021, .014, .015), .012)                                            # 下巴尖
    c(jw(-.020, .076, .053), jw(0, .087, .0545), .0058, .0062, .007)                          # 下唇
    c(jw(.020, .076, .053), jw(0, .087, .0545), .0058, .0062, .007)
    e(jw(0, .045, .034), (.040, .036, .012), .012)                                            # 口底
    m = (Vector((0, .085, .066)) + Vector(jw(0, .085, .058))) / 2
    gap = (Vector((0, .085, .066)) - Vector(jw(0, .085, .058))).length / 2
    e(tuple(m - Vector((0, .012, 0))), (.0225, .045, gap + .005), .005, '-')                 # 嘴
    b.mouth = (m, gap)
    if P.get('jowl', 1) > 1:                                                                  # 双下巴
        e(jw(0, .045, .018), (.045, .042, .020), .02)
    else:
        for s in S:
            e((s * .058, .052, .072), (.014, .026, .020), .018, '-')                          # 瘦的两颊凹进去
    # 脖子：两条胸锁乳突肌、喉结、锁骨，都绷着
    nk = P.get('nk', 1.)
    w = b.S3 - b.t3 * .03
    o = f.sweep([w, b.S4, b.hb + b.nd * .005, q(0, -.03, .075)], [(0, .075 * nk, .055, .065 * nk), (1, .056 * nk, .050 * nk, .055 * nk), (2, .050 * nk, .048 * nk, .050 * nk), (3, .048 * nk, .048, .045)], lambda u: b.f3.lerp(b.Y, min(u / 3, 1)), soft=.4, m=.03)
    f.lay(o, .02)
    for s in S:
        f.cap(q(s * .056, -.022, .080), b.sn + b.r3 * s * .012, .0115, .0075, .012)
        f.cap(b.sn + b.r3 * s * .014, b.arm[s].J0 + b.t3 * .035 - b.r3 * s * .02, .0095, .010, .014)      # 锁骨
        f.cap(b.S4 - b.f3 * .035 + b.r3 * s * .02, b.arm[s].J0 + b.t3 * .02 - b.r3 * s * .05, .042, .034, .03)      # 斜方肌
    f.cap(q(0, .040, .012), b.sn - b.f3 * .012, .0165, .0135, .012)
    f.cap(q(0, .046, -.006), q(0, .047, -.016), .0125, .0115, .008)
    f.ell(b.S3 - b.t3 * .07, (b.r3, b.f3, b.t3), (.15, .072, .10), .03)
    for i, (x, y, z, r) in enumerate(P.get('gash', ())):                                      # 伤口：一道豁开的口子
        f.ell(q(x, y, z), ax, (.004 + .3 * r, .012, r), .004, '-')
    return f


def head_mat(b):
    k_, (mc, gap) = b.hk, b.mouth
    M = np.array([b.X, b.Y, b.Z])
    hl = b.P.get('line', 0.)
    gash = b.P.get('gash', ())

    def mat(c, n):
        l = M @ (np.array(c) - np.array(b.hb)) / k_ - np.array((0, .012, 0))
        x, y, z = l
        if abs(x) < .021 and y > .02 and abs(y - mc[1]) < .062 and ((x / .0225) ** 2 + ((z - mc[2]) / (gap + .0065)) ** 2) < 1 and y < .084:
            return 'mouth'
        for s in (-1, 1):
            if (x - s * .032) ** 2 + (y - .062) ** 2 + (z - .118) ** 2 < (.0148 * b.P.get('socket', 1.)) ** 2 and y > .068 - .02 * (b.P.get('socket', 1.) - 1):
                return 'mouth' if b.P.get('blind') else 'eye'                                # blind：两个黑窝，没有眼白
        for gx, gy, gz, r in gash:
            if ((x - gx) / .012) ** 2 + ((z - gz) / (r * 1.25)) ** 2 + ((y - gy) / .03) ** 2 < 1:
                return 'blood'
        nz = float(noise([(x * 60, y * 60, z * 60)], 3)[0]) * .010
        if y < .075 and z > .05 and (z + nz > (.196 + hl - .5 * x * x / .07 if y > .035 else .150 + (y - .035) * .5 if abs(x) > .05 and y > -.01 else .085 if y < -.03 else .13)) and b.P.get('scalp', True):
            return 'hair'
        return 'skin'
    return mat


# ---------- 手臂和手 ----------
def limb_ref(d0, d1, fall_):
    v = d0 - d1
    return v.normalized() if v.length > .12 else fall_


def arm(b, s):
    P, q, a = b.P, b.arm[s], b.arm[s].a
    k, hk = a.get('k', 1.) * P.get('thin', 1.), a.get('hk', 1.) * (1.04 if P.get('al', 1) > 1.1 else 1.)
    J = [q.J0, q.J1, q.J2]
    tip = q.J2 + q.hd * (.05 if a.get('gone') else a.get('reach', .23 * hk))
    pts = np.array([q.J0 + q.ud * .05, q.J1, q.J2, tip])
    f = K.Field(pts.min(0) - .075, pts.max(0) + .075, .0026)
    ref = -limb_ref(q.ud, q.fd, -F)                                                           # 前：肘窝那一侧
    o = f.sweep(J, [(.0, .050 * k, .052 * k, .050 * k), (.4, .043 * k, .050 * k, .046 * k), (.8, .036 * k, .038 * k, .040 * k), (1., .038 * k, .035 * k, .038 * k), (1.22, .043 * k, .040 * k, .036 * k), (1.6, .034 * k, .031 * k, .030 * k), (1.9, .027 * k, .021 * k, .021 * k), (2., .027 * k, .019 * k, .019 * k)] if not a.get('gone')
                else [(0, .050 * k, .052 * k, .050 * k), (.5, .042 * k, .048 * k, .045 * k), (1., .038 * k, .037 * k, .039 * k), (1.6, .037 * k, .034 * k, .035 * k), (2., .026, .024, .024)], ref, m=.02)
    if a.get('gone'):
        o.bulk(noise(o.p * 55, 7) * .007 * ramp(o.u, 1.1, 1.9))                               # 断口烂糟糟的
        f.lay(o)
        d = q.fd
        n = d.cross(F).normalized()
        f.cap(q.J2 - d * .03, q.J2 + d * .038 + n * .008, .0085, .0065, .004)                 # 两根骨头茬
        f.cap(q.J2 - d * .03 + n * .016, q.J2 + d * .020 - n * .012, .0075, .0055, .004)
        q.f = f
        return f
    f.lay(o)
    f.ell(q.J1 - ref * a.get('elbow', .030) * k, K.frame(q.fd, ref), [v * a.get('knob', 1.) for v in (.013, .011, .016)], .012)      # 肘尖
    along = q.hd.normalized()
    pr = a.get('pron', .4)
    wide = a.get('wide') or F * s * math.cos(pr) - R * math.sin(pr)
    wide = (wide - along * wide.dot(along)).normalized()
    nrm = along.cross(wide) * 1.                                                              # 掌心朝哪
    if nrm.dot(-R * s) < 0 and abs(pr) < .8 and not a.get('wide'):
        nrm = -nrm
    W = q.J2
    f.ell(W - q.fd * .022 - wide * s * .021 * k - nrm * .012, K.frame(q.fd, nrm), (.009, .009, .010), .008)      # 尺骨头
    t = hk
    kn = W + along * .092 * t
    o = f.sweep([W - q.fd * .03, W + along * .012, W + along * .05 * t, kn], [(0, .025 * k, .019 * k, .019 * k), (1, .0265 * t, .0185 * t, .0185 * t), (2, .037 * t, .0135 * t, .0155 * t), (3, .039 * t, .0105 * t, .0115 * t)], -nrm, soft=.4, e=2.4, m=.02)
    f.lay(o, .012)
    if a.get('claw'):
        a['claw'](f, q, W, kn, along, wide, nrm)
        q.f, q.nrm = f, nrm
        return f
    seed = P['seed']
    curl, splay = a.get('curl', .5), a.get('splay', 1.)
    LEN = (.074, .083, .077, .060)
    for i in range(4):
        w = (i - 1.5) / 1.5                                                                   # 0 食指 → 3 小指；拇指在 wide*s 那一侧
        side = -w * s
        base = kn + wide * side * .0295 * t - along * (.004 + .008 * max(w, 0) ** 2) - nrm * .002
        d = (along + wide * side * .20 * splay - nrm * .10).normalized()
        ln = LEN[i] * t * 1.06
        c1 = curl * (.55 + .9 * hh(i, seed, s))
        f.cap(W + along * .02 + wide * side * .015 * t - nrm * .012, base - nrm * .007, .004, .0058, .008)      # 手背的筋
        f.ell(base - nrm * .003, K.frame(d, nrm), (.0098 * t, .0098 * t, .0105 * t), .004)
        p, rs = base, (.0084, .0076, .0067, .0050)
        for j, (fr, an) in enumerate(((.46, .75), (.31, 1.), (.23, .55))):
            d = r3.bend(d, nrm, c1 * an)
            e = p + d * ln * fr
            f.cap(p, e, rs[j] * t, rs[j + 1] * t * (1.08 if j < 2 else 1), .0035)
            p = e
    p = W + along * .022 * t + wide * s * .020 * t + nrm * .006                               # 拇指
    d = (along * .72 + wide * s * .55 + nrm * .32).normalized()
    f.ell(p + d * .018, K.frame(d, nrm), (.0145 * t, .013 * t, .027 * t), .012)
    for j, (ln, r0, r1) in enumerate(((.046, .0125, .0098), (.034, .0095, .0085), (.027, .0082, .0055))):
        e = p + d * ln * t
        f.cap(p, e, r0 * t, r1 * t, .005)
        p, d = e, r3.bend(d, (nrm + along * .5).normalized(), curl * .45)
    for u0, ph, ln in a.get('gash', ()):
        c = q.J1.lerp(q.J2, u0) + (ref * math.cos(ph) + q.fd.cross(ref) * math.sin(ph)) * .036 * k
        f.ell(c, K.frame(q.fd, ref), (.006, .012, ln), .004, '-')
        q.cut = (c, ln)
    q.f, q.nrm = f, nrm
    return f


# ---------- 躯干：皮、衬衫、外套都是同一个筒，厚薄不同 ----------
def trunk(b, f, grow=0., hem=1., flare=0., front=0.):
    P = b.P
    if hasattr(b, 'torso'):
        return b.torso(f, grow)
    sh, dp, bl, th, hw, be = P['sh'], P.get('dp', 1.), P.get('bl', 1.), P.get('thin', 1.), P.get('hipw', 1.), P.get('belly', 0.)
    g = grow
    sp = [(0., .186 * hw * hem + g, .115 * max(bl * .62, 1) + be * .3 + g + front, .128 + g), (.55, .180 * hw * hem + g, .115 * max(bl * .7, 1) + be * .6 + g + front * .8, .130 + g), (1., .172 * hw + g, .112 * max(bl * .78, 1) + be + g + front * .5, .124 + g),
          (1.62, .150 * max(bl * .78, 1) * th + g, .100 * max(bl * .8, .9) + be * 1.15 + g + front * .2, .098 + g), (2.3, .150 * max(bl * .7, 1) * th + g, .100 * (1 + (bl - 1) * .5) + be * .7 + g, .100 * dp + g), (3., .160 * (sh / .2) ** .6 + g, .110 * dp + be * .1 + g, .112 * dp * P.get('hump', 1.) + g),
          (3.6, .160 * (sh / .2) ** .8 + g, .098 * dp + g, .118 * dp * P.get('hump', 1.) + g), (4., sh * .70 + g, .076 * dp + g, .102 * dp * P.get('hump', 1.) + g), (4.5, sh * .42 + g, .062 + g * .8, .084 + g), (5., .060 + g * .7, .054 + g * .7, .064 + g * .7)]
    sp = [(q[0],) + tuple(v + flare * float(ramp(q[0], 2.6, 1.4)) for v in q[1:]) for q in sp]
    return f.sweep(b.spine, sp, b.ref, soft=.5, e=2.25, step=.012, m=.045)


def girdle(b, f, g, k=.045):
    """肩胛、斜方肌、三角肌：从脖子根斜着下到肩头，不是方盒子。"""
    P = b.P
    dp = P.get('dp', 1.)
    for s in (-1, 1):
        q = b.arm[s]
        ak = q.a.get('k', 1.) * P.get('thin', 1.)
        f.cap(b.S4 - b.t3 * .035 - b.f3 * .012, q.J0 + b.t3 * .002, .048 + g, .052 * ak + g, k)
        c = b.S2.lerp(b.S3, .72) + b.r3 * s * P['sh'] * .46 - b.f3 * (.075 * dp * P.get('hump', 1.))
        f.ell(c, (b.r3, b.f3, b.t3), (.056 + g, .034 + g, .085 + g), .03)
        f.ell(b.S2.lerp(b.S3, .55) + b.r3 * s * P['sh'] * .42 + b.f3 * .060 * dp, (b.r3, b.f3, b.t3), (.070 + g, .034 + g, .060 + g), .035)      # 胸大肌


def drape(o, seed, hem=.012, crunch=.008, N=7, mid=1.75, pull=.006, frontw=.6):
    """衣服的褶：下摆是竖着的波浪，腰上弓着身子挤出来的横褶，肩头往下斜拉的褶。"""
    u, phi, p = o.u, o.phi, o.p
    n1, n2, n3 = noise(p * 8, seed), noise(p * np.array([5, 5, 2.4]), seed + 1), noise(p * 4, seed + 2)
    d = (pleat(phi / TAU * N + n2 * .9 + n3 * .5, 1.7) - .5) * hem * ramp(u, 2.6, .5) * (.75 + .5 * n1)
    d += (pleat(u * 4.6 + np.abs(phi) / math.pi * 1.4 + n2 * 1.1, 1.8) - .5) * crunch * bump(u, mid, .62) * (1 - frontw + frontw * np.cos(phi / 2) ** 2) * (.7 + .7 * n1)
    d += (pleat(u * 1.5 - np.abs(phi) / math.pi * 2.6 + n3 * .9, 1.7) - .5) * pull * bump(u, 3.2, .8) * (.8 + .5 * n1)
    o.bulk(d + n3 * .005 + (pleat(n3 * 1.6 + n2 * .8, 1.5) - .5) * pull * .8)


def creases(o, seed, inside, A=.010, twist=.006, stack=None, joint=1., turn=1):
    """袖子、裤腿的褶：关节弯进去的那一侧挤成扇形，中段是拧着的长褶，裤脚堆叠。"""
    u, phi, p = o.u, o.phi, o.p
    n1, n2 = noise(p * 9, seed), noise(p * 5, seed + 1)
    dp = np.abs(wrap(phi - inside)) / math.pi
    d = (pleat((u - joint) * 7.5 + np.tanh((u - joint) * 9) * dp * 1.5 + n2 * 1.0, 1.8) - .5) * A * bump(u, joint, .30) * (1.1 - .75 * dp) * (.85 + .5 * n1)
    d += (pleat(u * 2.3 * turn + phi / TAU + n2 * .8, 1.6) - .5) * twist * (.75 + .6 * n1)
    if stack:
        d += (pleat(u * 10 + .5 * np.sin(phi + seed) + n2 * 1.3, 1.8) - .45) * stack[1] * ramp(u, stack[0], stack[0] + .25) * (.8 + .5 * n1)
    o.bulk(d + n2 * .0025)


def snip(C, o, val, near=.035):
    a = np.full(o.shape, -9., np.float32)
    a[o.m] = np.where(o.d < near, val, -9)
    C.d[o.s] = np.maximum(C.d[o.s], a)


def neckhole(b, f, C, r, dip=.0):
    """领口：绕着脖子开的圆洞，前面低 dip 米；脖子往哪边歪，洞就在哪边。"""
    a, d = b.S4 - b.nd * .11, b.nd
    X = f.xyz((slice(None),) * 3)
    q = [X[i] - float(a[i]) for i in range(3)]
    t = sum(q[i] * float(d[i]) for i in range(3))
    fr = sum(q[i] * float(b.f3[i]) for i in range(3))
    m = np.sqrt(np.maximum(sum(v * v for v in q) - t * t, 0))
    C.d = np.maximum(C.d, np.where(t > .055 - dip * np.clip(fr / .06, 0, 1), r - m, -9).astype(np.float32))


def jag(o, seed, rag, f=3.2):
    """撕烂的边：绕一圈高低不齐，带几个尖豁口。单位是米。"""
    c = np.stack([np.cos(o.phi) * f, np.sin(o.phi) * f, np.full_like(o.phi, seed * 1.7)], 1)
    n = noise(c, seed)
    m = noise(c * 2.7, seed + 5)
    return rag * (n + .45 * m + 1.1 * np.maximum(1 - np.abs(noise(c * .9, seed + 9)) * 7, 0))


def tear(C, o, u0, ph0, L, W, ang=0., seed=1, lift=.007):
    """衣服上的破洞：一道撕开的口子，边翻起来一点。"""
    r = np.hypot(o.r[:, 0] * np.sin(o.phi), o.r[:, 1] * np.cos(o.phi))
    a, c = (o.u - u0) * o.len, wrap(o.phi - ph0) * r
    x, y = a * math.cos(ang) + c * math.sin(ang), c * math.cos(ang) - a * math.sin(ang)
    v = 1 - np.abs(x) / L - np.abs(y) / W + .32 * noise(o.p * 42, seed) + .2 * noise(o.p * 90, seed + 1)
    snip(C, o, np.where((np.abs(x) < L * 1.3) & (np.abs(y) < W * 1.5), v * W * .6, -9), .02)
    o.bulk(lift * np.exp(-(np.minimum(v, .0) / .5) ** 2) * (np.abs(x) < L * 1.6) * (np.abs(y) < W * 2.2))


def box(b, pts, m, hh_):
    p = np.array(pts)
    return K.Field(p.min(0) - m, p.max(0) + m, hh_)


def sleeve(b, f, C, s, g, loose=1., seed=1, A=.010, twist=.006):
    P, q, a = b.P, b.arm[s], b.arm[s].a
    k = a.get('k', 1.) * P.get('thin', 1.)
    sl = a['sleeve']                                                                          # 袖子到哪：1 是肩头，2 是肘，3 是腕
    ref = -limb_ref(q.ud, q.fd, -F)
    w = lambda u, r: (u, r * k * loose + g, r * k * loose * 1.04 + g, r * k * loose * 1.02 + g)
    e = Vector(q.J2)
    if a.get('gone'):
        e = q.J1 + (q.fd * .7 - U * .6).normalized() * .16                                    # 空袖管往下耷拉
    o = f.sweep([q.Jp, q.J0, q.J1, e], [w(0, .047), w(1., .056), w(1.35, .052), w(2., .043), w(2.4, .044), w(3., .036)], ref, soft=.3, m=.03)
    creases(o, seed, 0., A=A, twist=twist, joint=2., stack=(sl - .45, .006) if sl > 2.2 else None, turn=s)
    if a.get('gone'):
        o.d = o.d + .014 * ramp(o.u, 2.1, 2.9)
    snip(C, o, (o.u - sl) * o.len + jag(o, seed + 3, a.get('rag', .03)), .03)
    for t in a.get('tears', ()):
        tear(C, o, *t)
    f.lay(o, .032)
    return o


# ---------- 裤子、鞋、脚 ----------
def trousers(b, g=.012, th=.0085, seed=5, bib=None, waist=1.55, rag=0.):
    P = b.P
    pts = [b.S0 + v for v in (R * .24, -R * .24, F * .24, -F * .2, U * (.62 if bib else .18))] + [x for s in (-1, 1) for x in (b.leg[s].K, b.leg[s].A)] + ([b.S3 + F * .12, b.S3 - F * .16] if bib else [])
    f = box(b, pts, .115, .0046)
    C = f.like(-9.)
    be, hw = P.get('belly', 0.), P.get('hipw', 1.)
    o = trunk(b, f, grow=g + (.004 if bib else -.004))
    drape(o, seed, hem=.006, crunch=.016 if bib else .006, mid=1.5 if bib else 1.2, pull=.012 if bib else .003, frontw=.0)
    o.d = o.d + .16 * ramp(o.u, 1.08, .35)                                                     # 胯以下收进裤裆，不留一圈台阶
    if bib:                                                                                   # 背带裤的上沿：前面是一块到胸口的护胸，腰侧低，后背中间高
        top = 1.75 + 1.55 * ramp(np.abs(o.phi), 1.0, .72) + .75 * ramp(np.abs(o.phi), 2.35, 3.0)
        snip(C, o, (o.u - top) * o.len, .05)
        b.bib = o
    else:
        snip(C, o, (o.u - waist) * o.len + (jag(o, seed, rag) if rag else .006 * noise(o.p * 14, seed)), .05)
    f.lay(o)
    pr = getattr(b, 'pelvis', None)                                                          # 骨盆斜着的（奔袭者），连椭球的轴一起转
    ax = tuple(pr @ v for v in (R, F, U)) if pr else (R, F, U)
    pr = pr or Matrix.Rotation(P['twist'][0], 3, U)
    for s in (-1, 1):
        f.ell(b.S0 + pr @ Vector((s * .078 * hw, .058, -.055)), ax, [v * P.get('seat', 1.) for v in (.088 * hw + g, .080 + g, .095)], .04)      # 臀
        f.ell(b.S0 + pr @ Vector((s * .080 * hw, -.01, -.05)), ax, [v * P.get('seat', 1.) for v in (.092 * hw + g, .100 + g + be * .5, .100)], .045)
    for s in (-1, 1):
        q, c = b.leg[s], b.leg[s].g
        k = c.get('k', 1.) * P.get('thin', 1.) * (P.get('legk', 1.) ** .6)
        w = lambda u, r, d0=1., d1=1.: (u, r * k + g, r * k * d0 + g, r * k * d1 + g)
        cut = c.get('cut', 1.93)
        A2 = q.A + q.sd * .03
        ref = limb_ref((q.K - q.H).normalized(), q.sd, q.kf)
        boot = c.get('boot')
        o = f.sweep([q.H, q.K, A2], [w(0, .078, 1.05, 1.1), w(.3, .074, 1.05, 1.1), w(.65, .062, 1.05, 1.), w(1., .052, 1.12, .95), w(1.3, .053, .9, 1.18), w(1.65, .049, .95, 1.05), w(2., .052 if not boot else .056, 1., 1.)], ref, soft=.2, m=.035)
        creases(o, seed + s, math.pi, A=.015, twist=.014, stack=(1.5, .011), turn=s)
        o.bulk(.006 * bump(o.u, .97, .10) * np.cos(o.phi / 2) ** 2)                           # 膝盖顶出来
        snip(C, o, (o.u - cut) * o.len + jag(o, seed + 7 * s, c.get('rag', .022)), .035)
        for t in c.get('tears', ()):
            tear(C, o, *t)
        f.lay(o, .035)
    f.shell(th, C)
    return f


def shoe(b, s):
    q, boot = b.leg[s], b.leg[s].g.get('boot')
    bare = q.g.get('bare')
    A, fw, up, sd = q.A, q.fw, q.up, q.side
    at = lambda x, z, y=0.: A + fw * x + up * (z - .075) + sd * y
    pts = [at(-.09, 0), at(.215, 0), at(.05, 0, .07), at(.05, 0, -.07), A - q.sd * (.42 if bare or b.P['legs'][s].get('cut', 1.93) < 1.8 else .22)]
    f = box(b, pts, .055, .003)
    if bare:                                                                                  # 光脚：跟骨、脚踝、五个脚趾
        o = f.sweep([at(-.055, .034), at(.01, .036), at(.07, .030), at(.13, .016)], [(0, .028, .030, .034), (1, .031, .052, .034), (2, .038, .030, .026), (3, .042, .013, .015)], up, soft=.4)
        f.lay(o)
        for i in range(5):
            y = (.031 - i * .0155) * s * -1
            l = (.036, .034, .030, .026, .021)[i]
            f.cap(at(.128 - .012 * max(i - 1, 0), .014, y * 1.05), at(.134 - .012 * max(i - 1, 0) + l, .008, y * 1.15), .0115 if i == 0 else .0085, .0095 if i == 0 else .0068, .006)
        if b.P.get('instep'):                                                                 # 绷直的脚：脚背和小腿连成一条，脚踝不是一个箍
            f.cap(A - q.sd * .07 + up * .0, at(.055, .050), .027, .022, .03)
            f.cap(A - q.sd * .05 - fw * .012, at(-.045, .040), .020, .024, .025)
        for y in (-1, 1):
            f.ell(A + sd * y * .031 + up * .002, (sd, fw, up), (.011, .013, .013), b.P.get('ankle', .018) - .008)
    else:
        W = .004 if boot else 0.
        o = f.sweep([at(-.052, .035), at(.0, .042), at(.07, .036), at(.135, .030), at(.168, .028)], [(0, .032 + W, .040, .036), (1, .036 + W, .050, .042), (2, .043 + W, .034, .037), (3, .047 + W, .020 + W, .031), (4, .040 + W, .013 + W, .029)], up, soft=.4, e=2.5)
        f.lay(o)
        f.cap(A + up * .0, A - q.sd * (.15 if boot else .055), .043 + W, .046 + W, .02)
        if boot:
            f.cap(A - q.sd * .145, A - q.sd * .16, .052, .052, .004)
            o = f.sweep([at(.10, .032), at(.168, .030)], [(0, .049, .022, .03), (1, .044, .018, .03)], up, e=2.5)      # 包头
            f.lay(o, 0)
    c = q.g.get('cut', 1.93)
    if bare or c < 1.8:
        o = f.sweep([q.K, q.A], [(0, .045, .045, .05), (.35, .040, .036, .052), (.7, .030, .030, .036), (1., .030, .034, .036)], q.kf)
        f.lay(o, b.P.get('ankle', .018))
    # 鞋底：贴地的一道平边，比鞋帮宽一圈
    X = f.xyz((slice(None),) * 3)
    lv = sum((X[i] - float(A[i])) * float(up[i]) for i in range(3)) + .075
    f.d = -K.smin(-f.d, lv - (.002 if bare else .008), .006 if bare else 0.)
    if not bare:
        g = f.like()
        t = .030 if boot else .022
        o = g.sweep([at(-.056, .02), at(.0, .02), at(.07, .02), at(.14, .02), at(.17, .02)], [(0, .036 + W, .05, .05), (1, .037 + W, .05, .05), (2, .046 + W, .05, .05), (3, .052 + W, .05, .05), (4, .044 + W, .05, .05)], up, soft=.4, e=4, m=.02)
        g.lay(o)
        g.d = np.maximum(np.maximum(g.d, lv - t), -lv)
        heel = sum((X[i] - float(A[i])) * float(fw[i]) for i in range(3))
        g.d = np.maximum(g.d, -np.maximum(np.abs(heel - .035) - .012, lv - .008))
        f.d = np.minimum(f.d, g.d)
        q.sole = t
    q.f = f
    return f


# ---------- 带子、领子、头发 ----------
def ribbon(bd, pts, w, th, mat, wide=None):
    """贴着表面的一条带子：pts 是 [(点, 外法线)]。"""
    rs, up_ = [], None
    for i, (p, n) in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)][0] - pts[max(i - 1, 0)][0]).normalized()
        sd = (wide - d * wide.dot(d)) if wide else d.cross(n)
        sd = sd.normalized() if sd.length > 1e-4 else R
        n = sd.cross(d).normalized() * (1 if sd.cross(d).dot(up_ or n) >= 0 else -1)          # 正反面跟着上一段走：带子离开身子以后外法线会跳，跟着它就拧成麻花，一半露背面
        up_ = n
        ww = w(i / (len(pts) - 1)) if callable(w) else w
        rs.append([p + sd * ww + n * th, p - sd * ww + n * th, p - sd * ww - n * .004, p + sd * ww - n * .004])
    bd.loft(rs, mat, cap0=True, cap1=True, amp=0.)
    bd.strands = getattr(bd, 'strands', []) + [([p for p, n in pts], .0085)]


def path(Fs, pts, n, off):
    """几个点连成线，等分，每点贴到表面。"""
    L = [(b - a).length for a, b in zip(pts, pts[1:])]
    out = []
    for i in range(n + 1):
        t = sum(L) * i / n
        for a, c, l in zip(pts, pts[1:], L):
            if t <= l or c is pts[-1]:
                out.append(K.hug(Fs, a.lerp(c, min(t / l, 1)), off))
                break
            t -= l
    return out


def locks(b, bd, Fs, L):
    """头发：一绺一绺从头皮长出来，往下坠，碰到头和肩就贴着滑。L 每项 (左右, 前后, 高, 朝哪(x,y,z), 长, 半宽)。"""
    for i, (x, y, z, d, ln, w) in enumerate(L):
        p = b.hp(x, y, z)
        dv = b.X * d[0] + b.Y * d[1] + b.Z * d[2]
        n = max(3, min(b.P.get('hairseg', 5), round(ln / .034)))
        pts = K.fall(Fs, p, dv, ln, n, pull=b.P.get('wind', .75), off=.0040, jit=.28, seed=i + b.P['seed'], cling=b.P.get('cling', .62))
        rs, up_ = [], None
        for j, (q, nn) in enumerate(pts):
            t = j / n
            dd = (pts[min(j + 1, n)][0] - pts[max(j - 1, 0)][0]).normalized()
            sd = dd.cross(nn)
            sd = sd.normalized() if sd.length > 1e-4 else b.X
            nn = sd.cross(dd).normalized()
            if nn.dot(up_ or q - b.hp(0, 0, .13)) < 0:                                        # 整个翻个身，左右一起换，不然截面反过来
                nn, sd = -nn, -sd
            up_ = nn
            ww = w * (.55 if j == 0 else 1.) * (1 - t ** 2.2 * .86)
            q = q - nn * (.006 if j == 0 else 0)
            rs.append([q + sd * ww - nn * .003, q + nn * ww * b.P.get('ridge', .62), q - sd * ww - nn * .003])
        bd.loft(rs, 'hair', cap0=True, cap1=True, amp=0.)
        bd.strands = getattr(bd, 'strands', []) + [([q for q, nn in pts], max(w, .0085))]


def scalp(rng, n, front=.2, side=1.):
    """头皮上均匀撒的发根：黄金角，从头顶往下。"""
    out = []
    for i in range(n):
        t = (i + .5) / n
        el = math.radians(88 - 78 * t)
        a = i * math.pi * (3 - math.sqrt(5))
        x, y, z = math.cos(el) * math.sin(a), math.cos(el) * math.cos(a), math.sin(el)
        if y > front + .5 * z - .25 and z < .80:
            continue
        out.append((x * .070, -.018 + y * .090, .150 + z * .082, (x * .8, y * .8, .1)))
    return out


def collar(b, bd, r, up_, fall_, mat, open_=.5, tip=.03, lift=0., slack=.0):
    """翻领：立起来一圈，往外折下来，前面两个尖。"""
    c, t = b.S4 - b.d[3] * .012 + b.d[3] * lift, b.nd.lerp(b.d[3], .6).normalized()
    x, y, z = K.frame(t, b.f3)
    N = 13
    rows = []
    for i in range(N):
        a = open_ + (TAU - 2 * open_) * i / (N - 1)
        d = x * math.sin(a) + y * math.cos(a)
        fr = max(math.cos(a), 0)
        rr = r * (1 + .10 * fr)
        base = c + d * rr * .98 - z * (.012 + fr * .034) + d * slack
        top = base + z * up_ * (1 - .25 * fr) + d * .004
        fold = top + d * .011
        low = base + d * (.030 + .012 * fr) - z * (fall_ - up_ * .2 + tip * fr ** 3)
        rows.append([base - d * .004, top - d * .002, fold, low, low - d * .007, base + d * .006])
    bd.loft(rows, mat, cap0=True, cap1=True, amp=.0012)


# ---------- 三只 ----------
def thin(b, bd):
    P = b.P
    head = skull(b)
    skin = box(b, [b.S0 - U * .02 + R * .2, b.S0 - R * .2, b.S1 + F * .15, b.S3 + b.r3 * .2, b.S3 - b.r3 * .2, b.S3 - F * .14, b.S4], .06, .0055)
    o = trunk(b, skin, grow=-.014)
    o.bulk((pleat(o.u * 5.2 - np.abs(o.phi) * .5, 1.6) - .5) * .009 * bump(o.u, 2.7, .7) * (.3 + np.sin(o.phi) ** 2) - .012 * bump(o.u, 1.75, .4) * np.cos(o.phi / 2) ** 2)      # 肋骨、瘪肚子
    skin.lay(o)
    girdle(b, skin, -.012)
    tr = trousers(b, g=.010, seed=5)
    A = b.arm
    f = box(b, b.spine + [A[-1].J0, A[-1].J1, A[-1].J2, A[1].J0, A[1].J1, A[1].J1 + A[1].fd * .15] + [b.S0 + v for v in (R * .22, -R * .22, F * .22, -F * .19, -U * .26)], .085, .0046)
    C = f.like(-9.)
    o = trunk(b, f, grow=.010, hem=1.02, front=.030, flare=.016)
    drape(o, 21, hem=.024, crunch=.015, N=8, mid=1.7, pull=.014)
    hem = .42 - .30 * np.sin(o.phi * .5 + .7) ** 2 + .16 * np.cos(o.phi)                      # 一边塞在裤腰里、一边垂出来
    snip(C, o, (hem - o.u) * o.len + jag(o, 31, .028), .06)
    slit = .05 + .42 * ramp(o.u, 4.0, 4.7) + .42 * ramp(o.u, 1.25, .5)                         # 门襟：领口敞着，最下面两颗扣子没了
    snip(C, o, np.where((o.u > 4.05) | (o.u < 1.2), (slit - np.abs(o.phi)) * .12, -9), .05)
    tear(C, o, 2.35, 1.45, .085, .035, .5, 4)                                                 # 肋下撕开，看得见肋骨
    tear(C, o, 3.3, -2.5, .07, .026, -.6, 8)
    f.lay(o)
    girdle(b, f, .010)
    neckhole(b, f, C, .060 * P.get('nk', 1.), .035)
    sleeve(b, f, C, -1, .010, 1.02, 41, A=.017, twist=.013)
    sleeve(b, f, C, 1, .012, 1.05, 43)
    f.shell(.0085, C)
    parts = [(head, head_mat(b), 2300), (skin, 'skin', 420), (arm(b, -1), 'arm-1', 950), (arm(b, 1), 'arm1', 260), (f, 'topA', 3000), (tr, 'legs', 2200), (shoe(b, -1), 'shoe-1', 420), (shoe(b, 1), 'skin', 640)]
    collar(b, bd, .066, .036, .045, 'topA', open_=.42, tip=.030, slack=.004)
    # 领带：松了，结滑到第二颗扣子，人前倾，带子离开肚子直直往下坠
    kn = K.hug([f], b.sn - b.t3 * .055 + b.f3 * .05, .010)[0]
    bd.loft([[kn + b.r3 * x * k + b.f3 * y + b.t3 * z for x, y in ((-1, .000), (-1, .016), (1, .016), (1, .0))] for z, k in ((.020, .018), (.006, .017), (-.018, .010))], 'tie', cap0=True, cap1=True, amp=.0008)
    for s in (-1, 1):
        ribbon(bd, path([f], [kn + b.t3 * .012 + b.r3 * s * .012, b.sn + b.r3 * s * .036 + b.f3 * .02 + b.t3 * .01, b.S4 + b.r3 * s * .066 + b.f3 * .012], 4, .006), .010, .004, 'tie')
    ribbon(bd, K.fall([f], kn - b.t3 * .012 + b.f3 * .008, b.f3 * .5 - U + b.r3 * .1, .43, 9, pull=.5, off=.007, jit=.05, seed=2), lambda t: .011 + .026 * min(t / .85, 1) if t < .95 else .004, .003, 'tie', wide=b.r3 * .95 + b.f3 * .3)
    placket(b, bd, f, 1.3, 4.0)
    # 头发：长，湿成一绺一绺，头往左倒，全挂到左边，盖住半张脸
    L = []
    for i, (x, y, z, d) in enumerate(scalp(3, 96, front=.42)):
        L.append((x, y, z, (d[0] * .9 + .3, d[1] * .6 + (.2 if y > 0 else -.2), -.1), .10 + .15 * hh(i, 5) + (.06 if y > .02 else 0), .0065 + .0035 * hh(i, 6)))
    locks(b, bd, [head, f], L)
    return parts


def belt(b, bd, f, u, w, buckle=True, sag=0.):
    ring = []
    j = b.spine
    k = min(int(u), 4)
    c, t = j[k].lerp(j[k + 1], u - k), (j[k + 1] - j[k]).normalized()
    x, y, z = K.frame(t, b.ref(u))
    for i in range(17):                                                                      # 只做露得出来的前半圈
        a = 1.5 * (i / 8 - 1) + 1e-3
        ring.append(K.hug([f], c + (x * math.sin(a) * .2 + y * math.cos(a) * .17) - z * sag * math.cos(a), .0035))
        for _ in range(3):
            p, n = ring[-1]
            v = float(f.look([p[:]], f.solid)[0])
            ring[-1] = (p - n * (v - .0035), K.hug([f], p - n * (v - .0035), .0035)[1])
    ribbon(bd, ring, w, .005, 'strap', wide=z)
    if buckle:
        p, n = ring[8]
        s = n.cross(z).normalized()
        bd.loft([[p + s * a * .024 + z * c_ * .021 + n * d for a, c_ in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for d in (.002, .010)], 'eye', cap1=True, amp=0.)


def on(b, f, u, phi, off=.004):
    """躯干表面上 (u, phi) 那一点。"""
    k = min(int(u), 4)
    c, t = b.spine[k].lerp(b.spine[k + 1], u - k), (b.spine[k + 1] - b.spine[k]).normalized()
    x, y, z = K.frame(t, b.ref(u))
    d = x * math.sin(phi) + y * math.cos(phi)
    lo, hi = .02, .36
    p = np.array([c + d * (lo + (hi - lo) * i / 80) for i in range(81)], np.float32)
    v = f.look(p, f.solid)
    i = int(np.argmax(v < 0))
    i += int(np.argmax(v[i:] > 0)) - 1                                                       # 第一次穿出来的地方，不会打到胳膊上
    return K.hug([f], Vector(p[min(i + 1, 80)].tolist()), off)


def placket(b, bd, f, u0, u1):
    pts = [on(b, f, u0 + (u1 - u0) * i / 10, .02, .003) for i in range(11)]
    ribbon(bd, pts, .014, .0025, 'topA')
    for i in range(1, 10, 2):
        p, n = pts[i]
        x, y, _ = K.frame(n, U)
        bd.loft([[p + n * d + (x * math.cos(a) + y * math.sin(a)) * .006 for a in (0, TAU / 5, 2 * TAU / 5, 3 * TAU / 5, 4 * TAU / 5)] for d in (.002, .0055)], 'eye' if False else 'tie', cap1=True, amp=0.)


def patch(b, bd, f, u, phi, w, hgt, mat, flap=True, th=.005):
    """贴袋：一块比衣服高出几毫米的布，上面一片袋盖。"""
    rows = []
    for j in range(4):
        rows.append([on(b, f, u - hgt * j / 3, phi + w * (i / 3 - .5), 0.) for i in range(4)])
    quilt(bd, rows, th, mat)
    if flap:
        rows = [[on(b, f, u + hgt * (.10 - .38 * j / 1), phi + w * 1.08 * (i / 3 - .5), .004) for i in range(4)] for j in range(2)]
        quilt(bd, rows, th + .002, mat)


def quilt(bd, rows, th, mat):
    bm, mi = bd.bm, bd.mi(mat)
    top = [[bm.verts.new(p + n * th) for p, n in r] for r in rows]
    low = [[bm.verts.new(p - n * .022) for p, n in r] for r in rows]
    q = lambda *v: setattr(bm.faces.new(v), 'material_index', mi)
    for a, c in zip(top, top[1:]):
        for i in range(len(a) - 1):
            q(a[i], a[i + 1], c[i + 1], c[i])
    ed = lambda g: g[0] + [r[-1] for r in g[1:]] + g[-1][-2::-1] + [r[0] for r in g[-2:0:-1]]
    a, c = ed(top), ed(low)
    for i in range(len(a)):
        j = (i + 1) % len(a)
        q(a[j], a[i], c[i], c[j])


def rags(b, bd, Fs, p, ln, w, mat, i, d=None):
    pts = K.fall(Fs, p, d or -U, ln, 4, pull=.4, off=.004, jit=.35, seed=i * 3 + 1)
    ribbon(bd, pts, lambda t: w * (1 - .75 * t ** 1.5), .002, mat, wide=(R * math.cos(i * 1.3) + F * math.sin(i * 1.3)))


def broad(b, bd):
    P = b.P
    head = skull(b)
    tee = box(b, [b.S0 - U * .1 + R * .2, b.S0 - R * .2, b.S1 + F * .18, b.S3 + b.r3 * .25, b.S3 - b.r3 * .25, b.S3 - b.f3 * .2, b.S4], .06, .0055)
    o = trunk(b, tee, grow=-.006)
    drape(o, 51, hem=.010, crunch=.013, N=6, mid=2.0, pull=.006)
    CT = tee.like(-9.)
    tee.lay(o)
    girdle(b, tee, -.006)
    neckhole(b, tee, CT, .070, .035)
    tee.shell(.012, CT)
    tr = trousers(b, g=.013, seed=6)
    A = b.arm
    f = box(b, b.spine + [x for s in (-1, 1) for x in (A[s].J0, A[s].J1, A[s].J2)] + [b.S0 + v for v in (R * .25, -R * .25, F * .3, -F * .24, -U * .28)] + [b.S3 - b.f3 * .22], .095, .0048)
    C = f.like(-9.)
    o = trunk(b, f, grow=.022, hem=1.05, front=.035, flare=.014)
    drape(o, 61, hem=.022, crunch=.022, N=7, mid=1.8, pull=.022, frontw=.2)
    op = .30 + .42 * ramp(o.u, 3.4, .8) + .10 * np.sign(o.phi) * ramp(o.u, 3., 1.)            # 敞着：越往下敞得越开，左右不一样
    o.bulk(.030 * bump(np.abs(o.phi) - op, 0., .26) * ramp(o.u, 3.8, 1.2))                    # 前襟离开身子
    snip(C, o, np.where(o.u < 4.9, (op - np.abs(o.phi)) * .16 + .006 * noise(o.p * 22, 3), -9), .09)
    snip(C, o, (.22 + .18 * np.sin(o.phi + 1.) - o.u) * o.len + jag(o, 71, .030), .09)
    tear(C, o, 3.35, 2.95, .15, .040, .10, 5, .012)                                           # 驼背把后背的缝撑裂了
    tear(C, o, 1.2, -2.2, .09, .035, .7, 9)
    f.lay(o)
    girdle(b, f, .022)
    neckhole(b, f, C, .086, .05)
    sleeve(b, f, C, -1, .017, 1.04, 81, A=.021, twist=.016)
    sleeve(b, f, C, 1, .017, 1.04, 83, A=.020, twist=.016)
    f.shell(.0100, C)
    parts = [(head, head_mat(b), 2100), (tee, 'topD', 700), (arm(b, -1), 'arm-1', 1000), (arm(b, 1), 'arm1', 1050), (f, 'topB', 3000), (tr, 'legs2', 2100), (shoe(b, -1), 'shoe-1', 460), (shoe(b, 1), 'shoe1', 460)]
    collar(b, bd, .078, .050, .055, 'topB', open_=.62, tip=.022, slack=.010)
    belt(b, bd, tr, 1.42, .021)
    for s in (-1, 1):
        patch(b, bd, f, 1.35, s * 1.18, .62, .78, 'topB')
    # 头发：短，秃了一块，后脑和两鬓一层短茬
    L = []
    for i, (x, y, z, d) in enumerate(scalp(3, 74, front=.05)):
        if z > .222 and y > -.05:
            continue
        L.append((x, y, z, (d[0], d[1] * .7 - .2, -.5), .045 + .035 * hh(i, 5), .0110))
    locks(b, bd, [head], L)
    return parts


def fat(b, bd):
    P = b.P
    head = skull(b)
    skin = box(b, [b.S0 + R * .24, b.S0 - R * .24, b.S1 + F * .3, b.S3 + b.r3 * .2, b.S3 - b.r3 * .2, b.S3 - F * .16, b.S4], .06, .0060)
    o = trunk(b, skin, grow=-.010)
    o.bulk(.012 * (pleat(o.u * 2.2 + .3, 1.6) - .5) * bump(o.u, 2., .8) * np.sin(o.phi) ** 2)   # 腰上两道肉
    skin.lay(o)
    girdle(b, skin, -.010)
    A = b.arm
    f = box(b, b.spine[1:] + [x for s in (-1, 1) for x in (A[s].J0, A[s].J1)] + [b.S0 + v for v in (R * .27, -R * .27, F * .33, -F * .2)], .085, .0048)
    C = f.like(-9.)
    o = trunk(b, f, grow=.006)
    drape(o, 91, hem=.010, crunch=.016, N=6, mid=2.1, pull=.018, frontw=.0)
    snip(C, o, (1.55 + .32 * np.sin(o.phi + .4) ** 2 - o.u) * o.len + jag(o, 95, .030), .06)   # 短了一截，腰侧露着肉
    tear(C, o, 3.1, 1.75, .075, .04, .4, 6)
    f.lay(o)
    girdle(b, f, .008)
    neckhole(b, f, C, .078, .03)
    sleeve(b, f, C, -1, .012, 1.10, 97, A=.012, twist=.014)
    sleeve(b, f, C, 1, .012, 1.10, 99, A=.012, twist=.014)
    f.shell(.0090, C)
    tr = trousers(b, g=.016, seed=7, bib=True)
    parts = [(head, head_mat(b), 2300), (skin, 'skin', 500), (arm(b, -1), 'arm-1', 1050), (arm(b, 1), 'arm1', 1050), (f, 'topC', 1900), (tr, 'legs', 3000), (shoe(b, -1), 'shoe-1', 420), (shoe(b, 1), 'shoe1', 420)]
    # 背带：一根还挂在肩上，一根断了，从后背翻过来垂在身侧
    bk = on(b, tr, 2.35, math.pi, .006)[0]
    ft = {s: on(b, tr, 3.12, s * .52, .008)[0] for s in (-1, 1)}
    ribbon(bd, path([tr, f], [bk, b.S3 - b.f3 * .14 - b.r3 * .03, b.S4 - b.r3 * .075 + b.t3 * .02 - b.f3 * .01, b.S3 - b.r3 * .10 + b.f3 * .11, ft[-1]], 14, .007), .019, .004, 'strap')
    ribbon(bd, K.fall([tr, f], b.S3 - b.f3 * .15 + b.r3 * .05 - b.t3 * .02, b.r3 * 1. - U * .3, .46, 11, pull=.42, off=.008, jit=.12, seed=4), .019, .004, 'strap')
    ribbon(bd, path([tr, f], [bk, b.S3 - b.f3 * .15 + b.r3 * .05 - b.t3 * .02], 5, .007), .019, .004, 'strap')
    for s in (-1, 1):                                                                         # 护胸两角的扣子
        p, n = on(b, tr, 3.10, s * .52, .004)
        x, y, _ = K.frame(n, U)
        bd.loft([[p + n * d + (x * i * .019 + y * j * .017) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for d in (.0, .012)], 'eye', cap1=True, amp=0.)
    patch(b, bd, tr, 2.92, .0, .60, .52, 'legs')
    patch(b, bd, tr, 1.45, 1.25, .5, .55, 'legs', flap=False)
    patch(b, bd, tr, 1.45, -1.25, .5, .55, 'legs', flap=False)
    collar(b, bd, .082, .022, .030, 'topC', open_=.5, tip=.018, slack=.004)
    # 头发：顶上秃了，两侧和后脑一圈稀的，几根长的搭过头顶
    L = []
    for i, (x, y, z, d) in enumerate(scalp(3, 80, front=-.02)):
        if z > .195:
            continue
        L.append((x, y, z, (d[0], d[1] * .6 - .1, -.6), .05 + .04 * hh(i, 5), .0100))
    for i in range(6):
        L.append((-.060, -.03 + i * .014, .196 + .006 * (i % 2), (1., .05 * (i - 3), .55), .14 + .03 * hh(i, 4), .0055))
    locks(b, bd, [head], L)
    for s, cx in ((1, .06), (-1, -.04)):
        q = b.leg[s]
        rags(b, bd, [tr], q.A - q.sd * .05 - q.kf * .055 + R * cx, .07, .013, 'legs', s + 3)
    return parts


# ---------- 收成一张网格 ----------
def finish(name, scale=1.):
    t0 = time.time()
    P = FIG[name]
    b = bones(P)
    bd = h.Body(name, P['seed'])
    parts = PARTS[name](b, bd)
    print(f'[husk] {name} 捏好 {time.time() - t0:.1f}s')
    ms = []
    for i, (f, m, n) in enumerate(parts):
        me = K.main(K.nets(f, f'{name}.{i}', soft=hasattr(f, 'full')))
        ms.append(K.thin(me, n * 6))
        print('[husk]', name, i, K.count(me), '→', K.count(ms[-1]), '要', n * 6, '不规整的边', K.odd(ms[-1]))
    bd.bm.normal_update()
    bmesh.ops.recalc_face_normals(bd.bm, faces=bd.bm.faces)
    K.outward(bd.bm)
    ex = bpy.data.meshes.new(name + '.bits')
    bd.bm.to_mesh(ex)
    print(f'[husk] {name} 出网格 {time.time() - t0:.1f}s', [K.count(m) for m in ms], K.count(ex))
    see = [q.copy() for q in ms]                                                              # 先数每件看得见几成，封闭着减面，最后才删看不见的：先删再减，断口会乱、减不下去
    K.cull(see + [ex.copy()])
    for i, (f, m, n) in enumerate(parts):
        ms[i] = K.thin(ms[i], int(n * scale * min(K.count(ms[i]) / max(K.count(see[i]), 1), 3)))
    K.cull(ms + [ex], ring=1)
    print(f'[husk] {name} 去掉看不见的 {time.time() - t0:.1f}s', [K.count(m) for m in ms], K.count(ex))
    out = {}
    for lod in ('fine', 'lite'):
        bm = bmesh.new()
        mats = []
        mi = lambda q: mats.index(q) if q in mats else (mats.append(q) or len(mats) - 1)
        if lod == 'fine':
            for (f, m, n), me in zip(parts, ms):
                at = len(bm.faces)
                bm.from_mesh(me)
                bm.faces.ensure_lookup_table()
                for t in bm.faces[at:]:
                    t.material_index = mi(paint(b, m, t.calc_center_median(), t.normal))
            at = len(bm.faces)
            bm.from_mesh(ex)
            bm.faces.ensure_lookup_table()
            for t in bm.faces[at:]:
                t.material_index = mi(bd.mats[t.material_index])
        else:                                                                                 # 后排用的：整个人融成一张封闭的网再减面，颜色照精细版最近的那一面
            bm.from_mesh(K.thin(K.main(K.nets(K.lump([p_[0] for p_ in parts], bd.strands, P.get('grain', .0068)), 'lump', smooth=2, soft=True), 400), P.get('lite', LITE)))
            t_, ms_ = out['fine'], [q.name for q in out['fine'].materials]
            tree = BVHTree.FromPolygons([v.co - Vector((0, 0, drop)) for v in t_.vertices], [q.vertices[:] for q in t_.polygons])
            for t in bm.faces:
                t.material_index = mi(ms_[t_.polygons[tree.find_nearest(t.calc_center_median())[2]].material_index])
        if lod == 'fine':
            drop = 0. if P.get('air') else -min(v.co.z for v in bm.verts)                     # 腾空的不落地
        for v in bm.verts:
            v.co.z = max(v.co.z + drop, 0.)
        bmesh.ops.triangulate(bm, faces=bm.faces)
        for t in bm.faces:
            t.smooth = False
        me = bpy.data.meshes.new(f'{name}.{lod}')
        bm.to_mesh(me)
        bm.free()
        for q in mats:
            me.materials.append(h.mat(q))
        me.use_fake_user = True
        out[lod] = me
    z = [v.co for v in out['fine'].vertices]
    flat = P if 'bones' in P else {**P, 'lean': 0., 'hunch': 0., 'side': (0, 0, 0), 'neckd': (.1, 1, 0), 'look': 0., 'roll': 0., 'hyaw': 0., 'legs': {s: dict(x=.09, fwd=0.) for s in (-1, 1)}}
    t = bones(flat)
    MEAS[name] = dict(tris={k: K.count(m) for k, m in out.items()}, height=round(max(v.z for v in z), 2), stand=round((t.hp(0, 0, .234)).z + max(0, .03 + .84 + .075 - P.get('hip', 1.)), 2), wide=round(max(v.x for v in z) - min(v.x for v in z), 2), deep=round(max(v.y for v in z) - min(v.y for v in z), 2), mats=[m.name for m in out['fine'].materials])
    print('MEAS ' + name + ' ' + json.dumps(MEAS[name], ensure_ascii=False), f'{time.time() - t0:.1f}s')
    return out


LITE = 1500                                                                                 # 减面版每只多少三角形
PARTS = {'thin': thin, 'broad': broad, 'fat': fat}


def paint(b, m, c, n):
    if callable(m):
        return m(c, n)
    s = b.P['seed']
    hz = lambda f, k: float(noise([(c.x * f, c.y * f, c.z * f)], k)[0])
    if m.startswith('arm'):
        q = b.arm[int(m[3:])]
        if q.a.get('gone'):
            return 'blood' if (c - q.J2).dot(q.fd) > -.045 + .02 * hz(40, 1) else 'skin'
        g = getattr(q, 'cut', None)
        return 'blood' if g and (c - g[0]).length < g[1] * 1.05 else 'skin'
    if m.startswith('shoe'):
        q = b.leg[int(m[4:])]
        return 'sole' if (c - q.A).dot(q.up) + .075 < q.sole + .001 else 'shoe'
    if m.startswith('top'):                                                                   # 胸口、断袖口几块近黑的褐，和奔袭者一样
        if (c - getattr(b, 'stain', b.sn - b.t3 * .12)).length < .17 and hz(11, s) > .22:
            return 'blood'
        for q in b.arm.values():
            if q.a.get('gone') and (c - q.J1).length < .13 and hz(16, s) > -.25:
                return 'blood'
    return m


# ---------- 摆一群 ----------
def sway(P, lean=0., side=0., twist=0., nod=0.):
    """同一只摆出不同的样子：顺着高度弯一点、拧一点；膝盖以下不动，脚不打滑。网页里照样写进顶点着色器（一只四个数）。P 是 (n, 3)，米。"""
    z = P[:, 2]
    t = np.clip((z - .45) / 1.2, 0, 1.3)
    hd = np.clip((z - 1.38) / .25, 0, 1) if nod else 0
    a = twist * t * t * (3 - 2 * np.minimum(t, 1)) + nod * hd
    x, y = P[:, 0] * np.cos(a) - P[:, 1] * np.sin(a), P[:, 0] * np.sin(a) + P[:, 1] * np.cos(a)
    return np.stack([x + side * t * t, y - lean * t * t, z - (lean * lean + side * side) * t ** 3 * .5], 1)


def get(blends):
    M = {}
    for p in blends.split(','):
        with bpy.data.libraries.load(os.path.abspath(p)) as (a, c):
            c.meshes = [m for m in a.meshes if m.endswith(('.fine', '.lite'))]
        for m in c.meshes:
            M[m.name] = m
            for i, q in enumerate(m.materials):
                k = q.name.split('.')[-2 if q.name.startswith('lib.') and q.name.count('.') > 1 else -1 if q.name.startswith('lib.') else 0]
                if not q.name.startswith('lib.') and q is not h.MATS.get(k):
                    q.name = 'lib.' + k                                                      # 让出名字：导出时按名字认颜色
                m.materials[i] = h.mat(k)
    return M


def variant(me, mirror, sc, pose):
    q = me.copy()
    p = np.empty(len(q.vertices) * 3, np.float32)
    q.vertices.foreach_get('co', p)
    p = sway(p.reshape(-1, 3), *pose) * sc
    if mirror:
        p[:, 0] *= -1
    q.vertices.foreach_set('co', p.ravel())
    if mirror:
        q.flip_normals()
    q.update()
    return q


# ---------- 灯光台（stage.py）用：build(k) ----------
META = {}
FIG3 = {}


def build3(name, P):
    """给 export_fine.py：站直了多高（它量奔袭者也走这个名字）。"""
    who = next((o.split(':')[1] for o in OPT if o.startswith('only:')), 'thin').split('.')[0]
    q = {**FIG[who], 'lean': 0., 'hunch': 0., 'side': (0, 0, 0), 'neckd': (.1, 1, 0), 'look': 0., 'roll': 0., 'hyaw': 0.}
    MEAS['tall'], MEAS['runner'] = {'head_top_z': round(bones(q).hp(0, 0, .234).z + .945 - q['hip'], 2)}, who


def shade(me, rays=56, reach=.7):
    """每个角能看见多少天（环境遮挡），写进顶点颜色的第四个数；前三个数是颜色除以 TINT（近黑的颜色直接存八位会断档）。"""
    tree = BVHTree.FromPolygons([v.co for v in me.vertices], [p.vertices[:] for p in me.polygons])
    g = math.pi * (3 - math.sqrt(5))
    H = [(math.cos(i * g) * math.sqrt((i + .5) / rays), math.sin(i * g) * math.sqrt((i + .5) / rays), math.sqrt(1 - (i + .5) / rays)) for i in range(rays)]
    col = me.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER')
    memo = {}
    for p in me.polygons:
        n = p.normal
        c = Vector(h.COL[me.materials[p.material_index].name]) / TINT
        t = n.orthogonal().normalized()
        w = n.cross(t)
        for li, vi in zip(p.loop_indices, p.vertices):
            if vi not in memo:                                                                # 一个点只算一次：颜色一样的点不用拆开
                q = me.vertices[vi].co
                nn = me.vertices[vi].normal
                t2 = nn.orthogonal().normalized()
                w2 = nn.cross(t2)
                hid = 0
                for x, y, z in H:
                    d = t2 * x + w2 * y + nn * z
                    dist = tree.ray_cast(q + nn * .006, d, reach)[3]
                    if dist is None and d.z < 0:
                        dist = -q.z / d.z
                    if dist is not None and dist < reach:
                        hid += 1 - (dist / reach) ** 2
                memo[vi] = 1 - hid / rays
            col.data[li].color = (*c, memo[vi])


TINT = .06


def cold(k, objs, key, keyaz, edge, edger):
    """只照身子的三盏冷灯，颜色、方向照用户同意的奔袭者那张（C-254 v3）；墙和地不受影响。"""
    grp = bpy.data.collections.new('husks')
    for o in objs:
        grp.objects.link(o)
    az = math.radians(json.load(open(ARG[0], encoding='utf-8')).get('view', {}).get('az', 44))
    dirn = lambda a_, e_: Vector((math.sin(az - math.radians(a_)) * math.cos(math.radians(e_)), -math.cos(az - math.radians(a_)) * math.cos(math.radians(e_)), math.sin(math.radians(e_))))
    for nm, col, power, a_, e_, soft in (('huskkey', (.42, .58, .85), key, keyaz, 25, 6), ('huskedgeL', (.5, .68, 1.), edge, 150, 35, 2), ('huskedgeR', (.5, .68, 1.), edge * edger, -135, 30, 2)):
        if power:
            d = bpy.data.lights.new(nm, 'SUN')
            d.color, d.energy, d.angle = col, power, math.radians(soft)
            o = bpy.data.objects.new(nm, d)
            o.location = Vector((0, 0, .8)) + dirn(a_, e_) * 40
            o.rotation_euler = (Vector((0, 0, .8)) - o.location).to_track_quat('-Z', 'Y').to_euler()
            k.col.objects.link(o)
            o.light_linking.receiver_collection, o.light_linking.blocker_collection = grp, grp


def crowd(n=33, near=9):
    """一群怎么站：前面 near 只用精细版，后面用减面版。黄金角撒点再按远近排，三只轮着来，左右镜像、转向、高矮、弯和拧各不相同。返回 [(名字, 档, 镜像, 大小, 姿势, x, y, 转)]，米和弧度。"""
    ks = ['thin', 'broad', 'fat', 'thin', 'broad', 'thin', 'broad', 'fat']
    pts = []
    i = 0
    while len(pts) < n:
        i += 1
        row = int((math.sqrt(8 * len(pts) + 25) - 3) / 2)                                     # 越往后一排人越多
        x = (hh(i, 1.3) - .5) * (3.4 + row * 1.25)
        y = 1.6 + row * .95 + (hh(i, 2.7) - .5) * .8
        if all((x - a) ** 2 + (y - c) ** 2 > .72 ** 2 for a, c in pts) and not (abs(x - .1) < .75 and y < 2.6):
            pts.append((x, y))
        if i > 4000:
            break
    pts.sort(key=lambda q: q[1])
    out = []
    for i, (x, y) in enumerate(pts):
        r = lambda j: hh(i, j, 4.4) * 2 - 1
        out.append((ks[(i * 3 + (i // 8)) % 8], 'fine' if i < near else 'lite', hh(i, 9.1) > .5, 1 + .055 * r(1), (.10 * r(2), .10 * r(3), .38 * r(4), .35 * r(5)), x, y, -x * .05 + .42 * r(6)))
    return out


AIMS = {}                                                                                    # 近景对准哪里：{名字: 点}，runner_v4.py 给


def _aim(scene, *a):
    """近景：aim:名字、zoom=倍数。灯光台摆好的镜头和灯都不动，只是把画面中心挪到那一点再放大，等于从大图里裁一块。"""
    who = next((o.split(':')[1] for o in OPT if o.startswith('aim:')), None)
    c = scene.camera
    if who and not c.get('aimed'):
        c['aimed'] = 1
        p = c.matrix_world.inverted() @ AIMS[who]()
        c.data.lens *= OP('zoom', 4)
        c.data.shift_x, c.data.shift_y = p.x / -p.z * c.data.lens / c.data.sensor_width, p.y / -p.z * c.data.lens / c.data.sensor_width


def build(k):
    """stage.py 调它：选项 trio 三只合影、only=名字 单只、crowd 一群加奔袭者、runner 旁边站奔袭者。"""
    bpy.app.handlers.render_pre.append(r3._pre)
    bpy.app.handlers.render_pre.append(_aim)
    M = get(os.environ['HUSK'])
    only = next((o.split(':')[1] for o in OPT if o.startswith('only:')), None)
    figs = []
    if only == 'old':                                                                        # 上一版奔袭者，对比用
        figs = [(r3.build3('runner', r3.FIG3), (0, 0, 0), 0.)]
    elif only:
        figs = [(M[only if '.' in only else only + '.fine'], (0, 0, 0), 0.)]
    elif 'crowd' in OPT:
        lay = crowd(int(OP('n', 33)), int(OP('near', 9)))
        figs = [(variant(M[f'{a}.{l}'], mi, sc, ps), (x, y, 0), rz) for a, l, mi, sc, ps, x, y, rz in lay] + [(M.get('runner.fine') or r3.build3('runner', r3.FIG3), (OP('rx', 0), OP('ry', -.35), 0), OP('rz', 0))]
        print('CROWD ' + json.dumps({'tris': sum(h.tris(m) for m, _, _ in figs)}))
    else:
        figs = [(M['thin.fine'], (.95, .15, 0), .12), (M['broad.fine'], (-.15, -.15, 0), -.10), (M['fat.fine'], (-1.35, .25, 0), .05)]
        if 'runner' in OPT:
            figs = [(m, (x, y + 1.3, z), r) for m, (x, y, z), r in figs] + [(r3.build3('runner', r3.FIG3), (.2, -.9, 0), 0.)]
    obs = []
    for me, loc, rz in figs:
        me = K.strip(me) if 'strip' in OPT else me                                            # 导出成档案页的文件时排一下队，压得小
        o = bpy.data.objects.new(me.name, me)
        o.location, o.rotation_euler = loc, (0, 0, rz)
        k.col.objects.link(o)
        o.parent = k.root
        k.objs.append(o)
        obs.append(o)
    cold(k, obs, OP('key', 6), OP('keyaz', 35), OP('edge', 20), OP('edger', .8))


# ---------- 自己的模式 ----------
def clay_shot(ob, views, side, SHOT):
    """每个角度一张方图。views：(方位, 目标点, 离多远看到多大, 镜头高低角)。"""
    out = []
    for az, tgt, size, el in views:
        a, e = math.radians(az), math.radians(el)
        d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
        lens = 85
        h.cam(Vector(tgt) + d * size * lens / 36 * 1., tgt, lens=lens)
        h.render(side, side, SHOT)
        out.append(h.load(SHOT))
        os.remove(SHOT)
    return out


r_views = None                                                                              # runner_v4.py 给：奔袭者看哪几个角度


def run():
    global SHOT
    MODE, OUT = ARG[0], ARG[1]
    if os.path.exists(OUT) and MODE not in ('make', 'join'):
        raise SystemExit('已经有这个文件，换个名字：' + OUT)
    SHOT = os.path.join(os.environ.get('TEMP', HERE), f'c310-{os.getpid()}.png')
    if MODE == 'make':
        h.clear()
        for nm in ARG[2].split(','):
            finish(nm)
        bpy.data.libraries.write(os.path.abspath(OUT), {m for m in bpy.data.meshes if m.name.endswith(('.fine', '.lite'))}, fake_user=True, compress=True)
    elif MODE == 'join':                                                                     # 三只各捏各的（可以同时跑），再并成一个源文件，材质共用
        h.clear()
        M = get(ARG[2])
        bpy.data.libraries.write(os.path.abspath(OUT), set(M.values()), fake_user=True, compress=True)
        print('SIZE', OUT, os.path.getsize(OUT), sorted(M), sorted({q.name for m in M.values() for q in m.materials}))
    elif MODE == 'glb':                                                                      # 六张网格（三只 × fine、lite），一种材质，没有贴图、没有法线（按面平涂，网页里自己算）
        h.clear()
        M = get(ARG[2])
        m = bpy.data.materials.new('husk')
        m.use_nodes, m.use_backface_culling = True, False
        q = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        v = m.node_tree.nodes.new('ShaderNodeVertexColor')
        v.layer_name = 'Color'
        x = m.node_tree.nodes.new('ShaderNodeMix')
        x.data_type, x.blend_type = 'RGBA', 'MULTIPLY'
        x.inputs[0].default_value, x.inputs[7].default_value = 1., (TINT, TINT, TINT, 1)
        m.node_tree.links.new(v.outputs[0], x.inputs[6])
        m.node_tree.links.new(x.outputs[2], q.inputs['Base Color'])
        q.inputs['Roughness'].default_value, q.inputs['Metallic'].default_value = 1., 0.
        for nm, me in sorted(M.items()):
            if len(ARG) > 3 and not nm.endswith(ARG[3]):
                continue
            me = me.copy()
            shade(me)
            me.materials.clear()
            me.materials.append(m)
            o = bpy.data.objects.new(nm.replace('.', '_'), me)
            bpy.context.scene.collection.objects.link(o)
            print('TRIS', nm, h.tris(me))
        bpy.ops.export_scene.gltf(filepath=os.path.abspath(OUT), export_format='GLB', export_yup=True, export_normals=False, export_texcoords=False, export_animations=False, export_skins=False, export_morph=False, export_extras=False, export_vertex_color='ACTIVE',
                                  export_meshopt_compression_enable=True, export_meshopt_extension='EXT_meshopt_compression')
        print('SIZE', OUT, os.path.getsize(OUT))
    elif MODE in ('gray', 'near', 'low', 'lite'):
        W, h.SAMPLES = int(ARG[2]), int(ARG[3])
        h.clear()
        h.gpu()
        M = get(ARG[4])
        rows = []
        v2.clay_lights(1)
        g = bpy.data.meshes.new('ground')
        g.from_pydata([(-60, -60, 0), (60, -60, 0), (60, 60, 0), (-60, 60, 0)], [], [(0, 1, 2, 3)])
        if MODE != 'low':
            bpy.context.scene.collection.objects.link(bpy.data.objects.new('ground', g))
        for nm in [x for x in FIG if x + '.fine' in M]:
            me = M[nm + ('.lite' if MODE == 'lite' else '.fine')]
            print('TRIS', nm, h.tris(me))
            ob = h.put(me, 0, 0, 0, 0)
            b = bones(FIG[nm])
            hd = b.hp(0, .03, .12)
            c = Vector((0, 0, .9))
            if nm == 'runner':
                vs = r_views(MODE, b)
            elif MODE in ('gray', 'lite'):
                vs = [(-8, c, 2.0, 4), (42, c, 2.0, 6), (90, c, 2.0, 2), (205, c, 2.0, 8)]
            elif MODE == 'near':
                hn = b.arm[-1]
                vs = [(math.degrees(math.atan2(b.Y.x, -b.Y.y)) - 4, hd, .40, math.degrees(math.asin(b.Y.z)) * .7), (55, b.S3 + F * .05, .95, 5), (-50, (hn.J2 + hn.hd * .08), .5, 5), (30, Vector((0, 0, .32)), .95, 8)]
            else:
                vs = [(20, c, 1.9, -18), (160, c, 1.9, -15), (250, b.S1, 1.1, -25), (110, b.arm[1].J1, .6, -30)]
            rows.append(np.concatenate(clay_shot(ob, vs, W // len(vs), SHOT), 1))
            bpy.data.objects.remove(ob)
        h.save(np.concatenate(rows, 0), OUT)


if not STAGE and __name__ == '__main__':
    run()
