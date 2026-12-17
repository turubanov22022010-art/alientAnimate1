import React,{useEffect,useState} from 'react';
import {AbsoluteFill,Composition,Sequence,registerRoot,staticFile,useCurrentFrame,useVideoConfig,delayRender,continueRender,cancelRender,Html5Audio} from 'remotion';
import {N,W,M,P,V,I,Group,Box,Dot,SceneTransition} from './001/animation/core';
import {Backdrop,Paint,Mark} from './001/backgrounds/Backdrop';
import {DynamicCaptions} from './001/subtitles/DynamicCaptions';
import {Hook,WhatBank,Deposit,Credit,Interest,Margin,Creation,Uses,Burden,Contract,End} from './001/scenes/Scenes';
import data from './001/subtitles/timing.json';
let font;
function Panel({i,children}){
 const f=useCurrentFrame(),n=data.startsF[i+1]-data.startsF[i],light=[1,3,5,7,9].includes(i);
 const z=i===0?1+f*.00037:1+.016*Math.sin(3.14*f/n);
 return <svg viewBox="0 0 540 960" width="100%" height="100%" style={{position:'absolute',fontFamily:'Manrope, Arial, sans-serif'}}><Paint/><Backdrop i={i} f={f} light={light}/><Mark f={f} light={light}/>
 <Group x={260*(1-z)} y={375*(1-z)} s={z}>{React.cloneElement(children,{f})}</Group>
 <SceneTransition f={f} i={i} n={n}/></svg>
}
function Subs(){const f=useCurrentFrame();return <svg viewBox="0 0 540 960" width="100%" height="100%" style={{position:'absolute',fontFamily:'Manrope, Arial, sans-serif'}}><DynamicCaptions f={f}/></svg>}
function Episode(){
 const [h]=useState(()=>delayRender('Manrope Cyrillic'));const [ok,ready]=useState(false);
 useEffect(()=>{if(!font){let face=new FontFace('Manrope','url('+staticFile('001/fonts/Manrope.ttf')+')',{weight:'200 800'});font=face.load().then(loaded=>document.fonts.add(loaded))}
 font.then(()=>ready(true)).catch(cancelRender)},[]);
 useEffect(()=>{if(ok)continueRender(h)},[ok,h]);
 return <AbsoluteFill style={{background:N}}>{ok&&<>
 <Sequence name="Покупки" from={0} durationInFrames={145}><Panel i={0}><Hook/></Panel></Sequence>
 <Sequence name="Банк" from={145} durationInFrames={333}><Panel i={1}><WhatBank/></Panel></Sequence>
 <Sequence name="Вклад" from={478} durationInFrames={392}><Panel i={2}><Deposit/></Panel></Sequence>
 <Sequence name="Кредит" from={870} durationInFrames={359}><Panel i={3}><Credit/></Panel></Sequence>
 <Sequence name="Проценты" from={1229} durationInFrames={459}><Panel i={4}><Interest/></Panel></Sequence>
 <Sequence name="Доходы банка" from={1688} durationInFrames={201}><Panel i={5}><Margin/></Panel></Sequence>
 <Sequence name="Две записи" from={1889} durationInFrames={358}><Panel i={6}><Creation/></Panel></Sequence>
 <Sequence name="Задачи" from={2247} durationInFrames={318}><Panel i={7}><Uses/></Panel></Sequence>
 <Sequence name="Бюджет" from={2565} durationInFrames={450}><Panel i={8}><Burden/></Panel></Sequence>
 <Sequence name="Договор" from={3015} durationInFrames={198}><Panel i={9}><Contract/></Panel></Sequence>
 <Sequence name="Песочные часы" from={3213} durationInFrames={501}><Panel i={10}><End/></Panel></Sequence>
 <Sequence name="Субтитры"><Subs/></Sequence>
 <Html5Audio name="Dmitri" src={staticFile('001/voice/Dmitri-natural.wav')}/>
 </>}</AbsoluteFill>
}
const Root=()=> <><Composition id="Observation001Preview" component={Episode} width={540} height={960} durationInFrames={3714} fps={30}/><Composition id="Observation001" component={Episode} width={1080} height={1920} durationInFrames={3714} fps={30}/></>;
registerRoot(Root);