import type { RenderState } from "./timeline";

/* Premium 3D-style owl mascot with a graduation cap, drawn procedurally so that
 * preview and export share one character definition. */

export interface OwlLook {
  bounce: number;
  tilt: number;
  armL: number; // shoulder angle in radians (0 = down)
  armR: number;
  handLUp: number;
  handRUp: number;
  eyeOpen: number;
  eyeScale: number;
  pupilX: number;
  pupilY: number;
  browL: number;
  browR: number;
  mouth: "smile" | "big" | "o" | "small" | "wavy" | "grin";
  mouthOpen: number;
  sweat: number;
  shakeX: number;
  legPhase: number;
  spin: number;
  /** Current pose, so the owl can choose a matching wing gesture. */
  gesture?: RenderState["pose"];
}

const TAU = Math.PI * 2;

export function poseToLook(s: RenderState, t: number): OwlLook {
  const idleB = Math.sin(t * 3.1) * 0.5 + 0.5;
  const blink = Math.sin(t * 1.7) > 0.985 || Math.sin(t * 2.9 + 1.3) > 0.99 ? 0.1 : 1;
  const look: OwlLook = {
    bounce: idleB * 0.02,
    tilt: Math.sin(t * 1.4) * 0.03,
    armL: 0.25 + Math.sin(t * 2.4) * 0.06,
    armR: 0.25 + Math.sin(t * 2.4 + 1) * 0.06,
    handLUp: 0,
    handRUp: 0,
    eyeOpen: blink,
    eyeScale: 1,
    pupilX: 0,
    pupilY: 0,
    browL: 0,
    browR: 0,
    mouth: "smile",
    mouthOpen: 0,
    sweat: s.sweat,
    shakeX: s.shake ? Math.sin(t * 34) * s.shake * 0.012 : 0,
    legPhase: 0,
    spin: 0,
    gesture: s.pose,
  };

  switch (s.lookAt) {
    case "viewer":
      look.pupilX = Math.sin(t * 0.7) * 0.08;
      break;
    case "board":
      look.pupilX = -0.45;
      break;
    case "up":
      look.pupilY = -0.4;
      look.pupilX = -0.2;
      break;
    case "A":
      look.pupilX = -0.5;
      look.pupilY = -0.15;
      break;
    case "B":
      look.pupilX = -0.3;
      look.pupilY = -0.15;
      break;
    case "C":
      look.pupilX = -0.5;
      look.pupilY = 0.25;
      break;
    case "D":
      look.pupilX = -0.3;
      look.pupilY = 0.25;
      break;
  }

  switch (s.pose) {
    case "walk":
      look.legPhase = t * 9;
      look.bounce = Math.abs(Math.sin(t * 9)) * 0.05;
      look.armL = 0.5 + Math.sin(t * 9) * 0.5;
      look.armR = 0.5 - Math.sin(t * 9) * 0.5;
      break;
    case "wave":
      look.armR = 2.3 + Math.sin(t * 9) * 0.35;
      look.handRUp = 1;
      look.mouth = "big";
      look.bounce = Math.abs(Math.sin(t * 4)) * 0.035;
      break;
    case "point-board":
    case "point-option":
      look.armR = 1.75;
      look.handRUp = 1;
      look.mouth = "small";
      look.browL = -0.1;
      look.bounce = Math.abs(Math.sin(t * 4.2)) * 0.02;
      break;
    case "think":
      look.armR = 2.05;
      look.handRUp = 1;
      look.browL = 0.28;
      look.browR = 0.14;
      look.mouth = "wavy";
      look.pupilY = -0.35;
      break;
    case "confident":
      look.armL = 1.35;
      look.armR = 1.35;
      look.mouth = "grin";
      look.tilt = 0.09;
      look.bounce = Math.abs(Math.sin(t * 3.4)) * 0.03;
      break;
    case "unsure":
      look.browL = -0.26;
      look.browR = -0.26;
      look.eyeScale = 1.12;
      look.mouth = "wavy";
      look.legPhase = t * 12;
      break;
    case "nervous":
      look.armL = 1.9;
      look.armR = 1.9;
      look.handLUp = 1;
      look.handRUp = 1;
      look.browL = -0.3;
      look.browR = -0.3;
      look.eyeScale = 1.2;
      look.mouth = "wavy";
      break;
    case "shocked":
      look.armL = 2.7;
      look.armR = 2.7;
      look.handLUp = 1;
      look.handRUp = 1;
      look.eyeScale = 1.6;
      look.browL = -0.45;
      look.browR = -0.45;
      look.mouth = "o";
      look.mouthOpen = 1;
      look.bounce = Math.abs(Math.sin(t * 12)) * 0.05;
      break;
    case "celebrate":
      look.armL = 2.55 + Math.sin(t * 10) * 0.25;
      look.armR = 2.55 - Math.sin(t * 10) * 0.25;
      look.handLUp = 1;
      look.handRUp = 1;
      look.mouth = "big";
      look.mouthOpen = 0.6;
      look.bounce = Math.abs(Math.sin(t * 7)) * 0.1;
      look.spin = Math.sin(t * 3) * 0.08;
      break;
    case "clap": {
      const c = Math.abs(Math.sin(t * 11));
      look.armL = 1.5 + c * 0.4;
      look.armR = 1.5 + c * 0.4;
      look.handLUp = 1;
      look.handRUp = 1;
      look.mouth = "big";
      look.bounce = Math.abs(Math.sin(t * 5.5)) * 0.05;
      break;
    }
    default:
      look.mouth = "smile";
  }

  if (s.speaking) {
    const v = (Math.sin(t * 17) + Math.sin(t * 26.4) * 0.6) * 0.5 + 0.5;
    look.mouthOpen = Math.max(look.mouthOpen, 0.15 + v * 0.75);
    look.mouth = look.mouth === "smile" ? "big" : look.mouth;
    look.browL += Math.sin(t * 5) * 0.06;
    look.browR += Math.sin(t * 5 + 0.7) * 0.06;
  }

  if (s.reaction === "curious") look.tilt += 0.13;
  if (s.reaction === "shy") look.tilt -= 0.1;
  if (s.reaction === "sleepy") look.eyeOpen = Math.min(look.eyeOpen, 0.5);
  return look;
}

/* ------------------------------ owl artwork ------------------------------ */
/* All shapes below are in "owl units": the feet are at (0, 0), the body is 1
 * unit tall and negative y is up. */

const C = {
  light: "#d9bcff",
  mid: "#9c6ae8",
  dark: "#5b32a8",
  deep: "#3a1d75",
  cream: "#fff8ea",
  tan: "#f4d5ac",
  gold: "#ffd35a",
  orange: "#f59a1b",
  navy: "#241a4d",
};

function radial(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  stops: [number, string][],
  fx = x,
  fy = y,
) {
  const g = ctx.createRadialGradient(fx, fy, 0, x, y, r);
  stops.forEach(([at, color]) => g.addColorStop(at, color));
  return g;
}

function vertical(ctx: CanvasRenderingContext2D, y0: number, y1: number, top: string, bottom: string) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  return g;
}

function oval(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, angle = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, TAU);
}

/** Round head flowing into a plump body. */
function bodyPath(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(0, -0.99);
  ctx.bezierCurveTo(0.26, -0.995, 0.43, -0.86, 0.425, -0.67);
  ctx.bezierCurveTo(0.42, -0.56, 0.385, -0.52, 0.405, -0.4);
  ctx.bezierCurveTo(0.45, -0.17, 0.29, -0.06, 0, -0.06);
  ctx.bezierCurveTo(-0.29, -0.06, -0.45, -0.17, -0.405, -0.4);
  ctx.bezierCurveTo(-0.385, -0.52, -0.42, -0.56, -0.425, -0.67);
  ctx.bezierCurveTo(-0.43, -0.86, -0.26, -0.995, 0, -0.99);
  ctx.closePath();
}

/** Heart-shaped owl face. */
function facePath(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(0, -0.825);
  ctx.bezierCurveTo(0.08, -0.945, 0.365, -0.93, 0.36, -0.7);
  ctx.bezierCurveTo(0.358, -0.53, 0.2, -0.44, 0, -0.425);
  ctx.bezierCurveTo(-0.2, -0.44, -0.358, -0.53, -0.36, -0.7);
  ctx.bezierCurveTo(-0.365, -0.93, -0.08, -0.945, 0, -0.825);
  ctx.closePath();
}

function drawFoot(ctx: CanvasRenderingContext2D, x: number, swing: number) {
  const fx = x + swing * 0.8;
  ctx.lineCap = "round";
  ctx.strokeStyle = C.orange;
  ctx.lineWidth = 0.055;
  ctx.beginPath();
  ctx.moveTo(x, -0.13);
  ctx.lineTo(fx, -0.03);
  ctx.stroke();
  [-1, 0, 1].forEach((i) => {
    const tx = fx + i * 0.058;
    const ty = -0.008 + (i === 0 ? 0.008 : 0);
    ctx.strokeStyle = "#e8840f";
    ctx.lineWidth = 0.046;
    ctx.beginPath();
    ctx.moveTo(fx, -0.032);
    ctx.lineTo(tx, ty);
    ctx.stroke();
    ctx.strokeStyle = "#ffbe45";
    ctx.lineWidth = 0.026;
    ctx.beginPath();
    ctx.moveTo(fx, -0.037);
    ctx.lineTo(tx, ty - 0.006);
    ctx.stroke();
  });
}

/** Layered ear tuft; `side` is -1 (left) or 1 (right). */
function drawTuft(ctx: CanvasRenderingContext2D, side: number) {
  ctx.save();
  ctx.scale(side, 1);
  const feather = (tipX: number, tipY: number, baseX: number, baseY: number, fill: string | CanvasGradient) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(baseX - 0.13, baseY - 0.03);
    ctx.quadraticCurveTo(tipX - 0.14, tipY + 0.005, tipX, tipY);
    ctx.quadraticCurveTo(tipX - 0.01, tipY + 0.12, baseX + 0.02, baseY + 0.1);
    ctx.closePath();
    ctx.fill();
  };
  feather(0.47, -0.95, 0.33, -0.89, C.deep);
  feather(0.43, -1.06, 0.29, -0.92, vertical(ctx, -1.06, -0.82, C.mid, C.dark));
  feather(0.37, -1.01, 0.27, -0.92, "rgba(217,188,255,0.55)");
  ctx.restore();
}

/**
 * One wing, hanging from the shoulder. `angle` is how far it is lifted:
 * positive swings away from the body, negative folds across the chest.
 */
function drawWing(ctx: CanvasRenderingContext2D, side: number, angle: number, spread: number, reach = true) {
  const out = reach ? Math.max(0, Math.min(1, (angle - 1.2) / 1)) * 0.085 : 0;
  ctx.save();
  ctx.translate(side * (0.315 + out), -0.47);
  ctx.scale(side, 1); // draw both wings as a right wing, mirrored
  ctx.rotate(-angle);

  const shape = () => {
    ctx.beginPath();
    ctx.moveTo(-0.045, -0.035);
    ctx.bezierCurveTo(0.09, -0.07, 0.17, 0.09, 0.135, 0.235);
    // three rounded flight feathers, which fan out when the wing is raised
    ctx.quadraticCurveTo(0.14 + spread * 0.04, 0.315, 0.075, 0.29);
    ctx.quadraticCurveTo(0.075 + spread * 0.02, 0.385, 0.015, 0.32);
    ctx.quadraticCurveTo(-0.025, 0.38 + spread * 0.015, -0.055, 0.285);
    ctx.bezierCurveTo(-0.105, 0.18, -0.095, 0.02, -0.045, -0.035);
    ctx.closePath();
  };

  // soft contact shadow separates the wing from the body
  ctx.save();
  ctx.translate(-0.018, 0.014);
  shape();
  ctx.fillStyle = "rgba(35,12,80,0.28)";
  ctx.fill();
  ctx.restore();

  shape();
  const g = ctx.createLinearGradient(-0.08, -0.03, 0.14, 0.36);
  g.addColorStop(0, C.mid);
  g.addColorStop(0.55, "#7a47cb");
  g.addColorStop(1, C.deep);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = "rgba(58,29,117,0.7)";
  ctx.lineWidth = 0.008;
  ctx.stroke();

  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(230,210,255,0.55)";
  ctx.lineWidth = 0.011;
  [
    [0.085, 0.12, 0.075, 0.245],
    [0.025, 0.15, 0.015, 0.275],
    [-0.035, 0.13, -0.04, 0.235],
  ].forEach(([x0, y0, x1, y1]) => {
    ctx.beginPath();
    ctx.moveTo(x0!, y0!);
    ctx.quadraticCurveTo(x0! + 0.012, (y0! + y1!) / 2, x1!, y1!);
    ctx.stroke();
  });
  // shoulder highlight
  oval(ctx, 0.015, 0.035, 0.055, 0.04, 0.6);
  ctx.fillStyle = "rgba(255,255,255,0.2)";
  ctx.fill();
  ctx.restore();
}

/** Wing angles for each pose. Poses not listed use the shared arm values. */
function wingAngles(look: OwlLook): [left: number, right: number] {
  switch (look.gesture) {
    case "point-board":
    case "point-option":
      return [2.15, 0.2]; // left wing points toward the question and answers
    case "think":
      return [0.2, -1.55]; // wing tucked under the chin
    case "clap": {
      const fold = -(0.85 + (look.armL - 1.5) * 1.4);
      return [fold, fold];
    }
    case "nervous":
      return [-0.8 + look.shakeX * 8, -0.8 - look.shakeX * 8]; // huddled to the chest
    case "confident":
      return [0.75, 0.75];
    default:
      return [look.armL - 0.1, look.armR - 0.1];
  }
}

function drawEye(ctx: CanvasRenderingContext2D, side: number, look: OwlLook) {
  const x = side * 0.165;
  const y = -0.672;
  // Surprise widens the eye a little and shrinks the pupil.
  const r = 0.116 * (1 + (look.eyeScale - 1) * 0.3);
  const pupilScale = look.eyeScale > 1.3 ? 0.78 : 1;

  // socket ring
  oval(ctx, x, y, r + 0.014, r + 0.014);
  ctx.fillStyle = vertical(ctx, y - r, y + r, C.dark, C.mid);
  ctx.fill();

  if (look.eyeOpen <= 0.3) {
    oval(ctx, x, y, r, r);
    ctx.fillStyle = vertical(ctx, y - r, y + r, "#f7e3c4", C.cream);
    ctx.fill();
    ctx.strokeStyle = C.deep;
    ctx.lineWidth = 0.022;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(x, y - r * 0.35, r * 0.7, Math.PI * 0.18, Math.PI * 0.82);
    ctx.stroke();
    return;
  }

  ctx.save();
  oval(ctx, x, y, r, r);
  ctx.fillStyle = radial(ctx, x, y, r, [
    [0, "#ffffff"],
    [0.75, "#ffffff"],
    [1, "#dcd3f2"],
  ]);
  ctx.fill();
  ctx.clip();

  const ix = x + look.pupilX * r * 0.5;
  const iy = y + look.pupilY * r * 0.5 + r * 0.04;
  const ir = r * 0.7 * pupilScale;
  oval(ctx, ix, iy, ir, ir);
  ctx.fillStyle = radial(
    ctx,
    ix,
    iy,
    ir,
    [
      [0, "#ffc94d"],
      [0.65, "#e8860c"],
      [1, "#7a3b06"],
    ],
    ix,
    iy + ir * 0.45,
  );
  ctx.fill();
  oval(ctx, ix, iy, ir * 0.66, ir * 0.66);
  ctx.fillStyle = "#170c2e";
  ctx.fill();

  // catchlights
  ctx.fillStyle = "#ffffff";
  oval(ctx, ix - ir * 0.34, iy - ir * 0.36, ir * 0.27, ir * 0.3, -0.5);
  ctx.fill();
  oval(ctx, ix + ir * 0.34, iy + ir * 0.3, ir * 0.11, ir * 0.11);
  ctx.fill();

  // shade cast by the upper lid
  ctx.fillStyle = vertical(ctx, y - r, y - r * 0.3, "rgba(60,30,110,0.32)", "rgba(60,30,110,0)");
  ctx.fillRect(x - r, y - r, r * 2, r);

  // half-closed lid (sleepy)
  if (look.eyeOpen < 0.98) {
    const lid = y - r + (1 - look.eyeOpen) * r * 2;
    ctx.fillStyle = "#b18ae6";
    ctx.fillRect(x - r, y - r, r * 2, lid - (y - r));
    ctx.fillStyle = C.dark;
    ctx.fillRect(x - r, lid - 0.012, r * 2, 0.012);
  }
  ctx.restore();
}

function drawBrow(ctx: CanvasRenderingContext2D, side: number, brow: number) {
  ctx.save();
  ctx.translate(side * 0.175, -0.842 - brow * 0.035);
  ctx.rotate(brow * side * 0.8);
  ctx.scale(side, 1);
  ctx.fillStyle = C.deep;
  ctx.beginPath();
  ctx.moveTo(-0.095, 0.006);
  ctx.quadraticCurveTo(0.005, -0.062, 0.125, -0.022);
  ctx.quadraticCurveTo(0.012, -0.024, -0.095, 0.006);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** The beak is the only mouth: expression comes from its shape. */
function drawBeak(ctx: CanvasRenderingContext2D, look: OwlLook) {
  const open = look.mouth === "o" ? 1 : look.mouthOpen;
  const wide = look.mouth === "big" || look.mouth === "grin" ? 1.14 : look.mouth === "o" ? 0.85 : 1;
  const w = 0.058 * wide;

  ctx.save();
  ctx.translate(0, -0.578);
  if (look.mouth === "wavy") ctx.rotate(0.12);

  if (open > 0.1) {
    const depth = 0.045 + open * 0.085;
    ctx.beginPath();
    ctx.moveTo(-w * 0.85, 0.012);
    ctx.bezierCurveTo(-w * 0.75, depth, w * 0.75, depth, w * 0.85, 0.012);
    ctx.closePath();
    ctx.fillStyle = "#7c1f3d";
    ctx.fill();
    ctx.save();
    ctx.clip();
    oval(ctx, 0, depth * 0.82, w * 0.55, depth * 0.3);
    ctx.fillStyle = "#ff7f9b";
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "#d9740c";
    ctx.lineWidth = 0.014;
    ctx.beginPath();
    ctx.moveTo(-w * 0.85, 0.012);
    ctx.bezierCurveTo(-w * 0.75, depth, w * 0.75, depth, w * 0.85, 0.012);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(-w, 0);
  ctx.bezierCurveTo(-w * 0.6, -0.034, w * 0.6, -0.034, w, 0);
  ctx.quadraticCurveTo(w * 0.42, 0.018, 0, 0.062);
  ctx.quadraticCurveTo(-w * 0.42, 0.018, -w, 0);
  ctx.closePath();
  ctx.fillStyle = vertical(ctx, -0.03, 0.06, "#ffe08a", C.orange);
  ctx.fill();
  ctx.strokeStyle = "rgba(160,80,10,0.55)";
  ctx.lineWidth = 0.006;
  ctx.stroke();
  oval(ctx, -w * 0.28, -0.008, w * 0.3, 0.008, -0.25);
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.fill();
  ctx.restore();
}

function drawCap(ctx: CanvasRenderingContext2D, look: OwlLook) {
  ctx.save();
  ctx.translate(0.015, -1.005);
  ctx.rotate(0.05);

  // head band
  ctx.beginPath();
  ctx.moveTo(-0.18, -0.02);
  ctx.quadraticCurveTo(-0.19, 0.055, -0.17, 0.065);
  ctx.quadraticCurveTo(0, 0.03, 0.17, 0.065);
  ctx.quadraticCurveTo(0.19, 0.055, 0.18, -0.02);
  ctx.closePath();
  ctx.fillStyle = vertical(ctx, -0.02, 0.065, "#1a1238", "#3d2f74");
  ctx.fill();

  const board = (drop: number) => {
    ctx.beginPath();
    ctx.moveTo(-0.3, -0.03 + drop);
    ctx.lineTo(0, -0.11 + drop);
    ctx.lineTo(0.3, -0.03 + drop);
    ctx.lineTo(0, 0.04 + drop);
    ctx.closePath();
  };
  ctx.lineJoin = "round";
  ctx.lineWidth = 0.014;
  board(0.022); // thickness
  ctx.fillStyle = "#120c2b";
  ctx.strokeStyle = "#120c2b";
  ctx.fill();
  ctx.stroke();
  board(0);
  const g = ctx.createLinearGradient(-0.3, -0.1, 0.3, 0.04);
  g.addColorStop(0, "#5a48a0");
  g.addColorStop(0.45, "#35286c");
  g.addColorStop(1, C.navy);
  ctx.fillStyle = g;
  ctx.strokeStyle = "#6e5bb8";
  ctx.fill();
  ctx.lineWidth = 0.007;
  ctx.stroke();

  // tassel, swinging with the owl's movement
  const swing = look.tilt * 0.5 + look.spin * 0.8 + look.bounce * 0.3;
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 0.014;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -0.038);
  ctx.quadraticCurveTo(0.17, -0.05, 0.255, -0.012);
  ctx.quadraticCurveTo(0.285, 0.02, 0.28 + swing * 0.3, 0.075);
  ctx.stroke();
  oval(ctx, 0, -0.038, 0.028, 0.018);
  ctx.fillStyle = C.gold;
  ctx.fill();
  ctx.translate(0.28 + swing * 0.3, 0.075);
  ctx.rotate(-swing);
  ctx.beginPath();
  ctx.moveTo(-0.014, 0);
  ctx.lineTo(-0.033, 0.085);
  ctx.quadraticCurveTo(0, 0.102, 0.033, 0.085);
  ctx.lineTo(0.014, 0);
  ctx.closePath();
  ctx.fillStyle = vertical(ctx, 0, 0.095, C.gold, "#e99a14");
  ctx.fill();
  oval(ctx, 0, 0.003, 0.022, 0.016);
  ctx.fillStyle = "#fff0b0";
  ctx.fill();
  ctx.restore();
}

function drawBody(ctx: CanvasRenderingContext2D) {
  // base volume, lit from the upper left
  bodyPath(ctx);
  ctx.fillStyle = radial(
    ctx,
    0,
    -0.5,
    0.66,
    [
      [0, C.light],
      [0.42, C.mid],
      [0.82, "#7443c6"],
      [1, C.dark],
    ],
    -0.19,
    -0.76,
  );
  ctx.fill();

  ctx.save();
  bodyPath(ctx);
  ctx.clip();

  // shade under the chin and at the base
  ctx.fillStyle = vertical(ctx, -0.22, -0.05, "rgba(45,18,95,0)", "rgba(45,18,95,0.45)");
  ctx.fillRect(-0.5, -0.22, 1, 0.2);

  // soft feathers along the flanks
  ctx.strokeStyle = "rgba(236,220,255,0.22)";
  ctx.lineWidth = 0.013;
  ctx.lineCap = "round";
  [-1, 1].forEach((side) => {
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 2; col++) {
        ctx.beginPath();
        ctx.arc(side * (0.29 + col * 0.09 - (row % 2) * 0.03), -0.44 + row * 0.085, 0.038, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      }
    }
  });

  // warm rim light down the right edge, cool gleam on the crown
  ctx.lineWidth = 0.045;
  const rim = ctx.createLinearGradient(-0.45, 0, 0.45, 0);
  rim.addColorStop(0, "rgba(190,225,255,0.55)");
  rim.addColorStop(0.3, "rgba(190,225,255,0)");
  rim.addColorStop(0.7, "rgba(255,150,210,0)");
  rim.addColorStop(1, "rgba(255,165,215,0.75)");
  ctx.strokeStyle = rim;
  bodyPath(ctx);
  ctx.stroke();
  oval(ctx, -0.21, -0.9, 0.13, 0.05, -0.55);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fill();
  ctx.restore();

  // fine outline keeps the silhouette crisp on busy backgrounds
  bodyPath(ctx);
  ctx.strokeStyle = "rgba(48,22,100,0.55)";
  ctx.lineWidth = 0.01;
  ctx.stroke();
}

function drawBelly(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(0, -0.475);
  ctx.bezierCurveTo(0.19, -0.49, 0.29, -0.34, 0.265, -0.22);
  ctx.bezierCurveTo(0.24, -0.1, 0.11, -0.08, 0, -0.08);
  ctx.bezierCurveTo(-0.11, -0.08, -0.24, -0.1, -0.265, -0.22);
  ctx.bezierCurveTo(-0.29, -0.34, -0.19, -0.49, 0, -0.475);
  ctx.closePath();
  ctx.fillStyle = radial(
    ctx,
    0,
    -0.27,
    0.3,
    [
      [0, "#ffffff"],
      [0.55, C.cream],
      [1, C.tan],
    ],
    -0.06,
    -0.34,
  );
  ctx.fill();

  ctx.strokeStyle = "rgba(196,138,86,0.45)";
  ctx.lineWidth = 0.013;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  [
    [-0.09, -0.35],
    [0.09, -0.35],
    [-0.15, -0.26],
    [0, -0.26],
    [0.15, -0.26],
    [-0.085, -0.17],
    [0.085, -0.17],
  ].forEach(([x, y]) => {
    ctx.beginPath();
    ctx.moveTo(x! - 0.032, y!);
    ctx.quadraticCurveTo(x!, y! + 0.045, x! + 0.032, y!);
    ctx.stroke();
  });
}

function drawFace(ctx: CanvasRenderingContext2D, look: OwlLook) {
  // dark frame, then the cream face on top
  ctx.save();
  ctx.translate(0, -0.69);
  ctx.scale(1.07, 1.075);
  ctx.translate(0, 0.69);
  facePath(ctx);
  ctx.fillStyle = vertical(ctx, -0.92, -0.44, C.deep, "#8452d4");
  ctx.fill();
  ctx.restore();

  facePath(ctx);
  ctx.fillStyle = radial(
    ctx,
    0,
    -0.68,
    0.4,
    [
      [0, "#ffffff"],
      [0.6, C.cream],
      [1, C.tan],
    ],
    0,
    -0.64,
  );
  ctx.fill();

  [-1, 1].forEach((side) => {
    drawEye(ctx, side, look);
    drawBrow(ctx, side, side === -1 ? look.browL : look.browR);
    // blush
    const cx = side * 0.265;
    oval(ctx, cx, -0.535, 0.07, 0.045);
    ctx.fillStyle = radial(ctx, cx, -0.535, 0.07, [
      [0, "rgba(255,105,145,0.65)"],
      [1, "rgba(255,105,145,0)"],
    ]);
    ctx.fill();
  });

  drawBeak(ctx, look);
}

function drawSweat(ctx: CanvasRenderingContext2D, look: OwlLook) {
  if (look.sweat <= 0) return;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, look.sweat);
  [-1, 1].forEach((side, i) => {
    const x = side * 0.43;
    const y = -0.8 + i * 0.07 + Math.abs(look.shakeX) * 2;
    ctx.beginPath();
    ctx.moveTo(x, y - 0.055);
    ctx.bezierCurveTo(x + 0.045, y, x + 0.035, y + 0.04, x, y + 0.04);
    ctx.bezierCurveTo(x - 0.035, y + 0.04, x - 0.045, y, x, y - 0.055);
    ctx.fillStyle = vertical(ctx, y - 0.055, y + 0.04, "#d8f4ff", "#4bb4f5");
    ctx.fill();
    oval(ctx, x - 0.012, y + 0.008, 0.007, 0.012);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
  });
  ctx.restore();
}

/** Draw the owl. (x, y) is the point where the feet touch the floor. */
export function drawOwl(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number, // body height
  look: OwlLook,
) {
  ctx.save();
  ctx.translate(x + look.shakeX * size, y);
  ctx.scale(size, size);

  // The floor shadow stays down and shrinks while the owl hops.
  const lift = Math.min(1, look.bounce * 8);
  oval(ctx, 0, 0.008, 0.42 - lift * 0.08, 0.052 - lift * 0.012);
  ctx.fillStyle = `rgba(20,8,50,${0.26 - lift * 0.09})`;
  ctx.fill();

  ctx.translate(0, -look.bounce);
  ctx.rotate(look.tilt * 0.6 + look.spin);
  const stretch = look.bounce * 0.3; // subtle squash and stretch
  ctx.scale(1 - stretch, 1 + stretch);

  const swing = Math.sin(look.legPhase) * 0.05;
  drawFoot(ctx, -0.135, swing);
  drawFoot(ctx, 0.135, -swing);
  drawTuft(ctx, -1);
  drawTuft(ctx, 1);
  drawBody(ctx);
  drawBelly(ctx);
  drawFace(ctx, look);
  drawCap(ctx, look);

  // Wings go last so chin and clapping gestures sit in front of the face.
  const [left, right] = wingAngles(look);
  const spread = look.handLUp || look.handRUp ? 1 : 0;
  // Pointing keeps the shoulder in, so the wing does not reach over the answers.
  const reach = look.gesture !== "point-board" && look.gesture !== "point-option";
  drawWing(ctx, -1, left, look.handLUp ? spread : 0, reach);
  drawWing(ctx, 1, right, look.handRUp ? spread : 0, reach);

  drawSweat(ctx, look);
  ctx.restore();
}