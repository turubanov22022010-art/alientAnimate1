const {createCanvas:C,loadImage,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),shots=require('./shots.json')
GlobalFonts.registerFromPath('heavy.ttf','Heavy')
const w=720,h=1280,G='#3bf478',R='#ff5741',W='#fffdf6',B='#010603',tau=2*Math.PI
const {cos,sin,exp,PI}=Math,cl=x=>Math.min(1,Math.max(0,x)),E=x=>.5-.5*cos(PI*cl(x)),out=x=>1-(1-cl(x))**3,pop=t=>1-.23*exp(-.43*t)*cos(.92*t)
const canvas=C(w,h),c=canvas.getContext('2d'),art=[],glow=[],layers=[]
let seed=96;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const dots=Array.from({length:270},()=>[rnd()*w,rnd()*h,rnd(),rnd()*tau])
const board=C(1350,2670),bc=board.getContext('2d')
function stroke(x,y,r,col,a=0,b=tau,l=1){c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
function line(x,y,X,Y,col,l=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
function text(v,x,y,z,col=W,fam='Heavy',max=614){c.save();c.textAlign='center';c.font='900 '+z+'px "'+fam+'"';c.fillStyle=col;c.fillText(v,x,y,max);c.restore()}
function pic(im,x,y,s,r=0,alpha=1){c.save();c.translate(x,y);c.rotate(r);c.globalAlpha*=cl(alpha);let H=s*im.height/im.width;c.drawImage(im,-s/2,-H/2,s,H);c.restore()}
function obj(n,x,y,s,r=0,a=1){
 c.save();c.globalAlpha*=a;c.globalCompositeOperation='screen';pic(glow[n],x,y,s*1.65,r,.84);c.globalCompositeOperation='source-over';pic(art[n],x,y,s,r);c.restore()
}
function bg(){
 let im=C(w,h),z=im.getContext('2d')
 let g=z.createRadialGradient(360,505,25,360,560,740)
 g.addColorStop(0,'#1c5c37');g.addColorStop(.52,'#0b2419');g.addColorStop(1,'#010304');z.fillStyle=g;z.fillRect(0,0,w,h)
 for(let size of [32,96,280,840]){
 let tmp=C(size,size*2),d=tmp.getContext('2d'),a=d.createImageData(size,2*size)
 for(let j=0;j<a.data.length;j+=4){let k=rnd()*255;a.data.set([k,k,k,255],j)}
 d.putImageData(a,0,0);z.globalCompositeOperation='overlay';z.globalAlpha=.31;z.drawImage(tmp,0,0,w,h)}
 return im
}
function sprite(im,n){
 let p=C(500,500),z=p.getContext('2d'),s=im.width/3
 z.drawImage(im,s*(n%3)+2,s*Math.floor(n/3)+2,s-4,s-4,0,0,500,500)
 let a=z.getImageData(0,0,500,500),q=a.data
 // Flood from the outside so ink shadows inside a plate stay opaque
 let queue=[];for(let i=0;i<500;i++)queue.push(i,249500+i,500*i,500*i+499)
 while(queue.length){let j=queue.pop();if(j<0||j>=250000||!q[j*4+3]||q[j*4]>24)continue;q[j*4+3]=0;queue.push(j-1,j+1,j+500,j-500)}
 z.putImageData(a,0,0)
 let halo=C(825,825),b=halo.getContext('2d')
 for(let [blur,col] of [[122,'#07ec6354'],[67,'#15ff6c60'],[29,'#01ef6996'],[11,'#49ff84b5']]){b.shadowBlur=blur;b.shadowColor=col;b.drawImage(p,162,162)}
 art.push(p);glow.push(halo)
}
let mountain,back,loop=C(w,h)
const acts=['ЧЕТЫРЕ ПИКСЕЛЯ','ПОПРОБУЙ НАЙТИ','СНИМОК НА СТЕНЕ','СТАЛЬНАЯ КАМЕРА','СКРОМНИК','ЗАЩИТНЫЕ ОЧКИ','СКОРОСТЬ СВЕТА','ЧЕТЫРЕ ПИКСЕЛЯ']
function render(o,j){
 let {i,k,n,f,t}=o,F=f+j,time=F/30,u=j/n,e=E(u),beat=exp(-6*(time*142/60%1)),a=i%2?1:-1
 let section=[0,9,20,33,48,59,71,81].filter(x=>x<=i).length-1
 let impact=[4,7,19,33,36,39,45,47,49,54,58,63,70,79,84,87,88,89].includes(i),shock=impact?exp(-j*.23):0
 let repeat=shots[i-1]?.k===k
 let Y=538,entry=out(j/7),phase=F*.009
 c.resetTransform();c.globalAlpha=1;c.globalCompositeOperation='source-over'
 c.drawImage(back,0,0)
 c.save();c.translate(360,Y);c.rotate(phase*.28)
 for(let l=0;l<96;l++){
 c.rotate(tau/96);line(0,170,0,430+l%5*61,l%4?'#98ffae12':'#bdffcf24',l%4?1:1.6)}
 for(let r of [272,312,319,391,502])stroke(0,0,r+8*sin(phase+r),'#c4ffcd36',r*.3+phase,r*.3+phase+4.4)
 for(let l=0;l<120;l++){c.rotate(tau/120);line(0,323,0,326+(l%5?2:11),'#93dfaa66',1.2)}
 c.restore()
 c.save()
 c.beginPath();c.rect(0,183,w,692);c.clip()
 c.translate(i===0?0:a*(1-entry)*(i%3===0?27:7)+shock*19*sin(j*2.7),shock*14*cos(j*2))
 let z=(1+.054*u+.014*beat)*(repeat?1.09:1)*(i%3===1?1+.135*(1-entry):.75+.25*pop(j))
 let r=.065*a*(1-e)+.035*sin(phase)
 let s=517*z
 if(['p','P','Z','H','R','Q'].includes(k)){
 let zoom=({p:1,P:1.46,Z:2.55,H:1.9,R:2.25,Q:4.1})[k]*(1+u*.06)*(repeat?1.087:1)
 let X=k==='H'?.344:k==='R'||k==='Q'?.742:k==='Z'?.53:k==='P'?.47:.5
 let yy=k==='H'?.59:k==='R'||k==='Q'?.56:k==='Z'?.365:k==='P'?.43:.5
 if(i===89)zoom=1
 if(i===0)zoom=1+.06*u;let ww=631*zoom,hh=ww*.75
 c.save();c.translate(360,Y);c.rotate(i===0?-.014*sin(PI*u):k==='p'?r*.66:0)
 c.shadowColor='#2aff73';c.shadowBlur=53;c.fillStyle='#06120c';c.fillRect(-316,-237,632,474);c.shadowBlur=0
 c.beginPath();c.rect(-315,-236,630,472);c.clip()
 let x=-(X+.009*a*sin(PI*u))*ww,y=-yy*hh
 c.imageSmoothingEnabled=k!=='Q';c.drawImage(mountain,x,y,ww,hh)
 if(k==='R'||k==='Q'){
 let xx=x+.742*ww,yy2=y+.56*hh
 stroke(xx,yy2,56-18*entry,R,0,tau*entry,3)
 for(let h of [-1,1]){line(xx+44*h,yy2,xx+86*h,yy2,R,2);line(xx,yy2+44*h,xx,yy2+86*h,R,2)}
 }
 c.restore()
 c.save();c.translate(360,Y);c.rotate(i===0?-.014*sin(PI*u):k==='p'?r*.66:0)
 c.strokeStyle='#e7ffed';c.lineWidth=2;c.strokeRect(-316,-237,632,474)
 for(let b of [-1,1])for(let d of [-1,1]){
 line(323*b,244*d,282*b,244*d,G,4);line(323*b,244*d,323*b,206*d,G,4)}
 c.restore()
 if(i===11)for(let b of [-1,1]){c.fillStyle='#000b';c.fillRect(360+b*24-15,Y-53,30,106);c.fillStyle=W;c.fillRect(360+b*24-11,Y-47,22,94)}
 }else if(k==='X'){
 let size=116+(i-87)*20+10*e
 for(let x of [-1,1])for(let y of [-1,1]){
 c.save();c.shadowColor=R;c.shadowBlur=38;c.fillStyle=(x===y?'#ff5741':'#ff9677')
 c.fillRect(360+(size+8)*x/2-size/2,Y+(size+8)*y/2-size/2,size,size);c.restore()}
 
 }else if(k==='T'){
 pic(art[7],360,Y,560*z,r,.9)
 let t=i===73?'0,0…':i===42?'01:'+String(Math.round(e*29)).padStart(2,'0'):'01:30'
 text(t,360,Y+47,128,G,'Liberation Serif',410)
 }else{
 let id=+k
 if([3,17,22,26,21].includes(id))pic(art[7],360,Y,656+15*beat,.05*sin(phase),.82)
 if(id===9||id===15){
 pic(art[15],360,Y,630*z,0,.8)
 obj(9,340+105*sin(F*.072),Y+58+7*sin(F*.6),365*z,-.1*cos(F*.25))
 if(id===15)obj(11,456-200*u,330,234,.05)
 }else if(id===2){
 pic(mountain,360,Y,622,-.06,.77)
 obj(2,309+124*e,Y+36*sin(PI*u),408,-.3+.55*e)
 }else{
 let xx=360+14*a*sin(PI*u),yy=Y+7*cos(F*.088)
 if(id===0||id===4||id===24||id===10)s*=.94
 if(id===22&&i>=66){xx=360;yy=Y}
 obj(id,xx,yy,s,[22,20,18,4,0,10].includes(id)?0:r)
 if(id===0){stroke(xx+s*.064,yy+s*.043,s*(.092+.015*beat),i===19?R:G,0,tau*entry,2.5)}
 if(id===13||id===22||id===18||id===19){
 let scan=yy+s*(u-.5);line(75,scan,645,scan,G,2)
 if(id===22){c.fillStyle=i===68?G:'#030605';c.fillRect(xx-s*.043,yy-s*.3,s*.297,s*.081)}
 if(id===18)for(let sign of [-1,1])stroke(xx+sign*.204*s,yy+.185*s,51+6*sin(phase*6),i===70?G:W,phase,phase+5.25,2)
 }
 if(id===20||id===23){
 c.save();c.shadowBlur=20;c.shadowColor=G
 for(let v=-2;v<=2;v++)line(0,yy+v*39,130+430*out(u),yy+v*6,v===0?W:G,v===0?4:1.7)
 c.restore()}
 if(id===5){
 let theta=F*.115
 line(xx,yy+21,xx+132*sin(theta),yy+21-132*cos(theta),'#082519',6)
 stroke(xx,yy+21,143,G,theta,theta+4,3)}
 if(id===3&&i===40){for(let h of [-1,1])line(360+h*40,488,360+h*42,488+76*e,G,2)}
 }
 }
 c.restore()
 for(let [x,y,a,b] of dots){let xx=(x+sin(b+time*.66)*31+720)%720,yy=(y+F*(a+.25)*.93)%1280
 c.fillStyle=a>.78?'#dcffe6aa':'#a2efb055';c.fillRect(xx,yy,1+a*1.6,1+a*2.4)}
 if(impact){stroke(360,Y,55+470*out(u),'rgba(255,123,88,'+.72*(1-u)+')',0,tau,2)
 c.fillStyle='rgba(255,72,48,'+.19*shock+')';c.fillRect(0,0,w,h)}
 else if(i%7===5&&j<7){let x=-150+j*170;c.save();c.transform(1,0,-.22,1,x,0);c.fillStyle='#aeffcd30';c.fillRect(0,0,100,1280);c.restore()}
 if(i%8===2&&j<6){c.fillStyle='rgba(190,255,207,'+.33*(1-entry)+')';c.fillRect(0,0,w,h)}
 text('К Р И П И П А С Т А    /    S C P   •   0 9 6',360,95,16,G)
 text(acts[section],360,157,39,W,'Liberation Serif')
 line(285,186,435,186,G,2)
 let words=t.split(' '),size=words.length===1?74:55
 c.font='900 '+size+'px Heavy'
 let width=c.measureText(t).width
 size=Math.min(size,Math.floor(size*615/width));c.font='900 '+size+'px Heavy'
 let pos=360-c.measureText(t).width/2
 for(let l=0;l<words.length;l++){
 let word=words[l],width=c.measureText(word).width,accent=l===words.length-1,fade=out((j+2-l)/5)
 if(i===0)fade=1;let col=accent?G:W
 c.save();c.globalAlpha=.28+.72*fade;c.shadowColor='#001108';c.shadowBlur=9
 c.fillStyle=col;c.textAlign='left';c.fillText(word,pos,960+15*(1-fade));c.restore()
 if(accent)line(pos,975,pos+width*out((j+1)/6),975,G,4)
 pos+=c.measureText(word+' ').width
 }
 let prog=F/1824
 line(103,1072,617,1072,'#b2d8be55');line(103,1072,103+514*prog,1072,G,2)
 for(let l=0;l<8;l++){let x=103+514*l/7;c.fillStyle=l<section?G:'#b2d8be';c.fillRect(x-1,1069,3,7)}
 text('ДЕЛО   096 – 1 – A     /     '+String(section+1).padStart(2,'0'),360,1125,19,'#abc8b6')
 if(i>=81)text('Dr Dan  ·  SCP Wiki  ·  CC BY-SA 3.0',360,1167,17,'#d7e3df')
 if(i===89&&j>=n-7){c.globalAlpha=E((j-n+7)/6);c.drawImage(loop,0,0);c.globalAlpha=1}
}
async function go(){
 mountain=await loadImage('peak.png');back=bg()
 for(let i=0;i<3;i++){let im=await loadImage('art'+i+'.png');for(let j=0;j<9;j++)sprite(im,j)}
 render(shots[0],0);loop.getContext('2d').drawImage(canvas,0,0);if(process.argv[2]==='board'){
 for(let o of shots){render(o,Math.floor(o.n*.6));bc.drawImage(canvas,o.i%9*150,Math.floor(o.i/9)*267,150,267)
 if([0,4,49,63,79,84].includes(o.i))fs.writeFileSync('build/'+o.i+'.jpg',canvas.toBuffer('image/jpeg',96))}
 fs.writeFileSync('build/board.jpg',board.toBuffer('image/jpeg',93));return}
 for(let o of shots){for(let j=0;j<o.n;j++){
 render(o,j);let buf=canvas.data();let p=0;while(p<buf.length)p+=fs.writeSync(1,buf,p,buf.length-p)}
 if(o.i%10===0)console.error(o.i)}
}
go().catch(e=>{console.error(e);process.exit(1)})
