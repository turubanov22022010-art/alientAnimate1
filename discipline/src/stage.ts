import config from "./config.json";
import {
  type C,
  hot,
  ink,
  grey,
  grid,
  stars,
  meter,
  tag,
  ease,
  pop,
  sat,
  line,
  ring,
} from "./kit";
import { object } from "./art";
import cuts from "./cuts.json";
import levels from "./levels.json";
const { sin, cos, PI } = Math;
export function type(c: C, i: number, q: number) {
  const { words, beats, layout } = cuts[i];
  const side = layout === 1 ? 1 : layout === 2 ? -1 : 0;
  const heights = words.map((w, k) =>
    k === words.length - 1 ? (w.length <= 7 ? 233 : 156) : 103,
  );
  const sum = heights.reduce((a, b) => a + b, 0);
  let y = -sum / 2;
  words.forEach((s, k) => {
    const last = k === words.length - 1;
    const fr = q - beats[k] + (k ? 3 : 5),
      p = pop(fr),
      r = ease(fr / 9),
      h = heights[k];
    if (fr > 0) {
      c.save();
      c.font = "700 " + h + "px Oswald";
      const W = c.measureText(s).width;
      const fit = Math.min(1.5, (side ? 785 : 856) / W);
      const x = side * ((W * fit) / 2 - 388);
      c.translate(x, y + h * 0.52);
      const mode = (i + k) % 5;
      if (mode === 0) c.translate(0, 135 * (1 - p));
      if (mode === 1) c.translate(-310 * (1 - r), 0);
      if (mode === 2) c.scale(0.6 + 0.4 * p, 1.9 - 0.9 * p);
      if (mode === 3) c.rotate(0.38 * (1 - p));
      if (mode === 4) c.translate(155 * (1 - p), -95 * (1 - p));
      c.globalAlpha *= sat(fr / 5);
      c.scale(fit, 1);
      c.textBaseline = "middle";
      c.textAlign = "center";
      const accent = last && cuts[i].style === "accent";
      c.fillStyle = accent ? hot : last ? ink : "#c1ced0";
      if (last && cuts[i].style === "strip") {
        c.fillStyle = hot;
        c.fillRect(-W / 2 - 11, -h * 0.54, (W + 22) * ease(fr / 9), h * 1.02);
        c.fillStyle = "#08090b";
      }
      if (mode === 3 || mode === 0) {
        let pos = -W / 2;
        for (const ch of s) {
          const w = c.measureText(ch).width;
          c.fillText(ch, pos + w / 2, (1 - pop(fr - 3 * (pos / W + 0.5))) * 49);
          pos += w;
        }
      } else c.fillText(s, 0, 0);
      c.restore();
    }
    y += h;
  });
}
export function flight(c: C, i: number, f: number) {
  const { at, layout, art } = cuts[i],
    q = f - at,
    l = (cuts[i + 1]?.at ?? config.frames) - at,
    u = q / l;
  const enter = 1 - ease((q + 6) / 13),
    exit = i === cuts.length - 1 ? 0 : ease((q - l + 7) / 13),
    m = exit - enter;
  const direction = i % 2 ? 1 : -1;
  const alpha = i === 0 && q < 3 ? 1 : sat((q + 3) / 6) * sat((l + 2 - q) / 6);
  if (!alpha) return;
  c.save();
  c.globalAlpha = alpha;
  const kind = i % 4;
  const zoom =
    kind === 0
      ? 1 - 0.65 * enter + 1.7 * exit
      : kind === 1
        ? 1 + 0.95 * enter - 0.55 * exit
        : 1 - 0.28 * enter + 0.24 * exit;
  c.translate(
    kind === 2 ? m * direction * 1160 : direction * (u - 0.5) * 83,
    kind === 3 ? m * 1560 : 0,
  );
  c.rotate(m * (kind === 3 ? 0.64 : 0.24) * direction);
  c.scale(zoom, zoom);
  const side = layout === 1 ? 1 : layout === 2 ? -1 : 0;
  const flip = layout === 4;
  const big = layout === 3;
  c.save();
  c.translate(
    (side * 156 + 57 * sin(i + u * 2)) * (1 + exit),
    big ? 0 : flip ? -278 : 287,
  );
  c.rotate(direction * 0.27 * (u - 0.5) + m);
  const k = (big ? 1.85 : 1.02) + 0.16 * u + 0.06 * (levels[f] || 0);
  c.scale(k, k);
  if (big) c.globalAlpha *= 0.34;
  object(c, art, q, f / 30, cuts[i].variant);
  c.restore();
  c.translate(-side * 46, big ? 0 : flip ? 223 : -228);
  c.rotate(((i % 3) - 1) * 0.093 + 0.055 * direction * (u - 0.5));
  const scale = 0.94 + u * 0.074 + 0.035 * (levels[f] || 0);
  c.scale(scale, scale);
  type(c, i, q);
  c.restore();
}
export function draw(c: C, f: number) {
  c.save();
  c.fillStyle = "#06080b";
  c.fillRect(0, 0, 1080, 1920);
  c.translate(540, 960);
  const t = f / 30,
    level = levels[f] || 0;
  const i = Math.max(
    0,
    cuts.findLastIndex((x) => x.at <= f),
  );
  const pulse = Math.max(
    ...cuts.map((x) => Math.exp(-(((f - x.at) / 5) ** 2))),
  );
  const x = 230 * sin(t * 0.97),
    y = 225 * cos(t * 0.67);
  const g = c.createRadialGradient(x, y, 0, x, y, 870);
  g.addColorStop(0, "#203039");
  g.addColorStop(1, "#06080b");
  c.fillStyle = g;
  c.fillRect(-540, -960, 1080, 1920);
  grid(c, t);
  stars(c, t, pulse);
  for (let n = 0; n < 5; n++) {
    const z = (t * 0.43 + n / 5) % 1,
      r = 58 + z ** 3 * 1290;
    c.save();
    c.rotate(t * 0.14 + n * 0.16);
    c.globalAlpha = 0.16 * sin(PI * z);
    c.strokeStyle = n === 1 ? hot : grey;
    c.lineWidth = 1 + z * 3;
    c.strokeRect(-r, -r, r * 2, r * 2);
    c.restore();
  }
  for (let j = Math.max(0, i - 1); j <= Math.min(cuts.length - 1, i + 1); j++)
    flight(c, j, f);
  tag(c, config.heading, -209, -826, 20, ink);
  tag(
    c,
    String(i + 1).padStart(2, "0") + "   /   " + cuts.length,
    350,
    -826,
    20,
    ink,
  );
  c.translate(0, 744);
  meter(c, t, level);
  c.restore();
  if (f > config.frames - 28) {
    c.fillStyle = "rgba(5,7,10," + ease((f - (config.frames - 28)) / 27) + ")";
    c.fillRect(0, 0, 1080, 1920);
  }
}
