import numpy as np,json
from scipy.io.wavfile import read,write
from scipy.signal import butter,sosfilt
sr=48000;shots=json.load(open('shots.json'))
N=(shots[-1]['f']+shots[-1]['n'])*1600
t=np.arange(N)/sr
fx=np.zeros((N,2))
rng=np.random.default_rng(96)
def at(i):return shots[i]['f']/30
def put(start,x,p=0):
 i=round(start*sr);z=x[max(0,-i):N-i]
 if len(z):
  pp=np.broadcast_to(p,(len(x),))[max(0,-i):N-i]
  fx[max(i,0):max(i,0)+len(z)]+=z[:,None]*np.sqrt(np.column_stack((1-pp,1+pp))*.5)
def wave(n):return np.arange(int(sr*n))/sr
def noise(q,f):return sosfilt(butter(2,f,fs=sr,output='sos'),rng.normal(size=len(q)))
def sine(phase):return np.sin(2*np.pi*phase)
def thud(a,g):
 q=wave(1.3);put(a,g*(sine(45*q-3*np.exp(-42*q))*np.exp(-5*q)+.25*noise(q,1800)*np.exp(-17*q))*np.minimum(1,800*q))
def click(a):
 q=wave(.16);put(a,.18*noise(q,12000)*np.exp(-74*q)+.09*sine(1720*q)*np.exp(-52*q))
for i in [0,2,9,10,11,13,16,22,27,29,30,31,32,64,66,67,68,71,72,74,75,81,82,83,84,85,86]:
 click(at(i));click(at(i)+.053)
for i in [3,5,7,12,14,18,20,24,28,33,35,39,42,45,48,54,56,59,62,69,74,77,79,81,84,87]:
 q=wave(.65);put(at(i)-.41,noise(q,1100)*np.sin(q*np.pi/.65)**4*.48,(-1)**i*(q/.65-.5)*1.8)
for i in [4,7,19,33,36,39,45,47,49,54,58,63,70,79,84,87,88,89]:thud(at(i),.63)
for i in [35,37,44,45,46,47]:
 q=wave(1.4);put(at(i),sum(.08*sine(f*q)*np.exp(-5*q) for f in [91,134,321,677,891])+noise(q,3200)*.32*np.exp(-14*q))
for i in [13,17,40,58]:
 q=wave(1.28);put(at(i),np.sin(q*np.pi/1.28)**2*(sum(.026*sine(j*(353*q+21*q*q+1.4*sine(q*4))) for j in [1,2,3,5,6])+noise(q,2900)*.05))
for i in range(25):
 q=wave(.16);put(at(65)+i*.1,.05*sine(q*(620+130*(i%4)))*np.sin(q*np.pi/.16)**8,(-1)**i*.6)
for i in [11,14,16,18,39,41,71,80,82,85]:
 thud(at(i),.32);thud(at(i)+.23,.21)
fx+=noise(t,240)[:,None]*.26
fx[10374:]+=.16*fx[:-10374,::-1]
bed=read('build/music.wav')[1][:N].astype(float)/32768
duck=np.ones_like(t)
for i,j in [(14,19),(38,41),(46,48),(70,74),(80,87)]:
 duck-=.88*np.clip(np.minimum((t-at(i)+.22)*4,(at(j)-t)*12),0,1)
fade=np.clip((t[-1]-t)*5,0,1)
for k,x in [('fx',fx),('mix',fx+bed*duck[:,None]*1.65)]:
 write('build/'+k+'.wav',sr,(np.tanh(x*1.35)*fade[:,None]*31800).astype('<i2'))
