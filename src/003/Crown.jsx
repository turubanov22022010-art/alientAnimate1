import React from 'react';
import {N,W,M,P,O,B,I,V,Jade,L,A,F,D,ar,G,Dot,Box,Line,Spark,step,pop,clamp,fill,Type,Title,Tag,Trace,Shadow,Burst,Stamp,Clock,Paper,bob,rose,cream,rust,plum,teal} from '../series/ink';
import {Mug,Phone,Bubble,Sun,Cloud,Plant} from '../series/props';
import {Diadem,Keychain,Kitchen,Table,Eggplant,Zucchini,Spool,Scissors,Sewing,Hat,Calyx} from './Props';
import timing from './subtitles/timing.json';

function Where({f,v,q,span,p}){
  const lift=v(3,26),sway=bob(f,1,4);
  return <>
    <Kitchen f={f}/>
    <G x={274} y={513}>
      <Shadow y={63} w={155} h={37} o={1-.53*lift}/>
      <G y={-11} x={18} r={49} s={.86}><Keychain/></G>
      <G x={-10-49*lift} y={-36-147*lift+sway} r={-3-12*lift+2*p} s={1.42}><Diadem f={f}/></G>
      <G x={144} y={27} s={.68}><Mug f={f} color={M} hot={1}/></G>
    </G>
    <G y={36} x={6} r={2}><Bubble x={359} y={172} t={q(4)} w={166} h={88} z={48} label="Где?" c={cream}/></G>
    <Burst x={255} y={490} t={v(4,26)} r={83} c={cream}/>
  </>;
}

function Household({f,v,q,span,run}){
  const home=v(1,26),zoom=span(5,8),wire=v(2,25);
  return <>
    <G o={1-zoom}>
      <Title y={170} z={45}>Патриархат</Title>
      <G x={263} y={395} s={1.38-.68*home} r={-5+5*home}>
        <G y={-138*home+bob(f,1,6)}><Diadem f={f}/></G>
      </G>
    </G>
    <G x={263-81*zoom} y={484-88*zoom} s={home*(1+1.02*zoom)}>
      <path d="M-172 -40L0 -117L172 -40V141H-172Z" fill={fill('butter')} stroke={N} strokeWidth="4"/>
      <path d="M-191 -40L0 -132L191 -40L180 -20L0 -100L-180 -20Z" fill={fill('cherry')} stroke={N} strokeWidth="4" strokeLinejoin="round"/>
      {[-1,1].map((side,i)=><G key={side} x={side*80} y={50}>
        <Box x={-66} y={-61} w={132} h={123} c={i?fill('violet'):fill('space')} stroke={N} strokeWidth="4" r={6}/>
        <Line d="M-63 36H63" w={6} c={O}/>
        {i===0?<><Box x={-43} y={-12} w={86} h={41} c={M} stroke={N}/><Box x={-30} y={-31} w={40} h={22} c={cream}/>
          <Line d="M-44 3H44" c={Jade} w={4}/></>:<>
          <G x={16} y={12} s={.35}><Mug f={f} color={O} hot={1}/></G>
          <G x={-35} y={21} s={.27}><Plant f={f}/></G>
        </>}
        <G o={1-zoom}><Trace d={'M'+(-side*80)+' -205V-153H0V-60'} t={wire} c={M} w={4}/>
          <Dot y={-60} r={7*q(3)} c={M} stroke={N} strokeWidth="2"/></G>
      </G>)}
      <G s={1-zoom}><Box x={-194} y={137} w={388} h={17} c={I} stroke={N}/></G>
    </G>
    <Tag t={q(8)} x={289} y={613} r={-4} c={M} fg={N} w={223} z={25} h={51}>КУХНЯ</Tag>
  </>;
}

function Request({f,v,q,span,p}){
  const fridge=v(3,22),notice=v(5,17),late=v(7,18);
  return <>
    <G x={263} y={386-500*fridge} o={1-fridge}>
      <G s={1.2}><ellipse rx={185} ry={128} fill={fill('wood')} stroke={N} strokeWidth="3"/>
        <ellipse rx={173} ry={117} fill={fill('wrapping')}/></G>
      {[-1,1,0].map((k,i)=><G key={i} x={k*113} y={k?-27:72} s={(i===2?.54:.93)*(i===0?1:q(i))}>
        <Mug f={f} color={[P,M,O][i]} hot={i===2?0:.84} c={V} flip={i===0}/>
      </G>)}
    </G>
    <G x={265} y={427+670*(1-fridge)} o={fridge} s={.82}>
      <Shadow y={244} w={231} h={36}/>
      <Box x={-197} y={-332} w={394} h={627} c={N} stroke={N} r={42}/>
      <Box x={-196} y={-342} w={383} h={202} c={fill('seafoam')} r={35} stroke={N} strokeWidth="3"/>
      <Box x={-196} y={-129} w={383} h={420} c={fill('seafoam')} r={29} stroke={N} strokeWidth="3"/>
      <Line d="M-178 -274Q-180 -323 -137 -323H52M-176 -76V178" c={F} opacity=".7" w={7}/>
      <Box x={114} y={-221} w={44} h={56} c={I} r={11}/><Box x={113} y={-100} w={44} h={159} c={I} r={12}/>
      <Line d="M133 -205v29M133 -79V41" w={11} c={D}/>
      <Tag x={-37} y={-252} c={N} fg={cream} w={211} h={52} z={23} r={4} t={q(4)}>ДЕТСКИЙ САД</Tag>
      <G x={-32+367*(1-notice)} y={-38} r={-8+4*late} s={notice}>
        <Paper w={253} h={303}>
          <Type y={-95} c={rust} z={22}>НА ЗАВТРА</Type>
          <Line d="M-94 -76H94" c="#D7B29E" w={2}/>
          <G s={.49*q(6)} y={7} r={21}><Eggplant/></G>
          <Type c={N} y={109} z={28}>Костюм</Type>
          <Dot y={-150} r={17} c={fill('cherry')} stroke={N} strokeWidth="2"/>
        </Paper>
      </G>
      <G y={181} x={93} r={6} s={q(7)}>
        <Tag c={N} fg={A} w={182} h={80} z={44}>{'21:00'}</Tag>
        <Spark f={f} x={-80} y={-35} r={16}/>
      </G>
    </G>
  </>;
}

function Help({f,v,q,span}){
  const scroll=span(3,6),feed=span(4,6);
  return <>
    <G x={254} y={378-180*scroll} r={-5+5*scroll}>
      <G o={1-scroll}>
        <Bubble y={-71} x={75} w={230} h={87} z={34} c={M} label="Я помогу" t={q(1,17,-12)}/>
        <Bubble side={-1} x={-7} y={39} w={391} h={94} z={33} c={cream} label="Скажи, что делать" t={q(2)}/>
        <G x={-89} y={-75} s={.65}><Spool hue={O}/></G>
      </G>
      <G s={scroll} y={32}>
        <Shadow y={78} w={203}/>
        <Box x={-186} y={-52} w={372} h={103} c={fill('seafoam')} r={20} stroke={N} strokeWidth="4"/>
        <Box x={-155} y={-15} w={310} h={46} c={N} r={10}/>
        <Dot r={7} x={153} y={-32} c={cream}/>
        <path d={'M-130 2H130V'+(85+feed*512)+'h-260Z'} fill={cream} stroke={N} strokeWidth="3"/>
        <G y={-117*feed}>
          {ar(12).map(i=>{const y=57+i*49,visible=step(y-117*feed,10,33)*(1-step(y,52+feed*606,33));
            return <G key={i} y={y} o={visible}>
              <Box x={-103} y={-9} w={19} h={19} c="none" r={3} stroke={V} strokeWidth="2.4"/>
              <Line d={'M-63 0h'+(115+i%3*20)} c={i%2?I:V} w={7}/>
            </G>;
          })}
        </G>
      </G>
    </G>
    <G o={scroll}><Tag x={285} y={545} c={O} fg={N} z={25} w={262} h={56} r={-10} t={q(5)}>И это ещё не всё</Tag></G>
  </>;
}

function Pattern({f,v,span,q,at}){
  const night=v(3,18),fruit=v(5,22),chat=v(7,24),other=v(10,17);
  return <>
    <G o={1-night}>
      <Title c={N} y={166} z={41}>Выкройка</Title>
      <G x={255} y={422} r={-6}>
        <Paper w={303} h={398}>
          <path d="M-24 -116Q-74 -104 -56 -45C-52 -15 -106 51 -72 107Q0 164 72 107C106 51 52 -15 56 -45Q74 -104 24 -116Z" fill={fill('knit')} stroke={V} strokeWidth="4" strokeDasharray="7 6"/>
          <Trace d="M-92 150H93M-107 -134V124" t={v(1)} c={Jade} w={3}/>
          <G y={-34} s={.74}><Calyx/></G>
        </Paper>
        <G x={-134} y={163-328*v(1,26)} r={4} o={v(1)}>
          <Box w={341} h={40} r={2} x={-28} c={A} stroke={N} strokeWidth="2"/>
          {ar(34).map(i=><Line key={i} d={'M'+(10*i-22)+' 0v'+(i%5?9:21)} w={2}/>)}
        </G>
        <G x={83} y={116-148*span(2,3)} r={14} s={q(2)}><Scissors f={f-at(2)}/></G>
        <G x={-133} y={118} r={-21} s={.85}><Spool/></G>
      </G>
    </G>
    <G x={266} y={397} o={night*(1-fruit)} s={.85+.15*night}>
      <Line d="M-131 -63L0 -199 131 -63" w={6} c={N}/>
      <Dot y={-198} r={13} c={O} stroke={N} strokeWidth="3"/>
      <G r={bob(f*2,0,6)}>
        <Box x={-191} y={-85} w={382} h={181} c={N} r={27}/>
        <Box x={-181} y={-75} w={362} h={161} c="none" stroke={v(4)>.6?M:O} strokeWidth="4" r={20}/>
        <Type c={v(4)>.6?M:O} z={53} y={7}>{v(4)>.6?'ОТКРЫТО':'МАГАЗИН'}</Type>
        <Type c={cream} z={27} y={56}>до 22:00</Type>
      </G>
    </G>
    <G o={fruit}>
      <Title c={N} y={165} z={37} t={q(7)}>Родительский чат</Title>
      <G x={260-98*chat} y={385+35*chat} r={15-36*chat} s={1.2-.36*chat}><Eggplant/></G>
      <G x={362} y={417+60*(1-other)} s={.81*q(10)} r={-20}><Zucchini/></G>
      <G x={372} y={399} s={chat*(1-other)}><Type y={39} z={139} c={V}>?</Type></G>
      <Bubble x={245} y={604} t={q(8)} side={-1} w={308} h={60} c={V} fg={cream} z={25} label={other>.5?'Вроде кабачок…':'А вы уверены?'}/>
    </G>
  </>;
}

function Job({f,v,span,q}){
  const job=v(5,28),mark=v(7,13);
  return <>
    <G x={260} y={397} r={-5+9*job}>
      <Box x={-167} y={-231} w={334} h={469} r={17} c={fill('wood')} stroke={N} strokeWidth="4"/>
      <Paper w={302} h={434}>
        <G o={1-job}><Type c={N} y={-144} z={32}>Инструкция</Type>
          {['Уточнить','Купить','Сшить','Проверить'].map((text,i)=><G key={i} y={-74+i*67}>
            <Box x={-118} y={-24} w={34} h={34} c="none" stroke={V} strokeWidth="3" r={6}/>
            <Trace d="M-112 -12l13 14 25 -31" c={Jade} w={6} t={step(span(1,4),i*.22,.23)}/>
            <Type x={-59} c={i===3?rust:N} z={24} a="start">{text}</Type>
          </G>)}
        </G>
        <G o={job} y={-23*(1-job)}>
          <Type c={V} y={-141} ls={2} z={21}>ВАКАНСИЯ</Type>
          <Type c={N} y={-77} z={34}>Руководитель</Type>
          <Line d="M-120 -54H120" c={I} opacity=".42"/>
          <Stamp x={0} y={9} text="МАМА" t={q(7,14)} w={170} angle={-12}/>
          <G o={v(8)}><Type c={I} z={22} y={108}>Зарплата</Type>
            <G s={q(9)}><Line d="M-35 159H35" c={rust} w={7}/></G></G>
        </G>
      </Paper>
      <Box x={-62} y={-247} w={124} h={56} r={10} c={fill('chrome')} stroke={N} strokeWidth="4"/>
      <Line d="M-40 -205H40" c={I} w={4}/><Dot y={-227} r={9} c={N}/>
    </G>
    <Burst x={260} y={394} r={144} t={v(7,24)} c={O}/>
  </>;
}

function Weight({f,v,q,span}){
  const lower=span(2,4),lock=v(6,22);
  return <>
    <Title c={N} z={37} t={q(0)}>Инструкция отцу</Title>
    <G x={259} y={440+66*lower}>
      <Shadow y={133} w={221} h={28}/>
      <Box x={-178} y={-113} w={356} h={214} c={fill('enamel')} r={24} stroke={N} strokeWidth="4"/>
      {['Обеспечить','Справиться'].map((text,i)=><G key={i} y={-242+59*v(2+i,14)+145*v(3+i,15)} o={v(2+i,11)*(1-v(3+i,15))} r={i?-4:7}>
        <Tag w={263} h={90} c={i?P:O} fg={N} z={30}>{text}</Tag></G>)}
      <Box x={-191} y={-55} w={382} h={175} c={fill('wood')} r={22} stroke={N} strokeWidth="4"/>
      <Box x={-178} y={-44} w={356} h={151} c="none" r={17} strokeDasharray="6 7" stroke={A} strokeWidth="2"/>
      <G y={-119*lock} o={lock}>
        <path d="M-54 68V-7Q-54 -29 -35 -29H35Q54 -29 54 -7V68" fill="none" stroke={N} strokeWidth="19"/>
        <path d="M-54 68V-7Q-54 -29 -35 -29H35Q54 -29 54 -7V68" fill="none" stroke={O} strokeWidth="10"/>
      </G>
      <G y={75*(1-lock)}>
        <path d="M-189 -115H189V-38Q189 -12 166 -12H-166Q-189 -12 -189 -38Z" fill={fill('wood')} stroke={N} strokeWidth="4"/>
        <Line d="M-168 -27H170" c={A} w={2} strokeDasharray="5 6"/>
        <Box x={-36} y={-50} w={72} h={72} c={fill('brass')} stroke={N} strokeWidth="3"/>
        <Dot r={10} y={-22} c={I}/><Line d="M0 -22V0" w={7} c={I}/>
      </G>
      {[-1,1].map(i=><G key={i} x={i*129}><Box x={-15} y={-43-69*lock} w={30} h={162+69*lock} r={6} c="#743D39" stroke={N} strokeWidth="3"/>
        <Box x={-24} y={23} w={48} h={41} c="none" stroke={A} r={6} strokeWidth="6"/></G>)}
    </G>
    <G x={255} y={253+207*lock} r={-5} s={q(4)*(1-lock)}>
      <Bubble label="Мне страшно" w={302} h={77} z={32} c={cream}/>
    </G>
    <G x={261} y={273} s={q(7)}><Dot r={55} c={rust}/><Bubble w={61} h={40} c={F}/><Line d="M-34 -34L32 32" c={N} w={8}/></G>
  </>;
}

function Talk({f,v,q,span,run}){
  const free=span(1,3),u=1-free;
  return <>
    <G x={257} y={263-45*free}>
      <Clock f={f} s={1.33-.45*free} minutes={1320} rim={fill('brass')}/>
      <Tag y={118-32*free} w={144} z={30} c={I} fg={M} h={51}>22:00</Tag>
    </G>
    <G x={259} y={537} r={-8*u}>
      <G x={-139-29*free} r={-18-70*free} s={.78}><Spool hue={M}/></G>
      <G x={139+29*free} r={18+70*free} s={.78}><Spool hue={O}/></G>
      {[-1,1].map(i=><g key={i} transform={'scale('+i+' '+i+')'}>
        <path d={'M'+(-144-24*free)+' -14Q-58 -27 -14 -4 C'+(150*u)+' '+(194*u-12)+' '+(118*u)+' '+(-174*u)+' 2 -7 Q-49 '+(-99*u)+' -5 '+(-76*u-13)+'T110 -11'}
          fill="none" stroke={N} strokeWidth="10" strokeLinecap="round"/>
        <path d={'M'+(-144-24*free)+' -14Q-58 -27 -14 -4 C'+(150*u)+' '+(194*u-12)+' '+(118*u)+' '+(-174*u)+' 2 -7 Q-49 '+(-99*u)+' -5 '+(-76*u-13)+'T110 -11'}
          fill="none" stroke={i>0?O:M} strokeWidth="5" strokeLinecap="round"/>
      </g>)}
    </G>
    <Bubble x={150} y={391} w={104} h={62} t={q(2)} c={M} side={-1}>
      {ar(3).map(i=><Dot x={20*(i-1)} y={bob(f*2,i,3)} r={5} key={i} c={N}/>)}
    </Bubble>
    <Bubble x={372} y={391} w={104} h={62} t={q(2,20,12)} c={O}>
      {ar(3).map(i=><Dot x={20*(i-1)} y={bob(f*2,i+3,3)} r={5} key={i} c={N}/>)}
    </Bubble>
  </>;
}

function Tea({f,v,q,span,at}){
  const move=v(5,32),steam=v(7,22);
  return <>
    <Table y={524}/>
    <G x={261-563*move} y={436}>
      <G y={-2*Math.cos(f*.9)}><Sewing f={f}/></G>
      <G y={-211} o={1-v(5,12)}>
        {['Магазин','Чат','Фасон'].map((text,i)=><G key={i} x={(i-1)*143} s={q(2+i)}>
          <Dot r={55} c={cream} stroke={N} strokeWidth="3"/>
          {i===0?<G><Box x={-28} y={-12} w={56} h={41} c={O} stroke={N} r={2}/><Box x={-17} y={7} w={16} h={22} c={V} r={1}/>
            {ar(4).map(k=><Box key={k} x={-32+k*16} y={-25} w={16} h={24} r={5} c={k%2?cream:rose} stroke={N}/>)}</G>
            :i===1?<Bubble w={66} h={44} c={M} label="…"/>:<G s={.27} y={5} r={17}><Eggplant/></G>}
          <G x={37} y={37} s={q(2+i,16,13)}><Dot r={16} c={Jade}/><Line d="M-7 -1L-1 6L8 -5" w={4} c={cream}/></G>
        </G>)}
      </G>
    </G>
    <G x={252+563*(1-move)} y={462}>
      <G s={1.88}><Mug f={f} hot={.7+.3*steam} c={V} color={fill('seafoam')}/></G>
      <G x={72} y={-172} s={.74*steam} r={18}><Spark f={f} r={22} c={O}/></G>
      <G x={-91} y={-212} s={steam} r={-4}><Spark f={f} r={12} c={Jade}/></G>
    </G>
    <path d={'M'+(104-563*move)+' 527 Q'+(265-206*move)+' 633 '+(622-456*move)+' 544'} fill="none" stroke={V} strokeWidth="4" opacity={1-steam}/>
  </>;
}

function Finished({f,v,q,span}){
  const reveal=v(1,23),ask=v(2,27);
  return <>
    <Cloud x={120+f*.24} y={206} o={.9}/><Cloud x={383+f*.2} y={281} s={.78}/>
    <G x={383} y={243-61*reveal} s={.72}><Sun f={f}/></G>
    <Table y={529}/>
    <G x={245} y={471+15*ask} r={-8+10*reveal}>
      <Shadow y={111} w={203} h={36}/>
      <G r={5}><Box x={-172} y={-1} w={344} h={109} r={36} c={fill('grape')} stroke={N} strokeWidth="4"/>
        <Box x={-158} y={21} w={310} h={64} r={28} c={fill('knit')}/>
        <Line d="M-137 27H142M-134 82H136" w={3} c={plum} strokeDasharray="4 7"/></G>
      <G y={-51+85*(1-reveal)} s={reveal*1.19}><Hat/></G>
    </G>
    <G x={130} y={213-14*ask+bob(f,0,4)} r={-8} s={ask*.76}><Diadem f={f}/></G>
    <Tag x={298} y={626} c={N} fg={A} h={55} w={329} z={27} r={2} t={q(3)}>Кто здесь главный?</Tag>
  </>;
}

function Monarch({f,v,q,span,at,run}){
  const sewing=span(0,5),stick=span(3,5),glory=v(5,25),wear=v(6,21);
  return <>
    <G x={261} y={401} o={glory}>
      {ar(18).map(i=><G key={i} r={i*20+f*.11}><path fill={i%2?P:A} opacity=".086" d="M-8 -38L-49 -391H49L8 -38Z"/></G>)}
    </G>
    <G o={1-glory}>
      <G x={255} y={230}><Clock f={f} s={1.12} minutes={1320+120*span(0,3)} rim={fill('grape')}/></G>
      <G x={260} y={513} r={-6+9*stick} s={1.49}>
        <Hat leaf={stick}/>
        <Trace d="M-177 61C-197 -28 -107 -108 -40 -75C-21 -65 -11 -74 0 -82" c={A} t={span(0,4)} w={2}/>
        <G x={-124+123*span(1,4)} y={-78+Math.sin(f*.28)*8} r={61-18*stick} o={1-stick}>
          <Line d="M0 -44L0 44" w={3.2} c={F}/><ellipse ry={7} rx={3} cy={-42} stroke={D} fill="none" strokeWidth="2.2"/>
        </G>
      </G>
      <G x={92} y={589} r={-10}><Spool hue={O}/></G>
    </G>
    <G x={258} y={429+55*(1-glory)} s={glory}>
      <ellipse cy={166} rx={166} ry={36} fill={fill('cherry')} stroke={N} strokeWidth="3"/>
      <ellipse cy={157} rx={161} ry={30} fill="none" stroke={A} strokeWidth="4"/>
      <G y={6} s={1.22} r={10-10*wear}><Eggplant/></G>
      <G y={-206+64*wear} s={.97} r={-16+13*wear+bob(f,0,1)}><Diadem f={f}/></G>
      <Burst t={v(6,33)} r={209} c={M} count={12}/>
      {ar(7).map(i=><Spark key={i} f={f+37*i} r={6+(i%3)*4} x={i%2?-170+i*5:177-i*6} y={-181+50*i} c={i%2?A:M}/>)}
      <Tag t={q(6)} y={195} h={54} w={308} z={26} c={cream} fg={plum} r={-3}>Его Величество</Tag>
    </G>
  </>;
}
export const crown={timing,shots:[
  [Where,'violet'],[Household,'space',[215,342]],[Request,'page',[327,455]],
  [Help,'violet','rise'],[Pattern,'lilac','fold'],[Job,'pine',[325,424]],
  [Weight,'page','right'],[Talk,'violet',[260,269]],[Tea,'blush','rise'],
  [Finished,'sky',[260,430]],[Monarch,'violet','fold'],
]};
