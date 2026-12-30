# usage (from the project folder): python tools/crew/add.py item.json  -> puts the item on top of the review page list and a row on top of PENDING
import io,json,sys
it=json.load(io.open(sys.argv[1],encoding='utf-8')); row=it.pop('_row')
p='docs/crew/review.json'; t=io.open(p,encoding='utf-8',newline='').read(); nl='\r\n' if '\r\n' in t else '\n'; d=json.loads(t)
assert it['id'] not in [x['id'] for x in d]
import os
for q in it['pics']: assert os.path.exists(q['f']),q['f']
import datetime; it['since']=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')   # always now, in UTC: a time in the future throws the owner's answers away
d.insert(0,it); io.open(p,'w',encoding='utf-8',newline='').write(json.dumps(d,ensure_ascii=False,indent=2).replace('\n',nl)+nl)
p='docs/PENDING.md'; t=io.open(p,encoding='utf-8',newline='').read(); nl='\r\n' if '\r\n' in t else '\n'
h='| 编号 | 要定的事 | 推荐 | 来源 |'+nl+'|---|---|---|---|'+nl; assert t.count(h)>=1
io.open(p,'w',encoding='utf-8',newline='').write(t.replace(h,h+row+nl,1)); print('ok')
