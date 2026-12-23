"""Re-time a WORK COPY of the 90-shot canvas study against the released narration."""
from pathlib import Path
import re,sys,json,shutil
root=Path(__file__).resolve().parents[1]
dst=Path(sys.argv[1])
ref=root/'references'/'FourPixels-Arcades'
dst.mkdir()
base=root/'FourPixels'
for f in ['art0.png','art1.png','art2.png','peak.png','heavy.ttf','OFL.txt','Notes.md','story']:
 shutil.copy(base/f,dst/f)
(dst/'build').mkdir()
shots=json.loads((base/'shots.json').read_text())
def frames(t):
 h,m,s,ms=map(int,re.split('[:,]',t))
 return round(((h*60+m)*60+s+ms/1000)*30)
def norm(s):return re.sub(r'[^а-яa-z0-9]','',s.lower().replace('ё','е'))
blocks=re.split(r'\n\s*\n',(ref/'FourPixels.srt').read_text().strip())
assert len(blocks)==len(shots)==90
end=0
for shot,block in zip(shots,blocks):
 i,t,*text=block.splitlines();f,g=map(frames,t.split(' --> '))
 assert int(i)==shot['i']+1 and f==end and 0<g-f<=30 and norm(shot['t'])==norm(' '.join(text)),(i,shot,block)
 shot.update(t=' '.join(text),f=f,n=g-f)
 end=g
assert end==1765,end
(dst/'shots.json').write_text(json.dumps(shots,ensure_ascii=False,indent=2))
(dst/'film.js').write_text((base/'film.js').read_text().replace('F/1824',f'F/{end}').replace('for(let o of shots){for(let j=0','for(let o of shots.slice(+process.argv[2],+process.argv[2]+22)){for(let j=0'))
shutil.copy(ref/'FourPixels.srt',dst/'FourPixels.srt')
print('Approved SRT groups',len(shots),'frames',end)
