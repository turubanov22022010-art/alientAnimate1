"""Preflight for new episodes. Technical indicators only, no semantic or speech certification."""
import subprocess as sp,json,sys,cv2 as cv,numpy as np,hashlib
from pathlib import Path
cv.setNumThreads(1)
def probe(f):
 return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',f]))['streams']
def check(f):
 v,a=probe(f)
 assert (v['width'],v['height'],v['r_frame_rate'],v['codec_name'],v['pix_fmt'])==(720,1280,'30/1','h264','yuv420p')
 assert (a['codec_name'],a['channels'],int(a['sample_rate']))==('aac',2,48000)
 assert abs(float(v['duration'])-float(a['duration']))<=1/30
 cap=cv.VideoCapture(str(f));prev=None;worst=still=n=0;black=[];h=hashlib.sha256()
 while True:
  ok,p=cap.read()
  if not ok:break
  h.update(p)
  small=cv.resize(p,(108,192),interpolation=cv.INTER_AREA)
  g=cv.cvtColor(small,cv.COLOR_BGR2GRAY)
  if g.mean()<5:black.append(n)
  still=still+1 if prev is not None and cv.absdiff(g,prev).mean()<.5 else 0
  worst=max(worst,still);prev=g;n+=1
 cap.release()
 print(f,n,'frames, dark',black[:10],'static',worst,'hash',h.hexdigest())
 assert n==int(v['nb_frames']) and not black and worst<=30
 sp.run(['ffmpeg','-xerror','-v','error','-i',f,'-map','0:a','-f','null','-'],check=True)
 return h.hexdigest()
p=Path(sys.argv[1])
assert check(p/'final.mp4')==check(p/'no-music.mp4')
