import config from "./config.json";
import React, { useRef, useLayoutEffect } from "react";
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  delayRender,
  continueRender,
  cancelRender,
} from "remotion";
import { draw } from "./stage";
import "@fontsource/oswald/700.css";
import { Crosshair } from "lucide-react";
import { evolvePath } from "@remotion/paths";
import { hot } from "./kit";
export function HUD({ frame }: { frame: number }) {
  const path =
    "M58 148 L58 93 L198 93 M882 93 L1022 93 L1022 148 M58 1772 L58 1827 L198 1827 M882 1827 L1022 1827 L1022 1772";
  return (
    <svg
      style={{
        position: "absolute",
        inset: 0,
        opacity: Math.min(1, (config.frames - 1 - frame) / 24),
      }}
      viewBox="0 0 1080 1920"
    >
      <path
        d={path}
        {...evolvePath(Math.min(1, frame / 24), path)}
        stroke="#809095"
        strokeWidth={2}
        fill="none"
      />
      <Crosshair
        x={79}
        y={114}
        size={32}
        color={hot}
        transform={"rotate(" + frame * 0.7 + " 95 130)"}
      />
      <path
        d={"M 90 1792 h " + (900 * frame) / config.frames}
        stroke={hot}
        strokeWidth={4}
      />
    </svg>
  );
}
export function Movie() {
  const frame = useCurrentFrame(),
    el = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const h = delayRender("Typography");
    const paint = () => {
      try {
        if (el.current) draw(el.current.getContext("2d")!, frame);
        continueRender(h);
      } catch (e) {
        cancelRender(e as Error);
      }
    };
    if (document.fonts.check("700 130px Oswald", "ТЕСТ 42")) paint();
    else
      document.fonts
        .load("700 130px Oswald", "ТЕСТ 42")
        .then(paint, cancelRender);
  }, [frame]);
  return (
    <AbsoluteFill style={{ background: "#05070a" }}>
      <canvas width={1080} height={1920} ref={el} />
      <HUD frame={frame} />
      <Audio src={staticFile("mix.m4a")} />
      <Audio src={staticFile("cues.wav")} />
    </AbsoluteFill>
  );
}
