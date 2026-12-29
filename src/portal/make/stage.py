# 第九日 · 灯光台：统一的光、镜头、输出。由 tools/blender.mjs 以「blender -b -P stage.py -- 任务.json」启动。
#
# 光只有两种：dusk 黄昏（乌云压城，一侧低角度的琥珀光）、night 断电的夜（近黑的青蓝，一盏琥珀街灯，车灯）。ART.md 第 11 节。
# 所有主页模型用同一套光和镜头角度，摆在一起才像一家。要改光改这里的 LIGHT，不在模型文件里另打灯。
# 输出两种：透明（只有模型和它落在地上的影子）、带背景（路面、装甲墙、云）。
# 模型文件（同目录 <名字>.py）要有 build(k)；可选 META = {'scale': 整体缩放, 'like': 低面数素材编号, 'view': {...}}。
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

VIEW = {'az': 33, 'el': 14, 'lens': 70, 'margin': 1.1, 'lift': 0}                          # 镜头：车头偏左多少度、俯角、焦距、留边、画面往上抬多少
SCENE = {'el': 7.5, 'lens': 46, 'margin': 1.45, 'lift': .07}                               # 带背景时压低镜头，露出云
LIGHT = {
    'dusk': {'sun': ('#ffcfa2', 4.2, 21, -40, 1.6), 'fill': ('#8f93b4', 330, 9), 'rim': ('#a9b6d6', 520, 4), 'sky': 2.6, 'seen': .62, 'glow': .5, 'expo': .22},
    'night': {'sun': ('#9fc0dc', .5, 42, -120, 3.0), 'fill': ('#48647f', 150, 9), 'rim': ('#7fa3c6', 700, 4), 'sky': 1.6, 'seen': 1.0, 'glow': 1.0, 'expo': .8, 'street': ('#ffcf9a', 760)},
}                                                                                           # sun：色, 强度, 高度角, 方位角（相对镜头，负 = 右）, 软硬；fill、rim：色, 瓦, 边长；sky 天光照在东西上的强度，seen 镜头直接看到的天有多亮
job = json.load(open(sys.argv[sys.argv.index('--') + 1], encoding='utf-8'))
S = bpy.context.scene


def aim(o, at):
    o.rotation_euler = (Vector(at) - o.location).to_track_quat('-Z', 'Y').to_euler()


def lamp(kind, name, col, power, loc, at, size=1.0):
    d = bpy.data.lights.new(name, kind)
    d.color, d.energy = K.linear(col)[:3], power
    if kind == 'AREA':
        d.size = size
    elif kind == 'SUN':
        d.angle = math.radians(size)
    elif kind == 'SPOT':
        d.spot_size, d.spot_blend, d.shadow_soft_size = math.radians(size), .6, .08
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
    S.view_settings.view_transform, S.view_settings.look = 'Khronos PBR Neutral', 'None'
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
    """天：黄昏是大片乌云，只在一侧裂开一道暖光；夜里近黑。云只给镜头和反光看，不挡模型。"""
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
    dark, mid = (('#1b2735', '#33455b') if name == 'dusk' else ('#04080c', '#0a141d'))
    e = cr.color_ramp.elements
    e[0].position, e[0].color, e[1].position, e[1].color = .42, K.linear(dark), .6, K.linear(mid)
    out = cr.outputs[0]
    if name == 'dusk':
        d, r, m, q = N('ShaderNodeVectorMath'), N('ShaderNodeMapRange'), N('ShaderNodeMix'), N('ShaderNodeMath')
        d.operation, d.inputs[1].default_value, m.data_type, q.operation = 'DOT_PRODUCT', tuple(skyward), 'RGBA', 'MULTIPLY'
        L(tc.outputs['Generated'], d.inputs[0])
        r.inputs['From Min'].default_value, r.inputs['From Max'].default_value = .965, .999
        r.interpolation_type = 'SMOOTHSTEP'
        L(d.outputs['Value'], r.inputs['Value'])
        r2 = N('ShaderNodeMapRange')
        r2.inputs['From Min'].default_value, r2.inputs['From Max'].default_value = .57, .45
        L(no.outputs[0], r2.inputs['Value'])
        L(r.outputs[0], q.inputs[0])
        L(r2.outputs[0], q.inputs[1])
        L(q.outputs[0], m.inputs[0])
        L(out, m.inputs[6])
        m.inputs[7].default_value = K.linear('#dca27c')
        out = m.outputs[2]
    L(out, bg.inputs['Color'])
    lp, sw = N('ShaderNodeLightPath'), N('ShaderNodeMapRange')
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
    gap = dirn(c['sun'][3] , 9).normalized()                                                # 云缝和暖光在同一侧
    skyward = Vector((-math.sin(az + .3), math.cos(az + .3), .07)).normalized()               # 画面里能看见的那道暖光：左后方，贴着地平线
    col, power, el, a, soft = c['sun']
    lamp('SUN', 'sun', col, power, center + dirn(a, el) * 40, center, soft)
    k = (r / 4) ** 2
    col, w, s = c['fill']
    lamp('AREA', 'fill', col, w * k * 6, center + dirn(50, 32) * r * 3.2, center, s * r / 4)
    col, w, s = c['rim']
    lamp('AREA', 'rim', col, w * k * 4, center + dirn(150, 38) * r * 3, center, s * r / 4)
    if 'street' in c:
        col, w = c['street']
        lamp('SPOT', 'street', col, w * k * 4, center + dirn(-62, 0) * r * 1.25 + Vector((0, 0, r * 2.1)), center, 75)
    for p, d in kit.anchors.get('headlights', []):                                          # 车灯照地
        a, b = (kit.root.matrix_world @ K.P(p)), (kit.root.matrix_world @ K.P(Vector(p) + Vector(d)))
        lamp('SPOT', 'headlight', '#ffe2b0', 700 * k if name == 'night' else 90 * k, a, b, 46)
    for m in kit.mats.values():
        if m.name in K.GLOW:
            next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Emission Strength'].default_value = K.GLOW[m.name] * c['glow']
    S.view_settings.exposure = c['expo']
    world(name)


def floor(bg, cam, center, az):
    """透明：一块只接影子的地。带背景：路面、白线，后面一段倾斜的装甲墙。"""
    for o in [o for o in bpy.data.objects if o.get('floor')]:
        bpy.data.objects.remove(o)
    before = set(bpy.data.objects)
    me = bpy.data.meshes.new('ground')
    s = 200
    me.from_pydata([(-s, -s, 0), (s, -s, 0), (s, s, 0), (-s, s, 0)], [], [(0, 1, 2, 3)])
    g = bpy.data.objects.new('ground', me)
    stage.objects.link(g)
    if bg:
        me.materials.append(kit.mat('road'))
        q = K.Kit.__new__(K.Kit)                                                           # 借零件库搭布景，不混进模型
        q.__dict__.update(kit.__dict__)
        q.parts, q.objs, q.col = {}, [], stage
        q.root = bpy.data.objects.new('set', None)
        stage.objects.link(q.root)
        q.root.rotation_euler = (0, 0, az)
        q.part('wall')
        # 布景坐标：x 画面右，y 上，z 朝镜头
        L, H = 80, 6.4
        z0, z1 = -17, -20
        cuts = [((x, 0, z0), (x, H, z1)) for x in range(-40, 44, 5)] + [((-L, H * t, z0 + (z1 - z0) * t), (L, H * t, z0 + (z1 - z0) * t)) for t in (.55,)]
        ps = q.plate([(-L, 0, z0), (L, 0, z0), (L, H, z1), (-L, H, z1)], (0, -.4, -1.2), 'wall', .06, cuts, .09, 'greyDark', .3)
        q.stripes(ps, (-13, 0, z0), (1, 0, 0), (0, H, z1 - z0), 7.2, 1.5, .9, 2, .5, 'orange')
        q.box((0, H + .35, z1 - 1.2), (2 * L, .9, 3.4), 'greyDark', .08)
        for x in range(-31, 32, 7):
            q.box((x, .55, z0 + 1.6), (2.4, 1.1, .9), 'wall', .08)
            q.wedge([(x + i * 1.25, y, z0 + 1.6 + j * d) for i in (-1, 1) for j in (-1, 1) for y, d in ((0, .75), (.35, .7), (.5, .45))], 'wall', .04)
        q.part('road')
        flat = [K.Panel([Vector(p) for p in ((-60, 0, 40), (60, 0, 40), (60, 0, -13), (-60, 0, -13))], Vector((0, 1, 0)))]
        for x in (-60, -44, -28, -12, 4, 20, 36):
            q.band(flat, (x, 0, -6.4), (1, 0, 0), (0, 0, -1), 8, .34)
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
kit = K.Kit(job['bridge'], flat=glb, seg=1 if glb else 3)
stage = bpy.data.collections.new('stage')
S.collection.children.link(stage)
t0 = time.time()
mod.build(kit)
kit.root.scale = (meta.get('scale', 1),) * 3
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
            floor(bg, cam, center, az)
            a, s = shoot(W, H, not bg)
            for n in job.get('shrink', [1, 2, 4]):
                f = f"{job['out']}-{name}{'-bg' if bg else ''}-{W // n}.webp"
                save(a if n == 1 else shrink(a, n), f)
                log['shots'].append({'file': os.path.basename(f), 's': round(s, 1), 'kb': round(os.path.getsize(f) / 1024)})
    blend(job.get('blend'))
json.dump(log, open(job['log'], 'w', encoding='utf-8'))
print('DONE')
