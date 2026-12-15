import math,random,array,wave,json,os
R=48000
def synth(events,duration,path):
 s=array.array('f',[0])*int(duration*R);rng=random.Random(7)
 for at,kind,n in events:
  lp=0
  for j in range(-12000 if kind=='sweep' else 0,30000):
   k=round(at*R)+j
   if not 0<=k<len(s):continue
   t=j/R;lp=.83*lp+.17*rng.uniform(-1,1)
   if kind=='sweep':v=.34*lp*math.exp(-((t+.026)/.09)**2)
   elif kind=='hit':v=.44*math.sin(math.tau*(47*t+2*(1-math.exp(-40*t))))*math.exp(-9*t)
   elif kind=='tick':v=.13*lp*math.exp(-60*t)
   else:v=.17*sum(math.sin(math.tau*t*n*r)/r for r in [1,2.003,3])*math.exp(-5*t)*min(1,130*t)
   s[k]+=v*min(1,(len(s)-k)/4800)
 with wave.open(path,'wb') as w:
  w.setparams((1,2,R,0,'NONE',''));w.writeframes(array.array('h',(round(math.tanh(x)*31000) for x in s)).tobytes())
if __name__=='__main__':
 os.makedirs('public',exist_ok=True)
 events=[]
 for i in range(24):
  events.extend([(i/2,'hit',0),(i/2,'bell',[110,165,220,329.63,98,196,293.66,392][i%8]),(i/2+.25,'tick',0)])
  if i and i%6==0:events.append((i/2,'sweep',0))
 synth(events,12,'public/score.wav')
