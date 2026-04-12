export type MagnifierVariant = 'A' | 'B' | 'C';

export interface MagnifierInstance {
  type: 'magnifier';
  variant: MagnifierVariant;
  /** Normalized 0–1 relative to canvas width/height (center of lens). */
  position: { x: number; y: number };
}

export interface LevelConfig {
  id: string;
  title: string;
  imageSrc: string;
  canvasCssWidth: number;
  canvasCssHeight: number;
  /** Fixed lens radius in CSS pixels (MVP). */
  lensRadiusPx: number;
  targetStack: MagnifierInstance[];
  /** Initial player lens positions (same variants as target, different starts). */
  playerStack: MagnifierInstance[];
}
