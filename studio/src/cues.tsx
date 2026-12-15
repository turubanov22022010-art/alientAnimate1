import React from 'react';
import {useCurrentFrame, spring, useVideoConfig} from 'remotion';
export type Cue={word:string;frame:number;end:number;effect:string|null};
export function KineticCaption({cues}:{cues:Cue[]}){
 const f=useCurrentFrame(),{fps}=useVideoConfig()
 const active=cues.findLast(c=>c.frame<=f && f<c.end)
 if(!active)return null
 const p=spring({frame:f-active.frame,fps,config:{damping:14,stiffness:260}})
 return <div style={{position:'absolute',bottom:'18%',left:'8%',width:'84%',textAlign:'center',fontFamily:'Oswald',fontWeight:700,fontSize:Math.min(68,720/Math.max(1,active.word.length)),color:active.effect==='hit'?'#ff6946':'white',textShadow:'0 3px 10px black',transform:'scale('+(0.85+p*.15)+')'}}>{active.word}</div>
}
