import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Film} from './series/Player';
import {love} from './002/Love';

import {crown} from './003/Crown';
import {state} from './004/State';
const Film004=()=> <Film episode={state}/>;
const Film003=()=> <Film episode={crown}/>;
const Film002=()=> <Film episode={love}/>;
export function Season(){
  return <>
    <Composition id="Observation002" component={Film002} width={1080} height={1920} fps={30} durationInFrames={love.timing.frames}/>
    <Composition id="Observation002Preview" component={Film002} width={540} height={960} fps={30} durationInFrames={love.timing.frames}/>
    <Composition id="Observation003" component={Film003} width={1080} height={1920} fps={30} durationInFrames={crown.timing.frames}/>
    <Composition id="Observation003Preview" component={Film003} width={540} height={960} fps={30} durationInFrames={crown.timing.frames}/>
    <Composition id="Observation004" component={Film004} width={1080} height={1920} fps={30} durationInFrames={state.timing.frames}/>
    <Composition id="Observation004Preview" component={Film004} width={540} height={960} fps={30} durationInFrames={state.timing.frames}/>
  </>;
}
registerRoot(Season);
