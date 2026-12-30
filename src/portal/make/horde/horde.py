# 第九日 · 主页档案的精细版尸潮（C-236 小样；C-239 返工：奔袭者重摆、胖的挺肚子、不拧圈、背景换失守区；上一版另存在 horde_v1.py）：转录体三只（瘦高、宽肩厚背、胖）和奔袭者一只。
# 单独运行，不经 tools/blender.mjs（kit.py、stage.py 这次只读，缺的都写在这里）：
#   blender -b -P horde.py -- <sheet|sil|cmp|cmpsil|dusk3|dusk1|join-sil|join-tank> <输出文件> <宽> <采样> [别的图…]
# 坐标用 Blender 的：z 朝上，人面朝 -Y，x 是人的左手边。尺寸是米，照真人比例（约 7.5 头身），腿长四只一样（和游戏里一致：步幅按腿长算）。
# 做法：每只是几条「放样」拼的：躯干（就是上衣）、胯、两条腿（就是裤子）、两条胳膊、头、手、鞋。每一圈是 6 到 8 个点的多边形，不平滑，所以是大切面。
# 体型和姿势的数字照 src/game/walker.js 的 build()：前倾、驼背、头前探、肩一高一低、缺前臂。
import bpy, bmesh, math, sys, os, json
import numpy as np
from mathutils import Vector, Matrix

ARG = sys.argv[sys.argv.index('--') + 1:]
MODE, OUT, WIDE, SAMPLES = ARG[0], ARG[1], int(ARG[2]), int(ARG[3])
HERE = os.path.dirname(os.path.abspath(__file__))
TMP = os.environ.get('TEMP', HERE)
S = bpy.context.scene
U, F, R = Vector((0, 0, 1)), Vector((0, -1, 0)), Vector((1, 0, 0))

# 颜色（线性值）：近黑，没有高光；血是近黑的褐（游戏里 BLOODY 约 .034,.021,.017）
COL = {'hair': (.010, .010, .011), 'skin': (.023, .021, .020), 'shoe': (.006, .0065, .008), 'blood': (.021, .014, .011), 'legs': (.011, .012, .015), 'legs2': (.016, .015, .014),
       'topA': (.020, .022, .027), 'topB': (.024, .021, .016), 'topC': (.026, .026, .028), 'topD': (.016, .018, .020)}


def hh(*a):
    x = math.sin(sum(v * k for v, k in zip(a, (12.9898, 78.233, 37.719, 4.581, 9.17)))) * 43758.5453
    return x - math.floor(x)


def dn(p, a, s):
    """垂着的肢体朝哪：p 往前摆多少，a 往外张多少。"""
    return ((-U * math.cos(p) + F * math.sin(p)) * math.cos(a) + R * s * math.sin(a)).normalized()


def up(a):
    return U * math.cos(a) + F * math.sin(a)


def ring(c, t, ref, n, w, df, db=None, e=1., off=.5, skew=0., sh=0.):
    """一圈点：c 圆心，t 轴向，ref 哪边是前；w 半宽，df、db 前后半厚；e 小于 1 更方；skew 一边高一边低；sh 整圈往前挪。"""
    db = df if db is None else db
    t = t.normalized()
    f = (ref - t * ref.dot(t)).normalized()
    r = t.cross(f)
    out = []
    for i in range(n):
        a = 2 * math.pi * (i + off) / n
        c_, s_ = math.cos(a), math.sin(a)
        x = w * math.copysign(abs(c_) ** e, c_)
        z = (df if s_ > 0 else db) * math.copysign(abs(s_) ** e, s_)
        out.append(c + r * x + f * (z + sh) + t * (x * skew))
    return out


def at(J, u):
    k = min(int(u), len(J) - 2)
    return J[k].lerp(J[k + 1], u - k)


def tan(J, u):
    k = min(int(u), len(J) - 2)
    f = u - k
    d = lambda i: (J[i + 1] - J[i]).normalized()
    t = d(k)
    if f < .3 and k > 0:
        t = t.lerp(d(k - 1), .5 * (1 - f / .3))
    if f > .7 and k < len(J) - 2:
        t = t.lerp(d(k + 1), .5 * (f - .7) / .3)
    return t.normalized()


def ik(H, A, l1, l2, fwd):
    v = A - H
    d = min(v.length, (l1 + l2) * .998)
    n = v.normalized()
    a = (l1 * l1 - l2 * l2 + d * d) / (2 * d)
    h = math.sqrt(max(l1 * l1 - a * a, 0))
    p = (fwd - n * fwd.dot(n)).normalized()
    return H + n * a + p * h, H + n * d


class Body:
    def __init__(self, name, seed):
        self.bm, self.mats, self.seed, self.name = bmesh.new(), [], seed, name

    def mi(self, m):
        if m not in self.mats:
            self.mats.append(m)
        return self.mats.index(m)

    def loft(self, rings, mat, cap0=False, cap1=False, amp=.0012, rag=0.):
        """rag：最后一圈的点沿轴向参差多少（破的下摆、袖口、裤脚）。"""
        bm, sd = self.bm, self.seed
        if rag:
            last, prev = rings[-1], rings[-2]
            rings = rings[:-1] + [[p + (p - q).normalized() * rag * (hh(i * 1.7, sd, len(rings)) * 2 - .6) for i, (p, q) in enumerate(zip(last, prev))]]
        vs = [[bm.verts.new(p + Vector((hh(p.x * 31, p.y * 17, p.z * 13, sd) - .5, hh(p.x * 11, p.y * 29, p.z * 7, sd) - .5, hh(p.x * 5, p.y * 3, p.z * 23, sd) - .5)) * 2 * amp) for p in r] for r in rings]
        n, mi = len(rings[0]), self.mi(mat)
        for a, b in zip(vs, vs[1:]):
            for i in range(n):
                j = (i + 1) % n
                bm.faces.new((a[i], a[j], b[j], b[i])).material_index = mi
        if cap0:
            bm.faces.new(vs[0][::-1]).material_index = mi
        if cap1:
            bm.faces.new(vs[-1]).material_index = mi

    def sheet(self, rows, mat):
        """一张不闭合的薄片：敞开的外套。rows 每行点数一样。"""
        bm, mi = self.bm, self.mi(mat)
        vs = [[bm.verts.new(p) for p in r] for r in rows]
        for a, b in zip(vs, vs[1:]):
            for i in range(len(a) - 1):
                bm.faces.new((a[i], a[i + 1], b[i + 1], b[i])).material_index = mi

    def limb(self, J, spec, ref, mat, n=6, **kw):
        """沿着折线 J 放样。spec 每项 (u, 半宽, 前半厚, 后半厚)；u=1.5 是第二段的中点。"""
        # C-239：不再逐圈拧（TWIST 默认 0）：面是少而大的直折面；褶只在肘、膝、腰，用 crease() 加
        self.loft([ring(at(J, u), tan(J, u), ref, n, w, df, db, e=.9, off=.5 + TWIST * (hh(i, self.seed, len(spec), w * 40) - .5)) for i, (u, w, df, db) in enumerate(spec)], mat, **kw)

    def tetra(self, a, b, c, d, mat):
        v = [self.bm.verts.new(p) for p in (a, b, c, d)]
        for f in ((0, 1, 2), (0, 2, 3), (0, 3, 1), (1, 3, 2)):
            self.bm.faces.new([v[i] for i in f]).material_index = self.mi(mat)

    def hand(self, W, along, s, mat, curl=.5, k=1., wide=None, splay=1.):
        along = along.normalized()
        wide = wide or F * s
        wide = (wide - along * wide.dot(along)).normalized()
        nrm = along.cross(wide)
        rect = lambda c, hw, ht: [c + wide * hw + nrm * ht, c - wide * hw + nrm * ht, c - wide * hw - nrm * ht, c + wide * hw - nrm * ht]
        kn = W + along * .088 * k + nrm * .012 * curl
        self.loft([rect(W - along * .02, .022 * k, .018 * k), rect(W + along * .035 * k, .040 * k, .017 * k), rect(kn, .044 * k, .012 * k)], mat, cap1=True, amp=.001)
        for i in range(4):
            o = (i - 1.5) / 1.5
            base = kn + wide * o * .034 * k
            ln = (.082 - abs(o - .2) * .02) * k
            d1 = (along + wide * o * .22 * splay + nrm * .4 * curl * (1 + .5 * hh(i, self.seed, s))).normalized()
            d2 = (along + wide * o * .12 * splay + nrm * 1.3 * curl * (.5 + hh(i, self.seed + 3, s))).normalized()
            m = base + d1 * ln * .55
            self.loft([rect(base, .0098 * k, .0095 * k), rect(m, .0088 * k, .0085 * k), rect(m + d2 * ln * .5, .006 * k, .006 * k)], mat, cap1=True, amp=.0005)
        tb = W + along * .028 * k + wide * s * .034 * k
        td = (along * .75 + wide * s * .55 + nrm * .35).normalized()
        self.loft([rect(tb, .012 * k, .012 * k), rect(tb + td * .04 * k, .0105 * k, .010 * k), rect(tb + td * .068 * k + nrm * .008, .007 * k, .007 * k)], mat, cap1=True, amp=.0005)

    def foot(self, A, s, yaw, pitch, mat, k=1.):
        fd = (F * math.cos(yaw) + R * s * math.sin(yaw)).normalized()
        fw, upv = fd * math.cos(pitch) - U * math.sin(pitch), U * math.cos(pitch) + fd * math.sin(pitch)
        side = fd.cross(U).normalized()
        rs = []
        for x, w, h in ((-.07, .033, .05), (-.035, .043, .09), (.045, .047, .078), (.125, .05, .044), (.195, .037, .024)):
            c = A - upv * .075 + fw * x * k
            rs.append([c - side * w, c + side * w, c + side * w + upv * h * .5, c + side * w * .5 + upv * h, c - side * w * .5 + upv * h, c - side * w + upv * h * .5])
        self.loft(rs, mat, cap0=True, cap1=True, amp=.0015)


def lerp_spec(spec, u):
    for a, b in zip(spec, spec[1:]):
        if a[0] <= u <= b[0]:
            k = (u - a[0]) / ((b[0] - a[0]) or 1)
            return tuple(x + (y - x) * k for x, y in zip(a, b))
    return spec[0] if u < spec[0][0] else spec[-1]


def crease(spec, u, du=.12, k=1.17):
    """在关节 u 处加一道褶：前后各鼓一圈，正中收一圈。够不着就原样返回。"""
    if not (spec[0][0] < u - du and u + du < spec[-1][0]):
        return spec
    sc = lambda q, m: (q[0],) + tuple(v * m for v in q[1:])
    return [q for q in spec if q[0] < u - du - .03] + [sc(lerp_spec(spec, u - du), k), sc(lerp_spec(spec, u), .92), sc(lerp_spec(spec, u + du), k)] + [q for q in spec if q[0] > u + du + .03]


MEAS = {}


def figure(name, P):
    b = Body(name, P['seed'])
    lean, hunch, th, tl, al = P['lean'], P['hunch'], P.get('thin', 1.), P.get('tl', 1.), P.get('al', 1.)
    sh, dp, bl, hd, tilt = P['sh'], P.get('dp', 1.), P.get('bl', 1.), P.get('hd', 1.), P.get('tilt', 0.)
    top, legs = P['top'], P.get('legsM', 'legs')
    S0 = Vector((P.get('sway', 0), P.get('hipy', 0), P['hip']))
    S1 = S0 + up(lean) * .17 * tl
    S2 = S1 + up(lean + hunch * .5) * .19 * tl
    S3 = S2 + up(lean + hunch) * .17 * tl
    S4 = S3 + up(lean + hunch * 1.3 + .12) * .055
    hb = S4 + up(lean + hunch + P['neck']) * .06 * P.get('nlen', 1.)
    d0, d1, d2, d3 = up(lean), up(lean + hunch * .5), up(lean + hunch), up(lean + hunch * 1.3 + .12)
    ff = lambda d: F                                                                         # 前：ring() 里自己会对着轴摆正
    hump = P.get('hump', 1.)
    # 上衣：下摆松着垂到胯下，参差；胸厚在前，背厚在后；肩线一高一低
    T = [(S0 - d0 * P.get('drop', .11), d0, .2 * P.get('hem', 1.), .135 * max(bl * .8, 1) * P.get('hemd', 1.), .14, 0, .78),
         (S0, d0, .178 * P.get('hipw', 1.), .12 * max(bl * .9, 1), .13, 0, .8),
         (S0.lerp(S1, .65), d0, .158 * max(bl * .8, 1) * th, .108 * bl, .105, 0, .85),
         (S1.lerp(S2, .35), d1, .156 * max(bl * .72, 1) * th, .105 * (1 + (bl - 1) * .7), .105 * dp, 0, .85),
         (S2, d1, .17 * (sh / .2) ** .6, .122 * dp, .118 * dp * hump, tilt * .3, .8),
         (S2.lerp(S3, .62), d2, .185 * (sh / .2) ** .8, .112 * dp, .13 * dp * hump, tilt * .7, .78),
         (S3, d2, sh, .082 * dp, .112 * dp * hump, tilt, .7),
         (S3.lerp(S4, .62), d3, sh * .52, .066, .094 * hump, tilt * .5, .85),
         (S4, d3, .062, .056, .066, 0, 1.)]
    bel = P.get('belly', 0.)                                                                # 肚子前挺（ART-860）：只加前半厚，胯上最鼓，往上收
    T[1], T[2], T[3] = T[1][:3] + (T[1][3] + bel * .25,) + T[1][4:], T[2][:3] + (T[2][3] + bel,) + T[2][4:], T[3][:3] + (T[3][3] + bel * .7,) + T[3][4:]
    T.insert(2, (S0.lerp(S1, .36), d0, T[2][2] * 1.07, T[2][3] * 1.06, T[2][4] * 1.07, 0, .85))   # 腰上一道褶
    fr = lambda c, t, df: -(c + (F - t.normalized() * F.dot(t.normalized())).normalized() * df).y
    MEAS[name] = dict(belly_over_chest=round(max(fr(c, t, df) for c, t, w, df, db, k, e in T[1:5]) - max(fr(c, t, df) for c, t, w, df, db, k, e in T[5:8]), 3))
    b.loft([ring(c, t, F, 8, w, df, db, e=e, skew=k, off=.5 + TWIST * .45 * (hh(i, b.seed, 7) - .5)) for i, (c, t, w, df, db, k, e) in enumerate(T)], top, amp=.002)
    # 让下摆破：再放一圈更低的碎边
    hemc, hemt = T[0][0], T[0][1]
    if not P.get('coat'):
      b.loft([ring(hemc, hemt, F, 8, T[0][2], T[0][3], T[0][4], e=.78), ring(hemc - hemt * .035, hemt, F, 8, T[0][2] * 1.02, T[0][3] * 1.03, T[0][4], e=.78)][::-1], top, rag=0, amp=.004)
    if P.get('coat'):                                                                       # 敞开的外套：左右两片，前襟离开身子往后掀，过了胯再往后飘 coat 米；两片一高一低
        fl = P['coat']
        for s in (-1, 1):
            rows = []
            for (c, t, w, df, db, k_, e_), op, sw in ((T[7], .0, .0), (T[5], .04, .04), (T[3], .09, .1), (T[0], .12, .17)):
                t = t.normalized()
                f = (F - t * F.dot(t)).normalized()
                r = t.cross(f)
                rows.append([c - f * (db + .014) + r * s * .012, c + r * s * (w + .016) - f * db * .25, c + r * s * (w * .9 + op) + f * (df * .5 + op * .7) - t * sw])
            B = (-F + U * (.42 if s > 0 else -.04)).normalized()                               # 往正后方飘，一片扬得高一片低
            t = hemt.normalized()
            f = (F - t * F.dot(t)).normalized()
            r = t.cross(f)
            w, db = T[0][2], T[0][4]
            jg = lambda i: B * .05 * (hh(i, s, b.seed) - .5)
            rows.append([hemc + B * fl * .45 - f * db * .9 + r * s * .03, hemc + B * fl * .5 + r * s * w * .98 - f * .02, hemc + B * fl * .6 + r * s * (w + .13) + f * .09])
            rows.append([hemc + B * fl * .8 - f * db * .5 + r * s * .07 + jg(0), hemc + B * (fl + .05) + r * s * w * .75 - f * .0 + jg(1), hemc + B * fl * .9 + r * s * (w + .09) + f * .07 + jg(2)])
            b.sheet(rows, top)
        MEAS[name]['coat_behind_hip'] = round(fl + P.get('drop', .11) - .1, 3)
    else:
      b.loft([ring(hemc - hemt * .035, hemt, F, 8, T[0][2] * 1.02, T[0][3] * 1.03, T[0][4], e=.78), ring(hemc - hemt * .07, hemt, F, 8, T[0][2] * .9, T[0][3] * .9, T[0][4] * .9, e=.78)], top, rag=.05, amp=.004)
    # 胯（裤腰到裆）
    b.loft([ring(S0.lerp(S1, .5), d0, F, 8, .15 * th, .1, .1, e=.85), ring(S0, d0, F, 8, .165 * th * P.get('hipw', 1.), .105, .118, e=.85), ring(S0 - d0 * .1, d0, F, 8, .12 * th, .085, .1, e=.85)], legs, cap1=True)
    t3 = d2.normalized()
    f3 = (F - t3 * F.dot(t3)).normalized()
    r3 = t3.cross(f3)
    # 胳膊：从斜方肌里面起头，过肩头再往下，肩是一道斜坡，不是一个方盒
    for s in (-1, 1):
        a = P['arms'][s]
        J0 = S3 + r3 * s * sh * .86 + t3 * (s * sh * .86 * tilt - .045) - f3 * .01
        Jp = J0 - r3 * s * sh * .45 + t3 * .04
        ud = dn(a['up'][0], a['up'][1], s)
        J1 = J0 + ud * .29 * al
        gone = a.get('gone')
        ak = a.get('k', 1.) * th
        g = a.get('loose', 1.)
        q = lambda u, w, d=None: (u, w * ak, (d or w * 1.06) * ak, (d or w * 1.06) * ak)
        sk = [q(.6, .04), q(1., .05), q(1.2, .05), q(1.6, .043), q(2., .037), q(2.28, .039), q(2.7, .03, .028), q(2.97, .025, .02)]
        sv = [q(.5, .045), q(1., .058), q(1.2, .06 * g), q(1.6, .055 * g), q(2., .05 * g), q(2.4, .049 * g), q(2.82, .042 * g)]
        ar = P.get('aref', F)
        sv = crease(sv, 2.0, k=1.13)
        if gone:
            J = [Jp, J0, J1, J1 + ud * .05]
            b.limb(J, sk[:4] + [q(1.95, .036), (2.4, .02, .02, .02)], F, 'skin', cap1=True)
            b.limb(J, sv[:3] + [q(1.5, .057 * g), q(1.78, .056 * g)], F, top, rag=.07)
            b.stump = J1
            continue
        J2 = J1 + dn(a['fo'][0], a['fo'][1], s) * .255 * al
        hd_ = dn(a['fo'][0] + a.get('wr', .25), a['fo'][1] - .1, s)
        J = [Jp, J0, J1, J2]
        b.limb(J, sk, ar, 'skin')
        MEAS[name]['arm%+d' % s] = dict(len=round((J1 - J0).length + (J2 - J1).length, 3), deg_above_level=round(math.degrees(math.atan2((J2 - J0).z, (J2 - J0).y)), 1))
        sl = a.get('sleeve', 'short')
        if sl == 'long':
            b.limb(J, sv, ar, top, rag=a.get('rag', .02))
        else:
            e_ = 1.62 if sl == 'short' else 1.36
            b.limb(J, [v for v in sv if v[0] < e_ - .25] + [q(e_ - .2, .058 * g), q(e_, .058 * g)], ar, top, rag=a.get('rag', .025))
        b.hand(J2, hd_, s, 'skin', curl=a.get('curl', .5), k=a.get('hk', 1.), wide=a.get('wide'), splay=a.get('splay', 1.))
    # 腿：脚踝定在地上，膝盖算出来
    for s in (-1, 1):
        g = P['legs'][s]
        H = S0 + R * s * .088 * P.get('hipw', 1.) - U * .03
        yaw, pitch = g.get('yaw', .12), g.get('pitch', 0.)
        A = Vector((s * g['x'] + P.get('sway', 0) * .3, -g['fwd'], .075 + g.get('lift', 0.)))
        kf = (F * math.cos(yaw * .5 - g.get('knock', .0)) + R * s * math.sin(yaw * .5 - g.get('knock', .0)))
        K, A = ik(H, A, .43, .41, kf)
        J = [H, K, A]
        kd = K - H - (A - H) * ((K - H).dot(A - H) / (A - H).length_squared)
        MEAS[name]['leg%+d' % s] = dict(knee_in_deg=round(math.degrees(math.atan2(-kd.x * s, -kd.y)), 1), foot_lift=round(g.get('lift', 0.), 3), knee_bend_deg=round(180 - math.degrees((H - K).angle(A - K)), 1))
        lk = g.get('k', 1.) * th * P.get('legk', 1.)
        ref = kf
        cut = g.get('cut', 1.9)
        b.limb(J, [(0, .08 * lk, .08 * lk, .09 * lk), (.6, .06 * lk, .064 * lk, .06 * lk), (1., .047, .052, .047), (1.3, .045, .04, .056), (1.75, .032, .033, .036), (2., .03, .03, .034)], ref, 'skin')
        sp = [(0, .092 * lk, .09 * lk, .1 * lk), (.18, .09 * lk, .088 * lk, .098 * lk), (.62, .072 * lk, .076 * lk, .072 * lk), (1., .06 * lk, .064 * lk, .058 * lk), (1.3, .057 * lk, .052 * lk, .066 * lk), (1.6, .053 * lk, .052 * lk, .058 * lk), (1.9, .054 * lk, .054 * lk, .056 * lk)]
        sp = crease([q for q in sp if q[0] < cut - .05] + [(cut, .056 * lk, .056 * lk, .058 * lk)], 1.0, du=.09, k=1.1)
        b.limb(J, sp, ref, legs, rag=g.get('rag', .03))
        b.foot(A, s, yaw, pitch, 'shoe')
    # 脖子和头
    hp, roll, yaw = P['head']
    a = lean + hunch + P['neck'] - hp
    Hu, Hf = up(a), (F * math.cos(a) - U * math.sin(a))
    M = Matrix.Rotation(yaw, 3, Hu) @ Matrix.Rotation(roll, 3, Hf)
    Hu, Hf = M @ Hu, M @ Hf
    Hr = Hu.cross(Hf)
    nk = P.get('nk', 1.)
    MEAS[name].update(torso_deg_from_level=round(math.degrees(math.atan2((S3 - S0).z, -(S3 - S0).y)), 1), neck_vs_spine_deg=round(math.degrees(P['neck']), 1), head_back_deg=round(math.degrees(hp), 1), face_below_level_deg=round(math.degrees(math.asin(-Hf.z)), 1), sh=sh, tl=tl, al=al)
    b.limb([S4 - d3 * .03, hb, hb + Hu * .06], [(0, .062 * nk, .057 * nk, .064 * nk), (.6, .052 * nk, .05 * nk, .056 * nk), (1.6, .05 * nk, .05 * nk, .055)], F, 'skin', n=6, amp=.002)
    hc = hb + Hf * .012
    H8 = [(-.012, .028, .038, .028, .042), (.03, .056, .074, .052, .016), (.082, .069, .088, .08, .0), (.118, .072, .074, .094, 0), (.146, .074, .093, .1, 0), (.196, .068, .08, .098, 0), (.234, .04, .044, .06, -.006)]
    jaw = P.get('jaw', .0)                                                                  # 下巴松着往下掉一点；不张大嘴
    jowl = P.get('jowl', 1.)
    b.loft([ring(hc + Hu * (h - (jaw if i < 2 else 0)) * hd, Hu, Hf, 8, w * hd * (jowl if i < 3 else 1), df * hd, db * hd * (jowl if i < 2 else 1), e=.86, off=0, sh=sf * hd) for i, (h, w, df, db, sf) in enumerate(H8)], 'skin', cap0=True, cap1=True, amp=.0015)
    if P.get('hair'):                                                                       # 头发：罩住后脑和头顶的一块，下沿参差；不做发丝
        hl = P['hair']
        b.loft([ring(hc + Hu * h * hd, Hu, Hf, 8, w * hd, df * hd, db * hd, e=.86, off=0, sh=sf * hd) for h, w, df, db, sf in ((.241, .043, .047, .058, -.008), (.2, .0715, .086, .096, -.008), (.15, .0775, .066, .076, -.026), (.15 - hl, .074, .028, .068, -.04))], 'hair', cap0=True, rag=.025, amp=.003)
    b.tetra(hc + Hu * .142 * hd + Hf * .088 * hd, hc + Hu * .084 * hd + Hf * .084 * hd + Hr * .017, hc + Hu * .09 * hd + Hf * .116 * hd, hc + Hu * .084 * hd + Hf * .084 * hd - Hr * .017, 'skin')      # 鼻子
    for s in (-1, 1):
        e0 = hc + Hr * s * .068 * hd + Hu * .11 * hd - Hf * .012
        b.tetra(e0 + Hu * .028, e0 - Hu * .03 + Hf * .008, e0 + Hr * s * .02 - Hf * .022 + Hu * .012, e0 - Hf * .02, 'skin')                                                                      # 耳朵
    if P.get('collar'):                                                                     # 工装的立领
        b.loft([ring(S3.lerp(S4, .5), d3, F, 8, .1, .085, .1, e=.85), ring(S4 + d3 * .05, d3, F, 8, .092, .088, .1, e=.85, sh=-.004)], top, rag=.012, amp=.003)
    if P.get('hood'):                                                                       # 帽衫的帽子堆在颈后
        c = S4 - f3 * .075 + d3 * .0
        b.loft([ring(c - d3 * .1, d3, F, 6, .1, .03, .05, e=.9), ring(c, d3, F, 6, .105, .045, .07, e=.9), ring(c + d3 * .075, d3, F, 6, .07, .03, .05, e=.9)], top, cap1=True, cap0=True, amp=.006)
    # 破衣服垂下来的布条：从下摆或肚子上挂下来，顺着重力，末端参差
    for f, x, z, ln, hw, ang in P.get('rags', ()):
        sp = [S0 - d0 * .12, S0, S1, S2, S3]
        dd = tan(sp, f)
        fr = (F - dd * F.dot(dd)).normalized()
        base = at(sp, f) + fr * z + dd.cross(fr) * x
        wd = R * math.cos(ang) + F * math.sin(ang)
        nd = wd.cross(U)
        rr = lambda c, w_: [c + wd * w_ + nd * .004, c - wd * w_ + nd * .004, c - wd * w_ - nd * .004, c + wd * w_ - nd * .004]
        b.loft([rr(base + U * .03, hw), rr(base - U * ln * .45 + nd * .02, hw * .9), rr(base - U * ln + nd * .035, hw * .5)], top, cap1=True, rag=.03, amp=.004)
    # 血：胸口几块面、断臂的袖口；近黑的褐
    bm = b.bm
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    ti, bi = b.mi(top), b.mi('blood')
    chest = S2 + F * .1
    for f in bm.faces:
        c = f.calc_center_median()
        if f.material_index == ti and ((c - chest).length < .2 and hh(c.x * 9, c.z * 7, b.seed) < .3 or (getattr(b, 'stump', None) and (c - b.stump).length < .13)):
            f.material_index = bi
    lo = min(v.co.z for v in bm.verts)
    for v in bm.verts:
        v.co.z -= lo
    ys, zs = [v.co.y for v in bm.verts], [v.co.z for v in bm.verts]
    MEAS[name].update(side_len=round(max(ys) - min(ys), 2), height=round(max(zs), 2), head_top=round((hc + Hu * .234 * hd).z - lo, 2))
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for m in b.mats:
        me.materials.append(mat(COL_OF.get(m, m) if not m.startswith('top') else m))
    return me


TWIST = float(os.environ.get('TWIST', 0))
COL_OF = {}
MATS = {}


def mat(name):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value = (*COL[name], 1)
    p.inputs['Roughness'].default_value = 1.
    p.inputs['Specular IOR Level'].default_value = 0.                                        # 生物没有高光
    MATS[name] = m
    return m


def flat(name, col, emit=False, rough=.85):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value = (*col, 1)
    p.inputs['Roughness'].default_value = rough
    if emit:
        p.inputs['Base Color'].default_value = (0, 0, 0, 1)
        p.inputs['Specular IOR Level'].default_value = 0
        p.inputs['Emission Color'].default_value, p.inputs['Emission Strength'].default_value = (*col, 1), 1.
    return m


# 四只。数字的出处：walker.js 的 build()（瘦高 sh .85 tl 1.12 al 1.15；宽肩 sh 1.25 dp 1.2 hd .9 驼背大；胖 bl 1.45 sh 1.1 al .9 前倾减半）
FIG = {
    'thin': dict(seed=3, hip=.865, sh=.172, tl=1.12, al=1.15, dp=.86, bl=.86, thin=.86, lean=.2, hunch=.42, neck=.62, tilt=.2, hem=.86, hipw=.92, top='topA', hood=True, jaw=.012, hair=.07, drop=.05, rags=[(.3, -.1, .1, .2, .035, .3), (.2, .12, -.11, .13, .03, 2.6)],
                 head=(.5, .28, .2),
                 arms={-1: dict(up=(.1, .14), fo=(.42, .1), sleeve='short', curl=.7), 1: dict(up=(-.16, .2), gone=True)},
                 legs={-1: dict(x=.075, fwd=.2, yaw=.1, knock=.12), 1: dict(x=.1, fwd=-.24, lift=.07, pitch=.48, yaw=.4, knock=.2, cut=1.15, rag=.06)}),
    'broad': dict(seed=11, hip=.85, sh=.248, tl=1., al=1.03, dp=1.24, bl=1.08, hd=.93, lean=.24, hunch=.62, neck=.5, tilt=-.14, hump=1.25, hem=1.05, top='topB', collar=True, legsM='legs2', legk=1.1, nk=1.25, hair=.03, rags=[(.25, .17, -.06, .22, .05, 1.9)],
                  head=(.55, -.16, -.25),
                  arms={-1: dict(up=(.3, .2), fo=(.62, .12), sleeve='long', k=1.22, hk=1.12, loose=1.08, curl=.6, rag=.03), 1: dict(up=(-.05, .26), fo=(.3, .12), sleeve='long', k=1.22, hk=1.12, loose=1.08, curl=.45, rag=.06)},
                  legs={-1: dict(x=.13, fwd=-.2, lift=.05, pitch=.38, yaw=.3, knock=.1, k=1.1), 1: dict(x=.12, fwd=.19, yaw=.18, knock=.05, k=1.1)}),
    'fat': dict(seed=23, hip=.875, sh=.215, tl=1., al=.92, dp=1.15, bl=2.15, hd=1., lean=.06, hunch=.34, neck=.5, tilt=.11, hem=1.04, hemd=.68, hipw=1.2, top='topC', legk=1.3, hipy=.04, jaw=.01, nk=1.5, jowl=1.22, drop=.17, hair=.05, belly=.1,
                head=(.42, .2, .12),
                arms={-1: dict(up=(.0, .3), fo=(.3, .2), sleeve='short', k=1.3, hk=1.05, loose=1.08, curl=.5), 1: dict(up=(-.12, .34), fo=(.18, .24), sleeve='short', k=1.3, hk=1.05, loose=1.08, curl=.6)},
                legs={-1: dict(x=.17, fwd=.12, yaw=.34, k=1.25), 1: dict(x=.18, fwd=-.1, yaw=.4, k=1.25, lift=.0)}),
    # C-239（ART-859）：不是短跑。上身压到离水平 17 度左右，脖子顺着脊柱伸，头后仰看前方；两臂后掠一高一低；前脚落地、膝内扣；外套敞着往后飘；没有头发
    'runner': dict(seed=37, hip=.67, sh=.17, tl=1.1, al=1.2, dp=.86, bl=.8, thin=.82, lean=1.22, hunch=.1, neck=-.12, nlen=1.5, tilt=.2, hem=.86, hipw=.9, top='topD', jaw=.05, drop=.08, legk=1.1, coat=.3, aref=U,
                   head=(.6, .38, .12),
                   arms={-1: dict(up=(-1.32, .1), fo=(-1.2, .16), sleeve='long', curl=.12, wr=.12, rag=.07, loose=1.18, wide=-U, splay=2.6),
                         1: dict(up=(-1.66, .2), fo=(-1.78, .12), sleeve='torn', curl=.1, wr=-.2, rag=.06, loose=1.15, wide=U, splay=3.)},
                   legs={-1: dict(x=.04, fwd=.2, lift=0., pitch=.0, yaw=-.14, knock=.14, cut=1.9, rag=.05), 1: dict(x=.1, fwd=-.52, lift=.035, pitch=.6, yaw=.3, cut=1.5, rag=.08)}),
}
NAMES = {'thin': '转录体：瘦高，少一截前臂', 'broad': '转录体：宽肩厚背', 'fat': '转录体：胖', 'runner': '奔袭者'}


def clear():
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)


def gpu():
    p = bpy.context.preferences.addons['cycles'].preferences
    ok = []
    for t in ('OPTIX', 'CUDA'):
        p.compute_device_type = t
        p.get_devices()
        ok = [d for d in p.devices if d.type == t]
        if ok:
            break
    if not ok:
        raise SystemExit('没有找到能用的显卡')
    for d in p.devices:
        d.use = d.type == t
    S.render.engine = 'CYCLES'
    c = S.cycles
    c.device, c.samples, c.adaptive_threshold, c.use_denoising, c.denoiser = 'GPU', SAMPLES, .015, True, 'OPENIMAGEDENOISE'
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.time_limit = 5, 3, 2, 150
    S.view_settings.view_transform, S.view_settings.look = 'Standard', 'None'
    S.render.image_settings.file_format, S.render.image_settings.color_mode = 'PNG', 'RGB'


def put(me, x, y, z, rot):
    o = bpy.data.objects.new(me.name, me)
    o.location, o.rotation_euler = (x, y, z), (0, 0, rot)
    S.collection.objects.link(o)
    return o


FONT = None


def text(s, x, y, z, size, col=(.9, .9, .88), rx=math.pi / 2, align='CENTER'):
    global FONT
    if FONT is None:
        try:
            FONT = bpy.data.fonts.load('C:/Windows/Fonts/simhei.ttf')
        except Exception:
            FONT = False
    c = bpy.data.curves.new('t', 'FONT')
    c.body, c.size, c.align_x = s, size, align
    if FONT:
        c.font = FONT
    o = bpy.data.objects.new('t', c)
    o.location, o.rotation_euler = (x, y - 3, z), (rx, 0, 0)                                  # 往镜头这边挪 3 米：灰模那张整层换成了白模材质，字会吃到人的影子
    c.materials.append(flat('ink', col, emit=True))
    S.collection.objects.link(o)
    return o


def cam(loc, to, lens=None, ortho=None):
    d = bpy.data.cameras.new('cam')
    if ortho:
        d.type, d.ortho_scale = 'ORTHO', ortho
    else:
        d.lens = lens
    d.clip_end = 2000
    o = bpy.data.objects.new('cam', d)
    o.location = loc
    o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    S.collection.objects.link(o)
    S.camera = o
    return o


def lamp(kind, col, power, loc, to, size=1.):
    d = bpy.data.lights.new('l', kind)
    d.color, d.energy = col, power
    if kind == 'SUN':
        d.angle = math.radians(size)
    else:
        d.size = size
    o = bpy.data.objects.new('l', d)
    o.location = loc
    o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    S.collection.objects.link(o)


def plain_world(col, light=None):
    w = bpy.data.worlds.new('w')
    w.use_nodes = True
    nt = w.node_tree
    bg = next(n for n in nt.nodes if n.type == 'BACKGROUND')
    if light is None:
        bg.inputs['Color'].default_value = (*col, 1)
    else:                                                                                    # 镜头看到的是底色，照在模型上的是另一个亮度
        out = next(n for n in nt.nodes if n.type == 'OUTPUT_WORLD')
        b2, lp, mx = nt.nodes.new('ShaderNodeBackground'), nt.nodes.new('ShaderNodeLightPath'), nt.nodes.new('ShaderNodeMixShader')
        bg.inputs['Color'].default_value, b2.inputs['Color'].default_value = (*light, 1), (*col, 1)
        nt.links.new(lp.outputs['Is Camera Ray'], mx.inputs[0])
        nt.links.new(bg.outputs[0], mx.inputs[1])
        nt.links.new(b2.outputs[0], mx.inputs[2])
        nt.links.new(mx.outputs[0], out.inputs['Surface'])
    S.world = w


def dusk_world(sun_dir):
    """黄昏：整片天是压下来的暗蓝灰，只有贴着地平线、太阳那一侧有一道亮缝。"""
    w = bpy.data.worlds.new('dusk')
    w.use_nodes = True
    nt = w.node_tree
    bg, out = next(n for n in nt.nodes if n.type == 'BACKGROUND'), next(n for n in nt.nodes if n.type == 'OUTPUT_WORLD')
    tc, sep, ramp = nt.nodes.new('ShaderNodeTexCoord'), nt.nodes.new('ShaderNodeSeparateXYZ'), nt.nodes.new('ShaderNodeValToRGB')
    dot, pw, mul, add = nt.nodes.new('ShaderNodeVectorMath'), nt.nodes.new('ShaderNodeMath'), nt.nodes.new('ShaderNodeMixRGB'), nt.nodes.new('ShaderNodeMath')
    nt.links.new(tc.outputs['Generated'], sep.inputs[0])
    nt.links.new(sep.outputs['Z'], add.inputs[0])
    add.operation, add.inputs[1].default_value = 'ADD', .0
    nt.links.new(add.outputs[0], ramp.inputs[0])
    e = ramp.color_ramp.elements
    e[0].position, e[0].color = 0., (.9, .52, .26, 1)
    e[1].position, e[1].color = 1., (.012, .016, .03, 1)
    for pos, col in ((.018, (.85, .5, .27, 1)), (.04, (.3, .22, .2, 1)), (.075, (.07, .075, .1, 1)), (.15, (.026, .034, .055, 1))):
        k = e.new(pos)
        k.color = col
    dot.operation = 'DOT_PRODUCT'
    nt.links.new(tc.outputs['Generated'], dot.inputs[0])
    dot.inputs[1].default_value = Vector((sun_dir.x, sun_dir.y, 0)).normalized()
    pw.operation = 'POWER'
    nt.links.new(dot.outputs['Value'], pw.inputs[0])
    pw.inputs[1].default_value = 2.5
    pw.use_clamp = True
    mul.blend_type = 'MIX'
    nt.links.new(pw.outputs[0], mul.inputs[0])
    mul.inputs[1].default_value = (.03, .04, .065, 1)
    nt.links.new(ramp.outputs[0], mul.inputs[2])
    # 云：横着拉长的大块，硬边，只有两三档明暗（ART 第 11 节：硬边的大块乌云压满；不要一片滑的渐变）
    mp, nz, cr, cm = nt.nodes.new('ShaderNodeMapping'), nt.nodes.new('ShaderNodeTexNoise'), nt.nodes.new('ShaderNodeValToRGB'), nt.nodes.new('ShaderNodeMixRGB')
    nt.links.new(tc.outputs['Generated'], mp.inputs['Vector'])
    mp.inputs['Scale'].default_value = (1.1, 1.1, 13)
    nt.links.new(mp.outputs[0], nz.inputs['Vector'])
    nz.inputs['Scale'].default_value, nz.inputs['Detail'].default_value, nz.inputs['Roughness'].default_value = 2.3, 1.5, .45
    nt.links.new(nz.outputs[0], cr.inputs[0])
    cr.color_ramp.interpolation = 'CONSTANT'
    ce = cr.color_ramp.elements
    ce[0].position, ce[0].color = 0., (.62, .62, .66, 1)
    ce[1].position, ce[1].color = .47, (1, 1, 1, 1)
    k = ce.new(.6)
    k.color = (1.3, 1.22, 1.15, 1)
    cm.blend_type, cm.inputs[0].default_value = 'MULTIPLY', 1.
    nt.links.new(mul.outputs[0], cm.inputs[1])
    nt.links.new(cr.outputs[0], cm.inputs[2])
    nt.links.new(cm.outputs[0], bg.inputs['Color'])
    bg.inputs['Strength'].default_value = 1.6
    S.world = w


def render(w, h, path):
    S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = w, h, 100
    S.render.filepath = path
    bpy.ops.render.render(write_still=True)


def load(path):
    im = bpy.data.images.load(path)
    im.colorspace_settings.name = 'Non-Color'
    w, h = im.size
    a = np.empty(w * h * 4, np.float32)
    im.pixels.foreach_get(a)
    bpy.data.images.remove(im)
    return a.reshape(h, w, 4)[::-1, :, :3].copy()


def save(a, path, q=90):
    if os.path.exists(path):
        raise SystemExit('已经有这个文件，换个名字：' + path)
    h, w = a.shape[:2]
    rgba = np.ones((h, w, 4), np.float32)
    rgba[..., :3] = np.clip(a, 0, 1)
    im = bpy.data.images.new('out', w, h, alpha=False)
    im.colorspace_settings.name = 'sRGB'
    im.pixels.foreach_set(rgba[::-1].ravel())
    im.file_format, im.filepath_raw = ('JPEG' if path.endswith('.jpg') else 'PNG'), path
    S.render.image_settings.quality = q
    im.save(filepath=path, quality=q)
    bpy.data.images.remove(im)


def fit(a, w=None, h=None):
    H, W = a.shape[:2]
    if w is None:
        w = round(W * h / H)
    if h is None:
        h = round(H * w / W)
    ys, xs = (np.arange(h) + .5) * H / h - .5, (np.arange(w) + .5) * W / w - .5
    y0, x0 = np.clip(np.floor(ys).astype(int), 0, H - 2), np.clip(np.floor(xs).astype(int), 0, W - 2)
    fy, fx = np.clip(ys - y0, 0, 1)[:, None, None], np.clip(xs - x0, 0, 1)[None, :, None]
    k = max(1, int(W / w))                                                                   # 缩小很多时先按整数倍取平均
    if k > 1:
        a = a[:H // k * k, :W // k * k].reshape(H // k, k, W // k, k, 3).mean((1, 3))
        return fit(a, w, h)
    return (a[y0][:, x0] * (1 - fx) + a[y0][:, x0 + 1] * fx) * (1 - fy) + (a[y0 + 1][:, x0] * (1 - fx) + a[y0 + 1][:, x0 + 1] * fx) * fy


def tris(me):
    me.calc_loop_triangles()
    return len(me.loop_triangles)


def final(tmp_png, out):
    a = load(tmp_png)
    os.remove(tmp_png)
    save(a, out)


def build_all():
    m = {k: figure(k, P) for k, P in FIG.items()}
    print('MEAS ' + json.dumps(MEAS))
    return m


def old_runner():
    """上一版（C-236 v1）的奔袭者：直接用另存的 horde_v1.py 里的 figure()，拧圈也照旧，好和新的并排。"""
    import importlib.util
    av = sys.argv
    sys.dont_write_bytecode = True                                                           # 不在源码目录里留 __pycache__
    sys.argv = ['x', '--', 'none', 'x', '1', '1']
    sp = importlib.util.spec_from_file_location('horde_v1', os.path.join(HERE, 'horde_v1.py'))
    m = importlib.util.module_from_spec(sp)
    sp.loader.exec_module(m)
    sys.argv = av
    me = m.figure('runner', m.FIG['runner'])
    me.name = 'runner_v1'
    return me


SHOT = os.path.join(TMP, f'c239-{os.getpid()}.png')

if MODE in ('sheet', 'sil'):
    clear()
    gpu()
    M = build_all()
    n = {k: tris(m) for k, m in M.items()}
    print('TRIS ' + json.dumps(n))
    order = ['thin', 'broad', 'fat', 'runner']
    if MODE == 'sheet':
        clay = flat('clay', (.42, .42, .42))
        S.view_layers[0].material_override = clay
        plain_world((.035, .037, .042), (.16, .17, .19))
        xs = [-2.55, -.95, .65, 2.55]
        for j, (rot, nm) in enumerate(((0, '正面'), (math.pi / 2, '侧面'), (math.radians(38), '四分之三'))):
            z = (2 - j) * 2.3
            for i, k in enumerate(order):
                put(M[k], xs[i], 0, z, rot)
            t = text(nm, -3.75, 0, z + .9, .16, align='LEFT')
        for i, k in enumerate(order):
            text(NAMES[k], xs[i], 0, -.3, .13)
            text(f'{n[k]} 个三角形', xs[i], 0, -.5, .1, col=(.55, .55, .55))
        text('C-239 返工 v1 · 灰模 · 主页档案的精细版（Blender）', -3.75, 0, 6.75, .15, align='LEFT')
        for o in S.collection.objects:
            if o.type == 'FONT':
                o.visible_shadow = False
        cam((0, -30, 3.2), (0, 0, 3.2), ortho=8.0)
        lamp('SUN', (1, .97, .92), 3.2, (-12, -20, 22), (0, 0, 3), 4)
        lamp('SUN', (.6, .7, 1), .9, (16, 6, 8), (0, 0, 3), 8)
        S.view_settings.exposure = 0
        render(WIDE, round(WIDE * 7.9 / 8.0), SHOT)
        final(SHOT, OUT)
        bl = os.path.join(HERE, 'horde-v1.blend')
        if len(ARG) > 4 and ARG[4] == 'blend':
            S.view_layers[0].material_override = None
            bpy.ops.wm.save_as_mainfile(filepath=bl, copy=True, compress=True)
    else:
        ink = flat('black', (0, 0, 0), emit=True)
        S.view_layers[0].material_override = ink
        plain_world((.815, .79, .745))
        x = -6.2
        for rot in (math.pi / 2, 0):
            for k in order:
                put(M[k], x, 0, 0, rot)
                x += (1.95 if rot else 1.2) if k == 'fat' else 1.75 if (k == 'runner' or rot) else 1.4
            x += .2
        text('精细版（Blender，C-239 返工 v1）· 侧面四只、正面四只：瘦高（少一截前臂）、宽肩厚背、胖、奔袭者', -6.9, 0, 2.02, .1, col=(.12, .12, .12), align='LEFT')
        S.view_settings.exposure = 0
        cam((0, -30, .98), (0, 0, .98), ortho=14.0)
        render(WIDE, round(WIDE * 2.42 / 14.0), SHOT)
        final(SHOT, OUT)

elif MODE in ('cmp', 'cmpsil'):                                                            # 奔袭者新旧并排：灰模三个角度，或者纯黑侧面剪影
    clear()
    gpu()
    new, old = figure('runner', FIG['runner']), old_runner()
    n = {'new': tris(new), 'old': tris(old)}
    print('TRIS ' + json.dumps(n))
    print('MEAS ' + json.dumps(MEAS))
    if MODE == 'cmp':
        S.view_layers[0].material_override = flat('clay', (.42, .42, .42))
        plain_world((.035, .037, .042), (.16, .17, .19))
        for j, (rot, nm) in enumerate(((0, '正面'), (math.pi / 2, '侧面'), (math.radians(38), '四分之三'))):
            z = (2 - j) * 1.95
            put(old, -1.35, 0, z, rot)
            put(new, 1.45, 0, z, rot)
            text(nm, -3.1, 0, z + .8, .13, align='LEFT')
        text('上一版（C-236 v1）  %d 个三角形' % n['old'], -1.35, 0, -.28, .11)
        text('这一版（C-239）  %d 个三角形' % n['new'], 1.45, 0, -.28, .11)
        text('C-239 奔袭者返工 · 灰模 · 新旧并排', -3.1, 0, 5.75, .14, align='LEFT')
        for o in S.collection.objects:
            if o.type == 'FONT':
                o.visible_shadow = False
        cam((0, -30, 2.75), (0, 0, 2.75), ortho=6.5)
        lamp('SUN', (1, .97, .92), 3.2, (-12, -20, 22), (0, 0, 3), 4)
        lamp('SUN', (.6, .7, 1), .9, (16, 6, 8), (0, 0, 3), 8)
        S.view_settings.exposure = 0
        render(WIDE, round(WIDE * 6.7 / 6.5), SHOT)
    else:
        S.view_layers[0].material_override = flat('black', (0, 0, 0), emit=True)
        plain_world((.815, .79, .745))
        put(old, -1.45, 0, 0, math.pi / 2)
        put(new, 1.35, 0, 0, math.pi / 2)
        text('上一版（C-236 v1）', -1.45, 0, 1.72, .1, col=(.12, .12, .12))
        text('这一版（C-239）', 1.35, 0, 1.72, .1, col=(.12, .12, .12))
        text('奔袭者 · 纯黑侧面剪影 · 同一比例尺', -2.9, 0, 1.95, .1, col=(.12, .12, .12), align='LEFT')
        S.view_settings.exposure = 0
        cam((0, -30, .98), (0, 0, .98), ortho=6.0)
        render(WIDE, round(WIDE * 2.3 / 6.0), SHOT)
    final(SHOT, OUT)

elif MODE in ('dusk3', 'dusk1'):
    clear()
    gpu()
    M = build_all()
    az = math.radians(-40 if MODE == 'dusk3' else -66)                                       # 合影：约 40 度的四分之三侧面；单只：接近正侧面，看那个长楔形
    side0, back0 = Vector((math.cos(az), math.sin(az), 0)), Vector((-math.sin(az), math.cos(az), 0))
    if MODE == 'dusk3':                                                                      # 三只转录体前后错开，不按高矮排队（排成一行像「进化图」）；奔袭者从镜头这一侧抢到最前面
        for k, a, b_, rot in (('fat', -1.8, .9, -8), ('thin', -.8, -.15, 5), ('broad', .2, .8, -14), ('runner', 1.5, -1.0, -4)):
            q = side0 * a + back0 * b_
            put(M[k], q.x, q.y, 0, math.radians(rot))
        tgt, wide, lens = Vector((0, 0, .9)), 5.5, 85
    else:
        put(M['runner'], 0, 0, 0, 0)
        tgt, wide, lens = Vector((0, -.05, .78)), 3.0, 85
    dist = wide / 2 / (18 / lens)
    c = tgt + Vector((math.sin(az), -math.cos(az), 0)) * dist
    c.z = .72                                                                                # 镜头压低：人比地平线高出一大截
    cam(c, tgt, lens=lens)
    back = Vector((-math.sin(az), math.cos(az), 0))                                         # 背离镜头的方向
    side = Vector((math.cos(az), math.sin(az), 0))
    # 地：浅色路面，衬出近黑的身子（ART 第 9 节）；一条白线；远处一排失守区的楼，只是剪影
    g = bpy.data.meshes.new('ground')
    g.from_pydata([(-900, -900, 0), (900, -900, 0), (900, 900, 0), (-900, 900, 0)], [], [(0, 1, 2, 3)])
    go = bpy.data.objects.new('ground', g)
    road = flat('road', (.2, .2, .205), rough=1.)
    next(n for n in road.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Specular IOR Level'].default_value = 0.   # 哑光，不反光（C-239）
    g.materials.append(road)
    S.collection.objects.link(go)
    paint, ruin, ruin2 = flat('paint', (.5, .49, .46), rough=.8), flat('ruin', (.062, .066, .088), emit=True), flat('ruin2', (.034, .038, .054), emit=True)      # 远楼罩在暮色里，比近处的身子浅一档：身子压在它前面不会糊成一片
    o0 = Vector((tgt.x, tgt.y, 0))
    for i in range(-3, 6):
        a0 = o0 + back * 2.6 + side * (i * 4.2 - 1.5)
        q = [a0 - side * 1.3 - back * .07, a0 + side * 1.3 - back * .07, a0 + side * 1.3 + back * .07, a0 - side * 1.3 + back * .07]
        m = bpy.data.meshes.new('line')
        m.from_pydata([(v.x, v.y, .004) for v in q], [], [(0, 1, 2, 3)])
        m.materials.append(paint)
        S.collection.objects.link(bpy.data.objects.new('line', m))
    # C-239：远处不再是方盒楼。失守区的剪影：打穿了的墙（一格一格的窗洞、塌成斜口的顶）、歪了的路灯杆。都是立着的平片，只发一点暗光，不求精细
    def cutout(base, quads, m_):
        vs, fs = [], []
        for q in quads:
            n_ = len(vs)
            for x, h in q:
                p_ = base + side * x
                vs.append((p_.x, p_.y, h))
            fs.append((n_, n_ + 1, n_ + 2, n_ + 3))
        me_ = bpy.data.meshes.new('ruin')
        me_.from_pydata(vs, [], fs)
        me_.materials.append(m_)
        S.collection.objects.link(bpy.data.objects.new('ruin', me_))

    def wall(i, x, d_, wd, ht, m_):
        qs, cx, hprev, j = [], -wd / 2, 3 * max(1, round(ht * (.5 + .5 * hh(i, 1)) / 3)), 0
        while cx < wd / 2:
            cw = 1.2 + 1.2 * hh(i, j, 2)
            r_ = hh(i, j, 3)
            if r_ < .1:                                                                      # 打穿的一段：从上一段的顶斜着塌到地
                h1 = .3 + .6 * hh(i, j, 5)
            elif r_ < .42 or hprev < 1.:                                                     # 断口：顶换一层，斜着接
                h1 = max(1.4, min(ht, hprev + 3 * (1 if hh(i, j, 4) < .4 or hprev < 1. else -1) * (2 if hh(i, j, 6) < .25 else 1)))
            else:                                                                            # 平顶，只差一点
                h1 = hprev + (hh(i, j, 4) - .5) * .5
            if j % 2 or min(hprev, h1) < 5.6:                                                # 墙垛，或者矮得开不了窗的一段
                qs.append(((cx, 0), (cx + cw, 0), (cx + cw, h1), (cx, hprev)))
            else:                                                                            # 开窗的一段：底层是实墙（贴着地平线的亮缝里不能出现亮方格，会像亮着灯的窗），二层往上才有窗洞
                top_, k_, y0 = min(hprev, h1), 1, 0
                qs.append(((cx, 0), (cx + .32, 0), (cx + .32, top_), (cx, top_)))                # 窗洞两边各留一条墙：单独剩下的一格是「日」字，不是悬空的横条
                qs.append(((cx + cw - .32, 0), (cx + cw, 0), (cx + cw, top_), (cx + cw - .32, top_)))
                while k_ * 3 + 2.6 < top_:
                    qs.append(((cx, y0), (cx + cw, y0), (cx + cw, k_ * 3 + 1.), (cx, k_ * 3 + 1.)))
                    y0, k_ = k_ * 3 + 2.3, k_ + 1
                qs.append(((cx, y0), (cx + cw, y0), (cx + cw, h1), (cx, hprev)))
            cx, hprev, j = cx + cw, h1, j + 1
        cutout(o0 + back * d_ + side * x, qs, m_)

    def pole(x, d_, ht, tilt_, arm, m_):
        tx = ht * math.tan(tilt_)
        ax, az_ = math.cos(tilt_ + .25) * arm, -math.sin(tilt_ + .25) * arm * (1 if arm > 0 else -1)
        cutout(o0 + back * d_ + side * x, [((-.09, 0), (.09, 0), (tx + .06, ht), (tx - .06, ht)), ((tx, ht - .12), (tx, ht + .04), (tx + ax, ht + az_ + .04), (tx + ax, ht + az_ - .1)),
                                           ((tx + ax * .82, ht + az_ * .82 - .22), (tx + ax * .82, ht + az_ * .82), (tx + ax * 1.08, ht + az_ * 1.08), (tx + ax * 1.08, ht + az_ * 1.08 - .22))], m_)

    kk = 5.5 / 3.                                                                            # 单只和合影用同一套远近：远景占画面的比例一样
    for i in range(9):                                                                       # 远的一排：高一些，罩在暮色里更浅
        wall(i, (i - 4) * 13 * kk + 6 * hh(i, 7) * kk, (75 + 30 * hh(i, 8)) * kk, 9 + 8 * hh(i, 9), 6 + 9 * hh(i, 10) ** 1.5, ruin)
    for i, (x, wd, ht) in enumerate(((-11, 7, 4.2), (-4.2, 4, 2.2), (7.5, 8, 5.), (14, 5, 2.6))):                       # 近的一排：矮断墙，深一档；人身后那一段留空
        wall(20 + i, x * kk, (30 + 6 * hh(i, 11)) * kk, wd, ht, ruin2)
    for x, d_, ht, tl_, arm in ((-7.6, 30, 8.5, .2, 1.7), (4.6, 34, 8., -.11, -1.6), (11.5, 44, 8.5, .06, 1.6), (-14, 52, 8.5, -.3, -1.6)):
        pole(x * kk, d_ * kk, ht, tl_, arm, ruin2)
    figs = bpy.data.collections.new('figs')
    for o in S.collection.objects:
        if o.name in FIG:
            figs.objects.link(o)
    def rim(col, power, th, el, soft):
        """边光只照身子，不照地（地由下面那盏低太阳和天来照），所以边可以给足，地不会过亮。"""
        d = (back * math.cos(math.radians(th)) + side * math.sin(math.radians(th))) * math.cos(math.radians(el)) + U * math.sin(math.radians(el))
        lamp('SUN', col, power, tgt + d * 40, tgt, soft)
        S.collection.objects[-1].light_linking.receiver_collection = figs
    one = MODE == 'dusk1'                                                                    # 单只是侧着拍的，边光要再往侧面挪一点才勾得到背和腿
    rim((1., .62, .33), 30 if one else 21, 66 if one else 50, 24, 1.5)                                                     # 侧后方的琥珀边
    rim((.5, .68, 1.), 7 if one else 10, -80 if one else -60, 40, 4)                                                       # 另一侧偏高的冷边
    low = (back * math.cos(.5) + side * math.sin(.5)).normalized()
    lamp('SUN', (1., .66, .4), 2.6, tgt + low * 40 + U * 5.5, tgt, 1.2)                      # 贴着地平线的低太阳：长影子朝镜头拖过来
    dusk_world(low)
    S.view_settings.exposure = .25
    render(WIDE, round(WIDE * 9 / 16), SHOT)
    final(SHOT, OUT)

elif MODE == 'join-sil':                                                                    # 上：精细版剪影；下：游戏低面数版的剪影（从现有验收图里裁）
    top = load(ARG[4])
    parts = [top]
    for p, y0, y1 in zip(ARG[5::3], ARG[6::3], ARG[7::3]):
        g = load(p)[int(y0):int(y1)]
        parts.append(np.full((10, top.shape[1], 3), .25, np.float32))
        parts.append(fit(g, w=top.shape[1]))
    save(np.concatenate(parts, 0), OUT)

elif MODE == 'join-tank':                                                                   # 左：这次的黄昏图；右：精细坦克 v5 的黄昏图（compare 图右列第一格）
    a, t = load(ARG[4]), load(ARG[5])
    x0, y0, x1, y1 = [int(v) for v in ARG[6:10]]
    t = t[y0:y1, x0:x1]
    h = round(WIDE / 2 * 9 / 16)
    a, t = fit(a, h=h), fit(t, h=h)
    save(np.concatenate([a, np.full((h, 8, 3), .25, np.float32), t], 1), OUT)
