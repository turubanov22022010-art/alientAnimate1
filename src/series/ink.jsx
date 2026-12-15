import React from 'react';
import {Easing, interpolate} from 'remotion';
import {
  N, W, M, P, O, B, I, V, G as Jade, L, A, F, D, ar, Group as G, Dot, Box,
  Txt, Line, Spark, step, pop, clamp, lerp, tr,
} from '../001/animation/core';
export {N,W,M,P,O,B,I,V,Jade,L,A,F,D,ar,G,Dot,Box,Txt,Line,Spark,step,pop,clamp,lerp,tr};
export const rose='#FF7A78', plum='#362458', teal='#155958', cyan='#64CDF7', cream='#FFF8E8', rust='#B34632';
export const fill=id=>'url(#'+id+')';
export const rad=a=>a*Math.PI/180;
export const arc=(a,r)=>[r*Math.cos(rad(a)), r*Math.sin(rad(a))];
export const out=(f,a=0,d=18)=>interpolate(f,[a,a+d],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
export const ink=light=>light?N:cream;
export const accent=light=>light?Jade:M;
export const bob=(f,t=0,s=1)=>Math.sin(f/17+t)*s;

// A cue always refers to one spoken phrase within this shot, even after a new alignment.
export function cues(f,beats,n) {
  const at=i=>i<0?0:(beats[i]??n);
  const v=(i,d=17,shift=0)=>step(f,at(i)+shift,d);
  const q=(i,d=23,shift=0)=>pop(f,at(i)+shift,d);
  const run=(i,j)=>clamp((f-at(i))/Math.max(1,at(j)-at(i)));
  const span=(i,j)=>step(f,at(i),Math.max(1,at(j)-at(i)));
  const show=(i,j,d=12)=>v(i,d)*(1-v(j,d));
  return {f,n,at,v,q,span,run,show,p:clamp(f/n)};
}

const palettes = {
  space:['#1C3554','#121D36','#0D1426'], violet:['#483366','#281F4A','#16162E'],
  pine:['#14505C','#153743','#122138'], page:['#FFF8E6','#F6E9D3','#EFD5BA'],
  sky:['#D5F6F5','#A5DEED','#7ABBD9'], lilac:['#F4EEFE','#E4DCF4','#CAC0E7'],
  blush:['#FFF0DE','#F6D6C2','#E8BFB5'], butter:['#FFEDB0','#FFB75C','#D26C35'],
  chrome:['#FAFFFF','#B8C9D7','#72819D'], porcelain:['#FFFFFF','#F8E6D9','#CEB7AE'],
  grape:['#C7A7FF','#9560D3','#50277D'], seafoam:['#AEFFE3','#42D7BF','#168887'],
  cherry:['#FFBA8F','#FF736E','#BB3052'], ocean:['#83DCFF','#437DDD','#31488B'],
  enamel:['#536987','#233552','#101A33'], wood:['#FFB679','#C26B44','#823E33'],
  brass:['#FFF491','#FFC044','#CE6B25'], leaf:['#C0EE83','#5CBD63','#1C795F'],
  nightglass:['#354881','#1A2648','#101729'], cerulean:['#6DE4EF','#28A9C5','#255BA7'],
};
export function Inks(){
  return <defs>
    {Object.entries(palettes).map(([name,[a,b,c]])=><linearGradient key={name} id={name}
      x1="0" y1="0" x2={['space','page','violet','sky','pine','lilac','blush'].includes(name)?'.18':'.66'} y2="1">
      <stop stopColor={a}/><stop offset=".59" stopColor={b}/><stop offset="1" stopColor={c}/>
    </linearGradient>)}
    <radialGradient id="halo"><stop stopColor={M} stopOpacity=".14"/><stop offset="1" stopColor={M} stopOpacity="0"/></radialGradient>
    <radialGradient id="shade"><stop stopColor="#080D26" stopOpacity=".58"/><stop offset="1" stopColor="#080D26" stopOpacity="0"/></radialGradient>
    <pattern id="papergrain" width="27" height="31" patternUnits="userSpaceOnUse">
      <path d="M6 1h.4M21 6h.2M7 18h.6M25 28h.2M2 29h.3M19 23h.1M13 11h.4" stroke="#8478AD" strokeWidth="1.3" strokeLinecap="round"/>
    </pattern>
    <pattern id="lining" width="9" height="9" patternTransform="rotate(32)" patternUnits="userSpaceOnUse">
      <path d="M2 0V9" stroke={N} strokeWidth="2" opacity=".14"/>
    </pattern>
    <pattern id="knit" width="12" height="9" patternUnits="userSpaceOnUse">
      <path d="M1 0Q1 5 6 7Q11 5 11 0" stroke={cream} strokeWidth="1.3" fill="none" opacity=".25"/>
    </pattern>
    <pattern id="wrapping" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 4H20M4 0V20" stroke={rust} opacity=".22" strokeWidth="5"/></pattern>
  </defs>;
}

export function Trace({d,t=1,c=cream,w=3,...props}){
  if(t<=0)return null;
  return <path d={d} pathLength="1" strokeDasharray="1 1" strokeDashoffset={1-clamp(t)} stroke={c}
    strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" {...props}/>;
}
export function Shadow({x=0,y=0,w=94,h=14,o=1}){
  return <ellipse cx={x} cy={y} rx={w} ry={h} fill={fill('shade')} opacity={o}/>;
}
export function Burst({t, x=0,y=0,c=O,r=56,count=9,angle=0}){
  if(t<=0||t>=1)return null;
  return <G x={x} y={y} r={angle} o={1-t*t}>{ar(count).map(i=><G key={i} r={i*360/count}><Line d={'M0 '+(-r*(.64+.48*t))+'v'+(-r*(.25-.22*t))} w={4-2*t} c={c}/></G>)}</G>;
}
export function Flare({x,y,f,c=M,delay=0}){
  return <G x={x} y={y}>{[0,1].map(i=>{const t=((Math.max(0,f-delay)+24*i)%48)/48;return <Dot key={i} r={9+31*t} stroke={c} strokeWidth={3-2*t} c="none" opacity={1-t}/>})}<Dot r={6} c={c}/><Dot r={2.5} c={F}/></G>;
}
let measureContext;
export function measure(str,size=29,weight=800) {
  measureContext??=document.createElement('canvas').getContext('2d');
  measureContext.font=weight+' '+size+'px Manrope, sans-serif';
  return measureContext.measureText(str).width;
}
export function Type({children,z=26,max=420,ls=0,...p}){
  const available=max-Math.max(0,ls)*String(children).length;
  const chosen=Math.min(z,z*available/Math.max(1,measure(String(children),z,p.b||800)));
  return <Txt {...p} z={chosen} ls={ls} style={{fontVariantNumeric:'tabular-nums'}}>{children}</Txt>;
}
export function Title({x=262,y=166,z=44,c=cream,children,t=1,max=426,r=0}){
  return <G x={x} y={y+(1-t)*16} r={r} o={clamp(t*1.5)} s={.96+.04*t}><Type c={c} z={z} max={max} ls={-1.1}>{children}</Type></G>;
}
export function Tag({x=0,y=0,w=160,h=39,z=18,c=N,fg=cream,t=1,r=0,children}){
  return <G x={x} y={y} r={r} s={t}>
    <Box x={-w/2} y={-h/2+4} w={w} h={h} r={9} c={N} opacity=".16"/>
    <Box x={-w/2} y={-h/2} w={w} h={h} r={9} c={c}/>
    <Type c={fg} z={z} y={z*.34} max={w-22} ls={.35}>{children}</Type>
  </G>;
}
export function Steam({f,x=0,y=0,c=cream,k=1}){
  return <G x={x} y={y} o={k}>{ar(4).map(i=>{
    const u=(f/62+i*.29)%1, dx=Math.sin(u*5)*11, h=22+27*u;
    return <Line key={i} d={'M'+(i-1.5)*16+' '+-u*68+' q'+dx+' '+(-h*.3)+' 0 '+(-h*.55)+' t0 '+(-h*.52)}
      c={c} w={4+i%2} opacity={.7*Math.sin(u*Math.PI)}/>;
  })}</G>;
}
export function Clock({f=0,minutes=0,s=1,x=0,y=0,r=0,face=cream,rim=P}){
  return <G x={x} y={y} s={s} r={r}>
    <Dot y={6} r={74} c={N} opacity=".65"/><Dot r={74} c={rim} stroke={N} strokeWidth="3"/>
    <Dot r={65} c={face} stroke={N} strokeWidth="3"/>
    {ar(60).map(i=><G key={i} r={6*i}><Line d={i%5?'M0 -59v2':'M0 -59v8'} c={N} w={i%5?1:3.7}/></G>)}
    <G r={minutes/2}><Line d="M0 4V-31" w={8}/></G>
    <G r={minutes*6}><Line d="M0 4V-45" w={5}/></G>
    <G r={f*.2}><Line d="M0 10V-48" c={rust} w={1.8}/></G><Dot r={5} c={rust}/>
  </G>;
}
export function Paper({w=206,h=252,c=cream,children}){
  return <>
    <Box x={-w/2+5} y={-h/2+7} w={w} h={h} r={7} c={N} opacity=".2"/>
    <Box x={-w/2} y={-h/2} w={w} h={h} r={7} c={c} stroke={N} strokeWidth="2"/>
    <path d={'M'+(w/2-32)+' '+(-h/2)+'l32 32h-26q-6 0-6-6z'} fill="#C5B9BC"/>
    {children}
  </>;
}
export function Stamp({text,t=1,x=0,y=0,angle=-12,c=rust,w=190}){
  return <G x={x} y={y} s={1+(1-t)*.7} o={t} r={angle}>
    <Box x={-w/2} y={-30} w={w} h={60} c={cream} fillOpacity=".86" stroke={c} strokeWidth="5" r={6}/>
    <Box x={-w/2+6} y={-24} w={w-12} h={48} c="none" stroke={c} strokeWidth="1" r={3}/>
    <Type c={c} z={31} ls={1} y={10} max={w-24}>{text}</Type>
  </G>;
}
export function Stars({f,n=44,shift=0}){
  return <>{ar(n).map(i=>{
    const x=(19+i*157.43)%540,y=95+((i*53.31+shift)%600);
    return <G key={i} x={x+bob(f*.19,i,5)} y={y+bob(f*.33,i,4)} o={.53+.29*Math.sin(i+f*.044)}>
      {i%8===0?<Spark f={f*.3} r={5+i%4} c={i%3===0?A:F}/>:<Dot r={i%3*.5+.56} c={i%4?D:M}/>}
    </G>;
  })}</>;
}
export function SceneGround({kind,light,f,index}){
  const pale=ink(light);
  return <>
    <Box c={fill(kind)} w={540} h={960} r={0}/>
    <Box c={fill('papergrain')} w={540} h={960} r={0} opacity={light?.23:.14}/>
    {!light&&<><Dot x={260} y={344} r={415} c={fill('halo')}/><Stars f={f} shift={index*59}/></>}
    <G x={262} y={410} r={-27+index*18+f*.019} o={light?.087:.09}>
      <Dot r={240} c="none" stroke={pale} strokeWidth=".9"/>
      <Dot r={300} c="none" stroke={pale} strokeDasharray="2 9"/>
      <ellipse rx="390" ry="170" fill="none" stroke={pale}/>
    </G>
  </>;
}
