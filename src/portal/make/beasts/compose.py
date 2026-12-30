# C-186 交付图的拼版。python .tmp/c186/compose.py <渲染目录> <输出目录> <前缀>
import sys, math, json
from PIL import Image, ImageDraw, ImageFont
SRC, OUT, PRE = sys.argv[1], sys.argv[2], sys.argv[3]
F = lambda n: ImageFont.truetype('C:/Windows/Fonts/msyh.ttc', n)
BG, INK, DIM = (14, 17, 21), (232, 226, 212), (150, 150, 150)
def op(n): return Image.open(f'{SRC}/{n}').convert('RGB')
def sheet(w, h): 
    im = Image.new('RGB', (w, h), BG); return im, ImageDraw.Draw(im)
def fit(im, w, h, nearest=False):
    k = min(w / im.width, h / im.height); return im.resize((round(im.width * k), round(im.height * k)), Image.NEAREST if nearest else Image.LANCZOS)
cnt = json.load(open(f'{SRC}/count.json'))

# 1. siege_ab：旧 | A | B
old = Image.open('docs/play/draft/beasts/v1_c175_total_before-after.jpg').convert('RGB')
o1, o2 = old.crop((1279, 58, 1529, 286)), old.crop((1279, 348, 1529, 576))
W, H, P, T = 760, 620, 16, 70
im, d = sheet(P + 3 * (W + P), T + 2 * (H + P) + 40)
cols = [('旧 · 现在游戏里的（象 v9、熊 v10，C-175）', [fit(o1, W, H), fit(o2, W, H)]),
        (f"A · 盾首　长 {cnt['siegeA']['size_xyz'][1]} 米 · 高 {cnt['siegeA']['size_xyz'][2]} 米 · 减面版 {cnt['siegeA']['low']} 三角形", [fit(op('siegeA_near.png'), W, H), fit(op('siegeA_side.png'), W, H)]),
        (f"B · 高脚　长 {cnt['siegeB']['size_xyz'][1]} 米 · 高 {cnt['siegeB']['size_xyz'][2]} 米 · 减面版 {cnt['siegeB']['low']} 三角形", [fit(op('siegeB_near.png'), W, H), fit(op('siegeB_side.png'), W, H)])]
for i, (t, ims) in enumerate(cols):
    x = P + i * (W + P); d.text((x, 20), t, INK, F(24))
    for j, m in enumerate(ims): im.paste(m, (x + (W - m.width) // 2, T + j * (H + P) + (H - m.height) // 2))
d.text((P, T + 2 * (H + P) + 4), '攻城兽两个方向（C-186 小样，Blender，不进游戏）。旁边的人 1.75 米。上：前侧面；下：正侧面。黄昏的光。', DIM, F(20))
im.save(f'{OUT}/{PRE}siege_ab.jpg', quality=90)

# 2. family
fam = op('family.png'); im, d = sheet(fam.width, fam.height + 56); im.paste(fam, (0, 0))
d.text((16, fam.height + 12), '一家三种：攻城兽 A、冲阵兽、犬 ×3，旁边是主页精细版的铁砧（anvil-v5）和一个 1.75 米的人。黄昏。C-186 小样。', INK, F(22))
im.save(f'{OUT}/{PRE}family.jpg', quality=90)

# 3. gameview
gd, gn = op('game_dusk.png'), op('game_night.png')
im, d = sheet(16 * 3 + 960 * 2, 60 + 540 + 50 + 270 + 60)
for i, (g, t) in enumerate(((gd, '黄昏'), (gn, '夜（琥珀街灯）'))):
    x = 16 + i * (960 + 16)
    d.text((x, 16), f'{t} · 放大 2 倍', INK, F(24)); im.paste(g.resize((960, 540), Image.NEAREST), (x, 60))
    d.text((x, 60 + 540 + 10), f'{t} · 原大（480×270，9.6 像素一米）', INK, F(22)); im.paste(g, (x, 60 + 540 + 50))
    d.text((x + 500, 60 + 540 + 60), '上排左起：攻城兽 A、B、A、B（四个朝向）\n下排：冲阵兽 ×4、犬 ×7、两个人、一辆车大小的方块\n都是减面版。模拟的对局镜头：朝北、往下 55 度、正交；\n不是游戏引擎里的图。', DIM, F(18), spacing=6)
im.save(f'{OUT}/{PRE}gameview.jpg', quality=92)

# 4. silhouette_64：从剪影图里按位置裁 64 像素的格子
sil = op('game_sil.png'); S55, C55 = math.sin(math.radians(55)), math.cos(math.radians(55))
def px(x, y, z=0): return 240 + x * 9.6, 135 - (y * S55 + z * C55) * 9.6
tiles = [('攻城兽 A', [(-17, 4, 1.5), (6, 5.5, 1.5)]), ('攻城兽 B', [(-6, 5, 1.8), (16.5, 5, 1.8)]), ('冲阵兽', [(-18, -6, .8), (-13, -7, .8), (-8, -5.5, .8)]), ('犬', [(3, -6, .3), (6, -5.4, .3), (9.5, -5.8, .3)])]
n = sum(len(t[1]) for t in tiles); K = 4
im, d = sheet(16 + n * (64 * K + 16), 60 + 64 * K + 30 + 64 + 40 + 270 * 2 + 60)
x = 16
for name, ps in tiles:
    d.text((x, 16), name, INK, F(24))
    for p in ps:
        cx, cy = px(*p); t = sil.crop((round(cx) - 32, round(cy) - 32, round(cx) + 32, round(cy) + 32))
        im.paste(t.resize((64 * K, 64 * K), Image.NEAREST), (x, 60)); im.paste(t, (x, 60 + 64 * K + 30)); x += 64 * K + 16
d.text((16, 60 + 64 * K + 4), '上：64 像素的格子放大 4 倍；下：原大。同一比例（9.6 像素一米），所以犬在格子里就是这么小。', DIM, F(18))
y = 60 + 64 * K + 30 + 64 + 40
d.text((16, y - 30), '整张剪影（对局俯视角，减面版）放大 2 倍：', DIM, F(18)); im.paste(sil.resize((960, 540), Image.NEAREST), (16, y))
im.save(f'{OUT}/{PRE}silhouette_64.jpg', quality=92)

# 5. vs_master06
m = Image.open('.tmp/c186/master06_beast.png').convert('RGB'); a, b = op('siegeA_low.png'), op('siegeB_low.png')
im, d = sheet(16 * 4 + 1080 * 3, 60 + 700 + 56)
for i, (g, t) in enumerate(((m, '母版 东京 06 的巨兽（放大）'), (a, '攻城兽 A · 盾首（仰视，逆光）'), (b, '攻城兽 B · 高脚（仰视，逆光）'))):
    x = 16 + i * (1080 + 16); d.text((x, 14), t, INK, F(26)); im.paste(fit(g, 1080, 700), (x, 60))
d.text((16, 60 + 700 + 12), '对的是词汇：黑色切面甲一片压一片、后尖上翘；甲下暗红筋束；小腿是黑甲；头甲上一道竖红光。街上的兽不是巨兽缩小：底子是真动物的骨架。', DIM, F(22))
im.thumbnail((2600, 2600)); im.save(f'{OUT}/{PRE}vs_master06.jpg', quality=90)
print('composed')
