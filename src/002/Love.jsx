import React from 'react';
import {N,W,M,P,O,B,I,V,Jade,L,A,F,D,ar,G,Dot,Box,Line,Spark,step,pop,clamp,lerp,fill,Type,Title,Tag,Trace,Shadow,Burst,Clock,Paper,Steam,Stars,bob,rose,cream,rust,cyan,plum,rad} from '../series/ink';
import {Earth,Moon,Sun,Cloud,Phone,Bubble,Mug,Bus,Plant} from '../series/props';
import {Heart,Bowl,Oven,Bun,Bag,Bakery,Street} from './Props';
import timing from './subtitles/timing.json';

function Echo({f,p,v,q,run,at}){
  const a=run(0,2), k=v(3,26), late=v(5,30);
  const u=1-Math.abs(2*a-1), w=1-u;
  const x=w*w*143+2*u*w*(a<.5?250:326)+u*u*391;
  const y=w*w*447+2*u*w*(a<.5?138:599)+u*u*290;
  return <>
    <G o={1-k}>
      <Title y={164} z={42}>До Луны и обратно</Title>
      <Trace d="M143 447Q250 138 391 290" t={clamp(2*a)} w={2.4} c={L}/>
      <Trace d="M391 290Q326 599 143 447" t={clamp(2*a-1)} w={2.4} c={O}/>
    </G>
    <G x={143-133*k} y={447+112*k} s={1.03+.07*p-.37*k} r={-9*p}>
      <Earth f={f}/>
    </G>
    <G x={391+76*k} y={290-124*k} s={1-.5*k}><Moon/></G>
    <G o={1-k}>
      <G x={x} y={y} o={1-v(2)}><Dot r={22} c={A} opacity=".2"/><Dot r={11} c={A}/><Spark f={f} r={19} c={F}/></G>
      <Burst x={391} y={290} r={68} t={v(1,21)}/><Burst x={143} y={447} r={122} t={v(2,23)} c={M}/>
      <Type x={267} y={637} c={M} z={57} ls={-1.5}>{'≈ '+(a*2.57).toFixed(2).replace('.',',')+' с'}</Type>
    </G>
    <G x={257} y={390+355*(1-k)} s={k} r={-7+7*late}>
      <Clock f={f} minutes={18*60+180*late} rim={fill('grape')} s={1.72}/>
      <G r={240*late-100}>{[164,178].map((r,i)=><Dot key={i} r={r} c="none" stroke={M} strokeOpacity=".38" strokeDasharray={i?'2 6':'none'}/>)}<Dot x={164} r={7} c={O}/></G>
      <Bubble x={-58} y={-126} label="Ты дома?" t={q(4)} w={210} h={73} z={33}/>
      <G y={141} s={q(5)}><Tag w={261} h={67} z={38} c={cream} fg={N}>3 часа</Tag></G>
    </G>
    <G o={v(6)}><Type x={256} y={645} z={22} c={D} ls={2}>ЖДЁМ ОТВЕТА</Type>
      {ar(3).map(i=><Dot key={i} x={376+i*11} y={641-6*Math.sin(f*.16-i)} r={3} c={M}/>)}
    </G>
  </>;
}

function Orbit({f,v,q,run,span}){
  const a=span(0,2),zoom=v(3,40);
  return <>
    <Title c={N} z={52} y={173}>Любовь</Title>
    <G x={262} y={405} s={1+zoom*.12}>
      <Dot r={184} c={plum} stroke={N} strokeWidth="4"/>
      <Dot r={168} c="none" stroke={P} strokeDasharray="3 7"/>
      {ar(24).map(i=><G key={i} r={i*15+f*.16}><Line d={'M0 -191v-'+(i%3?5:13)} w={i%3?1.6:3} c={V}/></G>)}
      {[-1,1].map((d,i)=><G key={i} r={d*(31+17*a)}>
        <ellipse rx={149} ry={64} fill="none" stroke={i?O:M} strokeWidth="1.8" opacity=".8"/>
        <G x={d*149*Math.cos(f/37)} y={d*64*Math.sin(f/37)}><Dot r={18} c={fill(i?'brass':'seafoam')} stroke={N} strokeWidth="2.5"/><Spark x={5} y={-7} f={f} r={5}/></G>
      </G>)}
      <G s={1.03*q(1)}><Heart f={f}/></G>
      <Burst r={102} t={v(1,34)}/>
      {ar(4).map(i=><G key={i} r={90*i} y={0}><G y={-142+32*zoom}><Line d="M-17 -9V-17H17V-9" w={3} c={cream} opacity={v(2)}/></G></G>)}
    </G>
    <G x={264} y={655} s={q(2)}><Type c={V} z={22}>Поиск признаков</Type></G>
  </>;
}

function Sound({f,v,q,span,at}){
  const check=v(3,20),dial=v(5,24),ring=v(6,21),shake=ring*Math.sin(.93*f)*(1-v(8));
  return <>
    <G o={1-dial}><Title c={N} z={38}>{check>.5?'А звук работает?':'Без звука'}</Title></G>
    <G o={dial}><Title c={N} z={38}>Контрольный звонок</Title></G>
    <G x={104-215*dial} y={542+6*bob(f)} s={.65}><Mug f={f} hot={.54} c={V} color={O}/></G>
    <G x={281+81*dial+4*shake} y={416+bob(f,0,3)} r={-6+9*check+5*dial+3*shake} s={.94-.2*dial}>
      <Phone f={f} caseColor={M} time="21:02">
        <G o={1-dial}>
          <G y={-48}>
            <Dot r={68} c={I}/>
            <path d="M-45 -16H-30L-5 -37V36L-30 16H-45Z" fill={cream} stroke={cream} strokeLinejoin="round" strokeWidth="3"/>
            {[1,2,3].map(i=><G key={i} s={.54+i*.31}><Line d="M13 -28Q40 0 13 28" c={M} w={4} opacity={1-v(1)+v(4)}/></G>)}
            <Trace d="M-49 -48L49 48" w={8} c={rose} t={v(1)-v(4)}/>
          </G>
          <Box x={-66} y={61} w={132} h={56} r={28} c={v(1)-v(4)>.5?rose:M}/>
          <Dot x={38-76*(v(1)-v(4))} y={89} r={22} c={F}/>
        </G>
        <G o={dial}>
          <Type y={-117} z={18} c={D}>ВХОДЯЩИЙ</Type>
          <Type y={-57} z={41}>Я сам</Type>
          <G y={8}><Dot r={14} c={M}/><Dot r={19+20*(1+Math.sin(f*.15))} c="none" stroke={M} strokeWidth="3"/></G>
          {[-1,1].map(i=><G key={i} x={50*i} y={114} r={i<0?135:0}><Dot r={29} c={i<0?rose:Jade}/><path d="M-11 -16L-4 -8 -8 -3Q-7 5 3 8L9 3 16 10Q9 23 -7 8T-11 -16" fill={cream}/></G>)}
        </G>
      </Phone>
      <G o={ring}>{ar(3).map(i=><G key={i} x={-125} y={-140} r={i*31-31}><Line d={'M0 0h-'+(20+6*shake)} w={6} c={V}/></G>)}</G>
    </G>
    <G s={.7*dial} x={145} y={468+182*(1-dial)} r={-11}><Phone caseColor={O} time="21:02">
      <Type y={-126} c={M} z={20}>РАБОЧИЙ</Type>
      {ar(12).map(i=><G key={i} x={-56+i%3*56} y={-62+55*Math.floor(i/3)}><Dot r={22} c={I}/><Type y={7} z={21}>{'123456789*0#'[i]}</Type></G>)}
    </Phone></G>
    <Tag x={261} y={624} w={237} h={55} c={M} fg={N} t={q(7)} z={27} r={-4}>ИСПРАВЕН</Tag>
  </>;
}
function Supper({f,v,span,q,run}){
  const heat=v(3,18),watch=v(4,24),zoom=v(6,25);
  return <>
    <G o={1-watch}><Title y={165}>{heat>.5?'Ещё разок':v(2)>.5?'Остыл':'Ужин'}</Title></G>
    <G x={259} y={415+450*watch} o={1-watch}>
      <G s={1-heat} y={57}><ellipse rx={315} ry={84} fill={fill('wood')} stroke={N} strokeWidth="3"/><ellipse rx={263} ry={65} fill={fill('wrapping')}/></G>
      <G y={230*(1-heat)} s={heat}><Oven f={f} heat={heat} label="1:00"/></G>
      <G x={-30*heat} y={16-12*heat} s={1.39-.71*heat} r={Math.sin(f*.14)*heat*3}>
        <Bowl f={f} hot={1-v(2)+heat}/>
      </G>
      <G y={184} s={q(1)*(1-heat)}><Type z={36} c={M}>{Math.round(72-50*v(2,28))+' °C'}</Type></G>
    </G>
    <G x={259} y={369-365*(1-watch)} s={watch}>
      <G s={1.63+.19*zoom}><Clock minutes={1248+12*span(5,7)} rim={fill('butter')} f={f}/></G>
      <G x={-21} y={-147} s={q(5)} r={-4}>
        <Bubble w={295} h={65} side={-1} c={cream}><Dot x={-113} r={8} c={Jade}/><Type x={16} y={8} c={N} z={24}>Была в сети</Type></Bubble>
      </G>
      <G y={215} s={q(6)}>
        <Type z={59} c={M}>12 минут</Type>
        <Type y={45} z={27}>назад</Type>
      </G>
    </G>
  </>;
}

function Dots({f,at,v,q,span}){
  const lift=v(2,25),vanish=v(6,9),tilt=Math.sin((f-at(2))*.098);
  return <>
    <G x={261} y={369-159*lift} s={1.7-.45*lift} o={1-vanish}>
      <Bubble side={-1} w={206} h={92} c={cream}>
        <Type c={Jade} y={12} z={28} opacity={1-lift}>печатает</Type>
        <Line d="M-80 9H80" c={N} w={6} opacity={lift}/>
        {ar(3).map(i=><Dot key={i} x={-13+i*13} y={29+bob(f*3,i,3)} c={N} r={4} opacity={1-lift}/>)}
      </Bubble>
    </G>
    <G x={261} y={221} o={lift*(1-vanish)}>
      {ar(3).map(i=><G key={i} x={-72+i*72} r={(i===0?Math.max(0,tilt):i===2?Math.min(0,tilt):0)*37}>
        <Line d={'M0 0V'+172*lift} c={cream} w={3}/>
        <Dot r={7} c={O} stroke={N} strokeWidth="2"/>
        <G y={172*lift} s={lift}>
          <Dot r={36} c={fill(i===1?'grape':'seafoam')} stroke={N} strokeWidth="3"/>
          <Line d="M-23 -10Q-19 -23 -9 -24" c={F} w={5}/>
        </G>
      </G>)}
    </G>
    <G x={258} y={552+217*vanish} s={q(5)*(1-vanish)} r={tilt*4}>
      <G x={-97}><Box x={-49} y={-22} w={98} h={86} c={cream} stroke={N} strokeWidth="4"/>
        <path d="M-68 -13L0 -75L68 -13Z" stroke={N} strokeWidth="4" fill={fill('cherry')}/>
        <Box x={-30} y={8} w={28} h={56} c={I} r={2}/><Box x={11} y={7} w={23} h={24} r={1} c={O}/>
      </G>
      <G x={56} r={8}><Paper w={151} h={130}><Type c={N} y={-12} z={22}>ИПОТЕКА</Type>
        <Line d="M-49 8H46M-49 24H33M-49 40H-1" w={3} c={V}/></Paper></G>
    </G>
    <G x={259} y={408} s={vanish}>
      <Dot r={156} c="none" stroke={M} strokeDasharray="2 11" opacity=".7"/>
      <Type z={150} c={cream} y={31}>?</Type>
      <Trace d="M-210 0H-115l12 -20 16 43 22 -109 21 155 29 -70h31l11 -29 21 60 19 -95 16 96 13 -31H214" c={rose} t={span(7,9)} w={5}/>
    </G>
  </>;
}

function Edit({f,v,q,at,span}){
  const editing=v(2,20),send=v(7,18);
  const attempt=['Хочу тебя видеть','Я просто подумал','Если ты вдруг'][v(5)>.5?2:v(4)>.5?1:0];
  const cursor=f-at(v(5)>.5?5:v(4)>.5?4:3);
  const typed=attempt.slice(0,Math.floor(20*clamp(cursor/21)*(1-v(6,8))));
  return <>
    <G x={255} y={393} s={1.09} r={-3+3*editing}>
      <Phone f={f} time={send>.9?'21:17':'21:00'} battery={46-24*span(2,6)} caseColor={fill('cherry')}>
        <Bubble label="Ты дома?" x={22} y={-116} w={139} z={20} h={48}/>
        <Bubble label="Да. А что?" x={-10} y={-47} t={q(1)} w={163} h={59} z={24} c={cream} side={-1}/>
        <G y={73} o={editing}>
          <Box x={-97} y={-50} w={194} h={41} r={12} c={I} stroke={D}/>
          <Type y={-24} c={F} z={17} max={180}>{(send>.3?'':typed)+(f%28<16?'│':'')}</Type>
          {[10,9,7].map((m,i)=><G key={i} y={11+i*23}>
            {ar(m).map(j=><Box key={j} x={-9*m+18*j} y={0} w={15} h={18} r={3} c={cursor%17===i*3+j && f>at(3)&&f<at(6)?M:D} opacity=".82"/>)}
          </G>)}
          <Box x={-44} y={81} w={88} h={15} r={3} c={D}/>
        </G>
      </Phone>
    </G>
    <G x={432} y={369} s={.91*q(2)*(1-send)} r={7}><Clock s={.9} rim={fill('butter')} minutes={17*span(2,6)} f={f}/>
      <Tag y={72} c={N} w={132}>17 минут</Tag></G>
    <G x={248} y={452} r={-7}><Bubble label="Да так" w={307} h={110} z={58} t={q(7)} c={M}/></G>
    <Burst x={248} y={452} t={v(7,33)} c={V} r={174}/>
  </>;
}

function Folder({f,v,q,p,span}){
  const close=v(2,15),rise=v(3,28);
  return <>
    <G o={rise}><G x={378} y={320-90*rise}><Sun f={f}/></G>
      <Cloud x={100+f*.25} y={239} s={1.3}/><Cloud x={393+f*.08} y={305} s={.76}/></G>
    <G x={263} y={386+67*rise} r={-8+11*close-9*rise}>
      <Shadow y={167} w={207} h={26}/>
      <path d="M-178 141V-138Q-178 -154 -163 -154H-58L-26 -127H159Q178 -127 178 -107V143Z" fill={fill('wood')} stroke={N} strokeWidth="4"/>
      <G y={-63+68*close} r={8-8*close}>
        <Paper w={294} h={222}>
          <Type y={-54} c={N} z={26}>ДЕЛО №002</Type>
          <G s={.5} y={-2}><Heart f={f}/></G>
        </Paper>
      </G>
      <G y={-11-105*rise} r={13*rise} x={61*rise}>
        <Box x={-101} y={-105} w={202} h={154} c={M} stroke={N} strokeWidth="3"/>
        <Type y={-64} z={26} c={N}>БИЛЕТ</Type>
        <Line d="M-99 -43H95" w={2} strokeDasharray="5 7"/>
        {ar(17).map(i=><Box key={i} x={i*8-65} y={-31} w={2+i%4} h={47} c={N} r={0}/>)}
      </G>
      <path d={'M-170 147L-190 '+(-12-85*close)+'Q-190 '+(-25-85*close)+' -171 '+(-25-85*close)+'H171Q190 '+(-25-85*close)+' 190 '+(-10-85*close)+'L171 147Z'}
        fill={fill('butter')} stroke={N} strokeWidth="4"/>
      <G y={61-39*close}>
        <Type c={N} z={29} ls={3}>ЛЮБОВЬ</Type>
        <Line d="M-90 17H90" c={N} opacity=".4" w={2}/>
      </G>
    </G>
  </>;
}

function BakeryTrip({f,span,q,v,run}){
  const arrive=span(0,2),leave=v(3,28),zoom=v(4,24),bread=v(5,21);
  const bx=618-arrive*314-727*leave;
  return <>
    <Street f={f} pan={160*arrive}/>
    <G x={273} y={352} s={.94+.04*arrive}><Bakery f={f}/></G>
    <G x={71} y={500}>
      <Line d="M0 5V-141" c={N} w={8}/>
      <Box x={-29} y={-156} w={58} h={67} r={7} c={V} stroke={F} strokeWidth="3"/>
      <Type c={F} y={-110} z={37}>А</Type>
    </G>
    <G x={bx} y={568} s={1.73} r={-1.4*Math.sin(arrive*Math.PI)}><Bus f={f} spin={bx*2} open={v(2,13)-leave}/></G>
    <G x={256} y={400+635*(1-zoom)} s={.72+.25*zoom} o={zoom} r={3-5*bread}>
      <Box x={-216} y={-223} w={432} h={446} c={fill('wood')} r={34} stroke={N} strokeWidth="4"/>
      <Box x={-201} y={-208} w={402} h={416} c={cream} r={27}/>
      <Box x={-201} y={-208} w={402} h={416} c={fill('wrapping')} r={27}/>
      <G y={-100} x={-61} s={1.18}><Bun count={6}/></G>
      <G y={79} x={57} s={1.16}><Bun count={0}/></G>
      <Tag x={-71} y={162} c={N} fg={cream} t={q(5)} w={181} h={45} z={22}>Без изюма</Tag>
      <G x={100} y={-116} s={q(6)*.65} r={8}><Heart f={f}/></G>
    </G>
  </>;
}

function Gift({f,span,v,q,at,run}){
  const toBag=v(2,21), open=v(3,24), kitchen=v(8,23);
  return <>
    <G x={253} y={384} o={1-open}>
      <Box x={-159} y={-231} w={318} h={445} r={9} c={N}/>
      <Box x={-142} y={-214} w={284} h={424} r={3} c={Jade}/>
      {[-57,57].map(x=><Box key={x} x={x-42} y={-177} w={84} h={266} r={1} c="none" stroke="#12645A" strokeWidth="7"/>)}
      <Dot x={109} y={-2} r={15} c={fill('brass')} stroke={N} strokeWidth="3"/>
      <Tag y={-126} w={96} c={O} fg={N} z={24}>42</Tag>
      <Box x={-264} y={209} w={563} h={92} r={0} c={fill('wood')}/>
      <Plant f={f} x={182} y={161} s={.99}/>
    </G>
    <G x={209+51*open} y={482-260*open} s={toBag*(.97+open*.74)} o={1-open}>
      <Bag f={f}/>
    </G>
    <G o={open*(1-kitchen)}>
      <Title c={N} z={39} y={175} t={q(4)}>Двойная порция</Title>
      <G x={261} y={389+118*(1-open)} s={1.72} r={-7+6*span(3,7)}>
        <ellipse rx={124} ry={115} cy={7} fill={fill('porcelain')} stroke={N} strokeWidth="2.4"/>
        <ellipse rx={109} ry={100} cy={7} fill="none" stroke={V} opacity=".52" strokeWidth="2"/>
        <ellipse rx={102} ry={92} cy={7} fill="none" stroke={V} opacity=".31" strokeWidth="1"/>
        <Bun count={18} appear={v(4,32)}/>
      </G>
      <Tag x={256} y={601} r={-5} c={V} w={305} z={25} h={62} t={q(7)}>В меню нет</Tag>
    </G>
    <G x={258} y={464+400*(1-kitchen)} s={kitchen}>
      <G y={-203} x={-67} s={.91}><Clock minutes={360} rim={fill('cherry')} f={f}/></G>
      <Type c={N} x={71} y={-187} z={41}>06:00</Type>
      <Oven f={f} heat={1} label="180°"><G y={21-13*v(9,26)} s={.55+.41*v(9,32)}><Bun count={18}/></G></Oven>
      <G x={151} y={-107} s={.48*q(9)} r={16}><Heart f={f}/></G>
    </G>
  </>;
}

function Archive({f,q,v,span}){
  const lift=span(0,2),glass=v(2,23);
  return <>
    <path d="M171 0H356L540 648H0Z" fill={A} opacity=".084"/>
    <G x={263} y={401+80*(1-lift)}>
      <ellipse cy={140} rx={188} ry={31} fill={fill('enamel')} stroke={N} strokeWidth="4"/>
      <Box x={-143} y={140} w={286} h={456} c={fill('enamel')} r={0}/>
      <ellipse cy={132} rx={176} ry={30} fill={fill('brass')} stroke={N} strokeWidth="4"/>
      <G y={15-50*(1-lift)} r={-7+7*lift} s={.93}><Bag f={f}/></G>
      <G y={-790*(1-glass)}>
        <path d="M-145 122V-82A145 145 0 1 1 145 -82V122Q0 160 -145 122Z" fill={cyan} fillOpacity=".12" stroke={L} strokeWidth="3.6"/>
        <Line d="M-124 -57V-86Q-120 -169 -45 -195M-124 -25V33" c={F} w={9} opacity=".64"/>
        <Line d="M122 -97V91" c={cream} w={4} opacity=".57"/>
        <Spark f={f} x={-124} y={-110} r={22} c={F}/>
      </G>
      <Tag t={q(2)} x={0} y={209} w={236} c={A} fg={N} z={23} h={55}>ЭКСПОНАТ 002</Tag>
    </G>
  </>;
}

function Receiver({f,q,v,span,p,at}){
  const active=v(1,36),final=v(5,30),sweep=Math.sin(f*.04)*(1-active);
  return <>
    <G x={389-54*final} y={241+27*final} s={.63+.11*active}><Earth f={f}/></G>
    <G x={55} y={912}><Dot r={374} c={fill('chrome')} stroke={cream} strokeWidth="3"/>
      {ar(9).map(i=><ellipse key={i} cx={i*42-55} cy={-335+i*i*3.35} rx={13+i%3*8} ry={5+i%3*4} fill={I} opacity=".3" transform={'rotate('+i*1.8+')'}/>)}
    </G>
    <G x={169} y={467}>
      <path d="M-59 91L-7 -4H10L62 91H35L0 37L-30 91Z" stroke={N} strokeWidth="5" fill={fill('enamel')}/>
      <Box x={-76} y={83} w={152} h={22} c={B} stroke={N} strokeWidth="3"/>
      <G r={-13+55*active+sweep*17}>
        <path d="M-115 -54Q0 76 115 -54Z" fill={fill('chrome')} stroke={N} strokeWidth="4"/>
        <ellipse cy={-54} rx={115} ry={23} stroke={N} strokeWidth="3" fill={fill('grape')}/>
        <path d="M-89 -53L0 -140L89 -53M0 -140V-49" fill="none" stroke={N} strokeWidth="6"/>
        <Dot y={-140} r={12} c={rose} stroke={N} strokeWidth="3"/>
        {ar(3).map(i=>{const t=(f/66+i/3)%1;return <G key={i} y={-142} s={.14+t} o={(1-t)*active}><Line d="M-44 -60Q0 -88 44 -60" c={M} w={5}/></G>})}
      </G>
      <Dot r={17} c={I} stroke={N} strokeWidth="3"/><Dot r={6} c={O}/>
    </G>
    <Bubble x={158} y={204} t={q(3)} w={180} h={74} c={cream} side={-1}>
      {ar(3).map(i=><Dot key={i} x={-34+34*i} y={-8*Math.sin(f*.16-i)} r={10} c={i===1?V:Jade}/>)}
    </Bubble>
    <G x={351} y={588} r={-5}><Tag c={N} w={202} h={74} t={q(4)} fg={M} z={42}>24 / 7</Tag></G>
  </>;
}

export const love={timing,shots:[
  [Echo,'space'], [Orbit,'blush',[265,391]], [Sound,'lilac','rise'],
  [Supper,'pine','right'],[Dots,'violet',[266,383]], [Edit,'page','rise'],
  [Folder,'sky','fold'], [BakeryTrip,'sky',[314,287]], [Gift,'blush','right'],
  [Archive,'space',[263,420]], [Receiver,'space',[255,355]],
]};
