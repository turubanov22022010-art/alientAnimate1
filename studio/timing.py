import json,sys,re,math
from sound import synth
def cues(data,fps=30):
 if 'characters' in data:
  raw=''.join(data['characters'])
  raw=re.sub(r'\[[^]]*\]',lambda m:' '*len(m.group()),raw)
  words=[(m.group(),data['character_start_times_seconds'][m.start()],data['character_end_times_seconds'][m.end()-1]) for m in re.finditer(r'\S+',raw)]
 else:words=[(w['word'],w['start'],w['end']) for w in data['word_segments']]
 result=[]
 for i,(s,a,b) in enumerate(words):
  if not 0<=a<b or (i and a<words[i-1][1]):raise ValueError('alignment')
  style='hit' if s.endswith('!') or s.isupper() or re.search(r'\d',s) else 'sweep' if i and a-words[i-1][2]>.35 else 'tick' if len(s)>7 else None
  result.append(dict(word=s,frame=round(a*fps),end=max(round(a*fps)+1,math.ceil(b*fps)),effect=style))
 return result
if __name__=='__main__':
 rows=cues(json.load(open(sys.argv[1])))
 synth([(r['frame']/30,r['effect'],0) for r in rows if r['effect']],rows[-1]['end']/30+.5,sys.argv[2])
 print(json.dumps(rows,ensure_ascii=False))
