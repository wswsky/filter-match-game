import type { MagnifierInstance, MagnifierVariant } from '../types';

/** Warp: destination offset from center → source offset (same units, px). */
export type WarpFn = (
  dx: number,
  dy: number,
  radius: number,
) => { sx: number; sy: number };

const warps: Record<MagnifierVariant, WarpFn> = {
  // Gentle zoom: pull samples from closer to center
  A: (dx, dy, _R) => {
    const mag = 1.45;
    return { sx: dx / mag, sy: dy / mag };
  },
  // Stronger zoom; effective magnification rises slightly toward rim
  B: (dx, dy, R) => {
    const r = Math.hypot(dx, dy);
    const u = Math.min(r / R, 1);
    const magEff = 1.88 * (1 + 0.18 * u * u);
    return { sx: dx / magEff, sy: dy / magEff };
  },
  // Fish-eye: map outward disk samples toward inner radii (stronger center bulge)
  C: (dx, dy, R) => {
    const r = Math.hypot(dx, dy);
    if (r < 1e-6) return { sx: 0, sy: 0 };
    const t = Math.min(r / R, 1);
    const exp = 1.42;
    const rSrc = R * Math.pow(t, exp) * 0.92;
    return { sx: (dx / r) * rSrc, sy: (dy / r) * rSrc };
  },
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

function sampleBilinear(
  data: Uint8ClampedArray,
  w: number,
  h: number,
  x: number,
  y: number,
): [number, number, number, number] {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = x0 + 1;
  const y1 = y0 + 1;
  const fx = x - x0;
  const fy = y - y0;
  const i = (xi: number, yi: number) => {
    const cx = clamp(xi, 0, w - 1);
    const cy = clamp(yi, 0, h - 1);
    const o = (cy * w + cx) * 4;
    return [data[o], data[o + 1], data[o + 2], data[o + 3]] as const;
  };
  const [r00, g00, b00, a00] = i(x0, y0);
  const [r10, g10, b10, a10] = i(x1, y0);
  const [r01, g01, b01, a01] = i(x0, y1);
  const [r11, g11, b11, a11] = i(x1, y1);
  const r = r00 * (1 - fx) * (1 - fy) + r10 * fx * (1 - fy) + r01 * (1 - fx) * fy + r11 * fx * fy;
  const g = g00 * (1 - fx) * (1 - fy) + g10 * fx * (1 - fy) + g01 * (1 - fx) * fy + g11 * fx * fy;
  const b = b00 * (1 - fx) * (1 - fy) + b10 * fx * (1 - fy) + b01 * (1 - fx) * fy + b11 * fx * fy;
  const a = a00 * (1 - fx) * (1 - fy) + a10 * fx * (1 - fy) + a01 * (1 - fx) * fy + a11 * fx * fy;
  return [r, g, b, a];
}

/**
 * Apply one magnifier on top of `source` ImageData, writing to `out` (same dimensions).
 */
export function applyMagnifierPass(
  source: ImageData,
  out: ImageData,
  inst: MagnifierInstance,
  lensRadiusPx: number,
  warp: WarpFn,
): void {
  const w = source.width;
  const h = source.height;
  const cx = inst.position.x * w;
  const cy = inst.position.y * h;
  const R = lensRadiusPx;
  const src = source.data;
  const dst = out.data;
  dst.set(src);
  const r2 = R * R;
  const x0 = Math.max(0, Math.floor(cx - R - 1));
  const x1 = Math.min(w - 1, Math.ceil(cx + R + 1));
  const y0 = Math.max(0, Math.floor(cy - R - 1));
  const y1 = Math.min(h - 1, Math.ceil(cy + R + 1));

  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const d2 = dx * dx + dy * dy;
      if (d2 > r2) continue;
      const { sx, sy } = warp(dx, dy, R);
      const psx = cx + sx;
      const psy = cy + sy;
      const [r, g, b, a] = sampleBilinear(src, w, h, psx, psy);
      const o = (y * w + x) * 4;
      dst[o] = r;
      dst[o + 1] = g;
      dst[o + 2] = b;
      dst[o + 3] = a;
    }
  }
}

export function getWarpForVariant(v: MagnifierVariant): WarpFn {
  return warps[v];
}
