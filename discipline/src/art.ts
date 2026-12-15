import {
  type C,
  ink,
  hot,
  grey,
  tau,
  ring,
  line,
  tag,
  wire,
  bars,
  ease,
  morph,
  pop,
} from "./kit";
const { sin, cos, PI } = Math;
export function object(
  c: C,
  id: string,
  q: number,
  t: number,
  variant: string = "",
) {
  c.save();
  c.rotate(0.09 * sin(t * 2));
  morph(c, 0.5 + 0.5 * sin(t * 2), t);
  for (let j = 0; j < 4; j++)
    ring(
      c,
      269,
      j === 0 ? hot : "#68757a",
      j === 0 ? 5 : 2,
      t + (j * PI) / 2,
      t + (j * PI) / 2 + 0.4,
    );
  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    r = 8,
    col = ink,
  ) => {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.strokeStyle = col;
    c.lineWidth = 4;
    c.stroke();
  };
  switch (id) {
    case "clock":
      for (let j = 0; j < 60; j++) {
        const a = (j * tau) / 60,
          r = j % 5 ? 179 : 161;
        line(
          c,
          r * sin(a),
          r * cos(a),
          191 * sin(a),
          191 * cos(a),
          j % 5 ? grey : ink,
          j % 5 ? 2 : 5,
        );
      }
      ring(c, 201);
      line(c, 0, 0, 0, 100, ink, 9);
      const a = variant === "snooze" ? (ease(q / 23) * PI) / 6 : 0;
      line(c, 0, 0, 145 * sin(a), -145 * cos(a), ink, 7);
      line(c, 0, 0, 168 * sin(t * 2), -168 * cos(t * 2), hot, 5);
      ring(c, 9, hot, 10);
      tag(c, variant === "snooze" ? "06:05" : "06:00", -69, -47, 24, ink);
      break;
    case "lift":
      c.rotate(-0.22 + 0.13 * sin(3 * t));
      c.translate(0, 60 * cos(t * 3));
      box(-216, -9, 432, 18);
      for (let k of [-1, 1])
        for (let j = 0; j < 3; j++) {
          let h = 109 - j * 24;
          c.fillStyle = "#0b1014";
          let x = k * (122 + j * 33) - 14;
          c.fillRect(x, -h, 28, h * 2);
          box(x, -h, 28, h * 2, 8, j === 0 ? hot : ink);
        }
      break;
    case "feed":
    case "list":
      c.rotate(-0.17);
      c.transform(1, 0.08, 0, 1, 0, 0);
      box(-111, -194, 222, 388, 23);
      line(c, -26, -176, 26, -176, ink, 6);
      c.save();
      c.beginPath();
      c.rect(-104, -157, 208, 314);
      c.clip();
      for (let j = 0; j < 6; j++) {
        const y =
          id === "feed"
            ? ((((j * 78 - t * 149) % 468) + 468) % 468) - 236
            : j * 77 - 115;
        box(-93, y - 31, 186, 62, 9, grey);
        if (id === "feed") ring(c, 16, hot, 4, 0, tau, -62, y);
        else if (q > j * 4) {
          line(c, -77, y - 14, -48, y + 14, hot, 5);
          line(c, -77, y + 14, -48, y - 14, hot, 5);
        }
        line(c, -22, y - 7, 70, y - 7, ink, 4);
        line(c, -22, y + 8, 48, y + 8, grey, 3);
      }
      c.restore();
      if (variant === "close")
        for (let k of [-1, 1]) line(c, -159, k * 162, 159, -162 * k, hot, 13);
      break;
    case "eye":
      for (let k of [-1, 1]) {
        c.beginPath();
        c.moveTo(-206, 0);
        c.quadraticCurveTo(0, k * 212, 206, 0);
        c.strokeStyle = ink;
        c.lineWidth = 5;
        c.stroke();
      }
      c.translate(26 * sin(3 * t), 0);
      for (let j = 0; j < 80; j++) {
        let a = (j * tau) / 80 + t * 0.4,
          r = 48 + 11 * sin(j * 31);
        line(
          c,
          r * sin(a),
          r * cos(a),
          90 * sin(a),
          90 * cos(a),
          j % 4 ? grey : ink,
          2,
        );
      }
      ring(c, 38, hot, 7);
      ring(c, 8, ink, 9, 0, tau, 17, -15);
      break;
    case "sun":
    case "eclipse":
      c.save();
      c.beginPath();
      c.rect(-222, -240, 444, 274);
      c.clip();
      for (let j = 0; j < 16; j++)
        ring(
          c,
          54 + j * 9,
          j % 3 ? grey : hot,
          j % 3 ? 1 : 4,
          0,
          tau,
          0,
          80 - 126 * ease(q / 32),
        );
      c.restore();
      for (let j = 0; j < 14; j++) {
        let r = 200 - 10 * j,
          x = 23 * sin(j + 4 * t);
        line(c, -r + x, 40 + j * 10, r + x, 40 + j * 10, j % 3 ? grey : ink, 2);
      }
      break;
    case "climb":
      for (let j = 20; j >= 0; j--) {
        c.beginPath();
        for (let x = -220; x <= 220; x += 4) {
          let y =
            102 -
            208 * Math.exp(-(((x - 40 - 2 * j) / 88) ** 2)) +
            sin(x * 0.071 + j * 0.24 + t) * 13 +
            j * 4;
          c.lineTo(x, y);
        }
        c.lineWidth = j === 0 ? 5 : 1.6;
        c.strokeStyle = j === 0 ? ink : "#95abba";
        c.stroke();
      }
      line(c, 40, -114, 40, -194, ink, 4);
      c.fillStyle = hot;
      c.beginPath();
      c.moveTo(40, -194);
      c.lineTo(113, -174 + 7 * sin(t * 5));
      c.lineTo(40, -154);
      c.fill();
      break;
    case "bars":
      bars(c, q, t);
      break;
    case "split":
    case "crowd":
      for (let k of [-1, 1]) {
        c.save();
        c.translate(k * 32 * ease(q / 22), k * 10 * sin(t * 3));
        c.beginPath();
        c.rect(k < 0 ? -220 : 0, -200, 220, 400);
        c.clip();
        ring(c, 66, ink, 6, 0, tau, 0, -77);
        for (let j = 0; j < 17; j++)
          ring(c, 140 - j * 4, j ? grey : ink, j ? 1 : 5, PI, tau, 0, 150);
        line(c, 0, -155, 0, 150, hot, 7);
        c.restore();
      }
      break;
    case "up":
      for (let j = 0; j < 5; j++) {
        const y = 145 - j * 61 - 54 * ease(q / 17);
        for (let k of [-1, 1])
          line(c, k * 104, y + 72, 0, y, j === 4 ? hot : ink, 4 + j * 2);
      }
      break;
    default:
      wire(c, t);
      if (id === "focus") {
        c.fillStyle = ink;
        c.font = "700 226px Oswald";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText("?", 0, -12);
      }
  }
  c.restore();
}
