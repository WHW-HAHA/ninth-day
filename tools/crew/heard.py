# usage (from the project folder): python tools/crew/heard.py <item id> <PENDING number> <reply> <line for the decided list>
import io,json,re,sys
i,n,say,line=sys.argv[1:5]
p='docs/crew/review.json'; t=io.open(p,encoding='utf-8',newline='').read(); nl='\r\n' if '\r\n' in t else '\n'; d=json.loads(t); x=next(x for x in d if x['id']==i); x['reply']=say
import datetime   # no answer on the page since the last pictures: it was settled in chat, so it must not wait there any longer
v=[json.loads(l) for l in io.open('docs/crew/verdicts.jsonl',encoding='utf-8') if l.strip()]
if not any(a['id']==i and a['at']>=x.get('since','') for a in v): x['chat']=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z')
io.open(p,'w',encoding='utf-8',newline='').write(json.dumps(d,ensure_ascii=False,indent=2).replace('\n',nl)+nl)
p='docs/PENDING.md'; t=io.open(p,encoding='utf-8',newline='').read(); nl='\r\n' if '\r\n' in t else '\n'; s=t.replace('\r\n','\n'); m=re.sub(r'\n\| '+n+r' \|[^\n]*','',s,count=1); assert m!=s
io.open(p,'w',encoding='utf-8',newline='').write(m.replace('\n',nl))
p='docs/design/ninth-day/archive/pending-decided-2026-12-30.md'; t=io.open(p,encoding='utf-8',newline='').read(); nl='\r\n' if '\r\n' in t else '\n'; s=t.replace('\r\n','\n'); assert s.count('## 已经定的\n')==1
io.open(p,'w',encoding='utf-8',newline='').write(s.replace('## 已经定的\n','## 已经定的\n\n- '+n+' '+line+'\n',1).replace('\n',nl)); print('ok')
