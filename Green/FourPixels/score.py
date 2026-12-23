exec(open('compare.py').read().split("A=get")[0])
from scipy.signal import stft,istft
from scipy.io.wavfile import write
from scipy.ndimage import uniform_filter1d as smooth
import json
sr=48000
A=get('Arkhipov');B=get('Krakatau');C=get('Goiania')
music=[]
for ch in range(2):
 def spec(w):
  return stft(np.pad(w[:,ch],(0,len(A)-len(w))),sr,nperseg=1536,noverlap=1152)[2]
 a,b,c=[spec(w) for w in (A,B,C)]
 # coherent common music; reduce codec residue from independent speech tracks
 x=(a+b+c)/3
 spread=(abs(a-b)+abs(a-c)+abs(b-c))/3
 mask=np.clip((abs(x)/(spread+.0001))**1.5,.015,1)
 mask[:,7000:]=np.maximum(mask[:,7000:],.48)
 music.append(istft(x*mask,sr,nperseg=1536,noverlap=1152)[1])
write('build/music.wav',sr,(np.clip(np.stack(music,1)*5,-.99,.99)*32767).astype('<i2'))
