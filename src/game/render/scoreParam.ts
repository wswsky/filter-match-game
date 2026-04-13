import type { MagnifierInstance } from '../types';

/** Relative scale vs lens radius; see designs/scoring.md §3.1. */
const ALPHA = 1;
/** Human / input floor (CSS px); smooth combination with α·R via hypot. */
const D_MIN_PX = 8;
/** Maps aggregate error E to 0–100 via score = 100·exp(−βE²); see designs/scoring.md §2.4. */
const BETA = 0.4;

/**
 * Score 0–100 from lens-center alignment (player vs target stacks, same length / order).
 * One decimal, clamped.
 */
export function scoreDragAlignment(
  player: MagnifierInstance[],
  target: MagnifierInstance[],
  canvasCssWidth: number,
  canvasCssHeight: number,
  lensRadiusPx: number,
): number {
  const n = Math.min(player.length, target.length);
  if (n === 0) return 100;

  let sumSq = 0;
  for (let i = 0; i < n; i++) {
    const p = player[i]!;
    const t = target[i]!;
    const dx = (p.position.x - t.position.x) * canvasCssWidth;
    const dy = (p.position.y - t.position.y) * canvasCssHeight;
    const d = Math.hypot(dx, dy);
    const s = Math.hypot(ALPHA * lensRadiusPx, D_MIN_PX);
    const e = d / s;
    sumSq += e * e;
  }
  const E = Math.sqrt(sumSq / n);
  const raw = 100 * Math.exp(-BETA * E * E);
  return Math.round(Math.max(0, Math.min(100, raw)) * 10) / 10;
}
