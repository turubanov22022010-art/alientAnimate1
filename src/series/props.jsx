import React from 'react';
import {N,W,M,P,O,B,I,V,Jade,L,A,F,D,ar,G,Dot,Box,Txt,Line,Spark,step,pop,clamp,fill,Type,bob,rose,cream,rust,cyan,Shadow,Steam,rad} from './ink';

export function Earth({f=0}){
  return <>
    <Dot r={119} c={M} opacity=".07"/>
    <Dot r={109} c={M} opacity=".16"/>
    <Dot r={102} c={fill('ocean')} stroke={cyan} strokeWidth="2"/>
    <G r={-9+f*.017}>
      <path d="M-94 -25 Q-85 -66 -40 -88 L-14 -78 -22 -61 -45 -54 -32 -45 -14 -49 -7 -32 -30 -20 -30 -5 -43 -3 -52 -16 -65 -9 -59 9 -74 3Z
        M-58 13 L-29 5 -18 15 2 20 -8 41 -22 50 -31 76 -47 83 -50 57 -66 37Z
        M0 -82L19 -93 38 -85 23 -66 5 -62Z
        M9 -42L47 -72 70 -62 91 -34 69 -36 64 -15 52 -7 40 -24 23 -21 12 -29Z
        M15 -13L47 -11 59 9 78 14 54 36 46 58 25 70 16 41 19 26 -2 23 -9 3Z M66 53L81 32 80 48Z"
        fill={fill('seafoam')} stroke="#166D88" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M-89 -40Q-6 -6 94 -36M-96 20Q-6 46 94 23M0 -102Q-62 -16 0 102Q75 0 0 -102" stroke={cream} opacity=".18" fill="none"/>
      {[[26,-51,38],[-66,-19,25],[28,28,44],[-33,48,20],[51,-3,18]].map(([x,y,w],i)=>
        <G key={i} x={x+bob(f*.7,i,9)} y={y} o={.84}><Line d={'M'+(-w/2)+' 0h'+w} w={6} c={F}/><Line d={'M-3 -6h'+w/2} w={4} c={F}/></G>)}
    </G>
    <path d="M40 -93 A102 102 0 1 1 -83 59 Q80 116 40 -93Z" fill="#202657" opacity=".38"/>
    <path d="M-96 -18Q-80 -86 -24 -92" fill="none" stroke={L} strokeWidth="3" strokeLinecap="round"/>
  </>;
}
export function Moon(){
  return <>
    <Dot r={54} c={cream} opacity=".09"/>
    <Dot r={46} c={fill('porcelain')} stroke={cream} strokeWidth="2.2"/>
    {[[-20,-11,11],[8,-26,7],[26,-8,4],[19,16,13],[-14,24,6],[1,6,3],[-34,6,3]].map(([x,y,r],i)=>
      <G key={i} x={x} y={y}><Dot y={2} r={r} c={F} opacity=".63"/><Dot r={r} c="#AFA8AF"/><Dot y={1} x={1} r={r*.77} c="#C7BEBF"/></G>)}
    <path fill="#666086" opacity=".27" d="M27 -37A46 46 0 1 1-40 23Q39 48 27 -37"/>
  </>;
}
export function Sun({f}){
  return <>
    {[1.75,1.49,1.26].map(r=><Dot key={r} r={60*r} c={A} opacity=".19"/>)}
    <G r={f*.15}>{ar(20).map(i=><G key={i} r={i*18}><Line d={'M0 -68v-'+(i%2?8:15)} c="#FFD164" w={3}/></G>)}</G>
    <Dot r={59} c={fill('butter')} stroke="#FFE695" strokeWidth="2"/>
  </>;
}
export function Cloud({x=0,y=0,s=1,c=cream,o=1}){
  return <G x={x} y={y} s={s} o={o}>
    <path fill={c} d="M-68 13 Q-70 -5 -45 -5 A30 30 0 0 1 12 -14 Q34 -24 42 -3 Q63 -5 72 13Z"/>
    <Line c={c} w={3} d="M-39 21H29M38 21h7"/>
  </G>;
}
export function Phone({f=0,children,caseColor=P,battery=76,time='18:41',screen=fill('nightglass')}){
  return <>
    <Box x={-112} y={-211} w={230} h={438} r={38} c={N}/>
    <Box x={-116} y={-218} w={232} h={436} r={38} c={caseColor} stroke={N} strokeWidth="3"/>
    <Line d="M-111 -151v-24q0-37 35-37H65" c={F} w={2.4} opacity=".7"/>
    <Line d="M-118 -117v24M-118 -72v24M118 -87v45" c={I} w={6}/>
    <Box x={-107} y={-209} w={214} h={418} r={31} c={screen} stroke={N} strokeWidth="4"/>
    <Box x={-36} y={-197} w={72} h={19} r={10} c="#070D19"/>
    <Dot r={4.2} x={21} y={-188} c="#233451"/><Dot r={1.5} x={20} y={-189} c={D}/>
    <Txt x={-67} y={-182} z={13} c={F}>{time}</Txt>
    {ar(3).map(i=><Box key={i} x={48+i*4} y={-185-i*3} w={2.8} h={4+i*3} r={1} c={F}/>)}
    <Box x={65} y={-192} w={22} h={11} c="none" stroke={F} r={3}/>
    <Box x={67} y={-190} w={18*battery/100} h={7} c={battery<20?rose:M} r={1.4}/>
    <Line d="M89 -189v4" c={F} w={1.5}/>
    {children}
    <Line d="M-35 195H35" c={cream} w={4} opacity=".82"/>
  </>;
}
export function Bubble({x=0,y=0,w=164,h=60,z=25,t=1,side=1,c=M,fg=N,label,children}){
  return <G x={x+side*w*.39*(1-t)} y={y+(1-t)*23} s={t}>
    <G y={4} o={.2}><Box w={w} h={h} r={h*.34} x={-w/2} y={-h/2} c={N}/></G>
    <Box w={w} h={h} r={h*.34} x={-w/2} y={-h/2} c={c}/>
    <path transform={'translate('+(side*(w/2-8))+' '+(h/2-15)+') scale('+side+' 1)'} fill={c} d="M-20 14Q0 22 15 17Q5 15 8 -6Z"/>
    {label&&<Type c={fg} max={w-28} z={z} y={z*.34}>{label}</Type>}
    {children}
  </G>;
}
export function Mug({f=0,color=M,hot=0,c=cream,flip=false}){
  return <>
    <Shadow y={63} w={106} h={17}/>
    <ellipse cy={52} rx={89} ry={17} fill={fill('porcelain')} stroke={N} strokeWidth="2.6"/>
    <ellipse cy={50} rx={63} ry={9} fill="#BB9C9F" opacity=".6"/>
    <g transform={flip?'scale(-1,1)':''}>
      <path d="M49 -32 C109 -48 91 25 53 25H40V9H49C75 9 79 -27 49 -15Z" fill={color} stroke={N} strokeWidth="3"/>
      <path d="M-58 -44Q-56 47 -29 52Q0 58 29 52Q56 47 58 -44Z" stroke={N} strokeWidth="3" fill={color}/>
      <path d="M58 -42Q56 47 29 52Q17 53 7 54Q32 28 30 -30" fill={N} opacity=".17"/>
      <Line d="M-46 -25Q-44 8 -33 27" c={F} w={7} opacity=".55"/>
      <ellipse cy={-45} rx={58} ry={14} fill={cream} stroke={N} strokeWidth="3"/>
      <ellipse cy={-43} rx={50} ry={9} fill="#783927"/>
      <path d="M-32 -44Q-18 -47 -9 -46" stroke="#E7A35B" strokeLinecap="round" strokeWidth="3" fill="none"/>
      <Line d="M-54 0Q0 15 54 0" c={cream} w={3} opacity=".68"/>
    </g>
    <Steam f={f} y={-48} k={hot} c={c}/>
  </>;
}
export function Bus({f=0,spin=0,open=0,paint=fill('brass')}){
  return <>
    <Shadow w={117} h={11} y={47}/>
    <G y={-1+Math.sin(f*.31)*.8}>
      <path d="M-99 31V-2L-88 -36Q-85 -45 -68 -45H83Q99 -45 99 -31V32Z" stroke={N} strokeWidth="3" strokeLinejoin="round" fill={paint}/>
      <Line d="M-77 -40H77" c={cream} opacity=".79" w={3}/>
      <path d="M-94 -2L-84 -32H-62V-2Z" stroke={N} strokeWidth="2" fill={I}/>
      <path d="M-90 -6L-82 -29H-74L-85 -6Z" fill={cyan} opacity=".54"/>
      {ar(5).map(i=><G key={i} x={-22+i*23}>
        <Box x={0} y={-32} w={19} h={27} r={3} c={I} stroke={N} strokeWidth="1.8"/>
        <path fill={cyan} opacity=".46" d="M2 -10L13 -30H17L9 -10Z"/>
        <Line c="#719ABB" w={2} d="M1 -23H18"/>
      </G>)}
      <Box x={-99} y={4} w={198} h={6} c={N} r={0}/>
      <Box x={-103} y={24} w={205} h={10} c={I} stroke={N} r={4}/>
      <Box x={-101} y={10} w={11} h={10} c={cream} stroke={N} r={3}/>
      <Box x={91} y={8} w={9} h={13} c={rust} r={2} stroke={N}/>
      <Box x={-56} y={-33} w={28} h={62} r={2} c={N}/>
      {[-1,1].map(k=><G key={k} x={-42+k*(6+open*11)}>
        <Box x={-5.5} y={-31} w={11} h={58} c={B} stroke={O} r={1}/>
        <Box x={-4} y={-28} w={8} h={28} c={cyan} opacity=".57" r={1}/>
      </G>)}
      <Line c={N} w={2.3} d="M-89 -26h-14v11"/><Box x={-106} y={-18} w={6} h={10} r={2} c={B}/>
      {ar(3).map(i=><Line key={i} d={'M78 '+(13+i*3)+'h8'} w={1.2} c={N}/>)}
    </G>
    {[-72,61].map(x=><G key={x} x={x} y={32} r={spin}>
      <Dot r={17} c={N}/><Dot r={10} c={fill('chrome')}/><Dot r={4} c={I}/>
      {ar(5).map(i=><G key={i} r={i*72}><Dot r={1.1} y={-7} c={N}/></G>)}
    </G>)}
  </>;
}
export function Plant({f=0,x=0,y=0,s=1}){
  return <G x={x} y={y} s={s}>
    {[-58,-36,-7,23,52].map((angle,i)=><G key={i} r={angle+2*Math.sin(f*.034+i)} s={.82+.3*(i%3)/2}>
      <path d="M0 0Q-32 -53 0 -81Q29 -58 0 0" fill={i%2?Jade:fill('leaf')} stroke={N} strokeWidth="1.9"/>
      <Line d="M0 3V-59" w={2} c={N} opacity=".54"/>
    </G>)}
    <path d="M-35 0L-27 46H27L35 0Z" fill={fill('cherry')} stroke={N} strokeWidth="2.5"/>
    <Box x={-39} y={-6} w={78} h={16} c={O} stroke={N} r={4} strokeWidth="2"/>
    <Line d="M-20 16L-17 37" w={5} c={A}/>
  </G>;
}
