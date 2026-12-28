# python tools/models-sheet.py <rawDir> <outDir> : game crops -> crop + 4x enlargement; keeps close views as they are
import sys, os
from PIL import Image
raw, out = sys.argv[1:3]
for f in sorted(os.listdir(raw)):
    if not f.endswith('.png'): continue
    im = Image.open(os.path.join(raw, f)).convert('RGB'); n = f[:-4]
    if n.endswith('_game'):
        big = im.resize((im.width * 4, im.height * 4), Image.BICUBIC); s = Image.new('RGB', (big.width + im.width + 12, big.height), '#202428')
        s.paste(im, (0, 0)); s.paste(big, (im.width + 12, 0)); im = s
    im.save(os.path.join(out, n + '.jpg'), quality=92)
