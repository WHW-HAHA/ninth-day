# python tools/hud-font.py — 把对局界面的两种字体打进 src/ui/fonts.js（base64，file:// 也能用）。src/game/text.js 的字改了就重跑，再 node build.mjs。
# 做法和门户一样（tools/portal-font.py，来源和许可见 src/portal/FONTS.md）：宋体只取 text.js 的 serif() 列出的字，字重 900；窄体取 ASCII 和几个符号，字重 500、700。
# 需要 .tmp/py 里的 fontTools 和 brotli：pip install --target E:\last-street\.tmp\py fonttools brotli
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

# text.js reads the address: once by night, once by day, so the words of both are in
js = "globalThis.location = { search: process.argv[1] }; globalThis.document = { getElementById: () => ({}) }; globalThis.localStorage = { getItem: () => null }; import('./src/game/text.js').then(m => process.stdout.write(JSON.stringify(m.serif())))"
chars = ''.join(sorted(set(''.join(json.loads(subprocess.run(['node', '-e', js, q], cwd=ROOT, capture_output=True, check=True, encoding='utf-8').stdout) for q in ('', '?time=day')))))
out, report = [], {'serif': chars, 'bytes': {}}
for name, (data, missing) in (('SERIF', pack(SERIF, chars, ['kern'], 900)), ('COND5', pack(COND % 'Medium', SIGNS, ['kern', 'tnum'])), ('COND7', pack(COND % 'Bold', SIGNS, ['kern', 'tnum']))):
    if missing: print('not in the font:', name, ''.join(missing).encode('unicode_escape').decode())
    report['bytes'][name] = len(data); out.append("export const %s = '%s';" % (name, base64.b64encode(data).decode()))
with open(os.path.join(ROOT, 'src', 'ui', 'fonts.js'), 'w', encoding='utf-8', newline='\n') as f: f.write('// Made by tools/hud-font.py. Do not edit. Noto Serif SC 900 (subset) and Barlow Condensed 500/700, both SIL OFL 1.1: src/portal/FONTS.md\n' + '\n'.join(out) + "\nexport const CHARS = %s;\n" % json.dumps(chars, ensure_ascii=False))
with open(os.path.join(ROOT, 'src', 'ui', 'fonts.json'), 'w', encoding='utf-8', newline='\n') as f: json.dump(report, f, ensure_ascii=False, indent=1)
print(len(chars), 'serif characters;', ', '.join('%s %.1f KB' % (k, v / 1024) for k, v in report['bytes'].items()))
