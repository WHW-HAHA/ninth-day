# 第九日 · 工厂页 · 亚洲坦克总装线（C-263 小样）。Blender 5.3：blender -b --factory-startup -noaudio -t 4 -P line.py -- <bridge.json> <任务;任务…>
# 任务 = 光,机位,宽,高,采样,输出文件。光：clay 灰模 / night 夜；机位：main 五个工位同框 / close 吊装炮塔近景。
#
# 坐标（Blender，米）：线沿 +X 走（左进右出），镜头在 -Y 一侧偏右，+Y 是后墙。工位中心 x = -21.6、-10.8、0、10.8、21.6。
# 车：只建一辆 anvil.build()，零件按装配顺序分进不挂在场景里的集合（hull、power、wheels、track、turret、gun、tarmor、fit、skirt、paint、lit），
#     五个工位用「集合实例」摆出来，网格只有一份。零件从精细版拆，不重画。
# 能动：机械臂每个关节是一个空物体（arm3.yaw / .shoulder / .elbow / .wrist / .tool），转它就是转关节；液压缸两截各自盯着对面的销子（约束），关节转了它会跟着伸缩；
#       每个工位的每一组零件是一个单独的实例物体（st3.turret 这类），原点在它的安装位置；传送带是单独的物体（line.slats、feed.belt）。
# 光：和主页的「夜」同一个世界：近黑的青蓝底，每个工位头顶一盏琥珀工作灯（固定不动，不扫），后墙一排琥珀灯。没有红灯。
# 颜色全用 kit.MAT 里现成的；没加新颜色。
import math
import os
import re
import sys
import json
import time

import bmesh
import bpy
from mathutils import Matrix, Vector

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import kit as K          # noqa: E402
import anvil             # noqa: E402

ARGS = sys.argv[sys.argv.index('--') + 1:]
BRIDGE = json.load(open(ARGS[0], encoding='utf-8'))
JOBS = [j.split(',') for j in ARGS[1].split(';') if j]
S = bpy.context.scene
SC = S.collection
XS = [-21.6, -10.8, 0.0, 10.8, 21.6]                     # 五个工位
SCALE = anvil.META['scale']
RAD = math.radians


# ---------- 基础 ----------
def setup():
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    p = bpy.context.preferences.addons['cycles'].preferences
    gpu = []
    for t in ('OPTIX', 'CUDA'):
        p.compute_device_type = t
        p.get_devices()
        gpu = [d for d in p.devices if d.type == t]
        if gpu:
            break
    if not gpu:
        raise SystemExit('没有找到能用的显卡，不用处理器硬算')
    for d in p.devices:
        d.use = d.type == t
    S.render.engine = 'CYCLES'
    c = S.cycles
    c.device, c.adaptive_threshold, c.use_denoising, c.denoiser, c.denoising_use_gpu = 'GPU', .015, True, 'OPENIMAGEDENOISE', True
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.sample_clamp_indirect, c.time_limit = 5, 2, 3, 6, 200
    S.render.use_persistent_data = True
    S.view_settings.view_transform, S.view_settings.look = 'Standard', 'None'          # 同 stage.py：颜色对得上表


k = None


def M(name):
    return k.mat(name)


def empty(name, parent=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    e.empty_display_size = .5
    SC.objects.link(e)
    e.parent, e.location, e.rotation_euler = parent, loc, rot
    return e


def obj(name, bm, mat, parent=None, bevel=0, smooth=0):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    me.materials.append(M(mat))
    if smooth:
        for p in me.polygons:
            p.use_smooth = True
        try:
            me.set_sharp_from_angle(angle=RAD(smooth))
        except Exception:
            pass
    o = bpy.data.objects.new(name, me)
    SC.objects.link(o)
    o.parent = parent
    if bevel:
        m = o.modifiers.new('edge', 'BEVEL')
        m.width, m.segments, m.limit_method, m.angle_limit = bevel, 1, 'ANGLE', RAD(25)
    return o


def hull(name, pts, mat, parent=None, bevel=.04):
    """一堆点的凸包（物体自己的坐标）。"""
    bm = bmesh.new()
    vs = [bm.verts.new(p) for p in pts]
    r = bmesh.ops.convex_hull(bm, input=vs)
    bmesh.ops.delete(bm, geom=[g for g in set(r['geom_interior'] + r['geom_unused']) if isinstance(g, bmesh.types.BMVert)], context='VERTS')
    bmesh.ops.dissolve_limit(bm, angle_limit=RAD(.6), verts=bm.verts, edges=bm.edges)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return obj(name, bm, mat, parent, bevel)


def box(name, size, c, mat, parent=None, bevel=.03):
    x, y, z = (s / 2 for s in size)
    return hull(name, [(c[0] + i * x, c[1] + j * y, c[2] + l * z) for i in (-1, 1) for j in (-1, 1) for l in (-1, 1)], mat, parent, bevel)


def taper(name, x0, x1, a, b, mat, parent=None, bevel=.05, z0=0, z1=0):
    """沿 X 的箱形梁：x0 处截面 a=(宽 y, 高 z)，x1 处 b。"""
    return hull(name, [(x, j * s[0] / 2, zc + l * s[1] / 2) for x, s, zc in ((x0, a, z0), (x1, b, z1)) for j in (-1, 1) for l in (-1, 1)], mat, parent, bevel)


def cyl(name, r, d, axis, c, mat, parent=None, n=32):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r, depth=d)
    rot = {'Z': Matrix.Identity(4), 'Y': Matrix.Rotation(RAD(90), 4, 'X'), 'X': Matrix.Rotation(RAD(90), 4, 'Y')}[axis]
    bmesh.ops.transform(bm, matrix=Matrix.Translation(c) @ rot, verts=bm.verts)
    return obj(name, bm, mat, parent, 0, smooth=40)


def tube(name, pts, r, mat, parent=None, n=10):
    """折线管（缆、软管）：一段一段的圆柱，接头处多伸一点盖住缝。"""
    bm = bmesh.new()
    for a, b in zip(pts, pts[1:]):
        a, b = Vector(a), Vector(b)
        d = b - a
        g = bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r, depth=d.length + r)
        bmesh.ops.transform(bm, matrix=Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4(), verts=g['verts'])
    return obj(name, bm, mat, parent, 0, smooth=40)


def text(name, s, at, right, up, h, mat='line', parent=None):
    """漏板数字（和游戏同一套字形）：一片贴在面上的薄片。at 是左下角。"""
    at, right, up = Vector(at), Vector(right).normalized(), Vector(up).normalized()
    n = right.cross(up)
    bm, x = bmesh.new(), 0
    for ch in s:
        for tri in BRIDGE['digits'][int(ch)]:
            q = [at + right * ((p[0] + x) * h) + up * (p[1] * h) for p in tri]
            if (q[1] - q[0]).cross(q[2] - q[0]).dot(n) < 0:
                q.reverse()
            try:
                bm.faces.new([bm.verts.new(p) for p in q])
            except ValueError:
                pass
        x += .71
    o = obj(name, bm, mat, parent)
    o['decal'] = 1
    return o


def quad(name, pts, mat, parent=None):
    bm = bmesh.new()
    bm.faces.new([bm.verts.new(p) for p in pts])
    o = obj(name, bm, mat, parent)
    o['decal'] = 1
    return o


def keep_parent(child, parent):
    """挂到 parent 下面，世界位置不变。"""
    bpy.context.view_layer.update()
    mw = child.matrix_world.copy()
    child.parent = parent
    child.matrix_parent_inverse = parent.matrix_world.inverted()
    child.matrix_world = mw


# ---------- 坦克：建一辆，拆成集合 ----------
COL = {}


def col(name):
    if name not in COL:
        COL[name] = bpy.data.collections.new('part.' + name)
    return COL[name]


def split_tank():
    global k
    k = K.Kit(BRIDGE, flat=False, seg=1, fine=anvil.META.get('fine'))
    anvil.build(k)
    bpy.context.view_layer.update()
    T_ARM = {'blade', 'barb', 'side', 'aps', 'aps.tube', 'smoke', 'smoke.rail', 'bin', 'tray', 'tube', 'rack.side', 'rack.back', 'rack.strap', 'eye', 'beacon.base', 'beacon.cap', 'beacon.bar'}
    POWER = {'socket', 'spool', 'reel', 'cable', 'tail.box'}
    FIT = {'ram', 'ram.face', 'ram.arm', 'tow', 'clip'}
    PAINT = {'number', 'band', 'slash', 'stripes', 'paint', 'soot', 'worn', 'stain'}
    info = {}
    for o in list(k.objs):
        part = o.parent.name
        base = re.sub(r'\.\d{3}$', '', o.name)
        base = base[:-5] if base.endswith('.core') else base           # 厚板切缝后的深色芯，跟着它的板走
        mat = re.sub(r'\.\d{3}$', '', o.data.materials[0].name) if o.data.materials else ''
        cs = [o.matrix_world @ Vector(c) for c in o.bound_box]
        c = sum(cs, Vector()) / 8
        gx, gy, gz = c.x, c.z, -c.y                                  # 游戏坐标：x 右、y 上、z 前
        side = 'L' if gx < 0 else 'R'                                # L = 车的左侧 = 朝镜头的一侧
        if mat in ('mark', 'line') or base in PAINT or '.fade' in mat or mat.startswith(('soot', 'bare', 'dust')):
            to = ['paint']
        elif mat in ('lamp', 'amber'):
            to = ['lit']
        elif part == 'tracks':
            if base in ('track', 'pads'):
                to = ['track' + side]
            elif side == 'L' and abs(gz + .5) < .25 and gy < .95:
                to = ['pwheel']
            else:
                to = ['wheels' + side]
        elif part == 'gun':
            to = ['gun'] + (['pbarrel'] if base != 'mantlet' and base != 'bolts' and base != 'gun.sight' else [])
        elif part == 'turret':
            to = ['tarmor'] if base in T_ARM or (base == 'bolts' and abs(gx) > 1.0) else ['turret']
        else:
            if abs(gx) > 1.98 and base in ('plate', 'skirt.lip', 'strap', 'bolts', 'grille'):
                to = [f'skirt{side}{0 if gz > .59 else 1 if gz > -1.71 else 2}']
            elif base in FIT or (base in ('bolts', 'plate') and gz > 3.85):
                to = ['fit']
            elif base in POWER or (base == 'grille' and abs(gx) < 1.2):
                to = ['power']
            else:
                to = ['hull']
        mw = o.matrix_world.copy()
        o.parent = None
        o.matrix_world = mw
        k.col.objects.unlink(o)
        for t in to:
            col(t).objects.link(o)
        info.setdefault(to[0], []).append((base, c))
    P = K.P
    col('turret').instance_offset = col('tarmor').instance_offset = P((0, 1.44, -.1))       # 座圈中心：炮塔绕它转
    col('gun').instance_offset = P((0, 2.0, 2.15))                                         # 耳轴
    col('pbarrel').instance_offset = P((0, 2.0, 2.65 + 2.0))                               # 炮管中段
    for name, items in info.items():
        if name.startswith('skirt') or name == 'pwheel':
            col(name).instance_offset = sum((c for _, c in items), Vector()) / len(items)
    print('PARTS', {n: len(v) for n, v in sorted(info.items())})
    return info


def inst(name, what, parent, loc=None, rot=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    e.instance_type, e.instance_collection = 'COLLECTION', COL[what]
    e.empty_display_size = .4
    SC.objects.link(e)
    e.parent = parent
    e.location = Vector(COL[what].instance_offset) if loc is None else loc
    e.rotation_euler = rot
    return e


def tank_root(name, x, y=0, z=0):
    r = empty(name, None, (x, y, z), (0, 0, RAD(90)))                 # 车头从 -Y 转到 +X
    r.scale = (SCALE,) * 3
    return r


def tank(i, parts):
    r = tank_root(f'st{i + 1}.tank', XS[i])
    out = {'root': r}
    for p in parts:
        if p in ('gun', 'tarmor'):
            continue
        out[p] = inst(f'st{i + 1}.{p}', p, r)
    if 'turret' in parts:
        t = out['turret']
        for p in ('gun', 'tarmor'):
            if p in parts:
                out[p] = inst(f'st{i + 1}.{p}', p, t, Vector(COL[p].instance_offset) - Vector(COL['turret'].instance_offset))
    box(f'st{i + 1}.skid', (7.2, 1.4, .34), (XS[i], 0, .19), 'gun', None, .03)                # 托车体的滑橇，骑在板带上
    for dx in (-2.6, 2.6):
        box(f'st{i + 1}.skid.foot', (.9, 2.3, .14), (XS[i] + dx, 0, .09), 'greyDark', None, .02)
    return out


def world_of(root, game):
    """车上的一个点（游戏坐标）在场景里的位置。"""
    bpy.context.view_layer.update()
    return root.matrix_world @ K.P(game)


# ---------- 机械臂 ----------
def strut(name, pa, la, pb, lb, r):
    """液压缸：缸筒的原点在 pa 上的销子，活塞杆的原点在 pb 上的销子，各自盯着对面（关节转了会跟着伸缩）。"""
    A, B = empty(name + '.pinA', pa, la), empty(name + '.pinB', pb, lb)
    bpy.context.view_layer.update()
    L = (A.matrix_world.translation - B.matrix_world.translation).length
    for e, other, rr, ln, mat, tag in ((A, B, r, L * .6, 'greyDark', '.barrel'), (B, A, r * .58, L * .62, 'steel', '.rod')):
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=24, radius1=rr, radius2=rr, depth=ln)
        bmesh.ops.transform(bm, matrix=Matrix.Translation((ln / 2, 0, 0)) @ Matrix.Rotation(RAD(90), 4, 'Y'), verts=bm.verts)
        o = obj(name + tag, bm, mat, e, 0, smooth=40)
        c = o.constraints.new('DAMPED_TRACK')
        c.target, c.track_axis = other, 'TRACK_X'
        cyl(name + tag + '.eye', rr * (1.5 if tag == '.barrel' else 2.2), r * 2.6, 'Y', (0, 0, 0), 'gun', e, 20)


def arm(name, base, wrist, kk=1.0, L1=5.2, L2=4.8, hs=2.4, no='0'):
    """重型机械臂。base 地面上的 (x, y)；wrist 手腕要到的点（世界）；kk 粗细。返回 tool（空物体，朝下的工具头挂在它上面）。
    关节：yaw 绕竖轴，shoulder、elbow、wrist 绕自己的 Y 轴。"""
    bx, by = base
    root = empty(name, None, (bx, by, 0))
    w = 1.75 * kk
    hull(name + '.pedestal', [(i * a, j * a, z) for a, z in ((w * 1.12, 0), (w, .2), (w * .86, .9)) for i in (-1, 1) for j in (-1, 1)], 'greyDark', root, .05)
    yaw = empty(name + '.yaw', root, (0, 0, .9))
    cyl(name + '.turntable', 1.38 * kk, .5, 'Z', (0, 0, .25), 'gun', yaw, 40)
    h0 = hs - .9
    for s in (-1, 1):                                                 # 两片厚颊板夹着肩轴
        y0, y1 = s * .8 * kk, s * 1.12 * kk
        hull(name + '.cheek', [(x, y, z) for y in (y0, y1) for x, z in ((-1.15 * kk, .5), (1.25 * kk, .5), (.75 * kk, h0 + .75 * kk), (-.75 * kk, h0 + .75 * kk), (-1.15 * kk, h0 * .6))], 'greyDark', yaw, .05)
    box(name + '.bracket', (1.0 * kk, 1.5 * kk, .5), (1.55 * kk, 0, .62), 'gun', yaw, .04)
    sh = empty(name + '.shoulder', yaw, (0, 0, h0))
    cyl(name + '.shoulder.drum', .92 * kk, 2.5 * kk, 'Y', (0, 0, 0), 'gun', sh, 40)
    taper(name + '.boom', -.5 * kk, L1, (1.2 * kk, 1.5 * kk), (1.0 * kk, 1.15 * kk), 'greyDark', sh, .06)
    box(name + '.boom.band', (.55, 1.14 * kk, 1.4 * kk), (L1 * .62, 0, 0), 'mark', sh, 0)['decal'] = 1
    text(name + '.boom.no', no, (L1 * .26, .585 * kk, -.26 * kk), (0, 0, 1), (1, 0, 0), .95 * kk, 'mark', sh)      # 字顺着大臂写
    for i, dz in enumerate((.3, .05)):                                # 两根粗缆沿着大臂走到肘
        tube(name + '.hose', [(.2, .6 * kk + .12, dz * kk + .3), (L1 * .5, .58 * kk + .12, dz * kk + .25), (L1 - 1.0 * kk, .55 * kk + .12, dz * kk + .2), (L1 - .2 * kk, .62 * kk + .2, .95 * kk + dz)], .085 * kk, 'rubber', sh)
    el = empty(name + '.elbow', sh, (L1, 0, 0))
    cyl(name + '.elbow.drum', .78 * kk, 2.0 * kk, 'Y', (0, 0, 0), 'gun', el, 40)
    taper(name + '.forearm', -1.5 * kk, L2, (.95 * kk, 1.15 * kk), (.72 * kk, .8 * kk), 'greyDark', el, .05)
    box(name + '.forearm.band', (.4, .9 * kk, 1.02 * kk), (L2 * .45, 0, 0), 'mark', el, 0)['decal'] = 1
    tube(name + '.hose2', [(.3 * kk, .5 * kk + .1, .5 * kk), (L2 * .5, .44 * kk + .1, .4 * kk), (L2 - .5 * kk, .38 * kk + .1, .3 * kk)], .075 * kk, 'rubber', el)
    wr = empty(name + '.wrist', el, (L2, 0, 0))
    cyl(name + '.wrist.drum', .52 * kk, 1.3 * kk, 'Y', (0, 0, 0), 'gun', wr, 32)
    stem = 1.3 * kk
    box(name + '.stem', (.55 * kk, .55 * kk, stem), (0, 0, -stem / 2), 'greyDark', wr, .04)
    cyl(name + '.rotator', .62 * kk, .28, 'Z', (0, 0, -stem), 'gun', wr, 32)
    tool = empty(name + '.tool', wr, (0, 0, -stem - .14))
    # 摆姿势：两节臂在竖直面里够到手腕点，肘朝上
    t = Vector(wrist)
    d, dz = math.hypot(t.x - bx, t.y - by), t.z - hs
    r = min(math.hypot(d, dz), (L1 + L2) * .995)
    a1 = math.atan2(dz, d) + math.acos((L1 * L1 + r * r - L2 * L2) / (2 * L1 * r))
    inner = math.acos((L1 * L1 + L2 * L2 - r * r) / (2 * L1 * L2))
    a2 = a1 - (math.pi - inner)
    yaw.rotation_euler.z = math.atan2(t.y - by, t.x - bx)
    tool.rotation_euler.z = -(yaw.rotation_euler.z + math.pi / 2)        # 工具头自己转回来：不管臂从哪边伸过来，夹爪和吊梁都顺着车
    sh.rotation_euler.y, el.rotation_euler.y, wr.rotation_euler.y = -a1, a1 - a2, a2
    strut(name + '.lift', yaw, (1.6 * kk, 0, .75), sh, (L1 * .46, 0, -.62 * kk), .3 * kk)
    strut(name + '.reach', sh, (L1 * .38, 0, .8 * kk), el, (-1.25 * kk, 0, .35 * kk), .24 * kk)
    bpy.context.view_layer.update()
    return tool, stem + .14


def spreader(name, tool, drops):
    """吊炮塔的横梁：一根主梁、两根横担、四根吊杆。drops：四个吊点相对工具头的位置（工具头坐标）。"""
    cyl(name + '.hub', .5, .4, 'Z', (0, 0, -.2), 'gun', tool, 24)
    ys = sorted({round(p[1], 2) for p in drops})
    box(name + '.beam', (.6, ys[-1] - ys[0] + 1.0, .6), (0, (ys[0] + ys[-1]) / 2, -.7), 'greyDark', tool, .05)
    for y in ys:
        xs = [p[0] for p in drops if round(p[1], 2) == y]
        box(name + '.cross', (max(xs) - min(xs) + .5, .45, .45), (0, y, -.78), 'greyDark', tool, .04)
    for p in drops:
        ln = -.9 - p[2]
        box(name + '.link', (.16, .16, ln), (p[0], p[1], -.9 - ln / 2), 'steel', tool, .02)
        box(name + '.shoe', (.34, .5, .2), (p[0], p[1], p[2] + .1), 'gun', tool, .03)


def clamp(name, tool, thick, wide, deep=.5):
    """夹爪：一根横担、两片朝下的爪。thick 夹的东西多厚（工具头 X 向），wide 爪多宽（Y 向）。"""
    cyl(name + '.hub', .42, .3, 'Z', (0, 0, -.15), 'gun', tool, 24)
    box(name + '.bar', (thick + .7, wide * .7, .4), (0, 0, -.5), 'greyDark', tool, .04)
    for s in (-1, 1):
        box(name + '.jaw', (.2, wide, deep + .25), (s * (thick / 2 + .1), 0, -.7 - (deep + .25) / 2 + .12), 'gun', tool, .03)


# ---------- 车间 ----------
def yface(z):
    return 13 + z * .125                                             # 后墙是斜的：下宽上窄


def hall():
    box('floor', (130, 60, .4), (0, 0, -.2), 'road', None, 0)
    # 主线：地面里的板式传送带，一节一米
    bm = bmesh.new()
    for i in range(-46, 47):
        g = bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.transform(bm, matrix=Matrix.Translation((i, 0, .03)) @ Matrix.Diagonal((.94, 5.6, .1, 1)), verts=g['verts'])
    obj('line.slats', bm, 'gun', None, 0)
    for s in (-1, 1):
        box('line.curb', (94, .28, .16), (0, s * 3.0, .08), 'steel', None, .02)
        box('line.edge', (94, .18, .012), (0, s * 3.55, .006), 'line', None, 0)['decal'] = 1
    for i, x in enumerate(XS):
        text(f'floor.no{i + 1}', f'0{i + 1}', (x - 1.75, -8.0, .008), (1, 0, 0), (0, 1, 0), 2.6)
        box('floor.stop', (.22, 1.6, .012), (x + 5.75, -4.6, .006), 'line', None, 0)['decal'] = 1
    # 零件线：后面一条架高的传送带
    box('feed.belt', (94, 3.0, .14), (0, 10.5, .93), 'rubber', None, .02)
    for y in (8.92, 12.08):
        box('feed.rail', (94, .22, .42), (0, y, .86), 'greyDark', None, .03)
    for i in range(-11, 12):
        for y in (9.05, 11.95):
            box('feed.leg', (.3, .3, .72), (i * 4.0, y, .36), 'gun', None, .02)
    # 后墙：深色的衬墙上挂米白的大板，板缝是真的；粗壁柱下宽上窄
    hull('wall.back', [(x, y, z) for x in (-65, 65) for y, z in ((yface(0), 0), (yface(18), 18), (19, 18), (19, 0))], 'greyDark', None, 0)
    px = [-28.75 + 11.5 * i for i in range(-3, 9)]
    for i, (x0, x1) in enumerate(zip(px, px[1:])):
        for j, (z0, z1) in enumerate(((.05, 5.2), (5.32, 10.4), (10.52, 18))):
            hull(f'wall.panel.{i}.{j}', [(x, yface(z) - d, z) for x in (x0 + 1.2, x1 - 1.2) for z in (z0, z1) for d in (0, .3)], 'wallSun', None, .04)
        for q in (-3.2, 0, 3.2):                                      # 每个开间一排琥珀灯
            xm = (x0 + x1) / 2 + q
            box('wall.lamp.box', (1.5, .5, .5), (xm, yface(10.9) - .45, 10.95), 'greyDark', None, .03)
            box('wall.lamp', (1.2, .3, .16), (xm, yface(10.9) - .5, 10.66), 'amber', None, 0)
    for x in px:
        hull('wall.pier', [(x + s * hw, y, z) for hw, y, z in ((1.7, 11.6, 0), (1.25, 13.4, 18)) for s in (-1, 1)] + [(x + s * 1.7, 19, 0) for s in (-1, 1)] + [(x + s * 1.25, 19, 18) for s in (-1, 1)], 'greyDark', None, .06)
        zc = 8.9
        yc = 11.6 + zc * .1
        hull('wall.corbel', [(x + s * .7, y, z) for s in (-1, 1) for y, z in ((yc + .3, zc - 2.6), (yc + .3, zc), (yc - 2.3, zc), (yc - 2.3, zc - .7))], 'greyDark', None, .05)
    box('rail.beam', (130, .7, .95), (0, 10.7, 9.38), 'gun', None, .04)                       # 吊轨：粗梁，架在壁柱的牛腿上
    # 下线那一间的墙上两道宽斜条（识别斜条刷在墙上，不上车）
    a = px[7] + 2.0
    for i in range(2):
        b = a + i * 3.3
        quad('wall.stripe', [(b + dx, yface(z) - .31, z) for dx, z in ((0, .4), (1.9, .4), (4.2, 5.0), (2.3, 5.0))], 'orange')


def trolley(name, x, what, drop):
    """吊轨上的小车，吊着一件零件。"""
    t = empty(name, None, (x, 10.7, 8.9))
    box(name + '.cart', (1.6, 1.1, .5), (0, 0, -.25), 'greyDark', t, .04)
    for s in (-1, 1):
        box(name + '.rod', (.14, .14, drop), (s * .55, 0, -.5 - drop / 2), 'steel', t, .02)
    box(name + '.bar', (1.6, .3, .26), (0, 0, -.5 - drop), 'gun', t, .03)
    r = tank_root(name + '.load', 0)
    r.parent, r.location = t, (0, 0, -.5 - drop - .13 - .46)
    inst(name + '.part', what, r, (0, 0, 0))
    return t


def parts_on_feed():
    top = 1.0
    for i in range(4):                                                # 负重轮：立在料架上
        r = tank_root(f'feed.wheel{i + 1}', -16.0 + i * 1.05, 10.3, top + .12 + .36)
        inst(f'feed.wheel{i + 1}.part', 'pwheel', r, (0, 0, 0))
    box('feed.wheel.rack', (4.6, 1.5, .12), (-14.4, 10.3, top + .06), 'steel', None, .02)
    for s in (-1, 1):
        box('feed.wheel.rack.side', (4.6, .12, .5), (-14.4, 10.3 + s * .5, top + .3), 'greyDark', None, .02)
    # 摆在哪：零件线比主线远 10 米，从镜头看会叠在主线上方 2.7 米处，所以不放在机械臂和吊着的炮塔正后面（第一版叠成了两只炮塔）
    r = tank_root('feed.turret', -22.3, 10.5, top + .3 - 1.56 * SCALE + 1.44 * SCALE)        # 下一只炮塔：等着装炮
    inst('feed.turret.part', 'turret', r, (0, 0, 0))
    box('feed.turret.stand', (3.4, 2.4, .3), (-22.5, 10.5, top + .15), 'greyDark', None, .03)
    r = tank_root('feed.barrel', 7.6, 10.0, top + .55)                                     # 炮管：躺在两只托架上
    inst('feed.barrel.part', 'pbarrel', r, (0, 0, 0))
    for dx in (-1.6, 1.4):
        hull('feed.barrel.block', [(7.6 + dx + i * .25, 10.0 + j * w, z) for w, z in ((.55, top), (.3, top + .42)) for i in (-1, 1) for j in (-1, 1)], 'greyDark', None, .02)
    for i in range(3):                                                # 侧裙板：立在架上
        r = tank_root(f'feed.skirt{i + 1}', 13.6, 9.9 + i * .55, top + .12 + .34)
        inst(f'feed.skirt{i + 1}.part', 'skirtL1', r, (0, 0, 0))
    box('feed.skirt.rack', (2.6, 2.0, .12), (13.6, 10.4, top + .06), 'steel', None, .02)
    for dx in (-1.2, 1.2):
        box('feed.skirt.rack.post', (.14, 2.0, .9), (13.6 + dx, 10.4, top + .5), 'greyDark', None, .02)


# ---------- 搭场景 ----------
def build():
    split_tank()
    hall()
    W = ['wheelsL', 'wheelsR']
    FULL = ['hull', 'power', *W, 'trackL', 'trackR', 'pwheel']
    SK = [f'skirt{s}{i}' for s in 'LR' for i in range(3)]
    tank(0, ['hull'])
    t2 = tank(1, ['hull', 'power', *W, 'trackR'])
    t3 = tank(2, FULL)
    t4 = tank(3, FULL + ['turret', 'gun', 'tarmor', 'fit'] + [s for s in SK if s != 'skirtL0'])
    t5 = tank(4, FULL + ['turret', 'gun', 'tarmor', 'fit', 'paint', 'lit'] + SK)

    # 工位 2：机械臂越过车体，把一只负重轮送到朝镜头这一侧的空位前
    pos = seat_of(t2['root'], 'pwheel') + Vector((0, -1.05, .5))
    tool, lt = arm('arm2', (pos.x + 3.5, 6.4), pos + Vector((0, 0, .36 + .75 + lt_guess(.9))), .9, L1=5.6, L2=5.2, no='2')
    clamp('arm2.clamp', tool, .7, .55, .5)
    e = inst('st2.wheel.inhand', 'pwheel', None, pos, (0, 0, RAD(90)))
    e.scale = (SCALE,) * 3
    keep_parent(e, tool)

    # 工位 3（主角）：最粗的一只臂吊着炮塔，正对着座圈往下放，还差 1.25 米
    LIFT = 1.25
    r3 = t3['root']
    tur = inst('st3.turret', 'turret', r3)
    inst('st3.gun', 'gun', tur, Vector(COL['gun'].instance_offset) - Vector(COL['turret'].instance_offset))
    tur.location.z += LIFT / SCALE
    lugs = [world_of(r3, (sx * .8, 2.5 if gz < 0 else 2.5 - (gz + .4) * .15, gz)) + Vector((0, 0, LIFT)) for sx in (-1, 1) for gz in (.3, -2.2)]
    mid = sum(lugs, Vector()) / 4
    hub = Vector((mid.x, 0, max(p.z for p in lugs) + 2.0))
    tool, lt = arm('arm3', (hub.x + 4.6, 6.3), hub + Vector((0, 0, lt_guess(1.25))), 1.25, L1=6.0, L2=5.2, hs=3.0, no='3')
    bpy.context.view_layer.update()
    inv = tool.matrix_world.inverted()
    spreader('arm3.spreader', tool, [tuple(inv @ p) for p in lugs])
    keep_parent(tur, tool)

    # 工位 4：机械臂越过车头，把朝镜头一侧的第一块侧裙板挂上去
    pos = seat_of(t4['root'], 'skirtL0') + Vector((0, -1.0, .35))
    tool, lt = arm('arm4', (pos.x + 3.5, 6.4), pos + Vector((0, 0, .37 + .75 + lt_guess(.9))), .9, L1=5.6, L2=5.2, no='4')
    clamp('arm4.clamp', tool, .3, 1.5, .45)
    e = inst('st4.skirt.inhand', 'skirtL0', None, pos, (0, 0, RAD(90)))
    e.scale = (SCALE,) * 3
    keep_parent(e, tool)

    trolley('rail.cart1', 9.5, 'skirtR2', 2.2)
    trolley('rail.cart2', -29.0, 'pwheel', 2.6)
    parts_on_feed()
    return t5


def lt_guess(kk):
    return 1.3 * kk + .14                                             # 手腕到工具头的距离（同 arm() 里的 stem + .14）


def seat_of(root, what):
    """一组零件装好以后，它的原点在场景里的位置。"""
    bpy.context.view_layer.update()
    return root.matrix_world @ Vector(COL[what].instance_offset)


def lights(mode, t5):
    w = bpy.data.worlds.new('w')
    w.use_nodes = True
    bg = w.node_tree.nodes['Background']
    S.world = w
    L = bpy.data.collections.new('lights')
    SC.children.link(L)

    def lamp(kind, name, colr, power, loc, at, size=1.0, blend=.3):
        d = bpy.data.lights.new(name, kind)
        d.color, d.energy = K.linear(colr)[:3], power
        if kind == 'AREA':
            d.size = size
        elif kind == 'SUN':
            d.angle = RAD(size)
        elif kind == 'SPOT':
            d.spot_size, d.spot_blend, d.shadow_soft_size = RAD(size), blend, .08
        o = bpy.data.objects.new(name, d)
        o.location = loc
        L.objects.link(o)
        o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        return o
    if mode == 'clay':
        bg.inputs[0].default_value, bg.inputs[1].default_value = (.5, .52, .56, 1), .55
        lamp('SUN', 'sun', '#fff4e6', 3.2, (-30, -40, 50), (0, 0, 0), 1.5)
        return
    bg.inputs[0].default_value, bg.inputs[1].default_value = K.linear('#16283c'), 1.0
    lamp('SUN', 'cool', '#7fa3c6', .35, (-60, -30, 45), (0, 0, 0), 1.0)                      # 青蓝的底光：从左前上方来，暗处不是死黑
    lamp('SUN', 'top', '#93b3d2', 1.1, (-25, 25, 80), (0, 0, 0), 1.0)                        # 青蓝的顶光：从左后上方压下来，机械臂和车顶有一道冷边（高度角 70 度，后墙挡不住）
    for i, x in enumerate(XS):                                                             # 每个工位头顶一盏琥珀工作灯，固定不动
        p = (4200, 4200, 6500, 4200, 7500)[i]
        lamp('SPOT', f'work{i + 1}', '#ffc58a', p * 4, (x + 2.5, -5.5, 15), (x + .4, .6, 1.2), 44 if i == 2 else 38, .2)
    lamp('SPOT', 'work3.arm', '#ffc58a', 22000, (9.0, -7.0, 16), (2.2, 3.4, 6.0), 30, .3)      # 主角那只臂另给一盏：大臂和肘读得出来
    for x in (-22.5, -14.4, 7.6, 13.6):                                                     # 零件线上四堆零件各一盏小灯：看得出零件从哪来
        lamp('SPOT', 'feed.lamp', '#ffc58a', 9000, (x + 1, 6.5, 12), (x, 10.4, 1.5), 30, .3)
    for i in range(-2, 8):                                                                 # 后墙那排琥珀灯往下洗墙
        x = -28.75 + 11.5 * (i + .5)
        lamp('AREA', f'wash{i}', '#ffb86a', 350, (x, yface(10.6) - .9, 10.5), (x, yface(4) - .2, 4), 7.0)
    for s in (-1, 1):                                                                      # 下线那辆的车灯
        a = world_of(t5['root'], (s * 1.36, 1.33, 4.0))
        lamp('SPOT', 'head', '#ffe9c4', 900, a, a + Vector((1, 0, -.22)), 60, .5)


def bloom():
    g = bpy.data.node_groups.new('bloom', 'CompositorNodeTree')
    g.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    r, e, o = g.nodes.new('CompositorNodeRLayers'), g.nodes.new('CompositorNodeGlare'), g.nodes.new('NodeGroupOutput')
    e.inputs['Type'].default_value, e.inputs['Threshold'].default_value, e.inputs['Strength'].default_value, e.inputs['Size'].default_value = 'Bloom', 3.0, .5, .4
    g.links.new(r.outputs['Image'], e.inputs['Image'])
    g.links.new(e.outputs[0], o.inputs[0])
    S.compositing_node_group = g


def clay():
    m = bpy.data.materials.new('clay')
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value, b.inputs['Roughness'].default_value = K.linear('#b4b1a9'), .9
    for o in bpy.data.objects:
        if o.type != 'MESH':
            continue
        names = [re.sub(r'\.\d{3}$', '', q.name) for q in o.data.materials if q]
        if o.get('decal') or any(n in K.MAT and K.MAT[n][3] == 'decal' for n in names) or any('fade' in n for n in names):
            o.hide_render = True
            continue
        o.data.materials.clear()
        o.data.materials.append(m)


CAMS = {
    'main': {'at': (1.2, .9, 3.2), 'az': 16, 'el': 15, 'dist': 78, 'lens': 50},
    'close': {'at': (.4, .6, 4.1), 'az': 33, 'el': 11, 'dist': 34, 'lens': 62},
}


def camera(view):
    v = CAMS[view]
    cam = bpy.data.objects.get('cam') or bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    if cam.name not in SC.objects:
        SC.objects.link(cam)
    az, el = RAD(v['az']), RAD(v['el'])
    d = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))
    cam.location = Vector(v['at']) + d * v['dist']
    cam.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
    cam.data.lens, cam.data.clip_end = v['lens'], 600
    S.camera = cam


def count():
    dg = bpy.context.evaluated_depsgraph_get()
    uniq, total, seen = 0, 0, {}
    for i in dg.object_instances:
        o = i.object
        if o.type != 'MESH':
            continue
        key = o.original.name
        if key not in seen:
            me = o.data
            me.calc_loop_triangles()
            seen[key] = len(me.loop_triangles)
            uniq += seen[key]
        total += seen[key]
    print(f'TRIS unique={uniq} instanced_total={total} mesh_objects={len(seen)}')


setup()
t0 = time.time()
T5 = build()
print('BUILD_S', round(time.time() - t0, 1))
count()
mode0 = JOBS[0][0]
lights(mode0, T5)
if mode0 == 'clay':
    clay()
else:
    bloom()
    S.view_settings.exposure = float(os.environ.get('EXPO', '0'))
for mode, view, w, h, smp, out in JOBS:
    camera(view)
    S.cycles.samples = int(smp)
    S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = int(w), int(h), 100
    S.render.image_settings.file_format, S.render.image_settings.color_mode, S.render.image_settings.quality = 'JPEG', 'RGB', 92
    S.render.filepath = out
    t = time.time()
    bpy.ops.render.render(write_still=True)
    print('SHOT', out, round(time.time() - t, 1), 's')
if os.environ.get('SAVE_BLEND'):
    bpy.ops.wm.save_as_mainfile(filepath=os.environ['SAVE_BLEND'], copy=True, compress=True)
print('DONE')
