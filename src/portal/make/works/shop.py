# 第九日 · 工厂页 · 长产线的通用车间（C-290 做的，C-303 拆开）：房子、机械臂、吊车、喷漆间、随车托架、导出。车不写在这里，每种车一张装配顺序表 cars/<车>.json。
# 平时跑 node tools/works.mjs anvil（它备好颜色和数字，再排队开 Blender）。单独跑：blender -b … -P shop.py -- <bridge.json> <顺序表.json> <输出.js>
#
# 顺序表的字段（坐标都是模型文件里的：x 左右、y 上、z 朝车头，没乘 META 的 scale；网页用的 grab、lights 是成品的米）：
#   model 模型脚本；out 产物。
#   stations 工位，从头到尾，网页和这里都从它来：name、en 名字；dev 用什么（crane 吊车，a 中臂，b 重臂，paint / mark 喷漆门架，lamp 点灯）；parts 装哪几件，按先后；
#     far 有它就是两侧各一件：parts 写近侧（…L），远侧（…R）排在随车托架上、离车这么远；side 从侧面装（S 轮子，L 长件）；tall 抬得高一档；whole 触屏上也不减面；wait、rest 到位后等几秒、装完歇几秒；marks 先喷的和后喷的两件
#   grab 臂吸在哪个高度（侧装的是离中线多远），不写就按最高点；heavy 落位时车身沉得多的件；lights 下线时前灯和警戒灯的光晕在哪。
#   rules 归件，从上往下第一条对上的算：in 模型里的部位，is 零件名（空格分开，末尾 * 通配），mat 材质，x y z |x| 整个零件的中心在哪个范围，tx ty tz |tx| 单个三角形的中心，near 离哪个数最近（{n}），to 归到哪件（{s} 是 L 或 R）。
#     没有一条认领的零件：报错，列出名字，不写产物。
#   inside 模型没有、只在装的时候看得见的里子。plain 不倒角的零件名。fine 细件：触屏上看整条线时、还有影子里不画。
#
# 车只有一份顶点；三角形按装配顺序排队，所以「装到第几件」就是画前面多少个三角形，一辆车画一次。
# 坐标写成网页的：x 沿线、y 上、z 朝镜头（Blender 的 x, z, -y）。毫米格，每点 12 字节：位置和材质、法线和遮挡。
# 遮挡按「刚装上去的那一刻」算：只看比它早装的件，不然空车体上会先有炮塔的影子。
import base64
import hashlib
import importlib.util
import json
import math
import os
import re
import sys
import time
import zlib
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
BRIDGE_FILE, TABLE, OUT = sys.argv[sys.argv.index('--') + 1:][:3]
CAR = json.load(open(TABLE, encoding='utf-8'))
FROM = {}                                                            # 来源脚本 → 内容指纹


def mark(path):
    """记下一个来源的内容指纹（换行统一成 \\n，tools/works.mjs 用同一个算法）。"""
    path = os.path.abspath(path)
    try:
        key = os.path.relpath(path, ROOT).replace(os.sep, '/')
    except ValueError:                                               # 在别的盘上
        return
    if not key.startswith('..') and key not in FROM:
        FROM[key] = hashlib.sha256(open(path, 'rb').read().replace(b'\r\n', b'\n')).hexdigest()[:12]


def modules():
    for m in list(sys.modules.values()):
        f = getattr(m, '__file__', None)
        if f and f.endswith('.py') and os.path.abspath(f).startswith(ROOT + os.sep):
            mark(f)


def borrow(name, cut, *swap):
    """借 line.py、line_anim.py 里搭东西的函数，不跑它们的主程序。"""
    mark(os.path.join(HERE, name))
    text_ = open(os.path.join(HERE, name), encoding='utf-8').read()
    for old, new in swap:
        assert old in text_, f'{name} 里找不到 {old!r}：它改过了，shop.py 要跟着改'
        text_ = text_.replace(old, new)
    exec(compile(cut(text_), name, 'exec'), globals())


mark(__file__), mark(TABLE)
borrow('line.py', lambda t: t.split('\nsetup()\nt0')[0], ("JOBS = [j.split(',') for j in ARGS[1].split(';') if j]", ''), ('import anvil  ', 'pass  '), ("SCALE = anvil.META['scale']", 'SCALE = 1'))
borrow('line_anim.py', lambda t: 'def dress' + t.split('def dress')[1].split('def mk_arm')[0])
sys.path.insert(0, os.path.dirname(HERE))
_s = importlib.util.spec_from_file_location(os.path.splitext(os.path.basename(CAR['model']))[0], os.path.join(ROOT, CAR['model']))
model = importlib.util.module_from_spec(_s)
sys.modules[_s.name] = model
_s.loader.exec_module(model)
SCALE = model.META['scale']
import numpy as np                                                   # noqa: E402
from mathutils.bvhtree import BVHTree                                # noqa: E402
T0 = time.time()
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)
GRID, PITCH = .001, 10.8
MATS = []
TINY = set(CAR['plain'].split())
FINE = set(CAR['fine'].split())


class Lean(K.Kit):
    def _obj(self, name, bm, mat, bevel=0, limit=25, smooth=None):
        o = super()._obj(name, bm, mat, 0 if name in TINY else bevel, limit, smooth)
        for m in o.modifiers:
            if m.type == 'BEVEL':
                o.data.materials.append(o.data.materials[0])
                m.material = 1
        return o


k = Lean(BRIDGE, flat=True, seg=1, fine=model.META.get('fine'))
model.build(k)
modules()
bpy.context.view_layer.update()

# ---------- 每个三角形归哪一件 ----------
ORDER, RIGHT = [], lambda n: re.sub('L$', 'R', n)
for q in CAR['stations']:
    for n in q['parts']:
        ORDER += [n, RIGHT(n)] if q.get('far') else [n]
MARKS = [n for q in CAR['stations'] for n in q.get('marks', [])]
ORDER += MARKS
assert len(set(ORDER)) == len(ORDER), '顺序表里同一件写了两次：' + ' '.join(sorted({n for n in ORDER if ORDER.count(n) > 1}))
RULES = [{**r, 'is': re.compile('|'.join(re.escape(w).replace(r'\*', '.*') for w in r['is'].split())) if 'is' in r else None, 'used': 0} for r in CAR['rules']]
AXES = {'x': 0, 'y': 1, 'z': 2}


def owner(part, base, mat, c, t):
    """这个零件的这一个三角形归哪一件。c 零件中心，t 三角形中心，都是模型的坐标。没有规则认领就给 None。"""
    for r in RULES:
        if ('in' in r and r['in'] != part) or ('mat' in r and r['mat'] != mat) or (r['is'] and not r['is'].fullmatch(base)):
            continue
        for key, lim in r.items():
            a = key.strip('|')
            if a[-1:] in AXES and a in ('x', 'y', 'z', 'tx', 'ty', 'tz'):
                v = (t if a[0] == 't' else c)[AXES[a[-1]]]
                if not lim[0] <= (abs(v) if '|' in key else v) < lim[1]:
                    break
        else:
            r['used'] += 1
            to = r['to'].replace('{s}', 'L' if (c[0] if abs(c[0]) > .05 else t[0]) < 0 else 'R')
            if 'near' in r:
                (a, at), = r['near'].items()
                to = to.replace('{n}', str(min(range(len(at)), key=lambda i: abs(at[i] - c[AXES[a]]))))
            return to
    return None


G = {}                                                               # 组 → 件 → [(p, n, mat, edge)]
dg = bpy.context.evaluated_depsgraph_get()


def tris(o, M):
    """物体的三角形，M 把它变到要写的坐标（Blender 轴），再换成网页的轴。"""
    ev = o.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(ev, depsgraph=dg)
    me.calc_loop_triangles()
    nt = len(me.loop_triangles)
    if not nt:
        return None
    li, ve, mi = np.empty(nt * 3, np.int32), np.empty(nt * 3, np.int32), np.empty(nt, np.int32)
    me.loop_triangles.foreach_get('loops', li), me.loop_triangles.foreach_get('vertices', ve), me.loop_triangles.foreach_get('material_index', mi)
    co, cn = np.empty(len(me.vertices) * 3), np.empty(len(me.loops) * 3, np.float32)
    me.vertices.foreach_get('co', co), me.corner_normals.foreach_get('vector', cn)
    M = np.array(M)
    p = (co.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3])[ve]
    n = cn.reshape(-1, 3)[li] @ np.linalg.inv(M[:3, :3])
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    w = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1).reshape(-1, 3, 3)
    return w(p), w(n), mi


def add(group, piece, p, n, mat, e, fine=False):
    if mat not in MATS:
        MATS.append(mat)
    G.setdefault(group, {}).setdefault(piece, []).append((p, n, np.full(len(p), MATS.index(mat)), e, np.full(len(p), fine)))


TURN = Matrix.Rotation(RAD(90), 4, 'Z') @ Matrix.Scale(SCALE, 4)
LOST, NOWHERE, made, area = {}, {}, 0, lambda p: float(np.linalg.norm(np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]), axis=1).sum()) / 2
for o in k.objs:
    base = re.sub(r'\.\d{3}$', '', o.name)
    base = base[:-5] if base.endswith('.core') else base
    mat = re.sub(r'\.\d{3}$', '', o.data.materials[0].name)
    mat = next((m for m, q in k.mats.items() if q == o.data.materials[0]), mat)
    t = tris(o, TURN @ o.matrix_world)
    if t is None:
        continue
    p, n, mi = t
    if o.parent.name == 'tracks' and o.matrix_world.translation.x + sum(v.co.x for v in o.data.vertices) / len(o.data.vertices) > 0:      # 远侧的轮子和履带镜头几乎看不到，减面
        m_ = o.modifiers.new('less', 'DECIMATE')
        m_.ratio = .38
        dg = bpy.context.evaluated_depsgraph_get()
        p, n, mi = tris(o, TURN @ o.matrix_world)
    g = p.mean(1) / SCALE                                            # 网页坐标 (gz, gy, -gx)
    lo, hi = p.reshape(-1, 3).min(0) / SCALE, p.reshape(-1, 3).max(0) / SCALE
    c = (-(lo[2] + hi[2]) / 2, (lo[1] + hi[1]) / 2, (lo[0] + hi[0]) / 2)
    made += area(p)
    who = np.array([owner(o.parent.name, base, mat, c, (-q[2], q[1], q[0])) or '' for q in g])
    for w in set(who):
        s = who == w
        if w not in ORDER:
            (NOWHERE if w else LOST).setdefault((o.parent.name, base, mat, w), []).append(tuple(round(float(v), 2) for v in c))
            continue
        add('car', w, p[s], n[s], mat, np.minimum(mi[s], 1), base in FINE)
if LOST or NOWHERE:
    print('\n=== 装配顺序表对不上模型，没有写产物 ===')
    for (part, base, mat, _), at in LOST.items():
        print(f'没有规则认领：部位 {part}，零件名 {base}，材质 {mat}，{len(at)} 个，中心 (x, y, z) {" ".join(map(str, at[:4]))}')
    for (part, base, mat, w), at in NOWHERE.items():
        print(f'归到了没有工位装的件「{w}」：部位 {part}，零件名 {base}，{len(at)} 个')
    print(f'改 {TABLE} 的 rules（或 stations），再跑一次。\n')
    raise SystemExit(4)
got = sum(area(q[0]) for v in G['car'].values() for q in v)
assert abs(got - made) < 1e-6 * made, f'零件缺了或重了：模型 {made:.4f} 平方米，归到工位的 {got:.4f}'
print('MODEL', len(k.objs), 'objects,', round(made, 2), 'm2, all on the stations')
for r, q in zip(RULES, CAR['rules']):
    if not r['used']:
        print('（没用上的规则）', json.dumps(q, ensure_ascii=False))
for o in list(k.objs):
    bpy.data.objects.remove(o)


def put(group, piece, make, joint=None, own=False):
    """跑一段搭东西的代码，把它新建的网格收进一件里。joint：相对哪个关节。"""
    global dg
    before = set(bpy.data.objects)
    make()
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    take(group, piece, [o for o in bpy.data.objects if o not in before], joint)
    for o in [o for o in bpy.data.objects if o not in before]:
        bpy.data.objects.remove(o)


def take(group, piece, objs, joint=None, local=False):
    inv = joint.matrix_world.inverted() if joint else Matrix.Identity(4)
    for o in objs:
        if o.type != 'MESH':
            continue
        mat = next(m for m, q in k.mats.items() if q == o.data.materials[0])
        t = tris(o, Matrix.Identity(4) if local else inv @ o.evaluated_get(dg).matrix_world)
        if t:
            nb = len(o.data.polygons)
            add(group, piece, t[0], t[1], mat, np.zeros(len(t[0]), np.int32))


C = lambda gx, gy, gz: Vector((gz, gx, gy)) * SCALE                  # 车的游戏坐标 → 车头朝 +X 的 Blender 坐标


def inside(q):
    if 'box' in q:
        box('in', q['box'], C(*q['at']), q['mat'], None, q.get('bevel', .03))
    elif 'cyl' in q:
        r, d, axis, sides = q['cyl']
        cyl('in', r, d, axis, C(*q['at']), q['mat'], None, sides)
    else:
        quad('in', [C(*v) for v in q['flat']], q['mat'])


for q in CAR['inside']:
    put('car', q['piece'], lambda: inside(q))


# ---------- 随车的托架、工具头、吊车、料台、喷漆门架 ----------
def skid():
    box('skid', (7.2, 1.4, .34), (0, 0, .19), 'gun')
    for dx in (-2.6, 2.6):
        box('skid.foot', (.9, 5.9, .14), (dx, 1.2, .1), 'greyDark', None, .02)
    box('rack.rail', (7.4, .24, .3), (0, 3.9, .3), 'greyDark')
    for dx in (-3.5, 3.5):
        box('rack.post', (.16, .16, 1.5), (dx, 3.95, .9), 'gun', None, .02)
    box('rack.top', (7.2, .14, .14), (0, 3.95, 1.6), 'gun', None, .02)


def side_tool(ln):
    def f():
        cyl('t.hub', .4, .3, 'Z', (0, -.42, 1.85), 'gun', None, 20)
        if ln < 1:                                                   # 装轮子的：立柱到轮子上沿为止，只有一根细指伸到轮心，轮子看得见
            box('t.drop', (.42, .34, 1.15), (0, -.42, 1.2), 'greyDark', None, .04)
            box('t.finger', (.13, .1, .75), (0, -.34, .33), 'steel', None, .02)
            cyl('t.cup', .13, .3, 'Y', (0, -.16, 0), 'steel', None, 18), box('t.band', (.44, .36, .3), (0, -.42, 1.2), 'mark', None, 0)
            return
        box('t.drop', (.42, .34, 1.7), (0, -.42, .9), 'greyDark', None, .04)
        box('t.beam', (ln, .3, .34), (0, -.42, 0), 'greyDark', None, .04)
        box('t.band', (.36, .32, .36), (ln * .28 if ln > 1 else 0, -.42, .02 if ln > 1 else .9), 'mark', None, 0)
        for i in range(4 if ln > 1 else 1):
            x = ln * (i / 3 - .5) * .84 if ln > 1 else 0
            cyl('t.pad', .19, .3, 'Y', (x, -.15, 0), 'steel', None, 18)
    return f


def top_tool():
    cyl('t.hub', .46, .3, 'Z', (0, 0, 1.0), 'gun', None, 20)
    box('t.beam', (2.0, .42, .4), (0, 0, .7), 'greyDark', None, .04)
    box('t.band', (.4, .44, .42), (.62, 0, .7), 'mark', None, 0)
    for x in (-.75, .75):
        box('t.cross', (.3, 1.2, .3), (x, 0, .66), 'greyDark', None, .03)
        for y in (-.45, .45):
            cyl('t.rod', .07, .5, 'Z', (x, y, .3), 'steel', None, 10), cyl('t.pad', .2, .1, 'Z', (x, y, .05), 'rubber', None, 16)


def hook():
    box('h.beam', (3.2, .5, .46), (0, 0, .95), 'greyDark', None, .04)
    for x in (-1.3, 1.3):
        box('h.cross', (.36, 1.7, .32), (x, 0, .7), 'greyDark', None, .03), box('h.band', (.4, .52, .48), (x * .55, 0, .95), 'mark', None, 0)
        for y in (-.7, .7):
            box('h.rod', (.12, .12, .5), (x, y, .3), 'steel', None, .01), cyl('h.pad', .22, .1, 'Z', (x, y, .05), 'rubber', None, 16)


def trolley_():
    box('tr.body', (4.6, 1.7, .55), (0, 0, .5), 'greyDark', None, .05)
    for x in (-1, 1):
        cyl('tr.drum', .42, 1.1, 'X', (x, 0, .95), 'gun', None, 24)
        for y in (-.6, .6):
            cyl('tr.wheel', .24, .2, 'X', (x * 1.95, y, .24), 'steel', None, 16)
    box('tr.band', (.5, 1.72, .57), (0, 0, .5), 'mark', None, 0)


def crane():
    for x in (-1.95, 1.95):
        box('cr.beam', (.5, 16.4, .85), (x, 4.6, 9.75), 'gun', None, .04)
        for y in (-2.6, 5.2):
            box('cr.hang', (.34, .34, 8), (x, y, 14), 'greyDark', None, .03)
    box('cr.end', (4.6, .5, .8), (0, -3.4, 9.75), 'greyDark', None, .04)


def table():
    box('tb.belt', (6.4, 7.6, .14), (0, 11.0, .93), 'rubber', None, .02)
    for x in (-3.3, 3.3):
        box('tb.rail', (.24, 7.6, .42), (x, 11.0, .86), 'greyDark', None, .03)
        for y in (7.6, 10.2, 12.6):
            box('tb.leg', (.3, .3, .72), (x, y, .36), 'gun', None, .02)
    box('tb.end', (6.8, .24, .5), (0, 7.2, .82), 'greyDark', None, .03)
    box('tb.mark', (6.4, .02, .1), (0, 7.07, .9), 'mark', None, 0)


def gantry():
    for y in (-2.95, 2.95):
        box('g.leg', (.6, .34, 3.9), (0, y, 2.1), 'greyDark', None, .04), box('g.foot', (1.5, .5, .3), (0, y, .25), 'gun', None, .03)
        for z in (.9, 1.6, 2.3):
            cyl('g.noz', .1, .5, 'Y', (0, y - math.copysign(.4, y), z), 'steel', None, 12)
        box('g.band', (.62, .36, .5), (0, y, 3.2), 'mark', None, 0)
    box('g.top', (.8, 6.3, .5), (0, 0, 4.1), 'greyDark', None, .05)
    for y in (-1.5, -.5, .5, 1.5):
        cyl('g.noz', .1, .5, 'Z', (0, y, 3.65), 'steel', None, 12)
    tube('g.hose', [(-.3, 2.6, 4.45), (-.35, 1.2, 4.75), (-.35, -1.2, 4.75), (-.3, -2.6, 4.45)], .09, 'rubber')


def booth():
    # 只有后半边的顶和背板，从后墙挑出来；前面敞着，镜头看得见整辆车
    for x in (-5.05, 5.05):
        box('b.post', (.5, .6, 5.4), (x, 4.3, 2.7), 'greyDark', None, .04)
        hull('b.arm', [(x + i * .2, y, z) for i in (-1, 1) for y, z in ((4.3, 4.6), (4.3, 5.9), (-1.6, 5.5), (-1.6, 5.9))], 'greyDark', None, .04)
    box('b.roof', (9.7, 5.6, .24), (0, 1.5, 5.75), 'gun', None, .03)
    box('b.lip', (9.7, .3, .5), (0, -1.45, 5.7), 'greyDark', None, .03), box('b.lip2', (9.7, .02, .12), (0, -1.62, 5.7), 'mark', None, 0)
    for i in range(3):
        box('b.back', (3.1, .3, 4.9), (-3.2 + i * 3.2, 4.4, 2.6), 'wallSun', None, .04)
        box('b.lamp', (2.2, .2, .16), (-3.2 + i * 3.2, 4.1, 5.3), 'lamp', None, 0)
    for x in (-2.6, 2.6):
        cyl('b.duct', .5, 2.6, 'Z', (x, 3.2, 7.1), 'greyDark', None, 20)
    box('b.fan', (7.2, 1.3, .8), (0, 3.2, 8.5), 'greyDark', None, .05)


for n, f in (('skid', skid), ('toolS', side_tool(.5)), ('toolL', side_tool(4.4)), ('toolT', top_tool), ('hook', hook), ('trolley', trolley_), ('crane', crane), ('table', table), ('gantry', gantry), ('booth', booth), ('cable', lambda: box('cable', (.07, .07, 1), (0, 0, .5), 'steel', None, 0))):
    put('works', n, f)


# ---------- 车间一间（10.8 米）：开着料口的 / 封着的 ----------
def bay(open_):
    def f():
        h = PITCH / 2
        for s in (-1, 1):
            box('line.curb', (PITCH, .28, .16), (0, s * 3.0, .08), 'steel', None, 0), box('line.edge', (PITCH, .18, .012), (0, s * 3.55, .012), 'line', None, 0)
        box('floor.stop', (.22, 1.6, .012), (h, -4.6, .012), 'line', None, 0)
        hx = h - 1.2
        def panel(z0, z1, x0=-hx, x1=hx):
            hull('panel', [(x, yface(z) - d, z) for x in (x0, x1) for z in (z0, z1) for d in (0, .3)], 'wallSun', None, .04)
        panel(5.32, 10.4), panel(10.52, 18)
        if open_:
            panel(4.3, 5.2)
            box('sill', (2 * hx, .4, .55), (0, yface(0) - .1, .3), 'greyDark', None, .03)
            box('port.lip', (2 * hx, .5, .22), (0, yface(4) - .3, 4.2), 'mark', None, .02)
            box('port.back', (2 * hx + 3, .3, 5), (0, 17.5, 2.4), 'greyDark', None, 0), box('port.top', (2 * hx + 3, 5, .3), (0, 15.6, 4.5), 'gun', None, 0)
        else:
            panel(.05, 5.2)
        for q in (-3.0, 0, 3.0):
            box('wall.lamp.box', (1.5, .5, .5), (q, yface(10.9) - .45, 10.95), 'greyDark', None, .03), box('wall.lamp', (1.2, .3, .16), (q, yface(10.9) - .5, 10.66), 'amber', None, 0)
        x = -h
        hull('wall.pier', [(x + s * hw, y, z) for hw, y, z in ((1.7, 11.6, 0), (1.25, 13.4, 18)) for s in (-1, 1)] + [(x + s * 1.7, 19, 0) for s in (-1, 1)] + [(x + s * 1.25, 19, 18) for s in (-1, 1)], 'greyDark', None, .06)
        yc = 11.6 + .89
        hull('wall.corbel', [(x + s * .7, y, z) for s in (-1, 1) for y, z in ((yc + .3, 6.3), (yc + .3, 8.9), (yc - 2.3, 8.9), (yc - 2.3, 8.2))], 'greyDark', None, .05)
        box('rail.beam', (PITCH, .7, .95), (0, 10.7, 9.38), 'gun', None, 0)
    return f


put('works', 'bayO', bay(True)), put('works', 'bayC', bay(False))
put('works', 'slats', lambda: [box('slat', (.84, 5.6, .1), (-5.4 + .9 * i + .45, 0, .03), 'gun', None, 0) for i in range(12)])
put('works', 'bars', lambda: [quad('bar', [(b + dx, yface(z) - .31, z) for dx, z in ((0, .4), (1.9, .4), (4.2, 5.0), (2.3, 5.0))], 'orange') for b in (-3.6, -.3)])
for i in range(len(CAR['stations'])):
    put('nos', f'n{i}', lambda: text('no', f'{i + 1:02d}', (i * PITCH - 1.75, -8.0, .014), (1, 0, 0), (0, 1, 0), 2.6))

# ---------- 机械臂：每个关节一件，坐标相对自己的关节 ----------
ARMS = {}
for tag, kk, L1, L2, hs in (('a', .9, 6.1, 5.8, 2.4), ('b', 1.25, 6.6, 5.9, 3.0)):
    before = set(bpy.data.objects)
    arm(tag, (0, 0), (6, 0, 4), kk, L1=L1, L2=L2, hs=hs, no='0')
    dress({'name': tag}, kk)
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    J = {q: bpy.data.objects[tag + q] for q in ('', '.yaw', '.shoulder', '.elbow', '.wrist', '.tool')}
    pins, groups = {}, {}
    for o in [o for o in bpy.data.objects if o not in before and o.type == 'MESH']:
        if o.name.startswith(tag + '.boom.no'):
            continue
        q = o.parent
        if '.pin' in q.name:
            continue
        groups.setdefault(q.name[len(tag):], []).append(o)
    for q, objs in groups.items():
        take('works', tag + (q.replace('.', '_') or '_ped'), objs, J[q])
    for s in ('lift', 'reach'):
        for e, piece in (('A', 'barrel'), ('B', 'rod')):
            pin = bpy.data.objects[f'{tag}.{s}.pin{e}']
            pins[f'{s}{e}'] = [round(v, 4) for v in (pin.location.x, pin.location.z, -pin.location.y)]
            take('works', f'{tag}_{s}{e}', [o for o in pin.children if not o.name.endswith('.eye') and '.eye' not in o.name], None, True)
    ARMS[tag] = {'kk': kk, 'L1': L1, 'L2': L2, 'hs': hs, 'stem': 1.3 * kk + .14, 'pins': pins}
    for o in [o for o in bpy.data.objects if o not in before]:
        bpy.data.objects.remove(o)
print('BUILT', round(time.time() - T0, 1))


# ---------- 切小、遮挡、写 ----------
def split(p, n, m, e, f, lim):
    for _ in range(8):
        L = np.stack([np.linalg.norm(p[:, (i + 1) % 3] - p[:, i], axis=1) for i in range(3)], 1)
        far = L.max(1) > lim
        if not far.any():
            break
        P, N, MM, E, F = [p[~far]], [n[~far]], [m[~far]], [e[~far]], [f[~far]]
        q, r = p[far], n[far]
        for i in range(3):
            pick = L[far].argmax(1) == i
            a, b, c = i, (i + 1) % 3, (i + 2) % 3
            x, y = q[pick], r[pick]
            mid, mn = (x[:, a] + x[:, b]) / 2, y[:, a] + y[:, b]
            mn /= np.maximum(np.linalg.norm(mn, axis=1, keepdims=True), 1e-9)
            for t, u in ((np.stack([x[:, a], mid, x[:, c]], 1), np.stack([y[:, a], mn, y[:, c]], 1)), (np.stack([mid, x[:, b], x[:, c]], 1), np.stack([mn, y[:, b], y[:, c]], 1))):
                P.append(t), N.append(u), MM.append(m[far][pick]), E.append(e[far][pick]), F.append(f[far][pick])
        p, n, m, e, f = map(np.concatenate, (P, N, MM, E, F))
    return p, n, m, e, f


RAYS, gold = 40, math.pi * (3 - math.sqrt(5))
HEMI = [(math.cos(i * gold) * math.sqrt((i + .5) / RAYS), math.sin(i * gold) * math.sqrt((i + .5) / RAYS), math.sqrt(1 - (i + .5) / RAYS)) for i in range(RAYS)]


def shade(V, NV, solid, reach):
    ao = np.empty(len(V))
    for i in range(len(V)):
        nn, q = Vector(NV[i]), Vector(V[i])
        t = nn.orthogonal().normalized()
        b, s, hid = nn.cross(t), q + nn * .012, 0
        for x, y, z in HEMI:
            r = solid.ray_cast(s, t * x + b * y + nn * z, reach)[3]
            if r is not None:
                hid += 1 - (r / reach) ** 2
        ao[i] = 1 - hid / RAYS
    return ao


head, blob = {'grid': GRID, 'pitch': PITCH, 'scale': SCALE, 'arms': ARMS, 'line': {q: CAR.get(q) for q in ('stations', 'grab', 'heavy', 'lights')}, 'groups': {}}, b''
for g, pieces in G.items():
    names = [n for n in ORDER if n in pieces] if g == 'car' else list(pieces)
    if g == 'car' and len(names) < len(ORDER):
        raise SystemExit('这些件在工位表里，但模型里一个零件也没归过来：' + ' '.join(n for n in ORDER if n not in names))
    VP, VN, IX, info, nv, ni = [], [], [], [], 0, 0
    acc = []
    for name in names:
        p, n, m, e, f = (np.concatenate([q[i] for q in pieces[name]]) for i in range(5))
        ok = np.linalg.norm(np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]), axis=1) > 1e-7
        ok = np.flatnonzero(ok)[np.argsort(f[ok], kind='stable')]                 # 细件排在这一件的最后，网页上能整段不画
        p, n, m, e, f = p[ok], n[ok], m[ok], e[ok], f[ok]
        raw = p.reshape(-1, 3)
        acc = (acc + [raw]) if g == 'car' else [raw]
        every = np.concatenate(acc)
        solid = BVHTree.FromPolygons(every.tolist(), np.arange(len(every)).reshape(-1, 3).tolist())
        lim = .7 if g == 'car' and name not in MARKS else 99 if g == 'nos' or g == 'car' else 2.7
        p, n, m, e, f = split(p, n, m, e, f, lim)
        if f.any():
            o = np.argsort(f, kind='stable')
            p, n, m, e, f = p[o], n[o], m[o], e[o], f[o]
        qp = np.round(p.reshape(-1, 3) / GRID).astype(np.int32)
        if g != 'nos':
            assert np.abs(qp).max() < 32767, name
        N = n.reshape(-1, 3)
        qn = np.round(N * 42).astype(np.int32) * 3                     # 法线和遮挡不用存满一个字节：差不到一度、一级，看不出，压缩后省一成多
        key = np.concatenate([qp, qn, np.repeat(m * 2 + e, 3)[:, None]], 1)
        _, first, idx = np.unique(key, axis=0, return_index=True, return_inverse=True)
        idx = idx.reshape(-1)
        rank = np.argsort(first)
        new = np.empty(len(first), np.int64)
        new[rank] = np.arange(len(first))
        idx, first = new[idx], first[rank]
        ao = np.ones(len(first)) if g == 'nos' or name in (*MARKS, 'slats', 'cable', 'bars') else shade(p.reshape(-1, 3)[first], N[first], solid, 1.5 if g == 'car' else 2.2)
        q = qp[first]
        off = [0, 0, 0]
        if g == 'nos':
            off = [int(name[1:]) * int(PITCH / GRID), 0, 0]
            q = q - off
        VP.append(np.concatenate([q, key[first][:, 6:7]], 1)), VN.append(np.concatenate([qn[first], (np.round(ao * 31).astype(np.int32) * 4 + 3)[:, None]], 1)), IX.append(idx + nv)
        lo, hi = raw.min(0), raw.max(0)
        info.append([name, ni, len(idx), *[round(float(v), 3) for v in (*lo, *hi)], int((~f).sum()) * 3])
        nv, ni = nv + len(first), ni + len(idx)
    P, N, I = np.concatenate(VP).astype(np.int64), np.concatenate(VN), np.concatenate(IX)
    d = lambda a, w: (np.diff(a, prepend=0) & (65535 if w == 2 else 255)).astype(np.uint32)
    two = lambda a: (a & 255).astype(np.uint8).tobytes() + (a >> 8).astype(np.uint8).tobytes()
    blob += b''.join(two(d(P[:, i], 2)) for i in range(4)) + b''.join(d(N[:, i], 1).astype(np.uint8).tobytes() for i in range(4))
    top = np.maximum.accumulate(np.concatenate([[-1], I[:-1]])) + 1
    code = top - I
    assert code.max() < 65536 and code.min() >= 0
    blob += two(code.astype(np.uint32))
    head['groups'][g] = {'verts': int(nv), 'idx': int(ni), 'pieces': info}
    print('GROUP', g, 'tris', ni // 3, 'verts', nv, {i[0]: i[2] // 3 for i in info}, round(time.time() - T0, 1), 's')
head['mats'] = [[m, k.hex(m), K.MAT[m][1], K.MAT[m][2]] for m in MATS]
hb = json.dumps(head, separators=(',', ':')).encode()
z = zlib.compressobj(9, zlib.DEFLATED, -15, 9)
data = z.compress(len(hb).to_bytes(4, 'little') + hb + blob) + z.flush()
modules()
made_from = {'table': os.path.relpath(os.path.abspath(TABLE), ROOT).replace(os.sep, '/'), 'bridge': hashlib.sha256(open(BRIDGE_FILE, 'rb').read()).hexdigest()[:12], 'from': dict(sorted(FROM.items()))}
open(OUT, 'w', encoding='ascii', newline='\n').write('window.LINE2="' + base64.b64encode(data).decode() + '";\n//from ' + json.dumps(made_from, separators=(',', ':')) + '\n')
print('DONE', round(len(data) / 1024), 'KB compressed,', round(os.path.getsize(OUT) / 1024), 'KB file,', round(time.time() - T0, 1), 's')
