import React, { useLayoutEffect, useRef } from "react";
import {
  registerRoot,
  Composition,
  useCurrentFrame,
  Audio,
  staticFile,
  delayRender,
  continueRender,
  cancelRender,
} from "remotion";
import "@fontsource/oswald/700.css";
import { paint } from "./engine";
function Reel({ base = false }) {
  const f = useCurrentFrame(),
    r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const id = delayRender();
    let active = true;
    document.fonts
      .load("700 147px Oswald", "PULSE")
      .then(() => {
        if (active && r.current) paint(r.current.getContext("2d")!, f, base);
        continueRender(id);
      })
      .catch(cancelRender);
    return () => {
      active = false;
    };
  }, [f, base]);
  return (
    <>
      <canvas ref={r} width={720} height={1280} />
      <Audio src={staticFile("score.wav")} />
    </>
  );
}
registerRoot(() => (
  <>
    {["Showcase", "Baseline"].map((id) => (
      <Composition
        key={id}
        id={id}
        component={Reel}
        defaultProps={{ base: id === "Baseline" }}
        durationInFrames={360}
        width={720}
        height={1280}
        fps={30}
      />
    ))}
  </>
));
