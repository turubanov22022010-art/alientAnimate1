"""Pairwise thumbnail similarity between nonadjacent seconds, plus transition candidates."""
import sys,cv2 as cv,numpy as np,json
cap=cv.VideoCapture(sys.argv[1])
fps=cap.get(cv.CAP_PROP_FPS);v=[];events=[];last=None
while True:
 ok,f=cap.read()
 if not ok:break
 i=round(cap.get(cv.CAP_PROP_POS_FRAMES))-1
 if i%max(1,round(fps/6)):continue
 a=cv.resize(cv.cvtColor(f,cv.COLOR_BGR2GRAY),(32,48),interpolation=cv.INTER_AREA).astype(float)
 if last is not None:
  d=np.mean(abs(a-last))
  if d>35:events.append([round(i/fps,2),'flash or wipe' if abs(a.mean()-last.mean())>25 else 'cut or rapid motion'])
 last=a
 if i%round(fps)==0:v.append(a.ravel())
if len(v)>2:
 corr=np.nan_to_num(np.corrcoef(v))
 pairs=[[i,j,round(corr[i,j],3)] for i in range(len(v)) for j in range(i+3,len(v)) if corr[i,j]>.72]
 print(json.dumps(dict(similarSeconds=pairs,transitionCandidates=events)))
