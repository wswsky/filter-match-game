import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, unsplashCrop } from './constants';

export const level01: LevelConfig = {
  id: '01',
  title: '第一关 · 三个镜头',
  imageSrc: unsplashCrop('photo-1469474968028-56623f02e42e'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.32, y: 0.38 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.62, y: 0.42 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.48, y: 0.68 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.18, y: 0.22 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.82, y: 0.28 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.5, y: 0.85 } },
  ],
};
