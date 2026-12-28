# python tools/arsenal-glyphs.py  -> src/art/make/arsenal-glyphs.js (the big numbers on the arsenal vehicles). TOL, TOLD: how coarse the outlines are (thousandths of the em); FAT: how much the horizontal strokes are thickened. Defaults are the ones in use.
import io, json, os, sys, math
ROOT = r'E:\last-street'; sys.path.insert(0, os.path.join(ROOT, '.tmp', 'py'))
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.recordingPen import DecomposingRecordingPen
SERIF = os.environ.get('SERIF', r'C:\Windows\Fonts\NotoSerifSC-VF.ttf'); COND = os.path.join(ROOT, '.tmp', 'fonts', 'BarlowCondensed-Bold.ttf')
TOL = float(os.environ.get('TOL', '11')); TOLD = float(os.environ.get('TOLD', '9'))
def area(p): return sum(p[i][0]*p[(i+1)%len(p)][1] - p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p))) / 2
def load(path, chars, weight=None):
    font = TTFont(path); o = subset.Options(); o.hinting = False; o.desubroutinize = True; o.notdef_outline = True; o.layout_features = []
    s = subset.Subsetter(o); s.populate(text=chars); s.subset(font)
    if weight: buf = io.BytesIO(); font.save(buf); font = instancer.instantiateVariableFont(TTFont(io.BytesIO(buf.getvalue())), {'wght': weight})
    return font
def flat(font, ch, steps=6):
    gs = font.getGlyphSet(); name = font.getBestCmap()[ord(ch)]; pen = DecomposingRecordingPen(gs); gs[name].draw(pen); cs = []; cur = None
    def q(p0, p1, p2, t): return ((1-t)**2*p0[0]+2*t*(1-t)*p1[0]+t*t*p2[0], (1-t)**2*p0[1]+2*t*(1-t)*p1[1]+t*t*p2[1])
    def c(p0, p1, p2, p3, t): u = 1-t; return (u**3*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t**3*p3[0], u**3*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t**3*p3[1])
    for op, a in pen.value:
        if op == 'moveTo': cur = [a[0]]; cs.append(cur)
        elif op == 'lineTo': cur.append(a[0])
        elif op == 'qCurveTo':
            pts = [cur[-1]] + list(a)
            # implied on-curve points
            p0 = pts[0]
            for i in range(1, len(pts) - 1):
                p1 = pts[i]; p2 = pts[i+1] if i == len(pts) - 2 else ((pts[i][0]+pts[i+1][0])/2, (pts[i][1]+pts[i+1][1])/2)
                for s in range(1, steps+1): cur.append(q(p0, p1, p2, s/steps))
                p0 = p2
        elif op == 'curveTo':
            p0 = cur[-1]
            for s in range(1, steps+1): cur.append(c(p0, a[0], a[1], a[2], s/steps))
    return [k for k in cs if len(k) > 2], gs[name].width
def dp(pts, tol):
    # closed polygon Douglas-Peucker: split at the two farthest points
    n = len(pts)
    if n < 5: return pts
    i0 = 0; i1 = max(range(n), key=lambda i: (pts[i][0]-pts[0][0])**2 + (pts[i][1]-pts[0][1])**2)
    def rec(seg):
        if len(seg) < 3: return seg
        a, b = seg[0], seg[-1]; dx, dy = b[0]-a[0], b[1]-a[1]; L = math.hypot(dx, dy) or 1e-9; best, bi = 0, -1
        for i in range(1, len(seg)-1):
            d = abs((seg[i][0]-a[0])*dy - (seg[i][1]-a[1])*dx) / L
            if d > best: best, bi = d, i
        if best <= tol: return [a, b]
        l = rec(seg[:bi+1]); r = rec(seg[bi:]); return l[:-1] + r
    a = rec(pts[i0:i1+1]); b = rec(pts[i1:] + [pts[0]]); return a[:-1] + b[:-1]
def fatten(p, d):
    # thicken horizontal strokes only: each corner moves up or down by d times the y part of its outward normal
    n = len(p); A = area(p); sg = 1 if A > 0 else -1; out = []
    for i in range(n):
        a, b, c = p[i-1], p[i], p[(i+1) % n]; e1 = (b[0]-a[0], b[1]-a[1]); e2 = (c[0]-b[0], c[1]-b[1]); l1 = math.hypot(*e1) or 1e-9; l2 = math.hypot(*e2) or 1e-9
        # outward normal of a CCW polygon edge (dx,dy) is (dy,-dx)
        ny = (-e1[0]/l1 - e2[0]/l2) * sg; m = max(-1, min(1, ny))
        out.append((b[0], b[1] + d * m))
    return out
out = {}; total = {}
FAT = float(os.environ.get('FAT', '11'))
for path, chars, w, tol, fat in ((SERIF, '中美俄', 900, TOL, FAT), (COND, '0123456789', None, TOLD, 0)):
    font = load(path, chars, w); upm = font['head'].unitsPerEm
    for ch in chars:
        cs, adv = flat(font, ch); res = []
        for k in cs:
            if k[0] == k[-1]: k = k[:-1]
            s = dp(k, tol * upm / 1000)
            if fat and len(s) >= 3: s = fatten(s, fat * upm / 1000)
            if len(s) >= 3 and abs(area(s)) > (upm*0.012)**2: res.append([[round(x*100/upm, 1), round(y*100/upm, 1)] for x, y in s])
        tris = sum(len(k) for k in res) + 2 * sum(1 for k in res if area(k) > 0) * 0 - 2   # rough
        out[ch] = {'adv': round(adv*100/upm, 1), 'c': res}; total[ch] = (sum(len(k) for k in res), len(res))
json.dump(out, open(os.path.join(ROOT, '.tmp', 'arsenal', 'glyphs.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print({k.encode('unicode_escape').decode(): v for k, v in total.items()})
# the data file the generators read
rows = []
for ch, g in out.items():
    rows.append("  %s: [%d, [%s]]," % (json.dumps(ch, ensure_ascii=False), round(g['adv']*10), ', '.join('[' + ','.join(str(round(v*10)) for p in c for v in p) + ']' for c in g['c'])))
head = '''// 末街 · 军械体系的标记字形（大字车号用）。由 tools/arsenal-glyphs.py 从字体轮廓生成，不要手改；做法和许可见 src/portal/FONTS.md。
// 汉字：思源宋体 Noto Serif SC 字重 900，横画加粗 %g‰（刷在车顶上、十几个像素高也要读得出）；数字：Barlow Condensed Bold。都是 SIL OFL 1.1。
// 一个字 = [字宽, [轮廓…]]，轮廓是 x,y 交替的整数，单位是字身的千分之一，y 向上，基线在 0。顺时针的是笔画，逆时针的是笔画里的洞。
export const GLYPHS = {
''' % FAT
open(os.path.join(ROOT, 'src', 'art', 'make', 'arsenal-glyphs.js'), 'w', encoding='utf-8', newline='\n').write(head + '\n'.join(rows) + '\n};\n')
