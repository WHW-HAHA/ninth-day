# python src/portal/dossier/font.py — the few serif characters that only the two showrooms use, as a second file of the portal's serif face (src/portal/dossier/fonts.css, loaded with them). Run it after changing names in text.js here, or after tools/portal-font.py.
import base64, importlib.util, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
src = open(os.path.join(ROOT, 'tools', 'portal-font.py'), encoding='utf-8').read().split("\njs = ")[0]      # its pack() and its paths, without making its files
env = {'__file__': os.path.join(ROOT, 'tools', 'portal-font.py'), '__name__': 'font'}; exec(compile(src, 'portal-font.py', 'exec'), env)
js = "Promise.all([import('./src/portal/dossier/text.js'),import('./src/portal/text.js')]).then(([d,p]) => { const o = d.serif() + Object.values(p.TEXT).flatMap(t => ['cn','us','ru'].map(k => t.arsenal[k].name + t.arsenal[k].line)).join('') + Object.values(p.TEXT).map(t => t.nav.foes + t.nav.arsenal).join(''); process.stdout.write(JSON.stringify([...new Set(o)].join(''))) })"
want = json.loads(subprocess.run(['node', '-e', js], cwd=ROOT, capture_output=True, check=True, encoding='utf-8').stdout); have = json.load(open(os.path.join(ROOT, 'src', 'portal', 'fonts.json'), encoding='utf-8'))['serif']
chars = ''.join(sorted(c for c in want if c not in have and c >= ' ')); data, missing = env['pack'](env['SERIF'], chars, ['kern'], 900)
if missing: print('not in the font:', ''.join(missing).encode('unicode_escape').decode())
rng = ','.join('U+%X' % ord(c) for c in chars)
with open(os.path.join(HERE, 'fonts.css'), 'w', encoding='utf-8', newline='\n') as f: f.write('/* Made by src/portal/dossier/font.py. Do not edit. Noto Serif SC, SIL OFL 1.1: src/portal/FONTS.md */\n@font-face{font-family:"LS Serif";font-weight:900;font-display:swap;unicode-range:%s;src:url(data:font/woff2;base64,%s) format("woff2")}\n' % (rng, base64.b64encode(data).decode()))
json.dump({'serif': chars}, open(os.path.join(HERE, 'fonts.json'), 'w', encoding='utf-8', newline='\n'), ensure_ascii=False); print(len(chars), 'characters,', len(data), 'bytes')
