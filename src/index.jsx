import React from 'react';
import {registerRoot,Composition,AbsoluteFill,Audio,staticFile,useCurrentFrame,useVideoConfig,interpolate} from 'remotion';
import {TransitionSeries,linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {evolvePath} from '@remotion/paths';
import {Circle} from '@remotion/shapes';
import script from './lesson.json';

const mint='#58edc3';
const Panel=({second})=>{
 const f=useCurrentFrame();
 const path='M105 530 L435 530 L435 282 Z';
 const draw=evolvePath(interpolate(f,[5,47],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}),path);
 return <AbsoluteFill style={{background:'#10182d',color:'white',padding:'94px 44px'}}>
 <div style={{fontSize:18,letterSpacing:3,color:mint}}>ГЕОМЕТРИЯ   /   0{second?2:1}</div>
 <div style={{fontSize:43,fontWeight:700,marginTop:22}}>{second?'Площадь равна 6':'Площадь треугольника'}</div>
 <svg style={{position:'absolute',inset:0}} width="540" height="960">
 {second&&<rect x="105" y="282" width="330" height="248" stroke="#64748b" strokeDasharray="7 7" fill="#192743"/>}
 <path d={path} fill="#58edc329" stroke={mint} strokeWidth="5" {...draw}/>
 <g fontSize="30" fill="white"><text x="260" y="575">4</text><text x="455" y="420">3</text></g></svg>
 <div style={{position:'absolute',left:428,top:523}}><Circle radius={7} fill={mint}/></div>
 <div style={{position:'absolute',top:620,left:0,width:'100%',textAlign:'center',fontSize:48,fontWeight:700}}>{second?'4 × 3 ÷ 2 = 6':'S = a × h ÷ 2'}</div>
 </AbsoluteFill>
};
function Subs(){
 const t=useCurrentFrame()*1000/30;
 const page=script.pages.find(p=>t>=p[0].startMs&&t<p[p.length-1].endMs);
 return <div style={{position:'absolute',top:740,width:'100%',padding:'0 36px',boxSizing:'border-box',textAlign:'center',fontSize:34,lineHeight:1.25,fontWeight:700}}>{page?.map(w=><span key={w.startMs} style={{color:t>=w.startMs&&t<w.endMs?mint:'white'}}>{w.text} </span>)}</div>
}
function Video(){
 const {width,durationInFrames:n}=useVideoConfig();
 return <AbsoluteFill style={{background:'#10182d'}}><div style={{position:'absolute',width:540,height:960,transformOrigin:'top left',transform:'scale('+width/540+')',fontFamily:'Arial'}}>
 <TransitionSeries><TransitionSeries.Sequence durationInFrames={Math.floor(n/2)+5}><Panel/></TransitionSeries.Sequence>
 <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames:10})}/>
 <TransitionSeries.Sequence durationInFrames={Math.ceil(n/2)+5}><Panel second/></TransitionSeries.Sequence></TransitionSeries>
 <Subs/>{script.audio&&<Audio src={staticFile(script.audio)}/>}</div></AbsoluteFill>
}
const Root=()=> <>{[1,2].map(k=><Composition key={k} id={k===1?'Preview':'Lesson'} component={Video} width={540*k} height={960*k} fps={30} durationInFrames={Math.ceil(script.seconds*30)}/>)}</>;
registerRoot(Root);