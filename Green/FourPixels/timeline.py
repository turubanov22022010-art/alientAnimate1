import json,re
lines=[l.strip().split(' ',1) for l in open('story')]
assert re.findall(r'\w+',re.sub(r'\[.*?\]','',open('voice.txt').read()).lower())==re.findall(r'\w+',' '.join(t for _,t in lines).lower())
def ts(i):
 t=round(i*1000/30)
 return f'00:{t//60000:02d}:{t//1000%60:02d},{t%1000:03d}'
shots=[];f=0
for i,(k,t) in enumerate(lines):
 n=round(11+len(t)*.63+len(t.split())*1.1+3*(t[-1] in '.,?!…'))
 if k in 'XQ' or t in ['Он тебя','Изнутри.','Скромник.','плакать.','сработали.','на сетчатку.','уже заметил.']:n+=6
 n=min(30,n)
 shots.append(dict(i=i,k=k,t=t.upper(),f=f,n=n))
 f+=n
print(len(shots),f,f/30)
json.dump(shots,open('shots.json','w'),ensure_ascii=False,indent=1)
with open('FourPixels.srt','w') as o:
 for a in shots:print(a['i']+1,ts(a['f'])+' --> '+ts(a['f']+a['n']),a['t'],'',sep='\n',file=o)
