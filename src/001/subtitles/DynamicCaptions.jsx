import React from 'react';
import data from './timing.json';
import {N,O,M,W,F,step,Group,Box,Txt} from '../animation/core';
const cache=new Map();
function lines(words){
 const key=words.map(x=>x.text).join(' ');if(cache.has(key))return cache.get(key);
 const ctx=document.createElement('canvas').getContext('2d');ctx.font='800 29px Manrope, Arial';
 const width=s=>ctx.measureText(s.map(t=>t.text).join(' ')).width;
 let split=[words],size=29;if(width(words)>438){
 let best=1e4;for(let i=1;i<words.length;i++){
 const a=words.slice(0,i),b=words.slice(i);let price=Math.max(width(a),width(b))+(/^(и|с|за|у|к|в|на|по|—)$/i.test(a.at(-1).text)?60:0)+(b[0].text==='—'?30:0);
 if(price<best){split=[a,b];best=price}
 }}
 let sizes=split.map(width);size=Math.min(29,29*436/Math.max(...sizes));
 let res={split,size,w:Math.max(...sizes)*size/29+36};if(document.fonts.check('800 29px Manrope'))cache.set(key,res);return res
}
export function DynamicCaptions({f}){
 let ms=f*1000/30,p=data.pages.find(x=>ms>=x.start-12&&ms<x.end-12);
 if(!p)return null;let {split,size,w}=lines(data.words.slice(p.a,p.b)),h=split.length===1?60:96;
 let t=step(ms,p.start-27,101);return <Group x={257} y={741+5*(1-t)} o={.76+.24*t}>
 <Box x={-w/2} y={-h/2+3} w={w} h={h} r={16} c="#070F1A" opacity=".32"/>
 <Box x={-w/2} y={-h/2} w={w} h={h} r={16} c="#0B1324" stroke="#3B4C69" strokeWidth={1.3}/>
 {split.map((l,i)=><Txt key={i} y={size*.34+(i-(split.length-1)/2)*35} ls={0} z={size} c={F}>{l.map((w,j)=>{
 let speaking=w.startMs<=ms+16&&ms-18<w.endMs;
 const hot=(w.startMs>=data.words[122].startMs&&w.startMs<=data.words[124].startMs)||/кредит|долг|расход|вернут|выплат|плат[её]|нет|обязател|дополнит|процент|завтра/iu.test(w.text);
 return <tspan key={j} fill={speaking?(hot?O:M):F}>{(j?' ':'')+w.text}</tspan>
 })}</Txt>)}</Group>
}