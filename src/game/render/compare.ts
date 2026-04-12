const COMPARE_SIZE = 128;

function downsampleToCanvas(source: HTMLCanvasElement): ImageData {
  const oc = document.createElement('canvas');
  oc.width = COMPARE_SIZE;
  oc.height = COMPARE_SIZE;
  const octx = oc.getContext('2d');
  if (!octx) throw new Error('2d context');
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'low';
  octx.drawImage(source, 0, 0, COMPARE_SIZE, COMPARE_SIZE);
  return octx.getImageData(0, 0, COMPARE_SIZE, COMPARE_SIZE);
}

/** Mean squared error on RGB (0–255), alpha ignored. Lower is better. */
export function mseRgb(a: ImageData, b: ImageData): number {
  const da = a.data;
  const db = b.data;
  const n = COMPARE_SIZE * COMPARE_SIZE;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const o = i * 4;
    const dr = da[o] - db[o];
    const dg = da[o + 1] - db[o + 1];
    const dbl = da[o + 2] - db[o + 2];
    sum += dr * dr + dg * dg + dbl * dbl;
  }
  return sum / (n * 3);
}

/**
 * Map MSE to 0–100 (higher is better). Tuned so perfect ≈ 100, very off ≈ low.
 */
export function scoreFromMse(mse: number): number {
  const k = 2.8;
  const raw = 100 - k * Math.sqrt(mse);
  return Math.round(Math.max(0, Math.min(100, raw)) * 10) / 10;
}

export function compareCanvases(target: HTMLCanvasElement, player: HTMLCanvasElement): number {
  const ia = downsampleToCanvas(target);
  const ib = downsampleToCanvas(player);
  return scoreFromMse(mseRgb(ia, ib));
}
