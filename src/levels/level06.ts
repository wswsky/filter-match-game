import type { LevelConfig } from '../game/types';
import { LEVEL_LENS_RADIUS_PX, unsplashCrop } from './constants';

export const level06: LevelConfig = {
  id: '06',
  title: '试玩图 · 夜景',
  imageSrc: unsplashCrop('photo-1519681393784-d120267933ba'),
  canvasCssWidth: 420,
  canvasCssHeight: 315,
  lensRadiusPx: LEVEL_LENS_RADIUS_PX,
  targetStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.3, y: 0.42 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.58, y: 0.62 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.75, y: 0.28 } },
  ],
  playerStack: [
    { type: 'magnifier', variant: 'A', position: { x: 0.68, y: 0.18 } },
    { type: 'magnifier', variant: 'B', position: { x: 0.22, y: 0.78 } },
    { type: 'magnifier', variant: 'C', position: { x: 0.48, y: 0.88 } },
  ],
};
