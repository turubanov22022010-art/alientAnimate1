exec(open('track.py').read().split("a,b=")[0])
import scipy.signal as s
def get(n):
 a,b=read('final/'+n),read('no-music/'+n+'-no-music')
 return a[:min(len(a),len(b))]-b[:min(len(a),len(b))]
A=get('Arkhipov')
for n in ['Krakatau','Goiania']:
 B=get(n);x=A[:480000,0];y=B[:480000,0]
 c=s.correlate(x,y);print(n,c.argmax()-len(x)+1,c.max()/np.linalg.norm(x)/np.linalg.norm(y),np.std(y),np.std(x))
