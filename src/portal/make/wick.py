# 灯芯小队 · 主页精细版（规格单 docs/design/ninth-day/specs/human-units/soldiers-v1.md 第 4.3、9 节，S6，C-237；C-240 加比例开关，上一版存在 wick_v1.py）：亚洲型四人加无人机。
# 小样阶段：造型到位的灰模和一张上色图，没接主页。和游戏里的 src/art/make/wick-troop.js 是同一支队伍：四个大件（圆弹鼓、斜背长筒、头上一块板、比肩宽的浅色箱）位置和朝向照它。
# 比例有两套，任务文件后面加 --ratio spec（默认，照规格单第 32 行和游戏版：盔占 1/6、肩高 72%、胯 47.5%、衣摆以下 44%、枪 ×1.15）或 --ratio real（C-237 的真人比例）。
# 两套总高一样，只有 RATIOS 里的数不同；零件照旧写真人比例的局部坐标，躯干整个往下挪，头、盔、枪在自己的坐标里放大，所以背具、护具、手自己跟着走。选哪套由用户定。
# 坐标同 kit.py（米；y 上、z 朝前）。人脸朝 +z 时 +x 是他的左手边。机枪和游戏一样在 +x 那一侧。
# 人是「先摆骨头再长肉」：髋、膝、踝、肩、肘、腕由 ik() 算出来，衣服是一圈圈多边形沿骨头放样（limb、loft），所以改姿势只改 POSE 里的数，不用重捏。
# 两种用法：stage.py 当普通模型用（build(k)；WICK=tank 时把铁砧也摆进来）；或直接 blender -P wick.py -- 任务.json 出灰模和剪影的格子。
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit as K                                                                             # noqa: E402

META = {'scale': 1.0, 'like': 'unit.wick.cn'}
S = (-1, 1)
V = Vector
TAU = math.tau
# 名字: (颜色表里的名字, 取不到时的色值, 粗糙, 金属, 类别)。cloth 不磨亮棱边，plate 和 metal 磨亮一道很窄的线
SKIN = {
    'w.cloth': ('uniformOlive', '#52543b', .95, 0, 'plain'), 'w.dark': ('uniformOliveDark', '#363829', .95, 0, 'plain'), 'w.helm': ('helmetOlive', '#7b7e60', .85, 0, 'paint'),
    'w.plate': ('gunmetal', '#3a3f41', .7, 0, 'paint'), 'w.gun': ('gunmetal', '#2b3033', .5, .35, 'metal'), 'w.boot': ('hullDeep', '#262b28', .85, 0, 'plain'),
    'w.white': ('infMedicHelm', '#a19d8f', .85, 0, 'paint'), 'w.face': (None, '#a88468', .8, 0, 'plain'), 'w.hole': ('pitch', '#0d0f10', .9, 0, 'plain'),
    'w.brass': (None, '#4f4029', .62, .3, 'plain'), 'w.lens': ('glassDark', '#11181c', .1, 0, 'plain'),
}

# down 躯干（连骨盆、背具）往下挪多少；hip 髋关节在骨盆坐标里的高度；thigh、shin 两节腿骨；hem 衣摆底边；
# top 盔顶；helm 盔的宽、高、长放大几倍；face 脸放大几倍、eye 眼睛放到多高（贴着盔檐下面）；gun 枪放大几倍；back 头大了以后，挨着后脑的背具往后让多少
RATIOS = {
    'real': {'down': 0, 'hip': .93, 'thigh': .42, 'shin': .418, 'hem': .80, 'top': 1.86, 'helm': (1, 1, 1), 'face': 1, 'eye': 1.68, 'gun': 1, 'back': 0},
    'spec': {'down': -.09, 'hip': .973, 'thigh': .418, 'shin': .372, 'hem': .90, 'top': 1.95, 'helm': (1.39, 1.48, 1.3), 'face': 1.35, 'eye': 1.69, 'gun': 1.15, 'back': .06},
}
RATIO = sys.argv[sys.argv.index('--ratio') + 1] if '--ratio' in sys.argv else 'spec'
RT = RATIOS[RATIO]
MISS = []                                                                                   # ik 够不着时差多少米：手脚和胳膊腿脱开就会记在这里


def skins(k):
    for n, (tok, hx, rough, metal, kind) in SKIN.items():
        K.MAT[n] = (hx if n == 'w.plate' or not tok else k.tokens.get(tok, hx), rough, metal, kind, 'wick.py')
        if not K.MAT[n][0].startswith('#'):
            K.MAT[n] = (hx, *K.MAT[n][1:])
        k.mats[n] = K.make_material(n, K.MAT[n][0], k.flat, {**k.fine, 'edge': .003})


# ---------- 通用小工具（报告里列了哪些值得挪进 kit.py） ----------
def oval(w, f, b, n=8, e=2.7):
    """一圈：左右半宽 w，前 f，后 b；e 越大越方。前后左右各有一个平面。"""
    out = []
    for i in range(n):
        a = (i + .5) / n * TAU
        c, s = math.cos(a), math.sin(a)
        out.append((w * math.copysign(abs(c) ** (2 / e), c), (f if s > 0 else b) * math.copysign(abs(s) ** (2 / e), s)))
    return out


def loft(k, rings, mat, name='loft', cap=(True, True), bevel=0, smooth=None):
    bm = bmesh.new()
    vs = [[bm.verts.new(p) for p in r] for r in rings]
    n = len(vs[0])
    for a, b in zip(vs, vs[1:]):
        for i in range(n):
            bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    if cap[0]:
        bm.faces.new(vs[0])
    if cap[1]:
        bm.faces.new(vs[-1])
    return k._obj(name, bm, mat, bevel, smooth=smooth)


def ik(a, c, l1, l2, pole):
    """两节骨头：a 到 c，中间那一节（肘、膝）朝 pole 鼓。够不着就伸直。"""
    d = c - a
    L = min(d.length, (l1 + l2) * .999)
    if d.length - L > .002:
        MISS.append(round(d.length - L, 3))
    d.normalize()
    x = (l1 * l1 - l2 * l2 + L * L) / (2 * L)
    p = pole - d * pole.dot(d)
    return a + d * x + p.normalized() * math.sqrt(max(0, l1 * l1 - x * x)), a + d * L


def frame(at, z, up):
    """位置加朝向：z 指向哪，up 大致朝上。"""
    z = V(z).normalized()
    y = (V(up) - z * V(up).dot(z)).normalized()
    x = y.cross(z)
    return Matrix.Translation(at) @ Matrix((x, y, z)).transposed().to_4x4()


class Limb:
    """一条两节的肢体 a→b→c。u：0 到 1 是上一节，1 到 2 是下一节。前面（f）是肘、膝鼓出去的那一侧。"""
    def __init__(self, a, b, c, pole, soft=.09):
        self.p, self.soft = (a, b, c), soft
        self.d1, self.d2 = (b - a), (c - b)
        self.l1, self.l2 = self.d1.length, self.d2.length
        h = self.d1.cross(self.d2)
        self.hinge = h.normalized() if h.length > 1e-3 * self.l1 else self.d1.cross(pole).normalized()
        if (self.hinge.cross(self.d1)).dot(pole) < 0:
            self.hinge = -self.hinge

    def at(self, u):
        a, b, c = self.p
        pos = a + self.d1 * u if u <= 1 else b + self.d2 * (u - 1)
        s = (u - 1) * (self.l1 if u < 1 else self.l2)
        t = max(0, min(1, .5 + s / self.soft / 2))
        T = self.d1.normalized().lerp(self.d2.normalized(), t).normalized()
        F = self.hinge.cross(T).normalized()
        return pos, T, F, self.hinge

    def ring(self, u, w, f, b, n=8, e=2.6, jit=0, rnd=None):
        p, T, F, X = self.at(u)
        q = lambda: 1 + (rnd.uniform(-jit, jit) if rnd else 0)
        return [p + X * x * m + F * z * m for x, z in oval(w, f, b, n, e) for m in (q(),)]

    def mat4(self, u):
        """局部坐标：x 外侧轴、y 往上（逆着骨头）、z 朝前（肘、膝那一侧）。"""
        p, T, F, X = self.at(u)
        return frame(p, F, -T)


class Man:
    """一个人。M 是当前坐标系；所有小件写在局部坐标里。"""
    def __init__(self, k, name, pos, yaw, pose, seed):
        self.k, self.name, self.pose, self.rnd = k, name, pose, random.Random(seed)
        self.G = Matrix.Translation(pos) @ Matrix.Rotation(yaw, 4, 'Y')
        self.B = self.G @ Matrix.Translation((0, RT['down'], 0))                             # 和 G 同朝向，跟着躯干的高度走；脚用 G，身上的东西用 B
        k.part(name, pos)
        px, py, pz = pose.get('pelvis', (0, 0, 0))
        self.P = self.B @ Matrix.Translation((px, .95 + py, pz)) @ Matrix.Rotation(pose.get('hipyaw', 0), 4, 'Y') @ Matrix.Rotation(pose.get('hiproll', 0), 4, 'Z') @ Matrix.Translation((0, -.95, 0))
        tp, ty, tr = pose.get('torso', (0, 0, 0))
        self.T = self.P @ Matrix.Translation((0, 1.02, 0)) @ Matrix.Rotation(ty, 4, 'Y') @ Matrix.Rotation(tp, 4, 'X') @ Matrix.Rotation(tr, 4, 'Z') @ Matrix.Translation((0, -1.02, 0))
        hp, hy, hr = pose.get('head', (0, 0, 0))
        self.H = self.T @ Matrix.Translation((0, 1.52, -.01)) @ Matrix.Rotation(hy, 4, 'Y') @ Matrix.Rotation(hp, 4, 'X') @ Matrix.Rotation(hr, 4, 'Z') @ Matrix.Translation((0, -1.54, .01))
        (a, b, c), f = RT['helm'], RT['face']
        self.HH = self.H @ Matrix.Translation((0, RT['top'], 0)) @ Matrix.Diagonal((a, b, c, 1)) @ Matrix.Translation((0, -1.86, 0))
        self.HF = self.H @ Matrix.Translation((0, RT['eye'], 0)) @ Matrix.Scale(f, 4) @ Matrix.Translation((0, -1.68, 0))
        self.wide = pose.get('wide', 1)

    # 局部坐标里的零件
    def wedge(self, M, pts, mat, bevel=.01, name='wedge'):
        return self.k.wedge([M @ V(p) for p in pts], mat, bevel, name)

    def box(self, M, c, size, mat, bevel=.012, top=1.0, name='box'):
        """top：上面那一圈缩到几成（做成上窄下宽）。"""
        x, y, z = (s / 2 for s in size)
        return self.wedge(M, [(c[0] + i * x * (top if j > 0 else 1), c[1] + j * y, c[2] + q * z * (top if j > 0 else 1)) for i in S for j in S for q in S], mat, bevel, name)

    def prism(self, M, pts, drop, mat, bevel=.01, name='prism'):
        return self.k.prism([M @ V(p) for p in pts], M.to_3x3() @ V(drop), mat, bevel, name)

    def side(self, M, prof, x, mat, bevel=.01, name='side'):
        """侧面轮廓 [(z, y)…] 拉成左右各 x 厚的板。x 可以是 (x0, x1)。"""
        a, b = x if isinstance(x, tuple) else (-x, x)
        return self.prism(M, [(a, y, z) for z, y in prof], (b - a, 0, 0), mat, bevel, name)

    def lathe(self, M, at, ax, prof, mat, n=12, smooth=0, **o):
        s = M.to_3x3().col[2].length                                                        # 坐标系放大了（枪 ×1.15），半径和长度跟着放大
        return self.k.lathe(M @ V(at), M.to_3x3() @ V(ax), [(a * s, b * s) for a, b in prof], mat, n, smooth=smooth, **o)

    def rings(self, M, rows, mat, n=12, e=2.5, jit=0, **o):
        """一摞水平的圈：[(y, 半宽, 前, 后[, 往前挪])…]"""
        out = []
        for y, w, f, b, *dz in rows:
            r = []
            for x, z in oval(w * o.get('wide', 1), f, b, n, e):
                m = 1 + self.rnd.uniform(-jit, jit)
                r.append(M @ V((x * m, y + self.rnd.uniform(-jit, jit) * .15, z * m + (dz[0] if dz else 0))))
            out.append(r)
        return loft(self.k, out, mat, o.get('name', 'body'), o.get('cap', (True, True)))

    def strap(self, M, pts, core, w, t, mat, name='strap'):
        """一条带子：pts 是走的路，core 是它绕着的那根轴上的点（决定哪一面朝外），宽 w 厚 t。"""
        p = [M @ V(q) for q in pts]
        c = M @ V(core)
        rs = []
        for i, q in enumerate(p):
            T = (p[min(i + 1, len(p) - 1)] - p[max(i - 1, 0)]).normalized()
            N = (q - c) - T * (q - c).dot(T)
            N.normalize()
            X = T.cross(N)
            rs.append([q + X * w / 2, q + X * w / 2 + N * t, q - X * w / 2 + N * t, q - X * w / 2])
        return loft(self.k, rs, mat, name)

    # ---------- 手 ----------
    def hand(self, c, A, O, B, r=.016, thumb=1):
        """B：从指根指向手腕。手指从手背（O）往 -B 那边绕。返回手腕。"""
        k, mat = self.k, 'w.boot'
        A = V(A).normalized()
        O = (V(O) - A * V(O).dot(A)).normalized()
        B = (V(B) - A * V(B).dot(A) - O * V(B).dot(O)).normalized()
        q = lambda ph, rr: c + (O * math.cos(ph) - B * math.sin(ph)) * rr
        def curl(a0, a1, r0, r1, off, w, steps=5):
            ph = [a0 + (a1 - a0) * i / steps for i in range(steps + 1)]
            pts = [q(p, r1) for p in ph] + [q(p, r0) for p in ph[::-1]]
            k.prism([p + A * (off - w / 2) for p in pts], A * w, mat, .009, 'finger')
        for i in range(4):
            off = (.033 - i * .0215)
            curl(.5, 3.7 - i * .12, r, r + .0195 - i * .0008, off, .0195)
        curl(-.55, -2.9, r + .001, r + .021, .036 * thumb + .012, .021, 4)
        wr = c + O * (r + .012) + B * .088
        up = [c + O * (r + o) - B * b + A * a for o, b, a in ((-.002, .012, .045), (-.002, .012, -.043), (.022, .008, .042), (.022, .008, -.04), (.026, -.03, .04), (.026, -.03, -.036), (-.006, -.04, .046), (-.006, -.04, -.034))]
        k.wedge(up + [wr + O * o + A * a for o in (-.02, .018) for a in (-.026, .026)], mat, .012, 'palm')
        k.wedge([c + O * (r + o) - B * b + A * a for o in (.02, .031) for b, a in ((.004, .036), (.004, -.034), (-.036, .03), (-.036, -.028))], 'w.plate', .008, 'knuckle')      # 手背一块护板
        return wr

    # ---------- 四肢 ----------
    def arm(self, s, wrist, pole, cuff=True, guard=True):
        """s：+1 是他的左手。wrist 世界坐标。"""
        k, w = self.k, self.wide
        a = self.T @ V((s * .183 * w, 1.424, -.004))
        pole = self.T.to_3x3() @ V(pole)
        b, c = ik(a, V(wrist), .285, .262, pole)
        L = Limb(a, b, c, pole)
        g, j = 1 + (w - 1) * .6, .035
        R = lambda u, x, f, q=None: L.ring(u, x * g, f * g, (q or f) * g, 8, 2.5, j, self.rnd)
        loft(k, [R(-.17, .026, .028), R(-.12, .055, .056), R(0, .073, .073), R(.18, .074, .075), R(.42, .066, .068), R(.5, .07, .071), R(.6, .062, .063), R(.8, .063, .06), R(.9, .057, .062, .056), R(1.0, .058, .064, .05), R(1.1, .061, .058, .058), R(1.28, .058, .054), R(1.42, .061, .056), R(1.62, .05, .047), R(1.78, .046, .044), R(1.86, .049, .047), R(1.95, .038, .036)], 'w.cloth', 'sleeve')
        loft(k, [L.ring(u, r, r, r, 8, 2.4) for u, r in ((1.83, .043), (1.85, .046), (2.02, .037), (2.04, .034))], 'w.boot', 'cuff')
        # 肩头一块护板：有厚度，盖住肩头外侧；只有这一层，不叠甲
        M = L.mat4(.12)
        o = self.T.to_3x3() @ V((s, 0, 0))
        M = frame(L.at(.1)[0], o - L.at(.1)[1] * o.dot(L.at(.1)[1]), -L.at(.1)[1])
        prof = [(-.062, .058), (.062, .058), (.07, .0), (.05, -.085), (-.05, -.085), (-.07, .0)]
        self.wedge(M, [(x * 1.02, y, .068 * g - abs(x) * .42) for x, y in prof] + [(x * 1.02, y, .088 * g - abs(x) * .36) for x, y in prof] + [(x * .8, .04, .092 * g) for x in (-.04, .04)] + [(x * .8, -.06, .09 * g) for x in (-.04, .04)] + [(x, .088, .03) for x in (-.04, .04)] + [(x, .074, .02) for x in (-.04, .04)], 'w.plate', .012, 'shoulder')
        # 肘垫
        M = L.mat4(1.0)
        self.wedge(M, [(x, y, z) for x, y, z in ((-.034, .036, .035), (.034, .036, .035), (-.04, 0, .045), (.04, 0, .045), (-.032, -.036, .035), (.032, -.036, .035), (-.022, .02, .072), (.022, .02, .072), (-.022, -.02, .072), (.022, -.02, .072))], 'w.plate', .008, 'elbow')
        return L

    def leg(self, s, foot, toe, pole=(0, 0, 1), heel=0):
        """foot：脚踝在地上的位置 (x, z)；toe：脚尖外撇多少弧度；heel：脚跟抬起。"""
        k, w = self.k, 1 + (self.wide - 1) * .5
        a = self.P @ V((s * .098 * w, RT['hip'], 0))
        an = self.G @ V((foot[0], .105 + heel, foot[1]))
        fwd = self.G.to_3x3() @ V((math.sin(toe), 0, math.cos(toe)))
        b, c = ik(a, an, RT['thigh'], RT['shin'], fwd + self.G.to_3x3() @ V((s * .12, 0, 0)))
        L = Limb(a, b, c, fwd, .12)
        j = .03
        R = lambda u, x, f, q: L.ring(u, x * w, f * w, q * w, 8, 2.5, j, self.rnd)
        loft(k, [R(-.05, .098, .1, .115), R(.15, .1, .102, .112), R(.4, .092, .1, .098), R(.52, .094, .1, .1), R(.62, .086, .09, .088), R(.84, .078, .08, .076), R(.93, .08, .078, .074), R(1.02, .074, .078, .062), R(1.1, .077, .07, .078), R(1.24, .076, .066, .09), R(1.38, .075, .064, .088), R(1.5, .078, .072, .086), R(1.57, .082, .078, .088), R(1.63, .07, .066, .074), R(1.66, .055, .055, .06)], 'w.cloth', 'trouser')
        loft(k, [L.ring(u, x, f, q, 8, 2.4) for u, x, f, q in ((1.58, .062, .062, .07), (1.6, .069, .068, .077), (1.68, .068, .066, .075), (1.8, .062, .064, .067), (1.95, .06, .068, .064), (2.08, .054, .064, .058))], 'w.boot', 'boot.shaft')
        for u in (1.68, 1.8):
            loft(k, [L.ring(u + d, x, x, x * 1.06, 8, 2.4) for d, x in ((-.018, .064), (-.016, .073 if u < 1.7 else .068), (.016, .073 if u < 1.7 else .068), (.018, .062))], 'w.dark', 'boot.strap')
        # 脚：底是一块厚胶底，鞋面三段，前头一块护头
        F = Matrix.Translation(self.G @ V((foot[0], heel, foot[1]))) @ frame((0, 0, 0), fwd, (0, 1, 0)).to_3x3().to_4x4()
        if heel:
            F = F @ Matrix.Rotation(min(.9, heel * 5), 4, 'X')
        sole = [(-.038, -.085), (.038, -.085), (.045, -.03), (.043, .06), (.054, .125), (.045, .19), (.018, .212), (-.02, .212), (-.045, .19), (-.052, .125), (-.043, .06), (-.045, -.03)]
        self.prism(F, [(x, 0, z) for x, z in sole], (0, .028, 0), 'w.hole', .01, 'sole')
        rg = lambda z, hw, y, t: [F @ V(p) for p in ((-hw, .026, z), (hw, .026, z), (hw * 1.0, y * .55, z), (hw * t, y, z), (-hw * t, y, z), (-hw * 1.0, y * .55, z))]
        loft(k, [rg(-.082, .032, .1, .7), rg(-.055, .042, .15, .75), rg(.03, .044, .15, .72), rg(.075, .044, .112, .66), rg(.125, .05, .086, .62), rg(.18, .044, .072, .6), rg(.205, .024, .052, .6)], 'w.boot', 'boot')
        # 护膝：外面一块带折面的厚板，上下两条带子
        M = L.mat4(1.0)
        out = [(-.042, .078), (.042, .078), (.056, .02), (.048, -.06), (.026, -.095), (-.026, -.095), (-.048, -.06), (-.056, .02)]
        self.wedge(M, [(x * w, y, .066 * w - abs(x) * .5 - (.012 if y < -.06 else 0)) for x, y in out] + [(x * w, y, .09 * w - abs(x) * .5 - (.012 if y < -.06 else 0)) for x, y in out] + [(x * w, y, .103 * w) for x in (-.022, .022) for y in (.05, -.03)], 'w.plate', .016, 'knee')
        for u in (.88, 1.17):
            loft(k, [L.ring(u + d, x * w, x * w, (x + .004) * w, 8, 2.5) for d, x in ((-.03, .078), (-.028, .086), (.028, .084), (.03, .076))], 'w.dark', 'knee.strap')
        # 大腿外侧的裤袋
        M = L.mat4(.5)
        o = self.P.to_3x3() @ V((s, 0, 0))
        p, T, *_ = L.at(.5)
        M = frame(p, o - T * o.dot(T), -T)
        self.wedge(M, [(x, y, z) for x in (-.062, .062) for y, z in ((.08, .085 * w), (.075, .112 * w), (-.075, .085 * w), (-.07, .122 * w))], 'w.cloth', .014, 'pocket')
        self.wedge(M, [(x, y, z) for x in (-.066, .066) for y, z in ((.09, .085 * w), (.088, .116 * w), (.035, .112 * w), (.035, .126 * w))], 'w.cloth', .01, 'flap')
        return L

    # ---------- 躯干和头 ----------
    def torso(self):
        k, T, P, w = self.k, self.T, self.P, self.wide
        h = lambda y: .97 - (.97 - y) * (.97 - RT['hem']) / .17
        self.rings(P, [(h(.80), .15, .1, .115), (h(.84), .18, .125, .14), (h(.9), .182, .128, .14), (.97, .17, .12, .125), (1.02, .158, .112, .11)], 'w.cloth', 12, 2.6, .018, wide=w, name='skirt')
        self.rings(T, [(1.0, .155, .108, .105), (1.12, .165, .115, .112), (1.26, .185, .128, .125), (1.37, .192, .122, .13), (1.43, .172, .1, .115), (1.475, .105, .068, .09), (1.51, .07, .058, .07)], 'w.cloth', 12, 2.6, .015, wide=w, name='jacket')
        # 防弹背心：深一档的布，比上衣鼓出一圈；领口斜着收
        self.rings(T, [(1.045, .165, .12, .118), (1.05, .176, .132, .128), (1.2, .188, .146, .14), (1.33, .186, .15, .146), (1.395, .155, .14, .138), (1.4, .14, .125, .125)], 'w.dark', 12, 3.0, 0, wide=w, name='vest')
        for s in S:
            self.strap(T, [(s * .08, 1.36, .137), (s * .086, 1.425, .122), (s * .09, 1.482, .055), (s * .09, 1.492, -.01), (s * .09, 1.462, -.085), (s * .085, 1.38, -.138)], (s * .085, 1.36, 0), .044, .018, 'w.dark', 'yoke')
        # 胸前一块厚板：看得见板边，中间一道横缝
        z = lambda y: .158 + .02 * (1.3 - y) / .1 * .35
        pts = [(-.105 * w, 1.205), (.105 * w, 1.205), (.128 * w, 1.24), (.124 * w, 1.335), (.082 * w, 1.398), (-.082 * w, 1.398), (-.124 * w, 1.335), (-.128 * w, 1.24)]
        k.plate([T @ V((x, y, z(y) + .03)) for x, y in pts], T.to_3x3() @ V((0, 0, -.045)), 'w.plate', .016, [(T @ V((-.2, 1.318, z(1.318) + .03)), T @ V((.2, 1.318, z(1.318) + .03)))], .007, 'w.hole', .012, 'chest')
        # 弹匣袋三只、腰带、两侧的包
        for i in (-1, 0, 1):
            M = T @ Matrix.Translation((i * .088 * w, 1.12, .142 - abs(i) * .012)) @ Matrix.Rotation(i * .28, 4, 'Y') @ Matrix.Rotation(-.04, 4, 'X')
            self.box(M, (0, 0, .024), (.074, .135, .05), 'w.dark', .014, name='pouch')
            self.wedge(M, [(x, y, q) for x in (-.039, .039) for y, q in ((.073, -.004), (.076, .046), (.022, .0), (.018, .056), (.03, .058))], 'w.dark', .008, 'pouch.flap')
        self.rings(P, [(.978, .172, .124, .124), (.98, .18, .131, .131), (1.026, .176, .127, .127), (1.028, .168, .12, .12)], 'w.boot', 12, 2.7, 0, wide=w, name='belt')
        self.box(P, (0, 1.003, .134), (.06, .052, .018), 'w.plate', .01, name='buckle')
        for s, a, h, d in ((1, .35, .13, .07), (1, -.75, .15, .085), (-1, .2, .12, .06), (-1, -.8, .13, .08)):
            M = P @ Matrix.Rotation(s * (math.pi / 2 - a), 4, 'Y') @ Matrix.Translation((0, .955, (.172 * w if abs(a) < .5 else .158)))
            self.box(M, (0, -.01, d / 2), (.095, h, d), 'w.dark', .016, .96, name='belt.pouch')
            self.box(M, (0, h / 2 - .035, d / 2 + .004), (.102, .045, d + .008), 'w.dark', .012, name='belt.flap')
        # 立领、脖套
        self.rings(T, [(1.455, .1, .082, .1), (1.505, .096, .09, .096), (1.55, .086, .086, .088), (1.552, .07, .07, .07)], 'w.cloth', 10, 2.3, .02, name='collar')

    def head(self, helm='w.helm'):
        k, H = self.k, self.HF
        self.rings(H, [(1.46, .066, .062, .07, -.005), (1.53, .061, .064, .066), (1.555, .05, .092, .062), (1.578, .056, .103, .07), (1.612, .069, .102, .085), (1.638, .073, .102, .092), (1.646, .068, .094, .088)], 'w.dark', 10, 2.3, .01, name='gaiter')      # 脖套拉到鼻尖，上面露出鼻梁、眼睛和眉骨（ART-863）
        self.rings(H, [(1.63, .068, .092, .088), (1.68, .074, .092, .096), (1.72, .076, .098, .1), (1.76, .07, .09, .09)], 'w.face', 10, 2.3, name='face')
        self.wedge(H, [(-.012, 1.64, .1), (.012, 1.64, .1), (0, 1.642, .122), (-.008, 1.695, .092), (.008, 1.695, .092), (0, 1.69, .102)], 'w.face', 0, 'nose')
        self.wedge(H, [(x, y, z) for x in (-.017, .017) for y, z in ((1.59, .1), (1.64, .1), (1.636, .118))] + [(0, 1.634, .128), (0, 1.6, .116)], 'w.dark', 0, 'gaiter.nose')
        for s in S:
            self.wedge(H, [(s * x, y, z) for x, y, z in ((.017, 1.677, .096), (.046, 1.675, .085), (.046, 1.685, .086), (.017, 1.687, .097), (.03, 1.68, .08))], 'w.hole', 0, 'eye')
            self.wedge(H, [(s * x, y, z) for x, y, z in ((.008, 1.69, .096), (.056, 1.69, .08), (.054, 1.712, .088), (.01, 1.712, .102), (.03, 1.698, .101))], 'w.face', 0, 'brow')
        # 圆盔带一圈窄檐：前高后低，两侧盖住耳朵
        H = self.HH
        def R(w, f, b, yf, ys, yb):
            out = []
            for x, z in oval(w, f, b, 12, 2.25):
                t = z / (f if z > 0 else b)
                y = ys + ((yf - ys) * max(0, (t - .15) / .85) if t > 0 else (yb - ys) * -t)
                out.append(H @ V((x, y, z)))
            return out
        loft(k, [R(.098, .112, .115, 1.73, 1.69, 1.668), R(.119, .148, .136, 1.719, 1.676, 1.652), R(.121, .15, .138, 1.73, 1.688, 1.663), R(.114, .13, .132, 1.742, 1.708, 1.686), R(.114, .128, .133, 1.775, 1.765, 1.75), R(.1, .11, .118, 1.822, 1.82, 1.812), R(.066, .072, .08, 1.852, 1.852, 1.848), R(.025, .028, .03, 1.86, 1.86, 1.859)], helm, 'helmet', (False, True), .007)
        loft(k, [R(.1, .114, .117, 1.727, 1.686, 1.664), R(.095, .108, .11, 1.77, 1.75, 1.74)], 'w.hole', 'helmet.in', (False, True))
        for s in S:                                                                         # 侧面导轨、下颌带
            self.wedge(H, [(s * x, y, z) for x in (.108, .124) for y, z in ((1.732, .045), (1.752, .045), (1.72, -.06), (1.745, -.06))], 'w.plate', .006, 'rail')
            self.strap(self.HF, [(s * .092, 1.70, .02), (s * .083, 1.63, .035), (s * .058, 1.575, .07), (0, 1.553, .085)], (0, 1.62, 0), .016, .006, 'w.boot', 'chin')
        self.box(H, (0, 1.735, -.142), (.075, .05, .03), 'w.plate', .01, name='helm.box')
        self.box(H, (.093, 1.79, .085), (.036, .034, .05), 'w.plate', .008, name='helm.lamp')
        self.box(H, (.093, 1.79, .112), (.022, .02, .008), 'amber', 0, name='helm.light')

    def lantern(self, M, c):
        """包上的一盏小提灯：琥珀。"""
        self.box(M, c, (.05, .066, .05), 'amber', 0, name='lantern')
        for y in (-.04, .042):
            self.box(M, (c[0], c[1] + y, c[2]), (.066, .018, .066), 'w.gun', .006, name='lantern.cap')
        for a in S:
            for b in S:
                self.box(M, (c[0] + a * .027, c[1], c[2] + b * .027), (.007, .08, .007), 'w.gun', 0, name='lantern.bar')

    def packstraps(self, z=-.15):
        for s in S:
            self.strap(self.T, [(s * .125, 1.43, z), (s * .128, 1.495, -.06), (s * .13, 1.505, .0), (s * .135, 1.465, .085), (s * .15, 1.37, .128), (s * .172, 1.22, .105), (s * .19, 1.13, .02), (s * .17, 1.07, -.09), (s * .14, 1.05, -.15)], (s * .09, 1.32, 0), .05, .016, 'w.boot', 'pack.strap')

    # ---------- 枪 ----------
    def rifle(self, M, short=0):
        """M：原点在握把顶，z 朝枪口，y 朝上。全长 0.93（short 减去一截）。不是任何现成的型号：机匣和护木是一整块折角的壳，枪托是斜切的一块。"""
        G, D = 'w.gun', 'w.plate'
        e = .6 - short
        M = M @ Matrix.Diagonal((1.22, 1.06, 1, 1))                                         # 大小由 M 带进来（big()）
        self.side(M, [(-.12, .0), (.03, -.024), (.2, -.024), (.24, 0), (.27, .012), (.27, .06), (.22, .082), (-.06, .082), (-.12, .062)], .0255, G, .012, 'receiver')
        self.side(M, [(.262, -.004), (e - .03, .004), (e, .02), (e, .058), (e - .02, .072), (.262, .078)], .0235, D, .012, 'handguard')
        for s in S:
            for i in range(3):
                a = .292 + i * .08
                if a + .06 < e - .01:
                    self.side(M, [(a, .03), (a + .055, .032), (a + .062, .048), (a + .007, .048)], (s * .0225, s * .0245), 'w.hole', 0, 'slot')
            self.side(M, [(-.03, .03), (.1, .03), (.1, .058), (-.03, .058)], (s * .024, s * .029), D, .006, 'port')
        self.side(M, [(-.115, .06), (-.115, .012), (-.2, -.004), (-.27, -.062), (-.335, -.066), (-.335, .062)], .0205, G, .012, 'stock')
        self.side(M, [(-.333, -.07), (-.333, .066), (-.353, .06), (-.353, -.066)], .022, 'rubber', .008, 'butt')
        self.side(M, [(-.052, -.012), (.0, -.018), (-.022, -.12), (-.072, -.112)], .0165, 'w.boot', .012, 'pistol')
        self.side(M, [(-.002, -.02), (.06, -.02), (.062, -.052), (.012, -.058), (.018, -.05), (.052, -.045), (.052, -.024), (-.002, -.026)], .006, G, 0, 'guard')
        self.side(M, [(.085, -.015), (.15, -.015), (.185, -.19), (.125, -.2)], .0145, D, .01, 'mag')
        self.side(M, [(.122, -.205), (.188, -.194), (.186, -.182), (.124, -.193)], .017, 'w.gun', .004, 'mag.foot')
        self.lathe(M, (0, .04, e - .005), (0, 0, 1), [(.0135, 0), (.0135, .07)], G, 10, 40, name='barrel')
        self.lathe(M, (0, .04, e + .035), (0, 0, 1), [(.02, 0), (.024, .01), (.024, .085), (.019, .095), (.01, .095), (.01, .05)], G, 8, name='muzzle', open_=True)
        self.side(M, [(-.05, .082), (e - .06, .076), (e - .06, .088), (-.05, .094)], .012, G, .004, 'rail')
        self.side(M, [(.0, .092), (.11, .092), (.125, .108), (.125, .146), (.105, .152), (.02, .152), (.0, .138)], .023, D, .012, 'optic')
        self.lathe(M, (0, .126, .12), (0, 0, 1), [(.018, 0), (.018, .012), (.014, .012), (.014, .006), (0, .006)], 'w.lens', 10, name='lens')
        return e


# ---------- 四个人 ----------
def sling(m, pts, core=(0, 1.3, 0)):
    m.strap(m.T, pts, core, .034, .009, 'w.boot', 'sling')


def big(M):
    """枪的坐标系按比例放大，原点（握把）不动。"""
    return M @ Matrix.Scale(RT['gun'], 4)


def hang(m, g, up, down):
    """挂枪的背带（ART-863）：枪托环 → up 这几个点翻过肩；护木环 → down 这几个点绕到腋下。浅一档的织带，压在深色背心上看得见；两头各一只扣环。"""
    T, back = m.T, m.T.inverted()
    for at, pts, core in (((0, -.045, -.3), up, (0, 1.3, 0)), ((0, .0, .47), down, (0, 1.0, 0))):
        a = g @ V(at)
        m.strap(T, [back @ a, *pts], core, .038, .009, 'w.helm', 'sling')
        m.box(g, at, (.066, .03, .034), 'w.plate', .006, name='sling.ring')


def gunner(k, pos, yaw):
    """机枪手：背架上一只圆弹鼓，转管机枪挂在腰侧、枪口朝前下方，一条供弹槽从鼓接到枪。"""
    m = Man(k, 'm0', pos, yaw, {'pelvis': (-.02, -.028, 0), 'hipyaw': .1, 'torso': (.06, .3, -.03), 'head': (.1, -.36, .02), 'wide': 1.09}, 3)
    m.torso(); m.head(); m.packstraps(-.16)
    m.leg(1, (.2, .13), .28); m.leg(-1, (-.2, -.1), -.42)
    G, D = 'w.gun', 'w.plate'
    # 枪：原点在后握把
    g = big(m.B @ frame((.295, .985, .05), (-.05, -.2, 1), (0, 1, 0)))
    u, bk = RT['gun'], RT['back']
    m.side(g, [(.05, -.1), (.36, -.1), (.42, -.065), (.42, .07), (.37, .1), (.1, .1), (.05, .065)], .075, D, .03, 'gat.body')
    m.side(g, [(.1, -.075), (.33, -.075), (.36, -.05), (.36, .045), (.1, .045)], (.07, .092), G, .02, 'gat.side')
    m.side(g, [(.12, .095), (.32, .095), (.29, .15), (.14, .15)], .045, G, .02, 'gat.motor')
    m.lathe(g, (0, -.005, .41), (0, 0, 1), [(.085, 0), (.092, .01), (.092, .07), (.078, .085)], G, 12, name='gat.collar')
    for i in range(3):
        a = i / 3 * TAU + .52
        m.lathe(g, (math.cos(a) * .043, math.sin(a) * .043 - .005, .48), (0, 0, 1), [(.026, 0), (.026, .5), (.0165, .5), (.0165, .4)], G, 10, 40, name='gat.barrel', open_=True)
    m.lathe(g, (0, -.005, .48), (0, 0, 1), [(.013, 0), (.013, .47)], G, 8, name='gat.core')
    for z, r, h in ((.68, .079, .034), (.89, .082, .055)):
        m.lathe(g, (0, -.005, z), (0, 0, 1), [(r - .008, 0), (r, .006), (r, h - .006), (r - .008, h)], D, 12, name='gat.clamp')
    # 后握把（左手）、上提把（右手）
    m.side(g, [(.06, .03), (.06, -.0), (-.045, -.005), (-.06, .02), (-.06, .05), (.06, .07)], .016, G, .01, 'gat.arm')
    m.side(g, [(-.062, .03), (-.022, .02), (-.03, -.11), (-.068, -.11)], .017, 'w.boot', .01, 'gat.grip')
    m.side(g, [(.055, -.09), (.055, -.065), (-.05, -.1), (-.068, -.105), (-.06, -.125), (-.03, -.122)], .014, G, .008, 'gat.brace')
    h = [g @ V(p) for p in ((-.0, .148, .16), (-.0, .215, .17), (-.0, .215, .32), (-.0, .148, .33))]
    k.pipe(h, .0135 * u, G, .03, 8, 'gat.handle')
    N = g.to_3x3()
    w1 = m.hand(g @ V((0, -.035, -.045)), N @ V((0, 1, .1)), N @ V((1, 0, 0)), N @ V((0, 0, -1)), .02 * u)
    w2 = m.hand(g @ V((0, .215, .245)), N @ V((0, 0, 1)), N @ V((0, 1, 0)), N @ V((-1, 0, 0)), .016 * u)
    m.arm(1, w1, (.5, -.25, -1)); m.arm(-1, w2, (-1, -.55, -.1))
    # 腰间承重臂：背心侧面到枪，两节
    a, b, c = m.T @ V((.2, 1.1, -.03)), m.B @ V((.41, 1.02, .02)), g @ V((.095, -.02, .2))
    for p, q in ((a, b), (b, c)):
        M = frame(p, q - p, (0, 1, 0))
        m.box(M, (0, 0, (q - p).length / 2), (.03, .055, (q - p).length), D, .012, name='load.arm')
    for p in (a, b, c):
        k.lathe(p - V((0, .036, 0)), (0, 1, 0), [(.026, 0), (.03, .006), (.03, .066), (.026, .072)], G, 10, smooth=0, name='load.joint')
    # 背架和弹鼓：盘面朝上偏后（和游戏同一个朝向），鼓身厚 0.19
    T = m.T
    m.side(T, [(-.14, 1.04), (-.14, 1.42), (-.19, 1.42), (-.215, 1.3), (-.215, 1.04)], .15, 'w.dark', .02, 'pack')
    for s in S:
        m.side(T, [(-.18, 1.06), (-.22, 1.06), (-.44 - bk, 1.33), (-.44 - bk, 1.4), (-.4 - bk, 1.4), (-.2, 1.2)], (s * .11 - .014, s * .11 + .014), G, .01, 'rack')
    ax = V((0, .88, -.475)).normalized()
    c0 = V((0, 1.525, -.415 - bk))
    R = .29
    m.lathe(T, c0 - ax * .12, ax, [(R - .025, 0), (R, .02), (R, .055), (R - .012, .06), (R - .012, .12), (R, .125), (R, .165), (R - .02, .185)], G, 20, name='drum')
    m.lathe(T, c0 + ax * .06, ax, [(R - .022, 0), (R - .03, .014), (.09, .022), (.082, .04), (.05, .046), (0, .046)], 'w.helm', 20, name='drum.lid')
    Q = T @ frame(c0 + ax * .079, ax, (0, 0, 1))
    for i in range(5):
        M = Q @ Matrix.Rotation(i / 5 * TAU + .3, 4, 'Z')
        m.wedge(M, [(x, y, z) for x in (-.014, .014) for y, z in ((.1, -.01), (.24, -.012), (.105, .014), (.23, .008))], 'w.helm', .008, 'drum.rib')
    m.lantern(T, (-.2, 1.3, -.2))
    # 供弹槽：一节一节的链板，从鼓的侧面垂到枪
    P = [T @ V((.235, 1.45, -.34 - bk)), T @ V((.4, 1.4, -.36 - bk)), m.B @ V((.5, .98, -.14)), g @ V((.14, .035, .2))]
    B = lambda t: P[0] * (1 - t) ** 3 + P[1] * 3 * t * (1 - t) ** 2 + P[2] * 3 * t * t * (1 - t) + P[3] * t ** 3
    n = 19
    for i in range(n):
        a, b = B(i / n), B((i + 1) / n)
        M = frame((a + b) / 2, b - a, (1, .3, 0))
        L = (b - a).length
        m.box(M, (0, 0, 0), (.088, .036, L * .78), G if i % 2 else D, .006, name='chute')
        m.box(M, (0, 0, 0), (.074, .026, L * 1.05), 'w.brass', 0, name='chute.belt')
    sling(m, [(.17, 1.06, .16), (.09, 1.2, .2), (-.03, 1.34, .195), (-.115, 1.45, .13), (-.12, 1.51, .0), (-.1, 1.45, -.12)])
    return m


def patrol(m, at, d, up, reach=.38, pole=((-1, -.6, -.55), (1, -.75, -.35)), left=True, short=0):
    """步枪横在身前、枪口朝下。at、d、up 写在躯干坐标里。"""
    g, u = big(m.T @ frame(at, d, up)), RT['gun']
    m.rifle(g, short)
    N = g.to_3x3()
    w = m.hand(g @ V((0, -.062, -.03)), N @ V((0, 1, .2)), N @ V((-1, 0, -.1)), N @ V((0, 0, -1)), .018 * u)
    m.arm(-1, w, pole[0])
    if left:
        w = m.hand(g @ V((0, .03, reach / u)), N @ V((0, 0, 1)), N @ V((.25, -1, 0)), N @ V((1, .1, 0)), .036 * u)
        m.arm(1, w, pole[1])
    return g


def rocket(k, pos, yaw):
    """火箭筒手：一根和人差不多长的筒斜挎在背上，两头都伸出身体；步枪横在身前。"""
    m = Man(k, 'm1', pos, yaw, {'pelvis': (.035, -.012, 0), 'hiproll': -.05, 'torso': (.07, -.08, .045), 'head': (.16, .3, -.02), 'wide': .97}, 5)
    m.torso(); m.head(); m.packstraps()
    m.leg(1, (.12, .0), .2); m.leg(-1, (-.17, .15), -.38)
    g = patrol(m, (-.115, 1.13, .275), (.8, -.56, .1), (.5, .8, .12))
    sling(m, [(-.2, 1.17, .18), (-.16, 1.33, .165), (-.05, 1.46, .1), (.09, 1.51, .0), (.13, 1.42, -.13), (.2, 1.25, -.1), (.215, 1.1, .05), (.2, 1.03, .2)])
    T = m.T
    m.side(T, [(-.14, 1.02), (-.14, 1.43), (-.215, 1.43), (-.25, 1.38), (-.25, 1.02)], .17, 'w.dark', .03, 'pack')
    m.side(T, [(-.14, 1.36), (-.135, 1.45), (-.23, 1.45), (-.262, 1.39), (-.262, 1.3), (-.25, 1.3)], .176, 'w.dark', .02, 'pack.lid')
    # 筒：上头在右肩后面（和游戏同一个方向），下头在左胯外
    d = V((-.74, .67, 0)).normalized()
    c = V((.0, 1.27, -.345))
    O, D, G = 'w.dark', 'w.plate', 'w.gun'
    r = .083
    m.lathe(T, c - d * .8, d, [(r, 0), (r, 1.5)], O, 14, 30, name='tube')
    m.lathe(T, c + d * .68, d, [(r, 0), (r + .012, .01), (r + .02, .1), (r + .02, .14), (r - .006, .14), (r - .01, .03), (0, .03)], G, 14, 30, name='tube.mouth')
    m.lathe(T, c + d * .60, d, [(r, 0), (r + .004, .002), (r + .004, .05), (r, .052)], 'w.white', 14, 30, name='tube.ring')
    m.lathe(T, c - d * .8, -d, [(r, -.02), (r + .008, 0), (r + .034, .13), (r + .034, .16), (r + .012, .16), (r - .01, .04), (0, .04)], G, 14, 30, name='tube.vent')
    for q, h in ((-.52, .05), (-.1, .04), (.36, .05)):
        m.lathe(T, c + d * q, d, [(r, 0), (r + .012, .004), (r + .012, h - .004), (r, h)], D, 14, 30, name='tube.band')
    M = T @ frame(c, d, (0, 0, -1))
    m.side(M, [(.05, r - .01), (.3, r - .01), (.28, r + .06), (.2, r + .075), (.08, r + .055)], (-.03, .03), G, .016, 'tube.sight')
    m.side(M, [(-.4, r - .01), (-.16, r - .01), (-.18, r + .035), (-.38, r + .035)], (-.035, .035), D, .014, 'tube.box')
    for q in (-.12, .14):                                                                    # 包和筒之间两只托架
        M = T @ frame(c + d * q, d, (0, 0, 1))
        m.wedge(M, [(x * a, y, z) for a in S for z in (-.03, .03) for x, y in ((.05, .13), (.075, .03), (.092, -.02), (.08, .03))], D, .01, 'cradle')
    m.lantern(T, (.2, 1.37, -.2))
    return m


def lead(k, pos, yaw):
    """操作员：窄而高的电台包，顶上一块板高过头盔；左前臂一块平板，低头看；步枪挂在胸前。"""
    m = Man(k, 'm2', pos, yaw, {'pelvis': (-.03, -.012, 0), 'hiproll': .045, 'torso': (.05, .05, -.03), 'head': (.3, .16, 0)}, 9)
    m.torso(); m.head(); m.packstraps()
    m.leg(-1, (-.125, .0), -.2); m.leg(1, (.16, .15), .36)
    T, O, D, G = m.T, 'w.dark', 'w.plate', 'w.gun'
    up = -RT['down']                                                                        # 躯干往下挪了多少，天线座就加高多少：顶上那块板始终高过头盔
    m.side(T, [(-.14, 1.0), (-.14, 1.5), (-.17, 1.62), (-.34, 1.62), (-.37, 1.56), (-.37, 1.0)], .165, O, .025, 'radio')
    m.side(T, [(-.36, 1.06), (-.36, 1.5), (-.395, 1.47), (-.395, 1.09)], .125, D, .016, 'radio.back')
    for i in range(4):
        m.box(T, (0, 1.38 - i * .035, -.396), (.17, .014, .008), 'w.hole', 0, name='vent')
    m.side(T, [(-.175, 1.6), (-.335, 1.6), (-.32, 1.9 + up), (-.2, 1.9 + up)], .085, G, .02, 'mast')
    m.side(T, [(-.2, 1.64), (-.31, 1.64), (-.305, 1.8 + up), (-.205, 1.8 + up)], .098, D, .014, 'mast.plate')
    M = T @ Matrix.Translation((0, 1.945 + up, -.262)) @ Matrix.Rotation(-.3, 4, 'X')
    m.wedge(M, [(x * i, y, z) for i in S for x, y, z in ((.215, -.022, -.105), (.215, -.022, .105), (.235, .004, -.12), (.235, .004, .12), (.225, .024, -.112), (.225, .024, .112))], 'w.helm', .01, 'board')
    for x in (-.115, 0, .115):
        m.box(M, (x, .026, 0), (.012, .008, .19), D, .004, name='board.rib')
    m.box(M, (0, -.035, 0), (.13, .04, .12), G, .01, name='board.foot')
    k.pipe([T @ V(p) for p in ((-.13, 1.6, -.3), (-.14, 1.75, -.31), (-.17, 2.42 + up, -.36))], .0055, G, .05, 6, 'whip')
    m.lathe(T, (-.13, 1.6, -.3), (0, 1, 0), [(.017, 0), (.017, .09), (.009, .11)], D, 8, name='whip.base')
    k.pipe([T @ V(p) for p in ((.12, 1.5, -.37), (.185, 1.42, -.3), (.2, 1.3, -.1), (.18, 1.2, .08))], .009, 'rubber', .06, 7, 'cord')
    m.lantern(T, (-.2, 1.42, -.26))
    # 步枪斜挂在身前，枪口朝下；往右让出 14 厘米、斜 17 度，枪托不再从右手里穿过去
    g = big(T @ frame((-.305, .99, .265), (.391, -.926, .02), (.687, .317, .66)))
    m.rifle(g, .06)
    hang(m, g, [(-.15, 1.4, .2), (-.04, 1.46, .15), (.07, 1.505, .05), (.1, 1.5, -.03), (.1, 1.42, -.13)], [(-.235, .86, .2), (-.245, 1.0, .08), (-.21, 1.1, -.06), (-.16, 1.16, -.15)])
    # 左前臂抬在胸前，平板绑在小臂上；右手扶着板边
    wl = T @ V((-.02, 1.235, .385))
    L = m.arm(1, wl, (.9, -.7, -.2))
    e, w = L.p[1], L.p[2]
    ax = (w - e).normalized()
    A = T.to_3x3() @ V((-.25, .75, -.6))
    A = (A - ax * A.dot(ax)).normalized()
    M = frame(e.lerp(w, .62) + A * .066, A, T.to_3x3() @ V((.1, .6, .8)))
    m.box(M, (0, 0, 0), (.26, .18, .024), D, .012, name='tablet')
    m.box(M, (0, 0, .012), (.23, .15, .004), 'w.lens', 0, name='tablet.glass')
    for i, (x, y, a) in enumerate(((-.05, .03, .07), (-.05, .008, .045), (.055, -.03, .05))):
        m.box(M, (x, y, .0145), (a, .006, .002), 'amber', 0, name='tablet.line')
    h = m.hand(w + ax * .075 + V((0, .0, 0)), T.to_3x3() @ V((0, 1, .2)), T.to_3x3() @ V((0, .1, 1)), -ax, .014)
    N = M.to_3x3()
    p = M @ V((-.13 if (M @ V((-.13, 0, 0)) - T @ V((-.3, 1.2, .3))).length < (M @ V((.13, 0, 0)) - T @ V((-.3, 1.2, .3))).length else .13, -.03, 0))
    out = (p - M @ V((0, -.03, 0))).normalized()
    wr = m.hand(p, N @ V((0, 1, 0)), -(N @ V((0, 0, 1))) * .6 + out * .8, (T.to_3x3() @ V((-.7, -.6, -.4))), .013)
    m.arm(-1, wr, (-1, -.7, -.3))
    return m


def medic(k, pos, yaw):
    """医疗兵：比肩宽的浅色硬壳箱，上盖往后斜，箱顶横捆一卷担架；一只手搭在枪上，一只手攥着背带。箱子背面留空，符号等用户设计。"""
    m = Man(k, 'm3', pos, yaw, {'pelvis': (.035, -.014, 0), 'hiproll': -.045, 'torso': (.1, -.04, .03), 'head': (.06, .72, 0)}, 14)
    m.torso(); m.head('w.white'); m.packstraps()
    m.leg(1, (.125, -.02), .22); m.leg(-1, (-.16, .13), -.36)
    g = patrol(m, (-.15, 1.09, .235), (.55, -.83, .08), (.8, .55, .15), left=False)
    hang(m, g, [(-.18, 1.42, .19), (-.06, 1.46, .15), (.06, 1.505, .06), (.1, 1.5, -.03), (.1, 1.42, -.13)], [(.215, .86, .19), (.24, 1.0, .06), (.21, 1.1, -.06), (.16, 1.16, -.15)])
    T, W, D = m.T, 'w.white', 'w.plate'
    # 左手攥着左肩背带
    N = T.to_3x3()
    w = m.hand(T @ V((.15, 1.325, .165)), N @ V((-.1, 1, -.25)), N @ V((-.15, 0, 1)), N @ V((1, -.25, .1)), .017)
    m.arm(1, w, (.7, -1, -.25))
    # 箱子
    bk = RT['back']
    x, z0, z1 = .31, -.16 - bk, -.43 - bk
    m.side(T, [(z0, 1.0), (z0, 1.36), (z1 - .012, 1.36), (z1, 1.0)], x, W, .03, 'case')
    m.side(T, [(z0, 1.372), (z0, 1.62), (z0 - .1, 1.62), (z1 - .012, 1.45), (z1 - .012, 1.372)], x, W, .03, 'case.lid')
    m.side(T, [(z0 + .01, 1.34), (z0 + .01, 1.4), (z1 + .01, 1.4), (z1 + .01, 1.34)], x - .012, 'w.hole', 0, 'case.gap')
    for s in S:
        m.box(T, (s * .19, 1.366, z1 - .016), (.05, .07, .022), D, .01, name='latch')
        m.box(T, (s * (x + .004), 1.366, -.29 - bk), (.02, .07, .055), D, .01, name='latch')
        m.wedge(T, [(s * (x + a), y, z1 + b) for a, b in ((.009, -.012), (.009, .05), (-.06, -.012)) for y in (.99, 1.055)] + [(s * (x - .03), .99, z1 + .05)], D, .01, 'case.foot')
    m.side(T, [(-.135, 1.03), (-.135, 1.45), (-.17 - bk, 1.45), (-.17 - bk, 1.03)], .16, 'w.dark', .014, 'case.pad')
    m.lathe(T, (-.4, 1.69, -.235 - bk), (1, 0, 0), [(.05, 0), (.068, .008), (.068, .792), (.05, .8)], 'w.dark', 9, name='stretcher')
    for a in (-.4, .4):
        for y, z in ((.022, .0), (-.022, .015)):
            m.lathe(T, (a - math.copysign(.02, a), 1.69 + y, -.235 - bk + z), (math.copysign(1, a), 0, 0), [(.015, 0), (.015, .07)], 'w.gun', 8, name='pole')
    for a in (-.2, .2):
        m.lathe(T, (a - .022, 1.69, -.235 - bk), (1, 0, 0), [(.069, 0), (.077, .003), (.077, .041), (.069, .044)], 'w.boot', 9, name='roll.strap')
        m.box(T, (a, 1.63, -.235 - bk), (.05, .05, .15), 'w.boot', .008, name='roll.seat')
    return m


def drone(k, pos, yaw, pitch=.08):
    """无人机：深灰，X 形四臂四个带罩的桨，机腹一盏琥珀小灯。"""
    m = Man.__new__(Man)
    m.k, m.rnd = k, random.Random(1)
    k.part('drone', pos)
    M = Matrix.Translation(pos) @ Matrix.Rotation(yaw, 4, 'Y') @ Matrix.Rotation(pitch, 4, 'X')
    G, D = 'w.gun', 'w.plate'
    m.wedge(M, [(i * x, y, z) for i in S for x, y, z in ((.05, .045, .1), (.075, .045, -.1), (.1, .0, .09), (.105, .0, -.13), (.06, -.04, .13), (.07, -.04, -.12), (.04, .012, .185), (.05, .02, -.18))], D, .014, 'hull')
    m.wedge(M, [(i * x, y, z) for i in S for x, y, z in ((.04, .044, .05), (.055, .044, -.1), (.03, .068, .02), (.042, .068, -.08))], G, .01, 'hump')
    for a in S:
        for b in S:
            c = V((a * .265, .035, b * .235))
            F = frame((0, 0, 0), c, (0, 1, 0))
            m.wedge(M, [tuple(F @ V((x, y, z))) for x, y, z in ((-.022, -.016, .08), (.022, -.016, .08), (-.016, .012, .08), (.016, .012, .08), (-.014, -.012, c.length), (.014, -.012, c.length), (-.01, .01, c.length), (.01, .01, c.length))], G, .008, 'arm')
            m.lathe(M, c + V((0, -.022, 0)), (0, 1, 0), [(.146, 0), (.158, .006), (.158, .04), (.15, .046), (.142, .04), (.142, .006), (.146, 0)], D, 20, 25, name='duct')
            m.lathe(M, c + V((0, -.03, 0)), (0, 1, 0), [(.022, 0), (.026, .01), (.026, .05), (.012, .066), (0, .066)], G, 10, name='hub')
            for q in range(3):
                R = Matrix.Translation(c) @ Matrix.Rotation(q / 3 * TAU + a * .5 + b, 4, 'Y')
                m.wedge(M, [tuple(R @ V(p)) for p in ((-.01, .02, .02), (.012, .026, .02), (-.016, .018, .138), (.014, .026, .138), (.012, .023, .02), (.014, .023, .138))], 'w.boot', 0, 'blade')
    m.lathe(M, (0, -.04, .06), (0, -1, 0), [(.036, 0), (.036, .012), (.03, .04), (0, .05)], G, 10, name='eye')
    m.box(M, (0, -.066, .092), (.03, .022, .012), 'w.lens', 0, name='lens')
    m.box(M, (0, -.046, -.05), (.04, .016, .03), 'amber', 0, name='belly')
    for s in S:
        k.pipe([M @ V(p) for p in ((s * .06, -.03, .08), (s * .1, -.1, .09), (s * .1, -.1, -.1), (s * .06, -.03, -.09))], .007, G, .03, 7, 'skid')
    return m


MEN = [gunner, rocket, lead, medic]
# 摆位 (x, z, 朝向)。row 是一字排开，灰模和剪影用；squad 是合影（游戏坐标的站位收紧，后面两个人从前面两个人之间露出来）
ROW = [((i * 3 - 4.5, 0, 0), 0) for i in range(4)]


def build(k, spots=None, air=((.0, 0, 0), 0)):
    skins(k)
    mode = os.environ.get('WICK', 'squad')
    tank = mode == 'tank'
    if spots is None:
        spots, air = BESIDE if tank else SQUAD
        import __main__ as st
        if hasattr(st, 'WALL'):                                                             # 布景的墙离人近一点（人比车小得多），塔影的硬边落在队伍中间偏左
            st.WALL.update(WALLS['tank' if tank else 'squad'])
            if not tank:
                st.LIGHT['dusk']['fill'] = ('#9194a8', 90, 9)                               # 人的正面全在背光里，补光从 50 提到 90；颜色和方向不变
            if not tank:                                                                    # 人的合影里不要隔离墩：和人一样高的亮块会抢主角
                lay = st.floor
                def floor(*a, **o):
                    lay(*a, **o)
                    for q in bpy.data.objects:
                        if q.get('floor') and q.name.split('.')[0] in ('box', 'wedge'):
                            q.hide_render = True
                st.floor = floor
    if tank:
        import anvil
        old = set(k.parts)
        anvil.build(k)
        e = bpy.data.objects.new('tank', None)
        k.col.objects.link(e)
        e.parent = k.root
        sc, at, yaw = TANK
        for n, (o, _) in k.parts.items():
            if n not in old and o.parent == k.root:
                o.parent = e
        e.scale, e.location, e.rotation_euler = (sc,) * 3, K.P(at), (0, 0, yaw)
        M = Matrix.Translation(at) @ Matrix.Rotation(yaw, 4, 'Y') @ Matrix.Scale(sc, 4)
        # 镜头只照坦克和四个人站的地方算，不看人的高矮胖瘦：两种比例的机位才会一模一样
        import numpy as np
        import __main__ as st
        bpy.context.view_layer.update()
        see = [o.matrix_world @ V(c) for o in k.objs for c in o.bound_box] + [K.P((x + a, y, z + b)) for (x, _, z), _ in spots for a in (-.5, .5) for b in (-.5, .5) for y in (0, 2.0)]
        if hasattr(st, 'camera'):
            cam0 = st.camera
            st.camera = lambda view, aspect, pts=None: cam0(view, aspect, np.array([tuple(p) for p in see]))
        k.anchors['headlights'] = [(tuple(M @ V(p)), tuple(M.to_3x3() @ V(d))) for p, d in k.anchors.get('headlights', [])]
    out = []
    for f, (p, yaw) in zip(MEN, spots):
        a = len(k.objs)
        f(k, p, yaw)
        out.append(k.objs[a:])
    a = len(k.objs)
    drone(k, *air)
    out.append(k.objs[a:])
    if MISS:
        print('LOG 够不着', MISS)
    return out


# 合影：从左到右是机枪手、火箭筒手、操作员、医疗兵。深色的三个人衬着受光的墙；医疗兵站在塔影那一边，白箱朝着太阳，衬着暗墙才认得出（放在亮墙前，箱子缩小以后和墙混成一片）
SQUAD = ([((-1.78, 0, .1), -.4), ((-.6, 0, .55), .5), ((.56, 0, -.3), -.62), ((1.72, 0, .3), -1.85)], ((-.42, 2.3, .1), .75))
WALLS = {'squad': {'far': 9, 'shade': 1.7}, 'tank': {}}
TANK = (.866, (0, 0, 0), 0)


def beside(sx, near, yaw, az=.768):
    """和坦克同框时的站位：sx 画面往右多少米，near 往镜头多少米（镜头在车头左前 44 度）。"""
    return ((sx * math.cos(az) + near * math.sin(az), 0, -sx * math.sin(az) + near * math.cos(az)), yaw + az)


BESIDE = ([beside(4.0, 3.0, .1), beside(5.1, 2.3, .35), beside(6.1, 1.9, -.1), beside(7.15, 2.3, 1.5)], ((beside(5.45, 1.7, 0)[0][0], 2.75, beside(5.45, 1.7, 0)[0][2]), 1.2))


# ---------- 直接运行：灰模、剪影的格子 ----------
def main():
    import json
    import time
    import numpy as np
    job = json.load(open(sys.argv[sys.argv.index('--') + 1], encoding='utf-8'))
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    Sc = bpy.context.scene
    p = bpy.context.preferences.addons['cycles'].preferences
    for t in ('OPTIX', 'CUDA'):
        p.compute_device_type = t
        p.get_devices()
        if any(d.type == t for d in p.devices):
            break
    for d in p.devices:
        d.use = d.type == t
    Sc.render.engine = 'CYCLES'
    c = Sc.cycles
    c.device, c.samples, c.use_denoising, c.denoiser, c.denoising_use_gpu = 'GPU', job.get('samples', 32), True, 'OPENIMAGEDENOISE', True
    c.max_bounces = 3
    Sc.render.use_persistent_data, Sc.render.film_transparent = True, True
    Sc.view_settings.view_transform = 'Standard'
    Sc.render.image_settings.file_format, Sc.render.image_settings.color_mode = 'PNG', 'RGBA'
    k = K.Kit(job['bridge'])
    t0 = time.time()
    groups = build(k, ROW, ((7.5, 0, 0), 0))
    k.clay()
    dg = bpy.context.evaluated_depsgraph_get()
    def count(objs):
        n = 0
        for o in objs:
            me = o.evaluated_get(dg).to_mesh()
            me.calc_loop_triangles()
            n += len(me.loop_triangles)
        return n
    def tall(objs):                                                                         # 量摆好姿势以后的样子：脚底到盔顶、盔高、总高里各占多少
        y = lambda names: [(o.matrix_world @ q.co)[2] for o in objs if o.name.split('.')[0] in names for q in o.data.vertices]
        a, b = y(('helmet',)), y(('sole',))
        t = max(a) - min(b)
        return {'top': round(t, 3), 'helmet': round((max(a) - min(a)) / t, 3)}
    bpy.context.view_layer.update()
    log = {'ratio': RATIO, 'miss': MISS, 'tall': [tall(g) for g in groups[:4]], 'tris': [count(g) for g in groups], 'build_s': round(time.time() - t0, 1), 'objs': len(k.objs)}
    low = job['bridge'].get('low')
    lows = []
    for i, q in enumerate(low or []):                                                       # 游戏低面数版：每人单独一块，已经缩到和这里一样高
        me = bpy.data.meshes.new(f'low{i}')
        v = np.array(q).reshape(-1, 3)
        me.from_pydata([K.P((a + ROW[i][0][0] if i < 4 else a + 7.5, b, d)) for a, b, d in v], [], np.arange(len(v)).reshape(-1, 3).tolist())
        o = bpy.data.objects.new(f'low{i}', me)
        o.data.materials.append(k.objs[0].data.materials[0])
        k.col.objects.link(o)
        lows.append([o])
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    Sc.collection.objects.link(cam)
    Sc.camera = cam
    cam.data.type = 'ORTHO'
    w = bpy.data.worlds.new('w')
    w.use_nodes = True
    next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND').inputs[0].default_value = (.32, .36, .44, 1)
    Sc.world = w
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy, sun.data.angle, sun.data.color = 3.6, .01, (1, .93, .84)
    Sc.collection.objects.link(sun)
    everyone = [o for g in groups + lows for o in g]
    hidden = {o for o in everyone if o.hide_render}
    for i in job.get('men', range(5)):
        x = ROW[i][0][0] if i < 4 else 7.5
        for who, g in (('hi', groups[i]), *((('low', lows[i]),) if lows else ())):
            for o in everyone:
                o.hide_render = o not in g or o in hidden
            for name, az, el in job['views']:
                if who == 'low' and name not in job.get('lowviews', []):
                    continue
                a, e = math.radians(az), math.radians(el)
                d = V((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
                W, H, zc, span = job.get('cell', [640, 800, 1.2, 2.6]) if i < 4 else (900, 700, 0, 1.25)
                at = K.P((x, zc, 0))
                cam.location = at + d * 12
                cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
                cam.data.ortho_scale = span
                Sc.render.resolution_x, Sc.render.resolution_y = W, H
                s = V((math.sin(a - .95) * .8, -math.cos(a - .95) * .8, .75)) if job.get('left') else V((math.sin(a + .95) * .8, -math.cos(a + .95) * .8, .75))
                sun.rotation_euler = s.to_track_quat('Z', 'Y').to_euler()
                Sc.render.filepath = os.path.join(job['out'], f'{who}-{i}-{name}.png')
                bpy.ops.render.render(write_still=True)
    json.dump(log, open(job['log'], 'w'))
    print('LOG', json.dumps(log))


if __name__ == '__main__' and '--' in sys.argv and not hasattr(sys.modules['__main__'], 'WALL'):
    main()
