import sys,json,subprocess as sp
from analyze import analyze
for name in sys.argv[1:]:
 sp.run(['ffmpeg','-v','error','-xerror','-i',name,'-f','null','-'],check=True)
 r=analyze(name)
 json.dump(r,open(name+'.json','w'),ensure_ascii=False,indent=2)
 if r['media'][2:]!=[30,360] or not .01<r.get('peak',0)<1 or r['estimatedBPM']!=120:raise SystemExit('Showcase validation failed')
