import config from "./config.json";
import React from "react";
import { registerRoot, Composition } from "remotion";
import { Movie } from "./movie";
registerRoot(() => (
  <Composition
    id="Discipline"
    component={Movie}
    fps={30}
    durationInFrames={config.frames}
    width={1080}
    height={1920}
  />
));
