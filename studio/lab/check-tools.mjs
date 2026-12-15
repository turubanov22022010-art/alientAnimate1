import assert from 'node:assert/strict';
import {shader, lygiaPlugin} from "./lygia.mjs";
import {build} from 'esbuild';
import {PerspectiveCamera} from '@react-three/drei';
import {Bloom, EffectComposer} from '@react-three/postprocessing';
import flubber from 'flubber';
import {Container} from 'pixi.js';
import RAPIER from '@dimforge/rapier3d-compat';

assert(PerspectiveCamera && Bloom && EffectComposer);
const noise = shader("generative/snoise.glsl");
assert.doesNotMatch(noise, /^\s*#include/m);
assert.match(noise, /float snoise/);
const path = flubber.interpolate('M0,0L10,0L10,10Z', 'M0,0L20,0L20,20Z')(0.5);
assert(path.startsWith('M') && !path.includes('NaN'));
const layer = new Container();
layer.position.set(4, 7);
assert.equal(layer.y, 7);
layer.destroy();
await RAPIER.init();
const world = new RAPIER.World({x: 0, y: -9.81, z: 0});
world.timestep = 1 / 30;
const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic());
world.createCollider(RAPIER.ColliderDesc.ball(1), body);
for (let i = 0; i < 30; i++) world.step();
assert(Math.abs(body.translation().y + 4.905) < 0.1);
world.free();
await build({
  stdin: {contents: `
    import {PerspectiveCamera} from '@react-three/drei';
    import {Bloom} from '@react-three/postprocessing';
    import {Container} from 'pixi.js';
    import noise from 'lygia/generative/snoise.glsl';
    import rapier from '@dimforge/rapier3d-compat';
    import flubber from 'flubber';
    console.log(PerspectiveCamera, Bloom, Container, noise, rapier, flubber);
  `, resolveDir: process.cwd()},
  bundle: true, write: false, platform: 'browser', format: 'esm', plugins: [lygiaPlugin]
});
console.log('Motion tools OK (CPU, GLSL source and browser bundle)');
