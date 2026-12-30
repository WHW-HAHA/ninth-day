# 第九日 · 三个联邦的底色，只写在这里。用户 2026-12-30：亚洲保持现在的军绿；欧洲照用户给的照片，士兵的衣服和车同色。
# 欧洲的照片只在本机：E:/ninth-day/archive/ref/real/livery/。美洲：用户 12-30 看过四种小样后选「甲 沙黄」，先前的海军蓝、深橄榄灰都作废。
# 色值在 stage.py 的夜和一张中性日光下和照片对过（C-267）：欧洲的日光受光面和照片舱门同色。美洲沙黄在夜里的琥珀灯下和亚洲军绿靠近，分得开靠色相，不靠亮度（C-276 换位量过，两家一样亮）；喷车号的板用 dark 一档，白字才清楚。
# 用法：from livery import coat; build(k) 的第一行写 coat(k, 'eu') 或 coat(k, 'us')；之后照旧写 green（朝上的面、主色）和 greenDark（侧面、暗块），会自动换成这一家的漆。
# 亚洲型不用调。条和编号仍是哑光白（mark），钢件、履带、轮胎、灯不变。色值要改只改这里；进游戏的 src/art/tokens.js（rigRu*、rigUs*）按那边写的倍数压暗、调饱和度：要的是画面上一样，不是数字一样。
import kit as K

LIVERY = {
    'eu': {'top': '#546880', 'dark': '#3d4b5d', 'edge': '#7088a0', 'deep': '#222b36', 'name': '欧洲：蓝灰'},
    'us': {'top': '#7a6d58', 'dark': '#5b5142', 'edge': '#968972', 'deep': '#2d2821', 'name': '美洲：沙黄'},
}
# 士兵的衣服：和车同一个色相，布比漆亮一点、灰一点；cloth 上衣和裤子，clothDark 护甲罩和背具，armor 硬甲（和车的 top 一样）
CLOTH = {
    'eu': {'cloth': '#5b6a7b', 'clothDark': '#424e5c', 'armor': '#546880'},
    'us': {'cloth': '#827662', 'clothDark': '#62584b', 'armor': '#7a6d58'},
}


def coat(k, who):
    """把这个模型里的 green、greenDark 换成某一家的漆。只在内存里加材质，不改 kit.py。"""
    if who == 'cn':
        return k
    c = LIVERY[who]
    names = {'green': who + '.top', 'greenDark': who + '.dark'}
    for old, new in names.items():
        K.MAT[new] = (c['top' if old == 'green' else 'dark'],) + tuple(K.MAT[old][1:4]) + ('livery.py，' + c['name'],)
        if old in K.DUSTY and new not in K.DUSTY:
            K.DUSTY = tuple(K.DUSTY) + (new,)
    own = type(k).mat
    k.mat = lambda n: own(k, names.get(n, n))
    return k
