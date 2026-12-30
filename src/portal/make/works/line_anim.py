# 第九日 · 工厂页 · 坦克总装线会动的一版（C-274）。把 line.py 的车间、车、机械臂搭起来，渲成一件一件的透明小图，网页里拼着播。
# blender -b --factory-startup -noaudio -t 4 -P line_anim.py -- <bridge.json> <任务> <输出目录> <宽 1920> <采样> [只渲名字里含这个的]
# 任务：test:<周期秒,...> 整张试动作 / bg / travel / arm2 / arm3 / arm4
#
# 办法：每一件硬的东西（车、挂架、大臂、小臂、工具头）在路上只渲几张「关键图」，同时算出两张关键图之间每一小步的平面变形（六个数）；
#       网页按这六个数把前后两张图摆到位再叠化，所以关键图很少、动起来仍然是连续的。
# 路：u=0 在零件线上抓住，u=1 装到位；回程走同一条路，手是空的。
import os
import sys
import json
import time
import math
HERE = os.path.dirname(os.path.abspath(__file__))
exec(compile(open(os.path.join(HERE, 'line.py'), encoding='utf-8').read().split('\nsetup()\nt0')[0].replace("JOBS = [j.split(',') for j in ARGS[1].split(';') if j]", ''), 'line.py', 'exec'))
import numpy as np                                                   # noqa: E402
from bpy_extras.object_utils import world_to_camera_view             # noqa: E402

TASK, OUT, W, SMP = ARGS[1], ARGS[2], int(ARGS[3]), int(ARGS[4])
ONLY = ARGS[5] if len(ARGS) > 5 else ''
os.makedirs(OUT, exist_ok=True)
H, OX = W // 3, W // 6                                               # 左右各多渲 1/6 宽：进出画面的车不能缺一块
WO = W + 2 * OX
PITCH, CART_DX, FEED_DX = 10.8, -2.5, -1.6                           # 一格；挂架、零件线上的炮塔比它那辆车靠后多少
A_ = ['hull', 'power', 'fit']
B_ = A_ + ['wheelsL', 'wheelsR', 'pwheel', 'trackL', 'trackR']
C_ = B_ + ['turret', 'gun', 'tarmor']
D_ = C_ + [f'skirt{s}{i}' for s in 'LR' for i in range(3)]
STATES = {'A': A_, 'B': B_, 'C': C_, 'D': D_, 'P': D_ + ['paint'], 'E': D_ + ['paint', 'lit']}
NU, SUB = 12, 6                                                      # 每只臂 12 张关键图，中间各分 6 小步


# ---------- 搭 ----------
def subtree(o, stop=()):
    r = [o]
    for c in o.children:
        if c not in stop:
            r += subtree(c, stop)
    return r


def part_root(name, what, parent=None):
    r = tank_root(name, 0)
    for w in what:
        inst(f'{name}.{w}', w, r)
    return r


def basket(name, root):
    """炮塔吊篮：炮塔下面那只圆筒，坐进座圈里（照片 18、19）。车的坐标。"""
    bm = bmesh.new()
    for y, h, r in ((.68, .08, .92), (1.36, .1, 1.0)):
        g = bmesh.ops.create_cone(bm, cap_ends=True, segments=32, radius1=r, radius2=r, depth=h)
        bmesh.ops.transform(bm, matrix=Matrix.Translation(K.P((0, y, -.1))), verts=g['verts'])
    for i in range(8):
        a = i * math.pi / 4 + .2
        g = bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.transform(bm, matrix=Matrix.Translation(K.P((.86 * math.cos(a), 1.02, -.1 + .86 * math.sin(a)))) @ Matrix.Diagonal((.09, .09, .66, 1)), verts=g['verts'])
    g = bmesh.ops.create_cone(bm, cap_ends=True, segments=24, radius1=.5, radius2=.5, depth=.5)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(K.P((0, .95, -.1))), verts=g['verts'])
    return obj(name, bm, 'steel', root, 0, smooth=40)


def frame_tool(name, tool, ln, drop):
    """外侧托架：一根长梁、四只磁吸盘，从外面贴住整排负重轮或整块侧裙板。托架面朝 +Y（世界）。"""
    # 工具头坐标：X 朝世界 -Y（镜头一侧），Y 顺着车
    cyl(name + '.hub', .42, .3, 'Z', (0, 0, -.15), 'gun', tool, 24)
    box(name + '.drop', (.4, .5, drop), (0, 0, -.2 - drop / 2), 'greyDark', tool, .04)
    box(name + '.beam', (.3, ln, .34), (0, 0, -.2 - drop), 'greyDark', tool, .04)
    box(name + '.band', (.32, .4, .36), (0, ln * .3, -.2 - drop), 'mark', tool, 0)['decal'] = 1
    for i in range(4):
        cyl(name + '.pad', .2, .24, 'X', (-.24, ln * (i / 3 - .5) * .86, -.2 - drop), 'steel', tool, 20)


def dress(A, kk):
    """照片 12、13 对出来的：大臂后面的平衡配重、肩侧的电机、地脚螺栓环、肘上绕一圈的线缆。"""
    n = A['name']
    root, yaw, sh, el = (bpy.data.objects[x] for x in (n, n + '.yaw', n + '.shoulder', n + '.elbow'))
    hull(n + '.counter', [(x, j * w * kk, z) for x, w, z in ((-.5 * kk, .6, .7 * kk), (-.5 * kk, .6, -.7 * kk), (-1.75 * kk, .72, .62 * kk), (-1.75 * kk, .72, -.75 * kk)) for j in (-1, 1)], 'gun', sh, .06)
    for s in (-1, 1):
        cyl(n + '.motor', .42 * kk, .6 * kk, 'Y', (0, s * 1.5 * kk, 0), 'greyDark', sh, 24)
        cyl(n + '.motor2', .32 * kk, .4 * kk, 'Y', (0, s * 1.18 * kk, 0), 'greyDark', el, 24)
    cyl(n + '.ring', 2.15 * kk, .12, 'Z', (0, 0, .06), 'gun', root, 48)
    for i in range(16):
        a = i * math.pi / 8 + .1
        cyl(n + '.stud', .09 * kk, .16, 'Z', (2.0 * kk * math.cos(a), 2.0 * kk * math.sin(a), .16), 'steel', root, 8)
    tube(n + '.loop', [(-1.3 * kk + i * .0, (.62 + .1) * kk, .2 * kk) if i == 0 else ((-1.3 + 1.9 * i / 8) * kk, .74 * kk, (.55 + .75 * math.sin(math.pi * i / 8)) * kk) for i in range(9)], .08 * kk, 'rubber', el)


def mk_arm(name, no, base, seat, kk, L1, L2, hs):
    tool, _ = arm(name, base, seat + Vector((0, 0, 1.5)), kk, L1=L1, L2=L2, hs=hs, no=no)
    A = dict(name=name, base=base, seat=seat, L1=L1, L2=L2, hs=hs, tool=tool, **{k_: bpy.data.objects[f'{name}.{k_}'] for k_ in ('yaw', 'shoulder', 'elbow', 'wrist')})
    dress(A, kk)
    return A


def pose_wrist(A, t):
    bx, by = A['base']
    L1, L2 = A['L1'], A['L2']
    d, dz = math.hypot(t.x - bx, t.y - by), t.z - A['hs']
    r = math.hypot(d, dz)
    if r > (L1 + L2) * .998:
        print('REACH', A['name'], round(r, 2), '>', L1 + L2)
        r = (L1 + L2) * .998
    a1 = math.atan2(dz, d) + math.acos((L1 * L1 + r * r - L2 * L2) / (2 * L1 * r))
    a2 = a1 - (math.pi - math.acos((L1 * L1 + L2 * L2 - r * r) / (2 * L1 * L2)))
    y = math.atan2(t.y - by, t.x - bx)
    A['yaw'].rotation_euler.z, A['tool'].rotation_euler.z = y, -(y + math.pi / 2)
    A['shoulder'].rotation_euler.y, A['elbow'].rotation_euler.y, A['wrist'].rotation_euler.y = -a1, a1 - a2, a2


def path_at(A, u):
    """路点（u, 零件离装好的位置差多少）在绕底座的柱坐标里连成一条光滑的线。"""
    bx, by = A['base']
    P = []
    for uu, d in A['path']:
        q = A['seat'] + Vector(d)
        P.append((uu, math.atan2(q.y - by, q.x - bx) % (2 * math.pi), math.hypot(q.x - bx, q.y - by), q.z))
    i = max(0, min(len(P) - 2, sum(1 for p in P if p[0] <= u) - 1))
    a, b = P[i], P[i + 1]
    h = b[0] - a[0]
    s = (u - a[0]) / h
    out = []
    for c in (1, 2, 3):
        def slope(j):
            if j == 0 or j == len(P) - 1:
                return 0
            l, r = (P[j][c] - P[j - 1][c]) / (P[j][0] - P[j - 1][0]), (P[j + 1][c] - P[j][c]) / (P[j + 1][0] - P[j][0])
            return 0 if l * r <= 0 else 2 * l * r / (l + r)           # 不过冲
        out.append((2 * s**3 - 3 * s**2 + 1) * a[c] + (s**3 - 2 * s**2 + s) * h * slope(i) + (3 * s**2 - 2 * s**3) * b[c] + (s**3 - s**2) * h * slope(i + 1))
    y, r, z = out
    return Vector((bx + r * math.cos(y), by + r * math.sin(y), z))


def pose(A, u):
    pose_wrist(A, path_at(A, u))


setup()
S.cycles.max_bounces, S.cycles.time_limit = 4, 30
split_tank()
hall()
for o in list(SC.objects):
    if o.name.startswith('line.slats'):
        bpy.data.objects.remove(o)
SL = .9                                                              # 板节 0.9 米：一格 10.8 米正好 12 节，走完接得上


def slats():
    bm = bmesh.new()
    for i in range(-54, 55):
        g = bmesh.ops.create_cube(bm, size=1)
        bmesh.ops.transform(bm, matrix=Matrix.Translation((i * SL, 0, .03)) @ Matrix.Diagonal((SL - .06, 5.6, .1, 1)), verts=g['verts'])
    return obj('line.slats', bm, 'gun', None, 0)


SLATS = slats()
parts_on_feed()
for o in list(bpy.data.objects):
    if o.name.startswith(('feed.wheel', 'feed.turret')):
        bpy.data.objects.remove(o)
ENV = [o for o in SC.objects if o.type == 'MESH']
ENVX = [o for o in SC.objects if o.type != 'MESH']                   # 右边架子上的炮管和裙板：不动，画在底图里

TK = part_root('tk', D_ + ['paint', 'lit'])
box('tk.skid', (7.2, 1.4, .34), (0, 0, .19), 'gun', None, .03)
for dx in (-2.6, 2.6):
    box('tk.skid.foot', (.9, 2.3, .14), (dx, 0, .09), 'greyDark', None, .02)
for o in [o for o in SC.objects if o.name.startswith('tk.skid')]:
    keep_parent(o, TK)
# 座圈是开着口的（照片 19）：一圈亮钢、里面是黑的，炮塔的吊篮从这里下去
for nm, rad, y, mt in (('tk.hole.rim', 1.2, 1.618, 'steel'), ('tk.hole.dark', 1.08, 1.626, 'pitch')):
    h_ = cyl(nm, rad, .02, 'Z', K.P((0, y, -.1)), mt, TK, 48)

# 挂架：每辆车一副，跟着它的车走；前面挂整排负重轮和履带，后面挂整块侧裙板
HANG = 4.75
CART = empty('cart', None, (0, 10.7, 8.9))
for s in (-1, 1):
    box('cart.cart', (1.5, 1.1, .5), (s * 1.9, 0, -.25), 'greyDark', CART, .04)
box('cart.beam', (5.6, .7, .36), (0, 0, -.72), 'gun', CART, .04)
wc = COL['pwheel'].instance_offset
yL = (Matrix.Rotation(RAD(90), 4, 'Z') @ Vector(wc)).y * SCALE        # 轮子和裙板在车上的 y（朝镜头一侧，负的）
yS = (Matrix.Rotation(RAD(90), 4, 'Z') @ Vector(COL['skirtL1'].instance_offset)).y * SCALE
zS = COL['skirtL1'].instance_offset.z * SCALE
CW = part_root('cw', ['wheelsL', 'pwheel', 'trackL'])
CS = part_root('cs', ['skirtL0', 'skirtL1', 'skirtL2'])
CW_AT, CS_AT = Vector((0, 9.75 - yL, HANG - .55)), Vector((0, 10.75 - yS, HANG - zS))
for r, at_, y, z in ((CW, CW_AT, 9.75, HANG + .5), (CS, CS_AT, 10.75, HANG + .3)):
    r.location = at_
    for s in (-1, 1):
        box(r.name + '.rod', (.12, .12, 8.0 - z), (s * 2.0, y, z + (8.0 - z) / 2), 'steel', None, .02)
        box(r.name + '.hook', (.5, .3, .16), (s * 2.0, y, z), 'gun', None, .02)
RODW = [o for o in SC.objects if o.name.startswith(('cw.rod', 'cw.hook'))]
RODS = [o for o in SC.objects if o.name.startswith(('cs.rod', 'cs.hook'))]
for o in [CW, CS] + RODW + RODS:
    keep_parent(o, CART)

FT = part_root('ft', ['turret', 'gun', 'tarmor'])                    # 零件线上的炮塔，坐在自己的吊篮上
basket('ft.basket', FT)
FT_AT = Vector((FEED_DX, 10.5, 1.0 - .64 * SCALE))
FT.location = FT_AT

# 三只臂
bpy.context.view_layer.update()
lt = lt_guess
drop2, drop4 = 1.25, 1.15
gx2 = -10.8 - .1
seat2 = Vector((gx2, yL - .62, .55 + .2 + drop2 + lt(.9)))
A2 = mk_arm('arm2', '2', (gx2 + 3.4, 6.0), seat2, .9, 5.9, 5.6, 2.4)
frame_tool('arm2.frame', A2['tool'], 5.2, drop2)
gx4 = 10.8 + .2
seat4 = Vector((gx4, yS - .46, zS + .2 + drop4 + lt(.9)))
A4 = mk_arm('arm4', '4', (gx4 + 3.4, 6.0), seat4, .9, 5.9, 5.6, 2.4)
frame_tool('arm4.frame', A4['tool'], 4.6, drop4)
TK.location = (0, 0, 0)
lugs = [world_of(TK, (sx * .8, 2.5 if gz < 0 else 2.5 - (gz + .4) * .15, gz)) for sx in (-1, 1) for gz in (.3, -2.2)]
mid = sum(lugs, Vector()) / 4
hub = Vector((mid.x, 0, max(p.z for p in lugs) + 1.45))
A3 = mk_arm('arm3', '3', (hub.x + 4.6, 6.3), hub + Vector((0, 0, lt(1.25))), 1.25, 6.4, 5.6, 3.0)


def seat_part(A, r, x):
    """手停在装好的位置，把零件挂到手上：装好时正好和车上那一份重合。"""
    pose_wrist(A, A['seat'])
    r.location = (x, 0, 0)
    bpy.context.view_layer.update()
    keep_parent(r, A['tool'])


H2, H3, H4 = part_root('h2', ['wheelsL', 'pwheel', 'trackL']), part_root('h3', ['turret', 'gun', 'tarmor']), part_root('h4', ['skirtL0', 'skirtL1', 'skirtL2'])
BASK = basket('h3.basket', H3)
seat_part(A2, H2, -10.8)
seat_part(A4, H4, 10.8)
seat_part(A3, H3, 0)
inv = A3['tool'].matrix_world.inverted()
spreader('arm3.spreader', A3['tool'], [tuple(inv @ p) for p in lugs])
c2, c4 = CW_AT + Vector((CART_DX, 0, 0)), CS_AT + Vector((CART_DX, 0, 0))
f3 = FT_AT
A2['path'] = [(0, c2), (.13, c2 + Vector((0, -1.3, .15))), (.5, (-4.6, 4.6, 3.6)), (.78, (-1.0, -1.5, 2.2)), (.9, (0, -1.0, .12)), (1, (0, 0, 0))]
A4['path'] = [(0, c4), (.13, c4 + Vector((0, -2.0, .15))), (.5, (-4.2, 5.0, 3.6)), (.78, (-.8, -1.5, 2.4)), (.9, (0, -.9, .12)), (1, (0, 0, 0))]
A3['path'] = [(0, f3), (.13, f3 + Vector((0, 0, .75))), (.45, (-3.9, 6.3, 3.1)), (.76, (-.5, .5, 2.0)), (.84, (0, 0, 1.25)), (1, (0, 0, 0))]
ARMS = {'arm2': (A2, H2), 'arm3': (A3, H3), 'arm4': (A4, H4)}

t5 = TK.location.copy()
TK.location = (XS[4], 0, 0)
lights('night', {'root': TK})
HEAD = [o for o in bpy.data.objects if o.type == 'LIGHT' and o.name.startswith('head')]
for o in HEAD:
    keep_parent(o, TK)
bpy.context.view_layer.update()

# 镜头：同意的那张，左右多渲一截，中间 1920 完全一样
camera('main')
cam = S.camera
cam.data.sensor_fit, cam.data.sensor_width = 'HORIZONTAL', 36 * WO / W
S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = WO, H, 100
S.cycles.samples = SMP
S.cycles.use_animated_seed = False


# ---------- 渲 ----------
def px(p):
    v = world_to_camera_view(S, cam, p)
    return (v.x * WO - OX, (1 - v.y) * H)


def everything(o):
    r = subtree(o)
    return r


GROUPS = {'tk': subtree(TK), 'cart': subtree(CART), 'ft': subtree(FT)}
for n, (A, h) in ARMS.items():
    root = bpy.data.objects[n]
    hs_ = subtree(h)
    GROUPS[n] = subtree(root)
    A['g'] = {'ped': [o for o in subtree(root, (A['yaw'],))], 'low': subtree(A['yaw'], (A['elbow'],)), 'fore': subtree(A['elbow'], (A['wrist'],)),
              'tool': subtree(A['wrist'], (h,)), 'part': hs_}
ALL = [o for o in SC.objects if o not in ENV and o not in ENVX and o.type != 'LIGHT']


def corners(objs):
    """一组物体（含集合实例）的外框八角，世界坐标。"""
    pts = []
    for o in objs:
        if o.hide_render:
            continue
        if o.type == 'MESH':
            pts += [o.matrix_world @ Vector(c) for c in o.bound_box]
        elif o.instance_type == 'COLLECTION' and o.instance_collection:
            m = o.matrix_world @ Matrix.Translation(-Vector(o.instance_collection.instance_offset))
            for q in o.instance_collection.objects:
                pts += [m @ q.matrix_world @ Vector(c) for c in q.bound_box]
    return pts


def show(objs):
    """objs 之外的活动物体都不参加渲染。"""
    s = set(objs)
    for o in ALL:
        o.hide_render = o not in s
    for o in HEAD:
        o.hide_render = True


def mode(env='hide', cam_only=None):
    """env: draw 画出来 / catch 只接影子 / hide 镜头看不见但照样反光。cam_only：只有这些活动物体给镜头看见，其余只投影子。"""
    for o in ENV + ENVX:
        o.visible_camera = env != 'hide'
        o.is_shadow_catcher = env == 'catch'
        if env == 'catch' and o in ENVX:
            o.visible_camera = False
    s = None if cam_only is None else set(cam_only)
    for o in ALL:
        o.visible_camera = s is None or o in s
    S.render.film_transparent = env != 'draw'


N_SHOT, T_SHOT = 0, 0


def shot(name, pts=None, pad=6, alpha=True, rect=None):
    """渲一块，返回这块的左上角和大小（画面坐标）。"""
    global N_SHOT, T_SHOT
    if rect is None and pts is not None:
        q = [px(p) for p in pts]
        l, t_, r, b = (pad if isinstance(pad, tuple) else (pad,) * 4)
        rect = (min(a for a, _ in q) - l, min(b_ for _, b_ in q) - t_, max(a for a, _ in q) + r, max(b_ for _, b_ in q) + b)
    if rect is None:
        rect = (-OX, 0, W + OX, H)
    x0, y0, x1, y1 = max(-OX, math.floor(rect[0])), max(0, math.floor(rect[1])), min(W + OX, math.ceil(rect[2])), min(H, math.ceil(rect[3]))
    if x1 - x0 < 3 or y1 - y0 < 3:
        return None
    R = S.render
    R.use_border = R.use_crop_to_border = True
    e = .02
    R.border_min_x, R.border_max_x = (x0 + OX + e) / WO, (x1 + OX + e) / WO
    R.border_min_y, R.border_max_y = (H - y1 + e) / H, (H - y0 + e) / H
    f = R.image_settings
    f.file_format, f.color_mode, f.color_depth, f.compression = 'PNG', 'RGBA' if alpha else 'RGB', '8', 30
    R.filepath = f'{OUT}/{name}.png'
    if not ONLY or ONLY in name:
        t = time.time()
        bpy.ops.render.render(write_still=True)
        N_SHOT += 1
        T_SHOT += time.time() - t
    return [name, x0, y0, x1 - x0, y1 - y0]


def fit(a, b):
    a, b = np.array(a), np.array(b)
    m, *_ = np.linalg.lstsq(np.c_[a, np.ones(len(a))], b, rcond=None)
    return m


def warps(keys, ptsat):
    """相邻两张关键图之间每一小步：前一张、后一张各要怎么变形（a b c d e f，同画布的 transform）。"""
    out, P = [], {}
    for a, b in zip(keys, keys[1:]):
        row = []
        for s in range(SUB + 1):
            u = a + (b - a) * s / SUB
            for q in (a, b, u):
                if q not in P:
                    P[q] = [px(p) for p in ptsat(q)]
            v = []
            for q in (a, b):
                m = fit(P[q], P[u])
                v += [round(float(m[0, 0]), 4), round(float(m[0, 1]), 4), round(float(m[1, 0]), 4), round(float(m[1, 1]), 4), round(float(m[2, 0]), 2), round(float(m[2, 1]), 2)]
            row.append(v)
        out.append(row)
    return out


META = {'W': W, 'H': H}


def tank_state(st):
    show(subtree(TK))
    for o in subtree(TK):
        n = o.name[3:]
        if o.name.startswith('tk.') and not n.startswith('skid'):
            o.hide_render = n not in STATES[st] and not (n.startswith('hole') and st in 'AB')
    for o in HEAD:
        o.hide_render = st != 'E'


def cart_state(w, s):
    show([CART] + [o for o in CART.children if o.name.startswith('cart')] + (subtree(CW) + RODW if w else []) + (subtree(CS) + RODS if s else []))
    for o, on in [(o, w) for o in RODW] + [(o, s) for o in RODS]:
        o.hide_render = False                                         # 吊杆和钩子一直在，零件摘走了钩子还在


def upd():
    bpy.context.view_layer.update()


def do_bg():
    show([])
    mode('draw')
    bloom()
    META['bg'] = shot('bg', alpha=False, rect=(0, 0, W, H))
    ys = [px(Vector((x, y, .1)))[1] for x in (-32, 30) for y in (-3, 3)]
    r = (0, min(ys) - 4, W, max(ys) + 4)
    META['slats'] = []
    for i in range(1, 6):
        SLATS.location.x = SL * i / 6
        META['slats'].append(shot(f'slat{i}', alpha=False, rect=r))
    SLATS.location.x = 0


def do_travel():
    for i, st in enumerate('AABCDE'):
        x0 = -21.6 - PITCH + PITCH * i
        keys = [0, .25, .5, .75, 1]

        def at(obj_, base, extra=0):
            def f(q):
                obj_.location = base + Vector((x0 + PITCH * q + extra, 0, 0))
                upd()
                return corners(subtree(obj_))
            return f
        tank_state(st)
        f = at(TK, Vector((0, 0, 0)))
        im = []
        for j, q in enumerate(keys):
            p = f(q)
            mode('catch', subtree(TK))
            im.append(shot(f'tank{i}_{j}', p, (26, 8, 60, 22)))
        META[f'tank{i}'] = {'k': keys, 'im': im, 'm': warps(keys, f)}
        cart_state(i < 2 or i == 1, i < 4)
        keys = [0, .5, 1]
        f = at(CART, Vector((0, 10.7, 8.9)), CART_DX)
        im = []
        for j, q in enumerate(keys):
            p = f(q)
            mode('hide', None)
            im.append(shot(f'cart{i}_{j}', p))
        META[f'cart{i}'] = {'k': keys, 'im': im, 'm': warps(keys, f)}
        if i < 3:
            show(subtree(FT))
            keys = [0, .5, 1]
            f = at(FT, FT_AT)
            im = []
            for j, q in enumerate(keys):
                p = f(q)
                mode('catch', None)
                im.append(shot(f'feed{i}_{j}', p, (14, 6, 30, 16)))
            META[f'feed{i}'] = {'k': keys, 'im': im, 'm': warps(keys, f)}
    tank_state('P')
    TK.location = (XS[4], 0, 0)
    upd()
    mode('hide', subtree(TK))
    META['painted'] = shot('painted', corners(subtree(TK)))
    META['lamps'] = [[round(v, 1) for v in px(world_of(TK, g))] for g in ((-1.36, 1.33, 4.0), (1.36, 1.33, 4.0))]
    TK.location = (0, 0, 0)
    upd()
    META['ring'] = [[round(v, 1) for v in px(world_of(TK, (1.08 * math.cos(a), 1.636, -.1 + 1.08 * math.sin(a))))] for a in [i * math.pi / 12 for i in range(24)]]


def do_arm(n):
    A, h = ARMS[n]
    g = A['g']
    keys = [round(i / (NU - 1), 5) for i in range(NU)]
    R = {'k': keys}
    tank_state('A')
    base = subtree(bpy.data.objects[n], (h,))

    def at(objs):
        def f(q):
            pose(A, q)
            upd()
            return corners(objs)
        return f
    show(base + g['part'])
    pose(A, .15)
    upd()
    mode('hide', g['ped'])
    META[n + '.ped'] = shot(n + '.ped', corners(g['ped']))
    segs = {'low': g['low'], 'fore': g['fore'], 'full': g['tool'] + [o for o in g['part'] if o is not BASK], 'tool': g['tool']}
    if n == 'arm3':
        segs['bask'] = [BASK]
    for s, objs in segs.items():
        show(base + ([] if s == 'tool' else g['part']))
        f = at(objs)
        im = []
        for j, q in enumerate(keys):
            p = f(q)
            mode('hide', objs)
            im.append(shot(f'{n}.{s}{j}', p))
        R[s] = {'im': im, 'm': warps(keys, f)}
    # 影子：落在墙、地、零件线上的
    show(base + g['part'])
    im = []
    for j, q in enumerate(keys):
        pose(A, q)
        upd()
        mode('catch', [])
        c = corners(base + g['part'])
        im.append(shot(f'{n}.sh{j}', c, (int(W * .05), int(W * .02), int(W * .06), int(W * .05))))
    R['sh'] = {'im': im}
    if n == 'arm3':                                                  # 炮塔悬在上面时，车体上的影子
        tank_state('B')
        for o in base + g['part']:
            o.hide_render = False
        pose(A, .9)
        upd()
        mode('hide', subtree(TK))
        META['under'] = shot(n + '.under', corners(subtree(TK)))
    # 前后顺序：工具头比底座离镜头远，就先画
    o = []
    for q in keys:
        pose(A, q)
        upd()
        o.append(int((A['wrist'].matrix_world.translation - cam.location).length < (Vector((*A['base'], 3)) - cam.location).length))
    R['front'] = o
    META[n] = R


t0 = time.time()
if TASK.startswith('test'):                                          # 整张试动作：test:u值,...
    for q in TASK.split(':')[1].split(','):
        q = float(q)
        show(ALL)
        tank_state('C')
        for o in ALL:
            if not o.name.startswith('tk'):
                o.hide_render = False
        TK.location = (10.8, 0, 0)
        CART.location.x, FT.location.x = -10.8 + CART_DX - PITCH, FEED_DX - PITCH
        for A, h in ARMS.values():
            pose(A, q)
        upd()
        mode('draw')
        shot(f'test_{q:.2f}', alpha=False)
elif TASK == 'bg':
    do_bg()
elif TASK == 'travel':
    do_travel()
else:
    do_arm(TASK)
if not TASK.startswith('test'):
    json.dump(META, open(f'{OUT}/{TASK}.json', 'w'))
print('DONE', TASK, 'shots', N_SHOT, 'render_s', round(T_SHOT, 1), 'total_s', round(time.time() - t0, 1), 'SCALE', SCALE)
