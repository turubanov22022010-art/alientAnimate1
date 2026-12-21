"""Decode every frame, checking continuous ad coverage and the exact cut boundaries."""
from pathlib import Path
import subprocess as sp
import sys
import os
import numpy as np
os.chdir('build')
classes=sys.argv[1] if len(sys.argv)>1 else 'test'
def ff(*opts):
 return sp.check_output(['ffmpeg','-hide_banner','-nostdin','-v','error','-y',*map(str,opts)])
def frames(file):
 raw=ff('-i',file,'-an','-vf','crop=30:22:220:222,format=rgb24','-fps_mode','passthrough','-f','rawvideo','-')
 return np.frombuffer(raw,np.uint8).reshape(-1,22,30,3).mean(axis=(1,2))
def rnd(x):return int(x+.5)
for sec,fps,adfps,mode in [(4,30,30,'odd'),(4,30,30,'even'),(4,60,30,'even'),(4,30,60,'odd'),(4,60,30,''),(4,30,60,''),(4,60000/1001,24000/1001,'vfr'),(4,30,25,'vfr'),(4,25,24,''),(4,29.97002997,15,''),(81,30,15,'')]:
 w,h=320,360
 # Blue base, red center of an animated ad, green exterior. Center of ad at 72%,65%.
 ff('-f','lavfi','-i',f'color=blue:{w}x{h}:r={fps}:d={sec}','-c:v','libx264','-preset','ultrafast','base-test.mp4')
 vf=f"color=0x00ff00:160x120:r={adfps}:d=1.5,drawbox=x=40:y=30:w=80:h=60:c=red:t=fill,drawbox=x=48:y=35:w=64:h=6:c=white:t=fill:enable='lt(mod(n,6),3)'"
 repair=mode in ('odd','even')
 if repair:
  vf+=f",drawbox=x=0:y=0:w=iw:h=ih:c=0x00ff00:t=fill:enable='eq(mod(n,2),{int(mode=='odd')})'"
 if mode=='vfr':vf+=",select='not(eq(mod(n,5),3))'"
 ff('-f','lavfi','-i',vf,'-fps_mode','vfr','-c:v','libx264','ad-test.mp4')
 if classes=="baseline" and not repair:break
 for pre in (False,True):
  sp.run(['java','-cp',classes,'Runner','base-test.mp4','ad-test.mp4','out-test.mp4',str(w),str(h),str(sec),str(fps),'false','false',str(pre).lower(),'test-matte.raw',str(repair).lower()],check=True)
  c=frames('out-test.mp4')
  rate=min(fps,30) if pre else fps
  n=rnd(1.5*rate)
  cuts=[1] if pre else [rnd(sec*fps/2)] if sec<=80 else [rnd(30*fps),rnd(60*fps)+n]
  length=(2 if pre else rnd(sec*rate))+len(cuts)*n
  want=np.zeros(length,dtype=bool)
  for s in cuts:want[s:s+n]=True
  assert len(c)==length,(len(c),length)
  missing=np.where(want & (c[:,0]<180))[0]
  extra=np.where(~want & (c[:,2]<180))[0]
  print(f"{sec}s {fps:.3f}/{adfps:.3f} {mode} {'preview' if pre else 'export'}: {want.sum()} ad frames, missing={len(missing)}, spill={len(extra)}",flush=True)
  if classes=='baseline' and repair: continue
  assert not len(missing) and not len(extra),(missing[:20],extra[:20])
