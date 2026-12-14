import React from 'react';
import {N,W,M,P,O,B,I,V,Jade,L,A,F,D,ar,G,Dot,Box,Line,Spark,fill,Type,bob,rose,cream,rust,Shadow,Steam,step} from '../series/ink';
import {Cloud} from '../series/props';

export function Heart({color=fill('cherry'),f=0}){
  return <G s={1+.038*Math.pow(Math.max(0,Math.sin(f*.21)),4)}>
    <path d="M0 63C-12 52 -74 10 -74 -25C-74 -68 -23 -78 0 -43C23 -78 74 -68 74 -25C74 10 12 52 0 63Z" stroke={N} strokeWidth="4" fill={color}/>
    <path d="M0 61Q66 9 71 -21Q40 18 0 41Q-25 33 -55 11Q-37 34 0 61" fill="#86234B" opacity=".28"/>
    <Line d="M-56 -27Q-56 -44 -37 -46" c={F} w={8} opacity=".71"/>
    <Spark f={f} x={39} y={-30} r={10}/>
  </G>;
}
export function Bowl({f,hot=1}){
  return <>
    <Shadow y={74} w={152}/>
    <ellipse cy={58} rx={137} ry={23} stroke={N} strokeWidth="3" fill={fill('porcelain')}/>
    <ellipse cy={56} rx={94} ry={13} fill="#AC8589" opacity=".57"/>
    <path d="M-111 -26Q-106 38 -45 55Q0 65 45 55Q106 38 111 -26Z" stroke={N} strokeWidth="4" fill={fill('cherry')}/>
    <path d="M-99 9 Q0 56 99 9" stroke={cream} strokeWidth="4" fill="none"/>
    <ellipse cy={-28} rx={112} ry={36} fill={cream} stroke={N} strokeWidth="4"/>
    <ellipse cy={-25} rx={101} ry={29} fill="#D37023"/>
    <ellipse cy={-21} rx={96} ry={25} fill={O}/>
    {[[34,-20],[-65,-25],[12,-9],[-4,-38],[68,-33],[-25,-31],[-32,-13],[58,-18]].map(([x,y],i)=>
      <G key={i} x={x+bob(f,i,2)} y={y} r={i*47}><Box x={-8} y={-4} w={14} h={8} r={3} c={[Jade,A,rust,cream][i%4]}/></G>)}
    <path fill={fill('chrome')} stroke={N} strokeWidth="2.4" d="M40 -18L106 -110C115 -124 136 -109 123 -98L51 -18Z"/>
    <ellipse cx={43} cy={-17} rx={15} ry={5} fill={O}/>
    <Steam f={f} k={hot} c={cream} y={-58}/>
  </>;
}

export function Oven({f,heat,children,label,door=0}){
  return <>
    <Shadow w={250} h={23} y={136}/>
    {[-135,135].map(x=><Box key={x} x={x-21} y={108} w={42} h={24} r={4} c={N}/>)}
    <Box x={-206} y={-124} w={412} h={246} r={29} c={fill('chrome')} stroke={N} strokeWidth="4"/>
    <Box x={-198} y={-119} w={353} h={229} c={cream} r={22}/>
    <Box x={-189} y={-106} w={316} h={208} c={N} r={20}/>
    <Box x={-179} y={-95} w={296} h={182} c="#283857" r={12}/>
    <Box x={-179} y={-95} w={296} h={182} c={rust} r={12} opacity={heat*.54}/>
    <Line d="M-152 -79H90" c={heat>.2?O:I} w={7} opacity={.6+heat*.35}/>
    <ellipse cx={-29} cy={54} rx={126} ry={16} fill={D} opacity=".38"/>
    <G x={-30}>{children}</G>
    <G x={-32} y={95*door} o={1-door}>
      <path d="M-140 39L-24 -94H14L-141 78ZM-113 83L43 -94H61L-95 83Z" opacity=".12" fill={F}/>
      <Line d="M130 -68V60" w={13} c={N}/><Line d="M128 -69V57" w={8} c={cream}/>
    </G>
    <Box x={135} y={-87} w={61} h={48} r={7} c={B}/>
    <Type x={165} y={-56} z={18} max={53} c={M}>{label}</Type>
    <G x={164} y={2} r={heat*244}><Dot r={22} c={fill('porcelain')} stroke={N} strokeWidth="3"/><Line d="M0 -16v9" w={4}/></G>
    <Dot r={13} x={164} y={49} c={heat>.2?rose:Jade} stroke={N} strokeWidth="2"/>
    <Line d="M149 81h31m-31 7h31" w={2}/>
  </>;
}

export function Bun({count=0,appear=1,f=0}){
  // The density changes with the recipe. Every raisin stays attached when the bun rotates.
  const raisins=[[-49,-14],[12,-37],[45,7],[-11,15],[-61,14],[56,-22],[-22,-42],[3,-9],[20,28],[69,-1],[-29,-9],[35,-17],[-39,28],[37,-42],[74,16],[-8,-29],[14,6],[-71,-5]];
  return <>
    <Shadow y={52} w={112} h={13}/>
    <path d="M-92 7C-92 -26 -68 -60 -17 -62C39 -69 95 -34 94 14Q94 54 23 57Q-93 64 -92 7Z" fill={fill('wood')} stroke={N} strokeWidth="3.5"/>
    <path d="M-90 0C-76 -75 24 -78 66 -39Q93 -18 92 10C83 45 -77 58 -90 0Z" fill={fill('butter')}/>
    <path d="M-76 0Q-64 -49 -18 -58Q-42 -42 -55 -4Q-65 7 -76 0M-20 -3Q-4 -51 23 -56Q6 -30 4 -9Q-4 5 -20 -3M36 0Q52 -28 60 -38Q55 -13 57 2Q43 10 36 0" fill="#FDE7A4"/>
    <Line d="M-79 -12Q-69 -35 -46 -42" c={cream} w={4} opacity=".71"/>
    <path d="M-70 34Q0 65 74 29" fill="none" stroke="#9B472E" strokeWidth="3"/>
    {raisins.slice(0,count).map(([x,y],i)=>{
      const t=i<6?1:step(appear,(i-6)*.05,.32);
      return <G key={i} x={x} y={y-86*(1-t)} r={i*128} s={t}>
        <ellipse rx={7.2} ry={5.8} fill="#9E552A"/><ellipse cx={1} cy={-1} rx={6.3} ry={5.2} fill="#45203B"/>
        <Line d="M-2 -3h3" c="#B9747F" w={1.7}/>
      </G>;
    })}
    {ar(12).map(i=><G key={i} x={-60+10*i} y={-29+52*((i*7%12)/12)} r={i*47}>
      <ellipse rx={2.8} ry={1.3} fill={cream} opacity=".85"/>
    </G>)}
  </>;
}

export function Bag({f=0,seal=true}){
  return <>
    <Shadow y={126} w={128} h={17}/>
    <path d="M-45 -78V-129C-45 -186 43 -186 43 -129V-78" fill="none" stroke={N} strokeWidth="13"/>
    <path d="M-45 -78V-129C-45 -186 43 -186 43 -129V-78" fill="none" stroke="#C47A40" strokeWidth="8"/>
    <path d="M-88 -94L86 -111L119 109L87 126L-108 118Z" fill={fill('wood')} stroke={N} strokeWidth="3.4"/>
    <path d="M86 -107L91 89L115 105M88 120L91 89L76 83" fill="none" stroke="#8E4A32" strokeWidth="3"/>
    <path d="M-100 -101l13 5 14 -6 14 6 13 -6 14 6 14 -6 14 6 14 -6 14 6 14 -6 14 6 14 -6 14 6 10 -5 8 226 -194 -6Z"
      fill={fill('butter')} stroke={N} strokeWidth="3" strokeLinejoin="round"/>
    <path d="M-101 -77L80 -81M-104 96L81 99M-84 -74L-88 92" fill="none" stroke="#88502A" strokeWidth="2" opacity=".38"/>
    <path d="M-39 -75V-121C-39 -170 38 -170 38 -121V-75" fill="none" stroke="#F6CA74" strokeWidth="8"/>
    <G x={-9} y={12} r={-7}>
      <Dot r={57} c={cream} stroke="#A4612F" strokeWidth="2"/>
      <Dot r={51} c="none" stroke={rust} strokeDasharray="3 5"/>
      {seal?<G s={.47}><Heart f={f}/></G>:<G s={.43}><Bun count={6}/></G>}
    </G>
  </>;
}
export function Bakery({f}){
  return <>
    <Box x={-183} y={-93} w={366} h={264} c={fill('butter')} stroke={N} strokeWidth="3"/>
    <Box x={-159} y={-40} w={195} h={168} c={fill('nightglass')} stroke={N} strokeWidth="4"/>
    <Box x={59} y={-40} w={95} h={210} c={Jade} stroke={N} strokeWidth="4"/>
    <Box x={70} y={-25} w={73} h={125} c={fill('enamel')} stroke={N} strokeWidth="3"/>
    <Dot x={78} y={116} r={6} c={O}/>
    <Line d="M-156 53H35" w={7} c={O}/>
    {ar(6).map(i=><G key={i} x={-124+(i%3)*63} y={32+65*Math.floor(i/3)} s={.29}><Bun count={i%2?0:6}/></G>)}
    <path fill={F} opacity=".16" d="M-152 24L-100 -33H-61L-152 75ZM-152 88L-50 -33H-39L-152 103ZM74 42L127 -23H140L74 66Z"/>
    <Box x={-162} y={-170} w={325} h={66} r={14} c={N} stroke={O} strokeWidth="4"/>
    <Type c={cream} y={-126} z={31} ls={2.8}>ПЕКАРНЯ</Type>
    {ar(10).map(i=><G key={i} x={-195+i*39}>
      <path d="M0 -50L7 -105H46L39 -50Q39 -17 20 -17Q0 -17 0 -50" fill={i%2?rose:cream} stroke={N} strokeWidth="2.5"/>
      <Line d="M2 -49H36" c={N} w={2} opacity=".2"/>
    </G>)}
    <Box x={-199} y={166} w={398} h={15} r={5} c={I}/>
  </>;
}
export function Street({f,y=490,pan=0}){
  return <>
    {ar(4).map(i=><Cloud key={i} x={((i*213+40+f*.21-pan*.3+1200)%805)-125} y={188+49*(i%3)} s={.6+.16*i} o={.77}/>)}
    <G y={y}>
      {ar(9).map(i=><G key={i} x={((i*104+pan*.66+936)%936)-149} y={-33-(i*61)%139}>
        <Box w={99} h={193} r={1} c={['#70ACC4','#95C6DE','#89B9CC'][i%3]}/>
        {ar(12).map(j=><Box key={j} x={12+28*(j%3)} y={16+31*Math.floor(j/3)} w={17} h={19} r={1} c={W} opacity=".49"/>)}
      </G>)}
      <Box x={0} y={0} w={540} h={560} c="#DDD7CC" r={0}/>
      <Box x={0} y={45} w={540} h={530} c={fill('enamel')} r={0}/>
      <Line d="M0 39H540" c={cream} w={6}/>
      {ar(8).map(i=><Box key={i} x={((i*112+pan+1792)%896)-110} y={159} w={60} h={6} r={2} c={W}/>)}
    </G>
  </>;
}
