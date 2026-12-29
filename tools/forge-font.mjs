// node tools/forge-font.mjs — packs the two typefaces of the works page into src/forge/fonts.css. Run it again after changing a word that is set in the serif (serif() in src/forge/text.js). Same fonts and licences as the portal: src/portal/FONTS.md. Needs python with fontTools and brotli in .tmp/py.
import { spawnSync } from 'node:child_process'; import { resolve } from 'node:path'; import { fileURLToPath } from 'node:url'; import { serif } from '../src/forge/text.js';
const root = resolve(fileURLToPath(new URL('..', import.meta.url))), py = String.raw`
import base64, io, json, os, sys
root = sys.argv[1]; sys.path.insert(0, os.path.join(root, '.tmp', 'py'))
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
job = json.loads(sys.stdin.buffer.read().decode('utf-8')); cond = os.path.join(root, '.tmp', 'fonts', 'BarlowCondensed-%s.ttf')
def pack(path, chars, features, weight=None):
    font = TTFont(path, lazy=True); missing = [c for c in chars if ord(c) not in font.getBestCmap()]
    o = subset.Options(); o.layout_features = features; o.hinting = False; o.desubroutinize = True; o.name_IDs = [0, 1, 2, 13, 14]; o.notdef_outline = True
    s = subset.Subsetter(o); s.populate(text=chars); s.subset(font)
    if weight: buf = io.BytesIO(); font.save(buf); font = instancer.instantiateVariableFont(TTFont(io.BytesIO(buf.getvalue())), {'wght': weight})
    font.flavor = 'woff2'; out = io.BytesIO(); font.save(out); return out.getvalue(), missing
faces = []
for name, family, weight, (data, missing) in (('serif', 'LS Serif', 900, pack(os.environ.get('SERIF', r'C:\Windows\Fonts\NotoSerifSC-VF.ttf'), job['serif'], ['kern'], 900)), ('cond500', 'LS Cond', 500, pack(cond % 'Medium', job['signs'], ['kern', 'tnum'])), ('cond700', 'LS Cond', 700, pack(cond % 'Bold', job['signs'], ['kern', 'tnum']))):
    print(name, '%.1f KB' % (len(data) / 1024), 'missing: ' + ascii(''.join(missing)) if missing else '')
    faces.append('@font-face{font-family:"%s";font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format("woff2")}' % (family, weight, base64.b64encode(data).decode()))
with open(os.path.join(root, 'src', 'forge', 'fonts.css'), 'w', encoding='utf-8', newline='\n') as f: f.write('/* Made by tools/forge-font.mjs. Do not edit. Noto Serif SC and Barlow Condensed, both SIL OFL 1.1: src/portal/FONTS.md. Serif characters: */\n/*! ' + job['serif'].replace('*/', '') + ' */\n' + '\n'.join(faces) + '\n')
`;
let signs = '·×−–—°’“”'; for (let c = 32; c < 127; c++) signs += String.fromCharCode(c);
const r = spawnSync('python', ['-c', py, root], { input: JSON.stringify({ serif: serif(), signs }), encoding: 'utf8' }); process.stdout.write(r.stdout ?? ''); if (r.status) { console.error(r.stderr); process.exit(1); } console.log([...serif()].length, 'serif characters');
