import cv2 as cv,numpy as np,subprocess as sp,json
cv.setNumThreads(1)
shots=json.load(open('shots.json'))
assert max(o['n'] for o in shots)<=30
report={}
for file in ['FourPixels.mp4','FourPixels-no-music.mp4']:
 streams=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_name,duration,width,height,r_frame_rate,sample_rate,channels,nb_frames','-of','json',file]))['streams']
 assert abs(float(streams[0]['duration'])-float(streams[1]['duration']))<.03
 cap=cv.VideoCapture(file);frames=[];last=None;changes=[];still=0;worst=0;black=[]
 while True:
  ok,p=cap.read()
  if not ok:break
  i=len(changes)
  if i%76==10:frames.append(cv.resize(p,(180,320),interpolation=cv.INTER_AREA))
  if i==10 and file=='FourPixels.mp4':cv.imwrite('FourPixels-cover.jpg',p,[cv.IMWRITE_JPEG_QUALITY,96])
  g=cv.resize(cv.cvtColor(p,cv.COLOR_BGR2GRAY),(180,320),interpolation=cv.INTER_AREA)
  if g.mean()<5:black.append(i)
  if last is None:first=g;last=g
  diff=cv.absdiff(g,last).mean();changes.append(round(float(diff),3));last=g
  still=still+1 if diff<.5 else 0;worst=max(worst,still)
 if file=='FourPixels.mp4':cv.imwrite('build/result.jpg',np.vstack([np.hstack(frames[i:i+6]) for i in range(0,len(frames),6)]))
 assert len(changes)==1824 and not black and worst<=30
 report[file]=dict(streams=streams,black=black,still=worst,loop=float(cv.absdiff(first,last).mean()),count=len(changes))
 print(report[file],flush=True)
json.dump(report,open('build/check.json','w'),indent=2)
