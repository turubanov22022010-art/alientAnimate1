"""Deterministic air sweeps and short sub impacts, keyed to the same frame map as Camera."""
import json,wave,math,random,array
r=48000
rng=random.Random(174)
samples=array.array('f',[0.0])*(json.load(open('src/config.json'))['frames']*r//30)
for i,cut in enumerate(json.load(open('src/cuts.json'))):
    if i==0:continue
    center=cut['at']*r//30
    lp=0
    for j in range(-14000,10000):
        t=j/r
        lp=.87*lp+.13*rng.uniform(-1,1)
        if 0<=center+j<len(samples):samples[center+j]+=lp*math.exp(-((t+.035)/.095)**2)*(.067 if i%4>1 else .036)
    if cut.get('style')=='accent':
        center+=cut['beats'][-1]*r//30
        for j in range(18000):
            t=j/r
            if 0<=center+j<len(samples):samples[center+j]+=.093*math.sin(math.tau*(49*t+1.7*(1-math.exp(-42*t))))*math.exp(-14*t)
with wave.open('public/cues.wav','wb') as w:
    w.setparams((1,2,r,0,'NONE',''))
    w.writeframes(array.array('h',(round(32767*v) for v in samples)).tobytes())
