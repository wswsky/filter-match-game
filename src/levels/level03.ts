import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, unsplashCrop } from './constants';

export const level03: LevelConfig = {
  id: '03',
  title: '试玩图 · 森林',
  imageSrc: unsplashCrop('photo-1441974231531-c6227db76b6e'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'C', position: { x: 0.38, y: 0.28 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.68, y: 0.48 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.32, y: 0.72 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'C', position: { x: 0.85, y: 0.35 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.2, y: 0.45 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.55, y: 0.82 } },
  ],
};
