import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Film} from './series/Player';
import {love} from './002/Love';

const Film002=()=> <Film episode={love}/>;
export function Season(){
  return <>
    <Composition id="Observation002" component={Film002} width={1080} height={1920} fps={30} durationInFrames={love.timing.frames}/>
    <Composition id="Observation002Preview" component={Film002} width={540} height={960} fps={30} durationInFrames={love.timing.frames}/>
  </>;
}
registerRoot(Season);
