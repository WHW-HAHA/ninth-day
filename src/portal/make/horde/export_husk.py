# 第九日 · 把行尸压成档案页的那种文件（C-310）：步骤全是 ../export_fine.py 的，这里只给它一套设置，它的文件不用改。
#   FINE_OUT=输出目录 HUSK=…/husk-v2.blend C310=only:thin.lite  blender -b --factory-startup -t 4 -P export_husk.py -- husk_v2 walker.thin.lite
# 接页面的那一件把下面这行 OWN 抄进 export_fine.py 就行，这个文件可以不要。
import os
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'export_fine.py')
src = open(p, encoding='utf8').read()
at = src.index('name, ident = sys.argv')
own = '''OWN['runner_v4'] = {'reach': .7, 'grid': .001, 'flesh': True, 'calm': {'runner.fine', 'runner.lite'}}
OWN['husk_v2'] = {'reach': .7, 'grid': .0025, 'flesh': True, 'calm': {f'{k}.{q}' for k in ('thin', 'broad', 'fat') for q in ('fine', 'lite')}}      # 站在后面的，位置 2.5 毫米一格够了
'''
exec(compile(src[:at] + own + src[at:], os.path.abspath(p), 'exec'), {'__name__': '__main__', '__file__': os.path.abspath(p)})
