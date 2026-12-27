/* ---------------------------------------------------------------------------
 * Image Mode renderer: premium "picture round" design.
 * Everything is laid out on a 1920x1080 (16:9) or 1080x1920 (9:16) design grid
 * and scaled by `u`, so preview, 1080p, 2K and 4K all look the same.
 * ------------------------------------------------------------------------- */

import { fitTextCached, roundRect, wrapLines } from "./canvasText";
import { OPTION_KEYS, QUIZ_TYPES, type OptionKey, type Orientation, type Quiz } from "./types";
import type { RenderState } from "./timeline";

const TAU = Math.PI * 2;
const FONT = "'Baloo 2', 'Nunito', system-ui, sans-serif";
const INK = "#1d1147";
const GOLD = "#ffc93c";
const GREEN = "#1fd47e";
const CORAL = "#ff4d74";
const BADGE_COLORS = ["#f0528a", "#0fb996", "#f59e0b", "#4f7cf7"];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ImageLayout {
  portrait: boolean;
  /** One design pixel in canvas pixels. */
  u: number;
  question: Rect;
  cards: Rect[];
  /** Centre of the countdown ring / answer badge. */
  status: { x: number; y: number; r: number };
  /** Character anchor (x centre, y feet), outside the answer grid. */
  character: { x: number; y: number; size: number };
}

/** White frame around each photo, in design pixels. */
const FRAME = 10;

const DESIGN = {
  landscape: {
    w: 1920,
    h: 1080,
    question: { x: 86, y: 86, w: 1748, h: 200 },
    grid: { x: 86, y: 320, w: 1300, h: 706, gap: 26 },
    status: { x: 1624, y: 415, r: 100 },
    character: { x: 1624, y: 1040, size: 420 },
  },
  portrait: {
    w: 1080,
    h: 1920,
    question: { x: 58, y: 140, w: 964, h: 290 },
    grid: { x: 58, y: 468, w: 964, h: 900, gap: 24 },
    status: { x: 790, y: 1590, r: 135 },
    character: { x: 330, y: 1855, size: 400 },
  },
} as const;

export function getImageLayout(w: number, h: number): ImageLayout {
  const portrait = h > w;
  const d = DESIGN[portrait ? "portrait" : "landscape"];
  const u = Math.min(w / d.w, h / d.h);
  const s = (v: number) => v * u;
  const cardW = (d.grid.w - d.grid.gap) / 2;
  const cardH = (d.grid.h - d.grid.gap) / 2;

  return {
    portrait,
    u,
    question: { x: s(d.question.x), y: s(d.question.y), w: s(d.question.w), h: s(d.question.h) },
    cards: OPTION_KEYS.map((_, i) => ({
      x: s(d.grid.x + (i % 2) * (cardW + d.grid.gap)),
      y: s(d.grid.y + Math.floor(i / 2) * (cardH + d.grid.gap)),
      w: s(cardW),
      h: s(cardH),
    })),
    status: { x: s(d.status.x), y: s(d.status.y), r: s(d.status.r) },
    character: { x: s(d.character.x), y: s(d.character.y), size: s(d.character.size) },
  };
}

/** Width / height of the photo window, so the editor can show the same crop. */
export function getImagePhotoAspect(orientation: Orientation) {
  const { grid } = DESIGN[orientation];
  const cardW = (grid.w - grid.gap) / 2;
  const cardH = (grid.h - grid.gap) / 2;
  return (cardW - FRAME * 2) / (cardH - FRAME * 2);
}

/* -------------------------------- images --------------------------------- */

const imageCache = new Map<string, HTMLImageElement>();

function getCachedImage(src: string) {
  const cached = imageCache.get(src);
  if (cached) return cached;
  const image = new Image();
  image.src = src;
  imageCache.set(src, image);
  return image;
}

/** Decode all answer images up front so no frame of an export shows a placeholder. */
export async function preloadQuizImages(quiz: Quiz): Promise<void> {
  if (quiz.answerMode !== "image") return;
  await Promise.all(
    OPTION_KEYS.map(async (key) => {
      const src = quiz.imageOptions[key]?.src;
      if (!src) return;
      try {
        await getCachedImage(src).decode();
      } catch {
        // A broken image keeps its placeholder; validation and upload report it.
      }
    }),
  );
}

/* ------------------------------- helpers --------------------------------- */

function setShadow(ctx: CanvasRenderingContext2D, color: string, blur: number, offsetY = 0) {
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
  ctx.shadowOffsetY = offsetY;
}

function clearShadow(ctx: CanvasRenderingContext2D) {
  setShadow(ctx, "transparent", 0, 0);
}

function linear(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, stops: string[]) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
  return g;
}

/** Centred, auto-sized, multi-line text. */
function centeredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  maxW: number,
  maxH: number,
  startSize: number,
) {
  const fitted = fitTextCached(ctx, text, maxW, maxH, startSize);
  const size = fitted.size;
  // Balance the lines so a single word is never stranded on the last one.
  let lines = fitted.lines;
  for (let width = maxW * 0.95; lines.length > 1 && width > maxW * 0.5; width -= maxW * 0.05) {
    const next = wrapLines(ctx, text, width);
    if (next.length !== fitted.lines.length) break;
    lines = next;
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((line, i) => ctx.fillText(line, cx, cy + (i - (lines.length - 1) / 2) * size * 1.18 + size * 0.04));
}

/* ------------------------------ background ------------------------------- */

/** Colour grade over the chosen scene, so photos and type always have contrast. */
function drawBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number, u: number, t: number) {
  ctx.save();
  ctx.fillStyle = linear(ctx, 0, 0, w, h, ["rgba(55,174,230,0.84)", "rgba(255,105,180,0.82)", "rgba(243, 209, 226, 0.82)"]);
  ctx.fillRect(0, 0, w, h);

  // Slow sunburst behind the whole board.
  const cx = w / 2;
  const cy = h * 0.42;
  const reach = Math.hypot(w, h);
  ctx.fillStyle = "rgba(255,255,255,0.035)";
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU + t * 0.04;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, reach, a, a + TAU / 34);
    ctx.closePath();
    ctx.fill();
  }

  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.6);
  glow.addColorStop(0, "rgba(150,120,255,0.35)");
  glow.addColorStop(1, "rgba(150,120,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Drifting light dots. Positions are derived from the index, so exports are repeatable.
  for (let i = 0; i < 22; i++) {
    const x = ((i * 0.618034) % 1) * w;
    const y = h - ((((i * 0.381966) % 1) + t * (0.008 + (i % 5) * 0.002)) % 1) * h;
    ctx.globalAlpha = 0.08 + (i % 4) * 0.035;
    ctx.fillStyle = i % 3 === 0 ? GOLD : "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, (3 + (i % 4) * 2) * u, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* ------------------------------ title card ------------------------------- */

const headingFor = (quiz: Quiz) => QUIZ_TYPES.find((q) => q.id === quiz.quizType)?.heading ?? "GK QUIZ";

/** Big title shown while the host walks in and greets, before the question. */
function drawTitle(ctx: CanvasRenderingContext2D, quiz: Quiz, s: RenderState, l: ImageLayout) {
  const alpha = clamp01(s.boardIn) * (1 - clamp01(s.questionIn * 2));
  if (alpha <= 0) return;
  const u = l.u;
  const cx = l.portrait ? 540 * u : 736 * u;
  const cy = l.portrait ? 760 * u : 540 * u;
  const maxW = (l.portrait ? 940 : 1200) * u;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  const pop = 0.9 + 0.1 * clamp01(s.boardIn);
  ctx.scale(pop, pop);

  const { size, lines } = fitTextCached(ctx, headingFor(quiz), maxW, 420 * u, 190 * u);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  lines.forEach((line, i) => {
    const y = (i - (lines.length - 1) / 2) * size * 1.05 - 40 * u;
    setShadow(ctx, "rgba(5,0,30,0.55)", 30 * u, 16 * u);
    ctx.strokeStyle = "#170c45";
    ctx.lineWidth = size * 0.14;
    ctx.strokeText(line, 0, y);
    clearShadow(ctx);
    ctx.fillStyle = linear(ctx, 0, y - size / 2, 0, y + size / 2, ["#fff3b0", "#ffc93c", "#ff9a1f"]);
    ctx.fillText(line, 0, y);
  });

  ctx.restore();
}

/* ----------------------------- question panel ---------------------------- */

function drawPill(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  cy: number,
  u: number,
  align: "center" | "right",
  fill: [string, string],
  color: string,
  maxW: number,
) {
  const h = 64 * u;
  ctx.font = `800 ${36 * u}px ${FONT}`;
  const textW = Math.min(ctx.measureText(text).width, maxW - 60 * u);
  const w = textW + 60 * u;
  const left = align === "center" ? x - w / 2 : x - w;

  setShadow(ctx, "rgba(10,3,40,0.35)", 16 * u, 6 * u);
  ctx.fillStyle = linear(ctx, 0, cy - h / 2, 0, cy + h / 2, fill);
  roundRect(ctx, left, cy - h / 2, w, h, h / 2);
  ctx.fill();
  clearShadow(ctx);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4 * u;
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, left + w / 2, cy + 2 * u, textW);
}

function drawQuestion(ctx: CanvasRenderingContext2D, quiz: Quiz, s: RenderState, l: ImageLayout) {
  const p = clamp01(s.questionIn);
  if (p <= 0) return;
  const u = l.u;
  const q = l.question;
  const explaining = s.beat?.kind === "explanation";
  const swap = explaining && s.beat ? clamp01((s.t - s.beat.start) / 0.35) : 1;

  ctx.save();
  ctx.globalAlpha = p;
  ctx.translate(0, (1 - p) * -70 * u);

  setShadow(ctx, "rgba(8,2,35,0.5)", 40 * u, 18 * u);
  ctx.fillStyle = linear(ctx, 0, q.y, 0, q.y + q.h, ["#ffffff", "#ffffff", "#ece6ff"]);
  roundRect(ctx, q.x, q.y, q.w, q.h, 46 * u);
  ctx.fill();
  clearShadow(ctx);
  ctx.strokeStyle = explaining ? GREEN : GOLD;
  ctx.lineWidth = 7 * u;
  ctx.stroke();

  ctx.save();
  ctx.globalAlpha *= swap;
  ctx.fillStyle = INK;
  centeredText(
    ctx,
    explaining ? quiz.explanation : quiz.question,
    q.x + q.w / 2,
    q.y + q.h / 2 + 14 * u,
    q.w - 110 * u,
    q.h - 70 * u,
    (explaining ? 58 : l.portrait ? 76 : 80) * u,
  );
  ctx.restore();

  // Quiz type on the left of the top edge, difficulty on the right.
  const half = q.w / 2 - 60 * u;
  const headingText = explaining ? "Did you know?" : headingFor(quiz);
  ctx.font = `800 ${36 * u}px ${FONT}`;
  const headingW = Math.min(ctx.measureText(headingText).width, half - 60 * u) + 60 * u;
  drawPill(
    ctx,
    headingText,
    q.x + 44 * u + headingW / 2,
    q.y,
    u,
    "center",
    explaining ? ["#5cf0ac", "#1fd47e"] : ["#ffe27a", "#ffab1f"],
    INK,
    half,
  );
  ctx.restore();
}

/* ------------------------------ answer cards ----------------------------- */

function drawPhoto(ctx: CanvasRenderingContext2D, quiz: Quiz, key: OptionKey, box: Rect, u: number) {
  const option = quiz.imageOptions[key];

  ctx.fillStyle = linear(ctx, box.x, box.y, box.x, box.y + box.h, ["#f6f3ff", "#d9d0f7"]);
  ctx.fillRect(box.x, box.y, box.w, box.h);

  const image = option.src ? getCachedImage(option.src) : null;
  if (image && image.complete && image.naturalWidth) {
    // Start at 100% of the image's contained ("original") size, then allow
    // both zooming out and zooming in. Pan is only applied when zooming has
    // actually created overflow.
    const zoom = Math.max(0.5, Math.min(2.5, option.scale || 1));
    const scale = Math.min(box.w / image.naturalWidth, box.h / image.naturalHeight) * zoom;
    const dw = image.naturalWidth * scale;
    const dh = image.naturalHeight * scale;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const panX = Math.max(-40, Math.min(40, option.x)) / 80;
    const panY = Math.max(-40, Math.min(40, option.y)) / 80;
    const dx = dw > box.w ? (box.w - dw) * (0.5 - panX) : (box.w - dw) / 2;
    const dy = dh > box.h ? (box.h - dh) * (0.5 - panY) : (box.h - dh) / 2;
    ctx.drawImage(image, box.x + dx, box.y + dy, dw, dh);
    return;
  }

  ctx.fillStyle = "#8a7fb5";
  ctx.font = `800 ${46 * u}px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`Image ${key}`, box.x + box.w / 2, box.y + box.h / 2);
}

function drawCheck(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  setShadow(ctx, "rgba(0,40,20,0.45)", r * 0.4, r * 0.12);
  ctx.fillStyle = linear(ctx, x, y - r, x, y + r, ["#4cf0a3", "#0fae60"]);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
  clearShadow(ctx);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = r * 0.13;
  ctx.stroke();
  ctx.lineWidth = r * 0.22;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x - r * 0.45, y + r * 0.02);
  ctx.lineTo(x - r * 0.12, y + r * 0.34);
  ctx.lineTo(x + r * 0.48, y - r * 0.3);
  ctx.stroke();
}

function drawCard(ctx: CanvasRenderingContext2D, quiz: Quiz, s: RenderState, l: ImageLayout, index: number) {
  const key = OPTION_KEYS[index]!;
  const p = clamp01(s.optionsIn[index]!);
  if (p <= 0) return;

  const u = l.u;
  const card = l.cards[index]!;
  const isCorrect = key === quiz.correct;
  const reveal = clamp01(s.reveal);
  const win = isCorrect ? reveal : 0;
  const lose = isCorrect ? 0 : reveal;
  const reading =
    s.beat?.kind === "read-option" && s.beat.option === key ? clamp01((s.t - s.beat.start) / 0.25) : 0;
  const color = BADGE_COLORS[index]!;
  const radius = 38 * u;

  const scale =
    0.82 + 0.18 * p + Math.sin(p * Math.PI) * 0.06 + reading * 0.035 + win * (0.035 + Math.sin(s.t * 6) * 0.006) - lose * 0.025;

  ctx.save();
  ctx.globalAlpha = clamp01(p * 1.5);
  ctx.translate(card.x + card.w / 2, card.y + card.h / 2 + (1 - p) * 80 * u);
  ctx.scale(scale, scale);
  ctx.translate(-(card.x + card.w / 2), -(card.y + card.h / 2));

  // Frame and drop shadow (or coloured glow while read / revealed).
  if (win > 0) setShadow(ctx, "rgba(31,212,126,0.95)", 56 * u * win);
  else if (reading > 0) setShadow(ctx, color, 50 * u * reading);
  else setShadow(ctx, "rgba(8,2,35,0.5)", 30 * u, 14 * u);
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, card.x, card.y, card.w, card.h, radius);
  ctx.fill();
  clearShadow(ctx);

  const f = FRAME * u;
  const photo = { x: card.x + f, y: card.y + f, w: card.w - f * 2, h: card.h - f * 2 };
  ctx.save();
  roundRect(ctx, photo.x, photo.y, photo.w, photo.h, radius - f);
  ctx.clip();
  drawPhoto(ctx, quiz, key, photo, u);

  const label = quiz.imageOptions[key].label.trim();
  if (label && reveal <= 0) {
    const scrimH = 130 * u;
    const top = photo.y + photo.h - scrimH;
    ctx.fillStyle = linear(
      ctx,
      0,
      top,
      0,
      photo.y + photo.h,
      win > 0.5
        ? ["rgba(5,110,60,0)", "rgba(5,120,66,0.88)", "rgba(5,110,60,0.97)"]
        : ["rgba(14,6,45,0)", "rgba(14,6,45,0.72)", "rgba(14,6,45,0.92)"],
    );
    ctx.fillRect(photo.x, top, photo.w, scrimH);
    ctx.fillStyle = "#ffffff";
    centeredText(ctx, label, photo.x + photo.w / 2, photo.y + photo.h - 48 * u, photo.w - 48 * u, 78 * u, 50 * u);
  }

  if (lose > 0) {
    ctx.fillStyle = `rgba(20,10,55,${0.66 * lose})`;
    ctx.fillRect(photo.x, photo.y, photo.w, photo.h);
  }

  // One light sweep across the winning photo every 1.8 seconds.
  if (win >= 1) {
    const sweep = ((s.t % 1.8) / 1.8) * 2.4 - 0.7;
    const x = photo.x + photo.w * sweep;
    ctx.fillStyle = linear(ctx, x - 90 * u, photo.y, x + 90 * u, photo.y + 70 * u, [
      "rgba(255,255,255,0)",
      "rgba(255,255,255,0.38)",
      "rgba(255,255,255,0)",
    ]);
    ctx.fillRect(photo.x, photo.y, photo.w, photo.h);
  }
  ctx.restore();

  // Fine inner keyline, then the accent border.
  ctx.strokeStyle = "rgba(29,17,71,0.14)";
  ctx.lineWidth = 2 * u;
  roundRect(ctx, photo.x, photo.y, photo.w, photo.h, radius - f);
  ctx.stroke();
  if (win > 0 || reading > 0) {
    ctx.strokeStyle = win > 0 ? GREEN : color;
    ctx.lineWidth = 12 * u;
    roundRect(ctx, card.x, card.y, card.w, card.h, radius);
    ctx.stroke();
  }

  // Letter badge.
  const br = 40 * u;
  const bx = card.x + 52 * u;
  const by = card.y + 52 * u;
  ctx.globalAlpha *= 1 - lose * 0.45;
  setShadow(ctx, "rgba(8,2,35,0.45)", 14 * u, 5 * u);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(bx, by, br, 0, TAU);
  ctx.fill();
  clearShadow(ctx);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 6 * u;
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 ${48 * u}px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(key, bx, by + 3 * u);

  if (win > 0) drawCheck(ctx, card.x + card.w - 58 * u, card.y + 58 * u, 48 * u * (win + Math.sin(win * Math.PI) * 0.25));
  ctx.restore();
}

/** Background grade, title, question and the four answer cards. */
export function drawImageScene(
  ctx: CanvasRenderingContext2D,
  quiz: Quiz,
  s: RenderState,
  w: number,
  h: number,
) {
  const l = getImageLayout(w, h);
  drawBackdrop(ctx, w, h, l.u, s.t);
  drawTitle(ctx, quiz, s, l);
  drawQuestion(ctx, quiz, s, l);

  // The correct card is drawn last so its glow sits above its neighbours.
  const order = OPTION_KEYS.map((_, i) => i).sort(
    (a, b) => Number(OPTION_KEYS[a] === quiz.correct) - Number(OPTION_KEYS[b] === quiz.correct),
  );
  for (const i of order) drawCard(ctx, quiz, s, l, i);
}

/* ------------------------- countdown / answer badge ---------------------- */

export function drawImageStatus(
  ctx: CanvasRenderingContext2D,
  quiz: Quiz,
  s: RenderState,
  w: number,
  h: number,
) {
  const l = getImageLayout(w, h);
  const { x, y, r } = l.status;
  const u = l.u;
  ctx.save();
  ctx.translate(x, y);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (s.countdown != null && s.countdown > 0 && s.beat?.kind === "countdown") {
    const left = 1 - clamp01((s.t - s.beat.start) / s.beat.dur);
    const color = left > 0.4 ? GOLD : left > 0.2 ? "#ff8a2a" : CORAL;

    setShadow(ctx, "rgba(8,2,35,0.55)", 30 * u, 12 * u);
    ctx.fillStyle = "#1d1147";
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    clearShadow(ctx);

    ctx.lineWidth = r * 0.15;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.82, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.82, -Math.PI / 2, -Math.PI / 2 + TAU * left);
    ctx.stroke();

    const beat = 1.22 - Math.min(1, s.countdownPulse * 3) * 0.22;
    ctx.scale(beat, beat);
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${r * 0.98}px ${FONT}`;
    ctx.fillText(String(s.countdown), 0, r * 0.07);
  } else if (s.reveal > 0) {
    const p = clamp01(s.reveal);
    const pop = p + Math.sin(p * Math.PI) * 0.18;
    ctx.scale(pop, pop);

    setShadow(ctx, "rgba(31,212,126,0.8)", 45 * u);
    ctx.fillStyle = linear(ctx, 0, -r, 0, r, ["#4cf0a3", "#0c9c56"]);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    clearShadow(ctx);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 10 * u;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${r * 1.15}px ${FONT}`;
    ctx.fillText(quiz.correct, 0, r * 0.08);
  }
  ctx.restore();
}