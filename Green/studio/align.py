"""Align approved subtitle groups to reviewed word starts. Re-time picture independently."""
import sys,json,re,math
from pathlib import Path
src,groups,out=map(Path,sys.argv[1:4])
words=json.loads(src.read_text())
key=lambda s:re.sub('[^0-9а-яa-z]','',s.lower().replace('ё','е'))
idx=0;events=[]
for line in groups.read_text().splitlines():
 if not line.strip():continue
 a=line.strip().split();w=words[idx:idx+len(a)]
 if len(a)>3 or len(w)!=len(a) or any(key(t)!=key(q['word']) for t,q in zip(a,w)):
  raise ValueError(f'Check group {line} at word {idx}: {w}')
 frames=[round(q['start']*30) for q in w]
 if sorted(frames)!=frames or (events and events[-1]['start']>=frames[0]):raise ValueError(line)
 events.append(dict(start=frames[0],text=line.strip().upper(),at=[i-frames[0] for i in frames]))
 idx+=len(a)
if idx!=len(words):raise ValueError('Uncaptioned words')
def ts(f):
 n=round(f*1000/30);return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02},{n%1000:03}'
out.mkdir(parents=True,exist_ok=True)
with (out/'captions.srt').open('w') as dst:
 for i,e in enumerate(events):
  end=events[i+1]['start'] if i+1<len(events) else math.ceil(words[-1]['end']*30)
  e['n']=end-e['start']
  if e['n']<=max(e['at']):raise ValueError(e)
  if e['n']>30:print('Add insert or split group',i+1,e)
  print(i+1,ts(e['start'])+' --> '+ts(end),e['text'],'',sep='\n',file=dst)
json.dump(events,open(out/'timing.json','w'),ensure_ascii=False,indent=2)
