// Natural Dmitri. Trim measured gaps only. No pitch, speed, vocoder or timbre changes.
const fs=require('node:fs'),path=require('node:path'),sr=44100,ix=t=>Math.round(t*sr),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
function load(f){const b=fs.readFileSync(f);return new Int16Array(b.buffer.slice(b.byteOffset+b.indexOf('data')+8,b.byteOffset+b.length))}
function save(f,s){let b=Buffer.alloc(44+s.length*2);b.write('RIFF',0);b.writeUInt32LE(36+s.length*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(s.length*2,40);for(let i=0;i<s.length;i++)b.writeInt16LE(lim(Math.round(s[i]),-32767,32767),44+2*i);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b)}

const lim=clamp;
function splice(x,cuts){
 let time=t=>t+.105-cuts.reduce((r,[a,b])=>r+lim(t-a,0,b-a),0);
 let y=new Float32Array(ix(time(x.length/sr))),start=0,d=ix(.105);
 for(let [a,b] of [...cuts,[x.length/sr,x.length/sr]]){let end=ix(a);let n=Math.min(end-start,y.length-d);y.set(x.subarray(start,start+n),d);for(let j=0;j<180;j++){y[d+n-1-j]*=j/180;y[d+j]*=j/180}d+=n;start=ix(b)}
 return {y,time}
}

module.exports={load,save,splice,clamp,sr,ix};
if(require.main===module){
 const root=path.resolve(__dirname,'..'),a=path.join(root,'scripts/001'),p=path.join(root,'public/001/voice');
 const tmp=path.join(require('os').tmpdir(),'as001-'+require('crypto').randomUUID()+'.wav');
 const ff=path.join(root,'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe');
 try{
 require('child_process').execFileSync(fs.existsSync(ff)?ff:'ffmpeg',['-loglevel','error','-n','-threads','1','-i',path.join(a,'Dmitri-original.mp3'),'-ar','44100','-ac','1','-c:a','pcm_s16le',tmp],{windowsHide:true});
 const raw=load(tmp);if(Math.abs(raw.length/sr-129.92)>.1)throw Error('Требуется новая карта склеек и новые таймкоды');
 const {y}=splice(raw,JSON.parse(fs.readFileSync(path.join(a,'cuts.json'),'utf8')));save(path.join(p,'Dmitri.wav'),y);console.log('Dmitri natural',y.length/sr);
 }finally{fs.rmSync(tmp,{force:true})}
}