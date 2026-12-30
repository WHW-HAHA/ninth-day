# 第九日 · 用距离场捏人和布（C-310）。造型文件（husk_v2.py）只写骨头和尺寸，怎么变成网格都在这里；以后做别的精细人形也用它。
# 为什么不用放样：放样拼的人，肩、胯、手腕都是两截管子插在一起，像木偶；距离场把肌肉、骨头、布当成体积融在一起，再刻褶子、撕口、眼窝。
# 布一律有厚度（shell），袖口、裤脚、领口往里看是里子，不会看穿。
#   F = Field(lo, hi, h)          一块空间，h 是格子（米）
#   F.ell / F.cap / F.sweep       椭球、两头粗细不同的胶囊、顺着骨头走的筒（返回 Sweep：每个点知道自己在骨头的哪一段 u、绕着骨头的哪个角 phi，褶子和撕口按它算）
#   nets(F) → 网格；thin(网格, 三角形数) 减面；cull(…) 删掉从任何角度都看不见的面
# 坐标：z 朝上，人面朝 -Y，x 是人的左手边；phi = 0 是正前，+ 是人的左手边。
import math

import bmesh
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

TAU = math.tau
A3 = lambda v: np.array(v, np.float32)


def noise(p, seed=0):
    """三维值噪声，-1 到 1。p 是 (n, 3)，一格是 1。"""
    p = np.asarray(p, np.float32)
    i = np.floor(p).astype(np.int64)
    f = p - i
    w = f * f * (3 - 2 * f)
    M = 0xffffffff

    def H(a, b, c):
        n = ((i[:, 0] + a) * 374761393 + (i[:, 1] + b) * 668265263 + (i[:, 2] + c) * 2147483029 + seed * 1274126177) & M
        n = ((n ^ (n >> 13)) * 1274126177) & M
        return ((n ^ (n >> 16)) & 0xffff).astype(np.float32) / 32767.5 - 1
    X, Y, Z = w.T
    a = [[H(a, b, 0) * (1 - Z) + H(a, b, 1) * Z for b in (0, 1)] for a in (0, 1)]
    return (a[0][0] * (1 - Y) + a[0][1] * Y) * (1 - X) + (a[1][0] * (1 - Y) + a[1][1] * Y) * X


def smin(a, b, k):
    if k <= 0:
        return np.minimum(a, b)
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * k * .25


def pleat(x, sharp=2.):
    """褶：谷是尖的，峰是圆的，0 到 1。"""
    return 1 - np.abs(2 * (x - np.floor(x)) - 1) ** sharp


def bump(x, c, w):
    return np.exp(-((x - c) / w) ** 2)


def ramp(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def wrap(a):
    return (a + math.pi) % TAU - math.pi


class Sweep:
    """顺着骨头的筒在格子上算出来的结果；只记附近的点。"""
    def bulk(self, k):
        self.d = self.d - k
        return self


class Field:
    def __init__(self, lo, hi, h):
        self.h, self.lo = h, A3(lo)
        self.n = tuple(int(v) for v in np.ceil((A3(hi) - self.lo) / h).astype(int) + 1)
        self.d = np.full(self.n, 9., np.float32)
        self.ax = [self.lo[i] + h * np.arange(self.n[i], dtype=np.float32) for i in range(3)]

    def like(self, v=9.):
        g = Field.__new__(Field)
        g.h, g.lo, g.n, g.ax, g.d = self.h, self.lo, self.n, self.ax, np.full(self.n, v, np.float32)
        return g

    def sl(self, lo, hi):
        a = np.clip(np.floor((A3(lo) - self.lo) / self.h).astype(int), 0, self.n)
        b = np.clip(np.ceil((A3(hi) - self.lo) / self.h).astype(int) + 1, 0, self.n)
        return tuple(slice(int(x), int(max(x, y))) for x, y in zip(a, b))

    def xyz(self, s):
        return np.meshgrid(*[self.ax[i][s[i]] for i in range(3)], indexing='ij')

    def put(self, s, d, k=0., op='+'):
        a = self.d[s]
        self.d[s] = smin(a, d, k) if op == '+' else -smin(-a, d, k) if op == '-' else -smin(-a, -d, k)

    def ell(self, c, ax, r, k=.01, op='+'):
        c, r = A3(c), [float(v) for v in r]
        s = self.sl(c - max(r) - k - .02, c + max(r) + k + .02)
        P = self.xyz(s)
        q = [P[i] - c[i] for i in range(3)]
        l = [sum(q[i] * float(a[i]) for i in range(3)) for a in ax]
        k0 = np.sqrt(sum((v / w) ** 2 for v, w in zip(l, r)))
        k1 = np.sqrt(sum((v / w ** 2) ** 2 for v, w in zip(l, r)))
        self.put(s, k0 * (k0 - 1) / np.maximum(k1, 1e-6), k, op)

    def cap(self, a, b, ra, rb=None, k=.01, op='+'):
        a, b, rb = A3(a), A3(b), ra if rb is None else rb
        m = max(ra, rb) + k + .02
        s = self.sl(np.minimum(a, b) - m, np.maximum(a, b) + m)
        P = self.xyz(s)
        v = b - a
        L = float(v @ v) or 1e-9
        t = np.clip(sum((P[i] - a[i]) * v[i] for i in range(3)) / L, 0, 1)
        self.put(s, np.sqrt(sum((P[i] - a[i] - v[i] * t) ** 2 for i in range(3))) - (ra + (rb - ra) * t), k, op)

    def chain(self, pts, rs, k=.01, op='+'):
        for i in range(len(pts) - 1):
            self.cap(pts[i], pts[i + 1], rs[i], rs[i + 1], k, op)

    def sweep(self, J, spec, ref, soft=.18, e=2., step=.009, flat=(False, False), m=.03):
        """J 折线（关节），拐弯处磨圆 soft 段；spec 每行 (u, 半宽, 前半厚, 后半厚)，中间按平滑曲线插；ref(u) 是「前」；e 大于 2 截面更方；flat 两头是平切还是圆的。"""
        J = [Vector(p) for p in J]
        n = len(J) - 1

        def at(u):
            k = round(u)
            if 0 < k < n and abs(u - k) < soft:
                t = (u - k + soft) / (2 * soft)
                a, b, c = J[k] + (J[k - 1] - J[k]) * soft, J[k], J[k] + (J[k + 1] - J[k]) * soft
                return a.lerp(b, t).lerp(b.lerp(c, t), t)
            i = min(int(max(u, 0)), n - 1)
            return J[i].lerp(J[i + 1], u - i)
        U = [i + j / q for i in range(n) for q in [max(2, round((J[i + 1] - J[i]).length / step))] for j in range(q)] + [float(n)]
        U = np.array(U, np.float32)
        C = np.array([at(float(u)) for u in U], np.float32)
        T = np.gradient(C, axis=0)
        T /= np.linalg.norm(T, axis=1, keepdims=True)
        Fd = np.array([ref(float(u)) if callable(ref) else ref for u in U], np.float32)
        Fd -= T * (Fd * T).sum(1, keepdims=True)
        Fd /= np.linalg.norm(Fd, axis=1, keepdims=True)
        Rd = np.cross(T, Fd)
        su = np.array([q[0] for q in spec], np.float32)
        sv = np.array([q[1:4] for q in spec], np.float32)
        # 单调的平滑插值：截面沿骨头没有折角
        mm = np.zeros_like(sv)
        dv = np.diff(sv, axis=0) / np.diff(su)[:, None]
        mm[1:-1] = np.where(dv[1:] * dv[:-1] > 0, 2 * dv[1:] * dv[:-1] / (dv[1:] + dv[:-1] + 1e-9), 0)
        mm[0], mm[-1] = dv[0], dv[-1]

        def S(u):
            u = np.clip(u, su[0], su[-1])
            i = np.clip(np.searchsorted(su, u, side='right') - 1, 0, len(su) - 2)
            w = (su[i + 1] - su[i])[..., None]
            t = ((u - su[i])[..., None]) / w
            return sv[i] * (1 + 2 * t) * (1 - t) ** 2 + mm[i] * w * t * (1 - t) ** 2 + sv[i + 1] * t * t * (3 - 2 * t) + mm[i + 1] * w * t * t * (t - 1)
        R = S(U).max(1) + m
        s = self.sl((C - R[:, None]).min(0), (C + R[:, None]).max(0))
        ax = [self.ax[i][s[i]] for i in range(3)]
        shape = tuple(len(a) for a in ax)
        best, idx = np.full(shape, 1e9, np.float32), np.full(shape, -1, np.int16)
        for i in range(len(U)):
            b = tuple(slice(int(np.searchsorted(ax[j], C[i, j] - R[i])), int(np.searchsorted(ax[j], C[i, j] + R[i]))) for j in range(3))
            d2 = ((ax[0][b[0]] - C[i, 0]) ** 2)[:, None, None] + ((ax[1][b[1]] - C[i, 1]) ** 2)[None, :, None] + ((ax[2][b[2]] - C[i, 2]) ** 2)[None, None, :]
            w = d2 < best[b]
            best[b] = np.where(w, d2, best[b])
            idx[b] = np.where(w, i, idx[b])
        o = Sweep()
        o.m = idx >= 0
        i = idx[o.m].astype(int)
        g = np.nonzero(o.m)
        o.p = np.stack([ax[j][g[j]] for j in range(3)], 1)
        q = o.p - C[i]
        a, x, y = (q * T[i]).sum(1), (q * Rd[i]).sum(1), (q * Fd[i]).sum(1)
        du = np.gradient(U) / np.maximum(np.linalg.norm(np.gradient(C, axis=0), axis=1), 1e-6)
        u = U[i] + a * du[i]
        over = np.where(u < 0, -u / du[0], np.where(u > n, (u - n) / du[-1], 0))
        o.u = u
        o.len = 1 / du[i]                                                                    # 一段 u 是多少米
        r = S(u)
        k0 = ((np.abs(x) / r[:, 0]) ** e + (np.abs(y) / np.where(y > 0, r[:, 1], r[:, 2])) ** e) ** (1 / e)
        l = np.hypot(x, y)
        d = l * (1 - 1 / np.maximum(k0, 1e-4))
        rnd = np.where(u < 0, not flat[0], not flat[1])
        o.d = np.where(over > 0, np.where(rnd, np.where(d > 0, np.hypot(d, over), np.maximum(d, over - r.min(1) * .0)), np.maximum(d, over)), d).astype(np.float32)
        o.phi = np.arctan2(x, y)
        o.s, o.shape, o.r = s, shape, r
        return o

    def lay(self, o, k=0., op='+'):
        d = np.full(o.shape, 9., np.float32)
        d[o.m] = o.d
        self.put(o.s, d, k, op)

    def even(self):
        """把数值摊平成真正的距离（椭圆筒算出来的只是近似），做布的厚度之前要做。"""
        g = np.gradient(self.d, self.h)
        self.d = self.d / np.clip(np.sqrt(g[0] ** 2 + g[1] ** 2 + g[2] ** 2), .6, 3)

    def shell(self, th, cuts, deep=.06):
        """布：cuts 是同样大小的格子，正的地方剪掉（下摆、领口、破洞）；离剪口 deep 米以内掏空，留 th 厚的布和里子，再往里是实心的。整件都掏空的话，褶子深的地方布会薄到破掉，减面就乱。"""
        self.even()
        self.solid, self.full = self.d, np.maximum(self.d, cuts.d)                           # full：实心的，减面版用
        self.d = np.maximum(self.full, np.minimum(-(self.solid + th), cuts.d + deep))

    def look(self, p, d=None):
        """在任意点读数（三线性）。"""
        d = self.d if d is None else d
        q = (np.asarray(p, np.float32) - self.lo) / self.h
        i = np.clip(np.floor(q).astype(int), 0, np.array(self.n) - 2)
        f = np.clip(q - i, 0, 1)
        o = 0
        for a in (0, 1):
            for b in (0, 1):
                for c in (0, 1):
                    o = o + d[i[:, 0] + a, i[:, 1] + b, i[:, 2] + c] * np.abs(1 - a - f[:, 0]) * np.abs(1 - b - f[:, 1]) * np.abs(1 - c - f[:, 2])
        return o

    def slope(self, p, d=None):
        e = self.h
        g = np.stack([self.look(p + v, d) - self.look(p - v, d) for v in np.eye(3, dtype=np.float32) * e], 1)
        return g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-6)


def hug(Fs, p, off, up=None):
    """把一个点推到这些体积的外面 off 米（贴着表面）。返回点和表面朝外的方向。"""
    p = A3(p)[None]
    n = A3(up or (0, 0, 1))[None]
    for _ in range(3):
        for F in Fs:
            s = getattr(F, 'solid', None)
            v = float(F.look(p, s)[0])
            if v < 1:
                g = F.slope(p, s)
                if v < off:
                    p = p + g * (off - v)
                if v < off + .03:
                    n = g
    return Vector(p[0].tolist()), Vector(n[0].tolist())


def fall(Fs, p, d, ln, n, pull=.35, off=.004, jit=0., seed=0, cling=0.):
    """一缕头发、一条带子、一条破布：从 p 朝 d 出发，每走一步往下坠一点，碰到身体就贴着滑。cling：前面几成的长度粘在 Fs[0] 上（湿头发贴着头皮），直到头皮翻到底下才离开。返回 [(点, 外法线)]。"""
    p, d = Vector(p), Vector(d).normalized()
    out = [hug(Fs, p, off)]
    st = ln / n
    pv = pull if isinstance(pull, Vector) else Vector((0, 0, -pull))                          # pull 是数就往下坠，是向量就往那边飘（跑起来的风）
    for i in range(n):
        j = Vector(noise(A3([(i * .9 + seed * 3.1, k * 5.3 + seed, seed * 1.7) for k in range(3)]), 5).tolist()) * jit
        d = (d + pv + j).normalized()
        q, nn = hug(Fs, out[-1][0] + d * st, off)
        if i < cling * n:
            for _ in range(2):
                v, g = float(Fs[0].look([q[:]])[0]), Vector(Fs[0].slope(A3([q[:]]))[0].tolist())
                if g.z > -.35 and v < .06:
                    q, nn = q - g * (v - off), g
        v = q - out[-1][0]
        d = v.normalized() if v.length > 1e-5 else d
        out.append((out[-1][0] + d * st, nn))
    return out


E8 = [(a, b, c) for a in (0, 1) for b in (0, 1) for c in (0, 1)]
E12 = [(a, b) for a in range(8) for b in range(a + 1, 8) if sum(x != y for x, y in zip(E8[a], E8[b])) == 1]


def nets(F, name='m', smooth=1, soft=False):
    """表面网：每个穿过表面的格子出一个点。返回 bpy 网格，法线朝外。"""
    d = np.clip(F.d, -3 * F.h, 3 * F.h)
    for ax in range(3) if soft else ():                                                      # 抹掉比一格还细的毛刺：留着它们，减面就减不下去，别处被迫变成大三角
        a = np.moveaxis(d, ax, 0)
        b = a.copy()
        b[1:-1] = a[1:-1] * .5 + (a[2:] + a[:-2]) * .25
        d = np.moveaxis(b, 0, ax)
    s = d < 0
    cnt = sum(s[a:F.n[0] - 1 + a, b:F.n[1] - 1 + b, c:F.n[2] - 1 + c].astype(np.int8) for a, b, c in E8)
    act = (cnt > 0) & (cnt < 8)
    I = np.stack(np.nonzero(act), 1)
    idx = np.full(act.shape, -1, np.int32)
    idx[act] = np.arange(len(I))
    v = [d[I[:, 0] + a, I[:, 1] + b, I[:, 2] + c] for a, b, c in E8]
    P, W = np.zeros((len(I), 3), np.float32), np.zeros(len(I), np.float32)
    for a, b in E12:
        m = (v[a] < 0) != (v[b] < 0)
        t = v[a][m] / (v[a][m] - v[b][m])
        P[m] += A3(E8[a]) + (A3(E8[b]) - A3(E8[a])) * t[:, None]
        W[m] += 1
    P = F.lo + F.h * (I + P / W[:, None])
    Q = []
    for ax in range(3):
        b, c = (ax + 1) % 3, (ax + 2) % 3
        lo, hi = [slice(1, -1)] * 3, [slice(1, -1)] * 3
        lo[ax], hi[ax] = slice(0, -1), slice(1, None)
        lo, hi = s[tuple(lo)], s[tuple(hi)]
        for flip, m in ((False, lo & ~hi), (True, ~lo & hi)):
            g = np.stack(np.nonzero(m), 1)
            g[:, b] += 1
            g[:, c] += 1
            q = []
            for db, dc in ((1, 1), (0, 1), (0, 0), (1, 0)):
                k = g.copy()
                k[:, b] -= db
                k[:, c] -= dc
                q.append(idx[k[:, 0], k[:, 1], k[:, 2]])
            Q.append(np.stack(q[::-1] if flip else q, 1))
    Q = np.concatenate(Q)
    if smooth:
        for _ in range(smooth):                                                              # 轻轻匀一遍，去掉格子的台阶
            N, C = np.zeros_like(P), np.zeros(len(P), np.float32)
            for i in range(4):
                a, b = Q[:, i], Q[:, (i + 1) % 4]
                np.add.at(N, a, P[b])
                np.add.at(C, a, 1)
                np.add.at(N, b, P[a])
                np.add.at(C, b, 1)
            P = P * .5 + N / np.maximum(C, 1)[:, None] * .5
    return mesh(name, P, Q)


def lump(Fs, strands, h=.0068):
    """减面版的底子：把所有零件（布当成实心的）和细长的东西融成一整个封闭的体积，再出一张网。没有里外层、没有接缝，减到多粗都不会漏。strands：[(点的列表, 粗细)]。"""
    lo = np.min([F.lo for F in Fs], 0)
    hi = np.max([F.lo + F.h * (A3(F.n) - 1) for F in Fs], 0)
    G = Field(lo - .02, hi + .02, h)
    for F in Fs:
        s = G.sl(F.lo + 2 * F.h, F.lo + F.h * (A3(F.n) - 4))
        P = np.stack([v.ravel() for v in G.xyz(s)], 1)
        G.put(s, F.look(P, getattr(F, 'full', None)).reshape([v.stop - v.start for v in s]).astype(np.float32), 0)
    for pts, w in strands:
        G.chain(pts, [w] * len(pts), k=.004)
    return G


def mesh(name, P, Q):
    me = bpy.data.meshes.new(name)
    k = Q.shape[1]
    me.vertices.add(len(P))
    me.vertices.foreach_set('co', P.astype(np.float32).ravel())
    me.loops.add(Q.size)
    me.loops.foreach_set('vertex_index', Q.astype(np.int32).ravel())
    me.polygons.add(len(Q))
    me.polygons.foreach_set('loop_start', np.arange(0, Q.size, k, dtype=np.int32))
    me.update(calc_edges=True)
    return me


def count(me):
    me.calc_loop_triangles()
    return len(me.loop_triangles)


def thin(me, target):
    n = count(me)
    if n <= target:
        return me
    o = bpy.data.objects.new('thin', me)
    bpy.context.scene.collection.objects.link(o)
    m = o.modifiers.new('d', 'DECIMATE')
    m.ratio, m.use_collapse_triangulate = target / n, True
    r = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    r.name = me.name
    bpy.data.objects.remove(o)
    return thin(r, target) if target * 1.04 < count(r) < n * .97 else r


def main(me, least=60):
    """扔掉飘着的碎渣（比 least 面还小的孤岛）。"""
    bm = bmesh.new()
    bm.from_mesh(me)
    left = set(bm.faces)
    while left:
        q = [left.pop()]
        isl = list(q)
        while q:
            for e in q.pop().edges:
                for f in e.link_faces:
                    if f in left:
                        left.discard(f)
                        q.append(f)
                        isl.append(f)
        if len(isl) < least:
            bmesh.ops.delete(bm, geom=isl, context='FACES')
    bm.to_mesh(me)
    bm.free()
    return me


def outward(bm):
    """每一块连着的面，按体积的正负把法线翻到朝外（recalc_face_normals 碰上缺一面的小盒子会猜反）。"""
    left = set(bm.faces)
    while left:
        q = [left.pop()]
        isl = list(q)
        while q:
            for e in q.pop().edges:
                for f in e.link_faces:
                    if f in left:
                        left.discard(f)
                        q.append(f)
                        isl.append(f)
        c = sum((f.calc_center_median() for f in isl), Vector()) / len(isl)
        if sum((f.calc_center_median() - c).dot(f.normal) * f.calc_area() for f in isl) < 0:
            bmesh.ops.reverse_faces(bm, faces=isl)
    bm.normal_update()


EYES = [Vector((math.cos(a) * math.cos(t), math.sin(a) * math.cos(t), math.sin(t))) for t in (math.radians(d) for d in (-25, -5, 12, 32, 58)) for a in (i / 14 * TAU + t * 3 for i in range(14))]


def cull(ms, ring=2):
    """删掉从任何角度（低到地面下 25 度、绕一圈）都看不见的面；看得见的往外多留 ring 圈，开口里面不会露出洞。"""
    P, T, at = [], [], 0
    for me in ms:
        me.calc_loop_triangles()
        p = np.empty(len(me.vertices) * 3, np.float32)
        me.vertices.foreach_get('co', p)
        t = np.empty(len(me.loop_triangles) * 3, np.int32)
        me.loop_triangles.foreach_get('vertices', t)
        P.append(p.reshape(-1, 3))
        T.append(t.reshape(-1, 3) + at)
        at += len(me.vertices)
    tree = BVHTree.FromPolygons(np.concatenate(P).tolist(), np.concatenate(T).tolist())
    for me in ms:
        bm = bmesh.new()
        bm.from_mesh(me)
        see = set()
        for f in bm.faces:
            n = f.normal
            c = f.calc_center_median() + n * .0015
            ps = [c] + [c.lerp(v.co + n * .0015, k) for k in ((.8,) if f.calc_area() < 2e-4 else (.4, .85)) for v in f.verts]      # 大面不能只看正中一点：从小破口里只露出一个角的，删了就是黑洞
            if any(n.dot(d) > .03 and tree.ray_cast(q, d)[0] is None for q in ps for d in EYES):
                see.add(f)
        for _ in range(ring):
            see |= {g for f in see for v in f.verts for g in v.link_faces}
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if f not in see], context='FACES')
        bm.to_mesh(me)
        bm.free()
    return ms


def frame(z, y):
    """三根互相垂直的轴：给出 z 和大概的 y（前），返回 (x, y, z)。"""
    z = Vector(z).normalized()
    y = (Vector(y) - z * Vector(y).dot(z)).normalized()
    return y.cross(z), y, z


def odd(me):
    """不是正好两个面共用的边有几条：封闭的网应该是 0。"""
    bm = bmesh.new()
    bm.from_mesh(me)
    n = sum(1 for e in bm.edges if len(e.link_faces) != 2)
    bm.free()
    return n


def strip(me):
    """给导出用：三角形重新排队，一片接一片，每片的第一个点就是上一片的最后一个点。平涂的网每个三角形都要存三个点，这样排，相邻两点的差有三成是零，压缩后小两成。形状不变。"""
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    key = lambda f: tuple(round(v / .12) for v in f.calc_center_median()[::-1])
    todo = sorted(bm.faces, key=key)
    left, order, i, last = set(todo), [], 0, None
    while left:
        nxt = None
        if last:                                                                             # 先走剩下的邻居最少的那一片，少留孤岛
            c = [f for f in last.link_faces if f in left]
            if c:
                nxt = min(c, key=lambda f: (f.material_index != order[-1][1], sum(g in left for e in f.edges for g in e.link_faces)))
        if nxt is None:
            while todo[i] not in left:
                i += 1
            nxt, last = todo[i], None
        left.discard(nxt)
        v = list(nxt.verts)
        if last:
            k = v.index(last)
        else:
            k = 0
        v = v[k:] + v[:k]
        order.append((v, nxt.material_index))
        last = v[2]
    out = bpy.data.meshes.new(me.name)
    out.from_pydata([v.co[:] for v in bm.verts], [], [[q.index for q in v] for v, m in order])
    out.polygons.foreach_set('material_index', [m for v, m in order])
    for m in me.materials:
        out.materials.append(m)
    bm.free()
    return out
