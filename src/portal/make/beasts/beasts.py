# 第九日 · 街上的兽 nd3 小样（C-186）。Blender 5.3：blender -b --factory-startup -t 4 -P beasts.py -- <活> <输出目录> [采样]
# 活：ab（攻城兽 A、B 各一张近景） family（三种合影 + 坦克 + 人） game（对局俯视角昼夜 + 剪影） master（仰视逆光，和母版 06 并排用） count（只数三角形）
# 坐标：兽朝 +Y，Z 朝上，左右对称（X）。单位米。不依赖 kit.py / stage.py（那两份别人在改）；黄昏的光照抄 stage.py 的 dusk 数字。
# 一家子的规则写在 docs/play/draft/beasts/nd3_v1_* 的交付报告里：甲是一整套（头甲 → 颈肩 → 背 → 臀 → 尾刺，前一块压后一块），
# 甲下是暗红筋束，小腿是黑甲，头甲正中一道竖红光，别处不发光。
import bpy, bmesh, math, sys, os, json
from mathutils import Vector, Matrix

R = math.radians
argv = sys.argv[sys.argv.index('--') + 1:]
JOB, OUT, SAMPLES = argv[0], os.path.abspath(argv[1]), int(argv[2]) if len(argv) > 2 else 64
S = bpy.context.scene
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1.0,)


MATS = {}


def mat(name, col, rough=.6, metal=0, emit=None, power=0, spec=.5):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = lin(col)
    p.inputs['Roughness'].default_value = rough
    p.inputs['Metallic'].default_value = metal
    p.inputs['Specular IOR Level'].default_value = spec
    if emit:
        p.inputs['Emission Color'].default_value = lin(emit)
        p.inputs['Emission Strength'].default_value = power
    MATS[name] = m
    return m


mat('plate', '#121317', .62, 0, None, 0, .35)          # 黑色切面甲：比纯黑亮一点，受光面才分得出切面（母版 06 受光面约 #3a3a44）
mat('sinew', '#34171a', .55)          # 暗红筋肉
mat('sinewDark', '#1e0e10', .65)
mat('hoof', '#0e0e11', .5)
mat('glow', '#120302', .5, 0, '#ff0a04', 7)
mat('road', '#515464', .9)
mat('mark', '#b9b4a6', .85)
mat('olive', '#4a5136', .8)
mat('skin', '#2a2622', .8)
mat('flatblack', '#000000', 1, 0, '#000000', 0)


class Beast:
    def __init__(s, name, lod=False, k=1.0):
        s.name, s.lod, s.k, s.tris, s.objs = name, lod, k, 0, []
        s.root = bpy.data.objects.new(name, None)
        S.collection.objects.link(s.root)

    def _obj(s, bm, m, bevel=0):
        bmesh.ops.scale(bm, vec=(s.k, s.k, s.k), verts=bm.verts)
        me = bpy.data.meshes.new(s.name)
        bm.to_mesh(me)
        bm.free()
        me.materials.append(MATS[m])
        o = bpy.data.objects.new(s.name, me)
        S.collection.objects.link(o)
        o.parent = s.root
        me.calc_loop_triangles()
        s.tris += len(me.loop_triangles)
        if bevel and not s.lod:
            b = o.modifiers.new('b', 'BEVEL')
            b.width, b.segments, b.limit_method, b.angle_limit = bevel * s.k, 1, 'ANGLE', R(18)
        s.objs.append(o)
        return o

    def hull(s, pts, m='plate', bevel=.03, sym=False):
        pts = [Vector(p) for p in pts]
        if sym:
            pts = pts + [Vector((-p.x, p.y, p.z)) for p in pts if abs(p.x) > 1e-6]
        bm = bmesh.new()
        for p in pts:
            bm.verts.new(p)
        bmesh.ops.convex_hull(bm, input=bm.verts)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
        bmesh.ops.dissolve_limit(bm, angle_limit=R(1.5), verts=bm.verts, edges=bm.edges)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        return s._obj(bm, m, bevel)

    def pair(s, pts, m='plate', bevel=.03):
        s.hull(pts, m, bevel)
        s.hull([(-x, y, z) for x, y, z in pts], m, bevel)

    def ring(s, c, d, r, n, rot):
        c, d = Vector(c), Vector(d).normalized()
        u = Vector((1, 0, 0)) - d * d.x
        if u.length < .2:
            u = Vector((0, 1, 0)) - d * d.y
        u.normalize()
        v = d.cross(u)
        rx, ry = r if isinstance(r, tuple) else (r, r)
        return [c + u * math.cos(R(rot + 360 * j / n)) * rx + v * math.sin(R(rot + 360 * j / n)) * ry for j in range(n)]

    def seg(s, a, b, ra, rb, m='plate', n=4, rot=45, bevel=.02, extra=(), both=True):
        """一段收分的棱柱（腿、筋）；extra 是额外的尖点（肘后的刺、蹄尖）。both：左右各一根。"""
        for sx in ((1, -1) if both else (1,)):
            A, B = Vector((a[0] * sx, a[1], a[2])), Vector((b[0] * sx, b[1], b[2]))
            pts = s.ring(A, B - A, ra, n, rot) + s.ring(B, B - A, rb, n, rot) + [Vector((e[0] * sx, e[1], e[2])) for e in extra]
            s.hull(pts, m, bevel)

    def shingle(s, yf, zf, yr, zr, wf, wr, df, dr, tip=.35, lift=.2, t=.13, m='plate', bevel=.035):
        """一片瓦状的甲：脊从前（yf,zf）到后（yr,zr），两翼下垂 df、dr，后尖翘起。前一片压着后一片。"""
        L = yf - yr
        top = [(0, yf, zf), (0, yr - tip, zr + lift), (wf, yf - .15 * L, zf - df), (wr, yr + .05 * L, zr - dr)]
        if s.lod:
            pts = top + [(0, (yf + yr) / 2, min(zf, zr) - max(df, dr))]
        else:
            pts = top + [(x * .9, y + .04, z - t) for x, y, z in top]
        return s.hull(pts, m, bevel, sym=True)

    def cords(s, path, r=.08, n=4, spread=.2, turns=.6, m='sinew', both=True):
        """一束筋：n 根细条绕着一条路径拧。只在精细版里有。"""
        if s.lod:
            return
        P = [Vector(p) for p in path]
        for sx in ((1, -1) if both else (1,)):
            for i in range(n):
                cu = bpy.data.curves.new('cord', 'CURVE')
                cu.dimensions, cu.bevel_depth, cu.bevel_resolution, cu.use_fill_caps = '3D', r * s.k * (1 - .25 * (i % 2)), 1, True
                sp = cu.splines.new('NURBS')
                K = 9
                sp.points.add(K - 1)
                for j in range(K):
                    t = j / (K - 1)
                    f = t * (len(P) - 1)
                    a = min(int(f), len(P) - 2)
                    q = P[a].lerp(P[a + 1], f - a)
                    d = (P[a + 1] - P[a]).normalized()
                    u = d.cross(Vector((0, 0, 1)))
                    u = u.normalized() if u.length > .1 else Vector((1, 0, 0))
                    v = d.cross(u)
                    ph = 2 * math.pi * (i / n + turns * t)
                    w = spread * math.sin(math.pi * (.15 + .7 * t)) ** .5
                    q = q + (u * math.cos(ph) + v * math.sin(ph)) * w
                    sp.points[j].co = (q.x * sx * s.k, q.y * s.k, q.z * s.k, 1)
                sp.use_endpoint_u, sp.order_u = True, 3
                o = bpy.data.objects.new('cord', cu)
                o.data.materials.append(MATS[m if i % 3 else 'sinewDark'])
                S.collection.objects.link(o)
                o.parent = s.root
                s.objs.append(o)

    def slit(s, c, n, up, w, h):
        """那一道竖直的红光：嵌在甲板里的一条细槽。"""
        c, n, up = Vector(c), Vector(n).normalized(), Vector(up).normalized()
        rt = up.cross(n).normalized()
        if s.lod:
            bm = bmesh.new()
            vs = [bm.verts.new(c + n * .02 + rt * (a * w / 2) + up * (b * h / 2)) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            bm.faces.new(vs)
            return s._obj(bm, 'glow')
        s.hull([c + n * e + rt * (a * w / 2) + up * (b * h / 2) for e in (.012, -.06) for a in (-1, 1) for b in (-1, 1)], 'glow', 0)
        s.hull([c + n * e + rt * (a * w * 1.1) + up * (b * (h / 2 + w * .55)) for e in (.004, -.07) for a in (-1, 1) for b in (-1, 1)], 'hoof', 0)   # 槽的黑边

    def place(s, x, y, deg):
        s.root.location, s.root.rotation_euler = (x, y, 0), (0, 0, R(deg))
        return s


# ------------------------------------------------------------------ 攻城兽 A：盾首（熊、野牛的骨架：肩高臀低，头压在肩下）
def siege_a(lod=False):
    b = Beast('siegeA', lod, .9)
    b.hull([(0, 1.0, 3.05), (0, -.6, 2.6), (.95, 1.6, 2.55), (1.0, 1.4, 1.25), (.6, 1.6, .95), (.9, -.6, 2.35), (.85, -.8, 1.35), (.5, -.6, 1.1)], 'sinewDark', 0, True)
    b.hull([(0, -1.5, 2.55), (0, -2.9, 1.9), (.9, -.6, 2.35), (.85, -.8, 1.35), (.7, -2.6, 2.1), (.6, -2.7, 1.45)], 'sinewDark', 0, True)
    b.hull([(.62, 1.5, 2.65), (.62, 1.5, 1.35), (.42, 2.75, 2.1), (.42, 2.75, 1.2)], 'sinewDark', 0, True)
    # 盾首：一面往下收的楔形厚板，挂在头骨前面，顶到墙上的就是它。红光嵌在正中那条朝前上方的窄面里
    b.hull([(.2, 3.05, 2.75), (1.05, 2.72, 2.55), (.2, 3.45, 1.6), (1.22, 3.0, 1.6), (.2, 3.12, .48), (.45, 2.92, .55), (.9, 2.45, 2.4), (1.0, 2.55, 1.5), (.3, 2.65, .7)], 'plate', .05, True)
    b.slit((0, 3.25, 2.175), (0, 1.15, .4), (0, -.4, 1.15), .11, .95)
    b.shingle(3.0, 2.85, 1.9, 3.3, 1.0, 1.35, .3, .55, .45, .1)
    b.shingle(2.1, 3.4, .3, 3.7, 1.5, 1.7, .8, 1.15, .85, .12, .16)                                                     # 肩峰：全身最高最宽的一片
    b.shingle(.5, 3.3, -1.1, 2.9, 1.35, 1.15, .7, .75, .7, .1)
    b.shingle(-.9, 2.8, -2.3, 2.4, 1.05, .85, .6, .6, .6, .1)
    b.pair([(1.3, .25, 2.7), (1.22, -.95, 2.55), (1.28, -.35, 1.45), (1.1, .25, 2.5), (1.05, -.95, 2.4), (1.1, -.35, 1.6)], 'plate', .035)   # 肋甲两片：往下收成尖，片和片之间露筋
    b.pair([(1.12, -1.05, 2.5), (.98, -2.1, 2.3), (1.05, -1.6, 1.5), (.95, -1.05, 2.3), (.85, -2.1, 2.15), (.9, -1.6, 1.65)], 'plate', .035)
    b.hull([(0, -2.1, 2.5), (.5, -2.2, 2.2), (0, -2.2, 1.95), (0, -4.0, 2.3)], 'plate', .03, True)                      # 尾刺
    b.pair([(1.5, 2.0, 2.9), (1.8, 1.7, 2.6), (1.78, .5, 2.7), (1.5, .3, 2.95), (1.66, 1.2, 1.45), (1.4, 1.2, 1.7)], 'plate', .04)   # 肩甲：往下收成一个尖
    Sh, E, W, F = (1.15, 1.2, 2.3), (1.32, .9, 1.4), (1.32, 1.2, .55), (1.32, 1.2, 0)
    b.seg(Sh, E, (.42, .52), (.36, .42), 'sinew', 5, 0, 0)
    b.seg((1.32, .88, 1.6), W, (.46, .54), (.4, .46), 'plate', 4, 45, .04, [(1.36, .38, 2.1)])
    b.seg(W, F, (.42, .48), (.54, .62), 'plate', 4, 45, .04, [(1.32, 2.0, 0), (1.32, 1.8, .28)])
    H, Kn, Hk, Ft = (.8, -2.2, 1.95), (.98, -1.7, 1.15), (.98, -2.65, .7), (.98, -2.5, 0)
    b.seg(H, Kn, (.4, .56), (.3, .36), 'sinew', 5, 0, 0)
    b.seg(Kn, Hk, (.26, .3), (.2, .24), 'sinewDark', 4, 45, 0)
    b.seg((.98, -2.68, .85), Ft, (.3, .34), (.38, .46), 'plate', 4, 45, .035, [(1.0, -3.1, 1.35), (.98, -1.95, 0)])
    b.cords([(1.05, 1.35, 2.95), (1.42, 1.1, 2.05), (1.36, .92, 1.55)], .1, 5, .3)
    b.cords([(.9, 1.35, 1.3), (1.0, .2, 1.22), (.82, -1.6, 1.42)], .1, 3, .16)
    b.cords([(1.0, .6, 2.35), (1.02, -.6, 2.12), (.86, -2.0, 2.02)], .09, 3, .14)
    b.cords([(.5, 1.6, 2.5), (.56, 2.3, 2.1), (.62, 2.75, 1.7)], .08, 3, .16)
    b.cords([(.85, -2.0, 2.2), (1.08, -1.9, 1.6), (1.02, -1.75, 1.12)], .085, 4, .26)
    return b


# ------------------------------------------------------------------ 攻城兽 B：高脚（把母版 06 缩到街上：身子架得高，腿外撇，甲片竖着翘）
def siege_b(lod=False):
    b = Beast('siegeB', lod, .85)
    b.hull([(0, .2, 4.0), (0, 1.5, 3.75), (0, -1.8, 3.3), (.7, 1.4, 3.5), (.75, .2, 3.2), (.55, -1.8, 3.0), (.45, 1.2, 2.7), (.5, 0, 2.5), (.35, -1.7, 2.6)], 'sinewDark', 0, True)
    b.hull([(.4, 1.4, 3.7), (.4, 1.3, 2.9), (.3, 2.4, 3.6), (.3, 2.3, 3.0)], 'sinewDark', 0, True)
    b.hull([(.17, 2.5, 3.8), (.72, 2.3, 3.75), (.17, 2.98, 2.9), (.62, 2.5, 2.9), (.08, 2.72, 1.6), (.5, 2.0, 3.5), (.3, 2.3, 2.6)], 'plate', .045, True)   # 面甲：往下的长楔
    b.slit((0, 2.74, 3.35), (0, .85, .48), (0, -.48, .85), .1, .8)
    b.shingle(2.55, 3.9, 1.5, 4.1, .7, .95, .3, .5, .5, .15)
    b.shingle(1.7, 4.15, .1, 4.4, 1.0, 1.1, .6, .8, .9, .22, .15)
    b.shingle(.3, 4.2, -1.0, 3.9, .95, .8, .6, .6, .8, .22)
    b.shingle(-.8, 3.8, -2.0, 3.45, .7, .55, .5, .4, .7, .22)
    b.hull([(0, -1.9, 3.5), (.45, -2.0, 3.2), (0, -2.0, 3.0), (0, -4.7, 3.6)], 'plate', .03, True)
    Sh, K, F = (.7, 1.2, 3.3), (1.5, 1.95, 2.45), (1.9, 2.45, 0)                                                         # 前腿：肩 → 肘 → 一根长的黑甲小腿
    b.seg(Sh, K, (.32, .4), (.26, .3), 'sinew', 5, 0, 0)
    b.seg((1.46, 1.9, 2.72), F, (.34, .46), (.2, .27), 'plate', 4, 45, .04, [(1.42, 1.6, 3.3), (1.9, 3.0, 0)])
    b.cords([Sh, (1.15, 1.6, 2.95), K], .075, 5, .24)
    Sh, K, Hk, F = (.6, -1.6, 3.1), (1.25, -1.7, 2.3), (1.68, -3.0, 1.8), (1.9, -3.0, 0)                                  # 后腿：髋 → 膝朝前 → 跗朝后 → 蹄，兽的折法
    b.seg(Sh, K, (.34, .46), (.25, .3), 'sinew', 5, 0, 0)
    b.seg(K, Hk, (.2, .25), (.16, .2), 'sinew', 4, 45, 0)
    b.seg((1.66, -3.02, 2.0), F, (.28, .36), (.18, .25), 'plate', 4, 45, .04, [(1.66, -3.5, 2.6), (1.9, -2.5, 0)])
    b.cords([Sh, (.95, -1.6, 2.75), K], .075, 5, .26)
    b.cords([K, (1.5, -2.4, 2.1), Hk], .05, 3, .12)
    if not lod:                                                                               # 小腿旁的细撑（母版 06 的腿上有）
        b.seg((1.72, 2.05, 1.9), (2.12, 2.6, 0), (.07, .1), (.05, .07), 'plate', 4, 45, 0)
    b.cords([(.4, 1.3, 2.85), (.5, 0, 2.5), (.38, -1.6, 2.7)], .09, 4, .2)
    b.cords([(.35, 1.5, 3.3), (.4, 2.0, 3.2), (.42, 2.35, 3.0)], .07, 3, .14)
    return b


# ------------------------------------------------------------------ 冲阵兽：犁头（野猪、水牛的骨架：头低过肩，前重后轻；俯视是一个朝前的尖三角）
def charger(lod=False):
    b = Beast('charger', lod, 1.0)
    b.hull([(0, .5, 1.72), (0, .6, .5), (.56, .9, 1.5), (.6, .7, .62), (.5, -.3, 1.3), (.45, -.3, .68)], 'sinewDark', 0, True)
    b.hull([(.5, -.3, 1.3), (.45, -.3, .68), (.3, -1.4, 1.15), (.27, -1.4, .72), (0, -1.55, 1.0)], 'sinewDark', 0, True)
    # 犁头：头甲往前收成一条刃，正中留一条朝前上方的窄面嵌红光
    b.hull([(.07, 2.0, .5), (.08, 1.3, 1.42), (.6, 1.0, 1.2), (.52, 1.05, .6), (0, 1.25, .34), (.42, .8, 1.35)], 'plate', .03, True)
    b.slit((0, 1.62, 1.0), (0, .92, .7), (0, -.7, .92), .06, .5)
    b.shingle(1.3, 1.5, .2, 1.88, .55, .9, .25, .6, .3, .16, .09)
    b.shingle(.35, 1.65, -.7, 1.42, .68, .5, .45, .35, .3, .16, .08)
    b.shingle(-.6, 1.36, -1.3, 1.2, .42, .27, .25, .2, .25, .12, .07)
    b.hull([(0, -1.25, 1.22), (.2, -1.3, 1.05), (0, -1.3, .92), (0, -2.1, 1.1)], 'plate', .02, True)
    b.seg((.55, .7, 1.0), (.62, .5, .62), (.2, .26), (.17, .2), 'sinew', 4, 0, 0)
    b.seg((.62, .5, .7), (.62, .72, 0), (.2, .24), (.22, .27), 'plate', 4, 45, .02, [(.64, .28, .95), (.62, 1.08, 0)])
    b.seg((.38, -1.1, .95), (.46, -.8, .58), (.17, .24), (.12, .15), 'sinew', 4, 0, 0)
    b.seg((.46, -.8, .6), (.46, -1.38, .36), (.1, .12), (.09, .1), 'sinewDark', 4, 45, 0)
    b.seg((.46, -1.4, .42), (.46, -1.25, 0), (.12, .14), (.14, .18), 'plate', 4, 45, .015, [(.47, -1.6, .66)])
    b.cords([(.5, .75, 1.3), (.66, .62, .95), (.64, .5, .68)], .05, 4, .13)
    b.cords([(.5, .6, .72), (.5, -.2, .7), (.34, -1.2, .8)], .05, 3, .08)
    b.cords([(.4, -1.0, 1.1), (.5, -.9, .8), (.47, -.82, .6)], .04, 3, .1)
    return b


# ------------------------------------------------------------------ 犬：针（猎犬的骨架：窄、长、腿细；俯视是一根带尾刺的细条）
def dog(lod=False):
    b = Beast('dog', lod, .82)
    b.hull([(.14, .45, .8), (.13, .4, .44), (.1, -.1, .76), (.09, -.1, .52)], 'sinew', 0, True)
    b.hull([(.1, -.1, .76), (.09, -.1, .52), (0, -.6, .66)] if lod else [(.1, -.1, .76), (.09, -.1, .52), (.08, -.58, .72), (.07, -.58, .56)], 'sinew', 0, True)
    b.hull([(.07, .42, .78), (.06, .42, .56), (.05, .85, .82), (0, 1.12, .6)] if lod else [(.07, .42, .78), (.07, .42, .56), (.06, .85, .84), (.02, 1.15, .6), (.05, .82, .62)], 'sinewDark', 0, True)
    b.hull([(.1, .7, .9), (.03, 1.2, .64), (0, .52, 1.02), (0, .78, .8)], 'plate', .012, True)                           # 头甲：一片往后翘的刃
    b.slit((0, .99, .79), (0, .52, .5), (0, -.5, .52), .03, .26)
    b.hull([(0, .5, .86), (.17, .38, .7), (0, -.05, .9), (0, .2, .7)], 'plate', .012, True)
    b.hull([(0, 0, .82), (.11, -.1, .7), (0, -.5, .84), (0, -.2, .68)], 'plate', .012, True)
    b.hull([(0, -.5, .76), (.05, -.56, .7), (0, -.56, .62), (0, -1.15, .74)], 'plate', .01, True)                       # 尾刺
    n = 3 if lod else 4
    b.seg((.13, .38, .52), (.13, .3, .27), (.05, .07), (.035, .045), 'sinew', n, 0, 0)
    b.seg((.13, .3, .29), (.13, .4, 0), (.04, .05), (.035, .06), 'plate', n, 0, .008)
    b.seg((.1, -.5, .6), (.12, -.36, .33), (.055, .09), (.035, .045), 'sinew', n, 0, 0)
    if lod:                                                                                  # 减面版：小腿和跖骨并成一段
        b.seg((.12, -.36, .34), (.12, -.56, 0), (.035, .045), (.035, .055), 'plate', n, 0, 0)
    else:
        b.seg((.12, -.36, .34), (.12, -.6, .18), (.03, .04), (.028, .035), 'sinewDark', n, 0, 0)
        b.seg((.12, -.6, .2), (.12, -.53, 0), (.035, .04), (.035, .055), 'plate', n, 0, .008)
    b.cords([(.12, .4, .72), (.15, .36, .55), (.13, .31, .3)], .018, 3, .04)
    b.cords([(.1, -.48, .68), (.13, -.42, .5), (.12, -.37, .34)], .016, 3, .045)
    return b


def human(x, y, deg=0):
    """一个 1.75 米的士兵，只当尺子。"""
    b = Beast('man', True, 1.0)
    b.hull([(.2, .12, 1.45), (.2, -.12, 1.45), (.17, .1, .9), (.17, -.1, .9)], 'olive', 0, True)
    b.hull([(.1, .1, 1.75), (.1, -.1, 1.75), (.1, .1, 1.5), (.1, -.1, 1.5)], 'olive', 0, True)
    b.seg((.1, 0, .9), (.11, 0, 0), .09, .07, 'olive', 4, 45, 0)
    b.seg((.27, 0, 1.4), (.3, .05, .85), .06, .05, 'olive', 4, 45, 0)
    return b.place(x, y, deg)


def tank(x, y, deg):
    """借主页精细版的铁砧（只读它存下的 .blend）。拿不到就放一个同样大小的方块。"""
    try:
        with bpy.data.libraries.load(r'E:\ninth-day\archive\making\blender\anvil-v5.blend', link=False) as (src, dst):
            dst.collections = [c for c in src.collections if c == 'model']
        c = dst.collections[0]
        S.collection.children.link(c)
        root = [o for o in c.objects if o.parent is None][0]
        root.location, root.rotation_euler = (x, y, 0), (0, 0, R(deg))
        return 'anvil-v5'
    except Exception as e:
        print('TANK FALLBACK', e)
        b = Beast('tankbox', True, 1.0)
        b.hull([(2.2, 3.5, 1.3), (2.2, -3.5, 1.3), (2.2, 3.5, .2), (2.2, -3.5, .2)], 'olive', 0, True)
        b.hull([(1.3, 1.5, 2.4), (1.3, -1.8, 2.4), (1.5, 1.8, 1.3), (1.5, -2.0, 1.3)], 'olive', 0, True)
        b.place(x, y, deg)
        return 'box'


# ------------------------------------------------------------------ 布景和渲染
def gpu(samples):
    p = bpy.context.preferences.addons['cycles'].preferences
    ok = False
    for t in ('OPTIX', 'CUDA'):
        try:
            p.compute_device_type = t
            p.get_devices()
            if any(d.type == t for d in p.devices):
                for d in p.devices:
                    d.use = d.type == t
                ok = True
                break
        except Exception:
            pass
    S.render.engine = 'CYCLES'
    c = S.cycles
    c.device, c.samples, c.adaptive_threshold, c.use_denoising = ('GPU' if ok else 'CPU'), samples, .02, True
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.time_limit = 5, 3, 3, 40
    S.view_settings.view_transform, S.view_settings.look = 'Standard', 'None'
    S.render.image_settings.file_format = 'PNG'
    print('DEVICE', c.device)


def lamp(kind, name, col, power, loc, to, size=None):
    d = bpy.data.lights.new(name, kind)
    d.color, d.energy = lin(col)[:3], power
    if kind == 'SUN':
        d.angle = R(size or .5)
    elif kind == 'AREA':
        d.size = size or 6
    elif kind == 'SPOT':
        d.spot_size, d.spot_blend = R(size or 90), .4
    o = bpy.data.objects.new(name, d)
    S.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o


def world(kind):
    w = bpy.data.worlds.new(kind)
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes['Background']
    if kind == 'dusk':                                                                       # 乌云压城，地平线一条暖光（ART 11）
        geo, sep, ramp = nt.nodes.new('ShaderNodeNewGeometry'), nt.nodes.new('ShaderNodeSeparateXYZ'), nt.nodes.new('ShaderNodeValToRGB')
        nt.links.new(geo.outputs['Incoming'], sep.inputs[0])
        nt.links.new(sep.outputs['Z'], ramp.inputs[0])
        e = ramp.color_ramp.elements
        e[0].position, e[0].color, e[1].position, e[1].color = .0, lin('#263548'), .38, lin('#263548')
        for pos, col in ((.48, '#34405a'), (.495, '#5a5262'), (.502, '#b87f60')):
            x = e.new(pos)
            x.color = lin(col)
        mp = nt.nodes.new('ShaderNodeMapRange')                                              # Incoming.z：朝上看是 -1，朝地平线是 0
        mp.inputs[1].default_value, mp.inputs[2].default_value = -1, 1
        nt.links.new(sep.outputs['Z'], mp.inputs[0])
        nt.links.new(mp.outputs[0], ramp.inputs[0])
        nt.links.new(ramp.outputs[0], bg.inputs[0])
        bg.inputs[1].default_value = .8
    elif kind == 'night':
        bg.inputs[0].default_value, bg.inputs[1].default_value = lin('#0a141d'), .8
    else:
        bg.inputs[0].default_value, bg.inputs[1].default_value = (1, 1, 1, 1), 1
    S.world = w


def ground(lines=False):
    me = bpy.data.meshes.new('ground')
    me.from_pydata([(-300, -300, 0), (300, -300, 0), (300, 300, 0), (-300, 300, 0)], [], [(0, 1, 2, 3)])
    me.materials.append(MATS['road'])
    o = bpy.data.objects.new('ground', me)
    S.collection.objects.link(o)
    if lines:
        for y in (-13.5, -1.5, 10.5):
            for x in range(-40, 40, 8):
                m2 = bpy.data.meshes.new('line')
                m2.from_pydata([(x, y, .01), (x + 4, y, .01), (x + 4, y + .25, .01), (x, y + .25, .01)], [], [(0, 1, 2, 3)])
                m2.materials.append(MATS['mark'])
                S.collection.objects.link(bpy.data.objects.new('line', m2))
    return o


def camera(target, az, el, lens, radius, res, ortho=None):
    cd = bpy.data.cameras.new('cam')
    cam = bpy.data.objects.new('cam', cd)
    S.collection.objects.link(cam)
    S.camera = cam
    d = Vector((math.sin(R(az)) * math.cos(R(el)), -math.cos(R(az)) * math.cos(R(el)), math.sin(R(el))))
    S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = res[0], res[1], 100
    if ortho:
        cd.type, cd.ortho_scale, dist = 'ORTHO', ortho, 80
    else:
        cd.lens = lens
        dist = radius / math.tan(math.atan(18 / lens) * min(1, res[1] / res[0]))
    cd.clip_end = 2000
    cam.location = Vector(target) + d * dist
    cam.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
    return cam, d


def dusk(target, az):
    """黄昏：一侧低角度的暖光（stage.py 的 dusk：#ffd8ba、4.5、高 26 度、在镜头右边 74 度），冷的补光和轮廓光。"""
    def dirn(a, e):
        return Vector((math.sin(R(az - a)) * math.cos(R(e)), -math.cos(R(az - a)) * math.cos(R(e)), math.sin(R(e))))
    t = Vector(target)
    out = [lamp('SUN', 'sun', '#ffd8ba', 4.5, t + dirn(-74, 26) * 40, t, .5),
           lamp('AREA', 'fill', '#9194a8', 900, t + dirn(50, 30) * 16, t, 9),
           lamp('AREA', 'rim', '#afb6ca', 1600, t + dirn(-150, 35) * 16, t, 4)]
    S.view_settings.exposure = .55
    return out


def render(name):
    S.render.filepath = os.path.join(OUT, name)
    bpy.ops.render.render(write_still=True)
    print('WROTE', name)


def tris_of(fn):
    b = fn(True)
    n = b.tris
    for o in b.objs + [b.root]:
        bpy.data.objects.remove(o)
    return n


def size_of(b):
    pts = [o.matrix_world @ Vector(v) for o in b.objs for v in o.bound_box]
    return [round(max(p[i] for p in pts) - min(p[i] for p in pts), 2) for i in range(3)]


os.makedirs(OUT, exist_ok=True)
KINDS = {'siegeA': siege_a, 'siegeB': siege_b, 'charger': charger, 'dog': dog}
if JOB == 'count':
    out = {}
    for k, fn in KINDS.items():
        lo, hi = fn(True), fn(False)
        bpy.context.view_layer.update()
        dg = bpy.context.evaluated_depsgraph_get()
        fine = 0
        for o in hi.objs:
            me = o.evaluated_get(dg).to_mesh()
            me.calc_loop_triangles()
            fine += len(me.loop_triangles)
        out[k] = {'low': lo.tris, 'fine': fine, 'size_xyz': size_of(hi)}
    print('COUNT', json.dumps(out))
    json.dump(out, open(os.path.join(OUT, 'count.json'), 'w'))
else:
    gpu(SAMPLES)

if JOB == 'ab':
    world('dusk')
    ground()
    for k in ('siegeA', 'siegeB'):
        b = KINDS[k]().place(0, 0, 180)
        m = human(2.5, 4.3, 150)
        cam, _ = camera((0, .2, 1.75), 40, 11, 80, 3.5, (1100, 900))
        L = dusk((0, 0, 1.6), 40)
        render(f'{k}_near.png')
        cam2, _ = camera((0, .5, 1.75), 90, 6, 80, 3.7, (1100, 900))
        render(f'{k}_side.png')
        for o in b.objs + [b.root] + m.objs + [m.root] + L + [cam, cam2]:
            bpy.data.objects.remove(o)
    bpy.ops.wm.save_as_mainfile(filepath=r'E:\ninth-day\archive\making\blender\beasts-nd3-v1-ab.blend')

if JOB == 'family':
    world('dusk')
    ground()
    siege_a().place(0, 0, 180)
    charger().place(4.6, -3.4, 195)
    dog().place(7.4, -5.4, 170)
    dog().place(8.7, -4.0, 205)
    dog().place(6.2, -6.6, 185)
    human(3.2, -5.6, 160)
    print('TANK', tank(-6.2, 1.2, 0))
    camera((.6, -1.6, 1.5), 38, 12, 80, 5.6, (1800, 900))
    dusk((0, -1, 1.6), 38)
    render('family.png')
    bpy.ops.wm.save_as_mainfile(filepath=r'E:\ninth-day\archive\making\blender\beasts-nd3-v1-family.blend')

if JOB == 'master':
    world('dusk')
    ground()
    for k in ('siegeA', 'siegeB'):
        b = KINDS[k]().place(0, 0, 180)
        cam, _ = camera((0, 0, 2.0), 62, -3, 50, 3.6, (1080, 700))
        cam.location.z = max(cam.location.z, .5)
        L = [lamp('SUN', 'sun', '#ffd8ba', 3.2, (-30, 22, 14), (0, 0, 2), .5), lamp('AREA', 'fill', '#8f93a8', 1400, (8, -14, 9), (0, 0, 2), 9)]
        S.view_settings.exposure = .5
        render(f'{k}_low.png')
        for o in b.objs + [b.root] + L + [cam]:
            bpy.data.objects.remove(o)

if JOB == 'game':
    # 对局镜头的模拟：朝北、往下看 55 度、正交，9.6 像素一米（攻城兽 A 约 64 像素长）。用减面版。不是游戏引擎里的图。
    ground(True)
    put = [(siege_a, -17, 4, 205), (siege_b, -6, 5, 150), (siege_a, 6, 5.5, 90), (siege_b, 16.5, 5, 20),
           (charger, -18, -6, 180), (charger, -13, -7, 120), (charger, -8, -5.5, 30), (charger, -3.5, -7.5, 250),
           (dog, 3, -6, 180), (dog, 4.6, -7.2, 200), (dog, 6, -5.4, 110), (dog, 7.8, -7, 60), (dog, 9.5, -5.8, 0), (dog, 11, -7.4, 270), (dog, 12.4, -6, 150)]
    allb = [fn(True).place(x, y, d) for fn, x, y, d in put]
    human(17, -6.5, 0)
    human(18, -6.5, 0)
    tk = Beast('tankbox', True, 1.0)
    tk.hull([(2.2, 3.5, 1.3), (2.2, -3.5, 1.3), (2.2, 3.5, .2), (2.2, -3.5, .2)], 'olive', 0, True)
    tk.hull([(1.3, 1.5, 2.4), (1.3, -1.8, 2.4), (1.5, 1.8, 1.3), (1.5, -2.0, 1.3)], 'olive', 0, True)
    tk.place(21, -5, 90)
    cam, d = camera((0, 0, 0), 0, 55, 50, 0, (480, 270), ortho=50)
    world('dusk')
    S.world.node_tree.nodes['Background'].inputs[1].default_value = .9
    L = [lamp('SUN', 'sun', '#ffd8ba', 4.5, (-30, -10, 22), (0, 0, 0), .5)]
    S.view_settings.exposure = .55
    S.render.filter_size = 1.0
    render('game_dusk.png')
    for o in L:
        bpy.data.objects.remove(o)
    world('night')
    L = [lamp('SPOT', 'street', '#ffb866', 9000, (x, 1, 9), (x, -1, 0), 140) for x in (-15, 0, 15)] + [lamp('SUN', 'moon', '#9fc0dc', .35, (20, 30, 40), (0, 0, 0), 1)]
    S.view_settings.exposure = .35
    render('game_night.png')
    for o in L:
        bpy.data.objects.remove(o)
    world('white')                                                                           # 剪影：全黑的兽，白底
    for o in bpy.data.objects:
        if o.type == 'MESH':
            if o.name.startswith(('ground', 'line')):
                o.hide_render = True
            else:
                o.data.materials.clear()
                o.data.materials.append(MATS['flatblack'])
    S.view_settings.exposure = 0
    S.cycles.samples = 16
    S.render.film_transparent = False
    render('game_sil.png')
    bpy.ops.wm.save_as_mainfile(filepath=r'E:\ninth-day\archive\making\blender\beasts-nd3-v1-game.blend')
