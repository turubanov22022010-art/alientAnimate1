const {createCanvas:C,loadImage,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs')
GlobalFonts.registerFromPath(__dirname+'/../FourPixels/heavy.ttf','Heavy')
const w=720,h=1280,G='#3bf478',R='#ff5741',W='#fffdf6',B='#010603',tau=2*Math.PI
const {cos,sin,exp,PI}=Math,cl=x=>Math.min(1,Math.max(0,x)),E=x=>.5-.5*cos(PI*cl(x)),out=x=>1-(1-cl(x))**3,pop=t=>1-.23*exp(-.43*t)*cos(.92*t)
const canvas=C(w,h),c=canvas.getContext('2d'),art=[],glow=[],layers=[]
let seed=96;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const dots=Array.from({length:270},()=>[rnd()*w,rnd()*h,rnd(),rnd()*tau])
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
// Portable channel study. Functions above are from FourPixels, scenes below are new.
GlobalFonts.registerFromPath(__dirname+'/LiberationSerif-Bold.ttf','Antique')
const path=require('path'),file=path.resolve(process.argv[2]||__dirname+'/demo.json'),cfg=require(file)
const outDir=path.resolve(process.argv[3]||'proof')
const frames=cfg.shots.reduce((t,o)=>t+o.n,0)
function meander(){
 c.save();c.shadowBlur=10;c.shadowColor=G;c.lineJoin='miter';c.lineWidth=3;c.strokeStyle=G
 c.beginPath();c.moveTo(150,106)
 for(let i=0;i<14;i++){let x=150+30*i
 for(let [a,b] of [[0,20],[20,20],[20,7],[9,7],[9,14],[14,14],[14,11],[13,11]])c.lineTo(x+a,106+b)
 c.moveTo(x,106);c.lineTo(x+30,106)}
 c.stroke();c.restore()
}
function caption(o,j){
 if(!o.text)return
 const words=o.text.toUpperCase().split(/\s+/)
 if(words.length>3||!words[o.focus??0])throw Error(o.text)
 let z=words.length===1?77:55
 const width=()=>words.map(t=>c.measureText(t).width)
 let full,ws,gap
 do{c.font='900 '+z+'px Heavy';ws=width();gap=c.measureText(' ').width;full=ws.reduce((a,b)=>a+b)+(words.length-1)*gap;z--}while(full>622&&z>32)
 if(full>622)throw Error('Split caption: '+o.text)
 let x=(w-full)/2
 words.forEach((v,i)=>{
  let start=o.at?.[i]??i*2, u=o.open?1:out((j-start+1)/5)
  if(j>=start||o.open){
   c.save();c.globalAlpha=u;c.textAlign='left';c.fillStyle=o.focus===i?G:W;c.shadowColor='#000';c.shadowBlur=9;c.shadowOffsetY=4
   c.fillText(v,x,960+15*(1-u));c.restore()
   if(o.focus===i)line(x,971,x+ws[i]*(o.open?1:out((j-start+1)/6)),971,G,4)
  }
  x+=ws[i]+gap
 })
}
function draw(o,j,F,background){
 const u=j/o.n, ease=E(u), beat=exp(-6*((F/30*(cfg.bpm||142)/60)%1))
 const shake=o.fx==='shock'?exp(-.23*j):0
 c.drawImage(background,0,0)
 c.save();c.translate(360,535);c.rotate(F*.0017)
 for(let i=0;i<72;i++){c.rotate(tau/72);line(0,218+35*sin(i*3),0,330+85*cos(i*7),'#e2ffdf59',1)}
 if(o.rings)for(let r of [237,270,323])stroke(0,0,r+11*ease,'#caffd355',.3*r,.3*r+5.9)
 c.restore()
 for(let [x,y,a,b] of dots){c.fillStyle='#caf4d377';c.fillRect((x+720+16*sin(b+F*.024))%720,(y+F*(a+.2)*.55)%1280,1+a,1+a)}
 if(o.title){meander();c.save();c.shadowColor='#000';c.shadowBlur=9;text(o.title,360,225,74,W,'Antique',620);c.restore()}
 c.save();c.translate(12*shake*sin(j*2.7),10*shake*cos(j*2))
 for(let a of o.layers){
  if(!art[a.id])throw Error('id '+a.id)
  const t=j-(a.delay||0);if(t<0)continue
  let scale=(1+.054*u+.012*beat)*(a.entry==='pop'?pop(t):a.entry==='push'?1+.135*(1-out(t/7)):1)
  let x=a.x+(a.dx||0)*ease,y=a.y+(a.dy||0)*ease-(a.arc||0)*sin(PI*u)
  obj(a.id,x,y,a.size*scale,(a.angle||0)+(a.turn||0)*ease,a.alpha??1)
 }
 if(o.wave){
  c.save();c.shadowBlur=8;c.shadowColor=G
  for(let sign of [1,-1]){c.beginPath()
   for(let x=0;x<=720;x+=2)c.lineTo(x,630+sign*5+sin(x*.15-F*.22)*40*exp(-(((x-300)/150)**2)))
   c.strokeStyle=sign===1?W:G;c.lineWidth=2.3;c.stroke()}
  c.restore()
 }
 c.restore()
 if(o.fx==='ring'||o.fx==='shock')stroke(360,535,32+510*out(u),'rgba(214,255,229,'+(.82*(1-u))+')',0,tau,2)
 if(o.fx==='flash'&&j<6){c.fillStyle='rgba(190,255,207,'+.33*(1-out(j/6))+')';c.fillRect(0,0,w,h)}
 if(o.fx==='swipe'&&j<7){c.save();c.transform(1,0,-.22,1,-80+j*193,0);c.fillStyle='#ceffcb44';c.fillRect(0,0,128,1280);c.restore()}
 caption(o,j)
}
async function run(){
 fs.mkdirSync(outDir,{recursive:true})
 let back=bg()
 for(let src of cfg.sheets){let im=await loadImage(path.resolve(path.dirname(file),src));if(im.width!==im.height)throw Error('square sheets only');for(let i=0;i<9;i++)sprite(im,i)}
 if(process.argv[4]==='tiles'){art.forEach((im,i)=>fs.writeFileSync(path.join(outDir,i+'.png'),im.toBuffer('image/png')));return}
 let F=0
 const sheet=C(900,320*Math.ceil(cfg.shots.length/5))
 for(let [i,o] of cfg.shots.entries()){
  if(!Number.isInteger(o.n)||o.n<1||o.n>30||o.at?.some(t=>t<0||t>=o.n))throw Error('timing '+i)
  for(let j=0;j<o.n;j++,F++){
   draw(o,j,F,back)
   if(j===Math.floor(.6*o.n))sheet.getContext('2d').drawImage(canvas,i%5*180,Math.floor(i/5)*320,180,320)
   if(!F)fs.writeFileSync(path.join(outDir,'first.png'),canvas.toBuffer('image/png'))
   if(j===0)global.gc?.();let buf=canvas.data(),p=0;while(p<buf.length)p+=fs.writeSync(1,buf,p,buf.length-p)
  }
 }
 fs.writeFileSync(path.join(outDir,'board.jpg'),sheet.toBuffer('image/jpeg',96));console.error(F,'frames')
}
run().catch(e=>{console.error(e);process.exit(1)})
