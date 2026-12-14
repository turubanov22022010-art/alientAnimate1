// Original underscore and Foley for AlienStudio 001. Node.js, no samples.
const fs=require('fs'),path=require('path'),{save,load,sr,ix,clamp}=require('./voice.cjs');
const base=path.join(__dirname,'..'), pub=base+'/public/001/',data=require(base+'/src/001/subtitles/timing.json');
const voice=load(pub+'voice/Dmitri.wav'),len=ix(data.frames/30),music=new Float32Array(len),fx=new Float32Array(len);
let seed=191137;const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2147483648-1);
const tau=Math.PI*2,S=Math.sin,F=n=>440*2**((n-69)/12);
function sound(out,start,dur,vol,fn){const n=ix(dur),k=ix(start);for(let j=0;j<n&&j+k<len;j++){if(j+k>=0)out[j+k]+=vol*fn(j/sr,j/n)*Math.min(1,j/88,(n-j)/192)}}
function bell(t,h,v,d=1.2,out=music){sound(out,t,d,v,(a,p)=>Math.exp(-5*p)*(.78*S(tau*h*a+.35*S(tau*a*2.005*h)*Math.exp(-10*p))+.19*S(tau*h*2.003*a)+.03*S(tau*3*h*a)))}
const chords=[[38,45,53,57,64],[34,41,50,57,60],[41,48,53,57,64],[36,43,50,55,64],[38,45,53,60,65],[34,41,53,57,62],[33,40,52,55,60],[36,43,52,55,62]],beat=.625;
for(let bar=0;bar<24;bar++){
 let st=bar*8*beat,ch=chords[(bar+(bar>=16?4:0))%8],dark=bar>=17&&bar<=20,amp=dark?.77:1;
 for(let [j,n] of ch.entries()){let h=F(n);sound(music,st+j*.025,6.6,amp*(j<2?.044:.019),(t,r)=>Math.min(1,t/.82,(6.6-t)/1.85)*(.68*S(tau*(h-.23)*t)+.27*S(tau*(h+.29)*t)+.06*S(2*tau*h*t+.4*S(3*t))))}
 for(let i=0;i<8;i++){
 let at=st+beat*i;
 if(i%2===0||i===5&&bar%2===1) sound(music,at,.44,.047*amp,(t,p)=>S(tau*(53*t+1.97*(1-Math.exp(-29*t))))*Math.exp(-6*p));
 if(!(i%3===0||bar===0&&i<5)){let j=[2,4,3,2,4,3,1,3][(i+(bar%3)*2)%8],h=F(ch[j]+(i%2===0?12:0));bell(at+.04,h,.019*amp,1.24);bell(at+.04+beat*.75,h,.006,1.05)}
 if(i%2&&bar>1) sound(music,at+beat*.48,.117,.012,(t,p)=>noise()*Math.exp(-6*p));
 }
}
const cue=(s,f)=>(data.startsF[s-1]+f)/30, ping=(s,f,h=920,v=.043)=>{let t=cue(s,f);bell(t,h,v,.31,fx);bell(t+.052,h*1.5,v*.47,.38,fx)},coin=(s,f)=>{let t=cue(s,f);[1210,1835,2720,3619].forEach((h,i)=>bell(t+.005*i,h,.042/(i+1),.39+i*.05,fx));bell(t+.093,1580,.022,.24,fx)};
function sw(t,d=.49,v=.053){let a=0,b=0;sound(fx,t,d,v,(s,p)=>{let n=noise();a+=(n-a)*(.08+.18*p);b+=(n-b)*.047;return (a-b+.11*S(tau*(140*s+220*s*p)))*S(Math.PI*p)**2})}
function tick(t){let q=0;sound(fx,t,.097,.035,(s,p)=>{q+=.32*(noise()-q);return (q+.54*S(tau*s*643))*Math.exp(-6*p)})}
for(const k of data.startsF.slice(1,-1))sw(k/30-.28);
ping(1,2,660);ping(1,19,880,.035);[21,32,41].forEach(f=>tick(cue(1,f)));sw(cue(1,56));ping(1,103,323);
[56,67,78,98,151,196,237,294].forEach((f,i)=>ping(2,f,[260,329,394,493][i%4],.026));[5,12,19,26,33,40,47,145,150,155,160,165].forEach(f=>tick(cue(3,f)));
sound(fx,cue(3,125),.62,.082,(t,p)=>(S(tau*(96-23*p)*t)+.33*noise())*Math.exp(-7*p));[129,133,137,141,197,213,223,232,241].forEach(f=>tick(cue(3,f)));coin(3,266);coin(3,286);ping(3,355,739);
coin(4,53);ping(4,129,251);[180,190,200,210].forEach((f,i)=>ping(4,f,[329,440,493,659][i]));[248,260,274].forEach(f=>tick(cue(4,f)));coin(4,325);
[70,76,82,88,94].forEach(f=>tick(cue(5,f)));coin(5,105);coin(5,219);ping(5,264,523);sw(cue(5,318));ping(5,422,658);
[40,72,104,145].forEach(f=>ping(6,f,521,.026));[35,63,124,206,270].forEach((f,i)=>ping(7,f,332+i*82,.031));
[38,144,196,251].forEach(f=>sw(cue(8,f),.39));[38,62,85,118,168,216,280,344].forEach(f=>tick(cue(9,f)));ping(9,366,290);coin(9,399);
[12,39,65,89,129].forEach(f=>{tick(cue(10,f));sound(fx,cue(10,f),.165,.017,(t,p)=>S(tau*(595*t+264*p*t))*S(Math.PI*p))});
[56,71,87,153,178,202,254,293,332,372].forEach((f,i)=>i%2?coin(11,f):tick(cue(11,f)));
[587.33,880,1174.66].forEach((h,i)=>bell(122.945+i*.121,h,.075,.99,fx));
const mix=new Float32Array(len);let env=0,peak=0;
for(let i=0;i<len;i++){let v=(voice[i]||0)/32768;env+=(Math.abs(v)>env?.004:.000085)*(Math.abs(v)-env);
music[i]*=clamp((len-i)/sr/3.8)*(.61+.39*(1-clamp(env*11)));let x=v+.84*music[i]+.92*fx[i];mix[i]=x;peak=Math.max(peak,Math.abs(mix[i]))}
function file(n,a){save(pub+n,a.map(x=>x*32767));console.log(n,20*Math.log10(Math.sqrt(a.reduce((acc,x)=>acc+x*x,0)/a.length)))}
if(peak>.98){for(let i=0;i<len;i++)mix[i]*=.98/peak}file('music/orbit.wav',music.map(x=>x*.84));file('effects/events.wav',fx.map(x=>x*.92));file('mix.wav',mix);console.log('Peak',20*Math.log10(peak),'Duration',len/sr);
