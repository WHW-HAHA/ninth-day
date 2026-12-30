# 第九日 · 三个联邦的底色，只写在这里。用户 2026-12-30：亚洲保持现在的军绿；欧洲、美洲照用户给的两张照片（「欧洲第一种颜色 美军第二种颜色」），士兵的衣服和车同色。
# 照片只在本机：E:/last-street-ref/real/livery/（eu 蓝灰，us 深橄榄灰）。先前写的海军蓝作废。
# 色值在 stage.py 的夜和一张中性日光下和照片对过（C-267）：欧洲的日光受光面和照片舱门同色；美洲照片其实接近中性灰，只留一点点橄榄，再黄就和亚洲军绿分不开（夜里琥珀街灯会把它照得更黄）。
# 用法：from livery import coat; build(k) 的第一行写 coat(k, 'eu') 或 coat(k, 'us')；之后照旧写 green（朝上的面、主色）和 greenDark（侧面、暗块），会自动换成这一家的漆。
# 亚洲型不用调。条和编号仍是哑光白（mark），钢件、履带、轮胎、灯不变。色值要改只改这里；进游戏的 src/art/tokens.js（rigRu*、rigUs*）跟着用同样的数。
import kit as K

LIVERY = {
    'eu': {'top': '#546880', 'dark': '#3d4b5d', 'edge': '#7088a0', 'deep': '#222b36', 'name': '欧洲：蓝灰'},
    'us': {'top': '#484a46', 'dark': '#323430', 'edge': '#63655f', 'deep': '#1d1e1b', 'name': '美洲：深橄榄灰'},
}
# 士兵的衣服：和车同一个色相，布比漆亮一点、灰一点；cloth 上衣和裤子，clothDark 护甲罩和背具，armor 硬甲（和车的 top 一样）
CLOTH = {
    'eu': {'cloth': '#5b6a7b', 'clothDark': '#424e5c', 'armor': '#546880'},
    'us': {'cloth': '#52544f', 'clothDark': '#3b3d39', 'armor': '#484a46'},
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
