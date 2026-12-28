/* Premium "GOOD JOB! Brilliant Kids" outro title.
 * Everything is derived from `local` (seconds since the outro began),
 * so the live preview and the video export render identical frames. */

const TAU = Math.PI * 2;
const TEXT = "GOOD JOB! BRILLIANT KIDS";
const FONT = "'Baloo 2', 'Nunito', system-ui, sans-serif";
const LETTER_COLORS = [
  "#ff3b30",
  "#ff9500",
  "#ffcc00",
  "#34c759",
  "#00c7be",
  "#007aff",
  "#5856d6",
  "#af52de",
  "#ff2d55",
  "#64d2ff",
  "#30d158",
  "#bf5af2",
  "#ffd60a",
  "#ff453a",
  "#32ade6",
  "#0a84ff",
  "#ac8e68",
  "#ff6482",
  "#63e6be",
  "#da77f2",
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const easeOutBack = (v: number) => {
  const x = clamp01(v) - 1;
  return 1 + 2.9 * x * x * x + 1.9 * x * x;
};

function drawRays(ctx: CanvasRenderingContext2D, r: number, local: number) {
  ctx.save();
  ctx.globalAlpha = 0.55 * easeOut(local / 0.6);
  ctx.rotate(local * 0.25);
  const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
  g.addColorStop(0, "rgba(255,244,190,0.95)");
  g.addColorStop(1, "rgba(255,210,90,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r, a, a + TAU / 32);
    ctx.closePath();
  }
  ctx.fill();
  ctx.restore();
}

function drawSparkle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  if (r <= 0) return;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

export function drawOutroTitle(
  ctx: CanvasRenderingContext2D,
  local: number,
  w: number,
  h: number,
) {
  const portrait = h > w;
  const cx = w * 0.5;
  const cy = h * (portrait ? 0.2 : 0.19);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";

  // Size the word so it always fits the frame.
  let size = Math.min(w * (portrait ? 0.17 : 0.11), h * 0.2);
  ctx.font = `800 ${size}px ${FONT}`;
  const gap = size * 0.03;
  const measured = ctx.measureText(TEXT).width + gap * (TEXT.length - 1);
  size *= Math.min(1, (w * 0.86) / measured);
  ctx.font = `800 ${size}px ${FONT}`;

  const widths = [...TEXT].map((ch) => ctx.measureText(ch).width + size * 0.03);
  const total = widths.reduce((a, b) => a + b, 0);

  drawRays(ctx, total * 0.72, local);

  // A light band crosses the word every 1.6s once the letters have landed.
  const sweep = -total * 0.75 + (((local - 0.9) % 1.6) / 0.7) * total * 1.5;

  let cursor = -total / 2;
  let letterColorIndex = 0;
  const letters = [...TEXT].map((ch, i) => {
    const x = cursor + widths[i]! / 2;
    cursor += widths[i]!;
    const p = clamp01((local - i * 0.07) / 0.55);
    const wave = local > 1 ? Math.sin((local - 1) * 5 - i * 0.6) * size * 0.035 : 0;
    const arch = Math.pow(x / (total / 2), 2) * size * 0.16;
    const colorIndex = ch === " " ? -1 : letterColorIndex++;
    return {
      i,
      colorIndex,
      ch,
      x,
      p,
      y: arch + wave - (1 - easeOutBack(p)) * size * 1.3,
      tilt: (x / total) * 0.16 + (1 - p) * (i % 2 ? 0.4 : -0.4),
      scale: 0.3 + 0.7 * easeOutBack(p),
    };
  });

  const each = (paint: (l: (typeof letters)[number]) => void) => {
    for (const l of letters) {
      if (l.p <= 0 || l.ch === " ") continue;
      ctx.save();
      ctx.globalAlpha = clamp01(l.p * 3);
      ctx.translate(l.x, l.y);
      ctx.rotate(l.tilt);
      ctx.scale(l.scale, l.scale);
      paint(l);
      ctx.restore();
    }
  };

  // Pass 1: drop shadow and dark outer outline with 3D depth.
  each(({ ch }) => {
    ctx.strokeStyle = "#3a1466";
    ctx.lineWidth = size * 0.26;
    ctx.shadowColor = "rgba(25,5,55,0.45)";
    ctx.shadowBlur = size * 0.18;
    ctx.shadowOffsetY = size * 0.1;
    ctx.strokeText(ch, 0, size * 0.1);
    ctx.shadowColor = "transparent";
    for (let d = 8; d >= 0; d--) ctx.strokeText(ch, 0, (d / 8) * size * 0.1);
  });

  // Pass 2: white rim.
  each(({ ch }) => {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = size * 0.15;
    ctx.strokeText(ch, 0, 0);
  });

  // Pass 3: bronze edge, individual letter colors, gloss and moving shine.
  each(({ ch, x, colorIndex }) => {
    ctx.strokeStyle = "#b85c00";
    ctx.lineWidth = size * 0.055;
    ctx.strokeText(ch, 0, 0);

    ctx.fillStyle = LETTER_COLORS[colorIndex]!;
    ctx.fillText(ch, 0, 0);

    if (local > 0.9) {
      const s = sweep - x;
      const shine = ctx.createLinearGradient(s - size * 0.35, -size * 0.2, s + size * 0.35, size * 0.2);
      shine.addColorStop(0, "rgba(255,255,255,0)");
      shine.addColorStop(0.5, "rgba(255,255,255,0.9)");
      shine.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = shine;
      ctx.fillText(ch, 0, 0);
    }
  });

  // Burst when the word lands, then twinkling sparkles.
  const burst = clamp01((local - 0.6) / 0.9);
  if (burst > 0 && burst < 1) {
    ctx.globalAlpha = 1 - burst;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TAU;
      const d = easeOut(burst) * (i % 2 ? 0.75 : 0.6) * total;
      ctx.fillStyle = ["#ffd83d", "#ff6fb5", "#4dd4ac", "#ffffff"][i % 4]!;
      drawSparkle(ctx, Math.cos(a) * d, Math.sin(a) * d * 0.45, size * 0.14);
    }
    ctx.globalAlpha = 1;
  }

  if (local > 0.8) {
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "#ffe066";
    ctx.shadowBlur = size * 0.2;
    const spots = [[-0.53, -0.5], [-0.3, 0.7], [-0.08, -0.75], [0.2, 0.72], [0.38, -0.62], [0.54, 0.3]];
    spots.forEach(([sx, sy], i) => {
      const tw = Math.max(0, Math.sin(local * 4 + i * 1.9));
      drawSparkle(ctx, sx! * total, sy! * size, tw * size * 0.17);
    });
  }

  ctx.restore();
}