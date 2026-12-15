import React,{useState,useEffect} from 'react';
import {
  AbsoluteFill,Sequence,Track,Html5Audio,useVideoConfig,useCurrentFrame,
  staticFile,delayRender,continueRender,cancelRender,
} from 'remotion';
import {Inks,SceneGround,Box,Type,Txt,Dot,G,measure,N,W,M,O,F,D,V,Jade,step,cues} from './ink';

let font;
export function Manrope({children,src}){
  const [handle]=useState(()=>delayRender('Загружается Manrope'));
  const [ready,set]=useState(false);
  useEffect(()=>{
    if(!font){
      const face=new FontFace('Manrope','url("'+(src||staticFile('001/fonts/Manrope.ttf'))+'")',{weight:'200 800'});
      font=face.load().then(f=>document.fonts.add(f));
    }
    font.then(()=>set(true)).catch(cancelRender);
  },[src]);
  useEffect(()=>{if(ready)continueRender(handle)},[ready,handle]);
  return ready?children:null;
}
export function Canvas({children,style,...p}){
  return <svg viewBox="0 0 540 960" width="100%" height="100%" style={{position:'absolute',inset:0,fontFamily:'Manrope, sans-serif',...style}} {...p}>{children}</svg>;
}
function Brand({id,f,light,progress}){
  const fg=light?N:W, hi=light?Jade:M;
  return <G x={48} y={70}>
    <G r={-25}>
      <Dot r={11} c={light?V:M}/>
      <ellipse rx="19" ry="5" fill="none" stroke={fg} strokeWidth="1.6"/>
      <Dot x={18*Math.cos(f/36)} y={5*Math.sin(f/36)} r={2.7} c={O}/>
    </G>
    <Txt x={30} y={5.3} z={14} a="start" ls={2.05} c={fg}>ALIENSTUDIO</Txt>
    <Txt x={430} y={5.3} z={13} a="end" ls={1.4} c={fg}>НАБЛЮДЕНИЕ {id}</Txt>
    <path d="M-7 25H432" stroke={fg} strokeOpacity=".19"/>
    <path d={'M-7 25h'+(439*progress)} stroke={hi} strokeWidth="1.8" strokeLinecap="round"/>
  </G>;
}

const layouts=new Map();
export function captionLayout(words){
  const key=JSON.stringify(words.map(w=>[w.text,w.startMs,w.endMs]));
  if(layouts.has(key)) return layouts.get(key);
  const width=row=>measure(row.map(w=>w.text).join(' '),30);
  let rows=[words];
  if(width(words)>416){
    let price=Infinity;
    for(let i=1;i<words.length;i++){
      const l=words.slice(0,i),r=words.slice(i),a=width(l),b=width(r);
      const dangling=/^(?:в|на|от|по|но|из|и|у|с|к|не|или|что|до|за|а|о|об|для|ещё)$/iu.test(l.at(-1).text);
      const score=Math.max(a,b)+.19*Math.abs(a-b)+(dangling?54:0);
      if(score<price){rows=[l,r];price=score}
    }
  }
  const widest=Math.max(...rows.map(width));
  const size=Math.min(30,30*416/widest);
  const info={rows,size,w:widest*size/30+34,h:rows.length===1?60:96};
  layouts.set(key,info);
  return info;
}

export function Captions({timing,frame}){
  const ms=frame*1000/timing.fps;
  const page=timing.pages.find(p=>p.start<=ms && ms<p.end);
  if(!page)return null;
  const tokens=page.text?page.text.replace(/— /g,'—\u00a0').split(' ').map(text=>({text})):timing.words.slice(page.a,page.b);
  const {size,rows,h,w}=captionLayout(tokens);
  const enter=step(ms,page.start-24,112);
  return <G x={257} y={737+4*(1-enter)} o={.82+.18*enter} data-caption="">
    <Box x={-w/2} y={-h/2+4} w={w} h={h} c="#080A16" opacity=".28" r={16}/>
    <Box x={-w/2} y={-h/2} w={w} h={h} c="#0B1427" stroke="#455572" strokeWidth="1.25" r={16}/>
    {rows.map((row,i)=><Txt key={i} z={size} ls={0} y={size*.345+(i-(rows.length-1)/2)*36} c={F}>
      {row.map((word,j)=>{
        const active=word.startMs<=ms+16 && ms<word.endMs+16;
        return <tspan key={j} fill={active?(timing.id==='003'?'#FFD083':M):F}>{(j?' ':'')+word.text}</tspan>;
      })}
    </Txt>)}
  </G>;
}

const lightPalette=['page','sky','lilac','blush'];
// Adjacent shots share twelve frames. The reveal starts at a real object in the previous shot.
function reveal(type=0,t=1){
  if(t>=1)return undefined;
  const k=t*145;
  switch(type){
    case 'right':return 'polygon('+(113-k)+'% 0,100% 0,100% 100%,'+(101-k)+'% 100%)';
    case 'rise':return 'polygon(0 '+(110-k)+'%,100% '+(101-k)+'%,100% 100%,0 100%)';
    case 'fold':return 'polygon(0 0,'+(k-40)+'% 0,'+(k-1)+'% 100%,0 100%)';
    case 'cut':return undefined;
    default:{
      const [x,y]=type||[260,390];
      return 'circle('+(125*t)+'% at '+x/5.4+'% '+y/9.6+'%)';
    }
  }
}

export function Picture({episode,index,local}){
  const {timing,shots}=episode;
  const scene=timing.scenes[index], next=timing.scenes[index+1];
  const [Art,kind,transition]=shots[index];
  const n=(next?.from??timing.frames)-scene.from;
  const light=lightPalette.includes(kind);
  const frame=local+scene.from;
  return <Canvas style={{clipPath:index?reveal(transition,step(local,0,12)):undefined}} data-shot={index}>
    <SceneGround kind={kind} light={light} f={local} index={index}/>
    <Art {...cues(local,scene.beats,n)} light={light}/>
    <Brand id={timing.id} f={frame} progress={frame/timing.frames} light={light}/>
  </Canvas>;
}
function Cut({episode,index}){
  return <Picture episode={episode} index={index} local={useCurrentFrame()}/>;
}
function TextLayer({timing}){
  return <Canvas><Captions timing={timing} frame={useCurrentFrame()}/></Canvas>;
}
export function ArtDefs(){
  return <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><Inks/></svg>;
}
export function Film({episode}){
  const {timing}=episode;
  const {durationInFrames}=useVideoConfig();
  return <AbsoluteFill style={{background:N}}>
    <Manrope>
      <ArtDefs/>
      {timing.scenes.map(({name,from},i)=>{
        const next=timing.scenes[i+1];
        const end=next?Math.min(durationInFrames,next.from+12):durationInFrames;
        return <Sequence key={name} name={name} from={from} durationInFrames={end-from}>
          <Cut episode={episode} index={i}/>
        </Sequence>;
      })}
      <Track name="Русские субтитры"><TextLayer timing={timing}/></Track>
      {timing.audio?<Html5Audio name="VASKO · оригинал" src={staticFile(timing.audio)}/>:null}
    </Manrope>
  </AbsoluteFill>;
}
