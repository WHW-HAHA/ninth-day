# 第九日 · 全家福：一个联邦的坦克、步兵车、火箭车、吉普、直升机和四人小队同框（C-284，构图小样）。
# 用法：blender -b -P family.py -- 任务.json。任务里：who = cn 亚洲 / eu 欧洲 / us 美洲；layout = a 列阵 / b 出击；size、samples、out、log、bridge、tmp 同 stage.py；
#       over = 临时改摆位表里的数（调机位时用，定下来以后写回 LAYOUT）。
# 光、天、光晕、存图都用 stage.py 的定义（只取它的函数和 LIGHT、WALL，不跑它的主流程）：气氛、冷暖和墙的样子跟着 stage.py 走。
# 路面、墙、闸门调 stage.floor() 的 plan 参数搭（C-293），和展示台是同一份墙。
# 摆位全在 LAYOUT：镜头在原点、往远处看。每样东西写 [右, 远, 转]：画面往右几米、离镜头几米、车头相对「正对镜头」转几度（负 = 车头朝画面左）。
# 直升机多两个数：[右, 远, 转, 离地几米, 侧倾几度]。换了新模型只改 FAMILY 里的文件名，重跑。
# 各车按真实比例（只乘各自 META['scale']），不许为了构图缩放。
import importlib
import json
import math
import os
import sys
import time

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
_STAGE = os.path.join(HERE, 'stage.py')
exec(compile(open(_STAGE, encoding='utf-8').read().split('\nsetup()\n')[0], _STAGE, 'exec'), globals())      # K、S、job、LIGHT、WALL、lamp、aim、setup、world、bloom、shoot、save

FAMILY = {
    'cn': {'anvil': 'anvil_cn_v6', 'herd': 'herd_cn_v4', 'rain': 'rain_cn_v6', 'mule': 'mule_cn_v5', 'owl': 'owl_v8', 'squad': 'cn'},
    'eu': {'anvil': 'anvil_eu', 'herd': 'herd_eu', 'rain': 'rain_eu', 'mule': 'mule_eu', 'owl': 'owl_eu', 'squad': 'eu'},
    'us': {'anvil': 'anvil_us_v8', 'herd': 'herd_us', 'rain': 'rain_us', 'mule': 'mule_us', 'owl': 'owl_us_v1', 'squad': 'us'},
}

# cam：h 镜头离地、lens 焦距、pitch 往下看几度、shift 画面平移（不歪竖线）。
# set：stage.floor() 的 plan。at 墙脚原点 [右, 远]，turn 墙转开几度（正 = 右边往远处退）；runs 每段墙从哪到哪（沿墙的米数）；stripes 橙条的左脚；gate 闸口；flag [墙脚处的边, 斜度] 左边一块硬边墙影（family.flag）；lines 白线离墙几米。
# light：center、r 补光和轮廓光照着哪里、多大；heads 单独给某辆车灯的瓦数；lamps 每盏 [右, 高, 远, 照向右, 照向高, 照向远, 瓦, 光锥角度, 颜色]，颜色 street 琥珀街灯 / head 车灯色 / moon 冷色。
LAYOUT = {
    'a': {                                                                                   # 列阵（C-293 定稿）
        'cam': {'h': 3.3, 'lens': 40, 'pitch': 0, 'shift': [0, -.045]},
        'units': {'anvil': [-1.25, 21.5, -23], 'herd': [11.2, 34, -30], 'rain': [1.7, 43, -26], 'mule': [-8.6, 40, -24], 'owl': [1, 56, -45, 7.6, 0]},
        'squad': {'gunner': [1.75, 16.6, -20], 'rocket': [2.5, 17.6, -8], 'lead': [3.15, 16.4, -30], 'medic': [3.95, 17.4, 14], 'drone': [4.0, 18, 0, 2.3]},
        'set': {'at': [12.5, 60], 'turn': 16, 'runs': [[-90, -5.7], [5.7, 90]], 'gate': {'span': [-3.5, 3.5], 'no': '03'}, 'stripes': [-30, 14], 'lines': [12, 26], 'flag': [-24, .7]},
        'light': {'center': [2, 32], 'r': 13, 'head': 900, 'heads': {'mule': 200, 'anvil': 130},
                  'lamps': [[5.5, 8.5, 9.5, 1.8, 0, 18.4, 5200, 46, 'street'], [15, 11, 26, 8, 0, 33, 3400, 70, 'street'], [-9, 5, 48, 1, 10, 56, 11000, 45, 'head'], [12, 22, 72, 1, 10, 56, 70000, 40, 'moon']]},
    },
    'b': {                                                                                   # 出击：斜俯，车队从闸口拐出来，坦克打头，小队走在坦克前侧，直升机从墙顶掠过
        'cam': {'h': 5.5, 'lens': 54, 'pitch': 5.6, 'shift': [0, 0]},
        'units': {'anvil': [-.5, 40, -42], 'herd': [7.4, 50.9, -30], 'rain': [13.5, 63.5, -22], 'mule': [10.5, 41, -36], 'owl': [-3, 78, -40, 6.2, 12]},
        'squad': {'gunner': [-.9, 27.6, -50], 'rocket': [.5, 28.5, -34], 'lead': [1.3, 26.5, -46], 'medic': [2.6, 27.6, -30], 'drone': [1.6, 28, -42, 3.4]},
        'set': {'at': [13.5, 63.5], 'turn': -22, 'runs': [[-110, -7.2], [7.2, 40]], 'gate': {'span': [-5, 5]}, 'stripes': [-36, -17], 'lines': [16, 34]},
        'light': {'center': [4, 44], 'r': 16, 'head': 1300,
                  'lamps': [[7, 10.5, 22, 0, 0, 31, 5600, 75, 'street'], [18, 11, 40, 9, 0, 46, 3000, 70, 'street'], [8, 7, 66, -3, 10, 78, 14000, 45, 'head']]},
    },
}
TWEAK = {}                                                                                   # 某一家在某种排法里要挪的：{'cn': {'a': {'units': {'owl': […]}}}}


def deep(a, b):
    for n, v in b.items():
        a[n] = deep(dict(a.get(n, {})), v) if isinstance(v, dict) else v
    return a


def corners(objs):
    bpy.context.view_layer.update()
    return [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]


def unit(tag, modname, spec):
    """搭一辆，各用自己的零件箱（漆和精细参数互不串），挂在一个摆位用的空物体下面。"""
    sx, d, turn = spec[:3]
    lift, bank = (spec[3], spec[4]) if len(spec) > 3 else (None, 0)
    mod = importlib.import_module(modname)
    q = K.Kit(job['bridge'], fine=mod.META.get('fine'))
    mod.build(q)
    for part, rot in mod.META.get('rest', {}).items():
        q.parts[part][0].rotation_euler = (rot[0], -rot[2], rot[1])
    hold = bpy.data.objects.new('at.' + tag, None)
    kit.col.objects.link(hold)
    hold.location, hold.rotation_euler = K.P((sx, 0, -d)), (0, math.radians(bank), math.radians(turn))
    q.root.parent, q.root.scale = hold, (mod.META.get('scale', 1),) * 3
    if lift is not None:                                                                     # 飞着的：模型自己的低头角度留着，高度按最低点离地 lift 米算
        q.root.location = (0, 0, 0)
        hold.location.z = lift - min(p.z for p in corners(q.objs))
    units[tag] = q
    parts[tag] = list(q.objs)


def squad(who, spec):
    import wick as WK
    import wick_types as WT
    q = K.Kit(job['bridge'])
    WT.skins(q, who)
    for name, f in (('gunner', WK.gunner), ('rocket', WK.rocket), ('lead', WK.lead), ('medic', WK.medic)):
        sx, d, turn = spec[name]
        a = len(q.objs)
        f(q, (sx, 0, -d), math.radians(turn), **({'kneel': False} if name == 'lead' else {}))
        parts[name] = q.objs[a:]
    sx, d, turn, h = spec['drone']
    a = len(q.objs)
    WK.drone(q, (sx, h, -d), math.radians(turn))
    parts['drone'] = q.objs[a:]
    units['squad'] = q


def flag(edge, lean, name='flag'):
    """画面外的遮光：沿墙 edge 米往左，墙上落一块硬边斜影（左侧要压文字）。只有影子，镜头和反光里看不见它。edge 墙脚处的边，lean 每升一米往右几米。"""
    q = K.Kit.__new__(K.Kit)
    q.__dict__.update(kit.__dict__)
    q.parts, q.objs, q.col, q.root = {}, [], stage, bpy.data.objects['set']
    q.part(name)
    z, th = 3.0, math.tan(math.radians(WALL['tilt']))
    o = q.prism([(edge, -.4, z), (edge + lean * 7, 7, z - 7 * th), (-90, 7, z - 7 * th), (-90, -.4, z)], (0, 0, -.05), 'greyDark', 0, name) or q.objs[-1]
    o.visible_camera = o.visible_glossy = o.visible_diffuse = False
    bpy.data.collections['wallfill'].objects.link(o)


def lights(spec, name):
    """灯的颜色、强弱和方位照 stage.light()；街灯和车灯的瓦数不随场面变大（它们离被照的东西还是那么远）。"""
    c = LIGHT[name]
    ctr, r = K.P((spec['center'][0], 0, -spec['center'][1])), spec['r']
    dirn = lambda a, e: Vector((math.sin(-math.radians(a)) * math.cos(math.radians(e)), -math.cos(-math.radians(a)) * math.cos(math.radians(e)), math.sin(math.radians(e))))
    col, power, el, a, soft = c['sun']
    lamp('SUN', 'sun', col, power, ctr + dirn(a, el) * 40, ctr, soft)
    k = (r / 4) ** 2
    col, w, s = c['fill']
    lamp('AREA', 'fill', col, w * k * 6, ctr + dirn(50, 32) * r * 3.2, ctr, s * r / 4)
    col, w, s = c['rim']
    lamp('AREA', 'rim', col, w * k * 4, ctr + dirn(150, 38) * r * 3, ctr, s * r / 4)
    tint = {'street': c['street'][0], 'head': '#ffe2b0', 'moon': c['rim'][0]}
    for sx, h, d, tx, ty, td, watts, cone, kind in spec['lamps']:
        lamp('SPOT', kind, tint[kind], watts, K.P((sx, h, -d)), K.P((tx, ty, -td)), cone, .12).visible_camera = False
    for tag, q in units.items():
        for p, d in q.anchors.get('headlights', []):
            lamp('SPOT', 'headlight', '#ffe2b0', spec.get('heads', {}).get(tag, spec.get('head', 1300)), q.root.matrix_world @ K.P(p), q.root.matrix_world @ K.P(Vector(p) + Vector(d)), 46)
        for n, m in q.mats.items():
            if n in K.GLOW:
                next(b for b in m.node_tree.nodes if b.type == 'BSDF_PRINCIPLED').inputs['Emission Strength'].default_value = K.GLOW[n] * c['glow']
    S.view_settings.exposure = c['expo']
    world(name)


def box(objs, cam):
    """在画面里占的框：[左, 上, 右, 下]，0 到 1。"""
    p = [world_to_camera_view(S, cam, v) for v in corners(objs)]
    return [round(v, 3) for v in (min(q.x for q in p), 1 - max(q.y for q in p), max(q.x for q in p), 1 - min(q.y for q in p))]


setup()
stage = bpy.data.collections.new('stage')
S.collection.children.link(stage)
kit = K.Kit(job['bridge'])
who, lay, name = job['who'], job['layout'], job.get('light', 'night')
L = deep(deep(json.loads(json.dumps(LAYOUT[lay])), TWEAK.get(who, {}).get(lay, {})), job.get('over', {}))
units, parts = {}, {}
t0 = time.time()
if len(L['units'].get('owl', [])) > 3:
    os.environ['OWL_FLY'] = '1'
for tag, spec in L['units'].items():
    unit(tag, FAMILY[who][tag], spec)
squad(FAMILY[who]['squad'], L['squad'])
C = L['cam']
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
stage.objects.link(cam)
cam.data.lens, cam.data.clip_end, (cam.data.shift_x, cam.data.shift_y) = C['lens'], 900, C.get('shift', (0, 0))
cam.location = K.P((0, C['h'], 0))
aim(cam, K.P((0, C['h'] - math.tan(math.radians(C['pitch'])) * 100, -100)))
S.camera = cam
floor(True, cam, None, 0, name, L['set'])
if L['set'].get('flag'):
    flag(*L['set']['flag'])
lights(L['light'], name)
bloom()
PX, PY = job.get('size', [1600, 900])
S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage = PX, PY, 100
log = {'who': who, 'layout': lay, 'build_s': round(time.time() - t0, 1), 'boxes': {n: box(o, cam) for n, o in parts.items()},
       'long': {n: [round(max(p[i] for p in pts) - min(p[i] for p in pts), 2) for i in (0, 1, 2)] for n, pts in ((n, corners(o)) for n, o in parts.items() if n in L['units'])}}
if not job.get('dry'):
    a, s = shoot(PX, PY, False)
    save(a, job['out'] + '.webp', 92)
    log.update(s=round(s, 1), kb=round(os.path.getsize(job['out'] + '.webp') / 1024))
json.dump(log, open(job['log'], 'w', encoding='utf-8'))
print('DONE')
