# 第九日 · 灯光台：统一的光、镜头、输出。由 tools/blender.mjs 以「blender -b -P stage.py -- 任务.json」启动。
#
# 光只有两种：dusk 黄昏（乌云压城，一侧低角度的琥珀光）、night 断电的夜（近黑的青蓝，一盏琥珀街灯，车灯）。ART.md 第 11 节。
# 所有主页模型用同一套光和镜头角度，摆在一起才像一家。要改光改这里的 LIGHT，不在模型文件里另打灯。
# 输出两种：透明（只有模型和它落在地上的影子）、带背景（路面、装甲墙、云）。
# 模型文件（同目录 <名字>.py）要有 build(k)；可选 META = {'scale': 整体缩放, 'like': 低面数素材编号, 'view': {...}, 'fine': {精细版比例参数，见 kit.FINE}, 'rest': {部件名: 静止时转到的角度}}。
# C-174（ART-280 到 282）：镜头 70 到 85 毫米，主炮和镜头方向至少差 35 度（az 不小于 40）；影子硬边；视图变换 Standard。
# 黄昏的带背景图：太阳从画面右侧低角度擦过来；墙是米白、后倾 13.5 度、有压顶和栏杆；画面外右侧一座塔的硬边影子把墙切成亮暗两块，地面近处吃到同一道暖光。
# C-185（ART-440、442）：布景整体绕车后面墙脚上的一点转开 WALL['turn'] 度（右边往远处退），镜头不再正对墙：横线有了透视，竖缝是斜的；墙在画面左侧断开，露出下宽上窄的梯形断面；
# 压顶顺着墙面的坡收上去，不外挑；太阳角 0.5 度收到 0.1 度，塔影是硬边。车相对镜头和太阳都没动，所以车上的光不变。
# 墙转向太阳以后吃的光是原来的 1.8 倍，固有色换成表里暗一档的米白（wallSun = armorPaleN），受光面的亮度和转之前一样，墙仍比车顶暗。
# 天不露暖缝（暖缝贴着地平线，被墙挡住），只有硬边的大块乌云；天光降了四成饱和度，深灰在暖光里是偏暖的深灰。
import importlib
import json
import math
import os
import sys
import time

import bpy
import numpy as np
from mathutils import Matrix, Vector

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import kit as K                                                                             # noqa: E402

VIEW = {'az': 44, 'el': 13, 'lens': 80, 'margin': 1.1, 'lift': 0}                          # 镜头：车头偏左多少度（主炮和镜头方向的夹角不小于它）、俯角、焦距、留边、画面往上抬多少
SCENE = {'el': 8, 'lens': 75, 'margin': 1.7, 'lift': .11}                                  # 带背景时压低镜头；仍是长焦
WALL = {'tilt': 13.5, 'h': 4.8, 'far': 16, 'shade': -1, 'turn': 24, 'end': -9.5, 'deep': 3.0, 'lean': 36}      # 布景的墙：后倾几度、垂直高、离车多远、塔影的边在墙脚的哪里（画面右为正，米）；turn 墙相对镜头转开几度（20 到 30，ART-440）、end 墙在左边哪里断开露出断面、deep 墙顶多厚、lean 塔影的边在墙面上斜几度
LIGHT = {
    'dusk': {'sun': ('#ffd8ba', 4.5, 26, -74, .1), 'fill': ('#9194a8', 50, 9), 'rim': ('#afb6ca', 110, 4), 'sky': .85, 'seen': .62, 'sat': .6, 'glow': .5, 'expo': .55, 'head': 60, 'wall': ('#f5f1ff', .30)},
    'night': {'sun': ('#9fc0dc', .4, 42, -120, 1.0), 'fill': ('#3b5d80', 80, 9), 'rim': ('#7fa3c6', 380, 4), 'sky': .8, 'seen': 1.0, 'sat': 1, 'glow': 1.3, 'expo': .35, 'street': ('#ffcf9a', 760), 'head': 1000, 'wall': ('#9ecbff', .56)},
}                                                                                           # sun：色, 强度, 高度角, 方位角（相对镜头，负 = 右）, 软硬（度，越小影子边越硬）；fill、rim：色, 瓦, 边长；wall：只照墙的补光（C-202，ART-650；太阳灯，正对墙面，灯光链接到墙板、墙身、压顶、隔离墩）色, 强度；sky 天光照在东西上的强度，seen 镜头直接看到的天有多亮，sat 天光的饱和度。夜的补光比 v3 低：v3 的 Khronos PBR Neutral 自带暗部收黑，换成 Standard 后靠压补光把明暗对回原样
job = json.load(open(sys.argv[sys.argv.index('--') + 1], encoding='utf-8'))
S = bpy.context.scene


def aim(o, at):
    o.rotation_euler = (Vector(at) - o.location).to_track_quat('-Z', 'Y').to_euler()


def lamp(kind, name, col, power, loc, at, size=1.0, blend=.6):
    d = bpy.data.lights.new(name, kind)
    d.color, d.energy = K.linear(col)[:3], power
    if kind == 'AREA':
        d.size = size
    elif kind == 'SUN':
        d.angle = math.radians(size)
    elif kind == 'SPOT':
        d.spot_size, d.spot_blend, d.shadow_soft_size = math.radians(size), blend, .02             # 影子硬边；blend 小 = 光圈的边也硬
    o = bpy.data.objects.new(name, d)
    o.location = loc
    stage.objects.link(o)
    aim(o, at)
    return o


def setup():
    """显卡、采样、颜色。临时目录由 blender.mjs 指到 E 盘。"""
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o)
    p = bpy.context.preferences.addons['cycles'].preferences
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
    c.device, c.samples, c.adaptive_threshold, c.use_denoising, c.denoiser, c.denoising_use_gpu = 'GPU', job.get('samples', 256), .012, True, 'OPENIMAGEDENOISE', True
    c.max_bounces, c.diffuse_bounces, c.glossy_bounces, c.sample_clamp_indirect, c.time_limit = 6, 3, 3, 6, 100
    S.render.use_persistent_data = True
    S.view_settings.view_transform, S.view_settings.look = 'Standard', 'None'               # 不用 AgX、Filmic：颜色要对得上表（kit.py 坑 7）
    S.render.image_settings.file_format, S.render.image_settings.color_mode, S.render.image_settings.color_depth = 'PNG', 'RGBA', '16'


def bounds():
    """所有零件在世界里的点（倒角前的就够准）。"""
    bpy.context.view_layer.update()
    return np.concatenate([np.array([(o.matrix_world @ v.co)[:] for v in o.data.vertices]) for o in kit.objs if len(o.data.vertices)])


def camera(view, aspect, pts=None):
    """按角度摆镜头，自动退到刚好装下模型（或给定的一堆点）。"""
    v = {**VIEW, **view}
    az, el = math.radians(v['az']), math.radians(v['el'])
    d = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)))    # 从模型指向镜头；车头朝 -Y
    cam = bpy.data.objects.get('cam')
    if not cam:
        cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
        stage.objects.link(cam)
    cam.data.lens, cam.data.clip_end, cam.data.shift_y = v['lens'], 500, v['lift']
    q = d.to_track_quat('Z', 'Y')
    R = np.array(q.to_matrix())
    pts = (bounds() if pts is None else pts) @ R                                                                      # 镜头坐标：x 右 y 上 z 朝镜头
    tx = 18 / v['lens'] / v['margin']
    ty = tx / aspect
    lo, hi = pts.min(0), pts.max(0)
    c = (lo + hi) / 2
    for _ in range(12):
        x, y, z = (pts - c).T
        D = max((np.abs(x) / tx + z).max(), (np.abs(y) / ty + z).max())
        sx, sy = x / (D - z), y / (D - z)
        c = c + np.array([(sx.max() + sx.min()) / 2 * D, (sy.max() + sy.min()) / 2 * D, 0]) * .9
    cam.location = Vector(R @ (c + np.array([0, 0, D])))
    cam.rotation_euler = q.to_euler()
    S.camera = cam
    return cam, Vector(R @ c), az


def world(name):
    """天：黄昏是硬边的大块乌云压满（ART 第 11 节）。暖缝只有一处，贴着地平线，在太阳那一侧，只照东西和进反光，镜头里被墙挡住，所以天上没有暖冷的交界线。夜里近黑。"""
    w = bpy.data.worlds.new(name)
    if not w.node_tree:
        w.use_nodes = True
    S.world = w
    nt = w.node_tree
    N, L = nt.nodes.new, nt.links.new
    bg = next(n for n in nt.nodes if n.type == 'BACKGROUND')
    tc, mp, no, cr = N('ShaderNodeTexCoord'), N('ShaderNodeMapping'), N('ShaderNodeTexNoise'), N('ShaderNodeValToRGB')
    mp.inputs['Scale'].default_value = (1.3, 1.3, 6.5)                                      # 压扁：一层层横着的云
    no.inputs['Scale'].default_value, no.inputs['Detail'].default_value, no.inputs['Roughness'].default_value = 1.7, 4, .5
    L(tc.outputs['Generated'], mp.inputs[0])
    L(mp.outputs[0], no.inputs['Vector'])
    L(no.outputs[0], cr.inputs[0])
    e = cr.color_ramp.elements
    if name == 'dusk':                                                                      # 三档平涂，交界是硬边：ART 4.2 乌云 #263548 居中
        cr.color_ramp.interpolation = 'CONSTANT'
        e[0].position, e[0].color, e[1].position, e[1].color = 0, K.linear('#1c2836'), .47, K.linear('#263548')
        t = e.new(.6)
        t.color = K.linear('#34465c')
    else:
        e[0].position, e[0].color, e[1].position, e[1].color = .42, K.linear('#04080c'), .6, K.linear('#0a141d')
    seen = cr.outputs[0]
    lit = seen
    if name == 'dusk':
        hs = N('ShaderNodeHueSaturation')                                                   # 照东西的天光降饱和度（ART-282），镜头直接看到的云不变
        hs.inputs['Saturation'].default_value = LIGHT[name]['sat']
        L(seen, hs.inputs['Color'])
        # 暖缝：太阳那一侧、贴地平线的一条，用云的噪点打碎边，没有直线
        d, sp, r, r3, m, q = N('ShaderNodeVectorMath'), N('ShaderNodeSeparateXYZ'), N('ShaderNodeMapRange'), N('ShaderNodeMapRange'), N('ShaderNodeMix'), N('ShaderNodeMath')
        d.operation, d.inputs[1].default_value, m.data_type, q.operation = 'DOT_PRODUCT', tuple(gap), 'RGBA', 'MULTIPLY'
        L(tc.outputs['Generated'], d.inputs[0])
        r.inputs['From Min'].default_value, r.inputs['From Max'].default_value, r.interpolation_type = .55, .95, 'SMOOTHSTEP'
        L(d.outputs['Value'], r.inputs['Value'])
        L(tc.outputs['Generated'], sp.inputs[0])
        r3.inputs['From Min'].default_value, r3.inputs['From Max'].default_value = .2, .03    # 只在地平线上面很低的一条
        L(sp.outputs['Z'], r3.inputs['Value'])
        L(r.outputs[0], q.inputs[0])
        L(r3.outputs[0], q.inputs[1])
        q2, r2 = N('ShaderNodeMath'), N('ShaderNodeMapRange')
        q2.operation = 'MULTIPLY'
        r2.inputs['From Min'].default_value, r2.inputs['From Max'].default_value = .62, .5
        L(no.outputs[0], r2.inputs['Value'])
        L(q.outputs[0], q2.inputs[0])
        L(r2.outputs[0], q2.inputs[1])
        L(q2.outputs[0], m.inputs[0])
        L(hs.outputs[0], m.inputs[6])
        m.inputs[7].default_value = K.linear('#e9a777')
        lit = m.outputs[2]
    lp, pick, sw = N('ShaderNodeLightPath'), N('ShaderNodeMix'), N('ShaderNodeMapRange')
    pick.data_type = 'RGBA'
    L(lp.outputs['Is Camera Ray'], pick.inputs[0])
    L(lit, pick.inputs[6])
    L(seen, pick.inputs[7])
    L(pick.outputs[2], bg.inputs['Color'])
    sw.inputs['To Min'].default_value, sw.inputs['To Max'].default_value = LIGHT[name]['sky'], LIGHT[name]['seen']
    L(lp.outputs['Is Camera Ray'], sw.inputs['Value'])
    L(sw.outputs[0], bg.inputs['Strength'])


def light(name, cam, center, az):
    """灯跟着镜头的方位走：换一个角度拍，受光面仍在右边（看得见的长侧面）。"""
    global gap, skyward
    c, r = LIGHT[name], max(np.ptp(bounds(), axis=0)) / 2
    for o in [o for o in stage.objects if o.type == 'LIGHT']:
        bpy.data.objects.remove(o)
    dirn = lambda a, e: Vector((math.sin(az - math.radians(a)) * math.cos(math.radians(e)), -math.cos(az - math.radians(a)) * math.cos(math.radians(e)), math.sin(math.radians(e))))
    gap = dirn(c['sun'][3], 3).normalized()                                                 # 云缝和暖光在同一侧，贴着地平线
    skyward = dirn(c['sun'][3], c['sun'][2]).normalized()                                   # 指向太阳：布景里算塔影用
    col, power, el, a, soft = c['sun']
    lamp('SUN', 'sun', col, power, center + dirn(a, el) * 40, center, soft)
    k = (r / 4) ** 2
    col, w, s = c['fill']
    lamp('AREA', 'fill', col, w * k * 6, center + dirn(50, 32) * r * 3.2, center, s * r / 4)
    col, w, s = c['rim']
    lamp('AREA', 'rim', col, w * k * 4, center + dirn(150, 38) * r * 3, center, s * r / 4)
    if 'street' in c:
        col, w = c['street']
        lamp('SPOT', 'street', col, w * k * 4, center + dirn(-62, 0) * r * 1.25 + Vector((0, 0, r * 2.1)), center, 75, .12)      # 街灯照在墙上的光带是硬边（ART-281）
    for p, d in kit.anchors.get('headlights', []):                                          # 车灯照地
        a, b = (kit.root.matrix_world @ K.P(p)), (kit.root.matrix_world @ K.P(Vector(p) + Vector(d)))
        lamp('SPOT', 'headlight', '#ffe2b0', c['head'] * k, a, b, 46)
    for m in kit.mats.values():
        if m.name in K.GLOW:
            next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Emission Strength'].default_value = K.GLOW[m.name] * c['glow']
    S.view_settings.exposure = c['expo']
    world(name)


def gate(q, g, name, H, th, z0, z1, back):
    """闸口（ART.md 第 5 节的编号闸门）：两个比墙高一截的深灰闸墩、一道横梁。给了 no：中间是陷进墙里的深色闸板，刷巨大编号，上方一排琥珀灯，底边一道橙黑警示条。返回要吃墙面补光的零件。"""
    n, (g0, g1), w, top = len(q.objs), g['span'], 2.2, H + 2.1
    street = LIGHT[name].get('street', ('#ffcf9a',))[0]
    for x in (g0 - w, g1):
        q.prism([(x, 0, z0 + .9), (x, top, z0 + .9 - top * th), (x, top, z1 - WALL['deep'] - .4), (x, 0, back - .5)], (w, 0, 0), 'greyDark', .05, 'pier')
        q.box((x + w / 2, top - .9, z0 + .9 - (top - .9) * th + .1), (.7, .32, .2), 'amber', .02)
    if not g.get('no'):
        q.box(((g0 + g1) / 2, H + 1.2, z1 - WALL['deep'] / 2 - .2), (g1 - g0, 1.5, WALL['deep'] + .6), 'greyDark', .05, name='lintel')
        lit = q.objs[n:]
        M = kit_world(q)
        o = lamp('POINT', 'gateglow', street, g.get('glow', 2600), M @ K.P(((g0 + g1) / 2, 3.4, back - 2.5)), M @ K.P((0, 0, 0)))
        o.data.shadow_soft_size = .05
        return lit
    at = lambda y, out: z0 - y * th + out                                                    # 和墙面平行的面，out 往外几米
    mid, door = (g0 + g1) / 2, top - 1.5
    q.prism([(g0, door, at(door, .55)), (g0, top - .1, at(top - .1, .55)), (g0, top - .1, z1 - 3), (g0, door, z1 - 3)], (g1 - g0, 0, 0), 'greyDark', .05, 'lintel')
    for i in range(5):                                                                       # 一排琥珀灯，嵌在横梁正面
        q.box((g0 + (g1 - g0) * (i + .5) / 5, door + .7, at(door + .7, .58)), (.8, .26, .16), 'amber', .02)
    ps = q.plate([(g0, 0, at(0, -.7)), (g1, 0, at(0, -.7)), (g1, door, at(door, -.7)), (g0, door, at(door, -.7))], (0, 0, -.6), 'greyDark', .04, [((g0, y, at(y, -.7)), (g1, y, at(y, -.7))) for y in (.95, door - .5)], .07, 'pitch', .25)
    up = (0, 1, -th)
    q.number(ps, g['no'], (mid, (door + .45) / 2, at((door + .45) / 2, -.7)), (1, 0, 0), up, g.get('size', 3.2), 'mark')
    low = [p for p in ps if max(v.y for v in p.pts) < 1]
    k = int((g1 - g0) / 1.1) + 2
    q.stripes(low, (g0 - .6, 0, at(0, -.7)), (1, 0, 0), up, 1.1, .55, .55, k, .6, 'orangeSun')
    lit = q.objs[n:]
    M = kit_world(q)
    lamp('SPOT', 'gatewash', street, g.get('wash', 900), M @ K.P((mid, top + .6, at(top, 5))), M @ K.P((mid, 2.2, at(2.2, -.7))), 95, .3)
    return lit


def kit_world(q):
    bpy.context.view_layer.update()
    return q.root.matrix_world.copy()


def floor(bg, cam, center, az, name='dusk', plan=None):
    """plan（C-293，全家福这类大场面用；不给就是展示台原来的样子）：at (右, 远) 墙脚原点、turn 墙转开几度、runs 每段墙沿墙从哪到哪（米）、stripes 橙条左脚的位置、lines 白线离墙几米、
    gate {'span': [左, 右], 'no': 编号, 'wash': 照闸面的瓦数, 'glow': 门洞里的瓦数}（有 no = 关着的编号闸门，没有 = 敞开的门洞）。墙的倾角、厚薄、颜色、压顶、栏杆、补光都和展示台是同一份。
    透明：一块只接影子的地。带背景：路面、白线，后面一段后倾的装甲墙（压顶、栏杆），相对镜头转开 WALL['turn'] 度，左端露出梯形断面；黄昏时画面外右侧有一座塔，硬边的影子斜切过墙和远处的地面。"""
    for o in [o for o in bpy.data.objects if o.get('floor')]:
        bpy.data.objects.remove(o)
    before = set(bpy.data.objects)
    me = bpy.data.meshes.new('ground')
    s = 500 if plan else 200
    me.from_pydata([(-s, -s, 0), (s, -s, 0), (s, s, 0), (-s, s, 0)], [], [(0, 1, 2, 3)])
    g = bpy.data.objects.new('ground', me)
    stage.objects.link(g)
    if bg:
        me.materials.append(kit.mat('road'))
        q = K.Kit.__new__(K.Kit)                                                           # 借零件库搭布景，不混进模型
        q.__dict__.update(kit.__dict__)
        q.parts, q.objs, q.col = {}, [], stage
        q.fine = {**kit.fine, 'bevel': 1}                                                  # 布景的倒角照写的宽度，不按车的精细参数收
        q.root = bpy.data.objects.new('set', None)
        stage.objects.link(q.root)
        turn = math.radians(WALL['turn'])
        piv = Vector((0, WALL['far'], 0))                                                  # 车正后方墙脚上的一点：布景绕它转，墙上的东西在画面里的左右位置不变
        q.root.rotation_euler = (0, 0, az + turn)
        q.root.location = Matrix.Rotation(az, 3, 'Z') @ piv - Matrix.Rotation(az + turn, 3, 'Z') @ piv
        if plan:
            q.root.location, q.root.rotation_euler = K.P((plan['at'][0], 0, -plan['at'][1])), (0, 0, math.radians(plan['turn']))
        q.part('wall')
        # 布景坐标：x 沿墙往右，y 上，z 垂直墙面朝外
        L, H, th, E, deep = 90, WALL['h'], math.tan(math.radians(WALL['tilt'])), WALL['end'], WALL['deep']
        z0 = 0.0 if plan else -WALL['far']
        z1 = z0 - H * th                                                                   # 墙顶比墙脚靠后：后倾
        wm = 'wallSun'                                                                     # 墙只用这一种固有色（ART-650）；背光和夜里不够亮的，靠下面那盏只照墙的补光
        lit = []                                                                           # 只照墙的补光照这些：墙板和橙条、墙身、压顶、隔离墩、闸墩
        back = z1 - deep - H * th
        for x0, x1 in plan['runs'] if plan else [(E, L)]:
            n0 = len(q.objs)
            cuts = [((x, 0, z0), (x, H, z1)) for x in range(-180, 181, 6) if x0 + 1 < x <= x1] + [((-L, H * t, z0 - H * t * th), (L, H * t, z0 - H * t * th)) for t in (.5,)]
            ps = q.plate([(x0, 0, z0), (x1, 0, z0), (x1, H, z1), (x0, H, z1)], (0, -.4, -1.6), wm, .03, cuts, .07, 'greyDark', .25)
            for x in [v for v in plan.get('stripes', []) if x0 <= v < x1 - 4] if plan else [E - 1.1]:
                q.stripes(ps, (x, 0, z0), (1, 0, 0), (0, H, z1 - z0), 8.2, 1.5, .9, 2, .5, 'orangeSun')
            # 墙身是实心的梯形：前后两面都往里收，下宽上窄；左端一道略大一圈的端框，断面朝着镜头这一侧
            q.prism([(x0, 0, z0 - .3), (x0, H + .04, z1 - .3), (x0, H + .04, z1 - deep), (x0, 0, back)], (x1 - x0, 0, 0), wm, .03, 'body')
            lit += q.objs[n0:]
            if not plan:
                q.prism([(E - .5, 0, z0 + .14), (E - .5, H + .69, z1 - .69 * th + .14), (E - .5, H + .69, z1 - deep - .1), (E - .5, 0, back - .24)], (.5, 0, 0), 'greyDark', .03, 'jamb')      # 端框用深灰：断面的梯形在暗天和亮墙之间都读得出，墙的左端也不会比车旁更亮
            # 压顶：顺着墙面的坡接上去，和墙面齐平不外挑（ART-440），中间留一道 4 厘米的暗缝；上面是走道和栏杆
            q.prism([(x0, H + .05, z1 - .05 * th), (x0, H + .69, z1 - .69 * th), (x0, H + .69, z1 - deep), (x0, H + .05, z1 - deep)], (x1 - x0, 0, 0), wm, .03, 'cap')
            lit.append(q.objs[-1])
            for x in range(int(x0) + 1, int(x1) if plan else 46, 3):
                q.pipe([(x, H + .69, z1 - .5), (x, H + 1.79, z1 - .5)], .045, 'gun', 0, 8, 'post')
            for y in (1.25, 1.77):
                q.pipe([(x0 + .2, H + y, z1 - .5), (x1 if not plan else x1 - .2, H + y, z1 - .5)], .04, 'gun', 0, 8, 'rail')
        if plan and plan.get('gate'):
            lit += gate(q, plan['gate'], name, H, th, z0, z1, back)
        n1 = len(q.objs)
        for x in [] if plan else range(2, 34, 7):                                                          # 隔离墩只放在塔影里：受光的墩会比车还亮，抢主角
            q.box((x, .55, z0 + 1.6), (2.4, 1.1, .9), wm, .06)
            q.wedge([(x + i * 1.25, y, z0 + 1.6 + j * d) for i in (-1, 1) for j in (-1, 1) for y, d in ((0, .75), (.35, .7), (.5, .45))], wm, .03)
        lit += q.objs[n1:]
        q.part('road')
        flat = [K.Panel([Vector(p) for p in ((-70, 0, 40), (70, 0, 40), (70, 0, z0 + 3), (-70, 0, z0 + 3))], Vector((0, 1, 0)))]
        if plan:
            flat = [K.Panel([Vector(p) for p in ((-200, 0, 150), (200, 0, 150), (200, 0, 1), (-200, 0, 1))], Vector((0, 1, 0)))]
        for x, z in [(x, z) for z in plan.get('lines', []) for x in range(-96, 97, 16)] if plan else [(x, -6.4) for x in (-60, -44, -28, -12, 4, 20, 36)]:
            q.band(flat, (x, 0, z), (1, 0, 0), (0, 0, -1), 8, .34, 'line')
        if name == 'dusk' and not plan:
            # 画面外的塔：它的硬边影子从墙脚的 WALL['shade'] 处切上去，右边是暗的。塔本身镜头看不见。
            # 影子的边在墙面上斜 WALL['lean'] 度：墙后倾只给十几度，剩下的靠塔朝墙这一侧的边本身是斜的（a = 每升一米往左多少，由 lean 算出来）。
            sun = Matrix.Rotation(-(az + turn), 3, 'Z') @ skyward                          # 指向太阳的方向，换到布景坐标（x 右、y 上、z 朝外）
            sx, sy, sz = sun.x, sun.z, -sun.y
            a = (th * sx / sz - math.tan(math.radians(WALL['lean']))) / (1 + sy * th / sz)
            s0 = 22 / math.hypot(sx, sz)                                                   # 塔离墙脚 22 米（沿光的水平方向）
            tx, tz, top = WALL['shade'] - a * s0 * sy + s0 * sx, z0 + s0 * sz, 46
            q.part('tower')
            o = q.wedge([(x, y, z) for y, x in ((0, tx), (top, tx + a * top)) for z in (tz, tz - 30)] + [(tx + 60, y, z) for y in (0, top) for z in (tz, tz - 30)], 'greyDark', 0, 'tower')
            o.visible_camera = False
        # C-202（ART-650）：一盏只照墙的补光（灯光链接：只照 lit 里的东西，也只有它们挡它），正对墙面，黄昏和夜各一个强度（LIGHT[…]['wall']）。不照车，不照路面。
        # 背光的墙和夜里车后的墙回到 v5 的亮度（转开以前墙是正对镜头的），受光面只多一点。
        col, power = LIGHT[name]['wall']
        bpy.context.view_layer.update()
        M = q.root.matrix_world
        nrm = (M.to_3x3() @ K.P((0, th, 1))).normalized()
        mid = M @ K.P((0, H / 2, z0))
        f = lamp('SUN', 'wallfill', col, power, mid + nrm * 60, mid, 20)
        for c in [c for c in bpy.data.collections if c.name.startswith('wallfill')]:
            bpy.data.collections.remove(c)
        grp = bpy.data.collections.new('wallfill')
        for o in lit:
            grp.objects.link(o)
        f.light_linking.receiver_collection, f.light_linking.blocker_collection = grp, grp
    else:
        g.is_shadow_catcher = True
    for o in set(bpy.data.objects) - before:
        o['floor'] = 1


def bloom():
    """只有灯（亮度远高于 1 的）带一圈光晕，漆和墙不发光。透明图里光晕只留在车身上，出了轮廓就没了。"""
    g = bpy.data.node_groups.new('bloom', 'CompositorNodeTree')
    g.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
    r, e, o = g.nodes.new('CompositorNodeRLayers'), g.nodes.new('CompositorNodeGlare'), g.nodes.new('NodeGroupOutput')
    e.inputs['Type'].default_value, e.inputs['Threshold'].default_value, e.inputs['Strength'].default_value, e.inputs['Size'].default_value = 'Bloom', 4.0, .5, .45
    g.links.new(r.outputs['Image'], e.inputs['Image'])
    g.links.new(e.outputs[0], o.inputs[0])
    S.compositing_node_group = g


def pixels(png):
    im = bpy.data.images.load(png)
    im.colorspace_settings.name = 'Non-Color'
    w, h = im.size
    a = np.empty(w * h * 4, np.float32)
    im.pixels.foreach_get(a)
    bpy.data.images.remove(im)
    return a.reshape(h, w, 4)


def save(a, path, quality=88):
    h, w = a.shape[:2]
    im = bpy.data.images.new('out', w, h, alpha=True)
    im.colorspace_settings.name = 'sRGB'
    im.pixels.foreach_set(np.clip(a, 0, 1).astype(np.float32).ravel())
    im.file_format, im.filepath_raw = 'WEBP', path
    im.save(filepath=path, quality=quality)
    bpy.data.images.remove(im)


def shrink(a, n):
    """整数倍缩小，按透明度加权，边缘不发黑。"""
    h, w = (a.shape[0] // n) * n, (a.shape[1] // n) * n
    b = a[:h, :w].copy()
    b[..., :3] *= b[..., 3:]
    b = b.reshape(h // n, n, w // n, n, 4).mean((1, 3))
    b[..., :3] /= np.maximum(b[..., 3:], 1e-5)
    return b


def shoot(w, h, clear):
    S.render.resolution_x, S.render.resolution_y, S.render.resolution_percentage, S.render.film_transparent = w, h, 100, clear
    S.render.filepath = os.path.join(job['tmp'], f'shot-{os.getpid()}.png')
    t = time.time()
    bpy.ops.render.render(write_still=True)
    a = pixels(S.render.filepath)
    os.remove(S.render.filepath)
    return a, time.time() - t


def tris():
    dg = bpy.context.evaluated_depsgraph_get()
    n = 0
    for o in kit.objs:
        me = o.evaluated_get(dg).to_mesh()
        me.calc_loop_triangles()
        n += len(me.loop_triangles)
    return n


def blend(path):
    if path:
        bpy.ops.wm.save_as_mainfile(filepath=path, copy=True, compress=True)


def outline(meta):
    """和游戏里的低面数模型比轮廓：四个角度，各渲一张剪影，算重合率。红 = 只有低面数有，青 = 只有精细版有。"""
    low = job['bridge']['low']
    me = bpy.data.meshes.new('low')
    v = np.array(low['p']).reshape(-1, 3)
    f = np.array(low['i']).reshape(-1, 3) if low.get('i') else np.arange(len(v)).reshape(-1, 3)
    me.from_pydata([K.P(p) for p in v], [], f.tolist())
    lo = bpy.data.objects.new('low', me)
    kit.col.objects.link(lo)
    S.cycles.samples, S.cycles.use_denoising = 4, False
    S.world = bpy.data.worlds.new('none')
    strips, res = [], {}
    for name, az, el in (('front', 0, 0), ('side', 90, 0), ('top', 0, 89.9), ('hero', VIEW['az'], VIEW['el'])):
        camera({'az': az, 'el': el, 'lens': 200, 'margin': 1.25}, 1.5)
        m = []
        for who in ('low', 'high'):
            lo.hide_render = who != 'low'
            for o in kit.objs:
                o.hide_render = who == 'low'
            m.append(shoot(720, 480, True)[0][..., 3] > .5)
        res[name] = round(float((m[0] & m[1]).sum() / (m[0] | m[1]).sum()), 3)
        a = np.ones((480, 720, 4), np.float32) * np.array([.09, .1, .12, 1], np.float32)
        a[m[0] & m[1]] = (.75, .73, .68, 1)
        a[m[0] & ~m[1]] = (.85, .2, .15, 1)
        a[~m[0] & m[1]] = (.2, .7, .75, 1)
        strips.append(a)
    save(np.concatenate([np.concatenate(strips[2:], 1), np.concatenate(strips[:2], 1)], 0), job['out'] + '-outline.webp')
    return res


setup()
glb = job['mode'] == 'glb'
mod = importlib.import_module(job['name'])
meta = getattr(mod, 'META', {})
kit = K.Kit(job['bridge'], flat=glb, seg=1, fine=meta.get('fine'))
stage = bpy.data.collections.new('stage')
S.collection.children.link(stage)
t0 = time.time()
mod.build(kit)
kit.root.scale = (meta.get('scale', 1),) * 3
for part, rot in meta.get('rest', {}).items():                                              # 静止时的姿势：部件名 → 转角（弧度，游戏坐标的 x、y、z 轴）。比轮廓时不摆：低面数模型是放平了烘的
    if job['mode'] != 'check':
        kit.parts[part][0].rotation_euler = (rot[0], -rot[2], rot[1])
bpy.context.view_layer.update()
log = {'mode': job['mode'], 'build_s': round(time.time() - t0, 1), 'tris': tris(), 'shots': []}
W, H = job.get('size', [2400, 1350])
view = {**VIEW, **meta.get('view', {}), **job.get('view', {})}

if glb:
    kit.merge()
    bpy.ops.object.select_all(action='DESELECT')
    for o in kit.col.objects:
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=job['out'] + '.glb', export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_texcoords=False, export_animations=False, export_skins=False,
                              export_morph=False, export_extras=False, export_meshopt_compression_enable=True, export_meshopt_extension='EXT_meshopt_compression')
    blend(job.get('blend'))
elif job['mode'] == 'check':
    log['overlap'] = outline(meta)
elif job['mode'] == 'turn':
    # 转的是模型，光和镜头不动。镜头按转一圈扫过的所有点来取景，每一格都装得下
    spin, p = kit.root.rotation_euler, bounds()
    turns = [(math.cos(i / 24 * math.tau), math.sin(i / 24 * math.tau)) for i in range(24)]
    cam, mid, az = camera(view, W / H, np.concatenate([np.stack([p[:, 0] * c - p[:, 1] * q, p[:, 0] * q + p[:, 1] * c, p[:, 2]], 1) for c, q in turns]))
    light(job['lights'][0], cam, mid, az)
    floor(False, cam, mid, az)
    for i in job['frames']:
        spin.z = i / 24 * math.tau
        a, s = shoot(W, H, True)
        save(a, f"{job['out']}-turn/{i:02d}.webp", 84)
        log['shots'].append({'file': f'{i:02d}.webp', 's': round(s, 1)})
    spin.z = 0
else:
    bloom()
    for name in job['lights']:
        for bg in job['bg']:
            cam, center, az = camera({**view, **(SCENE if bg else {}), **job.get('view', {})}, W / H)
            light(name, cam, center, az)
            floor(bg, cam, center, az, name)
            a, s = shoot(W, H, not bg)
            for n in job.get('shrink', [1, 2, 4]):
                f = f"{job['out']}-{name}{'-bg' if bg else ''}-{W // n}.webp"
                save(a if n == 1 else shrink(a, n), f)
                log['shots'].append({'file': os.path.basename(f), 's': round(s, 1), 'kb': round(os.path.getsize(f) / 1024)})
    blend(job.get('blend'))
json.dump(log, open(job['log'], 'w', encoding='utf-8'))
print('DONE')
