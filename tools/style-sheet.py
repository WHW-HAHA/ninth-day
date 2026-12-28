# python tools/style-sheet.py <VER> : 把 style-shots.mjs 的图拼成新旧对比和眯眼图（C-084）。图在 docs/play/draft/style/。
import sys, os
from PIL import Image, ImageDraw, ImageFont
V = sys.argv[1] if len(sys.argv) > 1 else 'v1'; D = 'E:/last-street/docs/play/draft/style/'; F = ImageFont.truetype('C:/Windows/Fonts/msyh.ttc', 30)
def pair(name, a, b, la='旧', lb='新'):
    if not (os.path.exists(D + a) and os.path.exists(D + b)): return
    A, B = Image.open(D + a), Image.open(D + b); w, h = A.size; im = Image.new('RGB', (w * 2 + 12, h), '#000'); im.paste(A, (0, 0)); im.paste(B.resize((w, h)), (w + 12, 0)); d = ImageDraw.Draw(im)
    for x, t in ((16, la), (w + 28, lb)): d.rectangle((x - 6, 10, x + 56 + 30 * (len(t) - 1), 56), fill='#000'); d.text((x, 12), t, font=F, fill='#e9e2d0')
    im.save(D + name, quality=90); print(name)
for t in ('night', 'day'):
    for n in ('gate', 'tower', 'east', 'map'): pair(f'{V}_compare_{n}_{t}.jpg', f'{V}_cmp_{n}_{t}_old.jpg', f'{V}_cmp_{n}_{t}_new.jpg')
# 眯眼图：320 宽、灰度，放大四倍好看清
sq = [f'{V}_gate_n2_night.jpg', f'{V}_tower_night.jpg', f'{V}_roofs_half_night.jpg', f'{V}_gate_n2_day.jpg', f'{V}_roofs_half_day.jpg', f'{V}_map_half_night.jpg']
ims = [Image.open(D + f).convert('L').resize((320, 180), Image.LANCZOS) for f in sq if os.path.exists(D + f)]
if ims:
    sheet = Image.new('L', (320 * 3 + 8, 180 * 2 + 4), 0)
    for i, im in enumerate(ims): sheet.paste(im, ((i % 3) * 324, (i // 3) * 184))
    sheet.save(D + f'{V}_squint.png'); sheet.resize((sheet.width * 2, sheet.height * 2), Image.NEAREST).save(D + f'{V}_squint_x2.png'); print('squint')
