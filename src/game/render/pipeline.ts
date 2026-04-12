import type { MagnifierInstance } from '../types';
import { applyMagnifierPass, getWarpForVariant } from '../filters';

function drawImageContain(
  ctx: CanvasRenderingContext2D,
  img: CanvasImageSource,
  cw: number,
  ch: number,
): void {
  let iw = 0;
  let ih = 0;
  if (img instanceof HTMLImageElement || img instanceof HTMLCanvasElement) {
    iw = img.width;
    ih = img.height;
  } else if (img instanceof ImageBitmap) {
    iw = img.width;
    ih = img.height;
  }
  if (iw <= 0 || ih <= 0) return;
  const scale = Math.min(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const ox = (cw - dw) / 2;
  const oy = (ch - dh) / 2;
  ctx.fillStyle = '#0f0f12';
  ctx.fillRect(0, 0, cw, ch);
  ctx.drawImage(img, ox, oy, dw, dh);
}

/**
 * Renders base + magnifier stack into `canvas` (must match dimensions used for stack).
 */
export function renderStack(
  canvas: HTMLCanvasElement,
  img: CanvasImageSource,
  stack: MagnifierInstance[],
  lensRadiusPx: number,
): void {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  drawImageContain(ctx, img, w, h);
  if (stack.length === 0) return;

  let current = ctx.getImageData(0, 0, w, h);
  const tmp = new ImageData(w, h);
  let read = current;
  let write = tmp;

  for (const inst of stack) {
    applyMagnifierPass(read, write, inst, lensRadiusPx, getWarpForVariant(inst.variant));
    const nextRead = write;
    write = read;
    read = nextRead;
  }

  ctx.putImageData(read, 0, 0);
}
