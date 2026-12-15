import { spring, random } from "remotion";
import { gsap } from "gsap";
import { noise2D } from "@remotion/noise";
import { Vector3, Euler } from "three";
import { scaleLinear } from "d3-scale";
export type C = CanvasRenderingContext2D;
export const ink = "#f6f5ec",
  hot = "#ff5631",
  grey = "#9da9af",
  tau = Math.PI * 2;
const { sin, cos, PI } = Math;
export const sat = (v: number) => Math.max(0, Math.min(1, v));
export const ease = (v: number) => gsap.parseEase("power2.inOut")(sat(v));
export const pop = (frame: number) =>
  spring({
    frame: Math.max(0, frame),
    fps: 30,
    config: { mass: 0.68, damping: 14, stiffness: 200 },
  });
export function line(
  c: C,
  x: number,
  y: number,
  X: number,
  Y: number,
  col = ink,
  w = 2,
) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(X, Y);
  c.lineWidth = w;
  c.strokeStyle = col;
  c.stroke();
}
export function ring(
  c: C,
  r: number,
  col = ink,
  w = 2,
  a = 0,
  b = tau,
  x = 0,
  y = 0,
) {
  c.beginPath();
  c.arc(x, y, r, a, b);
  c.lineWidth = w;
  c.strokeStyle = col;
  c.stroke();
}
export function tag(
  c: C,
  s: string,
  x: number,
  y: number,
  size = 14,
  color = grey,
) {
  c.fillStyle = color;
  c.font = "bold " + size + "px monospace";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(s, x, y);
}
export function grid(c: C, t: number) {
  c.save();
  c.rotate(0.08 * sin(t * 0.43));
  for (let i = -12; i <= 12; i++)
    line(c, i * 24, 45, i * 320, 1140, "#283138", 1);
  for (let i = 0; i < 27; i++) {
    let y = 45 + 1000 * (((i + t * 1.7) % 27) / 27) ** 3;
    line(c, -1000, y, 1000, y, "#232b31", 1);
  }
  c.restore();
}
export function stars(c: C, t: number, kick: number) {
  for (let i = 0; i < 165; i++) {
    const z = 1 - ((random(i) + t * (0.06 + random(i + 921) * 0.07)) % 1),
      a = 6.28 * random(i + 342),
      r = 34 + random(i + 402) * 500;
    const x = (r * cos(a)) / z,
      y = (r * sin(a)) / z;
    if (Math.abs(x) > 800 || Math.abs(y) > 1250) continue;
    const l = (0.003 + 0.11 * kick) / z;
    line(
      c,
      x,
      y,
      x * (1 + l),
      y * (1 + l),
      i % 13 ? "#89999f80" : hot,
      Math.min(3, 0.63 / z),
    );
  }
}
export function wire(c: C, t: number, n = 12) {
  const rotation = new Euler(0.36 * sin(t), t * 0.7, 0.4 + t * 0.16);
  for (let j = 0; j < n; j++) {
    c.beginPath();
    for (let i = 0; i <= 60; i++) {
      const a = (tau * i) / 60,
        b = (tau * j) / n;
      const v = new Vector3(
        170 * cos(a) * cos(b),
        170 * sin(a),
        170 * cos(a) * sin(b),
      ).applyEuler(rotation);
      const k = 580 / (580 - v.z);
      c.lineTo(v.x * k, v.y * k);
    }
    c.strokeStyle = j % 4 ? "#a3bac15c" : hot;
    c.lineWidth = 1.6;
    c.stroke();
  }
}
export function bars(c: C, q: number, t: number) {
  const h = scaleLinear().domain([0, 1]).range([15, 320]);
  for (let i = 0; i < 26; i++) {
    let y =
      h(((i + 1) / 26) * (0.9 + 0.1 * sin(t * 4 + i))) * pop(q - i * 0.38);
    c.fillStyle = i > 20 ? hot : ink;
    c.fillRect(i * 15 - 194, 160 - y, 10, y);
  }
  tag(
    c,
    Math.floor(1000 * ease(q / 18))
      .toString()
      .padStart(4, "0"),
    -110,
    -97,
    60,
    ink,
  );
}
export function meter(c: C, t: number, f: number) {
  for (let i = -30; i <= 30; i++) {
    let h = 2 + Math.abs(noise2D("meter", i * 0.25, t * 7)) * f * 40;
    line(c, i * 5, -h, i * 5, h, i % 6 ? grey : hot, 2);
  }
}
export function morph(c: C, phase: number, t: number) {
  for (let j = 0; j < 3; j++) {
    c.beginPath();
    for (let n = 0; n <= 100; n++) {
      const a = (tau * n) / 100,
        r = 226 + j * 13,
        k = 1 / Math.max(Math.abs(cos(a)), Math.abs(sin(a)));
      c.lineTo(
        r * cos(a) * (1 - phase + 0.69 * phase * k),
        r * sin(a) * (1 - phase + 0.93 * phase * k),
      );
    }
    c.lineWidth = 1.4;
    c.strokeStyle = j === 0 ? "#c9dcdf70" : "#a6c2cb39";
    c.setLineDash([35 + j * 6, 10 + j * 11]);
    c.lineDashOffset = -t * 62;
    c.stroke();
  }
  c.setLineDash([]);
}
