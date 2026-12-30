# 第九日 · 三个联邦的底色，只写在这里。用户 2026-12-30：亚洲保持现在的军绿；欧洲、美洲照用户给的两张照片（「欧洲第一种颜色 美军第二种颜色」），士兵的衣服和车同色。
# 照片只在本机：E:/last-street-ref/real/livery/（eu 蓝灰，us 深橄榄灰）。先前写的海军蓝作废。
# 用法：from livery import coat; build(k) 的第一行写 coat(k, 'eu') 或 coat(k, 'us')；之后照旧写 green（朝上的面、主色）和 greenDark（侧面、暗块），会自动换成这一家的漆。
# 亚洲型不用调。条和编号仍是哑光白（mark），钢件、履带、轮胎、灯不变。色值要改只改这里；进游戏的 src/art/tokens.js（rigRu*、rigUs*）跟着用同样的数。
import kit as K

LIVERY = {
    'eu': {'top': '#5a6a7b', 'dark': '#414d5a', 'edge': '#77889a', 'deep': '#252c34', 'name': '欧洲：蓝灰'},
    'us': {'top': '#45463f', 'dark': '#303129', 'edge': '#5f6056', 'deep': '#1c1d19', 'name': '美洲：深橄榄灰'},
}
# 士兵的衣服：和车同一个色相，布比漆亮一点、灰一点；cloth 上衣和裤子，clothDark 护甲罩和背具，armor 硬甲（和车的 top 一样）
CLOTH = {
    'eu': {'cloth': '#617080', 'clothDark': '#495561', 'armor': '#5a6a7b'},
    'us': {'cloth': '#4e4f47', 'clothDark': '#393a32', 'armor': '#45463f'},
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
