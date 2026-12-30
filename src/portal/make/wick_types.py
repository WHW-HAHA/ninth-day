# 灯芯小队 · 欧洲型、美洲型的颜色（C-267）。造型就是 wick.py（用户已同意，那个文件不动），这里只换布料和护甲的颜色，色值只在 livery.py：士兵的衣服和车同色（用户 12-30）。
# 换：军服、胸挂和背具、织带、头盔、硬甲（护肩、胸板、弹鼓盖、发射筒筒身、无人机壳，它们在 wick.py 里和护甲是同一种漆）。不换：皮肤、枪、金属件、鞋、镜片、医疗兵的浅色箱、编号、灯。
# 用法：import wick_types as T; T.build(k, 'eu', spots, air)，参数同 wick.build；只要几个人就 T.skins(k, 'eu') 以后直接调 wick.gunner(k, pos, yaw)。
# 给 stage.py 当普通模型用时，环境变量 WICK_COAT=eu（默认）或 us 选哪一家。
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import livery as L                                                               # noqa: E402
import wick as W                                                                 # noqa: E402

META = W.META
SKINS = W.skins                                                                  # wick.py 原来的那一个


def colors(who):
    """wick.py 的材质名 → 这一家的色值。盔比衣服亮一档（衣服和车的棱边色各一半，再亮就像玩具），织带在衣服和背具中间，明暗关系和亚洲型一样。"""
    c, v = L.CLOTH[who], L.LIVERY[who]
    mid = lambda a, b: '#' + ''.join('%02x' % round((int(a[i:i + 2], 16) + int(b[i:i + 2], 16)) / 2) for i in (1, 3, 5))
    return {'w.cloth': c['cloth'], 'w.dark': c['clothDark'], 'w.armor': c['armor'], 'w.helm': mid(v['edge'], c['cloth']), 'w.web': mid(c['cloth'], c['clothDark'])}


def skins(k, who):
    """代替 wick.skins(k)。材质存在这一个 k 里，三家可以同框（各用各的 Kit）。"""
    if who == 'cn':
        return SKINS(k)
    old = W.SKIN
    W.SKIN = {**old, **{n: (None, hx, *old[n][2:]) for n, hx in colors(who).items()}}
    try:
        SKINS(k)
    finally:
        W.SKIN = old


def build(k, who=None, *a, **kw):
    who = who or os.environ.get('WICK_COAT', 'eu')
    W.skins = lambda q: skins(q, who)
    try:
        return W.build(k, *a, **kw)
    finally:
        W.skins = SKINS
