/**
 * Kid-friendly animated scene backgrounds, premium edition.
 * Every scene is procedurally painted on canvas so it works identically in the
 * live preview and in the 1080p video export. All motion is a pure function of
 * `t`, so exports are deterministic.
 */

const TAU = Math.PI * 2;

export type BackgroundId =
  | "forest"
  | "rainbow"
  | "space"
  | "underwater"
  | "dinosaur"
  | "castle"
  | "garden"
  | "clouds"
  | "classroom"
  | "lab"
  | "winter"
  | "island"
  | "volcano"
  | "night"
  | "carnival"
  | "ocean";

export interface SceneLight {
  /** colour washed over the owl so it belongs to the scene */
  tint: string;
  tintAlpha: number;
  /** rim / key light glow behind the owl */
  rim: string;
  rimAlpha: number;
}

export interface Scene {
  id: BackgroundId;
  name: string;
  emoji: string;
  /** true when the board needs an extra contrast scrim */
  dark: boolean;
  light: SceneLight;
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;
}

type Ctx = CanvasRenderingContext2D;

/* ------------------------------- helpers -------------------------------- */

/** Stable pseudo-random number in [0, 1) for a given index. */
function rand(i: number) {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const target = amt > 0 ? 255 : 0;
  const k = Math.abs(amt);
  const mix = (c: number) => Math.round(c + (target - c) * k);
  return `rgb(${mix((n >> 16) & 255)},${mix((n >> 8) & 255)},${mix(n & 255)})`;
}

function vGrad(ctx: Ctx, y0: number, y1: number, c0: string, c1: string) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, c0);
  g.addColorStop(1, c1);
  return g;
}

/** Glossy sphere shading for any #rrggbb colour. */
function orb(ctx: Ctx, x: number, y: number, r: number, color: string) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r * 1.15);
  g.addColorStop(0, shade(color, 0.45));
  g.addColorStop(0.5, color);
  g.addColorStop(1, shade(color, -0.25));
  return g;
}

function ellipse(ctx: Ctx, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient, rot = 0) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  ctx.fill();
}

function poly(ctx: Ctx, pts: [number, number][], fill: string | CanvasGradient) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fill();
}

/* ------------------------------ primitives ------------------------------ */

function sky(ctx: Ctx, w: number, h: number, stops: [number, string][]) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  stops.forEach(([p, c]) => g.addColorStop(p, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

/** Soft radial light. `color` must be an rgba() string; it fades to its own hue. */
function glow(ctx: Ctx, x: number, y: number, r: number, color: string) {
  const clear = color.replace(/[\d.]+\)$/, "0)");
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, clear);
  ellipse(ctx, x, y, r, r, g);
}

function ground(ctx: Ctx, w: number, h: number, top: string, bottom: string, y = 0.78) {
  const floorY = h * y;
  const edge = () => {
    ctx.moveTo(0, floorY + h * 0.03);
    ctx.quadraticCurveTo(w * 0.5, floorY - h * 0.03, w, floorY + h * 0.03);
  };
  ctx.fillStyle = vGrad(ctx, floorY, h, top, bottom);
  ctx.beginPath();
  edge();
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();
  // sunlit horizon edge
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = h * 0.004;
  ctx.beginPath();
  edge();
  ctx.stroke();
  // fine surface texture, larger towards the viewer
  for (let i = 0; i < 90; i++) {
    const depth = rand(i + 40);
    const py = floorY + h * 0.035 + depth * (h - floorY - h * 0.035);
    const r = h * (0.002 + depth * 0.004);
    ellipse(ctx, rand(i) * w, py, r * 2.2, r * 0.7, i % 2 ? "rgba(255,255,255,0.22)" : "rgba(30,50,40,0.12)");
  }
}

function star(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i / 10) * TAU - Math.PI / 2;
    ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
}

function twinkles(ctx: Ctx, w: number, h: number, t: number, n = 22, span = 0.7) {
  // fine star dust
  for (let i = 0; i < n * 3; i++) {
    const a = 0.25 + 0.35 * Math.sin(t * 2 + i);
    ellipse(ctx, rand(i + 500) * w, rand(i + 900) * h * span, h * 0.0014, h * 0.0014, `rgba(255,255,255,${Math.max(0.1, a)})`);
  }
  for (let i = 0; i < n; i++) {
    const x = rand(i) * w;
    const y = rand(i + 100) * h * span;
    const tw = 0.5 + 0.5 * Math.sin(t * 1.6 + i);
    if (i % 4 === 0) glow(ctx, x, y, h * 0.03, `rgba(200,215,255,${0.15 + tw * 0.2})`);
    star(ctx, x, y, h * 0.006 * (0.7 + tw * 0.7), `rgba(255,255,255,${0.4 + tw * 0.55})`);
  }
}

/** Volumetric cloud: one unified silhouette, so translucent fills have no seams. */
function puff(ctx: Ctx, cx: number, cy: number, s: number, fill: string) {
  const parts = [[0, 0, 1], [-0.7, 0.15, 0.72], [0.75, 0.18, 0.66], [-0.3, -0.3, 0.6], [0.35, -0.32, 0.62]] as const;
  ctx.save();
  ctx.beginPath();
  parts.forEach(([dx, dy, r]) => {
    const x = cx + dx * s;
    const y = cy + dy * s;
    ctx.moveTo(x + r * s, y);
    ctx.arc(x, y, r * s, 0, TAU);
  });
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.clip();
  // soft shaded belly and lit crown
  ctx.fillStyle = vGrad(ctx, cy - s * 0.2, cy + s, "rgba(120,140,220,0)", "rgba(120,140,220,0.22)");
  ctx.fillRect(cx - s * 2, cy - s, s * 4, s * 2.2);
  glow(ctx, cx - s * 0.3, cy - s * 0.6, s, "rgba(255,255,255,0.3)");
  ctx.restore();
}

function clouds(ctx: Ctx, w: number, h: number, t: number, fill = "rgba(255,255,255,0.8)", n = 4) {
  for (let i = 0; i < n; i++) {
    const speed = 0.005 + i * 0.0018;
    const cx = ((0.12 + i * 0.26 + t * speed) % 1.4) * w - w * 0.2;
    puff(ctx, cx, h * (0.09 + (i % 3) * 0.085), h * (0.04 + (i % 2) * 0.018), fill);
  }
}

function tree(ctx: Ctx, x: number, baseY: number, s: number, leaf: string, dark: string, sway: number) {
  ctx.save();
  ctx.translate(x, baseY);
  ellipse(ctx, 0, 0, s * 0.38, s * 0.055, "rgba(20,50,35,0.22)");
  ctx.rotate(sway);
  poly(ctx, [[-s * 0.09, 0], [-s * 0.05, -s * 0.6], [s * 0.05, -s * 0.6], [s * 0.09, 0]], "#8a5a3b");
  poly(ctx, [[0, 0], [0, -s * 0.6], [s * 0.05, -s * 0.6], [s * 0.09, 0]], "#6f442c");
  const blob = (dx: number, dy: number, r: number, c: string) =>
    ellipse(ctx, dx * s, -s * 0.55 + dy * s, r * s, r * s, orb(ctx, dx * s, -s * 0.55 + dy * s, r * s, c));
  blob(0, -0.18, 0.34, dark);
  blob(-0.26, -0.02, 0.26, leaf);
  blob(0.26, -0.04, 0.27, leaf);
  blob(0.02, -0.34, 0.26, leaf);
  ctx.restore();
}

function flower(ctx: Ctx, x: number, y: number, s: number, color: string, sway: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway);
  ctx.strokeStyle = "#2f8f55";
  ctx.lineWidth = s * 0.14;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(s * 0.15, -s * 0.55, 0, -s * 1.1);
  ctx.stroke();
  ellipse(ctx, s * 0.28, -s * 0.45, s * 0.3, s * 0.12, "#4cbb7d", -0.6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU;
    const px = Math.cos(a) * s * 0.38;
    const py = -s * 1.1 + Math.sin(a) * s * 0.38;
    ellipse(ctx, px, py, s * 0.34, s * 0.24, orb(ctx, px, py, s * 0.34, color), a);
  }
  ellipse(ctx, 0, -s * 1.1, s * 0.24, s * 0.24, orb(ctx, 0, -s * 1.1, s * 0.24, "#ffc83d"));
  ctx.restore();
}

function butterflies(ctx: Ctx, w: number, h: number, t: number, n = 4) {
  const colors = ["#ff8fab", "#ffd166", "#7aa2ff", "#4dd4ac"];
  for (let i = 0; i < n; i++) {
    const x = ((0.1 + i * 0.24 + t * (0.02 + i * 0.005)) % 1.2) * w - w * 0.1;
    const y = h * (0.3 + 0.12 * Math.sin(t * 1.4 + i * 2)) + h * (i % 2) * 0.12;
    const flap = 0.3 + 0.7 * Math.abs(Math.sin(t * 7 + i));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(t + i) * 0.25);
    for (const side of [-1, 1]) {
      const c = colors[i % 4]!;
      ellipse(ctx, side * h * 0.013 * flap, -h * 0.005, h * 0.015 * flap, h * 0.015, orb(ctx, side * h * 0.01, -h * 0.005, h * 0.016, c), side * 0.5);
      ellipse(ctx, side * h * 0.009 * flap, h * 0.01, h * 0.009 * flap, h * 0.009, shade(c, -0.12), -side * 0.4);
    }
    ellipse(ctx, 0, 0, h * 0.0028, h * 0.015, "#3a2a55");
    ctx.restore();
  }
}

function bubbles(ctx: Ctx, w: number, h: number, t: number, n = 18) {
  for (let i = 0; i < n; i++) {
    const drift = ((t * (0.03 + (i % 4) * 0.01) + i * 0.11) % 1.2) - 0.1;
    const r = h * (0.007 + (i % 3) * 0.006);
    const x = (((i * 83) % 100) / 100) * w + Math.sin(t + i) * w * 0.012;
    const y = (1 - drift) * h;
    ellipse(ctx, x, y, r, r, "rgba(210,245,255,0.14)");
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = r * 0.16;
    ctx.stroke();
    ellipse(ctx, x - r * 0.38, y - r * 0.38, r * 0.24, r * 0.15, "rgba(255,255,255,0.95)", -0.7);
  }
}

function fish(ctx: Ctx, w: number, h: number, t: number, n = 5) {
  const colors = ["#ff9f1c", "#ffd166", "#ff6fb5", "#4dd4ac", "#b9a6ff"];
  for (let i = 0; i < n; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const p = (t * (0.03 + i * 0.008) + i * 0.19) % 1.2;
    const x = dir > 0 ? p * w * 1.1 - w * 0.08 : w * 1.08 - p * w * 1.1;
    const y = h * (0.2 + ((i * 0.17) % 0.6)) + Math.sin(t * 2 + i) * h * 0.02;
    const s = h * (0.026 + (i % 3) * 0.008);
    const c = colors[i % colors.length]!;
    const wag = Math.sin(t * 6 + i) * s * 0.16;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    poly(ctx, [[-s * 0.8, 0], [-s * 1.7, -s * 0.55 + wag], [-s * 1.45, wag], [-s * 1.7, s * 0.55 + wag]], shade(c, -0.15));
    poly(ctx, [[-s * 0.35, -s * 0.45], [s * 0.05, -s * 0.95], [s * 0.35, -s * 0.45]], shade(c, -0.15));
    ellipse(ctx, 0, 0, s, s * 0.62, orb(ctx, 0, 0, s, c));
    ellipse(ctx, -s * 0.15, 0, s * 0.1, s * 0.48, "rgba(255,255,255,0.45)");
    ellipse(ctx, s * 0.5, -s * 0.1, s * 0.19, s * 0.19, "#ffffff");
    ellipse(ctx, s * 0.54, -s * 0.1, s * 0.11, s * 0.11, "#2b1f4a");
    ellipse(ctx, s * 0.58, -s * 0.15, s * 0.04, s * 0.04, "#ffffff");
    ctx.restore();
  }
}

function seaweed(ctx: Ctx, w: number, h: number, t: number) {
  ctx.lineCap = "round";
  for (let i = 0; i < 14; i++) {
    const x = w * (0.02 + i * 0.074);
    const hh = h * (0.09 + rand(i) * 0.15);
    ctx.strokeStyle = i % 2 ? "#2f9e6e" : "#43c795";
    ctx.lineWidth = h * (i % 2 ? 0.009 : 0.014);
    ctx.beginPath();
    ctx.moveTo(x, h);
    for (let k = 1; k <= 10; k++) {
      const p = k / 10;
      ctx.lineTo(x + Math.sin(t * 1.4 + i + p * 3) * w * 0.014 * p, h - hh * p);
    }
    ctx.stroke();
  }
}

function coral(ctx: Ctx, w: number, h: number) {
  const colors = ["#ff8fab", "#ffd166", "#c48bff"];
  for (let i = 0; i < 6; i++) {
    const x = w * (0.1 + i * 0.16);
    const c = colors[i % 3]!;
    for (let k = -2; k <= 2; k++) {
      const cx = x + k * w * 0.012;
      const ry = h * (0.06 - Math.abs(k) * 0.012 + (i % 2) * 0.015);
      ellipse(ctx, cx, h * 0.975, w * 0.008, ry, vGrad(ctx, h * 0.975 - ry, h, shade(c, 0.35), shade(c, -0.2)), k * 0.3);
    }
  }
}

function hills(ctx: Ctx, w: number, h: number, y: number, color: string, count = 3) {
  const layer = (ly: number, c: string, offset: number) => {
    ctx.fillStyle = vGrad(ctx, h * (ly - 0.07), h, shade(c, 0.18), shade(c, -0.18));
    ctx.beginPath();
    ctx.moveTo(-w * 0.2, h);
    ctx.lineTo(-w * 0.2, h * ly);
    for (let i = 0; i <= count + 1; i++) {
      const cx = (i / count) * w + offset;
      ctx.quadraticCurveTo(cx - w / (count * 2), h * (ly - 0.09), cx, h * ly);
    }
    ctx.lineTo(w * 1.4, h);
    ctx.closePath();
    ctx.fill();
  };
  // hazy far ridge gives depth
  ctx.save();
  ctx.globalAlpha *= 0.5;
  layer(y - 0.05, color, -w / (count * 2));
  ctx.restore();
  layer(y, color, 0);
}

function snowfall(ctx: Ctx, w: number, h: number, t: number, n = 110) {
  for (let i = 0; i < n; i++) {
    const depth = rand(i + 7);
    const x = rand(i) * w + Math.sin(t * 0.8 + i) * w * 0.02;
    const y = ((t * (0.035 + depth * 0.06) + rand(i + 3)) % 1.1) * h - h * 0.05;
    const r = h * (0.0018 + depth * 0.0045);
    ellipse(ctx, x, y, r, r, `rgba(255,255,255,${0.45 + depth * 0.5})`);
  }
}

function mountains(ctx: Ctx, w: number, h: number, y: number, color: string, snowCap = false) {
  const peaks = 4;
  const base = h * y + h * 0.2;
  const half = w * 0.17;
  // distant range
  ctx.save();
  ctx.globalAlpha *= 0.45;
  for (let i = 0; i < peaks; i++) {
    const x = ((i + 0.5) / peaks) * w;
    poly(ctx, [[x - half, base], [x, h * (y - 0.13 + (i % 2) * 0.04)], [x + half, base]], color);
  }
  ctx.restore();
  // near range with a shaded face
  for (let i = 0; i <= peaks; i++) {
    const x = (i / peaks) * w;
    const py = h * (y - 0.1 - (i % 2) * 0.05);
    poly(ctx, [[x - half, base], [x, py], [x + half, base]], vGrad(ctx, py, base, shade(color, 0.12), color));
    poly(ctx, [[x, py], [x + half, base], [x + half * 0.2, base]], "rgba(30,30,80,0.14)");
    if (snowCap) {
      const ch = h * 0.07;
      const cw = half * (ch / (base - py)); // follows the slope exactly
      poly(ctx, [[x, py], [x + cw, py + ch], [x + cw * 0.4, py + ch * 0.75], [x, py + ch * 1.1], [x - cw * 0.45, py + ch * 0.72], [x - cw, py + ch]], "#ffffff");
    }
  }
}

function rainbowArc(ctx: Ctx, w: number, h: number, alpha = 0.75) {
  const colors = ["#ff5c7a", "#ff9f1c", "#ffd166", "#4dd4ac", "#4dabff", "#9b6bd6"];
  const stroke = (r: number, c: string, width: number, a: number) => {
    ctx.globalAlpha = a;
    ctx.strokeStyle = c;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.92, r, Math.PI, TAU);
    ctx.stroke();
  };
  ctx.save();
  stroke(h * 0.445, "#ffffff", h * 0.22, alpha * 0.25); // halo
  colors.forEach((c, i) => stroke(h * (0.52 - i * 0.03), c, h * 0.031, alpha));
  stroke(h * 0.53, "#ffffff", h * 0.004, alpha); // glossy rim
  ctx.restore();
}

function planet(ctx: Ctx, x: number, y: number, r: number, c1: string, c2: string, ring = false) {
  const halfRing = (from: number, to: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.4);
    [[1.7, 0.14, "rgba(255,220,150,0.85)"], [1.95, 0.05, "rgba(255,240,200,0.5)"]].forEach(([k, lw, c]) => {
      ctx.strokeStyle = c as string;
      ctx.lineWidth = r * (lw as number);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * (k as number), r * (k as number) * 0.29, 0, from, to);
      ctx.stroke();
    });
    ctx.restore();
  };
  glow(ctx, x, y, r * 1.8, "rgba(180,160,255,0.3)");
  if (ring) halfRing(Math.PI, TAU); // back of the ring sits behind the planet
  const g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.05, x, y, r);
  g.addColorStop(0, c1);
  g.addColorStop(0.75, c2);
  g.addColorStop(1, "#3b2255");
  ellipse(ctx, x, y, r, r, g);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.clip();
  for (let i = -1; i <= 1; i++) ellipse(ctx, x, y + i * r * 0.42, r * 1.2, r * 0.09, "rgba(255,255,255,0.14)", -0.25);
  ctx.restore();
  if (ring) halfRing(0, Math.PI);
}

function moon(ctx: Ctx, x: number, y: number, r: number) {
  glow(ctx, x, y, r * 3.5, "rgba(255,247,214,0.35)");
  ellipse(ctx, x, y, r, r, orb(ctx, x, y, r, "#fbefc4"));
  ([[0.3, -0.2, 0.2], [-0.3, 0.25, 0.16], [0.05, 0.45, 0.11], [-0.35, -0.35, 0.08]] as const).forEach(([dx, dy, rr]) => {
    ellipse(ctx, x + dx * r, y + dy * r, rr * r, rr * r, "rgba(214,196,150,0.55)");
  });
}

function bunting(ctx: Ctx, w: number, h: number, t: number) {
  const colors = ["#ff5c7a", "#ffd166", "#4dd4ac", "#7aa2ff", "#ff9f1c"];
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = h * 0.004;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.06);
  ctx.quadraticCurveTo(w * 0.5, h * 0.18, w, h * 0.06);
  ctx.stroke();
  for (let i = 0; i <= 14; i++) {
    const p = i / 14;
    const x = p * w;
    const y = h * 0.06 + 4 * p * (1 - p) * h * 0.06; // same curve as the string
    const tip = y + h * 0.048 + Math.sin(t * 2 + i) * h * 0.004;
    const c = colors[i % colors.length]!;
    poly(ctx, [[x - w * 0.014, y], [x + w * 0.014, y], [x, tip]], vGrad(ctx, y, tip, shade(c, 0.25), shade(c, -0.1)));
  }
}

function balloons(ctx: Ctx, w: number, h: number, t: number, n = 5) {
  const colors = ["#ff5c7a", "#ffd166", "#4dd4ac", "#7aa2ff", "#c48bff"];
  for (let i = 0; i < n; i++) {
    const x = w * (0.08 + i * 0.2) + Math.sin(t * 0.8 + i) * w * 0.01;
    const y = h * (0.32 + (i % 3) * 0.07) + Math.sin(t * 1.1 + i) * h * 0.012;
    const r = h * 0.04;
    const c = colors[i % colors.length]!;
    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = h * 0.002;
    ctx.beginPath();
    ctx.moveTo(x, y + r);
    ctx.bezierCurveTo(x + w * 0.012, y + r + h * 0.04, x - w * 0.012, y + r + h * 0.08, x, y + r + h * 0.12);
    ctx.stroke();
    poly(ctx, [[x, y + r * 0.9], [x - r * 0.14, y + r * 1.16], [x + r * 0.14, y + r * 1.16]], shade(c, -0.2));
    ellipse(ctx, x, y, r * 0.82, r, orb(ctx, x, y, r, c));
    ellipse(ctx, x - r * 0.32, y - r * 0.42, r * 0.13, r * 0.26, "rgba(255,255,255,0.75)", 0.5);
  }
}

function floatingIsland(ctx: Ctx, x: number, y: number, s: number) {
  ctx.fillStyle = vGrad(ctx, y, y + s, "#b98a66", "#6f4a3a");
  ctx.beginPath();
  ctx.moveTo(x - s * 0.95, y + s * 0.06);
  ctx.quadraticCurveTo(x - s * 0.5, y + s * 0.5, x - s * 0.2, y + s * 0.6);
  ctx.lineTo(x, y + s * 1.05);
  ctx.lineTo(x + s * 0.25, y + s * 0.55);
  ctx.quadraticCurveTo(x + s * 0.65, y + s * 0.45, x + s * 0.95, y + s * 0.06);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, x, y + s * 0.07, s, s * 0.34, "#4cae6a");
  ellipse(ctx, x, y, s, s * 0.32, vGrad(ctx, y - s * 0.32, y + s * 0.32, "#c2f7b4", "#67d184"));
}

/* -------------------------------- scenes -------------------------------- */

const light = (tint: string, tintAlpha: number, rim: string, rimAlpha: number): SceneLight => ({
  tint,
  tintAlpha,
  rim,
  rimAlpha,
});

/** Slanting light shafts for forests and water. */
function rays(ctx: Ctx, w: number, h: number, t: number, n: number, strength: number) {
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.3) / n);
    const a = strength * (0.75 + 0.25 * Math.sin(t * 0.8 + i * 2));
    const spread = w * (0.03 + rand(i) * 0.05);
    poly(ctx, [[x, 0], [x + spread, 0], [x + w * 0.16 + spread * 2, h * 0.95], [x + w * 0.1, h * 0.95]],
      vGrad(ctx, 0, h * 0.95, `rgba(255,255,240,${a})`, "rgba(255,255,240,0)"));
  }
}

export const SCENES: Scene[] = [
  {
    id: "forest",
    name: "Enchanted Forest",
    emoji: "🌳",
    dark: false,
    light: light("#ffd79a", 0.16, "rgba(255,224,150,0.55)", 0.9),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#7fcdfb"], [0.45, "#c8f0d2"], [0.75, "#ffeec2"]]);
      glow(ctx, w * 0.18, h * 0.1, h * 0.55, "rgba(255,246,200,0.85)");
      clouds(ctx, w, h, t, "rgba(255,255,255,0.65)", 3);
      hills(ctx, w, h, 0.72, "#5fc47f");
      rays(ctx, w, h, t, 4, 0.28);
      ground(ctx, w, h, "#8ce99a", "#2f8555");
      for (let i = 0; i < 6; i++) {
        const sway = Math.sin(t * 0.9 + i) * 0.015;
        tree(ctx, w * (0.06 + i * 0.19), h * (0.8 + (i % 2) * 0.03), h * (0.3 + (i % 3) * 0.05), "#54c07a", "#2f8f55", sway);
      }
      for (let i = 0; i < 9; i++)
        flower(ctx, w * (0.04 + i * 0.11), h * (0.93 + (i % 2) * 0.04), h * 0.022, ["#ff8fab", "#ffd166", "#c48bff"][i % 3]!, Math.sin(t + i) * 0.06);
      butterflies(ctx, w, h, t);
    },
  },
  {
    id: "rainbow",
    name: "Rainbow World",
    emoji: "🌈",
    dark: false,
    light: light("#ffd6f0", 0.14, "rgba(255,255,255,0.6)", 0.85),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#a5d8ff"], [0.5, "#ffe3f4"], [1, "#fff2c9"]]);
      glow(ctx, w * 0.5, h * 0.75, h * 0.7, "rgba(255,240,200,0.7)");
      rainbowArc(ctx, w, h, 0.65);
      clouds(ctx, w, h, t, "rgba(255,255,255,0.92)", 5);
      for (let i = 0; i < 12; i++) {
        const x = w * ((i * 0.083 + 0.04) % 1);
        const y = h * (0.15 + ((i * 0.13) % 0.55)) + Math.sin(t * 1.2 + i) * h * 0.012;
        glow(ctx, x, y, h * 0.035, "rgba(255,255,255,0.7)");
        star(ctx, x, y, h * 0.013, ["#ffc233", "#ff7fa3", "#6b93ff"][i % 3]!);
      }
      hills(ctx, w, h, 0.79, "#7ed99a");
      ground(ctx, w, h, "#b4f5c2", "#3fae73", 0.82);
    },
  },
  {
    id: "space",
    name: "Space",
    emoji: "🚀",
    dark: true,
    light: light("#8fb8ff", 0.2, "rgba(140,190,255,0.6)", 1),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#0b0726"], [0.55, "#241663"], [1, "#4b2a7a"]]);
      // nebula clouds
      glow(ctx, w * 0.8, h * 0.2, h * 0.6, "rgba(160,110,255,0.35)");
      glow(ctx, w * 0.2, h * 0.75, h * 0.6, "rgba(60,170,255,0.25)");
      glow(ctx, w * 0.45, h * 0.45, h * 0.4, "rgba(255,110,190,0.14)");
      twinkles(ctx, w, h, t, 44, 1);
      planet(ctx, w * 0.14, h * 0.24, h * 0.075, "#ffc29a", "#c2502a");
      planet(ctx, w * 0.86, h * 0.62, h * 0.1, "#ffe6ae", "#c98a2f", true);
      moon(ctx, w * 0.72, h * 0.16, h * 0.05);
      // rocket
      const rx = ((t * 0.05) % 1.3) * w - w * 0.15;
      ctx.save();
      ctx.translate(rx, h * 0.42 + Math.sin(t) * h * 0.01);
      const flame = 1 + Math.sin(t * 18) * 0.15;
      glow(ctx, -h * 0.055, 0, h * 0.05, "rgba(255,170,60,0.7)");
      poly(ctx, [[-h * 0.035, -h * 0.01], [-h * 0.035 - h * 0.04 * flame, 0], [-h * 0.035, h * 0.01]], "#ffc233");
      poly(ctx, [[-h * 0.01, -h * 0.012], [-h * 0.042, -h * 0.032], [-h * 0.035, 0], [-h * 0.042, h * 0.032], [-h * 0.01, h * 0.012]], "#ff5c7a");
      ellipse(ctx, 0, 0, h * 0.045, h * 0.02, vGrad(ctx, -h * 0.02, h * 0.02, "#ffffff", "#b9c2e8"));
      ellipse(ctx, h * 0.012, 0, h * 0.009, h * 0.009, "#57c8ff");
      ctx.restore();
    },
  },
  {
    id: "underwater",
    name: "Underwater",
    emoji: "🌊",
    dark: true,
    light: light("#7fd8ff", 0.22, "rgba(120,220,255,0.55)", 1),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#35c0e8"], [0.5, "#1273ad"], [1, "#072f58"]]);
      rays(ctx, w, h, t, 6, 0.24);
      hills(ctx, w, h, 0.86, "#135f8c");
      ground(ctx, w, h, "#f2dfae", "#b8985f", 0.88);
      seaweed(ctx, w, h, t);
      coral(ctx, w, h);
      fish(ctx, w, h, t, 5);
      bubbles(ctx, w, h, t, 20);
    },
  },
  {
    id: "dinosaur",
    name: "Dinosaur Land",
    emoji: "🦖",
    dark: false,
    light: light("#ffc08a", 0.18, "rgba(255,190,120,0.5)", 0.9),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#ffb46b"], [0.5, "#ffd9a0"], [1, "#cfe9a8"]]);
      glow(ctx, w * 0.7, h * 0.16, h * 0.45, "rgba(255,230,170,0.85)");
      clouds(ctx, w, h, t, "rgba(255,240,220,0.6)", 3);
      mountains(ctx, w, h, 0.62, "#8b789b");
      // volcano
      poly(ctx, [[w * 0.12, h * 0.75], [w * 0.245, h * 0.42], [w * 0.275, h * 0.42], [w * 0.4, h * 0.75]], vGrad(ctx, h * 0.42, h * 0.75, "#8a5e58", "#54383f"));
      glow(ctx, w * 0.26, h * 0.42, h * 0.08, "rgba(255,130,60,0.8)");
      poly(ctx, [[w * 0.245, h * 0.42], [w * 0.275, h * 0.42], [w * 0.283, h * 0.48], [w * 0.27, h * 0.47], [w * 0.265, h * 0.57], [w * 0.255, h * 0.48], [w * 0.237, h * 0.47]], "#ff7043");
      for (let i = 0; i < 3; i++)
        puff(ctx, w * 0.26 + Math.sin(t + i) * w * 0.01, h * (0.35 - i * 0.065), h * (0.024 + i * 0.007), "rgba(225,210,205,0.65)");
      ground(ctx, w, h, "#a3d177", "#3f7a3d");
      for (let i = 0; i < 4; i++)
        tree(ctx, w * (0.1 + i * 0.27), h * (0.82 + (i % 2) * 0.03), h * 0.26, "#3f9f5f", "#2b7a45", Math.sin(t * 0.7 + i) * 0.012);
      for (let i = 0; i < 5; i++) {
        const x = w * (0.08 + i * 0.22);
        const y = h * (0.92 + (i % 2) * 0.04);
        ellipse(ctx, x, y, w * 0.022, h * 0.018, orb(ctx, x, y, w * 0.022, "#9a9187"));
      }
    },
  },
  {
    id: "castle",
    name: "Fairy-Tale Castle",
    emoji: "🏰",
    dark: false,
    light: light("#ffd8f2", 0.15, "rgba(255,210,245,0.6)", 0.9),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#9d86f5"], [0.5, "#ffc9e6"], [1, "#ffe8c2"]]);
      twinkles(ctx, w, h, t, 14, 0.45);
      glow(ctx, w * 0.5, h * 0.55, h * 0.5, "rgba(255,240,210,0.75)");
      clouds(ctx, w, h, t, "rgba(255,255,255,0.75)", 4);
      hills(ctx, w, h, 0.73, "#9fc9a8");
      const cx = w * 0.5;
      const baseY = h * 0.76;
      // curtain wall with battlements
      ctx.fillStyle = vGrad(ctx, baseY - h * 0.16, baseY, "#f4eeff", "#cbb9ee");
      ctx.fillRect(cx - w * 0.17, baseY - h * 0.14, w * 0.34, h * 0.14);
      for (let i = 0; i < 12; i++) ctx.fillRect(cx - w * 0.17 + i * w * 0.0296, baseY - h * 0.162, w * 0.015, h * 0.023);
      ([[-0.18, 0.24], [0, 0.32], [0.18, 0.24]] as const).forEach(([dx, hh], i) => {
        const tw = w * 0.06;
        const x = cx + dx * w;
        const top = baseY - h * hh;
        const g = ctx.createLinearGradient(x - tw / 2, 0, x + tw / 2, 0);
        g.addColorStop(0, "#fbf8ff");
        g.addColorStop(1, "#c6b2ea");
        ctx.fillStyle = g;
        ctx.fillRect(x - tw / 2, top, tw, h * hh);
        poly(ctx, [[x - tw * 0.75, top], [x, top - h * 0.12], [x + tw * 0.75, top]], vGrad(ctx, top - h * 0.12, top, "#d9a8ff", "#8e55d8"));
        // flag
        const fy = top - h * 0.165;
        const wave = Math.sin(t * 3 + i) * h * 0.006;
        ctx.fillStyle = "#8a6bb8";
        ctx.fillRect(x - h * 0.002, fy, h * 0.004, h * 0.047);
        poly(ctx, [[x, fy], [x + w * 0.028, fy + h * 0.012 + wave], [x, fy + h * 0.024]], "#ff5c7a");
        // lit window
        const wy = top + h * hh * 0.35;
        glow(ctx, x, wy, h * 0.045, "rgba(255,214,120,0.7)");
        ellipse(ctx, x, wy, tw * 0.14, tw * 0.14, "#ffd166");
        ctx.fillRect(x - tw * 0.14, wy, tw * 0.28, h * 0.035);
      });
      ctx.fillStyle = "#8a5a3b";
      ctx.beginPath();
      ctx.moveTo(cx - w * 0.035, baseY);
      ctx.lineTo(cx - w * 0.035, baseY - h * 0.06);
      ctx.quadraticCurveTo(cx, baseY - h * 0.12, cx + w * 0.035, baseY - h * 0.06);
      ctx.lineTo(cx + w * 0.035, baseY);
      ctx.closePath();
      ctx.fill();
      ground(ctx, w, h, "#a6f0b8", "#3c9c69", 0.76);
      poly(ctx, [[cx - w * 0.035, baseY], [cx + w * 0.035, baseY], [cx + w * 0.14, h], [cx - w * 0.14, h]], vGrad(ctx, baseY, h, "#fbe6c4", "#e3bd8c"));
      for (let i = 0; i < 8; i++)
        flower(ctx, w * (0.05 + i * 0.13), h * (0.93 + (i % 2) * 0.04), h * 0.02, ["#ff8fab", "#ffd166"][i % 2]!, Math.sin(t + i) * 0.05);
    },
  },
  {
    id: "garden",
    name: "Flower Garden",
    emoji: "🌻",
    dark: false,
    light: light("#ffe6a8", 0.16, "rgba(255,235,170,0.6)", 0.9),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#8ed4ff"], [0.55, "#dff7d8"], [1, "#fff3c4"]]);
      glow(ctx, w * 0.85, h * 0.12, h * 0.46, "rgba(255,246,190,0.9)");
      clouds(ctx, w, h, t, "rgba(255,255,255,0.75)", 3);
      hills(ctx, w, h, 0.7, "#79cf8b");
      ground(ctx, w, h, "#a8f5ac", "#2f9160", 0.72);
      for (let i = 0; i < 4; i++)
        tree(ctx, w * (0.09 + i * 0.29), h * 0.78, h * 0.22, "#63cd85", "#3d9c60", Math.sin(t * 0.8 + i) * 0.014);
      for (let row = 0; row < 3; row++)
        for (let i = 0; i < 11; i++)
          flower(
            ctx,
            w * (0.03 + i * 0.095) + row * w * 0.03,
            h * (0.84 + row * 0.07),
            h * (0.018 + row * 0.007),
            ["#ff8fab", "#ffd166", "#c48bff", "#ff9f1c"][(i + row) % 4]!,
            Math.sin(t * 1.3 + i + row) * 0.07,
          );
      butterflies(ctx, w, h, t, 5);
    },
  },
  {
    id: "clouds",
    name: "Cloud Kingdom",
    emoji: "☁️",
    dark: false,
    light: light("#dbeaff", 0.12, "rgba(255,255,255,0.65)", 0.9),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#5fb4ff"], [0.6, "#c9e9ff"], [1, "#ffe9f2"]]);
      glow(ctx, w * 0.5, h * 0.95, h * 0.75, "rgba(255,226,200,0.8)");
      rainbowArc(ctx, w, h, 0.18);
      clouds(ctx, w, h, t, "rgba(255,255,255,0.95)", 6);
      const bob = Math.sin(t) * h * 0.008;
      floatingIsland(ctx, w * 0.18, h * 0.66 + bob, h * 0.09);
      floatingIsland(ctx, w * 0.82, h * 0.56 + Math.sin(t + 1.6) * h * 0.008, h * 0.07);
      tree(ctx, w * 0.18, h * 0.66 + bob, h * 0.14, "#63cd85", "#3d9c60", Math.sin(t) * 0.02);
      for (let i = 0; i < 9; i++)
        puff(ctx, ((i * 0.16 + t * 0.004) % 1.4) * w - w * 0.2, h * (0.88 + (i % 2) * 0.07), h * 0.08, "#ffffff");
    },
  },
  {
    id: "classroom",
    name: "Cute Classroom",
    emoji: "🏫",
    dark: false,
    light: light("#fff0cf", 0.12, "rgba(255,240,200,0.55)", 0.85),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#ffedd0"], [0.7, "#ffdcae"], [1, "#f6c78d"]]);
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      for (let i = 0; i < 10; i++) ctx.fillRect(w * (i * 0.1), 0, w * 0.05, h * 0.8);
      // blackboard with soft shadow
      ctx.fillStyle = "rgba(120,70,30,0.18)";
      ctx.fillRect(w * 0.068, h * 0.115, w * 0.34, h * 0.34);
      ctx.fillStyle = vGrad(ctx, h * 0.1, h * 0.44, "#b37a50", "#7a4c31");
      ctx.fillRect(w * 0.06, h * 0.1, w * 0.34, h * 0.34);
      ctx.fillStyle = vGrad(ctx, h * 0.115, h * 0.425, "#3b8262", "#255740");
      ctx.fillRect(w * 0.075, h * 0.115, w * 0.31, h * 0.31);
      ctx.strokeStyle = "rgba(255,255,255,0.8)";
      ctx.lineWidth = h * 0.006;
      ctx.beginPath();
      ctx.moveTo(w * 0.11, h * 0.35);
      ctx.lineTo(w * 0.2, h * 0.22);
      ctx.lineTo(w * 0.28, h * 0.35);
      ctx.closePath();
      ctx.stroke();
      star(ctx, w * 0.33, h * 0.19, h * 0.025, "rgba(255,230,140,0.9)");
      // shelf with books
      ctx.fillStyle = "rgba(120,70,30,0.18)";
      ctx.fillRect(w * 0.625, h * 0.32, w * 0.3, h * 0.015);
      ctx.fillStyle = "#c98a5a";
      ctx.fillRect(w * 0.62, h * 0.3, w * 0.3, h * 0.022);
      const bookColors = ["#ff5c7a", "#ffd166", "#4dd4ac", "#7aa2ff", "#c48bff"];
      for (let i = 0; i < 9; i++) {
        const c = bookColors[i % 5]!;
        const bh = h * (0.08 + (i % 3) * 0.02);
        const x = w * (0.635 + i * 0.03);
        ctx.fillStyle = vGrad(ctx, h * 0.3 - bh, h * 0.3, shade(c, 0.2), shade(c, -0.15));
        ctx.fillRect(x, h * 0.3 - bh, w * 0.022, bh);
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.fillRect(x, h * 0.3 - bh * 0.78, w * 0.022, h * 0.008);
      }
      ["A", "B", "C"].forEach((c, i) => {
        ctx.save();
        ctx.translate(w * (0.46 + i * 0.055), h * (0.14 + Math.sin(t + i) * 0.006));
        ctx.rotate((i - 1) * 0.12);
        ctx.fillStyle = "rgba(120,70,30,0.2)";
        ctx.fillRect(-w * 0.018, -h * 0.028, w * 0.044, h * 0.07);
        ctx.fillStyle = ["#ff7fa0", "#ffc233", "#6b93ff"][i]!;
        ctx.fillRect(-w * 0.022, -h * 0.035, w * 0.044, h * 0.07);
        ctx.fillStyle = "#ffffff";
        ctx.font = `800 ${h * 0.045}px 'Baloo 2', system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(c, 0, h * 0.004);
        ctx.restore();
      });
      // wooden floor
      ctx.fillStyle = vGrad(ctx, h * 0.8, h, "#e8b98a", "#b87f50");
      ctx.fillRect(0, h * 0.8, w, h * 0.2);
      ctx.strokeStyle = "rgba(110,65,30,0.25)";
      ctx.lineWidth = h * 0.003;
      ctx.beginPath();
      for (let i = -4; i <= 14; i++) {
        ctx.moveTo(w * (0.5 + (i - 5) * 0.075), h * 0.8);
        ctx.lineTo(w * (0.5 + (i - 5) * 0.14), h);
      }
      ctx.stroke();
      ctx.fillStyle = "#fff3df";
      ctx.fillRect(0, h * 0.785, w, h * 0.018);
    },
  },
  {
    id: "lab",
    name: "Science Lab",
    emoji: "🔬",
    dark: false,
    light: light("#d6f2ff", 0.13, "rgba(190,240,255,0.55)", 0.9),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#e8f7ff"], [0.7, "#bfe6f7"], [1, "#a5d8ef"]]);
      // tiled wall
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = h * 0.003;
      ctx.beginPath();
      for (let x = 0; x <= w; x += h * 0.13) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h * 0.78);
      }
      for (let y = h * 0.13; y < h * 0.78; y += h * 0.13) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
      // atom
      ctx.save();
      ctx.translate(w * 0.2, h * 0.22);
      glow(ctx, 0, 0, h * 0.14, "rgba(122,162,255,0.35)");
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate((i / 3) * Math.PI + t * 0.3);
        ctx.strokeStyle = "#6b93ff";
        ctx.lineWidth = h * 0.005;
        ctx.beginPath();
        ctx.ellipse(0, 0, h * 0.09, h * 0.032, 0, 0, TAU);
        ctx.stroke();
        const a = t * 2 + i * 2;
        ellipse(ctx, Math.cos(a) * h * 0.09, Math.sin(a) * h * 0.032, h * 0.009, h * 0.009, "#ffb020");
        ctx.restore();
      }
      ellipse(ctx, 0, 0, h * 0.022, h * 0.022, orb(ctx, 0, 0, h * 0.022, "#ff5c7a"));
      ctx.restore();
      const bench = h * 0.78;
      const beaker = (x: number, liquid: string, sc: number) => {
        const bw = w * 0.05;
        const bh = h * 0.14 * sc;
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.fillRect(x, bench - bh, bw, bh);
        ctx.fillStyle = vGrad(ctx, bench - bh * 0.55, bench, shade(liquid, 0.25), liquid);
        ctx.fillRect(x, bench - bh * 0.55, bw, bh * 0.55);
        ellipse(ctx, x + bw / 2, bench - bh * 0.55, bw / 2, h * 0.006, shade(liquid, 0.45));
        for (let i = 0; i < 3; i++) {
          const rise = (t * 0.3 + i * 0.3) % 1;
          ellipse(ctx, x + bw * (0.25 + i * 0.25), bench - bh * 0.55 - rise * h * 0.06, h * 0.006, h * 0.006, `rgba(255,255,255,${1 - rise})`);
        }
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = h * 0.004;
        ctx.strokeRect(x, bench - bh, bw, bh);
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fillRect(x + bw * 0.12, bench - bh * 0.92, bw * 0.08, bh * 0.82);
      };
      beaker(w * 0.62, "#4dd4ac", 1);
      beaker(w * 0.7, "#ff8fab", 0.8);
      beaker(w * 0.78, "#ffd166", 1.15);
      ctx.fillStyle = vGrad(ctx, bench, h, "#dbe4f0", "#9fadc2");
      ctx.fillRect(0, bench, w, h - bench);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, bench, w, h * 0.012);
    },
  },
  {
    id: "winter",
    name: "Winter Wonderland",
    emoji: "🧊",
    dark: false,
    light: light("#d8ecff", 0.16, "rgba(210,235,255,0.6)", 0.9),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#74b3e8"], [0.55, "#cfe8fb"], [1, "#f2f9ff"]]);
      glow(ctx, w * 0.75, h * 0.14, h * 0.45, "rgba(255,244,230,0.85)");
      clouds(ctx, w, h, t, "rgba(255,255,255,0.7)", 3);
      mountains(ctx, w, h, 0.66, "#a9c8e4", true);
      ground(ctx, w, h, "#ffffff", "#c6dcef");
      for (let i = 0; i < 5; i++) {
        const x = w * (0.08 + i * 0.22);
        const s = h * (0.24 + (i % 2) * 0.05);
        const base = h * 0.84;
        ellipse(ctx, x, base, s * 0.24, s * 0.035, "rgba(70,110,160,0.22)");
        ctx.fillStyle = "#8a5a3b";
        ctx.fillRect(x - s * 0.03, base - s * 0.18, s * 0.06, s * 0.18);
        for (let k = 0; k < 3; k++) {
          const by = base - s * (0.14 + k * 0.17);
          const hw = s * (0.23 - k * 0.048);
          const tip = by - s * 0.27;
          poly(ctx, [[x - hw, by], [x, tip], [x + hw, by]], vGrad(ctx, tip, by, "#4fbb7d", "#24704a"));
          poly(ctx, [[x, tip], [x + hw * 0.42, tip + s * 0.11], [x + hw * 0.12, tip + s * 0.09], [x - hw * 0.1, tip + s * 0.13], [x - hw * 0.42, tip + s * 0.11]], "#ffffff");
        }
      }
      snowfall(ctx, w, h, t);
    },
  },
  {
    id: "island",
    name: "Tropical Island",
    emoji: "🏝️",
    dark: false,
    light: light("#ffe0a8", 0.16, "rgba(255,225,160,0.6)", 0.9),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#47b8ff"], [0.5, "#a9e6ff"], [1, "#ffe6b3"]]);
      glow(ctx, w * 0.8, h * 0.14, h * 0.45, "rgba(255,246,190,0.95)");
      clouds(ctx, w, h, t, "rgba(255,255,255,0.8)", 3);
      ctx.fillStyle = vGrad(ctx, h * 0.6, h * 0.82, "#1b86c9", "#55d8d0");
      ctx.fillRect(0, h * 0.6, w, h * 0.22);
      for (let i = 0; i < 40; i++) {
        const a = Math.max(0, Math.sin(t * 2.5 + i * 1.7));
        ellipse(ctx, w * (0.8 + (rand(i) - 0.5) * 0.3), h * (0.61 + rand(i + 60) * 0.16), h * 0.012, h * 0.0018, `rgba(255,255,255,${a * 0.8})`);
      }
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = h * 0.004;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        const y = h * (0.63 + i * 0.032);
        for (let x = 0; x <= w + w / 48; x += w / 48)
          ctx.lineTo(x, y + Math.sin(x / (w / 24) + t * 1.4 + i) * h * 0.004);
        ctx.stroke();
      }
      ground(ctx, w, h, "#ffefc4", "#dfb878");
      for (let i = 0; i < 3; i++) {
        const x = w * (0.1 + i * 0.36);
        const s = h * (0.3 + (i % 2) * 0.06);
        ellipse(ctx, x, h * 0.83, s * 0.22, s * 0.035, "rgba(120,80,30,0.2)");
        ctx.save();
        ctx.translate(x, h * 0.83);
        ctx.rotate(Math.sin(t * 0.8 + i) * 0.02 - 0.06);
        ctx.strokeStyle = "#a0714a";
        ctx.lineWidth = s * 0.07;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(s * 0.1, -s * 0.5, 0, -s);
        ctx.stroke();
        for (let k = 0; k < 7; k++) {
          const a = (k / 7) * TAU;
          const ex = Math.cos(a) * s * 0.46;
          const ey = -s + Math.sin(a) * s * 0.16 + s * 0.06;
          ctx.fillStyle = k % 2 ? "#3fb872" : "#2f8f55";
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(ex * 0.5, ey - s * 0.3, ex, ey);
          ctx.quadraticCurveTo(ex * 0.45, ey - s * 0.12, 0, -s);
          ctx.fill();
        }
        for (const dx of [-0.04, 0.04]) ellipse(ctx, dx * s, -s * 0.95, s * 0.04, s * 0.045, orb(ctx, dx * s, -s * 0.95, s * 0.045, "#8a5a3b"));
        ctx.restore();
      }
    },
  },
  {
    id: "volcano",
    name: "Volcano Adventure",
    emoji: "🌋",
    dark: true,
    light: light("#ffb27a", 0.2, "rgba(255,150,90,0.55)", 1),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#3b1c4c"], [0.5, "#b83f55"], [1, "#ffa24a"]]);
      twinkles(ctx, w, h, t, 10, 0.3);
      glow(ctx, w * 0.5, h * 0.35, h * 0.55, "rgba(255,150,60,0.55)");
      mountains(ctx, w, h, 0.6, "#4b2f4a");
      poly(ctx, [[w * 0.3, h * 0.8], [w * 0.46, h * 0.31], [w * 0.54, h * 0.31], [w * 0.7, h * 0.8]], vGrad(ctx, h * 0.3, h * 0.8, "#5a344a", "#2a1b2c"));
      glow(ctx, w * 0.5, h * 0.31, h * 0.13, `rgba(255,190,80,${0.75 + Math.sin(t * 3) * 0.15})`);
      poly(ctx, [[w * 0.46, h * 0.31], [w * 0.54, h * 0.31], [w * 0.535, h * 0.4], [w * 0.52, h * 0.38], [w * 0.55, h * 0.68], [w * 0.52, h * 0.66], [w * 0.5, h * 0.46], [w * 0.48, h * 0.56], [w * 0.465, h * 0.4]], vGrad(ctx, h * 0.31, h * 0.68, "#ffd166", "#ff4d3d"));
      for (let i = 0; i < 4; i++)
        puff(ctx, w * 0.5 + Math.sin(t * 0.5 + i) * w * 0.03, h * (0.23 - i * 0.055), h * (0.032 + i * 0.008), "rgba(130,100,120,0.55)");
      for (let i = 0; i < 24; i++) {
        const p = (t * 0.45 + rand(i)) % 1;
        const x = w * 0.5 + (rand(i + 30) - 0.5) * w * 0.26 * p;
        const y = h * (0.31 - Math.sin(p * Math.PI) * (0.1 + rand(i + 9) * 0.12) + p * p * 0.1);
        glow(ctx, x, y, h * 0.014, `rgba(255,${150 + (i % 6) * 15},70,${1 - p})`);
      }
      ground(ctx, w, h, "#5c4a52", "#2a1e27");
      for (let i = 0; i < 6; i++) {
        const x = w * (0.06 + i * 0.18);
        const y = h * (0.9 + (i % 2) * 0.05);
        ellipse(ctx, x, y, w * 0.025, h * 0.02, orb(ctx, x, y, w * 0.025, "#55414c"));
      }
    },
  },
  {
    id: "night",
    name: "Night Sky",
    emoji: "🌙",
    dark: true,
    light: light("#9fb8ff", 0.2, "rgba(180,200,255,0.5)", 1),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#080e33"], [0.55, "#1e2b6b"], [1, "#5a58a8"]]);
      glow(ctx, w * 0.3, h * 0.35, h * 0.55, "rgba(120,100,220,0.22)");
      twinkles(ctx, w, h, t, 34, 0.75);
      // shooting star every few seconds
      const p = (t % 6) / 1.2;
      if (p < 1) {
        const x = w * (0.15 + p * 0.3);
        const y = h * (0.08 + p * 0.16);
        const g = ctx.createLinearGradient(x - w * 0.07, y - h * 0.04, x, y);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(1, `rgba(255,255,255,${Math.sin(p * Math.PI)})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = h * 0.004;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x - w * 0.07, y - h * 0.04);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      moon(ctx, w * 0.8, h * 0.18, h * 0.075);
      for (let i = 0; i < 4; i++) {
        const cx = ((0.1 + i * 0.35 + t * 0.004) % 1.4) * w - w * 0.2;
        puff(ctx, cx, h * (0.28 + (i % 2) * 0.1), h * 0.045, "rgba(180,190,255,0.22)");
      }
      hills(ctx, w, h, 0.78, "#242d60");
      ground(ctx, w, h, "#2b3566", "#10162f", 0.85);
      // fireflies
      for (let i = 0; i < 16; i++) {
        const x = rand(i) * w + Math.sin(t * 0.7 + i) * w * 0.02;
        const y = h * (0.72 + rand(i + 20) * 0.22) + Math.sin(t + i * 3) * h * 0.02;
        const a = 0.5 + 0.5 * Math.sin(t * 2.5 + i * 2);
        glow(ctx, x, y, h * 0.018, `rgba(255,236,130,${a})`);
      }
    },
  },
  {
    id: "carnival",
    name: "Fun Carnival",
    emoji: "🎪",
    dark: false,
    light: light("#ffd8e6", 0.15, "rgba(255,220,235,0.6)", 0.9),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#5d48c4"], [0.5, "#ff8fb8"], [1, "#ffd7a0"]]);
      twinkles(ctx, w, h, t, 16, 0.45);
      // ferris wheel
      const fx = w * 0.5;
      const fy = h * 0.52;
      const fr = h * 0.24;
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = h * 0.006;
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, TAU);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * TAU + t * 0.2;
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx + Math.cos(a) * fr, fy + Math.sin(a) * fr);
      }
      ctx.moveTo(fx - fr * 0.5, h * 0.8);
      ctx.lineTo(fx, fy);
      ctx.lineTo(fx + fr * 0.5, h * 0.8);
      ctx.stroke();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * TAU + t * 0.2;
        ellipse(ctx, fx + Math.cos(a) * fr, fy + Math.sin(a) * fr, h * 0.018, h * 0.018, ["#ffd166", "#4dd4ac"][i % 2]!);
      }
      ctx.restore();
      const tent = (x: number, s: number, c: string) => {
        const base = h * 0.8;
        const top = base - s * 1.1;
        const shape: [number, number][] = [[x - s, base], [x, top], [x + s, base]];
        poly(ctx, shape, "#fff8f0");
        for (let i = -3; i <= 2; i += 2)
          poly(ctx, [[x, top], [x + (i * s) / 3, base], [x + ((i + 1) * s) / 3, base]], c);
        poly(ctx, [[x, top], [x + s, base], [x, base]], "rgba(60,20,90,0.14)");
        poly(ctx, [[x - s * 0.18, base], [x, base - s * 0.45], [x + s * 0.18, base]], "#4a2c6d");
        glow(ctx, x, top, s * 0.3, "rgba(255,230,140,0.9)");
        ellipse(ctx, x, top, s * 0.08, s * 0.08, "#ffd166");
      };
      tent(w * 0.16, h * 0.15, "#ff5c7a");
      tent(w * 0.84, h * 0.13, "#2fbf96");
      bunting(ctx, w, h, t);
      balloons(ctx, w, h, t, 5);
      ground(ctx, w, h, "#9ce7a8", "#2f9464", 0.8);
      for (let i = 0; i < 12; i++) {
        const tw = 0.5 + 0.5 * Math.sin(t * 4 + i);
        const x = w * (0.04 + i * 0.085);
        glow(ctx, x, h * 0.82, h * 0.025, `rgba(255,220,130,${0.3 + tw * 0.6})`);
        ellipse(ctx, x, h * 0.82, h * 0.006, h * 0.006, "#fff3c4");
      }
    },
  },
  {
    id: "ocean",
    name: "Ocean Adventure",
    emoji: "🐠",
    dark: false,
    light: light("#a8ecff", 0.18, "rgba(160,235,255,0.6)", 0.95),
    draw: (ctx, w, h, t) => {
      sky(ctx, w, h, [[0, "#85ecff"], [0.5, "#39b8e8"], [1, "#12699f"]]);
      glow(ctx, w * 0.35, h * 0.02, h * 0.6, "rgba(255,255,255,0.6)");
      rays(ctx, w, h, t, 5, 0.3);
      hills(ctx, w, h, 0.85, "#2390bd");
      ground(ctx, w, h, "#fff2c8", "#cfae70", 0.88);
      seaweed(ctx, w, h, t);
      coral(ctx, w, h);
      fish(ctx, w, h, t, 7);
      // turtle friend
      const tx = ((t * 0.02) % 1.3) * w - w * 0.15;
      const ty = h * 0.5 + Math.sin(t) * h * 0.01;
      const paddle = Math.sin(t * 2.5) * 0.4;
      for (const [dx, dy, rot] of [[0.03, -0.028, -0.8], [0.03, 0.028, 0.8], [-0.035, -0.024, -2.3], [-0.035, 0.024, 2.3]] as const)
        ellipse(ctx, tx + h * dx, ty + h * dy, h * 0.026, h * 0.01, "#74d98a", rot + (dy < 0 ? paddle : -paddle));
      ellipse(ctx, tx + h * 0.064, ty, h * 0.022, h * 0.018, orb(ctx, tx + h * 0.064, ty, h * 0.022, "#8ce99a"));
      ellipse(ctx, tx + h * 0.073, ty - h * 0.005, h * 0.0035, h * 0.0035, "#2b1f4a");
      ellipse(ctx, tx, ty, h * 0.052, h * 0.035, orb(ctx, tx, ty, h * 0.052, "#2f9e62"));
      for (const dx of [-0.022, 0.004, 0.028]) ellipse(ctx, tx + h * dx, ty, h * 0.01, h * 0.012, "rgba(255,255,255,0.2)");
      bubbles(ctx, w, h, t, 22);
    },
  },
];

/* ---------------------------- cinematic finish --------------------------- */

/** Shared grade: focus light behind the subject, drifting bokeh and vignette. */
function finish(ctx: Ctx, scene: Scene, w: number, h: number, t: number) {
  glow(ctx, w * 0.5, h * 0.55, h * 0.55, scene.dark ? "rgba(170,190,255,0.14)" : "rgba(255,250,232,0.22)");
  for (let i = 0; i < 16; i++) {
    const x = rand(i + 70) * w + Math.sin(t * 0.3 + i) * w * 0.015;
    const y = ((rand(i + 80) - t * (0.006 + rand(i) * 0.008)) % 1 + 1) % 1 * h;
    const a = (0.1 + 0.1 * Math.sin(t + i)) * (scene.dark ? 1.2 : 1.6);
    glow(ctx, x, y, h * (0.006 + rand(i + 5) * 0.016), `rgba(255,252,235,${a})`);
  }
  const r = Math.hypot(w, h) / 2;
  const g = ctx.createRadialGradient(w / 2, h * 0.48, r * 0.45, w / 2, h * 0.48, r * 1.05);
  g.addColorStop(0, "rgba(25,12,60,0)");
  g.addColorStop(1, `rgba(25,12,60,${scene.dark ? 0.45 : 0.26})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// Applied here so both `scene.draw()` and `drawScene()` get the finish, and so
// no canvas state (line width, caps, alpha) leaks into the owl drawing.
for (const scene of SCENES) {
  const paint = scene.draw;
  scene.draw = (ctx, w, h, t) => {
    ctx.save();
    paint(ctx, w, h, t);
    finish(ctx, scene, w, h, t);
    ctx.restore();
  };
}

export const DEFAULT_BACKGROUND: BackgroundId = "forest";

const SCENE_MAP = new Map(SCENES.map((s) => [s.id, s]));

export function getScene(id: BackgroundId | undefined): Scene {
  return SCENE_MAP.get(id ?? DEFAULT_BACKGROUND) ?? SCENES[0]!;
}

export function drawScene(
  ctx: CanvasRenderingContext2D,
  id: BackgroundId | undefined,
  w: number,
  h: number,
  t: number,
) {
  getScene(id).draw(ctx, w, h, t);
}