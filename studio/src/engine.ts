import { Vector3, Euler } from "three";
import { random } from "remotion";
import { type C, ease, pop, ring, line, tag } from "./kit";
const { sin, cos, PI, pow } = Math;
const ice = "#99ffed",
  pearl = "#fff9e9",
  orange = "#ff6946";
export function liquid(c: C, t: number) {
  // Low resolution CPU fragment shader, interpolated by Canvas
  const b = document.createElement("canvas");
  b.width = 100;
  b.height = 176;
  const ctx = b.getContext("2d")!,
    p = ctx.createImageData(100, 176);
  for (let i = 0; i < 17600; i++) {
    const x = (i % 100) / 50 - 1,
      y = ((i / 100) | 0) / 88 - 1;
    const w =
      sin(x * 3 + t + 1.7 * sin(4 * y + t * 0.61)) +
      cos(y * 4 - t + sin(x * 3 + t));
    const a = pow(0.5 + 0.25 * w, 3),
      v = pow(0.5 - 0.25 * w, 3);
    p.data.set(
      [6 + 54 * v, 10 + 51 * a + 10 * v, 24 + 53 * a + 32 * v, 255],
      4 * i,
    );
  }
  ctx.putImageData(p, 0, 0);
  c.drawImage(b, 0, 0, 720, 1280);
}
export function sculpture(c: C, t: number, q: number, mode: number) {
  const rot = new Euler(0.6 + t * 0.72, t * 0.85, 0.4 * sin(t)),
    pts: number[][] = [];
  const mix = ease(q / 65);
  for (let j = 0; j < 190; j++) {
    const a = (j * PI) / 95;
    for (let k = 0; k < 18; k++) {
      const b = (k * PI) / 9;
      const r = 130 + 46 * cos(a * 3) + 37 * cos(b),
        s = 2 * a;
      const v = new Vector3(
        r * cos(s),
        r * sin(s),
        70 * sin(3 * a) + 37 * sin(b),
      );
      const ball = new Vector3(
        175 * sin(b) * cos(a),
        175 * sin(b) * sin(a),
        175 * cos(b),
      );
      if (mode === 1) v.lerp(ball, mix);
      if (mode === 3)
        v.lerp(new Vector3(185 * cos(a), 185 * sin(a), 35 * sin(b)), mix);
      v.applyEuler(rot);
      const scale = 650 / (685 - v.z);
      pts.push([v.x * scale, v.y * scale, v.z, scale, cos(b + t + 2 * a)]);
    }
  }
  pts.sort((a, b) => a[2] - b[2]);
  for (const [x, y, z, k, l] of pts) {
    c.fillStyle =
      "hsla(" +
      (l > 0.68 ? 18 : 177 + 22 * l) +
      ",92%," +
      (56 + z * 0.12 + l * 17) +
      "%," +
      (0.68 + 0.0014 * z) +
      ")";
    c.beginPath();
    c.arc(x, y, k * (3.2 + 1.5 * l), 0, 2 * PI);
    c.fill();
  }
}
export function stream(c: C, t: number, k: number) {
  for (let i = 0; i < 420; i++) {
    const z = 1 - ((random(i) + t * 0.19) % 1),
      a = random(i + 990) * 6.28 + t * 0.31 + z,
      r = 42 + random(i + 5) * 430;
    const x = (r * cos(a)) / z,
      y = (r * sin(a)) / z;
    if (Math.abs(x) > 600 || Math.abs(y) > 900) continue;
    const h = (0.004 + 0.12 * k) / z;
    line(c, x, y, x + h * x, y + h * y, i % 9 ? "#abfff59c" : orange, 1.3);
  }
}
export function title(
  c: C,
  text: string,
  frame: number,
  y: number,
  max: number,
  color = pearl,
) {
  c.font = "700 147px Oswald";
  c.textBaseline = "middle";
  c.textAlign = "center";
  c.fillStyle = color;
  c.save();
  c.translate(0, y);
  c.scale(max / c.measureText(text).width, 1);
  let x = -c.measureText(text).width / 2;
  for (const [i, ch] of [...text].entries()) {
    let w = c.measureText(ch).width,
      m = pop(frame - i * 1.05);
    c.save();
    c.translate(x + w / 2, 95 * (1 - m));
    c.rotate((m - 1) * 0.52);
    c.globalAlpha *= Math.min(1, m);
    c.fillText(ch, 0, 0);
    c.restore();
    x += w;
  }
  c.restore();
}
export function scope(c: C, q: number, t: number) {
  for (let i = 0; i < 90; i++) {
    const a = (i * PI) / 45 + t * 0.3,
      r =
        115 +
        pop(q - i * 0.14) *
          (42 + 38 * sin(4 * a + t) + 37 * cos(3 * a - 3 * t));
    line(
      c,
      105 * cos(a),
      105 * sin(a),
      r * cos(a),
      r * sin(a),
      i % 9 === 0 ? orange : ice,
      4,
    );
  }
  tag(c, String(Math.round(120 * ease(q / 15))), 0, -9, 63, pearl);
  tag(c, "B P M", 0, 40, 16, ice);
}
export function paint(c: C, f: number, base = false) {
  const t = f / 30,
    m = Math.floor(f / 90),
    q = f % 90,
    k = m===3 ? 0 : ease((q - 76) / 14),
    p = Math.exp(-(f % 15) * 0.23);
  c.save();
  liquid(c, t);
  c.translate(360, 640);
  if (!base) stream(c, t, k);
  const grad = c.createRadialGradient(0, 0, 5, 0, 0, 385);
  grad.addColorStop(0, "#29fbd43d");
  grad.addColorStop(1, "#00000000");
  c.fillStyle = grad;
  c.fillRect(-400, -400, 800, 800);
  c.save();
  const flip = m % 2 ? -1 : 1;
  if (!base) {
    c.rotate(0.09 * sin(t * 2) + k * flip * 1.36);
    c.translate(43 * sin(t * 2) + flip * (m===0?0:350) * (1 - ease((q + 7) / 17)), 0);
    const z = 0.88 + (0.17 * q) / 90 + 0.065 * p + k * 2.3;
    c.scale(z, z);
  }
  c.save();
  c.translate(0, flip * 117);
  for (let i = 0; i < 3; i++)
    ring(
      c,
      239 + i * 14,
      i === 1 ? orange : "#caffef94",
      i === 1 ? 3 : 1,
      t + i * 2,
      t + i * 2 + 3.5,
    );
  if (m === 2) scope(c, q, t);
  else sculpture(c, base ? 0 : t, base ? 0 : q, m);
  c.restore();
  title(
    c,
    ["PULSE", "ORBIT", "TEMPO", "FORM"][m],
    base ? 60 : q + (m===0?10:4),
    -flip * 236,
    550,
    m === 1 ? ice : pearl,
  );
  c.restore();
  tag(c, "M O T I O N   /   L A B", 200 - 360, -535, 17, ice);
  tag(c, "0" + (m + 1) + "   /   04", 244, -535, 18, pearl);
  tag(
    c,
    [
      "01   •   PARTICLE FIELD",
      "02   •   PHASE CHANGE",
      "03   •   SOUND CLOCK",
      "04   •   RING MORPH",
    ][m],
    0,
    458,
    22,
    pearl,
  );
  line(c, -266, 515, 266, 515, "#ffffff40");
  line(c, -266, 515, -266 + (532 * f) / 360, 515, ice, 3);
  if (!base && f>=76 && f<346)
    for (let j = 0; j < 3; j++) {
      const a = (q >= 76 ? q - 76 : q + 14) - j * 2;
      if (a >= 0 && a < 22) {
        c.save();
        c.rotate(-0.48);
        c.fillStyle = [ice, orange, "#0a1024"][j];
        c.fillRect(-1540 + ease(a / 22) * 2300, -940, 770, 1880);
        c.restore();
      }
    }
  c.restore();
}
