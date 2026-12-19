import numpy as np,subprocess as sp
from scipy.io.wavfile import write
def read(n):
 return np.frombuffer(sp.check_output(f'ffmpeg -v error -i ../video-archive/{n}.mp4 -vn -f f32le -'.split()),'<f4').reshape(-1,2)
a,b=read('final/Arkhipov'),read('no-music/Arkhipov-no-music')
print(a.shape,b.shape,np.corrcoef(a[:,0],b[:,0]))
x=a[:,0];y=b[:,0]
print([round(float(np.dot(x[i:i+48000],y[i:i+48000])/np.dot(y[i:i+48000],y[i:i+48000])),3) for i in range(0,len(a),96000)])
from scipy.signal import stft,istft
out=[]
for d,v in zip((a-b).T,b.T):
 f,t,X=stft(d,48000,nperseg=1536,noverlap=1152)
 _,_,V=stft(v,48000,nperseg=1536,noverlap=1152)
 X*=np.clip(abs(X)/(abs(V)*.085+.00001),.05,1)
 out.append(istft(X,48000,nperseg=1536,noverlap=1152)[1])
write('build/bed.wav',48000,(np.clip(np.stack(out,1)*4,-.99,.99)*32767).astype('<i2'))
