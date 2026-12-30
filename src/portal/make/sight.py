# 第九日 · 哪些三角形看得见（C-314）。export_fine.py 用它决定删哪些面，也用它报「源模型自己漏在哪一件」。
# 做法：显卡把整个模型从用户转得到的每个方向各画一遍，每个像素记下最前面的是第几个三角形、是正面还是背面，再数每个三角形占过几个像素。
# 画出来看得见的就是看得见的，不靠抽样的射线猜（原来每个三角形只看四个点、一百个方向，窄缝里露出来的板子会被当成看不见而删掉，页面上就从那条缝看穿了）。
# 从最前面露出来的是背面，说明源模型那里没有封口：在模型或 kit.py 里补实，不是在这里糊。
import gc
import math

import gpu
import numpy as np
from gpu_extras.batch import batch_for_shader
from mathutils import Matrix, Vector

SIZE = 4096                                                      # 一张图多大；整个模型放进一张里，车大约 3 毫米一格，士兵 1 毫米多
WIDE = 4096                                                      # 计数的那张小图一行放几个
_kit = {}


def _shaders():
    if _kit:
        return _kit
    gpu.init()                                                   # 命令行里（-b）要自己叫醒显卡
    face = gpu.types.GPUStageInterfaceInfo('sight_face')
    face.flat('UINT', 'tri')
    q = gpu.types.GPUShaderCreateInfo()
    q.push_constant('MAT4', 'mvp')
    q.push_constant('FLOAT', 'back')
    q.depth_write('ANY')
    q.vertex_in(0, 'VEC3', 'pos')
    q.vertex_out(face)
    q.fragment_out(0, 'UINT', 'got')
    q.vertex_source('void main(){tri=uint(gl_VertexID/3);gl_Position=mvp*vec4(pos,1.0);}')
    q.fragment_source('void main(){got=tri*2u+(gl_FrontFacing?1u:2u);gl_FragDepth=gl_FragCoord.z+(gl_FrontFacing?0.0:back);}')
    _kit['draw'] = gpu.shader.create_from_info(q)
    q = gpu.types.GPUShaderCreateInfo()
    q.sampler(0, 'UINT_2D', 'seen')
    q.image(0, 'R32UI', 'UINT_2D_ATOMIC', 'tally', qualifiers={'READ', 'WRITE'})
    q.local_group_size(16, 16)
    q.compute_source(f'void main(){{ivec2 c=ivec2(gl_GlobalInvocationID.xy);uint v=texelFetch(seen,c,0).r;if(v>0u){{int i=int(v-1u);imageAtomicAdd(tally,ivec2(i%{WIDE},i/{WIDE}),1u);}}}}')
    _kit['count'] = gpu.shader.create_from_info(q)
    return _kit


def ways(low=-4, high=68, rows=11, turn=60):
    """看过来的方向（游戏坐标，y 朝上）：展台的俯仰是 4 到 60 度，镜头有透视，模型上下左右各差出去几度，所以两头放宽。每一排错开一点，免得都落在同样的角度上。"""
    out = []
    for i in range(rows):
        t = math.radians(low + (high - low) * i / (rows - 1))
        for j in range(turn):
            a = (j + i * .618034 % 1) / turn * math.tau
            out.append((math.cos(a) * math.cos(t), math.sin(t), math.sin(a) * math.cos(t)))
    return out


def done():
    """用完把着色器还回去，不然 Blender 退出时会崩。"""
    _kit.clear()
    gc.collect()


def look(p, dirs=None):
    """p：(几个, 3, 3) 的三角形，逆时针是正面。返回每个三角形的正面、背面各占过几个像素。全部三角形两面都挡视线。"""
    S, dirs = _shaders(), dirs or ways()
    q = p.reshape(-1, 3)
    mid = (q.min(0) + q.max(0)) / 2
    far = float(np.linalg.norm(q - mid, axis=1).max()) * 1.001
    n = len(p) * 2
    batch = batch_for_shader(S['draw'], 'TRIS', {'pos': q.astype(np.float32)})
    ids, depth = gpu.types.GPUTexture((SIZE, SIZE), format='R32UI'), gpu.types.GPUTexture((SIZE, SIZE), format='DEPTH_COMPONENT32F')
    rows = (n + WIDE - 1) // WIDE
    tally = gpu.types.GPUTexture((WIDE, rows), format='R32UI')
    tally.clear(format='UINT', value=(0,))
    fb = gpu.types.GPUFrameBuffer(depth_slot=depth, color_slots=(ids,))
    gpu.state.depth_test_set('LESS_EQUAL')
    gpu.state.depth_mask_set(True)
    gpu.state.face_culling_set('NONE')
    gpu.state.blend_set('NONE')
    for k, d in enumerate(dirs):
        d = Vector(d)
        r = Vector((0, 1, 0)).cross(d).normalized()
        u = d.cross(r)
        j = ((k * .754878) % 1 - .5) * 2 / SIZE, ((k * .569840) % 1 - .5) * 2 / SIZE      # 每张错开不到一格：细缝不会每次都落在两格中间
        m = Matrix((
            (r.x / far, r.y / far, r.z / far, -r.dot(Vector(mid)) / far + j[0]),
            (u.x / far, u.y / far, u.z / far, -u.dot(Vector(mid)) / far + j[1]),
            (-d.x / far, -d.y / far, -d.z / far, d.dot(Vector(mid)) / far),
            (0, 0, 0, 1)))
        with fb.bind():
            fb.clear(depth=1.0)
            ids.clear(format='UINT', value=(0,))
            S['draw'].bind()
            S['draw'].uniform_float('mvp', m)
            S['draw'].uniform_float('back', .0001 / far / 2)     # 同一处的正反两片（布条、头发），正面赢；棱边上也不会闪出背面
            batch.draw(S['draw'])
        S['count'].bind()
        S['count'].uniform_sampler('seen', ids)
        S['count'].image('tally', tally)
        gpu.compute.dispatch(S['count'], SIZE // 16, SIZE // 16, 1)
    out = np.array(tally.read(), dtype=np.int64).reshape(-1)[:n]
    return out[0::2], out[1::2]


def fine():
    """决定删哪些面时用的密的一套：每 2 到 4 度一个方向。板缝深、窄，差几度露出来的就是另一块；稀了会留下一道看穿的细线（试过 5 度一个：7 厘米宽的缝里漏一条 1 厘米的）。"""
    return ways(rows=19, turn=180)


if __name__ == '__main__':                                       # 自查：一只方块，外面看全是正面；翻过来全是背面；里面再放一只小的，谁也看不见它
    import time
    c = np.array([[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], float)
    f = [(4, 5, 6), (4, 6, 7), (1, 0, 3), (1, 3, 2), (5, 1, 2), (5, 2, 6), (0, 4, 7), (0, 7, 3), (7, 6, 2), (7, 2, 3), (0, 1, 5), (0, 5, 4)]
    big, small = c[np.array(f)], c[np.array(f)] * .3
    t = time.time()
    a, b = look(np.concatenate([big, small]))
    print('正面', a.tolist(), '背面', b.tolist(), f'{time.time() - t:.1f} 秒')
    assert (a[:10] > 0).all() and a[12:].sum() == 0 and b.sum() < a.sum() * 1e-6
    a, b = look(big[:, ::-1])
    assert a.sum() == 0 and (b[:10] > 0).all()
    print('[sight] 自查通过')
