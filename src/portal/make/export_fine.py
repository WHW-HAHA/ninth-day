# 第九日 · 把主页精细模型压成网页能读的一个文件（C-253）：src/portal/make/<名字>.py → docs/play/assets/fine/<编号>.js，军械页（src/portal/dossier/fine.js）读它。
#   node tools/heavy.mjs "C:/Program Files/Blender Foundation/Blender 5.3/blender.exe" -b --factory-startup -noaudio -t 4 --python-exit-code 9 -P src/portal/make/export_fine.py -- anvil anvil.cn
# 第一个参数是模型文件，第二个是军械页里的编号（src/portal/dossier/models.js 的键）。造型只在模型文件里改，这里不改形状。
#
# 做四件事：
#  1. 用 kit 的 flat 模式建一遍（圆件少分几段、履带少一层），小到看不见的倒角不做。
#  2. 大面切到 CELL 米一格，每个角算一次环境遮挡（离得近的面和地面挡住多少天光），厚重感靠它：板缝、炮塔底、履带里是暗的。
#  3. 从展厅的镜头（仰角 4 到 60 度，留了余量）怎么转都看不到的三角形扔掉：车底、板子背面、装甲里面。看不看得见由显卡画出来数（sight.py，C-314），不抽样猜。所以这个文件只能给军械页用，不能从下面看。
#     没删过的一份留在 .tmp/leak/full/，tools/leak-check.mjs 拿它当底查漏；日志里「源模型漏的件」要是空的（漆片除外）。只查不导：FINE_ONLY=full。
#  4. 位置 0.5 毫米一格、法线两个字节，按字节分层再压缩（deflate），写成一个普通脚本：双击网页也能读，不用服务器。
# 浮土、棱边磨亮不存成贴图，由网页的着色器按高度和「这个面是不是倒角」现算，数字和 kit.py 的材质同源（随文件带过去）。烟黑和铲刃的磨痕（k.stain）单独存几片。
import base64
import json
import math
import os
import struct
import subprocess
import sys
import time
import zlib

import bmesh
import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
sys.dont_write_bytecode = True
sys.path.insert(0, HERE)
import kit as K  # noqa: E402
import sight  # noqa: E402

FORMAT = 1                      # 改了文件的排法就加一，fine.js 里的 FORMAT 一起改
GRID = .0005                    # 位置的格子（米）
CELL = .5                       # 遮挡按多密的点算（米）
FEW = 60                        # 从三千多个方向看，一共露出不到这么多像素（一个像素 3 毫米）的三角形不留：平均每个方向不到一个像素，看不见，省一成
REACH = 1.6                     # 多远以内的东西算遮挡（米）
RAYS = 72
TINY = {'skirt.lip', 'shoe', 'pad', 'clip', 'lamp.bar', 'eye', 'rail', 'port', 'bolt', 'bolts'}      # 这些件不倒角：倒角不到 3 毫米，屏幕上不到一个像素；裙板的上唇和裙板齐平，倒角会变成一条虚线

# 个别模型要的不一样，写在这里（C-275）。reach：代替 REACH；cells：{件名: 代替 CELL}，又长又匀的件（桨叶、筒）不用切那么密；less：{件名: 留下几成三角形}，布的褶子这类放样出来的密网用；tiny：另外哪些件不倒角；bolts：螺栓头不做第二道棱（2 到 3 个像素大，看不出）；fine：模型自己给材质的浮土参数（模型文件的 META 里没写的）；grid：代替 GRID（C-300）；calm：{件名}，遮挡和相邻的点匀两遍，减过面的布不会有硬边的暗三角（C-300）
OWN = {
    'anvil_cn_v6': {'cells': {'ram.face': .2}},      # 铲面、侧墙、尾门上加了小件，遮挡算密一点，不然小件周围是一团黑
    'rain_cn_v6': {},
    'herd_cn_v4': {'cells': {'wall': .25, 'ramp': .2}},
    'mule_cn_v5': {},
    'owl_eu': {'bolts': True, 'cells': {'blade': 1.2, 'blade.edge': 1.2, 'tube': 1, 'nacelle': .8, 'nacelle.core': 1.2, 'pod': .8}},
    'wick': {'reach': .7, 'cells': {'case': .2, 'case.lid': .2}, 'tiny': {'link', 'finger', 'palm', 'knuckle', 'pouch.flap', 'belt.tab', 'latch', 'case.buckle', 'roll.buckle', 'board.rib', 'mag.foot', 'slot', 'sole', 'sole.heel', 'elbow', 'belt.flap', 'yoke', 'mag.rib'},
             'less': {'trouser': .17, 'sleeve': .17, 'jacket': .2, 'skirt': .25, 'collar': .35, 'gaiter': .4, 'number': .35, 'helmet': .6, 'helmet.rim': .5, 'helmet.band': .5, 'round': .5, 'knee.strap': .4, 'elbow.strap': .4, 'shoulder.strap': .4, 'boot.strap': .4, 'cuff.strap': .4,
                      'boot.shaft': .4, 'cuff': .4, 'boot': .55, 'boot.toe': .4, 'canteen': .4, 'canteen.strap': .4, 'vest': .6, 'drum': .6, 'drum.lid': .6, 'belt': .4, 'helm.lamp.ring': .5, 'pack.strap': .6},
             'fine': {'dust': (.03, .36), 'dust_k': .2}},      # 人比车小，遮挡只看近处；布褶、带子、靴子、弹链减面，脸、枪、背具的大形不动；浮土同 wick.py 的 skins()
}
OWN['anvil_us_v8'] = {}                              # 美洲坦克（C-300）
OWN['wick_types'] = {**OWN['wick'], 'grid': .001, 'cells': {'case': .13, 'case.lid': .13}, 'less': {**OWN['wick']['less'], 'sole': .5, 'sole.heel': .5, 'round': .35, 'boot': .4}, 'calm': {'trouser', 'sleeve', 'jacket', 'skirt', 'collar', 'gaiter'}}      # 欧洲、美洲小队（C-300）：同一套造型换布料和护甲的颜色，减面照亚洲型，只有鞋和弹链再少一点；箱扣周围的暗斑、布上的硬三角在这里补，亚洲型的设置不动
OWN['runner_v3'] = {'reach': .7, 'cells': {'runner': .16}, 'flesh': True, 'two': True}      # 奔袭者（C-304）。flesh：身子是一整张网格，颜色在它自己的材质里，不用零件库；two：头发、布条、撕开的衣服是不闭合的薄片，两面都要画（看不见的那一面照样会被扔掉）
OWN['runner_v4'] = {'reach': .7, 'grid': .001, 'flesh': True, 'calm': {'runner.fine', 'runner.lite'}}      # 奔袭者第四版（C-327）
OWN['husk_v2'] = {'reach': .7, 'grid': .0025, 'flesh': True, 'calm': {f'{k}.{q}' for k in ('thin', 'broad', 'fat') for q in ('fine', 'lite')}}      # 三种行尸（C-310）：站在后面的，位置 2.5 毫米一格够了
name, ident = sys.argv[sys.argv.index('--') + 1:][:2]
if name == 'wick_types':                                         # 穿哪一家的颜色看编号：wick.ru 欧洲，wick.us 美洲
    os.environ['WICK_COAT'] = {'ru': 'eu', 'us': 'us'}[ident.split('.')[1]]
own = OWN.get(name, {})
REACH, LESS, CELLS = own.get('reach', REACH), own.get('less', {}), {'track.belt': 9, **own.get('cells', {})}      # 履带的衬底近黑、藏在缝里，不用切
GRID, CALM = own.get('grid', GRID), own.get('calm', set())
TINY |= own.get('tiny', set())
T0 = time.time()

# ---------- 颜色和漏板数字：从游戏源码里读，不抄 ----------
JS = r"""
import { readFileSync } from 'node:fs'; import { build } from 'esbuild'; import { C } from './src/art/tokens.js';
const o = await build({ stdin: { contents: "export { digits } from './src/art/make/arsenal-kit.js';", resolveDir: process.cwd() }, bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'error' });
const { digits } = await import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64'));
const glyphs = [...'0123456789'].map(ch => { let t = []; digits({ emit: (_, T) => { t = T; } }, ch, [0, 0, 0], [1, 0, 0], [0, 1, 0], 1); return t.map(f => f.slice(0, 3).map(p => { const q = p.toArray ? p.toArray() : p; return [q[0] + .28, q[1] + .5]; })); });
const names = [...readFileSync('src/portal/make/kit.py', 'utf8').matchAll(/^\s+'\w+':\s+\('(\w+)'/gm)].map(m => m[1]);
console.log(JSON.stringify({ tokens: Object.fromEntries(names.map(k => [k, C[k]])), digits: glyphs }));
"""
run = subprocess.run(['node', '--input-type=module', '-'], input=JS, cwd=ROOT, capture_output=True, text=True, encoding='utf8')
if run.returncode:
    raise SystemExit(run.stderr[-1500:])
bridge = json.loads(run.stdout.strip().splitlines()[-1])


class Lean(K.Kit):
    """同一套零件，按网页的需要省一点：小件不倒角；使用痕迹照做（flat 模式本来会跳过）。"""
    def _obj(self, name, bm, mat, bevel=0, limit=25, smooth=None, **k):
        o = super()._obj(name, bm, mat, 0 if name in TINY else bevel, limit, smooth, **k)
        for m in o.modifiers:                                    # 倒角的面记一个号，网页上磨亮一档
            if m.type == 'BEVEL':
                o.data.materials.append(o.data.materials[0])
                m.material = 1
        if name in LESS:
            m = o.modifiers.new('less', 'DECIMATE')
            m.ratio = LESS[name]
        return o

    def bolts(self, pts, n, r=.032, h=.022, mat='steel'):
        if not own.get('bolts'):
            return super().bolts(pts, n, r, h, mat)
        n, r, h = K.V(n).normalized(), r * self.fine['bolt'], h * self.fine['bolt']
        u = n.orthogonal().normalized()
        w = n.cross(u)
        bm = bmesh.new()
        for p in pts:
            a, c = ([bm.verts.new(K.V(p) + n * hh + (u * math.cos(t) + w * math.sin(t)) * rr) for t in (i / 6 * math.tau for i in range(6))] for rr, hh in ((r, -.004), (r * .87, h)))
            for i in range(6):
                bm.faces.new((a[i], a[(i + 1) % 6], c[(i + 1) % 6], c[i]))
            bm.faces.new(c)
        return self._obj('bolts', bm, mat)

    def stain(self, *a, **k):
        self.flat, was = False, self.flat
        try:
            o = super().stain(*a, **k)
        finally:
            self.flat = was
        if o:
            q = {**dict(zip(('mat', 'rag', 'soft'), a[7:10])), **{x: v for x, v in k.items() if x in ('mat', 'rag', 'soft')}}
            o['stain'] = json.dumps([q.get('mat', 'soot'), q.get('rag', .45), q.get('soft', .5)])
        return o


bpy.ops.wm.read_factory_settings(use_empty=True)
if own.get('flesh'):                                              # 尸潮的模型文件在 horde/，和灯光台一样靠一个 .json 参数知道自己是被引入的；不带选项，就是没有那几盏只照身子的灯
    import tempfile
    sys.path.insert(0, os.path.join(HERE, 'horde'))
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
        f.write('{}')
    sys.argv = ['x', '--', f.name]
mod = __import__(name)
meta = getattr(mod, 'META', {})
kit = Lean(bridge, flat=True, seg=1, fine=meta.get('fine'))
mod.build(kit)
kit.fine = {**kit.fine, **own.get('fine', {})}
tall = None
if own.get('flesh'):
    os.remove(f.name)
    for q, c in mod.h.COL.items():                               # 颜色从模型文件来（线性值），没有高光、浮土、磨亮
        K.MAT['z.' + q] = ('#' + ''.join(f'{round(255 * (12.92 * v if v <= .0031308 else 1.055 * v ** (1 / 2.4) - .055)):02x}' for v in c), 1., 0., 'plain', 'horde.py 的 COL')
    for o in list(kit.objs):                                     # 一种材质拆成一件，下面的步骤就和车一样
        kit.objs.remove(o)
        for i, m in enumerate(o.data.materials):
            bm = bmesh.new()
            bm.from_mesh(o.data)
            bmesh.ops.delete(bm, geom=[t for t in bm.faces if t.material_index != i], context='FACES')
            for t in bm.faces:
                t.material_index, t.smooth = 0, False
            me = bpy.data.meshes.new(o.name)
            bm.to_mesh(me)
            bm.free()
            me.materials.append(m)
            kit.mats['z.' + m.name] = m
            q = bpy.data.objects.new(o.name, me)
            q.parent, q.location, q.rotation_euler = o.parent, o.location, o.rotation_euler
            kit.col.objects.link(q)
            kit.objs.append(q)
    limb = {s: dict(th=(0, 0), sk=(0, 0), flex=0.) for s in (-1, 1)}       # 身高：同一副骨头站直了从脚底量到头顶。扑着的时候只到这个数的八成多，不能当身高
    mod.build3('tall', {**mod.FIG3, 'lean': 0., 'hunch': 0., 'yaw': 0., 'air': 0., 'head': (0., 0., 0.), 'neck': (0., 1.), 'legs': limb})
    tall = mod.MEAS['tall']['head_top_z']
    print('[export] 站直', tall, '米；扑着', mod.MEAS['runner'])
for q in kit.mats:                                               # 模型自己做的灯（wick.py 的 w.amber）：按同名的通用灯记
    if q not in K.MAT:
        K.MAT[q], K.GLOW[q] = K.MAT[q.split('.')[-1]], K.GLOW[q.split('.')[-1]]
scale = meta.get('scale', 1)
kit.root.scale = (scale,) * 3
for part, rot in meta.get('rest', {}).items():
    kit.parts[part][0].rotation_euler = (rot[0], -rot[2], rot[1])
bpy.context.view_layer.update()

# ---------- 收成一堆三角形（游戏坐标，米） ----------
names = []                                                       # 用到的材质
A = {'p': [], 'n': [], 'm': [], 'e': []}
marks = []                                                       # 使用痕迹：单独的几片，带离原点多远
dg = bpy.context.evaluated_depsgraph_get()
swap = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], np.float64)  # Blender → 游戏坐标
spent = {}
glow = []                                                        # 发光的灯在哪：网页在上面叠一圈光晕
for o in kit.objs:
    if o.name.startswith('cutter'):
        continue
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg)
    me.calc_loop_triangles()
    nt = len(me.loop_triangles)
    if not nt:
        continue
    li, ve, mi = np.empty(nt * 3, np.int32), np.empty(nt * 3, np.int32), np.empty(nt, np.int32)
    me.loop_triangles.foreach_get('loops', li)
    me.loop_triangles.foreach_get('vertices', ve)
    me.loop_triangles.foreach_get('material_index', mi)
    co, cn = np.empty(len(me.vertices) * 3), np.empty(len(me.loops) * 3, np.float32)
    me.vertices.foreach_get('co', co)
    me.corner_normals.foreach_get('vector', cn)
    M = np.array(o.matrix_world)
    p = (co.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3])[ve] @ swap.T
    n = cn.reshape(-1, 3)[li] @ np.linalg.inv(M[:3, :3]) @ swap.T
    n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
    p, n = p.reshape(-1, 3, 3), n.reshape(-1, 3, 3)
    if own.get('two'):
        p, n = np.concatenate([p, p[:, [0, 2, 1]]]), np.concatenate([n, -n[:, [0, 2, 1]]])
        nt *= 2
        mi = np.concatenate([mi, mi])
    if 'stain' in o:
        mat, rag, soft = json.loads(o['stain'])
        uv = np.empty(len(me.loops) * 2, np.float32)
        me.uv_layers['fade'].data.foreach_get('uv', uv)
        marks.append({'mat': mat, 'rag': float(rag), 'soft': float(soft), 'p': p.reshape(-1).round(4).tolist(), 'n': n.reshape(-1).round(3).tolist(), 'uv': uv.reshape(-1, 2)[li].reshape(-1).round(4).tolist()})
        continue
    mat = next(k for k, m in kit.mats.items() if m == o.data.materials[0])
    if mat not in names:
        names.append(mat)
    A['p'].append(p), A['n'].append(n), A['m'].append(np.full(nt, names.index(mat)))
    if mat in K.GLOW:
        q = p.reshape(-1, 3)
        glow.append({'mat': mat, 'at': ((q.min(0) + q.max(0)) / 2).round(3).tolist(), 'size': round(float((q.max(0) - q.min(0)).max()), 3)})
    key = o.name.split('.0')[0]
    spent[key] = spent.get(key, 0) + nt
    A['e'].append(np.minimum(mi, 1) + 2 * list(spent).index(key))      # 零位是倒角，上面是哪一件：最后报每件用了多少
p, n, m, e = (np.concatenate(A[k]) for k in 'pnme')
ok = np.linalg.norm(np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]), axis=1) > 1e-8
p, n, m, e = p[ok], n[ok], m[ok], e[ok]
made = len(p)
solid = BVHTree.FromPolygons(p.reshape(-1, 3).tolist(), np.arange(made * 3).reshape(-1, 3).tolist())
print(f'[export] 建好 {made} 个三角形，{time.time() - T0:.1f} 秒；最多的：', sorted(spent.items(), key=lambda q: -q[1])[:12])

# ---------- 留一份没删过的：tools/leak-check.mjs 拿它当底（哪里本来是实的） ----------
folder = os.environ.get('FINE_FULL') or os.path.join(ROOT, '.tmp', 'leak', 'full')
os.makedirs(folder, exist_ok=True)
with open(os.path.join(folder, ident + '.bin'), 'wb') as f:
    q = json.dumps({'n': len(p), 'parts': list(spent)}).encode()
    q += b' ' * (-len(q) % 4)
    f.write(struct.pack('<I', len(q)) + q + p.astype(np.float32).tobytes() + (e >> 1).astype(np.uint16).tobytes())

# ---------- 怎么转都看不到的扔掉（C-314：显卡画出来数，见 sight.py） ----------
front, back = sight.look(p)
flip = ((np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]) * n.sum(1)).sum(1) < 0) & (front + back > 0)
hole = np.bincount(e >> 1, back * (back > 3), len(spent))        # 最前面是背面：源模型那里没有封口，页面上会看穿
order = [(k, int(v)) for v, k in sorted(zip(hole, spent), reverse=True) if v > max(200, front.sum() * 1e-7)]
print(f'[export] 源模型漏的件（露出背面的像素占 {back.sum() / max(1, front.sum() + back.sum()) * 1e4:.2f} / 万）：', order[:20], f'；法线和绕向不一致的三角形 {int(flip.sum())}')
if os.environ.get('FINE_ONLY') == 'full':                        # 只查源模型漏不漏，不往下做
    sight.done()
    raise SystemExit(0)


# ---------- 大面切小：只看边长，两边的三角形对同一条边做一样的决定，不会裂 ----------
limit = np.array([CELLS.get(k, CELL) for k in spent])


def split(p, n, m, e):
    for _ in range(8):
        L = np.stack([np.linalg.norm(p[:, (i + 1) % 3] - p[:, i], axis=1) for i in range(3)], 1)
        far = L.max(1) > limit[e >> 1]
        if not far.any():
            break
        P, N, MM, E = [p[~far]], [n[~far]], [m[~far]], [e[~far]]
        q, r = p[far], n[far]
        for i in range(3):                                       # 每次只切最长的那条
            pick = L[far].argmax(1) == i
            a, b, c = i, (i + 1) % 3, (i + 2) % 3
            x, y = q[pick], r[pick]
            mid, mn = (x[:, a] + x[:, b]) / 2, y[:, a] + y[:, b]
            mn /= np.maximum(np.linalg.norm(mn, axis=1, keepdims=True), 1e-9)
            for t, u in ((np.stack([x[:, a], mid, x[:, c]], 1), np.stack([y[:, a], mn, y[:, c]], 1)), (np.stack([mid, x[:, b], x[:, c]], 1), np.stack([mn, y[:, b], y[:, c]], 1))):
                P.append(t), N.append(u), MM.append(m[far][pick]), E.append(e[far][pick])
        p, n, m, e = np.concatenate(P), np.concatenate(N), np.concatenate(MM), np.concatenate(E)
    return p, n, m, e


over = (back > 3) & ~np.array([K.MAT[k][3] == 'decal' for k in names])[m]      # 还有露出背面的（薄片、忘了封口的）：补一片朝外的，页面上就不会看穿。补得多说明源模型要改
extra = np.bincount((e >> 1)[over], minlength=len(spent))
print(f'[export] 补了背面的三角形 {int(over.sum())}：', sorted(((k, int(v)) for k, v in zip(spent, extra) if v), key=lambda q: -q[1])[:12])
p, n, m, e = (np.concatenate([a, b[over]]) for a, b in ((p, p[:, [0, 2, 1]]), (n, -n[:, [0, 2, 1]]), (m, m), (e, e)))
p, n, m, e = split(p, n, m, e)                                     # 先切小再看：大板子只露出一角的，只留那一角
got = sight.look(p, sight.fine())[0]
keep = got > FEW
p, n, m, e = p[keep], n[keep], m[keep], e[keep]
left = len(p)
sight.done()
print(f'[export] 看得见的 {left}，{time.time() - T0:.1f} 秒')

cost = np.bincount(e >> 1, minlength=len(spent))
print('[export] 最后最多的：', sorted(zip(spent, cost.tolist()), key=lambda q: -q[1])[:24])
owner = np.repeat(e >> 1, 3)
e = e & 1

# ---------- 合并相同的角，算遮挡 ----------
qp = np.round(p.reshape(-1, 3) / GRID).astype(np.int32)
N = n.reshape(-1, 3)


def octa(v):
    v = v / np.abs(v).sum(1, keepdims=True)
    x, y, z = v.T
    f = z < 0
    a, b = np.where(f, (1 - np.abs(y)) * np.where(x >= 0, 1, -1), x), np.where(f, (1 - np.abs(x)) * np.where(y >= 0, 1, -1), y)
    return np.clip(np.round(np.stack([a, b], 1) * 127), -127, 127).astype(np.int32)


qn = octa(N)
key = np.concatenate([qp, qn, np.repeat(m, 3)[:, None], np.repeat(e, 3)[:, None]], 1)
_, first, idx = np.unique(key, axis=0, return_index=True, return_inverse=True)
idx = idx.reshape(-1)
rank = np.argsort(first)                                          # 按第一次出现的顺序重新编号：相邻的点编号也相邻，压得小
new = np.empty(len(first), np.int64)
new[rank] = np.arange(len(first))
idx, first = new[idx], first[rank]
dots = np.bincount(owner[first], minlength=len(spent))
print('[export] 点最多的：', sorted(zip(spent, dots.tolist()), key=lambda q: -q[1])[:24])
V, NV, MV, EV = p.reshape(-1, 3)[first], N[first], np.repeat(m, 3)[first], np.repeat(e, 3)[first]
mid = np.zeros_like(V)
np.add.at(mid, idx, np.repeat(p.mean(1), 3, 0))
mid /= np.bincount(idx, minlength=len(V))[:, None]
gold = math.pi * (3 - math.sqrt(5))
HEMI = [(math.cos(i * gold) * math.sqrt((i + .5) / RAYS), math.sin(i * gold) * math.sqrt((i + .5) / RAYS), math.sqrt(1 - (i + .5) / RAYS)) for i in range(RAYS)]
ao = np.empty(len(V))
for i in range(len(V)):
    nn = Vector(NV[i])
    t = nn.orthogonal().normalized()
    b = nn.cross(t)
    q = Vector(V[i])
    c = Vector(mid[i]) - q
    s = q + c * min(.25, .02 / max(c.length, 1e-6)) + nn * .006
    hid = 0
    for x, y, z in HEMI:
        d = t * x + b * y + nn * z
        r = solid.ray_cast(s, d, REACH)[3]
        if d.y < -1e-3:                                          # 地面也挡，但是会反一点光
            g = -s.y / d.y
            if g < REACH and (r is None or g < r):
                hid += .6 * (1 - max(g, 0) / REACH)
                continue
        if r is not None:
            hid += 1 - (r / REACH) ** 2
    ao[i] = 1 - hid / RAYS
if CALM:                                                        # 同一个位置的点算一个，沿着边匀
    soft = np.array([k in CALM for k in spent])[owner[first]]
    _, spot = np.unique(qp[first], axis=0, return_inverse=True)
    spot = spot.reshape(-1)
    tri = spot[idx].reshape(-1, 3)[soft[idx].reshape(-1, 3).all(1)]
    a, b = np.concatenate([tri[:, i] for i in (0, 1, 2)] * 2), np.concatenate([tri[:, i] for i in (1, 2, 0, 2, 0, 1)])
    mean = np.bincount(spot[soft], ao[soft], spot.max() + 1) / np.maximum(np.bincount(spot[soft], minlength=spot.max() + 1), 1)
    for _ in range(2):
        mean = (mean + np.bincount(a, mean[b], len(mean))) / (1 + np.bincount(a, minlength=len(mean)))
    ao[soft] = mean[spot[soft]]
print(f'[export] 遮挡算完，{len(V)} 个点，{time.time() - T0:.1f} 秒')

# ---------- 展台要用的：站在哪、每个高度伸出多远（stage.js 的 centre() 在网页上算这个太慢） ----------
x = z = 0.0
W = V[np.unique(np.round(V[:, [0, 2]] / .02).astype(int), axis=0, return_index=True)[1]]
for i in range(1, 400):
    f = W[np.argmax(np.hypot(W[:, 0] - x, W[:, 2] - z))]
    x, z = x + (f[0] - x) / (i + 1), z + (f[2] - z) / (i + 1)
STEP = .14
lvl, out = np.floor(V[:, 1] / STEP).astype(int), np.hypot(V[:, 0] - x, V[:, 2] - z)
hull = [[round(k * STEP, 2), round(float(out[lvl == k].max()), 3)] for k in np.unique(lvl)]

low = V[V[:, 1] < .9]                                            # 压在地上的那一圈多大：地面在车底下是暗的
foot = [round(float(v), 3) for v in (*((low.max(0) + low.min(0)) / 2)[[0, 2]], *((low.max(0) - low.min(0)) / 2)[[0, 2]])]
heads = [[[round(c * scale, 3) for c in at], list(aim)] for at, aim in kit.anchors.get('headlights', [])]

# ---------- 写文件 ----------
zig = lambda a: np.where(a >= 0, a * 2, -a * 2 - 1)


def planes(a):
    a = a.astype(np.uint32)
    assert a.max() < 65536, '差值放不进两个字节'
    return (a & 255).astype(np.uint8).tobytes() + (a >> 8).astype(np.uint8).tobytes()


QP, QN = np.round(V / GRID).astype(np.int64), octa(NV)
assert np.abs(QP).max() < 32768
body = b''.join(planes(zig(np.diff(QP[:, i], prepend=0))) for i in range(3))
body += b''.join(((np.diff(QN[:, i], prepend=0)) & 255).astype(np.uint8).tobytes() for i in range(2))
body += (MV * 2 + EV).astype(np.uint8).tobytes()
Q = np.round(np.clip(ao, 0, 1) * 63).astype(np.int64)
body += ((np.diff(Q, prepend=0)) & 255).astype(np.uint8).tobytes()
high = np.maximum.accumulate(np.concatenate([[-1], idx[:-1]])) + 1           # 到这里为止该出现的下一个新点；和它差多少。新点是 0
code = high - idx
body += planes(code)
hexes = {k: kit.hex(k) for k in names + [q['mat'] for q in marks]}
mats = [{'name': k, 'c': [round(v, 5) for v in K.linear(hexes[k])[:3]], 'r': K.MAT[k][1], 'm': K.MAT[k][2], 'glow': K.GLOW.get(k, 0), 'dust': round(kit.fine['dust_k'] * K.DUST_PART.get(k, 1), 3) if k in K.DUSTY else 0, 'edge': 1 if K.MAT[k][3] in ('paint', 'metal') else 0} for k in names]
head = {'grid': GRID, 'verts': len(V), 'tris': len(idx) // 3, 'mats': mats, 'dust': {'c': [round(v, 5) for v in K.linear(K.DUST)[:3]], 'at': list(kit.fine['dust'])}, 'mid': [round(x, 4), round(z, 4)], 'hull': hull, 'foot': foot, 'glow': glow, 'heads': heads,
        'parts': {k: [round(v * scale, 4) for v in piv] for k, (_, piv) in kit.parts.items()},
        'marks': [{**q, 'c': [round(v, 5) for v in K.linear(hexes[q['mat']])[:3]], 'r': K.MAT[q['mat']][1], 'm': K.MAT[q['mat']][2]} for q in marks]}
if tall:
    head['tall'] = tall
hb = json.dumps(head, separators=(',', ':')).encode()
hb += b' ' * (-len(hb) % 4)
z_ = zlib.compressobj(9, zlib.DEFLATED, -15, 9)
data = z_.compress(struct.pack('<I', len(hb)) + hb + body) + z_.flush()
folder = os.environ.get('FINE_OUT') or os.path.join(ROOT, 'docs', 'play', 'assets', 'fine')      # FINE_OUT：先导到别处看，不动网页正在用的
os.makedirs(folder, exist_ok=True)
file = os.path.join(folder, ident + '.js')
with open(file, 'w', encoding='ascii', newline='\n') as f:
    f.write(f'(globalThis.LSFINE??={{}})[{json.dumps(ident)}]={{v:{FORMAT},data:"{base64.b64encode(data).decode()}"}};\n')
print(f'[export] {ident}：{made} → {left} → {len(idx) // 3} 个三角形，{len(V)} 个点，{len(mats)} 种材质，压缩后 {len(data) / 1024:.0f} KB，文件 {os.path.getsize(file) / 1024:.0f} KB；共 {time.time() - T0:.0f} 秒')
