import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, unsplashCrop } from './constants';

export const level02: LevelConfig = {
  id: '02',
  title: '试玩图 · 城市',
  imageSrc: unsplashCrop('photo-1514565131-fce0801e5785'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'B', position: { x: 0.25, y: 0.35 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.55, y: 0.3 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.72, y: 0.65 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'B', position: { x: 0.12, y: 0.72 } },
    { type: 'magnifier', variant: 'A', position: { x: 0.88, y: 0.2 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.45, y: 0.88 } },
  ],
};
