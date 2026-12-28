# python tools/portal-font.py — packs the portal's two typefaces into src/portal/fonts.css (base64, so the page works from file://). Run it again whenever the wording in src/portal/text.js changes.
# Serif: only the characters serif() in text.js lists, weight 900. Condensed: ASCII and a few signs, weights 500 and 700. Sources and licences: src/portal/FONTS.md.
# Needs fontTools and brotli in .tmp/py:  pip install --target E:\last-street\.tmp\py fonttools brotli
import base64, io, json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, '.tmp', 'py'))
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

SERIF = os.environ.get('SERIF', r'C:\Windows\Fonts\NotoSerifSC-VF.ttf'); COND = os.path.join(ROOT, '.tmp', 'fonts', 'BarlowCondensed-%s.ttf')
SIGNS = ''.join(map(chr, range(32, 127))) + '·×−–—°’“”'

def pack(path, chars, features, weight=None):
    font = TTFont(path, lazy=True); missing = [c for c in chars if ord(c) not in font.getBestCmap()]
    o = subset.Options(); o.layout_features = features; o.hinting = False; o.desubroutinize = True; o.name_IDs = [0, 1, 2, 13, 14]; o.notdef_outline = True
    s = subset.Subsetter(o); s.populate(text=chars); s.subset(font)
    if weight: buf = io.BytesIO(); font.save(buf); font = instancer.instantiateVariableFont(TTFont(io.BytesIO(buf.getvalue())), {'wght': weight})
    font.flavor = 'woff2'; out = io.BytesIO(); font.save(out); return out.getvalue(), missing

js = "import('./src/portal/text.js').then(m => process.stdout.write(JSON.stringify(m.serif())))"
chars = json.loads(subprocess.run(['node', '-e', js], cwd=ROOT, capture_output=True, check=True, encoding='utf-8').stdout)
faces, report = [], {'serif': chars, 'bytes': {}}
for name, family, weight, (data, missing) in (('serif', 'LS Serif', 900, pack(SERIF, chars, ['kern'], 900)), ('cond500', 'LS Cond', 500, pack(COND % 'Medium', SIGNS, ['kern', 'tnum'])), ('cond700', 'LS Cond', 700, pack(COND % 'Bold', SIGNS, ['kern', 'tnum']))):
    if missing: print('not in the font:', name, ''.join(missing).encode('unicode_escape').decode())
    report['bytes'][name] = len(data); faces.append('@font-face{font-family:"%s";font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format("woff2")}' % (family, weight, base64.b64encode(data).decode()))
with open(os.path.join(ROOT, 'src', 'portal', 'fonts.css'), 'w', encoding='utf-8', newline='\n') as f: f.write('/* Made by tools/portal-font.py. Do not edit. Noto Serif SC and Barlow Condensed, both SIL OFL 1.1: src/portal/FONTS.md */\n' + '\n'.join(faces) + '\n')
with open(os.path.join(ROOT, 'src', 'portal', 'fonts.json'), 'w', encoding='utf-8', newline='\n') as f: json.dump(report, f, ensure_ascii=False, indent=1)
print(len(chars), 'serif characters;', ', '.join('%s %.1f KB' % (k, v / 1024) for k, v in report['bytes'].items()))
