"""Rebuild visual reference sheets from the three local masters. Run from Green."""
from pathlib import Path
import cv2 as cv,numpy as np, json
from PIL import Image,ImageDraw,ImageFont
cv.setNumThreads(1)
root=Path('references')
clips={'Arkhipov':[0,6,9,24,27,45,57],'Krakatau':[0,3,15,27,39,45,51],'Goiania':[0,3,9,33,39,45,54]}
font=ImageFont.truetype('FourPixels/heavy.ttf',16)
for name,times in clips.items():
 p=root/name
 for d in ['stills','motion']: (p/d).mkdir(exist_ok=True)
 cap=cv.VideoCapture(str(p/(name+'.mp4')))
 assert cap.get(cv.CAP_PROP_FPS)==30
 delta=json.loads((p/'delta.json').read_text())
 cuts=[int(np.argmax(delta[9:65]))+9,int(np.argmax(delta[480:840]))+480,int(np.argmax(delta[1060:1600]))+1060]
 windows=[[k-12+i*2 for i in range(13)] for k in cuts]
 ids=[30*t for t in times];movie={};n=0;metrics=[]
 while True:
  ok,img=cap.read()
  if not ok:break
  if n in ids:cv.imwrite(str(p/'stills'/f'f{n:04}.png'),img)
  if any(n in w for w in windows) or n in ids:movie[n]=Image.fromarray(img[:,:,::-1])
  rgb=img[::8,::8,::-1].astype(float);r,g,b=rgb.transpose(2,0,1)
  metrics.append([np.mean(.2126*r+.7152*g+.0722*b),np.mean((g>120)&(g-r>36)&(g-b>22))*100,np.mean((r>200)&(g>200)&(b>200))*100])
  n+=1
 cap.release();assert n==len(delta)
 for i,w in enumerate(windows):
  dst=Image.new('RGB',(7*162,2*318),'#07130c');draw=ImageDraw.Draw(dst)
  for j,k in enumerate(w):
   x=j%7*162;y=j//7*318;dst.paste(movie[k].resize((162,288),Image.Resampling.LANCZOS),(x,y))
   draw.text((x+8,y+292),f'F{k}   {k/30:.2f} s',fill='#3bf478' if j==6 else 'white',font=font)
  dst.save(p/'motion'/f'{i+1}.jpg',quality=92)
 json.dump(dict(frames=n,fps=30,seconds=n/30,stills=ids,windows=windows,columns=['luma_709_8bit','brightGreenPercent','whitePercent'],p10_p50_p90=np.round(np.percentile(metrics,[10,50,90],axis=0),3).tolist()),open(p/'metrics.json','w'),indent=2)
 print(name,n,cuts,np.median(metrics,axis=0),flush=True)
