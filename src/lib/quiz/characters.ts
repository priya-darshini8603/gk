import { drawOwl, poseToLook } from "./owl";
import type { OwlLook } from "./owl";
import type { CharacterId } from "./types";

/* ---------------------------------------------------------------------------
 * SHARED ANIMATION SIGNALS, SPECIES-SPECIFIC ANATOMY
 *
 * poseToLook(s, t) is imported UNCHANGED from owl.ts. Every character reads the
 * same pose numbers, but each has its own silhouette, proportions, posture and
 * secondary motion. Only the material rendering (light, outline, eyes, mouth)
 * is shared, so the cast looks like one set.
 * ------------------------------------------------------------------------- */
export type CharacterLook = OwlLook;
export { poseToLook };

/** Set `accessories` to false for the plain characters. */
export const CHARACTER_STYLE = { accessories: true };

const TAU = Math.PI * 2;
type Ctx = CanvasRenderingContext2D;

/** Draw any built-in character at (x, y) = feet position, `size` = body height. */
export function drawCharacter(ctx: Ctx, id: CharacterId, x: number, y: number, size: number, look: CharacterLook) {
  ctx.save();
  switch (id) {
    case "owl":
      drawOwl(ctx, x, y, size, look); // APPROVED: never touched, never regenerated
      break;
    case "penguin":
      drawPenguin(ctx, x, y, size, look);
      break;
    case "panda":
      drawPanda(ctx, x, y, size, look);
      break;
    case "monkey":
      drawMonkey(ctx, x, y, size, look);
      break;
    case "bear":
      drawBear(ctx, x, y, size, look);
      break;
    case "bunny":
      drawBunny(ctx, x, y, size, look);
      break;
    case "brain":
      drawBrain(ctx, x, y, size, look);
      break;
    case "egg":
      drawEgg(ctx, x, y, size, look);
      break;
    case "bulb":
      drawBulb(ctx, x, y, size, look);
      break;
  }
  ctx.restore();
}

/* ============================== material helpers ============================== */

/** Lighten (amt > 0) or darken (amt < 0) a #rrggbb colour. */
function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const target = amt > 0 ? 255 : 0;
  const k = Math.abs(amt);
  const mix = (c: number) => Math.round(c + (target - c) * k);
  return `rgb(${mix((n >> 16) & 255)},${mix((n >> 8) & 255)},${mix(n & 255)})`;
}

function oval(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, fill: string | CanvasGradient, rot = 0) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, rot, 0, TAU);
  ctx.fill();
}

const ovalPath = (ctx: Ctx, cx: number, cy: number, rx: number, ry: number, rot = 0) => () => {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, rot, 0, TAU);
};

/** The signature 3D material: key light, core shadow, back rim light, soft outline. */
function volume(ctx: Ctx, path: () => void, cx: number, cy: number, r: number, color: string, depth = 0.3) {
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.45, r * 0.05, cx, cy, r * 1.25);
  g.addColorStop(0, shade(color, 0.32));
  g.addColorStop(0.52, color);
  g.addColorStop(1, shade(color, -depth));
  path();
  ctx.fillStyle = g;
  ctx.fill();

  ctx.save();
  path();
  ctx.clip();
  ctx.translate(-r * 0.055, -r * 0.055);
  path();
  ctx.strokeStyle = "rgba(255,244,225,0.42)";
  ctx.lineWidth = r * 0.075;
  ctx.stroke();
  ctx.restore();

  path();
  ctx.strokeStyle = shade(color, -0.55);
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = Math.max(1, r * 0.035);
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function ball(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, color: string, depth = 0.3, rot = 0) {
  volume(ctx, ovalPath(ctx, cx, cy, rx, ry, rot), cx, cy, Math.max(rx, ry), color, depth);
}

/** Rounded tube limb with outline and highlight. */
function limb(ctx: Ctx, x0: number, y0: number, x1: number, y1: number, width: number, color: string) {
  const line = (dx: number, w: number, c: string) => {
    ctx.strokeStyle = c;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x0 + dx, y0);
    ctx.lineTo(x1 + dx, y1);
    ctx.stroke();
  };
  ctx.lineCap = "round";
  line(0, width * 1.14, shade(color, -0.45));
  line(0, width, color);
  line(-width * 0.17, width * 0.28, shade(color, 0.22));
}

function drawGroundShadow(ctx: Ctx, w: number, h: number, alpha = 0.18) {
  const layer = (rx: number, ry: number, a: number) => {
    ctx.save();
    ctx.translate(0, 6);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, `rgba(27,16,51,${a})`);
    g.addColorStop(1, "rgba(27,16,51,0)");
    oval(ctx, 0, 0, rx, rx, g);
    ctx.restore();
  };
  layer(w * 0.68, h * 0.065, alpha * 1.3); // ambient
  layer(w * 0.4, h * 0.03, alpha * 1.8); // contact
}

/** Soft dark wash where a limb or head tucks behind another form. */
function contactShadow(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, rot = 0, alpha = 0.16) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));
  g.addColorStop(0, "#2a1810");
  g.addColorStop(1, "rgba(42,24,16,0)");
  oval(ctx, cx, cy, rx, ry, g, rot);
  ctx.restore();
}

function gloss(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, alpha = 0.45, rot = -0.45) {
  oval(ctx, cx, cy, rx, ry, `rgba(255,255,255,${alpha})`, rot);
  oval(ctx, cx + rx * 1.15, cy - ry * 0.25, rx * 0.18, rx * 0.18, `rgba(255,255,255,${alpha})`);
}

function pawPad(ctx: Ctx, cx: number, cy: number, r: number, color: string) {
  oval(ctx, cx, cy, r * 0.55, r * 0.42, color);
  [-1, 0, 1].forEach((i) => oval(ctx, cx + i * r * 0.42, cy - r * 0.55, r * 0.16, r * 0.15, color));
}

function drawExpressiveEyes(
  ctx: Ctx,
  exL: number,
  exR: number,
  eyeY: number,
  discR: number,
  look: CharacterLook,
  irisLight = "#5aa0e6",
  irisDark = "#1d2b52",
) {
  const eyeR = discR * 0.68 * look.eyeScale;
  [exL, exR].forEach((ex) => {
    oval(ctx, ex, eyeY + discR * 0.1, discR * 1.07, discR * 1.07, "rgba(43,31,74,0.16)");
    const wg = ctx.createRadialGradient(ex, eyeY - discR * 0.25, discR * 0.1, ex, eyeY, discR);
    wg.addColorStop(0, "#ffffff");
    wg.addColorStop(1, "#ece8f0");
    oval(ctx, ex, eyeY, discR, discR, wg);

    if (look.eyeOpen > 0.3) {
      const ry = eyeR * 1.06 * Math.min(1, look.eyeOpen);
      ctx.save();
      ovalPath(ctx, ex, eyeY, eyeR, ry)();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.clip(); // iris never spills past a half-closed lid
      const px = ex + look.pupilX * eyeR * 0.55;
      const py = eyeY + look.pupilY * eyeR * 0.55;
      const ir = eyeR * 0.78;
      const ig = ctx.createRadialGradient(px, py + ir * 0.45, ir * 0.05, px, py, ir);
      ig.addColorStop(0, irisLight);
      ig.addColorStop(0.65, irisDark);
      ig.addColorStop(1, "#0b0712");
      oval(ctx, px, py, ir, ir, ig);
      oval(ctx, px, py, ir * 0.48, ir * 0.52, "#0b0712");
      oval(ctx, px - ir * 0.3, py - ir * 0.34, ir * 0.3, ir * 0.3, "#ffffff");
      oval(ctx, px + ir * 0.32, py + ir * 0.3, ir * 0.13, ir * 0.13, "rgba(255,255,255,0.9)");
      oval(ctx, ex, eyeY - ry * 1.25, eyeR * 1.4, ry * 0.55, "rgba(40,20,60,0.18)"); // lid shade
      ctx.restore();
      ctx.strokeStyle = "#2a1c30";
      ctx.lineWidth = discR * 0.11;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.ellipse(ex, eyeY, eyeR, ry, 0, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    } else {
      ctx.strokeStyle = "#2a1c30";
      ctx.lineWidth = discR * 0.15;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(ex, eyeY, eyeR * 0.85, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
  });
}

function drawBrows(ctx: Ctx, exL: number, exR: number, browY: number, discR: number, look: CharacterLook, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = discR * 0.19;
  ctx.lineCap = "round";
  ([[exL, look.browL, -1] as const, [exR, look.browR, 1] as const]).forEach(([ex, brow, s]) => {
    ctx.save();
    ctx.translate(ex, browY - brow * discR * 0.35);
    ctx.rotate(brow * s);
    ctx.beginPath();
    ctx.moveTo(-discR * 0.52, 0);
    ctx.quadraticCurveTo(0, -discR * 0.3, discR * 0.52, 0);
    ctx.stroke();
    ctx.restore();
  });
}

/** Shared mouth: wavy when unsure, open with tongue when speaking, else a smile. */
function drawMouth(ctx: Ctx, cx: number, y: number, hw: number, look: CharacterLook, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = hw * 0.26;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  if (look.mouth === "wavy") {
    ctx.moveTo(cx - hw, y + hw * 0.15);
    ctx.quadraticCurveTo(cx - hw * 0.5, y - hw * 0.3, cx, y + hw * 0.15);
    ctx.quadraticCurveTo(cx + hw * 0.5, y + hw * 0.6, cx + hw, y + hw * 0.15);
    ctx.stroke();
  } else if (look.mouthOpen > 0.25) {
    const depth = hw * (0.7 + look.mouthOpen * 1.3);
    ctx.moveTo(cx - hw, y);
    ctx.quadraticCurveTo(cx, y + hw * 0.2, cx + hw, y);
    ctx.bezierCurveTo(cx + hw * 0.8, y + depth, cx - hw * 0.8, y + depth, cx - hw, y);
    ctx.closePath();
    ctx.fillStyle = "#6b1f38";
    ctx.fill();
    ctx.save();
    ctx.clip();
    oval(ctx, cx, y + depth * 0.78, hw * 0.6, depth * 0.3, "#ff7f96");
    ctx.restore();
    ctx.stroke();
  } else {
    ctx.moveTo(cx - hw, y);
    ctx.quadraticCurveTo(cx, y + hw * (0.75 + look.mouthOpen), cx + hw, y);
    ctx.stroke();
  }
}

function cheekBlush(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, alpha = 0.55) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx * 1.2);
  g.addColorStop(0, `rgba(255,110,140,${alpha})`);
  g.addColorStop(1, "rgba(255,110,140,0)");
  oval(ctx, cx, cy, rx * 1.2, ry * 1.2, g);
  oval(ctx, cx - rx * 0.25, cy - ry * 0.25, rx * 0.14, ry * 0.18, "rgba(255,255,255,0.7)");
}

/** Nose with a specular dot. */
function nose(ctx: Ctx, cx: number, cy: number, rx: number, ry: number, color: string) {
  ball(ctx, cx, cy, rx, ry, color);
  oval(ctx, cx - rx * 0.3, cy - ry * 0.35, rx * 0.3, ry * 0.22, "rgba(255,255,255,0.85)", -0.3);
}

/** Small hair tuft that bounces with the walk cycle. */
function tuft(ctx: Ctx, x: number, y: number, r: number, color: string, look: CharacterLook) {
  ctx.fillStyle = color;
  [-1, 0, 1].forEach((i) => {
    ctx.save();
    ctx.translate(x + i * r * 0.22, y);
    ctx.rotate(i * 0.55 + Math.sin(look.legPhase) * 0.08);
    const len = r * (i === 0 ? 1 : 0.72);
    ctx.beginPath();
    ctx.moveTo(-r * 0.2, 0);
    ctx.quadraticCurveTo(-r * 0.18, -len * 0.75, r * 0.14, -len);
    ctx.quadraticCurveTo(r * 0.04, -len * 0.5, r * 0.2, 0);
    ctx.fill();
    ctx.restore();
  });
}

function sweatDrop(ctx: Ctx, x: number, y: number, size: number, amount: number) {
  if (amount <= 0) return;
  ctx.save();
  ctx.globalAlpha = Math.min(1, amount);
  ctx.beginPath();
  ctx.moveTo(x, y - size * 0.045);
  ctx.bezierCurveTo(x + size * 0.008, y - size * 0.02, x + size * 0.028, y, x + size * 0.024, y + size * 0.012);
  ctx.arc(x, y + size * 0.012, size * 0.024, 0, Math.PI);
  ctx.bezierCurveTo(x - size * 0.028, y, x - size * 0.008, y - size * 0.02, x, y - size * 0.045);
  ctx.fillStyle = "#7fd0ff";
  ctx.fill();
  oval(ctx, x - size * 0.008, y + size * 0.008, size * 0.006, size * 0.01, "#ffffff");
  ctx.restore();
}

function sparkle(ctx: Ctx, x: number, y: number, r: number, rot: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.fill();
  ctx.restore();
}

/* =============================================================================
 * 🐧 PENGUIN: pear-shaped body, short flippers, waddle, knitted scarf.
 * ========================================================================== */

function drawPenguin(ctx: Ctx, x: number, y: number, size: number, look: CharacterLook) {
  const w = size * 0.58;
  const h = size;
  ctx.translate(x + look.shakeX * size, y - look.bounce * size);
  ctx.rotate(look.tilt * 0.45 + look.spin);
  drawGroundShadow(ctx, w * 0.95, h);

  const waddle = Math.sin(look.legPhase);
  const sway = waddle * size * 0.035;
  const bottom = -size * 0.12;
  const top = -h * 0.9;
  ctx.save();
  ctx.rotate(waddle * 0.06);

  [-1, 1].forEach((s) => {
    const fx = s * w * 0.2 + sway * 0.6;
    ball(ctx, fx, -size * 0.008, size * 0.095, size * 0.036, "#f5a623", 0.3, s * 0.08);
    [-1, 0, 1].forEach((toe) => ball(ctx, fx + toe * size * 0.032, size * 0.018, size * 0.022, size * 0.015, "#f5a623"));
  });

  const body = () => {
    ctx.beginPath();
    ctx.moveTo(sway - w * 0.16, top + h * 0.06);
    ctx.bezierCurveTo(sway - w * 0.46, top + h * 0.16, sway - w * 0.58, bottom - h * 0.42, sway - w * 0.52, bottom - h * 0.1);
    ctx.bezierCurveTo(sway - w * 0.4, bottom + h * 0.04, sway - w * 0.18, bottom, sway, bottom);
    ctx.bezierCurveTo(sway + w * 0.18, bottom, sway + w * 0.4, bottom + h * 0.04, sway + w * 0.52, bottom - h * 0.1);
    ctx.bezierCurveTo(sway + w * 0.58, bottom - h * 0.42, sway + w * 0.46, top + h * 0.16, sway + w * 0.16, top + h * 0.06);
    ctx.bezierCurveTo(sway + w * 0.1, top - h * 0.05, sway - w * 0.1, top - h * 0.05, sway - w * 0.16, top + h * 0.06);
    ctx.closePath();
  };

  // flippers sit behind the body edge
  const swing = Math.sin(look.legPhase) * 0.22;
  const flipper = (side: 1 | -1, angle: number) => {
    const len = size * 0.43;
    ctx.save();
    ctx.translate(sway + side * w * 0.47, top + h * 0.3);
    ctx.rotate(side * (0.15 + angle * 0.55) - swing * side);
    const path = () => {
      ctx.beginPath();
      ctx.moveTo(-size * 0.055, 0);
      ctx.bezierCurveTo(-size * 0.13, len * 0.22, -size * 0.1, len * 0.8, -size * 0.025, len);
      ctx.quadraticCurveTo(0, len * 1.04, size * 0.025, len);
      ctx.bezierCurveTo(size * 0.1, len * 0.8, size * 0.13, len * 0.22, size * 0.055, 0);
      ctx.closePath();
    };
    volume(ctx, path, 0, len * 0.45, len * 0.55, "#2c4560", 0.4);
    ctx.restore();
  };

  volume(ctx, body, sway, -size * 0.48, size * 0.44, "#2c4560", 0.55);

  ctx.save();
  body();
  ctx.clip();
  ball(ctx, sway, bottom - h * 0.2, w * 0.35, h * 0.33, "#f6f7fa", 0.16);
  [-1, 1].forEach((s) => ball(ctx, sway + s * w * 0.17, top + h * 0.17, w * 0.23, h * 0.17, "#f8f9fc", 0.1, s * 0.16));
  oval(ctx, sway, top + h * 0.2, w * 0.2, h * 0.11, "#f8f9fc");
  ctx.restore();
  gloss(ctx, sway - w * 0.2, top + h * 0.06, w * 0.08, h * 0.025, 0.35);
  tuft(ctx, sway, top, size * 0.09, "#2c4560", look);
  flipper(-1, look.armL);
  flipper(1, look.armR);

  if (CHARACTER_STYLE.accessories) {
    const sy = top + h * 0.34;
    const flutter = Math.sin(look.legPhase * 2) * size * 0.015;
    limb(ctx, sway + w * 0.2, sy + size * 0.02, sway + w * 0.28 + flutter, sy + size * 0.17, size * 0.075, "#ef476f");
    ctx.lineCap = "round";
    ([["#b92f52", 0.092], ["#ef476f", 0.076], ["#ff7d9b", 0.016]] as const).forEach(([c, lw]) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = size * lw;
      ctx.beginPath();
      ctx.moveTo(sway - w * 0.4, sy - size * 0.012);
      ctx.quadraticCurveTo(sway, sy + size * 0.065, sway + w * 0.4, sy - size * 0.012);
      ctx.stroke();
    });
  }
  ctx.restore();

  const eyeY = top + h * 0.135;
  const discR = size * 0.115;
  const eyeDX = w * 0.2;
  cheekBlush(ctx, sway - w * 0.31, eyeY + discR * 0.85, w * 0.065, h * 0.028);
  cheekBlush(ctx, sway + w * 0.31, eyeY + discR * 0.85, w * 0.065, h * 0.028);
  drawExpressiveEyes(ctx, sway - eyeDX, sway + eyeDX, eyeY, discR, look);
  drawBrows(ctx, sway - eyeDX, sway + eyeDX, eyeY - discR * 1.02, discR, look, "#8fa6bd");

  const beakW = size * 0.055;
  const my = eyeY + discR * 0.82;
  const open = size * 0.035 * look.mouthOpen;
  if (look.mouthOpen > 0.15) oval(ctx, sway, my + open * 0.7, beakW * 0.62, open, "#7a2438");
  const lower = () => {
    ctx.beginPath();
    ctx.moveTo(sway - beakW * 0.7, my + open);
    ctx.quadraticCurveTo(sway, my + size * 0.045 + open * 1.6, sway + beakW * 0.7, my + open);
    ctx.closePath();
  };
  volume(ctx, lower, sway, my + open, beakW, "#e8861e");
  const upper = () => {
    ctx.beginPath();
    ctx.moveTo(sway - beakW, my);
    ctx.quadraticCurveTo(sway, my + size * 0.04, sway + beakW, my);
    ctx.quadraticCurveTo(sway, my - size * 0.045, sway - beakW, my);
    ctx.closePath();
  };
  volume(ctx, upper, sway, my, beakW, "#ffac33");
  sweatDrop(ctx, sway + w * 0.46, top + h * 0.1, size, look.sweat);
}

/* =============================================================================
 * 🐼 PANDA: chunky body, big round head, eye patches, bamboo sprig.
 * ========================================================================== */

function drawPanda(ctx: Ctx, x: number, y: number, size: number, look: CharacterLook) {
  ctx.translate(x + look.shakeX * size, y - look.bounce * size);
  ctx.rotate(look.tilt * 0.35 + look.spin * 0.8);
  drawGroundShadow(ctx, size * 0.7, size);

  const bodyR = size * 0.32;
  const bodyCY = -size * 0.42;
  const headR = size * 0.29;
  const headCY = -size * 0.82;
  const black = "#2b2b36";

  const lift = Math.abs(Math.sin(look.legPhase) * size * 0.018);
  [-1, 1].forEach((s) => {
    ball(ctx, s * size * 0.19, -size * 0.045 + lift, size * 0.12, size * 0.092, black, 0.45);
    pawPad(ctx, s * size * 0.19, -size * 0.02 + lift, size * 0.09, "#8d7f8c");
  });

  ball(ctx, 0, bodyCY, bodyR * 1.02, bodyR, "#f4f1ee", 0.2);

  const arm = (side: 1 | -1, angle: number, handUp: number) => {
    const len = size * 0.24;
    ctx.save();
    ctx.translate(side * bodyR * 0.85, bodyCY - bodyR * 0.1);
    ctx.rotate(side * (angle - 0.2));
    limb(ctx, 0, 0, 0, len, size * 0.13, black);
    ball(ctx, 0, len, size * (0.075 + handUp * 0.02), size * (0.075 + handUp * 0.02), black, 0.45);
    pawPad(ctx, 0, len + size * 0.01, size * 0.07, "#8d7f8c");
    ctx.restore();
  };
  arm(-1, look.armL, look.handLUp);
  arm(1, look.armR, look.handRUp);

  contactShadow(ctx, 0, headCY + headR * 0.85, headR * 0.85, headR * 0.3, 0, 0.3);
  [-1, 1].forEach((s) => {
    ball(ctx, s * headR * 0.72, headCY - headR * 0.78, headR * 0.38, headR * 0.38, black, 0.45);
    oval(ctx, s * headR * 0.72, headCY - headR * 0.8, headR * 0.19, headR * 0.19, "#4a4152");
  });
  ball(ctx, 0, headCY, headR * 1.04, headR, "#f8f5f2", 0.18);

  const eyeDX = headR * 0.42;
  const eyeY = headCY + headR * 0.04;
  [-1, 1].forEach((s) => ball(ctx, s * eyeDX, eyeY + headR * 0.02, headR * 0.3, headR * 0.39, black, 0.4, s * 0.45));
  drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * 0.23, look, "#b98656", "#2b1b10");
  drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * 0.5, headR * 0.24, look, black);
  cheekBlush(ctx, -headR * 0.64, eyeY + headR * 0.45, headR * 0.16, headR * 0.1);
  cheekBlush(ctx, headR * 0.64, eyeY + headR * 0.45, headR * 0.16, headR * 0.1);

  const muzzleCY = eyeY + headR * 0.43;
  ball(ctx, 0, muzzleCY + headR * 0.03, headR * 0.31, headR * 0.23, "#fffdfa", 0.12);
  nose(ctx, 0, muzzleCY - headR * 0.07, headR * 0.1, headR * 0.065, black);
  drawMouth(ctx, 0, muzzleCY + headR * 0.05, headR * 0.13, look, "#3a2a35");

  if (CHARACTER_STYLE.accessories) {
    const bx = headR * 0.62;
    const by = headCY - headR * 0.82;
    const wave = Math.sin(look.legPhase) * 0.12;
    ball(ctx, bx + headR * 0.16, by - headR * 0.14, headR * 0.2, headR * 0.075, "#59c46a", 0.3, -0.8 + wave);
    ball(ctx, bx + headR * 0.24, by + headR * 0.06, headR * 0.19, headR * 0.07, "#7fd873", 0.3, 0.05 + wave);
  }
  sweatDrop(ctx, headR * 1.05, headCY - headR * 0.35, size, look.sweat);
}

/* =============================================================================
 * 🐵 BABY MONKEY: small torso, long arms, curling tail, hair tuft.
 * ========================================================================== */

function drawMonkey(ctx: Ctx, x: number, y: number, size: number, look: CharacterLook) {
  const w = size * 0.55;
  ctx.translate(x + look.shakeX * size, y - look.bounce * size);
  ctx.rotate(look.tilt * 0.65 + look.spin);
  drawGroundShadow(ctx, size * 0.55, size, 0.16);

  const bodyR = size * 0.2;
  const bodyCY = -size * 0.4;
  const headR = size * 0.24;
  const headCY = -size * 0.72;
  const fur = "#a96f3c";
  const skin = "#f7ddb9";

  const tension = Math.abs(look.shakeX) + look.sweat * 0.6;
  const sway = Math.sin(look.legPhase * 1.8 + look.spin * 6) * (0.4 + tension * 0.9);
  const tail = (lw: number, c: string) => {
    ctx.strokeStyle = c;
    ctx.lineWidth = lw;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(w * 0.18, bodyCY + bodyR * 0.3);
    ctx.bezierCurveTo(
      w * 0.6, bodyCY + size * (0.15 + sway * 0.13),
      w * 0.55, bodyCY - size * (0.15 - sway * 0.2),
      w * (0.32 + sway * 0.32), bodyCY - size * (0.35 + Math.abs(sway) * 0.16),
    );
    ctx.stroke();
  };
  tail(size * 0.062, shade(fur, -0.45));
  tail(size * 0.048, fur);
  tail(size * 0.014, shade(fur, 0.25));

  [-1, 1].forEach((s, i) => {
    const step = Math.sin(look.legPhase * 1.3 + i * Math.PI) * size * 0.05;
    const lx = s * w * 0.16;
    limb(ctx, lx, bodyCY + bodyR * 0.7, lx + step, 0, size * 0.065, fur);
    ball(ctx, lx + step, size * 0.008, size * 0.052, size * 0.028, skin, 0.2);
  });

  const arm = (side: 1 | -1, angle: number, handUp: number) => {
    const len = size * 0.42;
    ctx.save();
    ctx.translate(side * bodyR * 0.95, bodyCY - bodyR * 0.1);
    ctx.rotate(side * (angle - 0.1));
    limb(ctx, 0, 0, 0, len, size * 0.067, fur);
    ball(ctx, 0, len, size * (0.048 + handUp * 0.015), size * (0.048 + handUp * 0.015), skin, 0.2);
    ctx.restore();
  };
  arm(-1, look.armL, look.handLUp);
  arm(1, look.armR, look.handRUp);

  ball(ctx, 0, bodyCY, bodyR * 0.9, bodyR, fur);
  ball(ctx, 0, bodyCY + bodyR * 0.15, bodyR * 0.55, bodyR * 0.62, skin, 0.16);

  contactShadow(ctx, 0, headCY + headR * 0.9, headR * 0.75, headR * 0.25, 0, 0.25);
  [-1, 1].forEach((s) => {
    ball(ctx, s * headR * 0.97, headCY - headR * 0.05, headR * 0.32, headR * 0.32, fur);
    ball(ctx, s * headR * 1.0, headCY - headR * 0.05, headR * 0.2, headR * 0.2, "#f2b9a0", 0.2);
  });
  tuft(ctx, 0, headCY - headR * 0.9, headR * 0.5, fur, look);
  ball(ctx, 0, headCY, headR, headR, fur);

  // heart-shaped face mask
  const mask = () => {
    ctx.beginPath();
    ctx.moveTo(0, headCY - headR * 0.35);
    ctx.bezierCurveTo(headR * 0.45, headCY - headR * 0.8, headR * 0.98, headCY - headR * 0.15, headR * 0.6, headCY + headR * 0.3);
    ctx.bezierCurveTo(headR * 0.72, headCY + headR * 0.95, -headR * 0.72, headCY + headR * 0.95, -headR * 0.6, headCY + headR * 0.3);
    ctx.bezierCurveTo(-headR * 0.98, headCY - headR * 0.15, -headR * 0.45, headCY - headR * 0.8, 0, headCY - headR * 0.35);
  };
  volume(ctx, mask, 0, headCY, headR * 0.85, skin, 0.14);

  const eyeDX = headR * 0.34;
  const eyeY = headCY - headR * 0.03;
  drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * 0.23, look, "#a86a40", "#241a10");
  drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * 0.34, headR * 0.26, look, "#6b4020");
  const muzzleCY = headCY + headR * 0.38;
  cheekBlush(ctx, -headR * 0.5, muzzleCY, headR * 0.13, headR * 0.08);
  cheekBlush(ctx, headR * 0.5, muzzleCY, headR * 0.13, headR * 0.08);
  [-1, 1].forEach((s) => oval(ctx, s * headR * 0.06, muzzleCY - headR * 0.08, headR * 0.028, headR * 0.035, "#7a4a2c", s * 0.4));
  drawMouth(ctx, 0, muzzleCY + headR * 0.06, headR * 0.17, look, "#7a4a25");
  sweatDrop(ctx, headR * 1.05, headCY - headR * 0.55, size, look.sweat);
}

/* =============================================================================
 * 🐻 BABY BEAR: broad and sturdy, big paws, low bounce, neck bandana.
 * ========================================================================== */

function drawBear(ctx: Ctx, x: number, y: number, size: number, look: CharacterLook) {
  ctx.translate(x + look.shakeX * size, y - look.bounce * size * 0.7);
  ctx.rotate(look.tilt * 0.3 + look.spin * 0.7);
  drawGroundShadow(ctx, size * 0.85, size, 0.2);

  const bodyRX = size * 0.37;
  const bodyRY = size * 0.34;
  const bodyCY = -size * 0.38;
  const headR = size * 0.27;
  const headCY = -size * 0.76;
  const fur = "#c4814a";
  const cream = "#fae3bf";

  const stomp = Math.abs(Math.sin(look.legPhase * 0.8)) * size * 0.015;
  ball(ctx, 0, bodyCY, bodyRX, bodyRY, fur);
  ball(ctx, 0, bodyCY + bodyRY * 0.15, bodyRX * 0.55, bodyRY * 0.6, cream, 0.16);
  [-1, 1].forEach((s) => {
    ball(ctx, s * size * 0.22, -size * 0.045 + stomp, size * 0.135, size * 0.102, fur);
    oval(ctx, s * size * 0.22, -size * 0.035 + stomp, size * 0.09, size * 0.07, cream);
    pawPad(ctx, s * size * 0.22, -size * 0.018 + stomp, size * 0.1, "#9a5f3a");
  });

  const arm = (side: 1 | -1, angle: number, handUp: number) => {
    const len = size * 0.2;
    ctx.save();
    ctx.translate(side * bodyRX * 0.95, bodyCY - bodyRY * 0.05);
    ctx.rotate(side * (angle - 0.25));
    limb(ctx, 0, 0, 0, len, size * 0.15, fur);
    ball(ctx, 0, len, size * (0.09 + handUp * 0.02), size * (0.09 + handUp * 0.02), fur);
    pawPad(ctx, 0, len + size * 0.012, size * 0.085, cream);
    ctx.restore();
  };
  arm(-1, look.armL, look.handLUp);
  arm(1, look.armR, look.handRUp);

  contactShadow(ctx, 0, headCY + headR * 0.95, headR * 0.85, headR * 0.3, 0, 0.3);
  if (CHARACTER_STYLE.accessories) {
    const bandana = () => {
      ctx.beginPath();
      ctx.moveTo(-headR * 0.85, headCY + headR * 0.6);
      ctx.quadraticCurveTo(0, headCY + headR * 1.05, headR * 0.85, headCY + headR * 0.6);
      ctx.quadraticCurveTo(headR * 0.35, headCY + headR * 1.25, 0, headCY + headR * 1.5);
      ctx.quadraticCurveTo(-headR * 0.35, headCY + headR * 1.25, -headR * 0.85, headCY + headR * 0.6);
      ctx.closePath();
    };
    volume(ctx, bandana, 0, headCY + headR, headR * 0.8, "#3d8bfd");
    [[-0.22, 1.1], [0.2, 1.12], [0, 1.32]].forEach(([dx, dy]) => oval(ctx, headR * dx!, headCY + headR * dy!, headR * 0.04, headR * 0.04, "#ffffff"));
  }

  [-1, 1].forEach((s) => {
    ball(ctx, s * headR * 0.72, headCY - headR * 0.78, headR * 0.3, headR * 0.3, fur);
    ball(ctx, s * headR * 0.72, headCY - headR * 0.8, headR * 0.16, headR * 0.16, "#f4c9a0", 0.2);
  });
  ball(ctx, 0, headCY, headR * 1.05, headR, fur);
  tuft(ctx, 0, headCY - headR * 0.93, headR * 0.3, shade(fur, 0.12), look);

  const eyeDX = headR * 0.42;
  const eyeY = headCY - headR * 0.05;
  drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * 0.23, look, "#a86a40", "#241a10");
  drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * 0.34, headR * 0.28, look, "#6b3f20");
  cheekBlush(ctx, -headR * 0.62, eyeY + headR * 0.42, headR * 0.16, headR * 0.1);
  cheekBlush(ctx, headR * 0.62, eyeY + headR * 0.42, headR * 0.16, headR * 0.1);

  const muzzleCY = eyeY + headR * 0.47;
  ball(ctx, 0, muzzleCY, headR * 0.38, headR * 0.27, cream, 0.14);
  nose(ctx, 0, muzzleCY - headR * 0.11, headR * 0.11, headR * 0.07, "#4a2c18");
  drawMouth(ctx, 0, muzzleCY + headR * 0.04, headR * 0.13, look, "#5a3a22");
  sweatDrop(ctx, headR * 1.1, headCY - headR * 0.35, size, look.sweat);
}

/* =============================================================================
 * 🐰 BABY BUNNY: compact body, long expressive ears, hops, ear flower.
 * ========================================================================== */

function drawBunny(ctx: Ctx, x: number, y: number, size: number, look: CharacterLook) {
  const hop = Math.max(0, Math.sin(look.legPhase)) * size * 0.06;
  ctx.translate(x + look.shakeX * size, y - look.bounce * size - hop);
  ctx.rotate(look.tilt * 0.5 + look.spin);
  const airborne = hop / (size * 0.06);
  drawGroundShadow(ctx, size * 0.4, size, 0.18 * (1 - airborne * 0.6));

  const bodyR = size * 0.24;
  const bodyCY = -size * 0.4;
  const headR = size * 0.27;
  const headCY = -size * 0.76;
  const fur = "#f7f3f8";

  [-1, 1].forEach((s) => {
    ball(ctx, s * size * 0.19, -size * 0.11 * (1 - airborne * 0.3), size * (0.11 - airborne * 0.02), size * (0.13 - airborne * 0.02), fur, 0.18);
    ball(ctx, s * size * 0.21, size * 0.012, size * 0.08, size * 0.033, fur, 0.14);
    pawPad(ctx, s * size * 0.21, size * 0.022, size * 0.045, "#f4b6c4");
  });
  ball(ctx, bodyR * 0.82, bodyCY + bodyR * 0.55, size * 0.065, size * 0.065, "#ffffff", 0.14);
  ball(ctx, 0, bodyCY, bodyR * 0.82, bodyR, fur, 0.18);
  ball(ctx, 0, bodyCY + bodyR * 0.2, bodyR * 0.48, bodyR * 0.55, "#fff2f4", 0.08);

  const arm = (side: 1 | -1, angle: number, handUp: number) => {
    const len = size * 0.14;
    ctx.save();
    ctx.translate(side * bodyR * 0.72, bodyCY + bodyR * 0.05);
    ctx.rotate(side * (angle - 0.3));
    limb(ctx, 0, 0, 0, len, size * 0.065, fur);
    ball(ctx, 0, len, size * (0.04 + handUp * 0.012), size * (0.04 + handUp * 0.012), "#ffffff", 0.14);
    ctx.restore();
  };
  arm(-1, look.armL, look.handLUp);
  arm(1, look.armR, look.handRUp);

  contactShadow(ctx, 0, headCY + headR * 0.95, headR * 0.7, headR * 0.22, 0, 0.18);
  const earLift = look.eyeScale > 1.2 ? 1.15 : look.mouth === "wavy" ? 0.2 : 0.75;
  [-1, 1].forEach((s) => {
    ctx.save();
    ctx.translate(s * headR * 0.45, headCY - headR * 0.68);
    ctx.rotate(s * (0.28 - earLift * 0.2) + Math.sin(look.legPhase * 0.4 + s) * 0.04);
    const cy = -size * 0.3 * (0.5 + earLift * 0.5);
    ball(ctx, 0, cy, size * 0.075, size * 0.3, fur, 0.18);
    ball(ctx, 0, cy + size * 0.015, size * 0.038, size * 0.22, "#ffbccb", 0.14);
    ctx.restore();
  });
  ball(ctx, 0, headCY, headR * 1.03, headR, fur, 0.16);
  tuft(ctx, 0, headCY - headR * 0.93, headR * 0.32, "#ffffff", look);

  if (CHARACTER_STYLE.accessories) {
    const fx = headR * 0.66;
    const fy = headCY - headR * 0.66;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU;
      ball(ctx, fx + Math.cos(a) * headR * 0.13, fy + Math.sin(a) * headR * 0.13, headR * 0.12, headR * 0.085, "#ff8fb1", 0.2, a);
    }
    ball(ctx, fx, fy, headR * 0.09, headR * 0.09, "#ffc83d");
  }

  const eyeDX = headR * 0.4;
  const eyeY = headCY + headR * 0.03;
  drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, headR * 0.25, look, "#b0764e", "#2a1a10");
  drawBrows(ctx, -eyeDX, eyeDX, eyeY - headR * 0.38, headR * 0.26, look, "#b98a98");
  cheekBlush(ctx, -headR * 0.63, eyeY + headR * 0.4, headR * 0.17, headR * 0.1, 0.6);
  cheekBlush(ctx, headR * 0.63, eyeY + headR * 0.4, headR * 0.17, headR * 0.1, 0.6);

  // whiskers
  ctx.strokeStyle = "rgba(150,120,140,0.5)";
  ctx.lineWidth = headR * 0.018;
  ctx.lineCap = "round";
  ctx.beginPath();
  [-1, 1].forEach((s) => {
    [-0.03, 0.09].forEach((dy) => {
      ctx.moveTo(s * headR * 0.5, eyeY + headR * (0.56 + dy));
      ctx.lineTo(s * headR * 1.08, eyeY + headR * (0.52 + dy * 2));
    });
  });
  ctx.stroke();

  const noseCY = eyeY + headR * 0.38;
  nose(ctx, 0, noseCY, headR * 0.08, headR * 0.055, "#ff7f9b");
  drawMouth(ctx, 0, noseCY + headR * 0.11, headR * 0.11, look, "#d6607c");
  if (look.mouthOpen <= 0.25 && look.mouth !== "wavy") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-headR * 0.055, noseCY + headR * 0.155, headR * 0.052, headR * 0.08);
    ctx.fillRect(headR * 0.003, noseCY + headR * 0.155, headR * 0.052, headR * 0.08);
  }
  sweatDrop(ctx, headR * 1.1, headCY - headR * 0.35, size, look.sweat);
}

/* =============================================================================
 * 🧠 BRAIN: two hemispheres with a fissure and raised folds, tiny limbs.
 * Thinking pose puts one hand to its temple.
 * ========================================================================== */

function drawBrain(ctx: Ctx, x: number, y: number, size: number, look: CharacterLook) {
  const w = size * 0.86;
  const h = size * 0.82;
  ctx.translate(x + look.shakeX * size, y - look.bounce * size);
  ctx.rotate(look.tilt * 0.4 + look.spin * 0.7);
  drawGroundShadow(ctx, w * 0.8, size, 0.16);

  const cy = -size * 0.46;
  const pink = "#f28aa3";
  const lift = Math.abs(Math.sin(look.legPhase) * size * 0.02);
  [-1, 1].forEach((s) => {
    limb(ctx, s * w * 0.18, cy + h * 0.4, s * w * 0.18, -size * 0.03 + lift, size * 0.06, pink);
    ball(ctx, s * w * 0.18, -size * 0.008 + lift, size * 0.075, size * 0.038, pink);
  });

  const thinking = look.mouth === "wavy" && look.browL > 0.15;
  const arm = (side: 1 | -1, angle: number, handUp: number) => {
    const len = size * 0.24;
    ctx.save();
    ctx.translate(side * w * 0.46, cy + h * 0.02);
    ctx.rotate(side * (angle - 0.2));
    limb(ctx, 0, 0, 0, len, size * 0.055, pink);
    ball(ctx, 0, len, size * (0.048 + handUp * 0.014), size * (0.048 + handUp * 0.014), "#ffb3c4", 0.2);
    ctx.restore();
  };
  arm(-1, look.armL, look.handLUp);
  if (!thinking) arm(1, look.armR, look.handRUp);

  const path = () => {
    ctx.beginPath();
    ctx.moveTo(-w * 0.035, cy - h * 0.5);
    ctx.bezierCurveTo(-w * 0.2, cy - h * 0.59, -w * 0.43, cy - h * 0.5, -w * 0.49, cy - h * 0.26);
    ctx.bezierCurveTo(-w * 0.56, cy - h * 0.16, -w * 0.5, cy - h * 0.02, -w * 0.43, cy + h * 0.08);
    ctx.bezierCurveTo(-w * 0.51, cy + h * 0.18, -w * 0.43, cy + h * 0.31, -w * 0.32, cy + h * 0.33);
    ctx.bezierCurveTo(-w * 0.36, cy + h * 0.46, -w * 0.2, cy + h * 0.51, -w * 0.065, cy + h * 0.4);
    ctx.bezierCurveTo(-w * 0.03, cy + h * 0.47, -w * 0.01, cy + h * 0.47, 0, cy + h * 0.42);
    ctx.bezierCurveTo(w * 0.06, cy + h * 0.51, w * 0.23, cy + h * 0.46, w * 0.31, cy + h * 0.34);
    ctx.bezierCurveTo(w * 0.43, cy + h * 0.3, w * 0.51, cy + h * 0.17, w * 0.44, cy + h * 0.07);
    ctx.bezierCurveTo(w * 0.53, cy - h * 0.03, w * 0.55, cy - h * 0.17, w * 0.48, cy - h * 0.29);
    ctx.bezierCurveTo(w * 0.39, cy - h * 0.51, w * 0.2, cy - h * 0.57, w * 0.035, cy - h * 0.5);
    ctx.bezierCurveTo(w * 0.015, cy - h * 0.57, -w * 0.015, cy - h * 0.57, -w * 0.035, cy - h * 0.5);
    ctx.closePath();
  };
  volume(ctx, path, 0, cy, w * 0.55, pink);

  ctx.save();
  path();
  ctx.clip();
  ctx.lineCap = "round";
  // [start x, start y, control x, control y, end x, end y] as fractions of w / h
  const folds: [number, number, number, number, number, number][] = [
    [0.07, -0.4, 0.2, -0.53, 0.3, -0.35], [0.24, -0.27, 0.42, -0.36, 0.44, -0.18],
    [0.08, -0.24, 0.2, -0.14, 0.32, -0.23], [0.35, -0.08, 0.45, 0.04, 0.52, -0.06],
    [0.32, 0.2, 0.42, 0.14, 0.4, 0.3], [0.08, 0.35, 0.2, 0.27, 0.27, 0.38],
  ];
  ([[pink, -0.3, 0.028, 0], ["#ffb8c8", 0, 0.012, -0.012]] as const).forEach(([c, amt, lw, off]) => {
    ctx.strokeStyle = shade(c, amt);
    ctx.lineWidth = size * lw;
    [-1, 1].forEach((s) => {
      folds.forEach(([ax, ay, bx, by, ex, ey]) => {
        ctx.beginPath();
        ctx.moveTo(s * w * ax, cy + h * ay + size * off);
        ctx.quadraticCurveTo(s * w * bx, cy + h * by + size * off, s * w * ex, cy + h * ey + size * off);
        ctx.stroke();
      });
    });
    ctx.beginPath();
    ctx.moveTo(off * size, cy - h * 0.5);
    ctx.bezierCurveTo(w * 0.05, cy - h * 0.42, -w * 0.05, cy - h * 0.32, off * size, cy - h * 0.2);
    ctx.stroke();
  });
  ctx.restore();
  gloss(ctx, -w * 0.27, cy - h * 0.36, w * 0.07, h * 0.035);

  const eyeY = cy + h * 0.08;
  const discR = size * 0.135;
  const eyeDX = w * 0.19;
  cheekBlush(ctx, -w * 0.34, eyeY + discR * 0.85, w * 0.065, h * 0.033);
  cheekBlush(ctx, w * 0.34, eyeY + discR * 0.85, w * 0.065, h * 0.033);
  drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, discR, look, "#6fb4f5", "#1a2c52");
  drawBrows(ctx, -eyeDX, eyeDX, eyeY - discR * 1.02, discR, look, "#a93a5c");
  drawMouth(ctx, 0, eyeY + discR * 1.05, size * 0.052, look, "#9c2f50");

  if (thinking) {
    limb(ctx, w * 0.44, cy + h * 0.14, w * 0.6, cy + h * 0.06, size * 0.055, pink);
    limb(ctx, w * 0.6, cy + h * 0.06, w * 0.44, cy - h * 0.14, size * 0.055, pink);
    ball(ctx, w * 0.43, cy - h * 0.16, size * 0.05, size * 0.05, "#ffb3c4", 0.2);
  }
  if (look.mouth === "big" && look.mouthOpen > 0.4) {
    ([[-0.46, -0.52], [0.48, -0.46], [0, -0.66]] as const).forEach(([sx, sy]) =>
      sparkle(ctx, w * sx, cy + h * sy, size * 0.04, look.spin * 3, "#ffe27a"),
    );
  }
  sweatDrop(ctx, w * 0.54, cy - h * 0.38, size, look.sweat);
}

/* =============================================================================
 * 🥚 ROUNDED EGG: glossy ceramic egg with a sprouting leaf.
 * ========================================================================== */

function drawEgg(ctx: Ctx, x: number, y: number, size: number, look: CharacterLook) {
  const wTop = size * 0.42;
  const wBot = size * 0.58;
  const h = size * 0.92;
  // the silhouette is modelled on half-widths of 0.62 x these, so the egg stays egg-shaped
  const halfTop = wTop * 0.78;
  const half = wBot * 0.68;
  ctx.translate(x + look.shakeX * size, y - look.bounce * size);
  ctx.rotate(look.tilt * 0.4 + look.spin * 0.6);
  drawGroundShadow(ctx, wBot * 1.3, size, 0.18);

  const cy = -h * 0.52;
  const bottom = -size * 0.08;
  const top = cy - h * 0.48;
  const gold = "#f4c23f";

  const lift = Math.abs(Math.sin(look.legPhase) * size * 0.018);
  [-1, 1].forEach((s) => {
    limb(ctx, s * half * 0.45, bottom, s * half * 0.45, -size * 0.01 + lift, size * 0.05, gold);
    ball(ctx, s * half * 0.45, size * 0.006 + lift, size * 0.07, size * 0.034, gold);
  });

  const arm = (side: 1 | -1, angle: number, handUp: number) => {
    const len = size * 0.18;
    ctx.save();
    ctx.translate(side * half * 0.92, cy + h * 0.12);
    ctx.rotate(side * (angle - 0.25));
    limb(ctx, 0, 0, 0, len, size * 0.05, gold);
    ball(ctx, 0, len, size * (0.042 + handUp * 0.012), size * (0.042 + handUp * 0.012), "#ffd766", 0.2);
    ctx.restore();
  };
  arm(-1, look.armL, look.handLUp);
  arm(1, look.armR, look.handRUp);

  if (CHARACTER_STYLE.accessories) {
    const wave = Math.sin(look.legPhase) * size * 0.012;
    limb(ctx, 0, top + size * 0.02, wave, top - size * 0.07, size * 0.018, "#3f9f55");
    ball(ctx, wave - size * 0.045, top - size * 0.08, size * 0.05, size * 0.025, "#62cc6c", 0.3, 0.45);
    ball(ctx, wave + size * 0.045, top - size * 0.09, size * 0.055, size * 0.028, "#7fdd7a", 0.3, -0.5);
  }

  const egg = () => {
    ctx.beginPath();
    ctx.moveTo(0, top);
    ctx.bezierCurveTo(halfTop, top, half * 1.04, cy - h * 0.02, half, cy + h * 0.17);
    ctx.bezierCurveTo(half * 0.96, bottom + h * 0.08, -half * 0.96, bottom + h * 0.08, -half, cy + h * 0.17);
    ctx.bezierCurveTo(-half * 1.04, cy - h * 0.02, -halfTop, top, 0, top);
    ctx.closePath();
  };
  volume(ctx, egg, 0, cy + h * 0.02, h * 0.5, "#fff0cc", 0.24);
  gloss(ctx, -halfTop * 0.5, top + h * 0.18, wTop * 0.13, h * 0.08, 0.8, 0.55);

  // speckles
  ([[0.55, -0.22, 0.014], [0.68, -0.1, 0.009], [-0.66, 0.2, 0.012], [-0.5, 0.29, 0.008]] as const).forEach(([dx, dy, r]) =>
    oval(ctx, half * dx, cy + h * dy, size * r, size * r, "rgba(214,160,70,0.45)"),
  );

  const eyeY = cy + h * 0.08;
  const discR = size * 0.12;
  const eyeDX = half * 0.44;
  cheekBlush(ctx, -eyeDX * 1.55, eyeY + discR * 0.95, half * 0.16, h * 0.03);
  cheekBlush(ctx, eyeDX * 1.55, eyeY + discR * 0.95, half * 0.16, h * 0.03);
  drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, discR, look, "#7fdc8e", "#1c3d24");
  drawBrows(ctx, -eyeDX, eyeDX, eyeY - discR * 1.05, discR, look, "#c4902c");
  drawMouth(ctx, 0, eyeY + discR * 1.12, size * 0.048, look, "#b5651d");
  sweatDrop(ctx, half * 1.05, cy - h * 0.2, size, look.sweat);
}

/* =============================================================================
 * 💡 BRIGHT BULB: glass dome on a metal screw base, glowing filament, rays.
 * ========================================================================== */

function drawBulb(ctx: Ctx, x: number, y: number, size: number, look: CharacterLook) {
  const w = size * 0.68;
  const h = size * 0.88;
  ctx.translate(x + look.shakeX * size, y - look.bounce * size);
  ctx.rotate(look.tilt * 0.4 + look.spin * 0.6);
  drawGroundShadow(ctx, w * 1.1, size, 0.18);

  const pulse = 0.6 + 0.4 * Math.sin(look.legPhase * 1.4 + look.spin * 2);
  const bottom = -size * 0.02;
  const baseTop = bottom - h * 0.16;
  const cy = -h * 0.5;
  const top = cy - h * 0.46;

  const halo = ctx.createRadialGradient(0, cy, size * 0.05, 0, cy, w * 1.25);
  const a = 0.45 + pulse * 0.25 + (look.mouthOpen > 0.5 ? 0.15 : 0);
  halo.addColorStop(0, `rgba(255,232,120,${a})`);
  halo.addColorStop(1, "rgba(255,232,120,0)");
  oval(ctx, 0, cy, w * 1.25, w * 1.25, halo);

  const brass = "#dcae45";
  const lift = Math.abs(Math.sin(look.legPhase) * size * 0.02);
  [-1, 1].forEach((s) => {
    limb(ctx, s * w * 0.18, bottom - size * 0.02, s * w * 0.18, -size * 0.008 + lift, size * 0.05, brass);
    ball(ctx, s * w * 0.18, size * 0.006 + lift, size * 0.068, size * 0.033, brass);
  });
  const arm = (side: 1 | -1, angle: number, handUp: number) => {
    const len = size * 0.18;
    ctx.save();
    ctx.translate(side * w * 0.5, cy + h * 0.1);
    ctx.rotate(side * (angle - 0.25));
    limb(ctx, 0, 0, 0, len, size * 0.05, brass);
    ball(ctx, 0, len, size * (0.042 + handUp * 0.012), size * (0.042 + handUp * 0.012), "#ffe27a", 0.2);
    ctx.restore();
  };
  arm(-1, look.armL, look.handLUp);
  arm(1, look.armR, look.handRUp);

  // screw base
  ball(ctx, 0, bottom - h * 0.015, w * 0.17, h * 0.035, "#7c7f8c");
  for (let i = 3; i >= 0; i--) {
    const ty = baseTop + h * 0.032 * i;
    const tw = w * (0.3 - i * 0.022);
    const metal = ctx.createLinearGradient(-tw, 0, tw, 0);
    metal.addColorStop(0, "#8d909c");
    metal.addColorStop(0.3, "#f2f3f7");
    metal.addColorStop(0.65, "#a9acb8");
    metal.addColorStop(1, "#6c6f7c");
    oval(ctx, 0, ty + h * 0.018, tw, h * 0.022, metal);
  }

  const glass = () => {
    ctx.beginPath();
    ctx.moveTo(-w * 0.32, baseTop + h * 0.02);
    ctx.bezierCurveTo(-w * 0.62, baseTop - h * 0.14, -w * 0.62, cy - h * 0.1, -w * 0.5, cy - h * 0.28);
    ctx.bezierCurveTo(-w * 0.36, cy - h * 0.5, -w * 0.16, top, 0, top);
    ctx.bezierCurveTo(w * 0.16, top, w * 0.36, cy - h * 0.5, w * 0.5, cy - h * 0.28);
    ctx.bezierCurveTo(w * 0.62, cy - h * 0.1, w * 0.62, baseTop - h * 0.14, w * 0.32, baseTop + h * 0.02);
    ctx.closePath();
  };
  volume(ctx, glass, 0, cy, w * 0.66, "#ffdf66", 0.18);

  // glowing filament, up on the forehead so it never crosses the face
  const fy = cy - h * 0.23;
  const glowG = ctx.createRadialGradient(0, fy, 0, 0, fy, w * 0.3);
  glowG.addColorStop(0, `rgba(255,255,235,${0.7 + pulse * 0.3})`);
  glowG.addColorStop(1, "rgba(255,255,235,0)");
  oval(ctx, 0, fy, w * 0.3, w * 0.3, glowG);
  ctx.strokeStyle = "#f28c18";
  ctx.lineWidth = size * 0.016;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(-w * 0.13, fy + h * 0.035);
  [-0.09, -0.045, 0, 0.045, 0.09, 0.13].forEach((px, i) => ctx.lineTo(w * px, fy + h * (i % 2 ? 0.035 : -0.035)));
  ctx.stroke();
  gloss(ctx, -w * 0.31, cy - h * 0.25, w * 0.07, h * 0.11, 0.8, 0.5);

  if (look.mouth === "big" || pulse > 0.75) {
    ctx.save();
    ctx.globalAlpha = look.mouthOpen > 0.4 ? 0.95 : 0.4 + pulse * 0.4;
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * TAU + look.spin * 2;
      const r1 = w * 0.72;
      const r2 = w * (i % 2 ? 0.84 : 0.93);
      const oy = cy - h * 0.1;
      limb(ctx, Math.cos(ang) * r1, oy + Math.sin(ang) * r1 * 0.7, Math.cos(ang) * r2, oy + Math.sin(ang) * r2 * 0.7, size * 0.018, "#ffd23f");
    }
    ctx.restore();
    sparkle(ctx, w * 0.56, top + h * 0.04, size * 0.035, look.spin * 3, "#fff6c8");
  }

  const eyeY = cy + h * 0.04;
  const discR = size * 0.125;
  const eyeDX = w * 0.23;
  cheekBlush(ctx, -w * 0.39, eyeY + discR * 0.9, w * 0.085, h * 0.03);
  cheekBlush(ctx, w * 0.39, eyeY + discR * 0.9, w * 0.085, h * 0.03);
  drawExpressiveEyes(ctx, -eyeDX, eyeDX, eyeY, discR, look, "#6fb4f5", "#1a2c52");
  drawBrows(ctx, -eyeDX, eyeDX, eyeY - discR * 1.02, discR, look, "#c4861f");
  drawMouth(ctx, 0, eyeY + discR * 1.08, size * 0.05, look, "#a8561a");
  sweatDrop(ctx, w * 0.58, cy - h * 0.3, size, look.sweat);
}