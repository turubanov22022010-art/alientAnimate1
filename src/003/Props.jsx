import React from 'react';
import {N,W,M,P,O,B,I,V,Jade,L,A,F,D,ar,G,Dot,Box,Line,Spark,step,clamp,fill,Type,bob,rose,cream,rust,Shadow,Trace,plum} from '../series/ink';
import {Plant,Moon,Sun,Cloud} from '../series/props';

export function Diadem({f}){
  return <>
    <path d="M-82 45 L-108 -40 -57 -10 -51 -71 -21 -27 0 -92 26 -27 57 -70 61 -10 109 -40 82 45Z"
      fill={fill('brass')} stroke={N} strokeWidth="4.5" strokeLinejoin="round"/>
    <path d="M-104 -35L-42 15H-86ZM-49 -63L-7 7H-39ZM55 -63L35 13H7ZM103 -35L82 23H56Z" fill="#C77420" opacity=".66"/>
    <path d="M0 -88 L-21 -13 0 -29 22 -13Z" fill={cream} opacity=".72"/>
    {[[-108,-41],[-51,-71],[0,-94],[57,-70],[109,-40]].map(([x,y],i)=><G key={i} x={x} y={y}><Dot r={i===2?13:10} c={fill('brass')} stroke={N} strokeWidth="3"/><Dot r={3} x={-3} y={-3} c={F}/></G>)}
    <path d="M-87 13Q0 30 87 13L81 51Q0 66 -81 51Z" fill="#FDB642" stroke={N} strokeWidth="4"/>
    <Line d="M-80 20Q0 36 80 20" c="#FFF19E" w={5}/>
    <Line d="M-77 43Q0 58 77 43" c="#A95725" w={4}/>
    {[-1,1].map(i=><G key={i} x={i*57} y={34}><Dot r={9} c={fill('seafoam')} stroke={N} strokeWidth="2.5"/></G>)}
    <path d="M0 -1L25 25L0 60L-25 25Z" fill={fill('cherry')} stroke={N} strokeWidth="3"/>
    <path d="M0 4V52L-20 25Z" fill="#FFCAC0" opacity=".6"/>
    <Spark f={f} x={-56} y={-74} r={15} c={F}/>
    <Spark f={-f+34} x={68} y={21} r={10} c={F}/>
  </>;
}

export function Calyx(){
  return <>
    <path d="M-19 0C-19 -21 -16 -42 -29 -64Q-5 -78 9 -57Q19 -41 15 -9
      Q53 -22 82 29Q50 14 33 30L39 69Q12 61 0 35Q-19 65 -41 66L-32 33Q-50 19 -84 32Q-66 -12 -19 0Z"
      stroke={N} strokeWidth="4" strokeLinejoin="round" fill={fill('leaf')}/>
    <Line d="M-16 -58Q1 -44 -1 17M-10 18L-27 46M10 17L26 46" c="#347646" w={4}/>
    <Line d="M-57 17Q-34 4 -18 10" c="#EDFFAC" w={4}/>
  </>;
}

export function Eggplant({squash=false}){
  return <>
    <path d="M-46 -69C-39 -120 46 -124 51 -66C54 -18 98 7 91 68C79 158 -87 146 -95 62C-99 21 -51 -22 -46 -69Z"
      fill={squash?fill('leaf'):fill('grape')} stroke={N} strokeWidth="4"/>
    <path d="M53 -38Q126 100 0 128Q55 100 53 -38Z" fill={N} opacity=".22"/>
    <Line d="M-19 -60C-23 -22 -53 -2 -60 30M-60 49v10" w={13} c={F} opacity=".47"/>
    <G y={-105} s={.75}><Calyx/></G>
  </>;
}
export function Zucchini(){
  return <G r={34}>
    <path d="M-30 -114L-24 -146H19L24 -112C53 -103 47 -60 50 -12C51 40 78 133 0 138C-78 139 -54 44 -52 -24Q-52 -103 -30 -114Z"
      stroke={N} strokeWidth="4" fill={fill('leaf')}/>
    {[-1,0,1].map(i=><Line key={i} d={'M'+i*17+' -102Q'+i*37+' 2 '+i*29+' 103'} c="#EAED86" w={5} opacity=".6"/>)}
    <Box x={-28} y={-148} w={51} h={39} r={6} c={Jade} stroke={N} strokeWidth="4"/>
    {ar(14).map(i=><Dot key={i} x={-39+(i*31)%76} y={-90+15*i} r={2.2} c="#EEFF9A"/>)}
  </G>;
}
export function Keychain(){
  return <>
    <G r={19}><path d="M-12 14H12V117H-10L-18 109L-5 94L-13 84L-5 74L-12 63Z" fill={fill('chrome')} stroke={N} strokeWidth="3"/>
      <Box x={-33} y={-8} w={66} h={49} c={V} r={12} stroke={N} strokeWidth="3"/><Line d="M-17 15H16" c={P}/></G>
    <G r={-19}><path d="M-11 31H11V96H32V113H-11Z" stroke={N} strokeWidth="3" fill={fill('brass')}/>
      <Dot y={29} r={23} c="none" stroke={N} strokeWidth="16"/><Dot y={29} r={23} c="none" stroke={A} strokeWidth="10"/></G>
    <Dot y={-14} r={24} c="none" stroke={N} strokeWidth="10"/><Dot y={-14} r={24} c="none" stroke={D} strokeWidth="6"/>
  </>;
}
export function Table({f=0,y=502}){
  return <G y={y}>
    <Box x={-5} w={550} h={640} c={fill('wood')} r={0} stroke={N} strokeWidth="3"/>
    {ar(7).map(i=><G key={i} y={i*67+28}>
      <Line d={'M0 0q'+(60+i*9)+' -13 168 0t180 3t214 -4M11 25H529'} w={2} c="#692923" opacity=".25"/>
      <ellipse cx={30+(i*233)%490} cy={11} rx={21} ry={3} stroke="#7E392B" strokeWidth="2" fill="none" opacity=".23"/>
    </G>)}
    <path d="M0 0H540V12H0Z" fill={A} opacity=".52"/>
  </G>;
}
export function Kitchen({f,day=false}){
  return <>
    <Box y={102} w={540} h={524} r={0} c={day?'#A7D4CC':'#534774'}/>
    {ar(8).map(i=><path key={i} d={'M'+i*72+' 102v420M0 '+(102+60*i)+'h540'} opacity=".18" stroke={N} strokeWidth="2"/>)}
    <G x={285} y={272}>
      <Box x={-154} y={-139} w={308} h={282} c={fill('wood')} stroke={N} strokeWidth="4" r={11}/>
      <Box x={-134} y={-120} w={268} h={245} c={fill(day?'sky':'violet')} r={2}/>
      {day?<><G y={-41} x={62} s={.69}><Sun f={f}/></G><Cloud x={-62+8*Math.cos(f*.01)} y={-24} s={.66}/></>:<>
        <G x={-63} y={-65} s={.81}><Moon/></G>
        {ar(12).map(i=><Spark f={f+i*5} r={i%2?4:6} key={i} x={-119+(i*77)%232} y={-111+(i*61)%154}/>)}</>}
      {ar(8).map(i=><G key={i} x={-134+33*i}>
        <Box y={59-11*(i%4)} w={34} h={60+11*(i%4)} r={0} c={day?'#7DA6AE':B}/>
        {ar(3).map(j=><Box key={j} x={5} y={64+j*18-11*(i%4)} w={9} h={10} r={0} c={A} opacity=".63"/>)}
      </G>)}
      <path d="M-7 -121H7V120H-7ZM-135 -12H135V-2H-135Z" fill="#BE7247"/>
      <Box x={-168} y={117} w={336} h={26} c={fill('butter')} r={5} stroke={N} strokeWidth="3"/>
    </G>
    <Plant f={f} x={74} y={399} s={1.67}/>
    <G x={464} y={386}><Box w={97} h={99} c={P} r={12} stroke={N} strokeWidth="3"/><Box x={-4} y={-14} w={95} h={26} c={N}/></G>
    <Table y={457}/>
  </>;
}

export function Spool({hue=rose}){
  return <>
    <Box x={-28} y={-48} w={56} h={94} c={A} r={4} stroke={N} strokeWidth="2"/>
    <Box x={-37} y={-33} w={74} h={64} r={8} c={hue} stroke={N} strokeWidth="3"/>
    {ar(13).map(i=><Line key={i} d={'M-34 '+(i*4.4-27)+'l68 '+(i%3?-5:4)} w={1.6} c={i%2?N:cream} opacity=".31"/>)}
    {[-1,1].map(i=><Box key={i} x={-42} y={i*38-7} w={84} h={15} r={5} c={fill('butter')} stroke={N} strokeWidth="3"/>)}
  </>;
}
export function Scissors({f}){
  return <>
    {[-1,1].map(i=><G key={i} r={i*(18+12*Math.sin(f*.21))}>
      <path d="M-9 21V-130Q8 -118 9 -17L7 52H-7Z" fill={fill('chrome')} stroke={N} strokeWidth="3"/>
      <path d="M-7 -116L-7 -19 0 -33Z" fill={cream}/>
      <ellipse cy={72} rx={23} ry={34} stroke={N} strokeWidth="21" fill="none"/>
      <ellipse cy={72} rx={23} ry={34} stroke={i>0?O:M} strokeWidth="14" fill="none"/>
    </G>)}
    <Dot r={11} c={N}/><Dot r={7} c={D}/><Line d="M-4 3L4 -3" w={2}/>
  </>;
}

export function Sewing({f}){
  const stroke=.5+.5*Math.sin(f*.87);
  return <>
    <Shadow y={123} w={230} h={23}/>
    <G x={61} y={-112} s={.68}><Spool/></G>
    <Line d="M74 -121L-113 -127L-131 -75V78" c={rose} w={3}/>
    <Box x={-212} y={84} w={424} h={43} r={15} c={Jade} stroke={N} strokeWidth="4"/>
    <Box x={-212} y={77} w={424} h={28} r={10} c={fill('seafoam')} stroke={N} strokeWidth="4"/>
    <path d="M-208 73Q-132 66 -67 72L-50 83L-199 89Z" fill={P} stroke={N} strokeWidth="2"/>
    <Line d={'M'+(-194+f%9)+' 79h112'} c={cream} w={3} strokeDasharray="4 5"/>
    <G y={12*stroke}>
      <Line d="M-123 0V66" c={N} w={7}/><Line d="M-123 0V66" c={D} w={3}/>
      <Line d="M-139 0V47L-123 50V63" c={rose} w={2}/>
    </G>
    <Line d="M-102 -10V70H-139" c={I} w={8}/>
    <path d="M-151 14Q-168 14 -168 -7V-62Q-168 -98 -132 -98H129Q171 -98 171 -59V79H44V62H57V-6Q57 -27 32 -27H-74V-3Q-74 14 -93 14Z"
      fill={fill('seafoam')} stroke={N} strokeWidth="4"/>
    <Line d="M-154 -38V-64Q-154 -85 -128 -85H123" c={L} w={6}/>
    <Box x={-144} y={-58} w={17} h={53} c={I} r={6}/>
    <Box x={-80} y={-76} w={128} h={32} r={14} c={Jade}/>
    <path d={'M-67 -60h92'} stroke={A} strokeDasharray="6 4" strokeWidth="3" strokeDashoffset={f%10}/>
    <G x={115} y={-31} r={f*7}>
      <Dot r={44} c={fill('chrome')} stroke={N} strokeWidth="3"/>
      <Dot r={33} c={I}/>{ar(6).map(i=><G r={60*i} key={i}><Line d="M0 -13V-31" w={9} c={D}/></G>)}
      <Dot r={11} c={O}/>
    </G>
    <Box x={92} y={31} w={45} h={24} c={B} r={12}/><Dot x={122} y={43} r={9} c={M}/>
    <Box x={168} y={-64} w={29} h={83} c={I} stroke={N} strokeWidth="3" r={7}/>
    {ar(6).map(i=><Line d={'M172 '+(-56+i*12+f%12)+'h20'} key={i} c={D} w={3} opacity=".68"/>)}
  </>;
}
export function Hat({leaf=1}){
  return <>
    <path d="M-96 24Q-94 -88 0 -91Q94 -90 96 24Z" fill={fill('grape')} stroke={N} strokeWidth="4"/>
    <path d="M-94 24Q-93 -88 0 -89Q92 -90 94 24Z" fill={fill('knit')}/>
    <Box x={-108} y={7} w={216} h={50} r={18} c={P} stroke={N} strokeWidth="4"/>
    <Line d="M-93 32H93" w={28} c={V} strokeDasharray="2 10" strokeLinecap="butt" opacity=".55"/>
    <G y={-93-85*(1-leaf)} s={.86} o={leaf}><Calyx/></G>
  </>;
}
