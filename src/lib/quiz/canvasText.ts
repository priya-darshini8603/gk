/** Canvas helpers shared by the text-mode and image-mode renderers. */

const DEFAULT_FAMILY = "'Baloo 2', 'Nunito', system-ui, sans-serif";

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const lines: string[] = [];
  const paragraphs = text.split(/\r?\n/);

  for (const paragraph of paragraphs) {
    const words = paragraph.trim().split(/\s+/).filter(Boolean);
    let line = "";
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width <= maxW) {
        line = next;
        continue;
      }
      if (line) lines.push(line);
      line = "";
      for (const character of word) {
        const part = line + character;
        if (line && ctx.measureText(part).width > maxW) {
          lines.push(line);
          line = character;
        } else line = part;
      }
    }
    if (line) lines.push(line);
    if (!words.length) lines.push("");
  }
  return lines.length ? lines : [""];
}

function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxW: number,
  maxH: number,
  startSize: number,
  weight: string,
  family: string,
) {
  const minSize = Math.min(12, startSize);
  let size = startSize;
  let lines: string[] = [];
  for (; size >= minSize; size -= 1) {
    ctx.font = `${weight} ${size}px ${family}`;
    lines = wrapLines(ctx, text, maxW);
    if (lines.length * size * 1.22 <= maxH) break;
  }
  while (size > 4) {
    ctx.font = `${weight} ${size}px ${family}`;
    lines = wrapLines(ctx, text, maxW);
    if (lines.length * size * 1.22 <= maxH) break;
    size -= 0.5;
  }
  ctx.font = `${weight} ${size}px ${family}`;
  lines = wrapLines(ctx, text, maxW);
  return { size, lines };
}

const fitTextCache = new Map<string, { size: number; lines: string[] }>();

export function fitTextCached(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxW: number,
  maxH: number,
  startSize: number,
  weight = "800",
  family = DEFAULT_FAMILY,
) {
  const key = `${text}|${Math.round(maxW)}|${Math.round(maxH)}|${Math.round(startSize)}|${weight}|${family}`;
  const cached = fitTextCache.get(key);
  if (cached) {
    ctx.font = `${weight} ${cached.size}px ${family}`;
    return cached;
  }
  const result = fitText(ctx, text, maxW, maxH, startSize, weight, family);
  fitTextCache.set(key, result);
  return result;
}