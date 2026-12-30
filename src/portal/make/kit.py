# 第九日 · 主页精细模型的零件库（Blender 5.3，由 tools/blender.mjs 调用，不单独运行）
#
# 坐标：和游戏的低面数模型同一套（米；x 右、y 上、z 朝前），照抄 src/art/make/*.js 的数字就能对上。换成 Blender 坐标只在 P() 一处。
# 用法：模型文件写 build(k)，k 是 Kit。先 k.part('turret', 轴心)，再往里加零件。样例见 anvil.py。
#   plate 一块厚板（可以切缝）  wedge 楔形块（给一堆点，取凸包）  prism 直柱  box 方块  lathe 车削件  pipe 管线  clamps 卡箍
#   bolts 螺栓排  hatch 圆舱门  grille 百叶  groove 在做好的件上铣一条槽  stripes 斜条  band 横带  number 大编号
#   通用件（C-185）：case 厚板包着的箱子  wheel 车轮  leg 液压支腿  strut 液压撑杆  beacon 警戒灯  headlamp 车灯；（C-202）track 一条宽履带  clay 白模；slash 45 度白斜条  stain 使用痕迹  thin 把游戏里放大的炮收细
#   （C-207，美术评审 ART-730、731）lamps 前灯组（两格小灯，所有车和飞机共用，每车最多两组）  ram 深色车首件（铲、保险杠）  wheel(shoulder=True) 顺着胎肩的花纹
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
# 16. 网页只画正面，Blender 两面都画：面朝反了，在 Blender 里看不出，网页上就是看穿的洞（C-314）。封口的件 _obj() 按体积把朝向定好；自己拼的薄片、碗，朝向在做它的函数里定好，再传 wound=True。
#     敞口的车削件看里面的（轮辋、灯碗）写 turn=True；履带板后面有 belt() 衬底。导出时 export_fine.py 会报「源模型漏的件」，有就在这里或模型里改。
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
    'mark':      ('rigWhite', .8, .0, 'decal', 'ART 8 载具的条和编号：哑光的白漆；tokens.rigWhite（和游戏里的车一样，比 liveryWhite 暗两档；C-185，ART-445）'),
    'line':      ('liveryWhite', .8, .0, 'decal', '路面的白线；tokens.liveryWhite。车上的白漆不用它'),
    'wall':      ('armorPaleD', .85, .0, 'paint', 'ART 4.1 米白；tokens.armorPaleD（装甲墙的米白）。暖色交给光，不写进固有色'),
    'wallSun':   ('armorPaleN', .85, .0, 'paint', '斜对着太阳的装甲墙：米白暗一档；tokens.armorPaleN。展示台的墙转向太阳后吃光多 1.8 倍，用它受光面才不比车亮（C-185）'),
    'wallTop':   ('b8ArmorTopK', .85, .0, 'paint', 'tokens.b8ArmorTopK 墙顶走道、压顶'),
    'orange':    ('#ee6204', .7, .0, 'decal', 'ART 4.2 工业橙，只上墙不上车'),
    'orangeSun': ('#a94402', .95, .0, 'decal', '斜对着太阳的装甲墙上的工业橙：暗一档（和 wallSun 同理，吃光多 1.8 倍；C-202，ART-650）。只给展示台的墙用'),
    'shanghai':  ('#833e40', .75, .0, 'decal', 'ART 4.2 上海暗红漆，只上墙不上车'),
    'road':      ('#515464', .85, .0, 'road', 'ART 4.2 路面'),
    'gun':       ('gunmetal', .42, .55, 'metal', 'ART 4.1 深灰黑；tokens.gunmetal'),
    'steel':     ('steel', .38, .8, 'metal', 'tokens.steel 裸钢'),
    'brass':     ('#695634', .62, .45, 'metal', '旧黄铜：炮弹的药筒（C-213）。tokens.brass 在黄昏的暖光里会变成亮橙，这里取它暗一档、灰一档的色；哑、偏暗，不许亮金'),
    'tip':       ('rigWhite', .8, .0, 'paint', '弹头上那一截哑光白（C-213）；和车上的条同一个 tokens.rigWhite。它是弹体的一部分，不是薄片，白模里照样看得见'),
    'bare':      ('#b4b8b7', .42, .55, 'plain', '磨出来的金属色：铲的下沿这类天天蹭地的边（金属度不拉满，不然只映出暗的天）'),
    'soot':      ('#0b0a09', .95, .0, 'plain', '排气口的烟黑'),
    'dust':      ('#8e897d', .95, .0, 'plain', '浮土的颜色（同下面的 DUST）：车首件下沿蹭上的一道灰（ram()），只当 stain 用'),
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
    'dust_k': .5,           # 浮土最浓处盖住几成（C-185，ART-444：0.78 时轮子像陶土）
    # 厚重感的比例（规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 1.2 节「精细版」一列；C-185）。case()、wheel() 的默认值从这里取
    'plate': .2,            # 主装甲看得见的板边最薄多少（米，0.20 到 0.65）；不出现 0.08 以下的薄片
    'skirt': .25,           # 侧裙最薄多少（米）
    'wheel': .5,            # 车轮直径 ÷ 驾驶室顶高，至少（美术评审 12-30 定 50%）；k.wheel_r(车顶高) 给出最小半径
    'tyre': .45,            # 胎宽 ÷ 车轮直径，至少；胎的外侧面和车身侧面齐平或更靠外
    'small': 40,            # 最长边不到 0.5 米的小件最多几个（螺栓、扶手、天线不算）；螺栓只在板角
}
DUST = '#8e897d'                                                                           # 浅灰的土
DUSTY = ('green', 'greenDark', 'grey', 'greyDark', 'gun', 'steel', 'rubber')               # 会蒙土的材质：车身、履带、轮子
LAMP_MAX = (.32, .095)                                                                     # 一组前灯的发光面最大多少（宽, 高）：铁砧 v5 那一组（ART-730）。lamps() 超了就报错
DUST_PART = {'rubber': .28, 'gun': .8}                                                    # 这几种材质的浮土再乘一个数：轮缘留深色橡胶，履带（gun）比轮子暗一档（ART-444）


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


def outward(bm):
    """每一块的面朝外（C-314）。Blender 自己的 recalc 只看离中心最远的那一个面，百叶的叶片、薄盖板这类很薄的件会整块翻过来：Blender 里两面都画，看不出；网页只画正面，那里就看穿了。
    封口的块按体积的正负定，不猜。没封口的（碗、薄片）谁朝外说不准，由做它的函数定（lathe 的 turn），导出时再按看得见的那一面核一遍。"""
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    left = set(bm.faces)
    while left:
        one = [left.pop()]
        for f in one:
            for ed in f.edges:
                for g in ed.link_faces:
                    if g in left:
                        left.discard(g)
                        one.append(g)
        if all(len(ed.link_faces) == 2 for f in one for ed in f.edges):
            o = one[0].verts[0].co.copy()
            v = 0
            for f in one:
                q = [x.co - o for x in f.verts]
                v += sum(q[0].dot(q[i].cross(q[i + 1])) for i in range(1, len(q) - 1))
            if v < 0:
                bmesh.ops.reverse_faces(bm, faces=one)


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

    def _obj(self, name, bm, mat, bevel=0, limit=25, smooth=None, wound=False):
        """bm 用整车的游戏坐标。bevel 倒角宽（米）；smooth：小于这个角度的折边画成圆的（车削件、管子）。"""
        e, piv = self.parts[self.now]
        for v in bm.verts:
            v.co = P(v.co) - P(piv)
        if not (self.__dict__.pop('_wound', False) or wound):     # wound：做它的函数已经定好了朝向
            outward(bm)
        bm.normal_update()                                       # 下面按折边的角度定硬边；新面的法线还没算过时角度全是 0，硬边会被画圆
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
    def lathe(self, at, axis, prof, mat='gun', n=32, smooth=35, name='lathe', phase=0, open_=False, turn=False):
        """车削件：从 at 沿 axis，prof 是 [(半径, 走多远)…]。半径 0 收成尖。open_：起头不封口（炮口、管口）。
        不封口的朝哪边看得见，由 prof 的走向定：顺着 axis 往前走，朝外看得见；往回走，看得见的是孔里面。turn：反过来（轮辋、灯碗、盘：从敞着的那一头往里看），少了它网页上是一个看穿的洞（C-314）。"""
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
        for r in (rings[-1:] if open_ else (rings[0][::-1], rings[-1])):
            if len(r) > 1:
                bm.faces.new(r)
        wide = max(((a[0] + b[0], b[1] - a[1]) for a, b in zip(prof, prof[1:]) if abs(b[1] - a[1]) > 1e-6), default=(0, 0))      # 封了口的：最粗的那一圈一定朝外
        if turn if open_ else wide[1] < 0:
            bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
        self._wound = open_ or wide[1] != 0                      # 不当参数传：别处换过 _obj 的（工厂的 shop.py、尸潮）没有这个参数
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

    # ---------- 车上的通用件（C-185：轮式车、发射车、运输车直接调用；要厚重就用它们的默认粗细，不要改细） ----------
    def case(self, lo, hi, t=None, mat='green', core='greenDark', inset=None, cuts=None, bevel=.035, name='case'):
        """厚板包着的箱子（发射箱、弹药箱、车厢）：lo、hi 是两个对角 (x, y, z)，t 板厚。上下左右各一整块厚板，前后两头不封，面板缩进去 inset，板的端头露在箱口，看得见板厚。
        cuts：{'u' | 'l' | 'r': [板缝…]}。返回 {'u', 'd', 'l', 'r': [Panel…]}，交给 number / slash / band 刷漆。"""
        (x0, y0, z0), (x1, y1, z1) = lo, hi
        t = t or self.fine['plate']                              # 板厚默认取 FINE['plate']
        inset = inset or t
        cuts, mid = cuts or {}, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
        self.box(mid, (x1 - x0 - t, y1 - y0 - t, z1 - z0 - 2 * inset), core, 0, name=name + '.core')
        F = {'u': ([(x0, y1, z0), (x1, y1, z0), (x1, y1, z1), (x0, y1, z1)], (0, -t, 0)), 'd': ([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], (0, t, 0)),
             'l': ([(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)], (t, 0, 0)), 'r': ([(x1, y0, z0), (x1, y0, z1), (x1, y1, z1), (x1, y1, z0)], (-t, 0, 0))}
        out = {f: self.plate(q, d, core if f == 'd' else mat, bevel, cuts.get(f, ()), .028, core, name=f'{name}.{f}') for f, (q, d) in F.items()}
        for z, sg in ((z1, -1), (z0, 1)):
            self.box((mid[0], mid[1], z + sg * inset), (x1 - x0 - 2 * t + .02, y1 - y0 - 2 * t + .02, .04), 'greyDark', 0, name=name + '.face')
        return out

    def wheel_r(self, roof):
        """车轮最小半径：roof 是车顶高（缩放前）。直径不小于车顶高的 FINE['wheel']。"""
        return roof * self.fine['wheel'] / 2

    def wheel(self, at, s, r=.68, w=None, mat='greyDark', nuts=8, lugs=20, shoulder=False):
        """一只车轮：at 是轮胎朝外那一面的圆心（放在和车身侧面齐平或更靠外），s 朝外的方向（-1 左、1 右），r 半径（不小于 wheel_r(车顶高)），w 胎宽（默认 直径 × FINE['tyre']）。
        C-202（ART-651，原来像轿车轮）：轮辋直径是轮径的 54%（不超过 55%），胎壁厚；轮辋用深灰（比车身侧面暗一档以上）；胎肩一圈 lugs 块花纹；轮心 nuts 颗螺栓（默认 8）。
        胎肩是斜的，中间一道沟；轮毂是凹进去的一只盘。导出 glb 时（flat）只留朝外那一圈花纹。
        shoulder=True（C-207，从 mule.py 的 lugs() 并进来）：花纹块顺着斜的胎肩贴下来，只高出胎面 2 厘米，近看不像拖拉机轮；轴高要比 r 多 0.02 才刚好踩地。默认 False 是原来的平方块，铁砧、连枷不变。"""
        w = w or 2 * r * self.fine['tyre']
        o, ax = V(at), Vector((s, 0, 0))
        self.lathe(o, -ax, [(r * .52, .02), (r - .08, 0), (r, .06), (r, w * .44), (r - .035, w * .46), (r - .035, w * .54), (r, w * .56), (r, w - .06), (r - .08, w), (r * .52, w)], 'rubber', 40, name='tyre', open_=True)
        self.lathe(o, -ax, [(r * .56, .022), (r * .54, -.004), (r * .54, .03), (r * .47, .06), (r * .42, .11), (r * .24, .11), (r * .22, .02), (0, .02)], mat, 36, name='rim', open_=True, turn=True)
        self.lathe(o, -ax, [(r * .2, -.03), (r * .2, .1)], 'gun', 20, name='hub')
        if nuts:
            self.bolts([o - ax * .112 + Vector((0, math.sin(a), math.cos(a))) * r * .33 for a in (j / nuts * math.tau + .3 for j in range(nuts))], ax, .04, .03)
        if lugs and shoulder:
            g = math.tau * r / lugs * .3
            one = self.wedge([(-s * d, q, z) for z in (-g, g) for d, q in ((.012, r - .1), (.012, r - .055), (.062, r + .02), (w * .4, r + .02), (w * .4, r - .03))], 'rubber', 0, 'lug')
            turn = lambda i: Matrix.Rotation(i / lugs * math.tau, 4, 'X')
            ms = [Matrix.Translation(o) @ turn(i) for i in range(lugs)]
            if not self.flat:                                    # 里侧那一圈错开半格；glb 里省掉
                ms += [Matrix.Translation(o - ax * w) @ turn(i + .5) @ Matrix.Rotation(math.pi, 4, 'Y') for i in range(lugs)]
            self.copies(one, ms, 'lugs')
        elif lugs:
            hx, g = w * .15, math.tau * r / lugs * .28
            lug = self.prism([(-hx, -.03, -g), (-hx, -.03, g), (-hx, .028, g * .8), (-hx, .028, -g * .8)], (2 * hx, 0, 0), 'rubber', 0, 'lug')
            rows = ((w * .16, 0),) if self.flat else ((w * .16, 0), (w * .84, .5))
            self.copies(lug, [Matrix.Translation(o - ax * d) @ Matrix.Rotation((i + ph) / lugs * math.tau, 4, 'X') @ Matrix.Translation((0, r - .004, 0)) for d, ph in rows for i in range(lugs)], 'lugs')

    def leg(self, at, case=(.52, .46, .44), rod=.14, foot=(.8, .16, .7)):
        """液压支腿：at 是外筒顶面的正中，脚板踩在地面（y = 0）。外筒是方的厚箱，活塞杆粗短。车尾、车腰要撑地的都用它。"""
        x, y, z = at
        self.box((x, y - case[1] / 2, z), case, 'greyDark', .03, name='leg.case')
        self.lathe((x, y - case[1] + .02, z), (0, -1, 0), [(rod, 0), (rod, y - case[1] - foot[1] + .03)], 'steel', 24, name='leg.rod')
        self.box((x, foot[1] / 2, z), foot, 'gun', .025, name='leg.foot')

    def strut(self, a, b, r=.2):
        """液压撑杆：a 缸底，b 杆头。缸筒占六成长，活塞杆是缸筒的六成粗，两头各一只横着的耳座。顶起发射箱、铲、吊臂的都用它，不用细杆。"""
        a, b = V(a), V(b)
        self.pipe([a, a.lerp(b, .62)], r, 'greyDark', 0, 20, 'strut')
        self.pipe([a.lerp(b, .55), b], r * .6, 'steel', 0, 16, 'strut.rod')
        for q in (a, b):
            self.lathe(q - Vector((r * 1.1, 0, 0)), (1, 0, 0), [(r * 1.25, 0), (r * 1.25, r * 2.2)], 'gun', 20, name='strut.eye')

    def beacon(self, at, s=1.0):
        """琥珀警戒灯：at 是底座底面的正中，s 大小。矮墩的座、一截灯、一只帽，没有细护栅。"""
        c = V(at)
        self.box(c + Vector((0, .11 * s, 0)), (.4 * s, .22 * s, .4 * s), 'greyDark', .02, name='beacon.base')
        self.lathe(c + Vector((0, .22 * s, 0)), (0, 1, 0), [(.13 * s, 0), (.13 * s, .14 * s), (0, .14 * s)], 'amber', 24, name='beacon')
        self.lathe(c + Vector((0, .36 * s, 0)), (0, 1, 0), [(.2 * s, 0), (.2 * s, .06 * s), (.1 * s, .12 * s), (0, .12 * s)], 'gun', 24, name='beacon.cap')

    def headlamp(self, at, size=(.32, .1), aim=(0, -.2, 1)):
        """车灯：at 是灯面的正中，朝 +z，埋在一只深色的灯井里；同时登记给灯光台（车灯照地）。"""
        x, y, z = at
        self.box((x, y, z - .06), (size[0] + .1, size[1] + .08, .12), 'pitch', .01, name='lamp.well')
        self.box((x, y, z), (size[0], size[1], .03), 'lamp', .006, name='lamp')
        self.anchors.setdefault('headlights', []).append(((x, y, z + .08), aim))

    def lamps(self, at, cell=(.11, .07), gap=.035, aim=(0, -.2, 1), pitch=0, box=None, name='lamps'):
        """前灯组（C-207，美术评审 ART-730）：所有车和飞机的前灯都用它，不再各画各的（原来的 headlamp 是一整块发光面，三辆车都因此有一张「脸」）。
        样子照铁砧 v5：两格并排的小灯埋在一只深色灯井里，中间和两边各一道竖栅。at 是灯面的正中，朝 +z；cell 每格的宽和高，gap 两格之间；pitch 灯面抬头多少弧度（同 box() 的 pitch，铁砧是 -.2）；
        box：给一种材质名就加一只灯壳和一道短檐（装在平板前面时用），不给就只有灯井（埋在板边里时用）。同时登记给灯光台（车灯照地）。
        规矩写死在这里，违反就报错：一组的发光面不大于铁砧那一组（LAMP_MAX）；每辆车最多两组；车鼻、机头正中（|x| < 0.3）不放灯。"""
        w, h = cell
        W = 2 * w + gap
        if W > LAMP_MAX[0] + 1e-6 or h > LAMP_MAX[1] + 1e-6:
            raise ValueError(f'前灯 {W:.2f} × {h:.2f} 比铁砧那一组（{LAMP_MAX[0]} × {LAMP_MAX[1]}）大（ART-730）')
        if abs(at[0]) < .3:
            raise ValueError('车鼻、机头正中不放灯（ART-730）')
        self.lamp_sets = getattr(self, 'lamp_sets', 0) + 1
        if self.lamp_sets > 2:
            raise ValueError('每辆车最多两组前灯（ART-730）')
        m = Matrix.Translation(at) @ Matrix.Rotation(pitch, 4, 'X')
        slab = lambda x0, x1, y0, y1, z0, z1, mat, b, nm: self.wedge([m @ Vector((x, y, z)) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], mat, b, nm)
        if box:
            slab(-W / 2 - .09, W / 2 + .09, -h / 2 - .08, h / 2 + .08, -.22, -.012, box, .02, name + '.box')
            slab(-W / 2 - .09, W / 2 + .09, h / 2 + .045, h / 2 + .08, -.22, .06, box, .012, name + '.brow')
        slab(-W / 2 - .045, W / 2 + .045, -h / 2 - .04, h / 2 + .04, -.07, -.01, 'pitch', .008, name + '.well')
        for q in (-1, 1):
            c = q * (w + gap) / 2
            slab(c - w / 2, c + w / 2, -h / 2, h / 2, -.03, .008, 'lamp', .005, name)
        for x in (-W / 2 - .022, 0, W / 2 + .022):
            slab(x - .012, x + .012, -h / 2 - .05, h / 2 + .05, -.005, .026, 'gun', 0, name + '.bar')
        self.anchors.setdefault('headlights', []).append(((at[0], at[1], at[2] + .08), aim))

    def ram(self, x0, x1, y0, y1, z, t=.34, segs=4, lean=0.0, sweep=0.0, flat=None, mat='iron', body=None, edge='dust', fade=.2, name='ram'):
        """深色车首件（C-207，美术评审 ART-731）：铁砧的铲、驮马和连枷的保险杠、牧犬的铲板是同一个母题，新车一律用它。
        一道近黑的厚梁：x0 到 x1 是宽，y0 到 y1 是高，z 是正面上沿在哪；t 板厚（从上面看得见的那道板边，不小于 0.30）；segs 正面竖着切成几段（3 到 5）；
        lean 下沿比上沿多往前伸多少（铲）；sweep 两头往后收多少，flat 中间平的一段多宽（保险杠：中间平、两边往后收；sweep 不是 0 时两头各算一段）。
        body：车体宽，给了就查「宽度不小于车体」。edge：下沿蹭上的一道灰（材质名，'dust' 浮土色、'bare' 磨出的金属色、None 不要），fade 这道灰有多高；它不进 glb（同 stain）。
        返回正面的面板。撑在车体上的臂由各车自己加。"""
        if t < .3 - 1e-6:
            raise ValueError(f'车首件板厚 {t} 不到 0.30（ART-731）')
        if not 3 <= segs <= 5:
            raise ValueError('车首件分 3 到 5 段（ART-731）')
        if body is not None and x1 - x0 < body - 1e-6:
            raise ValueError(f'车首件宽 {x1 - x0:.2f} 小于车体 {body}（ART-731）')
        if sweep:
            f = (flat if flat is not None else (x1 - x0) * .55) / 2
            c = (x0 + x1) / 2
            runs = [(x0, c - f, z - sweep, z, 1), (c - f, c + f, z, z, segs - 2), (c + f, x1, z, z - sweep, 1)]
        else:
            runs = [(x0, x1, z, z, segs)]
        out = []
        for xa, xb, za, zb, n in runs:
            a, b, c, d = Vector((xa, y1, za)), Vector((xb, y1, zb)), Vector((xb, y0, zb + lean)), Vector((xa, y0, za + lean))
            e, up = (b - a).normalized(), (a - d).normalized()
            nrm = e.cross(up)
            face = self.plate([a, b, c, d], tuple(-nrm * t), mat, .05, [(a.lerp(b, i / n), d.lerp(c, i / n)) for i in range(1, n)], .03, 'pitch', .1, name)
            if edge:
                self.stain(face, d.lerp(c, .5), e, up, ((c - d).length + .2, 2 * fade + .2), d, [up * fade], edge, .7, .35, name + '.dust')
            out += face
        return out

    def belt(self, x, loop, w, name='track.belt'):
        """履带板后面的一圈衬底（C-314）：板和板之间有两三厘米的缝，没有它就从缝里看穿到背景。loop 是履带板中线那一圈 (z, y)，w 比履带略窄。近黑，缝看上去仍然是缝。"""
        keep = [p for i, p in enumerate(loop) if i % 2 == 0 or (p - loop[i - 1]).length > .2 or (loop[(i + 1) % len(loop)] - p).length > .2]
        n, bm, rings = len(keep), bmesh.new(), []
        for dx, d in ((-w / 2, .008), (w / 2, .008), (w / 2, .032), (-w / 2, .032)):
            ring = []
            for i, p in enumerate(keep):
                e = ((p - keep[i - 1]).normalized() + (keep[(i + 1) % n] - p).normalized()).normalized()
                m = Vector((-e.y, e.x))                          # 往圈里
                if m.dot(sum(keep, Vector((0, 0))) / n - p) < 0:
                    m = -m
                ring.append(bm.verts.new((x + dx, p.y + m.y * d, p.x + m.x * d)))
            rings.append(ring)
        for a, b in zip(rings, rings[1:] + rings[:1]):
            for i in range(n):
                j = (i + 1) % n
                bm.faces.new((a[i], a[j], b[j], b[i]))
        return self._obj(name, bm, 'pitch')

    def track(self, x, s, run, w=.9, pitch=.215, wheel='greenDark', top=None):
        """一条露在外面的宽履带（C-202，照 anvil.py 的 track() 做成通用的；履带车都用它）：x 履带中线，s 朝外的方向（-1、1），run = [(z, 轴高, 半径, 是不是主动轮或诱导轮)…]，w 履带宽
        （规格单：不小于 0.85，且不小于车体宽的两成），pitch 履带板的节距。轮子外缘绷出一圈路线，等距放履带板；负重轮是凹进去的盘，带一圈胶。top：履带上沿不许高过它（米），高了报错，免得穿进车体。
        导出 glb 时（flat）省掉胶块、轮子边数减半。返回履带的最高点。"""
        pts = [Vector((z + math.cos(a) * (r + .06), y + math.sin(a) * (r + .06))) for z, y, r, *_ in run for a in (i / 40 * math.tau for i in range(40))]
        pts.sort(key=lambda p: (p.x, p.y))                       # 凸包：绷直的一圈
        def chain(ps):
            h = []
            for p in ps:
                while len(h) > 1 and (h[-1] - h[-2]).cross(p - h[-2]) <= 1e-9:
                    h.pop()
                h.append(p)
            return h[:-1]
        loop = chain(pts) + chain(pts[::-1])
        high = max(p.y for p in loop) + .09
        if top is not None and high > top + 1e-6:
            raise ValueError(f'履带上沿 {high:.2f} 高过 {top}，会穿进车体')
        table, t = [], 0
        for a, b in zip(loop, loop[1:] + loop[:1]):
            table.append((a, b, (b - a).length, t))
            t += (b - a).length
        at = lambda d: next((a.lerp(b, (d - t0) / l) for a, b, l, t0 in table if t0 <= d <= t0 + l + 1e-6), loop[0])
        n, ms = round(t / pitch), []
        for i in range(n):
            d = i / n * t
            c, e = at(d), at((d + .06) % t) - at((d - .06) % t)
            ms.append(Matrix.Translation((x, c.y, c.x)) @ Matrix.Rotation(-math.atan2(e.y, e.x), 4, 'X'))
        hw, g = w / 2, pitch * .44
        shoe = self.prism([(-hw, -.03, -g), (-hw, -.03, g), (-hw, .03, g - .01), (-hw, .03, -g + .01)], (w, 0, 0), 'gun', .008 if not self.flat else 0, 'shoe')
        self.copies(shoe, ms, 'track')
        self.belt(x, loop, w * .9)
        if not self.flat:
            pads = self.prism([(-hw * .88, -.06, -.045), (-hw * .88, -.06, .045), (-hw * .88, -.02, .065), (-hw * .88, -.02, -.065)], (w * .88, 0, 0), 'rubber', 0, 'pad')
            self.copies(pads, ms, 'pads')
        seg = 36 if not self.flat else 18
        for z, y, r, *big in run:
            big = bool(big and big[0])
            self.lathe((x - s * w * .36, y, z), (s, 0, 0), [(r, 0), (r, w * .74), (r * .86, w * .76), (r * .8, w * .66), (r * .42, w * .62), (r * .38, w * .78), (r * .22, w * .82), (0, w * .82)], 'gun' if big else wheel, seg, name='wheel')
            if not big:
                self.lathe((x - s * w * .37, y, z), (s, 0, 0), [(r + .02, 0), (r + .02, w * .72)], 'rubber', seg, name='tyre')
        return high

    def clay(self, hex_='#b4b1a9'):
        """白模（C-202；规格单第 9 节第 10 条「做细节前先交白模」）：build 完以后调，所有零件换成同一种浅灰哑光漆，白漆薄片和使用痕迹不渲染。只用来看大形和轻重，不出正式图。"""
        m = bpy.data.materials.new('clay')
        if not m.node_tree:
            m.use_nodes = True
        b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value, b.inputs['Metallic'].default_value = linear(hex_), .9, 0
        for o in self.objs:
            names = [q.name.split('.')[0] for q in o.data.materials if q]
            if any(q in MAT and MAT[q][3] == 'decal' for q in names) or any('.fade' in q.name for q in o.data.materials if q):
                o.hide_render = True
                continue
            o.data.materials.clear()
            o.data.materials.append(m)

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
    if kind == 'decal' and name not in ('mark', 'line'):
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
        d = mul(mul(d, remap(noise(11, 3), .2, .8, .72, 1.0)), fine['dust_k'] * DUST_PART.get(name, 1))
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
