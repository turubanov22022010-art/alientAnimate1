// AlienStudio. Pitch synchronous overlap-add. Input mono PCM 44.1 kHz.
const fs=require('fs'), path=require('path');
const sr=44100, lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), ix=t=>Math.round(t*sr);
function load(f){const b=fs.readFileSync(f);return new Int16Array(b.buffer.slice(b.byteOffset+b.indexOf('data')+8,b.byteOffset+b.length))}
function save(f,s){let b=Buffer.alloc(44+s.length*2);b.write('RIFF',0);b.writeUInt32LE(36+s.length*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(s.length*2,40);for(let i=0;i<s.length;i++)b.writeInt16LE(lim(Math.round(s[i]),-32767,32767),44+2*i);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b)}
function track(x){
 const y=new Float32Array(Math.floor(x.length/8)),pitch=[],strength=[],corr=new Float32Array(90);
 for(let i=0;i<y.length;i++)for(let k=0;k<8;k++)y[i]+=x[8*i+k]/8;
 let last=120;
 for(let i=0;i<x.length;i+=441){
 let c=Math.round(i/8),r=0;for(let j=c-60;j<c+60;j++)r+=(y[j]||0)**2;
 if(c<135||c>y.length-135||r/120<180**2){pitch.push(last);strength.push(0);continue}
 for(let p=19;p<=83;p++){
 let a=0,b=0,d=0;for(let j=c-67-(p>>1);j<c+67-(p>>1);j++){let u=y[j],v=y[j+p];a+=u*u;b+=v*v;d+=u*v}corr[p]=d/Math.sqrt(a*b+1)}
 let best=-1,m=0;for(let p=20;p<83;p++)if(corr[p]>corr[p-1]&&corr[p]>=corr[p+1]){let f=sr/(8*p),val=corr[p]-.06*Math.abs(Math.log2(f/last))-.10*Math.abs(Math.log2(f/119))-.002*p;if(val>best){m=p;best=val}}
 let rel=corr[m]; if(m&&rel>.45){let dif=.5*(corr[m-1]-corr[m+1])/(corr[m-1]+corr[m+1]-2*corr[m]||1);last=sr/(8*(m+dif))}
 pitch.push(last);strength.push(lim((rel-.42)/.35)*lim((Math.sqrt(r/120)-160)/460))
 }
 return {pitch,strength}
}
function retune(x,{pitch,strength},target=106,amount=.68){
 const out=new Float32Array(x.length),weights=new Float32Array(x.length);
 let phase=0,src=0,lastPeriod=410,avg=118;
 for(let c=0;c<x.length;){
 const i=Math.round(c/441),p=pitch[Math.min(i,pitch.length-1)],s=strength[i]||0;
 let period=sr/p;avg+=.2*s*(p-avg);
 const hop=sr/(target*Math.pow(avg/119,1-amount));let a=Math.round(c);
 if(s<.12||Math.abs(period-lastPeriod)>period*.4)src=c;
 else {let dp=(period+lastPeriod)/2;src+=Math.round((c-src)/dp)*dp}
 lastPeriod=period;
 let middle=Math.round(src);
 let width=Math.ceil(hop);
 for(let j=-width+1;j<width;j++){let k=a+j;if(k<0||k>=x.length)continue;let g=.5+.5*Math.cos(Math.PI*j/width);out[k]+=(x[middle+j]||0)*g;weights[k]+=g}
 c+=hop
 }
 let mix=0,ans=new Float32Array(x.length),env=0;
 for(let i=0;i<x.length;i++){
  let k=Math.floor(i/441),q=strength[k]||0;mix+=.004*(q-mix);
  let v=x[i]+mix*.965*(out[i]/(weights[i]||1)-x[i]);
  let t=i/sr;v*=1+.115*Math.sin(2*Math.PI*33*t)+.038*Math.sin(2*Math.PI*57*t);
  env+=(Math.abs(v)>env?.008:.00017)*(Math.abs(v)-env);
  ans[i]=v*lim(Math.pow(5500/(env+500),.32),.6,1.49);
 }
 let z=new Float32Array(x.length);
 for(let i=0;i<x.length;i++){let v=ans[i]+.122*(ans[i-728]||0)-.070*(ans[i-1168]||0)+.048*(ans[i-2137]||0);z[i]=28500*Math.tanh(v/23100)}
 return z
}
function cutsFor(raw){
 let cuts=[],last=0;
 for(let a=0;a<raw.length;a+=441){
 let e=0;for(let j=a;j<Math.min(raw.length,a+441);j++)e+=raw[j]*raw[j];
 if(e/441>(32768*10**(-42/20))**2){
 let dur=(a-last)/sr;
 if(dur>.25){let keep=dur>.56?.335:dur>.40?.265:.225;if(a/sr>125)keep=.46;let remove=Math.max(0,Math.floor((dur-keep)*100)/100);if(remove>.025)cuts.push([(last+a)/2/sr-remove/2,(last+a)/2/sr+remove/2])}
 last=a+441;
 }}
 return cuts;
}
function splice(x,cuts){
 let time=t=>t+.105-cuts.reduce((r,[a,b])=>r+lim(t-a,0,b-a),0);
 let y=new Float32Array(ix(time(x.length/sr))),start=0,d=ix(.105);
 for(let [a,b] of [...cuts,[x.length/sr,x.length/sr]]){let end=ix(a);let n=Math.min(end-start,y.length-d);y.set(x.subarray(start,start+n),d);for(let j=0;j<180;j++){y[d+n-1-j]*=j/180;y[d+j]*=j/180}d+=n;start=ix(b)}
 return {y,time}
}
module.exports={load,save,track,retune,splice,cutsFor,clamp:lim,sr,ix};
if(require.main===module){
 const where=path.join(__dirname,'../scripts/001'),target=path.join(__dirname,'../public/001/voice/Dmitri.wav');const cmd=path.join(__dirname,'../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');const wav=path.join(where,'raw.wav');require('child_process').execFileSync(cmd,['-loglevel','error','-n','-threads','1','-i',path.join(where,'Dmitri-original.mp3'),'-ar','44100','-ac','1','-c:a','pcm_s16le',wav],{windowsHide:true});let x=load(wav);fs.unlinkSync(wav);let dummy=0,a=track(x),freq=a.pitch.filter((_,i)=>a.strength[i]>.7).sort((a,b)=>a-b);console.log('Pitch', [.05,.25,.5,.75,.95].map(q=>freq[Math.floor(q*freq.length)]));
 const cuts=cutsFor(x);let {y,time}=splice(retune(x,a,104,.77),cuts);console.log('duration',y.length/sr);
 save(target,y);fs.writeFileSync(path.join(where,'cuts.json'),JSON.stringify(cuts));
}