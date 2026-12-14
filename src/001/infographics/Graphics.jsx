import React from 'react';
import {N,W,M,P,O,B,I,V,G,L,A,F,D,ar,Group,Dot,Box,Txt,Line,Spark,step,pop,clamp,lerp,Label,AnimatedCounter,tr,money} from '../animation/core';
import {Coin,Note,Key,BankBuilding,Card} from '../objects/Objects';
export function MoneyFlow({from:[x,y],to:[u,v],arc=-45,f=0,c=M,w=4,count=5,period=64,delay=0,coin=true}){
 let a=(x+u)/2,b=(y+v)/2+arc,d='M'+x+' '+y+'Q'+a+' '+b+' '+u+' '+v;
 return <g opacity={step(f,delay,9)}><Line d={d} c={c} w={w+7} opacity=".16" t={step(f,delay,20)}/><Line d={d} c={c} w={w} t={step(f,delay,20)}/>
 {ar(count).map(i=>{let p=(f-delay)/period-i/count;if(p<0)return null;p=p%1;return <Group key={i} x={lerp(x,u,p)} y={lerp(y,v,p)+2*arc*p*(1-p)} s={Math.min(1,p*8,(1-p)*9)}>{coin?<Coin r={10+w*.65} turn={p*4} mint={c===M||c===G}/>:<Dot r={w+3} c={c}/>}</Group>})}</g>}
export function Price({x,y,value,f,r=-7}){return <Group x={x} y={y} s={pop(f)*(.92+step(f,10,38)*.14)} r={r}><path d="M-64 -2L-45 -20H57Q64 -20 64 -12V12Q64 20 57 20H-45L-64 2Z" fill={O} stroke={N} strokeWidth="2.5"/><Dot x={-43} r={4.5} c={N}/><Txt z={21} x={9} y={7} c={N}>{money(value)}</Txt></Group>}
export function AnimatedChart({f}){
 const house=32*step(f,28,28),food=20*step(f,51,26),car=10*step(f,74,25),loan=14*step(f,103,32)+10*step(f,164,28)+9*step(f,209,36);
 const free=100-house-food-car-loan, vals=[house,food,car,loan,free],col=[P,'#7D97D5',D,O,M],labs=['Жильё','Еда','Транспорт','Кредиты','Остаток'];
 let sum=0;
 return <><Group x={260} y={274} s={pop(f,0)}><Txt y={-32} z={16} c={D} ls={2}>СВОБОДНО</Txt><AnimatedCounter v={free} x={0} y={47} z={82} c={M} post=" %"/></Group>
 <Group x={54} y={354}><Box w={412} h={62} c={I} r={9}/>{vals.map((n,i)=>{let x=sum*4.12;sum+=n;return <Group key={i} x={x} y={i===3?-10*step(f,180,50):0}>{n>.4&&<Box w={Math.max(.1,4.12*n-1.5)} h={62} r={Math.min(6,1.5*n)} c={col[i]}/>}{i===3&&n>.4&&<Box w={4.12*n-1.5} h={62} r={5} c="url(#hatch)"/>}</Group>})}</Group>
 {labs.slice(0,4).map((l,i)=><Group key={l} x={65} y={463+41*i} o={step(f,[24,47,70,99][i],13)}><Box y={-13} w={16} h={16} r={4} c={col[i]}/><Txt a="start" x={30} z={22}>{l}</Txt><Line d="M173 -6H300" strokeDasharray="2 6" c={D} opacity=".36" w={1}/><AnimatedCounter x={388} a="end" z={24} c={col[i]} v={vals[i]} post=" %"/></Group>)}
 <Txt x={260} y={647} z={15} ls={.6} c={D}>Условный бюджет</Txt></>}
export function Timeline({f}){const p=step(f,22,75),h=step(f,144,68);return <>
 <Group x={260} y={372}><Line d="M-174 0H174" c={D} t={step(f,0,34)} w={3}/>{ar(15).map(i=><Line key={i} d="M0 -6V6" c={D} opacity={step(f,3+i*2,10)} transform={tr((i-7)*22,0)} w={1.5}/>)}
 {[-156,156].map((x,i)=><Group key={i} x={x} s={pop(f,i?0:29)}><Dot r={12} c={i?O:M}/><Dot r={5} c={N}/><Txt y={49} z={19} c={i?O:M} ls={.9}>{i?'БУДУЩЕЕ':'СЕГОДНЯ'}</Txt></Group>)}</Group>
 {ar(5).map(i=><Group key={i} x={416+lerp(0,-312,step(f,38+7*i,53))} y={300-i*7-Math.sin(Math.PI*step(f,38+i*7,53))*76} s={.58*pop(f,3*i)} r={-5+10*step(f,38+i*7,53)}><Note/></Group>)}
 <Group x={260} y={539} s={.65*pop(f,98)}><BankBuilding f={f-99}/></Group>
 <MoneyFlow f={f} delay={139} from={[421,438]} to={[320,530]} arc={69} c={O} count={4} period={55}/><Group x={419} y={283} s={pop(f,128)}>{ar(3).map(i=><Group key={i} y={-i*11} x={i*5}><Coin r={27} turn={f/26+i}/></Group>)}</Group>
 <Group o={step(f,147,22)}><Txt x={260} y={645} z={24} c={O}>Платежи банку</Txt></Group></>}
export function Hourglass({f}){
 let p=step(f,0,190),w=1+Math.sin(f*.04)*.01;
 return <Group s={w}><path d="M-94 -146H94C94 -51 15 -35 12 0C15 35 94 51 94 146H-94C-94 51 -15 35 -12 0C-15 -35 -94 -51 -94 -146Z" fill="#244457" stroke={L} strokeWidth="4"/>
 {[-1,1].map(n=><g key={n} transform={'scale(1 '+n+')'}><Line d="M-77 -124Q-75 -75 -29 -38" c={F} w={5} opacity=".53"/><Box x={-115} y={-164} w={230} h={22} c="url(#gold)" r={8}/><Box x={-126} y={-175} w={252} h={16} c="url(#indigo)" r={7}/></g>)}
 {ar(15).map(i=>{let row=Math.floor((Math.sqrt(1+8*i)-1)/2),x=(i-row*(row+1)/2-row/2)*26,y=-42-row*21,k=step(f,5+i*9,41);let row2=Math.floor((Math.sqrt(1+8*(14-i))-1)/2),endX=(14-i-row2*(row2+1)/2-row2/2)*26,endY=45+row2*21;return <Group key={i} x={k<.5?lerp(x,0,k*2):lerp(0,endX,(k-.5)*2)} y={k<.5?lerp(y,0,k*2):lerp(0,endY,(k-.5)*2)} r={i*31+k*270} s={1-.33*Math.sin(Math.PI*k)}><Coin r={11.7} mint={i%4===0} turn={Math.PI*k*2}/></Group>})}
 <Spark f={f} x={89} y={-129} r={16}/><Spark f={f} x={-86} y={129} r={10} c={M}/></Group>}
export function ResearchOutro({f}){
 const p=step(f,365,68),out=step(f,412,30);
 return <><Group x={260} y={369-45*out} s={pop(f,243,35)*(1.15-.38*p-.16*out)}>
 {ar(2).map(i=><g key={i} transform={'rotate('+(f*.31*(i?1:-1))+')'}><Dot r={187+i*18} c="none" stroke={i?P:M} strokeDasharray={i?'65 8 5 8':'1 12'} strokeWidth="2" opacity=".47"/><Dot x={187+i*18} r={4} c={O}/></g>)}<Hourglass f={f-246}/></Group>
 <Group x={260} y={532} s={pop(f,409)}><Txt c={M} z={20} ls={2.6}>НАБЛЮДЕНИЕ №001</Txt><Txt y={50} z={44} ls={-1.2}>ЗАВЕРШЕНО</Txt><Line d="M-85 78H85" t={step(f,429,33)} c={P}/></Group></>}
