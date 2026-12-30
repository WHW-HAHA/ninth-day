# 灯芯小队 · 主页精细版（规格单 docs/design/ninth-day/specs/human-units/soldiers-v1.md 第 4.3、9 节，S6，C-237；C-240 加比例开关；C-244 按真人比例精做，上一版存在 wick_v2.py）：亚洲型四人加无人机。
# 没接主页。和游戏里的 src/art/make/wick-troop.js 是同一支队伍：四个大件（圆弹鼓、斜背长筒、头上一块板、比肩宽的浅色箱）位置和朝向照它。
# 比例有两套，任务文件后面加 --ratio real（默认，真人比例，用户 12-30 在审查页同意）或 --ratio spec（和游戏版一样的头身比：盔占 1/6、肩高 72%、枪 ×1.15；只留作对比，C-244 的零件没按它调过）。
# 两套总高一样，只有 RATIOS 里的数不同；零件照旧写真人比例的局部坐标，躯干整个往下挪，头、盔、枪在自己的坐标里放大，所以背具、护具、手自己跟着走。
# 体量靠装备（C-244，ART-868）：骨架不动，护肩、袖子、裤袋、胸挂和背具加厚；带甲肩宽 0.64 到 0.68 米，头盔连布罩和目镜占总高 12% 到 13%。硬甲和坦克用同一个军绿（rigCn）。
# 布料：Limb.skin 和 Man.drape 沿身体放样，褶子是算出来的（crease：圆的褶峰、尖的褶谷），只在肘、膝、腰、袖口、裤脚加大，不撒随机的碎三角。
# 坐标同 kit.py（米；y 上、z 朝前）。人脸朝 +z 时 +x 是他的左手边。机枪和游戏一样在 +x 那一侧。
# 人是「先摆骨头再长肉」：髋、膝、踝、肩、肘、腕由 ik() 算出来，衣服是一圈圈多边形沿骨头放样（limb、loft），所以改姿势只改 POSE 里的数，不用重捏。
# 两种用法：stage.py 当普通模型用（build(k)；WICK=tank 时把铁砧也摆进来）；或直接 blender -P wick.py -- 任务.json 出灰模和剪影的格子。
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector, noise
from mathutils.bvhtree import BVHTree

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
    'w.armor': ('rigCn', '#5c5e42', .78, 0, 'paint'), 'w.web': (None, '#4c4d38', .95, 0, 'plain'), 'w.plate': ('gunmetal', '#3a3f41', .7, 0, 'paint'), 'w.gun': ('gunmetal', '#2b3033', .5, .35, 'metal'), 'w.boot': ('hullDeep', '#262b28', .85, 0, 'plain'),
    'w.white': ('infMedicHelm', '#a19d8f', .85, 0, 'paint'), 'w.face': (None, '#a88468', .8, 0, 'plain'), 'w.hole': ('pitch', '#0d0f10', .9, 0, 'plain'),
    'w.brass': (None, '#4f4029', .62, .3, 'plain'), 'w.lens': ('glassDark', '#11181c', .1, 0, 'plain'), 'w.skin2': (None, '#8c6a52', .85, 0, 'plain'), 'w.num': ('rigWhite', '#b9b3a4', .8, 0, 'plain'), 'w.read': (None, '#cfc8b4', .8, 0, 'plain'),
}

# down 躯干（连骨盆、背具）往下挪多少；hip 髋关节在骨盆坐标里的高度；thigh、shin 两节腿骨；hem 衣摆底边；
# top 盔顶；helm 盔的宽、高、长放大几倍；face 脸放大几倍、eye 眼睛放到多高（贴着盔檐下面）；gun 枪放大几倍；back 头大了以后，挨着后脑的背具往后让多少
RATIOS = {
    'real': {'down': 0, 'hip': .93, 'thigh': .42, 'shin': .418, 'hem': .80, 'top': 1.892, 'helm': (1.1, 1.2, 1.1), 'face': 1, 'eye': 1.68, 'gun': 1, 'back': 0},
    'spec': {'down': -.09, 'hip': .973, 'thigh': .418, 'shin': .372, 'hem': .90, 'top': 1.95, 'helm': (1.39, 1.48, 1.3), 'face': 1.35, 'eye': 1.69, 'gun': 1.15, 'back': .06},
}
RATIO = sys.argv[sys.argv.index('--ratio') + 1] if '--ratio' in sys.argv else 'real'
RT = RATIOS[RATIO]
MISS = []                                                                                   # ik 够不着时差多少米：手脚和胳膊腿脱开就会记在这里


def skins(k):
    K.DUSTY = tuple(dict.fromkeys(K.DUSTY + ('w.boot', 'w.cloth', 'w.dark')))                 # 靴子和裤脚蒙一层浮土，离地 0.36 米以上就没有
    for n, (tok, hx, rough, metal, kind) in SKIN.items():
        K.MAT[n] = (hx if n == 'w.plate' or not tok else k.tokens.get(tok, hx), rough, metal, kind, 'wick.py')
        if not K.MAT[n][0].startswith('#'):
            K.MAT[n] = (hx, *K.MAT[n][1:])
        k.mats[n] = K.make_material(n, K.MAT[n][0], k.flat, {**k.fine, 'edge': .003, 'dust': (.03, .36), 'dust_k': .2})
    # 琥珀灯：tokens.arsLamp（#ffa53e）。通用的 amber 发光强度是 7，曝光以后红绿两路都顶满，琥珀变成柠檬黄；这里压到刚好不顶满，画面上量出来就是这个色
    m = k.mats['w.amber'] = bpy.data.materials.new('w.amber')
    if not m.node_tree:
        m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    c = K.linear(k.tokens.get('arsLamp', '#ffa53e'))
    b.inputs['Base Color'].default_value, b.inputs['Emission Color'].default_value, b.inputs['Emission Strength'].default_value, b.inputs['Roughness'].default_value = (.02, .01, .0, 1), c, .7, 1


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


def crease(x):
    """一条褶的断面，周期 1：峰是圆的，谷是尖的，像布挤在一起。"""
    return max(0, math.sin(math.pi * (x % 1))) ** .7 - .62


def ramp(x, a, b):
    t = max(0, min(1, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def table(rows, u):
    """按第一列查表，中间平滑过渡。"""
    for p, q in zip(rows, rows[1:]):
        if u <= q[0]:
            t = max(0, min(1, (u - p[0]) / max(1e-6, q[0] - p[0])))
            t = t * .5 + ramp(t, 0, 1) * .5
            return [a + (b - a) * t for a, b in zip(p[1:], q[1:])]
    return list(rows[-1][1:])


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

    def skin(self, k, rows, folds, mat, name, seed=0, n=28, step=.0085, e=2.3):
        """一层布：rows [(u, 半宽, 前, 后)…] 是没有褶的外形，folds(u, s, a, N, 弯) 给出每一点鼓出多少米。s 沿骨头多少米；a 绕一圈的角度，sin 大于 0 是肘、膝鼓出的那一面；N 一个慢变的噪点；弯从 0（伸直）到 1（折成直角）。"""
        u0, u1 = rows[0][0], rows[-1][0]
        far = lambda u: u * self.l1 if u <= 1 else self.l1 + (u - 1) * self.l2
        m = max(6, round((far(u1) - far(u0)) / step))
        bend = min(1, self.d1.angle(self.d2) / 1.5)
        out = []
        for j in range(m + 1):
            q = far(u0) + (far(u1) - far(u0)) * j / m
            u = q / self.l1 if q <= self.l1 else 1 + (q - self.l1) / self.l2
            w, f, b = table(rows, u)
            p, T, F, X = self.at(u)
            ring = []
            for i, (x, z) in enumerate(oval(w, f, b, n, e)):
                a = (i + .5) / n * TAU
                d = noise.noise(V((math.cos(a) * .9 + seed * 7.3, math.sin(a) * .9, q * 7)))
                v = X * x + F * z
                ring.append(p + v + v.normalized() * folds(u, q, a, d, bend))
            out.append(ring)
        return loft(k, out, mat, name, smooth=48)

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

    def drape(self, M, rows, mat, folds, n=36, step=.01, e=2.5, wide=1, name='cloth', smooth=48):
        """躯干上的一层布：rows [(y, 半宽, 前, 后)…]，folds(y, a, N) 鼓出多少；a 的 sin 大于 0 是身前。"""
        y0, y1 = rows[0][0], rows[-1][0]
        m, out, sd = max(3, round(abs(y1 - y0) / step)), [], self.rnd.uniform(0, 50)
        for j in range(m + 1):
            y = y0 + (y1 - y0) * j / m
            w, f, b = table(rows, y)
            r = []
            for i, (x, z) in enumerate(oval(w * wide, f, b, n, e)):
                a = (i + .5) / n * TAU
                d = folds(y, a, noise.noise(V((math.cos(a) * 1.1 + sd, math.sin(a) * 1.1, y * 6))))
                h = math.hypot(x, z)
                r.append(M @ V((x * (1 + d / h), y, z * (1 + d / h))))
            out.append(r)
        return loft(self.k, out, mat, name, smooth=smooth)

    def stencil(self, o, M, text, h, mat='w.num', lift=.0022):
        """白漆编号贴在任何曲面上：M 的 x 向右、y 向上、z 朝外，字从外面投到零件 o 上。字形是通用的漏板数字。"""
        k = self.k
        base = K.P(k.parts[k.now][1])
        tree = BVHTree.FromPolygons([v.co.copy() for v in o.data.vertices], [p.vertices[:] for p in o.data.polygons])
        out = M.to_3x3() @ V((0, 0, 1))
        bm = bmesh.new()
        x0 = -(len(text) * .71 - .15) / 2
        for i, ch in enumerate(text):
            for t in k.glyphs[int(ch)]:
                bm.faces.new([bm.verts.new(((x0 + i * .71 + a) * h, (b - .5) * h, 0)) for a, b in t])
        bmesh.ops.triangulate(bm, faces=bm.faces)
        bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=3, use_grid_fill=True)
        lost = set()
        for v in bm.verts:
            p = M @ v.co
            hit, nor, *_ = tree.ray_cast(K.P(p + out * .25) - base, K.P(-out), .6)
            if hit is None:
                lost.add(v)
                continue
            q = hit + base
            v.co = V((q.x, q.z, -q.y)) + out * lift
        if lost:
            bmesh.ops.delete(bm, geom=list(lost), context='VERTS')
        for f in bm.faces:                                       # 一个字是好几片互不相连的，朝外的方向在这里定（C-314）
            f.normal_update()
            if f.normal.dot(out) < 0:
                f.normal_flip()
        return k._obj('number', bm, mat, 0, smooth=80, wound=True)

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
        g = 1 + (w - 1) * .6
        rows = [(u, x * g, f * g, (q[0] if q else f) * g) for u, x, f, *q in ((-.17, .03, .03), (-.1, .062, .062), (.02, .082, .082), (.2, .084, .086), (.45, .078, .08), (.72, .072, .07), (.9, .068, .072, .068), (1.0, .068, .074, .06), (1.12, .07, .068, .07), (1.35, .068, .064), (1.6, .062, .058), (1.76, .058, .056), (1.84, .056, .054), (1.9, .042, .04))]

        def folds(u, q, a, N, bend):
            inn = max(0, -math.sin(a))
            d = math.exp(-((u - 1) / .24) ** 2) * inn * bend * .02 * crease(q / .042 + N * .5)          # 肘窝挤出来的几道横褶
            d += .013 * ramp(u, .1, .3) * (1 - ramp(u, 1.45, 1.6)) * (1 - .6 * inn) * crease(q / .125 + a / TAU + N * .8)      # 大臂、小臂上斜着绕的长褶
            return d + .009 * (.65 + .6 * math.sin(a + 2)) * ramp(u, 1.45, 1.65) * (1 - ramp(u, 1.8, 1.86)) * crease(q / .056 + .5 * math.sin(a + 1) + N * 1.2)      # 袖口堆起来的褶
        L.skin(k, rows, folds, 'w.cloth', 'sleeve', self.rnd.random())
        loft(k, [L.ring(u, r, r, r, 16, 2.3) for u, r in ((1.8, .046), (1.815, .052), (1.9, .05), (1.99, .043), (2.02, .041), (2.03, .036))], 'w.boot', 'cuff', smooth=40)
        self.belt(L, 1.9, .05, .05, .02, 'w.dark', 'cuff.strap')
        # 护肩：一块扣住肩头的厚壳，下面接一块盖住大臂的护板；和坦克同一个军绿，看得见板边
        o = self.T.to_3x3() @ V((s, 0, 0))
        T = L.at(.1)[1]
        M = frame(L.at(.1)[0], o - T * o.dot(T), -T)
        cap = [(-.092, .05), (-.056, .108), (.056, .108), (.092, .05), (.096, -.035), (.068, -.078), (-.068, -.078), (-.096, -.035)]
        out = lambda x, y, d: d - abs(x) * .42 - max(0, y - .03) * .75
        self.wedge(M, [(x, y, out(x, y, .055)) for x, y in cap] + [(x * .98, y, out(x, y, .14)) for x, y in cap] + [(x * .62, y, out(x * .62, y, .147)) for x, y in ((-.07, .045), (.07, .045), (.066, -.05), (-.066, -.05))], 'w.armor', .014, 'shoulder')
        low = [(-.066, -.06), (.066, -.06), (.06, -.14), (.036, -.172), (-.036, -.172), (-.06, -.14)]
        self.wedge(M, [(x, y, .05 * g - abs(x) * .4) for x, y in low] + [(x, y, .136 * g - abs(x) * .4) for x, y in low], 'w.armor', .012, 'shoulder.low')
        self.belt(L, .52, .087 * g, .087 * g, .026, 'w.dark', 'shoulder.strap')
        # 肘垫：外壳加一圈带子
        M = L.mat4(1.0)
        self.wedge(M, [(x, y, z) for x, y, z in ((-.042, .05, .046), (.042, .05, .046), (-.052, 0, .054), (.052, 0, .054), (-.04, -.052, .046), (.04, -.052, .046), (-.034, .044, .075), (.034, .044, .075), (-.042, 0, .084), (.042, 0, .084), (-.032, -.046, .075), (.032, -.046, .075), (-.018, .014, .096), (.018, .014, .096), (-.018, -.018, .096), (.018, -.018, .096))], 'w.plate', .01, 'elbow')
        for u in (.86, 1.16):
            self.belt(L, u, .073, .075, .022, 'w.dark', 'elbow.strap')
        return L

    def belt(self, L, u, x, f, h, mat, name, t=.006, q=None):
        """肢体上的一圈带子：宽 h 米，厚 t。"""
        d = h / 2 / (L.l1 if u < 1 else L.l2)
        q = q or f
        return loft(self.k, [L.ring(u + a * d, x + b, f + b, q + b, 20, 2.3) for a, b in ((-1, -.012), (-1, t), (1, t), (1, -.012))], mat, name, smooth=40)

    def leg(self, s, foot, toe, pole=(0, 0, 1), heel=0, tilt=0):
        """foot：脚踝在地上的位置 (x, z)；toe：脚尖外撇多少弧度；heel：脚踝比平站高多少；tilt：脚掌往前翻多少弧度（跪姿的后脚）。"""
        k, w = self.k, 1 + (self.wide - 1) * .5
        a = self.P @ V((s * .098 * w, RT['hip'], 0))
        an = self.G @ V((foot[0], .105 + heel, foot[1]))
        fwd = self.G.to_3x3() @ V((math.sin(toe), 0, math.cos(toe)))
        b, c = ik(a, an, RT['thigh'], RT['shin'], fwd + self.G.to_3x3() @ V((s * .12, 0, 0)))
        L = Limb(a, b, c, fwd, .12)
        rows = [(u, x * w, f * w, q * w) for u, x, f, q in ((-.06, .1, .1, .115), (.1, .112, .112, .124), (.3, .11, .114, .118), (.55, .102, .106, .106), (.8, .092, .094, .09), (.95, .088, .092, .078), (1.05, .086, .09, .078), (1.2, .09, .078, .1), (1.36, .092, .08, .104), (1.5, .096, .088, .104), (1.58, .092, .086, .098), (1.64, .072, .068, .074), (1.68, .058, .056, .06))]

        def folds(u, q, a, N, bend):
            back = max(0, -math.sin(a))
            d = math.exp(-((u - 1) / .2) ** 2) * back * (.35 + bend) * .02 * crease(q / .05 + N * .5)       # 膝窝
            d += .02 * ramp(u, .02, .2) * (1 - ramp(u, .72, .86)) * crease(q / .17 - s * a / TAU + N * .8)                # 大腿：从裆往外斜下来的长褶
            d += .009 * ramp(u, 1.12, 1.24) * (1 - ramp(u, 1.36, 1.46)) * crease(q / .12 + s * a / TAU + N * .7)
            return d + .015 * (.6 + .5 * math.sin(a - 1)) * ramp(u, 1.3, 1.46) * (1 - ramp(u, 1.58, 1.64)) * crease(q / .085 + .55 * math.sin(a + 1) + N * 1.3)      # 裤脚塞进靴子，堆两道
        L.skin(k, rows, folds, 'w.cloth', 'trouser', self.rnd.random(), 32, .0095)
        loft(k, [L.ring(u, x, f, q, 20, 2.3) for u, x, f, q in ((1.58, .064, .064, .072), (1.59, .073, .073, .081), (1.64, .074, .073, .081), (1.72, .069, .07, .074), (1.86, .064, .07, .068), (1.97, .061, .072, .066), (2.08, .056, .068, .062))], 'w.boot', 'boot.shaft', smooth=40)
        self.belt(L, 1.63, .073, .072, .026, 'w.dark', 'boot.strap', q=.08)
        # 靴子：厚胶底分前掌和后跟，鞋面圆的，前头一块护头
        F = Matrix.Translation(an) @ frame((0, 0, 0), fwd, (0, 1, 0)).to_3x3().to_4x4() @ Matrix.Rotation(tilt, 4, 'X') @ Matrix.Translation((0, -.105, 0))
        self.prism(F, [(x, 0, z) for x, z in ((-.046, .02), (.046, .02), (.049, .07), (.059, .13), (.052, .195), (.022, .222), (-.024, .222), (-.05, .195), (-.057, .13), (-.049, .07))], (0, .034, 0), 'w.hole', .012, 'sole')
        self.prism(F, [(x, 0, z) for x, z in ((-.036, -.094), (.036, -.094), (.046, -.07), (.045, .0), (-.045, .0), (-.046, -.07))], (0, .038, 0), 'w.hole', .012, 'sole.heel')
        self.prism(F, [(x, .02, z) for x, z in ((-.04, -.085), (.04, -.085), (.044, .06), (.05, .13), (-.05, .13), (-.044, .06))], (0, .02, 0), 'w.hole', 0, 'sole.mid')

        def sec(z, hw, y):
            return [F @ V((hw * math.copysign(abs(math.cos(t)) ** .75, math.cos(t)), .034 + (y - .034) * max(0, math.sin(t)) ** .8, z)) for t in (i / 13 * math.pi for i in range(14))]
        loft(k, [sec(-.092, .03, .085), sec(-.086, .04, .12), sec(-.05, .05, .15), (sec(.02, .05, .155)), sec(.06, .05, .13), sec(.1, .053, .105), sec(.14, .055, .092)], 'w.boot', 'boot', smooth=45)
        loft(k, [sec(.128, .058, .098), sec(.134, .06, .102), sec(.175, .055, .092), sec(.205, .04, .074), sec(.22, .022, .055)], 'w.plate', 'boot.toe', smooth=45)
        # 护膝：外面一块带折面的厚板，上下两条带子
        M = L.mat4(1.0)
        out = [(-.05, .088), (.05, .088), (.068, .025), (.06, -.07), (.034, -.115), (-.034, -.115), (-.06, -.07), (-.068, .025)]
        sink = .016 * min(1, L.d1.angle(L.d2) / 1.5)                                        # 弯着的膝盖布面往里收，护膝跟着贴进去
        dip = lambda x, y: abs(x) * .5 + (.014 if y < -.08 else 0) + sink
        self.wedge(M, [(x * .9 * w, y * .9, .02 * w - dip(x, y)) for x, y in out] + [(x * w, y, .106 * w - dip(x, y)) for x, y in out] + [(x * w, y, .122 * w - sink) for x in (-.028, .028) for y in (.052, -.04)], 'w.plate', .016, 'knee')
        for u in (.84, 1.22):
            self.belt(L, u, .092 * w, .094 * w, .034, 'w.dark', 'knee.strap', q=.1 * w)
        # 大腿外侧的裤袋：鼓的一只大袋，盖子压着
        o = self.P.to_3x3() @ V((s, 0, 0))
        p, T, *_ = L.at(.46)
        M = frame(p, o - T * o.dot(T), -T)
        self.wedge(M, [(x * a, y, z * w) for a in S for x, y, z in ((.07, .085, .088), (.066, .07, .134), (.078, -.09, .086), (.07, -.085, .15), (.05, -.1, .1))], 'w.cloth', .02, 'pocket')
        self.wedge(M, [(x * a, y, z * w) for a in S for x, y, z in ((.076, .1, .09), (.074, .097, .128), (.078, .03, .12), (.076, .028, .154))], 'w.dark', .014, 'flap')
        return L

    # ---------- 躯干和头 ----------
    def torso(self, hip=True):
        k, T, P, w = self.k, self.T, self.P, self.wide
        h = lambda y: .97 - (.97 - y) * (.97 - RT['hem']) / .17
        pleat = lambda y, a, N: .008 * crease(a / TAU * 9 + N * 1.1) * ramp(y, 1.0, .9)                 # 衣摆的竖褶，少而大
        self.drape(P, [(h(.79), .176, .128, .14), (h(.84), .186, .138, .15), (h(.9), .185, .134, .146), (.97, .172, .122, .128), (1.02, .16, .114, .112)], 'w.cloth', pleat, wide=w, name='skirt')
        self.drape(T, [(1.0, .158, .11, .107), (1.12, .168, .117, .114), (1.26, .188, .13, .127), (1.37, .194, .124, .132), (1.43, .174, .102, .117), (1.475, .115, .076, .096), (1.51, .078, .064, .076)], 'w.cloth', lambda y, a, N: .008 * crease(y / .06 + .4 * math.sin(a * 2) + N) * (1 - ramp(y, 1.3, 1.4)), wide=w, name='jacket')
        # 防弹背心：深一档的布，比上衣厚出一圈；两侧各一块侧甲
        self.rings(T, [(1.04, .168, .128, .125), (1.046, .186, .148, .142), (1.2, .2, .165, .155), (1.33, .196, .168, .16), (1.4, .16, .155, .15), (1.41, .142, .138, .135)], 'w.dark', 20, 3.0, 0, wide=w, name='vest')
        for s in S:
            self.wedge(T, [(s * x * w, y, z) for x, y, z in ((.185, 1.07, -.085), (.185, 1.07, .085), (.19, 1.25, -.08), (.19, 1.25, .08), (.216, 1.085, -.075), (.216, 1.085, .075), (.222, 1.235, -.07), (.222, 1.235, .07))], 'w.dark', .016, 'side.plate')
            self.strap(T, [(s * .088, 1.36, .162), (s * .094, 1.43, .142), (s * .098, 1.494, .06), (s * .098, 1.504, -.01), (s * .098, 1.474, -.095), (s * .092, 1.38, -.158)], (s * .092, 1.36, 0), .058, .026, 'w.dark', 'yoke')
        # 胸前一块厚板：和坦克同一个军绿，看得见板边，中间一道横缝
        z = lambda y: .18 + .007 * (1.3 - y) / .1
        pts = [(-.112 * w, 1.2), (.112 * w, 1.2), (.136 * w, 1.235), (.132 * w, 1.34), (.088 * w, 1.408), (-.088 * w, 1.408), (-.132 * w, 1.34), (-.136 * w, 1.235)]
        self.chest = k.plate([T @ V((x, y, z(y) + .034)) for x, y in pts], T.to_3x3() @ V((0, 0, -.06)), 'w.armor', .02, [(T @ V((-.2, 1.325, z(1.325) + .034)), T @ V((.2, 1.325, z(1.325) + .034)))], .008, 'w.hole', .014, 'chest')
        # 三只弹匣袋：露出弹匣底，盖带压着
        for i in (-1, 0, 1):
            M = T @ Matrix.Translation((i * .094 * w, 1.115, .162 - abs(i) * .014)) @ Matrix.Rotation(i * .3, 4, 'Y') @ Matrix.Rotation(-.04, 4, 'X')
            self.box(M, (0, -.005, .034), (.082, .14, .068), 'w.dark', .018, name='pouch')
            self.box(M, (0, .074, .034), (.058, .04, .04), 'w.plate', .01, name='pouch.mag')
            self.wedge(M, [(x, y, q) for x in (-.021, .021) for y, q in ((.098, .0), (.1, .062), (.02, .066), (.02, .076), (.095, .072))], 'w.web', .006, 'pouch.flap')
        self.rings(P, [(.968, .178, .13, .13), (.972, .19, .141, .141), (1.026, .186, .137, .137), (1.03, .174, .125, .125)], 'w.boot', 24, 2.6, 0, wide=w, name='belt')
        self.box(P, (0, 1.0, .144), (.066, .05, .02), 'w.plate', .012, name='buckle')
        for s, a, hh, d, bw in ((1, .3, .15, .085, .1), (-1, .15, .13, .075, .11), (-1, -.95, .16, .09, .12)):
            if a == .3 and not hip:
                continue
            M = P @ Matrix.Rotation(s * (math.pi / 2 - a), 4, 'Y') @ Matrix.Translation((0, .945, (.182 * w if abs(a) < .5 else .16)))
            self.box(M, (0, -.01, d / 2), (bw, hh, d), 'w.dark', .02, .95, name='belt.pouch')
            self.box(M, (0, hh / 2 - .035, d / 2 + .005), (bw + .008, .052, d + .01), 'w.dark', .014, name='belt.flap')
            self.box(M, (0, hh / 2 - .065, d + .012), (.022, .06, .008), 'w.web', .004, name='belt.tab')
        # 水壶：左后腰，扁圆的一只，布套托着，盖子有链
        M = P @ Matrix.Rotation(math.pi / 2 + .85, 4, 'Y') @ Matrix.Translation((0, .93, .165))
        loft(k, [[M @ V((x, y, zz + .05)) for x, zz in oval(a, b, b * .8, 20, 2.3)] for y, a, b in ((-.09, .045, .03), (-.08, .062, .044), (.04, .066, .046), (.062, .05, .036), (.075, .022, .02))], 'w.web', 'canteen', smooth=50)
        self.lathe(M, (0, .07, .05), (0, 1, 0), [(.021, 0), (.024, .005), (.024, .028), (.02, .033)], 'w.boot', 14, 30, name='canteen.cap')
        loft(k, [[M @ V((x, y, zz + .05)) for x, zz in oval(.071, .051, .042, 20, 2.3)] for y in (-.03, .0)], 'w.dark', 'canteen.strap', smooth=50)
        # 立领、脖套
        self.drape(T, [(1.455, .112, .092, .108), (1.505, .104, .097, .102), (1.55, .092, .092, .094), (1.556, .07, .07, .07)], 'w.cloth', lambda y, a, N: .005 * crease(y / .035 + .5 * math.sin(a) + N), n=24, e=2.2, name='collar')

    def head(self, helm='w.helm', phones=False):
        k, H = self.k, self.HF
        wr = lambda y, a, N: .005 * crease(y / .032 + .5 * math.sin(a + 1) + N * .8) * (1 - ramp(y, 1.57, 1.6))
        out = []
        for y, w, f, b, dz in ((1.46, .07, .066, .074, -.005), (1.5, .064, .064, .07, 0), (1.53, .062, .066, .068, 0), (1.55, .054, .086, .064, 0), (1.575, .057, .102, .07, 0), (1.612, .069, .101, .085, 0), (1.636, .073, .1, .092, 0), (1.645, .069, .094, .088, 0)):
            out.append([H @ V((x, y, z + dz)) for x, z in oval(w, f, b, 24, 2.15)])
        loft(k, out, 'w.dark', 'gaiter', smooth=50)                                          # 脖套拉到鼻尖，上面露出鼻梁、眼睛和眉骨（ART-863）
        loft(k, [[H @ V((x, y, z)) for x, z in oval(w, f, b, 24, 2.15)] for y, w, f, b in ((1.63, .068, .093, .088), (1.655, .072, .094, .092), (1.672, .073, .088, .095), (1.69, .074, .09, .097), (1.705, .075, .097, .099), (1.76, .07, .09, .09))], 'w.face', 'face', smooth=60)
        loft(k, [[H @ V((x * a, y, z)) for x, z in ((-1, .088), (-.45, d), (.45, d), (1, .088))] for y, a, d in ((1.622, .019, .124), (1.64, .018, .124), (1.665, .012, .112), (1.695, .011, .1))], 'w.face', 'nose', smooth=60)
        self.wedge(H, [(x, y, z) for x in (-.02, .02) for y, z in ((1.59, .098), (1.642, .098), (1.638, .124))] + [(x, 1.636, .132) for x in (-.009, .009)] + [(0, 1.6, .118)], 'w.dark', .006, 'gaiter.nose')
        for s in S:
            self.wedge(H, [(s * x, y, z) for x, y, z in ((.018, 1.678, .09), (.032, 1.673, .09), (.05, 1.677, .078), (.048, 1.684, .08), (.032, 1.688, .092), (.018, 1.684, .094))], 'w.read', 0, 'eye.white')
            self.wedge(H, [(s * x, y, z) for x, y, z in ((.026, 1.674, .0915), (.039, 1.674, .088), (.026, 1.688, .0935), (.039, 1.688, .09), (.0325, 1.681, .0945))], 'w.hole', 0, 'eye')
            self.wedge(H, [(s * x, y, z) for x, y, z in ((.012, 1.687, .092), (.056, 1.683, .076), (.056, 1.692, .082), (.012, 1.695, .104), (.034, 1.6955, .1))], 'w.skin2', 0, 'lid')      # 上眼皮压着，累的
            self.wedge(H, [(s * x, y, z) for x, y, z in ((.012, 1.697, .098), (.056, 1.698, .082), (.054, 1.706, .086), (.012, 1.706, .104), (.034, 1.71, .102))], 'w.hole', 0, 'brow')
        # 圆盔带一圈窄檐：前高后低，两侧盖住耳朵；外面一层布罩，罩子上一圈松紧带，目镜推在盔前
        H, n = self.HH, 36

        def R(w, f, b, yf, ys, yb, fold=0):
            out = []
            for i, (x, z) in enumerate(oval(w, f, b, n, 2.12)):
                t = z / (f if z > 0 else b)
                y = ys + ((yf - ys) * max(0, (t - .15) / .85) if t > 0 else (yb - ys) * -t)
                a = (i + .5) / n * TAU
                d = 1 + fold * crease(a / TAU * 7 + 1.5 * noise.noise(V((math.cos(a), math.sin(a), y * 9))))
                out.append(H @ V((x * d, y, z * d)))
            return out
        loft(k, [R(.1, .114, .117, 1.727, 1.686, 1.66), R(.119, .147, .136, 1.717, 1.672, 1.648), R(.1225, .152, .14, 1.721, 1.677, 1.652), R(.1215, .15, .138, 1.731, 1.688, 1.663)], 'w.dark', 'helmet.rim', (False, False), smooth=40)
        shell = loft(k, [R(.121, .1495, .1375, 1.73, 1.687, 1.662), R(.1205, .143, .137, 1.739, 1.698, 1.674, .012), R(.1175, .134, .1355, 1.752, 1.718, 1.698, .022), R(.1165, .131, .135, 1.782, 1.76, 1.748, .024), R(.111, .124, .129, 1.808, 1.797, 1.788, .026), R(.097, .108, .114, 1.832, 1.828, 1.822, .02), R(.072, .08, .086, 1.85, 1.849, 1.846, .02), R(.038, .042, .045, 1.859, 1.859, 1.858, .01), R(.008, .008, .009, 1.861, 1.861, 1.861)], helm, 'helmet', (False, True), smooth=55)
        loft(k, [R(.1, .114, .117, 1.727, 1.686, 1.664), R(.095, .108, .11, 1.77, 1.75, 1.74)], 'w.hole', 'helmet.in', (False, True))
        loft(k, [R(a, b, c, 1.762 + d, 1.738 + d, 1.722 + d) for a, b, c, d in ((.11, .125, .126, -.012), (.1235, .139, .1415, -.012), (.1225, .137, .1405, .012), (.108, .123, .125, .012))], 'w.dark', 'helmet.band', (False, False), smooth=40)
        # 目镜：一条弯的框架顺着盔前包过去，两块深色镜片，中间给鼻梁让一个口
        def arc(a, y0, y1, d0, d1):
            """盔前角度 a（0 是正前）的一段断面：上下 y0、y1，离盔面 d0 到 d1。"""
            c, q = math.sin(a), math.cos(a)
            return [H @ V((c * (.121 + d), y - abs(c) * .016, q * (.136 + d))) for d, y in ((d0, y0), (d1, y0 + .004), (d1, y1 - .004), (d0, y1))]
        A = [i / 12 * 1.9 - .95 for i in range(13)]
        notch = lambda a: .012 * max(0, 1 - abs(a) / .17)
        loft(k, [arc(a, 1.738 + notch(a), 1.8, -.006, .02 if abs(a) < .9 else .012) for a in A], 'w.boot', 'goggle', smooth=30)
        for q in S:
            loft(k, [arc(q * a, 1.747 + notch(a) * .8, 1.791, .012, .024) for a in (.07, .2, .35, .5, .65, .78)], 'w.lens', 'goggle.lens', smooth=30)
            self.wedge(H, [(q * x, y, z) for x, y, z in ((.105, 1.728, .078), (.105, 1.768, .078), (.124, 1.73, .07), (.124, 1.766, .07), (.128, 1.732, .03), (.128, 1.762, .03), (.112, 1.732, .03), (.112, 1.762, .03))], 'w.plate', .008, 'goggle.clip')
            self.strap(self.HF, [(q * .096, 1.70, .02), (q * .087, 1.63, .035), (q * .063, 1.572, .066), (0, 1.546, .09)], (0, 1.62, 0), .018, .007, 'w.boot', 'chin')
            if phones:                                                                      # 只有操作员戴耳机
                self.wedge(self.HF, [(q * x, y, z) for x, y, z in ((.078, 1.632, -.034), (.078, 1.632, .034), (.078, 1.712, -.03), (.078, 1.712, .03), (.112, 1.645, -.024), (.112, 1.645, .024), (.112, 1.7, -.02), (.112, 1.7, .02))], 'w.gun', .02, 'phones')
        if phones:
            k.pipe([self.HF @ V(p) for p in ((-.1, 1.65, .02), (-.092, 1.6, .075), (-.04, 1.588, .125))], .005, 'w.gun', .02, 8, 'mic')
        # 盔侧一盏灯：在他的左前方
        M = H @ frame((.108, 1.8, .062), (.45, 0, 1), (0, 1, 0))
        self.box(M, (.012, 0, 0), (.036, .038, .064), 'w.gun', .012, name='helm.lamp')
        self.lathe(M, (.012, 0, .03), (0, 0, 1), [(.0165, 0), (.0195, .003), (.0195, .014), (.016, .014), (.016, .01)], 'w.gun', 16, 30, name='helm.lamp.ring', open_=True)
        self.lathe(M, (.012, 0, .034), (0, 0, 1), [(.0155, 0), (.0155, .006), (0, .008)], 'w.amber', 16, 40, name='helm.light')
        return shell

    def packstraps(self, z=-.15):
        for s in S:
            self.strap(self.T, [(s * .125, 1.43, z), (s * .128, 1.495, -.06), (s * .134, 1.516, .0), (s * .142, 1.476, .1), (s * .164, 1.37, .15), (s * .196, 1.22, .13), (s * .228, 1.13, .02), (s * .2, 1.07, -.1), (s * .14, 1.05, -.16)], (s * .09, 1.32, 0), .05, .016, 'w.web', 'pack.strap')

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
        self.side(M, [(.076, -.012), (.158, -.012), (.16, -.04), (.08, -.044)], .0195, G, .006, 'magwell')
        self.side(M, [(.085, -.03), (.15, -.03), (.166, -.12), (.196, -.205), (.134, -.222), (.102, -.13)], .0148, D, .008, 'mag')
        for a in (0, 1):
            self.side(M, [(.104 + a * .014, -.09 - a * .05), (.154 + a * .016, -.08 - a * .05), (.157 + a * .016, -.09 - a * .05), (.107 + a * .014, -.1 - a * .05)], .0162, G, 0, 'mag.rib')
        self.side(M, [(.13, -.228), (.202, -.208), (.2, -.194), (.128, -.214)], .0175, G, .004, 'mag.foot')
        self.side(M, [(e - .2, -.004), (e - .15, -.002), (e - .155, -.028), (e - .205, -.03)], .014, G, .006, 'foregrip')
        for s in S:
            self.side(M, [(-.085, .0), (.02, -.014), (.02, -.006), (-.085, .01)], (s * .0245, s * .0275), D, 0, 'seam')
            self.lathe(M, (s * .024, .012, -.012), (s, 0, 0), [(.007, 0), (.007, .006), (.004, .007)], D, 10, 30, name='selector')
        self.side(M, [(.12, .064), (.15, .064), (.15, .074), (.12, .074)], (.024, .046), D, .004, 'bolt')
        self.side(M, [(-.205, .03), (-.3, .036), (-.3, -.03), (-.268, -.034), (-.215, .002)], .0215, 'w.hole', 0, 'stock.gap')
        self.lathe(M, (0, .04, e - .005), (0, 0, 1), [(.0135, 0), (.0135, .07)], G, 10, 40, name='barrel')
        self.lathe(M, (0, .04, e + .035), (0, 0, 1), [(.012, 0), (.02, 0), (.024, .01), (.024, .085), (.019, .095), (.01, .095), (.01, .05)], G, 8, name='muzzle', open_=True)
        self.side(M, [(-.05, .082), (e - .06, .076), (e - .06, .088), (-.05, .094)], .012, G, .004, 'rail')
        self.side(M, [(e - .09, .084), (e - .06, .084), (e - .066, .126), (e - .078, .126)], .008, G, .004, 'front.sight')
        self.side(M, [(.01, .084), (.1, .084), (.1, .1), (.01, .1)], .017, G, .004, 'optic.foot')
        self.side(M, [(.0, .092), (.11, .092), (.125, .108), (.125, .146), (.105, .152), (.02, .152), (.0, .138)], .023, D, .012, 'optic')
        self.lathe(M, (0, .124, .1), (0, 0, 1), [(.021, 0), (.024, .006), (.024, .05), (.02, .05), (.02, .044), (0, .044)], G, 16, 30, name='optic.tube')
        self.lathe(M, (0, .124, .145), (0, 0, 1), [(.019, 0), (.019, .001), (0, .002)], 'w.lens', 16, name='lens')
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
        if not pts:
            continue
        a = g @ V(at)
        m.strap(T, [back @ a, *pts], core, .038, .009, 'w.web', 'sling')
        m.box(g, at, (.066, .03, .034), 'w.plate', .006, name='sling.ring')


def gunner(k, pos, yaw):
    """机枪手：背架上一只圆弹鼓，转管机枪挂在腰侧、枪口朝前下方，一条供弹槽从鼓接到枪。"""
    m = Man(k, 'm0', pos, yaw, {'pelvis': (-.02, -.028, 0), 'hipyaw': .1, 'torso': (.06, .3, -.03), 'head': (.1, -.16, .02), 'wide': 1.09}, 3)
    m.torso(hip=False); m.head(); m.packstraps(-.16)
    m.leg(1, (.2, .13), .28); m.leg(-1, (-.2, -.1), -.42)
    G, D = 'w.gun', 'w.plate'
    # 枪：原点在后握把
    g = big(m.B @ frame((.295, .985, .05), (-.05, -.2, 1), (0, 1, 0)))
    u, bk = RT['gun'], RT['back']
    m.side(g, [(.05, -.1), (.36, -.1), (.42, -.065), (.42, .07), (.37, .1), (.1, .1), (.05, .065)], .075, D, .03, 'gat.body')
    m.side(g, [(.1, -.075), (.33, -.075), (.36, -.05), (.36, .045), (.1, .045)], (.07, .092), G, .02, 'gat.side')
    m.side(g, [(.12, .095), (.32, .095), (.29, .15), (.14, .15)], .045, G, .02, 'gat.motor')
    m.lathe(g, (0, -.005, .41), (0, 0, 1), [(.085, 0), (.092, .01), (.092, .07), (.078, .085)], G, 28, 30, name='gat.collar')
    for i in range(3):
        a = i / 3 * TAU + .52
        m.lathe(g, (math.cos(a) * .043, math.sin(a) * .043 - .005, .48), (0, 0, 1), [(.026, 0), (.026, .5), (.0165, .5), (.0165, .4)], G, 10, 40, name='gat.barrel', open_=True)
    m.lathe(g, (0, -.005, .48), (0, 0, 1), [(.013, 0), (.013, .47)], G, 8, name='gat.core')
    for z, r, h in ((.68, .079, .034), (.89, .082, .055)):
        m.lathe(g, (0, -.005, z), (0, 0, 1), [(r - .008, 0), (r, .006), (r, h - .006), (r - .008, h)], D, 28, 30, name='gat.clamp')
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
    c0 = V((0, 1.575, -.505 - bk))
    R = .325
    m.lathe(T, c0 - ax * .12, ax, [(R - .025, 0), (R, .02), (R, .055), (R - .012, .06), (R - .012, .12), (R, .125), (R, .165), (R - .02, .185)], 'w.gun', 48, 30, name='drum')
    m.lathe(T, c0 + ax * .06, ax, [(R - .022, 0), (R - .03, .014), (.09, .022), (.082, .04), (.05, .046), (0, .046)], 'w.armor', 48, 30, name='drum.lid')
    Q = T @ frame(c0 + ax * .079, ax, (0, 0, 1))
    for i in range(5):
        M = Q @ Matrix.Rotation(i / 5 * TAU + .3, 4, 'Z')
        m.wedge(M, [(x, y, z) for x in (-.014, .014) for y, z in ((.1, -.01), (.275, -.012), (.105, .014), (.265, .008))], 'w.plate', .008, 'drum.rib')
    # 弹链：一发一节，横着排，每发两只链扣；两头各有一只导口。大件在鼓、链、枪三处，别处不加
    for s in S:                                                                             # 鼓沿两只提环
        m.box(Q, (s * .225, .18, -.06), (.05, .05, .03), D, .01, name='drum.lug')
    k.number(m.chest, '31', T @ V((-.05, 1.365, .21)), T.to_3x3() @ V((1, 0, 0)), T.to_3x3() @ V((0, 1, 0)), .052, 'w.num')      # 鼓壁有台阶，字贴上去会碎；写在胸甲上
    P = [T @ V((.235, 1.47, -.36 - bk)), T @ V((.5, 1.46, -.42 - bk)), m.B @ V((.66, .93, -.24)), g @ V((.13, .05, .2))]
    B = lambda t: P[0] * (1 - t) ** 3 + P[1] * 3 * t * (1 - t) ** 2 + P[2] * 3 * t * t * (1 - t) + P[3] * t ** 3
    line = [B(i / 200) for i in range(201)]
    far = [0]
    for p, q in zip(line, line[1:]):
        far.append(far[-1] + (q - p).length)
    n, j = round(far[-1] / .031), 0
    side = lambda t: V((1, .3, 0)).lerp(g.to_3x3() @ V((0, 0, 1)), ramp(t, .45, 1))
    for i in range(n + 1):
        want = far[-1] * i / n
        while j < 199 and far[j + 1] < want:
            j += 1
        p, d = line[j], line[j + 1] - line[j]
        M = frame(p, d, side(i / n).cross(d))                                              # x 是子弹的方向
        m.lathe(M, (-.052, 0, 0), (1, 0, 0), [(.011, 0), (.0125, .003), (.0125, .074), (.008, .084), (.0075, .094), (.002, .118)], 'w.brass', 10, 40, name='round')
        for x in (-.03, .004):
            m.box(M, (x, 0, .006), (.016, .03, .034), D if i % 2 else G, .003, name='link')
    for t, L in ((0, .07), (.985, .06)):
        p, d = B(t), B(t + .012) - B(t)
        m.box(frame(p, d, side(t).cross(d)), (0, 0, 0), (.125, .05, L), D, .012, name='feed.mouth')
    return m


def patrol(m, at, d, up, reach=.31, pole=((-1, -.6, -.55), (1, -.75, -.35)), left=True, short=0):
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
    m = Man(k, 'm1', pos, yaw, {'pelvis': (.035, -.012, 0), 'hiproll': -.05, 'torso': (.07, -.08, .045), 'head': (.16, .3, -.02), 'wide': 1.0}, 5)
    m.torso(); m.head(); m.packstraps()
    m.leg(1, (.12, .0), .2); m.leg(-1, (-.17, .15), -.38)
    g = patrol(m, (-.12, 1.15, .285), (.64, -.76, .1), (.7, .62, .12))
    hang(m, g, [(-.19, 1.4, .21), (-.176, 1.5, .1), (-.172, 1.522, .0), (-.165, 1.43, -.15)], None)
    T = m.T
    m.side(T, [(-.14, 1.02), (-.14, 1.43), (-.215, 1.43), (-.25, 1.38), (-.25, 1.02)], .17, 'w.dark', .03, 'pack')
    m.side(T, [(-.14, 1.36), (-.135, 1.45), (-.23, 1.45), (-.262, 1.39), (-.262, 1.3), (-.25, 1.3)], .176, 'w.dark', .02, 'pack.lid')
    # 筒：上头在右肩后面（和游戏同一个方向），下头在左胯外
    d = V((-.74, .67, 0)).normalized()
    c = V((.0, 1.27, -.345))
    O, D, G = 'w.dark', 'w.plate', 'w.gun'
    r = .094
    tube = m.lathe(T, c - d * .8, d, [(r, 0), (r, 1.5)], 'w.armor', 32, 30, name='tube')
    m.lathe(T, c + d * .68, d, [(r, 0), (r + .012, .01), (r + .02, .1), (r + .02, .14), (r - .006, .14), (r - .01, .03), (0, .03)], G, 32, 30, name='tube.mouth')
    m.lathe(T, c + d * .60, d, [(r, 0), (r + .004, .002), (r + .004, .05), (r, .052)], 'w.white', 32, 30, name='tube.ring')
    m.lathe(T, c - d * .8, -d, [(r, -.02), (r + .008, 0), (r + .034, .13), (r + .034, .16), (r + .012, .16), (r - .01, .04), (0, .04)], G, 32, 30, name='tube.vent')
    for q, h in ((-.52, .05), (-.1, .04), (.36, .05)):
        m.lathe(T, c + d * q, d, [(r, 0), (r + .012, .004), (r + .012, h - .004), (r, h)], D, 32, 30, name='tube.band')
    M = T @ frame(c, d, (0, 0, -1))
    m.side(M, [(.05, r - .01), (.3, r - .01), (.28, r + .06), (.2, r + .075), (.08, r + .055)], (-.03, .03), G, .016, 'tube.sight')
    m.side(M, [(-.4, r - .01), (-.16, r - .01), (-.18, r + .035), (-.38, r + .035)], (-.035, .035), D, .014, 'tube.box')
    m.stencil(tube, T @ frame(c + d * .49, (0, .0, 1), (.67, .74, 0)), '32', .11)
    k.pipe([T @ frame(c, d, (0, 0, -1)) @ V(p) for p in ((0, r, -.02), (0, r + .06, -.01), (0, r + .06, .03), (0, r, .04))], .009, G, .02, 8, 'tube.handle')
    for q in (-.12, .14):                                                                    # 包和筒之间两只托架
        M = T @ frame(c + d * q, d, (0, 0, 1))
        m.wedge(M, [(x * a, y, z) for a in S for z in (-.03, .03) for x, y in ((.05, .15), (.08, .04), (.104, -.02), (.09, .03))], D, .01, 'cradle')
    return m


def lead(k, pos, yaw, kneel=None):
    """操作员：窄而高的电台包，顶上一块板高过头盔；左前臂一块平板，低头看；步枪挂在胸前。"""
    kneel = os.environ.get('WICKPOSE') == 'kneel' if kneel is None else kneel               # 合影里单膝跪地放无人机；灰模、剪影站着
    m = Man(k, 'm2', pos, yaw, {'pelvis': (0, -.4, 0), 'hiproll': 0, 'torso': (.12, .0, -.02), 'head': (.16, -.4, 0)} if kneel else {'pelvis': (-.03, -.012, 0), 'hiproll': .045, 'torso': (.05, .05, -.03), 'head': (.3, .16, 0)}, 9)
    m.torso(); m.head(phones=True); m.packstraps()
    if kneel:
        m.leg(1, (.2, .37), .3); m.leg(-1, (-.16, -.36), -.12, heel=.135, tilt=1.2)
    else:
        m.leg(-1, (-.125, .0), -.2); m.leg(1, (.16, .15), .36)
    T, O, D, G = m.T, 'w.dark', 'w.plate', 'w.gun'
    up = -RT['down']                                                                        # 躯干往下挪了多少，天线座就加高多少：顶上那块板始终高过头盔
    m.side(T, [(-.14, 1.0), (-.14, 1.5), (-.17, 1.62), (-.35, 1.62), (-.385, 1.56), (-.385, 1.0)], .185, 'w.armor', .025, 'radio')
    for q, tx in ((1, '33'), (-1, '33')):
        o = k.objs[-1] if q == 1 else o
        m.stencil(o, T @ frame((q * .19, 1.34, -.265), (q, 0, 0), (0, 1, 0)), tx, .13)
    for y in (1.14, 1.5):                                                                   # 两道捆带
        m.side(T, [(-.15, y), (-.15, y + .03), (-.392, y + .03), (-.392, y)], .19, 'w.boot', .004, 'radio.strap')
    m.side(T, [(-.36, 1.06), (-.36, 1.5), (-.395, 1.47), (-.395, 1.09)], .14, D, .016, 'radio.back')
    for i in range(4):
        m.box(T, (0, 1.38 - i * .035, -.396), (.17, .014, .008), 'w.hole', 0, name='vent')
    m.side(T, [(-.175, 1.6), (-.335, 1.6), (-.32, 1.9 + up), (-.2, 1.9 + up)], .085, G, .02, 'mast')
    m.side(T, [(-.2, 1.64), (-.31, 1.64), (-.305, 1.8 + up), (-.205, 1.8 + up)], .098, D, .014, 'mast.plate')
    M = T @ Matrix.Translation((0, 1.945 + up, -.262)) @ Matrix.Rotation(-.3, 4, 'X')
    m.wedge(M, [(x * i, y, z) for i in S for x, y, z in ((.255, -.022, -.115), (.255, -.022, .115), (.275, .004, -.13), (.275, .004, .13), (.265, .026, -.122), (.265, .026, .122))], 'w.armor', .01, 'board')
    for x in (-.115, 0, .115):
        m.box(M, (x, .026, 0), (.012, .008, .19), D, .004, name='board.rib')
    m.box(M, (0, -.035, 0), (.13, .04, .12), G, .01, name='board.foot')
    k.pipe([T @ V(p) for p in ((-.13, 1.6, -.3), (-.14, 1.75, -.31), (-.17, 2.42 + up, -.36))], .0055, G, .05, 6, 'whip')
    m.lathe(T, (-.13, 1.6, -.3), (0, 1, 0), [(.017, 0), (.017, .09), (.009, .11)], D, 8, name='whip.base')
    k.pipe([T @ V(p) for p in ((.12, 1.5, -.37), (.185, 1.42, -.3), (.2, 1.3, -.1), (.18, 1.2, .08))], .009, 'rubber', .06, 7, 'cord')
    # 步枪斜挂在身前，枪口朝下；往右让出 14 厘米、斜 17 度，枪托不再从右手里穿过去
    g = big(T @ (frame((-.35, .98, .2), (-.36, -.3, .89), (.1, .94, .33)) if kneel else frame((-.33, .99, .285), (.391, -.926, .02), (.687, .317, .66))))
    m.rifle(g, .06)
    if kneel:
        hang(m, g, [(-.27, 1.25, -.15), (-.2, 1.46, -.09), (-.17, 1.52, .0)], [(-.3, 1.1, .3), (-.24, 1.3, .2), (-.18, 1.47, .11), (-.17, 1.52, .0)])
    else:
        hang(m, g, [(-.15, 1.4, .225), (-.04, 1.46, .18), (.07, 1.515, .06), (.1, 1.515, -.03), (.1, 1.43, -.16)], [(-.25, .86, .22), (-.262, 1.0, .08), (-.235, 1.1, -.06), (-.16, 1.16, -.17)])
    # 平板：两边各一根竖把，两只手像扶车把一样握着，屏幕朝脸；跪姿左手单手拿着，亮面往镜头这一侧斜
    N = T.to_3x3()
    n = (N @ (V((-.74, .42, -.52)) if kneel else V((0, .62, -.78)))).normalized()
    M = frame(T @ (V((.0, 1.26, .445)) if kneel else V((0, 1.225, .43))), n, N @ V((0, 1, .2)))
    X, Y, _ = (V(q) for q in M.to_3x3().transposed())
    m.box(M, (0, 0, 0), (.27, .2, .032), D, .014, name='tablet')
    m.box(M, (0, .006, .016), (.236, .16, .005), 'w.lens', 0, name='tablet.glass')
    m.box(M, (0, .11, -.004), (.12, .03, .03), G, .01, name='tablet.hood')
    for a, b, c, d in ((-.068, .055, .08, .008), (-.078, .035, .06, .008), (-.085, .015, .046, .008), (.05, .01, .075, .004), (.05, .01, .004, .075), (-.01, -.05, .19, .007)):      # 屏上几条骨白的字行和一个十字，不发光
        m.box(M, (a, b, .0192), (c, d, .0015), 'w.read', 0, name='tablet.line')
    for q in S:                                                                             # X 是他的右手边
        k.pipe([M @ V(p) for p in ((q * .13, .07, -.004), (q * .172, .07, -.004), (q * .172, -.07, -.004), (q * .13, -.07, -.004))], .013, G, .02, 10, 'tablet.grip')
        if kneel and q > 0:                                                                 # 跪姿：右手按在步枪握把上，屏幕让给镜头
            R = g.to_3x3()
            w = m.hand(g @ V((0, -.062, -.03)), R @ V((0, 1, .2)), R @ V((-.75, 0, .65)), R @ V((-.65, .25, -.75)), .018)
            m.arm(-1, w, (-1, -.15, -.35))
            continue
        w = m.hand(M @ V((q * .172, -.002, -.004)), Y, X * q - n * .15, n - Y * .3 + X * q * .2, .014)
        m.arm(-q if (X @ (N @ V((1, 0, 0)))) < 0 else q, w, ((.6 if q < 0 else -.6), -1, -.2))
    return m


def medic(k, pos, yaw):
    """医疗兵：比肩宽的浅色硬壳箱，上盖往后斜，箱顶横捆一卷担架；一只手搭在枪上，一只手攥着背带。箱子背面留空，符号等用户设计。"""
    m = Man(k, 'm3', pos, yaw, {'pelvis': (.035, -.014, 0), 'hiproll': -.045, 'torso': (.1, -.04, .03), 'head': (.06, .72, 0)}, 14)
    m.torso(); m.head('w.white'); m.packstraps()
    m.leg(1, (.125, -.02), .22); m.leg(-1, (-.16, .13), -.36)
    g = patrol(m, (-.15, 1.09, .275), (.55, -.83, .08), (.8, .55, .15), left=False)
    hang(m, g, [(-.18, 1.42, .19), (-.06, 1.46, .15), (.06, 1.505, .06), (.1, 1.5, -.03), (.1, 1.42, -.13)], [(.215, .86, .19), (.24, 1.0, .06), (.21, 1.1, -.06), (.16, 1.16, -.15)])
    T, W, D = m.T, 'w.white', 'w.plate'
    # 左手攥着左肩背带
    N = T.to_3x3()
    w = m.hand(T @ V((.176, 1.32, .19)), N @ V((-.1, 1, -.25)), N @ V((-.15, 0, 1)), N @ V((1, -.25, .1)), .017)
    m.arm(1, w, (.7, -1, -.25))
    # 箱子
    bk = RT['back']
    x, z0, z1 = .45, -.175 - bk, -.45 - bk
    m.side(T, [(z0, 1.0), (z0, 1.36), (z1 - .012, 1.36), (z1, 1.0)], x, W, .03, 'case')
    m.side(T, [(z0, 1.372), (z0, 1.62), (z0 - .1, 1.62), (z1 - .012, 1.45), (z1 - .012, 1.372)], x, W, .03, 'case.lid')
    m.side(T, [(z0 + .01, 1.34), (z0 + .01, 1.4), (z1 + .01, 1.4), (z1 + .01, 1.34)], x - .012, 'w.hole', 0, 'case.gap')
    for y in (1.03, 1.3):                                                                   # 箱体两道压筋；背面正中留空，标记等用户
        for s in S:
            m.box(T, (s * .36, y + .035, z1 - .004 - (y - 1.0) * .033), (.13, .03, .014), W, .008, name='case.rib')
    for s in S:
        for yy, zz in ((1.6, z0 - .1), (1.46, z1 - .008)):                                    # 上盖的护角
            m.wedge(T, [(s * (x + a), yy + b, zz + c) for a in (.009, -.05) for b, c in ((.03, .012), (-.035, -.016), (-.035, .05), (.03, .06))], D, .01, 'case.corner')
        m.strap(T, [(s * .27, 1.0, z0 + .02), (s * .27, .988, z1 + .03), (s * .27, 1.03, z1 - .012), (s * .27, 1.36, z1 - .024), (s * .27, 1.455, z1 - .02), (s * .27, 1.632, z0 - .1), (s * .27, 1.628, z0 - .02)], (s * .27, 1.3, -.3), .045, .009, 'w.boot', 'case.strap')
        m.box(T, (s * .27, 1.25, z1 - .032), (.062, .05, .014), D, .008, name='case.buckle')
        m.box(T, (s * .16, 1.366, z1 - .016), (.05, .07, .022), D, .01, name='latch')
        m.box(T, (s * (x + .004), 1.366, -.29 - bk), (.02, .07, .055), D, .01, name='latch')
        m.wedge(T, [(s * (x + a), y, z1 + b) for a, b in ((.009, -.012), (.009, .05), (-.06, -.012)) for y in (.99, 1.055)] + [(s * (x - .03), .99, z1 + .05)], D, .01, 'case.foot')
    m.side(T, [(-.135, 1.03), (-.135, 1.45), (-.17 - bk, 1.45), (-.17 - bk, 1.03)], .16, 'w.dark', .014, 'case.pad')
    roll = m.lathe(T, (-.42, 1.71, -.245 - bk), (1, 0, 0), [(.052, 0), (.078, .01), (.08, .1), (.075, .2), (.08, .3), (.08, .54), (.075, .64), (.08, .74), (.078, .83), (.052, .84)], 'w.cloth', 28, 40, name='stretcher')
    m.stencil(roll, T @ frame((0, 1.72, -.3 - bk), (0, .35, -1), (0, 1, 0)), '34', .085)
    for s in S:                                                                             # 卷口一圈一圈的布边
        for q in (.022, .042, .06):
            m.lathe(T, (s * .42, 1.71, -.245 - bk), (s, 0, 0), [(q - .004, 0), (q - .004, .005), (q + .004, .005), (q + .004, 0)], 'w.dark', 20, 30, name='roll.edge')
    for a in (-.42, .42):
        for y, z in ((.03, .0), (-.03, .015)):
            m.lathe(T, (a - math.copysign(.02, a), 1.71 + y, -.245 - bk + z), (math.copysign(1, a), 0, 0), [(.016, 0), (.016, .085), (.011, .09)], 'w.gun', 14, 30, name='pole')
    for a in (-.2, .2):
        m.lathe(T, (a - .024, 1.71, -.245 - bk), (1, 0, 0), [(.07, 0), (.085, .003), (.085, .045), (.07, .048)], 'w.boot', 28, 30, name='roll.strap')
        m.box(T, (a, 1.638, -.245 - bk), (.056, .05, .16), 'w.boot', .008, name='roll.seat')
        m.box(T, (a, 1.74, -.328 - bk), (.06, .044, .014), D, .008, name='roll.buckle')
    return m


def drone(k, pos, yaw, pitch=.08):
    """无人机：深灰，X 形四臂四个带罩的桨，机腹一盏琥珀小灯。"""
    m = Man.__new__(Man)
    m.k, m.rnd = k, random.Random(1)
    k.part('drone', pos)
    M = Matrix.Translation(pos) @ Matrix.Rotation(yaw, 4, 'Y') @ Matrix.Rotation(pitch, 4, 'X')
    G, D = 'w.gun', 'w.plate'
    m.wedge(M, [(i * x, y, z) for i in S for x, y, z in ((.05, .045, .1), (.075, .045, -.1), (.1, .0, .09), (.105, .0, -.13), (.06, -.04, .13), (.07, -.04, -.12), (.04, .012, .185), (.05, .02, -.18))], D, .014, 'hull')
    hull = m.wedge(M, [(i * x, y, z) for i in S for x, y, z in ((.06, .044, .07), (.066, .044, -.1), (.05, .066, .05), (.056, .066, -.085))], 'w.armor', .01, 'hump')
    for a in S:
        for b in S:
            c = V((a * .265, .035, b * .235))
            F = frame((0, 0, 0), c, (0, 1, 0))
            m.wedge(M, [tuple(F @ V((x, y, z))) for x, y, z in ((-.022, -.016, .08), (.022, -.016, .08), (-.016, .012, .08), (.016, .012, .08), (-.014, -.012, c.length), (.014, -.012, c.length), (-.01, .01, c.length), (.01, .01, c.length))], G, .008, 'arm')
            m.lathe(M, c + V((0, -.022, 0)), (0, 1, 0), [(.146, 0), (.158, .006), (.158, .04), (.15, .046), (.142, .04), (.142, .006), (.146, 0)], D, 40, 30, name='duct')
            m.lathe(M, c + V((0, -.03, 0)), (0, 1, 0), [(.022, 0), (.026, .01), (.026, .05), (.012, .066), (0, .066)], G, 20, 40, name='hub')
            for q in range(3):                                                              # 桨罩里三根撑条，罩子不是悬着的
                u = V((math.cos(q / 3 * TAU + .4), 0, math.sin(q / 3 * TAU + .4)))
                k.pipe([M @ (c + u * .02 + V((0, -.012, 0))), M @ (c + u * .15 + V((0, -.012, 0)))], .0045, G, .01, 6, 'duct.spoke')
                R = Matrix.Translation(c) @ Matrix.Rotation(q / 3 * TAU + a * .5 + b, 4, 'Y')
                m.wedge(M, [tuple(R @ V(p)) for p in ((-.01, .02, .02), (.012, .026, .02), (-.016, .018, .138), (.014, .026, .138), (.012, .023, .02), (.014, .023, .138))], 'w.boot', 0, 'blade')
    m.lathe(M, (0, -.04, .06), (0, -1, 0), [(.04, 0), (.04, .012), (.034, .044), (.018, .056), (0, .06)], G, 24, 40, name='eye')
    m.lathe(M, (0, -.066, .08), (0, -.2, 1), [(.02, 0), (.02, .02), (.016, .02), (.016, .016), (0, .016)], 'w.lens', 20, 30, name='lens')
    m.box(M, (0, -.05, .13), (.06, .03, .03), G, .01, name='belly.case')
    m.box(M, (0, -.05, .147), (.042, .017, .008), 'w.amber', 0, name='belly')
    m.stencil(hull, M @ frame((0, .06, -.02), (0, 1, 0), (0, 0, -1)), '33', .075)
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
    posed = spots is None                                                                   # 合影：操作员跪着
    if spots is None:
        spots, air = BESIDE if tank else SQUAD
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
        f(k, p, yaw, **({'kneel': True} if f is lead and posed else {}))
        out.append(k.objs[a:])
    a = len(k.objs)
    drone(k, *air)
    out.append(k.objs[a:])
    if MISS:
        print('LOG 够不着', MISS)
    return out


TANK = (.866, (0, 0, 0), 0)


def beside(sx, near, yaw, az=.768):
    """和坦克同框时的站位：sx 画面往右多少米，near 往镜头多少米（镜头在车头左前 44 度）。"""
    return ((sx * math.cos(az) + near * math.sin(az), 0, -sx * math.sin(az) + near * math.cos(az)), yaw + az)


BESIDE = ([beside(4.0, 3.0, -.1), beside(5.0, 2.3, .3), beside(6.2, 2.2, 1.25), beside(7.4, 2.0, -2.05)], ((beside(6.3, 1.7, 0)[0][0], 2.75, beside(6.3, 1.7, 0)[0][2]), 1.2))
# 合影：从左到右是机枪手、火箭筒手、操作员（单膝跪着放无人机）、医疗兵。前后错开；医疗兵侧背着站在塔影那一边，白箱朝着太阳，衬着暗墙才认得出
SX = -4.0                                                                                   # 整队在展示台上往左挪多少：背景正好是橙条、受光的墙、塔影的硬边，隔离墩让出画面
SQUAD = ([beside(SX - 1.8, .35, -.25), beside(SX - .72, -.35, .3), beside(SX + .5, .5, 1.25), beside(SX + 1.7, -.1, -2.05)], ((beside(SX + .75, .1, 0)[0][0], 2.1, beside(SX + .75, .1, 0)[0][2]), 1.1))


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
