import React from 'react';
import {N,W,M,P,O,B,I,V,G,L,A,F,D,ar,Group,Dot,Box,Txt,Line,Spark,step,pop,clamp,lerp,Label,AnimatedCounter,tr,money,Head,on} from '../animation/core';
import {House,Car,Phone,Wallet,Coin,Note,Key,Card,BankBuilding,Safe,Calendar,Washer,Shadow} from '../objects/Objects';
import {MoneyFlow,Price,AnimatedChart,ResearchOutro,Timeline} from '../infographics/Graphics';
export function Hook({f}){
 let a=step(f,54,36),z=step(f,80,47);
 return <><Group x={257} y={182-8*a}><Txt y={-32} z={46} ls={-1}>Как купить,</Txt><Group o={step(f,8,18)} y={12*(1-step(f,8,18))}><Txt y={18} z={46} c={M} ls={-1}>если денег нет?</Txt></Group></Group>
 <Group x={258} y={411-63*a} s={1-.34*a+.045*z}>
 <Dot r={152} c="url(#indigo)"/><Dot r={129} c="none" stroke={W} opacity=".4" strokeDasharray="4 6"/>
 <Group x={-26-42*a} y={-13+Math.sin(f/13)*4} s={1.13}><House f={f+15}/></Group>
 <Group x={44+268*(1-step(f,3,26))} y={89+5*Math.sin(f*.06)} s={1.12}><Car f={f-4}/></Group>
 <Group x={-141} y={60} r={-14+4*Math.sin(f/17)} s={1.09}><Phone f={f-20}/></Group>
 <Price f={f-21} x={78} y={-123} value={180000}/><Price f={f-32} x={138} y={46} value={45000} r={7}/><Price f={f-41} x={-125} y={-38} value={1500} r={-11}/></Group>
 <Group x={139} y={554} r={-8} s={.78+.09*z}><Wallet f={f-60}/></Group>
 <Group x={349} y={559} s={pop(f,74,26)}><Txt z={17} y={-29} ls={2.5}>БАЛАНС</Txt><Txt z={104} c={O} y={60}>0</Txt>{ar(3).map(i=><Line key={i} c={O} w={3} d="M45 0H62" t={step(f,105+i*2,13)} transform={tr(0,20,1,-30+i*24)}/>)}</Group></>}
export function WhatBank({f}){
 let q=step(f,53,47),p=step(f,125,30),u=step(f,270,23);
 return <>
 <Group x={260} y={360-67*p} s={1.1-.24*p} >
 <Group o={1-q} s={1-.6*q}><Dot r={118} c="url(#mint)"/><path fill={G} d="M-105 -46L-67 -91L-29 -96L-11 -75L-20 -49L-51 -29L-41 1L-68 1L-83 -28ZM-40 6L-14 11L14 40L-20 86L-26 100L-41 68L-55 39ZM19 -72L68 -80L96 -43L58 -14L38 -24L28 -12L55 12L32 61L16 48L-1 5L11 -33L-1 -44Z"/><ellipse rx={172} ry={41} transform="rotate(-23)" stroke={V} strokeWidth="2" fill="none"/><Group r={-23}><Group x={172*Math.cos(f*.042)} y={41*Math.sin(f*.042)}><Coin r={20} turn={f*.06}/></Group></Group></Group>
 <Group s={pop(f,47,37)}><BankBuilding f={f-45} light/></Group></Group>
 <Head t={f<71?'Планета Земля':'БАНК'} c={N} f={f<71?f:f-71} y={156} z={46}/>
 <Group o={1-u}><MoneyFlow f={f} delay={89} from={[95,422]} to={[427,419]} arc={-90} c={G} w={2} count={6} period={98}/>
 <Group x={77} y={424} s={.42*pop(f,83)} r={-9}><Safe f={f} open={.9*on(f,150,180)}/></Group>
 <Group x={438} y={421} s={.56*pop(f,98)} r={11}><Card/></Group></Group>
 <Group x={260} y={529} s={pop(f,117)}><Group o={on(f,115,185)}><Group x={-73} s={.64}><Safe f={f} open={on(f,137,166)}/></Group><Group x={60-122*step(f,145,29)} y={-10} s={.60*(1-step(f,159,17))} r={9}><Note/></Group></Group>
 <Group o={on(f,182,226)}><Group x={-99} s={.72} r={-8}><Card/></Group><Group x={99} s={.72} r={8}><Card/></Group><MoneyFlow f={f} delay={185} from={[-58,0]} to={[58,0]} c={G} arc={-20} period={24} count={2} w={3}/></Group>
 <Group o={on(f,221,265)}><Group x={-40} s={.87}><Calendar f={f-223}/></Group><Group x={52} y={-7} r={8}><Coin r={42} turn={.55*Math.sin(f/7)}/></Group></Group></Group>
 {['ХРАНЕНИЕ','ПЛАТЕЖИ','КРЕДИТЫ'].map((l,i)=><Group key={l} o={1-u} x={107+153*i} y={637} s={pop(f,121+9*i)}><Box x={-70} y={-20} w={140} h={40} r={20} c={f>=[120,187,228][i]&&f<[187,228,286][i]?M:W} stroke={N} strokeWidth={1.5}/><Txt z={15} c={N} y={6} ls={.35}>{l}</Txt></Group>)}
 <Group x={260} y={491} s={pop(f,284,30)}><Dot r={78} c={P}/><Txt z={126} c={W} y={45}>?</Txt><Txt y={155} c={N} z={34} ls={-1}>Как это работает?</Txt></Group></>}
export function Deposit({f}){
 const k=step(f,97,46),d=step(f,201,32),v=step(f,255,49),end=step(f,322,39);
 return <><Group o={1-end}><Head t={f<159?'Накопления':'На счёте'} f={f<159?f:f-159} z={38} y={165}/></Group>
 <Group x={260} y={238} s={.87+.16*pop(f,33)}><AnimatedCounter x={0} v={100000*step(f,14,48)+2000*v} c={f<260?W:M} z={68}/></Group>
 <Group x={266+208*(1-k)-77*d} y={439} s={(1-.17*d)*k} r={-2+2*d}><Safe f={f} open={on(f,125,192,20)}/></Group>
 {ar(7).map(i=>{let p=step(f,144+i*5,30);return <Group key={i} x={260-149*k+150*p} y={486-i*13-44*p-37*Math.sin(Math.PI*p)} r={-8+i*1.2+8*Math.sin(f*.019)-8*p} s={pop(f,i*6)*(1.52-.90*k)*(1-step(f,163+i*5,10))}><Note/></Group>})}
 <Group x={366} y={449} r={9-5*d} s={.95*pop(f,211,30)}><Calendar f={f-211}/></Group>
 <Group x={260} y={315} s={pop(f,259,28)}><Label x={0} y={0} c={M} w={193}>+ 2 000   ПРИМЕР</Label></Group>
 <Group x={256} y={604} o={1-end} s={pop(f,15)}><Txt z={18} c={D} ls={1.1}>{f<147?'ДЕНЕЖНЫХ ЕДИНИЦ':f<220?'БАНКОВСКИЙ СЕЙФ':'НАЧИСЛЕНИЕ ПРОЦЕНТОВ'}</Txt></Group>
 <Group x={259} y={616} s={pop(f,330,30)}><Txt z={66} ls={-2} c={M}>ВКЛАД</Txt><Line d="M-112 18H114" c={M} t={step(f,353,23)}/></Group></>}
export function Credit({f}){
 let k=step(f,117,54),p=step(f,174,49),u=step(f,234,44),e=step(f,292,35);
 return <><Head t={f<245?'Покупка жилья':'Платежи по частям'} c={N} z={f<245?43:39} f={f<245?f:f-245} y={159}/>
 <Group x={260-163*k} y={376-108*k} s={1.58-1.00*k} r={Math.sin(f*.035)*1.4}><House f={f}/></Group>
 <Group x={353-268*k} y={258+73*k} s={1-.30*k} o={1-p}><Price f={f-49} x={0} y={0} value={100000} r={-8}/></Group>
 <Group x={260} y={315} s={.73*pop(f,146,31)}><BankBuilding f={f-144} light/></Group>
 <Group x={430} y={273} s={pop(f,207)}><Key f={f}/></Group>
 <Group o={1-u}><MoneyFlow f={f} from={[258,390]} to={[258,529]} delay={178} arc={0} c={G} count={4} period={48}/>
 <Group x={260} y={551} s={pop(f,86)}><Box x={-160} y={-52} w={320} h={112} r={21} c={N}/><Txt y={-19} c={D} z={15} ls={1.7}>БАЛАНС</Txt><AnimatedCounter x={0} y={36} c={p>.05?M:O} v={p*100000} z={54}/></Group></Group>
 <Group x={260} y={511-22*e} s={pop(f,236)}>{ar(3).map(i=><Group x={-125+125*i} y={-12*step(f,246+i*11,12)} s={.62*pop(f,237+8*i)} key={i}><Calendar f={i*21+1}/><Group y={8}><Dot r={34} c={G}/><Line d="M-17 0L-5 12L19 -12" w={8} c={W} t={step(f,251+i*12,14)}/></Group></Group>)}</Group>
 <Group x={260} y={623} s={pop(f,302)}><Txt z={62} c={V} ls={-2}>КРЕДИТ</Txt></Group></>}
export function Interest({f}){
 let a=step(f,74,48),b=step(f,179,51),c=step(f,241,47),q=step(f,314,40),e=step(f,388,40);
 return <><Label y={126} x={260} w={211} c={I} ink={W}>Условный пример</Label>
 <Group o={1-step(f,43,17)} x={260} y={366} s={pop(f,0)}><Coin r={107} turn={f*.05}/><Txt y={199} z={49} ls={-1.6}>Не бесплатно</Txt></Group>
 <Group o={step(f,40,15)}><Txt x={260} y={199} c={D} z={18} ls={1.7}>ПОЛУЧЕНО</Txt>
 <AnimatedCounter v={a*100000} y={271} c={M} z={76}/>
 {ar(6).map(i=>{let extra=i===5,k=extra?step(f,182,40):step(f,62+i*6,22),rise=extra?c*(1-q):0;return <Group key={i} x={80+i*72} y={392+74*(1-k)-23*rise+31*q} s={k}>
 <path d="M-32 -44L-21 -54H41L31 -44Z" fill={extra?A:L}/><path d="M31 -44L41 -54V38L31 48Z" fill={extra?'#BA5527':G}/><Box x={-32} y={-44} w={63} h={92} r={4} c={extra?'url(#gold)':'url(#mint)'}/>
 {ar(4).map(j=><Line key={j} d={'M-31 '+(21+j*6)+'H30'} w={1.5} c={N} opacity=".25"/>)}<path d="M0 -33L16 -10L0 11L-16 -10Z" fill={N} opacity=".52"/></Group>})}
 <Group x={384} y={303} s={pop(f,238)} o={1-q}><Txt z={22} c={O}>+ 20 000</Txt></Group>
 <Group o={step(f,162,22)*(1-e)}><Line d="M48 486H472" c={D} w={1} t={step(f,148,30)}/><Txt x={260} y={532} z={18} ls={1.8} c={D}>К ВОЗВРАТУ</Txt>
 <AnimatedCounter v={a*100000+b*20000} y={610} z={78} c={W}/></Group>
 <Group x={260} y={541} s={pop(f,390)}><Txt c={O} z={41} ls={-1}>ПРОЦЕНТЫ</Txt><AnimatedCounter x={0} y={72} c={O} v={20000*e} pre="+" z={68}/></Group></Group></>}
export function Margin({f}){
 let s=step(f,125,29);
 return <><Head f={f} t="Доходы банка" c={N} z={45} y={157}/>
 <MoneyFlow from={[420,276]} to={[276,310]} f={f} delay={32} w={9} c={G} arc={-91} period={53} count={4}/>
 <MoneyFlow from={[243,335]} to={[93,286]} f={f} delay={72} w={3} c={V} arc={-96} period={70} count={3}/>
 <Group x={260} y={364} s={.69}><BankBuilding f={f} light/></Group>
 <Group x={78} y={313} s={.44*pop(f,27)}><Safe f={f} open={.5*step(f,88,18)}/></Group>
 <Group x={440} y={313} s={.46*pop(f,22)}><House f={f-22}/></Group>
 {['Вклады','Кредиты'].map((l,i)=><Group key={l} x={i?435:81} y={395} s={pop(f,30+i*5)}><Txt z={20} c={i?G:V}>{l}</Txt></Group>)}
 <Group x={260} y={496-10*s} s={pop(f,44)}><Line d="M-173 0H170" w={16} c={G} t={step(f,48,30)}/><Line d="M-173 30H6" w={16} c={V} t={step(f,73,28)}/><Group o={step(f,94,11)}><Line d="M24 23V37H177V23" c={N} w={2}/><Txt x={99} y={61} z={17} c={N}>Разница</Txt></Group></Group>
 <Group x={261} y={614} s={pop(f,131)}><Group x={-137} s={.44} r={-9}><Card/></Group><Txt x={48} y={6} z={22} c={N}>+ Оплата услуг</Txt></Group></>}
export function Creation({f}){
 const c=step(f,78,58),q=step(f,192,41),p=step(f,226,25);
 return <><Head t="Один кредит" y={149} z={44} f={f}/><Group o={step(f,26,21)}><Txt x={260} y={196} z={32} c={M} ls={-1}>Две записи</Txt></Group>
 <Group x={260} y={403-28*q} s={1-.1*q}>
 <Line d="M0 -85V85" c={P} w={6} t={step(f,67,65)}/>
 {[M,O].map((col,i)=><Group x={(1-step(f,28+i*10,26))*(i?390:-390)} y={i?101:-94} key={i}>
 <Box x={-206} y={-75} h={151} w={412} r={22} c="url(#slate)" stroke={col} strokeWidth={2}/>
 <Group x={-155} y={0}><Dot r={30} c={col}/><Line d={i?'M-12 0H12':'M-12 0H12M0 -12V12'} c={N} w={5}/></Group>
 <Txt x={-105} y={-24} a="start" z={i?19:22} c={W}>{i?'Обязательство по кредиту':'Средства на счёте'}</Txt>
 <AnimatedCounter x={-107} a="start" y={42} z={57} c={col} v={100000*c} pre={i?'': '+'}/>
 <Line d="M-191 60H190" c={col} opacity=".5" w={2} t={c}/></Group>)}
 <Group s={pop(f,124)}><Dot r={20} c={P}/><Txt y={8} z={26} c={N} >=</Txt></Group></Group>
 <Group x={260} y={605} o={p}><Group x={-152} y={-2} s={pop(f,222)}><path d="M0 -38L32 -26V-5Q32 17 0 38Q-32 17 -32 -5V-26Z" fill={P}/><Line d="M-14 0L-3 10L15 -12" w={5} c={F} t={step(f,249,26)}/></Group><Txt x={-98} y={-7} a="start" c={W} z={22}>Правила и капитал</Txt><Line d="M-96 15H167" w={6} c={I}/><Line d="M-96 15H88" w={6} c={M} t={step(f,246,48)}/><Line d="M89 3V26" c={O} w={5}/></Group></>}
export function Uses({f}){
 let shop=step(f,137,26),buy=step(f,191,36),finish=step(f,238,47),p=step(f,24,63);
 return <><Head f={f} t="Зачем кредит?" c={N} z={45} y={160}/>
 <Group x={257} y={372-36*finish} s={1.18+.17*p-.18*finish}>
 <Dot r={142} c={F} opacity=".74"/><Dot r={132} c="none" stroke={P} strokeDasharray="3 6" strokeWidth={1}/>
 <Group y={10*Math.sin(f*.038)} r={-4+6*p-7*shop+5*buy}>
 <Group o={1-step(f,205,10)} s={1-.25*buy}><House f={f} shop={shop}/></Group>
 <Group x={80+9*Math.sin(f*.02)} y={-48} s={pop(f,23)*(1-shop)}><Key f={f}/></Group>
 <Group x={67} y={30} s={shop*(1-buy)} r={f*1.4}><Dot r={27} c={I}/>{ar(8).map(i=><Box key={i} x={-5} y={-35} h={13} w={10} r={2} c={I} transform={'rotate('+45*i+')'}/>)}<Dot r={17} c={M}/><Dot r={8} c={I}/></Group>
 <Group s={buy}><Washer f={f}/></Group>
 </Group></Group>
 {[['ЖИЛЬЁ',18,133],['СВОЁ ДЕЛО',137,188],['ПОКУПКА',192,238]].map(([l,t,e])=><Group key={l} y={(1-step(f,t,18))*25} o={on(f,t,e,16)}><Label x={260} w={213} y={606} c={V} ink={F} z={18}>{l}</Label></Group>)}
 <Group x={260} y={598} s={pop(f,241)}><Line d="M-155 0H155" w={4} c={N}/>{ar(9).map(i=><Dot key={i} x={-155+i*38.75} r={5} c={N}/>)}<Txt x={-144} y={42} c={G} z={18}>Сейчас</Txt><Txt x={117} y={42} c={N} z={18}>Накоплено</Txt><Group x={155-310*step(f,249,50)}><Coin r={19} turn={3*finish}/></Group></Group></>}
export function Burden({f}){const a=step(f,329,27);return <>
 <Group x={260} y={374} s={1-.4*a} o={1-a}><Group x={-260} y={-374}><Head t="Доход за месяц" f={f} z={43} y={159}/><AnimatedChart f={f}/></Group></Group>
 <Group o={a}><Head t="Пропуск платежа" f={f} at={332} z={41} y={163}/>
 <Group x={239} y={370} r={-7+Math.sin(f*.044)*3} s={1.83*pop(f,338,27)}><Calendar f={f-347} miss/></Group><Group x={381} y={461} s={pop(f,382)}><Coin r={44}/><Dot x={32} y={-32} r={18} c={O}/><Line d="M24 -32H40M32 -40V-24" w={4}/></Group><Group x={260} y={570} s={pop(f,382,26)}><Txt z={28} c={W} >Возможны</Txt><Txt y={39} z={31} c={O}>дополнительные расходы</Txt></Group></Group></>}
export function Contract({f}){
 const pos=step(f,21,25)+step(f,47,24)+step(f,73,22)+step(f,111,32),k=step(f,144,22);
 return <><Head t="Проверьте договор" f={f} c={N} z={40} y={155}/>
 <Group x={253} y={413+50*(1-step(f,0,20))-24*k} s={.95+.04*Math.sin(f*.017)} r={-4+4*step(f,13,33)}>
 <Box x={-171} y={-187} w={360} h={424} c={V} r={12} transform="rotate(3)"/><path d="M-172 -205H123L181 -147V214Q181 224 169 224H-175Q-185 224 -185 214V-195Q-185 -205 -172 -205" fill={F} stroke={N} strokeWidth="2"/>
 <path d="M123 -205V-147H181" fill={D} stroke={N} strokeWidth="2"/>
 <Txt x={-153} a="start" y={-147} z={22} c={V} ls={1}>КРЕДИТ</Txt><Line d="M-155 -125H149" c={I} w={2}/>
 <Box x={-166} y={-107+pos*53} w={322} h={48} c={pos<2.7?A:L} r={8}/>
 {['Сумма кредита','Проценты','Возможные комиссии','Срок','Всего к выплате'].map((t,i)=><Group key={i} y={-76+i*53}><Txt x={-149} a="start" z={21} c={N} b={i===4?800:700}>{t}</Txt><Box x={108} y={-17} w={21} h={21} r={5} c="none" stroke={N} strokeWidth={2}/><Line d="M111 -8L117 -2L130 -19" w={3} c={G} t={step(f,[14,40,64,88,132][i],12)}/></Group>)}
 <Line d="M-139 184H-46M-8 183Q49 120 11 185T86 163Q48 199 134 179" c={V} t={step(f,111,42)} w={2.5}/>
 <Group x={119+13*Math.sin(f*.055)} y={-82+pos*53} s={pop(f,4)*(1-k)}><Line d="M21 26L64 76" c={N} w={19}/><Line d="M34 41L60 71" c={P} w={12}/><Dot r={39} c="#36D6B51F" stroke={N} strokeWidth={8}/><Dot r={34} c="none" stroke={P} strokeWidth="3"/><Line d="M-26 -6Q-23 -21 -11 -23" w={5} c={F}/></Group>
 </Group><Group x={260} y={638} s={pop(f,143)}><Box x={-196} y={-24} w={392} h={48} r={12} c={N}/><Txt z={22} y={8} c={M}>Полная стоимость кредита</Txt></Group></>}
export function End({f}){const k=step(f,226,35);return <><Group o={1-k} s={1-.35*k} x={260*k*.35} y={369*k*.35}><Head t="Время и деньги" f={f} z={44} y={161}/><Timeline f={f}/></Group>
 <Group o={k}><Group o={1-step(f,363,28)}><Head t="Доходы будущего" f={f} at={247} z={41} y={152}/></Group><ResearchOutro f={f}/></Group></>}
