# python tools/montage.py out.jpg cols cellWidth a.jpg b.jpg ...   quick side-by-side for reviewing
import sys
from PIL import Image
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); ims = [Image.open(f).convert('RGB') for f in sys.argv[4:]]
ims = [i.resize((w, round(i.height * w / i.width)), Image.LANCZOS) for i in ims]; rows = [ims[i:i + cols] for i in range(0, len(ims), cols)]
H = [max(i.height for i in r) for r in rows]; s = Image.new('RGB', (cols * w, sum(H))); y = 0
for r, h in zip(rows, H):
    for x, i in enumerate(r): s.paste(i, (x * w, y))
    y += h
s.save(out, quality=90)
