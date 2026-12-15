import React from 'react';
import {N,W,M,P,O,B,I,V,Jade,L,A,F,D,ar,G,Dot,Box,Line,Spark,step,pop,clamp,lerp,fill,Type,Title,Tag,Trace,Shadow,Burst,Clock,Paper,Stamp,bob,rose,cream,rust,cyan,plum,teal,Flare} from '../series/ink';
import {Sun,Cloud,Moon,Bus,Earth} from '../series/props';
import {Civic,Tree,Lamp,Span,Water,Town,Coin,Cake,Letter} from './Town';
import timing from './subtitles/timing.json';

function Missing({f,v,q,span,run}){
  const cross=span(2,4), rest=1-cross;
  const x=394*rest*rest+2*279*cross*rest+100*cross*cross;
  const y=379*rest*rest+2*46*cross*rest+271*cross*cross;
  return <>
    <Town f={f} school={false} night busX={587-155*v(0,27)}/>
    <G x={258} y={170} o={1-v(2)}>
      <Type z={43} c={cream}>Где мост?</Type>
    </G>
    <G s={q(1)} x={270} y={516}>
      <Line d="M-113 0H113" w={3} c={A} strokeDasharray="7 9"/>
      <Dot r={23} c={rust} stroke={cream} strokeWidth="2"/>
      <Line d="M-9 -9L9 9M-9 9L9 -9" c={cream} w={5}/>
    </G>
    <Trace d="M394 379Q279 46 100 271" c={cream} t={cross} w={2.2} opacity={.75}/>
    <G x={x} y={y} s={q(2,20,-12)*.61} r={10-21*cross}>
      <Paper w={232} h={166}>
        <Type c={N} y={-18} z={31}>СПРАВКА</Type>
        <Line d="M-80 5H58M-80 24H32M-80 43H2" c={V} w={5}/>
        <Dot x={68} y={39} r={24} stroke={rust} strokeWidth="5" c="none"/>
      </Paper>
    </G>
    <G o={v(4)}>
      <Trace d="M99 330L99 359L82 344M99 359L116 344" w={6} c={M} t={v(4,14)}/>
      <Tag x={310} y={616} w={282} c={I} fg={cream} z={24} h={51}>На том берегу</Tag>
    </G>
  </>;
}

function Setup({f,v,q,span,run}){
  const school=v(5,17), bus=v(4,22), clock=v(7,18);
  return <>
    <Town f={f} city={v(2)} home={v(2)} busX={660-212*bus} land={v(1,30)}/>
    <G o={1-clock}><Title y={169} c={N} z={44}>Государство</Title></G>
    <G x={84} y={275} s={school*(1-clock)}>
      <Tag y={2} w={143} h={43} c={N} fg={cream} z={20}>Школа</Tag>
      <Line d="M0 27V46L-9 37M0 46L9 37" w={3}/>
    </G>
    <Tag x={426} y={376} t={q(6)*(1-clock)} c={N} fg={A} w={147} h={44} z={20}>Автобус</Tag>
    <G x={245} y={209} s={clock}>
      <Clock f={f} minutes={520} x={-98} rim={fill('cherry')} s={.97}/>
      <G x={59} y={1} s={q(8,19,-6)}><Tag w={200} h={68} c={cream} fg={N} z={36}>20 минут</Tag>
        <Type c={N} y={61} z={20}>до урока</Type></G>
    </G>
  </>;
}

function Plans({f,v,q,run,span}){
  const cake=v(5,26),turn=v(7,26);
  return <>
    <G x={265} y={402} s={1+.06*span(1,5)} r={-6+6*span(0,4)}>
      <Paper w={424} h={474} c="#FFE6C3">
        <path d="M-208 -229H-83L-101 -135L-67 -3L-91 125L-65 230H-208ZM208 -229H67L45 -167L84 -20L65 156L91 230H208Z" fill="#9ACD99"/>
        <path d="M-64 -231Q-94 -156 -56 -52Q-33 -12 -59 76L-40 234H80Q45 144 77 48L38 -141L50 -231Z" fill={fill('cerulean')}/>
        {ar(9).map(i=><Line key={i} d={'M'+(-30+(i*7)%60)+' '+(-196+46*i+(f*.56)%46)+'q-8 9 0 21'} w={2.4} c={cream} opacity=".46"/>)}
        {ar(7).map(i=>{
          const x=(i%2?-1:1)*(127+i%3*14),y=-176+53*i;
          return <G x={x} y={y} s={q(1,23,i*3)} r={i*13-36} key={i}>
            <Box x={-34} y={-20} w={68} h={53} c={N} r={3} opacity=".22"/>
            <path d="M-30 -24H30V22H-30Z" fill={cream} stroke={N} strokeWidth="2"/>
            <path d="M-34 -23H34L26 5H-26Z" fill={i%2?rose:O} stroke={N} strokeWidth="2"/>
          </G>;
        })}
        {[-1,1].map((s,i)=><G x={s*59} y={s*125} key={s} s={q(3,28,i*16)} r={s*19}>
          <Box x={-51} y={-18} w={102} h={38} c={I} r={3} stroke={N} strokeWidth="2"/>
          <Line d="M-47 0H45" w={2.5} c={cream} strokeDasharray="9 6"/>
          {[-16,16].map(y=><Line key={y} d={'M-48 '+y+'H48'} c={A} w={4}/>)}
        </G>)}
      </Paper>
    </G>
    <G x={259} y={375+19*turn} s={q(5,25)*(.97-.16*turn)} r={-8+98*turn}>
      <Shadow y={59} w={146}/><Cake/>
    </G>
    <Tag x={255} y={161} c={N} fg={cream} h={55} z={24} w={294} t={q(6)*(1-turn)}>Проект кондитера</Tag>
    <G o={turn}><Tag x={261} y={594} t={q(7)} h={56} w={233} z={27} c={rust}>Вдоль реки</Tag></G>
  </>;
}

function Services({f,v,q,span,run}){
  const local=v(8,30),money=span(5,7),law=v(3,22);
  return <>
    <G x={259} y={394} s={1-.65*law} o={1-law}>
      <Earth f={f}/>
      {ar(5).map(i=><G key={i} r={72*i+f*.13}>
        <G y={-176} r={-72*i-f*.13} s={.34*q(1,19,i*8)}><Civic f={f}/></G>
        <Trace t={step(span(1,3),i*.12,.21)} d="M0 -119V-176" c={M} w={2}/>
      </G>)}
    </G>
    <G x={258} y={398+81*local} s={law}>
      <G s={1+local*.65}>
        <Dot r={120} c={M} opacity=".09"/>
        <Dot r={121} c="none" stroke={M} strokeDasharray="3 7"/>
        <G s={.78} y={56}><Civic f={f}/></G>
      </G>
      <G o={1-local} y={-81*local}>
        <G y={-191} o={1-v(5)}>
          <G x={-63} r={-7}><Paper w={119} h={137}><Type c={V} y={17} z={63}>§</Type></Paper></G>
          <G x={60} r={6}><Paper w={121} h={137}>
            {ar(4).map(i=><Trace key={i} t={v(4,12,i*4)} d={'M-44 '+(-27+i*21)+'h'+(i%2?63:86)} w={5} c={Jade}/>)}
          </Paper></G>
        </G>
        <G s={q(5)}><Tag y={-216} h={50} z={24} w={211} c={M} fg={N}>Налоги</Tag></G>
        {ar(5).map(i=>{const t=step(money,i*.071,.59);return <G x={(-148+i*74)*(1-t)} y={-150+147*t} key={i} o={v(5)*(1-t*t)}>
          <Coin spin={t*5} r={24}/></G>;})}
        {[-1,0,1].map((i,j)=><G key={i} s={v(6,24,6*j)}>
          <Trace d={'M0 69V103H'+155*i+'V171'} w={3} c={M} t={v(6,18,6*j)}/>
          <G x={155*i} y={172}>
            <Dot r={57} c={cream} stroke={N} strokeWidth="3"/>
            {j===0?<G y={26} s={.34}><Civic school f={f}/></G>:j===1?<G s={.43}><Bus f={f}/></G>:<G x={-7} y={37} s={.81}><Lamp/></G>}
            <Type c={cream} z={18} y={83} max={139}>{['Школа','Транспорт','Освещение'][j]}</Type>
          </G>
        </G>)}
      </G>
    </G>
    <Title y={164} t={q(9)} c={M} z={36}>Городские задачи</Title>
  </>;
}

function MiniBridge({paint=rose}){
  return <><Span paint={paint}/><Line d="M-135 60h41l21 6 18 -5H30l22 6 25 -7h60" c={cyan} w={6}/></>;
}
function Budget({f,v,q,span}){
  const weigh=v(5,35),or=v(10,38);
  return <>
    <Title c={N} y={170} z={43}>Бюджет</Title>
    <G x={261} y={406} s={1-weigh} o={1-weigh}>
      <Box x={-213} y={-169} w={426} h={338} c={I} stroke={N} strokeWidth="4" r={18}/>
      {[-1,1].map((i,j)=><G key={i} x={i*101}>
        <Paper w={198} h={310}>
          <Type y={-95} c={i<0?Jade:rust} z={23}>{j?'Расходы':'Доходы'}</Type>
          {ar(5).map(k=><G key={k} y={-52+k*38}>
            <Line d="M-75 0H76" w={1.3} c={I} opacity=".21"/>
            <Trace d={'M-71 -10h'+(56+(k*17+j*32)%77)} t={v(2+j,14,k*5)} c={i<0?Jade:rust} w={9}/>
          </G>)}
        </Paper>
      </G>)}
      <G x={-108+220*v(3,37)} y={146-92*Math.sin(v(3,37)*Math.PI)} s={q(2)}>
        <Coin r={43} spin={v(3,37)*Math.PI*2}/>
      </G>
    </G>
    <G x={263} y={422} s={weigh}>
      <G y={-110} s={1-or*.27}><Coin spin={Math.PI*span(5,7)} r={45}/></G>
      <path d="M0 -57V45M-164 48H160" stroke={N} strokeWidth="4" fill="none"/>
      {[-1,1].map((i,j)=><G key={i} x={i*119} y={43} s={q(7+j)} r={(1-or)*Math.sin(f*.044)*5}>
        <Box x={-106} y={-93} w={212} h={229} c={cream} r={23} stroke={N} strokeWidth="3.4"/>
        {i<0?<G s={.63} y={-21}><MiniBridge paint={Jade}/></G>:ar(3).map(k=>
          <G s={.47*v(8,15,k*9)} key={k} y={-61+k*39}><MiniBridge/></G>)}
        <Type y={104} c={N} z={21} max={182}>{i<0?'Новый мост':'Ремонт трёх'}</Type>
      </G>)}
      <G y={48-90*or} r={-4*or} s={q(8)*(.3+.77*or)}>
        <Box x={-145} y={-79} w={290} h={158} r={25} c={plum} stroke={N} strokeWidth="3"/>
        <Type z={100} c={A} y={34}>ИЛИ</Type>
      </G>
      <Type y={211} c={I} z={19} ls={1.2}>УСЛОВНЫЙ ПРИМЕР</Type>
    </G>
  </>;
}

function Fountain({f,v,q,span,run,at}){
  const growth=span(1,4),shut=v(4,25),returning=v(7,20), k=growth*(1-shut)+returning;
  return <>
    <G x={263} y={469} s={1.46} o={1-shut+returning}><Civic f={f}/></G>
    <Box w={540} h={515} y={476} r={0} c="#609D85" opacity={1-shut+returning}/>
    <G x={260} y={551} s={1+.1*k} o={1-shut+returning}>
      <Shadow y={49} w={244} h={37}/>
      <path d="M-186 -8Q-163 65 3 60Q157 61 190 -8Z" stroke={N} strokeWidth="3" fill={fill('chrome')}/>
      <ellipse rx={193} ry={39} fill={cream} stroke={N} strokeWidth="3"/>
      <ellipse cy={3} rx={179} ry={31} fill={fill('ocean')} stroke={N} strokeWidth="2"/>
      <path d="M-38 2L-20 -82H20L38 2Q0 13 -38 2" fill={fill('chrome')} stroke={N} strokeWidth="3"/>
      <path d="M-85 -105Q-78 -57 0 -52Q78 -57 85 -105Z" fill={fill('porcelain')} stroke={N} strokeWidth="3"/>
      <ellipse rx={85} ry={15} cy={-104} fill={fill('cerulean')} stroke={N} strokeWidth="3"/>
      {ar(7).map(i=>{
        const dx=(i-3)*53, height=(1-Math.abs(i-3)*.16)*(34+197*k), lift=-102;
        const path='M0 '+lift+'Q'+dx*.72+' '+(lift-2*height)+' '+dx+' 0';
        return <G key={i}>
          <path d={path} stroke="#146B99" strokeWidth={9+5*k} fill="none" strokeLinecap="round"/>
          <path d={path} stroke={cyan} strokeWidth={6+4*k} fill="none" strokeLinecap="round"/>
          <path d={path} stroke={F} strokeWidth="3.3" fill="none" strokeDasharray="8 31" strokeDashoffset={(-f*4+i*7)%39} strokeLinecap="round"/>
          <ellipse cx={dx} cy={0} rx={12+5*Math.sin(f*.23+i)} ry={5} fill="none" stroke={L} strokeWidth="2.5"/>
        </G>;
      })}
      <Dot y={-95} r={15} c={fill('brass')}/>
    </G>
    <G x={260} y={392} o={shut*(1-returning)}>
      {[-1,1].map((d,i)=><G key={i} x={d*106} s={q(i+5)}>
        <G y={14} s={.66}><MiniBridge paint={d===1?Jade:rose}/></G>
        <G y={98}>
          <Dot r={27} c={Jade}/><Line c={F} w={5} d="M-13 -1L-2 10L14 -11"/>
        </G>
        <Type y={160} c={N} z={24}>{i?'Новый мост':'Ремонт'}</Type>
      </G>)}
      {ar(6).map(i=>{const delta=step(f,at(4)+i*6,39);return <G key={i} x={(i%2?-1:1)*delta*106} y={-160+109*delta} o={1-delta*.28}><Coin spin={delta*Math.PI} r={24}/></G>})}
    </G>
    <Tag t={q(2)*(1-shut+returning)} x={258} y={157} w={266} h={49} c={N} fg={A} z={22}>ПРОЕКТ ФОНТАНА</Tag>
  </>;
}

function Works({f,v,q,span,run}){
  const make=span(1,2),paper=v(3,25)-v(5,20);
  return <>
    <Town f={f} build={make} traffic={false} night/>
    <G o={1-v(2,14)}>
      <Box w={540} h={960} r={0} c="#173D80" opacity={.87*(1-make)}/>
      {ar(18).map(i=><Line d={'M'+i*33+' 98V674M0 '+(99+i*33)+'H540'} c={cyan} w={.7} key={i} opacity=".2"/>)}
      <G x={270} y={514} o={1-make}>
        <Trace d="M-204 0H204M-135 60V0H135V60M-132 60Q-93 4 0 6T132 60" c={L} t={step(f,0,21)} w={3}/>
        <Trace d="M-150 -138V30M150 -138V30M-141 -112H141" c={cream} t={step(f,9,21)} w={1.7}/>
        <path fill={F} d="M-150 -112l14 -7v14ZM150 -112l-14 -7v14Z"/>
        <Type y={-138} z={22} c={L}>Пролёт</Type>
      </G>
      <G s={1-make}><Title c={cream} y={170} z={41}>Чертёж</Title></G>
    </G>
    <G x={266} y={405+226*(1-paper)} r={-8+5*paper} s={paper}>
      <Paper w={340} h={416}>
        <Type c={N} y={-133} z={34}>ОТЧЁТ</Type>
        <G y={-67} s={.87}><MiniBridge/></G>
        {ar(5).map(i=><Line c={I} opacity=".44" w={5} key={i} d={'M-127 '+(26+i*26)+'h'+(186+i%2*67)}/>)}
        <Stamp text="ПОСТРОЕН" t={q(4)} y={92} c={Jade} w={234}/>
      </Paper>
    </G>
    <G x={620-187*span(5,7)} y={483} s={.62}><Bus f={f} spin={-945*span(5,7)}/></G>
  </>;
}

function Crossing({f,v,q,at}){
  const arrive=step(f,0,Math.max(26,at(1)+6));
  return <>
    <Town f={f} night build={1} traffic={false} open={v(2)}/>
    <G x={433-350*arrive} y={483-4*Math.sin(Math.PI*arrive)} r={Math.cos(arrive*Math.PI)*Math.sin(Math.PI*arrive)*-5} s={.62}>
      <Bus f={f} spin={-1891*arrive} open={v(2)}/>
    </G>
    <G x={259} y={252} s={q(1)}>
      <Dot r={69} c={M} stroke={N} strokeWidth="5"/>
      <Trace d="M-33 2L-8 26L36 -27" c={N} w={12} t={v(1,18)}/>
      <Burst r={109} t={v(1,33)} c={A}/>
    </G>
  </>;
}

function Letterhead({f,v,q,span,run}){
  const days=1+Math.round(6*span(0,1));
  const letter=v(1,26),open=v(3,26),stamp=v(5,15),reason=v(6,19);
  return <>
    <G x={255} y={374-411*letter} s={1-letter} r={-7}>
      <Box w={284} h={293} x={-142} y={-130} r={18} c={N}/>
      <Paper w={274} h={270}>
        <Box x={-137} y={-140} w={274} h={61} c={rose}/>
        {[-1,1].map(i=><Line key={i} d={'M'+78*i+' -158v43'} c={I} w={15}/>)}
        <Type c={N} y={61} z={139}>{String(days)}</Type>
        <Type y={107} z={20} ls={2} c={V}>{days===1?'ДЕНЬ':days<5?'ДНЯ':'ДНЕЙ'} СПУСТЯ</Type>
      </Paper>
    </G>
    <G x={262} y={435+362*(1-letter)+101*open} s={letter} r={12-18*letter+6*open}>
      <Shadow y={125} h={21} w={191}/>
      <Letter f={f} lift={open}>
        <G y={-38}>
          <Paper w={269} h={357}>
            <Type c={N} z={25} y={-123}>УВЕДОМЛЕНИЕ</Type>
            <Line c={I} opacity=".42" w={4} d="M-104 -95H97M-104 -74H48M-104 -53H81"/>
            <Stamp text="ОТКАЗАНО" w={232} y={8} t={q(5,14)} c={rust}/>
            <G y={90} o={reason}>
              <Type c={N} z={17} y={-6} ls={1}>ОСНОВАНИЕ</Type>
              <Type c={Jade} z={24} y={26} max={234}>Мост есть</Type>
            </G>
          </Paper>
        </G>
      </Letter>
    </G>
    <Burst r={189} t={v(5,23)} c={rose} x={263} y={367}/>
  </>;
}
function Approval({f,p,v,q,span}){
  const zoom=span(0,2), move=span(1,4);
  return <>
    <Town f={f} night build={1} busX={472-412*move} open={v(3,30)}/>
    <G x={269} y={434} s={1+2.9*zoom} o={1-zoom}>
      <Dot r={522} c="none" stroke={I} strokeWidth="621"/>
      <Dot r={222} c="none" stroke={rust} strokeWidth="12"/>
      <Dot r={201} c="none" stroke={rust} strokeWidth="4" strokeDasharray="5 8"/>
    </G>
    <G x={215} y={214} r={-6} s={q(2)}>
      <Stamp text="ОТКАЗ ПРИНЯТ" w={285} angle={0} c={Jade}/>
    </G>
    <G x={238+45*p} y={620+bob(f,1,4)}>
      <path d="M-35 0H32L15 19H-17Z" stroke={N} fill={cream} strokeWidth="2"/>
      <path d="M-6 -37L26 -1H-22Z" fill={O} stroke={N} strokeWidth="2"/>
      <Line d="M-29 -1L-6 -37V0Z" c={cream} w={2}/>
      <Line d="M-42 22H22M35 18H60" c={M} w={2} opacity=".49"/>
    </G>
  </>;
}

export const state={timing,shots:[
  [Missing,'space'],[Setup,'sky',[80,268]],[Plans,'pine','fold'],
  [Services,'space',[255,391]],[Budget,'page','rise'],[Fountain,'sky',[261,390]],
  [Works,'space','right'],[Crossing,'space','cut'],[Letterhead,'lilac','rise'],
  [Approval,'space',[251,361]],
]};
