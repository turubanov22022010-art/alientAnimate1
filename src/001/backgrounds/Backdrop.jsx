import React from 'react';
import {ar,N,W,M,P,O,B,I,V,G,L,A,F,D,Group,Dot,Box,Txt,Line,Spark,step} from '../animation/core';
export function Paint(){return <defs>{[['night','#1A3050',N],['paper','#FFF8EB','#EFDFCB'],['mint',L,M,G],['indigo','#C6BBFF',P,V],['gold','#FFE7A1',O,'#CA6339'],['metal','#FFFFFF','#E7DFD9','#ADAAC3'],['slate','#46618B','#263959','#17233B'],['glass','#AEF7F7','#5C9BB4','#314875']].map(([id,a,b,c])=><linearGradient id={id} key={id} x2=".72" y2="1"><stop stopColor={a}/>{c&&<stop offset=".58" stopColor={b}/>}<stop offset="1" stopColor={c||b}/></linearGradient>)}<pattern id="specks" width="23" height="23" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#94A8C5"/></pattern><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="2" height="7" fill={N} opacity=".19"/></pattern></defs>}
export function Backdrop({i,f,light}){let c=light?N:W, q=(i%3-1)*38,spin=f*.075;return <>
<Box w={540} h={960} r={0} c={light?'url(#paper)':'url(#night)'}/>
<g opacity={light?.28:.17} transform={'translate('+(f*.04%23-23)+' '+(f*.06%23-23)+')'}><Box w={595} h={1020} r={0} c="url(#specks)"/></g>
<Group x={260+q+Math.sin(f*.013)*12} y={397+Math.sin(f*.018)*10} r={spin}>
<Dot r={205+Math.sin(f/43)*6} c={light?P:M} opacity={light?.078:.047}/>
{[213,246,339].map((r,j)=><Dot key={j} r={r} c="none" stroke={c} strokeOpacity=".13" strokeDasharray={j===1?'3 9':'none'}/>)}
<g opacity={i===8?0:1} transform={'rotate('+(80+i*31+spin*3)+')'}><Dot x={246} r={4} c={light?V:M}/><Dot x={-213} r={3} c={light?G:O}/></g></Group>
<path d={'M-75 '+(470+q)+'Q190 '+(770+q+f*.04)+' 635 '+(298+q)} fill="none" stroke={c} strokeOpacity=".13" strokeWidth="1.2"/>
{i!==8&&[[68,252],[461,544],[92,585],[438,200]].map(([x,y],k)=><Spark key={k} x={x} y={y+Math.sin(k+f*.05)*7} r={k%2?5:8} f={f+20*k} c={light?(k%2?P:G):(k%2?O:M)}/>)}</>}
export function Mark({light,f}){const c=light?N:W;return <Group x={45} y={70}><g transform="rotate(-28)"><Dot r={11} c={light?V:M}/><ellipse rx={19} ry={5} fill="none" stroke={c} strokeWidth="1.6"/><Dot x={18*Math.cos(f/35)} y={5*Math.sin(f/35)} r={2.3} c={O}/></g><Txt x={29} y={5} z={14} a="start" c={c} ls={2.1}>ALIENSTUDIO</Txt><Txt x={435} y={5} z={13} a="end" c={c} ls={1.65}>НАБЛЮДЕНИЕ  001</Txt></Group>}
