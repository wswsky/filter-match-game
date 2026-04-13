import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, unsplashCrop } from './constants';

export const level04: LevelConfig = {
  id: '04',
  title: '试玩图 · 海岸',
  imageSrc: unsplashCrop('photo-1507525428034-b723cf961d3e'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.42, y: 0.45 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.78, y: 0.32 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.28, y: 0.68 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.75, y: 0.78 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.18, y: 0.25 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.62, y: 0.15 } },
  ],
};
