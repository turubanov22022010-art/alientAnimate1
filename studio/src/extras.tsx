import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Lottie, type LottieAnimationData } from "@remotion/lottie";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { Circle } from "@remotion/shapes";
import { hot, pop } from "./kit";

// Optional React layers. No RAF, ticker callbacks or accumulated transforms.
export const OrbitalRig = () => {
  const f = useCurrentFrame(),
    { width, height, fps } = useVideoConfig(),
    t = f / fps;
  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, 0, 5], fov: 46 }}
    >
      <mesh
        rotation={[t * 0.3, t * 0.7, t * 0.2]}
        position={[Math.sin(t) * 0.4, 0, 0.55 * Math.cos(t)]}
      >
        <icosahedronGeometry args={[1.02, 1]} />
        <meshBasicMaterial color={hot} wireframe />
      </mesh>
    </ThreeCanvas>
  );
};
export const VectorClip = ({ data }: { data: LottieAnimationData }) => (
  <Lottie animationData={data} loop={false} />
);
export const SpringDot = ({ radius = 40 }) => (
  <Circle radius={Math.max(0.1, radius * pop(useCurrentFrame()))} fill={hot} />
);
export const Shutter = ({ children }: { children: React.ReactNode }) => (
  <CameraMotionBlur shutterAngle={135} samples={5}>
    {children}
  </CameraMotionBlur>
);
export const MatchCut = ({
  a,
  b,
  length,
  overlap = 10,
}: {
  a: React.ReactNode;
  b: React.ReactNode;
  length: number;
  overlap?: number;
}) => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={length}>
      {a}
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={wipe({ direction: "from-left" })}
      timing={linearTiming({ durationInFrames: overlap })}
    />
    <TransitionSeries.Sequence durationInFrames={length}>
      {b}
    </TransitionSeries.Sequence>
  </TransitionSeries>
);

/** Apply to a transparent glyph or vector layer. */
export const Glow = ({
  children,
  color = hot,
  strength = 1,
}: {
  children: React.ReactNode;
  color?: string;
  strength?: number;
}) => {
  const f = useCurrentFrame();
  const radius = strength * (10 + 3 * Math.sin(f * 0.13));
  return (
    <div style={{ filter: "drop-shadow(0 0 " + radius + "px " + color + ")" }}>
      {children}
    </div>
  );
};
