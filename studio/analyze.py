"""Sampled measurements, not an audience score."""
import cv2 as cv,numpy as np,json,sys,subprocess as sp,shutil
cv.setNumThreads(1)
def analyze(path):
 meta=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',path]))['streams']
 v=next(x for x in meta if x['codec_type']=='video')
 audio=any(x['codec_type']=='audio' for x in meta)
 cap=cv.VideoCapture(path);fps=cap.get(cv.CAP_PROP_FPS) or 30
 stride=max(1,round(fps/6));prev=None;data=[];colors=[];texts=[];i=0
 while cap.grab():
  i+=1
  if (i-1)%stride:continue
  ok,frame=cap.retrieve()
  if not ok:raise ValueError('decode')
  h,w=frame.shape[:2];a=cv.resize(frame,(180,max(8,int(180*h/w))),interpolation=cv.INTER_AREA)
  g=cv.cvtColor(a,cv.COLOR_BGR2GRAY);edges=cv.Canny(g,65,140)
  colors.extend((a[::12,::12,::-1]//32).reshape(-1,3))
  t=(i-1)/fps
  if len(texts)<8 and t>=len(texts)*2 and shutil.which('tesseract'):
   out=sp.run(['tesseract','stdin','stdout','--psm','11','tsv'],input=cv.imencode('.png',frame)[1].tobytes(),capture_output=True,timeout=25)
   boxes=[x.split('\t') for x in out.stdout.decode().splitlines()[1:]]
   texts.append(dict(t=t,words=[dict(text=x[11],height=round(int(x[9])/h,3)) for x in boxes if len(x)==12 and float(x[10])>65 and x[11]]))
  dy=dx=zoom=diff=0
  if prev is not None:
   diff=float(cv.absdiff(g,prev).mean())
   pts=cv.goodFeaturesToTrack(prev,100,.02,6)
   if pts is not None and len(pts)>5:
    dest,valid,_=cv.calcOpticalFlowPyrLK(prev,g,pts,None);mask=valid.ravel()>0
    if mask.sum()>5:
     M,inliers=cv.estimateAffinePartial2D(pts[mask],dest[mask])
     if M is not None and inliers.mean()>.55:dx,dy=M[:,2];zoom=np.linalg.norm(M[0,:2])-1
  prev=g
  m=cv.moments(edges);mass=max(1,m['m00'])
  data.append([t,diff,edges.mean()/255,g.mean(),g.std(),m['m10']/mass/g.shape[1],m['m01']/mass/g.shape[0],dx,dy,zoom])
 if not data:raise ValueError('empty')
 a=np.array(data);cuts=a[a[:,1]>55,0];low=[];n=max(1,round(2*fps/stride))
 for j in range(1,len(a)-n+1,n):
  if a[j:j+n,1].mean()<3:low.append(round(float(a[j,0]),2))
 unique,count=np.unique(colors,axis=0,return_counts=True)
 notes=['Проверить оригинальность, попадание в смысл и контраст каждого титра вручную.']
 if low:notes.append('В тихих интервалах проверить паузу, попробовать медленный наезд и второй план.')
 if a[:,2].max()>.16:notes.append('Проверить перегруженные кадры, убрать мелкую сетку под текстом.')
 if np.any(a[:,4]<12):notes.append('Проверить провалы контраста, отделить намеренные затемнения.')
 if len(cuts)>len(a)/6:notes.append('Частые вспышки или склейки — проверить в реальном темпе.')
 result=dict(media=[v['width'],v['height'],fps,i],palette=['#%02x%02x%02x'%tuple(x.astype(int)*32+16) for x in unique[count.argsort()[::-1][:6]]],motion=round(a[:,1].mean(),2),edges=round(a[:,2].mean(),3),center=a[:,5:7].mean(0).round(3).tolist(),possibleCuts=cuts.round(2).tolist(),lowMotion=low,possibleZoom=a[abs(a[:,9])>.04,0].round(2).tolist(),panPixels=np.median(abs(a[:,7:9]),0).round(2).tolist(),ocr=texts,notes=notes)
 if audio:
  x=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',path,'-ac','1','-ar','8000','-f','f32le','-']),dtype='<f4')
  energy=np.sqrt((x[:len(x)//160*160].reshape(-1,160)**2).mean(1))
  attacks=np.maximum(0,np.diff(energy));corr=np.array([np.dot(attacks[:len(attacks)-i],attacks[i:]) for i in range(min(51,len(attacks)))])
  lag=16+int(corr[16:51].argmax()) if len(corr)>50 and corr[0]>0 else 0
  peaks=np.where(attacks>np.percentile(attacks,96))[0]*.02
  visual=a[a[:,1]>max(5,np.percentile(a[:,1],85)),0]
  result.update(peak=round(float(abs(x).max()),3),estimatedBPM=round(3000/lag,1) if lag else None,onsetDistanceMs=round(float(np.median([min(abs(peaks-t)) for t in visual]))*1000) if len(peaks) and len(visual) else None)
 return result
if __name__=='__main__':print(json.dumps(analyze(sys.argv[1]),ensure_ascii=False,indent=2))
