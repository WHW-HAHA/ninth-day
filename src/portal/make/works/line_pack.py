# C-274：把 line_anim.py 渲出来的小图修边、拼成几张大图（webp），写出网页要的数据。
# python -I line_pack.py <渲图目录> <输出目录> <缩放,名字;缩放,名字> <画质>
import json
import os
import sys
import numpy as np
from PIL import Image, ImageFilter
SRC, DST, SETS, QS = sys.argv[1], sys.argv[2], [s.split(',') for s in sys.argv[3].split(';')], [int(q) for q in sys.argv[4].split(',')]
os.makedirs(DST, exist_ok=True)
D = {}
for t in ('bg', 'travel', 'arm2', 'arm3', 'arm4'):
    D.update(json.load(open(f'{SRC}/{t}.json')))
W, H = D['W'], D['H']


def load(e):
    im = Image.open(f'{SRC}/{e[0]}.png').convert('RGBA')
    assert im.size == (e[3], e[4]), (e, im.size)
    a = np.asarray(im).astype(float) / 255
    dark = np.clip(1 - a[..., :3].max(-1) / .06, 0, 1)               # 纯影子：渲染里是线性的，网页按显示值叠，透明度要换算
    al = a[..., 3] * (1 - dark) + dark * (1 - (1 - a[..., 3]) ** (1 / 2.2))
    al[al < .02] = 0
    a[..., 3] = al
    if '.sh' in e[0]:                                                # 影子只有透明度：去掉很淡的噪点，抹平一点，压到 24 级
        a[..., :3] = 0
        im = Image.fromarray((np.clip((al - .05) / .95, 0, 1) * 255).astype('uint8')).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
        a[..., 3] = np.round(np.asarray(im) / 255 * 24) / 24
    return trim(e, Image.fromarray((a * 255 + .5).astype('uint8'), 'RGBA'))


def trim(e, im):
    b = im.getchannel('A').getbbox() or (0, 0, 2, 2)
    return im.crop(b), e[1] + b[0], e[2] + b[1]


def entries(o):
    if isinstance(o, dict):
        for v in o.values():
            yield from entries(v)
    elif isinstance(o, list):
        if len(o) == 5 and isinstance(o[0], str):
            yield o
        else:
            for v in o:
                yield from entries(v)


group = lambda n: 'bg' if n == 'bg' else 'slat' if n.startswith('slat') else 'car' if n.startswith(('tank', 'painted')) else 'feed' if n.startswith(('cart', 'feed')) else 'shade' if '.sh' in n else n.split('.')[0]
E = {e[0]: e for e in entries(D) if e}
for (scale, name), Q in zip(SETS, QS):
    scale = float(scale)
    sheets, where, total, mp = {}, {}, 0, 0
    for n, e in E.items():
        g = group(n)
        im, x, y = (Image.open(f'{SRC}/{n}.png').convert('RGB'), e[1], e[2]) if g in ('bg', 'slat') else load(e)
        k = scale * (.36 if g == 'shade' else 1)
        w, h = max(1, round(im.width * k)), max(1, round(im.height * k))
        if (w, h) != im.size:
            im = im.resize((w, h), Image.LANCZOS) if im.mode == 'RGB' else Image.fromarray(np.asarray(im.convert('RGBa').resize((w, h), Image.LANCZOS))).convert('RGBA') if False else im.convert('RGBa').resize((w, h), Image.LANCZOS).convert('RGBA')
        sheets.setdefault(g, []).append((n, im, x, y, k))
    for g, items in sheets.items():
        items.sort(key=lambda t: -t[1].height)
        SW = max(max(i[1].width for i in items) + 2, 2048 if g not in ('bg', 'slat') else 0)
        x = y = row = 0
        put = []
        for n, im, ox, oy, k in items:
            if x + im.width > SW:
                x, y, row = 0, y + row + 2, 0
            put.append((im, x, y))
            where[n] = [g, x, y, im.width, im.height, round(ox, 1), round(oy, 1), round(1 / k, 4)]
            x, row = x + im.width + 2, max(row, im.height)
        S = Image.new('RGB' if g in ('bg', 'slat') else 'RGBA', (SW, y + row))
        for im, a, b in put:
            S.paste(im, (a, b))
        f = f'{DST}/{name}_{g}.webp'
        S.save(f, 'WEBP', quality=(93 if name == 'd' else 86) if g == 'bg' else 40 if g == 'shade' else Q, alpha_quality=88 if name == 'd' else 70, method=6)
        total += os.path.getsize(f)
        mp += S.width * S.height
        print(name, g, len(items), S.size, round(os.path.getsize(f) / 1024, 1), 'KB')

    def swap(o):
        if isinstance(o, dict):
            return {k: swap(v) for k, v in o.items()}
        if isinstance(o, list):
            return where[o[0]] if len(o) == 5 and isinstance(o[0], str) else [swap(v) for v in o]
        return o
    js = f'window.LINE_{name}=' + json.dumps(swap(D), separators=(',', ':')) + ';'
    open(f'{DST}/{name}.js', 'w').write(js)
    import gzip
    print(name, 'images', round(total / 1024), 'KB  data', round(len(js) / 1024), 'KB gz', round(len(gzip.compress(js.encode())) / 1024), 'KB  pixels', round(mp / 1e6, 1), 'MP')
