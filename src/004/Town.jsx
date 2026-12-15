import React from 'react';
import {N,W,M,P,O,B,I,V,Jade,L,A,F,D,ar,G,Dot,Box,Line,Spark,step,clamp,fill,Type,Shadow,Trace,plum,rose,cream,rust,cyan,teal,lerp} from '../series/ink';
import {Sun,Cloud,Moon,Bus} from '../series/props';

export function Civic({school=false,f=0,night=false,open=0}){
  const window=night?A:I;
  return <>
    <Shadow y={1} w={136} h={15}/>
    <Line d="M0 -110V-186" c={N} w={4}/>
    <path d={'M0 -184q18 '+(8*Math.cos(f*.09))+' 43 3L43 -159Q24 -166 0 -160Z'} fill={school?O:M} stroke={N} strokeWidth="2"/>
    <Dot y={-187} c={A} r={4}/>
    <Box x={-106} y={-98} w={212} h={86} c={school?fill('wood'):fill('porcelain')} r={2} stroke={N} strokeWidth="3"/>
    {[-1,1].map(i=><G key={i} x={i*65}>
      {ar(4).map(j=><G key={j} x={Math.floor(j/2)*33-17} y={-79+j%2*34}>
        <Box x={-10} w={22} h={23} c={window} r={2} stroke={N} strokeWidth="2"/>
        <path d="M-10 8H12M1 0V21" stroke={D} strokeWidth="2" opacity=".8"/>
        <Line d="M-13 24H14" w={4} c={cream}/>
      </G>)}
    </G>)}
    <Box x={-33} y={-110} w={66} h={94} r={2} c={cream} stroke={N} strokeWidth="2"/>
    <Box x={-22} y={-64} w={44} h={52} r={1} c={open>.5?A:N}/>
    {[-1,1].map(i=><G key={i} x={i*(10+8*open)}>
      <Box x={-9*(1-open)} y={-61} w={Math.max(.1,18*(1-open))} h={47} c={Jade} r={1}/>
      <Dot r={2.1} x={-4*i} y={-39} c={A} opacity={1-open}/>
    </G>)}
    <path d="M-120 -93L-98 -123H98L120 -93Z" fill={school?rust:V} stroke={N} strokeWidth="3"/>
    <path d="M-64 -98L0 -155L64 -98Z" fill={cream} stroke={N} strokeWidth="4" strokeLinejoin="round"/>
    <Line d="M-64 -98L0 -155L64 -98" w={9} c={school?rust:V}/>
    <Line d="M-64 -103L0 -160L64 -103" w={2.5} c={N}/>
    <G y={-120}><Dot r={15} c={F} stroke={N} strokeWidth="2"/><Line d="M0 -10V0L9 5" w={2.8}/></G>
    <Box x={-115} y={-15} w={230} h={13} c={fill('chrome')} r={1} stroke={N} strokeWidth="2"/>
    <Box x={-43} y={-21} w={86} h={6} r={0} c={D} stroke={N} strokeWidth="2"/>
    <Box x={-48} y={-15} w={96} h={8} r={0} c={D} stroke={N} strokeWidth="2"/>
    <Box x={-52} y={-7} w={104} h={7} r={0} c={D} stroke={N} strokeWidth="2"/>
  </>;
}
export function Tree({f,s=1,x,y,pine=false,night}){
  return <G s={s} x={x} y={y} r={Math.sin(f*.042+x)*1.6}>
    <Line d="M0 0V-58" w={8} c="#704332"/>
    {pine?<path d="M-35 -16L-17 -55H-27L-8 -88H-17L0 -135L19 -88H11L31 -55H18L36 -16Z" fill={night?teal:fill('seafoam')} stroke={N} strokeWidth="3"/>:
    <path d="M-9 -18C-41 -18 -49 -59 -30 -75C-37 -128 31 -124 27 -78C52 -64 41 -9 -9 -18Z" fill={night?Jade:fill('leaf')} stroke={N} strokeWidth="3"/>}
    <Line d="M0 -7V-82M0 -44L16 -62M0 -57L-13 -69" w={3} c={N} opacity=".68"/>
  </G>;
}
export function Lamp({night=true}){
  return <>
    <Line d="M0 0V-74Q0 -88 14 -88H24" w={5} c={N}/>
    {night&&<path d="M14 -85L-20 0H64L28 -85Z" fill={A} opacity=".22"/>}
    <Box x={10} y={-91} w={27} h={10} r={4} c={night?A:D} stroke={N} strokeWidth="2"/>
    <Box x={-6} y={-13} w={12} h={15} r={2} c={I}/>
  </>;
}
export function Water({f,night=false,top=494}){
  return <G y={top}>
    <Box w={540} h={870} r={0} c={fill(night?'nightglass':'cerulean')}/>
    {ar(28).map(i=>{
      const y=17+i*9+(i%2)*11,x=(56+i*199+Math.sin(.035*f+i)*16)%580-18;
      return <Line key={i} c={night?D:F} opacity={.2+.12*Math.sin(.06*f+i)} w={i%4+1}
        d={'M'+x+' '+y+'q11 -6 21 0t20 0h'+(i%5*8+1)}/>;
    })}
    <G x={366} o={night?.65:.31}>
      {ar(22).map(i=><G key={i} y={11+i*7} x={Math.sin(f*.06+i*8)*12}>
        <Line d={'M'+(-34-i*1.2)+' 0h'+(52+Math.sin(f*.07+i)*35)} w={2+i%3} c={night?A:F}/>
      </G>)}
    </G>
  </G>;
}

// The road, abutments and tyres all meet on the same baseline. Units are in 540p art space.
export function Span({width=260,build=1,night=false,paint=O}){
  const a=width/2;
  return <G>
    {[-1,1].map(d=><g key={d} transform={'scale('+d+' 1)'}>
      <G x={-a} y={102*(1-clamp(build*2))} o={clamp(build*2)}>
        <path d="M-12 8H22L19 16L14 64H-11Z" fill={fill('chrome')} stroke={N} strokeWidth="2.3"/>
        <path d="M-8 16H4L1 61H-8Z" fill={I} opacity=".38"/>
      </G>
      <G x={-a} s={step(build,.11,.77)} o={step(build,.11,.3)}>
        <path d={'M4 54 Q29 6 '+a+' 10'} fill="none" stroke={N} strokeWidth="13.5"/>
        <path d={'M4 54 Q29 6 '+a+' 10'} fill="none" stroke={paint} strokeWidth="8.5"/>
        {ar(6).map(i=><Line key={i} c={night?A:rust} w={4} d={'M'+(i*16+12)+' 4v'+(34*(1-i/6)**2+4)}/>)}
      </G>
      <G x={-a*(1-build)} o={step(build,.3,.25)}>
        <Box x={-a} y={0} w={a+1} h={12} r={0} c={I} stroke={N} strokeWidth="2"/>
        <Box x={-a} y={1} w={a+1} h={4} r={0} c={D}/>
        <G o={step(build,.65,.3)}>
          <Line d={'M-'+a+' -15H0'} c={N} w={2.7}/>
          {ar(8).map(i=><Line key={i} d={'M'+(-i*a/8)+' -14V0'} c={N} w={2}/>)}
        </G>
      </G>
    </g>)}
  </G>;
}

export function Town({f,night=false,school=true,build=0,busX=434,busScale=.62,open=0,home=1,city=1,land=1,pan=0,traffic=true}){
  const ground=night?'#295966':'#80BA73';
  return <>
    <G x={376+pan*.12} y={228} s={.96}>
      {night?<Moon/>:<Sun f={f}/>}
    </G>
    <G o={night?.18:.85}>
      <Cloud x={96+.24*f} y={199} s={.99}/>
      <Cloud x={267-.17*f} y={299} s={.62}/>
      <Cloud x={482+.09*f} y={259} s={1.29}/>
    </G>
    <G x={pan*.12} y={47*(1-city)} o={city}>
      <path d="M-160 370Q90 211 280 347Q415 265 760 348V507H-160Z" fill={night?'#213753':'#80BDCF'}/>
      {ar(17).map(i=><G key={i} x={i*39-65} y={351-(i*31)%83}>
        <Box w={35+i%2*9} h={185} r={1} c={(night?['#282852','#252C4D','#283958']:['#9CC8D7','#70A7B9','#B2D8DB'])[i%3]}/>
        {i%3===1&&<Box x={6} y={-11} w={22} h={12} r={0} c={night?I:'#74BACC'}/>}
        {ar(8).map(k=><Box key={k} x={7+k%2*12} y={11+Math.floor(k/2)*19} h={11} w={7} r={.8} c={night?A:F}
          opacity={night?((k+i*4)%3===1?.8:.06):.35}/>)}
      </G>)}
      <path fill={night?'#193854':'#64ABA6'} d="M-100 379Q16 337 190 402Q275 380 390 404Q520 341 640 362V533H-100Z"/>
    </G>
    <Water f={f} night={night} top={454}/>
    <G y={514+126*(1-land)} o={land}>
      <G x={270}><Span build={build} night={night} paint={night?O:rose}/></G>
      {[-1,1].map(d=><g key={d} transform={d===1?'translate(540 0) scale(-1 1)':''}>
        <path d="M-50 -110Q65 -124 122 -89L145 8V68L-50 122Z" stroke={N} strokeWidth="2" fill={ground}/>
        <path d="M-40 0H144V71L-40 93Z" fill={fill('chrome')} stroke={N} strokeWidth="2.3"/>
        <path d="M-20 29H144M-20 55H144M30 9V29M70 29V55M110 55V74M119 9V29M10 55V78" stroke={I} opacity=".38" strokeWidth="2"/>
        <Box x={-20} y={0} w={167} h={17} r={1} c={I} stroke={N} strokeWidth="2"/>
        <Line d="M-18 4H144" w={3} c={cream}/>
      </g>)}
      <G x={84} y={-53} s={.71*home}><Civic f={f} school={school} night={night} open={open}/></G>
      <Tree f={f} x={-2} y={-33} s={.74} night={night}/>
      <Tree f={f} x={442} y={-42} s={.86} night={night}/>
      <Tree f={f} x={492} y={-43} s={1.19} pine night={night}/>
      <Tree f={f} x={536} y={-63} s={.91} night={night}/>
      <G x={138} s={.64}><Lamp night={night}/></G><G x={403} s={.64}><Lamp night={night}/></G>
      {traffic&&<G x={busX} y={-49*busScale} s={busScale}><Bus f={f} spin={busX*5.27} open={open}/></G>}
    </G>
  </>;
}

export function Coin({spin=0,r=30}){
  return <G s={r/30}>
    <g transform={'scale('+(.17+.83*Math.abs(Math.cos(spin)))+' 1)'}>
      <Dot x={-2} y={3} r={31} c={rust} stroke={N} strokeWidth="2"/>
      <Dot r={30} c={fill('brass')} stroke={N} strokeWidth="2"/>
      <Dot r={23} c="none" stroke="#C57A29" strokeWidth="2"/>
      <path d="M0 -17L5 -5L17 0L5 6L0 17L-5 6L-17 0L-5 -5Z" fill="#DC8222"/>
      <Line d="M-22 -13Q-18 -21 -9 -23" w={3} c="#FFF7CF"/>
    </g>
  </G>;
}
export function Cake(){
  return <>
    <path d="M-111 -20H110V44H-111Z" fill={fill('butter')} stroke={N} strokeWidth="3.6"/>
    <path d="M-110 5H109V16H-110Z" fill={cream}/><Line d="M-109 17H110" c={rust} w={4}/>
    {ar(15).map(i=><Dot key={i} x={-99+14*i} y={30} r={3.6} c={rust}/>)}
    <path d="M-112 -28H110V-9Q96 14 78 -9Q63 -27 47 -7Q26 21 11 -10Q-2 -27 -15 -7Q-45 20 -55 -12Q-65 -26 -75 -6Q-97 17 -112 -7Z" stroke={N} strokeWidth="3" fill="#FCA8BB"/>
    {ar(8).map(i=><G key={i} x={-95+i*27} y={-30}>
      <path d="M-13 0Q-10 -20 0 -21Q0 -17 11 -14Q18 -3 11 0Q0 7 -13 0" stroke={rust} strokeWidth="1.5" fill={cream}/>
      {i%2===0&&<Dot x={4} y={-19} r={7} c={rose} stroke={rust} strokeWidth="2"/>}
    </G>)}
    <Line d="M-120 46H119" c={N} w={8}/>
  </>;
}

export function Letter({f=0,lift=0,children}){
  return <>
    <Box x={-156} y={-81} w={312} h={190} r={11} c={fill('wood')} stroke={N} strokeWidth="3"/>
    <path d={'M-155 -76L0 '+(-76-99*lift)+'L154 -76V71H-155Z'} stroke={N} strokeWidth="3" fill="#DC8E53"/>
    <G y={80-218*lift} o={lift}>{children}</G>
    <path d="M-156 -76L0 20L156 -76V96Q155 109 145 109H-145Q-156 109 -156 96Z" fill={fill('butter')} stroke={N} strokeWidth="3.5"/>
    <path d="M-151 106L-21 12M151 106L21 12" stroke="#C57236" strokeWidth="3"/>
    <path d={'M-156 -76H156L0 '+(44-120*lift)+'Z'} fill={A} stroke={N} strokeWidth="3" opacity={1-lift}/>
    <G y={27}>
      <Dot r={30} c={fill('cherry')} stroke={N} strokeWidth="2"/>
      <Dot r={23} c="none" stroke={rust} strokeWidth="3"/>
      <Spark f={f} r={19} c={A}/>
    </G>
  </>;
}
