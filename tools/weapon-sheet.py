# 把几张截图拼成一张：python weapon-sheet.py 输出.jpg 图1 图2 …（两列；只有一张就原样存）
import sys
from PIL import Image
out, files = sys.argv[1], sys.argv[2:]
ims = [Image.open(f).convert('RGB') for f in files]
if len(ims) == 1: ims[0].save(out, quality=90)
else:
    w, h = ims[0].size; tw = 1200; th = round(tw * h / w); rows = (len(ims) + 1) // 2; s = Image.new('RGB', (tw * 2 + 6, (th + 6) * rows - 6), 'white')
    for i, im in enumerate(ims): s.paste(im.resize((tw, th), Image.LANCZOS), ((i % 2) * (tw + 6), (i // 2) * (th + 6)))
    s.save(out, quality=88)
