// node tools/style-font.mjs : 把标记图集用的两种字体做成子集，写进 src/art/make/style-font.js（base64，游戏页是 file://，不能 fetch）。
// 字表在 src/art/make/style-glyphs.js，改了字表就重跑。字体和门户一样：思源宋体 900（汉字）、Barlow Condensed Bold（数字和拉丁字母），都是 SIL OFL 1.1，来源见 src/portal/FONTS.md。
// 需要 .tmp/py 里的 fontTools 和 brotli：pip install --target E:\last-street\.tmp\merge1\.tmp\py fonttools brotli
import { spawnSync } from 'node:child_process'; import { writeFileSync } from 'node:fs'; import { gzipSync } from 'node:zlib';
import { HANZI, LATIN } from '../src/art/make/style-glyphs.js';
const py = `
import base64, io, json, os, sys
sys.path.insert(0, os.path.join(os.getcwd(), '.tmp', 'py'))
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
def pack(path, chars, weight=None):
    font = TTFont(path, lazy=True); missing = [c for c in chars if ord(c) not in font.getBestCmap()]
    o = subset.Options(); o.layout_features = []; o.hinting = False; o.desubroutinize = True; o.name_IDs = [1, 2]; o.notdef_outline = False; o.glyph_names = False
    s = subset.Subsetter(o); s.populate(text=chars); s.subset(font)
    if weight: buf = io.BytesIO(); font.save(buf); font = instancer.instantiateVariableFont(TTFont(io.BytesIO(buf.getvalue())), {'wght': weight})
    font.flavor = 'woff2'; out = io.BytesIO(); font.save(out); return base64.b64encode(out.getvalue()).decode(), ''.join(missing)
a = json.loads(sys.stdin.read())
print(json.dumps({'serif': pack(os.environ.get('SERIF', r'C:\\Windows\\Fonts\\NotoSerifSC-VF.ttf'), a['hanzi'], 900), 'cond': pack(os.path.join('.tmp', 'fonts', 'BarlowCondensed-Bold.ttf'), a['latin'])}))
`;
const r = spawnSync('python', ['-c', py], { input: JSON.stringify({ hanzi: HANZI, latin: LATIN }).replace(/[\u0080-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')), encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status) throw new Error(r.stderr);
const { serif, cond } = JSON.parse(r.stdout); for (const [n, [, miss]] of Object.entries({ serif, cond })) if (miss) console.log('字体里没有：', n, miss);
const js = `// tools/style-font.mjs 生成，不要手改。思源宋体 Noto Serif SC 900 和 Barlow Condensed Bold 的子集（woff2，base64），SIL OFL 1.1，见 src/portal/FONTS.md。\nexport const SERIF = '${serif[0]}';\nexport const COND = '${cond[0]}';\n`;
writeFileSync('src/art/make/style-font.js', js);
console.log(`汉字 ${[...HANZI].length} 个，西文 ${[...LATIN].length} 个；宋体 ${(serif[0].length * 0.75 / 1024).toFixed(1)} KB，窄体 ${(cond[0].length * 0.75 / 1024).toFixed(1)} KB；style-font.js gzip 后 ${(gzipSync(js).length / 1024).toFixed(1)} KB`);
