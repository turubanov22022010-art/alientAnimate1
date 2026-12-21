import os,subprocess as sp,numpy as np,sys,json
os.chdir('build')
def run(*a):return sp.check_output(list(map(str,a)))
def ff(*a):return run('ffmpeg','-nostdin','-v','error','-y',*a)
def read(p,w,h):
 return np.frombuffer(ff('-i',p,'-an','-f','rawvideo','-pix_fmt','rgb24','-'),'uint8').reshape(-1,h,w,3)
ff('-f','lavfi','-i','color=0x00ff00:160x120:r=20:d=1.5,drawbox=x=40:y=30:w=80:h=60:c=red:t=fill','-f','lavfi','-i','sine=f=990:d=1.5','-c:v','libx264','-c:a','aac','ad.mp4')
ff('-i','ad.mp4','-an','-c','copy','silent.mp4')
for t,w,h,r,ma,aa in [(6,160,240,20,1,1),(80,192,108,10,0,1),(81,192,108,10,1,1),(83,160,144,10,1,0),(7,158,150,30,0,0),(9,192,108,29.97,1,1)]:
 ff('-f','lavfi','-i',f'testsrc2=s={w}x{h}:r={r}:d={t}',*(['-f','lavfi','-i',f'sine=f=440:d={t}'] if ma else []),'-c:v','libx264','-c:a','aac','m.mp4')
 def encode(pre):
  run('java','-cp','test','Runner','m.mp4','ad.mp4' if aa else 'silent.mp4','t.mp4',w,h,t,r,str(bool(ma)).lower(),str(bool(aa)).lower(),str(pre).lower())
 encode(False)
 x=read('m.mp4',w,h);y=read('t.mp4',w,h)
 au=np.frombuffer(ff('-i','t.mp4','-vn','-ar','48000','-ac','1','-f','f32le','-'),'f')
 n=round(1.5*r);cuts=[round(t*r/2)] if t<=80 else [round(z*r) for z in [30,60]]
 assert abs(len(y)-len(x)-len(cuts)*n)<=1,(t,len(x),len(y))
 def freq(i):
  a=au[int(i/r*48000):int(i/r*48000)+9600]
  return 0 if np.std(a)<.003 else int(np.argmax(abs(np.fft.rfft(a)))*5)
 for j,k in enumerate(cuts):
  s=k+j*n
  assert freq(s+2)==990*aa and freq(s+n+1)==440*ma and freq(s-4)==440*ma,(t,s,freq(s+2),freq(s+n+1))
  assert np.min(y[s:s+n,int(h*.65),int(w*.72),0])>200
  for i,q in [(s-1,k-1),(s,k-1),(s+n-1,k-1),(s+n,k),(len(y)-1,min(len(x),round(t*r))-1)]:
   assert abs(y[i,:h//3].astype(float)-x[q,:h//3]).mean()<4,(t,i,q)
  # Green backdrop is transparent at an interior point beside the red box
  half=min(w/160,h/120)*.5
  l=int(w*.72-60*half);m=int(h*.65)
  assert abs(y[s+2,m-4:m+4,l-2:l+2].astype(float)-x[k-1,m-4:m+4,l-2:l+2]).mean()<16
 print('PASS',t,len(y),cuts,ma,aa,flush=True)
 if t==81:
  encode(True);assert len(read('t.mp4',w,h))==n+2;print('PASS preview')
