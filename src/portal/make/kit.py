# 第九日 · 主页精细模型的零件库（Blender 5.3，由 tools/blender.mjs 调用，不单独运行）
#
# 坐标：和游戏的低面数模型同一套（米；x 右、y 上、z 朝前），照抄 src/art/make/*.js 的数字就能对上。换成 Blender 坐标只在 P() 一处。
# 用法：模型文件写 build(k)，k 是 Kit。先 k.part('turret', 轴心)，再往里加零件。样例见 anvil.py。
#   plate 一块厚板（可以切缝）  wedge 楔形块（给一堆点，取凸包）  prism 直柱  box 方块  lathe 车削件  pipe 管线  clamps 卡箍
#   bolts 螺栓排  hatch 圆舱门  grille 百叶  groove 在做好的件上铣一条槽  stripes 斜条  band 横带  number 大编号
# 颜色只写在 MAT 一处：能从 ART.md 取的取 ART.md，军绿 ART.md 没给色值，取 src/art/tokens.js（由 blender.mjs 读出来传进来，不抄数字）。
# 编号的漏板字形也从 src/art/make/arsenal-kit.js 传进来，和游戏里是同一套。
#
# 踩过的坑：
#  1. 字和斜条是贴在板面上方 4 毫米的薄片，不是贴图。板子切了缝，漆要按每一小块裁开（paint() 已经做了），不然漆会架在缝上。
#  2. 倒角用修改器加 harden_normals，面必须先设成平滑，否则法线不生效；小于倒角角度的折边要另外标成硬边，大切面才平。
#  3. 倒角的宽度被最短的边卡住（clamp）：一块板上有一个很短的边，整块的倒角都会变细。短边先去掉。
#  4. glTF 只认连着常数的 Principled。带噪点、磨损的节点材质导出后会变成白色，所以 glb 用 flat=True 的另一套材质，磨损不进 glb。
#  5. 薄片、螺栓这类小件不做倒角；履带板这种几百个的先做一个再复制网格，三角形主要花在这里。
#  6. 5.3 里 Material.use_nodes 会报「将移除」的警告，不影响；合成器改成 scene.compositing_node_group，旧的 scene.node_tree 没了。
#  7. 视图变换用 Standard（stage.py）。AgX、Filmic 会把米白和军绿洗灰、整体偏色，颜色对不上表；Standard 不压高光，白漆受光面要留在 1 以下，靠曝光控制。
#  8. 车削件默认两头封口。炮口、管口这种要露出里面的，写 open_=True，不然看到的是一块圆盖。
#  9. 灰漆（grey）在黄昏的暖光下会偏锈褐、偏紫：大块的铁件用 greyDark，车顶小件用 greenDark。
# 10. glb 里的金属件在没有环境贴图的 three 场景里接近全黑：页面要给 scene.environment，或把金属度调低。glb 里也没有暗角，接触的地方会显得浮。
# 11. 透明图里灯的光晕出了轮廓就没了（没有地方存），要光晕就在页面上另叠一层。
# 12. 零件互相穿插在低面数里看不见，到精细版会露馅（履带穿过翼子板）。每次用 --turn 转一圈看背面和侧面。
# 13. 精细版不照搬游戏里放大过的零件（C-174，ART-280）。游戏里的炮、螺栓、倒角是为了俯视认得出特意放大的，原样搬到近景就是玩具。
#     比例一律走下面的 FINE：炮管用 k.thin()，螺栓和倒角 kit 自动收小；螺栓只留板角。轮廓和标识件（铲、炮塔、编号）不动。
# 14. 近景用长焦（70 到 85 毫米），主要武器不正对镜头（炮管和镜头方向至少差 35 度）。短焦加炮口朝前，炮口会成画面里最近最大的一个圆。
# 15. 使用痕迹只做点名的几处（FINE['dust'] 的浮土、k.stain() 的磨痕和烟黑），不整体做旧；材质里不再撒随机的掉漆点。
import math
import bmesh
import bpy
from mathutils import Matrix, Vector

# 名字: (颜色：#色值 或 tokens.js 里的名字, 粗糙, 金属, 类别, 出处)
MAT = {
    'green':     ('rigCn', .78, .0, 'paint', 'ART 4.1 军绿；tokens.rigCn（C-166 统一涂装的亚洲底色，朝上的面）。别的联邦换 rigUs / rigRu'),
    'greenDark': ('rigCnDark', .8, .0, 'paint', 'ART 4.1 军绿；tokens.rigCnDark（甲板、侧面）'),
    'grey':      ('#4d474c', .55, .0, 'paint', 'ART 4.2 巨闸，亮端'),
    'greyDark':  ('#2d323d', .55, .0, 'paint', 'ART 4.2 巨闸，暗端'),
    'iron':      ('#2d323d', .6, .0, 'paint', '同 greyDark，但不蒙浮土：铲这类自己另做磨痕的件，两种痕迹不叠在一起'),
    'mark':      ('liveryWhite', .8, .0, 'decal', 'ART 8 载具的条和编号：哑光的暖白漆；tokens.liveryWhite'),
    'wall':      ('armorPaleD', .85, .0, 'paint', 'ART 4.1 米白；tokens.armorPaleD（装甲墙的米白）。暖色交给光，不写进固有色'),
    'wallTop':   ('b8ArmorTopK', .85, .0, 'paint', 'tokens.b8ArmorTopK 墙顶走道、压顶'),
    'orange':    ('#ee6204', .7, .0, 'decal', 'ART 4.2 工业橙，只上墙不上车'),
    'shanghai':  ('#833e40', .75, .0, 'decal', 'ART 4.2 上海暗红漆，只上墙不上车'),
    'road':      ('#515464', .85, .0, 'road', 'ART 4.2 路面'),
    'gun':       ('gunmetal', .42, .55, 'metal', 'ART 4.1 深灰黑；tokens.gunmetal'),
    'steel':     ('steel', .38, .8, 'metal', 'tokens.steel 裸钢'),
    'bare':      ('#b4b8b7', .42, .55, 'plain', '磨出来的金属色：铲的下沿这类天天蹭地的边（金属度不拉满，不然只映出暗的天）'),
    'soot':      ('#0b0a09', .95, .0, 'plain', '排气口的烟黑'),
    'rubber':    ('rubber', .82, .0, 'plain', 'tokens.rubber'),
    'pitch':     ('pitch', .9, .0, 'plain', 'tokens.pitch 孔洞'),
    'canvas':    ('canvas', .95, .0, 'plain', 'tokens.canvas 帆布'),
    'glass':     ('glassDark', .08, .0, 'plain', 'tokens.glassDark'),
    'lamp':      ('headlight', .4, .0, 'glow', 'tokens.headlight 车灯'),
    'amber':     ('arsLamp', .4, .0, 'glow', 'ART 4.1 琥珀：人类的灯；人类设施没有红灯，尾灯也用它'),
}
GLOW = {'lamp': 14.0, 'amber': 7.0}

# 精细版的比例参数（C-174，ART-280）。所有主页精细模型共用；某辆车要改，写在模型文件的 META['fine'] 里，不改游戏里的参数。
# 游戏里的零件为了俯视认得出放大过，这里把它们收回真实的量级。
FINE = {
    'bore': 1 / 9.5,        # 主炮炮管外径 ÷ 车体宽（评审定 1/9 到 1/10）
    'brake': 1.28,          # 炮口制退器、炮根套筒最粗处 ÷ 炮管外径（不超过 1.3）
    'bevel': .3,            # 倒角宽度 × 这个数：看上去只是一道亮线，不是圆角
    'bolt': .5,             # 螺栓、铆钉头的直径和高度 × 这个数；数量在模型里减到三分之一，只留板角
    'edge': .012,           # 材质里棱边磨亮的宽度（米）
    'dust': (.3, .68),      # 浮土：离地这么高（米）以下全蒙上，往上到第二个数淡掉。取车体下三分之一
    'dust_k': .78,          # 浮土最浓处盖住几成
}
DUST = '#8e897d'                                                                           # 浅灰的土
DUSTY = ('green', 'greenDark', 'grey', 'greyDark', 'gun', 'steel', 'rubber')               # 会蒙土的材质：车身、履带、轮子


def P(p):
    """游戏坐标 → Blender 坐标。glb 导出时（Y 朝上）会自动换回游戏坐标。"""
    return Vector((p[0], -p[2], p[1]))


def V(p):
    return Vector(p)


def linear(hex_):
    c = [int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1.0,)


def normal_of(pts):
    n = Vector((0, 0, 0))
    for i in range(len(pts)):                                   # Newell：凹多边形也对
        a, b = pts[i], pts[(i + 1) % len(pts)]
        n += Vector(((a.y - b.y) * (a.z + b.z), (a.z - b.z) * (a.x + b.x), (a.x - b.x) * (a.y + b.y)))
    return n.normalized()


def clip(poly, p, n):
    """2D 凸多边形留下 (q - p)·n >= 0 的一半。"""
    out = []
    for i in range(len(poly)):
        a, b = poly[i], poly[(i + 1) % len(poly)]
        da, db = (a - p).dot(n), (b - p).dot(n)
        if da >= 0:
            out.append(a)
        if (da > 0 > db) or (da < 0 < db):
            out.append(a.lerp(b, da / (da - db)))
    return out


def area2(poly):
    return sum(poly[i].x * poly[(i + 1) % len(poly)].y - poly[i].y * poly[(i + 1) % len(poly)].x for i in range(len(poly))) / 2


def inset2(poly, d):
    """每条边往里收 d（凸多边形）。"""
    c = sum(poly, Vector((0, 0))) / len(poly)
    out = list(poly)
    for i in range(len(poly)):
        a, b = poly[i], poly[(i + 1) % len(poly)]
        e = (b - a).normalized()
        n = Vector((-e.y, e.x))
        if (c - a).dot(n) < 0:
            n = -n
        out = clip(out, a + n * d, n)
        if len(out) < 3:
            return []
    return out


class Panel:
    """板的一块朝外的面：漆（条、字）刷在它上面。pts 是游戏坐标，已经收掉倒角。"""
    def __init__(self, pts, n):
        self.pts, self.n = pts, n


class Kit:
    def __init__(self, bridge, flat=False, seg=1, fine=None):
        self.tokens, self.glyphs = bridge['tokens'], bridge['digits']
        self.flat, self.seg = flat, seg                          # flat：导出 glb 用的常数材质；seg：倒角分几段（1 = 一道平的切角，最像一条亮线）
        self.fine = {**FINE, **(fine or {})}                     # 精细版的比例参数
        self.round = 3 if not flat else 1                        # 圆件、管子的精细程度（原来跟着 seg 走）
        self.mats, self.parts, self.objs, self.now = {}, {}, [], None
        self.anchors = {}                                        # 灯光台要用的位置：车灯等
        self.col = bpy.data.collections.new('model')
        bpy.context.scene.collection.children.link(self.col)
        self.root = bpy.data.objects.new('root', None)
        self.col.objects.link(self.root)
        self.part('body')

    # ---------- 组织 ----------
    def part(self, name, pivot=(0, 0, 0), parent=None):
        """换到一个能单独转动的部件（没有就新建）。零件的坐标仍然按整车写。"""
        if name not in self.parts:
            e = bpy.data.objects.new(name, None)
            self.col.objects.link(e)
            e.parent = self.parts[parent][0] if parent else self.root
            e.location = P(pivot) - (P(self.parts[parent][1]) if parent else Vector())
            self.parts[name] = (e, tuple(pivot))
        self.now = name
        return self

    def mat(self, name):
        if name not in self.mats:
            self.mats[name] = make_material(name, self.hex(name), self.flat, self.fine)
        return self.mats[name]

    def hex(self, name):
        c = MAT[name][0]
        return c if c.startswith('#') else self.tokens[c]

    def _obj(self, name, bm, mat, bevel=0, limit=25, smooth=None):
        """bm 用整车的游戏坐标。bevel 倒角宽（米）；smooth：小于这个角度的折边画成圆的（车削件、管子）。"""
        e, piv = self.parts[self.now]
        for v in bm.verts:
            v.co = P(v.co) - P(piv)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        for f in bm.faces:
            f.smooth = True
        soft = math.radians(smooth or 0)
        for ed in bm.edges:
            a = ed.calc_face_angle(0) if len(ed.link_faces) == 2 else 0
            ed.smooth = a <= soft + 1e-4 if smooth else (a >= math.radians(limit) and bevel > 0)
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me)
        bm.free()
        me.materials.append(mat if isinstance(mat, bpy.types.Material) else self.mat(mat))
        o = bpy.data.objects.new(name, me)
        self.col.objects.link(o)
        o.parent = e
        if bevel:
            m = o.modifiers.new('edge', 'BEVEL')
            m.width, m.segments, m.limit_method, m.angle_limit = bevel * self.fine['bevel'], self.seg, 'ANGLE', math.radians(limit)
            m.harden_normals, m.use_clamp_overlap, m.miter_outer = True, True, 'MITER_ARC' if self.seg > 1 else 'MITER_SHARP'
        self.objs.append(o)
        return o

    # ---------- 大形 ----------
    def wedge(self, pts, mat='green', bevel=.03, name='wedge'):
        """一堆点的凸包：楔形装甲、收腰的箱体。朝向不用管。"""
        bm = bmesh.new()
        vs = [bm.verts.new(p) for p in pts]
        r = bmesh.ops.convex_hull(bm, input=vs)
        bmesh.ops.delete(bm, geom=[g for g in set(r['geom_interior'] + r['geom_unused']) if isinstance(g, bmesh.types.BMVert)], context='VERTS')
        bmesh.ops.dissolve_limit(bm, angle_limit=math.radians(.6), verts=bm.verts, edges=bm.edges)
        return self._obj(name, bm, mat, bevel)

    def prism(self, pts, drop, mat='green', bevel=.03, name='prism'):
        """一个平面轮廓（可以是凹的）沿 drop 拉成柱。"""
        bm, d = bmesh.new(), V(drop)
        a = [bm.verts.new(p) for p in pts]
        b = [bm.verts.new(V(p) + d) for p in pts]
        bm.faces.new(a)
        bm.faces.new(b[::-1])
        for i in range(len(a)):
            j = (i + 1) % len(a)
            bm.faces.new((a[j], a[i], b[i], b[j]))
        return self._obj(name, bm, mat, bevel)

    def box(self, c, size, mat='green', bevel=.02, yaw=0, pitch=0, name='box'):
        """c 是正中心。yaw 绕竖轴，pitch 绕横轴（弧度）。"""
        m = Matrix.Translation(c) @ Matrix.Rotation(yaw, 4, 'Y') @ Matrix.Rotation(pitch, 4, 'X')
        x, y, z = (s / 2 for s in size)
        return self.wedge([m @ Vector((i * x, j * y, k * z)) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)], mat, bevel, name)

    def plate(self, pts, drop, mat='green', bevel=.03, cuts=(), gap=.03, core='greenDark', depth=.07, name='plate'):
        """一块厚板：pts 是朝外那一面（凸，共面），drop 往里的厚度。cuts：切缝，每条是面上两个点，切出的每一块各有倒角，缝底是深色的芯。
        返回 [Panel…]，交给 stripes / number / band 刷漆。"""
        pts, d = [V(p) for p in pts], V(drop)
        n = normal_of(pts)
        if n.dot(d) > 0:
            n = -n
        o = pts[0]
        u = (pts[1] - pts[0]).normalized()
        w = n.cross(u)
        to2 = lambda p: Vector(((p - o).dot(u), (p - o).dot(w)))
        to3 = lambda q: o + u * q.x + w * q.y
        polys = [[to2(p) for p in pts]]
        for a, b in cuts:
            a, b = to2(V(a)), to2(V(b))
            e = (b - a).normalized()
            m = Vector((-e.y, e.x))
            nxt = []
            for q in polys:
                for s in (1, -1):
                    r = clip(q, a + m * s * gap / 2, m * s)
                    if len(r) > 2 and abs(area2(r)) > .004:
                        nxt.append(r)
            polys = nxt
        out = []
        for q in polys:
            self.prism([to3(p) for p in q], d, mat, bevel, name)
            i = inset2(q, bevel * self.fine['bevel'] * 1.3 + .004)
            if i:
                out.append(Panel([to3(p) for p in i], n))
        if cuts:
            i = inset2([to2(p) for p in pts], .02)
            f = min(depth, d.length * .6) / d.length
            self.prism([to3(p) + d * f for p in i], d * (.98 - f), core, 0, name + '.core')
        return out

    # ---------- 圆的 ----------
    def lathe(self, at, axis, prof, mat='gun', n=32, smooth=35, name='lathe', phase=0, open_=False):
        """车削件：从 at 沿 axis，prof 是 [(半径, 走多远)…]。半径 0 收成尖。open_：起头不封口（炮口、管口）。"""
        ax = V(axis).normalized()
        u = ax.orthogonal().normalized()
        w = ax.cross(u)
        bm, rings = bmesh.new(), []
        n = n if self.round > 1 else max(8, round(n * .6))
        for r, h in prof:
            c = V(at) + ax * h
            rings.append([bm.verts.new(c)] if r <= 0 else [bm.verts.new(c + (u * math.cos(a) + w * math.sin(a)) * r) for a in ((i + phase) / n * math.tau for i in range(n))])
        for a, b in zip(rings, rings[1:]):
            for i in range(n):
                j = (i + 1) % n
                f = [a[i % len(a)], a[j % len(a)], b[j % len(b)], b[i % len(b)]]
                f = list(dict.fromkeys(f))
                if len(f) > 2:
                    bm.faces.new(f)
        for r in (rings[-1:] if open_ else (rings[0], rings[-1])):
            if len(r) > 1:
                bm.faces.new(r)
        return self._obj(name, bm, mat, 0, smooth=smooth)

    def pipe(self, pts, r=.04, mat='rubber', fillet=.12, n=10, name='pipe'):
        """一根管或缆：折线，拐角自动倒圆。"""
        pts = [V(p) for p in pts]
        line = [pts[0]]
        for i in range(1, len(pts) - 1):
            a, b, c = pts[i - 1], pts[i], pts[i + 1]
            f = min(fillet, (a - b).length * .48, (c - b).length * .48)
            s, e = b + (a - b).normalized() * f, b + (c - b).normalized() * f
            k = 5 if self.round > 1 else 2
            line += [s.lerp(b, t).lerp(b.lerp(e, t), t) for t in (j / k for j in range(k + 1))]
        line.append(pts[-1])
        n = n if self.round > 1 else 6
        bm, rings, u = bmesh.new(), [], None
        for i, p in enumerate(line):
            t = (line[min(i + 1, len(line) - 1)] - line[max(i - 1, 0)]).normalized()
            u = t.orthogonal() if u is None else u - t * u.dot(t)
            u.normalize()
            w = t.cross(u)
            rings.append([bm.verts.new(p + (u * math.cos(a) + w * math.sin(a)) * r) for a in (j / n * math.tau for j in range(n))])
        for a, b in zip(rings, rings[1:]):
            for i in range(n):
                bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
        bm.faces.new(rings[0])
        bm.faces.new(rings[-1])
        return self._obj(name, bm, mat, 0, smooth=60)

    def clamps(self, a, b, r, count, mat='steel', w=.06):
        """沿直管 a→b 均匀套几只卡箍。r 是管子的半径。"""
        a, b = V(a), V(b)
        ax = (b - a).normalized()
        for i in range(count):
            c = a.lerp(b, (i + .5) / count) - ax * w / 2
            self.lathe(c, ax, [(r, 0), (r + .022, .006), (r + .022, w - .006), (r, w)], mat, 20, name='clamp')

    # ---------- 小件 ----------
    def bolts(self, pts, n, r=.032, h=.022, mat='steel'):
        """六角螺栓：pts 是一串位置；n 朝外的方向。合成一个网格。r、h 照游戏里的写，这里按 FINE['bolt'] 收小。只放在板角，不沿边排满。"""
        n, r, h = V(n).normalized(), r * self.fine['bolt'], h * self.fine['bolt']
        u = n.orthogonal().normalized()
        w = n.cross(u)
        bm = bmesh.new()
        for p in pts:
            p = V(p)
            ring = lambda rr, hh: [bm.verts.new(p + n * hh + (u * math.cos(a) + w * math.sin(a)) * rr) for a in (i / 6 * math.tau for i in range(6))]
            a, b, c = ring(r, -.004), ring(r, h * .7), ring(r * .8, h)
            for x, y in ((a, b), (b, c)):
                for i in range(6):
                    bm.faces.new((x[i], x[(i + 1) % 6], y[(i + 1) % 6], y[i]))
            bm.faces.new(c)
        return self._obj('bolts', bm, mat)

    def row(self, a, b, count):
        a, b = V(a), V(b)
        return [a.lerp(b, i / max(1, count - 1)) for i in range(count)]

    def hatch(self, at, up=(0, 1, 0), r=.36, mat='green', hinge=0, bolts=8):
        """圆舱门：座圈、盖、铰链、把手、一圈螺栓。hinge：铰链朝哪边（弧度）。"""
        up = V(up).normalized()
        u = (Vector((0, 0, 1)) - up * up.z).normalized() if abs(up.z) < .9 else Vector((1, 0, 0))
        w = up.cross(u)
        d = lambda a: u * math.cos(a) + w * math.sin(a)
        at = V(at)
        self.lathe(at - up * .03, up, [(r * 1.2, 0), (r * 1.2, .06), (r * 1.14, .075), (r * 1.05, .075), (r * 1.05, .03)], 'greenDark', 40, name='hatch.ring')
        self.lathe(at, up, [(r, 0), (r, .075), (r * .93, .1), (r * .6, .112), (0, .115)], mat, 40, name='hatch.lid')
        self.bolts([at + up * .045 + d(i / bolts * math.tau + .2) * r * 1.13 for i in range(bolts)], up, .022, .014)
        h = d(hinge)
        s = up.cross(h)
        for k in (-1, 1):
            c = at + up * .07 + h * r * 1.02 + s * k * r * .34
            self.wedge([c + h * x + s * y + up * z for x in (-.13, .1) for y in (-.045, .045) for z in (-.03, .06)], 'greenDark', .012, 'hinge')
        c = at + up * .11 - h * r * .45
        self.pipe([c - s * .11, c - s * .11 + up * .06, c + s * .11 + up * .06, c + s * .11], .013, 'steel', .03, 8, 'handle')

    def grille(self, a, right, down, size, n, slats=7, mat='gun'):
        """百叶：a 左上角，right、down 两条边的方向，size (宽, 高)，n 朝外。"""
        a, r, d, n = V(a), V(right).normalized(), V(down).normalized(), V(n).normalized()
        w, h = size
        slab = lambda x0, x1, y0, y1, z0, z1, m, b=.008: self.wedge([a + r * x + d * y + n * z for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], m, b, 'grille')
        slab(0, w, 0, h, -.02, .004, 'pitch', 0)
        for x0, x1, y0, y1 in ((-.04, 0, -.04, h + .04), (w, w + .04, -.04, h + .04), (0, w, -.04, 0), (0, w, h, h + .04)):
            slab(x0, x1, y0, y1, -.02, .045, mat)
        p = h / slats
        for i in range(slats):
            y = p * i
            self.wedge([a + r * x + d * (y + yy) + n * z for x in (.004, w - .004) for yy, z in ((p * .1, .034), (p * .3, .038), (p * .7, .006), (p * .9, .01))], mat, 0, 'slat')

    def groove(self, obj, a, b, width=.03, depth=.04, n=(0, 1, 0)):
        """在一个做好的件上，沿面上的 a→b 铣一条槽（布尔运算，排在倒角前面，槽口也有倒角）。板子优先用 plate 的 cuts，更稳。"""
        a, b, n = V(a), V(b), V(n).normalized()
        s = (b - a).normalized().cross(n) * width / 2
        objs = len(self.objs)
        c = self.wedge([q + s * k + n * z for q in (a, b) for k in (-1, 1) for z in (-depth, .05)], 'pitch', 0, 'cutter')
        del self.objs[objs:]
        c.hide_render = c.hide_viewport = True
        m = obj.modifiers.new('groove', 'BOOLEAN')
        m.object, m.operation, m.solver = c, 'DIFFERENCE', 'EXACT'
        if 'edge' in obj.modifiers:
            obj.modifiers.move(len(obj.modifiers) - 1, obj.modifiers.find('edge'))

    # ---------- 漆 ----------
    def paint(self, panels, shapes, at, right, up, mat='mark', lift=.004, name='paint'):
        """把一组平面图形（凸多边形，(右, 上) 坐标）刷到板面上，按每块板裁开。at 是图形的原点。"""
        at, r, u = V(at), V(right).normalized(), V(up).normalized()
        bm = bmesh.new()
        for pn in panels:
            n = pn.n
            face = r.cross(u)
            if abs(n.dot(face)) < .2:
                continue
            q = [Vector(((p - at).dot(r), (p - at).dot(u))) for p in pn.pts]
            if area2(q) < 0:
                q.reverse()
            d = pn.pts[0].dot(n)
            for s in shapes:
                c = [Vector(p) for p in s]
                for i in range(len(q)):
                    e = q[(i + 1) % len(q)] - q[i]
                    c = clip(c, q[i], Vector((-e.y, e.x)))
                    if len(c) < 3:
                        break
                if len(c) < 3 or abs(area2(c)) < 1e-6:
                    continue
                vs = []
                for p in c:
                    w = at + r * p.x + u * p.y
                    w += face * ((d - w.dot(n)) / face.dot(n)) + n * lift
                    vs.append(bm.verts.new(w))
                f = bm.faces.new(vs)
                f.normal_update()
                if f.normal.dot(n) < 0:
                    f.normal_flip()
        if not bm.faces:
            bm.free()
            return None
        want = {f: f.normal.copy() for f in bm.faces}
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0004)
        o = self._obj(name, bm, mat)
        # recalc_face_normals 对孤立的薄片可能翻面：按板的朝外方向再摆正一次
        out = P(panels[0].n)
        me = o.data
        b2 = bmesh.new()
        b2.from_mesh(me)
        for f in b2.faces:
            if f.normal.dot(out) < 0:
                f.normal_flip()
        b2.to_mesh(me)
        b2.free()
        return o

    def stripes(self, panels, at, right, up, height, width=.3, gap=.2, count=2, lean=.55, mat='mark'):
        """识别斜条：很宽的平行斜条，直接刷在面上。at 第一条的左下角；lean 斜率；height 要盖过整块板，多的会裁掉。"""
        s = [[(i * (width + gap), 0), (i * (width + gap) + width, 0), (i * (width + gap) + width + lean * height, height), (i * (width + gap) + lean * height, height)] for i in range(count)]
        return self.paint(panels, s, at, right, up, mat, name='stripes')

    def band(self, panels, at, right, up, w, h, mat='mark'):
        return self.paint(panels, [[(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]], at, right, up, mat, name='band')

    def number(self, panels, text, at, right, up, h, mat='mark', gap=.15):
        """大编号：漏板数字，at 是正中。"""
        w = (len(text) * (.56 + gap) - gap) * h
        x, s = -w / 2, []
        for ch in text:
            for t in self.glyphs[int(ch)]:
                s.append([(x + a * h, (b - .5) * h) for a, b in t])
            x += (.56 + gap) * h
        return self.paint(panels, s, at, right, up, mat, name='number')

    def slash(self, panels, at, w, mat='mark'):
        """白斜条（nd-human-units 第 8 条）：和纵轴成 45 度的一道，只刷在朝上的面。at：中线经过的一点 (x, z)；w：条宽（米）。数字照抄游戏里 arsenal-kit.js 的 slash()。"""
        c, e, far = at[0] + at[1], w / math.sqrt(2), 30
        s = [[(-far, c - e + far), (far, c - e - far), (far, c + e - far), (-far, c + e + far)]]
        return self.paint(panels, s, (0, 0, 0), (1, 0, 0), (0, 0, 1), mat, name='slash')

    # ---------- 精细版的比例 ----------
    def bore(self, width):
        """主炮炮管的外半径：width 是车体的宽（米，整车缩放前）。"""
        return width * self.fine['bore'] / 2

    def thin(self, prof, ref, width):
        """把游戏里放大过的炮的车削轮廓 [(半径, 走多远)…] 收成精细版：ref 是轮廓里炮管本身的半径，收到 bore(width)；比炮管粗的地方（制退器、套筒）不超过 FINE['brake'] 倍。
        返回 (新轮廓, 半径乘了多少)。炮上别的小件（卡箍、白圈、开口）的半径也乘这个数。"""
        k, top = self.bore(width) / ref, ref * self.fine['brake']
        return [(min(r, top) * k, z) for r, z in prof], k

    def stain(self, panels, at, right, up, size, origin, axes, mat='soot', rag=.45, soft=.5, name='stain'):
        """一块会淡出去的使用痕迹（烟黑、磨出的金属色）：在板面上刷一个矩形（at 是中心，size 宽高），不透明度离 origin 越远越淡，边缘是碎的。
        axes：一到两个方向（游戏坐标），每个的长度是「沿这个方向多远就淡完」；只给一个方向就是一条带（离一条边多远）。不进 glb。"""
        if self.flat:
            return None
        _, piv = self.parts[self.now]
        o = P(origin) - P(piv)
        ax = [P(V(a).normalized() / V(a).length) for a in axes[:2]]
        w, h = size
        obj = self.paint(panels, [[(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]], at, right, up, fade_material(mat, self.hex(mat), rag, soft), lift=.005, name=name)
        if obj:                                                  # 离 origin 多远写进一层名叫 fade 的 UV（线性的量，按面插值是准的），材质只读它，不依赖哪一种坐标系
            me = obj.data
            uv = me.uv_layers.new(name='fade')
            for i, loop in enumerate(me.loops):
                q = me.vertices[loop.vertex_index].co - o
                uv.data[i].uv = (q.dot(ax[0]), q.dot(ax[1]) if len(ax) > 1 else 0)
        return obj

    # ---------- 收尾 ----------
    def copies(self, src, mats, name='copies'):
        """把一个零件的网格按一组矩阵（整车的游戏坐标，零件要做在原点）复制成一个物体，原件删掉。"""
        e, piv = self.parts[self.now]
        c = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
        dg = bpy.context.evaluated_depsgraph_get()
        one = bpy.data.meshes.new_from_object(src.evaluated_get(dg), depsgraph=dg)
        one.transform(Matrix.Translation(P(piv)))
        bm = bmesh.new()
        for m in mats:
            t = one.copy()
            t.transform(Matrix.Translation(-P(piv)) @ c @ m @ c.inverted())
            bm.from_mesh(t)
            bpy.data.meshes.remove(t)
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me)
        bm.free()
        me.materials.append(src.data.materials[0])
        o = bpy.data.objects.new(name, me)
        self.col.objects.link(o)
        o.parent = e
        self.objs.remove(src)
        bpy.data.objects.remove(src)
        self.objs.append(o)
        return o

    def merge(self):
        """导出 glb 前：每个部件合成一张网格（几种材质就是几个图元），绘制次数 = 部件数 × 材质数。"""
        dg = bpy.context.evaluated_depsgraph_get()
        own = {name: [o for o in self.objs if o.parent == e] for name, (e, _) in self.parts.items()}     # 先分好再合：合并以后旧物件的引用就失效了
        for name, mine in own.items():
            if not mine:
                continue
            for o in mine:
                me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg)
                o.modifiers.clear()
                o.data = me
            bpy.ops.object.select_all(action='DESELECT')
            for o in mine:
                o.select_set(True)
            bpy.context.view_layer.objects.active = mine[0]
            bpy.ops.object.join()
            mine[0].name = name + '.mesh'
        for o in [o for o in self.col.objects if o.name.startswith('cutter')]:
            bpy.data.objects.remove(o)
        self.objs = [o for o in self.col.objects if o.type == 'MESH']


def make_material(name, hex_, flat, fine=FINE):
    _, rough, metal, kind, _ = MAT[name]
    m = bpy.data.materials.new(name)
    if not m.node_tree:
        m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    col = linear(hex_)
    b.inputs['Base Color'].default_value = col
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Specular IOR Level'].default_value = .5 if kind in ('metal', 'glow') or name in ('glass', 'bare') else .2      # 漆面压低反光，不要塑料感
    if kind == 'glow':
        b.inputs['Emission Color'].default_value = col
        b.inputs['Emission Strength'].default_value = GLOW[name] if not flat else 2.0
    dusty = name in DUSTY
    if flat or kind == 'glow' or (kind == 'plain' and not dusty):
        return m
    N, L = nt.nodes.new, nt.links.new
    sock = lambda v: hasattr(v, 'links')

    def noise(scale, detail=2.0):
        n, t = N('ShaderNodeTexNoise'), N('ShaderNodeTexCoord')
        n.inputs['Scale'].default_value, n.inputs['Detail'].default_value = scale, detail
        L(t.outputs['Object'], n.inputs['Vector'])
        return n.outputs['Fac'] if 'Fac' in n.outputs else n.outputs[0]

    def remap(x, a, c, lo=0.0, hi=1.0):
        r = N('ShaderNodeMapRange')
        r.inputs['From Min'].default_value, r.inputs['From Max'].default_value = a, c
        r.inputs['To Min'].default_value, r.inputs['To Max'].default_value = lo, hi
        L(x, r.inputs['Value'])
        return r.outputs['Result']

    def math_(op, a, c):
        q = N('ShaderNodeMath')
        q.operation = op
        L(a, q.inputs[0])
        L(c, q.inputs[1]) if sock(c) else setattr(q.inputs[1], 'default_value', c)
        return q.outputs[0]

    mul = lambda a, c: math_('MULTIPLY', a, c)

    def mix(fac, a, c):
        q = N('ShaderNodeMix')
        q.data_type = 'RGBA'
        L(fac, q.inputs[0])
        for s, v in ((q.inputs[6], a), (q.inputs[7], c)):
            L(v, s) if sock(v) else setattr(s, 'default_value', v)
        return q.outputs[2]

    shade = lambda k: tuple(min(1, c * k) for c in col[:3]) + (1.0,)
    base, rgh = col, None
    if kind != 'plain':
        base = mix(remap(noise(.9), .35, .65), shade(.97), shade(1.03))                    # 大块的深浅，几乎看不出
    if kind in ('paint', 'metal'):
        be, ge, dt = N('ShaderNodeBevel'), N('ShaderNodeNewGeometry'), N('ShaderNodeVectorMath')
        be.samples, be.inputs['Radius'].default_value, dt.operation = 6, fine['edge'], 'DOT_PRODUCT'
        L(be.outputs[0], dt.inputs[0])
        L(ge.outputs['True Normal'], dt.inputs[1])
        edge = remap(dt.outputs['Value'], .985, .86)
        lite = tuple(min(1, c * 1.9 + .025) for c in col[:3]) + (1.0,)
        base = mix(mul(edge, .6), base, lite)                                              # 棱边磨亮一档：很窄的一道线，均匀的。不撒随机掉漆点（坑 15）
    if kind == 'decal' and name not in ('mark',):
        ao = remap(noise(7, 6), .68, .72, 0, .75)                                         # 墙上的漆只掉几小点；车上的白漆不掉
        tr = N('ShaderNodeBsdfTransparent')
        ms = N('ShaderNodeMixShader')
        out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
        L(ao, ms.inputs[0])
        L(b.outputs[0], ms.inputs[1])
        L(tr.outputs[0], ms.inputs[2])
        L(ms.outputs[0], out.inputs['Surface'])
    if kind == 'road':
        base = mix(remap(noise(60, 3), .3, .7), base, shade(.86))
    if kind != 'plain':
        rgh = remap(noise(3), .3, .7, rough - .02, rough + .03)
    if dusty:                                                                              # 浮土：车体下三分之一和履带，一层浅灰，上沿是碎的
        ge2, sp = N('ShaderNodeNewGeometry'), N('ShaderNodeSeparateXYZ')
        L(ge2.outputs['Position'], sp.inputs[0])
        lo, hi = fine['dust']
        d = remap(math_('ADD', sp.outputs['Z'], remap(noise(2.6, 4), .25, .75, -.09, .09)), hi, lo)
        d = mul(mul(d, remap(noise(11, 3), .2, .8, .72, 1.0)), fine['dust_k'])
        base = mix(d, base, linear(DUST))
        rgh = mix(d, rgh if rgh is not None else (rough,) * 3 + (1.0,), (.95, .95, .95, 1.0))
        if metal:
            me_ = mix(d, (metal,) * 3 + (1.0,), (0.0, 0.0, 0.0, 1.0))
            L(me_, b.inputs['Metallic'])
    if sock(base):
        L(base, b.inputs['Base Color'])
    if rgh is not None:
        L(rgh, b.inputs['Roughness'])
    return m


def fade_material(name, hex_, rag, soft):
    """stain() 用：一种颜色，不透明度按离原点多远淡出（距离由 stain() 写在名叫 fade 的 UV 里），边缘用噪点打碎。"""
    _, rough, metal, _, _ = MAT[name]
    m = bpy.data.materials.new(name + '.fade')
    if not m.node_tree:
        m.use_nodes = True
    nt = m.node_tree
    N, L = nt.nodes.new, nt.links.new
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value, b.inputs['Metallic'].default_value = linear(hex_), rough, metal
    tc, uv, ln = N('ShaderNodeTexCoord'), N('ShaderNodeUVMap'), N('ShaderNodeVectorMath')
    uv.uv_map, ln.operation = 'fade', 'LENGTH'
    L(uv.outputs[0], ln.inputs[0])
    no = N('ShaderNodeTexNoise')
    no.inputs['Scale'].default_value, no.inputs['Detail'].default_value = 9, 5
    L(tc.outputs['Object'], no.inputs['Vector'])
    ad, mu, r = N('ShaderNodeMath'), N('ShaderNodeMath'), N('ShaderNodeMapRange')
    mu.operation = 'MULTIPLY'
    L(no.outputs[0], mu.inputs[0])
    mu.inputs[1].default_value = rag
    L(ln.outputs['Value'], ad.inputs[0])
    L(mu.outputs[0], ad.inputs[1])
    r.inputs['From Min'].default_value, r.inputs['From Max'].default_value = 1 + rag / 2 - soft, 1 + rag / 2          # 0 = 全是痕迹，1 = 全透
    L(ad.outputs[0], r.inputs['Value'])
    tr, ms = N('ShaderNodeBsdfTransparent'), N('ShaderNodeMixShader')
    out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
    L(r.outputs['Result'], ms.inputs[0])
    L(b.outputs[0], ms.inputs[1])
    L(tr.outputs[0], ms.inputs[2])
    L(ms.outputs[0], out.inputs['Surface'])
    return m
