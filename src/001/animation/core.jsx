import React from 'react';
import {getLength} from '@remotion/paths';
import {spring,interpolate,Easing} from 'remotion';
export const N='#101827',W='#F4EBDD',M='#36D6B5',P='#8B7CF6',O='#FFAA55',B='#15243C',I='#233655',V='#5043AC',G='#087A71',L='#B2F9E9',A='#FFD694',F='#FFFFFF',D='#BFCADF';
export const ar=n=>Array.from({length:n},(_,i)=>i), clamp=x=>Math.max(0,Math.min(1,x)),lerp=(a,b,t)=>a+(b-a)*t;
export const step=(f,a=0,d=22)=>interpolate(f,[a,a+d],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
export const pop=(f,a=0,d=23)=>f<a?0:spring({frame:f-a,fps:30,config:{mass:1,damping:16,stiffness:166},durationInFrames:d});
export const on=(f,a,b,d=12)=>step(f,a,d)*(1-step(f,b,d)),money=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');
export const tr=(x=0,y=0,s=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+s+')';
export const Group=({x=0,y=0,s=1,r=0,o=1,children,...p})=>o<=0||s<=0?null:<g transform={tr(x,y,s,r)} opacity={clamp(o)} {...p}>{children}</g>;
export const Txt=({x=0,y=0,z=20,c=W,b=800,a='middle',ls=-.4,children,...p})=><text x={x} y={y} fontSize={z} fill={c} fontWeight={b} letterSpacing={ls} textAnchor={a} {...p}>{children}</text>;
export const Line=({d,c=N,w=3,t=1,...p})=><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={t<1?String(getLength(d))+' '+getLength(d):undefined} strokeDashoffset={t<1?getLength(d)*(1-clamp(t)):0} opacity={t<=0?0:1} {...p}/>;
export const Box=({x=0,y=0,w,h,c=N,r=10,...p})=><rect x={x} y={y} width={w} height={h} rx={r} fill={c} {...p}/>;
export const Dot=({x=0,y=0,r,c=M,...p})=><circle cx={x} cy={y} r={r} fill={c} {...p}/>;
export function Spark({x,y,r=9,f=0,c=W}){return <Group x={x} y={y} s={r*(.85+.15*Math.cos(f/8))} r={f*.5}><path d="M0 -1Q.06 -.06 1 0Q.06 .06 0 1Q-.06 .06 -1 0Q-.06 -.06 0 -1" fill={c}/></Group>}
export function Label({x=270,y,c=M,ink=N,z=15,w=144,children,s=1,r=0}){return <Group x={x} y={y} s={s} r={r}><Box x={-w/2} y={-17} w={w} h={34} r={17} c={c}/><Txt z={z} y={5.6} c={ink} ls={1.1}>{children}</Txt></Group>}
export function Head({f,y=164,t,c=W,z=48,x=260,at=0}){return <Group x={x} y={y+14*(1-pop(f,at))} o={step(f,at,10)}><Txt z={z} c={c} ls={-1.05}>{t}</Txt></Group>}
export function AnimatedCounter({v,x=260,y,c=W,z=64,pre='',post='',...p}){return <Txt x={x} y={y} z={z} c={c} ls={-1.6} style={{fontVariantNumeric:'tabular-nums'}} {...p}>{pre}{money(v)}{post}</Txt>}
export function SceneTransition({f,n,i}){let k=f<n/2?f:f-n;if(Math.abs(k)>11||(!i&&k>=0)||(i===10&&k<0))return null;const rev=(k<0?i+1:i)%2;return <g transform={rev?'translate(540 0) scale(-1 1)':''}>{[M,P,N].map((c,j)=><g key={c} transform={'translate('+(k<0?lerp(-1040,0,step(k,-11+j*1.5,8)):lerp(0,1040,step(k,j*1.5,8)))+' 0)'}><path d="M-400 0H730L980 960H-150Z" fill={c}/></g>)}</g>}
